import { toast } from 'sonner';
import { apiSend } from '../../lib/api/client';
import type { ServerPackage } from '../../lib/api/types';
import type { PriceForm } from './types';

export const EMPTY_PRICES: PriceForm = {
  registrationFee: '100000',
  splitRegulerAge: false,
  Reguler: '',
  RegulerAnak: '',
  RegulerDewasa: '',
  Privat: '',
  Atlit: '',
  AtlitSessions: '4',
  Ektrakurikuler: '',
};

export interface PackagesResponse {
  packages?: unknown;
}

export function parsePackagesResponse(response: PackagesResponse, locationId: string): ServerPackage[] {
  if (!Array.isArray(response.packages)) {
    throw new Error('Respons paket lokasi tidak berisi daftar packages.');
  }
  return response.packages.map((item: unknown) => {
    const raw = item as Record<string, unknown>;
    if (!raw || typeof raw !== 'object' || typeof raw.id !== 'string') {
      throw new Error('Data paket dari server memiliki format yang tidak valid.');
    }
    const age = typeof raw.ageCategory === 'string' ? raw.ageCategory.toUpperCase() : 'ALL';
    return {
      id: raw.id,
      type: typeof raw.type === 'string' ? raw.type : '',
      ageCategory: age === 'ANAK' || age === 'DEWASA' ? age : 'ALL',
      price: typeof raw.price === 'number' ? raw.price : 0,
      registrationFee: typeof raw.registrationFee === 'number' ? raw.registrationFee : 100000,
      sessionCount: typeof raw.sessionCount === 'number' ? raw.sessionCount : 4,
      locationId,
    };
  });
}

function findPkg(packages: ServerPackage[], locationId: string, type: string, ageCategory = 'ALL') {
  return packages.find(
    (p) =>
      p.locationId === locationId &&
      p.type.toLowerCase() === type.toLowerCase() &&
      (p.ageCategory ?? 'ALL') === ageCategory,
  );
}

export function extractPrices(packages: ServerPackage[], locationId: string): PriceForm {
  const f = { ...EMPTY_PRICES };
  if (!locationId) return f;
  const regAll = findPkg(packages, locationId, 'Reguler', 'ALL');
  const regAnak = findPkg(packages, locationId, 'Reguler', 'ANAK');
  const regDewasa = findPkg(packages, locationId, 'Reguler', 'DEWASA');
  const privat = findPkg(packages, locationId, 'Privat', 'ALL');
  const atlit = findPkg(packages, locationId, 'Atlit', 'ALL');
  const ekskul = findPkg(packages, locationId, 'Ektrakurikuler', 'ALL');

  const firstFee = packages.find((p) => p.locationId === locationId)?.registrationFee;
  f.registrationFee = typeof firstFee === 'number' ? String(firstFee) : '100000';
  f.splitRegulerAge = Boolean(regAnak || regDewasa);
  f.Reguler = regAll ? String(regAll.price) : '';
  f.RegulerAnak = regAnak ? String(regAnak.price) : '';
  f.RegulerDewasa = regDewasa ? String(regDewasa.price) : '';
  f.Privat = privat ? String(privat.price) : '';
  f.Atlit = atlit ? String(atlit.price) : '';
  f.AtlitSessions = atlit?.sessionCount ? String(atlit.sessionCount) : '4';
  f.Ektrakurikuler = ekskul ? String(ekskul.price) : '';
  return f;
}

export async function sendPackagePriceUpdates(
  activeLocationId: string,
  prices: PriceForm,
  packages: ServerPackage[],
  reloadPackages: () => void,
): Promise<boolean> {
  const regFee = Math.max(0, Number(prices.registrationFee) || 0);
  const atlitSessions = Math.min(10, Math.max(1, Number(prices.AtlitSessions) || 4));
  const specs: Array<{ type: string; ageCategory: 'ALL' | 'ANAK' | 'DEWASA'; rawPrice: string; sessionCount: number }> = [
    ...(prices.splitRegulerAge
      ? [
          { type: 'Reguler', ageCategory: 'ANAK' as const, rawPrice: prices.RegulerAnak, sessionCount: 4 },
          { type: 'Reguler', ageCategory: 'DEWASA' as const, rawPrice: prices.RegulerDewasa, sessionCount: 4 },
        ]
      : [{ type: 'Reguler', ageCategory: 'ALL' as const, rawPrice: prices.Reguler, sessionCount: 4 }]),
    { type: 'Privat', ageCategory: 'ALL', rawPrice: prices.Privat, sessionCount: 4 },
    { type: 'Atlit', ageCategory: 'ALL', rawPrice: prices.Atlit, sessionCount: atlitSessions },
    { type: 'Ektrakurikuler', ageCategory: 'ALL', rawPrice: prices.Ektrakurikuler, sessionCount: 4 },
  ];

  const jobs: Promise<unknown>[] = [];
  // Hapus varian Reguler yang tidak dipakai saat mode split usia diubah
  if (prices.splitRegulerAge) {
    const oldAll = findPkg(packages, activeLocationId, 'Reguler', 'ALL');
    if (oldAll) jobs.push(apiSend(`/packages/${oldAll.id}`, 'DELETE'));
  } else {
    for (const cat of ['ANAK', 'DEWASA']) {
      const oldSplit = findPkg(packages, activeLocationId, 'Reguler', cat);
      if (oldSplit) jobs.push(apiSend(`/packages/${oldSplit.id}`, 'DELETE'));
    }
  }

  for (const s of specs) {
    const trimmed = s.rawPrice.trim();
    const existing = findPkg(packages, activeLocationId, s.type, s.ageCategory);
    if (!trimmed) continue;
    const price = Number(trimmed);
    if (!Number.isFinite(price) || price <= 0) continue;
    const payload = {
      locationId: activeLocationId,
      type: s.type,
      ageCategory: s.ageCategory,
      price,
      registrationFee: regFee,
      sessionCount: s.sessionCount,
    };
    if (existing) {
      if (existing.price !== price || existing.registrationFee !== regFee || existing.sessionCount !== s.sessionCount) {
        jobs.push(apiSend(`/packages/${existing.id}`, 'PUT', payload));
      }
    } else {
      jobs.push(apiSend('/packages', 'POST', payload));
    }
  }

  if (jobs.length === 0) {
    toast.info('Tidak ada perubahan harga.');
    return true;
  }
  const results = await Promise.allSettled(jobs);
  const failed = results.filter((r) => r.status === 'rejected');
  reloadPackages();
  if (failed.length === 0) {
    toast.success('Harga paket berhasil disimpan.');
    return true;
  }
  const err = failed[0].status === 'rejected' ? failed[0].reason : null;
  toast.error(err instanceof Error ? `${failed.length} paket gagal disimpan: ${err.message}` : `${failed.length} paket gagal disimpan.`);
  return false;
}

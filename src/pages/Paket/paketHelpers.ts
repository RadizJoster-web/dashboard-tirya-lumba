import type { ServerPackage } from '../../lib/api/types';

export type AgeCategory = 'ALL' | 'ANAK' | 'DEWASA';
export type ConfigFilter = 'ALL' | 'CONFIGURED' | 'EMPTY';

export interface PackagePreset {
  label: string;
  type: string;
  ageCategory: AgeCategory;
  sessionCount: number;
  registrationFee: number;
}

export const PACKAGE_TYPES = [
  { value: 'Reguler', label: 'Reguler', hint: '2–7 murid / pelatih' },
  { value: 'Privat', label: 'Privat', hint: '1 murid : 1 pelatih' },
  { value: 'Atlit', label: 'Atlit / Club', hint: 'Jadwal fleksibel bulanan' },
  { value: 'Ektrakurikuler', label: 'Ekstrakurikuler', hint: 'Kerjasama sekolah' },
] as const;

export const AGE_CATEGORIES: Array<{ value: AgeCategory; label: string; short: string }> = [
  { value: 'ALL', label: 'Semua Usia', short: 'Semua Usia' },
  { value: 'ANAK', label: 'Anak (< 15 thn)', short: 'Anak' },
  { value: 'DEWASA', label: 'Dewasa (≥ 15 thn)', short: 'Dewasa' },
];

export const QUICK_ADD_PRESETS: PackagePreset[] = [
  { label: 'Reguler Umum', type: 'Reguler', ageCategory: 'ALL', sessionCount: 4, registrationFee: 100000 },
  { label: 'Reguler Anak', type: 'Reguler', ageCategory: 'ANAK', sessionCount: 4, registrationFee: 100000 },
  { label: 'Reguler Dewasa', type: 'Reguler', ageCategory: 'DEWASA', sessionCount: 4, registrationFee: 100000 },
  { label: 'Privat 1-on-1', type: 'Privat', ageCategory: 'ALL', sessionCount: 4, registrationFee: 100000 },
  { label: 'Atlit / Prestasi', type: 'Atlit', ageCategory: 'ALL', sessionCount: 16, registrationFee: 500000 },
];

const TYPE_ORDER: Record<string, number> = {
  Reguler: 1,
  Privat: 2,
  Atlit: 3,
  Ektrakurikuler: 4,
};

const AGE_ORDER: Record<string, number> = {
  ALL: 1,
  ANAK: 2,
  DEWASA: 3,
};

export function sortPackages(list: ServerPackage[]): ServerPackage[] {
  return [...list].sort((a, b) => {
    const tDiff = (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9);
    if (tDiff !== 0) return tDiff;
    return (AGE_ORDER[a.ageCategory ?? 'ALL'] ?? 9) - (AGE_ORDER[b.ageCategory ?? 'ALL'] ?? 9);
  });
}

export function ageLabel(cat?: string): string {
  if (cat === 'ANAK') return 'Anak (< 15 thn)';
  if (cat === 'DEWASA') return 'Dewasa (≥ 15 thn)';
  return 'Semua Usia';
}

export function ageShortLabel(cat?: string): string {
  if (cat === 'ANAK') return 'Anak';
  if (cat === 'DEWASA') return 'Dewasa';
  return '';
}

export function getPackageTheme(type: string) {
  switch (type) {
    case 'Privat':
      return {
        badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
        accent: 'border-l-indigo-500',
        dot: 'bg-indigo-500',
      };
    case 'Atlit':
      return {
        badge: 'bg-amber-50 text-amber-800 border-amber-200',
        accent: 'border-l-amber-500',
        dot: 'bg-amber-500',
      };
    case 'Ektrakurikuler':
      return {
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        accent: 'border-l-emerald-500',
        dot: 'bg-emerald-500',
      };
    default:
      return {
        badge: 'bg-sky-50 text-[#0077B6] border-sky-200',
        accent: 'border-l-[#0077B6]',
        dot: 'bg-[#0077B6]',
      };
  }
}

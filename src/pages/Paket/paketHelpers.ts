import type { ServerPackage } from '../../lib/api/types';

export type AgeCategory = 'ALL' | 'ANAK' | 'DEWASA';
export type ConfigFilter = 'ALL' | 'CONFIGURED' | 'EMPTY';

export const PACKAGE_TYPES = [
  { value: 'Reguler', label: 'Reguler', hint: '2–7 murid / pelatih' },
  { value: 'Privat', label: 'Privat', hint: '1 murid : 1 pelatih' },
] as const;

export const AGE_CATEGORIES: Array<{ value: AgeCategory; label: string; short: string }> = [
  { value: 'ALL', label: 'Semua Usia', short: 'Semua Usia' },
  { value: 'ANAK', label: 'Anak (< 15 thn)', short: 'Anak' },
  { value: 'DEWASA', label: 'Dewasa (≥ 15 thn)', short: 'Dewasa' },
];

const TYPE_ORDER: Record<string, number> = {
  Reguler: 1,
  Privat: 2,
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

export function getPackageBadgeClass(type: string): string {
  if (type === 'Privat') return 'bg-indigo-50 text-indigo-700';
  return 'bg-[#E0FBFC] text-[#0077B6]';
}

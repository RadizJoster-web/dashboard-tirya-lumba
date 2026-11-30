import { Clock, Lock } from 'lucide-react';
import type { DataTableColumn } from '../../components/ui/DataTable';
import { RoleTag } from '../../components/ui';
import { personScheduleKey, type AbsensiTodayItem } from './useAbsensiData';

const TODAY_ID = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
][new Date().getDay()];

export function buildAbsensiColumns(
  lokasi: string,
  draft: Record<string, 'Hadir' | 'Tidak Hadir'>,
  onPick: (key: string, status: 'Hadir' | 'Tidak Hadir') => void,
): DataTableColumn<AbsensiTodayItem>[] {
  return [
    {
      key: 'nama',
      header: 'Nama Peserta',
      width: '28%',
      primary: true,
      render: (p) => (
        <div>
          <span className="block font-semibold text-[#1D3557] text-sm truncate">
            {p.nama}
          </span>
          <span className="block text-xs text-slate-400 truncate">
            {p.lokasi || lokasi || 'Kolam Cabang'}
          </span>
        </div>
      ),
    },
    {
      key: 'peran',
      header: 'Peran',
      width: '14%',
      render: (p) => (
        <RoleTag role={p.peran === 'Pelatih' ? 'instructor' : 'student'}>
          {p.peran}
        </RoleTag>
      ),
    },
    {
      key: 'sesi',
      header: 'Hari & Jam Sesi',
      width: '28%',
      render: (p) => (
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-[#1D3557]">
              {p.hari} · {p.sesi}
            </span>
            {p.hari === TODAY_ID && (
              <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-[#0077B6]">
                Hari Ini
              </span>
            )}
          </div>
          <span className="flex items-center gap-1 text-[11px] text-slate-500 tabular-nums">
            <Clock className="h-3 w-3 text-slate-400" />
            {p.startTime && p.endTime
              ? `${p.startTime} – ${p.endTime} WIB`
              : 'Jam sesi belum diatur'}
          </span>
        </div>
      ),
    },
    {
      key: 'kehadiran',
      header: 'Status Presensi',
      width: '30%',
      render: (p) => {
        if (!p.canAttend) {
          return (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
              <Lock className="h-3 w-3" />
              {p.statusLabel || 'Belum Waktunya'}
            </span>
          );
        }

        const key = personScheduleKey(p);
        const v = draft[key] ?? p.status ?? 'Tidak Hadir';
        const isHadir = v === 'Hadir';

        return (
          <div className="inline-flex rounded-full border border-gray-200 bg-white p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={() => onPick(key, 'Hadir')}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-all duration-150 cursor-pointer ${
                isHadir
                  ? 'bg-[#DCFCE7] text-[#166534] shadow-2xs'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Hadir
            </button>
            <button
              type="button"
              onClick={() => onPick(key, 'Tidak Hadir')}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-all duration-150 cursor-pointer ${
                !isHadir
                  ? 'bg-[#FFE4DF] text-[#C93B2B] shadow-2xs'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Tidak Hadir
            </button>
          </div>
        );
      },
    },
  ];
}

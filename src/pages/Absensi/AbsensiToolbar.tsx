import React from 'react';
import { Button } from '../../components/ui';

const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

interface AbsensiToolbarProps {
  lokasi: string;
  totalPeople: number;
  activeCount: number;
  selectedDay: string;
  onSelectDay: (day: string) => void;
  saving: boolean;
  onMarkAll: (status: 'Hadir' | 'Tidak Hadir') => void;
  onSave: () => void;
}

function todayFormatted(): string {
  return new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export const AbsensiToolbar: React.FC<AbsensiToolbarProps> = ({
  lokasi,
  totalPeople,
  activeCount,
  selectedDay,
  onSelectDay,
  saving,
  onMarkAll,
  onSave,
}) => {
  return (
    <div className="anim-enter flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white p-4.5 rounded-xl border border-gray-200 shadow-2xs">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
          Jadwal & Presensi Kelas
        </span>
        <h3 className="font-display text-base font-bold text-[#1D3557] mt-0.5">
          {todayFormatted()}
        </h3>
        <p className="text-xs text-slate-500">
          {lokasi ? `Cabang ${lokasi}` : 'Semua Kolam Cabang'} ·{' '}
          {totalPeople} jadwal terdaftar ·{' '}
          <span className={activeCount > 0 ? 'font-semibold text-emerald-600' : 'text-slate-500'}>
            {activeCount} sesi aktif sekarang
          </span>
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={selectedDay}
          onChange={(e) => onSelectDay(e.target.value)}
          aria-label="Filter hari jadwal"
          className="rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs focus:border-[#00B4D8] focus:outline-none cursor-pointer"
        >
          <option value="ALL">Semua Hari</option>
          {DAYS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        {activeCount > 0 && (
          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onMarkAll('Hadir')}
              className="text-xs px-2.5 py-1"
            >
              Semua Hadir
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onMarkAll('Tidak Hadir')}
              className="text-xs px-2.5 py-1"
            >
              Reset
            </Button>
          </div>
        )}

        <Button
          variant="primary"
          onClick={onSave}
          disabled={saving || activeCount === 0}
        >
          {saving ? 'Menyimpan Presensi…' : 'Simpan Presensi Sesi Aktif'}
        </Button>
      </div>
    </div>
  );
};

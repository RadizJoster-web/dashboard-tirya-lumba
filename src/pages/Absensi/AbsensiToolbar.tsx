import React from 'react';

const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

interface AbsensiToolbarProps {
  admin: boolean;
  lokasi: string;
  locations: string[];
  selectedLocation: string;
  onSelectLocation: (loc: string) => void;
  totalClasses: number;
  activeCount: number;
  selectedDay: string;
  onSelectDay: (day: string) => void;
}

function todayFormatted(): string {
  return new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

const selectClass =
  'rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs focus:border-[#00B4D8] focus:outline-none cursor-pointer';

export const AbsensiToolbar: React.FC<AbsensiToolbarProps> = ({
  admin,
  lokasi,
  locations,
  selectedLocation,
  onSelectLocation,
  totalClasses,
  activeCount,
  selectedDay,
  onSelectDay,
}) => {
  return (
    <div className="anim-enter flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white p-4.5 rounded-xl border border-gray-200 shadow-2xs">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
          Daftar Jadwal Kelas
        </span>
        <h3 className="font-display text-base font-bold text-[#1D3557] mt-0.5">
          {todayFormatted()}
        </h3>
        <p className="text-xs text-slate-500">
          {admin ? 'Seluruh Lokasi Kolam' : `Kolam ${lokasi || 'Cabang'}`} ·{' '}
          {totalClasses} kelas terjadwal ·{' '}
          <span
            className={
              activeCount > 0
                ? 'font-semibold text-emerald-600'
                : 'text-slate-500'
            }
          >
            {activeCount} kelas dapat diabsen saat ini
          </span>
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {admin && (
          <select
            value={selectedLocation}
            onChange={(e) => onSelectLocation(e.target.value)}
            aria-label="Filter lokasi kolam"
            className={selectClass}
          >
            <option value="ALL">Semua Lokasi Kolam</option>
            {locations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        )}

        <select
          value={selectedDay}
          onChange={(e) => onSelectDay(e.target.value)}
          aria-label="Filter hari jadwal"
          className={selectClass}
        >
          <option value="ALL">Semua Hari (Urut Terdekat)</option>
          {DAYS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

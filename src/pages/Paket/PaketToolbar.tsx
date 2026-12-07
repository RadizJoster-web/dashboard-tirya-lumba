import { Filter, MapPin, Search, X } from 'lucide-react';
import type { ServerArea } from '../../lib/api/types';
import type { ConfigFilter } from './paketHelpers';

interface PaketToolbarProps {
  areas: ServerArea[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  areaFilter: string;
  onAreaFilterChange: (areaId: string) => void;
  configFilter: ConfigFilter;
  onConfigFilterChange: (filter: ConfigFilter) => void;
  counts: { all: number; configured: number; empty: number };
}

export default function PaketToolbar({
  areas,
  searchQuery,
  onSearchChange,
  areaFilter,
  onAreaFilterChange,
  configFilter,
  onConfigFilterChange,
  counts,
}: PaketToolbarProps) {
  const pills: Array<{ id: ConfigFilter; label: string; count: number }> = [
    { id: 'ALL', label: 'Semua', count: counts.all },
    { id: 'CONFIGURED', label: 'Siap Daftar', count: counts.configured },
    { id: 'EMPTY', label: 'Belum Diatur', count: counts.empty },
  ];

  return (
    <search
      aria-label="Pencarian dan filter katalog kolam renang"
      className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-3.5 sm:p-4 shadow-2xs"
    >
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
        <div className="relative flex-1 max-w-md">
          <label htmlFor="paket-pool-search" className="sr-only">
            Cari nama kolam, wilayah, atau info tiket
          </label>
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            id="paket-pool-search"
            name="q"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            autoCorrect="off"
            spellCheck={false}
            placeholder="Cari nama kolam, wilayah, atau jenis paket..."
            className="w-full rounded-xl border border-gray-200 bg-slate-50/60 pl-9 pr-8 py-2 text-xs font-medium text-[#1D3557] placeholder:text-slate-400 focus:bg-white focus:border-[#0077B6] focus:outline-hidden focus:ring-2 focus:ring-[#00B4D8]/25 transition-colors [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Bersihkan pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {areas.length > 0 && (
          <div className="relative sm:w-52">
            <label htmlFor="paket-area-filter" className="sr-only">
              Filter wilayah kolam
            </label>
            <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <select
              id="paket-area-filter"
              name="area"
              value={areaFilter}
              onChange={(e) => onAreaFilterChange(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-slate-50/60 pl-8 pr-3 py-2 text-xs font-semibold text-[#1D3557] focus:bg-white focus:border-[#0077B6] focus:outline-hidden focus:ring-2 focus:ring-[#00B4D8]/25 cursor-pointer"
            >
              <option value="ALL">Semua Wilayah ({areas.length})</option>
              {areas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div
        role="group"
        aria-label="Filter status kelengkapan paket"
        className="flex items-center gap-1 self-start lg:self-auto rounded-xl border border-gray-200 bg-slate-50 p-1 text-xs"
      >
        <Filter size={13} className="text-slate-400 ml-2 mr-1 shrink-0" aria-hidden="true" />
        {pills.map((p) => {
          const active = configFilter === p.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={active}
              onClick={() => onConfigFilterChange(p.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-white text-[#1D3557] shadow-2xs ring-1 ring-gray-200/80'
                  : 'text-slate-500 hover:text-[#1D3557]'
              }`}
            >
              <span>{p.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold tabular-nums ${
                  active ? 'bg-[#E0FBFC] text-[#0077B6]' : 'bg-slate-200/70 text-slate-600'
                }`}
              >
                {p.count}
              </span>
            </button>
          );
        })}
      </div>
    </search>
  );
}

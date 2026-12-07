import React from 'react';
import { Search } from 'lucide-react';
import { PoolCard } from './PoolCard';
import type { PoolCapacityItem } from '../../lib/api/types';

interface PoolCatalogGridProps {
  pools: PoolCapacityItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: 'ALL' | 'OPEN' | 'CLOSED';
  onStatusFilterChange: (status: 'ALL' | 'OPEN' | 'CLOSED') => void;
  onSelectPool: (id: string) => void;
}

export const PoolCatalogGrid: React.FC<PoolCatalogGridProps> = ({
  pools,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onSelectPool,
}) => {
  const filters: Array<{ id: 'ALL' | 'OPEN' | 'CLOSED'; label: string }> = [
    { id: 'ALL', label: 'Semua' },
    { id: 'OPEN', label: 'Buka' },
    { id: 'CLOSED', label: 'Tutup' },
  ];

  return (
    <div className="space-y-4">
      <search
        aria-label="Filter daftar kolam monitoring"
        className="flex flex-col sm:flex-row sm:items-center gap-3 bg-white p-3.5 rounded-2xl border border-gray-200 shadow-2xs"
      >
        <div className="relative flex-1 min-w-0">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="search"
            placeholder="Cari nama kolam renang atau area..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-gray-200 bg-slate-50/60 text-[#1D3557] placeholder:text-slate-400 focus:bg-white focus:border-[#0077B6] focus:outline-hidden transition-colors"
          />
        </div>

        <div className="flex items-center gap-1 self-start sm:self-auto shrink-0 rounded-xl border border-gray-200 bg-slate-50 p-1 text-xs">
          {filters.map((f) => {
            const active = statusFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => onStatusFilterChange(f.id)}
                className={`rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#1D3557] shadow-2xs ring-1 ring-gray-200/80'
                    : 'text-slate-500 hover:text-[#1D3557]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </search>

      {pools.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-2xl border border-dashed border-gray-200">
          <h4 className="font-display font-bold text-sm text-[#1D3557]">
            Tidak ada kolam yang cocok
          </h4>
          <p className="text-xs text-slate-500 max-w-sm mt-1">
            Coba ubah kata kunci pencarian atau ganti filter status pendaftaran di atas.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {pools.map((p) => (
            <PoolCard key={p.id} pool={p} onSelect={onSelectPool} />
          ))}
        </div>
      )}
    </div>
  );
};

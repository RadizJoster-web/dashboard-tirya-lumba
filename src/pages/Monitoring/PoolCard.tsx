import React from 'react';
import { ChevronRight } from 'lucide-react';
import { assetUrl } from '../../lib/api/client';
import type { PoolCapacityItem } from '../../lib/api/types';

interface PoolCardProps {
  pool: PoolCapacityItem;
  onSelect: (poolId: string) => void;
}

export const PoolCard: React.FC<PoolCardProps> = ({ pool, onSelect }) => {
  const imageSrc = pool.imageUrl ? assetUrl(pool.imageUrl) : null;
  const ratio =
    pool.totalInstructors > 0
      ? (pool.totalStudents / pool.totalInstructors).toFixed(1)
      : '0';
  const metaLine = pool.category
    ? `${pool.areaName ?? 'Wilayah Umum'} · ${pool.category}`
    : pool.areaName ?? 'Wilayah Umum';

  return (
    <button
      type="button"
      onClick={() => onSelect(pool.id)}
      className="group text-left relative flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white transition-colors duration-200 hover:border-[#00B4D8] cursor-pointer"
    >
      {imageSrc && (
        <div className="relative h-36 w-full overflow-hidden bg-slate-100">
          <img
            src={imageSrc}
            alt={pool.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="p-5 flex flex-col flex-1 justify-between gap-4 w-full min-w-0">
        <div className="space-y-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-[15px] font-bold text-[#1D3557] group-hover:text-[#0077B6] transition-colors truncate">
              {pool.name}
            </h3>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                pool.isCoachRegistrationOpen
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              {pool.isCoachRegistrationOpen ? 'Buka' : 'Tutup'}
            </span>
          </div>
          <p className="text-xs text-slate-500 truncate">{metaLine}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-xs">
          <div>
            <span className="block text-[11px] text-slate-500">Pelatih</span>
            <span className="font-display text-base font-bold text-[#1D3557] tabular-nums">
              {pool.totalInstructors}
            </span>
          </div>
          <div>
            <span className="block text-[11px] text-slate-500">Murid</span>
            <span className="font-display text-base font-bold text-[#1D3557] tabular-nums">
              {pool.totalStudents}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-2.5 text-xs">
          <span className="text-slate-500">
            Rasio: <strong className="text-[#1D3557]">{ratio}</strong> murid/pelatih
          </span>
          <span className="inline-flex items-center gap-0.5 font-semibold text-[#0077B6] group-hover:translate-x-0.5 transition-transform">
            Lihat Alokasi
            <ChevronRight size={14} />
          </span>
        </div>
      </div>
    </button>
  );
};

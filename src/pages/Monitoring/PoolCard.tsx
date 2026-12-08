import React from 'react';
import { assetUrl } from '../../lib/api/client';
import type { PoolCapacityItem } from '../../lib/api/types';

interface PoolCardProps {
  pool: PoolCapacityItem;
  selected?: boolean;
  onSelect: (poolId: string) => void;
}

export const PoolCard: React.FC<PoolCardProps> = ({ pool, selected = false, onSelect }) => {
  const imageSrc = pool.imageUrl ? assetUrl(pool.imageUrl) : null;

  return (
    <button
      type="button"
      data-pool-card="true"
      onClick={() => onSelect(pool.id)}
      className={`group text-left flex flex-col overflow-hidden rounded-xl border bg-white transition-all duration-200 cursor-pointer ${
        selected
          ? 'border-[#00B4D8] ring-2 ring-[#00B4D8]/20 shadow-xs'
          : 'border-gray-200 hover:border-[#00B4D8]/70'
      }`}
    >
      <div className="relative h-24 w-full overflow-hidden bg-slate-50 border-b border-gray-100">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={pool.name}
            onError={(e) => {
              e.currentTarget.src = '/favicon.webp';
              e.currentTarget.className = 'h-full w-full object-contain p-4';
            }}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <img
            src="/favicon.webp"
            alt={pool.name}
            className="h-full w-full object-contain p-4 opacity-90"
          />
        )}
      </div>

      <div className="p-3.5 space-y-2.5 w-full min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-sm font-bold text-[#1D3557] group-hover:text-[#0077B6] transition-colors line-clamp-1">
            {pool.name}
          </h3>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              pool.isCoachRegistrationOpen
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-rose-50 text-rose-700'
            }`}
          >
            {pool.isCoachRegistrationOpen ? 'Buka' : 'Tutup'}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-gray-100">
          <span>
            Pelatih: <strong className="text-[#1D3557] tabular-nums">{pool.totalInstructors}</strong>
          </span>
          <span>
            Murid: <strong className="text-[#1D3557] tabular-nums">{pool.totalStudents}</strong>
          </span>
        </div>
      </div>
    </button>
  );
};

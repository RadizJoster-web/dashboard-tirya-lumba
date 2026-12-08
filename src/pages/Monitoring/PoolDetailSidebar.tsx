import React from 'react';
import { Loader2, X } from 'lucide-react';
import { CoachDropdownList } from './CoachDropdownList';
import type { PoolCapacityItem } from '../../lib/api/types';

interface PoolDetailSidebarProps {
  pool: PoolCapacityItem | null;
  onClose: () => void;
  onToggleCoachStatus: (poolId: string, currentStatus: boolean) => Promise<void>;
  isToggling: boolean;
}

export const PoolDetailSidebar: React.FC<PoolDetailSidebarProps> = ({
  pool,
  onClose,
  onToggleCoachStatus,
  isToggling,
}) => {
  if (!pool) {
    return (
      <aside className="rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center lg:sticky lg:top-6">
        <p className="font-display text-sm font-bold text-[#1D3557]">
          Detail Kolam
        </p>
        <p className="text-xs text-slate-400 mt-1">
          Klik salah satu kartu kolam di sebelah kiri untuk mengatur status buka/tutup dan melihat daftar pelatih serta muridnya.
        </p>
      </aside>
    );
  }

  return (
    <aside className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs space-y-4 lg:sticky lg:top-6">
      <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3.5">
        <div className="min-w-0">
          <h3 className="font-display text-base font-bold text-[#1D3557] truncate">
            {pool.name}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {pool.totalInstructors} Pelatih · {pool.totalStudents} Murid
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail kolam"
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#1D3557] transition-colors cursor-pointer shrink-0"
        >
          <X size={16} />
        </button>
      </div>

      <div className="flex items-center justify-between gap-3 bg-slate-50 p-3 rounded-xl border border-gray-200">
        <div className="text-xs">
          <span className="text-slate-500 block font-medium">Pendaftaran Pelatih</span>
          <span className={`font-bold ${pool.isCoachRegistrationOpen ? 'text-emerald-700' : 'text-rose-600'}`}>
            {pool.isCoachRegistrationOpen ? 'Buka untuk Pelatih Baru' : 'Tutup'}
          </span>
        </div>
        <button
          type="button"
          disabled={isToggling}
          onClick={() => onToggleCoachStatus(pool.id, pool.isCoachRegistrationOpen)}
          className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-hidden disabled:opacity-50 ${
            pool.isCoachRegistrationOpen ? 'bg-emerald-500' : 'bg-slate-300'
          }`}
        >
          <span
            className={`pointer-events-none inline-flex h-6 w-6 transform rounded-full bg-white shadow-md transition duration-200 items-center justify-center ${
              pool.isCoachRegistrationOpen ? 'translate-x-5' : 'translate-x-0'
            }`}
          >
            {isToggling && <Loader2 size={11} className="animate-spin text-slate-400" />}
          </span>
        </button>
      </div>

      <CoachDropdownList coaches={pool.coaches} />
    </aside>
  );
};

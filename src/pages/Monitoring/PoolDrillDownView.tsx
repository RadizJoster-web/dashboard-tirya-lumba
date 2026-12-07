import React from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { CoachAccordionItem } from './CoachAccordionItem';
import type { PoolCapacityItem } from '../../lib/api/types';

interface PoolDrillDownViewProps {
  pool: PoolCapacityItem;
  onBack: () => void;
  onToggleCoachStatus: (poolId: string, currentStatus: boolean) => Promise<void>;
  isToggling: boolean;
}

export const PoolDrillDownView: React.FC<PoolDrillDownViewProps> = ({
  pool,
  onBack,
  onToggleCoachStatus,
  isToggling,
}) => {
  const ratio =
    pool.totalInstructors > 0
      ? (pool.totalStudents / pool.totalInstructors).toFixed(1)
      : '0';

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0077B6] transition-colors cursor-pointer"
      >
        <ArrowLeft size={14} />
        Kembali ke Katalog Kolam
      </button>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5">
          <div>
            <p className="text-xs text-slate-500 mb-1">
              {pool.areaName ?? 'Wilayah Umum'} · {pool.category}
            </p>
            <h3 className="font-display text-xl font-bold text-[#1D3557]">{pool.name}</h3>
            {pool.mapUrl && (
              <a
                href={pool.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-xs text-[#0077B6] hover:underline mt-1 font-medium"
              >
                Buka di Google Maps
              </a>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-slate-50 p-3.5 rounded-xl border border-gray-200">
            <div className="text-xs">
              <span className="text-slate-500 block font-medium">Status Pendaftaran Pelatih</span>
              <span className={`font-bold ${pool.isCoachRegistrationOpen ? 'text-emerald-700' : 'text-rose-600'}`}>
                {pool.isCoachRegistrationOpen ? 'Buka untuk Pelatih Baru' : 'Tutup (Kuota Penuh)'}
              </span>
            </div>
            <button
              type="button"
              disabled={isToggling}
              onClick={() => onToggleCoachStatus(pool.id, pool.isCoachRegistrationOpen)}
              className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-hidden disabled:opacity-50 ${
                pool.isCoachRegistrationOpen ? 'bg-emerald-500' : 'bg-slate-300'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-7 w-7 transform rounded-full bg-white shadow-md transition duration-200 flex items-center justify-center ${
                  pool.isCoachRegistrationOpen ? 'translate-x-6' : 'translate-x-0'
                }`}
              >
                {isToggling && <Loader2 size={12} className="animate-spin text-slate-400" />}
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-slate-50 p-3.5">
            <span className="block text-slate-500 font-medium">Total Pelatih</span>
            <span className="font-display text-lg font-bold text-[#1D3557] tabular-nums">
              {pool.totalInstructors} Orang
            </span>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5">
            <span className="block text-slate-500 font-medium">Total Murid Aktif</span>
            <span className="font-display text-lg font-bold text-[#1D3557] tabular-nums">
              {pool.totalStudents} Siswa
            </span>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5">
            <span className="block text-slate-500 font-medium">Rasio Beban Murid</span>
            <span className="font-display text-lg font-bold text-[#1D3557] tabular-nums">
              {ratio} Murid / Guru
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-[#1D3557]">
            Daftar Pelatih &amp; Alokasi Murid ({pool.coaches.length})
          </h3>
          <span className="text-xs text-slate-400">
            Klik baris pelatih untuk melihat murid binaannya
          </span>
        </div>

        {pool.coaches.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center">
            <p className="text-xs text-slate-400 italic">
              Belum ada pelatih yang ditugaskan di kolam ini.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {pool.coaches.map((c, idx) => (
              <CoachAccordionItem key={c.id} coach={c} defaultExpanded={idx === 0} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

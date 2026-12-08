import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { StudentSubTable } from './StudentSubTable';
import type { CoachAllocation } from '../../lib/api/types';

interface CoachDropdownListProps {
  coaches: CoachAllocation[];
}

export const CoachDropdownList: React.FC<CoachDropdownListProps> = ({ coaches }) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  if (coaches.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-200 bg-slate-50/50 p-6 text-center">
        <p className="text-xs text-slate-400 italic">
          Belum ada pelatih yang ditugaskan di kolam ini.
        </p>
      </div>
    );
  }

  const allExpanded = coaches.every((c) => Boolean(openIds[c.id]));

  const toggleAll = () => {
    const next = !allExpanded;
    setOpenIds(Object.fromEntries(coaches.map((c) => [c.id, next])));
  };

  const toggleOne = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 px-0.5">
        <span className="text-xs font-semibold text-slate-500">
          Daftar Pelatih &amp; Murid ({coaches.length})
        </span>
        <button
          type="button"
          aria-expanded={allExpanded}
          onClick={toggleAll}
          className="text-xs font-semibold text-[#0077B6] hover:underline cursor-pointer"
        >
          {allExpanded ? 'Tutup Semua' : 'Buka Semua'}
        </button>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white shadow-2xs overflow-hidden divide-y divide-gray-200">
        {coaches.map((coach) => {
          const isOpen = Boolean(openIds[coach.id]);
          return (
            <section key={coach.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleOne(coach.id)}
                className="group flex w-full items-center justify-between gap-2.5 px-3.5 py-3 text-left cursor-pointer select-none transition-colors duration-300 hover:bg-slate-50/70"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <ChevronRight
                    size={15}
                    className={`shrink-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? 'rotate-90 text-[#0077B6]'
                        : 'text-slate-400 group-hover:text-[#0077B6]'
                    }`}
                  />
                  <span
                    className={`font-display text-xs sm:text-sm font-bold truncate transition-colors duration-300 ${
                      isOpen ? 'text-[#0077B6]' : 'text-[#1D3557] group-hover:text-[#0077B6]'
                    }`}
                  >
                    {coach.fullName}
                  </span>
                  <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 tabular-nums">
                    {coach.totalStudents} Murid
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-400 group-hover:text-[#0077B6] transition-colors shrink-0">
                  {isOpen ? 'Sembunyikan' : 'Lihat murid'}
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden min-h-0">
                  <div className="border-t border-gray-100 p-2.5 bg-slate-50/40">
                    <StudentSubTable students={coach.students} coachName={coach.fullName} />
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

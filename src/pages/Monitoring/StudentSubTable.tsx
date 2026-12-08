import React from 'react';
import { Calendar, CheckCircle2, Phone } from 'lucide-react';
import type { StudentAllocation } from '../../lib/api/types';

interface StudentSubTableProps {
  students: StudentAllocation[];
  coachName: string;
}

export const StudentSubTable: React.FC<StudentSubTableProps> = ({
  students,
  coachName,
}) => {
  if (students.length === 0) {
    return (
      <div className="py-5 px-4 text-center bg-slate-50/60 rounded-xl border border-dashed border-gray-200">
        <p className="text-xs text-slate-400 italic">
          Belum ada murid aktif yang dibimbing oleh {coachName} di kolam ini.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {students.map((st) => {
        const isAtlit = /(atlit|prestasi)/i.test(st.packageName || '');
        return (
          <div
            key={st.id}
            className="rounded-xl border border-gray-200 bg-white p-3 space-y-2 shadow-2xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="font-display text-xs font-bold text-[#1D3557] block truncate">
                  {st.name}
                </span>
                {st.phone && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
                    <Phone size={10} />
                    {st.phone}
                  </span>
                )}
              </div>
              {st.isActive ? (
                <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                  <CheckCircle2 size={10} />
                  Aktif
                </span>
              ) : (
                <span className="shrink-0 inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                  Nonaktif
                </span>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-gray-100 text-[11px]">
              <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-[#0077B6] border border-blue-100 truncate">
                {st.packageName}
              </span>
              <span className="font-bold text-[#1D3557] shrink-0 tabular-nums">
                {isAtlit ? 'Bulanan' : `${st.activeSessions} Sesi`}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
              <Calendar size={11} className="text-slate-400 shrink-0" />
              <span className="truncate">
                {st.firstMeetDate ?? '-'}
                {st.firstMeetSession ? ` · ${st.firstMeetSession}` : ''}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

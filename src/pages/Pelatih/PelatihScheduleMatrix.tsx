import { Check } from 'lucide-react';
import type { ServerInstructorScheduleItem } from '../../lib/api/types';

export interface PoolOption { id: string; name: string; }
export interface SessionTimeSlot { id: string; dayOfWeek: string; sessionName: string; startTime: string; endTime: string; }

const WEEK_ORDER = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

interface MatrixRow { name: string; startTime: string; endTime: string; availableDays: Set<string>; }

function buildRows(poolSessions: SessionTimeSlot[], coachSchedules: ServerInstructorScheduleItem[]): MatrixRow[] {
  const rows = new Map<string, MatrixRow>();
  for (const s of poolSessions) {
    const row = rows.get(s.sessionName) ?? { name: s.sessionName, startTime: s.startTime, endTime: s.endTime, availableDays: new Set() };
    row.availableDays.add(s.dayOfWeek.trim().toLowerCase());
    rows.set(s.sessionName, row);
  }
  for (const s of coachSchedules) {
    if (!rows.has(s.sessionName)) {
      rows.set(s.sessionName, { name: s.sessionName, startTime: s.startTime ?? '-', endTime: s.endTime ?? '-', availableDays: new Set([s.dayOfWeek.trim().toLowerCase()]) });
    } else {
      rows.get(s.sessionName)!.availableDays.add(s.dayOfWeek.trim().toLowerCase());
    }
  }
  return Array.from(rows.values()).sort((a, b) => a.startTime.localeCompare(b.startTime) || a.name.localeCompare(b.name));
}

interface Props { pools: PoolOption[]; sessionMap: Record<string, SessionTimeSlot[]>; schedules: ServerInstructorScheduleItem[]; }

export default function PelatihScheduleMatrix({ pools, sessionMap, schedules }: Props) {
  if (pools.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-xs text-slate-400">
        Belum ada kolam atau jadwal mengajar yang terdaftar untuk pelatih ini.
      </div>
    );
  }

  return (
    <div className="space-y-5 w-full min-w-0 max-w-full">
      {pools.map((pool) => {
        const poolCoachSchedules = schedules.filter((s) => s.locationId === pool.id);
        const rows = buildRows(sessionMap[pool.id] ?? [], poolCoachSchedules);
        const slotByKey = new Map(
          poolCoachSchedules.map((s) => [`${s.dayOfWeek.trim().toLowerCase()}|${s.sessionName.trim().toLowerCase()}`, s]),
        );

        return (
          <div key={pool.id} className="w-full min-w-0 max-w-full bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xs">
            <div className="px-4 py-3 bg-[#E0FBFC]/50 border-b border-gray-200 flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0077B6]">{pool.name}</p>
              <span className="text-[11px] font-semibold text-slate-500 shrink-0">{poolCoachSchedules.length} Sesi Mengajar</span>
            </div>

            {rows.length === 0 ? (
              <p className="p-4 text-xs text-slate-400 italic">Belum ada sesi terdaftar untuk kolam ini.</p>
            ) : (
              <div className="w-full max-w-full overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-gray-100">
                      <th scope="col" className="sticky left-0 z-10 bg-slate-50 border-r border-gray-200 text-left font-semibold text-slate-500 px-3.5 py-2.5 whitespace-nowrap">
                        Sesi Jam
                      </th>
                      {WEEK_ORDER.map((day) => (
                        <th key={day} scope="col" title={day} className="font-semibold text-slate-500 px-1.5 py-2.5 text-center min-w-[64px]">
                          {day.slice(0, 3)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.name} className="border-t border-gray-100">
                        <th scope="row" className="sticky left-0 z-10 bg-white border-r border-gray-200 text-left font-normal px-3.5 py-2.5 whitespace-nowrap">
                          <span className="font-bold text-[#1D3557]">{row.name}</span>
                          <span className="block text-[10px] text-slate-400 tabular-nums">{row.startTime}–{row.endTime}</span>
                        </th>
                        {WEEK_ORDER.map((day) => {
                          const normDay = day.toLowerCase();
                          const activeSlot = slotByKey.get(`${normDay}|${row.name.trim().toLowerCase()}`);
                          const dayExists = row.availableDays.has(normDay);
                          if (!activeSlot) {
                            return (
                              <td key={day} className="text-center px-1.5 py-2">
                                <span className={dayExists ? 'text-slate-300 font-mono' : 'text-slate-200 font-mono'}>
                                  {dayExists ? '–' : '·'}
                                </span>
                              </td>
                            );
                          }
                          const count = activeSlot.totalStudents ?? 0;
                          return (
                            <td key={day} className="text-center px-1.5 py-1.5">
                              <div
                                title={`${pool.name} • ${day} ${row.name} (${count} murid aktif)`}
                                className="w-full h-8 rounded-lg bg-[#00B4D8] text-white font-bold text-[11px] flex items-center justify-center gap-1 shadow-2xs"
                              >
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                                {count > 0 && <span className="text-[10px] tabular-nums">{count}</span>}
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

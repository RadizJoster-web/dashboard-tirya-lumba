import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Calendar, Clock, MapPin, User, Users } from 'lucide-react';
import { apiGet, assetUrl } from '../../lib/api/client';
import { BackLink, Button, PageHeader } from '../../components/ui';
import StatusBadge from '../../components/ui/StatusBadge';
import { RouteLoading } from '../../components/loading';
import { initials } from '../../lib/format';
import type { ServerInstructorDetail, ServerInstructorScheduleItem } from '../../lib/api/types';

const DAYS_ORDER = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

function groupByDay(schedules: ServerInstructorScheduleItem[]) {
  const map = new Map<string, ServerInstructorScheduleItem[]>();
  for (const s of schedules) {
    const d = s.dayOfWeek.trim();
    const dayKey = d ? d.charAt(0).toUpperCase() + d.slice(1).toLowerCase() : 'Lainnya';
    if (!map.has(dayKey)) map.set(dayKey, []);
    map.get(dayKey)!.push(s);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => {
      const ia = DAYS_ORDER.indexOf(a);
      const ib = DAYS_ORDER.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    })
    .map(([day, items]) => ({
      day,
      items: items.sort((x, y) => x.sessionName.localeCompare(y.sessionName)),
    }));
}

export default function PelatihJadwal() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [detail, setDetail] = useState<ServerInstructorDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!id) return;
    setLoading(true);
    apiGet<ServerInstructorDetail>(`/instructor/management/${id}`)
      .then((data) => { if (active) setDetail(data); })
      .catch((err) => {
        if (active) {
          toast.error(err instanceof Error ? err.message : 'Gagal memuat jadwal pelatih.');
          navigate('/pelatih');
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, navigate]);

  const groupedDays = useMemo(() => groupByDay(detail?.schedules ?? []), [detail?.schedules]);

  if (loading || !detail) return <RouteLoading />;

  const photo = assetUrl(detail.profilePictureUrl);

  return (
    <div className="space-y-5 pb-12 max-w-5xl">
      <PageHeader
        title="Jadwal Mengajar Pelatih"
        subtitle={`Daftar sesi ajar aktif ${detail.fullName} yang dikelompokkan per hari`}
      />
      <BackLink label="Kembali ke Daftar Pelatih" to="/pelatih" />

      <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          {photo ? (
            <img src={photo} alt={detail.fullName} className="h-12 w-12 rounded-xl object-cover border border-gray-200 shrink-0" />
          ) : (
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#6B21A8] to-[#A855F7] text-base font-bold text-white shrink-0">
              {initials(detail.fullName)}
            </div>
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-lg font-bold text-[#1D3557] truncate">{detail.fullName}</h2>
              <StatusBadge active={detail.isActive} />
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Total {(detail.schedules ?? []).length} sesi aktif di {groupedDays.length} hari
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => navigate(`/pelatih/${detail.id}`)}>
          <User size={14} className="mr-1.5" />
          Detail Profil
        </Button>
      </div>

      {groupedDays.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-xs text-slate-400">
          Belum ada jadwal mengajar yang terdaftar untuk pelatih ini.
        </div>
      ) : (
        <div className="space-y-3.5">
          {groupedDays.map(({ day, items }) => (
            <div key={day} className="rounded-2xl border border-gray-200/90 bg-white p-4 sm:p-5 shadow-2xs space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#E0FBFC] text-[#0077B6] font-bold text-xs">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{day}</span>
                </div>
                <span className="text-[11px] font-medium text-slate-400">{items.length} Sesi Latihan</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {items.map((slot) => {
                  const timeRange = slot.startTime && slot.endTime
                    ? `${slot.startTime.replace(':', '.')} - ${slot.endTime.replace(':', '.')}`
                    : '';
                  const studentCount = slot.totalStudents ?? 0;
                  return (
                    <div key={slot.id} className="p-3 rounded-xl border border-gray-100 bg-slate-50/70 flex flex-col justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D3557]">
                          <Clock className="w-3.5 h-3.5 text-[#00B4D8] shrink-0" />
                          <span>{slot.sessionName}</span>
                          {timeRange && <span className="font-normal text-slate-400">({timeRange})</span>}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{slot.location?.name ?? 'Kolam Renang'}</span>
                        </div>
                      </div>
                      <div className="pt-1 flex items-center justify-between border-t border-gray-100 text-[11px]">
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <Users className="w-3 h-3 text-slate-400" />
                          <span>Murid Aktif:</span>
                        </span>
                        <span className="font-semibold text-[#0077B6]">{studentCount} Murid</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

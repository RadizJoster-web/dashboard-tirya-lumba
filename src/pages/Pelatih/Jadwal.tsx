import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { User } from 'lucide-react';
import { apiGet, assetUrl } from '../../lib/api/client';
import { BackLink, Button, PageHeader } from '../../components/ui';
import StatusBadge from '../../components/ui/StatusBadge';
import { RouteLoading } from '../../components/loading';
import { initials } from '../../lib/format';
import type { ServerInstructorDetail } from '../../lib/api/types';
import PelatihScheduleMatrix, {
  type PoolOption,
  type SessionTimeSlot,
} from './PelatihScheduleMatrix';

export default function PelatihJadwal() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [detail, setDetail] = useState<ServerInstructorDetail | null>(null);
  const [sessionMap, setSessionMap] = useState<Record<string, SessionTimeSlot[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!id) return;
    setLoading(true);
    apiGet<ServerInstructorDetail>(`/instructor/management/${id}`)
      .then(async (data) => {
        if (!active) return;
        setDetail(data);
        const poolIds = new Set<string>();
        for (const loc of data.instructorProfile?.locations ?? []) poolIds.add(loc.id);
        for (const s of data.schedules ?? []) poolIds.add(s.locationId);

        const entries = await Promise.all(
          Array.from(poolIds).map(async (locId) => {
            try {
              const rows = await apiGet<SessionTimeSlot[]>(`/sessions?locationId=${locId}`);
              return [locId, rows ?? []] as const;
            } catch {
              return [locId, []] as const;
            }
          }),
        );
        if (active) setSessionMap(Object.fromEntries(entries));
      })
      .catch((err) => {
        if (active) {
          toast.error(err instanceof Error ? err.message : 'Gagal memuat jadwal pelatih.');
          navigate('/pelatih');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id, navigate]);

  const pools = useMemo<PoolOption[]>(() => {
    const map = new Map<string, string>();
    for (const loc of detail?.instructorProfile?.locations ?? []) map.set(loc.id, loc.name);
    for (const s of detail?.schedules ?? []) {
      if (!map.has(s.locationId)) map.set(s.locationId, s.location?.name ?? 'Kolam Renang');
    }
    return Array.from(map.entries()).map(([locId, name]) => ({ id: locId, name }));
  }, [detail]);

  if (loading || !detail) return <RouteLoading />;

  const photo = assetUrl(detail.profilePictureUrl);

  return (
    <div className="space-y-5 pb-12 max-w-5xl">
      <PageHeader
        title="Jadwal Mengajar Pelatih"
        subtitle={`Matriks jadwal mengajar ${detail.fullName} per kolam, hari, dan sesi`}
      />
      <BackLink label="Kembali ke Daftar Pelatih" to="/pelatih" />

      <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          {photo ? (
            <img
              src={photo}
              alt={detail.fullName}
              className="h-12 w-12 rounded-xl object-cover border border-gray-200 shrink-0"
            />
          ) : (
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#6B21A8] to-[#A855F7] text-base font-bold text-white shrink-0">
              {initials(detail.fullName)}
            </div>
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-lg font-bold text-[#1D3557] truncate">
                {detail.fullName}
              </h2>
              <StatusBadge active={detail.isActive} />
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Total {(detail.schedules ?? []).length} sesi mengajar di {pools.length} kolam
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => navigate(`/pelatih/${detail.id}`)}>
          <User size={14} className="mr-1.5" />
          Detail Profil
        </Button>
      </div>

      <PelatihScheduleMatrix
        pools={pools}
        sessionMap={sessionMap}
        schedules={detail.schedules ?? []}
      />
    </div>
  );
}

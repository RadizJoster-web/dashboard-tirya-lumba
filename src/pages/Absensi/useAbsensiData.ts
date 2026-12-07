import { useMemo } from 'react';
import { toast } from 'sonner';
import { apiGet, apiSend } from '../../lib/api/client';
import { useResource } from '../../lib/api/cache';
import type {
  AbsenPayload,
  AbsenResult,
  ServerAbsen,
  ServerLocation,
} from '../../lib/api/types';
import { useAuth } from '../../lib/auth-context';

export interface ClassMemberItem {
  id: string;
  nama: string;
  peran: 'Pelatih' | 'Murid';
  status: 'Hadir' | 'Tidak Hadir';
  isAtlit?: boolean;
}

export interface ClassScheduleItem {
  id: string;
  locationId: string;
  lokasi: string;
  hari: string;
  sesi: string;
  startTime: string | null;
  endTime: string | null;
  dayOffset: number;
  canAttend: boolean;
  scheduleStatus: string;
  statusLabel: string;
  instructor: ClassMemberItem;
  students: ClassMemberItem[];
}

const fetchAttendance = (): Promise<ServerAbsen[]> =>
  apiGet<ServerAbsen[]>('/absensi');

const fetchClassSchedules = (): Promise<ClassScheduleItem[]> =>
  apiGet<ClassScheduleItem[]>('/absensi/today');

const fetchLocations = (): Promise<ServerLocation[]> =>
  apiGet<ServerLocation[]>('/locations');

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function memberKey(m: ClassMemberItem): string {
  return `${m.peran}|${m.nama}`;
}

export function useAbsensiData() {
  const { user } = useAuth();
  const admin = user!.role === 'admin';
  const lokasi = user!.lokasi ?? '';

  const { data: history, loading: historyLoading, reload: reloadHistory } =
    useResource('/absensi', fetchAttendance);
  const { data: rawClasses, loading: classesLoading, reload: reloadClasses } =
    useResource('/absensi/today', fetchClassSchedules);
  const { data: locationData } = useResource('/locations', fetchLocations);

  const absen = useMemo(() => history ?? [], [history]);
  const locations = useMemo(
    () => (locationData ?? []).map((l) => l.name),
    [locationData],
  );

  const classes = useMemo(() => {
    const list = Array.isArray(rawClasses) ? rawClasses : [];
    if (admin) return list;
    return list.filter((c) => !lokasi || c.lokasi === lokasi);
  }, [rawClasses, admin, lokasi]);

  const loading = (historyLoading && history === null) || (classesLoading && rawClasses === null);

  async function submitClassAttendance(
    cls: ClassScheduleItem,
    draft: Record<string, 'Hadir' | 'Tidak Hadir'>,
  ): Promise<boolean> {
    if (!cls.canAttend) {
      toast.error('Presensi hanya dapat diisi pada hari dan jam sesi yang sesuai.');
      return false;
    }

    const members: ClassMemberItem[] = [cls.instructor, ...cls.students];
    const rows: (AbsenPayload & { hari: string; sesi: string })[] =
      members.map((m) => ({
        tgl: todayIso(),
        nama: m.nama,
        peran: m.peran,
        lokasi: cls.lokasi || lokasi,
        hari: cls.hari,
        sesi: cls.sesi,
        st: draft[memberKey(m)] ?? m.status ?? 'Tidak Hadir',
      }));

    try {
      await apiSend<AbsenResult>('/absensi', 'POST', rows);
      await Promise.all([reloadHistory(), reloadClasses()]);
      toast.success(`Presensi kelas ${cls.sesi} (${cls.lokasi}) berhasil disimpan.`);
      return true;
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : 'Gagal menyimpan presensi.',
      );
      return false;
    }
  }

  return {
    admin,
    lokasi,
    absen,
    locations,
    classes,
    loading,
    submitClassAttendance,
  };
}

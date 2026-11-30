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

export interface AbsensiTodayItem {
  peran: 'Murid' | 'Pelatih';
  nama: string;
  lokasi: string;
  hari: string;
  sesi: string;
  startTime?: string | null;
  endTime?: string | null;
  canAttend: boolean;
  scheduleStatus: string;
  statusLabel: string;
  status: 'Hadir' | 'Tidak Hadir';
}

interface TodayApiResponse {
  success: boolean;
  today: string;
  date: string;
  totalItems: number;
  data: AbsensiTodayItem[];
}

const fetchAttendance = (): Promise<ServerAbsen[]> =>
  apiGet<ServerAbsen[]>('/absensi');

const fetchTodayPeople = (): Promise<TodayApiResponse> =>
  apiGet<TodayApiResponse>('/absensi/today');

const fetchLocations = (): Promise<ServerLocation[]> =>
  apiGet<ServerLocation[]>('/locations');

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function personScheduleKey(p: AbsensiTodayItem): string {
  return `${p.peran}|${p.nama}|${p.hari}|${p.sesi}`;
}

export function useAbsensiData() {
  const { user } = useAuth();
  const admin = user!.role === 'admin';
  const lokasi = user!.lokasi ?? '';

  const { data: history, loading: historyLoading, reload: reloadHistory } =
    useResource('/absensi', fetchAttendance);
  const { data: todayResponse, loading: todayLoading, reload: reloadToday } =
    useResource('/absensi/today', fetchTodayPeople);
  const { data: locationData } = useResource('/locations', fetchLocations);

  const absen = useMemo(() => history ?? [], [history]);
  const locations = useMemo(
    () => (locationData ?? []).map((l) => l.name),
    [locationData],
  );

  const rawPeople = useMemo(() => {
    if (Array.isArray(todayResponse)) return todayResponse as AbsensiTodayItem[];
    return todayResponse?.data ?? [];
  }, [todayResponse]);

  const people = useMemo(() => {
    if (admin) return rawPeople;
    return rawPeople.filter((p) => !lokasi || p.lokasi === lokasi);
  }, [rawPeople, admin, lokasi]);

  const loading = historyLoading || todayLoading;

  async function submitAttendance(
    draft: Record<string, 'Hadir' | 'Tidak Hadir'>,
  ): Promise<boolean> {
    const activePeople = people.filter((p) => p.canAttend);
    if (activePeople.length === 0) {
      toast.error('Tidak ada jadwal kelas yang sedang berlangsung saat ini.');
      return false;
    }

    const rows: (AbsenPayload & { hari: string; sesi: string })[] =
      activePeople.map((p) => ({
        tgl: todayIso(),
        nama: p.nama,
        peran: p.peran,
        lokasi: p.lokasi || lokasi,
        hari: p.hari,
        sesi: p.sesi,
        st: draft[personScheduleKey(p)] ?? p.status ?? 'Tidak Hadir',
      }));

    try {
      await apiSend<AbsenResult>('/absensi', 'POST', rows);
      await Promise.all([reloadHistory(), reloadToday()]);
      toast.success('Absensi sesi aktif berhasil tersimpan.');
      return true;
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : 'Gagal menyimpan absensi.',
      );
      return false;
    }
  }

  return {
    admin,
    lokasi,
    absen,
    locations,
    people,
    loading,
    submitAttendance,
  };
}

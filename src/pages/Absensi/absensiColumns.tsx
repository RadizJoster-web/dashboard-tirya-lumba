import { ClipboardCheck, Clock, Lock, MapPin, Users } from 'lucide-react';
import type { DataTableColumn } from '../../components/ui/DataTable';
import { Button } from '../../components/ui';
import type { ClassScheduleItem } from './useAbsensiData';

function dayBadge(offset: number): string | null {
  if (offset === 0) return 'Hari Ini';
  if (offset === 1) return 'Besok';
  return null;
}

export function buildAbsensiColumns(
  admin: boolean,
  onOpenClass: (cls: ClassScheduleItem) => void,
): DataTableColumn<ClassScheduleItem>[] {
  const cols: DataTableColumn<ClassScheduleItem>[] = [
    {
      key: 'jadwal',
      header: 'Hari & Jam Sesi',
      width: admin ? '28%' : '34%',
      primary: true,
      render: (c) => {
        const tag = dayBadge(c.dayOffset);
        return (
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-[#1D3557]">
                {c.hari} · {c.sesi}
              </span>
              {tag && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    c.dayOffset === 0
                      ? 'bg-sky-50 text-[#0077B6]'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {tag}
                </span>
              )}
            </div>
            <span className="flex items-center gap-1 text-xs text-slate-500 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {c.startTime && c.endTime
                ? `${c.startTime} – ${c.endTime} WIB`
                : 'Jam sesi belum diatur'}
            </span>
          </div>
        );
      },
    },
  ];

  if (admin) {
    cols.push({
      key: 'lokasi',
      header: 'Lokasi Kolam',
      width: '22%',
      render: (c) => (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
          <MapPin className="h-3.5 w-3.5 text-[#0077B6]" />
          {c.lokasi}
        </span>
      ),
    });
  }

  cols.push(
    {
      key: 'peserta',
      header: 'Pelatih & Murid',
      width: admin ? '26%' : '36%',
      render: (c) => (
        <div className="space-y-0.5">
          <span className="block text-sm font-semibold text-[#1D3557] truncate">
            {c.instructor.nama}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
            <Users className="h-3.5 w-3.5 text-slate-400" />
            {c.students.length} Murid terdaftar
          </span>
        </div>
      ),
    },
    {
      key: 'aksi',
      header: 'Presensi Kelas',
      width: admin ? '24%' : '30%',
      align: 'right',
      render: (c) =>
        c.canAttend ? (
          <Button
            variant="primary"
            size="sm"
            onClick={() => onOpenClass(c)}
            className="inline-flex items-center gap-1.5"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Buka Absensi
          </Button>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
            <Lock className="h-3 w-3" />
            {c.statusLabel}
          </span>
        ),
    },
  );

  return cols;
}

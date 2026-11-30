import { useMemo, useState } from 'react';
import DataTable from '../../components/ui/DataTable';
import { AbsensiToolbar } from './AbsensiToolbar';
import { buildAbsensiColumns } from './absensiColumns';
import AbsensiClassModal from './AbsensiClassModal';
import type { ClassScheduleItem } from './useAbsensiData';

interface AbsensiManagerViewProps {
  admin: boolean;
  lokasi: string;
  locations: string[];
  classes: ClassScheduleItem[];
  onSaveClass: (
    cls: ClassScheduleItem,
    draft: Record<string, 'Hadir' | 'Tidak Hadir'>,
  ) => Promise<boolean>;
}

export default function AbsensiManagerView({
  admin,
  lokasi,
  locations,
  classes,
  onSaveClass,
}: AbsensiManagerViewProps) {
  const [selectedDay, setSelectedDay] = useState<string>('ALL');
  const [selectedLocation, setSelectedLocation] = useState<string>('ALL');
  const [openedClass, setOpenedClass] = useState<ClassScheduleItem | null>(null);

  const visibleClasses = useMemo(
    () =>
      classes.filter(
        (c) =>
          (selectedDay === 'ALL' || c.hari === selectedDay) &&
          (selectedLocation === 'ALL' || c.lokasi === selectedLocation),
      ),
    [classes, selectedDay, selectedLocation],
  );

  const activeCount = useMemo(
    () => visibleClasses.filter((c) => c.canAttend).length,
    [visibleClasses],
  );

  const columns = useMemo(
    () => buildAbsensiColumns(admin, (cls) => setOpenedClass(cls)),
    [admin],
  );

  return (
    <div className="space-y-4">
      <AbsensiToolbar
        admin={admin}
        lokasi={lokasi}
        locations={locations}
        selectedLocation={selectedLocation}
        onSelectLocation={setSelectedLocation}
        totalClasses={visibleClasses.length}
        activeCount={activeCount}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
      />

      <div className="anim-enter-2">
        <DataTable
          columns={columns}
          rows={visibleClasses}
          rowKey={(c) => c.id}
          emptyText="Belum ada jadwal kelas (pelatih beserta murid) yang terdaftar."
        />
      </div>

      <AbsensiClassModal
        cls={openedClass}
        onClose={() => setOpenedClass(null)}
        onSave={onSaveClass}
      />
    </div>
  );
}

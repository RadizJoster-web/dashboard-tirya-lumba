import { useMemo, useState } from 'react';
import DataTable from '../../components/ui/DataTable';
import { AbsensiToolbar } from './AbsensiToolbar';
import { buildAbsensiColumns } from './absensiColumns';
import { personScheduleKey, type AbsensiTodayItem } from './useAbsensiData';

interface AbsensiManagerViewProps {
  lokasi: string;
  people: AbsensiTodayItem[];
  onSave: (
    draft: Record<string, 'Hadir' | 'Tidak Hadir'>,
  ) => Promise<boolean>;
}

export default function AbsensiManagerView({
  lokasi,
  people,
  onSave,
}: AbsensiManagerViewProps) {
  const [draft, setDraft] = useState<Record<string, 'Hadir' | 'Tidak Hadir'>>({});
  const [selectedDay, setSelectedDay] = useState<string>('ALL');
  const [saving, setSaving] = useState(false);

  const visiblePeople = useMemo(
    () =>
      selectedDay === 'ALL'
        ? people
        : people.filter((p) => p.hari === selectedDay),
    [people, selectedDay],
  );

  const activePeople = useMemo(
    () => people.filter((p) => p.canAttend),
    [people],
  );

  async function handleSave() {
    setSaving(true);
    const success = await onSave(draft);
    if (success) setDraft({});
    setSaving(false);
  }

  function markAll(status: 'Hadir' | 'Tidak Hadir') {
    const nextDraft: Record<string, 'Hadir' | 'Tidak Hadir'> = { ...draft };
    for (const p of activePeople) {
      nextDraft[personScheduleKey(p)] = status;
    }
    setDraft(nextDraft);
  }

  const columns = useMemo(
    () =>
      buildAbsensiColumns(lokasi, draft, (key, status) =>
        setDraft((prev) => ({ ...prev, [key]: status })),
      ),
    [lokasi, draft],
  );

  return (
    <div className="space-y-4">
      <AbsensiToolbar
        lokasi={lokasi}
        totalPeople={visiblePeople.length}
        activeCount={activePeople.length}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
        saving={saving}
        onMarkAll={markAll}
        onSave={handleSave}
      />

      <div className="anim-enter-2">
        <DataTable
          columns={columns}
          rows={visiblePeople}
          rowKey={personScheduleKey}
          emptyText="Belum ada jadwal kelas murid atau pelatih yang terdaftar."
        />
      </div>
    </div>
  );
}

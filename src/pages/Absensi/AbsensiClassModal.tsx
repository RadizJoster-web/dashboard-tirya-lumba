import { useState } from 'react';
import Modal from '../../components/ui/Modal';
import { Button, RoleTag } from '../../components/ui';
import {
  memberKey,
  type ClassMemberItem,
  type ClassScheduleItem,
} from './useAbsensiData';

interface AbsensiClassModalProps {
  cls: ClassScheduleItem | null;
  onClose: () => void;
  onSave: (
    cls: ClassScheduleItem,
    draft: Record<string, 'Hadir' | 'Tidak Hadir'>,
  ) => Promise<boolean>;
}

function MemberRow({
  member,
  status,
  onChange,
}: {
  member: ClassMemberItem;
  status: 'Hadir' | 'Tidak Hadir';
  onChange: (next: 'Hadir' | 'Tidak Hadir') => void;
}) {
  const isHadir = status === 'Hadir';
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5">
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-[#1D3557]">
          {member.nama}
        </p>
        <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
          <RoleTag role={member.peran === 'Pelatih' ? 'instructor' : 'student'}>
            {member.peran}
          </RoleTag>
          {member.isAtlit && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
              Atlit · Tidak Hadir = Hangus
            </span>
          )}
        </div>
      </div>

      <div className="inline-flex shrink-0 rounded-full border border-gray-200 bg-white p-0.5 shadow-2xs">
        <button
          type="button"
          onClick={() => onChange('Hadir')}
          className={`rounded-full px-3 py-1 text-xs font-bold transition-all cursor-pointer ${
            isHadir
              ? 'bg-[#DCFCE7] text-[#166534]'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          Hadir
        </button>
        <button
          type="button"
          onClick={() => onChange('Tidak Hadir')}
          className={`rounded-full px-3 py-1 text-xs font-bold transition-all cursor-pointer ${
            !isHadir
              ? 'bg-[#FFE4DF] text-[#C93B2B]'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          Tidak Hadir
        </button>
      </div>
    </div>
  );
}

export default function AbsensiClassModal({
  cls,
  onClose,
  onSave,
}: AbsensiClassModalProps) {
  const [draft, setDraft] = useState<Record<string, 'Hadir' | 'Tidak Hadir'>>({});
  const [saving, setSaving] = useState(false);

  if (!cls) return null;

  const members: ClassMemberItem[] = [cls.instructor, ...cls.students];

  function markAll(status: 'Hadir' | 'Tidak Hadir') {
    const next: Record<string, 'Hadir' | 'Tidak Hadir'> = {};
    for (const m of members) next[memberKey(m)] = status;
    setDraft(next);
  }

  async function handleSave() {
    if (!cls) return;
    setSaving(true);
    const ok = await onSave(cls, draft);
    setSaving(false);
    if (ok) {
      setDraft({});
      onClose();
    }
  }

  return (
    <Modal
      title={`Presensi Kelas · ${cls.hari} ${cls.sesi}`}
      description={`${cls.lokasi}${cls.startTime && cls.endTime ? ` · ${cls.startTime}–${cls.endTime} WIB` : ''}`}
      onClose={onClose}
      size="md"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={saving}>
            Batal
          </Button>
          <Button variant="primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Menyimpan…' : 'Simpan Presensi Kelas'}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500">
            1 Pelatih & {cls.students.length} Murid
          </span>
          <div className="flex items-center gap-1.5">
            <Button variant="ghost" size="sm" onClick={() => markAll('Hadir')}>
              Semua Hadir
            </Button>
            <Button variant="ghost" size="sm" onClick={() => markAll('Tidak Hadir')}>
              Reset
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          {members.map((m) => {
            const key = memberKey(m);
            return (
              <MemberRow
                key={key}
                member={m}
                status={draft[key] ?? m.status ?? 'Tidak Hadir'}
                onChange={(next) =>
                  setDraft((prev) => ({ ...prev, [key]: next }))
                }
              />
            );
          })}
        </div>
      </div>
    </Modal>
  );
}

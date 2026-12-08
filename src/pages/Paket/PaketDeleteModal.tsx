import { AlertTriangle } from 'lucide-react';
import { Button, Modal } from '../../components/ui';
import { formatRp } from '../../lib/format';
import type { ServerPackage } from '../../lib/api/types';
import { ageLabel, isAtlitPackage } from './paketHelpers';

interface PaketDeleteModalProps {
  pkg: ServerPackage;
  locationName: string;
  saving: boolean;
  onCancel: () => void;
  onConfirm: () => Promise<void>;
}

export default function PaketDeleteModal({
  pkg,
  locationName,
  saving,
  onCancel,
  onConfirm,
}: PaketDeleteModalProps) {
  return (
    <Modal
      title="Hapus Paket Kursus?"
      description={`Lokasi: ${locationName}`}
      onClose={onCancel}
      size="sm"
      closeOnBackdrop={false}
      footer={
        <>
          <Button type="button" variant="secondary" size="sm" autoFocus onClick={onCancel} disabled={saving}>
            Batal
          </Button>
          <Button type="button" variant="danger" size="sm" onClick={() => void onConfirm()} disabled={saving}>
            {saving ? 'Menghapus…' : 'Ya, Hapus Paket'}
          </Button>
        </>
      }
    >
      <div className="space-y-3.5">
        <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50/70 p-3.5">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-rose-600" />
          <div className="text-xs text-rose-900 space-y-1">
            <p className="font-bold">
              Paket {pkg.type} ({ageLabel(pkg.ageCategory)}) akan dihapus dari katalog kolam ini.
            </p>
            <p className="text-rose-700/90">
              Calon murid baru tidak lagi melihat pilihan paket ini di halaman pendaftaran.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs flex items-center justify-between">
          <span className="text-slate-500 font-medium">
            {pkg.type} · {isAtlitPackage(pkg.type) ? 'Bulanan' : `${pkg.sessionCount ?? 4} Sesi`}
          </span>
          <span className="font-display font-bold text-[#1D3557] tabular-nums">
            {formatRp(pkg.price)}
          </span>
        </div>
      </div>
    </Modal>
  );
}

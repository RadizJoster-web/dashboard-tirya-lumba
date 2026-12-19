import Modal from '../../components/ui/Modal';
import { Button } from '../../components/ui';
import type { ServerPoolManager } from '../../lib/api/types';

interface PengelolaDeleteModalProps {
  target: ServerPoolManager | null;
  saving: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function PengelolaDeleteModal({
  target,
  saving,
  onClose,
  onConfirm,
}: PengelolaDeleteModalProps) {
  if (!target) return null;

  return (
    <Modal
      title="Hapus Pengelola Kolam"
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Batal
          </Button>
          <Button
            variant="danger"
            size="sm"
            disabled={saving}
            onClick={onConfirm}
          >
            {saving ? 'Menghapus…' : 'Hapus'}
          </Button>
        </>
      }
    >
      <p className="text-sm text-slate-600 leading-relaxed">
        Yakin ingin menghapus akun pengelola{' '}
        <strong className="text-[#1D3557]">{target.fullName}</strong>? Akun ini tidak akan bisa
        digunakan lagi untuk masuk ke dashboard.
      </p>
    </Modal>
  );
}

import { useState } from 'react';
import { Banknote, Plus } from 'lucide-react';
import { Button, Modal, PageHeader } from '../../components/ui';
import { SkeletonHeader, SkeletonPage, SkeletonTable } from '../../components/loading';
import { usePembayaranData } from './usePembayaranData';
import PaymentChannelCard from './PaymentChannelCard';
import PaymentChannelFormModal from './PaymentChannelFormModal';
import type { PaymentChannelPayload, ServerPaymentChannel } from './types';

export default function Pembayaran() {
  const { channels, loading, saving, saveChannel, toggleActive, deleteChannel } = usePembayaranData();
  const [formTarget, setFormTarget] = useState<'new' | ServerPaymentChannel | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ServerPaymentChannel | null>(null);

  if (loading && channels.length === 0) {
    return (
      <SkeletonPage label="Memuat manajemen pembayaran">
        <SkeletonHeader />
        <SkeletonTable rows={3} cols={3} />
      </SkeletonPage>
    );
  }

  const digitalList = channels.filter((c) => c.category === 'DIGITAL');
  const bankList = channels.filter((c) => c.category === 'BANK_TRANSFER');

  async function handleSave(payload: PaymentChannelPayload) {
    const editId = formTarget && formTarget !== 'new' ? formTarget.id : undefined;
    const ok = await saveChannel(payload, editId);
    if (ok) setFormTarget(null);
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    const ok = await deleteChannel(deleteTarget.id);
    if (ok) setDeleteTarget(null);
  }

  return (
    <div className="space-y-6 pb-12">
      <PageHeader
        title="Manajemen Pembayaran"
        subtitle="Atur media pembayaran manual (Uang Digital / QRIS & Transfer Bank) yang tampil pada form pendaftaran murid"
        actions={
          <Button variant="primary" size="sm" onClick={() => setFormTarget('new')}>
            <Plus size={15} className="mr-1.5" />
            Tambah Metode
          </Button>
        }
      />

      <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 flex items-start gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-100 text-amber-700 shrink-0">
          <Banknote size={18} />
        </span>
        <div className="text-xs text-amber-900">
          <p className="font-bold text-amber-950">Tunai di Kolam (Selalu Aktif)</p>
          <p className="mt-0.5 text-amber-900/90">
            Pembayaran tunai langsung kepada pengelola kolam / kasir selalu tersedia secara otomatis di form pendaftaran dan tidak perlu diatur ulang.
          </p>
        </div>
      </div>

      <section className="space-y-3">
        <h3 className="font-display text-sm font-bold text-[#1D3557]">
          Uang Digital &amp; QRIS ({digitalList.length})
        </h3>
        {digitalList.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-6 text-center text-xs text-slate-400">
            Belum ada media Uang Digital / QRIS terdaftar.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {digitalList.map((item) => (
              <PaymentChannelCard
                key={item.id}
                item={item}
                saving={saving}
                onEdit={setFormTarget}
                onToggle={(it) => void toggleActive(it)}
                onDelete={setDeleteTarget}
              />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h3 className="font-display text-sm font-bold text-[#1D3557]">
          Transfer Bank ({bankList.length})
        </h3>
        {bankList.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-6 text-center text-xs text-slate-400">
            Belum ada rekening Transfer Bank terdaftar.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bankList.map((item) => (
              <PaymentChannelCard
                key={item.id}
                item={item}
                saving={saving}
                onEdit={setFormTarget}
                onToggle={(it) => void toggleActive(it)}
                onDelete={setDeleteTarget}
              />
            ))}
          </div>
        )}
      </section>

      {formTarget && (
        <PaymentChannelFormModal
          initial={formTarget === 'new' ? null : formTarget}
          saving={saving}
          onClose={() => setFormTarget(null)}
          onSubmit={handleSave}
        />
      )}

      {deleteTarget && (
        <Modal
          title="Hapus Metode Pembayaran?"
          description={deleteTarget.name}
          onClose={() => setDeleteTarget(null)}
          size="sm"
          footer={
            <>
              <Button variant="secondary" size="sm" onClick={() => setDeleteTarget(null)} disabled={saving}>Batal</Button>
              <Button variant="danger" size="sm" onClick={() => void handleConfirmDelete()} disabled={saving}>
                {saving ? 'Menghapus…' : 'Ya, Hapus'}
              </Button>
            </>
          }
        >
          <p className="text-xs text-slate-600">
            Media pembayaran <strong>{deleteTarget.name}</strong> tidak akan lagi muncul di halaman pendaftaran murid.
          </p>
        </Modal>
      )}
    </div>
  );
}

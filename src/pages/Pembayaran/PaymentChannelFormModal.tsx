import { useState, type FormEvent } from 'react';
import { Button, Modal } from '../../components/ui';
import PaymentQrUploader from './PaymentQrUploader';
import type { PaymentChannelCategory, PaymentChannelPayload, ServerPaymentChannel } from './types';

interface Props {
  initial: ServerPaymentChannel | null;
  saving: boolean;
  onClose: () => void;
  onSubmit: (payload: PaymentChannelPayload) => Promise<void>;
}

const INPUT =
  'mt-1 block w-full rounded-xl border border-gray-200 bg-slate-50/50 px-3.5 py-2 text-xs font-semibold text-[#1D3557] focus:bg-white focus:border-[#0077B6] focus:outline-hidden focus:ring-2 focus:ring-[#00B4D8]/25 transition-colors';

export default function PaymentChannelFormModal({ initial, saving, onClose, onSubmit }: Props) {
  const [category, setCategory] = useState<PaymentChannelCategory>(initial?.category ?? 'DIGITAL');
  const [name, setName] = useState(initial?.name ?? '');
  const [accountNumber, setAccountNumber] = useState(initial?.accountNumber ?? '');
  const [accountHolder, setAccountHolder] = useState(initial?.accountHolder ?? '');
  const [qrImageUrl, setQrImageUrl] = useState(initial?.qrImageUrl ?? '');
  const [instructions, setInstructions] = useState(initial?.instructions ?? '');
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Nama media pembayaran wajib diisi.');
      return;
    }
    if (category === 'BANK_TRANSFER' && (!accountNumber.trim() || !accountHolder.trim())) {
      setError('Nomor rekening dan atas nama wajib diisi untuk Transfer Bank.');
      return;
    }
    if (category === 'DIGITAL' && !qrImageUrl.trim() && !accountNumber.trim()) {
      setError('Uang Digital wajib mengunggah gambar QRIS atau mengisi nomor e-wallet.');
      return;
    }
    await onSubmit({
      category,
      name: name.trim(),
      accountNumber: accountNumber.trim() || null,
      accountHolder: accountHolder.trim() || null,
      qrImageUrl: category === 'DIGITAL' ? (qrImageUrl.trim() || null) : null,
      instructions: instructions.trim() || null,
      isActive: initial?.isActive ?? true,
    });
  }

  return (
    <Modal
      title={initial ? `Edit Metode · ${initial.name}` : 'Tambah Metode Pembayaran'}
      description="Atur media pembayaran manual untuk pendaftaran murid"
      onClose={onClose}
      size="md"
      closeOnBackdrop={false}
      footer={
        <>
          <Button type="button" variant="secondary" size="sm" onClick={onClose} disabled={saving}>Batal</Button>
          <Button type="submit" form="payment-channel-form" variant="primary" size="sm" disabled={saving}>
            {saving ? 'Menyimpan…' : initial ? 'Simpan Perubahan' : 'Tambahkan'}
          </Button>
        </>
      }
    >
      <form id="payment-channel-form" onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {([
            { id: 'DIGITAL', label: 'Uang Digital / QRIS' },
            { id: 'BANK_TRANSFER', label: 'Transfer Bank' },
          ] as const).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => { setCategory(opt.id); setError(''); }}
              className={`rounded-xl border-2 px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                category === opt.id
                  ? 'border-[#00B4D8] bg-[#E0FBFC]/50 text-[#0077B6]'
                  : 'border-gray-200 bg-white text-slate-600 hover:border-slate-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div>
          <label htmlFor="pc-name" className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {category === 'DIGITAL' ? 'Nama Media (mis. QRIS, GoPay, DANA, ShopeePay) *' : 'Nama Bank (mis. Bank Mandiri, BCA, BRI) *'}
          </label>
          <input
            id="pc-name" type="text" required value={name} onChange={(e) => setName(e.target.value)}
            placeholder={category === 'DIGITAL' ? 'QRIS Tirya Lumba / GoPay' : 'Bank Mandiri'}
            className={INPUT}
          />
        </div>

        {category === 'DIGITAL' && (
          <PaymentQrUploader value={qrImageUrl} onChange={setQrImageUrl} />
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="pc-num" className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {category === 'BANK_TRANSFER' ? 'Nomor Rekening *' : 'Nomor E-Wallet (Opsional)'}
            </label>
            <input
              id="pc-num" type="text" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)}
              placeholder={category === 'BANK_TRANSFER' ? '123-00-4567890-1' : '0857xxxxxxxx'}
              className={`${INPUT} tabular-nums`}
            />
          </div>
          <div>
            <label htmlFor="pc-holder" className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {category === 'BANK_TRANSFER' ? 'Atas Nama *' : 'Atas Nama (Opsional)'}
            </label>
            <input
              id="pc-holder" type="text" value={accountHolder} onChange={(e) => setAccountHolder(e.target.value)}
              placeholder="PT Tirya Lumba" className={INPUT}
            />
          </div>
        </div>

        <div>
          <label htmlFor="pc-note" className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Catatan Tambahan (Opsional)
          </label>
          <textarea
            id="pc-note" rows={2} value={instructions} onChange={(e) => setInstructions(e.target.value)}
            placeholder="Mis. Cantumkan nama murid pada berita transfer" className={INPUT}
          />
        </div>

        {error && (
          <p className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700">
            {error}
          </p>
        )}
      </form>
    </Modal>
  );
}

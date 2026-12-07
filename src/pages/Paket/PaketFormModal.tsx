import { useState } from 'react';
import type { FormEvent } from 'react';
import Modal from '../../components/ui/Modal';
import { Button } from '../../components/ui';
import type { ServerPackage } from '../../lib/api/types';
import type { PackagePayload } from './usePaketData';

interface PaketFormModalProps {
  locationId: string;
  locationName: string;
  initial: ServerPackage | null;
  saving: boolean;
  onClose: () => void;
  onSubmit: (payload: PackagePayload) => Promise<void>;
}

const INPUT =
  'mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-[#1D3557] focus:border-[#00B4D8] focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/30';

export default function PaketFormModal({
  locationId, locationName, initial, saving, onClose, onSubmit,
}: PaketFormModalProps) {
  const [type, setType] = useState(initial?.type ?? 'Reguler');
  const [ageCategory, setAgeCategory] = useState<'ALL' | 'ANAK' | 'DEWASA'>(initial?.ageCategory ?? 'ALL');
  const [sessionCount, setSessionCount] = useState(String(initial?.sessionCount ?? 4));
  const [price, setPrice] = useState(initial ? String(initial.price) : '');
  const [registrationFee, setRegistrationFee] = useState(String(initial?.registrationFee ?? 100000));
  const [description, setDescription] = useState(initial?.description ?? '');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const numPrice = Number(price);
    const numRegFee = Math.max(0, Number(registrationFee) || 0);
    const numSessions = Math.min(16, Math.max(1, Number(sessionCount) || 4));
    if (!type.trim() || !Number.isFinite(numPrice) || numPrice <= 0) return;

    await onSubmit({
      locationId,
      type: type.trim(),
      ageCategory,
      price: numPrice,
      registrationFee: numRegFee,
      sessionCount: numSessions,
      description: description.trim() || null,
    });
  }

  return (
    <Modal
      title={initial ? `Edit Paket · ${initial.type}` : 'Tambah Paket Kursus'}
      description={`Lokasi: ${locationName}`}
      onClose={onClose}
      size="md"
    >
      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">Jenis Paket *</label>
            <select value={type} onChange={(e) => setType(e.target.value)} className={INPUT}>
              <option value="Reguler">Reguler</option>
              <option value="Privat">Privat</option>
              <option value="Atlit">Atlit / Prestasi</option>
              <option value="Ektrakurikuler">Ektrakurikuler</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">Kategori Usia *</label>
            <select value={ageCategory} onChange={(e) => setAgeCategory(e.target.value as 'ALL' | 'ANAK' | 'DEWASA')} className={INPUT}>
              <option value="ALL">Semua Usia</option>
              <option value="ANAK">Anak (&lt; 15 tahun)</option>
              <option value="DEWASA">Dewasa (≥ 15 tahun)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">Biaya Iuran (Rp) *</label>
            <input type="number" min={1000} step={1000} required value={price} onChange={(e) => setPrice(e.target.value)} placeholder="500000" className={`${INPUT} tabular-nums`} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">Biaya Daftar Baru (Rp) *</label>
            <input type="number" min={0} step={5000} required value={registrationFee} onChange={(e) => setRegistrationFee(e.target.value)} placeholder="100000" className={`${INPUT} tabular-nums`} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">Jumlah Sesi *</label>
            <input type="number" min={1} max={16} required value={sessionCount} onChange={(e) => setSessionCount(e.target.value)} className={`${INPUT} tabular-nums`} />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Benefit / Syarat Paket (Opsional)
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Contoh: Include kartu member, T-shirt, topi renang · 2-20 orang : 1 coach"
            className={INPUT}
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
          <Button type="button" variant="ghost" size="sm" onClick={onClose} disabled={saving}>Batal</Button>
          <Button type="submit" variant="primary" size="sm" disabled={saving}>
            {saving ? 'Menyimpan…' : initial ? 'Simpan Perubahan' : 'Tambahkan Paket'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

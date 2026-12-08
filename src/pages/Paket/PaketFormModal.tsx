import { useState, type FormEvent } from 'react';
import { Button, Modal } from '../../components/ui';
import { formatRp } from '../../lib/format';
import type { ServerPackage } from '../../lib/api/types';
import PaketRadioPickers from './PaketRadioPickers';
import { isAtlitPackage, type AgeCategory } from './paketHelpers';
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
  'mt-1 block w-full rounded-xl border border-gray-200 bg-slate-50/50 px-3.5 py-2 text-xs font-semibold text-[#1D3557] focus:bg-white focus:border-[#0077B6] focus:outline-hidden focus:ring-2 focus:ring-[#00B4D8]/25 transition-colors';

export default function PaketFormModal({
  locationId, locationName, initial, saving, onClose, onSubmit,
}: PaketFormModalProps) {
  const [type, setType] = useState(initial?.type ?? 'Reguler');
  const [ageCategory, setAgeCategory] = useState<AgeCategory>(initial?.ageCategory ?? 'ALL');
  const [sessionCount, setSessionCount] = useState(String(initial?.sessionCount ?? 4));
  const [price, setPrice] = useState(initial ? String(initial.price) : '');
  const [registrationFee, setRegistrationFee] = useState(String(initial?.registrationFee ?? 100000));
  const [description, setDescription] = useState(initial?.description ?? '');
  const [priceError, setPriceError] = useState('');

  const isAtlit = isAtlitPackage(type);
  const numPrice = Number(price) || 0;
  const numRegFee = Math.max(0, Number(registrationFee) || 0);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!Number.isFinite(numPrice) || numPrice < 1000) {
      setPriceError('Masukkan biaya kursus minimal Rp 1.000.');
      return;
    }
    const numSessions = isAtlit ? 8 : Math.min(16, Math.max(1, Number(sessionCount) || 4));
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
      size="lg"
      closeOnBackdrop={false}
      footer={
        <>
          <Button type="button" variant="secondary" size="sm" onClick={onClose} disabled={saving}>Batal</Button>
          <Button type="submit" form="paket-form" variant="primary" size="sm" disabled={saving}>
            {saving ? 'Menyimpan…' : initial ? 'Simpan Perubahan' : 'Tambahkan Paket'}
          </Button>
        </>
      }
    >
      <form id="paket-form" onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        <PaketRadioPickers type={type} onTypeChange={setType} ageCategory={ageCategory} onAgeCategoryChange={setAgeCategory} />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div>
            <label htmlFor="pkg-price" className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {isAtlit ? 'Biaya Iuran / Bulan (Rp) *' : 'Biaya Iuran / Kursus (Rp) *'}
            </label>
            <input
              id="pkg-price" name="price" type="text" inputMode="numeric" required autoFocus={!initial}
              value={price} aria-invalid={Boolean(priceError)} aria-describedby="pkg-price-hint"
              onChange={(e) => { setPrice(e.target.value.replace(/[^\d]/g, '')); if (priceError) setPriceError(''); }}
              onBlur={() => { if (price && numPrice < 1000) setPriceError('Minimal Rp 1.000.'); }}
              placeholder="500000" className={`${INPUT} tabular-nums`}
            />
            <span id="pkg-price-hint" className={`mt-1 block text-[11px] ${priceError ? 'text-rose-600 font-semibold' : 'text-slate-400'}`}>
              {priceError || (numPrice > 0 ? `Format: ${formatRp(numPrice)}` : 'Tanpa titik/koma, mis. 500000')}
            </span>
          </div>

          <div>
            <label htmlFor="pkg-regfee" className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Biaya Daftar Baru (Rp) *
            </label>
            <input
              id="pkg-regfee" name="registrationFee" type="text" inputMode="numeric" required
              value={registrationFee} aria-describedby="pkg-regfee-hint"
              onChange={(e) => setRegistrationFee(e.target.value.replace(/[^\d]/g, ''))}
              placeholder="100000" className={`${INPUT} tabular-nums`}
            />
            <span id="pkg-regfee-hint" className="mt-1 block text-[11px] text-slate-400">
              {numRegFee > 0 ? `Murid baru: +${formatRp(numRegFee)}` : 'Gratis biaya pendaftaran'}
            </span>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {isAtlit ? 'Sistem Paket' : 'Jumlah Sesi (1–16) *'}
            </span>
            {isAtlit ? (
              <div className="mt-1 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-900">
                <strong className="block">Per Bulan (2×/minggu)</strong>
                <span className="text-[11px] text-amber-800/90">Tidak memakai kuota sesi.</span>
              </div>
            ) : (
              <>
                <input
                  id="pkg-sessions" name="sessionCount" type="number" min={1} max={16} required
                  value={sessionCount} onChange={(e) => setSessionCount(e.target.value)}
                  className={`${INPUT} tabular-nums`}
                />
                <div className="mt-1 flex items-center gap-1">
                  {[4, 8, 12, 16].map((n) => (
                    <button
                      key={n} type="button" onClick={() => setSessionCount(String(n))}
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                        Number(sessionCount) === n ? 'bg-[#0077B6] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {n}x
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="pkg-desc" className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Benefit / Ketentuan Paket (Opsional)
          </label>
          <textarea
            id="pkg-desc" name="description" rows={2} value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Contoh: Include kartu member, T-shirt, topi renang · Minimal 3 siswa"
            className={INPUT}
          />
        </div>
      </form>
    </Modal>
  );
}

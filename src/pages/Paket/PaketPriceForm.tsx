import { useState } from 'react';
import type { FormEvent } from 'react';
import { toast } from 'sonner';
import { Button } from '../../components/ui';
import type { ServerLocation } from '../../lib/api/types';
import type { PriceForm } from './types';
import { PaketPriceCard } from './PaketPriceCard';

interface PaketPriceFormProps {
  locations: ServerLocation[];
  activeLocationId: string;
  savedPrices: PriceForm;
  saving: boolean;
  canSave: boolean;
  onLocationChange: (id: string) => void;
  onSubmit: (prices: PriceForm) => Promise<boolean>;
}

const INPUT_CLS =
  'mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-bold text-[#1D3557] focus:border-[#00B4D8] focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/30 tabular-nums';

export default function PaketPriceForm({
  locations, activeLocationId, savedPrices, saving, canSave, onLocationChange, onSubmit,
}: PaketPriceFormProps) {
  const [draft, setDraft] = useState<PriceForm | null>(null);
  const prices = draft ?? savedPrices;

  const patch = (partial: Partial<PriceForm>) => setDraft({ ...prices, ...partial });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!activeLocationId) {
      toast.error('Pilih lokasi kolam renang terlebih dahulu.');
      return;
    }
    const ok = await onSubmit(prices);
    if (ok) setDraft(null);
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="anim-enter rounded-xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
        <div>
          <h3 className="font-display text-base font-bold text-[#1D3557]">Form Tarif Paket per Kolam</h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Kosongkan paket yang tidak tersedia (mis. kolam Non-Mitra cukup isi Privat).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <label className="text-xs font-semibold text-slate-500 whitespace-nowrap">Biaya Daftar (Rp):</label>
            <input
              type="number"
              min={0}
              step={5000}
              value={prices.registrationFee}
              onChange={(e) => patch({ registrationFee: e.target.value })}
              className="w-28 rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-bold text-[#1D3557] tabular-nums"
            />
          </div>
          <select
            value={activeLocationId}
            onChange={(e) => { setDraft(null); onLocationChange(e.target.value); }}
            required
            className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1D3557] shadow-2xs cursor-pointer"
          >
            <option value="">Pilih Lokasi Kolam</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>{loc.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4 pt-1">
        <PaketPriceCard
          title="Reguler"
          badgeText="4 Sesi"
          value={prices.Reguler}
          staggerClass="anim-enter-1"
          onChange={(v) => patch({ Reguler: v })}
          extra={
            <label className="flex items-center gap-2 text-[11px] font-medium text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={prices.splitRegulerAge}
                onChange={(e) => patch({ splitRegulerAge: e.target.checked })}
                className="rounded border-slate-300 text-[#0077B6]"
              />
              <span>Bedakan Anak &amp; Dewasa</span>
            </label>
          }
        >
          {prices.splitRegulerAge ? (
            <div className="space-y-2">
              <div>
                <label className="block text-[10px] font-semibold uppercase text-slate-400">Anak (&lt; 15 thn)</label>
                <input type="number" min={0} step={1000} value={prices.RegulerAnak} onChange={(e) => patch({ RegulerAnak: e.target.value })} placeholder="Tarif Anak" className={INPUT_CLS} />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase text-slate-400">Dewasa (≥ 15 thn)</label>
                <input type="number" min={0} step={1000} value={prices.RegulerDewasa} onChange={(e) => patch({ RegulerDewasa: e.target.value })} placeholder="Tarif Dewasa" className={INPUT_CLS} />
              </div>
            </div>
          ) : undefined}
        </PaketPriceCard>

        <PaketPriceCard title="Privat" badgeText="4 Sesi · Semua Usia" value={prices.Privat} staggerClass="anim-enter-2" onChange={(v) => patch({ Privat: v })} />

        <PaketPriceCard
          title="Atlit"
          badgeText={`${prices.AtlitSessions || 4} Sesi Fleksibel`}
          value={prices.Atlit}
          staggerClass="anim-enter-3"
          onChange={(v) => patch({ Atlit: v })}
          extra={
            <div className="flex items-center justify-between gap-2">
              <label className="text-[11px] font-medium text-slate-500">Jumlah Sesi:</label>
              <input
                type="number"
                min={1}
                max={10}
                value={prices.AtlitSessions}
                onChange={(e) => patch({ AtlitSessions: e.target.value })}
                className="w-16 rounded-md border border-gray-300 bg-white px-2 py-1 text-xs font-bold text-[#1D3557] tabular-nums"
              />
            </div>
          }
        />

        <PaketPriceCard title="Ektrakurikuler" badgeText="4 Sesi" value={prices.Ektrakurikuler} staggerClass="anim-enter-4" onChange={(v) => patch({ Ektrakurikuler: v })} />
      </div>

      <div className="flex items-center justify-end pt-2 border-t border-gray-100">
        <Button type="submit" size="sm" disabled={saving || !canSave || !activeLocationId}>
          {saving ? 'Menyimpan Paket…' : 'Simpan Perubahan Paket'}
        </Button>
      </div>
    </form>
  );
}

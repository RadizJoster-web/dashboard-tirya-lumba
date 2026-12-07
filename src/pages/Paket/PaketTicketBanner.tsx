import { useEffect, useState, type FormEvent } from 'react';
import { Check, RotateCcw, Save, Ticket } from 'lucide-react';
import { Button } from '../../components/ui';

interface PaketTicketBannerProps {
  locationId: string;
  initialTicketInfo: string | null | undefined;
  saving: boolean;
  onSave: (locationId: string, ticketInfo: string) => Promise<boolean>;
}

export default function PaketTicketBanner({
  locationId,
  initialTicketInfo,
  saving,
  onSave,
}: PaketTicketBannerProps) {
  const savedValue = initialTicketInfo ?? '';
  const [draft, setDraft] = useState(savedValue);

  useEffect(() => {
    setDraft(initialTicketInfo ?? '');
  }, [locationId, initialTicketInfo]);

  const isDirty = draft !== savedValue;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isDirty || saving) return;
    void onSave(locationId, draft);
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="ticket-banner-heading"
      className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E0FBFC] text-[#0077B6]">
            <Ticket size={15} />
          </span>
          <div>
            <h3 id="ticket-banner-heading" className="font-display text-sm font-bold text-[#1D3557]">
              Info Tiket Masuk &amp; Fasilitas Kolam
            </h3>
            <p id="ticket-banner-help" className="text-[11px] text-slate-500">
              Ditampilkan pada Langkah 2 formulir pendaftaran murid di website utama.
            </p>
          </div>
        </div>

        <span
          role="status"
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
            isDirty
              ? 'bg-amber-50 text-amber-700 border border-amber-200'
              : 'bg-emerald-50 text-emerald-700'
          }`}
        >
          {isDirty ? (
            'Perubahan belum disimpan'
          ) : (
            <>
              <Check size={12} /> Tersimpan
            </>
          )}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5">
        <label htmlFor="pool-ticket-info" className="sr-only">
          Catatan tiket masuk dan fasilitas kolam
        </label>
        <input
          id="pool-ticket-info"
          name="ticketInfo"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-describedby="ticket-banner-help"
          placeholder="Contoh: Gratis tiket masuk murid · Pendamping Rp 15.000 · Kolam 25m x 10m"
          className="flex-1 rounded-xl border border-gray-200 bg-slate-50/60 px-3.5 py-2 text-xs font-medium text-[#1D3557] placeholder:text-slate-400 focus:bg-white focus:border-[#0077B6] focus:outline-hidden focus:ring-2 focus:ring-[#00B4D8]/25 transition-colors"
        />
        <div className="flex items-center gap-2 shrink-0">
          {isDirty && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={saving}
              onClick={() => setDraft(savedValue)}
            >
              <RotateCcw size={13} /> Reset
            </Button>
          )}
          <Button
            type="submit"
            variant={isDirty ? 'primary' : 'secondary'}
            size="sm"
            disabled={saving || !isDirty}
          >
            <Save size={13} /> {saving ? 'Menyimpan…' : 'Simpan Info'}
          </Button>
        </div>
      </div>
    </form>
  );
}

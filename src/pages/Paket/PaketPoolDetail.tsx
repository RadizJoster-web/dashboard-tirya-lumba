import { useEffect, useState } from 'react';
import { ArrowLeft, Pencil, Plus, Save, Ticket, Trash2 } from 'lucide-react';
import { Button, RoleTag } from '../../components/ui';
import { formatRp } from '../../lib/format';
import type { ServerLocation, ServerPackage } from '../../lib/api/types';
import PaketFormModal from './PaketFormModal';
import type { PackagePayload } from './usePaketData';

interface PaketPoolDetailProps {
  location: ServerLocation;
  packages: ServerPackage[];
  saving: boolean;
  onBack: () => void;
  onSavePackage: (payload: PackagePayload, editId?: string) => Promise<boolean>;
  onDeletePackage: (id: string) => Promise<boolean>;
  onSaveTicketInfo: (locationId: string, ticketInfo: string) => Promise<boolean>;
}

const ageLabel = (cat?: string) =>
  cat === 'ANAK' ? 'Anak (< 15 thn)' : cat === 'DEWASA' ? 'Dewasa (≥ 15 thn)' : 'Semua Usia';

export default function PaketPoolDetail({
  location, packages, saving, onBack, onSavePackage, onDeletePackage, onSaveTicketInfo,
}: PaketPoolDetailProps) {
  const [ticketDraft, setTicketDraft] = useState(location.ticketInfo ?? '');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState<ServerPackage | null>(null);

  useEffect(() => {
    setTicketDraft(location.ticketInfo ?? '');
  }, [location.id, location.ticketInfo]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs">
        <div className="flex items-start gap-3">
          <Button variant="ghost" size="sm" onClick={onBack} className="mt-0.5 shrink-0">
            <ArrowLeft className="w-4 h-4 mr-1" /> Kembali
          </Button>
          <div>
            <h3 className="font-display text-lg font-bold text-[#1D3557]">{location.name}</h3>
            <p className="text-xs text-slate-500">
              {location.category || 'Kolam Renang'} · {packages.length} paket kursus aktif
            </p>
          </div>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => { setEditingPkg(null); setModalOpen(true); }}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Tambah Paket
        </Button>
      </div>

      {/* Info Tiket Masuk & Fasilitas Kolam */}
      <div className="rounded-2xl border border-sky-200/80 bg-sky-50/50 p-4 sm:p-5 space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0077B6]">
          <Ticket className="w-4 h-4" /> Info Tiket Masuk &amp; Fasilitas Kolam
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={ticketDraft}
            onChange={(e) => setTicketDraft(e.target.value)}
            placeholder="Contoh: Gratis tiket masuk murid; pendamping Rp 15.000 · Kolam 25m x 10m"
            className="flex-1 rounded-xl border border-sky-200 bg-white px-3.5 py-2 text-xs font-medium text-[#1D3557] focus:border-[#00B4D8] focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/30"
          />
          <Button
            variant="primary"
            size="sm"
            disabled={saving || ticketDraft === (location.ticketInfo ?? '')}
            onClick={() => void onSaveTicketInfo(location.id, ticketDraft)}
            className="inline-flex items-center gap-1.5 shrink-0"
          >
            <Save className="w-3.5 h-3.5" /> Simpan Info
          </Button>
        </div>
      </div>

      {/* Daftar Paket Kolam (Wide Cards) */}
      {packages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-600">Belum ada paket kursus di kolam ini.</p>
          <p className="text-xs text-slate-400">Klik tombol &ldquo;Tambah Paket&rdquo; di atas untuk menambahkan Reguler, Privat, atau Atlit.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {packages.map((pkg) => (
            <div key={pkg.id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs flex flex-col justify-between gap-4 hover:border-[#00B4D8]/60 transition-colors">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <RoleTag role="student">{pkg.type}</RoleTag>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {ageLabel(pkg.ageCategory)}
                    </span>
                    <span className="rounded-full bg-[#E0FBFC] px-2.5 py-0.5 text-[11px] font-bold text-[#0077B6]">
                      {pkg.sessionCount ?? 4} Sesi
                    </span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button variant="ghost" size="sm" onClick={() => { setEditingPkg(pkg); setModalOpen(true); }} title="Edit paket">
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={saving}
                      onClick={() => {
                        if (window.confirm(`Hapus paket ${pkg.type} (${ageLabel(pkg.ageCategory)})?`)) {
                          void onDeletePackage(pkg.id);
                        }
                      }}
                      title="Hapus paket"
                      className="text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50/80 p-3 border border-slate-100">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">Biaya Iuran / Kursus</span>
                    <span className="font-display text-lg font-extrabold text-[#1D3557] tabular-nums">{formatRp(pkg.price)}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">Biaya Pendaftaran Baru</span>
                    <span className="font-display text-base font-bold text-[#0077B6] tabular-nums">{formatRp(pkg.registrationFee ?? 100000)}</span>
                  </div>
                </div>

                {pkg.description && (
                  <p className="text-xs text-slate-600 bg-amber-50/60 border border-amber-200/60 rounded-lg px-3 py-2 leading-relaxed">
                    <strong className="text-amber-900">Benefit / Catatan:</strong> {pkg.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <PaketFormModal
          locationId={location.id}
          locationName={location.name}
          initial={editingPkg}
          saving={saving}
          onClose={() => { setModalOpen(false); setEditingPkg(null); }}
          onSubmit={async (payload) => {
            const ok = await onSavePackage(payload, editingPkg?.id);
            if (ok) { setModalOpen(false); setEditingPkg(null); }
          }}
        />
      )}
    </div>
  );
}

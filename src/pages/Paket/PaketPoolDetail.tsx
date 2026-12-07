import { useState } from 'react';
import { ArrowLeft, MapPin, Plus, Sparkles } from 'lucide-react';
import { Button } from '../../components/ui';
import type { ServerPackage } from '../../lib/api/types';
import PaketCardItem from './PaketCardItem';
import PaketDeleteModal from './PaketDeleteModal';
import PaketFormModal from './PaketFormModal';
import PaketTicketBanner from './PaketTicketBanner';
import { QUICK_ADD_PRESETS, type PackagePreset } from './paketHelpers';
import type { EnrichedPoolLocation, PackagePayload } from './usePaketData';

interface PaketPoolDetailProps {
  location: EnrichedPoolLocation;
  allLocations: EnrichedPoolLocation[];
  saving: boolean;
  onBack: () => void;
  onSwitchPool: (locationId: string) => void;
  onSavePackage: (payload: PackagePayload, editId?: string) => Promise<boolean>;
  onDeletePackage: (id: string) => Promise<boolean>;
  onSaveTicketInfo: (locationId: string, ticketInfo: string) => Promise<boolean>;
}

export default function PaketPoolDetail({
  location, allLocations, saving, onBack, onSwitchPool, onSavePackage, onDeletePackage, onSaveTicketInfo,
}: PaketPoolDetailProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState<ServerPackage | null>(null);
  const [activePreset, setActivePreset] = useState<PackagePreset | null>(null);
  const [deletingPkg, setDeletingPkg] = useState<ServerPackage | null>(null);

  const packages = location.packages;

  function openCreate(preset: PackagePreset | null = null) {
    setEditingPkg(null);
    setActivePreset(preset);
    setModalOpen(true);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <Button variant="secondary" size="sm" onClick={onBack} className="shrink-0">
            <ArrowLeft size={15} /> Semua Kolam
          </Button>
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-[#1D3557] truncate">{location.name}</h2>
            <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
              <MapPin size={12} className="text-[#0077B6]" />
              <span>{location.resolvedAreaName}</span>
              <span>·</span>
              <span>{location.category || 'Kolam Mitra'}</span>
              <span>·</span>
              <strong className="text-[#1D3557]">{packages.length} paket aktif</strong>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label htmlFor="quick-pool-switcher" className="sr-only">Pindah lokasi kolam</label>
          <select
            id="quick-pool-switcher"
            value={location.id}
            onChange={(e) => onSwitchPool(e.target.value)}
            className="rounded-xl border border-gray-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#1D3557] focus:bg-white focus:border-[#0077B6] focus:outline-hidden cursor-pointer max-w-[230px]"
          >
            {allLocations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name} ({loc.packages.length})
              </option>
            ))}
          </select>

          <Button variant="primary" size="sm" onClick={() => openCreate(null)}>
            <Plus size={15} /> Tambah Paket
          </Button>
        </div>
      </div>

      <PaketTicketBanner
        locationId={location.id}
        initialTicketInfo={location.ticketInfo}
        saving={saving}
        onSave={onSaveTicketInfo}
      />

      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-sky-100 bg-sky-50/50 px-3.5 py-2.5">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0077B6] mr-1">
          <Sparkles size={13} /> Pintasan Tambah:
        </span>
        {QUICK_ADD_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => openCreate(preset)}
            className="inline-flex items-center gap-1 rounded-lg border border-sky-200/90 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1D3557] hover:border-[#0077B6] hover:text-[#0077B6] transition-colors cursor-pointer shadow-2xs"
          >
            <Plus size={11} /> {preset.label}
          </button>
        ))}
      </div>

      {packages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center space-y-2">
          <p className="font-display text-sm font-bold text-[#1D3557]">Belum ada paket kursus di kolam ini</p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Pilih salah satu pintasan di atas atau klik Tambah Paket untuk mulai mengatur tarif.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {packages.map((pkg) => (
            <PaketCardItem
              key={pkg.id}
              pkg={pkg}
              saving={saving}
              onEdit={(target) => { setEditingPkg(target); setActivePreset(null); setModalOpen(true); }}
              onDelete={(target) => setDeletingPkg(target)}
            />
          ))}
        </div>
      )}

      {modalOpen && (
        <PaketFormModal
          locationId={location.id} locationName={location.name}
          initial={editingPkg} preset={activePreset} saving={saving}
          onClose={() => { setModalOpen(false); setEditingPkg(null); setActivePreset(null); }}
          onSubmit={async (payload) => {
            const ok = await onSavePackage(payload, editingPkg?.id);
            if (ok) { setModalOpen(false); setEditingPkg(null); setActivePreset(null); }
          }}
        />
      )}

      {deletingPkg && (
        <PaketDeleteModal
          pkg={deletingPkg} locationName={location.name} saving={saving}
          onCancel={() => setDeletingPkg(null)}
          onConfirm={async () => {
            const ok = await onDeletePackage(deletingPkg.id);
            if (ok) setDeletingPkg(null);
          }}
        />
      )}
    </div>
  );
}

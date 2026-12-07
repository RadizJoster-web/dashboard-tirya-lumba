import { Waves } from 'lucide-react';
import PaketPoolCard from './PaketPoolCard';
import type { EnrichedPoolLocation } from './usePaketData';

interface PaketPoolGridProps {
  locations: EnrichedPoolLocation[];
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  onSelectPool: (locationId: string) => void;
}

export default function PaketPoolGrid({
  locations,
  hasActiveFilters,
  onResetFilters,
  onSelectPool,
}: PaketPoolGridProps) {
  if (locations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <Waves size={22} />
        </div>
        <h3 className="font-display text-sm font-bold text-[#1D3557]">
          {hasActiveFilters ? 'Tidak ada kolam yang cocok dengan filter' : 'Belum ada lokasi kolam renang'}
        </h3>
        <p className="mt-1 max-w-sm text-xs text-slate-500">
          {hasActiveFilters
            ? 'Coba ubah kata kunci pencarian atau tampilkan semua wilayah dan status paket.'
            : 'Tambahkan lokasi kolam terlebih dahulu melalui menu Lokasi Cabang.'}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 rounded-lg bg-[#E0FBFC] px-3.5 py-1.5 text-xs font-bold text-[#0077B6] hover:bg-[#00B4D8]/20 transition-colors cursor-pointer"
          >
            Reset Filter Pencarian
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
      {locations.map((loc) => (
        <PaketPoolCard key={loc.id} loc={loc} onSelect={onSelectPool} />
      ))}
    </div>
  );
}

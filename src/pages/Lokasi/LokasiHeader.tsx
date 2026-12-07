import { Plus } from 'lucide-react';
import { Button } from '../../components/ui';

interface LokasiHeaderProps {
  onAddClick: () => void;
}

export default function LokasiHeader({ onAddClick }: LokasiHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h3 className="font-display text-base font-bold text-[#1D3557]">
          Daftar Kolam Renang per Area
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 font-normal">
          Klik nama area untuk membuka atau menutup daftar lokasi kolam di dalamnya
        </p>
      </div>
      <Button onClick={onAddClick} size="sm" className="w-full sm:w-auto">
        <Plus size={14} />
        Tambah Lokasi Kolam
      </Button>
    </div>
  );
}

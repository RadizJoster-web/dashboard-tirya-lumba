import { useState } from 'react';
import type { FormEvent } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui';
import type { ServerArea } from '../../lib/api/types';

interface AreaFormSectionProps {
  areas: ServerArea[];
  savingArea: boolean;
  onAddArea: (name: string) => Promise<boolean>;
  onEditArea: (area: ServerArea) => void;
  onDeleteArea: (area: ServerArea) => void;
}

export default function AreaFormSection({
  areas,
  savingArea,
  onAddArea,
  onEditArea,
  onDeleteArea,
}: AreaFormSectionProps) {
  const [areaName, setAreaName] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const ok = await onAddArea(areaName);
    if (ok) {
      setAreaName('');
    }
  }

  return (
    <section className="anim-enter rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-sm font-bold text-[#1D3557]">
          Wilayah / Area
        </h3>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 tabular-nums">
          {areas.length} Area
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <div className="flex-1 min-w-0">
          <label htmlFor="new-area-input" className="sr-only">
            Nama area atau kota baru
          </label>
          <input
            id="new-area-input"
            type="text"
            name="name"
            value={areaName}
            onChange={(e) => setAreaName(e.target.value)}
            placeholder="Tambah area baru..."
            disabled={savingArea}
            required
            minLength={2}
            maxLength={50}
            className="block w-full rounded-xl border border-gray-200 bg-slate-50/60 px-3.5 py-2 text-xs font-medium text-[#1D3557] focus:bg-white focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/25 transition-all"
          />
        </div>
        <Button
          type="submit"
          size="icon"
          aria-label="Tambah Area"
          title="Tambah Area"
          disabled={savingArea || !areaName.trim()}
        >
          <Plus size={16} />
        </Button>
      </form>

      {areas.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-200 bg-slate-50/50 p-4 text-center text-xs text-slate-400">
          Belum ada area terdaftar.
        </div>
      ) : (
        <div className="grid gap-2">
          {areas.map((area) => {
            const locationCount = area._count?.locations ?? 0;
            return (
              <div
                key={area.id}
                className="group flex items-center justify-between gap-2 rounded-xl border border-gray-200 bg-slate-50/60 px-3 py-2 text-xs transition-colors hover:bg-white hover:border-[#00B4D8]"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-semibold text-[#1D3557] truncate">
                    {area.name}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                      locationCount > 0
                        ? 'bg-[#E0FBFC] text-[#0077B6]'
                        : 'bg-gray-200/60 text-slate-500'
                    }`}
                  >
                    {locationCount} kolam
                  </span>
                </div>

                <div className="flex items-center gap-0.5 shrink-0 opacity-90 sm:opacity-60 sm:group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={() => onEditArea(area)}
                    aria-label={`Ubah area ${area.name}`}
                    title={`Ubah area ${area.name}`}
                    className="p-1 text-slate-400 hover:text-[#0077B6] cursor-pointer"
                  >
                    <Pencil size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteArea(area)}
                    aria-label={`Hapus area ${area.name}`}
                    title={`Hapus area ${area.name}`}
                    className="p-1 text-slate-400 hover:text-[#FF6F59] cursor-pointer"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

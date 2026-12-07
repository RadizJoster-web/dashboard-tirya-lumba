import { ChevronRight, MapPin, Package, Ticket } from 'lucide-react';
import { assetUrl } from '../../lib/api/client';
import { formatRp } from '../../lib/format';
import type { ServerLocation, ServerPackage } from '../../lib/api/types';

interface PaketPoolGridProps {
  locations: ServerLocation[];
  allPackages: ServerPackage[];
  onSelectPool: (locationId: string) => void;
}

export default function PaketPoolGrid({ locations, allPackages, onSelectPool }: PaketPoolGridProps) {
  if (locations.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
        Belum ada lokasi kolam renang terdaftar. Tambahkan kolam terlebih dahulu di menu Lokasi.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {locations.map((loc) => {
        const pkgs = allPackages.filter((p) => p.locationId === loc.id);
        const minPrice = pkgs.length > 0 ? Math.min(...pkgs.map((p) => p.price)) : null;
        const img = assetUrl(loc.imageUrl ?? undefined);

        return (
          <button
            key={loc.id}
            type="button"
            onClick={() => onSelectPool(loc.id)}
            className="group text-left rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00B4D8] hover:shadow-md flex flex-col cursor-pointer"
          >
            <div className="relative h-36 w-full bg-gradient-to-br from-[#0077B6]/15 to-[#00B4D8]/10 overflow-hidden">
              {img ? (
                <img src={img} alt={loc.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center text-slate-400 gap-1">
                  <MapPin className="w-6 h-6 opacity-50" />
                  <span className="text-[11px] font-medium">Tanpa foto</span>
                </div>
              )}
              {loc.category && (
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#1D3557] shadow-xs">
                  {loc.category}
                </span>
              )}
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-bold text-[#1D3557] group-hover:text-[#0077B6] transition-colors line-clamp-1">
                  {loc.name}
                </h3>
                {loc.ticketInfo ? (
                  <p className="flex items-start gap-1.5 text-xs text-slate-500 line-clamp-2">
                    <Ticket className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#0077B6]" />
                    <span>{loc.ticketInfo}</span>
                  </p>
                ) : (
                  <p className="text-xs text-slate-400 italic">Belum ada catatan tiket masuk &amp; fasilitas.</p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E0FBFC] px-2.5 py-0.5 text-[11px] font-bold text-[#0077B6]">
                    <Package className="w-3 h-3" />
                    {pkgs.length} Paket
                  </span>
                  {minPrice !== null && (
                    <span className="text-xs font-bold text-[#1D3557] tabular-nums">
                      Mulai {formatRp(minPrice)}
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#0077B6] group-hover:translate-x-0.5 transition-transform">
                  Kelola
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

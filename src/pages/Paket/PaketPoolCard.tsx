import { ChevronRight, MapPin, PlusCircle, Ticket, Waves } from 'lucide-react';
import { assetUrl } from '../../lib/api/client';
import { formatRp } from '../../lib/format';
import { ageShortLabel, getPackageTheme } from './paketHelpers';
import type { EnrichedPoolLocation } from './usePaketData';

interface PaketPoolCardProps {
  loc: EnrichedPoolLocation;
  onSelect: (locationId: string) => void;
}

export default function PaketPoolCard({ loc, onSelect }: PaketPoolCardProps) {
  const pkgs = loc.packages;
  const img = assetUrl(loc.imageUrl ?? undefined);
  const visiblePkgs = pkgs.slice(0, 4);
  const extraCount = pkgs.length - visiblePkgs.length;

  return (
    <button
      type="button"
      onClick={() => onSelect(loc.id)}
      className="group text-left rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00B4D8] hover:shadow-md flex flex-col justify-between gap-4 cursor-pointer"
    >
      <div className="space-y-3.5 w-full">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gradient-to-br from-[#E0FBFC] to-sky-100 flex items-center justify-center text-[#0077B6]">
              {img ? (
                <img src={img} alt="" className="h-full w-full object-cover" />
              ) : (
                <Waves size={20} strokeWidth={1.8} />
              )}
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-sm sm:text-base font-bold text-[#1D3557] group-hover:text-[#0077B6] transition-colors truncate">
                {loc.name}
              </h2>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-slate-500 truncate">
                <MapPin size={11} className="text-slate-400 shrink-0" />
                <span className="truncate">{loc.resolvedAreaName}</span>
                {loc.category && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-600 font-semibold">{loc.category}</span>
                  </>
                )}
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              pkgs.length > 0
                ? 'bg-[#E0FBFC] text-[#0077B6]'
                : 'bg-amber-50 text-amber-700 border border-amber-200'
            }`}
          >
            {pkgs.length > 0 ? `${pkgs.length} Paket` : 'Belum Diatur'}
          </span>
        </div>

        {pkgs.length > 0 ? (
          <div className="rounded-xl border border-slate-100 bg-slate-50/75 p-2.5 space-y-1.5">
            {visiblePkgs.map((pkg) => {
              const ageTag = ageShortLabel(pkg.ageCategory);
              const theme = getPackageTheme(pkg.type);
              return (
                <div key={pkg.id} className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${theme.dot}`} />
                    <span className="font-semibold text-slate-700 truncate">
                      {pkg.type}
                      {ageTag ? ` (${ageTag})` : ''}
                    </span>
                    <span className="text-[10px] text-slate-400 shrink-0">· {pkg.sessionCount ?? 4}x</span>
                  </div>
                  <span className="font-display font-bold text-[#1D3557] tabular-nums shrink-0">
                    {formatRp(pkg.price)}
                  </span>
                </div>
              );
            })}
            {extraCount > 0 && (
              <p className="pt-0.5 text-[11px] font-semibold text-[#0077B6]">+{extraCount} paket lainnya</p>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-xl border border-dashed border-amber-200 bg-amber-50/40 px-3 py-3 text-xs text-amber-800">
            <PlusCircle size={15} className="text-amber-600 shrink-0" />
            <span>Klik untuk menambahkan tarif Reguler, Privat, atau Atlit.</span>
          </div>
        )}
      </div>

      <div className="w-full space-y-2.5 pt-1">
        <div className="flex items-start gap-1.5 text-[11px] text-slate-500">
          <Ticket size={13} className="mt-0.5 shrink-0 text-[#0077B6]" />
          <span className={loc.ticketInfo ? 'line-clamp-1' : 'italic text-slate-400'}>
            {loc.ticketInfo || 'Info tiket masuk & fasilitas belum diisi'}
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs">
          <span className="text-[11px] text-slate-400">
            {pkgs.length > 0 ? 'Klik untuk ubah tarif & benefit' : 'Siapkan paket pertama'}
          </span>
          <span className="inline-flex items-center gap-0.5 font-bold text-[#0077B6] group-hover:translate-x-0.5 transition-transform">
            Atur Paket <ChevronRight size={15} />
          </span>
        </div>
      </div>
    </button>
  );
}

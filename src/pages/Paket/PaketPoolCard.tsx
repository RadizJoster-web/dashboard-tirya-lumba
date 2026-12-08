import { ChevronRight } from 'lucide-react';
import { formatRp } from '../../lib/format';
import { ageShortLabel, isAtlitPackage } from './paketHelpers';
import type { EnrichedPoolLocation } from './usePaketData';

interface PaketPoolCardProps {
  loc: EnrichedPoolLocation;
  onSelect: (locationId: string) => void;
}

export default function PaketPoolCard({ loc, onSelect }: PaketPoolCardProps) {
  const pkgs = loc.packages;
  const visiblePkgs = pkgs.slice(0, 4);
  const extraCount = pkgs.length - visiblePkgs.length;
  const metaLine = loc.category
    ? `${loc.resolvedAreaName} · ${loc.category}`
    : loc.resolvedAreaName;

  return (
    <button
      type="button"
      onClick={() => onSelect(loc.id)}
      className="group text-left rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs transition-colors duration-200 hover:border-[#00B4D8] flex flex-col justify-between gap-4 cursor-pointer"
    >
      <div className="space-y-3.5 w-full min-w-0">
        <div className="space-y-1 min-w-0">
          <div className="flex items-start justify-between gap-2.5">
            <h3
              title={loc.name}
              className="font-display text-[15px] leading-snug font-bold text-[#1D3557] group-hover:text-[#0077B6] transition-colors line-clamp-2"
            >
              {loc.name}
            </h3>
            <span
              className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                pkgs.length > 0
                  ? 'bg-[#E0FBFC] text-[#0077B6]'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {pkgs.length > 0 ? `${pkgs.length} Paket` : 'Belum Diatur'}
            </span>
          </div>
          <p title={metaLine} className="text-xs text-slate-500 truncate">
            {metaLine}
          </p>
        </div>

        {pkgs.length > 0 ? (
          <div className="rounded-xl bg-slate-50 px-3.5 py-2.5 space-y-1.5">
            {visiblePkgs.map((pkg) => {
              const ageTag = ageShortLabel(pkg.ageCategory);
              return (
                <div key={pkg.id} className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-600 truncate">
                    <strong className="font-semibold text-slate-700">
                      {pkg.type}
                      {ageTag ? ` (${ageTag})` : ''}
                    </strong>{' '}
                    <span className="text-slate-400">
                      · {isAtlitPackage(pkg.type) ? '/bln' : `${pkg.sessionCount ?? 4}x`}
                    </span>
                  </span>
                  <span className="font-display font-bold text-[#1D3557] tabular-nums shrink-0">
                    {formatRp(pkg.price)}
                  </span>
                </div>
              );
            })}
            {extraCount > 0 && (
              <p className="pt-0.5 text-[11px] font-semibold text-[#0077B6]">
                +{extraCount} paket lainnya
              </p>
            )}
          </div>
        ) : (
          <div className="rounded-xl bg-slate-50 px-3.5 py-3 text-xs text-slate-500">
            Belum ada paket tarif terdaftar.
          </div>
        )}
      </div>

      <div className="w-full space-y-2.5">
        <p
          title={loc.ticketInfo ?? undefined}
          className={`text-xs truncate ${loc.ticketInfo ? 'text-slate-500' : 'text-slate-400 italic'}`}
        >
          {loc.ticketInfo || 'Info tiket masuk belum diisi'}
        </p>

        <div className="flex items-center justify-between border-t border-gray-100 pt-2.5 text-xs">
          <span className="text-slate-400">
            {pkgs.length > 0 ? 'Kelola tarif & benefit' : 'Atur paket pertama'}
          </span>
          <span className="inline-flex items-center gap-0.5 font-semibold text-[#0077B6] group-hover:translate-x-0.5 transition-transform">
            Atur Paket
            <ChevronRight size={14} />
          </span>
        </div>
      </div>
    </button>
  );
}

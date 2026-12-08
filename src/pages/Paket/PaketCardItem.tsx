import { Button } from '../../components/ui';
import { formatRp } from '../../lib/format';
import type { ServerPackage } from '../../lib/api/types';
import { ageLabel, getPackageBadgeClass, isAtlitPackage } from './paketHelpers';

interface PaketCardItemProps {
  pkg: ServerPackage;
  saving: boolean;
  onEdit: (pkg: ServerPackage) => void;
  onDelete: (pkg: ServerPackage) => void;
}

export default function PaketCardItem({ pkg, saving, onEdit, onDelete }: PaketCardItemProps) {
  const badgeClass = getPackageBadgeClass(pkg.type);
  const regFee = pkg.registrationFee ?? 100000;

  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs flex flex-col justify-between gap-4 hover:border-[#00B4D8] transition-colors">
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}>
              {pkg.type}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
              {ageLabel(pkg.ageCategory)}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D3557]">
              {isAtlitPackage(pkg.type) ? 'Per Bulan' : `${pkg.sessionCount ?? 4} Pertemuan`}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Button variant="ghost" size="sm" onClick={() => onEdit(pkg)}>
              Edit
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={saving}
              onClick={() => onDelete(pkg)}
              className="text-rose-600 hover:bg-rose-50 hover:border-rose-200"
            >
              Hapus
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Biaya Kursus / Iuran
            </span>
            <span className="font-display text-lg font-extrabold text-[#1D3557] tabular-nums">
              {formatRp(pkg.price)}
            </span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Biaya Daftar Baru
            </span>
            <span className="font-display text-base font-bold text-[#0077B6] tabular-nums">
              {regFee > 0 ? formatRp(regFee) : 'Gratis'}
            </span>
            <span className="block text-[10px] text-slate-400 tabular-nums">
              Total awal: {formatRp(pkg.price + regFee)}
            </span>
          </div>
        </div>

        {pkg.description ? (
          <p className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 leading-relaxed">
            <strong className="text-[#1D3557]">Benefit / Ketentuan:</strong> {pkg.description}
          </p>
        ) : (
          <p className="text-xs text-slate-400 italic">Tidak ada catatan benefit tambahan.</p>
        )}
      </div>
    </article>
  );
}

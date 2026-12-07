import React from 'react';
import { formatRp } from '../../lib/format';

interface PaketPriceCardProps {
  title: string;
  badgeText: string;
  value: string;
  staggerClass: string;
  onChange: (val: string) => void;
  extra?: React.ReactNode;
  children?: React.ReactNode;
}

export const PaketPriceCard: React.FC<PaketPriceCardProps> = ({
  title, badgeText, value, staggerClass, onChange, extra, children,
}) => {
  const num = Number(value);
  const preview = Number.isFinite(num) && num > 0 ? formatRp(num) : 'Kosong (tidak aktif)';

  return (
    <div className={`${staggerClass} rounded-xl border border-gray-200 bg-slate-50/60 p-4 space-y-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs`}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-display font-bold text-sm text-[#1D3557]">{title}</span>
        <span className="rounded-full bg-[#E0FBFC] px-2 py-0.5 text-[10px] font-bold text-[#0077B6]">
          {badgeText}
        </span>
      </div>

      {extra}

      {children ?? (
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Tarif Iuran (Rp)
          </label>
          <input
            type="number"
            min={0}
            step={1000}
            inputMode="numeric"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Kosongkan jika tidak tersedia"
            className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-bold text-[#1D3557] focus:border-[#00B4D8] focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/30 tabular-nums transition-all"
          />
          <span className="mt-1.5 text-[11px] font-semibold text-[#0077B6] tabular-nums block">
            {preview}
          </span>
        </div>
      )}
    </div>
  );
};

import type { ReactNode } from 'react';

export interface StatProps {
  label: string;
  value: string | number;
  subtitle?: string;
  badge?: ReactNode;
  variant?: 'default' | 'primary';
  className?: string;
}

export default function Stat({
  label,
  value,
  subtitle,
  badge,
  className = '',
}: StatProps) {
  return (
    <div
      className={`anim-scale relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-4 sm:p-5 text-[#1D3557] shadow-2xs transition-colors duration-200 w-full min-w-0 hover:border-[#00B4D8] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-wider uppercase text-slate-500">
          {label}
        </span>
        {badge ? <div>{badge}</div> : null}
      </div>

      <div className="mt-2">
        <b className="font-display block text-3xl leading-tight font-extrabold tracking-tight tabular-nums text-[#1D3557]">
          {value}
        </b>
      </div>

      {subtitle ? (
        <p className="mt-1.5 text-xs font-medium text-slate-400">{subtitle}</p>
      ) : null}
    </div>
  );
}

import type { ReactNode } from 'react';
import { AlertTriangle, Info, Lightbulb, OctagonAlert } from 'lucide-react';

export function DocSection({
  id,
  number,
  audience,
  title,
  lead,
  children,
}: {
  id: string;
  number: number;
  audience: string;
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-slate-200 pt-10 first:border-t-0 first:pt-0">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0077B6]">
        Bagian {number} · {audience}
      </p>
      <h2 className="mt-2 font-display text-[26px] leading-tight font-bold tracking-tight text-[#1D3557]">
        {title}
      </h2>
      <p className="mt-3 text-[17px] leading-8 text-slate-600">{lead}</p>
      <div className="mt-8 space-y-8">{children}</div>
    </section>
  );
}

export function DocH3({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-display text-lg font-bold tracking-tight text-[#1D3557]">{children}</h3>
  );
}

export function DocP({ children }: { children: ReactNode }) {
  return <p className="text-[15px] leading-7 text-slate-700">{children}</p>;
}

export function DocList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-7 text-slate-700">
          <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B4D8]" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function DocCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[13px] text-[#1D3557]">
      {children}
    </code>
  );
}

const CALLOUT = {
  note: { icon: Info, box: 'border-sky-300 bg-sky-50', title: 'text-sky-900', body: 'text-sky-950/80' },
  tip: { icon: Lightbulb, box: 'border-emerald-300 bg-emerald-50', title: 'text-emerald-900', body: 'text-emerald-950/80' },
  warning: { icon: AlertTriangle, box: 'border-amber-300 bg-amber-50', title: 'text-amber-900', body: 'text-amber-950/80' },
  danger: { icon: OctagonAlert, box: 'border-rose-300 bg-rose-50', title: 'text-rose-900', body: 'text-rose-950/80' },
} as const;

export function Callout({
  variant,
  title,
  children,
}: {
  variant: keyof typeof CALLOUT;
  title: string;
  children: ReactNode;
}) {
  const c = CALLOUT[variant];
  const Icon = c.icon;
  return (
    <div className={`rounded-r-lg border-l-4 px-5 py-4 ${c.box}`}>
      <p className={`flex items-center gap-2 text-sm font-semibold ${c.title}`}>
        <Icon size={16} className="shrink-0" aria-hidden="true" />
        {title}
      </p>
      <div className={`mt-1.5 text-[15px] leading-7 ${c.body}`}>{children}</div>
    </div>
  );
}

export function StepList({ steps }: { steps: Array<{ title: string; desc: ReactNode }> }) {
  return (
    <ol className="relative space-y-6 border-l-2 border-slate-200 pl-8">
      {steps.map((s, i) => (
        <li key={s.title} className="relative">
          <span className="absolute -left-[45px] top-0 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#0077B6] text-xs font-bold text-white ring-1 ring-slate-200">
            {i + 1}
          </span>
          <p className="font-display text-base font-bold text-[#1D3557]">{s.title}</p>
          <p className="mt-1 text-[15px] leading-7 text-slate-700">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}

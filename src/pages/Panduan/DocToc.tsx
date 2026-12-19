import { useEffect, useState } from 'react';

export interface TocItem {
  id: string;
  label: string;
}

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function DocToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-96px 0px -65% 0px' },
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Daftar isi panduan">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Daftar Isi</p>
      <ul className="mt-3 space-y-1 border-l border-slate-200">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`-ml-px block w-full cursor-pointer border-l-2 py-1.5 pl-4 text-left text-sm leading-6 transition-colors ${
                  isActive
                    ? 'border-[#0077B6] font-semibold text-[#0077B6]'
                    : 'border-transparent font-normal text-slate-600 hover:border-slate-400 hover:text-[#1D3557]'
                }`}
              >
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

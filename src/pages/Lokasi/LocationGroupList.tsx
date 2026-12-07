import { useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import DataTable from '../../components/ui/DataTable';
import type { ServerLocation } from '../../lib/api/types';
import { buildLocationColumns } from './locationColumns';

interface LocationGroup {
  name: string;
  items: ServerLocation[];
}

interface LocationGroupListProps {
  groups: LocationGroup[];
  onEdit: (location: ServerLocation) => void;
  onDelete: (location: ServerLocation) => void;
}

export default function LocationGroupList({
  groups,
  onEdit,
  onDelete,
}: LocationGroupListProps) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const columns = useMemo(
    () => buildLocationColumns(onEdit, onDelete),
    [onEdit, onDelete],
  );

  if (groups.length === 0) {
    return (
      <DataTable
        columns={columns}
        rows={[]}
        rowKey={(l) => l.id}
        emptyText="Belum ada lokasi kolam terdaftar di sistem."
      />
    );
  }

  const allExpanded = groups.every((g) => Boolean(openGroups[g.name]));

  function toggleAll() {
    const next = !allExpanded;
    setOpenGroups(Object.fromEntries(groups.map((g) => [g.name, next])));
  }

  function toggleOne(name: string) {
    setOpenGroups((prev) => ({ ...prev, [name]: !prev[name] }));
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="text-xs font-semibold text-slate-500">
          Daftar Kolam per Area
        </span>
        <button
          type="button"
          aria-expanded={allExpanded}
          onClick={toggleAll}
          className="text-xs font-semibold text-[#0077B6] hover:underline cursor-pointer"
        >
          {allExpanded ? 'Tutup Semua Area' : 'Buka Semua Area'}
        </button>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white shadow-2xs overflow-hidden divide-y divide-gray-200">
        {groups.map((group) => {
          const isOpen = Boolean(openGroups[group.name]);
          return (
            <section key={group.name}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleOne(group.name)}
                className="group flex w-full items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left cursor-pointer select-none transition-colors duration-300 hover:bg-slate-50/70"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <ChevronRight
                    size={16}
                    className={`shrink-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? 'rotate-90 text-[#0077B6]'
                        : 'text-slate-400 group-hover:text-[#0077B6]'
                    }`}
                  />
                  <span
                    className={`font-display text-sm sm:text-base font-bold truncate transition-colors duration-300 ${
                      isOpen
                        ? 'text-[#0077B6]'
                        : 'text-[#1D3557] group-hover:text-[#0077B6]'
                    }`}
                  >
                    {group.name}
                  </span>
                  <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 tabular-nums">
                    {group.items.length} Kolam
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-400 group-hover:text-[#0077B6] transition-colors duration-300 shrink-0">
                  {isOpen ? 'Sembunyikan' : 'Lihat daftar'}
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden min-h-0">
                  <div className="border-t border-gray-100 p-3 sm:p-4 bg-slate-50/40">
                    <DataTable columns={columns} rows={group.items} rowKey={(l) => l.id} />
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

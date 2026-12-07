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
      <div className="flex justify-end">
        <button
          type="button"
          aria-expanded={allExpanded}
          onClick={toggleAll}
          className="text-xs font-semibold text-[#0077B6] hover:underline cursor-pointer"
        >
          {allExpanded ? 'Tutup Semua Area' : 'Buka Semua Area'}
        </button>
      </div>

      {groups.map((group) => {
        const isOpen = Boolean(openGroups[group.name]);
        return (
          <details
            key={group.name}
            open={isOpen}
            className="rounded-2xl border border-gray-200 bg-white shadow-2xs transition-colors hover:border-[#00B4D8] overflow-hidden"
          >
            <summary
              onClick={(e) => {
                e.preventDefault();
                toggleOne(group.name);
              }}
              className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <ChevronRight
                  size={16}
                  className={`shrink-0 text-slate-400 transition-transform duration-200 ${
                    isOpen ? 'rotate-90 text-[#0077B6]' : ''
                  }`}
                />
                <span className="font-display text-sm sm:text-base font-bold text-[#1D3557] truncate">
                  {group.name}
                </span>
                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 tabular-nums">
                  {group.items.length} Kolam
                </span>
              </div>
              <span className="text-xs font-medium text-slate-400 shrink-0">
                {isOpen ? 'Sembunyikan' : 'Lihat daftar'}
              </span>
            </summary>

            <div className="border-t border-gray-100 p-3 sm:p-4 bg-slate-50/40">
              <DataTable columns={columns} rows={group.items} rowKey={(l) => l.id} />
            </div>
          </details>
        );
      })}
    </div>
  );
}

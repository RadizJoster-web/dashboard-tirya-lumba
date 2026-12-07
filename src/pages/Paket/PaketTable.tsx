import DataTable, { type DataTableColumn } from '../../components/ui/DataTable';
import { RoleTag } from '../../components/ui';
import { formatRp } from '../../lib/format';
import type { ServerPackage } from '../../lib/api/types';

interface PaketTableProps {
  currentPackages: ServerPackage[];
}

function ageLabel(cat?: string): string {
  if (cat === 'ANAK') return 'Anak (< 15 thn)';
  if (cat === 'DEWASA') return 'Dewasa (≥ 15 thn)';
  return 'Semua Usia';
}

export default function PaketTable({ currentPackages }: PaketTableProps) {
  const columns: DataTableColumn<ServerPackage>[] = [
    {
      key: 'type',
      header: 'Kategori Paket',
      width: '28%',
      primary: true,
      render: (item) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <RoleTag role="student">{item.type}</RoleTag>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
            {ageLabel(item.ageCategory)}
          </span>
        </div>
      ),
    },
    {
      key: 'sessions',
      header: 'Pertemuan',
      width: '18%',
      render: (item) => (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#E0FBFC] px-2.5 py-0.5 text-xs font-bold text-[#0077B6] tabular-nums">
          {item.sessionCount ?? 4} Sesi
        </span>
      ),
    },
    {
      key: 'registrationFee',
      header: 'Biaya Pendaftaran',
      width: '26%',
      render: (item) => (
        <span className="text-xs font-semibold text-slate-600 tabular-nums">
          {formatRp(item.registrationFee ?? 100000)}
        </span>
      ),
    },
    {
      key: 'price',
      header: 'Biaya Iuran / Kursus',
      width: '28%',
      render: (item) => (
        <span className="font-bold text-[#1D3557] tabular-nums text-sm">
          {formatRp(item.price)}
        </span>
      ),
    },
  ];

  return (
    <section className="mt-6 space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="font-display text-base font-bold text-[#1D3557]">
          Daftar Paket Terdaftar untuk Lokasi Terpilih
        </h3>
        <span className="text-xs text-slate-400">{currentPackages.length} paket aktif</span>
      </div>
      <DataTable
        columns={columns}
        rows={currentPackages}
        rowKey={(item) => item.id}
        emptyText="Belum ada paket terdaftar untuk lokasi kolam ini."
      />
    </section>
  );
}

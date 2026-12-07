import { PageHeader } from '../../components/ui';

interface PaketHeaderProps {
  totalPackages: number;
  showStat?: boolean;
}

export default function PaketHeader({
  totalPackages,
  showStat = true,
}: PaketHeaderProps) {
  return (
    <PageHeader
      title="Harga & Paket Kursus"
      subtitle="Atur skema tarif kursus, biaya pendaftaran baru, serta info tiket masuk di setiap lokasi kolam renang"
      actions={
        showStat ? (
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-2.5 shadow-2xs">
            <div className="text-right">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Total Paket Aktif
              </span>
              <span className="block text-[11px] text-slate-500">
                Varian paket tersedia
              </span>
            </div>
            <span className="font-display text-2xl font-extrabold text-[#1D3557] tabular-nums pl-2 border-l border-gray-100">
              {totalPackages}
            </span>
          </div>
        ) : undefined
      }
    />
  );
}

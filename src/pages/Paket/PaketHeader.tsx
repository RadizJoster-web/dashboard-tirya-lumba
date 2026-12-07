import { AlertCircle, CheckCircle2, Layers, MapPin, RefreshCw, Tag } from 'lucide-react';
import { Stat } from '../../components/ui';

interface PaketHeaderProps {
  stats: {
    totalPools: number;
    configuredPools: number;
    emptyPools: number;
    totalPackages: number;
  };
  showStats?: boolean;
  refreshing: boolean;
  onRefresh: () => void;
}

export default function PaketHeader({ stats, showStats = true, refreshing, onRefresh }: PaketHeaderProps) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E0FBFC] text-[#0077B6]">
              <Tag size={17} />
            </span>
            <h1 className="font-display text-2xl font-bold text-[#1D3557] tracking-tight">
              Harga &amp; Paket Kursus
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Atur skema tarif kursus, biaya pendaftaran baru, serta info tiket masuk di setiap lokasi kolam renang.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 self-start sm:self-auto rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-2xs hover:bg-slate-50 hover:text-[#1D3557] transition-colors cursor-pointer"
        >
          <RefreshCw size={13} className={refreshing ? 'animate-spin text-[#0077B6]' : ''} />
          Segarkan Data
        </button>
      </div>

      {showStats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Stat
          label="Total Paket Aktif"
          value={stats.totalPackages}
          subtitle="Varian paket tersedia"
          variant="primary"
          badge={<Layers size={18} className="text-white/80" />}
        />
        <Stat
          label="Total Kolam Cabang"
          value={stats.totalPools}
          subtitle="Lokasi terdaftar di sistem"
          badge={<MapPin size={18} className="text-[#0077B6]" />}
        />
        <Stat
          label="Kolam Siap Daftar"
          value={stats.configuredPools}
          subtitle="Sudah memiliki paket aktif"
          badge={<CheckCircle2 size={18} className="text-emerald-600" />}
        />
        <Stat
          label="Belum Diatur"
          value={stats.emptyPools}
          subtitle={stats.emptyPools > 0 ? 'Kolam belum punya paket' : 'Semua kolam sudah lengkap'}
          badge={
            <AlertCircle
              size={18}
              className={stats.emptyPools > 0 ? 'text-amber-500' : 'text-slate-300'}
            />
          }
        />
        </div>
      )}
    </div>
  );
}

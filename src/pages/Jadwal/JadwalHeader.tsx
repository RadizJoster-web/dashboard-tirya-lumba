import { Button, PageHeader } from '../../components/ui';

interface JadwalHeaderProps {
  sessionsError: string | null;
  onRetry: () => void;
}

export default function JadwalHeader({ sessionsError, onRetry }: JadwalHeaderProps) {
  return (
    <>
      <PageHeader
        className="mb-5"
        title="Penjadwalan & Sesi Kolam"
        subtitle="Susun template waktu latihan dan petakan ke matriks jadwal mingguan (Senin – Minggu)"
      />

      {sessionsError ? (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-rose-50/70 p-3.5 text-xs text-rose-700">
          <span>Gagal memuat data sesi jadwal: {sessionsError}</span>
          <Button variant="ghost" size="sm" onClick={onRetry}>
            Coba lagi
          </Button>
        </div>
      ) : null}
    </>
  );
}

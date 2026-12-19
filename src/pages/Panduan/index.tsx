import { useMemo } from 'react';
import { useAuth } from '../../lib/auth-context';
import { DocToc, type TocItem } from './DocToc';
import { Callout } from './DocPrimitives';
import { MonitoringGuideSection } from './MonitoringGuideSection';
import { AbsensiGuideSection } from './AbsensiGuideSection';
import { PendaftaranAlertSection } from './PendaftaranAlertSection';
import { MasterDataGuideSection } from './MasterDataGuideSection';

const ADMIN_TOC: TocItem[] = [
  { id: 'monitoring', label: '1. Monitoring Kuota' },
  { id: 'absensi', label: '2. Absensi' },
  { id: 'pendaftaran', label: '3. Pendaftaran' },
  { id: 'master-data', label: '4. Master Data' },
];

const MANAGER_TOC: TocItem[] = [
  { id: 'pendaftaran', label: '1. Pendaftaran' },
  { id: 'absensi', label: '2. Absensi' },
];

export default function Panduan() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const toc = useMemo(() => (isAdmin ? ADMIN_TOC : MANAGER_TOC), [isAdmin]);

  return (
    <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white font-normal shadow-2xs">
      <header className="border-b border-slate-200 px-6 py-8 sm:px-10 sm:py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0077B6]">
          Dokumentasi · {isAdmin ? 'Admin Pusat' : 'Pengelola Kolam'}
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#1D3557] sm:text-4xl">
          Panduan Operasional
        </h1>
        <p className="mt-3 max-w-2xl text-[17px] leading-8 text-slate-600">
          {isAdmin
            ? 'Penjelasan singkat fitur operasional dashboard yang perlu dipahami Admin Pusat dalam pekerjaan sehari-hari.'
            : 'Penjelasan singkat tugas harian Pengelola Kolam di dashboard: memproses pendaftaran dan mencatat absensi.'}
        </p>
      </header>

      <div className="grid gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[minmax(0,1fr)_200px] lg:gap-14">
        <article className="min-w-0 max-w-3xl space-y-12">
          {isAdmin ? (
            <>
              <MonitoringGuideSection number={1} />
              <AbsensiGuideSection number={2} />
              <PendaftaranAlertSection number={3} />
              <MasterDataGuideSection number={4} />
            </>
          ) : (
            <>
              <PendaftaranAlertSection number={1} />
              <AbsensiGuideSection number={2} />
              <Callout variant="note" title="Pengaturan lain dikelola Admin Pusat">
                Monitoring Kuota dan Master Data (lokasi, jadwal sesi, harga, dan rekening pembayaran) diatur oleh Admin
                Pusat. Hubungi Admin Pusat jika ada perubahan jam sesi, harga, atau kebutuhan pelatih di kolam Anda.
              </Callout>
            </>
          )}
        </article>

        <aside className="order-first lg:order-none">
          <div className="lg:sticky lg:top-24">
            <DocToc items={toc} />
          </div>
        </aside>
      </div>
    </div>
  );
}

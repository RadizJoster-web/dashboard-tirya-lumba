import { BookOpen, Info } from 'lucide-react';
import { useAuth } from '../../lib/auth-context';
import { Card } from '../../components/ui';
import { MonitoringGuideSection } from './MonitoringGuideSection';
import { AbsensiGuideSection } from './AbsensiGuideSection';
import { PendaftaranAlertSection } from './PendaftaranAlertSection';
import { MasterDataGuideSection } from './MasterDataGuideSection';

export default function Panduan() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-[#1D3557] to-[#0077B6] p-5 sm:p-6 text-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
              <BookOpen size={22} />
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                Panduan Operasional Dashboard
              </h1>
              <p className="text-xs sm:text-sm text-sky-100 mt-0.5">
                {isAdmin
                  ? 'Dokumentasi ringkas alur kerja operasional & master data khusus Admin Pusat.'
                  : 'Dokumentasi ringkas alur kerja harian khusus Pengelola Kolam.'}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
            Peran: {isAdmin ? 'Admin Pusat' : `Pengelola Kolam${user?.lokasi ? ` · ${user.lokasi}` : ''}`}
          </span>
        </div>
      </div>

      {isAdmin ? (
        <div className="space-y-6">
          <MonitoringGuideSection />
          <AbsensiGuideSection sectionNumber={2} />
          <PendaftaranAlertSection sectionNumber={3} />
          <MasterDataGuideSection />
        </div>
      ) : (
        <div className="space-y-6">
          <PendaftaranAlertSection sectionNumber={1} />
          <AbsensiGuideSection sectionNumber={2} />
          <Card className="p-4 bg-slate-50/80 border border-slate-200/80 flex items-start gap-3">
            <Info size={18} className="text-[#0077B6] shrink-0 mt-0.5" />
            <p className="text-xs text-slate-600 leading-relaxed">
              Pengaturan <strong>Monitoring Kuota</strong> (buka/tutup rekrutmen pelatih) serta{' '}
              <strong>Master Data</strong> (Lokasi, Jadwal &amp; Sesi, Harga &amp; Paket, dan Rekening Pembayaran)
              dikelola oleh <strong>Admin Pusat</strong>. Apabila ada perubahan jam sesi, harga, atau kebutuhan pelatih
              di kolam Anda, silakan koordinasikan langsung dengan Admin Pusat.
            </p>
          </Card>
        </div>
      )}
    </div>
  );
}

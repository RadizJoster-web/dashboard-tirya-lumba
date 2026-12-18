import { useState } from 'react';
import { Info } from 'lucide-react';
import { useAuth } from '../../lib/auth-context';
import { Card, PageHeader } from '../../components/ui';
import { MonitoringGuideSection } from './MonitoringGuideSection';
import { AbsensiGuideSection } from './AbsensiGuideSection';
import { PendaftaranAlertSection } from './PendaftaranAlertSection';
import { MasterDataGuideSection } from './MasterDataGuideSection';

type AdminTab = 'all' | 'monitoring' | 'absensi' | 'pendaftaran' | 'master';

const ADMIN_TABS: Array<{ id: AdminTab; label: string }> = [
  { id: 'all', label: 'Semua Topik' },
  { id: 'monitoring', label: '1. Monitoring Kuota' },
  { id: 'absensi', label: '2. Absensi' },
  { id: 'pendaftaran', label: '3. Pendaftaran' },
  { id: 'master', label: '4. Master Data & Workflow' },
];

export default function Panduan() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [tab, setTab] = useState<AdminTab>('all');

  return (
    <div className="space-y-5 pb-10">
      <PageHeader
        title="Panduan Operasional Dashboard"
        subtitle={
          isAdmin
            ? 'Dokumentasi ringkas alur kerja operasional & master data untuk Admin Pusat.'
            : 'Dokumentasi ringkas alur kerja harian untuk Pengelola Kolam.'
        }
        actions={
          <span className="inline-flex items-center rounded-full border border-[#00B4D8]/30 bg-[#E0FBFC] px-3 py-1 text-xs font-semibold text-[#0077B6]">
            {isAdmin ? 'Mode Admin Pusat' : `Mode Pengelola${user?.lokasi ? ` · ${user.lokasi}` : ''}`}
          </span>
        }
      />

      {isAdmin ? (
        <>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter topik panduan">
            {ADMIN_TABS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0077B6] text-white shadow-2xs'
                      : 'border border-gray-200 bg-white text-slate-600 hover:border-[#00B4D8]/50 hover:text-[#0077B6]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-5">
            {(tab === 'all' || tab === 'monitoring') && <MonitoringGuideSection />}
            {(tab === 'all' || tab === 'absensi') && <AbsensiGuideSection sectionNumber={2} />}
            {(tab === 'all' || tab === 'pendaftaran') && <PendaftaranAlertSection sectionNumber={3} />}
            {(tab === 'all' || tab === 'master') && <MasterDataGuideSection />}
          </div>
        </>
      ) : (
        <div className="space-y-5">
          <PendaftaranAlertSection sectionNumber={1} />
          <AbsensiGuideSection sectionNumber={2} />
          <Card className="bg-slate-50/80">
            <div className="flex items-start gap-3">
              <Info size={18} className="text-[#0077B6] shrink-0 mt-0.5" />
              <p className="text-sm text-slate-600 leading-6">
                Pengaturan <strong>Monitoring Kuota</strong> (buka/tutup rekrutmen pelatih) dan{' '}
                <strong>Master Data</strong> (Lokasi, Jadwal &amp; Sesi, Harga &amp; Paket, serta Pembayaran) dikelola
                oleh <strong>Admin Pusat</strong>. Jika ada perubahan jam sesi, harga, atau kebutuhan pelatih di kolam
                Anda, silakan koordinasikan dengan Admin Pusat.
              </p>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

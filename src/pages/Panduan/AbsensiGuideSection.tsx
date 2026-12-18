import { ClipboardCheck, Clock, ShieldCheck, UserCheck } from 'lucide-react';
import { Card } from '../../components/ui';

export function AbsensiGuideSection({ sectionNumber = 2 }: { sectionNumber?: number }) {
  return (
    <Card className="p-5 sm:p-6 space-y-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
          <ClipboardCheck size={20} />
        </div>
        <div>
          <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 mb-1">
            Admin Pusat &amp; Pengelola Kolam
          </span>
          <h2 className="font-display text-lg font-bold text-[#1D3557]">
            {sectionNumber}. Aturan &amp; Waktu Pelaksanaan Absensi
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Memastikan kehadiran tercatat tepat waktu dan kuota pertemuan murid terpotong secara akurat.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-sky-200/80 bg-sky-50/60 p-4 space-y-2">
        <div className="flex items-center gap-2 text-sm font-bold text-[#1D3557]">
          <Clock size={16} className="text-[#0077B6]" />
          <span>Kapan Absensi Bisa Dilakukan?</span>
        </div>
        <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700 leading-relaxed">
          <li>
            Absensi <strong>hanya terbuka pada hari jadwal latihan berlangsung</strong> dan tepat di dalam rentang jam
            sesi aktif (waktu <strong>WIB</strong>), yaitu antara <strong>Jam Mulai</strong> sampai{' '}
            <strong>Jam Selesai</strong> sesi tersebut.
          </li>
          <li>
            Di luar jam tersebut, kelas otomatis terkunci dengan status <em>Belum Dimulai</em>, <em>Sesi Berakhir</em>,
            atau <em>Belum Waktunya</em> — sehingga absensi tidak bisa diisi sebelum latihan dimulai ataupun setelah sesi
            berakhir.
          </li>
          <li>
            Kuota pertemuan murid (<code>activeSessions</code>) <strong>hanya berkurang 1 sesi</strong> apabila murid
            dicatat berstatus <strong>Hadir</strong>. Jika berstatus <strong>Tidak Hadir</strong>, kuota pertemuan murid
            tidak berkurang.
          </li>
        </ul>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1D3557]">
            <ShieldCheck size={16} className="text-[#0077B6]" />
            <span>Kelas Reguler → Oleh Pengelola Kolam</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-600">
            Absensi untuk <strong>Kelas Reguler</strong> wajib dilakukan oleh <strong>Pengelola Kolam</strong> (atau
            Admin Pusat bila diperlukan) melalui menu <strong>Absensi</strong> di Dashboard ini saat sesi sedang
            berlangsung. Pengelola memastikan kehadiran <strong>pelatih dan seluruh murid</strong> di kolam yang
            dikelolanya.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1D3557]">
            <UserCheck size={16} className="text-amber-600" />
            <span>Kelas Privat → Oleh Pelatih</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-600">
            Khusus <strong>Kelas Privat</strong> (1-on-1), pencatatan/konfirmasi kehadiran dilakukan langsung oleh{' '}
            <strong>Pelatih</strong> yang mengajar murid tersebut sesuai jadwal sesi privatnya. Pengelola kolam dan
            Admin tetap dapat memantau riwayat kehadiran pada tab <strong>Riwayat Presensi</strong> untuk memastikan
            pelaksanaan berjalan tertib.
          </p>
        </div>
      </div>
    </Card>
  );
}

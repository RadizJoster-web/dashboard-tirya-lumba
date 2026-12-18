import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, ShieldCheck, UserCheck } from 'lucide-react';
import { Card } from '../../components/ui';

export function AbsensiGuideSection({ sectionNumber = 2 }: { sectionNumber?: number }) {
  return (
    <Card
      title={`${sectionNumber}. Aturan & Waktu Pelaksanaan Absensi`}
      subtitle="Panduan jendela waktu presensi dan pembagian tanggung jawab antara Pengelola Kolam dan Pelatih."
      action={
        <Link
          to="/absen"
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0077B6] hover:bg-[#E0FBFC] hover:border-[#00B4D8]/40 transition-colors"
        >
          <span>Buka Absensi</span>
          <ArrowUpRight size={14} />
        </Link>
      }
      bodyClassName="space-y-4"
    >
      <div className="rounded-xl border border-[#00B4D8]/30 bg-[#E0FBFC]/30 p-4 space-y-2.5">
        <div className="flex items-center gap-2 text-sm font-bold text-[#1D3557]">
          <Clock size={16} className="text-[#0077B6]" />
          <span>Kapan Absensi Bisa Dilakukan?</span>
        </div>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 leading-6">
          <li>
            Absensi <strong>hanya terbuka pada hari latihan berlangsung</strong>, tepat di antara{' '}
            <strong>Jam Mulai</strong> sampai <strong>Jam Selesai</strong> sesi (zona waktu <strong>WIB</strong>).
          </li>
          <li>
            Di luar jendela jam tersebut, tombol absen otomatis terkunci (<em>Belum Dimulai</em>,{' '}
            <em>Sesi Berakhir</em>, atau <em>Belum Waktunya</em>).
          </li>
          <li>
            Kuota sesi murid (<code>activeSessions</code>) <strong>hanya berkurang 1</strong> jika murid dicatat{' '}
            <strong>Hadir</strong>. Jika <strong>Tidak Hadir</strong>, sisa pertemuan murid tidak berkurang.
          </li>
        </ul>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1D3557]">
            <ShieldCheck size={16} className="text-[#0077B6]" />
            <span>Kelas Reguler — Oleh Pengelola Kolam</span>
          </div>
          <p className="text-sm text-slate-600 leading-6">
            Absensi <strong>Kelas Reguler</strong> wajib dilakukan oleh <strong>Pengelola Kolam</strong> (atau Admin
            Pusat) melalui menu <strong>Absensi</strong> saat sesi sedang berjalan. Pengelola mencatat kehadiran{' '}
            <strong>pelatih dan seluruh murid</strong> di kolam tugasnya.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1D3557]">
            <UserCheck size={16} className="text-[#0077B6]" />
            <span>Kelas Privat — Oleh Pelatih</span>
          </div>
          <p className="text-sm text-slate-600 leading-6">
            Khusus <strong>Kelas Privat (1-on-1)</strong>, pencatatan/konfirmasi kehadiran dilakukan langsung oleh{' '}
            <strong>Pelatih</strong> yang mengajar sesuai jadwal privatnya. Pengelola Kolam dan Admin dapat memantau
            seluruh catatan pada tab <strong>Riwayat Presensi</strong>.
          </p>
        </div>
      </div>
    </Card>
  );
}

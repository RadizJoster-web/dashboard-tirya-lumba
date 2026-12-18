import { Link } from 'react-router-dom';
import { ArrowUpRight, Lock, Unlock } from 'lucide-react';
import { Card } from '../../components/ui';

export function MonitoringGuideSection() {
  return (
    <Card
      title="1. Monitoring Kuota & Kontrol Pendaftaran Pelatih"
      subtitle="Pantau rasio pelatih terhadap murid di setiap kolam dan atur status buka/tutup lowongan pelatih."
      action={
        <Link
          to="/monitoring"
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0077B6] hover:bg-[#E0FBFC] hover:border-[#00B4D8]/40 transition-colors"
        >
          <span>Buka Monitoring</span>
          <ArrowUpRight size={14} />
        </Link>
      }
      bodyClassName="space-y-5"
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Fungsi &amp; Contoh Real Case
          </p>
          <p className="text-sm text-slate-700 leading-6">
            Menampilkan ringkasan jumlah pelatih aktif dan murid aktif per kolam. Klik kartu kolam untuk membuka panel
            detail berisi daftar pelatih beserta murid yang dibimbingnya.
          </p>
          <div className="rounded-lg border-l-4 border-[#0077B6] bg-white p-3.5 text-sm text-slate-700 leading-6 shadow-2xs">
            <p className="text-xs font-bold text-[#0077B6] mb-1">Contoh Kasus Nyata</p>
            Di <strong>Kolam Graha Raya</strong> tercatat <strong>28 murid aktif</strong> dengan hanya{' '}
            <strong>2 pelatih</strong>, sedangkan kolam lain memiliki 5 pelatih untuk 10 murid. Admin dapat segera
            membuka lowongan pelatih di Graha Raya agar kuota kelas Reguler (maks. 7 murid/sesi) tidak cepat penuh.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Tombol Switch Buka / Tutup Pendaftaran Pelatih
          </p>
          <p className="text-sm text-slate-700 leading-6">
            Switch pada tiap kolam mengatur apakah kolam tersebut menerima pendaftar pelatih baru di{' '}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-xs text-[#1D3557]">/daftar/guru</code>.
          </p>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3">
              <Unlock size={16} className="text-emerald-700 shrink-0 mt-0.5" />
              <p className="text-emerald-950 leading-5">
                <strong>BUKA:</strong> Kolam tampil di form pendaftaran pelatih. Aktifkan saat murid bertambah, kolam
                mitra baru dibuka, atau jumlah pelatih berkurang.
              </p>
            </div>
            <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50/70 p-3">
              <Lock size={16} className="text-rose-700 shrink-0 mt-0.5" />
              <p className="text-rose-950 leading-5">
                <strong>TUTUP:</strong> Calon pelatih <strong>tidak dapat mendaftar</strong> di kolam ini. Gunakan saat
                jumlah pelatih sudah cukup agar tidak menumpuk tanpa murid. Menutup switch tidak mengganggu jadwal murid
                yang sedang berjalan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

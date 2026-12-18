import { Activity, AlertCircle, Lock, Unlock } from 'lucide-react';
import { Card } from '../../components/ui';

export function MonitoringGuideSection() {
  return (
    <Card className="p-5 sm:p-6 space-y-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E0FBFC] text-[#0077B6]">
          <Activity size={20} />
        </div>
        <div>
          <span className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0077B6] mb-1">
            Khusus Admin Pusat
          </span>
          <h2 className="font-display text-lg font-bold text-[#1D3557]">
            1. Monitoring Kuota &amp; Kontrol Pendaftaran Pelatih
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Pantau sebaran pelatih dan murid di setiap kolam serta atur buka/tutup lowongan pelatih baru.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-2">
          <h3 className="text-sm font-bold text-[#1D3557]">Fungsi Utama</h3>
          <p className="text-xs leading-relaxed text-slate-600">
            Menampilkan kondisi beban operasional tiap kolam secara ringkas: jumlah pelatih aktif, jumlah murid aktif,
            dan daftar murid yang dibimbing oleh masing-masing pelatih (klik kartu kolam untuk membuka panel detail).
          </p>
          <div className="rounded-lg bg-white border border-slate-200/70 p-3 text-xs text-slate-600 space-y-1">
            <p className="font-bold text-[#0077B6]">Contoh Real Case:</p>
            <p className="leading-relaxed">
              Di <strong>Kolam Graha Raya</strong> terlihat ada <strong>28 murid aktif</strong> tetapi hanya ditangani
              <strong> 2 pelatih</strong>, sementara di kolam lain 5 pelatih hanya menangani 10 murid. Dari sini Admin
              bisa langsung membuka rekrutmen pelatih di Graha Raya agar kapasitas kelas Reguler (maks. 7 murid/sesi)
              tidak cepat penuh.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-3">
          <h3 className="text-sm font-bold text-[#1D3557]">Fungsi Tombol Switch (Buka / Tutup Kolam)</h3>
          <p className="text-xs leading-relaxed text-slate-600">
            Tombol switch di setiap kartu kolam mengatur apakah kolam tersebut <strong>menerima pendaftaran pelatih baru</strong> di Landing Page (<code>/daftar/guru</code>) atau tidak.
          </p>
          <div className="space-y-2 text-xs">
            <div className="flex items-start gap-2.5 rounded-lg bg-emerald-50/80 border border-emerald-200/70 p-2.5">
              <Unlock size={15} className="text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-emerald-950 leading-relaxed">
                <strong>Posisi BUKA (Aktif):</strong> Kolam muncul di pilihan pendaftaran pelatih. Gunakan saat jumlah
                murid meningkat, ada kolam mitra baru, atau pelatih di kolam tersebut berkurang.
              </p>
            </div>
            <div className="flex items-start gap-2.5 rounded-lg bg-rose-50/80 border border-rose-200/70 p-2.5">
              <Lock size={15} className="text-rose-600 shrink-0 mt-0.5" />
              <p className="text-rose-950 leading-relaxed">
                <strong>Posisi TUTUP (Nonaktif):</strong> Calon pelatih <strong>tidak bisa mendaftar</strong> menjadi
                guru di kolam ini. Gunakan saat jumlah pelatih sudah mencukupi agar tidak terjadi penumpukan pelatih
                tanpa murid. Jika seluruh kolam ditutup, form daftar pelatih otomatis tertutup.
              </p>
            </div>
          </div>
          <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <AlertCircle size={13} className="text-amber-500 shrink-0" />
            <span>Menutup switch hanya menghentikan pendaftaran pelatih baru, tidak mengganggu jadwal murid yang sudah berjalan.</span>
          </p>
        </div>
      </div>
    </Card>
  );
}

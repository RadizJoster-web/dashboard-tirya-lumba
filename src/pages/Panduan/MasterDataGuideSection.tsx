import { CalendarDays, CreditCard, Database, MapPin, ShieldCheck, Wallet } from 'lucide-react';
import { Card } from '../../components/ui';

const MASTER_PAGES = [
  {
    icon: MapPin,
    title: 'Lokasi & Area',
    func: 'Mengelola daftar wilayah (Area) serta data kolam renang mitra/non-mitra beserta foto, kategori, dan titik Google Maps.',
    whenToEdit: 'Saat ada kolam baru, kolam berhenti kerjasama, ganti foto/link lokasi, atau penambahan area layanan baru.',
  },
  {
    icon: CalendarDays,
    title: 'Jadwal & Sesi',
    func: 'Mengatur daftar sesi jam latihan (mis. Sesi 1–4, jam mulai & selesai WIB) per hari untuk setiap kolam.',
    whenToEdit: 'Saat jam buka kolam berubah, ada penambahan/pengurangan sesi harian, atau penyesuaian jam operasional weekend.',
  },
  {
    icon: Wallet,
    title: 'Harga & Paket',
    func: 'Mengatur tarif kelas Reguler & Privat (termasuk pemisahan harga Anak < 15 thn & Dewasa ≥ 15 thn), jumlah sesi, dan biaya pendaftaran murid baru.',
    whenToEdit: 'Saat ada kenaikan/promo tarif kolam, penyesuaian biaya daftar, atau penambahan paket baru di suatu kolam.',
  },
  {
    icon: CreditCard,
    title: 'Pembayaran',
    func: 'Mengatur media pembayaran manual yang tampil di form daftar murid: Uang Digital / QRIS (gambar QR) dan Transfer Bank (nomor rekening & atas nama).',
    whenToEdit: 'Saat pergantian rekening bank, pembaruan gambar QRIS, atau menonaktifkan sementara rekening tertentu.',
  },
  {
    icon: ShieldCheck,
    title: 'Pengelola',
    func: 'Membuat dan mengelola akun Pengelola Kolam serta menugaskan setiap pengelola ke kolam renang spesifiknya.',
    whenToEdit: 'Saat ada pengelola kolam baru bergabung, rotasi tugas antar kolam, atau penonaktifan akun pengelola lama.',
  },
];

const NEW_POOL_STEPS = [
  { step: '1', title: 'Tambah Area & Lokasi Kolam', desc: 'Masuk ke Master Lokasi → buat Area (jika wilayah baru), lalu tambahkan Lokasi Kolam beserta Kategori (Kerjasama / Non-Kerjasama), foto, dan link Google Maps.' },
  { step: '2', title: 'Atur Jadwal & Sesi Kolam', desc: 'Masuk ke Jadwal & Sesi → pilih kolam baru tersebut, lalu atur hari operasional dan rentang jam setiap sesi (WIB) agar jadwal pelatih dan absensi aktif.' },
  { step: '3', title: 'Buat Harga & Paket', desc: 'Masuk ke Harga & Paket → pilih kolam baru, lalu tentukan tarif Reguler (Anak/Dewasa), Privat, jumlah sesi, dan biaya pendaftaran murid baru.' },
  { step: '4', title: 'Buat Akun Pengelola Kolam', desc: 'Masuk ke Pengelola → buat akun pengelola dan kaitkan langsung ke kolam baru tersebut agar ia bisa memverifikasi pendaftar dan mengisi absensi.' },
  { step: '5', title: 'Buka Pendaftaran Pelatih', desc: 'Masuk ke Monitoring Kuota → pastikan tombol Switch kolam baru dalam posisi BUKA agar calon pelatih bisa mendaftar dan memilih jadwal mengajar di kolam ini.' },
  { step: '6', title: 'Pastikan Media Pembayaran Aktif', desc: 'Cek menu Pembayaran agar minimal ada rekening Transfer Bank atau QRIS aktif. Setelah pelatih terdaftar & disetujui, kolam siap menerima pendaftaran murid.' },
];

export function MasterDataGuideSection() {
  return (
    <Card className="p-5 sm:p-6 space-y-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
          <Database size={20} />
        </div>
        <div>
          <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 mb-1">
            Khusus Admin Pusat
          </span>
          <h2 className="font-display text-lg font-bold text-[#1D3557]">
            4. Master Data &amp; Alur Penambahan Kolam Baru
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Fondasi pengaturan sistem agar operasional pelatih, murid, dan pengelola berjalan sinkron.
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {MASTER_PAGES.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1D3557]">
                <Icon size={15} className="text-[#0077B6] shrink-0" />
                <span>{item.title}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-slate-700">Fungsi:</strong> {item.func}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-200/70 pt-2">
                <strong className="text-[#0077B6]">Kapan diubah:</strong> {item.whenToEdit}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#00B4D8]/30 bg-[#E0FBFC]/30 p-4 sm:p-5 space-y-3.5">
        <div>
          <h3 className="text-sm font-bold text-[#1D3557]">
            Workflow Menambahkan Kolam Kerjasama / Non-Kerjasama Baru
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Ikuti urutan ini agar kolam baru langsung muncul di Landing Page dan siap digunakan oleh Pengelola, Pelatih, serta Murid:
          </p>
        </div>

        <ol className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {NEW_POOL_STEPS.map((s) => (
            <li key={s.step} className="rounded-xl bg-white border border-slate-200/80 p-3.5 space-y-1.5 shadow-2xs">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0077B6] text-[11px] font-bold text-white">
                  {s.step}
                </span>
                <span className="text-xs font-bold text-[#1D3557]">{s.title}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-8">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </Card>
  );
}

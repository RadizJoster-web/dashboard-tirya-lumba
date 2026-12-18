import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, CreditCard, MapPin, ShieldCheck, Wallet } from 'lucide-react';
import { Card } from '../../components/ui';

const MASTER_PAGES = [
  {
    icon: MapPin,
    path: '/lokasi',
    title: 'Lokasi & Area',
    func: 'Mengelola wilayah (Area) dan data kolam renang (kategori, foto, link Google Maps).',
    whenToEdit: 'Ada kolam kerjasama/non-kerjasama baru, tutup, ganti foto, atau ubah titik peta.',
  },
  {
    icon: CalendarDays,
    path: '/jadwal',
    title: 'Jadwal & Sesi',
    func: 'Mengatur daftar sesi latihan dan rentang jam mulai–selesai (WIB) per hari untuk tiap kolam.',
    whenToEdit: 'Jam operasional kolam berubah, tambah/kurangi sesi harian, atau ubah jam weekend.',
  },
  {
    icon: Wallet,
    path: '/paket',
    title: 'Harga & Paket',
    func: 'Mengatur tarif Reguler (Anak < 15 thn / Dewasa ≥ 15 thn), Privat, jumlah sesi, dan biaya daftar.',
    whenToEdit: 'Penyesuaian harga kolam, promo, atau perubahan biaya pendaftaran murid baru.',
  },
  {
    icon: CreditCard,
    path: '/pembayaran',
    title: 'Pembayaran',
    func: 'Mengatur media pembayaran manual (Transfer Bank & QRIS) yang tampil di form pendaftaran.',
    whenToEdit: 'Pergantian nomor rekening, pembaruan gambar QRIS, atau menonaktifkan media tertentu.',
  },
  {
    icon: ShieldCheck,
    path: '/pengelola',
    title: 'Pengelola',
    func: 'Membuat akun Pengelola Kolam dan menugaskannya ke kolam renang spesifik.',
    whenToEdit: 'Ada pengelola baru, rotasi kolam tugas, atau menonaktifkan akun pengelola lama.',
  },
];

const NEW_POOL_STEPS = [
  { step: '1', title: 'Tambah Area & Lokasi Kolam', desc: 'Buka Lokasi → tambah Area bila wilayah baru, lalu tambahkan Lokasi Kolam beserta kategori (Kerjasama / Non-Kerjasama), foto, dan link Google Maps.' },
  { step: '2', title: 'Atur Jadwal & Sesi Kolam', desc: 'Buka Jadwal & Sesi → pilih kolam baru, lalu tentukan hari operasional dan jam mulai–selesai (WIB) agar jadwal pelatih dan absensi aktif.' },
  { step: '3', title: 'Buat Harga & Paket', desc: 'Buka Harga & Paket → pilih kolam baru, lalu atur tarif Reguler (Anak/Dewasa), Privat, jumlah pertemuan, dan biaya pendaftaran murid baru.' },
  { step: '4', title: 'Buat Akun Pengelola Kolam', desc: 'Buka Pengelola → buat akun pengelola dan tautkan langsung ke kolam baru agar bisa memverifikasi pendaftar dan mengisi absensi.' },
  { step: '5', title: 'Buka Switch Pendaftaran Pelatih', desc: 'Buka Monitoring Kuota → pastikan tombol Switch kolam baru dalam posisi BUKA agar calon pelatih dapat mendaftar dan memilih jadwal di kolam ini.' },
  { step: '6', title: 'Pastikan Media Pembayaran Aktif', desc: 'Cek menu Pembayaran agar minimal tersedia 1 rekening Transfer Bank atau QRIS aktif. Setelah pelatih disetujui, kolam siap menerima murid.' },
];

export function MasterDataGuideSection() {
  return (
    <Card
      title="4. Master Data & Alur Penambahan Kolam Baru"
      subtitle="Ringkasan fungsi setiap halaman Master Data, waktu perubahan, dan urutan setup kolam baru."
      bodyClassName="space-y-6"
    >
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {MASTER_PAGES.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2.5">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#1D3557]">
                    <Icon size={16} className="text-[#0077B6] shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#0077B6] hover:underline"
                  >
                    Buka <ArrowUpRight size={13} />
                  </Link>
                </div>
                <p className="text-[13px] text-slate-700 leading-5">
                  <strong>Fungsi:</strong> {item.func}
                </p>
              </div>
              <p className="text-[13px] text-slate-600 leading-5 border-t border-slate-200 pt-2">
                <strong className="text-[#0077B6]">Kapan diubah:</strong> {item.whenToEdit}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#00B4D8]/30 bg-[#E0FBFC]/25 p-4 sm:p-5 space-y-4">
        <div>
          <h4 className="font-display text-base font-bold text-[#1D3557]">
            Workflow Menambahkan Kolam Kerjasama / Non-Kerjasama Baru
          </h4>
          <p className="text-xs text-slate-600 mt-0.5">
            Jalankan secara berurutan agar Pengelola, Pelatih, dan Murid dapat langsung beroperasi tanpa kendala:
          </p>
        </div>

        <ol className="grid gap-3 md:grid-cols-2">
          {NEW_POOL_STEPS.map((s) => (
            <li key={s.step} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0077B6] text-xs font-bold text-white">
                {s.step}
              </span>
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#1D3557]">{s.title}</p>
                <p className="text-[13px] text-slate-600 leading-5">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Card>
  );
}

import { Link } from 'react-router-dom';
import { Callout, DocH3, DocP, DocSection, StepList } from './DocPrimitives';

const MASTER_PAGES = [
  { path: '/lokasi', title: 'Lokasi', func: 'Daftar area dan kolam renang beserta kategori, foto, dan titik Google Maps.', when: 'Ada kolam baru, kolam berhenti bekerja sama, atau foto/lokasi berubah.' },
  { path: '/jadwal', title: 'Jadwal & Sesi', func: 'Jam mulai dan selesai setiap sesi latihan per hari untuk tiap kolam.', when: 'Jam operasional kolam berubah atau ada sesi yang ditambah/dikurangi.' },
  { path: '/paket', title: 'Harga & Paket', func: 'Tarif kelas Reguler (Anak/Dewasa) dan Privat, jumlah pertemuan, serta biaya pendaftaran.', when: 'Ada kenaikan harga, promo, atau perubahan biaya pendaftaran.' },
  { path: '/pembayaran', title: 'Pembayaran', func: 'Rekening Transfer Bank dan QRIS yang tampil di formulir pendaftaran murid.', when: 'Rekening atau gambar QRIS berganti, atau ada media yang perlu dinonaktifkan.' },
  { path: '/pengelola', title: 'Pengelola', func: 'Akun Pengelola Kolam dan kolam yang menjadi tanggung jawabnya.', when: 'Ada pengelola baru, rotasi kolam, atau pengelola berhenti.' },
];

const NEW_POOL_STEPS = [
  { title: 'Tambahkan lokasi kolam', desc: 'Di menu Lokasi, buat area baru jika belum ada, lalu tambahkan kolam beserta kategori (Kerjasama / Non-Kerjasama), foto, dan link Google Maps.' },
  { title: 'Atur jadwal dan sesi', desc: 'Di menu Jadwal & Sesi, pilih kolam baru lalu tentukan hari operasional serta jam setiap sesi. Tanpa langkah ini pelatih tidak bisa memilih jadwal dan absensi tidak dapat dibuka.' },
  { title: 'Tentukan harga dan paket', desc: 'Di menu Harga & Paket, isi tarif Reguler dan Privat, jumlah pertemuan, serta biaya pendaftaran untuk kolam tersebut.' },
  { title: 'Buat akun pengelola', desc: 'Di menu Pengelola, buat akun dan tautkan ke kolam baru agar pengelola dapat memverifikasi pendaftaran dan mengisi absensi.' },
  { title: 'Buka pendaftaran pelatih', desc: 'Di Monitoring Kuota, pastikan switch kolam baru dalam posisi Buka agar calon pelatih dapat mendaftar di kolam tersebut.' },
  { title: 'Pastikan media pembayaran aktif', desc: 'Cek menu Pembayaran: minimal satu rekening atau QRIS harus aktif. Setelah pelatih disetujui, kolam siap menerima murid.' },
];

export function MasterDataGuideSection({ number }: { number: number }) {
  return (
    <DocSection
      id="master-data"
      number={number}
      audience="Admin Pusat"
      title="Master Data"
      lead="Master Data adalah pengaturan dasar yang dipakai oleh seluruh sistem. Perubahan di sini langsung tampil di website pendaftaran dan memengaruhi pelatih, murid, serta pengelola."
    >
      <div className="space-y-3">
        <DocH3>Fungsi setiap halaman</DocH3>
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Halaman</th>
                <th className="px-4 py-3 font-semibold">Fungsi</th>
                <th className="px-4 py-3 font-semibold">Kapan perlu diubah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 align-top leading-7 text-slate-700">
              {MASTER_PAGES.map((p) => (
                <tr key={p.path}>
                  <td className="whitespace-nowrap px-4 py-3">
                    <Link to={p.path} className="font-semibold text-[#0077B6] underline-offset-4 hover:underline">
                      {p.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{p.func}</td>
                  <td className="px-4 py-3">{p.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-4">
        <DocH3>Alur menambahkan kolam baru</DocH3>
        <DocP>
          Berlaku untuk kolam kerjasama maupun non-kerjasama. Ikuti urutan berikut agar pelatih, murid, dan pengelola
          dapat langsung beroperasi.
        </DocP>
        <StepList steps={NEW_POOL_STEPS} />
        <Callout variant="note" title="Urutan itu penting">
          Pelatih hanya bisa memilih kolam yang sudah memiliki jadwal sesi, dan murid hanya bisa mendaftar jika kolam
          memiliki paket harga serta pelatih yang sudah disetujui.
        </Callout>
      </div>
    </DocSection>
  );
}

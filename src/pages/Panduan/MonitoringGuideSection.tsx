import { Callout, DocCode, DocH3, DocList, DocP, DocSection } from './DocPrimitives';
import { DocPageLink } from './DocPageLink';

export function MonitoringGuideSection({ number }: { number: number }) {
  return (
    <DocSection
      id="monitoring"
      number={number}
      audience="Admin Pusat"
      title="Monitoring Kuota"
      lead="Halaman untuk memantau beban setiap kolam (jumlah pelatih dan murid aktif) sekaligus mengatur apakah kolam tersebut sedang membuka pendaftaran pelatih baru."
    >
      <div className="space-y-3">
        <DocH3>Fungsi halaman</DocH3>
        <DocP>
          Setiap kartu kolam menampilkan jumlah pelatih aktif dan murid aktif. Klik salah satu kartu untuk membuka panel
          detail yang berisi daftar pelatih beserta murid yang sedang dibimbingnya.
        </DocP>
        <Callout variant="tip" title="Contoh kasus nyata">
          Kolam Graha Raya memiliki <strong>28 murid aktif</strong> tetapi hanya <strong>2 pelatih</strong>, sedangkan
          kolam lain memiliki 5 pelatih untuk 10 murid. Dari data ini Admin tahu bahwa Graha Raya perlu tambahan pelatih
          agar kelas Reguler (maksimal 7 murid per sesi) tidak cepat penuh dan calon murid tidak tertolak.
        </Callout>
      </div>

      <div className="space-y-3">
        <DocH3>Tombol switch: buka atau tutup kolam</DocH3>
        <DocP>
          Switch pada setiap kolam mengatur apakah kolam tersebut muncul di formulir pendaftaran pelatih (
          <DocCode>/daftar/guru</DocCode>) pada website utama.
        </DocP>
        <DocList
          items={[
            <>
              <strong className="text-[#1D3557]">Buka (aktif)</strong> — calon pelatih dapat memilih kolam ini saat
              mendaftar. Aktifkan ketika jumlah murid bertambah, ada kolam mitra baru, atau ada pelatih yang berhenti.
            </>,
            <>
              <strong className="text-[#1D3557]">Tutup (nonaktif)</strong> — calon pelatih{' '}
              <strong>tidak bisa mendaftar menjadi guru di kolam ini</strong>. Gunakan ketika jumlah pelatih sudah
              cukup, agar tidak ada pelatih yang diterima tetapi tidak mendapat murid.
            </>,
          ]}
        />
        <Callout variant="note" title="Yang tidak terpengaruh">
          Menutup switch hanya menghentikan pendaftaran pelatih baru. Jadwal pelatih dan murid yang sudah berjalan
          tetap aktif seperti biasa. Jika semua kolam ditutup, formulir pendaftaran pelatih akan tertutup otomatis.
        </Callout>
      </div>

      <DocPageLink to="/monitoring" label="Buka halaman Monitoring Kuota" />
    </DocSection>
  );
}

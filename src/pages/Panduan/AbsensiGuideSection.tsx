import { Callout, DocCode, DocH3, DocList, DocP, DocSection } from './DocPrimitives';
import { DocPageLink } from './DocPageLink';

export function AbsensiGuideSection({ number }: { number: number }) {
  return (
    <DocSection
      id="absensi"
      number={number}
      audience="Admin Pusat & Pengelola Kolam"
      title="Absensi"
      lead="Absensi mencatat kehadiran pelatih dan murid di setiap sesi latihan. Kehadiran murid langsung memotong sisa kuota pertemuannya, sehingga pencatatan harus tepat waktu dan akurat."
    >
      <div className="space-y-3">
        <DocH3>Kapan absensi bisa dilakukan</DocH3>
        <DocList
          items={[
            <>
              Hanya pada <strong className="text-[#1D3557]">hari jadwal latihan</strong> kelas tersebut.
            </>,
            <>
              Hanya di antara <strong className="text-[#1D3557]">jam mulai</strong> dan{' '}
              <strong className="text-[#1D3557]">jam selesai</strong> sesi, mengikuti waktu WIB. Contoh: Sesi 3 pukul
              15.00–16.00 hanya bisa diabsen dalam rentang jam tersebut.
            </>,
            <>
              Di luar rentang itu kelas terkunci dengan label <em>Belum Waktunya</em>, <em>Belum Dimulai</em>, atau{' '}
              <em>Sesi Berakhir</em>.
            </>,
          ]}
        />
        <Callout variant="warning" title="Jangan menunda absensi">
          Absensi tidak dapat diisi setelah sesi berakhir. Pastikan absensi selesai sebelum jam selesai sesi.
        </Callout>
      </div>

      <div className="space-y-3">
        <DocH3>Siapa yang melakukan absensi</DocH3>
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <table className="w-full text-left text-[15px]">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Jenis kelas</th>
                <th className="px-4 py-3 font-semibold">Dilakukan oleh</th>
                <th className="px-4 py-3 font-semibold">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 align-top leading-7 text-slate-700">
              <tr>
                <td className="px-4 py-3 font-semibold text-[#1D3557]">Reguler</td>
                <td className="px-4 py-3">Pengelola Kolam</td>
                <td className="px-4 py-3">
                  Melalui menu Absensi di dashboard. Pengelola mencatat kehadiran pelatih dan seluruh murid di kolamnya.
                  Admin Pusat dapat membantu bila diperlukan.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-[#1D3557]">Privat</td>
                <td className="px-4 py-3">Pelatih</td>
                <td className="px-4 py-3">
                  Kelas 1-on-1 dicatat langsung oleh pelatih yang mengajar. Pengelola dan Admin memantaunya lewat tab
                  Riwayat Presensi.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-3">
        <DocH3>Pengaruh terhadap kuota murid</DocH3>
        <DocP>
          Sisa pertemuan murid (<DocCode>activeSessions</DocCode>) berkurang 1 hanya jika murid dicatat{' '}
          <strong className="text-[#1D3557]">Hadir</strong>. Murid yang dicatat Tidak Hadir tidak kehilangan kuota.
          Jika status salah dicatat, perbaiki pada sesi yang sama dan kuota akan disesuaikan kembali.
        </DocP>
      </div>

      <DocPageLink to="/absen" label="Buka halaman Absensi" />
    </DocSection>
  );
}

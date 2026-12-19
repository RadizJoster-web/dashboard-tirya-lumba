import { Callout, DocP, DocSection } from './DocPrimitives';
import { DocPageLink } from './DocPageLink';

export function PendaftaranAlertSection({ number }: { number: number }) {
  return (
    <DocSection
      id="pendaftaran"
      number={number}
      audience="Admin Pusat & Pengelola Kolam"
      title="Pendaftaran"
      lead="Antrean pendaftaran berisi calon murid yang sudah memilih jadwal dan mengirim bukti pembayaran. Ini adalah sumber pemasukan utama Tirya Lumba."
    >
      <Callout variant="danger" title="Wajib dicek setiap hari">
        Pendaftaran yang terlewat berarti pembayaran belum tercatat, kuota sesi murid belum aktif, dan murid bisa batal
        sebelum pertemuan pertamanya. Biasakan membuka menu Pendaftaran di awal hari dan memproses semua antrean
        berstatus <strong>Menunggu</strong>.
      </Callout>
      <DocP>
        Periksa kesesuaian bukti pembayaran dengan metode yang dipilih murid (Transfer Bank, QRIS, atau Tunai di Kolam),
        lalu setujui atau tolak dengan alasan yang jelas agar murid dapat memperbaikinya.
      </DocP>
      <DocPageLink to="/pendaftaran" label="Buka antrean Pendaftaran" />
    </DocSection>
  );
}

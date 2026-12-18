import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowUpRight } from 'lucide-react';
import { Card } from '../../components/ui';

export function PendaftaranAlertSection({ sectionNumber = 3 }: { sectionNumber?: number }) {
  return (
    <Card
      className="border-amber-300 bg-amber-50/40"
      title={
        <span className="inline-flex items-center gap-2 text-amber-950">
          <AlertTriangle size={18} className="text-amber-600 shrink-0" />
          <span>{sectionNumber}. Pendaftaran — Wajib Dicek Setiap Hari</span>
        </span>
      }
      subtitle="Pengingat prioritas operasional terkait verifikasi pembayaran & pemasukan utama."
      action={
        <Link
          to="/pendaftaran"
          className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700 transition-colors"
        >
          <span>Cek Antrean</span>
          <ArrowUpRight size={14} />
        </Link>
      }
    >
      <div className="rounded-xl border border-amber-200 bg-white p-4 space-y-2 text-sm text-slate-700 leading-6">
        <p>
          Menu <strong>Pendaftaran</strong> adalah jalur <strong>pemasukan utama PT Tirya Lumba</strong>. Setiap data
          berstatus <strong>Menunggu (Pending)</strong> menandakan calon murid sudah memilih jadwal dan mengunggah bukti
          pembayaran (Transfer Bank, QRIS, atau Tunai di Kolam).
        </p>
        <p className="font-semibold text-rose-700">
          Jangan sampai terlewat: keterlambatan verifikasi membuat pembayaran tidak segera tercatat sebagai siswa aktif,
          kuota sesi murid belum terbuka, dan berisiko membuat murid kecewa sebelum jadwal latihan pertamanya.
        </p>
      </div>
    </Card>
  );
}

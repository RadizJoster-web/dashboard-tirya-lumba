import { AlertTriangle, Banknote } from 'lucide-react';
import { Card } from '../../components/ui';

export function PendaftaranAlertSection({ sectionNumber = 3 }: { sectionNumber?: number }) {
  return (
    <Card className="p-5 sm:p-6 border-2 border-amber-300/90 bg-amber-50/60 space-y-3">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-xs">
          <AlertTriangle size={20} />
        </div>
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-200/80 px-2.5 py-0.5 text-[11px] font-bold text-amber-950">
            <Banknote size={12} />
            Prioritas Harian — Jangan Sampai Terlewat
          </span>
          <h2 className="font-display text-lg font-bold text-amber-950">
            {sectionNumber}. Pendaftaran (Pemasukan Utama)
          </h2>
        </div>
      </div>

      <div className="rounded-xl bg-white/90 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950 space-y-2 leading-relaxed">
        <p>
          Menu <strong>Pendaftaran</strong> adalah gerbang <strong>pemasukan utama PT Tirya Lumba</strong>. Setiap
          antrean berstatus <strong>Menunggu (Pending)</strong> berarti calon murid sudah memilih jadwal dan mengunggah
          bukti pembayaran (Transfer Bank, QRIS, atau Tunai di Kolam).
        </p>
        <p className="font-semibold text-rose-700">
          Wajib dicek rutin setiap hari: jika verifikasi pendaftaran terlewat atau tertunda, pembayaran tidak tercatat
          sebagai siswa aktif, kuota sesi murid tidak kunjung terbuka, dan murid bisa batal atau kecewa sebelum jadwal
          pertemuan pertama dimulai.
        </p>
      </div>
    </Card>
  );
}

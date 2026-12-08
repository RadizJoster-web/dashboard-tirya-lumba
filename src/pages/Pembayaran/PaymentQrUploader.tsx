import { useState, type ChangeEvent } from 'react';
import { Loader2, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { apiRequest, assetUrl } from '../../lib/api/client';

interface PaymentQrUploaderProps {
  value: string;
  onChange: (url: string) => void;
}

export default function PaymentQrUploader({ value, onChange }: PaymentQrUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const preview = value ? assetUrl(value) : null;

  async function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4.5 * 1024 * 1024) {
      toast.error('Ukuran gambar QR maksimal 4.5 MB.');
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await apiRequest<{ qrImageUrl?: string }>('/upload-file/payment-channel', {
        method: 'POST',
        body: fd,
      });
      if (!res?.qrImageUrl) throw new Error('Server tidak mengembalikan URL gambar QR.');
      onChange(res.qrImageUrl);
      toast.success('Gambar QRIS berhasil diunggah.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Gagal mengunggah gambar QRIS.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="space-y-2">
      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
        Gambar QRIS (Opsional jika pakai nomor e-wallet)
      </span>
      {preview ? (
        <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-slate-50 p-3">
          <img
            src={preview}
            alt="Preview QRIS"
            className="h-24 w-24 rounded-lg border border-gray-200 bg-white object-contain p-1 shrink-0"
          />
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-semibold text-[#1D3557]">Gambar QRIS terpasang</p>
            <button
              type="button"
              onClick={() => onChange('')}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-100 cursor-pointer"
            >
              <Trash2 size={12} />
              Hapus Gambar
            </button>
          </div>
        </div>
      ) : (
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 bg-slate-50/70 px-4 py-5 text-xs font-semibold text-slate-500 hover:border-[#00B4D8] hover:text-[#0077B6] transition-colors">
          {uploading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
          <span>{uploading ? 'Mengunggah gambar QRIS…' : 'Pilih Gambar QRIS (PNG/JPG/WebP, maks. 4.5 MB)'}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            disabled={uploading}
            onChange={(e) => void handleFile(e)}
            className="hidden"
          />
        </label>
      )}
    </div>
  );
}

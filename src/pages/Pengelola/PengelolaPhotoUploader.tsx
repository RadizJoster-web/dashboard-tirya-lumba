import React, { useRef, useState } from 'react';
import { Camera, Loader2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { apiRequest, assetUrl } from '../../lib/api/client';
import { initials } from '../../lib/format';

interface PengelolaPhotoUploaderProps {
  value: string;
  fullName?: string;
  onChange: (url: string) => void;
}

export const PengelolaPhotoUploader: React.FC<PengelolaPhotoUploaderProps> = ({
  value,
  fullName = '',
  onChange,
}) => {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const preview = assetUrl(value);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 4.5 * 1024 * 1024) {
      toast.error('Ukuran foto profil maksimal 4.5 MB.');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('profilePicture', file);
      const res = await apiRequest<{ profilePictureUrl?: string }>(
        '/upload-file/pool-manager/profile',
        { method: 'POST', body: formData },
      );
      if (res?.profilePictureUrl) {
        onChange(res.profilePictureUrl);
        toast.success('Foto profil pengelola berhasil diunggah.');
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Gagal mengunggah foto profil.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  return (
    <div className="mb-3">
      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
        Foto Profil Pengelola (Opsional)
      </label>
      <div className="flex items-center gap-3.5 rounded-xl border border-gray-200 bg-slate-50/70 p-3">
        {preview ? (
          <img
            src={preview}
            alt="Profil Pengelola"
            className="h-14 w-14 rounded-full object-cover border border-gray-200 shrink-0"
          />
        ) : (
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#0077B6] to-[#00B4D8] font-display text-base font-bold text-white">
            {fullName.trim() ? initials(fullName) : <Camera size={20} />}
          </span>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1D3557] hover:bg-slate-50 cursor-pointer disabled:opacity-60"
          >
            {uploading ? <Loader2 size={14} className="animate-spin" /> : <Camera size={14} />}
            <span>{preview ? 'Ganti Foto' : 'Unggah Foto'}</span>
          </button>
          {preview && (
            <button
              type="button"
              disabled={uploading}
              onClick={() => onChange('')}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <Trash2 size={13} />
              <span>Hapus</span>
            </button>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => void handleFile(e)}
        />
      </div>
      <input type="hidden" name="profilePictureUrl" value={value} />
    </div>
  );
};

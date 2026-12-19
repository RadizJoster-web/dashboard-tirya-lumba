import { useEffect, useState, type FormEvent } from 'react';
import Modal from '../../components/ui/Modal';
import { Button, Field } from '../../components/ui';
import type { ServerLocation, ServerPoolManager } from '../../lib/api/types';
import { PengelolaPhotoUploader } from './PengelolaPhotoUploader';

export type PengelolaFormState =
  | { kind: 'add' }
  | { kind: 'edit'; row: ServerPoolManager }
  | null;

interface PengelolaFormModalProps {
  form: PengelolaFormState;
  locations: ServerLocation[];
  saving: boolean;
  onClose: () => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

const selectClass =
  'mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-medium';

export default function PengelolaFormModal({
  form,
  locations,
  saving,
  onClose,
  onSubmit,
}: PengelolaFormModalProps) {
  const isEdit = form?.kind === 'edit';
  const [photoUrl, setPhotoUrl] = useState('');
  const [namePreview, setNamePreview] = useState('');

  useEffect(() => {
    setPhotoUrl(form?.kind === 'edit' ? (form.row.profilePictureUrl ?? '') : '');
    setNamePreview(form?.kind === 'edit' ? form.row.fullName : '');
  }, [form]);

  if (!form) return null;

  return (
    <Modal
      title={isEdit ? 'Edit Pengelola Kolam' : 'Tambah Pengelola Kolam'}
      onClose={onClose}
    >
      <form onSubmit={onSubmit} className="grid gap-1">
        <PengelolaPhotoUploader
          value={photoUrl}
          fullName={namePreview}
          onChange={setPhotoUrl}
        />

        <Field
          label="Nama lengkap"
          name="fullName"
          defaultValue={isEdit ? form.row.fullName : ''}
          onChange={(e) => setNamePreview(e.target.value)}
          placeholder="Contoh: Budi Santoso"
          required
        />

        <Field
          label="No. HP (Digunakan untuk Login)"
          name="phone"
          type="tel"
          defaultValue={isEdit ? (form.row.phone ?? '') : ''}
          placeholder="Contoh: 081234567890"
          pattern="[0-9+ ]{8,16}"
          title="Masukkan 8–16 digit nomor HP"
          required
        />

        <Field
          label={isEdit ? 'Password baru (Opsional)' : 'Password'}
          name="password"
          type="password"
          placeholder={
            isEdit ? 'Kosongkan jika tidak ingin mengubah password' : 'Minimal 6 karakter'
          }
          required={!isEdit}
        />

        <label className="mb-3 block font-semibold">
          Lokasi kolam renang yang dikelola
          <select
            name="locationId"
            defaultValue={isEdit ? (form.row.locationId ?? '') : (locations[0]?.id ?? '')}
            required
            className={selectClass}
          >
            <option value="">Pilih lokasi kolam</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
        </label>

        <div className="mt-1.5 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Batal
          </Button>
          <Button type="submit" disabled={saving || locations.length === 0}>
            {saving ? 'Menyimpan…' : 'Simpan'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

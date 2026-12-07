import { PageHeader } from '../../components/ui';

interface SiswaHeaderProps {
  admin: boolean;
  lokasi?: string;
}

export default function SiswaHeader({ admin, lokasi }: SiswaHeaderProps) {
  return (
    <PageHeader
      className="mb-5"
      title="Data Siswa & Murid"
      subtitle={
        admin
          ? 'Daftar seluruh murid aktif dan riwayat keanggotaan di semua cabang'
          : lokasi
            ? `Daftar murid aktif di ${lokasi}`
            : 'Daftar murid aktif di kolam Anda'
      }
    />
  );
}

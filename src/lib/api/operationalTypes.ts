export interface ServerAbsen {
  id?: string;
  tgl: string;
  nama: string;
  peran: 'Murid' | 'Pelatih';
  lokasi: string;
  st: 'Hadir' | 'Tidak Hadir';
}

export interface AbsenPayload {
  tgl: string;
  nama: string;
  peran: 'Murid' | 'Pelatih';
  lokasi: string;
  st: 'Hadir' | 'Tidak Hadir';
}

export interface AbsenResult {
  success: boolean;
  message?: string;
  data?: ServerAbsen[];
}

export interface ServerSiswa {
  id: string;
  nama: string;
  usia: number;
  lokasi: string;
  paket: string;
  berlakuSd: string;
  aktif: boolean;
  telp: string;
  fotoUrl?: string;
  profilePictureUrl?: string;
}

export interface ServerProfil {
  userId: string;
  nama: string;
  email: string;
  phone?: string;
  role: string;
  lokasi?: string;
  avatarUrl?: string;
}

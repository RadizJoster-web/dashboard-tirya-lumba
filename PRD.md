# Frontend Dasbor Manajemen PRD — PT Tirya Lumba
## Dokumen Kebutuhan Produk & Arsitektur Teknis Dasbor Operasional

> **Status:** Resmi — Versi 2.6  
> **Framework:** React 19, Vite (SPA), TypeScript, Tailwind CSS, Custom Hook `useResource`  
> **Port Standar:** 5173  
> **Batasan Kode:** Maksimal 150 baris per file `.ts` / `.tsx`

---

## 1. Lingkup Modul & Antarmuka

1. **Autentikasi & Profil:** Login tanpa checkbox *"Ingat sesi login"*; profil menggunakan `GET /api/auth/me`.
2. **Manajemen Pembayaran (`/pembayaran` khusus `admin`):** Kelola media pembayaran manual **Uang Digital / QRIS** (upload gambar QRIS & no. e-wallet) dan **Transfer Bank** (nama bank, no. rekening, atas nama); **Tunai di Kolam** selalu aktif.
3. **Monitoring Kuota (`/monitoring`):** Grid 2 kolom kartu kolam ringkas (fallback `/favicon.webp`, tanpa rasio & tanpa stat card terpisah), sidebar kanan desktop (`500px`/`560px`) dan bottom-sheet `fixed` portal mobile tanpa backdrop hitam (tutup via klik luar/`Esc`/klik ulang kartu/`X`), serta dropdown guru berisi kartu-kartu kecil murid.
4. **Data Pelatih (`/pelatih`, `/pelatih/:id`, `/pelatih/:id/jadwal`):** Tombol *Detail Profil* dan *Detail Jadwal* (matriks hari `Sen`–`Min` × baris `Sesi Jam` per kolam + murid aktif).
5. **Harga & Paket (`/paket`), Lokasi (`/lokasi`), & Jadwal (`/jadwal`):** Fokus tipe paket **`Reguler`** dan **`Privat`** berbasis jumlah sesi pertemuan (`1–16`).
6. **Pendaftaran (`/pendaftaran`), Siswa (`/siswa`), & Absensi (`/absen`):** Filter default pendaftaran `PENDING` (`Menunggu`) 10 item/halaman; detail pendaftaran menampilkan metode beserta media pembayaran pilihan (`paymentChannelName`, mis. `Transfer Bank — Mandiri`); presensi berbasis kelas aktif sesuai jendela jam sesi WIB.

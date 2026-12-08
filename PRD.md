# Frontend Dasbor Manajemen PRD — PT Tirya Lumba
## Dokumen Kebutuhan Produk & Arsitektur Teknis Dasbor Operasional

> **Status:** Resmi — Versi 2.4  
> **Framework:** React 19, Vite (SPA), TypeScript, Tailwind CSS, Custom Hook `useResource`  
> **Port Standar:** 5173  
> **Batasan Kode:** Maksimal 150 baris per file `.ts` / `.tsx`

---

## 1. Lingkup Modul & Antarmuka

1. **Autentikasi & Profil:** Login tanpa checkbox *"Ingat sesi login"* (sesi otomatis tersimpan); halaman Profil mengambil data dari `GET /api/auth/me`.
2. **Monitoring Kuota & Alokasi Pelatih (`/monitoring`):**
   - Tanpa perhitungan rasio dan tanpa kartu statistik terpisah (ringkasan total di subjudul header).
   - Grid **2 kolom** kartu kolam ringkas: gambar (fallback `/favicon.webp`), nama kolam, status `Buka`/`Tutup`, dan total pelatih & murid.
   - Detail kolam tampil di **sidebar kanan** (`500px`/`560px`, sticky) pada desktop dan **bottom-sheet `fixed` via portal** setengah layar tanpa backdrop hitam (hanya shadow natural) pada mobile; dapat ditutup via klik di luar area, `Esc`, klik ulang kartu, atau tombol `X`.
   - Sidebar memuat toggle `Buka`/`Tutup` pendaftaran pelatih dan dropdown guru (gaya accordion halaman `Lokasi`) yang berisi **kartu-kartu kecil murid** (bukan tabel).
3. **Data Pelatih (`/pelatih`, `/pelatih/:id`, `/pelatih/:id/jadwal`):**
   - Kolom aksi menampilkan **Detail Profil** dan **Detail Jadwal**.
   - Halaman Detail Jadwal menampilkan **tabel matriks** kolom hari (`Sen`–`Min`) × baris `Sesi Jam` per kolam beserta jumlah murid aktif.
4. **Verifikasi Pendaftaran (`/pendaftaran`):** Filter default `PENDING` (`Menunggu`), paginasi 10 item/halaman, dan jadwal Kelas Atlit tampil dalam grid 2 kolom tanpa kata *"Fleksibel"*.
5. **Data Siswa (`/siswa`, `/siswa/:id`):** Untuk murid kelas Atlit menampilkan status keanggotaan **Bulanan** (tanpa kuota sesi).
6. **Harga & Paket (`/paket`), Lokasi (`/lokasi`), & Jadwal (`/jadwal`):** Layout 2 kolom horizontal (daftar utama di kiri, sidebar aksi/area/template sesi di kanan). Paket bertipe **Atlit** harus direpresentasikan sebagai sistem **Bulanan** (bukan kuota 4 sesi).
7. **Presensi Berbasis Kelas (`/absen`):** Dikelompokkan per jadwal kelas aktif, tombol *"Buka Absensi"* aktif sesuai jendela jam sesi WIB.

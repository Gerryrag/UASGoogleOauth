# Aplikasi Kuesioner Website FTI

Aplikasi ini digunakan untuk menerima masukan, kritik, dan saran terkait hasil rancang bangun website FTI. Pengguna dapat mengirimkan feedback melalui form yang lengkap dengan lampiran gambar dan screenshot, sementara admin dapat login menggunakan Google, melihat dashboard, dan mengekspor data hasil kuesioner.

## Fitur yang sudah diterapkan

- Form masukan publik dengan field nama, isi masukan, serta upload gambar dan screenshot
- Penyimpanan data ke database Prisma dan PostgreSQL
- Login admin melalui Google OAuth dengan NextAuth
- Halaman admin untuk melihat total responden dan masukan terbaru
- Fitur ekspor hasil kuesioner ke file CSV
- Proteksi akses admin berdasarkan daftar email yang diizinkan

## Tampilan aplikasi

### Halaman utama form masukan

![Halaman utama form masukan](home.png)

### Halaman login admin

![Halaman login admin](login.png)

### Login dengan Google

![Login Google OAuth](google.png)

### Dashboard admin

![Dashboard admin](admin.png)

## Persiapan lingkungan

1. Instal dependency:

```bash
npm install
```

2. Siapkan file environment:

```bash
cp .env.example .env
```

3. Atur konfigurasi database dan OAuth sesuai kebutuhan Anda, terutama variabel berikut:

- DATABASE_URL
- AUTH_SECRET
- AUTH_GOOGLE_ID
- AUTH_GOOGLE_SECRET
- AUTH_URL
- ADMIN_EMAILS

4. Jalankan migrasi database:

```bash
npx prisma db push
```

## Menjalankan aplikasi

```bash
npm run dev
```

Buka http://localhost:3000 untuk melihat aplikasi. Jika port 3000 sedang digunakan, Next.js akan memakai port lain secara otomatis.

## Catatan tambahan

- Untuk mengakses halaman admin, pastikan akun Google Anda tercantum dalam variabel ADMIN_EMAILS.
- Endpoint ekspos hasil kuesioner tersedia di /api/admin/export untuk admin yang sudah login.
- Jika Anda ingin mengubah tampilan atau alur kerja aplikasi, silakan edit file di folder app/ dan src/.


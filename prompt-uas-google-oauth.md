# Prompt: Implementasi Google OAuth pada Aplikasi Kuesioner (Next.js)

Gunakan prompt ini di Claude Code, Cursor, atau AI coding assistant lain yang punya akses ke source code project-mu.

---

## PROMPT

```
Saya punya aplikasi kuesioner berbasis Next.js (App Router) + React + Prisma + PostgreSQL dengan struktur berikut:

- app/page.tsx                                  → halaman publik kuesioner
- app/admin/page.tsx                             → dashboard admin (BELUM ada auth)
- app/api/submit/route.ts                        → submit kuesioner (publik)
- app/api/questions/route.ts                     → ambil daftar pertanyaan (publik)
- app/api/admin/export/route.ts                  → export CSV (BELUM ada auth)
- app/api/admin/summary/route.ts                 → ringkasan data (BELUM ada auth)
- app/api/admin/submissions/[id]/file/route.ts   → akses file lampiran (BELUM ada auth)
- prisma/schema.prisma
- src/lib/prisma.ts
- src/lib/summary.ts
- src/components/QuestionnaireForm.tsx
- src/components/SummaryCards.tsx

Tugas: tambahkan autentikasi Google OAuth menggunakan NextAuth.js (Auth.js v5) untuk melindungi halaman dan API admin, TANPA mengubah atau menghapus fitur kuesioner publik yang sudah ada.

### Ketentuan wajib

1. **Konfigurasi**
   - Setup NextAuth.js dengan Google Provider.
   - Buat file `.env.example` berisi minimal:
     ```
     DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
     GOOGLE_CLIENT_ID="isi_client_id_google"
     GOOGLE_CLIENT_SECRET="isi_client_secret_google"
     AUTH_SECRET="isi_secret_aplikasi"
     AUTH_URL="http://localhost:3000"
     ADMIN_EMAILS="admin@gmail.com,dosen@gmail.com"
     ```

2. **Login dengan Google**
   - Buat halaman/komponen login dengan tombol "Login dengan Google".
   - Setelah login sukses, redirect ke `/admin`.
   - Jika login gagal, tampilkan pesan error yang jelas ke pengguna.

3. **Proteksi halaman `/admin`** (via middleware atau server-side check di `app/admin/page.tsx`)
   - Belum login → redirect ke halaman login.
   - Sudah login TAPI email tidak ada di `ADMIN_EMAILS` → tampilkan pesan: "Akun Anda tidak memiliki akses sebagai admin." (jangan redirect, cukup tampilkan pesan di halaman).
   - Sudah login DAN email terdaftar sebagai admin → tampilkan dashboard, dengan menampilkan nama pengguna, email pengguna, dan tombol logout di UI.

4. **Proteksi API admin** — terapkan di ketiga route ini:
   - `app/api/admin/export/route.ts`
   - `app/api/admin/summary/route.ts`
   - `app/api/admin/submissions/[id]/file/route.ts`
   
   Logic yang sama di setiap route (buatkan helper function reusable, misal `requireAdmin()` di `src/lib/auth.ts`):
   - Tidak ada session → return `401 Unauthorized` (JSON: `{ error: "Unauthorized" }`)
   - Ada session TAPI email tidak ada di `ADMIN_EMAILS` → return `403 Forbidden` (JSON: `{ error: "Forbidden" }`)
   - Email terdaftar sebagai admin → lanjutkan proses normal (export/summary/file)

5. **Pembatasan berdasarkan email admin**
   - Baca `ADMIN_EMAILS` dari environment variable, split by comma, trim whitespace.
   - Bandingkan dengan `session.user.email` (case-insensitive lebih aman).
   - Buat satu fungsi helper terpusat untuk pengecekan ini agar tidak duplikasi logic di banyak file.

6. **Logout**
   - Tombol logout di dashboard admin.
   - Setelah logout, redirect ke halaman login atau halaman utama.
   - Pastikan session benar-benar invalid setelah logout (tidak bisa akses `/admin` lagi tanpa login ulang).

7. **JANGAN ubah bagian berikut agar tetap publik (tanpa login):**
   - `app/page.tsx`
   - `app/api/submit/route.ts`
   - `app/api/questions/route.ts`

### Yang harus dihasilkan
1. Kode lengkap implementasi (route handlers NextAuth, middleware, helper functions, update ke `app/admin/page.tsx` dan 3 API admin route).
2. File `.env.example` sesuai format di atas (jelaskan tiap variabel jika nama berbeda).
3. Update `README.md` yang menjelaskan:
   - Perubahan apa saja yang dilakukan.
   - Cara setup Google OAuth credentials (langkah dapat Client ID & Secret dari Google Cloud Console).
   - Cara konfigurasi `.env`.
   - Cara migrasi database (jika ada perubahan schema, misal tabel session untuk NextAuth).
   - Cara menjalankan aplikasi secara lokal (`npm install`, `npm run dev`, dll).
4. Pastikan TypeScript konsisten dan tidak ada error type.

Setelah selesai, tampilkan ringkasan file apa saja yang ditambahkan/diubah.
```

---

### Tips penggunaan
- Kalau pakai Claude Code / Cursor: paste prompt di atas persis apa adanya di root project-mu, biar AI langsung baca struktur file yang ada.
- Setelah kode jadi, kamu tetap perlu: bikin Google OAuth credentials di Google Cloud Console, isi `.env` asli (jangan di-commit), lalu test manual sesuai checklist di soal (login, akses admin non-admin, proteksi API, logout).
- Screenshot bukti pengerjaan (login, dashboard admin, penolakan akses, logout) tetap harus kamu ambil sendiri setelah aplikasi jalan.

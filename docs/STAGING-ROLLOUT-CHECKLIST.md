# SIPELAB-11 — Checklist Staging Aman

Dokumen ini untuk menyiapkan lingkungan uji yang terpisah dari website produksi. Tidak ada perintah di bawah ini yang boleh dijalankan pada database produksi.

## 1. Pemisahan wajib

- [ ] Tentukan hostname staging tersendiri, misalnya `staging.sipelab.biz.id`.
- [ ] Gunakan direktori aplikasi terpisah, misalnya `/var/www/sipelab-staging`.
- [ ] Buat database dan user MySQL khusus staging (contoh nama: `sipelab_staging` dan `sipelab_staging_user`).
- [ ] Buat kredensial database baru yang hanya memiliki hak ke database staging.
- [ ] Buat `.env` staging baru dan APP_KEY baru. Jangan menyalin APP_KEY atau kredensial database produksi.
- [ ] Pastikan staging tidak membaca, menulis, atau mengirim email kepada pengguna produksi.
- [ ] Jangan menyalin data pribadi produksi. Buat akun uji baru khusus staging.

## 2. Konfigurasi Laravel staging

Contoh nilai; sesuaikan hostname dan kredensial di server staging:

```dotenv
APP_NAME="SIPELAB-11 Staging"
APP_ENV=staging
APP_DEBUG=false
APP_URL=https://staging.sipelab.biz.id
LOG_LEVEL=warning

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=sipelab_staging
DB_USERNAME=sipelab_staging_user
DB_PASSWORD=<PASSWORD_DATABASE_STAGING_YANG_BARU>

MAIL_MAILER=log
FRONTEND_URL=https://staging.sipelab.biz.id
SANCTUM_STATEFUL_DOMAINS=staging.sipelab.biz.id
SESSION_SECURE_COOKIE=true
```

Buat APP_KEY baru dengan `php artisan key:generate` di direktori staging. Pastikan konfigurasi cache/session/queue dan filesystem tidak berbagi direktori atau layanan yang dapat mengubah data produksi.

## 3. Rilis branch untuk staging

- [ ] Deploy hanya commit dari `feature/sipelab-bilingual-ui`, bukan `master`.
- [ ] Periksa SHA commit yang akan dipasang sebelum deploy.
- [ ] Jalankan `composer install --no-dev --prefer-dist --optimize-autoloader` pada direktori staging.
- [ ] Jalankan `npm ci && npm run build` untuk frontend staging dengan API base URL staging yang benar.
- [ ] Jalankan `php artisan migrate --force` hanya setelah memastikan `DB_DATABASE=sipelab_staging`.
- [ ] Jalankan `php artisan storage:link` hanya jika storage staging memang memakai public disk.
- [ ] Atur Nginx/vhost dan TLS untuk hostname staging tanpa mengubah vhost produksi.
- [ ] Jangan jalankan `migrate:fresh`, `db:wipe`, atau seeder demo pada database produksi.

## 4. Akun uji dan skenario

Buat tiga akun staging baru dengan password sementara yang berbeda dari akun produksi:
- Siswa: mengajukan booking.
- Guru: memeriksa antrean dan menyetujui/menolak booking.
- Admin: memantau daftar booking dan laporan.

Skenario verifikasi:
1. Login masing-masing role dan pastikan route yang tidak berhak ditolak.
2. Siswa mengajukan booking tanggal mendatang; status awal harus Pending.
3. Guru melihat pengajuan yang sama lalu menyetujui.
4. Siswa melihat status Approved.
5. Admin melihat booking yang sama.
6. Ulangi dengan penolakan guru dan alasan penolakan.
7. Uji validasi tanggal lampau, jam selesai sebelum jam mulai, kapasitas peserta, konflik jadwal, dan upload laporan.
8. Ganti bahasa ID/EN, muat ulang halaman, lalu cek halaman dashboard, form, tabel, notifikasi, dan pesan error.
9. Periksa browser console, Network/API response, log Laravel, dan email/log notifikasi.

## 5. Kriteria lulus sebelum merge/deploy produksi

- [ ] Semua skenario tiga role lulus pada staging.
- [ ] Tidak ada error JavaScript atau request API yang gagal tanpa penanganan.
- [ ] Tidak ada teks penting yang tertinggal dalam bahasa yang salah.
- [ ] Database produksi tidak berubah selama uji.
- [ ] Backup produksi dan rencana rollback sudah diverifikasi.
- [ ] Pemilik proyek menyetujui merge dan jadwal deployment.

## Batasan akses saat ini

GitHub Actions hanya menjalankan tes otomatis (frontend, PHP lint, PHPUnit). Repository belum memiliki konfigurasi deployment staging yang aman dan kredensial hosting staging belum tersedia melalui koneksi GitHub. Karena itu dokumen ini adalah checklist persiapan, bukan bukti staging sudah dibuat atau diuji.

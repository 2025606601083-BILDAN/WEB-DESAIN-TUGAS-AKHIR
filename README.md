# SAKSU Salon — Tugas Akhir Desain Web

Repositori ini berisi source code website booking salon **SAKSU** untuk tugas proyek akhir mata kuliah Desain Web (Studi Kasus 6: Platform Booking Barbershop / Salon).

## Anggota Kelompok 1
1. Bildan Ferly Nugraha
2. Muhammad Adnan Rizki Abdillah
3. Silmi Uzma
4. Indah Zahrotul Aini
5. Affan Cahya Sadio

## Desain — web salon biasa
Web ini sengaja dibuat seperti website usaha kecil biasa: polos dan fungsional, tanpa tema dan tanpa hiasan. Isinya baris-baris sederhana (daftar layanan, daftar hairstylist, form booking), satu warna aksen merah `#b3392e` yang dipakai hemat hanya untuk harga dan tautan aktif, tombol utama hitam solid, sudut tajam (radius 0), dan detail lokal yang spesifik (alamat, jam buka, nama hairstylist).

## Teknologi
- HTML5 + **Bootstrap 5.3** (CDN) untuk grid, tabel, dan komponen form.
- CSS custom di `css/style.css` — latar putih `#ffffff`, teks `#1a1a1a`, abu `#6b6b6b`, merah `#b3392e`; radius sudut dimatikan di semua komponen Bootstrap lewat variabel `--bs-border-radius`.
- Font Sora (judul) dan Inter (isi) dari Google Fonts.
- JavaScript + `localStorage` untuk data dummy dan riwayat booking.

## Isi Halaman
- `index.html` : Beranda — headline, foto salon, jam buka hari ini (dihitung dari `js/data.js`), daftar layanan populer, tiga alasan, dan tombol booking.
- `layanan.html` : Daftar layanan lengkap dengan filter kategori dan kolom pencarian, lalu daftar hairstylist (foto, peran, spesialisasi, rating).
- `booking.html` : Booking 3 langkah (pilih layanan, pilih hairstylist dan jam, lalu isi data diri) dengan ringkasan di samping.
- `konfirmasi.html` : Bukti reservasi (kode booking, detail, cetak/simpan PDF, pembatalan) dan riwayat booking dari localStorage.
- `tentang.html` : Cerita salon, sekilas angka, tabel jam buka dan kontak, dan form kirim pesan.

## Cara Menjalankan
Buka file `index.html` langsung di browser (Chrome, Edge, atau Firefox), atau jalankan lewat ekstensi Live Server di VS Code. Semua data disimpan sementara di browser menggunakan `localStorage`.

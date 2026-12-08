# SAKSU Salon — Tugas Akhir Desain Web

Repositori ini berisi source code website booking salon **SAKSU** untuk tugas proyek akhir mata kuliah Desain Web (Studi Kasus 6: Platform Booking Barbershop / Salon).

## Anggota Kelompok 1
1. Bildan Ferly Nugraha
2. Muhammad Adnan Rizki Abdillah
3. Silmi Uzma
4. Indah Zahrotul Aini
5. Affan Cahya Sadio

## Konsep Desain — "Koran Salon"
Web ini didesain seperti koran/majalah salon, bukan seperti template website: masthead besar ala nameplate koran lengkap dengan garis tanggal dan edisi, daftar layanan sebagai iklan baris (bukan kartu), hairstylist sebagai kolumnis dengan byline, booking sebagai kupon yang digunting dari koran (border putus-putus), dan bukti booking sebagai kliping koran. Sudutnya tajam seperti kertas koran — hampir semua elemen radius 0, yang boleh bulat hanya cap/stempel. Paletnya cuma tiga warna: kertas `#f4f1ea`, tinta `#1a1a1a`, dan merah barber `#b3392e` sebagai satu-satunya aksen.

## Teknologi
- HTML5 + **Bootstrap 5.3** (CDN) untuk grid, tabel, dan komponen form.
- CSS custom di `css/style.css` — palet kertas `#f4f1ea`, tinta `#1a1a1a`, merah barber `#b3392e`; radius sudut dimatikan di semua komponen Bootstrap lewat variabel `--bs-border-radius`.
- Font Sora (judul) dan Inter (isi) dari Google Fonts.
- JavaScript + `localStorage` untuk data dummy dan riwayat booking.

## Isi Halaman
- `index.html` : Halaman depan koran — berita utama dengan foto, kotak jadwal hari ini (dihitung dari `js/data.js`), catatan redaksi bernomor, iklan baris layanan populer, dan petunjuk cara booking.
- `layanan.html` : Iklan baris lengkap dengan filter kategori, kolom pencarian, dan para kolumnis (hairstylist dengan byline).
- `booking.html` : Kupon booking 3 langkah (pilih layanan, pilih Hairstylist dan jam, lalu isi data diri) dengan strip langkah bernomor dan ringkasan struk di kanan.
- `konfirmasi.html` : Bukti reservasi berbentuk kliping koran, kode booking, cetak/simpan PDF, pembatalan, dan arsip riwayat dari localStorage.
- `tentang.html` : Tajuk rencana (cerita salon dengan huruf awal besar), kotak fakta, tabel jam buka dan kontak, dan form surat pembaca.

## Cara Menjalankan
Buka file `index.html` langsung di browser (Chrome, Edge, atau Firefox), atau jalankan lewat ekstensi Live Server di VS Code. Semua data disimpan sementara di browser menggunakan `localStorage`.

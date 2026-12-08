# SAKSU Salon — Tugas Akhir Desain Web

Repositori ini berisi source code website booking salon **SAKSU** untuk tugas proyek akhir mata kuliah Desain Web (Studi Kasus 6: Platform Booking Barbershop / Salon).

## Anggota Kelompok 1
1. Bildan Ferly Nugraha
2. Muhammad Adnan Rizki Abdillah
3. Silmi Uzma
4. Indah Zahrotul Aini
5. Affan Cahya Sadio

## Konsep Desain — "Papan & Struk"
Web ini didesain seperti interior salon sungguhan, bukan seperti template website: papan harga di dinding (daftar layanan), papan jadwal hari ini (jam buka yang dihitung dari data), foto polaroid hairstylist yang ditempel miring, linimasa cerita salon, dan struk kasir untuk ringkasan + bukti booking. Pita teks berjalan di atas beranda meniru papan pengumuman toko.

## Teknologi
- HTML5 + **Bootstrap 5.3** (CDN) untuk grid dan komponen.
- CSS custom di `css/style.css` — palet hijau tua `#1e3d2b`, krem `#f7f2e7`, emas `#c9a227`.
- Font Sora (judul) dan Inter (isi) dari Google Fonts.
- JavaScript + `localStorage` untuk data dummy dan riwayat booking.

## Isi Halaman
- `index.html` : Papan nama toko, foto polaroid, papan jadwal hari ini (dihitung dari `js/data.js`), daftar alasan, daftar harga populer, dan linimasa alur booking.
- `layanan.html` : Daftar harga lengkap dengan filter kategori, kolom pencarian, dan foto polaroid tim Hairstylist.
- `booking.html` : Form booking 3 langkah (pilih layanan, pilih Hairstylist dan jam, lalu isi data diri) dengan langkah di kolom kiri dan ringkasan struk di kolom kanan.
- `konfirmasi.html` : Bukti reservasi berbentuk struk, kode booking, cetak/simpan PDF, pembatalan, dan riwayat dari localStorage.
- `tentang.html` : Cerita salon sebagai linimasa (2021–sekarang), strip statistik, jam buka, alamat, dan form pesan.

## Cara Menjalankan
Buka file `index.html` langsung di browser (Chrome, Edge, atau Firefox), atau jalankan lewat ekstensi Live Server di VS Code. Semua data disimpan sementara di browser menggunakan `localStorage`.

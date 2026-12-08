# Changelog — SAKSU

Semua perubahan penting di repo ini dicatat di sini.

## [7.0.0] — 9 Desember 2026

- Ganti konsep total: web salon biasa, hapus konsep Koran. Alasan: konsep Koran sudah direvisi 6 kali dan tetap terbaca seperti buatan AI; user minta dibuat ulang total menjadi web sederhana seperti buatan developer manusia biasa.
- Dihapus: masthead + garis tanggal/edisi, daftar isi koran, byline kolumnis, iklan baris, kupon, "GUNTING DI SINI", cap/stempel, struk, kliping, drop cap, garis titik-titik pada daftar harga, foto miring, ticker, strip, pull-quote, dan semua aturan CSS terkait. Hook #tanggalKoran ikut dihapus (garis tanggal tidak ada lagi).
- Yang baru: latar putih `#ffffff`, teks `#1a1a1a`, abu `#6b6b6b`, merah `#b3392e` hanya untuk harga dan tautan aktif; header polos (logo teks SAKSU + nav + tombol Booking hitam); semua halaman satu kolom di HP dengan baris-baris sederhana dipisah garis bawah tipis; tombol utama hitam solid; radius 0 tetap; Bootstrap 5.3.3 tetap dipakai (grid, tabel, form); font Sora + Inter tetap; tanpa dark mode.
- Konten dan logika JS tidak berubah (9 layanan, 4 hairstylist, harga, jam, alamat, semua teks; `js/data.js`, `js/main.js`, `js/booking.js` tetap sama). Semua hook JS tetap kecuali #tanggalKoran; komentar dan `aria-label` Adnan (layanan.html) dan Affan (konfirmasi.html) dipertahankan.

## [6.4.0] — 8 Desember 2026

- Penyederhanaan (masalah: user mengirim screenshot halaman booking dan bilang hiasan tematik itu tidak berguna — developer manusia asli tidak akan membuat tampilan seperti itu). Dihapus: kotak form kupon bergaris putus-putus di booking (`.kupon`) beserta tulisan "✂ — GUNTING DI SINI — ✂" (`.gunting`); form kini polos di atas latar kertas. Kicker "Kupon Booking" jadi "Reservasi".
- Audit halaman lain, hiasan sejenis ikut dihapus: cap/stempel bundar merah (`.ceklis`) di modal sukses booking dan di halaman konfirmasi — kode booking tetap tampil besar polos; footer struk "- - - SAKSU SALON - - -" dan "- - - TERIMA KASIH - - -" (`.struk-kaki`) dihapus; huruf awal merah raksasa (drop cap `.tajuk-pertama::first-letter`) di tentang dihapus — paragraf pertama jadi paragraf biasa; semua border `dashed` di CSS diganti `solid` (ringkasan, detail konfirmasi, tabel jam, kotak empty-state, kode booking modal); aturan `.struk` dihapus. Kicker konfirmasi "Kliping Koran" jadi "Bukti Reservasi".
- Tetap dipertahankan (bukan hiasan, tapi fungsi/tipografi): masthead + garis tanggal/edisi, byline kolumnis, daftar harga garis titik-titik, stepper booking, panel ringkasan (kini border solid biasa). Konten dan logika JS tidak berubah; semua hook tetap.
- Perbaikan overflow (temuan saat verifikasi, sudah ada sejak v6.3): dua baris `.row g-5` di tentang memakai gutter 48px sementara padding container cuma 12px, sehingga halaman meluber 12px ke kanan di HP — diganti `g-4`.

## [6.3.0] — 8 Desember 2026

- Perombakan beranda lagi (masalah: v6.2 masih menumpuk blok — ticker, strip hitam, pull-quote, strip geser, sticky bar; selang-seling penempatan itu sendiri juga pola AI). Konsep blok/section dihapus total dari beranda: halaman kini SATU komposisi mengalir, bukan tumpukan blok — variasi datang dari jenis konten dan kontras kepadatan, bukan dari variasi penempatan.
- Beranda kini hanya: headline besar saja (tanpa kicker/lead/tombol), foto full-bleed + satu baris caption, jadwal sebagai satu kalimat mengalir (tanggal + chip jam inline), layanan populer sebagai daftar harga ringkas (garis titik-titik, harga merah), tiga alasan sebagai satu paragraf prosa, dan satu tombol hitam besar full-width "Booking Sekarang". Cara booking 3 langkah dihapus dari beranda (sudah ada di halaman booking).
- Dihapus: ticker/marquee, sticky bottom bar, strip jadwal hitam, pull-quote, strip geser horizontal, hero asimetris, dan semua aturan CSS v6.2 terkait. Logika JS tidak disentuh; hook #tanggalKoran, #papanTanggal, #chipJamHariIni, #populerList tetap.

## [6.2.0] — 8 Desember 2026

- Perombakan tumpukan beranda (masalah: deretan section `kicker + h2 + paragraf` dengan latar `.section-alt` bergantian masih terbaca seperti template AI). Beranda tidak lagi berupa deretan section yang sama: pola `section-head` dan latar `.section-alt` dihapus dari beranda.
- Berita utama dibuat asimetris: foto miring/offset di kanan, blok teks menimpa foto dengan latar kertas (bukan lagi teks-kiri foto-kanan yang simetris).
- Layanan populer bukan lagi daftar vertikal, melainkan strip geser horizontal (scroll-snap, kartu mengintip dari tepi layar, khas aplikasi HP).
- Jadwal hari ini bukan lagi "section": jadi strip hitam full-bleed (pengumuman) dengan teks kertas dan chip jam terang.
- Alasan 01–03 bukan lagi daftar bernomor vertikal: jadi satu kutipan besar (pull-quote) + tiga catatan pinggir yang menjorok beda-beda.
- Cara booking 3 langkah bukan lagi section: diganti ticker berjalan "Pilih · Atur · Datang" (animasi CSS) + sticky bottom bar "Booking Sekarang" di HP.
- Lebar tidak seragam: ada bagian full-bleed, ada yang menjorok, ada yang offset — tidak semua dibungkus `.container` yang sama.
- Isi/konten tidak berubah; semua hook JS beranda (`#tanggalKoran`, `#papanTanggal`, `#chipJamHariIni`, `#populerList`) tetap. Palet koran, sudut tajam, tanpa dark mode tetap dipertahankan.

## [6.1.0] — 8 Desember 2026

- Dark mode dihapus total atas permintaan user: tombol mode gelap dihapus dari semua halaman, kode dark mode di `js/main.js` dihapus, dan seluruh aturan `body.dark` di CSS dihapus. Web kini hanya punya satu tampilan (koran siang).

## [6.0.0] — 8 Desember 2026

- Konsep baru **"Koran Salon"**: web didesain seperti koran/majalah salon — masthead besar ala nameplate koran (nama SAKSU + garis tanggal/edisi), layanan sebagai iklan baris, hairstylist sebagai kolumnis dengan byline, booking sebagai kupon yang digunting dari koran (border putus-putus), dan konfirmasi sebagai kliping koran. Struktur pola v5 (papan & struk, pita jalan, tiang barber, polaroid) dihapus seluruhnya.
- Palet baru: kertas `#f4f1ea`, tinta `#1a1a1a`, merah barber `#b3392e` sebagai satu-satunya aksen (menggantikan hijau tua/krem/emas v5). Maksimal 3 warna + netral; tanpa gradien ungu/biru, teal, hijau emerald, atau emas.
- Border-radius: koran itu sudutnya tajam — hampir semua elemen radius 0, termasuk semua komponen Bootstrap (dimatikan lewat variabel `--bs-border-radius`). Variabel `--radius` dihapus. Yang boleh bulat hanya cap/stempel bundar (`.ceklis`). Tidak ada lagi `999px` di CSS.
- Navigasi bukan navbar standar: "daftar isi koran" berupa bar indeks tipis di bawah masthead; di HP jadi drawer samping "DAFTAR ISI".
- Beranda: berita utama + foto berita, kotak jadwal hari ini, catatan redaksi bernomor, iklan baris populer, petunjuk cara booking (bukan kartu langkah).
- Layanan: iklan baris dengan filter dan pencarian, kolumnis tampil sebagai artikel byline dua kolom (bukan grid kartu).
- Booking: strip langkah bernomor di atas, formulir jadi kupon, ringkasan tetap struk di kanan.
- Konfirmasi: bukti booking jadi kliping koran, riwayat jadi arsip (baris dengan garis pemisah).
- Tentang: cerita jadi tajuk rencana dengan huruf awal besar dan kolom koran, statistik jadi kotak fakta, jam buka dan kontak jadi tabel koran, form pesan jadi "surat pembaca".
- Logika booking tidak berubah (`js/data.js`, `js/main.js`, `js/booking.js` tetap sama). Komentar penjelas dan `aria-label` Adnan (`layanan.html`) dan Affan (`konfirmasi.html`) dipertahankan.

## [5.0.0] — 8 Desember 2026

- Konsep baru **"Papan & Struk"**: web didesain seperti interior salon sungguhan — papan harga di dinding, papan jadwal hari ini, foto polaroid, linimasa, dan struk kasir. Struktur pola template AI (hero + 3 kartu fitur + grid 3 kartu + 3 langkah + footer 3 kolom) dihapus seluruhnya.
- Beranda: pita teks berjalan, papan nama toko (tanpa hero foto), papan jadwal hari ini yang dihitung dari `js/data.js`, daftar harga populer, linimasa alur booking, footer berbentuk struk.
- Layanan: kartu diganti daftar harga (nama … harga, garis titik-titik), hairstylist jadi foto polaroid miring.
- Booking: langkah jadi kolom vertikal di kiri, ringkasan jadi struk di kanan.
- Konfirmasi: bukti booking berbentuk struk dengan kode monospace.
- Tentang: cerita jadi linimasa 2021–sekarang, statistik jadi strip tanpa kartu.
- Logika booking tidak berubah (`js/data.js`, `js/main.js`, `js/booking.js` tetap sama).

## [4.0.0] — 8 Desember 2026

- Redesain UI penuh dengan **Bootstrap 5.3** (CDN) — grid, layout, dan komponen.
- Palet baru: hijau tua `#1e3d2b`, krem `#f7f2e7`, emas `#c9a227` (menggantikan kuning `#f5b942`).
- Struktur halaman dirombak: hero hijau gelap dengan bingkai emas, fitur jadi baris horizontal, booking jadi 2 kolom dengan ringkasan menempel.
- Logika booking tidak berubah (`js/data.js`, `js/main.js`, `js/booking.js` tetap sama).

## [3.2.0] — 7 Desember 2026

- `layanan.html` diperbarui oleh Adnan (komentar penjelas dan `aria-label` di kolom pencarian).
- `konfirmasi.html` diperbarui oleh Affan (komentar penjelas dan `aria-label` di tombol aksi).

## [3.1.0] — 6 Desember 2026

- Empat foto hairstylist diganti nama menjadi `kang-cukur-reza.jpg`, `kang-cukur-dava.jpg`, `kang-cukur-sari.jpg`, dan `kang-cukur-nadia.jpg`.
- `js/data.js` diperbarui mengikuti nama foto yang baru.

## [3.0.0] — 6 Desember 2026

- Rebrand menjadi **SAKSU (Salon Kelompok Satu)**.
- Semua penyebutan "Barber" diganti menjadi "Hairstylist".
- 14 foto diunggah ke folder `img/` (foto lokal, bukan dari internet).
- Perbaikan alur booking.

## [2.0.0] — 25–26 November 2026

- Halaman layanan diperbarui oleh Silmi.
- Halaman booking diperbarui oleh Indah.

## [1.0.0] — 24 November 2026

- Versi awal: 5 halaman (beranda, layanan, booking, konfirmasi, tentang).
- Data dummy layanan, hairstylist, dan jadwal tersimpan di `localStorage`.

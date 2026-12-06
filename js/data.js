// Data layanan, daftar hairstylist, dan jam buka

const LAYANAN = [
  {
    id: "paket-komplit",
    nama: "Paket Komplit Potong & Perawatan",
    kategori: "paket",
    harga: 105000,
    durasi: 75,
    badge: "Hemat 25rb",
    deskripsi: "Potong, cuci + blow, sama hair spa sekaligus. Jatuhnya lebih murah daripada pesan satu-satu.",
    foto: "img/hero.jpg",
  },
  {
    id: "potong",
    nama: "Potong Rambut Pria",
    kategori: "rambut",
    harga: 35000,
    durasi: 30,
    deskripsi: "Potong sesuai maumu. Kalau bingung mau model apa, tanya dulu ke hairstylist-nya, nanti dibantu pilihin yang cocok sama bentuk kepala.",
    foto: "img/layanan-potong.jpg",
  },
  {
    id: "potong-anak",
    nama: "Potong Rambut Anak",
    kategori: "rambut",
    harga: 25000,
    durasi: 30,
    deskripsi: "Buat anak umur 4 sampai 12 tahun. Hairstylist kami sudah biasa nangani anak kecil, jadi anaknya tetap tenang waktu dicukur.",
    foto: "img/layanan-potong-anak.jpg",
  },
  {
    id: "cuci-blow",
    nama: "Cuci & Blow",
    kategori: "rambut",
    harga: 30000,
    durasi: 25,
    deskripsi: "Keramas pakai sampo dan vitamin rambut, terus di-blow biar rambut kelihatan rapi dan nggak lepek.",
    foto: "img/layanan-cuci-blow.jpg",
  },
  {
    id: "coloring",
    nama: "Hair Coloring",
    kategori: "rambut",
    harga: 150000,
    durasi: 90,
    deskripsi: "Cat rambut full atau highlight. Warnanya bisa didiskusiin dulu sama hairstylist sebelum mulai.",
    foto: "img/layanan-coloring.jpg",
  },
  {
    id: "smoothing",
    nama: "Smoothing / Keratin",
    kategori: "rambut",
    harga: 200000,
    durasi: 120,
    deskripsi: "Buat rambut yang gampang ngembang biar lebih nurut dan gampang diatur. Hasilnya tahan sekitar 2 sampai 3 bulan.",
    foto: "img/layanan-smoothing.jpg",
  },
  {
    id: "shaving",
    nama: "Shaving & Beard Trim",
    kategori: "jenggot",
    harga: 25000,
    durasi: 20,
    deskripsi: "Cukur kumis dan rapihin jenggot pakai handuk hangat, jadi kulit tetap nyaman dan nggak perih.",
    foto: "img/layanan-shaving.jpg",
  },
  {
    id: "facial",
    nama: "Facial Pria",
    kategori: "perawatan",
    harga: 75000,
    durasi: 45,
    deskripsi: "Bersihin muka menyeluruh plus masker. Cocok buat yang tiap hari motoran dan kena debu jalanan.",
    foto: "img/layanan-facial.jpg",
  },
  {
    id: "hairspa",
    nama: "Hair Spa",
    kategori: "perawatan",
    harga: 65000,
    durasi: 40,
    deskripsi: "Pijat kepala santai plus creambath. Paling enak buat lepas pegal sepulang kuliah atau kerja.",
    foto: "img/layanan-hairspa.jpg",
  },
];

const HAIRSTYLIST = [
  {
    id: "kak-reza",
    nama: "Reza Prakoso",
    panggilan: "Kak Reza",
    role: "Senior Hairstylist",
    pengalaman: "8 tahun",
    rating: 4.9,
    spesialis: "Fade & pompadour",
    foto: "img/hairstylist-reza.jpg",
  },
  {
    id: "kak-dava",
    nama: "Dava Alfarez",
    panggilan: "Kak Dava",
    role: "Hairstylist",
    pengalaman: "5 tahun",
    rating: 4.7,
    spesialis: "Undercut & beard trim",
    foto: "img/hairstylist-dava.jpg",
  },
  {
    id: "kak-sari",
    nama: "Sari Wulandari",
    panggilan: "Kak Sari",
    role: "Spesialis Coloring & Smoothing",
    pengalaman: "6 tahun",
    rating: 4.8,
    spesialis: "Coloring & smoothing",
    foto: "img/hairstylist-sari.jpg",
  },
  {
    id: "kak-nadia",
    nama: "Nadia Rahma",
    panggilan: "Kak Nadia",
    role: "Spesialis Facial & Hair Spa",
    pengalaman: "4 tahun",
    rating: 4.8,
    spesialis: "Facial & hair spa",
    foto: "img/hairstylist-nadia.jpg",
  },
];

// Slot jam per hari (0 = Minggu, 1 = Senin, dst). Slot terakhir 1 jam sebelum tutup.
const JAM_OPERASIONAL = {
  1: [],
  2: ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
  3: ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
  4: ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
  5: ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
  6: ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
  0: ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
};

const NAMA_HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const NAMA_BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

function formatRupiah(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

function tanggalHariIni() {
  const sekarang = new Date();
  const tahun = sekarang.getFullYear();
  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
  const tgl = String(sekarang.getDate()).padStart(2, "0");
  return tahun + "-" + bulan + "-" + tgl;
}

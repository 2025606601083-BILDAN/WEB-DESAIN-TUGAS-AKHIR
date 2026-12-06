// Logika booking 3 langkah, cek slot jam, validasi form, dan simpan ke localStorage

document.addEventListener("DOMContentLoaded", function () {
  let stepAktif = 1;
  const pilihan = {
    layanan: null,
    hairstylist: null,
    tanggal: null,
    jam: null,
  };

  // Simulasi slot penuh biar konsisten per tanggal, jam, dan hairstylist
  function hashSlot(tgl, jam, hairstylistId) {
    let h = 0;
    const teks = tgl + jam + (hairstylistId || "");
    for (let i = 0; i < teks.length; i++) {
      h = (h * 31 + teks.charCodeAt(i)) % 997;
    }
    return h;
  }

  function cekSudahDibooking(tgl, jam, namaHairstylist) {
    const riwayat = JSON.parse(localStorage.getItem("saksuRiwayat") || "[]");
    return riwayat.some(function (item) {
      const b = item.hairstylist || item.stylist || "";
      return item.tanggal === tgl && item.jam === jam && (!namaHairstylist || b === namaHairstylist);
    });
  }

  function slotPenuh(tgl, jam) {
    const hairstylistId = pilihan.hairstylist ? pilihan.hairstylist.id : "";
    const namaHairstylist = pilihan.hairstylist ? pilihan.hairstylist.panggilan : "";
    return hashSlot(tgl, jam, hairstylistId) < 280 || cekSudahDibooking(tgl, jam, namaHairstylist);
  }

  // Step 1: daftar layanan
  function gambarPilihanLayanan() {
    const wrap = document.getElementById("pilihLayanan");
    wrap.innerHTML = "";

    LAYANAN.forEach(function (l) {
      const row = document.createElement("label");
      row.className = "card-layanan-pilih";
      row.setAttribute("data-id", l.id);

      const badgeHtml = l.badge ? '<span class="badge-hemat">' + l.badge + "</span>" : "";
      row.innerHTML =
        '<img src="' + l.foto + '" alt="' + l.nama + '">' +
        '<div class="info">' +
          '<div class="nama">' + l.nama + badgeHtml + "</div>" +
          '<div class="detail">' + l.durasi + " menit · " + formatRupiah(l.harga) + "</div>" +
        "</div>" +
        '<input type="radio" name="layanan" value="' + l.id + '">';

      const radio = row.querySelector("input");

      row.addEventListener("click", function () {
        setLayananTerpilih(l);
      });

      if (pilihan.layanan && pilihan.layanan.id === l.id) {
        row.classList.add("selected");
        radio.checked = true;
      }

      wrap.appendChild(row);
    });
  }

  function setLayananTerpilih(layananObj) {
    pilihan.layanan = layananObj;
    document.querySelectorAll("#pilihLayanan .card-layanan-pilih").forEach(function (el) {
      const cocok = el.getAttribute("data-id") === layananObj.id;
      el.classList.toggle("selected", cocok);
      const radio = el.querySelector("input");
      if (radio) radio.checked = cocok;
    });
    updateRingkasan();
  }

  // Tombol pilih cepat paket promo
  const btnPilihPromo = document.getElementById("btnPilihPromo");
  if (btnPilihPromo) {
    btnPilihPromo.addEventListener("click", function () {
      const paket = LAYANAN.find(function (x) { return x.id === "paket-komplit"; }) || LAYANAN[0];
      if (!paket) return;
      setLayananTerpilih(paket);
      showToast("Paket komplit sudah dipilih.", "hijau");
    });
  }

  // Step 2: daftar hairstylist
  function gambarPilihanHairstylist() {
    const wrap = document.getElementById("pilihHairstylist");
    wrap.innerHTML = "";

    HAIRSTYLIST.forEach(function (b) {
      const kartu = document.createElement("div");
      kartu.className = "card-hairstylist-pilih";
      kartu.setAttribute("tabindex", "0");
      kartu.innerHTML =
        '<img src="' + b.foto + '" alt="' + b.nama + '">' +
        '<div class="nama">' + b.panggilan + "</div>" +
        '<div class="role">' + b.role + "</div>" +
        '<div class="rating">Rating ' + b.rating.toFixed(1) + " / 5</div>";

      function pilihDia() {
        pilihan.hairstylist = b;
        pilihan.jam = null;
        document.querySelectorAll("#pilihHairstylist .card-hairstylist-pilih").forEach(function (k) {
          k.classList.remove("selected");
        });
        kartu.classList.add("selected");
        if (pilihan.tanggal) gambarSlot();
        updateRingkasan();
      }

      kartu.addEventListener("click", pilihDia);
      kartu.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pilihDia();
        }
      });

      if (pilihan.hairstylist && pilihan.hairstylist.id === b.id) {
        kartu.classList.add("selected");
      }

      wrap.appendChild(kartu);
    });
  }

  // Step 2: slot jam berdasarkan tanggal
  function gambarSlot() {
    const wrap = document.getElementById("slotWrap");
    const infoHari = document.getElementById("infoHari");
    const tgl = pilihan.tanggal;

    if (!tgl) {
      infoHari.textContent = "";
      wrap.innerHTML = '<p style="color:var(--abu); font-size:0.9rem;">Pilih tanggal dulu untuk lihat jam yang kosong.</p>';
      return;
    }

    const d = new Date(tgl + "T00:00:00");
    const hari = d.getDay();

    if (JAM_OPERASIONAL[hari].length === 0) {
      infoHari.textContent = NAMA_HARI[hari] + " kami libur, silakan pilih hari lain.";
      wrap.innerHTML = "";
      return;
    }

    infoHari.textContent =
      NAMA_HARI[hari] + ", " + d.getDate() + " " + NAMA_BULAN[d.getMonth()] + " " + d.getFullYear() +
      " - pilih jam yang masih kosong:";

    wrap.innerHTML = "";
    const grid = document.createElement("div");
    grid.className = "slot-grid";

    JAM_OPERASIONAL[hari].forEach(function (jam) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slot";
      btn.textContent = jam;

      if (slotPenuh(tgl, jam)) {
        btn.classList.add("penuh");
        btn.disabled = true;
        btn.title = "Jam ini sudah terisi";
      } else {
        if (pilihan.jam === jam) btn.classList.add("dipilih");
        btn.addEventListener("click", function () {
          pilihan.jam = jam;
          grid.querySelectorAll(".slot").forEach(function (s) {
            s.classList.remove("dipilih");
          });
          btn.classList.add("dipilih");
          updateRingkasan();
        });
      }
      grid.appendChild(btn);
    });

    wrap.appendChild(grid);
  }

  // Ringkasan pesanan di sebelah kanan
  function updateRingkasan() {
    const isi = document.getElementById("isiRingkasan");
    const totalEl = document.getElementById("totalHarga");
    let total = 0;
    let html = "";

    function baris(label, nilai) {
      return '<div class="ringkasan-item"><span>' + label + '</span><span class="nilai">' + nilai + "</span></div>";
    }

    if (pilihan.layanan) {
      total += pilihan.layanan.harga;
      html += baris("Layanan", pilihan.layanan.nama);
      html += baris("Durasi", pilihan.layanan.durasi + " menit");
    }
    if (pilihan.hairstylist) {
      html += baris("Hairstylist", pilihan.hairstylist.panggilan);
    }
    if (pilihan.tanggal) {
      const d = new Date(pilihan.tanggal + "T00:00:00");
      html += baris("Tanggal", NAMA_HARI[d.getDay()] + ", " + d.getDate() + " " + NAMA_BULAN[d.getMonth()] + " " + d.getFullYear());
    }
    if (pilihan.jam) {
      html += baris("Jam", pilihan.jam + " WIB");
    }

    isi.innerHTML =
      html || '<p style="color:var(--abu); font-size:0.9rem;">Belum ada layanan yang dipilih. Mulai dari langkah 1 dulu.</p>';
    totalEl.textContent = formatRupiah(total);
  }

  // Pindah antar step
  function pindahStep(step) {
    if (step > stepAktif) {
      if (stepAktif === 1 && !pilihan.layanan) {
        showToast("Pilih layanannya dulu ya.", "merah");
        return;
      }
      if (step >= 3) {
        if (!pilihan.hairstylist) {
          showToast("Pilih Hairstylist yang kamu mau dulu.", "merah");
          return;
        }
        if (!pilihan.tanggal || !pilihan.jam) {
          showToast("Tentukan tanggal sama jam kedatangan dulu.", "merah");
          return;
        }
      }
    }

    stepAktif = step;
    document.querySelectorAll(".step-isi").forEach(function (el, idx) {
      el.style.display = idx + 1 === step ? "block" : "none";
    });

    document.querySelectorAll(".step").forEach(function (s) {
      const n = parseInt(s.getAttribute("data-step"), 10);
      s.classList.toggle("aktif", n === step);
      s.classList.toggle("selesai", n < step);
    });

    const btnPrev = document.getElementById("btnPrev");
    const btnNext = document.getElementById("btnNext");

    btnPrev.disabled = step === 1;
    if (step === 1) {
      btnNext.style.display = "inline-flex";
      btnNext.textContent = "Lanjut ke Hairstylist & Jadwal";
    } else if (step === 2) {
      btnNext.style.display = "inline-flex";
      btnNext.textContent = "Lanjut ke Data Diri";
    } else {
      btnNext.style.display = "none";
    }

    if (step === 2) {
      gambarPilihanHairstylist();
      gambarSlot();
    }
    if (step === 3) {
      updateRingkasan();
    }
  }

  document.getElementById("btnPrev").addEventListener("click", function () {
    if (stepAktif > 1) pindahStep(stepAktif - 1);
  });

  document.getElementById("btnNext").addEventListener("click", function () {
    if (stepAktif < 3) pindahStep(stepAktif + 1);
  });

  document.querySelectorAll(".step").forEach(function (stepEl) {
    stepEl.addEventListener("click", function () {
      const target = parseInt(stepEl.getAttribute("data-step"), 10);
      if (target < stepAktif || target === stepAktif + 1) {
        pindahStep(target);
      }
    });
  });

  // Input tanggal
  const inputTgl = document.getElementById("tglBooking");
  inputTgl.min = tanggalHariIni();

  inputTgl.addEventListener("change", function () {
    pilihan.tanggal = this.value || null;
    pilihan.jam = null;
    gambarSlot();
    updateRingkasan();
  });

  // Submit booking
  document.getElementById("btnSubmit").addEventListener("click", function () {
    const nama = document.getElementById("nama").value.trim();
    const telp = document.getElementById("telp").value.trim();
    const setuju = document.getElementById("setuju").checked;
    let valid = true;

    function tandai(idErr, salah) {
      const el = document.getElementById(idErr);
      el.style.display = salah ? "block" : "none";
      if (salah) valid = false;
    }

    tandai("errNama", nama.length < 3);
    tandai("errTelp", !/^0\d{9,12}$/.test(telp.replace(/[\s-]/g, "")));
    tandai("errSetuju", !setuju);

    if (!valid) {
      showToast("Cek lagi data yang masih kosong atau salah.", "merah");
      return;
    }

    const kode = "SAKSU-" + Math.floor(1000 + Math.random() * 9000);
    const booking = {
      kode: kode,
      nama: nama,
      telp: telp,
      catatan: document.getElementById("catatan").value.trim(),
      layanan: pilihan.layanan.nama,
      harga: pilihan.layanan.harga,
      durasi: pilihan.layanan.durasi,
      hairstylist: pilihan.hairstylist.panggilan,
      tanggal: pilihan.tanggal,
      jam: pilihan.jam,
      dibuat: new Date().toISOString(),
    };

    localStorage.setItem("saksuBookingTerakhir", JSON.stringify(booking));
    const riwayat = JSON.parse(localStorage.getItem("saksuRiwayat") || "[]");
    riwayat.push(booking);
    localStorage.setItem("saksuRiwayat", JSON.stringify(riwayat));

    const modalKode = document.getElementById("modalKodeBooking");
    if (modalKode) modalKode.textContent = kode;

    bukaModal("modalSukses");
  });

  // Ambil parameter dari halaman sebelumnya (?layanan=... atau ?hairstylist=...)
  const params = new URLSearchParams(location.search);
  const layananParam = params.get("layanan");
  const hairstylistParam = params.get("hairstylist");

  if (layananParam) {
    const ketemuL = LAYANAN.find(function (x) { return x.id === layananParam; });
    if (ketemuL) pilihan.layanan = ketemuL;
  }

  if (hairstylistParam) {
    const ketemuB = HAIRSTYLIST.find(function (x) { return x.id === hairstylistParam; });
    if (ketemuB) pilihan.hairstylist = ketemuB;
  }

  gambarPilihanLayanan();
  updateRingkasan();
});

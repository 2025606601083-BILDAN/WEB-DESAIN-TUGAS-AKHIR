// Script umum semua halaman: menu mobile, reveal scroll, modal, dan toast

document.addEventListener("DOMContentLoaded", function () {
  const ICON_MENU =
    '<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
  const ICON_TUTUP =
    '<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

  // Menu mobile
  const btnHamburger = document.getElementById("btnHamburger");
  const navMenu = document.getElementById("navMenu");

  if (btnHamburger && navMenu) {
    btnHamburger.innerHTML = ICON_MENU;
    btnHamburger.addEventListener("click", function () {
      const terbuka = navMenu.classList.toggle("buka");
      btnHamburger.innerHTML = terbuka ? ICON_TUTUP : ICON_MENU;
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("buka");
        btnHamburger.innerHTML = ICON_MENU;
      });
    });
  }

  // Tandai halaman aktif di navbar
  const halamanIni = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-menu a").forEach(function (link) {
    if (link.getAttribute("href") === halamanIni) {
      link.classList.add("aktif");
    }
  });

  // Animasi muncul saat di-scroll
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("tampak");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("tampak");
    });
  }

  // Modal pop-up
  window.bukaModal = function (id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add("buka");
  };

  window.tutupModal = function (id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove("buka");
  };

  document.querySelectorAll(".modal-overlay").forEach(function (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.classList.remove("buka");
    });
  });

  document.querySelectorAll("[data-tutup]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      tutupModal(btn.getAttribute("data-tutup"));
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.buka").forEach(function (m) {
        m.classList.remove("buka");
      });
    }
  });

  // Toast notifikasi
  window.showToast = function (pesan, tipe) {
    let wrapper = document.getElementById("wrapperToast");
    if (!wrapper) {
      wrapper = document.createElement("div");
      wrapper.id = "wrapperToast";
      document.body.appendChild(wrapper);
    }
    const toast = document.createElement("div");
    toast.className = "toast" + (tipe ? " " + tipe : "");
    toast.textContent = pesan;
    wrapper.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(function () {
        toast.remove();
      }, 260);
    }, 2500);
  };
});

AOS.init({ duration: 1000, once: true });

  const toggleBtn = document.getElementById("toggleSidebar");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const mainContent = document.getElementById("mainContent");
  const navbar = document.getElementById("navbar");

  function openSidebarMobile() {
    sidebar.classList.remove("-translate-x-full");
    overlay.classList.remove("hidden");
  }
  function closeSidebarMobile() {
    sidebar.classList.add("-translate-x-full");
    overlay.classList.add("hidden");
  }
  toggleBtn.addEventListener("click", function () {
    if (window.innerWidth < 768) {
      if (sidebar.classList.contains("-translate-x-full")) {
        openSidebarMobile();
      } else {
        closeSidebarMobile();
      }
    } else {
      sidebar.classList.toggle("sidebar-collapsed");
      mainContent.classList.toggle("expanded");
    }
  });
  overlay.addEventListener("click", closeSidebarMobile);

  // Active link
  document.querySelectorAll('#sidebar .nav-link').forEach(link => {
    link.addEventListener('click', function () {
      document.querySelectorAll('#sidebar .nav-link').forEach(l => l.classList.remove('active'));
      this.classList.add('active');
      if (window.innerWidth < 768) closeSidebarMobile();
    });
  });

  // Scroll spy & navbar scroll effect
  window.addEventListener('scroll', () => {
    let fromTop = window.scrollY + 100;
    document.querySelectorAll('#sidebar .nav-link').forEach(link => {
      let section = document.querySelector(link.getAttribute('href'));
      if (
        section.offsetTop <= fromTop &&
        section.offsetTop + section.offsetHeight > fromTop
      ) {
        document.querySelectorAll('#sidebar .nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });

    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // SweetAlert welcome
  document.addEventListener("DOMContentLoaded", function () {
    Swal.fire({
      title: "Masukkan Nama Anda",
      input: "text",
      inputPlaceholder: "Nama Anda...",
      confirmButtonText: "OK",
      allowOutsideClick: false,
      inputValidator: (value) => {
        if (!value) {
          return "Nama tidak boleh kosong!";
        }
      }
    }).then((result) => {
      if (result.isConfirmed) {
        const name = result.value;
        document.getElementById("welcomeText").textContent = `Hai ${name}, selamat datang di Halaman Beranda!`;
      }
    });
  });

  // Current time
  function updateTime() {
    const now = new Date();
    document.getElementById("currentTime").textContent = now.toLocaleString();
  }
  setInterval(updateTime, 1000);
  updateTime();

  // Contact form
  document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("outputNama").textContent = document.getElementById("inputNama").value || "-";
    document.getElementById("outputTanggal").textContent = document.getElementById("inputTanggal").value || "-";
    document.getElementById("outputGender").textContent = document.getElementById("inputGender").value || "-";
    document.getElementById("outputPesan").textContent = document.getElementById("inputPesan").value || "-";
  });
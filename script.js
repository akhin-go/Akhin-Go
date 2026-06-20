/* ============================================================
   AKHIN.GO - script.js
   File JavaScript utama untuk landing page AKHIN GO
   
   Berisi:
   1. Hamburger menu (mobile)
   2. Navbar scroll effect
   3. Smooth scroll
   4. Animasi fade-in saat scroll
   5. Penanganan gambar error
   ============================================================ */


/* ===== 1. HAMBURGER MENU (MOBILE) ===== */

// Ambil elemen hamburger dan menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

// Saat tombol hamburger diklik
hamburger.addEventListener('click', function () {
  // Toggle class 'active' pada hamburger (animasi X)
  hamburger.classList.toggle('active');
  // Toggle class 'open' pada menu (tampil/sembunyikan)
  navMenu.classList.toggle('open');
});

// Saat salah satu link menu diklik, tutup menu mobile
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  });
});


/* ===== 2. NAVBAR SCROLL EFFECT ===== */

// Ambil elemen navbar
const navbar = document.getElementById('navbar');

// Pantau posisi scroll halaman
window.addEventListener('scroll', function () {
  // Jika sudah scroll lebih dari 50px, tambah class 'scrolled'
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


/* ===== 3. SMOOTH SCROLL ===== */
// Smooth scroll sudah ditangani oleh CSS: scroll-behavior: smooth
// Tapi ini sebagai backup untuk browser lama

document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    // Pastikan bukan link kosong
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      // Geser ke posisi elemen target, dengan offset untuk navbar
      const navHeight = navbar.offsetHeight;
      const elementTop = targetElement.getBoundingClientRect().top + window.scrollY;
      
      window.scrollTo({
        top: elementTop - navHeight - 10,
        behavior: 'smooth'
      });
    }
  });
});


/* ===== 4. ANIMASI FADE-IN SAAT SCROLL ===== */

// Fungsi untuk mengecek apakah elemen sudah terlihat di layar
function checkVisibility() {
  // Ambil semua elemen dengan class 'fade-in'
  const fadeElements = document.querySelectorAll('.fade-in');
  
  fadeElements.forEach(function (el) {
    // Ambil posisi elemen relatif terhadap viewport
    const rect = el.getBoundingClientRect();
    // Cek apakah elemen sudah masuk 80% dari viewport
    const isVisible = rect.top < window.innerHeight * 0.85;
    
    if (isVisible) {
      // Tambah class 'visible' agar elemen muncul (via CSS)
      el.classList.add('visible');
    }
  });
}

// Jalankan saat pertama kali (untuk elemen yang langsung terlihat)
checkVisibility();

// Jalankan setiap kali pengguna scroll
window.addEventListener('scroll', checkVisibility);


/* ===== 5. PENANGANAN GAMBAR ERROR ===== */

// Ambil semua gambar di halaman
const allImages = document.querySelectorAll('img');

allImages.forEach(function (img) {
  // Jika gambar gagal dimuat (error)
  img.addEventListener('error', function () {
    // Sembunyikan gambar yang rusak
    this.style.display = 'none';
    // Tambahkan class fallback ke wrapper-nya
    const wrapper = this.closest('.hero-img-wrapper, .solusi-img-wrapper, .tim-foto-wrapper');
    if (wrapper) {
      wrapper.classList.add('img-fallback');
    }
  });
});


/* ===== SELESAI ===== */
// Script ini sederhana dan mudah dikembangkan lebih lanjut.
// Untuk menambahkan fitur baru, tambahkan kode di bawah komentar ini.
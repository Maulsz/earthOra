// ==========================================================================
// scroll-reveal.js — Animasi muncul saat elemen di-scroll ke layar
// --------------------------------------------------------------------------
// Elemen dengan atribut data-reveal akan muncul perlahan (fade + naik
// sedikit) ketika pertama kali terlihat di layar.
//
// Pembagian tugas:
// - JavaScript : mendeteksi KAPAN elemen terlihat, lalu menambah class.
// - CSS        : menentukan BAGAIMANA animasinya (lihat css/layout.css).
// ==========================================================================

/**
 * Menyiapkan animasi reveal. Dipanggil sekali dari main.js.
 */
export function initScrollReveal() {
  const revealElements = document.querySelectorAll("[data-reveal]");

  if (revealElements.length === 0) {
    return;
  }

  // Hormati pengaturan "kurangi gerakan" di sistem operasi pengguna.
  // Jika aktif, kita tidak menyembunyikan apa pun — konten langsung terlihat.
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    return;
  }

  // Class ini mengaktifkan state awal "tersembunyi" di CSS.
  // Ditambahkan oleh JavaScript, sehingga jika JS gagal dimuat,
  // konten tidak pernah tersembunyi.
  document.documentElement.classList.add("reveal-ready");

  const observer = new IntersectionObserver(handleIntersection, {
    // Elemen dianggap terlihat ketika 10% bagiannya sudah masuk layar,
    // dihitung dari area yang sedikit lebih pendek dari bawah layar.
    rootMargin: "0px 0px -10% 0px",
    threshold: 0.1,
  });

  revealElements.forEach((element) => {
    observer.observe(element);
  });
}

/**
 * Dipanggil oleh IntersectionObserver setiap kali status visibilitas
 * elemen yang diamati berubah.
 * @param {IntersectionObserverEntry[]} entries - daftar elemen yang berubah
 * @param {IntersectionObserver} observer - observer yang memanggil fungsi ini
 */
function handleIntersection(entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    entry.target.classList.add("is-visible");

    // Animasi cukup sekali. Berhenti mengamati agar browser tidak
    // bekerja sia-sia.
    observer.unobserve(entry.target);
  });
}

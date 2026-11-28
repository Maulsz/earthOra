// ==========================================================================
// main.js — Entry point (titik masuk) JavaScript EARTHORA
// --------------------------------------------------------------------------
// File ini dimuat oleh index.html dengan:
//   <script type="module" src="js/main.js"></script>
//
// Tugasnya hanya satu: mengimpor setiap modul fitur lalu menjalankan
// fungsi init-nya. Logika fitur TIDAK ditulis di sini, melainkan di
// folder js/modules/ agar setiap fitur mudah dipelajari satu per satu.
//
// Karena memakai type="module", script ini otomatis berjalan SETELAH
// seluruh HTML selesai dibaca browser, sehingga semua elemen sudah ada.
// ==========================================================================

import { initNavigation } from "./modules/navigation.js";
import { initScrollReveal } from "./modules/scroll-reveal.js";
import { initIssueTabs } from "./modules/issue-tabs.js";
import { initArticleModal } from "./modules/article-modal.js";
import { initArticles } from "./modules/articles.js";

/**
 * Mengisi tahun berjalan di footer (contoh: "© 2026 EARTHORA").
 * Dengan begini, tahun di footer tidak perlu diubah manual setiap tahun.
 */
function setCurrentYear() {
  const yearElement = document.querySelector("[data-current-year]");

  // Jika elemen tidak ditemukan, hentikan fungsi tanpa error.
  if (!yearElement) {
    return;
  }

  const currentYear = new Date().getFullYear();
  yearElement.textContent = currentYear;
}

// Urutan pemanggilan:
// 1. Navigasi dulu, karena navbar adalah elemen pertama yang dipakai pengguna.
// 2. Modal artikel disiapkan SEBELUM artikel dirender, karena klik pada
//    card artikel akan membuka modal.
initNavigation();
initScrollReveal();
initIssueTabs();
initArticleModal();
initArticles();
setCurrentYear();

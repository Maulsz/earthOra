// ==========================================================================
// articles.js — Daftar artikel, pencarian, dan filter kategori
// --------------------------------------------------------------------------
// Alur data:
//
//   pengguna mengetik / klik filter
//            │
//            ▼
//   articleState diperbarui            (state = kondisi saat ini)
//            │
//            ▼
//   getFilteredArticles()              (array.filter)
//            │
//            ▼
//   renderArticles()                   (array.map → HTML → DOM)
//            │
//            ▼
//   updateStatus()                     ("Showing 3 articles in Oceans.")
//
// State hanya disimpan di variabel JavaScript. Saat halaman dimuat ulang,
// state kembali ke awal (tidak memakai localStorage — sesuai aturan project).
// ==========================================================================

import { articles, CATEGORY_LABELS } from "../data/articles.js";
import { openArticleModal } from "./article-modal.js";

// Rata-rata kecepatan membaca orang dewasa (kata per menit).
const WORDS_PER_MINUTE = 200;

// State: kondisi filter saat ini.
const articleState = {
  searchQuery: "",
  activeCategory: "all",
};

// Elemen-elemen HTML yang dipakai modul ini.
const elements = {
  list: null,
  searchInput: null,
  filterButtons: [],
  status: null,
  emptyState: null,
  clearButton: null,
  heading: null,
};

/**
 * Menyiapkan section Learn & Discover. Dipanggil sekali dari main.js.
 */
export function initArticles() {
  elements.list = document.querySelector("[data-article-list]");
  elements.searchInput = document.querySelector("[data-article-search]");
  elements.filterButtons = document.querySelectorAll("[data-category-filter]");
  elements.status = document.querySelector("[data-article-status]");
  elements.emptyState = document.querySelector("[data-article-empty]");
  elements.clearButton = document.querySelector("[data-clear-filters]");
  elements.heading = document.querySelector("[data-learn-heading]");

  if (!elements.list || !elements.searchInput || !elements.status || !elements.emptyState) {
    return;
  }

  // Event "input" terpicu setiap kali isi kolom berubah (mengetik,
  // menghapus, menempel teks, atau menekan tombol × pada input search).
  elements.searchInput.addEventListener("input", handleSearchInput);

  elements.filterButtons.forEach((button) => {
    button.addEventListener("click", handleFilterClick);
  });

  // Event delegation: card artikel dibuat ulang setiap kali filter berubah,
  // jadi listener dipasang SEKALI di container, bukan di setiap card.
  elements.list.addEventListener("click", handleArticleClick);

  if (elements.clearButton) {
    elements.clearButton.addEventListener("click", resetFilters);
  }

  // Render pertama: tampilkan semua artikel.
  updateArticles();
}

/**
 * Dipanggil dari issue-tabs.js ketika tombol "Read related articles" diklik.
 * Mengatur filter ke satu kategori lalu menggulir ke section Learn.
 * @param {string} category - slug kategori, contoh "oceans"
 */
export function showArticlesByCategory(category) {
  articleState.activeCategory = category;
  articleState.searchQuery = "";

  if (elements.searchInput) {
    elements.searchInput.value = "";
  }

  updateFilterButtons();
  updateArticles();

  // Gulir ke judul section Learn. Gerakannya halus karena CSS
  // scroll-behavior: smooth, dan tidak tertutup navbar karena
  // scroll-padding-top (keduanya di css/base.css).
  if (elements.heading) {
    elements.heading.scrollIntoView();
    // Pindahkan fokus ke judul agar pengguna keyboard & screen reader
    // ikut "pindah" ke section Learn. preventScroll mencegah lompatan
    // ganda karena halaman sudah sedang di-scroll.
    elements.heading.focus({ preventScroll: true });
  }
}

// --------------------------------------------------------------------------
// Event handler
// --------------------------------------------------------------------------

function handleSearchInput(event) {
  articleState.searchQuery = event.target.value;
  updateArticles();
}

function handleFilterClick(event) {
  // currentTarget = elemen yang dipasangi listener (tombol filter),
  // berbeda dengan target yang bisa saja elemen anak di dalam tombol.
  articleState.activeCategory = event.currentTarget.dataset.categoryFilter;
  updateFilterButtons();
  updateArticles();
}

function handleArticleClick(event) {
  const articleButton = event.target.closest("[data-article-id]");

  // Klik di luar tombol artikel (misalnya di celah antar-card) diabaikan.
  if (!articleButton) {
    return;
  }

  const articleId = articleButton.dataset.articleId;

  // find() mengembalikan elemen PERTAMA yang memenuhi syarat,
  // atau undefined jika tidak ada.
  const selectedArticle = articles.find((article) => article.id === articleId);

  if (selectedArticle) {
    openArticleModal(selectedArticle, getReadingTime(selectedArticle), articleButton);
  }
}

function resetFilters() {
  articleState.searchQuery = "";
  articleState.activeCategory = "all";
  elements.searchInput.value = "";

  updateFilterButtons();
  updateArticles();

  // Kembalikan fokus ke kolom pencarian agar pengguna bisa langsung mengetik.
  elements.searchInput.focus();
}

// --------------------------------------------------------------------------
// Logika filter
// --------------------------------------------------------------------------

/**
 * Menyaring artikel berdasarkan kategori dan kata kunci pencarian.
 * Fungsi ini "murni": hanya membaca parameter dan mengembalikan array baru,
 * tanpa mengubah DOM. Karena itu mudah diuji dan dipahami.
 * @param {Array<Object>} allArticles - semua artikel dari data
 * @param {{searchQuery: string, activeCategory: string}} state
 * @returns {Array<Object>} artikel yang lolos KEDUA filter
 */
function getFilteredArticles(allArticles, state) {
  return allArticles.filter((article) => {
    return matchesCategory(article, state.activeCategory) && matchesSearch(article, state.searchQuery);
  });
}

function matchesCategory(article, category) {
  if (category === "all") {
    return true;
  }

  return article.category === category;
}

function matchesSearch(article, query) {
  // trim() membuang spasi di awal/akhir; toLowerCase() membuat pencarian
  // tidak peka huruf besar/kecil ("Plastic" = "plastic").
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === "") {
    return true;
  }

  const categoryLabel = CATEGORY_LABELS[article.category];
  const searchableText = `${article.title} ${article.excerpt} ${categoryLabel}`.toLowerCase();

  return searchableText.includes(normalizedQuery);
}

/**
 * Menghitung perkiraan waktu baca dari jumlah kata di isi artikel.
 * @param {Object} article
 * @returns {number} menit (minimal 1)
 */
function getReadingTime(article) {
  const fullText = article.content.join(" ");
  // split(/\s+/) memecah teks di setiap spasi/baris baru → array kata.
  const wordCount = fullText.split(/\s+/).length;
  const minutes = Math.ceil(wordCount / WORDS_PER_MINUTE);

  return Math.max(1, minutes);
}

// --------------------------------------------------------------------------
// Render ke DOM
// --------------------------------------------------------------------------

/**
 * Menjalankan filter lalu memperbarui tampilan. Dipanggil setiap kali
 * state berubah.
 */
function updateArticles() {
  const filteredArticles = getFilteredArticles(articles, articleState);

  renderArticles(filteredArticles);
  updateStatus(filteredArticles.length);
}

function renderArticles(articleList) {
  // map() mengubah setiap object artikel menjadi string HTML,
  // join("") menggabungkan semua string menjadi satu.
  const cardsHtml = articleList.map(createArticleCardHtml).join("");

  // innerHTML aman di sini karena SEMUA data berasal dari file internal
  // js/data/articles.js, bukan dari ketikan pengguna.
  elements.list.innerHTML = cardsHtml;

  // Tampilkan pesan "No articles found" hanya jika hasilnya kosong.
  elements.emptyState.hidden = articleList.length > 0;
}

/**
 * Membuat HTML satu card artikel memakai template literal.
 * @param {Object} article
 * @returns {string} HTML card
 */
function createArticleCardHtml(article) {
  const categoryLabel = CATEGORY_LABELS[article.category];
  const readingTime = getReadingTime(article);

  return `
    <article class="article-card">
      <div class="article-card__media">
        <img
          class="article-card__image"
          src="${article.image}"
          alt="${article.imageAlt}"
          width="800"
          height="600"
          loading="lazy"
        />
      </div>
      <p class="article-card__meta">
        <span class="article-card__category">${categoryLabel}</span>
        <span>${readingTime} min read</span>
      </p>
      <h3 class="article-card__title">
        <button class="article-card__button" type="button" data-article-id="${article.id}">
          ${article.title}
        </button>
      </h3>
      <p class="article-card__excerpt">${article.excerpt}</p>
    </article>
  `;
}

/**
 * Menyinkronkan status tombol filter dengan state.
 * aria-pressed="true" menandai tombol aktif (dipakai juga oleh CSS).
 */
function updateFilterButtons() {
  elements.filterButtons.forEach((button) => {
    const isActive = button.dataset.categoryFilter === articleState.activeCategory;
    button.setAttribute("aria-pressed", String(isActive));
  });
}

/**
 * Menampilkan ringkasan hasil, misalnya:
 * "Showing 2 articles in Forests for “tree”."
 * @param {number} count - jumlah artikel yang tampil
 */
function updateStatus(count) {
  let articleWord = "articles";

  if (count === 1) {
    articleWord = "article";
  }

  let message = `Showing ${count} ${articleWord}`;

  if (articleState.activeCategory !== "all") {
    message += ` in ${CATEGORY_LABELS[articleState.activeCategory]}`;
  }

  const trimmedQuery = articleState.searchQuery.trim();

  if (trimmedQuery !== "") {
    message += ` for “${trimmedQuery}”`;
  }

  // textContent (bukan innerHTML) karena pesan ini berisi ketikan pengguna.
  // textContent selalu memperlakukan isinya sebagai teks biasa, sehingga
  // kode HTML yang diketik pengguna tidak akan dijalankan.
  elements.status.textContent = `${message}.`;
}

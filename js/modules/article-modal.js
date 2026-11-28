// ==========================================================================
// article-modal.js — Modal detail artikel
// --------------------------------------------------------------------------
// Memakai elemen HTML native <dialog>. Dengan dialog.showModal(), browser
// otomatis:
// - menampilkan backdrop gelap (::backdrop di CSS),
// - menutup modal saat tombol Escape ditekan,
// - membuat konten di belakang modal tidak bisa diklik/difokus.
//
// Modul ini hanya perlu: mengisi konten, membuka, dan menutup modal.
// ==========================================================================

import { CATEGORY_LABELS } from "../data/articles.js";

// Elemen-elemen di dalam <dialog>.
const modal = {
  dialog: null,
  scrollArea: null,
  closeButton: null,
  media: null,
  category: null,
  readingTime: null,
  title: null,
  content: null,
  sources: null,
  sourcesList: null,
};

// Elemen yang membuka modal (tombol di card artikel). Fokus dikembalikan
// ke elemen ini saat modal ditutup, agar pengguna keyboard tidak kehilangan
// posisinya di halaman.
let lastTriggerElement = null;

/**
 * Menyiapkan modal. Dipanggil sekali dari main.js.
 */
export function initArticleModal() {
  modal.dialog = document.querySelector("[data-article-modal]");

  if (!modal.dialog) {
    return;
  }

  // Cari elemen DI DALAM dialog saja (modal.dialog.querySelector),
  // bukan di seluruh dokumen.
  modal.scrollArea = modal.dialog.querySelector("[data-modal-scroll]");
  modal.closeButton = modal.dialog.querySelector("[data-modal-close]");
  modal.media = modal.dialog.querySelector("[data-modal-media]");
  modal.category = modal.dialog.querySelector("[data-modal-category]");
  modal.readingTime = modal.dialog.querySelector("[data-modal-reading-time]");
  modal.title = modal.dialog.querySelector("[data-modal-title]");
  modal.content = modal.dialog.querySelector("[data-modal-content]");
  modal.sources = modal.dialog.querySelector("[data-modal-sources]");
  modal.sourcesList = modal.dialog.querySelector("[data-modal-sources-list]");

  modal.closeButton.addEventListener("click", closeArticleModal);
  modal.dialog.addEventListener("click", handleBackdropClick);

  // Event "close" terpicu dengan cara APA PUN modal ditutup
  // (tombol close, klik backdrop, atau tombol Escape).
  modal.dialog.addEventListener("close", handleDialogClose);
}

/**
 * Membuka modal dan mengisinya dengan data artikel.
 * Dipanggil dari articles.js saat card artikel diklik.
 * @param {Object} article - satu object dari js/data/articles.js
 * @param {number} readingTime - perkiraan waktu baca (menit)
 * @param {HTMLElement} triggerElement - tombol yang diklik
 */
export function openArticleModal(article, readingTime, triggerElement) {
  if (!modal.dialog) {
    return;
  }

  lastTriggerElement = triggerElement;

  fillModalContent(article, readingTime);
  modal.dialog.showModal();
  document.body.classList.add("is-scroll-locked");

  // Selalu mulai dari atas artikel, walau sebelumnya modal di-scroll.
  modal.scrollArea.scrollTop = 0;
}

function closeArticleModal() {
  modal.dialog.close();
}

// --------------------------------------------------------------------------
// Mengisi konten
// --------------------------------------------------------------------------

function fillModalContent(article, readingTime) {
  // textContent memasukkan teks apa adanya (aman dan sederhana).
  modal.category.textContent = CATEGORY_LABELS[article.category];
  modal.readingTime.textContent = `${readingTime} min read`;
  modal.title.textContent = article.title;

  renderImage(article);
  renderParagraphs(article.content);
  renderSources(article.sources);
}

/**
 * Membuat elemen <img> baru dengan document.createElement.
 * Berbeda dengan card artikel (template literal + innerHTML), di sini kita
 * membangun elemen satu per satu — dua cara yang sama-sama umum dipakai.
 */
function renderImage(article) {
  const image = document.createElement("img");
  image.className = "article-modal__image";
  image.src = article.image;
  image.alt = article.imageAlt;
  image.width = 800;
  image.height = 600;

  // replaceChildren() menghapus isi lama lalu memasukkan elemen baru.
  modal.media.replaceChildren(image);
}

/**
 * Mengubah array paragraf (string) menjadi elemen <p>.
 * @param {string[]} paragraphs
 */
function renderParagraphs(paragraphs) {
  // Kosongkan isi artikel sebelumnya.
  modal.content.replaceChildren();

  for (const paragraphText of paragraphs) {
    const paragraph = document.createElement("p");
    paragraph.textContent = paragraphText;
    modal.content.append(paragraph);
  }
}

/**
 * Menampilkan daftar sumber. Jika artikel tidak punya sumber,
 * seluruh blok "Sources" disembunyikan.
 * @param {Array<{label: string, url: string}>} sources
 */
function renderSources(sources) {
  modal.sourcesList.replaceChildren();

  if (sources.length === 0) {
    modal.sources.hidden = true;
    return;
  }

  modal.sources.hidden = false;

  // Destructuring: { label, url } langsung mengambil dua properti
  // dari setiap object sumber.
  sources.forEach(({ label, url }) => {
    const listItem = document.createElement("li");
    const link = document.createElement("a");

    link.href = url;
    link.textContent = label;

    listItem.append(link);
    modal.sourcesList.append(listItem);
  });
}

// --------------------------------------------------------------------------
// Event handler
// --------------------------------------------------------------------------

/**
 * Konten modal mengisi seluruh <dialog>. Jadi, jika event.target adalah
 * <dialog> itu sendiri, artinya pengguna mengklik area backdrop di luar
 * konten → tutup modal.
 */
function handleBackdropClick(event) {
  if (event.target === modal.dialog) {
    closeArticleModal();
  }
}

function handleDialogClose() {
  document.body.classList.remove("is-scroll-locked");

  if (lastTriggerElement) {
    lastTriggerElement.focus();
  }
}

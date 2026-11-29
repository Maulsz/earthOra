// ==========================================================================
// navigation.js — Navbar responsif
// --------------------------------------------------------------------------
// Fitur:
// 1. Membuka & menutup menu mobile lewat tombol "Menu".
// 2. Menutup menu saat link diklik, saat tombol Escape ditekan, atau saat
//    layar dilebarkan ke ukuran desktop.
// 3. Menandai navbar (class is-scrolled) setelah halaman di-scroll.
//    Tampilannya ditentukan CSS — saat ini berupa garis tipis di bawah navbar.
// 4. Menandai link navbar yang sesuai dengan section yang sedang terlihat.
//
// Catatan: smooth scrolling TIDAK ditangani di sini, melainkan oleh CSS
// (scroll-behavior: smooth di css/base.css).
// ==========================================================================

// Jarak scroll (px) sebelum navbar dianggap "sudah di-scroll".
const SCROLLED_THRESHOLD = 16;

// Breakpoint desktop — harus sama dengan media query navbar di components.css.
const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";

// Elemen-elemen navigasi disimpan dalam satu object agar bisa dipakai oleh
// semua fungsi di file ini tanpa harus mencari ulang ke DOM.
const nav = {
  header: null,
  toggleButton: null,
  toggleLabel: null,
  menu: null,
  links: [],
  pageContent: [],
};

/**
 * Menyiapkan seluruh perilaku navbar. Dipanggil sekali dari main.js.
 */
export function initNavigation() {
  nav.header = document.querySelector("[data-site-header]");
  nav.toggleButton = document.querySelector("[data-nav-toggle]");
  nav.toggleLabel = document.querySelector("[data-nav-toggle-label]");
  nav.menu = document.querySelector("[data-nav-menu]");
  nav.links = document.querySelectorAll("[data-nav-link]");
  nav.pageContent = document.querySelectorAll("[data-page-content]");

  // Tanpa elemen-elemen utama ini, navigasi tidak bisa bekerja.
  if (!nav.header || !nav.toggleButton || !nav.menu) {
    return;
  }

  // --- Menu mobile ---
  nav.toggleButton.addEventListener("click", handleToggleClick);
  nav.menu.addEventListener("click", handleMenuClick);
  document.addEventListener("keydown", handleEscapeKey);

  // Jika layar dilebarkan sampai ukuran desktop saat menu terbuka,
  // tutup menu agar halaman tidak tetap terkunci.
  const desktopQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
  desktopQuery.addEventListener("change", handleScreenSizeChange);

  // --- Status navbar saat scroll ---
  // { passive: true } memberi tahu browser bahwa kita tidak akan memanggil
  // preventDefault(), sehingga scrolling tetap mulus.
  window.addEventListener("scroll", updateHeaderScrollState, { passive: true });
  updateHeaderScrollState();

  // --- Link aktif ---
  observeSections();
}

// --------------------------------------------------------------------------
// Membuka & menutup menu
// --------------------------------------------------------------------------

/**
 * Mengecek status menu dari atribut aria-expanded pada tombol.
 * Atribut ini menjadi satu-satunya "sumber kebenaran" status menu.
 * @returns {boolean} true jika menu sedang terbuka
 */
function isMenuOpen() {
  return nav.toggleButton.getAttribute("aria-expanded") === "true";
}

function openMenu() {
  nav.toggleButton.setAttribute("aria-expanded", "true");
  nav.toggleLabel.textContent = "Close";
  nav.menu.classList.add("is-open");
  nav.header.classList.add("is-menu-open");
  document.body.classList.add("is-scroll-locked");
  setPageContentInert(true);
}

function closeMenu() {
  nav.toggleButton.setAttribute("aria-expanded", "false");
  nav.toggleLabel.textContent = "Menu";
  nav.menu.classList.remove("is-open");
  nav.header.classList.remove("is-menu-open");
  document.body.classList.remove("is-scroll-locked");
  setPageContentInert(false);
}

/**
 * Saat menu mobile terbuka, konten di belakangnya dibuat "inert":
 * tidak bisa diklik dan tidak bisa difokus dengan tombol Tab.
 * Dengan begitu fokus keyboard tetap berada di dalam menu.
 * @param {boolean} isInert
 */
function setPageContentInert(isInert) {
  nav.pageContent.forEach((element) => {
    element.inert = isInert;
  });
}

// --------------------------------------------------------------------------
// Event handler
// --------------------------------------------------------------------------

function handleToggleClick() {
  if (isMenuOpen()) {
    closeMenu();
  } else {
    openMenu();
  }
}

/**
 * Event delegation: satu listener di container menu menangani klik pada
 * semua link di dalamnya. event.target adalah elemen yang benar-benar
 * diklik; closest() mencari elemen [data-nav-link] terdekat ke atas.
 *
 * Di mobile, <nav> juga berfungsi sebagai lapisan redup di bawah panel
 * dropdown. Jika event.target adalah <nav> itu sendiri, berarti pengguna
 * mengklik area redup di luar panel → menu juga ditutup.
 */
function handleMenuClick(event) {
  const clickedLink = event.target.closest("[data-nav-link]");
  const clickedBackdrop = event.target === nav.menu;

  if ((clickedLink || clickedBackdrop) && isMenuOpen()) {
    closeMenu();
  }
}

function handleEscapeKey(event) {
  if (event.key === "Escape" && isMenuOpen()) {
    closeMenu();
    // Kembalikan fokus ke tombol menu agar pengguna keyboard tidak "tersesat".
    nav.toggleButton.focus();
  }
}

function handleScreenSizeChange(event) {
  if (event.matches && isMenuOpen()) {
    closeMenu();
  }
}

function updateHeaderScrollState() {
  const hasScrolled = window.scrollY > SCROLLED_THRESHOLD;
  // classList.toggle(nama, kondisi) menambah class jika kondisi true,
  // dan menghapusnya jika false.
  nav.header.classList.toggle("is-scrolled", hasScrolled);
}

// --------------------------------------------------------------------------
// Link aktif berdasarkan section yang terlihat
// --------------------------------------------------------------------------

/**
 * IntersectionObserver "mengamati" setiap section dan memberi tahu kita
 * ketika section tersebut masuk ke area tertentu di layar.
 * rootMargin "-45% 0px -50% 0px" mempersempit area pengamatan menjadi
 * pita tipis di tengah layar, sehingga hanya satu section yang dianggap
 * aktif pada satu waktu.
 */
function observeSections() {
  const sections = document.querySelectorAll("main section[id]");

  if (!("IntersectionObserver" in window) || sections.length === 0) {
    return;
  }

  const observer = new IntersectionObserver(handleSectionIntersection, {
    rootMargin: "-45% 0px -50% 0px",
  });

  sections.forEach((section) => {
    observer.observe(section);
  });
}

function handleSectionIntersection(entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setActiveLink(entry.target.id);
    }
  });
}

/**
 * Menandai link yang href-nya cocok dengan id section aktif.
 * @param {string} sectionId - contoh: "issues"
 */
function setActiveLink(sectionId) {
  nav.links.forEach((link) => {
    const isMatch = link.getAttribute("href") === `#${sectionId}`;

    link.classList.toggle("is-active", isMatch);

    // aria-current memberi tahu screen reader link mana yang sedang aktif.
    if (isMatch) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

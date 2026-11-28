// ==========================================================================
// issue-tabs.js — Tabs pada section Environmental Issues
// --------------------------------------------------------------------------
// Tanpa JavaScript, kelima panel isu tampil berurutan (konten tetap bisa
// dibaca). Modul ini mengubahnya menjadi komponen tabs:
// - Klik tab → panel terkait tampil, panel lain disembunyikan.
// - Tombol panah / Home / End → berpindah tab dengan keyboard
//   (mengikuti pola ARIA Tabs dari W3C).
// - Tombol "Read related articles" → memfilter artikel di section Learn.
// ==========================================================================

import { showArticlesByCategory } from "./articles.js";

/**
 * Menyiapkan komponen tabs. Dipanggil sekali dari main.js.
 */
export function initIssueTabs() {
  const tabContainer = document.querySelector("[data-issue-tabs]");

  if (!tabContainer) {
    return;
  }

  // querySelectorAll menghasilkan NodeList. Array.from mengubahnya menjadi
  // array biasa agar kita bisa memakai indexOf() saat navigasi keyboard.
  const tabs = Array.from(tabContainer.querySelectorAll("[data-issue-tab]"));
  const panels = Array.from(tabContainer.querySelectorAll("[data-issue-panel]"));

  if (tabs.length === 0 || panels.length === 0) {
    return;
  }

  // Tampilkan tab pertama, sembunyikan yang lain.
  selectTab(tabs[0], tabs, panels);

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectTab(tab, tabs, panels);
    });

    tab.addEventListener("keydown", (event) => {
      handleTabKeydown(event, tabs, panels);
    });
  });

  // Tombol "Read related articles" di setiap panel.
  const relatedButtons = tabContainer.querySelectorAll("[data-related-category]");

  relatedButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // dataset.relatedCategory membaca atribut data-related-category.
      // Contoh: data-related-category="oceans" → "oceans"
      const category = button.dataset.relatedCategory;
      showArticlesByCategory(category);
    });
  });
}

/**
 * Mengaktifkan satu tab dan panel pasangannya.
 * @param {HTMLElement} selectedTab - tab yang dipilih
 * @param {HTMLElement[]} tabs - semua tab
 * @param {HTMLElement[]} panels - semua panel
 */
function selectTab(selectedTab, tabs, panels) {
  tabs.forEach((tab) => {
    const isSelected = tab === selectedTab;

    tab.setAttribute("aria-selected", String(isSelected));

    // "Roving tabindex": hanya tab aktif yang bisa dicapai dengan Tab (0).
    // Tab lain (-1) dicapai dengan tombol panah.
    if (isSelected) {
      tab.tabIndex = 0;
    } else {
      tab.tabIndex = -1;
    }
  });

  // aria-controls pada tab berisi id panel pasangannya.
  const targetPanelId = selectedTab.getAttribute("aria-controls");

  panels.forEach((panel) => {
    panel.hidden = panel.id !== targetPanelId;
  });
}

/**
 * Navigasi keyboard di dalam daftar tab.
 * @param {KeyboardEvent} event
 * @param {HTMLElement[]} tabs
 * @param {HTMLElement[]} panels
 */
function handleTabKeydown(event, tabs, panels) {
  const currentIndex = tabs.indexOf(event.currentTarget);
  const lastIndex = tabs.length - 1;
  let nextIndex;

  switch (event.key) {
    case "ArrowRight":
    case "ArrowDown":
      // Setelah tab terakhir, kembali ke tab pertama.
      nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
      break;
    case "ArrowLeft":
    case "ArrowUp":
      // Sebelum tab pertama, lompat ke tab terakhir.
      nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
      break;
    case "Home":
      nextIndex = 0;
      break;
    case "End":
      nextIndex = lastIndex;
      break;
    default:
      // Tombol lain diabaikan dan tetap berperilaku normal.
      return;
  }

  // Cegah halaman ikut ter-scroll saat menekan tombol panah.
  event.preventDefault();

  const nextTab = tabs[nextIndex];
  selectTab(nextTab, tabs, panels);
  nextTab.focus();
}

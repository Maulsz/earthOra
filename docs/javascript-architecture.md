# Arsitektur JavaScript

> Status: **Diimplementasikan (v1)**. Dokumen ini menggambarkan kode yang
> benar-benar ada di `js/`. Penjelasan baris per baris ada di `docs/code/`.

---

## 1. Prinsip

1. **Vanilla JavaScript + ES Modules**, tanpa library dan tanpa build tool.
2. **Satu modul = satu fitur.** Setiap modul mengekspor fungsi `init…()`.
3. **Data terpisah dari logika.** Data di `js/data/`, logika di `js/modules/`.
4. **Progressive enhancement:** konten statis ada di HTML dan tetap terbaca tanpa
   JavaScript. Pengecualian: daftar artikel (dirender JS karena harus bisa
   dicari dan difilter); `<noscript>` memberi pesan jika JS mati.
5. **State hanya di memori.** Tidak ada `localStorage`/`sessionStorage`.
6. **Sederhana dulu.** Tidak ada class, pub/sub, atau helper generik.
7. **Native dulu.** `<dialog>`, `<details>`, `IntersectionObserver`, `inert`,
   CSS `scroll-behavior` dipakai sebelum menulis kode sendiri.

---

## 2. Struktur File

```
js/
├── main.js                    # Entry point: memanggil init setiap modul + tahun footer
├── data/
│   └── articles.js            # CATEGORY_LABELS + 9 artikel (data saja)
└── modules/
    ├── navigation.js          # Menu mobile, status scroll navbar, link aktif
    ├── scroll-reveal.js       # Animasi muncul saat scroll
    ├── issue-tabs.js          # Tabs Environmental Issues + link ke artikel
    ├── articles.js            # Render, pencarian, filter kategori
    └── article-modal.js       # Modal detail artikel (<dialog>)
```

Accordion Take Action **tidak** memakai JavaScript — memakai `<details>` native
(lihat `docs/decisions.md` D-06). Animasi angka statistik **tidak**
diimplementasikan (D-10).

---

## 3. Peta Ketergantungan (import)

```
                         main.js
      ┌──────────┬──────────┼───────────────┬──────────────┐
      ▼          ▼          ▼               ▼              ▼
navigation  scroll-reveal  issue-tabs ──► articles ──► article-modal
                                            │               │
                                            ▼               ▼
                                     data/articles.js ◄─────┘
```

- `issue-tabs.js` mengimpor `showArticlesByCategory` dari `articles.js`
  → contoh **dua modul berkomunikasi lewat import**.
- `articles.js` mengimpor `openArticleModal` dari `article-modal.js`.
- Tidak ada import melingkar (*circular import*). Itulah alasan waktu baca
  dihitung di `articles.js` lalu **dikirim sebagai argumen** ke
  `openArticleModal()`, bukan diimpor balik oleh modal.

---

## 4. Urutan Inisialisasi (`main.js`)

```js
initNavigation();
initScrollReveal();
initIssueTabs();
initArticleModal();
initArticles();
setCurrentYear();
```

`initArticleModal()` dipanggil sebelum `initArticles()` agar modal sudah siap
ketika card artikel mulai bisa diklik.

---

## 5. State Aplikasi

Satu-satunya state yang berubah karena interaksi pengguna:

```js
const articleState = {
  searchQuery: "",
  activeCategory: "all",
};
```

State lain disimpan langsung di DOM sebagai atribut ARIA, sehingga status
visual dan status aksesibilitas selalu sama:

| State | Disimpan di | Dibaca oleh CSS lewat |
| --- | --- | --- |
| Menu mobile terbuka | `aria-expanded` pada `[data-nav-toggle]` | `.nav-toggle[aria-expanded="true"]` |
| Tab isu aktif | `aria-selected` + atribut `hidden` panel | `.issue-tab[aria-selected="true"]` |
| Chip kategori aktif | `aria-pressed` | `.chip[aria-pressed="true"]` |
| Modal terbuka | properti `open` milik `<dialog>` | `.article-modal[open]` |
| Item aksi terbuka | atribut `open` milik `<details>` | `.action-item[open]` |

---

## 6. Konvensi Penghubung HTML ↔ JavaScript

| Atribut | Elemen | Dipakai oleh |
| --- | --- | --- |
| `data-site-header` | `<header>` | navigation.js |
| `data-nav-toggle` / `data-nav-toggle-label` | Tombol menu & teksnya | navigation.js |
| `data-nav-menu` | `<nav>` panel menu | navigation.js |
| `data-nav-link` | Link navbar + CTA | navigation.js |
| `data-page-content` | `<main>` & `<footer>` | navigation.js (`inert`) |
| `data-reveal` | Elemen beranimasi | scroll-reveal.js |
| `data-issue-tabs` / `data-issue-tab` / `data-issue-panel` | Komponen tabs | issue-tabs.js |
| `data-related-category` | Tombol "Read related articles" | issue-tabs.js |
| `data-article-search` | `<input type="search">` | articles.js |
| `data-category-filter` | Chip kategori (nilai = slug) | articles.js |
| `data-article-list` | Container card | articles.js |
| `data-article-status` | Pesan jumlah hasil (`aria-live`) | articles.js |
| `data-article-empty` / `data-clear-filters` | Empty state & tombolnya | articles.js |
| `data-learn-heading` | Judul section Learn | articles.js |
| `data-article-id` | Tombol di card (dibuat JS) | articles.js |
| `data-article-modal`, `data-modal-*` | `<dialog>` & isinya | article-modal.js |
| `data-current-year` | Tahun footer | main.js |

---

## 7. Peta Konsep JavaScript

| Konsep | Contoh nyata di project |
| --- | --- |
| Variables & data types | `const WORDS_PER_MINUTE = 200;` (articles.js) |
| Objects | `articleState`, `nav`, `modal`, setiap artikel |
| Arrays | `articles`, `content`, `sources`, `tabs` |
| Functions & arrow functions | Semua modul |
| Conditionals | `if (!yearElement) return;`, `switch` di issue-tabs.js |
| Loops | `forEach`, `for...of` (article-modal.js) |
| Array methods | `filter`, `map`, `join`, `find`, `indexOf` |
| String methods | `trim`, `toLowerCase`, `includes`, `split` |
| DOM manipulation | `innerHTML`, `textContent`, `createElement`, `classList`, `setAttribute`, `hidden` |
| Event listeners & handling | `click`, `input`, `keydown`, `scroll`, `change`, `close` |
| Event delegation | `handleMenuClick`, `handleArticleClick` |
| ES6+ syntax | template literal, arrow function, destructuring, `const`/`let` |
| ES Modules | `import` / `export` di semua file |
| Browser API | `IntersectionObserver`, `matchMedia`, `<dialog>`, `inert` |

---

## 8. Penanganan Error

- Setiap `init…()` mengecek elemen yang dibutuhkan; jika tidak ada → `return`
  tanpa error, modul lain tetap berjalan.
- `IntersectionObserver` dicek keberadaannya sebelum dipakai.
- Input pengguna hanya ditulis lewat `textContent` (aman dari XSS).
- Tidak ada `fetch` atau operasi jaringan.

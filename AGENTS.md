# AGENTS.md — Aturan Utama untuk AI Coding Agent

> **WAJIB DIBACA SEBELUM MELAKUKAN PERUBAHAN APA PUN PADA PROJECT INI.**
>
> File ini adalah **sumber aturan utama (single source of truth)** project EARTHORA.
> Setiap AI coding agent (Claude Code, Codex, Cursor, Copilot, Gemini, dan lainnya)
> harus membaca file ini secara lengkap sebelum menganalisis, merencanakan, atau
> mengubah file apa pun. Jangan berasumsi aturan ini sudah dimuat otomatis.
>
> Jika ada instruksi lain yang bertentangan dengan file ini, ikuti file ini dan
> laporkan konfliknya kepada developer. Hanya developer yang boleh mengubah aturan
> di file ini.

---

## Daftar Isi

1. [Identitas dan Tujuan Project](#1-identitas-dan-tujuan-project)
2. [Aturan Penggunaan Bahasa](#2-aturan-penggunaan-bahasa)
3. [Batasan Teknologi](#3-batasan-teknologi)
4. [Coding Standards](#4-coding-standards)
5. [Design Standards](#5-design-standards)
6. [JavaScript Learning Standards](#6-javascript-learning-standards)
7. [Documentation Standards](#7-documentation-standards)
8. [Struktur Folder](#8-struktur-folder)
9. [Aturan Modifikasi File](#9-aturan-modifikasi-file)
10. [Development Workflow](#10-development-workflow)
11. [Batasan Fitur Versi Pertama](#11-batasan-fitur-versi-pertama)
12. [Roadmap Fitur Masa Depan](#12-roadmap-fitur-masa-depan)
13. [Dokumen Rujukan](#13-dokumen-rujukan)

---

## 1. Identitas dan Tujuan Project

| Item         | Nilai                                                |
| ------------ | ---------------------------------------------------- |
| Nama         | **EARTHORA**                                         |
| Jenis        | Environmental Education & Awareness Platform         |
| Tagline      | "A Better Earth Starts With Us."                     |
| Bentuk       | Website statis satu halaman (single-page) + modal    |

**Tujuan produk:** meningkatkan kesadaran masyarakat tentang isu lingkungan melalui
konten edukatif, kampanye, artikel, dan panduan tindakan sederhana yang disajikan
secara menarik dengan fotografi alam berkualitas.

**Target pengunjung:** pelajar dan mahasiswa, masyarakat umum, komunitas pecinta
lingkungan, serta siapa pun yang tertarik pada isu keberlanjutan.

**Tujuan pembelajaran:** EARTHORA adalah media belajar frontend (khususnya
JavaScript) bagi developer. Kualitas implementasi dan kemudahan memahami source
code **sama pentingnya** dengan hasil visual.

**Tiga pilar kualitas (urutan sama penting):**

1. **Desain** — profesional, konsisten, identitas visual kuat.
2. **Kode** — bersih, terstruktur, mudah dipahami pemula.
3. **Dokumentasi** — setiap bagian penting bisa dipelajari lewat penjelasan dan
   contoh nyata dari source code.

Utamakan kualitas daripada kecepatan.

---

## 2. Aturan Penggunaan Bahasa

| Konteks                                               | Bahasa                    |
| ----------------------------------------------------- | ------------------------- |
| Komunikasi dengan developer (analisis, rencana, laporan, penjelasan, pertanyaan) | **Bahasa Indonesia** |
| Semua konten yang tampil ke pengunjung website        | **Bahasa Inggris**        |
| `README.md`, `AGENTS.md`, `CLAUDE.md`, `DESIGN-BRIEF.md`, semua isi `docs/` | **Bahasa Indonesia** |
| Nama variabel, fungsi, class, ID, file, CSS custom properties | **Bahasa Inggris** |
| Komentar kode (HTML, CSS, JS)                         | **Bahasa Indonesia**      |

Detail:

- **Konten website** (navbar, heading, deskripsi, tombol, artikel, formulir,
  notifikasi, pesan interaksi, footer, teks `alt` gambar, atribut `aria-label`)
  ditulis dalam Bahasa Inggris yang natural dan profesional. Hindari terjemahan
  literal yang kaku.
- **Istilah teknis** (misalnya *event listener*, *DOM*, *array method*) boleh tetap
  dalam Bahasa Inggris di dalam dokumentasi berbahasa Indonesia.
- Jangan berkomunikasi dengan developer dalam Bahasa Inggris kecuali developer
  memintanya secara eksplisit.

---

## 3. Batasan Teknologi

**Teknologi yang digunakan:** HTML5, CSS3, Vanilla JavaScript (ES6+, ES Modules).

**DILARANG pada versi pertama:**

- React, Vue, Angular, Svelte, jQuery, atau framework/library UI JavaScript lain.
- CSS framework (Tailwind, Bootstrap, dan sejenisnya) dan preprocessor (Sass, Less).
- Build tool / bundler (Vite, Webpack, Parcel) dan `package.json` / npm dependency.
- Backend, API server, dan database.
- `localStorage`, `sessionStorage`, IndexedDB, cookies, atau mekanisme
  penyimpanan data pengguna apa pun di browser.
- Dependensi apa pun yang tidak benar-benar diperlukan.

**Aturan library eksternal:** hanya boleh jika benar-benar diperlukan, punya alasan
jelas yang dicatat di `docs/decisions.md`, dan **disetujui developer terlebih
dahulu**. Prioritaskan fitur native browser (misalnya `<dialog>`, `<details>`,
`IntersectionObserver`, CSS `scroll-behavior`).

**State aplikasi** (misalnya kata kunci pencarian dan kategori aktif) hanya
disimpan di variabel JavaScript selama halaman terbuka. State hilang saat halaman
dimuat ulang — ini disengaja.

---

## 4. Coding Standards

### 4.1 Umum

- Indentasi **2 spasi**, encoding UTF-8, akhiri file dengan baris kosong.
- Gunakan nama yang deskriptif dalam Bahasa Inggris. Hindari singkatan yang
  tidak umum (`btn` boleh, `artFltCtg` tidak boleh).
- Jangan meninggalkan kode yang dikomentari (dead code), `console.log` untuk
  debugging, atau `TODO` tanpa keterangan.
- Satu file = satu tanggung jawab yang jelas.

### 4.2 HTML

- HTML semantik: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`,
  `<footer>`, `<button>` untuk aksi, `<a>` untuk navigasi.
- Setiap `<section>` utama memiliki `id` (untuk navigasi) dan heading yang jelas.
  Hierarki heading tidak boleh melompat (`h1` → `h2` → `h3`).
- Hanya ada satu `<h1>` per halaman (di Hero).
- Setiap gambar wajib memiliki `alt` yang bermakna (atau `alt=""` jika dekoratif),
  serta atribut `width` dan `height` untuk mencegah layout shift.
- Gambar di bawah layar pertama memakai `loading="lazy"`.
- Penamaan `id` dan `class`: **kebab-case** (`article-list`, `nav-toggle`).
- Elemen yang dipilih oleh JavaScript ditandai dengan atribut `data-*`
  (misalnya `data-nav-toggle`, `data-article-list`), **bukan** dengan class
  styling. Dengan begitu, mengubah CSS tidak merusak JavaScript dan sebaliknya.
- Aksesibilitas: atribut ARIA hanya dipakai bila elemen native tidak cukup
  (misalnya `aria-expanded` pada tombol menu, pola ARIA tabs).

### 4.3 CSS

- **Mobile-first**: style dasar untuk layar kecil, lalu `@media (min-width: ...)`.
- Semua warna, font, spacing, radius, shadow, durasi animasi **wajib** memakai
  CSS custom properties dari `css/variables.css`. Dilarang menulis nilai warna
  hex langsung di luar file tersebut.
- Nama custom properties dalam Bahasa Inggris, kebab-case, dengan prefix
  kategori: `--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`,
  `--shadow-*`, `--duration-*`, `--ease-*`.
- Penamaan class mengikuti pola **BEM sederhana**:
  `.block`, `.block__element`, `.block--modifier`
  (contoh: `.article-card`, `.article-card__title`, `.button--primary`).
- State yang diubah JavaScript memakai class berprefix `is-` (`.is-open`,
  `.is-active`, `.is-hidden`) atau atribut (`[aria-expanded="true"]`,
  `[hidden]`).
- Hindari `!important`, selector ID untuk styling, dan nesting selector lebih
  dari 3 level.
- Hormati `prefers-reduced-motion`: semua animasi non-esensial dimatikan.

### 4.4 JavaScript

- Gunakan **ES Modules** (`<script type="module">`), `const` secara default,
  `let` hanya jika nilai berubah. **Dilarang `var`.**
- Penamaan: variabel dan fungsi **camelCase** (`activeCategory`,
  `renderArticles`), konstanta konfigurasi **UPPER_SNAKE_CASE**
  (`SCROLL_OFFSET`), nama file **kebab-case** (`article-filter.js`).
- Nama fungsi diawali kata kerja: `render…`, `handle…`, `open…`, `close…`,
  `filter…`, `init…`, `create…`, `get…`.
- Fungsi pendek dan fokus pada satu tugas. Jika fungsi melebihi ±30 baris,
  pertimbangkan untuk dipecah.
- Setiap modul fitur mengekspor satu fungsi `init…()` yang dipanggil dari
  `js/main.js`.
- Selalu cek elemen DOM sebelum dipakai (`if (!element) return;`) agar error
  tidak menghentikan modul lain.
- Gunakan `textContent` untuk teks. Gunakan `innerHTML` hanya untuk template
  yang datanya berasal dari file data internal project, dan jelaskan alasannya
  di komentar.
- Gunakan `addEventListener` — **dilarang** atribut inline seperti `onclick`.
- Gunakan *event delegation* bila ada banyak elemen sejenis (misalnya daftar
  artikel).
- Komentar dalam Bahasa Indonesia. Setiap fungsi yang diekspor atau tidak
  trivial diberi komentar JSDoc singkat:

  ```js
  /**
   * Menyaring artikel berdasarkan kategori dan kata kunci pencarian.
   * @param {Array<Object>} articles - Daftar artikel dari js/data/articles.js
   * @param {string} category - Slug kategori aktif, atau "all"
   * @param {string} query - Kata kunci yang diketik pengguna
   * @returns {Array<Object>} Artikel yang lolos kedua filter
   */
  ```

---

## 5. Design Standards

Panduan lengkap ada di **`references/design/DESIGN-BRIEF.md`**. Baca file itu
sebelum membuat atau mengubah tampilan apa pun. Ringkasan aturan wajib:

- Arah desain: **Contemporary Nature Journal** — jurnal alam digital yang
  modern: latar kertas terang sebagai identitas utama, bab bernomor, foto
  dengan caption, dan anotasi bergaya catatan lapangan (font mono).
- Latar terang adalah default. Deep green hanya dipakai bila mendukung
  storytelling (saat ini: Environmental Impact, Join the Movement, footer).
  Pergantian terang/gelap **bukan** aturan desain dan tidak boleh dipaksakan
  hanya demi variasi.
- Gunakan hanya token dari design system (warna, typography, spacing, radius,
  shadow, motion). Jangan menambah warna atau ukuran baru tanpa memperbarui
  `DESIGN-BRIEF.md` dan `css/variables.css` sekaligus.
- Project tidak memakai gambar referensi desain. `DESIGN-BRIEF.md` adalah
  satu-satunya acuan desain.
- **Hindari (prinsip anti-AI-slop, detail di `DESIGN-BRIEF.md` bagian 14):**
  gradient dekoratif, glassmorphism, floating card, bento grid generik, badge
  atau pill label di setiap section, rounded corner di hampir semua elemen,
  shadow berlebihan, ikon dekoratif tanpa fungsi, animasi scroll berlebihan,
  heading superbesar di setiap section, layout simetris yang berulang, dan
  elemen yang hanya mengisi ruang kosong.
- Setiap elemen visual harus punya tujuan yang bisa dijelaskan.
- Animasi halus, bermakna, dan menghormati `prefers-reduced-motion`.
- Kontras teks minimal WCAG AA (4.5:1 untuk teks normal, 3:1 untuk teks besar).
- **Statistik:** dilarang membuat angka palsu. Setiap angka wajib mencantumkan
  nama sumber, tahun data, dan tautan ke sumber aslinya.
- **Aset gambar:** gunakan foto berlisensi jelas. Catat setiap foto (fotografer,
  sumber, lisensi) di bagian Credits pada `README.md`.

---

## 6. JavaScript Learning Standards

Developer sedang belajar JavaScript. Kode adalah materi belajar.

- Tulis kode yang **mudah dibaca pemula**, bukan kode tersingkat.
  Contoh: lebih baik `if/else` yang jelas daripada ternary bersarang;
  lebih baik variabel perantara bernama jelas daripada method chaining panjang.
- **Hindari abstraksi yang belum diperlukan** (class hierarchy, pola
  pub/sub, generic helper untuk satu pemakaian, dsb.).
- Hindari teknik kompleks bila ada pendekatan sederhana yang setara.
- Hindari duplikasi; jika logika yang sama muncul ≥ 2 kali, ekstrak menjadi
  fungsi bernama jelas.
- Konsep yang diharapkan muncul **secara alami** sesuai kebutuhan fitur:
  variables & data types, arrays & objects, functions, conditionals, loops,
  array methods (`filter`, `map`, `find`, `forEach`, `includes`), DOM
  manipulation, event listeners & event handling, ES6 syntax (arrow function,
  template literal, destructuring, `const`/`let`), dan ES Modules.
  **Jangan memaksakan konsep** yang tidak relevan.
- Komentar menjelaskan **mengapa**, bukan hanya **apa**. Bagian yang tidak
  intuitif (event delegation, `IntersectionObserver`, manajemen fokus) wajib
  dijelaskan.
- Rencana arsitektur JS: `docs/javascript-architecture.md`.

---

## 7. Documentation Standards

Dokumentasi adalah deliverable utama, **bukan** pekerjaan tambahan di akhir.

- Dokumentasi ditulis **bersamaan** dengan implementasi. Sebuah fitur belum
  dianggap selesai jika dokumentasinya belum diperbarui.
- Setiap file JavaScript memiliki dokumen pasangan di `docs/code/` dengan nama
  yang sama (contoh: `js/modules/navigation.js` → `docs/code/navigation.md`).
  Ikuti template di `docs/code/README.md` (10 poin wajib).
- Penjelasan wajib mencakup: **apa**, **mengapa** metode itu dipilih,
  **bagaimana** cara kerjanya, **interaksi dengan elemen HTML**, **apa yang terjadi
  saat pengguna berinteraksi**, dan **hubungannya dengan fitur website**.
- **Contoh kode harus disalin dari source code project yang sebenarnya.**
  Dilarang membuat contoh fiktif yang tidak ada di project. Jika kode berubah,
  contoh di dokumentasi juga harus diperbarui.
- Perbarui `README.md` jika ada perubahan penting (fitur, struktur folder,
  cara menjalankan, credits).
- Catat setiap keputusan teknis/desain penting di `docs/decisions.md`.

---

## 8. Struktur Folder

```
earthOra/
├── AGENTS.md                  # Aturan utama AI agent (file ini)
├── CLAUDE.md                  # Instruksi khusus Claude Code (mengimpor AGENTS.md)
├── README.md                  # Dokumentasi utama & pintu masuk
├── index.html                 # Halaman utama (dibuat di Tahap 3)
├── assets/
│   └── images/                # Foto & gambar website (teroptimasi, berlisensi)
├── css/                       # Stylesheet (dibuat mulai Tahap 2)
├── js/
│   ├── main.js                # Entry point: memanggil init() setiap modul
│   ├── data/                  # Data konten (array of objects), tanpa logika
│   └── modules/               # Satu file per fitur interaktif
├── docs/
│   ├── README.md              # Indeks dokumentasi
│   ├── architecture.md        # Arsitektur project & hubungan HTML/CSS/JS
│   ├── sitemap.md             # Sitemap & perincian setiap section
│   ├── javascript-architecture.md
│   ├── roadmap.md             # Tahapan pengembangan
│   ├── project-constraints.md # Batasan & prioritas project
│   ├── decisions.md           # Log keputusan & keputusan yang tertunda
│   └── code/                  # Dokumentasi per file JavaScript
└── references/
    └── design/
        └── DESIGN-BRIEF.md      # Arah desain & design system (acuan desain utama)
```

Rincian rencana isi `css/` dan `js/` ada di `docs/architecture.md` dan
`docs/javascript-architecture.md`. File `.gitkeep` hanya penanda folder kosong
dan boleh dihapus setelah folder berisi file.

---

## 9. Aturan Modifikasi File

- **Jangan mengubah `AGENTS.md`** tanpa persetujuan eksplisit developer.
- Jangan membuat file atau folder baru yang belum memiliki tujuan jelas. Jika
  perlu file baru, jelaskan tujuannya dan perbarui struktur folder di dokumen
  terkait.
- Jangan menghapus file tanpa persetujuan developer.
- Jangan mengubah file di luar cakupan tugas yang diminta.
- Saat mengubah kode, perbarui dokumentasi pasangannya di `docs/code/` dalam
  pekerjaan yang sama.
- Saat menambah token desain, perbarui `css/variables.css` **dan**
  `DESIGN-BRIEF.md` bersamaan agar keduanya tidak berbeda.

---

## 10. Development Workflow

Setiap tugas mengikuti alur berikut:

1. **Baca** `AGENTS.md`, lalu dokumen yang relevan (`DESIGN-BRIEF.md`,
   `docs/roadmap.md`, `docs/javascript-architecture.md`, `docs/decisions.md`).
2. **Pahami** tahap roadmap yang sedang berjalan. Jangan mengerjakan pekerjaan
   tahap berikutnya tanpa persetujuan.
3. **Rencanakan** dan sampaikan rencana singkat kepada developer (Bahasa
   Indonesia) untuk perubahan yang berukuran sedang atau besar.
4. **Implementasikan** dalam langkah kecil yang dapat diverifikasi.
5. **Dokumentasikan** — perbarui `docs/code/`, `README.md`, dan
   `docs/decisions.md` bila relevan.
6. **Verifikasi** — jalankan di browser lewat local server, cek console
   (tanpa error), cek layout mobile/tablet/desktop, cek navigasi keyboard.
7. **Laporkan** dengan jujur: apa yang selesai, apa yang belum, apa yang belum
   diuji, dan keputusan apa yang dibutuhkan dari developer.
8. **Berhenti di batas tahap** dan tunggu persetujuan developer sebelum memulai
   tahap berikutnya.

Aturan tambahan:

- Jangan mengklaim pekerjaan selesai jika belum dilakukan atau belum diverifikasi.
- Jika informasi tidak jelas, **tanyakan** kepada developer, jangan berasumsi.
- Project dijalankan melalui local server (ES Modules tidak berjalan lewat
  `file://`). Lihat `README.md` bagian cara menjalankan.

---

## 11. Batasan Fitur Versi Pertama

**Fitur yang BOLEH diimplementasikan di v1:**

1. Responsive navigation (termasuk menu mobile).
2. Konten edukasi lingkungan.
3. Informasi isu lingkungan (Environmental Issues).
4. Penyajian artikel.
5. Pencarian artikel.
6. Filter kategori artikel.
7. Interaksi detail artikel (modal).
8. Komponen UI interaktif (dropdown, modal, accordion, tab, filter, pencarian).
9. Layout responsif.
10. Navigasi dan scrolling yang halus.

Semua fitur berjalan **tanpa backend, tanpa database, dan tanpa penyimpanan
browser**.

---

## 12. Roadmap Fitur Masa Depan

Fitur berikut **hanya masuk roadmap dan DILARANG diimplementasikan di v1** —
termasuk dilarang membuat versi sementara memakai `localStorage` atau
`sessionStorage`:

- Eco Challenge
- Progress Tracker
- User Activity History
- Persistent Eco Quiz Scores
- User Accounts
- Database-backed Environmental Impact Tracking

Fitur ini baru dikerjakan setelah project memiliki backend dan database.
Detail: `docs/roadmap.md`.

---

## 13. Dokumen Rujukan

| Dokumen                                  | Isi                                             |
| ---------------------------------------- | ----------------------------------------------- |
| `README.md`                              | Pengantar project, cara menjalankan, credits    |
| `references/design/DESIGN-BRIEF.md`      | Arah desain & design system                     |
| `docs/architecture.md`                   | Arsitektur project dan struktur CSS             |
| `docs/sitemap.md`                        | Urutan dan isi setiap section                   |
| `docs/javascript-architecture.md`        | Modul JS, alur data, state                      |
| `docs/roadmap.md`                        | Tahapan pengembangan dan kriteria selesai       |
| `docs/project-constraints.md`            | Batasan dan prioritas                           |
| `docs/decisions.md`                      | Keputusan yang sudah dan belum diambil          |
| `docs/code/README.md`                    | Template dan indeks dokumentasi kode            |

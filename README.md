# EARTHORA

**A Better Earth Starts With Us.**

EARTHORA adalah platform edukasi dan kesadaran lingkungan berbasis website.
Project ini juga merupakan media belajar frontend development — khususnya
JavaScript — sehingga kualitas kode dan dokumentasinya sama pentingnya dengan
tampilan website.

> **Status project: v1 selesai (Tahap 1–7)** — 28 November 2026.
> Beberapa pemeriksaan akhir masih perlu dilakukan developer
> (Lighthouse, W3C validator, screen reader, browser lain) — lihat
> [`docs/testing.md`](docs/testing.md).

---

## Daftar Isi

1. [Pengenalan](#1-pengenalan)
2. [Latar Belakang](#2-latar-belakang)
3. [Tujuan Project](#3-tujuan-project)
4. [Fitur Website](#4-fitur-website)
5. [Teknologi](#5-teknologi)
6. [Instalasi dan Menjalankan Project](#6-instalasi-dan-menjalankan-project)
7. [Struktur Folder](#7-struktur-folder)
8. [Arsitektur](#8-arsitektur)
9. [Konsep JavaScript yang Digunakan](#9-konsep-javascript-yang-digunakan)
10. [Navigasi Dokumentasi](#10-navigasi-dokumentasi)
11. [Roadmap](#11-roadmap)
12. [Credits dan Sumber Aset](#12-credits-dan-sumber-aset)

---

## 1. Pengenalan

EARTHORA (*Environmental Education & Awareness Platform*) menyajikan informasi
tentang isu lingkungan, data bersumber, panduan tindakan sederhana, dan artikel
edukasi — dengan gaya visual **Nature Editorial + Dark Botanical**: section
terang untuk edukasi dan artikel, section gelap untuk data, kampanye, dan
ajakan bertindak.

Target pengunjung: pelajar dan mahasiswa, masyarakat umum, komunitas pecinta
lingkungan, dan siapa pun yang tertarik pada isu keberlanjutan.

Konten website ditulis dalam **Bahasa Inggris**; dokumentasi project dalam
**Bahasa Indonesia**.

## 2. Latar Belakang

Isu lingkungan seperti perubahan iklim, deforestasi, dan polusi sering
disampaikan dengan cara yang terlalu teknis atau terlalu menakutkan sehingga
sulit dipahami dan jarang diikuti dengan tindakan. EARTHORA menyajikan isu
tersebut secara jelas, berbasis data yang bersumber, dan diakhiri dengan langkah
nyata yang sederhana.

Di sisi lain, project ini adalah sarana belajar: bagaimana HTML, CSS, dan
JavaScript bekerja sama dalam satu website nyata.

## 3. Tujuan Project

**Tujuan produk**

- Meningkatkan kesadaran tentang lima isu lingkungan utama.
- Menyajikan data lingkungan yang akurat dan bersumber.
- Mendorong tindakan sederhana sehari-hari.

**Tujuan pembelajaran**

- Memahami struktur HTML semantik dan aksesibel.
- Memahami CSS modern berbasis design system (custom properties, grid, `clamp()`).
- Memahami JavaScript murni: DOM, event, array & object, state, dan ES Modules.
- Membiasakan dokumentasi kode yang baik.

## 4. Fitur Website

Semua fitur berjalan **tanpa backend, database, maupun penyimpanan browser**.

| Fitur v1 | Implementasi | Status |
| --- | --- | --- |
| Responsive navigation | Menu layar penuh di mobile, link aktif, navbar sticky | ✅ |
| Konten edukasi lingkungan | Our Mission, Take Action (5 aksi + tips) | ✅ |
| Informasi isu lingkungan | Tabs 5 isu dengan navigasi keyboard | ✅ |
| Penyajian artikel | 9 artikel bersumber, dirender dari data JS | ✅ |
| Pencarian artikel | Pencarian langsung saat mengetik | ✅ |
| Filter kategori artikel | 7 chip kategori, bisa digabung dengan pencarian | ✅ |
| Detail artikel | Modal `<dialog>` dengan daftar sumber | ✅ |
| Komponen UI interaktif | Tabs, accordion `<details>`, modal, filter, menu | ✅ |
| Layout responsif | Diuji di 390px, 820px, 1440px | ✅ |
| Smooth navigation & scrolling | CSS `scroll-behavior` + `scroll-padding-top` | ✅ |

Fitur tambahan: statistik lingkungan bersumber (WMO, FAO, OECD, WWF, WHO),
tombol "Read related articles" yang menghubungkan isu ke artikel, animasi
reveal saat scroll, dan dukungan `prefers-reduced-motion`.

Rincian per section: [`docs/sitemap.md`](docs/sitemap.md).

## 5. Teknologi

- **HTML5** — struktur dan konten.
- **CSS3** — tampilan, layout, animasi (tanpa framework/preprocessor).
- **Vanilla JavaScript (ES6+, ES Modules)** — interaksi.
- **Google Fonts** — Fraunces & Inter (satu-satunya dependensi eksternal, D-02).

Tidak memakai framework JavaScript, build tool, npm, backend, database, maupun
`localStorage`/`sessionStorage`. Alasan lengkap:
[`docs/project-constraints.md`](docs/project-constraints.md).

## 6. Instalasi dan Menjalankan Project

Tidak ada dependensi yang perlu dipasang. Karena JavaScript memakai
**ES Modules**, halaman harus dibuka melalui **local server** — bukan klik
ganda `index.html` — sebab browser memblokir modul yang dimuat lewat `file://`.

**Opsi A — VS Code + Live Server**

1. Buka folder project di VS Code.
2. Pasang ekstensi **Live Server**.
3. Klik kanan `index.html` → **Open with Live Server**.

**Opsi B — Python**

```bash
# Jalankan dari folder root project
python -m http.server 8000
# Buka http://localhost:8000 di browser
```

Koneksi internet dibutuhkan untuk memuat font. Tanpa internet, website tetap
berjalan dengan font cadangan (Georgia & font sistem).

## 7. Struktur Folder

```
earthOra/
├── AGENTS.md                  # Aturan utama AI coding agent
├── CLAUDE.md                  # Instruksi Claude Code (mengimpor AGENTS.md)
├── README.md                  # Dokumen ini
├── index.html                 # Halaman website (satu halaman)
├── assets/
│   └── images/                # 19 foto WebP + favicon.svg
├── css/
│   ├── variables.css          # Design tokens (warna, font, spacing, ...)
│   ├── base.css               # Reset, typography dasar, focus
│   ├── layout.css             # Container, tema section, utilitas, reveal
│   ├── components.css         # Button, navbar, chip, card, modal, tabs, accordion
│   └── sections.css           # Style khusus setiap section
├── js/
│   ├── main.js                # Entry point
│   ├── data/
│   │   └── articles.js        # Data artikel
│   └── modules/
│       ├── navigation.js
│       ├── scroll-reveal.js
│       ├── issue-tabs.js
│       ├── articles.js
│       └── article-modal.js
├── docs/
│   ├── README.md              # Indeks dokumentasi
│   ├── architecture.md
│   ├── sitemap.md
│   ├── javascript-architecture.md
│   ├── roadmap.md
│   ├── project-constraints.md
│   ├── decisions.md
│   ├── testing.md             # Laporan pengujian & audit
│   └── code/                  # Dokumentasi per file JS (7 dokumen + indeks)
└── references/
    └── design/
        ├── reference-light.png
        ├── reference-dark.png
        └── DESIGN-BRIEF.md
```

## 8. Arsitektur

- **HTML** menyimpan struktur dan konten, termasuk atribut `data-*` sebagai
  "pegangan" untuk JavaScript.
- **CSS** mengatur tampilan; semua nilainya berasal dari design tokens di
  `css/variables.css`. Class `.section--light` / `.section--dark` mengatur
  variabel tema sehingga komponen otomatis menyesuaikan.
- **JavaScript** (`js/main.js`) memanggil modul fitur di `js/modules/`. Modul
  mengubah class/atribut HTML (misalnya `aria-expanded`, `hidden`), dan CSS yang
  menentukan tampilannya.
- **Data artikel** terpisah di `js/data/` agar data dan logika tidak bercampur.

Penjelasan lengkap dengan diagram: [`docs/architecture.md`](docs/architecture.md)
dan [`docs/javascript-architecture.md`](docs/javascript-architecture.md).

## 9. Konsep JavaScript yang Digunakan

| Konsep | Contoh di project | Pelajari di |
| --- | --- | --- |
| Variables & data types | `WORDS_PER_MINUTE`, `articleState` | [articles.md](docs/code/articles.md) |
| Arrays & objects | Data artikel | [articles-data.md](docs/code/articles-data.md) |
| Functions | Semua modul | [main.md](docs/code/main.md) |
| Conditional statements | Guard clause, `switch` | [issue-tabs.md](docs/code/issue-tabs.md) |
| Loops | `forEach`, `for...of` | [article-modal.md](docs/code/article-modal.md) |
| Array methods | `filter`, `map`, `find`, `join` | [articles.md](docs/code/articles.md) |
| DOM manipulation | Render card, isi modal, `classList` | [articles.md](docs/code/articles.md) |
| Event listeners & handling | Menu, tabs, pencarian, modal | [navigation.md](docs/code/navigation.md) |
| Event delegation | Link menu, card artikel | [navigation.md](docs/code/navigation.md) |
| ES6 syntax | Template literal, arrow function, destructuring | [article-modal.md](docs/code/article-modal.md) |
| ES Modules | `import`/`export` antar-file | [main.md](docs/code/main.md) |
| Browser API | `IntersectionObserver`, `<dialog>`, `matchMedia`, `inert` | [scroll-reveal.md](docs/code/scroll-reveal.md) |

## 10. Navigasi Dokumentasi

| Ingin memahami… | Baca |
| --- | --- |
| Semua dokumen | [`docs/README.md`](docs/README.md) |
| **Mulai belajar kode** | [`docs/code/README.md`](docs/code/README.md) (jalur belajar) |
| Arah desain & design system | [`references/design/DESIGN-BRIEF.md`](references/design/DESIGN-BRIEF.md) |
| Isi setiap section | [`docs/sitemap.md`](docs/sitemap.md) |
| Cara kerja JavaScript | [`docs/javascript-architecture.md`](docs/javascript-architecture.md) |
| Keputusan & alasannya | [`docs/decisions.md`](docs/decisions.md) |
| Hasil pengujian | [`docs/testing.md`](docs/testing.md) |
| Aturan untuk AI agent | [`AGENTS.md`](AGENTS.md) |

## 11. Roadmap

| Tahap | Nama | Status |
| --- | --- | --- |
| 1 | Project Foundation | ✅ Selesai |
| 2 | Design System | ✅ Selesai |
| 3 | Homepage Development | ✅ Selesai |
| 4 | Feature Development | ✅ Selesai |
| 5 | Responsive Optimization | ✅ Selesai |
| 6 | Code Documentation | ✅ Selesai |
| 7 | Testing and Quality Audit | ✅ Selesai (beberapa uji perlu developer) |

**Fitur masa depan** (setelah ada backend & database): Eco Challenge, Progress
Tracker, User Activity History, Persistent Eco Quiz Scores, User Accounts,
Database-backed Environmental Impact Tracking.

Detail: [`docs/roadmap.md`](docs/roadmap.md).

## 12. Credits dan Sumber Aset

### Fotografi

Semua foto dari [Unsplash](https://unsplash.com/) di bawah
[Unsplash License](https://unsplash.com/license). Foto di-crop dan dikonversi
ke WebP untuk website ini.

| File | Fotografer | Sumber |
| --- | --- | --- |
| `hero-forest.webp` | shayd johnson | [Unsplash](https://unsplash.com/photos/aerial-view-of-tall-trees-3SYi9YfTXdU) |
| `mission-seedling.webp` | Noah Buscher | [Unsplash](https://unsplash.com/photos/hands-holding-small-plant-seedling-in-soil-x8ZStukS2PM) |
| `issue-climate.webp` | Agustín Lautaro | [Unsplash](https://unsplash.com/photos/ice-cliff-near-on-body-of-water-SH_oYiwg224) |
| `issue-deforestation.webp` | roya ann miller | [Unsplash](https://unsplash.com/photos/tree-stump-in-clear-cut-forest-BkTsP32Dfnc) |
| `issue-ocean.webp` | Dustan Woodhouse | [Unsplash](https://unsplash.com/photos/RUqoVelx59I) |
| `issue-biodiversity.webp` | Aaron Burden | [Unsplash](https://unsplash.com/photos/shallow-focus-photography-of-bee-on-flower-6csuZQ9oZcI) |
| `issue-air.webp` | Chris LeBoutillier | [Unsplash](https://unsplash.com/photos/TUJud0AWAPI) |
| `impact-fern.webp` | Nima Saffari | [Unsplash](https://unsplash.com/photos/a-forest-filled-with-lots-of-green-plants-PfeZ3ii77es) |
| `action-fern.webp` | Kendal | [Unsplash](https://unsplash.com/photos/green-ferns-on-a-black-background-hnysCJrPpkc) |
| `join-leaves.webp` | Suri Huang | [Unsplash](https://unsplash.com/photos/green-leaves-with-black-background-xk1Vf9vPT3E) |
| `article-iceberg.webp` | Danting Zhu | [Unsplash](https://unsplash.com/photos/ice-berg-on-body-of-water-TFSu8udP5dw) |
| `article-solar.webp` | Nuno Marques | [Unsplash](https://unsplash.com/photos/0GbrjL3vZF4) |
| `article-forest.webp` | Michail Dementiev | [Unsplash](https://unsplash.com/photos/green-trees-on-mountain-during-daytime-E0LpPXeHGAM) |
| `article-planting.webp` | Jonathan Kemper | [Unsplash](https://unsplash.com/photos/gloved-hands-planting-seedling-in-soil-CbZh3kaPxrE) |
| `article-beach-litter.webp` | Brian Yurasits | [Unsplash](https://unsplash.com/photos/0G2jF-c704s) |
| `article-turtle.webp` | Wexor Tmg | [Unsplash](https://unsplash.com/photos/L-2p8fapOA8) |
| `article-city-haze.webp` | Kristen Morith | [Unsplash](https://unsplash.com/photos/IWpd8KixceA) |
| `article-bamboo-jar.webp` | EcoPanda | [Unsplash](https://unsplash.com/photos/9lPvAl4MWSg) |
| `article-cleanup.webp` | Vitaly Gariev | [Unsplash](https://unsplash.com/photos/volunteers-cleaning-a-park-with-blue-trash-bags-U20gjfPjtuI) |

`favicon.svg` dibuat khusus untuk project ini.

### Data & Statistik

Semua angka dikutip apa adanya dari publikasi resmi (diverifikasi 28 November 2026):

- WMO — [2024 warmest year on record at about 1.55°C](https://wmo.int/news/media-centre/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level) (2025)
- FAO — [Global Forest Resources Assessment 2025](https://www.fao.org/newsroom/detail/global-deforestation-slows--but-forests-remain-under-pressure--fao-report-shows/en)
- OECD — [Global Plastics Outlook](https://www.oecd.org/en/about/news/press-releases/2022/02/plastic-pollution-is-growing-relentlessly-as-waste-management-and-recycling-fall-short.html) (2022)
- WWF — [Living Planet Report 2024](https://www.worldwildlife.org/publications/2024-living-planet-report)
- IPBES — [Global Assessment media release](https://www.ipbes.net/news/Media-Release-Global-Assessment) (2019)
- WHO — [Ambient (outdoor) air pollution fact sheet](https://www.who.int/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health) (2024)
- UNEP — [10 ways you can help fight the climate crisis](https://www.unep.org/news-and-stories/story/10-ways-you-can-help-fight-climate-crisis)

### Font

- [Fraunces](https://fonts.google.com/specimen/Fraunces) dan
  [Inter](https://fonts.google.com/specimen/Inter) — SIL Open Font License, via Google Fonts.

### Referensi Desain

Dua gambar di `references/design/` dipakai hanya sebagai inspirasi internal dan
tidak ditampilkan di website.

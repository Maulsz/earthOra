# EARTHORA — Design Brief

> Status: **Final v2 — "Contemporary Nature Journal"** (29 November 2026).
> Menggantikan arah desain v1 ("Nature Editorial + Dark Botanical") secara
> menyeluruh. Semua token di dokumen ini sudah diimplementasikan di
> `css/variables.css`. File ini dan `css/variables.css` **wajib selalu sinkron**:
> ubah keduanya bersamaan.
>
> Dokumen ini adalah satu-satunya acuan desain EARTHORA. Tidak ada gambar
> referensi eksternal; gambar referensi v1 sudah dihapus atas instruksi
> developer (lihat `docs/decisions.md` D-16).

---

## Daftar Isi

1. [Design Philosophy](#1-design-philosophy)
2. [Visual Identity](#2-visual-identity)
3. [Color Palette](#3-color-palette)
4. [Typography System](#4-typography-system)
5. [Spacing System](#5-spacing-system)
6. [Layout System](#6-layout-system)
7. [Components](#7-components)
8. [Navigation](#8-navigation)
9. [Image Treatment](#9-image-treatment)
10. [Animation Principles](#10-animation-principles)
11. [Responsive Guidelines](#11-responsive-guidelines)
12. [Accessibility](#12-accessibility)
13. [Design Treatment per Section](#13-design-treatment-per-section)
14. [Prinsip Anti-AI-Slop](#14-prinsip-anti-ai-slop)

---

## 1. Design Philosophy

**Contemporary Nature Journal** — EARTHORA dirancang seperti **jurnal alam
digital** yang disusun oleh editor modern: perpaduan antara platform
lingkungan masa kini, storytelling editorial, dan catatan lapangan
(*field notes*).

Tiga gagasan yang mengarahkan setiap keputusan:

1. **Halaman adalah jurnal, bukan landing page.** Konten disusun sebagai bab
   bernomor (01–06) dengan daftar isi di sampul (Hero). Pengunjung "membaca"
   EARTHORA, bukan sekadar menggulir promosi.
2. **Fakta diberi anotasi.** Foto punya caption bernomor ("Fig. 01"), setiap
   angka punya sumber, dan label kecil memakai font mono seperti catatan
   peneliti. Tipografi mono adalah tanda tangan visual EARTHORA.
3. **Tenang dan terang sebagai dasar.** Latar kertas hangat adalah identitas
   utama. Hijau tua hanya muncul ketika cerita membutuhkan suasana berbeda —
   bukan sebagai pola selang-seling.

Kualitas yang dikejar: modern dan profesional, natural tetapi tidak kuno,
bersih dengan hierarki kuat, mudah dibaca, dan **jelas dirancang dengan
sengaja**.

---

## 2. Visual Identity

| Elemen identitas | Wujud | Alasan |
| --- | --- | --- |
| Wordmark | "EARTHORA" — Bricolage Grotesque 700, tracking 0.06em | Tegas dan modern; tracking lebar memberi kesan "nama terbitan" |
| Tanda logo | Lingkaran hijau, garis gelombang (tanah/air), matahari ochre | Sederhana, bekerja di 16px (favicon) maupun 28px (header) |
| Penanda bab | `01  OUR MISSION ————` (mono, uppercase, garis tipis) | Struktur jurnal; garis berfungsi sebagai pembatas bab |
| Caption foto | `Fig. 01  Evergreen canopy seen from above…` (mono) | Foto diperlakukan sebagai dokumentasi, bukan hiasan |
| Data | Angka besar Bricolage + topik mono ochre + sumber mono | Tipografi menjadi elemen visual utama di section data |
| Garis tipis (hairline) | 1px, transparan | Mengganti card/kotak sebagai pemisah konten |

Sudut **hampir tegas** (2px pada foto, 6px pada kontrol) dipilih agar desain
terasa editorial dan tidak "membulat semua" seperti template.

---

## 3. Color Palette

Semua nilai sama persis dengan `css/variables.css`. Kontras dihitung dengan
rumus WCAG 2.x (lihat bagian 12 dan `docs/testing.md`).

### 3.1 Warna inti

| Token | HEX | Nama | Peran |
| --- | --- | --- | --- |
| `--color-paper` | `#F4F1EA` | Paper | **Latar utama** — kertas hangat (warm off-white) |
| `--color-stone` | `#E9E4D8` | Stone | Placeholder foto, hover tombol close modal |
| `--color-sage-100` | `#E2E7DA` | Sage Mist | Latar section Issues (satu-satunya section sage) |
| `--color-sage-300` | `#AFBEA7` | Sage | Latar seleksi teks |
| `--color-forest-700` | `#1F4A35` | Forest | **Identitas utama**: tombol primary, link, garis aktif, logo |
| `--color-forest-800` | `#173A29` | Deep Forest | Latar section hijau (Impact, Join) & menu mobile |
| `--color-forest-900` | `#11291D` | Night Forest | Footer, hover tombol primary |
| `--color-bark` | `#7A5A3F` | Bark | Netral tanah: nomor bab, nomor "Fig.", label anotasi di latar terang |
| `--color-ochre` | `#D9A648` | Ochre | **Aksen — hanya di latar hijau**: nomor bab, topik statistik, focus ring, hover |

### 3.2 Warna teks

| Token | HEX | Dipakai di |
| --- | --- | --- |
| `--color-ink` | `#17201A` | Teks utama di latar terang |
| `--color-ink-muted` | `#525A53` | Teks sekunder di latar terang |
| `--color-on-forest` | `#F2EFE6` | Teks utama di latar hijau |
| `--color-on-forest-muted` | `#B5C2B0` | Teks sekunder di latar hijau |

### 3.3 Warna transparan

| Token | Nilai | Dipakai di |
| --- | --- | --- |
| `--color-line` | `rgba(23, 32, 26, 0.14)` | Garis tipis pemisah di latar terang |
| `--color-line-strong` | `rgba(23, 32, 26, 0.5)` | Border input & tombol secondary, garis tab |
| `--color-line-on-forest` | `rgba(242, 239, 230, 0.18)` | Garis tipis di latar hijau |
| `--color-line-on-forest-strong` | `rgba(242, 239, 230, 0.5)` | Border tombol secondary & garis statistik di latar hijau |
| `--color-hover` / `--color-hover-on-forest` | `rgba(…, 0.05)` / `rgba(…, 0.08)` | Latar hover tombol secondary & indikator accordion |
| `--color-backdrop` | `rgba(17, 41, 29, 0.72)` | Backdrop modal |
| `--color-scrim` | `rgba(17, 41, 29, 0.4)` | Lapisan redup di bawah menu dropdown mobile |
| `--color-scrollbar-thumb` | `rgba(31, 74, 53, 0.6)` | Thumb scrollbar halaman & modal (kontras 3.18:1 di Paper) |

### 3.4 Aturan warna

- Latar terang (Paper) adalah default. **Sage** dipakai satu kali (Issues)
  sebagai "halaman sisipan". **Deep green** dipakai hanya untuk Impact dan
  Join + footer — dua bagian yang memang butuh suasana berbeda (bukti data
  dan ajakan penutup).
- **Ochre tidak pernah dipakai di latar terang.** Di latar terang, peran
  anotasi diambil oleh Bark.
- Tidak ada gradient. Tidak ada warna status (error/sukses) karena v1 tidak
  punya formulir.
- Warna hanya ditulis di `css/variables.css` (pengecualian: `favicon.svg`,
  yang tidak bisa membaca CSS variable, dan meta `theme-color` di HTML).

---

## 4. Typography System

### 4.1 Font (Google Fonts, `display=swap`) — keputusan D-02

| Peran | Font | Berat dimuat | Alasan |
| --- | --- | --- | --- |
| Display / heading | **Bricolage Grotesque** (variable, `opsz`) | 500–700 | Sans-serif modern yang berkarakter; optical sizing membuat judul besar tetap rapat dan tegas. Memberi identitas tanpa dekorasi. |
| Body & UI | **Instrument Sans** (variable) | 400–600 | Grotesk kontemporer yang sangat terbaca di 16–17px, sedikit lebih ramping dari Inter sehingga paragraf terasa editorial. |
| Anotasi | **IBM Plex Mono** | 400, 500 | Nomor bab, caption, meta artikel, sumber data. Memberi nuansa catatan lapangan. Dipakai **hanya** untuk teks pendek. |

Fallback:

```
--font-display: "Bricolage Grotesque", "Instrument Sans", system-ui, sans-serif;
--font-body: "Instrument Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
--font-mono: "IBM Plex Mono", ui-monospace, "Cascadia Mono", Consolas, monospace;
```

### 4.2 Skala ukuran (fluid dengan `clamp()`)

| Token | Mobile → Desktop | Font | Berat | Pemakaian |
| --- | --- | --- | --- | --- |
| `--text-display` | 44 → 104px | Display | 600 | `h1` Hero, judul Join |
| `--text-h2` | 32 → 56px | Display | 600 | Judul section, link menu mobile |
| `--text-h3` | 22 → 30px | Display | 600 | Judul panel isu, judul aksi, judul modal, card utama |
| `--text-h4` | 18 → 20px | Display/Body | 600 | Judul card, label tab, pilar, tautan organisasi |
| `--text-lead` | 18 → 21px | Body | 400 | Paragraf pembuka |
| `--text-body` | 16 → 17px | Body | 400 | Paragraf |
| `--text-small` | 14px | Body | 400–600 | UI kecil, catatan |
| `--text-caption` | 13px | Mono | 400 | Caption foto, sumber statistik, status hasil, footer bawah |
| `--text-label` | 12px | Mono | 500, uppercase | Penanda bab, meta artikel, topik statistik |
| `--text-stat` | 48 → 72px | Display | 600 | Angka statistik |
| `--text-stat-feature` | 72 → 152px | Display | 600 | Angka statistik utama (1.55°C) |

### 4.3 Token pendukung

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--weight-regular/medium/semibold/bold` | 400 / 500 / 600 / 700 | Berat font — dipakai terukur |
| `--leading-display` | 0.98 | Judul display |
| `--leading-heading` | 1.1 | Judul section |
| `--leading-snug` | 1.3 | Judul kecil, label |
| `--leading-body` | 1.6 | Paragraf |
| `--tracking-display` | −0.035em | Judul display & angka |
| `--tracking-heading` | −0.02em | Judul section |
| `--tracking-label` | 0.08em | Label mono uppercase |

### 4.4 Aturan

- Hierarki dibangun lewat **ukuran dan font**, bukan banyak warna.
- Hanya `h1` Hero, judul Join, dan angka statistik utama yang memakai ukuran
  display. Judul section lain memakai `--text-h2` (maks. 56px).
- Paragraf maksimal ±65 karakter per baris.
- Mono hanya untuk teks pendek (label, caption, sumber). Tidak untuk paragraf.
- `text-wrap: balance` untuk judul, `pretty` untuk paragraf (dan untuk judul
  di kolom sempit seperti Take Action).

---

## 5. Spacing System

Basis 4px.

| Token | Nilai | | Token | Nilai |
| --- | --- | --- | --- | --- |
| `--space-1` | 4px | | `--space-10` | 40px |
| `--space-2` | 8px | | `--space-12` | 48px |
| `--space-3` | 12px | | `--space-16` | 64px |
| `--space-4` | 16px | | `--space-20` | 80px |
| `--space-5` | 20px | | `--space-24` | 96px |
| `--space-6` | 24px | | | |
| `--space-8` | 32px | | | |

- Jarak vertikal section: `--section-space: clamp(72px → 136px)`.
- Penanda bab → konten: `--space-10`. Kepala section → konten: `--space-12`
  (mobile) / `--space-16` (desktop).
- Whitespace adalah elemen komposisi: ruang kosong di kanan atas Mission dan
  kolom ke-8 kepala section **disengaja**.

---

## 6. Layout System

### 6.1 Container

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--container` | 1216px | Lebar konten maksimum semua section |
| `--container-narrow` | 672px | Cadangan untuk teks panjang |
| `--gutter` | `clamp(16px, 4vw, 48px)` | Jarak kiri-kanan layar |
| `--header-height` | 72px | Tinggi navbar & `scroll-padding-top` |

Satu-satunya elemen full-bleed adalah band foto pakis di Impact.

### 6.2 Grid editorial — class `.grid` (`css/layout.css`)

| Lebar | Kolom | Gap |
| --- | --- | --- |
| < 768px | 4 | `--grid-gap` (16 → 32px) |
| 768–1023px | 8 | `--grid-gap` |
| ≥ 1024px | 12 | `--grid-gap` |

Setiap anak grid default memenuhi seluruh lebar; tiap section menentukan
kolomnya sendiri di `css/sections.css`. Dengan satu grid yang sama, komposisi
setiap section berbeda tetapi tetap sejajar satu sama lain.

### 6.3 Pola komposisi yang dipakai

| Pola | Di mana |
| --- | --- |
| Judul penuh lebar + kolom pengantar sempit + foto lebar | Hero |
| Foto potret kiri + esai "turun" ke kanan bawah + tiga kolom | Mission |
| Pembatas tab horizontal + foto 5/12 + teks 6/12 | Issues |
| Foto full-bleed + ledger data asimetris (5 | 3 | 3) | Impact |
| Pengantar sticky kiri + daftar accordion kanan | Take Action |
| Grid artikel dengan satu "cerita utama" 2×2 | Learn |
| Judul display + foto menyatu latar + daftar tautan 3 kolom | Join |

Kepala section split (judul 7/12, lead 4/12) dipakai berulang di Issues,
Impact, dan Learn sebagai **elemen sistem** yang mudah dikenali; isi di
bawahnya selalu berbeda.

---

## 7. Components

### 7.1 Button (`.button`)

Tinggi minimal 48px (44px untuk `--small`), radius `--radius-sm` (6px),
font 600, transisi warna 160ms. Ikon panah bergeser 4px saat hover.

| Varian | Latar | Teks | Pemakaian |
| --- | --- | --- | --- |
| `--primary` | Forest 700 → hover Forest 900 | Paper | Aksi utama di latar terang |
| `--secondary` | Transparan, border `--section-line-strong` | Warna teks tema | Aksi pendamping (terang & hijau) |
| `--inverse` | On Forest → hover Ochre | Forest 800/900 | Aksi utama di latar hijau |
| `--link` | Tanpa latar, garis bawah | `--section-accent` | "Read related articles" |
| `--small` | — | — | CTA navbar |

### 7.2 Komponen lain

| Komponen | Ringkasan desain |
| --- | --- |
| **Penanda bab** `.section-label` | Mono 12px uppercase, nomor berwarna `--section-index`, garis tipis memanjang ke kanan |
| **Figure** `.figure` | Foto radius 2px, latar Stone saat memuat, caption mono 13px dengan nomor "Fig." |
| **Search field** | Tinggi 48px, border `--section-line-strong`, radius 6px, ikon kaca pembesar, focus border Forest |
| **Chip filter** | Tinggi 44px, border tipis, radius 6px; aktif (`aria-pressed="true"`) = latar Forest |
| **Article card** | Foto 4:3 → meta mono → judul Bricolage → ringkasan 3 baris. Tanpa border & bayangan. Hover: foto `scale(1.03)` + judul bergaris bawah. Fokus keyboard digambar di seluruh card |
| **Modal artikel** | Latar Paper, radius 10px, satu-satunya elemen ber-shadow (`--shadow-modal`); paragraf pertama sebagai *standfirst* ukuran lead; sumber dengan label mono Bark |
| **Accordion aksi** | `<details>` dengan garis tipis antar-item, nomor mono, judul h3, indikator 44px (+ berubah menjadi − saat terbuka). Buka/tutup dianimasikan halus lewat tinggi `::details-content` (400ms, ease-in-out); tips memudar masuk dari atas 6px |
| **Tabs isu** | "Pembatas halaman": garis tipis di atas setiap tab, garis Forest 4px untuk tab aktif (pseudo-element, tanpa layout shift) |
| **Scrollbar** | Halaman & modal: `scrollbar-width: thin`, thumb hijau transparan di atas track Paper (`scrollbar-color`). Cadangan `::-webkit-scrollbar` (10px, thumb radius 6px, hover Forest 700) hanya untuk browser tanpa `scrollbar-color`. Daftar tab isu di mobile tetap tanpa scrollbar (`scrollbar-width: none`) |
| **Daftar organisasi** `.org-list` | Tautan besar dengan ikon panah serong (↗) yang menandai situs luar |
| **Catatan metode** `.method-note` | "How we work" di Mission: catatan pinggir dengan garis Forest 2px di kiri (bukan card), judul mono Bark, tiga poin bernomor 01–03 lewat CSS counter |
| **Skala pemanasan** `.warming-scale` | Grafik CSS murni di statistik iklim: sumbu 1.0–2.0°C, titik ochre 2024 (1.55°C), pita sage pemanasan jangka panjang (1.34–1.41°C), garis batas Paris 1.5°C (penuh) dan 2.0°C (putus-putus). Visual `aria-hidden`; datanya dibacakan lewat daftar keterangan berupa teks, plus sumber |

### 7.3 Border, radius, shadow

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--border-hairline` | 1px | Semua garis pemisah |
| `--border-strong` | 2px | Focus ring, garis bawah link aktif navbar |
| `--radius-xs` | 2px | Foto |
| `--radius-sm` | 6px | Tombol, input, chip, indikator accordion |
| `--radius-md` | 10px | Modal |
| `--shadow-modal` | `0 24px 64px rgba(17, 41, 29, 0.24)` | **Hanya** modal (lapisan yang benar-benar melayang) |

Navbar tidak memakai bayangan; saat halaman di-scroll muncul garis tipis.

---

## 8. Navigation

- **Header sticky** 72px, latar Paper. Class `is-scrolled` (dari
  `navigation.js`) menampilkan garis tipis di bawah header.
- **Desktop (≥ 1024px):** logo kiri; link Mission, Issues, Impact, Learn
  (Instrument Sans 15px, Ink Muted); tombol primary "Take Action".
  - Hover → Ink. **Aktif** (`.is-active` + `aria-current`) → Ink dengan garis
    Forest 2px yang tumbuh dari kiri.
- **Mobile & tablet (< 1024px):** tombol hamburger — tiga garis 22px
  bertumpuk tanpa teks (area sentuh 44×44px; label "Menu"/"Close" hanya untuk
  screen reader). Saat dibuka, garis atas & bawah berputar menjadi × dan garis
  tengah menghilang.
- **Dropdown:** panel Paper turun tepat di bawah header (dibuka dari atas ke
  bawah dengan `clip-path`, 400ms) di atas lapisan redup `--color-scrim`.
  Link memakai `--text-h3` dengan nomor bab Bark dan garis tipis antar-item —
  menu terasa seperti daftar isi. CTA primary selebar panel. Klik di area
  redup, klik link, atau `Escape` menutup menu. Hanya warna lapisan redup yang
  memudar; panel tetap solid selama animasi.
- **Focus:** outline 2px Forest (terang) / Ochre (hijau), offset 3px.
- **Daftar isi Hero** (`.hero-contents`) adalah navigasi kedua yang
  memperkenalkan nomor bab 01–06.
- Scroll halus & offset navbar ditangani CSS (`scroll-behavior`,
  `scroll-padding-top`).

---

## 9. Image Treatment

| Foto | Rasio tampil | Perlakuan |
| --- | --- | --- |
| `hero-forest` (potret) | 4:3 → 3:2 → 16:9 (desktop) | Crop lebar dari foto potret; `object-position: center 40%`; caption Fig. 01 |
| `mission-seedling` | 4:3 → 4:5 | Potret di kiri; caption Fig. 02 |
| `issue-*` | 3:2 → 4:5 | Satu foto per panel isu |
| `impact-fern` | Band full-bleed 192–416px | Dekoratif (`alt=""`), jeda visual sebelum data |
| `action-fern` | 16:10, desktop saja (D-12) | Caption Fig. 03 |
| `join-leaves` | 4:3 → 3:4 | Latar hitam dipadukan dengan `mix-blend-mode: lighten` (D-13) |
| `article-*` | 4:3; card utama mengisi tinggi 2 baris | `object-fit: cover`, zoom 1.03 saat hover |

Aturan:

- Semua foto `object-fit: cover`, radius 2px, tanpa bayangan, tanpa filter,
  tanpa overlay gradient.
- Tidak ada teks di atas foto (menghindari masalah kontras).
- Visualisasi data dibuat dengan HTML + CSS (tanpa library chart) dan hanya
  dengan angka yang bersumber.
- Setiap `<img>` punya `alt` bermakna (atau `alt=""` bila dekoratif),
  `width`/`height`, dan `loading="lazy"` di bawah layar pertama.
- Caption menambah konteks (bukan mengulang `alt`).
- Aset tetap 19 foto WebP dari Unsplash; tidak ada foto baru.

---

## 10. Animation Principles

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--duration-fast` | 160ms | Hover, warna |
| `--duration-base` | 280ms | Ikon hamburger, modal, tab aktif |
| `--duration-medium` | 400ms | Dropdown menu, buka/tutup accordion |
| `--duration-slow` | 640ms | Reveal saat scroll, masuknya Hero |
| `--ease-out` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Transisi umum |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Perubahan tinggi accordion & indikator + / − (mulai dan berhenti sama lembutnya) |

- Animasi menjelaskan perubahan (menu terbuka, tab berganti, konten masuk).
- **Link & garis bawah:** semua `<a>` mentransisikan `color` dan
  `text-decoration-color` (280ms). Pola hover garis bawah: garis selalu ada
  tetapi transparan, lalu memudar ke `currentColor` — dipakai di footer,
  daftar isi Hero, judul card, dan link sumber. Tidak ada underline yang
  muncul mendadak.
- **Tombol:** saat ditekan (`:active`) bergeser 1px ke bawah sebagai umpan
  balik sentuhan.
- Reveal: fade + geser **16px**, satu kali per elemen. Elemen yang menjadi
  target `scrollIntoView()` (judul Learn) **tidak** diberi `data-reveal`
  agar posisi scroll tidak meleset.
- Umumnya hanya `opacity`, `transform`, dan `clip-path` yang dianimasikan.
  Pengecualian yang disengaja: tinggi isi accordion (`height: 0 → auto` lewat
  `interpolate-size`), karena isi di bawahnya memang harus ikut bergeser.
  Browser yang belum mendukungnya membuka accordion secara instan.
- `prefers-reduced-motion: reduce` mematikan reveal, animasi Hero, dan smooth
  scroll.
- Tidak ada parallax, animasi berulang, atau count-up angka (D-10).

---

## 11. Responsive Guidelines

Mobile-first dengan `min-width`:

| Nama | Min-width | Perubahan utama |
| --- | --- | --- |
| base | 0 | Satu kolom; hamburger + dropdown; tabs digeser horizontal (menembus gutter); daftar isi sebagai list |
| `md` | 768px | Grid 8 kolom; daftar isi 3 kolom; foto Mission 3:2; pilar 3 kolom; panel isu 2 kolom; statistik 2 kolom; artikel 2 kolom |
| `lg` | 1024px | Grid 12 kolom; navbar desktop; komposisi Hero/Mission (foto + esai berdampingan)/Issues/Take Action/Join final; artikel 3 kolom + card utama |
| `xl` | 1280px | Daftar isi 6 kolom; ledger statistik 5 \| 3 \| 3; toolbar Learn berdampingan |

Aturan:

- Komposisi **berubah**, bukan sekadar mengecil (contoh: foto Take Action
  disembunyikan di mobile, statistik ledger baru muncul di 1280px karena
  kolom 3/12 terlalu sempit di 1024px).
- Target sentuh minimal 44px untuk kontrol utama.
- Tidak boleh ada overflow horizontal di 320–1920px (diuji otomatis).
- CSS custom properties tidak bisa dipakai di `@media`, jadi nilai breakpoint
  ditulis langsung dan dicatat di tabel ini.

---

## 12. Accessibility

Kontras (WCAG 2.x, dihitung):

| Pasangan | Rasio |
| --- | --- |
| Ink di Paper | 14.80 |
| Ink Muted di Paper | 6.32 |
| Forest 700 di Paper | 8.91 |
| Bark di Paper | 5.54 |
| Ink Muted di Sage 100 | 5.66 |
| Forest 700 di Sage 100 | 7.98 |
| Bark di Sage 100 | 4.96 |
| Paper di Forest 700 (tombol primary) | 8.91 |
| On Forest di Forest 800 | 10.91 |
| On Forest Muted di Forest 800 | 6.76 |
| Ochre di Forest 800 | 5.68 |
| On Forest Muted di Forest 900 (footer) | 8.32 |
| Forest 800 di On Forest (tombol inverse) | 10.91 |
| Forest 900 di Ochre (hover inverse) | 6.99 |
| Garis input/tab (`--color-line-strong`) — non-teks | ≥ 3.06 |

Aturan lain: `scrollbar-gutter: stable` pada `<html>` agar halaman tidak
bergeser saat menu/modal mengunci scroll; satu `h1`, heading berurutan, skip link, focus terlihat di semua
tema (`--focus-color` per tema), atribut ARIA hanya bila perlu (tabs, menu,
`aria-pressed`, `aria-live`), status aktif ditandai atribut ARIA yang juga
dipakai CSS sebagai selector.

---

## 13. Design Treatment per Section

Detail konten: `docs/sitemap.md`.

| Section | Tema | Treatment |
| --- | --- | --- |
| **Hero** (sampul) | Paper | Kicker mono Bark; `h1` 104px dua baris penuh lebar; kolom 4/12 berisi lead, tombol primary + secondary, catatan sumber; foto hutan 16:9 di 8/12 dengan caption Fig. 01; daftar isi "In this journal" 01–06 |
| **01 Our Mission** | Paper | Foto potret 5/12 kiri; kolom kanan setinggi foto: judul + intro di atas, catatan "How we work" (standar editorial EARTHORA) di dasar kolom sejajar dasar foto; tiga pilar sebagai kolom bergaris, bukan card |
| **02 Environmental Issues** | Sage | Kepala split; tab sebagai pembatas halaman bernomor; panel: foto 4:5 + paragraf pembuka besar + "Why it matters" sebagai daftar bergaris + link artikel terkait |
| **03 Environmental Impact** | Deep Forest | Kepala split; band foto pakis full-bleed; ledger data: 1.55°C raksasa (5 kolom, dua baris) diikuti skala pemanasan bersumber + empat statistik 2×2; topik mono ochre; sumber mono |
| **04 Take Action** | Paper | Judul, lead, dan foto pakis (Fig. 03) sticky di kiri; accordion lima aksi di kanan |
| **05 Learn & Discover** | Paper | Kepala split; toolbar search + chip dengan garis bawah; status mono; grid artikel dengan card pertama sebagai cerita utama 2×2 |
| **06 Join the Movement** | Deep Forest | Judul display; tombol inverse + secondary; foto daun menyatu latar (lighten); tiga tautan organisasi dengan ↗ |
| **Footer** | Night Forest | Satu tingkat lebih gelap dari Join; logo, tagline, dua kolom tautan berlabel mono ochre (hover: teks & garis bawah memudar ke ochre), baris bawah mono dengan link "Back to top ↑" |

Ritme tema: **Paper · Paper · Sage · Forest · Paper · Paper · Forest · Night**
— tidak selang-seling otomatis; hijau hanya di bab bukti dan bab penutup.

---

## 14. Prinsip Anti-AI-Slop

Yang **tidak** dipakai, beserta penggantinya:

| Dihindari | Pengganti di EARTHORA |
| --- | --- |
| Gradient dekoratif | Warna solid; tidak ada gradient sama sekali |
| Glassmorphism, blur | Tidak ada |
| Floating card, bento grid | Garis tipis + grid editorial |
| Badge / pill label di setiap section | Penanda bab mono tanpa latar |
| Rounded corner di semua elemen | 2px foto, 6px kontrol, 10px modal |
| Shadow di mana-mana | Satu shadow: modal |
| Ikon dekoratif | Ikon hanya untuk aksi: menu, close, panah, search, tautan luar |
| Heading superbesar di setiap section | Ukuran display hanya di Hero, Join, dan satu angka statistik |
| Animasi scroll berlebihan | Satu jenis reveal 16px, sekali, menghormati reduced motion |
| Layout simetris berulang | Tujuh pola komposisi berbeda di atas satu grid |
| Elemen pengisi ruang kosong | Ruang kosong hanya diisi konten yang menambah pemahaman (contoh: skala pemanasan, standar editorial). Jika tidak ada konten bermakna, whitespace dibiarkan |
| Statistik tanpa sumber | Setiap angka: lembaga, tahun, tautan |

**Uji sebelum menambah elemen:** "Fungsi apa yang hilang jika elemen ini
dihapus?" Jika jawabannya "tidak ada", jangan tambahkan.

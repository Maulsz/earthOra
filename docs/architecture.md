# Arsitektur Project

Dokumen ini menjelaskan bagaimana EARTHORA disusun dan bagaimana HTML, CSS, dan
JavaScript saling terhubung. Untuk detail JavaScript, lihat
`docs/javascript-architecture.md`.

> Status: **Diimplementasikan (v1)** — 28 November 2026.

---

## 1. Gambaran Umum

EARTHORA adalah **website statis** — semua file dikirim apa adanya ke browser,
tanpa server aplikasi, tanpa database, dan tanpa proses build.

```
             ┌──────────────────────────────┐
             │          index.html          │  STRUKTUR & KONTEN
             │  (section, teks, gambar,     │  "Apa yang ada di halaman"
             │   atribut data-*)            │
             └──────┬───────────────┬───────┘
                    │ <link>        │ <script type="module">
                    ▼               ▼
        ┌───────────────────┐   ┌──────────────────────────┐
        │      css/*.css    │   │       js/main.js         │
        │  TAMPILAN         │   │  PERILAKU                │
        │  "Bagaimana       │   │  "Apa yang terjadi saat  │
        │   terlihat"       │   │   pengguna berinteraksi" │
        └───────────────────┘   └──────────┬───────────────┘
                 ▲                         │ import
                 │                         ▼
                 │              ┌──────────────────────────┐
                 │              │ js/modules/*.js          │
                 └──────────────│ menambah/menghapus class │
                  class is-*,   │ & atribut pada HTML      │
                  atribut ARIA  └──────────┬───────────────┘
                                           │ import
                                           ▼
                                ┌──────────────────────────┐
                                │ js/data/articles.js      │
                                │ DATA KONTEN              │
                                └──────────────────────────┘
```

**Pembagian peran:**

| Lapisan     | Bertanggung jawab atas                               | Tidak boleh                                  |
| ----------- | ---------------------------------------------------- | -------------------------------------------- |
| HTML        | Struktur, konten, makna (semantik), aksesibilitas    | Menulis style inline atau `onclick`          |
| CSS         | Warna, typography, layout, animasi, state visual     | Menyembunyikan konten penting tanpa alasan   |
| JavaScript  | Interaksi, render artikel, mengubah state            | Menulis style langsung (`element.style.*`) kecuali nilai dinamis |

**Jembatan antar-lapisan:**

- JS → HTML: memilih elemen lewat atribut `data-*`.
- JS → CSS: menambah/menghapus class `is-*` atau atribut (`aria-expanded`,
  `hidden`); CSS yang menentukan tampilannya.
- CSS ↔ design system: semua nilai berasal dari custom properties di
  `css/variables.css`.

---

## 2. Struktur Folder

```
earthOra/
├── AGENTS.md / CLAUDE.md      # Aturan AI agent
├── README.md                  # Pintu masuk dokumentasi
├── index.html                 # Satu-satunya halaman website
├── assets/images/             # 19 foto WebP + favicon.svg
├── css/                       # variables, base, layout, components, sections
├── js/
│   ├── main.js                # Entry point
│   ├── data/articles.js       # Data artikel
│   └── modules/               # 5 modul fitur
├── docs/                      # Dokumentasi project (+ testing.md)
│   └── code/                  # Dokumentasi per file JS
└── references/design/         # Referensi visual & design brief
```

### Alasan struktur ini

- **Datar dan sederhana.** Website satu halaman tidak membutuhkan folder
  `src/`, `pages/`, atau `components/`. Folder dibuat hanya jika ada isinya.
- **`assets/images/` tanpa subfolder** untuk awal. Jika jumlah foto bertambah,
  pengelompokan (misalnya per section) bisa dibahas lagi.
- **Tidak ada `assets/fonts/` dan `assets/icons/`.** Font dimuat dari Google
  Fonts (D-02). Ikon yang sedikit (menu, close, arrow, search) ditulis sebagai
  SVG inline di HTML; ikon plus di accordion dibuat dengan CSS (`::before`/`::after`).
- **`js/data/` dipisah dari `js/modules/`** agar pemula bisa melihat jelas
  bedanya *data* dan *logika*.
- **`docs/code/` berpasangan 1:1** dengan file JavaScript sehingga mudah
  menemukan penjelasan setiap file.
- **`references/` dipisah dari `assets/`** karena gambar referensi bukan bagian
  dari website dan tidak boleh ikut dipakai di halaman.

---

## 3. Rencana Arsitektur CSS

Beberapa file kecil dengan urutan pemuatan yang jelas, dimuat dengan beberapa
tag `<link>` di `index.html` (bukan `@import`, agar browser bisa mengunduh
paralel dan urutannya terlihat langsung di HTML):

| Urutan | File                  | Isi                                                        |
| ------ | --------------------- | ---------------------------------------------------------- |
| 1      | `css/variables.css`   | Design tokens (warna, font, spacing, radius, shadow, motion) |
| 2      | `css/base.css`        | Reset ringan, style elemen dasar, typography dasar, focus  |
| 3      | `css/layout.css`      | Container, grid, section (terang/gelap), utilitas layout   |
| 4      | `css/components.css`  | Button, navbar, chip filter, article card, modal, tabs, accordion |
| 5      | `css/sections.css`    | Style khusus tiap section (hero, mission, issues, ...)     |

Mengapa urutan ini? CSS dibaca dari atas ke bawah; aturan yang lebih umum
dimuat lebih dulu dan aturan yang lebih spesifik belakangan. Dengan begitu
pemula tidak perlu "melawan" CSS dengan `!important`.

**Tema section:** class `.section--light` dan `.section--dark` mengubah
custom properties lokal (`--section-bg`, `--section-text`, dst.). Komponen di
dalamnya cukup memakai variabel tersebut sehingga tombol, link, dan teks
otomatis menyesuaikan tema tanpa CSS ganda.

---

## 4. Cara Kerja Saat Halaman Dibuka

1. Browser membaca `index.html` dari atas ke bawah.
2. File CSS di `<head>` diunduh dan diterapkan → halaman tampil lengkap
   (konten statis sudah terlihat walau JS belum berjalan).
3. `js/main.js` (module) dijalankan setelah HTML selesai di-parse.
4. `main.js` memanggil `init…()` setiap modul:
   - navbar menjadi interaktif,
   - tabs isu aktif,
   - artikel dirender dari `js/data/articles.js`,
   - observer animasi scroll mulai bekerja.
5. Halaman menunggu interaksi pengguna (klik, ketik, scroll).

---

## 5. Aksesibilitas & Performa (Garis Besar)

- HTML semantik, satu `h1`, hierarki heading berurutan.
- Navigasi keyboard penuh, focus terlihat, *skip link* ke konten utama.
- Kontras WCAG AA (lihat `DESIGN-BRIEF.md`).
- `prefers-reduced-motion` dihormati.
- Gambar teroptimasi, `loading="lazy"` di bawah layar pertama, atribut
  `width`/`height` untuk mencegah layout shift.
- Tanpa dependensi JS eksternal → ukuran halaman kecil.

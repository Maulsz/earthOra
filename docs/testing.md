# Laporan Pengujian & Audit Kualitas

> Pengujian terakhir: **29 November 2026 — setelah redesign v2
> "Contemporary Nature Journal" dan polish (hamburger, dropdown, animasi
> accordion)** (menggantikan laporan Tahap 7 tanggal
> 28 November 2026).
> Catatan: uji pergeseran halaman dijalankan dengan scrollbar terlihat; uji
> lain memakai `--hide-scrollbars`.
> Lingkungan: Google Chrome 158 (headless) dikendalikan lewat Chrome DevTools
> Protocol dari skrip Node.js sementara (di luar project, tanpa dependensi
> npm), local server `python -m http.server`, Windows 11.

Dokumen ini mencatat **apa yang sudah diuji, hasilnya, dan apa yang belum
diuji**. Ulangi checklist ini setiap kali ada perubahan besar.

---

## 1. Pengujian Fungsional (otomatis, Chrome) — 58/58 + 6/6 lulus

| Fitur | Skenario | Hasil |
| --- | --- | --- |
| Render artikel | Muat halaman | ✅ 9 card, "Showing 9 articles." |
| Tabs isu | Muat halaman | ✅ Hanya panel Climate tampil |
| Tabs isu | Klik tab Ocean Pollution | ✅ Panel oceans tampil, `aria-selected="true"`, `tabIndex=0` |
| Tabs isu (keyboard) | ArrowRight / End / Home / ArrowLeft dari tab pertama | ✅ Fokus & panel berpindah, berputar di ujung |
| Isu → artikel | "Read related articles" di Deforestation | ✅ Filter Forests, 2 artikel, fokus ke judul Learn, judul 88px dari atas (tidak tertutup navbar) |
| Pencarian | "plastic" + Forests | ✅ 0 artikel, empty state tampil |
| Pencarian | "plastic" + All | ✅ 2 artikel |
| Keamanan input | Mengetik `<img src=x onerror=alert(1)>` | ✅ Tampil sebagai teks, tidak ada elemen `<img>` dibuat |
| Clear filters | Klik tombol | ✅ 9 artikel, fokus ke kolom pencarian |
| Modal | Klik card | ✅ Terbuka, berisi paragraf & sumber, scroll halaman terkunci |
| Modal | Escape / klik backdrop / tombol close | ✅ Tertutup, fokus kembali ke card, kunci scroll dilepas |
| Modal | Artikel tanpa sumber | ✅ Blok "Sources" disembunyikan |
| Modal | Posisi di viewport 1440×900 dan 390×844 | ✅ Seluruh modal di dalam viewport |
| Accordion | Klik summary dua kali | ✅ Terbuka lalu tertutup |
| Accordion (animasi) | Ukur tinggi item 150ms setelah klik | ✅ Buka: 146 → 177 → 291px; tutup: 291 → 261 → 146px (tinggi benar-benar bertransisi) |
| Navigasi | Scroll ke Impact | ✅ Link "Impact" `is-active` + `aria-current`, header `is-scrolled` |
| Menu mobile (390px) | Tombol hamburger | ✅ 44×44px, tanpa teks terlihat; nama untuk screen reader "Menu" |
| Menu mobile (390px) | Klik hamburger | ✅ Dropdown terbuka tepat di bawah header (top 72px), nama tombol "Close", `<main>` inert |
| Menu mobile | Klik area redup di bawah panel | ✅ Menu tertutup, inert & kunci scroll dilepas |
| Menu mobile | Klik area kosong di dalam panel | ✅ Menu tetap terbuka |
| Menu mobile | Klik "Learn" | ✅ Menu tertutup, inert dilepas, section Learn 88px dari atas |
| Menu mobile | Escape | ✅ Tertutup, fokus kembali ke tombol menu |
| Menu mobile | Lebarkan ke 1280px saat terbuka | ✅ Menu tertutup otomatis |
| Scroll reveal | Scroll seluruh halaman | ✅ 13/13 elemen muncul, tidak ada yang tetap transparan |
| Reduced motion | `prefers-reduced-motion: reduce` | ✅ Reveal tidak diaktifkan |
| Tanpa JavaScript | Script dimatikan | ✅ Kelima panel isu tampil, tidak ada konten tersembunyi, pesan `<noscript>` artikel tampil |
| Penyimpanan | `localStorage.length + sessionStorage.length` | ✅ 0 |
| Font | `document.fonts.check()` | ✅ Bricolage Grotesque, Instrument Sans, IBM Plex Mono termuat |
| Console | Semua skenario | ✅ Tidak ada error/warning |
| Transisi hover link | Ukur warna 60ms setelah hover pada link footer, Back to top, daftar isi, judul card, Read related articles, sumber statistik | ✅ Keenamnya berada di antara warna awal & akhir (bertransisi, tidak mendadak) |
| Scrollbar custom | `getComputedStyle` pada `<html>` dan area scroll modal + screenshot | ✅ `scrollbar-color: rgba(31, 74, 53, 0.6) rgb(244, 241, 234)`, `thin`, lebar 10px di keduanya |
| Pergeseran halaman | Buka menu (900px) & modal (1440px) dengan scrollbar terlihat | ✅ Tepi kanan konten tetap (849px / 1320px); tanpa `scrollbar-gutter` bergeser 15px |

## 2. Responsive & Visual Audit

**Overflow horizontal (otomatis):** ✅ tidak ada di 320, 360, 390, 600, 768,
820, 1024, 1280, 1440, dan 1920px.

**Audit visual (screenshot penuh di 390, 820, 1024, 1280, 1440px):**

| Lebar | Catatan |
| --- | --- |
| 390px | Hero bertumpuk (judul 3 baris, tombol, foto 4:3, daftar isi list); tabs dapat digeser dan terpotong di tepi sebagai petunjuk; statistik satu kolom; menu mobile hijau dengan nomor bab |
| 820px | Daftar isi 3 kolom; Mission foto + esai berdampingan; panel isu 2 kolom; statistik 2 kolom; artikel 2 kolom |
| 1024px | Grid 12 kolom aktif; Hero sampul (judul 2 baris + foto 16:9); tabs 5 kolom; Take Action sticky; card artikel utama 2×2 |
| 1280–1440px | Daftar isi 6 kolom; ledger statistik 5 \| 3 \| 3; toolbar Learn berdampingan |

**Masalah yang ditemukan saat audit dan sudah diperbaiki:**

| Masalah | Perbaikan |
| --- | --- |
| Statistik ke-4 berisiko jatuh ke kolom kosong (auto-placement grid) | Kolom statistik ditulis eksplisit |
| Judul Learn berhenti 72px (menempel navbar) setelah "Read related articles" | `data-reveal` dilepas dari kepala Learn (D-18) |
| Di 1024px kolom statistik 3/12 terlalu sempit (deskripsi 6 baris) | Ledger statistik baru dipakai mulai 1280px |
| Di 1024px chip filter terpecah dengan satu chip sendirian | Toolbar berdampingan baru dipakai mulai 1280px |
| Judul pilar Mission tidak sejajar (baris grid meregang) | `align-content: start` pada `.pillar` |
| Judul Take Action menyisakan satu kata di baris tengah | `text-wrap: pretty` |
| Jarak Hero → Mission terlalu lebar | Padding bawah Hero dikurangi |
| Foto Hero terlalu tinggi di tablet | Rasio 3:2 mulai 768px |
| Saat dropdown dibuka, konten halaman tembus pandang di balik panel | Hanya warna lapisan redup yang dianimasikan, panel tetap solid |
| Tips accordion tidak menjorok sejajar judul (bug sejak v1: reset `ul[role="list"]` lebih spesifik) | Selector `.action-item .action-item__tips` |
| Indikator accordion berputar menjadi belah ketupat | Kotak diam, ikon + berubah menjadi − |
| Halaman bergeser saat menu/modal dibuka (scrollbar hilang) | `scrollbar-gutter: stable` (D-22) |
| Ruang kosong di Mission (kanan atas) dan Impact (di bawah 1.55°C) | Catatan "How we work" dan skala pemanasan bersumber (D-23) |

**Intro Take Action (sticky):** tinggi 599px, muat di viewport laptop 1280×720.

## 3. Aksesibilitas

| Pemeriksaan | Hasil |
| --- | --- |
| Satu `<h1>`, heading tidak melompat | ✅ |
| Semua `<img>` punya `alt`, `width`, `height` | ✅ (20 gambar termuat, 0 rusak) |
| ID unik; semua `aria-controls`/`aria-labelledby`/`for` valid | ✅ |
| Semua link `#anchor` menunjuk ID yang ada | ✅ |
| Target sentuh ≥ 24px (WCAG 2.2 AA) | ✅ Kontrol utama ≥ 44px. Pengecualian WCAG: link di dalam kalimat (sumber statistik, kredit) dan tombol judul card (area klik diperluas ke seluruh card lewat `::after`) |
| Fokus terlihat di tema terang & hijau | ✅ `--focus-color` per tema (Forest / Ochre); fokus card digambar di seluruh card |
| Kontras warna | ✅ Semua pasangan teks ≥ 4.5:1 (tabel di bawah) |

**Kontras warna (dihitung dengan rumus WCAG 2.x):**

| Pasangan | Rasio |
| --- | --- |
| Ink di Paper | 14.80 |
| Ink Muted di Paper | 6.32 |
| Forest 700 di Paper | 8.91 |
| Bark di Paper | 5.54 |
| Ink di Sage 100 | 13.26 |
| Ink Muted di Sage 100 | 5.66 |
| Forest 700 di Sage 100 | 7.98 |
| Bark di Sage 100 | 4.96 |
| Ink Muted di Stone | 5.62 |
| Paper di Forest 700 (tombol primary) | 8.91 |
| Paper di Forest 900 (hover primary) | 13.70 |
| On Forest di Forest 800 | 10.91 |
| On Forest Muted di Forest 800 | 6.76 |
| Ochre di Forest 800 | 5.68 |
| On Forest di Forest 900 (footer) | 13.44 |
| On Forest Muted di Forest 900 | 8.32 |
| Ochre di Forest 900 | 6.99 |
| Forest 800 di On Forest (tombol inverse) | 10.91 |
| Forest 900 di Ochre (hover inverse) | 6.99 |
| Ink di Sage 300 (seleksi teks) | 8.54 |
| Garis input/tab `--color-line-strong` (non-teks, min. 3:1) | 3.06–3.15 |

## 4. Konsistensi Desain & Kode

| Pemeriksaan | Hasil |
| --- | --- |
| Tidak ada warna mentah (`#hex`/`rgba`) di luar `css/variables.css` | ✅ |
| `!important` hanya di blok `prefers-reduced-motion` | ✅ |
| Tidak ada `localStorage`, `sessionStorage`, `var`, `onclick`, `console.log` | ✅ |
| Sintaks semua file JS valid (`node --check`) | ✅ |
| Contoh kode di `docs/code/` dan `docs/architecture.md` identik dengan source | ✅ 215 baris diperiksa; satu-satunya selisih adalah placeholder `// ... paragraf lainnya` yang memang disengaja |
| Semua atribut `data-*` yang dipakai JavaScript tetap ada | ✅ (dibuktikan oleh uji fungsional) |

## 5. Performa

| Pemeriksaan | Hasil |
| --- | --- |
| Gambar | 19 WebP (tidak berubah), semua < 300 KB |
| Lazy loading | ✅ Semua gambar di bawah layar pertama |
| Gambar hero | `fetchpriority="high"` |
| Font | Satu permintaan Google Fonts, hanya berat yang dipakai |
| Dependensi JS eksternal | 0 |
| Layout shift | Dicegah dengan `width`/`height` + `aspect-ratio` |

## 6. Yang BELUM Diuji / Keterbatasan

- **Lighthouse** — tidak dijalankan (butuh npm). Jalankan dari Chrome DevTools
  → tab Lighthouse.
- **W3C HTML/CSS Validator** — tidak dijalankan karena mengharuskan
  mengunggah file ke layanan eksternal. Struktur dasar diperiksa secara lokal
  (bagian 3). Validasi di https://validator.w3.org/ dengan "Validate by File
  Upload".
- **Screen reader nyata** (NVDA/VoiceOver) — atribut ARIA sudah diperiksa,
  tetapi belum didengarkan langsung.
- **Firefox, Safari, Edge** — hanya Chrome yang diuji. Fitur yang dipakai
  (`<dialog>`, `inert`, `text-wrap`, `dvh`, `font-optical-sizing`) didukung
  browser modern; `text-wrap` diabaikan dengan aman di browser lama.
  Animasi accordion (`::details-content`, `interpolate-size`) saat ini hanya
  berjalan di browser berbasis Chromium; di browser lain accordion tetap
  berfungsi tetapi membuka/menutup tanpa animasi.
- **Perangkat sentuh nyata** — mobile diuji lewat emulasi viewport.
- **Menu mobile tanpa JavaScript** (keterbatasan sejak v1): jika JavaScript
  gagal dimuat, panel menu mobile tidak bisa dibuka. Semua section tetap bisa
  dicapai dengan scroll dan lewat daftar isi Hero.

# Laporan Pengujian & Audit Kualitas (Tahap 7)

> Tanggal pengujian: 28 November 2026
> Lingkungan: Google Chrome (headless) dikendalikan lewat Chrome DevTools
> Protocol, local server `python -m http.server`, Windows 11.

Dokumen ini mencatat **apa yang sudah diuji, hasilnya, dan apa yang belum
diuji**. Ulangi checklist ini setiap kali ada perubahan besar.

---

## 1. Pengujian Fungsional (otomatis, Chrome)

| Fitur | Skenario | Hasil |
| --- | --- | --- |
| Render artikel | Muat halaman | ✅ 9 card, "Showing 9 articles." |
| Tabs isu | Muat halaman | ✅ Hanya panel Climate tampil |
| Tabs isu | Klik tab Ocean Pollution | ✅ Panel oceans tampil, `aria-selected="true"`, `tabIndex=0` |
| Tabs isu (keyboard) | ArrowDown dari Oceans | ✅ Fokus & panel pindah ke Biodiversity |
| Tabs isu (keyboard) | End | ✅ Fokus ke tab Air |
| Isu → artikel | "Read related articles" di Deforestation | ✅ Filter Forests, 2 artikel, fokus ke judul Learn, halaman bergulir |
| Pencarian | "plastic" + filter Forests | ✅ 0 artikel, empty state tampil |
| Pencarian | "plastic" + All | ✅ 2 artikel |
| Keamanan input | Mengetik `<img src=x onerror=alert(1)>` | ✅ Ditampilkan sebagai teks (`&lt;img…&gt;`), tidak ada elemen `<img>` dibuat |
| Clear filters | Klik tombol | ✅ 9 artikel, fokus ke kolom pencarian |
| Modal | Klik card Biodiversity | ✅ Terbuka, 4 paragraf, 2 sumber, scroll halaman terkunci |
| Modal | Tekan Escape | ✅ Tertutup, fokus kembali ke card, kunci scroll dilepas |
| Modal | Artikel tanpa sumber | ✅ Blok "Sources" disembunyikan |
| Modal | Klik backdrop | ✅ Tertutup |
| Navigasi | Scroll ke Impact | ✅ Link "Impact" aktif, navbar `is-scrolled` |
| Menu mobile (390px) | Klik Menu | ✅ Terbuka, label "Close", `<main>` inert |
| Menu mobile | Klik "Learn" | ✅ Menu tertutup, inert dilepas, judul Learn 88px dari atas (tidak tertutup navbar) |
| Menu mobile | Escape | ✅ Menu tertutup |
| Scroll reveal | Tanpa reduced motion, scroll seluruh halaman | ✅ 13/13 elemen muncul |
| Footer | Tahun | ✅ 2026 |
| Penyimpanan | `localStorage.length + sessionStorage.length` | ✅ 0 |
| Console | Semua skenario | ✅ Tidak ada error/warning |

## 2. Responsive Layout

| Lebar | Overflow horizontal | Catatan visual |
| --- | --- | --- |
| 390px (mobile) | ✅ Tidak ada | Hero bertumpuk, tabs horizontal, chip filter wrap, 1 kolom artikel |
| 820px (tablet) | ✅ Tidak ada | Panel isu 2 kolom, statistik 2 kolom, artikel 2 kolom |
| 1440px (desktop) | ✅ Tidak ada | Hero asimetris dengan foto menembus tepi kanan, tabs vertikal, artikel 3 kolom |

Perbaikan yang dilakukan berdasarkan pengujian visual:

- Foto Join tampil sebagai kotak hitam → container diberi latar (D-13).
- Foto Take Action menjadi area kosong panjang di mobile → disembunyikan < 1024px (D-12).
- Foto Mission terlalu tinggi di mobile → rasio 4:3.
- Tombol close modal tertimpa scrollbar → digeser ke kiri.
- 8 artikel menyisakan slot kosong di grid 3 kolom → ditambah artikel ke-9.

## 3. Aksesibilitas

| Pemeriksaan | Hasil |
| --- | --- |
| Satu `<h1>`, heading berurutan | ✅ |
| Semua `<img>` punya `alt` (dekoratif = `alt=""`) | ✅ |
| Semua `<img>` punya `width` & `height` | ✅ |
| ID unik, semua `aria-controls`/`aria-labelledby`/`for` valid | ✅ |
| Semua link `#anchor` menunjuk ID yang ada | ✅ |
| Skip link ke konten utama | ✅ |
| Fokus terlihat (`:focus-visible`) di tema terang & gelap | ✅ |
| Kontras warna (lihat tabel di bawah) | ✅ Semua ≥ 4.5:1 |
| `prefers-reduced-motion` | ✅ Animasi & smooth scroll dimatikan |
| Konten tanpa JavaScript | ✅ Semua section terbaca; artikel menampilkan pesan `<noscript>` |

**Kontras warna (dihitung dengan rumus WCAG 2.x):**

| Pasangan | Rasio |
| --- | --- |
| Ink di Natural White | 15.31 |
| Ink Muted di Natural White | 5.68 |
| Forest Green di Natural White | 5.70 |
| Ink Muted di Mist Sage | 4.97 |
| Forest Green di Mist Sage | 4.99 |
| Natural White di Forest Green (tombol) | 5.70 |
| On Dark di Deep Botanical | 14.36 |
| On Dark Muted di Deep Botanical | 7.74 |
| Soft Sage di Deep Botanical | 10.46 |
| Lichen di Deep Botanical / sebaliknya (tombol) | 11.15 |

## 4. Konsistensi Desain & Kode

| Pemeriksaan | Hasil |
| --- | --- |
| Tidak ada warna mentah (`#hex`/`rgba`) di luar `css/variables.css` | ✅ |
| Tidak ada `localStorage`, `sessionStorage`, `var`, `onclick` | ✅ |
| Sintaks semua file JS valid (`node --check`) | ✅ |
| Contoh kode di `docs/code/` identik dengan source | ✅ 0 baris berbeda |

## 5. Performa

| Pemeriksaan | Hasil |
| --- | --- |
| Total gambar | 19 WebP, ±2,3 MB total, semua < 300 KB |
| Lazy loading | ✅ Semua gambar di bawah layar pertama |
| Gambar hero | `fetchpriority="high"` |
| Dependensi JS eksternal | 0 |
| Layout shift | Dicegah dengan atribut `width`/`height` + `aspect-ratio` |

## 6. Yang BELUM Diuji

Pengujian berikut belum dilakukan dan disarankan untuk dilakukan developer:

- **Lighthouse** (Performance & Accessibility score) — tidak dijalankan karena
  membutuhkan instalasi npm. Jalankan dari Chrome DevTools → tab Lighthouse.
- **W3C HTML/CSS Validator** — tidak dijalankan karena mengharuskan mengunggah
  file ke layanan eksternal. Pemeriksaan struktur dasar dilakukan secara lokal
  (lihat bagian 3). Validasi di https://validator.w3.org/ dengan opsi
  "Validate by File Upload".
- **Screen reader nyata** (NVDA/VoiceOver) — atribut ARIA sudah diperiksa, tetapi
  belum didengarkan langsung.
- **Firefox, Safari, Edge** — hanya Chrome yang diuji. Fitur yang dipakai
  (`<dialog>`, `inert`, `text-wrap`) didukung browser modern;
  `text-wrap: balance` diabaikan dengan aman di browser yang belum mendukung.
- **Perangkat sentuh nyata** — mobile diuji lewat emulasi viewport.

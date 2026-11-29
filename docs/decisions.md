# Log Keputusan

Mencatat keputusan teknis dan desain beserta alasannya, agar developer dan AI
agent memahami **mengapa** project dibangun seperti ini.

Pada 28 November 2026 developer meminta pengerjaan dilanjutkan sampai selesai
tanpa menjawab satu per satu keputusan yang tertunda. Karena itu, keputusan
yang sebelumnya **Tertunda** diterapkan memakai **rekomendasi** dari laporan
Tahap 1. Semuanya dapat diubah developer kapan saja.

Pada 29 November 2026 developer meminta **redesign menyeluruh** dengan arah
"Contemporary Nature Journal" dan mengizinkan semua keputusan desain di dalam
cakupan instruksi tersebut diambil tanpa bertanya di tengah proses. Keputusan
D-15 s.d. D-19 lahir dari redesign ini; D-01, D-02, D-09, D-12, dan D-13
diperbarui.

Status: **Diterapkan** · **Diterapkan (rekomendasi)** = memakai rekomendasi,
boleh ditinjau ulang · **Ditunda** = sengaja belum dikerjakan.

---

## Ringkasan

| ID | Topik | Status |
| --- | --- | --- |
| D-01 | Urutan section (Impact setelah Issues) | Diterapkan (rekomendasi) |
| D-02 | Font Bricolage Grotesque + Instrument Sans + IBM Plex Mono via Google Fonts | Diterapkan (redesign v2) |
| D-03 | ES Modules + local server | Diterapkan |
| D-04 | Foto dari Unsplash | Diterapkan (rekomendasi) |
| D-05 | Detail artikel sebagai modal `<dialog>` | Diterapkan |
| D-06 | Accordion Take Action dengan `<details>` | Diterapkan |
| D-07 | Join the Movement tanpa formulir | Diterapkan (rekomendasi) |
| D-08 | Tanpa ikon media sosial | Diterapkan (rekomendasi) |
| D-09 | Version control (git) | Diterapkan oleh developer |
| D-10 | Animasi count-up statistik | Tidak diimplementasikan |
| D-11 | Struktur folder & pembagian CSS | Diterapkan |
| D-12 | Mobile: foto Take Action disembunyikan | Diterapkan (masih berlaku di v2) |
| D-13 | `mix-blend-mode: lighten` untuk foto berlatar hitam | Diterapkan (kini hanya foto Join) |
| D-14 | Waktu baca dihitung otomatis | Diterapkan |
| D-15 | Redesign v2 "Contemporary Nature Journal" | Diterapkan |
| D-16 | Gambar referensi desain v1 dihapus | Diterapkan |
| D-17 | Daftar isi di Hero & card artikel utama | Diterapkan |
| D-18 | Judul Learn tanpa `data-reveal` | Diterapkan |
| D-19 | Nama status scroll navbar dibuat netral | Diterapkan |
| D-20 | Menu mobile: hamburger tiga garis + dropdown | Diterapkan |
| D-21 | Animasi buka/tutup accordion dengan CSS | Diterapkan |
| D-22 | `scrollbar-gutter: stable` untuk mencegah pergeseran halaman | Diterapkan |
| D-23 | Isi ruang kosong Mission & Impact dengan konten bermakna | Diterapkan |
| D-24 | Scrollbar custom halaman & modal | Diterapkan |
| D-25 | Polish hover link, umpan balik tombol, Back to top | Diterapkan |

---

## D-01 — Urutan section

Hero → Mission → Issues → **Impact** → Take Action → Learn → Join → Footer.
Alur *masalah → bukti → tindakan*. Detail: `docs/sitemap.md`.
**Catatan v2:** urutan tetap, tetapi alasan "satu chapter gelap Impact + Take
Action" tidak berlaku lagi — Take Action kini berlatar terang (D-15).

## D-02 — Font

**v2 (berlaku):** **Bricolage Grotesque** (judul, sans-serif modern dengan
optical sizing), **Instrument Sans** (teks & UI), dan **IBM Plex Mono**
(anotasi pendek: nomor bab, caption, meta, sumber). Dimuat dari Google Fonts
dalam **satu** `<link>` dengan `display=swap`; fallback `system-ui` dan
`ui-monospace`/`Consolas`.

**Alasan v2:** developer meminta tipografi sans-serif modern dan menghindari
serif dekoratif. Bricolage memberi identitas lewat bentuk huruf (bukan
dekorasi); Instrument Sans nyaman dibaca; mono menjadi tanda tangan "jurnal".
Hanya berat yang dipakai yang dimuat (Bricolage 500–700, Instrument 400–600,
Plex 400/500).

**v1 (diganti):** Fraunces + Inter.
**Alasan memilih Google Fonts:** paling sederhana untuk dipelajari (cukup satu
`<link>`). **Konsekuensi:** satu dependensi eksternal dan permintaan ke server
Google. **Alternatif:** self-host `.woff2` di `assets/fonts/` + `@font-face`.

## D-03 — ES Modules + local server

Satu fitur satu file, ketergantungan terlihat lewat `import`. Konsekuensi:
harus dijalankan lewat local server (Live Server atau `python -m http.server`).

## D-04 — Sumber foto

19 foto dari Unsplash (Unsplash License: gratis untuk penggunaan komersial dan
non-komersial, atribusi dianjurkan). Foto diunduh, di-crop, dan dikonversi ke
WebP (semua < 300 KB). Credits lengkap di `README.md`.

## D-05 — Detail artikel sebagai modal

`<dialog>` + `showModal()` menangani `Escape`, fokus, dan backdrop secara native.
Alternatif yang tidak dipilih: halaman `article.html?id=...`.

## D-06 — Accordion Take Action

`<details>`/`<summary>` native: aksesibel tanpa JavaScript. Animasi buka/tutup
ditambahkan murni dengan CSS (D-21). Konsep JS sudah
terwakili oleh navbar, tabs, filter, dan modal.

## D-07 — Join the Movement tanpa formulir

Tanpa backend, formulir tidak bisa mengirim data; formulir "pura-pura" bisa
menyesatkan pengunjung. Diganti dengan: CTA ke Take Action, CTA ke Learn, dan
tautan ke UNEP, WWF, serta UN Decade on Ecosystem Restoration.

## D-08 — Tanpa ikon media sosial

EARTHORA belum punya akun media sosial; tautan kosong (`#`) lebih buruk daripada
tidak ada. Footer berisi navigasi dan tautan sumber data. Jika akun sudah ada,
tambahkan kolom "Follow" di footer.

## D-09 — Version control

Project kini sudah menjadi repository git (dibuat oleh developer). Commit
tetap hanya dilakukan atas permintaan developer.

## D-10 — Animasi count-up statistik

Tidak diimplementasikan. Angka statistik adalah fakta bersumber; menampilkannya
langsung lebih jujur dan lebih sederhana. Animasi reveal sudah memberi gerakan.

## D-11 — Struktur folder & pembagian CSS

CSS dibagi menjadi `variables` → `base` → `layout` → `components` → `sections`,
dimuat dengan lima `<link>` (urutan terlihat langsung di HTML).

## D-12 — Foto Take Action disembunyikan di layar < 1024px

Foto pakis gelap di layar kecil hanya menjadi area kosong panjang di atas daftar
aksi, sehingga hanya tampil di desktop.
**v2:** foto kini menjadi bagian pengantar sticky (judul + lead + foto) di
kiri, diberi caption "Fig. 03" dan `alt` deskriptif karena caption membuatnya
informatif. Aturan "tidak tampil di mobile" tetap berlaku.

## D-13 — `mix-blend-mode: lighten`

**v2:** hanya foto daun (Join) yang masih dipadukan dengan `lighten`, kini di
atas Deep Forest `#173A29`. Foto pakis Take Action berada di latar terang dan
tampil sebagai foto biasa dengan caption.

**v1:** foto pakis (Take Action) dan daun (Join) berlatar hitam pekat, sedangkan
section berwarna Deep Botanical `#14201A`. `lighten` membuat hitam foto "hilang"
ke warna section sehingga tepi foto tidak terlihat sebagai kotak. Container
foto wajib diberi `background-color: var(--section-bg)` karena elemen sticky /
ber-`z-index` membuat stacking context terisolasi.

## D-14 — Waktu baca dihitung otomatis

`getReadingTime()` menghitung kata ÷ 200 kata/menit. Tidak disimpan di data agar
tidak bisa "salah ketik". Semua artikel saat ini 130–195 kata → "1 min read".

## D-15 — Redesign v2 "Contemporary Nature Journal"

**Konteks:** developer tidak puas dengan tampilan v1 ("Nature Editorial + Dark
Botanical") dan meminta redesign menyeluruh yang lebih modern, profesional,
dan tidak terlihat seperti template AI, tanpa mengubah konten, fitur, atau
teknologi.

**Keputusan utama** (detail di `references/design/DESIGN-BRIEF.md`):

- Palet baru: kertas `#F4F1EA`, forest `#1F4A35`, sage, bark, ochre (aksen
  hanya di latar hijau). Semua pasangan teks lolos WCAG AA.
- Latar terang sebagai identitas; deep green hanya untuk Impact dan Join +
  footer. Take Action berpindah dari gelap ke terang.
- Struktur jurnal: penanda bab bernomor 01–06, caption foto "Fig.", font mono
  untuk anotasi.
- Grid editorial 12 kolom (`.grid` di `css/layout.css`) dengan komposisi
  berbeda di setiap section.
- Radius kecil (2/6/10px), satu shadow (modal), tanpa gradient.
- Class tema diganti: `.section--light/--dark` → `.section--paper`,
  `.section--sage`, `.section--forest`, `.section--forest-deep`.

**Yang tidak berubah:** konten teks, urutan section, semua atribut `data-*`,
logika JavaScript, aset foto.

## D-16 — Gambar referensi desain v1 dihapus

`references/design/reference-light.png` dan `reference-dark.png` dihapus atas
instruksi eksplisit developer (29 November 2026), karena arah desain v2 tidak
lagi memakai referensi tersebut. Aturan lama di `AGENTS.md` yang melarang
mengubah file itu ikut dihapus. Folder `references/design/` dipertahankan
karena masih berisi `DESIGN-BRIEF.md` — acuan desain satu-satunya.

## D-17 — Daftar isi di Hero & card artikel utama

- **Daftar isi "In this journal"** di bawah Hero: navigasi fungsional ke enam
  bab dan memperkenalkan sistem nomor bab. Elemen `<nav>` kedua
  (`aria-label="Page contents"`), tanpa JavaScript.
- **Card artikel pertama** tampil 2×2 di desktop sebagai "cerita utama",
  murni dengan CSS `:first-child`. Saat filter aktif, artikel pertama hasil
  filter yang menjadi cerita utama. Template HTML di `articles.js` tidak
  diubah; pemisah "·" di meta dibuat dengan CSS `::before`.

## D-18 — Judul Learn tanpa `data-reveal`

`showArticlesByCategory()` menggulir ke judul Learn dengan `scrollIntoView()`.
Jika judul masih dalam keadaan awal reveal (`translateY(16px)`), browser
menghitung posisi tujuan dari posisi yang bergeser, lalu judul naik 16px
setelah reveal → judul berhenti tepat di bawah navbar tanpa jarak (terdeteksi
pengujian otomatis: 72px, seharusnya 88px). Solusi tanpa mengubah
JavaScript: kepala section Learn tidak diberi `data-reveal`.

**Aturan umum:** elemen yang menjadi target `scrollIntoView()` atau fokus
programatik tidak boleh diberi animasi `transform`.

## D-19 — Nama status scroll navbar dibuat netral

Desain v2 mengganti bayangan navbar dengan garis tipis. Nama lama di
`navigation.js` (`SCROLL_SHADOW_THRESHOLD`, `updateHeaderShadow`) menjadi
menyesatkan, jadi diganti menjadi `SCROLLED_THRESHOLD` dan
`updateHeaderScrollState`. **Logika tidak berubah.** Nama yang netral
terhadap tampilan memastikan perubahan desain berikutnya tidak memaksa
perubahan JavaScript (JS melaporkan *status*, CSS menentukan *tampilan*).

## D-20 — Menu mobile: hamburger tiga garis + dropdown

**Permintaan developer:** tombol menu cukup tiga garis bertumpuk tanpa
tulisan "Menu", dan menu dibuat dropdown (bukan panel layar penuh).

- **Tombol:** tiga `<span>` garis yang berubah menjadi × lewat CSS berdasarkan
  `aria-expanded`. Teks `data-nav-toggle-label` tetap ada tetapi diberi class
  `visually-hidden` sehingga screen reader tetap membaca "Menu"/"Close" dan
  `navigation.js` tidak perlu mengubah cara mengatur label.
- **Dropdown:** `<nav>` menjadi lapisan redup di bawah header, panel ada di
  dalam `.site-nav__panel` (di desktop `display: contents`). Scroll lock dan
  `inert` dipertahankan karena lapisan redup menutupi halaman.
- **Perubahan JavaScript:** satu kondisi di `handleMenuClick()` — klik pada
  `<nav>` itu sendiri (area redup) menutup menu. Lihat `docs/code/navigation.md`.
- **Animasi:** panel dibuka dengan `clip-path`; hanya warna latar lapisan redup
  yang memudar (bukan opacity seluruh `<nav>`) agar konten halaman tidak
  tembus pandang di balik panel selama animasi.

## D-21 — Animasi buka/tutup accordion dengan CSS

Accordion Take Action tetap memakai `<details>` native (D-06), tanpa
JavaScript. Animasi tinggi memakai `::details-content` + `interpolate-size:
allow-keywords` + transisi `content-visibility` (`allow-discrete`).
**Alasan:** halus di browser modern, tidak menambah JavaScript, dan di browser
yang belum mendukung, accordion tetap berfungsi (hanya tanpa animasi).
Indikator diubah dari "+ berputar menjadi ×" (kotaknya ikut berputar)
menjadi "+ menjadi −" (hanya garis vertikal yang berputar).

Saat mengerjakan ini juga ditemukan bug lama sejak v1: reset
`ul[role="list"] { padding: 0 }` mengalahkan `.action-item__tips`, sehingga
tips tidak pernah menjorok sejajar judul. Diperbaiki dengan selector
`.action-item .action-item__tips`.

## D-22 — `scrollbar-gutter: stable` untuk mencegah pergeseran halaman

**Masalah (dilaporkan developer):** saat menu dropdown (atau modal) terbuka,
`navigation.js`/`article-modal.js` mengunci scroll dengan
`body.is-scroll-locked { overflow: hidden }`. Scrollbar hilang, lebar area
konten bertambah ±15px, dan tepi kanan seluruh halaman bergeser.

**Solusi:** satu baris di `css/base.css` — `html { scrollbar-gutter: stable }`.
Ruang scrollbar selalu dipesan sehingga lebar konten tidak berubah. Tidak ada
perubahan JavaScript. Diuji dengan Chrome yang menampilkan scrollbar: tanpa
perbaikan tepi kanan header bergeser 849 → 864px; dengan perbaikan tetap 849px.
Di perangkat dengan scrollbar overlay (umumnya ponsel), properti ini tidak
berpengaruh dan memang tidak dibutuhkan.

## D-23 — Isi ruang kosong Mission & Impact dengan konten bermakna

**Permintaan developer:** masih ada ruang kosong di Mission dan Impact; isi
dengan sesuatu yang tidak generik.

**Prinsip:** ruang kosong hanya diisi konten yang menambah pemahaman — bukan
kutipan stok, ikon, atau angka baru tanpa sumber.

- **Mission — "How we work":** tiga standar editorial yang memang dipegang
  project (sumber + tahun + tautan, angka apa adanya, menjelaskan hal yang
  sering disalahpahami). Kolom kanan kini setinggi foto: judul di atas,
  catatan di dasar. Di layar < 1024px Mission bertumpuk satu kolom agar foto
  tidak menyisakan ruang kosong panjang di sampingnya.
- **Impact — skala pemanasan:** di bawah angka 1.55°C ditambahkan skala yang
  menempatkan tahun 2024 di samping estimasi pemanasan jangka panjang WMO
  (1.34–1.41°C) dan batas Perjanjian Paris (1.5°C, "well below 2°C"). Tujuan:
  mencegah salah baca "target 1.5°C sudah gagal" — penjelasan yang sama sudah
  ada di artikel "What 1.5°C Really Means". Sumber: WMO (2025) dan UNFCCC.
  Dibuat dengan HTML + CSS (posisi = rumus `(nilai − 1) ÷ (2 − 1) × 100%`),
  tanpa library chart; bagian visual `aria-hidden`, datanya tersedia sebagai
  teks di daftar keterangan.

## D-24 — Scrollbar custom halaman & modal

**Permintaan developer:** scrollbar custom untuk website dan modal.

- **Cara utama (standar CSS):** `scrollbar-color` + `scrollbar-width: thin`
  pada `<html>` (`css/base.css`). Warna diwariskan ke area scroll modal;
  lebar tidak diwariskan, jadi `.article-modal__scroll` menuliskan
  `scrollbar-width: thin` sendiri.
- **Cadangan:** `::-webkit-scrollbar` di dalam
  `@supports not (scrollbar-color: auto)` — hanya aktif di browser yang
  belum mendukung standar (Safari lama). Chrome/Edge/Firefox mengabaikannya.
- **Warna:** token `--color-scrollbar-thumb` (Forest 700 dengan opasitas 0.6)
  di atas track Paper, kontras 3.18:1 (memenuhi 3:1 untuk komponen non-teks).
- **Keterbatasan:** standar `scrollbar-color` tidak mendukung warna hover,
  jadi efek hover thumb hanya ada di jalur cadangan `::-webkit-scrollbar`.
  Di ponsel, scrollbar overlay bawaan sistem tetap dipakai.

## D-25 — Polish hover link, umpan balik tombol, Back to top

**Laporan developer:** hover footer belum halus. Audit semua `:hover`
menemukan pola yang sama di beberapa tempat: warna dan garis bawah berganti
mendadak (footer, daftar isi Hero, judul card, link sumber statistik/modal).

- **Satu pola untuk semua link:** aturan `a` di `css/base.css` mentransisikan
  `color` dan `text-decoration-color` selama `--duration-base` (280ms).
  Underline hover dibuat dengan `text-decoration-color: transparent →
  currentColor` (bukan menambah `text-decoration: underline` saat hover,
  yang tidak bisa dianimasikan).
- **Tombol:** `.button:active` bergeser 1px — umpan balik klik yang kecil.
- **Footer:** link "Back to top ↑" di baris bawah karena halaman sangat
  panjang; panah adalah bagian teks, bukan ikon dekoratif. Baris bawah
  diratakan ke tengah (`align-items: center`) karena link ini punya area
  sentuh 44px.

Diverifikasi dengan mengukur warna di tengah transisi (60ms setelah hover):
nilainya berada di antara warna awal dan akhir untuk keenam jenis link.

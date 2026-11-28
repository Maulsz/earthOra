# EARTHORA — Design Brief

> Status: **Final v1** (28 November 2026). Semua token di dokumen ini sudah
> diimplementasikan di `css/variables.css`. File ini dan `css/variables.css`
> wajib selalu sinkron: ubah keduanya bersamaan.

---

## 1. Analisis Gambar Referensi

Kedua gambar berikut telah diperiksa secara visual (bukan hanya dari nama file).

### 1.1 `reference-light.png` — Nature Editorial

Landing page organisasi lingkungan dengan latar terang.

**Yang terlihat:**

- **Hero split dramatis:** foto udara (aerial) yang membelah layar — sisi kiri
  hutan hijau lebat, sisi kanan tanah gersang/terbakar. Foto ini sendiri sudah
  bercerita: *kondisi yang kita jaga vs. kondisi yang kita hindari*. Headline
  besar di sisi kiri di atas area putih yang memudar ke foto.
- **Typography:** sans-serif geometris/grotesk, berat regular–medium, ukuran
  headline sangat besar dengan *leading* rapat. Satu kata kunci diberi warna
  hijau ("Save **Nature**", "a **Greener**") sebagai aksen.
- **Warna:** latar off-white hangat, teks hampir hitam, hijau hutan medium
  untuk tombol primer, dan **lime/chartreuse** terang untuk CTA navbar dan
  kotak newsletter.
- **Layout:** asimetris — teks di kiri, visual di kanan; di section
  "Initiatives" posisinya dibalik (gambar kiri, teks kanan). Whitespace lapang.
- **Komponen:** tombol berbentuk pill, card foto dengan sudut membulat besar,
  label kecil bergaya pill ("OUR MISSION", "OUR INITIATIVES"), baris statistik
  dalam kotak, baris logo "Trusted by", footer 5 kolom.

**Yang kami ambil:**

- Pendekatan editorial: headline besar, satu kata beraksen warna, whitespace lapang.
- Fotografi alam berukuran besar yang **membawa cerita**, bukan sekadar hiasan.
- Layout asimetris dan pembalikan arah (kiri/kanan) antar-section.
- Latar natural white yang hangat, bukan putih murni.
- Hijau hutan sebagai warna aksi utama.

**Yang kami hindari / kurangi:**

- Terlalu banyak card (mission, initiatives, stats, floating cards di hero) —
  terasa seperti template.
- Floating card bertumpuk di atas foto hero (Reforestation, Clean Oceans,
  Wildlife) — mengganggu foto dan cenderung dekoratif.
- Label pill di atas setiap heading — menjadi badge berlebihan jika diulang.
- Statistik tanpa sumber ("520K+ Trees Planted") — EARTHORA wajib bersumber.
- Baris logo "Trusted by" — tidak relevan, EARTHORA tidak punya mitra.

### 1.2 `reference-dark.png` — Dark Botanical

Landing page jasa tanaman kantor dengan latar gelap.

**Yang terlihat:**

- **Latar hampir hitam kehijauan** dengan foto daun pakis (fern) besar yang
  *blur/out-of-focus* di belakang konten — menciptakan kedalaman dan suasana
  immersive.
- **Typography:** sans-serif geometris, berat light–regular, warna putih
  lembut. Kontras dibangun lewat ukuran, bukan ketebalan.
- **Foto tanaman dramatis:** pencahayaan rendah, fokus selektif, tanaman yang
  "keluar" dari bingkai (batang bunga di bawah menembus batas section).
- **Komponen:** panel/kotak semi-transparan (frosted), angka besar tipis
  ("1", "2", "3", "4") sebagai penanda urutan, statistik dalam kotak bertumpuk,
  tombol putih solid dengan sudut membulat, tombol outline pill, form gelap.
- **Komposisi:** heading kiri + paragraf pendek kanan; video besar dengan
  statistik di sampingnya; elemen alam yang tumpang-tindih antar-section.

**Yang kami ambil:**

- Deep botanical green yang hampir hitam sebagai latar section kampanye/CTA.
- Fotografi tanaman yang gelap dan dramatis untuk suasana immersive.
- Typography terang dengan berat ringan dan ukuran besar di atas latar gelap.
- Angka besar bergaris tipis sebagai penanda urutan (cocok untuk Take Action).
- Elemen foto yang **melintasi batas section** sebagai transisi alami.

**Yang kami hindari / kurangi:**

- Glassmorphism di hampir setiap kotak — dipakai maksimal di satu tempat, atau
  tidak sama sekali.
- Teks di atas foto yang ramai tanpa overlay cukup — risiko kontras rendah.
- Field form abu-abu semi-transparan dengan kontras placeholder rendah.

---

## 2. Arah Desain EARTHORA

### 2.1 Konsep: "Daylight & Undergrowth"

EARTHORA dirancang seperti **sebuah perjalanan dari tepi hutan ke dalam hutan**:

- **Daylight (terang)** — bagian edukasi, informasi, artikel, dan storytelling.
  Terasa seperti majalah alam: tenang, lapang, mudah dibaca.
- **Undergrowth (gelap)** — bagian kampanye, visual storytelling, dan ajakan
  bertindak. Terasa seperti masuk ke bawah kanopi: lebih dramatis, immersive,
  dan emosional.

Pergantian terang/gelap **mengikuti alur cerita**, bukan selang-seling acak:

> **Understand** (terang) → **Feel the evidence & Act** (gelap) →
> **Learn deeper** (terang) → **Join** (gelap, menyatu dengan footer)

### 2.2 Kombinasi yang harmonis

Agar dua gaya tidak terasa ditempel, keduanya berbagi:

| Elemen yang dibagi       | Terang                         | Gelap                           |
| ------------------------ | ------------------------------ | ------------------------------- |
| Typeface                 | Sama                           | Sama                            |
| Skala ukuran & spacing   | Sama                           | Sama                            |
| Grid & container         | Sama                           | Sama                            |
| Hijau hutan              | Warna aksi (tombol, aksen)     | Warna aksen sekunder            |
| Soft sage                | Latar alternatif, garis halus  | Teks muted                      |
| Kata beraksen di heading | Hijau hutan                    | Sage / lichen                   |

### 2.3 Transisi antarsection

Gunakan teknik berikut (bukan gradient dekoratif):

1. **Foto penghubung** — foto yang setengahnya berada di section terang dan
   setengahnya di section gelap (overlap dengan margin negatif).
2. **Pergantian warna tegas dengan foto full-bleed** — foto lebar penuh yang
   menjadi "pintu" ke section gelap.
3. **Satu section gelap per "chapter"** — section gelap yang berurutan
   (Impact → Take Action; Join → Footer) dibaca sebagai satu blok utuh sehingga
   ritme tidak terasa terpotong-potong.

### 2.4 Prinsip visual

- Hierarki visual kuat: satu fokus utama per layar.
- Fotografi berkualitas tinggi, alami, tidak berlebihan filter.
- Layout asimetris; tidak ada dua section berurutan dengan komposisi yang sama.
- Card **hanya** untuk item yang memang berupa koleksi yang dapat diklik
  (artikel). Konten lain memakai typography, garis tipis, dan whitespace.
- Ikon hanya jika fungsional (menu, close, arrow, search).
- Setiap elemen harus bisa dijelaskan tujuannya.

---

## 3. Rancangan Design System

> Nilai di bawah sama persis dengan `css/variables.css`. Kontras warna sudah
> dihitung dengan rumus WCAG (lihat `docs/testing.md`).

### 3.1 Color Palette

| Token                         | Hex       | Nama            | Penggunaan                                         |
| ----------------------------- | --------- | --------------- | -------------------------------------------------- |
| `--color-natural-white`       | `#F6F5EF` | Natural White   | Latar utama section terang                         |
| `--color-paper`               | `#ECEBE3` | Paper           | Latar alternatif terang, area foto placeholder     |
| `--color-sage-100`            | `#E3E8DA` | Mist Sage       | Latar section terang alternatif, hover lembut      |
| `--color-sage-300`            | `#C5D0B8` | Soft Sage       | Garis halus, divider, aksen di latar gelap         |
| `--color-forest-500`          | `#3E6B3C` | Forest Green    | Tombol primer, link, kata beraksen (latar terang)  |
| `--color-forest-700`          | `#2C4F2B` | Deep Forest     | Hover tombol primer                                |
| `--color-botanical-800`       | `#1C2B22` | Botanical       | Permukaan di section gelap (panel, modal gelap)    |
| `--color-botanical-900`       | `#14201A` | Deep Botanical  | Latar utama section gelap & footer                 |
| `--color-lichen`              | `#C9DC6E` | Lichen          | Aksen CTA utama di section gelap (hemat!)          |
| `--color-lichen-light`        | `#D8E68F` | Lichen Light    | Hover tombol Lichen                                |
| `--color-ink`                 | `#1A1F1B` | Ink             | Teks utama di latar terang                         |
| `--color-ink-muted`           | `#5B635C` | Ink Muted       | Teks sekunder di latar terang                      |
| `--color-on-dark`             | `#EDEEE6` | On Dark         | Teks utama di latar gelap                          |
| `--color-on-dark-muted`       | `#A9B3A6` | On Dark Muted   | Teks sekunder di latar gelap                       |

**Warna transparan** (garis, hover, overlay):

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `--color-line-light` / `--color-line-light-strong` | `rgba(26,31,27,.14)` / `.32` | Garis tipis & border tombol di latar terang |
| `--color-line-dark` / `--color-line-dark-strong` | `rgba(237,238,230,.16)` / `.4` | Garis tipis & border tombol di latar gelap |
| `--color-hover-light` / `--color-hover-dark` | `rgba(…, .05)` / `.08` | Latar hover tombol ghost |
| `--color-overlay` | `rgba(20,32,26,.55)` | Overlay teks di atas foto |
| `--color-backdrop` | `rgba(20,32,26,.72)` | Backdrop modal |
| `--color-transparent-botanical` | `rgba(20,32,26,0)` | Awal gradasi foto Impact |

**Kontras (WCAG, dihitung):**

- Forest Green di atas Natural White = 5.70 : 1 (AA ✓)
- Natural White di atas Forest Green = 5.70 : 1 (AA ✓)
- Ink Muted di atas Natural White = 5.68 : 1 (AA ✓)
- Ink Muted / Forest Green di atas Mist Sage = 4.97 / 4.99 : 1 (AA ✓)
- On Dark Muted di atas Deep Botanical = 7.74 : 1 (AA ✓)
- Lichen hanya dipakai sebagai latar tombol dengan teks Deep Botanical, atau
  sebagai aksen di latar gelap — **tidak** untuk teks di latar terang.

**Aturan warna:**

- Maksimal satu elemen Lichen per layar.
- Warna status (error, sukses) untuk form/notifikasi ditentukan di Tahap 2 bila
  dibutuhkan.

### 3.2 Typography

**Keputusan final (D-02 di `docs/decisions.md`), dimuat dari Google Fonts:**

| Peran            | Font                    | Alasan                                                        |
| ---------------- | ----------------------- | ------------------------------------------------------------- |
| Display/heading  | **Fraunces** (variable) | Serif organik bernuansa editorial; berbeda dari kedua referensi sehingga EARTHORA punya identitas sendiri, tetap elegan di latar gelap. |
| Body & UI        | **Inter** (variable)    | Sangat terbaca di ukuran kecil, netral, cocok untuk artikel dan UI. |

Alternatif yang lebih dekat dengan referensi: semua sans (**Outfit** untuk
heading + **Inter** untuk body).

Fallback stack:

```
--font-display: "Fraunces", Georgia, "Times New Roman", serif;
--font-body: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
```

### 3.3 Font Hierarchy

Skala fluid memakai `clamp()` (mobile → desktop).

| Token          | Ukuran (mobile → desktop) | Line-height | Berat | Font    | Pemakaian                         |
| -------------- | ------------------------- | ----------- | ----- | ------- | --------------------------------- |
| `--text-hero`  | 44px → 88px               | 1.05        | 400   | Display | `h1` Hero                         |
| `--text-h2`    | 34px → 60px               | 1.08        | 400   | Display | Judul section                     |
| `--text-h3`    | 24px → 32px               | 1.2         | 500   | Display | Sub-judul, judul isu              |
| `--text-h4`    | 19px → 22px               | 1.3         | 600   | Body    | Judul card artikel                |
| `--text-lead`  | 18px → 21px               | 1.55        | 400   | Body    | Paragraf pembuka section          |
| `--text-body`  | 16px → 17px               | 1.65        | 400   | Body    | Paragraf, isi artikel             |
| `--text-small` | 14px                      | 1.5         | 400   | Body    | Caption, meta, sumber statistik   |
| `--text-label` | 12px, uppercase, `letter-spacing: 0.12em` | 1.4 | 600 | Body | Eyebrow label (hemat) |
| `--text-stat`  | 48px → 96px               | 1.0         | 300   | Display | Angka statistik                   |

Aturan: panjang baris paragraf maksimum **65–70 karakter** (`max-width: 65ch`).

Token line-height: `--leading-tight: 1.05` (hero, Join), `--leading-heading: 1.15`
(judul umum), `--leading-body: 1.65` (paragraf).

### 3.4 Spacing System

Basis 4px, token bernama berdasarkan kelipatan:

| Token        | Nilai  | | Token         | Nilai  |
| ------------ | ------ |-| ------------- | ------ |
| `--space-1`  | 4px    | | `--space-8`   | 32px   |
| `--space-2`  | 8px    | | `--space-12`  | 48px   |
| `--space-3`  | 12px   | | `--space-16`  | 64px   |
| `--space-4`  | 16px   | | `--space-24`  | 96px   |
| `--space-6`  | 24px   | | `--space-32`  | 128px  |

Spacing vertikal section: `--section-space: clamp(64px, 10vw, 144px)`.

### 3.5 Container Width

| Token                 | Nilai     | Pemakaian                               |
| --------------------- | --------- | --------------------------------------- |
| `--container-wide`    | 1360px    | Section dengan foto lebar               |
| `--container`         | 1200px    | Default                                 |
| `--container-narrow`  | 720px     | Isi artikel, teks panjang               |
| `--gutter`            | `clamp(16px, 4vw, 48px)` | Padding kiri-kanan       |
| `--header-height`     | 72px      | Tinggi navbar & `scroll-padding-top`    |

Layout memakai CSS Grid dengan rasio kolom per section (misalnya `7fr 5fr`,
`5fr 7fr`, `4fr 8fr`) agar komposisi asimetris tidak sama di setiap section.

### 3.6 Border Radius

Dipakai hemat agar tidak menjadi "rounded container everywhere".

| Token            | Nilai   | Pemakaian                                   |
| ---------------- | ------- | ------------------------------------------- |
| `--radius-sm`    | 4px     | Input, elemen kecil                         |
| `--radius-md`    | 12px    | Card artikel, gambar kecil                  |
| `--radius-lg`    | 24px    | Foto besar editorial, modal                 |
| `--radius-pill`  | 999px   | Tombol, chip kategori filter                |

Foto full-bleed tidak memakai radius.

### 3.7 Shadow

Desain EARTHORA mengandalkan warna dan foto, bukan bayangan.

| Token            | Nilai                                         | Pemakaian                   |
| ---------------- | --------------------------------------------- | --------------------------- |
| `--shadow-soft`  | `0 8px 24px rgba(20, 32, 26, 0.08)`           | Navbar saat di-scroll        |
| `--shadow-modal` | `0 24px 64px rgba(20, 32, 26, 0.24)`          | Modal detail artikel         |

### 3.8 Button Styles

| Varian            | Latar           | Teks             | Pemakaian                               |
| ----------------- | --------------- | ---------------- | --------------------------------------- |
| `.button--primary`| Forest Green    | Natural White    | Aksi utama di section terang            |
| `.button--accent` | Lichen          | Deep Botanical   | Satu CTA utama di section gelap         |
| `.button--ghost`  | Transparan, border 1px | Warna teks konteks | Aksi sekunder                     |
| `.button--link`   | Tanpa latar     | Forest Green + panah | Link "Read more" / "Explore"        |

Spesifikasi: tinggi minimal 48px (target sentuh), padding horizontal
`--space-6`, radius pill, `font-weight: 500`. Hover: perubahan warna latar
150ms; panah bergeser 4px. Focus: outline 2px offset 3px yang terlihat di
latar terang dan gelap.

### 3.9 Navigation Styles

- Navbar sticky, tinggi 72px, latar Natural White. Setelah di-scroll mendapat
  `--shadow-soft` (class `.is-scrolled`).
- Desktop: logo kiri, link kanan, satu tombol CTA ("Take Action", Forest Green).
- Mobile (< 1024px): tombol menu (teks "Menu" + ikon) membuka panel menu
  layar penuh berwarna Deep Botanical dengan link berukuran besar (font display)
  dan CTA berwarna Lichen.
- Link aktif sesuai section yang sedang terlihat diberi garis bawah tipis.

### 3.10 Card Guidelines

Card **hanya** dipakai untuk:

1. **Article card** — gambar (rasio 4:3), kategori (teks kecil, bukan badge
   berwarna), judul, ringkasan 2 baris, waktu baca. Seluruh card dapat diklik
   untuk membuka modal detail.

Tidak menggunakan card untuk: misi, langkah aksi, statistik, isu lingkungan.
Bagian-bagian tersebut memakai typography, garis pemisah tipis, angka besar,
dan foto.

Card artikel: tanpa border tebal, tanpa shadow default; hover = gambar
`scale(1.03)` di dalam container `overflow: hidden` + judul bergaris bawah.

### 3.11 Image Treatment

- **Gaya foto:** alami, cahaya lembut di section terang; low-key, fokus
  selektif, banyak bayangan di section gelap. Hindari foto stok yang tampak
  dipentaskan berlebihan.
- **Rasio:** hero 4:5 (potret) atau full-bleed 16:9; artikel 4:3; isu 3:4.
- **Overlay teks di atas foto:** foto pintu masuk Impact diberi gradasi dari
  transparan ke Deep Botanical agar teks memenuhi kontras AA dan foto menyatu
  dengan section (gradasi ini fungsional, bukan dekorasi).
- **Foto berlatar hitam di section gelap:** pakai `mix-blend-mode: lighten`
  dan beri latar `var(--section-bg)` pada container-nya (D-13).
- **Format & performa:** WebP (fallback JPG bila perlu), lebar maksimum 2000px
  untuk full-bleed, ±1200px untuk konten, ±800px untuk thumbnail. Target
  < 300KB per foto besar.
- Semua foto memiliki `alt` deskriptif dalam Bahasa Inggris.

### 3.12 Animation Principles

| Token               | Nilai                              | Pemakaian                     |
| ------------------- | ---------------------------------- | ----------------------------- |
| `--duration-fast`   | 150ms                              | Hover, warna                  |
| `--duration-base`   | 300ms                              | Buka/tutup menu, modal        |
| `--duration-slow`   | 700ms                              | Reveal saat scroll            |
| `--ease-out`        | `cubic-bezier(0.22, 1, 0.36, 1)`   | Default                       |

Prinsip:

- Animasi menjelaskan perubahan (menu terbuka, konten muncul), bukan hiasan.
- Reveal saat scroll: fade + geser 16–24px ke atas, satu kali per elemen.
- Hanya menganimasikan `opacity` dan `transform` (performa).
- `@media (prefers-reduced-motion: reduce)` mematikan reveal, parallax, dan
  transisi panjang.
- Tidak ada animasi berulang tanpa henti.

### 3.13 Responsive Breakpoints

Mobile-first dengan `min-width`:

| Nama   | Min-width | Target                                   |
| ------ | --------- | ---------------------------------------- |
| base   | 0         | Ponsel (uji di 360px)                    |
| `sm`   | 600px     | Ponsel besar / tablet kecil              |
| `md`   | 768px     | Tablet potret                            |
| `lg`   | 1024px    | Tablet lanskap / laptop — navbar desktop |
| `xl`   | 1280px    | Desktop                                  |

Catatan: CSS custom properties tidak bisa dipakai di dalam `@media`, jadi
nilai breakpoint ditulis langsung dan dicatat di tabel ini sebagai acuan.

---

## 4. Penerapan per Section (ringkas)

Detail konten ada di `docs/sitemap.md`.

| Section                 | Tema   | Komposisi kunci                                                       |
| ----------------------- | ------ | --------------------------------------------------------------------- |
| Hero                    | Terang | Headline besar kiri, satu foto potret besar kanan yang menembus tepi layar |
| Our Mission             | Terang | Teks editorial + foto besar; tiga pilar sebagai daftar bernomor bergaris tipis |
| Environmental Issues    | Terang | Tabs: daftar topik di kiri, foto + penjelasan di kanan                 |
| Environmental Impact    | Gelap  | Foto full-bleed sebagai pintu masuk; angka besar bersumber             |
| Take Action             | Gelap  | Angka besar tipis (01–05) + accordion tips; foto pakis sticky (desktop) |
| Learn & Discover        | Terang | Search + filter chip + grid card artikel + modal detail                |
| Join the Movement       | Gelap  | Headline besar, satu CTA Lichen, foto daun tropis yang menyatu dengan latar |
| Footer                  | Gelap  | Menyatu dengan Join the Movement                                       |

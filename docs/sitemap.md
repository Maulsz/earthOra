# Sitemap dan Perincian Section

EARTHORA versi pertama adalah **website satu halaman** (`index.html`). Setiap
section punya `id` sehingga bisa dicapai dari navbar. Detail artikel ditampilkan
dalam **modal** di halaman yang sama (lihat `docs/decisions.md`).

Semua teks yang tampil ke pengunjung ditulis dalam Bahasa Inggris. Copy final
ada di `index.html`; kutipan di dokumen ini adalah ringkasannya.

> Status: **Diimplementasikan (v1)** — 28 November 2026.

---

## 1. Urutan Section yang Direkomendasikan

> **Status: diterapkan** (lihat `docs/decisions.md` D-01).

| No | Section                  | `id`         | Tema   | Chapter cerita      |
| -- | ------------------------ | ------------ | ------ | ------------------- |
| 01 | Hero                     | `home`       | Terang | Understand          |
| 02 | Our Mission              | `mission`    | Terang | Understand          |
| 03 | Environmental Issues     | `issues`     | Terang | Understand          |
| 04 | Environmental Impact     | `impact`     | Gelap  | Evidence & Act      |
| 05 | Take Action              | `take-action`| Gelap  | Evidence & Act      |
| 06 | Learn & Discover         | `learn`      | Terang | Learn deeper        |
| 07 | Join the Movement        | `join`       | Gelap  | Join                |
| 08 | Footer                   | —            | Gelap  | Join                |

### Perubahan dari rencana awal dan alasannya

Rencana awal: Hero → Mission → Issues → Take Action → Learn → **Impact** → Join → Footer.

Rekomendasi: **Environmental Impact dipindah tepat setelah Environmental Issues.**

- **Alasan fungsional:** statistik adalah *bukti* dari isu yang baru dijelaskan.
  Alurnya menjadi *masalah → bukti → tindakan*, yang lebih meyakinkan daripada
  menampilkan data setelah daftar artikel.
- **Alasan desain:** Impact dan Take Action menjadi satu "chapter gelap" yang
  utuh (pintu masuk berupa foto full-bleed, lalu data, lalu aksi). Ritme
  terang/gelap menjadi **T T T | G G | T | G G** — empat blok yang jelas, bukan
  selang-seling yang terasa acak.

Tidak ada section yang digabung atau ditambah.

---

## 2. Navigasi (Navbar)

Link navbar (teks Inggris):

| Label          | Target         |
| -------------- | -------------- |
| Mission        | `#mission`     |
| Issues         | `#issues`      |
| Impact         | `#impact`      |
| Learn          | `#learn`       |
| **Take Action** (tombol CTA) | `#take-action` |

Logo "EARTHORA" mengarah ke `#home`. Join the Movement dicapai lewat CTA di
section lain dan footer, agar navbar tetap ringkas (5 item).

---

## 3. Perincian Section

### 01. Hero — `#home` (Terang)

**Tujuan:** menarik perhatian dan menjelaskan EARTHORA dalam 5 detik.

**Konten:**

- `h1` (draf): *"The Future of Our Planet Starts With Us."* — kata "Planet"
  diberi warna Forest Green.
- Deskripsi (draf): *"EARTHORA helps you understand the environmental challenges
  we face — and the simple, everyday actions that make a real difference."*
- CTA primer: **"Explore the Issues"** → `#issues`.
- CTA sekunder (link): **"Take Action"** → `#take-action`.
- Foto: satu foto alam potret besar di kanan, menembus tepi kanan layar.

**Komposisi:** asimetris 7/5 kolom; headline sangat besar; tanpa floating card
dan tanpa statistik (statistik punya section sendiri).

**Interaksi JS:** tidak ada selain navbar. Animasi masuk ringan via CSS.

---

### 02. Our Mission — `#mission` (Terang)

**Tujuan:** menjelaskan mengapa EARTHORA ada.

**Konten:**

- `h2` (draf): *"Small choices, shared by many, change the world."*
- Paragraf misi singkat.
- Tiga pilar sebagai daftar bernomor bergaris tipis (bukan card):
  1. **Protect Nature** — melindungi ekosistem dan keanekaragaman hayati.
  2. **Reduce Pollution** — mengurangi polusi udara, air, dan plastik.
  3. **Build Sustainable Communities** — kebiasaan berkelanjutan bersama.
- Satu foto editorial besar (posisi kiri — kebalikan dari Hero).

**Interaksi JS:** reveal saat scroll.

---

### 03. Environmental Issues — `#issues` (Terang)

**Tujuan:** edukasi inti tentang lima isu lingkungan.

**Topik (tab):**

1. Climate Change — kategori artikel `climate`
2. Deforestation — `forests`
3. Ocean Pollution — `oceans`
4. Biodiversity Loss — `biodiversity`
5. Air Pollution — `air`

**Setiap topik berisi:** foto, judul, penjelasan singkat (2–3 paragraf pendek),
2–3 poin "why it matters", dan tombol **"Read related articles"**.

**Komposisi:** desktop — daftar tab vertikal di kiri, panel konten (foto + teks)
di kanan. Mobile — tab horizontal yang bisa di-scroll, panel di bawahnya.

**Interaksi JS:**

- Komponen **tabs** dengan pola ARIA (`role="tablist"`, `aria-selected`,
  navigasi tombol panah).
- Tombol "Read related articles" mengatur filter artikel ke kategori topik
  tersebut lalu menggulir ke `#learn` (*akses menuju informasi lebih lengkap*).

**Konten disimpan di HTML** (bukan di data JS) agar tetap terbaca walau
JavaScript gagal dimuat.

---

### 04. Environmental Impact — `#impact` (Gelap)

**Tujuan:** menunjukkan bukti kondisi lingkungan dengan data nyata.

**Konten:**

- Foto full-bleed sebagai pintu masuk chapter gelap.
- `h2` (draf): *"The numbers behind the story."*
- 5 statistik — satu untuk setiap isu, urutannya sama dengan tabs Issues.
  **Setiap statistik memiliki:** angka, keterangan, lembaga sumber, tahun
  publikasi, tahun/periode data, dan tautan ke sumber.

| Angka | Keterangan | Sumber | Data |
| --- | --- | --- | --- |
| 1.55 °C | Suhu rata-rata global 2024 di atas baseline 1850–1900 | WMO (2025) | 2024 |
| 10.9 M ha / yr | Deforestasi rata-rata per tahun | FAO, Global Forest Resources Assessment 2025 | 2015–2025 |
| 1.7 million tonnes | Sampah plastik yang mencapai laut | OECD, Global Plastics Outlook (2022) | 2019 |
| 73 % | Penurunan rata-rata populasi satwa liar yang dipantau | WWF, Living Planet Report 2024 | 1970–2020 |
| 99 % | Penduduk dunia di wilayah yang tidak memenuhi pedoman kualitas udara WHO | WHO fact sheet (2024) | 2019 |

Semua angka diverifikasi langsung dari publikasi resmi pada 28 November 2026.

**Interaksi JS:** hanya animasi reveal. Animasi count-up tidak dipakai (D-10).

---

### 05. Take Action — `#take-action` (Gelap)

**Tujuan:** mengubah kesadaran menjadi tindakan sehari-hari.

**Konten:** lima aksi, masing-masing dengan angka besar tipis (01–05), judul,
satu kalimat ringkas, dan daftar tips praktis yang bisa dibuka:

1. Reduce Plastic Usage
2. Save Electricity
3. Plant More Trees
4. Use Reusable Products
5. Reduce Food Waste

**Komposisi:** foto pakis dramatis di kiri (sticky, hanya desktop — D-12),
daftar aksi di kanan.

**Interaksi:** **accordion** memakai elemen native `<details>`/`<summary>`
(tanpa JS) — lihat `docs/decisions.md` D-06.

---

### 06. Learn & Discover — `#learn` (Terang)

**Tujuan:** pusat artikel edukasi.

**Konten:**

- `h2` (draf): *"Learn & Discover"* + lead singkat.
- Kolom pencarian (`<input type="search">`, label "Search articles").
- Chip filter kategori: All, Climate, Forests, Oceans, Biodiversity, Air,
  Sustainable Living.
- Grid card artikel (1 kolom mobile, 2 tablet, 3 desktop).
- Teks hasil (draf): *"Showing 6 articles"* — diumumkan ke screen reader
  dengan `aria-live="polite"`.
- Empty state (draf): *"No articles match your search. Try another keyword or
  category."* + tombol **"Clear filters"**.
- Modal detail artikel: gambar, kategori, judul, waktu baca, isi artikel,
  sumber referensi, tombol tutup.

**Data:** 9 artikel di `js/data/articles.js`, minimal satu per kategori.
Fakta di dalam artikel wajib mengacu ke sumber yang dicantumkan.

**Interaksi JS:** render artikel, pencarian, filter kategori, modal detail,
menerima filter dari section Issues.

---

### 07. Join the Movement — `#join` (Gelap)

**Tujuan:** penutup emosional dan ajakan berkontribusi.

**Konten:**

- `h2` (draf): *"A better Earth starts with us."* (tagline).
- Paragraf ajakan singkat.
- CTA utama warna Lichen: **"Start With One Action"** → `#take-action`.
- CTA sekunder: **"Keep Learning"** → `#learn`.
- Tautan ke organisasi: UN Environment Programme, WWF, UN Decade on Restoration.
- Foto daun tropis berlatar gelap yang menyatu dengan section (D-13).

Tanpa formulir karena tidak ada backend (D-07).

---

### 08. Footer (Gelap, menyatu dengan Join)

**Konten:**

- Logo + tagline + deskripsi singkat project.
- Kolom navigasi: Explore (link section) dan Data Sources (WMO, FAO, OECD, WWF, WHO).
- Tidak ada ikon media sosial (D-08).
- Catatan: *"EARTHORA is an educational project."* + kredit foto.
- © tahun berjalan.

**Interaksi JS:** tahun di copyright dapat diisi otomatis dengan
`new Date().getFullYear()` (contoh sederhana manipulasi DOM).

# Sitemap dan Perincian Section

EARTHORA versi pertama adalah **website satu halaman** (`index.html`). Setiap
section punya `id` sehingga bisa dicapai dari navbar. Detail artikel ditampilkan
dalam **modal** di halaman yang sama (lihat `docs/decisions.md`).

Semua teks yang tampil ke pengunjung ditulis dalam Bahasa Inggris. Copy final
ada di `index.html`; kutipan di dokumen ini adalah ringkasannya.

> Status: **Diimplementasikan (v1)** — 28 November 2026.
> Komposisi diperbarui untuk **redesign v2** — 29 November 2026.

---

## 1. Urutan Section yang Direkomendasikan

> **Status: diterapkan** (lihat `docs/decisions.md` D-01).

Kolom **Bab** adalah nomor yang tampil di halaman (penanda bab & daftar isi
Hero). Hero adalah "sampul" sehingga tidak bernomor.

| Bab | Section                  | `id`         | Tema (v2)     | Chapter cerita      |
| --- | ------------------------ | ------------ | ------------- | ------------------- |
| —   | Hero (sampul)            | `home`       | Paper         | Understand          |
| 01  | Our Mission              | `mission`    | Paper         | Understand          |
| 02  | Environmental Issues     | `issues`     | Sage          | Understand          |
| 03  | Environmental Impact     | `impact`     | Deep Forest   | Evidence            |
| 04  | Take Action              | `take-action`| Paper         | Act                 |
| 05  | Learn & Discover         | `learn`      | Paper         | Learn deeper        |
| 06  | Join the Movement        | `join`       | Deep Forest   | Join                |
| —   | Footer                   | —            | Night Forest  | Join                |

### Perubahan dari rencana awal dan alasannya

Rencana awal: Hero → Mission → Issues → Take Action → Learn → **Impact** → Join → Footer.

Rekomendasi: **Environmental Impact dipindah tepat setelah Environmental Issues.**

- **Alasan fungsional:** statistik adalah *bukti* dari isu yang baru dijelaskan.
  Alurnya menjadi *masalah → bukti → tindakan*, yang lebih meyakinkan daripada
  menampilkan data setelah daftar artikel.
- **Alasan desain (v2):** latar terang adalah identitas utama. Deep green
  hanya dipakai untuk dua bab yang memang butuh suasana berbeda: bukti data
  (Impact) dan ajakan penutup (Join + footer). Take Action kembali terang
  karena isinya panduan praktis yang perlu nyaman dibaca. Pergantian
  terang/gelap tidak lagi menjadi aturan (D-15).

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
section lain, daftar isi Hero, dan footer, agar navbar tetap ringkas (5 item).
Di mobile & tablet, navigasi dibuka lewat tombol hamburger (tiga garis) dan
tampil sebagai dropdown di bawah header; setiap link diberi nomor bab
(01, 02, 03, 05).

---

## 3. Perincian Section

### Hero — `#home` (Paper)

**Tujuan:** menarik perhatian dan menjelaskan EARTHORA dalam 5 detik.

**Konten:**

- Kicker: *"Environmental Education Platform"*.
- `h1`: *"The future of our planet starts with us."*
- Deskripsi (draf): *"EARTHORA helps you understand the environmental challenges
  we face — and the simple, everyday actions that make a real difference."*
- CTA primer: **"Explore the Issues"** → `#issues`.
- CTA sekunder: **"Take Action"** → `#take-action`.
- Catatan sumber data (WMO, FAO, WWF, WHO, OECD).
- Foto hutan dengan caption *"Fig. 01 — Evergreen canopy seen from above…"*.
- Daftar isi *"In this journal"*: enam bab bernomor 01–06 (D-17).

**Komposisi:** sampul majalah — judul display penuh lebar (dua baris di
desktop), kolom pengantar 4/12 di kiri, foto 16:9 di 8/12 kanan, daftar isi di
bawah. Tanpa floating card dan tanpa statistik.

**Interaksi JS:** tidak ada selain navbar. Animasi masuk ringan via CSS.

---

### 01. Our Mission — `#mission` (Paper)

**Tujuan:** menjelaskan mengapa EARTHORA ada.

**Konten:**

- `h2` (draf): *"Small choices, shared by many, change the world."*
- Paragraf misi singkat.
- Tiga pilar sebagai daftar bernomor bergaris tipis (bukan card):
  1. **Protect Nature** — melindungi ekosistem dan keanekaragaman hayati.
  2. **Reduce Pollution** — mengurangi polusi udara, air, dan plastik.
  3. **Build Sustainable Communities** — kebiasaan berkelanjutan bersama.
- Satu foto potret di kiri dengan caption *"Fig. 02"*; di kanan judul + intro
  dan catatan **"How we work"** (tiga standar editorial: setiap angka bersumber,
  angka dikutip apa adanya, hal yang sering disalahpahami dijelaskan — D-23);
  pilar sebagai tiga kolom bergaris di bawahnya.

**Interaksi JS:** reveal saat scroll.

---

### 02. Environmental Issues — `#issues` (Sage)

**Tujuan:** edukasi inti tentang lima isu lingkungan.

**Topik (tab):**

1. Climate Change — kategori artikel `climate`
2. Deforestation — `forests`
3. Ocean Pollution — `oceans`
4. Biodiversity Loss — `biodiversity`
5. Air Pollution — `air`

**Setiap topik berisi:** foto, judul, penjelasan singkat (2–3 paragraf pendek),
2–3 poin "why it matters", dan tombol **"Read related articles"**.

**Komposisi:** tab horizontal bergaya pembatas halaman (nomor + nama, garis
hijau tebal untuk tab aktif); di mobile bisa digeser. Panel: foto 4:5 di 5/12
kiri, teks di 6/12 kanan dengan paragraf pembuka besar dan "Why it matters"
sebagai daftar bergaris.

**Interaksi JS:**

- Komponen **tabs** dengan pola ARIA (`role="tablist"`, `aria-selected`,
  navigasi tombol panah).
- Tombol "Read related articles" mengatur filter artikel ke kategori topik
  tersebut lalu menggulir ke `#learn` (*akses menuju informasi lebih lengkap*).

**Konten disimpan di HTML** (bukan di data JS) agar tetap terbaca walau
JavaScript gagal dimuat.

---

### 03. Environmental Impact — `#impact` (Deep Forest)

**Tujuan:** menunjukkan bukti kondisi lingkungan dengan data nyata.

**Konten:**

- Band foto pakis full-bleed di antara pengantar dan data (satu-satunya
  elemen full-bleed di halaman).
- Ledger data: statistik iklim ditonjolkan sangat besar, empat lainnya 2×2.
- Skala pemanasan di bawah statistik iklim: 2024 (1.55°C) vs estimasi
  pemanasan jangka panjang WMO (1.34–1.41°C) vs batas Perjanjian Paris
  (1.5°C dan 2°C), dengan judul *"One hot year is not the long-term trend"*.
  Sumber: WMO (2025) dan UNFCCC — The Paris Agreement (D-23).
  Setiap statistik diberi label topik (Climate Change, Deforestation, …).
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

### 04. Take Action — `#take-action` (Paper)

**Tujuan:** mengubah kesadaran menjadi tindakan sehari-hari.

**Konten:** lima aksi, masing-masing dengan angka besar tipis (01–05), judul,
satu kalimat ringkas, dan daftar tips praktis yang bisa dibuka:

1. Reduce Plastic Usage
2. Save Electricity
3. Plant More Trees
4. Use Reusable Products
5. Reduce Food Waste

**Komposisi:** judul, lead, dan foto pakis ber-caption *"Fig. 03"* sebagai
pengantar sticky di kiri (foto hanya desktop — D-12), daftar aksi di kanan.

**Interaksi:** **accordion** memakai elemen native `<details>`/`<summary>`
(tanpa JS) dengan animasi buka/tutup CSS — lihat `docs/decisions.md` D-06 dan D-21.

---

### 05. Learn & Discover — `#learn` (Paper)

**Tujuan:** pusat artikel edukasi.

**Konten:**

- `h2` (draf): *"Learn & Discover"* + lead singkat.
- Kolom pencarian (`<input type="search">`, label "Search articles").
- Chip filter kategori: All, Climate, Forests, Oceans, Biodiversity, Air,
  Sustainable Living.
- Grid card artikel (1 kolom mobile, 2 tablet, 3 desktop); artikel pertama
  tampil sebagai cerita utama 2×2 di desktop (D-17).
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

### 06. Join the Movement — `#join` (Deep Forest)

**Tujuan:** penutup emosional dan ajakan berkontribusi.

**Konten:**

- `h2` (draf): *"A better Earth starts with us."* (tagline).
- Paragraf ajakan singkat.
- CTA utama (tombol inverse, terang di atas hijau): **"Start With One Action"** → `#take-action`.
- CTA sekunder: **"Keep Learning"** → `#learn`.
- Tautan ke organisasi: UN Environment Programme, WWF, UN Decade on Restoration
  (daftar tiga kolom dengan ikon panah serong penanda situs luar).
- Foto daun tropis berlatar gelap yang menyatu dengan section (D-13).

Tanpa formulir karena tidak ada backend (D-07).

---

### Footer (Night Forest, menyatu dengan Join)

**Konten:**

- Logo + tagline + deskripsi singkat project.
- Kolom navigasi: Explore (link section) dan Data Sources (WMO, FAO, OECD, WWF, WHO).
- Tidak ada ikon media sosial (D-08).
- Catatan: *"EARTHORA is an educational project."* + kredit foto.
- Link **"Back to top ↑"** → `#home` (D-25).
- © tahun berjalan.

**Interaksi JS:** tahun di copyright dapat diisi otomatis dengan
`new Date().getFullYear()` (contoh sederhana manipulasi DOM).

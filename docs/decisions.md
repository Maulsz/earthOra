# Log Keputusan

Mencatat keputusan teknis dan desain beserta alasannya, agar developer dan AI
agent memahami **mengapa** project dibangun seperti ini.

Pada 28 November 2026 developer meminta pengerjaan dilanjutkan sampai selesai
tanpa menjawab satu per satu keputusan yang tertunda. Karena itu, keputusan
yang sebelumnya **Tertunda** diterapkan memakai **rekomendasi** dari laporan
Tahap 1. Semuanya dapat diubah developer kapan saja.

Status: **Diterapkan** · **Diterapkan (rekomendasi)** = memakai rekomendasi,
boleh ditinjau ulang · **Ditunda** = sengaja belum dikerjakan.

---

## Ringkasan

| ID | Topik | Status |
| --- | --- | --- |
| D-01 | Urutan section (Impact setelah Issues) | Diterapkan (rekomendasi) |
| D-02 | Font Fraunces + Inter via Google Fonts | Diterapkan (rekomendasi) |
| D-03 | ES Modules + local server | Diterapkan |
| D-04 | Foto dari Unsplash | Diterapkan (rekomendasi) |
| D-05 | Detail artikel sebagai modal `<dialog>` | Diterapkan |
| D-06 | Accordion Take Action dengan `<details>` | Diterapkan |
| D-07 | Join the Movement tanpa formulir | Diterapkan (rekomendasi) |
| D-08 | Tanpa ikon media sosial | Diterapkan (rekomendasi) |
| D-09 | Version control (git) | Ditunda — menunggu developer |
| D-10 | Animasi count-up statistik | Tidak diimplementasikan |
| D-11 | Struktur folder & pembagian CSS | Diterapkan |
| D-12 | Mobile: foto Take Action disembunyikan | Diterapkan |
| D-13 | `mix-blend-mode: lighten` untuk foto berlatar hitam | Diterapkan |
| D-14 | Waktu baca dihitung otomatis | Diterapkan |

---

## D-01 — Urutan section

Hero → Mission → Issues → **Impact** → Take Action → Learn → Join → Footer.
Alur *masalah → bukti → tindakan*; Impact + Take Action menjadi satu chapter
gelap. Detail: `docs/sitemap.md`.

## D-02 — Font

**Fraunces** (judul, serif organik editorial) + **Inter** (teks & UI), dimuat
dari Google Fonts dengan `display=swap` dan fallback `Georgia` / `system-ui`.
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

`<details>`/`<summary>` native: aksesibel tanpa JavaScript. Konsep JS sudah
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

Folder project belum menjadi repository git. **Rekomendasi:** `git init` lalu
commit per tahap. Tidak dilakukan karena belum ada persetujuan eksplisit.

## D-10 — Animasi count-up statistik

Tidak diimplementasikan. Angka statistik adalah fakta bersumber; menampilkannya
langsung lebih jujur dan lebih sederhana. Animasi reveal sudah memberi gerakan.

## D-11 — Struktur folder & pembagian CSS

CSS dibagi menjadi `variables` → `base` → `layout` → `components` → `sections`,
dimuat dengan lima `<link>` (urutan terlihat langsung di HTML).

## D-12 — Foto Take Action disembunyikan di layar < 1024px

Foto pakis gelap di layar kecil hanya menjadi area kosong panjang di atas daftar
aksi. Foto bersifat atmosferik sehingga diberi `alt=""` (dekoratif) dan hanya
tampil di desktop sebagai elemen sticky.

## D-13 — `mix-blend-mode: lighten`

Foto pakis (Take Action) dan daun (Join) berlatar hitam pekat, sedangkan
section berwarna Deep Botanical `#14201A`. `lighten` membuat hitam foto "hilang"
ke warna section sehingga tepi foto tidak terlihat sebagai kotak. Container
foto wajib diberi `background-color: var(--section-bg)` karena elemen sticky /
ber-`z-index` membuat stacking context terisolasi.

## D-14 — Waktu baca dihitung otomatis

`getReadingTime()` menghitung kata ÷ 200 kata/menit. Tidak disimpan di data agar
tidak bisa "salah ketik". Semua artikel saat ini 130–195 kata → "1 min read".

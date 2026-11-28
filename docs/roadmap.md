# Roadmap Pengembangan

> **Status: Tahap 1–7 selesai untuk versi pertama (v1).**
> Dikerjakan pada 28 November 2026 setelah developer meminta pengerjaan
> dilanjutkan sampai selesai. Beberapa pemeriksaan Tahap 7 masih perlu
> dilakukan developer — lihat `docs/testing.md` bagian 6.
>
> Untuk pengembangan berikutnya: setiap tahap diakhiri laporan dan persetujuan
> developer, dan dokumentasi diperbarui di setiap tahap.

---

## Tahap 1 — Project Foundation ✅

**Tujuan:** fondasi struktur, aturan, arah desain, dan rencana.
**Deliverables:** struktur folder, `AGENTS.md`, `CLAUDE.md`, `DESIGN-BRIEF.md`,
`README.md`, seluruh dokumen di `docs/`.

- [x] Deliverable ada dan konsisten.
- [x] Gambar referensi tidak diubah.
- [x] Developer memberi lampu hijau untuk melanjutkan.

## Tahap 2 — Design System ✅

**Tujuan:** token desain final dan komponen dasar.
**Deliverables:** `css/variables.css`, `css/base.css`, `css/components.css`,
`DESIGN-BRIEF.md` final.

- [x] Semua token `DESIGN-BRIEF.md` ada di `css/variables.css` dengan nilai sama.
- [x] Semua pasangan warna teks/latar lolos WCAG AA (lihat `docs/testing.md`).
- [x] Font termuat dengan fallback (Fraunces → Georgia, Inter → system-ui).

## Tahap 3 — Homepage Development ✅

**Tujuan:** HTML semantik + tampilan semua section.
**Deliverables:** `index.html`, `css/layout.css`, `css/sections.css`, 19 foto
WebP, data artikel bersumber, credits.

- [x] Semua section tampil sesuai `DESIGN-BRIEF.md`.
- [x] Konten statis terbaca tanpa JavaScript.
- [x] Setiap statistik punya sumber, tahun, dan tautan.
- [x] Setiap foto tercatat di credits README.
- [ ] Validasi W3C — belum dijalankan (lihat `docs/testing.md`).

## Tahap 4 — Feature Development ✅

**Deliverables:** `js/main.js`, `js/data/articles.js`, 5 modul di `js/modules/`,
dokumentasi pasangannya di `docs/code/`.

- [x] Semua fitur v1 berfungsi (lihat tabel fitur di README).
- [x] Tidak ada error di console.
- [x] Tidak ada penggunaan storage browser.
- [x] Setiap file JS punya dokumentasi 10 poin.

## Tahap 5 — Responsive Optimization ✅

- [x] Tidak ada overflow horizontal di 390, 820, dan 1440px.
- [x] Menu mobile, tabs, filter, dan modal bekerja di viewport mobile.
- [x] Komposisi disesuaikan untuk layar kecil (lihat D-12 dan `docs/testing.md`).

## Tahap 6 — Code Documentation ✅

- [x] Semua contoh kode identik dengan source (diverifikasi otomatis).
- [x] Jalur belajar di `docs/code/README.md`.
- [x] README diperbarui sebagai pintu masuk.

## Tahap 7 — Testing and Quality Audit ✅ (sebagian perlu developer)

**Deliverable:** `docs/testing.md`.

- [x] Uji fungsional, responsive, kontras, konsistensi kode.
- [ ] Lighthouse, W3C validator, screen reader nyata, Firefox/Safari —
      perlu dilakukan developer.
- [ ] Developer menyetujui rilis v1.

---

## Ide Pengembangan v1.x (tanpa backend)

Tidak wajib, hanya usulan:

- Self-host font agar tanpa dependensi eksternal (D-02).
- Gambar responsif dengan `srcset` untuk menghemat data di mobile.
- Halaman artikel terpisah (`article.html?id=...`) agar artikel bisa dibagikan.
- Artikel yang lebih panjang dan lebih banyak.

## Fitur Masa Depan (butuh backend & database)

**Tidak boleh dikerjakan di v1**, termasuk versi sementara dengan
`localStorage`/`sessionStorage`.

| Fitur | Kebutuhan utama |
| --- | --- |
| Eco Challenge | Backend untuk tantangan & partisipasi |
| Progress Tracker | Akun pengguna + database progres |
| User Activity History | Akun pengguna + database aktivitas |
| Persistent Eco Quiz Scores | Database skor |
| User Accounts | Autentikasi, keamanan data |
| Database-backed Environmental Impact Tracking | Database + sumber data terverifikasi |

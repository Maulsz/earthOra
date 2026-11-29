# Batasan dan Prioritas Project

Ringkasan batasan dan prioritas EARTHORA versi pertama. Aturan resmi ada di
`AGENTS.md`; dokumen ini menjelaskan **alasan** di balik aturan tersebut.

---

## 1. Prioritas

Tiga pilar yang sama penting:

| Pilar        | Ukuran keberhasilan                                                      |
| ------------ | ------------------------------------------------------------------------ |
| Desain       | Profesional, konsisten dengan design system, punya identitas sendiri     |
| Kode         | Bisa dibaca dan dipahami developer pemula tanpa menebak                  |
| Dokumentasi  | Setiap file JS punya penjelasan + contoh nyata dari source code          |

Jika harus memilih antara **kode yang pintar** dan **kode yang jelas**, pilih
yang jelas. Jika harus memilih antara **cepat selesai** dan **berkualitas**,
pilih berkualitas.

---

## 2. Batasan Teknologi dan Alasannya

| Batasan                               | Alasan                                                                 |
| ------------------------------------- | ---------------------------------------------------------------------- |
| Tanpa framework JS                    | Developer harus memahami DOM dan event secara langsung, tanpa lapisan abstraksi |
| Tanpa CSS framework / preprocessor    | Belajar CSS modern native (custom properties, grid, `clamp()`)         |
| Tanpa build tool / npm                | Project bisa dibuka dan dipahami tanpa konfigurasi tambahan            |
| Tanpa backend & database              | Ruang lingkup v1: website edukasi statis                               |
| Tanpa `localStorage`/`sessionStorage` | Menghindari "database palsu" di browser; fitur yang butuh penyimpanan menunggu backend |
| Library eksternal hanya jika perlu    | Setiap dependensi menambah hal yang harus dipahami & dipelihara        |

**Satu-satunya dependensi eksternal:** Google Fonts untuk memuat Bricolage
Grotesque, Instrument Sans, dan IBM Plex Mono (D-02). Ini bukan library
JavaScript; jika font gagal dimuat, website tetap berjalan dengan font
cadangan (font sistem).

---

## 3. Batasan Konten

- **Bahasa:** konten website dalam Bahasa Inggris; dokumentasi & komentar kode
  dalam Bahasa Indonesia.
- **Statistik:** tidak boleh ada angka palsu atau angka tanpa sumber. Setiap
  angka mencantumkan lembaga sumber, tahun data, dan tautan.
- **Artikel:** fakta di dalam artikel mengacu pada sumber yang dicantumkan di
  bagian "Sources" artikel tersebut.
- **Foto:** hanya foto dengan lisensi yang jelas; semua dicatat di credits.
- **Klaim organisasi:** EARTHORA adalah project edukasi. Jangan menampilkan
  klaim seolah-olah organisasi nyata (misalnya jumlah anggota, mitra, donasi,
  atau proyek yang tidak ada).

---

## 4. Batasan Ruang Lingkup v1

**Masuk v1:** responsive navigation, konten edukasi, informasi isu, penyajian
artikel, pencarian artikel, filter kategori, detail artikel, komponen UI
interaktif, layout responsif, smooth navigation & scrolling.

**Tidak masuk v1:** Eco Challenge, Progress Tracker, User Activity History,
Persistent Eco Quiz Scores, User Accounts, Database-backed Environmental Impact
Tracking.

**Juga tidak masuk v1 (kecuali disetujui):** formulir yang seolah-olah
mengirim data padahal tidak ada backend, newsletter, dark mode toggle,
multi-bahasa, halaman terpisah per artikel.

---

## 5. Batasan Proses

- Pekerjaan dilakukan per tahap roadmap; berhenti dan minta persetujuan di
  akhir setiap tahap.
- Dokumentasi ditulis bersamaan dengan kode.
- Acuan desain satu-satunya adalah `references/design/DESIGN-BRIEF.md`
  (gambar referensi v1 sudah dihapus atas instruksi developer, D-16).
- Desain mengikuti prinsip anti-AI-slop di `DESIGN-BRIEF.md` bagian 14.
- Laporan harus jujur: sebutkan yang belum selesai atau belum diuji.

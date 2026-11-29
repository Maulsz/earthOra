# Dokumentasi Kode

Folder ini berisi penjelasan mendalam untuk **setiap file JavaScript** EARTHORA.
Setiap file kode punya satu dokumen pasangan:

| Dokumen | File kode | Status |
| --- | --- | --- |
| [`main.md`](main.md) | `js/main.js` | Selesai |
| [`articles-data.md`](articles-data.md) | `js/data/articles.js` | Selesai |
| [`navigation.md`](navigation.md) | `js/modules/navigation.js` | Selesai |
| [`scroll-reveal.md`](scroll-reveal.md) | `js/modules/scroll-reveal.js` | Selesai |
| [`issue-tabs.md`](issue-tabs.md) | `js/modules/issue-tabs.js` | Selesai |
| [`articles.md`](articles.md) | `js/modules/articles.js` | Selesai |
| [`article-modal.md`](article-modal.md) | `js/modules/article-modal.js` | Selesai |

Semua contoh kode di dokumen-dokumen ini **disalin dari source code yang
sebenarnya**. Pada audit terakhir (29 November 2026, setelah redesign v2), setiap baris contoh kode
sudah dicek otomatis dan cocok dengan source.

---

## Jalur Belajar yang Disarankan

Urutan di bawah dimulai dari konsep paling sederhana:

1. **`main.md`** — modul, `import`, `querySelector`, `textContent`, guard clause.
2. **`articles-data.md`** — object, array, struktur data.
3. **`navigation.md`** — event listener, `classList`, atribut ARIA, event
   delegation, `matchMedia`, `IntersectionObserver`.
4. **`scroll-reveal.md`** — `IntersectionObserver` lebih dalam, kerja sama JS–CSS.
5. **`issue-tabs.md`** — `Array.from`, `switch`, keyboard, komunikasi antar-modul.
6. **`articles.md`** — state, `filter`/`map`/`find`, render, `innerHTML` vs
   `textContent`.
7. **`article-modal.md`** — `<dialog>`, `createElement`, destructuring, fokus.

Tips: buka file kode dan dokumennya berdampingan, lalu coba ubah sesuatu kecil
(misalnya `WORDS_PER_MINUTE`) dan lihat efeknya di browser.

---

## Template Dokumen (untuk file baru)

Salin template berikut untuk setiap file JavaScript baru. Kesepuluh bagian wajib diisi.

````markdown
# `<path/ke/file.js>`

> Fitur terkait: <nama fitur / section website>
> Terakhir disesuaikan dengan source code: <tanggal>

## 1. Tujuan File
## 2. Fungsi dan Tanggung Jawab
## 3. Konsep JavaScript yang Digunakan
## 4. Variabel Penting
| Nama | Tipe | Isi | Mengapa dibutuhkan |
## 5. Penjelasan Fungsi
## 6. Bagian Kode Penting
## 7. Alur Eksekusi
## 8. Contoh Kode
## 9. Penjelasan Contoh Kode
- **Apa** · **Mengapa** · **Bagaimana** · **Interaksi dengan HTML**
- **Saat pengguna berinteraksi** · **Hubungan dengan fitur website**
## 10. Hasil / Perilaku yang Diharapkan
````

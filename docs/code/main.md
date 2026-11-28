# `js/main.js`

> Fitur terkait: seluruh website (entry point) + tahun di footer
> Terakhir disesuaikan dengan source code: 28 November 2026

## 1. Tujuan File

`main.js` adalah **pintu masuk** semua JavaScript EARTHORA. Browser hanya memuat
satu file ini dari `index.html`; file inilah yang kemudian memanggil modul-modul
lain. Dengan begitu `index.html` cukup memiliki **satu** tag `<script>`.

## 2. Fungsi dan Tanggung Jawab

**Dikerjakan:**

- Mengimpor fungsi `init…()` dari setiap modul di `js/modules/`.
- Memanggil fungsi-fungsi tersebut dengan urutan yang benar.
- Mengisi tahun berjalan di footer.

**Tidak dikerjakan:** logika fitur (navigasi, tabs, artikel, modal). Semua itu
ada di modul masing-masing.

## 3. Konsep JavaScript yang Digunakan

| Konsep | Di mana |
| --- | --- |
| ES Modules (`import`) | Baris `import { initNavigation } from "./modules/navigation.js";` |
| Function declaration | `function setCurrentYear() { ... }` |
| Conditional (`if`) | Mengecek apakah elemen tahun ada |
| DOM: `querySelector`, `textContent` | Mencari & mengisi elemen tahun |
| Built-in object `Date` | `new Date().getFullYear()` |

## 4. Variabel Penting

| Nama | Tipe | Isi | Mengapa dibutuhkan |
| --- | --- | --- | --- |
| `yearElement` | `HTMLElement` atau `null` | `<span data-current-year>` di footer | Tempat menulis tahun |
| `currentYear` | `number` | Tahun saat ini, misalnya `2026` | Nilai yang ditampilkan |

## 5. Penjelasan Fungsi

### `setCurrentYear()`

- **Parameter:** tidak ada.
- **Nilai kembali:** tidak ada (`undefined`).
- **Kapan dipanggil:** sekali, di baris terakhir `main.js`.
- **Alasan:** tahun hak cipta di footer selalu terbarui tanpa diedit manual.

## 6. Bagian Kode Penting

```js
import { initNavigation } from "./modules/navigation.js";
import { initScrollReveal } from "./modules/scroll-reveal.js";
import { initIssueTabs } from "./modules/issue-tabs.js";
import { initArticleModal } from "./modules/article-modal.js";
import { initArticles } from "./modules/articles.js";
```

- `import { nama } from "path"` mengambil fungsi yang **diekspor** (`export`)
  oleh file lain.
- Path diawali `./` (relatif terhadap `main.js`) dan **wajib** memakai ekstensi
  `.js` — browser tidak menebak ekstensi seperti bundler.

```js
initNavigation();
initScrollReveal();
initIssueTabs();
initArticleModal();
initArticles();
setCurrentYear();
```

Urutan penting: `initArticleModal()` dipanggil **sebelum** `initArticles()`,
karena klik pada card artikel memanggil `openArticleModal()`; modal harus sudah
siap ketika card mulai bisa diklik.

## 7. Alur Eksekusi

```
Browser membaca index.html
        │
        ├─ <script type="module" src="js/main.js"> ditemukan di <head>
        │  (diunduh, tetapi BELUM dijalankan — module bersifat "defer")
        ▼
HTML selesai dibaca → semua elemen sudah ada di DOM
        │
        ▼
main.js berjalan:
  1. import → browser memuat navigation.js, scroll-reveal.js, ... dan
     js/data/articles.js (karena diimpor oleh modul lain)
  2. initNavigation() ... initArticles() dijalankan berurutan
  3. setCurrentYear() mengisi tahun di footer
        │
        ▼
Halaman siap menerima interaksi
```

## 8. Contoh Kode

```js
function setCurrentYear() {
  const yearElement = document.querySelector("[data-current-year]");

  // Jika elemen tidak ditemukan, hentikan fungsi tanpa error.
  if (!yearElement) {
    return;
  }

  const currentYear = new Date().getFullYear();
  yearElement.textContent = currentYear;
}
```

Pasangannya di `index.html`:

```html
<p>© <span data-current-year>2026</span> EARTHORA. Made for learning.</p>
```

## 9. Penjelasan Contoh Kode

- **Apa:** mengganti isi `<span data-current-year>` dengan tahun saat ini.
- **Mengapa:** footer selalu benar tanpa diedit. Angka `2026` di HTML tetap ada
  sebagai cadangan jika JavaScript gagal dimuat.
- **Bagaimana:** `document.querySelector("[data-current-year]")` mencari elemen
  pertama yang punya atribut `data-current-year`. `new Date()` membuat object
  tanggal sekarang, `.getFullYear()` mengambil tahunnya (number).
- **Interaksi dengan HTML:** memakai atribut `data-current-year` (bukan class),
  sesuai aturan project: atribut `data-*` untuk JavaScript, class untuk CSS.
- **Saat pengguna berinteraksi:** tidak ada — fungsi berjalan sekali saat
  halaman dimuat.
- **Hubungan dengan fitur:** bagian kecil dari footer, tetapi menjadi contoh
  paling sederhana dari pola yang dipakai semua modul: *cari elemen → cek ada →
  ubah DOM*.

`if (!yearElement) return;` disebut **guard clause**: jika elemen tidak ada
(`null`), fungsi berhenti lebih awal sehingga tidak terjadi error
`Cannot set properties of null`.

## 10. Hasil / Perilaku yang Diharapkan

- Footer menampilkan `© <tahun sekarang> EARTHORA. Made for learning.`
- **Uji manual:** buka DevTools → Console, ketik `new Date().getFullYear()` dan
  bandingkan dengan tahun di footer. Console tidak boleh menampilkan error.
- **Uji ES Module:** jika `index.html` dibuka dengan klik ganda (`file://`),
  console menampilkan error CORS dan fitur tidak berjalan — ini wajar. Jalankan
  lewat local server (lihat README).

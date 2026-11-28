# `js/modules/article-modal.js`

> Fitur terkait: detail artikel (modal)
> Terakhir disesuaikan dengan source code: 28 November 2026

## 1. Tujuan File

Menampilkan isi lengkap artikel dalam modal tanpa berpindah halaman, memakai
elemen HTML native `<dialog>`.

## 2. Fungsi dan Tanggung Jawab

**Dikerjakan:** mengisi modal (gambar, kategori, waktu baca, judul, paragraf,
sumber), membuka, menutup (tombol close, klik backdrop, `Escape`), mengunci
scroll halaman, dan mengembalikan fokus.

**Tidak dikerjakan:** memilih artikel mana yang dibuka (tugas `articles.js`).

## 3. Konsep JavaScript yang Digunakan

| Konsep | Di mana |
| --- | --- |
| `<dialog>` API: `showModal()`, `close()`, event `close` | Buka/tutup |
| `document.createElement`, `append`, `replaceChildren` | Membangun isi modal |
| `for...of` loop | `renderParagraphs` |
| Destructuring parameter | `sources.forEach(({ label, url }) => ...)` |
| Variabel modul (`let`) | `lastTriggerElement` |
| Perbandingan `event.target === modal.dialog` | Deteksi klik backdrop |
| `import` data | `CATEGORY_LABELS` |

## 4. Variabel Penting

| Nama | Tipe | Isi | Mengapa dibutuhkan |
| --- | --- | --- | --- |
| `modal.dialog` | HTMLDialogElement | `<dialog data-article-modal>` | Modal itu sendiri |
| `modal.scrollArea` | HTMLElement | `[data-modal-scroll]` | Di-reset ke atas setiap dibuka |
| `modal.media` | HTMLElement | `[data-modal-media]` | Wadah `<img>` yang dibuat JS |
| `modal.content` | HTMLElement | `[data-modal-content]` | Wadah paragraf |
| `modal.sources` / `modal.sourcesList` | HTMLElement | Blok & daftar sumber | Disembunyikan bila kosong |
| `lastTriggerElement` | HTMLElement atau `null` | Tombol card yang diklik | Fokus dikembalikan ke sini |

## 5. Penjelasan Fungsi

| Fungsi | Parameter | Keterangan |
| --- | --- | --- |
| `initArticleModal()` (export) | – | Ambil elemen, pasang 3 listener |
| `openArticleModal(article, readingTime, triggerElement)` (export) | object, number, element | Isi → `showModal()` → kunci scroll |
| `closeArticleModal()` | – | `dialog.close()` |
| `fillModalContent(article, readingTime)` | – | Memanggil 3 fungsi render + `textContent` |
| `renderImage(article)` | object | Membuat `<img>` baru |
| `renderParagraphs(paragraphs)` | array string | Membuat `<p>` |
| `renderSources(sources)` | array object | Membuat `<li><a>` atau menyembunyikan blok |
| `handleBackdropClick(event)` | Event | Tutup jika backdrop diklik |
| `handleDialogClose()` | – | Buka kunci scroll, kembalikan fokus |

## 6. Bagian Kode Penting

**Mengapa `<dialog>` + `showModal()`?** Membuat modal yang aksesibel secara
manual butuh banyak kode: *focus trap*, menutup dengan `Escape`, backdrop,
membuat konten belakang tidak bisa diklik. `showModal()` memberikan semuanya
secara native. Sesuai prinsip project: **fitur native dulu**.

**Satu titik untuk semua cara menutup:**

```js
// Event "close" terpicu dengan cara APA PUN modal ditutup
// (tombol close, klik backdrop, atau tombol Escape).
modal.dialog.addEventListener("close", handleDialogClose);
```

Tombol `Escape` ditangani browser dan tidak melewati fungsi kita. Dengan
mendengarkan event `close`, pembersihan (buka kunci scroll, kembalikan fokus)
tetap berjalan apa pun cara penutupannya.

**Deteksi klik backdrop:**

```js
function handleBackdropClick(event) {
  if (event.target === modal.dialog) {
    closeArticleModal();
  }
}
```

CSS membuat `<dialog>` tanpa padding dan kontennya mengisi penuh. Klik di dalam
konten → `event.target` adalah elemen anak (paragraf, gambar...). Klik di
backdrop → browser melaporkan `<dialog>` itu sendiri sebagai target.

## 7. Alur Eksekusi

```
initArticleModal()
 └─ listener: click (close button), click (dialog/backdrop), close (dialog)

articles.js: klik card → openArticleModal(article, 1, tombolCard)
 ├─ lastTriggerElement = tombolCard
 ├─ fillModalContent
 │    ├─ textContent: kategori, "1 min read", judul
 │    ├─ renderImage       → <img> baru menggantikan yang lama
 │    ├─ renderParagraphs  → <p> × jumlah paragraf
 │    └─ renderSources     → <li><a> × jumlah sumber (atau blok disembunyikan)
 ├─ dialog.showModal()     → modal + backdrop tampil, fokus pindah ke tombol close
 ├─ body.is-scroll-locked
 └─ scrollArea.scrollTop = 0

Pengguna tekan Escape / klik × / klik backdrop
 └─ dialog tertutup → event "close" → handleDialogClose
      ├─ hapus is-scroll-locked
      └─ tombolCard.focus()   → pengguna kembali ke posisinya semula
```

## 8. Contoh Kode

```js
function renderParagraphs(paragraphs) {
  // Kosongkan isi artikel sebelumnya.
  modal.content.replaceChildren();

  for (const paragraphText of paragraphs) {
    const paragraph = document.createElement("p");
    paragraph.textContent = paragraphText;
    modal.content.append(paragraph);
  }
}
```

```js
function renderSources(sources) {
  modal.sourcesList.replaceChildren();

  if (sources.length === 0) {
    modal.sources.hidden = true;
    return;
  }

  modal.sources.hidden = false;

  // Destructuring: { label, url } langsung mengambil dua properti
  // dari setiap object sumber.
  sources.forEach(({ label, url }) => {
    const listItem = document.createElement("li");
    const link = document.createElement("a");

    link.href = url;
    link.textContent = label;

    listItem.append(link);
    modal.sourcesList.append(listItem);
  });
}
```

## 9. Penjelasan Contoh Kode

- **Apa:** membangun elemen DOM satu per satu dari data artikel.
- **Mengapa `createElement` (bukan template + `innerHTML` seperti card):**
  project sengaja memperlihatkan **dua cara** membuat elemen. `createElement` +
  `textContent` lebih panjang, tetapi tidak pernah menafsirkan teks sebagai
  HTML, dan setiap langkahnya terlihat jelas — cocok untuk belajar cara kerja DOM.
- **`replaceChildren()` tanpa argumen:** menghapus semua isi lama. Tanpa ini,
  paragraf artikel sebelumnya akan menumpuk.
- **`for...of`:** loop yang membaca setiap nilai array secara langsung (tidak
  perlu indeks).
- **Destructuring `({ label, url })`:** sama dengan menulis
  `(source) => { const label = source.label; const url = source.url; }`.
- **Early return di `renderSources`:** artikel "Starting a Local Clean-Up" tidak
  punya sumber → judul "Sources" disembunyikan, bukan tampil kosong.
- **Interaksi dengan HTML:** semua target memakai atribut `data-modal-*` di dalam
  `<dialog data-article-modal>` pada akhir `index.html`.
- **Hubungan dengan fitur:** memenuhi fitur v1 "Article detail interaction".

## 10. Hasil / Perilaku yang Diharapkan

| Uji manual | Hasil |
| --- | --- |
| Klik card "Why Biodiversity Is Earth’s Safety Net" | Modal terbuka: foto penyu, 4 paragraf, 2 sumber |
| Scroll halaman saat modal terbuka | Halaman belakang tidak bergerak |
| Tekan `Escape` | Modal tertutup, fokus kembali ke judul card |
| Klik area gelap di luar modal | Modal tertutup |
| Buka "Small Groups, Big Impact" | Tidak ada bagian "Sources" |
| Buka artikel panjang, scroll ke bawah, tutup, buka artikel lain | Modal mulai dari atas |

# `js/data/articles.js`

> Fitur terkait: Learn & Discover (daftar artikel, pencarian, filter, modal)
> Terakhir disesuaikan dengan source code: 28 November 2026

## 1. Tujuan File

Menyimpan **data** artikel EARTHORA di satu tempat, terpisah dari logika.
Menambah artikel baru cukup dengan menambah satu object ke array — tanpa
menyentuh HTML maupun kode fitur.

## 2. Fungsi dan Tanggung Jawab

**Dikerjakan:** mengekspor dua data:

- `CATEGORY_LABELS` — peta slug kategori → label tampilan.
- `articles` — array berisi 9 object artikel.

**Tidak dikerjakan:** tidak ada fungsi, tidak ada akses DOM. File ini murni data.

## 3. Konsep JavaScript yang Digunakan

| Konsep | Di mana |
| --- | --- |
| Object literal | `CATEGORY_LABELS`, setiap artikel |
| Array of objects | `articles` |
| Nested array & object | `content` (array string), `sources` (array object) |
| Data types | string (`title`), array (`content`), object (`sources[0]`) |
| `export const` | Membuat data bisa diimpor modul lain |

## 4. Variabel Penting

| Nama | Tipe | Isi | Mengapa dibutuhkan |
| --- | --- | --- | --- |
| `CATEGORY_LABELS` | `Object` | `{ climate: "Climate", ..., living: "Sustainable Living" }` | Slug dipakai di kode & HTML, label dipakai di tampilan |
| `articles` | `Array<Object>` | 9 artikel | Sumber data render, pencarian, filter, modal |

**Properti setiap artikel:**

| Properti | Tipe | Keterangan |
| --- | --- | --- |
| `id` | string | Unik; ditulis ke `data-article-id` pada card |
| `title` | string | Judul |
| `category` | string | Slug, harus ada di `CATEGORY_LABELS` |
| `excerpt` | string | Ringkasan untuk card |
| `image`, `imageAlt` | string | Path gambar & teks alternatif |
| `content` | array of string | Satu string = satu paragraf |
| `sources` | array of `{ label, url }` | Boleh kosong (`[]`) |

Waktu baca **tidak** disimpan di data; dihitung otomatis oleh
`getReadingTime()` di `js/modules/articles.js` dari jumlah kata `content`.

## 5. Penjelasan Fungsi

File ini tidak memiliki fungsi (sengaja). Memisahkan data dari logika membuat
keduanya lebih mudah dipahami dan diubah secara terpisah.

## 6. Bagian Kode Penting

```js
export const CATEGORY_LABELS = {
  climate: "Climate",
  forests: "Forests",
  oceans: "Oceans",
  biodiversity: "Biodiversity",
  air: "Air",
  living: "Sustainable Living",
};
```

Key object (misalnya `living`) adalah **slug**: pendek, huruf kecil, tanpa
spasi — aman dipakai di atribut HTML `data-category-filter="living"`. Nilainya
(`"Sustainable Living"`) adalah teks yang dibaca pengunjung. Cara membaca label:
`CATEGORY_LABELS["living"]` atau `CATEGORY_LABELS[article.category]`.

## 7. Alur Eksekusi

```
main.js → import articles.js (modul) → import data/articles.js
                                     → import article-modal.js → import data/articles.js
```

Walau diimpor oleh dua modul, file data **hanya dijalankan sekali**. Browser
menyimpan hasil modul dan memberikan object yang sama ke semua pengimpor.

## 8. Contoh Kode

Satu object artikel (dipersingkat — isi `content` dipotong):

```js
{
  id: "where-does-our-plastic-go",
  title: "Where Does Our Plastic Go?",
  category: "oceans",
  excerpt:
    "Only a small share of plastic waste is recycled. Follow the journey of the rest — all the way to the sea.",
  image: "assets/images/article-beach-litter.webp",
  imageAlt: "Plastic bottles, a can and a tangled fishing net washed up on a sandy beach",
  content: [
    "The world is producing more plastic waste than ever. According to the OECD’s Global Plastics Outlook, plastic waste more than doubled from 156 million tonnes in 2000 to 353 million tonnes in 2019.",
    // ... paragraf lainnya
  ],
  sources: [
    {
      label: "OECD — Plastic pollution is growing relentlessly as waste management and recycling fall short (2022)",
      url: "https://www.oecd.org/en/about/news/press-releases/2022/02/plastic-pollution-is-growing-relentlessly-as-waste-management-and-recycling-fall-short.html",
    },
  ],
},
```

## 9. Penjelasan Contoh Kode

- **Apa:** satu artikel direpresentasikan sebagai satu object.
- **Mengapa object:** setiap artikel punya banyak informasi bernama
  (judul, kategori, gambar...). Object menyimpan nilai dengan **nama**
  sehingga kode bisa menulis `article.title` daripada mengingat urutan.
- **Mengapa array:** ada banyak artikel dengan bentuk sama. Array memungkinkan
  method seperti `filter()`, `map()`, `find()` di `articles.js`.
- **Interaksi dengan HTML:** `category` harus sama dengan nilai
  `data-category-filter` pada tombol filter di `index.html`; `id` ditulis ke
  `data-article-id` pada tombol di setiap card.
- **Saat pengguna berinteraksi:** data ini dibaca setiap kali pengguna mengetik
  atau memilih kategori (difilter), dan saat card diklik (dicari dengan `find`).
- **Hubungan dengan fitur:** seluruh section Learn & Discover dan modal detail
  dibangun dari data ini.

**Aturan konten:** setiap fakta/angka di `content` harus berasal dari sumber di
`sources`. Artikel panduan praktis tanpa angka boleh memiliki `sources: []`;
modal otomatis menyembunyikan bagian "Sources".

## 10. Hasil / Perilaku yang Diharapkan

- 9 card artikel tampil di section Learn & Discover.
- **Cara menambah artikel:** salin satu object, ganti `id` (harus unik), isi
  properti lain, tambahkan gambar 800×600 ke `assets/images/`, catat credit foto
  di README. Muat ulang halaman → card baru muncul otomatis.
- **Uji manual:** di Console, `import("./js/data/articles.js").then(m => console.log(m.articles.length))`
  harus menampilkan `9`.

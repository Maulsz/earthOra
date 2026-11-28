# `js/modules/articles.js`

> Fitur terkait: Learn & Discover — render artikel, pencarian, filter kategori
> Terakhir disesuaikan dengan source code: 28 November 2026

## 1. Tujuan File

Modul terbesar dan paling penting untuk belajar. File ini mengubah **data**
(`js/data/articles.js`) menjadi **tampilan** (card artikel), lalu memperbarui
tampilan tersebut setiap kali pengguna mencari atau memilih kategori.

## 2. Fungsi dan Tanggung Jawab

**Dikerjakan:**

- Menyimpan state filter (`articleState`).
- Pencarian teks (judul, ringkasan, nama kategori), tidak peka huruf besar/kecil.
- Filter kategori (tombol chip).
- Render card artikel, pesan jumlah hasil, dan *empty state*.
- Menghitung waktu baca.
- Membuka modal saat card diklik (memanggil `article-modal.js`).
- Menyediakan `showArticlesByCategory()` untuk `issue-tabs.js`.

**Tidak dikerjakan:** isi & perilaku modal (di `article-modal.js`).

## 3. Konsep JavaScript yang Digunakan

| Konsep | Di mana |
| --- | --- |
| Object sebagai state | `articleState` |
| Array methods: `filter`, `map`, `join`, `find`, `includes` | `getFilteredArticles`, `renderArticles`, `handleArticleClick`, `matchesSearch` |
| String methods: `trim`, `toLowerCase`, `split` | `matchesSearch`, `getReadingTime` |
| Template literal multi-baris | `createArticleCardHtml` |
| `innerHTML` vs `textContent` | `renderArticles` vs `updateStatus` |
| Event `input` & `click` | Pencarian & filter |
| Event delegation | `handleArticleClick` |
| `dataset` | `data-category-filter`, `data-article-id` |
| `Math.ceil`, `Math.max` | Waktu baca |
| Logical AND `&&` | Menggabungkan dua filter |
| `export` beberapa fungsi | `initArticles`, `showArticlesByCategory` |

## 4. Variabel Penting

| Nama | Tipe | Isi | Mengapa dibutuhkan |
| --- | --- | --- | --- |
| `WORDS_PER_MINUTE` | number | `200` | Dasar perhitungan waktu baca |
| `articleState.searchQuery` | string | Teks yang diketik | Filter pencarian |
| `articleState.activeCategory` | string | `"all"` atau slug | Filter kategori |
| `elements.list` | HTMLElement | `[data-article-list]` | Tempat card dirender |
| `elements.searchInput` | HTMLInputElement | `[data-article-search]` | Sumber kata kunci |
| `elements.filterButtons` | NodeList | `[data-category-filter]` | Chip kategori |
| `elements.status` | HTMLElement | `[data-article-status]` (`aria-live`) | Pesan jumlah hasil |
| `elements.emptyState` | HTMLElement | `[data-article-empty]` | Pesan "No articles found" |
| `elements.clearButton` | HTMLElement | `[data-clear-filters]` | Reset filter |
| `elements.heading` | HTMLElement | `[data-learn-heading]` | Target gulir & fokus |

## 5. Penjelasan Fungsi

| Fungsi | Parameter → Kembali | Peran |
| --- | --- | --- |
| `initArticles()` (export) | – | Ambil elemen, pasang listener, render pertama |
| `showArticlesByCategory(category)` (export) | string | Dipanggil dari tabs isu |
| `handleSearchInput(event)` | Event | Update `searchQuery` |
| `handleFilterClick(event)` | Event | Update `activeCategory` |
| `handleArticleClick(event)` | Event | Cari artikel → buka modal |
| `resetFilters()` | – | Kembali ke kondisi awal |
| `getFilteredArticles(allArticles, state)` | array, object → array | **Fungsi murni**: inti filter |
| `matchesCategory(article, category)` | → boolean | Cek kategori |
| `matchesSearch(article, query)` | → boolean | Cek kata kunci |
| `getReadingTime(article)` | → number | Menit baca |
| `updateArticles()` | – | Filter → render → status |
| `renderArticles(articleList)` | array | Tulis card ke DOM |
| `createArticleCardHtml(article)` | object → string | Template HTML satu card |
| `updateFilterButtons()` | – | Sinkron `aria-pressed` |
| `updateStatus(count)` | number | Tulis "Showing N articles…" |

## 6. Bagian Kode Penting

**Pola "state → render":**

```js
function updateArticles() {
  const filteredArticles = getFilteredArticles(articles, articleState);

  renderArticles(filteredArticles);
  updateStatus(filteredArticles.length);
}
```

Semua event handler mengikuti pola yang sama: **ubah state, lalu panggil
`updateArticles()`**. Tampilan tidak pernah diubah langsung dari handler. Karena
itu, tidak peduli dari mana perubahan datang (ketik, klik chip, tombol "Clear
filters", atau tabs isu), hasil di layar selalu konsisten dengan state.

**Dua filter digabung dengan `&&`:**

```js
function getFilteredArticles(allArticles, state) {
  return allArticles.filter((article) => {
    return matchesCategory(article, state.activeCategory) && matchesSearch(article, state.searchQuery);
  });
}
```

`filter()` membuat **array baru** berisi elemen yang callback-nya mengembalikan
`true`. Array `articles` asli tidak berubah. Artikel lolos hanya jika cocok
kategori **dan** cocok pencarian.

**`innerHTML` vs `textContent` — keputusan keamanan:**

```js
// innerHTML aman di sini karena SEMUA data berasal dari file internal
// js/data/articles.js, bukan dari ketikan pengguna.
elements.list.innerHTML = cardsHtml;
```

```js
// textContent (bukan innerHTML) karena pesan ini berisi ketikan pengguna.
elements.status.textContent = `${message}.`;
```

Pesan status berisi kata kunci yang diketik pengguna. Jika memakai `innerHTML`,
pengguna bisa mengetik `<img src=x onerror=alert(1)>` dan kode itu akan
dijalankan (serangan XSS). `textContent` menampilkannya sebagai teks biasa.
(Sudah diuji: yang tampil adalah teks `&lt;img ...&gt;`, bukan gambar.)

## 7. Alur Eksekusi

```
initArticles()
 ├─ ambil elemen (berhenti jika elemen utama tidak ada)
 ├─ listener: input (search), click (setiap chip), click (list, delegation), click (clear)
 └─ updateArticles() → 9 card + "Showing 9 articles."

Pengguna mengetik "plastic"
 └─ handleSearchInput → state.searchQuery = "plastic" → updateArticles()
      ├─ getFilteredArticles → 2 artikel
      ├─ renderArticles      → 2 card, empty state disembunyikan
      └─ updateStatus        → "Showing 2 articles for “plastic”."
                               (aria-live → dibacakan screen reader)

Pengguna klik chip "Forests"
 └─ handleFilterClick → activeCategory = "forests"
      → updateFilterButtons (aria-pressed) → updateArticles()
      → 0 artikel → empty state + tombol "Clear filters" tampil

Pengguna klik card
 └─ handleArticleClick → closest("[data-article-id]") → articles.find(...)
      → openArticleModal(article, getReadingTime(article), tombol)
```

## 8. Contoh Kode

```js
function matchesSearch(article, query) {
  // trim() membuang spasi di awal/akhir; toLowerCase() membuat pencarian
  // tidak peka huruf besar/kecil ("Plastic" = "plastic").
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === "") {
    return true;
  }

  const categoryLabel = CATEGORY_LABELS[article.category];
  const searchableText = `${article.title} ${article.excerpt} ${categoryLabel}`.toLowerCase();

  return searchableText.includes(normalizedQuery);
}
```

```js
function renderArticles(articleList) {
  // map() mengubah setiap object artikel menjadi string HTML,
  // join("") menggabungkan semua string menjadi satu.
  const cardsHtml = articleList.map(createArticleCardHtml).join("");

  // innerHTML aman di sini karena SEMUA data berasal dari file internal
  // js/data/articles.js, bukan dari ketikan pengguna.
  elements.list.innerHTML = cardsHtml;

  // Tampilkan pesan "No articles found" hanya jika hasilnya kosong.
  elements.emptyState.hidden = articleList.length > 0;
}
```

```js
function getReadingTime(article) {
  const fullText = article.content.join(" ");
  // split(/\s+/) memecah teks di setiap spasi/baris baru → array kata.
  const wordCount = fullText.split(/\s+/).length;
  const minutes = Math.ceil(wordCount / WORDS_PER_MINUTE);

  return Math.max(1, minutes);
}
```

## 9. Penjelasan Contoh Kode

**`matchesSearch`**

- **Apa:** mengecek apakah kata kunci muncul di judul, ringkasan, atau nama
  kategori.
- **Mengapa digabung jadi satu string:** cukup satu `includes()` daripada tiga
  pengecekan terpisah. Nama kategori ikut dicari, sehingga mengetik "ocean"
  juga menemukan artikel kategori Oceans.
- **Kasus kosong:** jika kolom kosong (atau hanya spasi), semua artikel lolos.

**`renderArticles`**

- **Apa:** mengganti seluruh isi daftar artikel.
- **Bagaimana:** `articleList.map(createArticleCardHtml)` memanggil
  `createArticleCardHtml(article)` untuk setiap artikel dan mengumpulkan hasilnya
  menjadi array string; `join("")` menyatukannya tanpa pemisah.
- **`emptyState.hidden = articleList.length > 0`:** ekspresi perbandingan
  menghasilkan boolean langsung. Jika ada artikel (`true`) → empty state
  disembunyikan.
- **Mengapa render ulang semua card:** dengan 9 artikel, membuat ulang semuanya
  sangat cepat dan jauh lebih sederhana daripada menambah/menghapus card satu
  per satu. Karena card dibuat ulang, listener klik dipasang di container
  (event delegation), bukan di card.

**`getReadingTime`**

- `join(" ")` menggabungkan paragraf, `split(/\s+/)` memecah di setiap spasi
  (regex `\s+` = satu atau lebih karakter spasi), `.length` = jumlah kata.
- `Math.ceil` membulatkan ke atas (143 kata → 1 menit), `Math.max(1, ...)`
  menjamin minimal 1 menit. Artikel EARTHORA saat ini 130–195 kata, sehingga
  semuanya menampilkan "1 min read" — hasil perhitungan yang memang benar.

**Interaksi dengan HTML:** chip memakai `data-category-filter="forests"`
(dibaca dengan `dataset.categoryFilter` — tanda hubung menjadi camelCase), card
memakai `data-article-id`. **Interaksi dengan CSS:** `.chip[aria-pressed="true"]`
memberi warna chip aktif.

**Hubungan dengan fitur:** memenuhi fitur v1 "Article presentation", "Article
search", dan "Article category filtering".

## 10. Hasil / Perilaku yang Diharapkan

| Uji manual | Hasil |
| --- | --- |
| Muat halaman | 9 card, "Showing 9 articles." |
| Ketik `PLASTIC` | 2 card, "Showing 2 articles for “PLASTIC”." |
| Klik chip "Forests" (pencarian masih "plastic") | Empty state + tombol "Clear filters" |
| Klik "Clear filters" | 9 card, chip "All" aktif, fokus di kolom pencarian |
| Klik "Read related articles" di tab Deforestation | Filter Forests, 2 card, judul Learn terfokus |
| Ketik `<b>hi</b>` | Pesan status menampilkan teks `<b>hi</b>` apa adanya |
| Muat ulang halaman | Filter kembali ke awal (tidak ada penyimpanan) |

# `js/modules/issue-tabs.js`

> Fitur terkait: section Environmental Issues (tabs) + tombol "Read related articles"
> Terakhir disesuaikan dengan source code: 28 November 2026

## 1. Tujuan File

Mengubah lima panel isu lingkungan menjadi komponen **tabs** yang bisa
dipakai dengan mouse, sentuhan, dan keyboard, serta menghubungkan setiap isu ke
artikel terkait di section Learn & Discover.

## 2. Fungsi dan Tanggung Jawab

**Dikerjakan:**

- Menampilkan satu panel dan menyembunyikan yang lain.
- Menyinkronkan `aria-selected` dan `tabindex` setiap tab.
- Navigasi keyboard: panah kiri/kanan/atas/bawah, `Home`, `End`.
- Menjalankan filter artikel lewat `showArticlesByCategory()`.

**Tidak dikerjakan:** isi panel (ditulis di HTML) dan tampilan tab (CSS).

## 3. Konsep JavaScript yang Digunakan

| Konsep | Di mana |
| --- | --- |
| `import` fungsi dari modul lain | `showArticlesByCategory` dari `articles.js` |
| `Array.from()` | NodeList → array agar bisa `indexOf()` |
| Arrow function sebagai listener | `tab.addEventListener("click", () => { ... })` |
| `switch` statement | `handleTabKeydown` |
| Conditional / ternary sederhana | Indeks berikutnya saat berputar |
| `dataset` | `button.dataset.relatedCategory` |
| Properti `hidden`, `tabIndex` | Menyembunyikan panel, roving tabindex |
| `event.preventDefault()` | Mencegah halaman ikut scroll saat tombol panah |

## 4. Variabel Penting

| Nama | Tipe | Isi | Mengapa dibutuhkan |
| --- | --- | --- | --- |
| `tabContainer` | HTMLElement | `[data-issue-tabs]` | Batas pencarian elemen |
| `tabs` | Array | 5 tombol `[data-issue-tab]` | Diatur status aktifnya |
| `panels` | Array | 5 `[data-issue-panel]` | Ditampilkan/disembunyikan |
| `relatedButtons` | NodeList | `[data-related-category]` | Penghubung ke artikel |
| `targetPanelId` | string | Nilai `aria-controls` tab terpilih | Mencari panel pasangan |
| `currentIndex`, `nextIndex`, `lastIndex` | number | Posisi tab | Navigasi keyboard |

## 5. Penjelasan Fungsi

| Fungsi | Parameter | Keterangan |
| --- | --- | --- |
| `initIssueTabs()` (export) | – | Ambil elemen, aktifkan tab pertama, pasang listener |
| `selectTab(selectedTab, tabs, panels)` | tab terpilih, semua tab, semua panel | Satu-satunya fungsi yang mengubah status tab |
| `handleTabKeydown(event, tabs, panels)` | KeyboardEvent, tabs, panels | Menentukan tab berikutnya dari tombol yang ditekan |

`tabs` dan `panels` dikirim sebagai **parameter** (bukan variabel global),
sehingga setiap fungsi jelas bergantung pada data apa.

## 6. Bagian Kode Penting

**Hubungan tab ↔ panel ditentukan oleh atribut HTML:**

```html
<button class="issue-tab" type="button" role="tab" id="issue-tab-climate" aria-controls="issue-panel-climate" data-issue-tab>
...
<article class="issue-panel" role="tabpanel" id="issue-panel-climate" aria-labelledby="issue-tab-climate" data-issue-panel>
```

```js
const targetPanelId = selectedTab.getAttribute("aria-controls");

panels.forEach((panel) => {
  panel.hidden = panel.id !== targetPanelId;
});
```

`panel.id !== targetPanelId` menghasilkan boolean: `true` untuk panel **lain**
(disembunyikan), `false` untuk panel yang cocok (ditampilkan). Satu baris
menggantikan `if/else`.

**Roving tabindex:**

```js
if (isSelected) {
  tab.tabIndex = 0;
} else {
  tab.tabIndex = -1;
}
```

Hanya tab aktif yang masuk urutan tombol `Tab`. Pengguna keyboard menekan `Tab`
sekali untuk masuk ke daftar tab, lalu memakai panah untuk berpindah — sesuai
pola ARIA Tabs dari W3C. Tanpa ini, pengguna harus menekan `Tab` lima kali untuk
melewati daftar tab.

## 7. Alur Eksekusi

```
HTML awal: 5 panel TERLIHAT semua (tanpa atribut hidden)
          → jika JS gagal, semua isi isu tetap bisa dibaca

initIssueTabs()
 ├─ selectTab(tabs[0]) → hanya panel Climate yang terlihat
 ├─ setiap tab: listener click & keydown
 └─ setiap "Read related articles": listener click

Klik "Ocean Pollution"
 └─ selectTab(tab oceans) → aria-selected, tabIndex, hidden diperbarui

Fokus di tab, tekan ArrowDown
 └─ handleTabKeydown → nextIndex → preventDefault → selectTab → focus()

Klik "Read related articles" (panel Deforestation)
 └─ showArticlesByCategory("forests")      ← fungsi dari articles.js
      → filter kategori = forests, render ulang, gulir ke #learn
```

## 8. Contoh Kode

```js
function handleTabKeydown(event, tabs, panels) {
  const currentIndex = tabs.indexOf(event.currentTarget);
  const lastIndex = tabs.length - 1;
  let nextIndex;

  switch (event.key) {
    case "ArrowRight":
    case "ArrowDown":
      // Setelah tab terakhir, kembali ke tab pertama.
      nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
      break;
    case "ArrowLeft":
    case "ArrowUp":
      // Sebelum tab pertama, lompat ke tab terakhir.
      nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
      break;
    case "Home":
      nextIndex = 0;
      break;
    case "End":
      nextIndex = lastIndex;
      break;
    default:
      // Tombol lain diabaikan dan tetap berperilaku normal.
      return;
  }

  // Cegah halaman ikut ter-scroll saat menekan tombol panah.
  event.preventDefault();

  const nextTab = tabs[nextIndex];
  selectTab(nextTab, tabs, panels);
  nextTab.focus();
}
```

## 9. Penjelasan Contoh Kode

- **Apa:** menerjemahkan tombol keyboard menjadi perpindahan tab.
- **Mengapa `switch`:** ada beberapa nilai `event.key` yang harus dibandingkan.
  `switch` lebih mudah dibaca daripada rangkaian `if/else if`. Dua `case`
  berurutan tanpa `break` (`"ArrowRight"` dan `"ArrowDown"`) berbagi kode yang
  sama — tabs bisa horizontal (mobile) maupun vertikal (desktop).
- **Bagaimana:** `Array.from` di init membuat `tabs` menjadi array sehingga
  `tabs.indexOf(event.currentTarget)` bisa menemukan posisi tab yang sedang
  fokus. Ternary `kondisi ? a : b` membuat navigasi "berputar".
- **`default: return;`:** tombol lain (misalnya `Tab`, `Enter`) keluar dari
  fungsi **sebelum** `preventDefault()`, sehingga perilaku bawaannya tidak rusak.
- **Interaksi dengan HTML:** membaca/menulis `aria-selected`, `tabindex`, dan
  `hidden`.
- **Interaksi dengan CSS:** `.issue-tab[aria-selected="true"]` memberi gaya tab
  aktif.
- **Hubungan dengan fitur:** memenuhi fitur v1 "Environmental issue information"
  dan "Interactive UI components".

## 10. Hasil / Perilaku yang Diharapkan

| Uji manual | Hasil |
| --- | --- |
| Muat halaman | Hanya panel "Climate Change" tampil, tab 01 aktif |
| Klik "Ocean Pollution" | Panel laut tampil, garis hijau tebal muncul di atas tab "Ocean Pollution" |
| Tab ke daftar tab, tekan ↓ | Pindah ke tab berikutnya; setelah tab 05 kembali ke 01 |
| Tekan `End` / `Home` | Lompat ke tab terakhir / pertama |
| Klik "Read related articles" di Deforestation | Halaman bergulir ke Learn, filter "Forests" aktif, 2 artikel tampil |
| Matikan JavaScript | Kelima panel tampil berurutan |

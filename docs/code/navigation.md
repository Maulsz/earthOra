# `js/modules/navigation.js`

> Fitur terkait: navbar responsif, menu mobile, link aktif
> Terakhir disesuaikan dengan source code: 28 November 2026

## 1. Tujuan File

Membuat navbar EARTHORA bekerja di semua ukuran layar: menu layar penuh di
mobile, bayangan saat halaman di-scroll, dan penanda link sesuai section yang
sedang dibaca.

## 2. Fungsi dan Tanggung Jawab

**Dikerjakan:**

1. Buka/tutup menu mobile lewat tombol "Menu".
2. Tutup menu saat link diklik, `Escape` ditekan, atau layar dilebarkan ke desktop.
3. Mengunci scroll halaman & membuat konten belakang `inert` saat menu terbuka.
4. Menambah class `is-scrolled` (bayangan) setelah halaman di-scroll.
5. Menandai link aktif dengan `IntersectionObserver`.

**Tidak dikerjakan:** smooth scrolling dan offset navbar — ditangani CSS
(`scroll-behavior: smooth` dan `scroll-padding-top` di `css/base.css`).

## 3. Konsep JavaScript yang Digunakan

| Konsep | Di mana |
| --- | --- |
| Konstanta | `SCROLL_SHADOW_THRESHOLD`, `DESKTOP_MEDIA_QUERY` |
| Object sebagai wadah state elemen | `const nav = { ... }` |
| Event listener: `click`, `keydown`, `scroll`, `change` | `initNavigation()` |
| Event delegation + `closest()` | `handleMenuClick()` |
| Atribut ARIA sebagai state | `aria-expanded`, `aria-current` |
| `classList.add/remove/toggle` | Buka/tutup menu, bayangan, link aktif |
| `window.matchMedia` | Deteksi perubahan ke ukuran desktop |
| `IntersectionObserver` | Deteksi section yang terlihat |
| Template literal | `` `#${sectionId}` `` |
| `forEach` | Loop link & section |

## 4. Variabel Penting

| Nama | Tipe | Isi | Mengapa dibutuhkan |
| --- | --- | --- | --- |
| `SCROLL_SHADOW_THRESHOLD` | number | `16` | Batas scroll (px) sebelum bayangan muncul |
| `DESKTOP_MEDIA_QUERY` | string | `"(min-width: 1024px)"` | Harus sama dengan breakpoint navbar di CSS |
| `nav.header` | HTMLElement | `<header data-site-header>` | Diberi `is-scrolled` / `is-menu-open` |
| `nav.toggleButton` | HTMLElement | `<button data-nav-toggle>` | Pemicu & penyimpan status (`aria-expanded`) |
| `nav.toggleLabel` | HTMLElement | `<span data-nav-toggle-label>` | Teks "Menu" / "Close" |
| `nav.menu` | HTMLElement | `<nav data-nav-menu>` | Panel menu |
| `nav.links` | NodeList | Semua `[data-nav-link]` | Ditandai aktif |
| `nav.pageContent` | NodeList | `<main>` & `<footer>` (`data-page-content`) | Dibuat `inert` saat menu terbuka |

## 5. Penjelasan Fungsi

| Fungsi | Parameter | Kembali | Dipanggil saat |
| --- | --- | --- | --- |
| `initNavigation()` (export) | – | – | Sekali, dari `main.js` |
| `isMenuOpen()` | – | boolean | Sebelum membuka/menutup |
| `openMenu()` / `closeMenu()` | – | – | Toggle, link, Escape, resize |
| `setPageContentInert(isInert)` | boolean | – | Dari open/close |
| `handleToggleClick()` | – | – | Klik tombol menu |
| `handleMenuClick(event)` | Event | – | Klik di dalam panel menu |
| `handleEscapeKey(event)` | KeyboardEvent | – | Tombol apa pun ditekan |
| `handleScreenSizeChange(event)` | MediaQueryListEvent | – | Layar melewati 1024px |
| `updateHeaderShadow()` | – | – | Setiap event scroll |
| `observeSections()` | – | – | Sekali, dari init |
| `handleSectionIntersection(entries)` | array | – | Oleh observer |
| `setActiveLink(sectionId)` | string | – | Section baru terlihat |

## 6. Bagian Kode Penting

**Status menu disimpan di satu tempat: atribut `aria-expanded`.**

```js
function isMenuOpen() {
  return nav.toggleButton.getAttribute("aria-expanded") === "true";
}
```

Tidak ada variabel `let isOpen` terpisah. Karena screen reader juga membaca
`aria-expanded`, status visual dan status aksesibilitas **tidak mungkin berbeda**.
Perhatikan `getAttribute` selalu mengembalikan **string**, jadi dibandingkan
dengan `"true"`, bukan boolean `true`.

**Bayangan navbar dengan `classList.toggle(nama, kondisi)`:**

```js
function updateHeaderShadow() {
  const hasScrolled = window.scrollY > SCROLL_SHADOW_THRESHOLD;
  // classList.toggle(nama, kondisi) menambah class jika kondisi true,
  // dan menghapusnya jika false.
  nav.header.classList.toggle("is-scrolled", hasScrolled);
}
```

Listener-nya dipasang dengan `{ passive: true }`:

```js
window.addEventListener("scroll", updateHeaderShadow, { passive: true });
```

`passive: true` berjanji kepada browser bahwa listener tidak akan memanggil
`preventDefault()`, sehingga browser tidak perlu menunggu listener selesai
sebelum menggulir halaman → scrolling tetap mulus.

**Link aktif dengan `IntersectionObserver`:**

```js
const observer = new IntersectionObserver(handleSectionIntersection, {
  rootMargin: "-45% 0px -50% 0px",
});
```

`rootMargin` memperkecil area pengamatan: 45% dari atas dan 50% dari bawah
layar "dipotong", sehingga yang tersisa hanya pita tipis (5%) di tengah layar.
Section yang melewati pita itulah yang dianggap aktif. Cara ini jauh lebih
ringan daripada menghitung posisi setiap section di setiap event scroll.

## 7. Alur Eksekusi

```
initNavigation()
 ├─ simpan elemen ke object nav (berhenti jika elemen utama tidak ada)
 ├─ pasang listener: click (toggle), click (menu), keydown (document)
 ├─ pasang listener: change pada matchMedia("(min-width: 1024px)")
 ├─ pasang listener: scroll (passive) + panggil updateHeaderShadow() sekali
 └─ observeSections() → observer mengamati setiap main section[id]

Pengguna klik "Menu"
 └─ handleToggleClick → isMenuOpen()? false → openMenu()
      ├─ aria-expanded="true", label "Close"
      ├─ nav.is-open (CSS: panel tampil), header.is-menu-open (logo putih)
      ├─ body.is-scroll-locked (CSS: overflow hidden)
      └─ main & footer .inert = true

Pengguna klik "Learn" di panel
 └─ handleMenuClick → closest("[data-nav-link]") ketemu → closeMenu()
    lalu browser menjalankan aksi default link → gulir halus ke #learn

Halaman di-scroll sampai #learn di tengah layar
 └─ observer → handleSectionIntersection → setActiveLink("learn")
```

## 8. Contoh Kode

```js
function handleMenuClick(event) {
  const clickedLink = event.target.closest("[data-nav-link]");

  if (clickedLink && isMenuOpen()) {
    closeMenu();
  }
}
```

```js
function setActiveLink(sectionId) {
  nav.links.forEach((link) => {
    const isMatch = link.getAttribute("href") === `#${sectionId}`;

    link.classList.toggle("is-active", isMatch);

    // aria-current memberi tahu screen reader link mana yang sedang aktif.
    if (isMatch) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}
```

## 9. Penjelasan Contoh Kode

**`handleMenuClick` — event delegation**

- **Apa:** satu listener di `<nav>` menangani klik pada semua link di dalamnya.
- **Mengapa:** tidak perlu memasang listener ke setiap link satu per satu.
- **Bagaimana:** event klik "menggelembung" (*bubbling*) dari elemen yang diklik
  naik ke induknya sampai `<nav>`. `event.target` adalah elemen yang benar-benar
  diklik; `closest("[data-nav-link]")` naik ke atas mencari elemen terdekat
  yang punya atribut itu (atau `null` jika tidak ada, misalnya klik di area
  kosong panel).
- **Interaksi dengan HTML:** setiap link di menu memiliki `data-nav-link`.
- **Saat pengguna berinteraksi:** menu menutup lebih dulu; kemudian browser
  menjalankan aksi bawaan link (`href="#learn"`) dan menggulir halaman.
- **Hubungan dengan fitur:** tanpa ini, menu layar penuh akan tetap menutupi
  section tujuan.

**`setActiveLink` — menandai link aktif**

- **Apa:** link yang `href`-nya sama dengan `#id-section` diberi `is-active` dan
  `aria-current`.
- **Mengapa `aria-current`:** class hanya terlihat oleh mata; screen reader
  membaca `aria-current` sebagai "current location".
- **Bagaimana:** template literal `` `#${sectionId}` `` membentuk string
  `"#learn"` dari `"learn"`, lalu dibandingkan dengan `getAttribute("href")`.
- **Interaksi dengan CSS:** `.site-nav__link.is-active::after` menampilkan garis
  bawah (desktop) atau warna Lichen (menu mobile).
- **Saat Hero terlihat:** tidak ada link dengan `href="#home"`, sehingga semua
  link tidak aktif — perilaku yang diinginkan.

## 10. Hasil / Perilaku yang Diharapkan

| Uji manual | Hasil |
| --- | --- |
| Lebar < 1024px, klik "Menu" | Panel gelap layar penuh tampil, label berubah "Close", halaman tidak bisa di-scroll |
| Tekan Tab saat menu terbuka | Fokus hanya berpindah di logo, tombol, dan link menu |
| Tekan `Escape` | Menu tertutup, fokus kembali ke tombol menu |
| Klik "Learn" di menu | Menu tertutup, halaman bergulir halus ke Learn, judul tidak tertutup navbar |
| Perlebar jendela > 1024px saat menu terbuka | Menu otomatis tertutup |
| Scroll sedikit | Navbar mendapat bayangan halus |
| Scroll ke section Impact | Link "Impact" bergaris bawah |

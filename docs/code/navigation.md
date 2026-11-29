# `js/modules/navigation.js`

> Fitur terkait: navbar responsif, menu mobile, link aktif
> Terakhir disesuaikan dengan source code: 29 November 2026 (hamburger + dropdown)

## 1. Tujuan File

Membuat navbar EARTHORA bekerja di semua ukuran layar: tombol hamburger dan
menu dropdown di mobile, penanda navbar saat halaman di-scroll, dan penanda link sesuai section yang
sedang dibaca.

## 2. Fungsi dan Tanggung Jawab

**Dikerjakan:**

1. Buka/tutup menu dropdown mobile lewat tombol hamburger (label "Menu"
   hanya dibaca screen reader).
2. Tutup menu saat link diklik, area redup di luar panel diklik, `Escape`
   ditekan, atau layar dilebarkan ke desktop.
3. Mengunci scroll halaman & membuat konten belakang `inert` saat menu terbuka.
4. Menambah class `is-scrolled` setelah halaman di-scroll (CSS menggambarnya
   sebagai garis tipis di bawah navbar).
5. Menandai link aktif dengan `IntersectionObserver`.

**Tidak dikerjakan:** smooth scrolling dan offset navbar — ditangani CSS
(`scroll-behavior: smooth` dan `scroll-padding-top` di `css/base.css`).

## 3. Konsep JavaScript yang Digunakan

| Konsep | Di mana |
| --- | --- |
| Konstanta | `SCROLLED_THRESHOLD`, `DESKTOP_MEDIA_QUERY` |
| Object sebagai wadah state elemen | `const nav = { ... }` |
| Event listener: `click`, `keydown`, `scroll`, `change` | `initNavigation()` |
| Event delegation + `closest()` | `handleMenuClick()` |
| Atribut ARIA sebagai state | `aria-expanded`, `aria-current` |
| `classList.add/remove/toggle` | Buka/tutup menu, `is-scrolled`, link aktif |
| `window.matchMedia` | Deteksi perubahan ke ukuran desktop |
| `IntersectionObserver` | Deteksi section yang terlihat |
| Template literal | `` `#${sectionId}` `` |
| `forEach` | Loop link & section |

## 4. Variabel Penting

| Nama | Tipe | Isi | Mengapa dibutuhkan |
| --- | --- | --- | --- |
| `SCROLLED_THRESHOLD` | number | `16` | Batas scroll (px) sebelum navbar diberi `is-scrolled` |
| `DESKTOP_MEDIA_QUERY` | string | `"(min-width: 1024px)"` | Harus sama dengan breakpoint navbar di CSS |
| `nav.header` | HTMLElement | `<header data-site-header>` | Diberi `is-scrolled` / `is-menu-open` |
| `nav.toggleButton` | HTMLElement | `<button data-nav-toggle>` | Pemicu & penyimpan status (`aria-expanded`) |
| `nav.toggleLabel` | HTMLElement | `<span data-nav-toggle-label>` | Nama tombol "Menu" / "Close" untuk screen reader (disembunyikan secara visual) |
| `nav.menu` | HTMLElement | `<nav data-nav-menu>` | Lapisan redup + panel dropdown di mobile |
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
| `handleMenuClick(event)` | Event | – | Klik pada link menu atau area redup |
| `handleEscapeKey(event)` | KeyboardEvent | – | Tombol apa pun ditekan |
| `handleScreenSizeChange(event)` | MediaQueryListEvent | – | Layar melewati 1024px |
| `updateHeaderScrollState()` | – | – | Setiap event scroll |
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

**Status scroll navbar dengan `classList.toggle(nama, kondisi)`:**

```js
function updateHeaderScrollState() {
  const hasScrolled = window.scrollY > SCROLLED_THRESHOLD;
  // classList.toggle(nama, kondisi) menambah class jika kondisi true,
  // dan menghapusnya jika false.
  nav.header.classList.toggle("is-scrolled", hasScrolled);
}
```

Nama fungsi dan konstanta sengaja **tidak menyebut tampilan** (misalnya
"shadow" atau "border"). JavaScript hanya melaporkan *status* ("halaman sudah
di-scroll"); CSS yang memutuskan bentuknya. Saat desain diubah dari bayangan
menjadi garis tipis, JavaScript tidak perlu disentuh.

Listener-nya dipasang dengan `{ passive: true }`:

```js
window.addEventListener("scroll", updateHeaderScrollState, { passive: true });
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
 ├─ pasang listener: scroll (passive) + panggil updateHeaderScrollState() sekali
 └─ observeSections() → observer mengamati setiap main section[id]

Pengguna klik tombol hamburger
 └─ handleToggleClick → isMenuOpen()? false → openMenu()
      ├─ aria-expanded="true", label "Close"
      ├─ nav.is-open (CSS: panel tampil), header.is-menu-open (logo putih)
      ├─ body.is-scroll-locked (CSS: overflow hidden)
      └─ main & footer .inert = true

Pengguna klik "Learn" di panel
 └─ handleMenuClick → closest("[data-nav-link]") ketemu → closeMenu()
    lalu browser menjalankan aksi default link → gulir halus ke #learn

Pengguna klik area redup di bawah panel
 └─ handleMenuClick → event.target === nav.menu → closeMenu()

Halaman di-scroll sampai #learn di tengah layar
 └─ observer → handleSectionIntersection → setActiveLink("learn")
```

## 8. Contoh Kode

```js
function handleMenuClick(event) {
  const clickedLink = event.target.closest("[data-nav-link]");
  const clickedBackdrop = event.target === nav.menu;

  if ((clickedLink || clickedBackdrop) && isMenuOpen()) {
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

- **Apa:** satu listener di `<nav>` menangani klik pada semua link di dalamnya,
  sekaligus klik pada area redup di luar panel dropdown.
- **Mengapa:** tidak perlu memasang listener ke setiap link satu per satu.
- **Bagaimana:** event klik "menggelembung" (*bubbling*) dari elemen yang diklik
  naik ke induknya sampai `<nav>`. `event.target` adalah elemen yang benar-benar
  diklik; `closest("[data-nav-link]")` naik ke atas mencari elemen terdekat
  yang punya atribut itu (atau `null` jika tidak ada, misalnya klik di area
  kosong panel).
- **Area redup:** di mobile, `<nav>` mengisi layar di bawah header sebagai
  lapisan redup, dan panel menu (`.site-nav__panel`) ada di dalamnya. Jika
  yang diklik adalah `<nav>` itu sendiri (bukan panel atau isinya), maka
  `event.target === nav.menu` bernilai `true` — artinya pengguna mengklik di
  luar panel, jadi menu ditutup. Klik di area kosong *dalam* panel tidak
  menutup menu, karena `event.target`-nya adalah panel, bukan `<nav>`.
- **Interaksi dengan HTML:** setiap link di menu memiliki `data-nav-link`.
- **Saat pengguna berinteraksi:** menu menutup lebih dulu; kemudian browser
  menjalankan aksi bawaan link (`href="#learn"`) dan menggulir halaman.
- **Hubungan dengan fitur:** tanpa ini, dropdown dan lapisan redupnya akan
  tetap menutupi section tujuan.

**`setActiveLink` — menandai link aktif**

- **Apa:** link yang `href`-nya sama dengan `#id-section` diberi `is-active` dan
  `aria-current`.
- **Mengapa `aria-current`:** class hanya terlihat oleh mata; screen reader
  membaca `aria-current` sebagai "current location".
- **Bagaimana:** template literal `` `#${sectionId}` `` membentuk string
  `"#learn"` dari `"learn"`, lalu dibandingkan dengan `getAttribute("href")`.
- **Interaksi dengan CSS:** `.site-nav__link.is-active::after` menampilkan garis
  bawah hijau (desktop) atau warna ochre (menu mobile).
- **Saat Hero terlihat:** tidak ada link dengan `href="#home"`, sehingga semua
  link tidak aktif — perilaku yang diinginkan.

## 10. Hasil / Perilaku yang Diharapkan

| Uji manual | Hasil |
| --- | --- |
| Lebar < 1024px, klik tombol hamburger | Ikon berubah menjadi ×, panel dropdown turun dari bawah header, halaman di bawahnya meredup dan tidak bisa di-scroll, nama tombol untuk screen reader menjadi "Close" |
| Klik area redup di bawah panel | Menu tertutup |
| Tekan Tab saat menu terbuka | Fokus hanya berpindah di logo, tombol, dan link menu |
| Tekan `Escape` | Menu tertutup, fokus kembali ke tombol menu |
| Klik "Learn" di menu | Menu tertutup, halaman bergulir halus ke Learn, judul tidak tertutup navbar |
| Perlebar jendela > 1024px saat menu terbuka | Menu otomatis tertutup |
| Scroll sedikit | Garis tipis muncul di bawah navbar |
| Scroll ke section Impact | Link "Impact" bergaris bawah |

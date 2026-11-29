# `js/modules/scroll-reveal.js`

> Fitur terkait: animasi muncul saat scroll (semua elemen `data-reveal`)
> Terakhir disesuaikan dengan source code: 28 November 2026

## 1. Tujuan File

Memberi animasi halus (fade + naik 24px) pada elemen ketika pertama kali
masuk layar, sehingga halaman terasa hidup tanpa mengganggu pembaca.

## 2. Fungsi dan Tanggung Jawab

**Dikerjakan:** mendeteksi **kapan** elemen `[data-reveal]` terlihat, lalu
menambah class `is-visible`.

**Tidak dikerjakan:** gaya animasinya. Durasi, easing, dan posisi awal ditulis di
CSS (`css/layout.css`). JavaScript hanya "menyalakan saklar".

## 3. Konsep JavaScript yang Digunakan

| Konsep | Di mana |
| --- | --- |
| `window.matchMedia` | Mengecek preferensi *reduced motion* |
| Operator `in` | `"IntersectionObserver" in window` (cek dukungan browser) |
| `IntersectionObserver` | Mengamati elemen |
| Callback function | `handleIntersection` dipanggil oleh observer |
| `forEach`, early `return` | Melewati elemen yang belum terlihat |

## 4. Variabel Penting

| Nama | Tipe | Isi | Mengapa dibutuhkan |
| --- | --- | --- | --- |
| `revealElements` | NodeList | Semua `[data-reveal]` (13 elemen) | Target animasi |
| `prefersReducedMotion` | boolean | `true` jika pengguna meminta gerakan minimal | Animasi dilewati |
| `observer` | IntersectionObserver | Pengamat | Memanggil `handleIntersection` |

## 5. Penjelasan Fungsi

| Fungsi | Parameter | Keterangan |
| --- | --- | --- |
| `initScrollReveal()` (export) | – | Cek syarat, tambah class `reveal-ready` ke `<html>`, mulai mengamati |
| `handleIntersection(entries, observer)` | array entry, observer | Menandai elemen yang terlihat dan berhenti mengamatinya |

## 6. Bagian Kode Penting

```js
document.documentElement.classList.add("reveal-ready");
```

Pasangan CSS-nya (`css/layout.css`):

```css
.reveal-ready [data-reveal] {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity var(--duration-slow) var(--ease-out),
    transform var(--duration-slow) var(--ease-out);
}

.reveal-ready [data-reveal].is-visible {
  opacity: 1;
  transform: none;
}
```

Elemen baru disembunyikan **hanya jika** `<html>` punya class `reveal-ready`,
dan class itu hanya ditambahkan oleh JavaScript. Akibatnya: jika JavaScript
gagal dimuat, atau pengguna memilih *reduced motion*, **tidak ada konten yang
tersembunyi**. Ini prinsip *progressive enhancement*.

## 7. Alur Eksekusi

```
initScrollReveal()
 ├─ tidak ada [data-reveal]?           → berhenti
 ├─ reduced motion / browser lama?     → berhenti (konten tetap terlihat)
 ├─ <html>.reveal-ready                → CSS menyembunyikan elemen
 └─ observer.observe(setiap elemen)

Pengguna scroll → elemen masuk layar (≥10% terlihat)
 └─ handleIntersection
      ├─ elemen.classList.add("is-visible")  → CSS transisi 700ms
      └─ observer.unobserve(elemen)          → animasi hanya sekali
```

## 8. Contoh Kode

```js
function handleIntersection(entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    entry.target.classList.add("is-visible");

    // Animasi cukup sekali. Berhenti mengamati agar browser tidak
    // bekerja sia-sia.
    observer.unobserve(entry.target);
  });
}
```

Contoh elemen di `index.html`:

```html
<figure class="mission__media" data-reveal>
```

## 9. Penjelasan Contoh Kode

- **Apa:** setiap kali status visibilitas elemen berubah, observer memanggil
  fungsi ini dengan daftar `entries`.
- **Mengapa `IntersectionObserver`, bukan event `scroll`:** event scroll bisa
  terpicu puluhan kali per detik; menghitung posisi semua elemen setiap saat
  membebani browser. Observer dikerjakan browser secara efisien dan hanya
  memanggil kita saat ada perubahan.
- **Bagaimana:** `entry.isIntersecting` bernilai `true` jika elemen masuk area
  pengamatan. `return` di dalam `forEach` hanya melewati elemen tersebut
  (seperti `continue` pada loop biasa).
- **Interaksi dengan HTML:** cukup menambah atribut `data-reveal` pada elemen
  apa pun untuk memberinya animasi — tanpa mengubah JavaScript.
- **Saat pengguna berinteraksi:** saat scroll, elemen muncul satu per satu.
- **Hubungan dengan fitur:** mendukung prinsip desain "animasi halus dan
  bermakna" di `DESIGN-BRIEF.md`.

**Catatan penting — jangan pasang `data-reveal` pada target scroll.**
State awal reveal memakai `transform: translateY(16px)`. Jika sebuah elemen
yang masih tersembunyi menjadi tujuan `scrollIntoView()`, browser menghitung
posisi tujuan dari posisi yang *sudah bergeser*. Setelah reveal berjalan,
elemen naik 16px dan berhenti lebih dekat ke navbar dari seharusnya. Karena
itu kepala section Learn (tujuan tombol "Read related articles" di
`articles.js`) sengaja tidak memakai `data-reveal` — lihat
`docs/decisions.md` D-18.

## 10. Hasil / Perilaku yang Diharapkan

- Saat scroll, foto & esai Mission, pilar, kepala section Issues dan Impact,
  tabs isu, statistik, serta konten Join muncul perlahan (14 elemen).
- Kepala section Learn langsung terlihat (tanpa reveal, D-18).
- **Uji reduced motion:** Chrome DevTools → `Ctrl+Shift+P` → "Emulate CSS
  prefers-reduced-motion: reduce" → muat ulang → semua konten langsung terlihat
  tanpa animasi.
- **Uji tanpa JS:** DevTools → Settings → Disable JavaScript → semua konten tetap
  terlihat.

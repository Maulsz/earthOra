# CLAUDE.md — Instruksi Khusus Claude Code

Aturan utama project EARTHORA berada di `AGENTS.md` dan diimpor di bawah ini.
Jangan menduplikasi isinya di file ini; jika ada perubahan aturan, ubah
`AGENTS.md` (dengan persetujuan developer).

@AGENTS.md

---

## Catatan Tambahan untuk Claude Code

Bagian ini hanya berisi hal yang spesifik untuk Claude Code dan tidak
bertentangan dengan `AGENTS.md`.

- **Bahasa:** seluruh respons, rencana, dan laporan kepada developer ditulis
  dalam Bahasa Indonesia.
- **Sebelum tugas desain/UI:** baca `references/design/DESIGN-BRIEF.md`
  (satu-satunya acuan desain). Untuk menilai tampilan aktual, jalankan website
  lewat local server dan periksa hasilnya di browser — jangan menebak tampilan
  dari kode saja.
- **Sebelum tugas JavaScript:** baca `docs/javascript-architecture.md` dan
  dokumen terkait di `docs/code/`.
- **Batas tahap:** periksa tahap aktif di `docs/roadmap.md`. Setelah sebuah
  tahap selesai, berhenti dan tunggu persetujuan developer.
- **Pertanyaan:** gunakan pertanyaan ke developer jika ada keputusan yang
  tercantum sebagai "tertunda" di `docs/decisions.md` dan keputusan tersebut
  memengaruhi pekerjaan yang sedang dilakukan.
- **Memory:** jangan menyimpan aturan project ke memory Claude; aturan project
  hanya hidup di `AGENTS.md` agar agent lain mendapatkan informasi yang sama.

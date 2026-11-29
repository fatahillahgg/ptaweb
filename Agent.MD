# Agent.MD

Panduan untuk agen AI dan developer yang mengerjakan repo ini.

## Proyek

Frontend web **Manajemen Pelanggar BEAM** (Proyek Capstone Design): sistem ETLE kampus untuk mendeteksi kendaraan beam yang melawan arus di Telkom University. Pengguna: Satpam dan Operator CCTV.

Stack: React 19, Vite 8, React Router 8, lucide-react, CSS biasa. JavaScript (JSX), tanpa TypeScript.

## Perintah

Butuh Node.js 22.22 atau lebih baru.

| Perintah | Fungsi |
| --- | --- |
| `npm install` | Pasang dependensi |
| `npm run dev` | Dev server di http://localhost:5173 |
| `npm run lint` | Periksa kode dengan oxlint |
| `npm run build` | Build produksi ke `dist/` |
| `npm run preview` | Jalankan hasil build |

## Struktur

```
src/
  App.jsx              Rute
  auth.js              Sesi tiruan (sessionStorage)
  format.js            Format tanggal, waktu WIB, nama kamera, dan sebutan pelanggaran
  useDocumentTitle.js  Judul tab
  useResource.js       Memuat data async
  data/mock.js         Satu-satunya data contoh
  styles/tokens.css    Token warna, jarak, radius, fon
  styles/base.css      Gaya dasar dan kelas bersama (.card, .btn, .eyebrow, .text-muted)
  layout/              Menu samping dan kerangka halaman
  components/          Komponen bersama, CSS di sebelahnya
  pages/               Satu file per halaman
```

## Acuan desain

Ada di `docs/design/` (`HANDOFF.md`, `desain/tokens.json`, `desain/*.dc.html`) dan ikut disimpan di repo. Jika ada handoff baru, taruh langsung di susunan itu (jangan di subfolder tambahan), lalu bandingkan dengan kode.

File `.dc.html` adalah acuan tampilan dan perilaku, bukan kode produksi. Sintaks `{{ ... }}`, `<sc-for>`, `<sc-if>`, dan `DCLogic` milik editor desain; tulis ulang dalam React.

## Aturan

- Warna hanya lewat CSS variables dari `src/styles/tokens.css`. Jangan menulis hex, `rgb()`, atau nama warna di file lain (`transparent` dan `currentColor` boleh).
- Jarak dan radius memakai `--space-*` dan `--radius-*`. Ukuran di luar skala disusun dengan `calc()` dari token. Ukuran huruf dan dimensi komponen mengikuti angka di desain.
- Satu tombol utama (isi `--primary`) per layar; aksi lain tombol garis atau teks.
- Status selalu warna + ikon + kata (Terverifikasi, Belum terverifikasi, Gagal).
- Teks putih tidak boleh di atas `--accent`; `--tel-gray-light` tidak untuk teks.
- Panel login kiri dan menu samping: `--tel-maroon` dengan `--tel-white` di kedua tema.
- Fokus keyboard: outline 2px `--focus-ring`, offset 2px. Target sentuh minimal 44px.
- Elemen asli: `<button>`, `<a href>` (lewat `Link`), `<input>` dengan `<label>`, `<table>` dengan `<th scope="col">`.
- Ikon Lucide, `strokeWidth={1.5}`, ukuran 16/20/24px. Tanpa emoji.
- Teks antarmuka bahasa Indonesia baku. Waktu format 24 jam dengan titik (08.12 WIB).
- Responsif: menu samping tersusun ke atas di bawah 800px; tabel lebar bergulir horizontal. Uji di 360px, 768px, 1280px.
- Tidak ada plat nomor dan tidak ada kategori kendaraan.
- Jangan menggambar ulang logo Telkom University.
- Catat setiap perubahan di `CHANGELOG.MD`.

## Data

Komponen mengambil data lewat fungsi async di `src/data/mock.js`. Data contoh baru ditaruh di file itu. Saat backend siap, ganti isi fungsi dengan panggilan API dan pertahankan bentuk datanya.

Satu pelanggaran: id, waktu deteksi, kamera (1 atau 2), daftar foto (1 atau lebih), status (belum terverifikasi / terverifikasi). Dashboard butuh agregat per hari, per jam, dan per status.

Bentuk di kode: `{ id, detectedAt, camera, photos: [{ id }], status }`, dengan `detectedAt` ISO 8601 dan `status` bernilai `verified` atau `unverified`.

| Fungsi | Hasil |
| --- | --- |
| `fetchDashboard()` | Agregat Dashboard |
| `fetchViolations()` | Semua pelanggaran, urut waktu deteksi |
| `verifyViolation(id)` | Mengubah status menjadi terverifikasi |
| `unverifyViolation(id)` | Mengembalikan status menjadi belum terverifikasi |
| `downloadEvidence(id)` | Nama berkas ZIP bukti |
| `downloadPhoto(id, nomor)` | Nama berkas foto |

Yang masih tiruan dan harus dikerjakan saat backend siap:

- Foto belum punya berkas; thumbnail dan galeri menampilkan kotak pengganti. Tambahkan URL foto dan tampilkan dengan `<img>`.
- Unduhan hanya menampilkan pesan; belum ada berkas ZIP, PDF, atau JPG yang dibuat.
- Perubahan status hanya tersimpan di memori dan hilang saat halaman dimuat ulang.
- Pembatalan verifikasi langsung terjadi tanpa konfirmasi, mengikuti desain. Bersama backend, tambahkan catatan audit (siapa dan kapan mengubah status) dan dialog konfirmasi.
- Baris contoh tidak sama jumlahnya dengan angka ringkasan Dashboard (keduanya mengikuti contoh di desain).

Autentikasi di `src/auth.js` hanya tiruan: isian apa pun diterima selama tidak kosong. Ini bukan pengamanan dan wajib diganti sebelum dipakai sungguhan.

## Status halaman

| Halaman | Acuan | Status |
| --- | --- | --- |
| Login | `01-login.dc.html` | Selesai |
| Layout dan menu samping | semua halaman | Selesai |
| Dashboard | `02-dashboard.dc.html` | Selesai |
| Data pelanggar (dua tab) | `03-data-pelanggar.dc.html` | Selesai (data tiruan) |
| Dialog belum terverifikasi | `04-detail-belum-terverifikasi.dc.html` | Selesai (foto tiruan) |
| Dialog terverifikasi | `05-detail-terverifikasi.dc.html` | Selesai (foto dan unduhan tiruan) |

Tidak ada halaman Verifikasi terpisah; verifikasi dilakukan di tab Belum terverifikasi.

Konten setelah login mengisi seluruh lebar layar. Batas `max-width: 1200px` di file desain sengaja tidak dipakai (permintaan pemilik proyek); jangan ditambahkan kembali.

Kedua grafik Dashboard menampilkan tooltip saat batang disorot, difokuskan, atau diketuk (`showTooltip` pada `BarChart`). Isinya hanya kotak warna, angka, dan kata "Pelanggar" per seri; jangan tambahkan judul atau nama seri karena sudah ada di legenda dan sumbu. Grafik per jam ditumpuk dua: menit 00–29 (bawah) dan 30–59 (atas), dari `hourly: [{ hour, firstHalf, secondHalf }]`. Grafik tujuh hari ditumpuk terverifikasi dan belum terverifikasi. Tooltip dan pembagian per setengah jam tidak ada di file desain.

Satu perbedaan teks dari desain, sudah disetujui: catatan di dialog belum terverifikasi berbunyi "pindah ke tab Terverifikasi" (di desain "pindah ke Data pelanggar").

Tema gelap sudah punya token (`data-theme="dark"` pada `<html>`), tetapi belum ada tombol pengganti tema.

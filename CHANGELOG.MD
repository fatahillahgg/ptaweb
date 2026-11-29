# Changelog

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/).

## [Belum dirilis]

### Ditambahkan

- Proyek React + Vite dengan React Router, lucide-react, dan oxlint.
- Token warna, jarak, radius, dan fon sebagai CSS variables untuk tema terang dan gelap.
- Halaman Login: validasi kolom kosong, pesan gagal dan berhasil, tombol tampil/sembunyi kata sandi.
- Layout utama dengan menu samping (Dashboard, Data pelanggar, Verifikasi, Keluar) yang tersusun ke atas di layar sempit.
- Penjagaan rute dengan sesi tiruan di browser.
- Halaman Dashboard: empat kartu ringkasan, grafik pelanggar per jam, dan grafik tujuh hari terakhir.
- Data contoh dalam satu file (`src/data/mock.js`).
- Halaman Data pelanggar: hanya pelanggar terverifikasi, filter kamera, dan tabel.
- Dialog detail pelanggar: galeri foto, data pelanggar, serta tombol unduh (masih tiruan, belum menghasilkan berkas).
- Halaman Verifikasi: filter kamera dan tombol verifikasi yang memindahkan pelanggar ke Data pelanggar serta memperbarui angka Dashboard.
- `Agent.MD` dan `CHANGELOG.MD`.

# Changelog

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/).

## [Belum dirilis]

### Diubah (mengikuti handoff desain baru)

- Data pelanggar kini memuat semua pelanggar dalam dua tab, "Belum terverifikasi" dan "Terverifikasi", dengan jumlah yang mengikuti filter kamera.
- Setiap baris punya aksi "Lihat detail" serta "Verifikasi" atau "Batalkan verifikasi".
- Dialog detail punya dua keadaan; pelanggar yang belum terverifikasi bisa diverifikasi dari dialog, dan verifikasi bisa dibatalkan.
- Subjudul, pesan sukses, teks tab kosong, lebar minimum tabel, dan jumlah foto data contoh disesuaikan.
- Dokumen desain di `docs/` dirapikan dan kini disimpan di repo.
- Konten Dashboard dan Data pelanggar mengisi seluruh lebar layar; batas 1200px dari desain dihapus agar tidak ada ruang kosong di kanan.

### Dihapus

- Halaman dan menu "Verifikasi" yang terpisah.

### Ditambahkan (permintaan setelah desain)

- Tooltip pada grafik "Tujuh hari terakhir": tanggal, jumlah terverifikasi, dan jumlah belum terverifikasi. Muncul saat disorot kursor, difokuskan dengan keyboard, atau diketuk.
- Grafik per jam dibagi menjadi menit 00–29 dan 30–59, lengkap dengan legenda dan tooltip.

### Ditambahkan

- Proyek React + Vite dengan React Router, lucide-react, dan oxlint.
- Token warna, jarak, radius, dan fon sebagai CSS variables untuk tema terang dan gelap.
- Halaman Login: validasi kolom kosong, pesan gagal dan berhasil, tombol tampil/sembunyi kata sandi.
- Layout utama dengan menu samping (Dashboard, Data pelanggar, Keluar) yang tersusun ke atas di layar sempit.
- Penjagaan rute dengan sesi tiruan di browser.
- Halaman Dashboard: empat kartu ringkasan, grafik pelanggar per jam, dan grafik tujuh hari terakhir.
- Data contoh dalam satu file (`src/data/mock.js`).
- Halaman Data pelanggar dengan filter kamera dan tabel.
- Dialog detail pelanggar: galeri foto, data pelanggar, serta tombol unduh (masih tiruan, belum menghasilkan berkas).
- Perubahan status verifikasi memperbarui angka Dashboard.
- `Agent.MD` dan `CHANGELOG.MD`.

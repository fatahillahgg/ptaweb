# Handoff desain: Manajemen Pelanggar BEAM

Dokumen ini untuk Claude Code (atau developer) yang membangun frontend web "Manajemen Pelanggar BEAM", sistem ETLE kampus untuk mendeteksi kendaraan beam yang melawan arus di Telkom University. Pengguna web: Satpam dan Operator CCTV.

Folder `desain/` berisi desain acuan dari Claude Design. File `.dc.html` BUKAN kode produksi: sintaks `{{ ... }}`, `<sc-for>`, `<sc-if>`, dan `class Component extends DCLogic` milik editor desain. Pakai file itu sebagai acuan tampilan (warna, ukuran, jarak, teks, perilaku), lalu tulis ulang dengan stack proyek.

## Halaman

| File | Halaman | Isi dan perilaku |
| --- | --- | --- |
| `01-login.dc.html` | Login | Dua panel: kiri marun (`#b6252a`) dengan teks putih "Proyek Capstone Design" dan "Manajemen Pelanggar BEAM"; kanan form "Masuk" berisi Username dan Kata sandi (tombol tampil/sembunyi), satu tombol "Masuk". Kolom kosong: pesan galat di bawah kolom dan kotak "Gagal masuk" di atas form. Berhasil: ke Dashboard. |
| `02-dashboard.dc.html` | Dashboard | Menu samping marun. Empat kartu: Pelanggar hari ini, Terverifikasi, Belum terverifikasi, Tingkat verifikasi (persen + bar). Grafik batang pelanggar per jam (08 sampai 16 WIB) dan grafik bertumpuk tujuh hari terakhir (terverifikasi isi penuh marun, belum terverifikasi marun muda bergaris tepi). Kedua grafik sejajar di dasar yang sama. |
| `03-data-pelanggar.dc.html` | Data pelanggar | Satu halaman untuk semua pelanggar, dibagi dua tab: "Belum terverifikasi (n)" (tab awal) dan "Terverifikasi (n)". Angka tab mengikuti filter kamera. Filter kamera (Semua kamera, Kamera 1, Kamera 2) berlaku untuk kedua tab. Tabel: Gambar (thumbnail + jumlah foto), Waktu, Lokasi, Status, Aksi. Tab Belum terverifikasi: aksi "Lihat detail" dan "Verifikasi". Tab Terverifikasi: aksi "Lihat detail" dan "Batalkan verifikasi". Setiap perpindahan status memindahkan baris ke tab lain, memperbarui angka tab, dan menampilkan pesan sukses di atas tab. Tab kosong menampilkan teks kosong yang sesuai. |
| `04-detail-belum-terverifikasi.dc.html` | Dialog detail (belum terverifikasi) | Muncul saat thumbnail atau "Lihat detail" diklik. Galeri foto (satu pelanggar bisa punya beberapa foto): foto besar 16:9, panah sebelum/berikutnya, label "Foto X dari N", deretan thumbnail. Data: Lokasi, Waktu, Jumlah foto, Status (Belum terverifikasi). Tombol: "Verifikasi pelanggar" (utama) dan "Tutup". Catatan: periksa semua foto sebelum memverifikasi. |
| `05-detail-terverifikasi.dc.html` | Dialog detail (terverifikasi) | Galeri dan data sama, status Terverifikasi. Tombol: "Unduh bukti" (utama; ZIP berisi semua foto + lembar data PDF), "Unduh foto ini" (JPG foto yang sedang tampil), "Batalkan verifikasi", dan "Tutup". |

Kedua file dialog adalah file halaman Data pelanggar yang dibuka dalam keadaan dialog terbuka; logika dan markup sama dengan `03-data-pelanggar.dc.html`.

Tidak ada halaman Verifikasi terpisah: verifikasi dilakukan di tab "Belum terverifikasi" pada Data pelanggar. Menu samping (semua halaman setelah login): Dashboard, Data pelanggar, Keluar. Menu aktif berlatar putih dengan teks marun.

Status pelanggar berpindah dua arah: belum terverifikasi menjadi terverifikasi lewat "Verifikasi", dan sebaliknya lewat "Batalkan verifikasi". Di desain, pembatalan langsung terjadi tanpa dialog konfirmasi. Untuk produksi, catat siapa dan kapan mengubah status (audit) dan pertimbangkan konfirmasi sebelum pembatalan.

Tidak ada plat nomor (kendaraan beam tidak berplat) dan tidak ada kategori kendaraan.

## Data yang dibutuhkan tampilan

Satu pelanggaran: id, waktu deteksi, kamera (1 atau 2), daftar foto (1 atau lebih), status (belum terverifikasi / terverifikasi). Dashboard butuh agregat per hari, per jam, dan per status. Angka di desain adalah data contoh.

## Token warna

Sumber resmi: enam warna logo dari Buku Saku Mahasiswa Baru Telkom University 2023 (`#ED1E28`, `#B6252A`, `#58585A`, `#959597`, `#000000`, `#FFFFFF`). Sisanya turunan yang sudah dicek kontrasnya (WCAG 4,5:1 untuk teks, 3:1 untuk ikon dan garis kontrol). Daftar lengkap ada di `desain/tokens.json`.

```css
:root, [data-theme="light"] {
  --tel-red: #ed1e28; --tel-maroon: #b6252a; --tel-gray-dark: #58585a; --tel-gray-light: #959597;
  --page: #f4f4f5;          --card: #ffffff;
  --surface-100: #ffffff;   --surface-200: #f4f4f5;
  --ink: #000000;           --ink-muted: #58585a;
  --border-subtle: #d9d9db; --border-control: #8a8a8d;
  --primary: #b6252a;       --primary-hover: #8f1a1f;  --on-primary: #ffffff;
  --accent: #ed1e28;        --on-accent: #000000;
  --focus-ring: #000000;
  --success: #00695f; --warning: #8a5200; --danger: var(--primary); --info: #1f5fa8;
  --tint-primary: #fbeaea; --tint-success: #e0f2ef; --tint-warning: #fbefdc;
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px;
  --radius-sm: 4px; --radius-md: 8px; --radius-lg: 16px; --radius-full: 999px;
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace;
}
[data-theme="dark"] {
  --page: #131314;          --card: #1e1e20;
  --surface-100: #131314;   --surface-200: #1e1e20;
  --ink: #ffffff;           --ink-muted: #a9a9ac;
  --border-subtle: #2e2e31; --border-control: #76767a;
  --primary: #ff6b71;       --primary-hover: #ff9a9e;  --on-primary: #131314;
  --focus-ring: #ffffff;
  --success: #3dd6c0; --warning: #ffb84d; --info: #7db4f5;
  --tint-primary: #3a1c1e; --tint-success: #12302c; --tint-warning: #3a2a10;
}
```

Panel login kiri dan menu samping memakai `--tel-maroon` dengan teks `#ffffff` di kedua tema (kontras 6,39:1).

## Aturan

- Semua warna, jarak, dan radius dari token; tidak ada hex langsung di komponen.
- Satu tombol utama (isi `--primary`) per layar; aksi lain tombol garis atau teks.
- Status selalu warna + ikon + kata (Terverifikasi, Belum terverifikasi, Gagal).
- Teks putih tidak boleh di atas `--accent`; `--tel-gray-light` tidak untuk teks.
- Fokus keyboard: outline 2px `--focus-ring`, offset 2px. Target sentuh minimal 44px.
- Pakai elemen asli: `<button>`, `<a href>`, `<input>` dengan `<label>`, `<table>` dengan `<th scope="col">`.
- Ikon garis (Lucide), stroke 1,5px, ukuran 16/20/24px; tanpa emoji.
- Teks antarmuka bahasa Indonesia baku. Waktu format 24 jam dengan titik (08.12 WIB).
- Responsif: menu samping tersusun ke atas di layar sempit; tabel lebar bergulir horizontal. Uji di 360px, 768px, 1280px.
- Jangan menggambar ulang logo Telkom University.

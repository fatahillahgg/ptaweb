# Agent.MD: panduan pengembangan backend

**Manajemen Pelanggar BEAM** adalah sistem ETLE kampus untuk mendeteksi kendaraan beam yang melawan arus. Pengguna web: Satpam dan Operator CCTV.

Frontend (React + Vite) sudah jadi dan masih memakai data contoh. **Backend belum ada.**

Situs demo: https://fatahillahgg.github.io/ptaweb/

## Menjalankan

Butuh Node.js 22.22 atau lebih baru.

```
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # hasil di dist/
npm run deploy   # terbitkan ke GitHub Pages
```

## File yang disambungkan ke backend

| File | Isi sekarang | Yang harus dilakukan |
| --- | --- | --- |
| `src/data/mock.js` | Semua data contoh | Ganti isi fungsinya dengan panggilan API |
| `src/auth.js` | Sesi tiruan, isian apa pun diterima | Ganti dengan login ke server |
| `src/pages/Login.jsx` | Hanya memeriksa kolom kosong | Tangani username atau kata sandi salah |
| `src/components/ViolationTable.jsx`, `ViolationDialog.jsx` | Kotak pengganti foto | Tampilkan foto dengan `<img>` |

## API (usulan, silakan disesuaikan)

Pertahankan nama fungsi dan bentuk datanya agar halaman tidak perlu diubah.

| Fungsi di frontend | Endpoint | Hasil |
| --- | --- | --- |
| `signIn` | `POST /api/auth/login` | Sesi; `401` bila salah |
| `signOut` | `POST /api/auth/logout` | Sesi berakhir |
| `fetchDashboard()` | `GET /api/dashboard` | Objek dashboard |
| `fetchViolations()` | `GET /api/violations` | Larik pelanggaran, **urut waktu deteksi naik** |
| `verifyViolation(id)` | `POST /api/violations/{id}/verify` | Status menjadi `verified` |
| `unverifyViolation(id)` | `POST /api/violations/{id}/unverify` | Status menjadi `unverified` |
| `downloadEvidence(id)` | `GET /api/violations/{id}/evidence` | ZIP: semua foto + lembar data PDF |
| `downloadPhoto(id, nomor)` | `GET /api/violations/{id}/photos/{nomor}` | JPG; nomor mulai dari 1 |

Fungsi harus melempar galat bila respons gagal (`fetch` tidak melakukannya sendiri: periksa `response.ok`). Halaman sudah menampilkan pesan gagalnya.

### Pelanggaran

```json
{
  "id": "p03",
  "detectedAt": "2026-11-24T08:47:00+07:00",
  "camera": 2,
  "photos": [{ "id": "p03-1", "url": "/media/p03-1.jpg" }],
  "status": "unverified"
}
```

- `camera`: angka `1` atau `2`.
- `photos`: minimal satu. `url` **belum dipakai** frontend; tambahkan saat foto tersedia.
- `status`: `"verified"` atau `"unverified"`.
- Tidak ada plat nomor dan kategori kendaraan.

### Dashboard

```json
{
  "date": "2026-11-24",
  "today": { "verified": 31, "unverified": 16 },
  "hourly": [{ "hour": 8, "firstHalf": 7, "secondHalf": 5 }],
  "daily": [{ "date": "2026-11-24", "verified": 31, "unverified": 16 }]
}
```

- `hourly`: jam 08 sampai 16 WIB. `firstHalf` = menit 00-29, `secondHalf` = menit 30-59.
- `daily`: tujuh hari, urut dari yang terlama; entri terakhir hari ini.
- Total dan persentase dihitung frontend. Backend harus menjaga angka `today`, `hourly`, dan `daily` konsisten.

### Nama berkas unduhan

```
bukti_Kamera-1_2026-11-24_0812.zip
bukti_Kamera-1_2026-11-24_0812_foto-2.jpg
```

Kirim lewat header `Content-Disposition`. Sekarang `downloadEvidence` dan `downloadPhoto` hanya mengembalikan nama berkas untuk ditampilkan; versi aslinya harus mengunduh berkas, lalu mengembalikan namanya.

## Kebutuhan di sisi server

- Semua endpoint selain login wajib memeriksa sesi. Penjagaan rute di frontend bukan pengamanan.
- Catat siapa dan kapan mengubah status verifikasi (audit).
- Pembatalan verifikasi sekarang tanpa konfirmasi; pertimbangkan menambahkannya.

## Menyambungkan saat pengembangan

Tambahkan proxy di `vite.config.js` (ganti port sesuai backend):

```js
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:8000' } },
})
```

GitHub Pages hanya melayani file statis. Backend harus dipasang di server lain dengan HTTPS, mengizinkan CORS dari `https://fatahillahgg.github.io`, dan frontend perlu alamat API lengkap (misalnya variabel `VITE_API_URL`). Cara lain: backend ikut menyajikan isi `dist/` sehingga satu alamat.

## Belum diputuskan

- `GET /api/violations` mengembalikan data hari ini saja atau semua? Belum ada filter tanggal dan paginasi.
- Cara sesi (cookie atau token) dan peran Satpam/Operator.
- Teks pesan untuk login yang salah (tidak ada di desain).

## Aturan bila mengubah frontend

- Acuan desain: `docs/design/`. File `.dc.html` hanya acuan, bukan kode produksi.
- Warna hanya lewat variabel di `src/styles/tokens.css`; jarak dan radius dari token.
- Teks antarmuka bahasa Indonesia baku; waktu 24 jam dengan titik (08.12 WIB); ikon Lucide, tanpa emoji.
- Elemen asli (`button`, `a`, `label`, `table`), fokus keyboard terlihat, uji di 360px, 768px, dan 1280px.
- Sengaja berbeda dari desain: konten selebar layar (jangan batasi 1200px), grafik per jam dibagi dua, tooltip grafik hanya angka dan kata "Pelanggar", catatan dialog berbunyi "pindah ke tab Terverifikasi".
- Catat perubahan di `CHANGELOG.MD`.

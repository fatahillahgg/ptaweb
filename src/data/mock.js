// Satu-satunya sumber data contoh. Saat backend siap, ganti isi fungsi di bawah
// dengan panggilan API dan pertahankan bentuk datanya.
// Perubahan (misalnya verifikasi) hanya tersimpan di memori dan hilang saat halaman dimuat ulang.
import { formatDateStamp, formatTime } from '../format.js'

const dashboard = {
  // Tanggal "hari ini" menurut data (ISO 8601).
  date: '2026-11-24',
  // Pelanggar hari ini menurut status.
  today: { verified: 31, unverified: 16 },
  // Pelanggar hari ini per jam (WIB), 08 sampai 16.
  // firstHalf: menit 00-29, secondHalf: menit 30-59. Total per jam mengikuti desain;
  // pembagiannya karangan.
  hourly: [
    { hour: 8, firstHalf: 7, secondHalf: 5 },
    { hour: 9, firstHalf: 4, secondHalf: 3 },
    { hour: 10, firstHalf: 2, secondHalf: 3 },
    { hour: 11, firstHalf: 3, secondHalf: 1 },
    { hour: 12, firstHalf: 1, secondHalf: 2 },
    { hour: 13, firstHalf: 2, secondHalf: 2 },
    { hour: 14, firstHalf: 3, secondHalf: 2 },
    { hour: 15, firstHalf: 1, secondHalf: 3 },
    { hour: 16, firstHalf: 2, secondHalf: 1 },
  ],
  // Tujuh hari terakhir, urut dari yang terlama. Entri terakhir adalah hari ini.
  daily: [
    { date: '2026-11-18', verified: 28, unverified: 4 },
    { date: '2026-11-19', verified: 33, unverified: 6 },
    { date: '2026-11-20', verified: 30, unverified: 5 },
    { date: '2026-11-21', verified: 36, unverified: 9 },
    { date: '2026-11-22', verified: 41, unverified: 7 },
    { date: '2026-11-23', verified: 19, unverified: 2 },
    { date: '2026-11-24', verified: 31, unverified: 16 },
  ],
}

// Foto belum punya berkas gambar; antarmuka menampilkan kotak pengganti.
function violation(id, time, camera, photoCount, status) {
  return {
    id,
    detectedAt: `2026-11-24T${time}:00+07:00`,
    camera, // 1 atau 2
    photos: Array.from({ length: photoCount }, (_, index) => ({ id: `${id}-${index + 1}` })),
    status, // 'verified' atau 'unverified'
  }
}

// Contoh baris tabel dari desain. Jumlahnya tidak sama dengan angka ringkasan di atas.
const violations = [
  violation('p01', '08:12', 1, 3, 'verified'),
  violation('p02', '08:31', 1, 2, 'verified'),
  violation('p03', '08:47', 2, 3, 'unverified'),
  violation('p04', '09:05', 2, 4, 'verified'),
  violation('p05', '09:26', 2, 2, 'unverified'),
  violation('p06', '10:14', 1, 1, 'verified'),
  violation('p07', '11:02', 1, 4, 'unverified'),
  violation('p08', '11:38', 2, 3, 'verified'),
  violation('p09', '12:20', 1, 2, 'verified'),
  violation('p10', '13:41', 1, 1, 'unverified'),
  violation('p11', '14:09', 2, 2, 'unverified'),
  violation('p12', '15:33', 2, 3, 'verified'),
]

function findViolation(id) {
  const found = violations.find((item) => item.id === id)
  if (!found) throw new Error(`Pelanggaran ${id} tidak ditemukan`)
  return found
}

function evidenceBaseName({ camera, detectedAt }) {
  const time = formatTime(detectedAt).replace('.', '')
  return `bukti_Kamera-${camera}_${formatDateStamp(detectedAt)}_${time}`
}

export async function fetchDashboard() {
  return structuredClone(dashboard)
}

// Semua pelanggaran, urut dari waktu deteksi paling awal.
export async function fetchViolations() {
  const sorted = violations.toSorted((a, b) => a.detectedAt.localeCompare(b.detectedAt))
  return structuredClone(sorted)
}

function setStatus(id, status) {
  const target = findViolation(id)
  if (target.status === status) return
  target.status = status

  // Angka ringkasan ikut berubah agar Dashboard konsisten.
  const step = status === 'verified' ? 1 : -1
  for (const counts of [dashboard.today, dashboard.daily.at(-1)]) {
    counts.verified += step
    counts.unverified -= step
  }
}

export async function verifyViolation(id) {
  setStatus(id, 'verified')
}

export async function unverifyViolation(id) {
  setStatus(id, 'unverified')
}

// Tiruan: hanya mengembalikan nama berkas, belum ada berkas yang diunduh.
export async function downloadEvidence(id) {
  return `${evidenceBaseName(findViolation(id))}.zip`
}

export async function downloadPhoto(id, photoNumber) {
  return `${evidenceBaseName(findViolation(id))}_foto-${photoNumber}.jpg`
}

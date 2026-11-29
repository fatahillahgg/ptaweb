// Satu-satunya sumber data contoh. Saat backend siap, ganti isi fungsi di bawah
// dengan panggilan API dan pertahankan bentuk datanya.

const dashboard = {
  // Tanggal "hari ini" menurut data (ISO 8601).
  date: '2026-11-24',
  // Pelanggar hari ini menurut status.
  today: { verified: 31, unverified: 16 },
  // Pelanggar hari ini per jam (WIB), 08 sampai 16.
  hourly: [
    { hour: 8, count: 12 },
    { hour: 9, count: 7 },
    { hour: 10, count: 5 },
    { hour: 11, count: 4 },
    { hour: 12, count: 3 },
    { hour: 13, count: 4 },
    { hour: 14, count: 5 },
    { hour: 15, count: 4 },
    { hour: 16, count: 3 },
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

export async function fetchDashboard() {
  return structuredClone(dashboard)
}

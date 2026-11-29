// Masukan berupa tanggal ISO (YYYY-MM-DD). UTC dipakai agar hari tidak
// bergeser karena zona waktu perangkat.
const longDate = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})
const shortDay = new Intl.DateTimeFormat('id-ID', { weekday: 'short', timeZone: 'UTC' })

export const formatLongDate = (iso) => longDate.format(new Date(iso))
export const formatShortDay = (iso) => shortDay.format(new Date(iso))

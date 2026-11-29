// Tanggal tanpa jam (YYYY-MM-DD) diformat dalam UTC agar harinya tidak bergeser
// karena zona waktu perangkat. Waktu deteksi selalu ditampilkan dalam WIB.
const longDate = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})
const shortDay = new Intl.DateTimeFormat('id-ID', { weekday: 'short', timeZone: 'UTC' })
// Lokal en-GB dan en-CA dipakai hanya untuk mendapat bentuk HH:mm dan YYYY-MM-DD.
const clock = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZone: 'Asia/Jakarta',
})
const dateStamp = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: 'Asia/Jakarta',
})

export const formatLongDate = (iso) => longDate.format(new Date(iso))
export const formatShortDay = (iso) => shortDay.format(new Date(iso))
/** Contoh: 08.12 */
export const formatTime = (iso) => clock.format(new Date(iso)).replace(':', '.')
/** Contoh: 2026-11-24 */
export const formatDateStamp = (iso) => dateStamp.format(new Date(iso))
export const formatCamera = (camera) => `Kamera ${camera}`
/** Contoh: Kamera 1 pukul 08.12 */
export const describeViolation = ({ camera, detectedAt }) =>
  `${formatCamera(camera)} pukul ${formatTime(detectedAt)}`

import Notice from './Notice.jsx'

export default function LoadState({ failed }) {
  if (failed) return <Notice variant="error">Gagal memuat data. Muat ulang halaman ini.</Notice>

  return (
    <p className="text-muted" role="status">
      Memuat data…
    </p>
  )
}

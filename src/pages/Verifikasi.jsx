import { Camera } from 'lucide-react'
import { useState } from 'react'
import CameraFilter from '../components/CameraFilter.jsx'
import LoadState from '../components/LoadState.jsx'
import Notice from '../components/Notice.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ViolationTable from '../components/ViolationTable.jsx'
import { fetchViolations, verifyViolation } from '../data/mock.js'
import { formatCamera, formatTime } from '../format.js'
import useDocumentTitle from '../useDocumentTitle.js'
import useResource from '../useResource.js'

const loadUnverified = () => fetchViolations('unverified')

const describe = (row) => `${formatCamera(row.camera)} pukul ${formatTime(row.detectedAt)}`

export default function Verifikasi() {
  useDocumentTitle('Verifikasi')
  const { data, failed, setData } = useResource(loadUnverified)
  const [camera, setCamera] = useState('all')
  const [result, setResult] = useState(null) // null | { row, ok }
  const [pending, setPending] = useState([]) // id yang sedang diproses

  async function verify(row) {
    setPending((ids) => [...ids, row.id])
    try {
      await verifyViolation(row.id)
      setData((rows) => rows.filter((item) => item.id !== row.id))
      setResult({ row, ok: true })
    } catch {
      setResult({ row, ok: false })
    } finally {
      setPending((ids) => ids.filter((id) => id !== row.id))
    }
  }

  return (
    <>
      <PageHeader
        title="Verifikasi"
        description="Pelanggar ETLE yang menunggu pemeriksaan petugas"
      />

      {!data ? (
        <LoadState failed={failed} />
      ) : (
        <>
          {result && (
            <Notice variant={result.ok ? 'success' : 'error'}>
              {result.ok
                ? `Pelanggar ${describe(result.row)} terverifikasi dan dipindahkan ke Data pelanggar.`
                : `Gagal memverifikasi pelanggar ${describe(result.row)}. Coba lagi.`}
            </Notice>
          )}
          <CameraFilter value={camera} onChange={setCamera} />
          <ViolationTable
            rows={data.filter((row) => camera === 'all' || row.camera === camera)}
            minWidth={560}
            emptyText="Semua pelanggar sudah diverifikasi."
            renderImage={(row) => (
              <div
                className="thumbnail"
                role="img"
                aria-label={`Gambar tangkapan pukul ${formatTime(row.detectedAt)} di ${formatCamera(row.camera)}`}
              >
                <Camera size={20} strokeWidth={1.5} aria-hidden="true" />
                Tangkapan
              </div>
            )}
            renderAction={(row) => (
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => verify(row)}
                disabled={pending.includes(row.id)}
                aria-label={`Verifikasi ${describe(row)}`}
              >
                Verifikasi
              </button>
            )}
          />
        </>
      )}
    </>
  )
}

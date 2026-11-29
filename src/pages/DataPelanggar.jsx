import { Camera } from 'lucide-react'
import { useState } from 'react'
import CameraFilter from '../components/CameraFilter.jsx'
import LoadState from '../components/LoadState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ViolationDialog from '../components/ViolationDialog.jsx'
import ViolationTable from '../components/ViolationTable.jsx'
import { fetchViolations } from '../data/mock.js'
import { formatCamera, formatTime } from '../format.js'
import useDocumentTitle from '../useDocumentTitle.js'
import useResource from '../useResource.js'

const loadVerified = () => fetchViolations('verified')

const describe = (row) => `${formatCamera(row.camera)} pukul ${formatTime(row.detectedAt)}`

export default function DataPelanggar() {
  useDocumentTitle('Data pelanggar')
  const { data, failed } = useResource(loadVerified)
  const [camera, setCamera] = useState('all')
  const [selected, setSelected] = useState(null)

  return (
    <>
      <PageHeader
        title="Data pelanggar"
        description="Pelanggar ETLE yang sudah diverifikasi petugas"
      />

      {!data ? (
        <LoadState failed={failed} />
      ) : (
        <>
          <CameraFilter value={camera} onChange={setCamera} />
          <ViolationTable
            rows={data.filter((row) => camera === 'all' || row.camera === camera)}
            minWidth={640}
            emptyText="Tidak ada pelanggar terverifikasi dari kamera ini."
            renderImage={(row) => (
              <button
                type="button"
                className="thumbnail"
                onClick={() => setSelected(row)}
                aria-label={`Lihat ${row.photos.length} foto tangkapan ${describe(row)}`}
              >
                <Camera size={20} strokeWidth={1.5} aria-hidden="true" />
                {row.photos.length} foto
              </button>
            )}
            renderAction={(row) => (
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => setSelected(row)}
                aria-label={`Lihat detail ${describe(row)}`}
              >
                Lihat detail
              </button>
            )}
          />
        </>
      )}

      {selected && <ViolationDialog violation={selected} onClose={() => setSelected(null)} />}
    </>
  )
}

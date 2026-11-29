import { useEffect, useRef, useState } from 'react'
import CameraFilter from '../components/CameraFilter.jsx'
import LoadState from '../components/LoadState.jsx'
import Notice from '../components/Notice.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { tabId } from '../components/status.js'
import StatusTabs from '../components/StatusTabs.jsx'
import ViolationDialog from '../components/ViolationDialog.jsx'
import ViolationTable from '../components/ViolationTable.jsx'
import { fetchViolations, unverifyViolation, verifyViolation } from '../data/mock.js'
import { describeViolation } from '../format.js'
import useDocumentTitle from '../useDocumentTitle.js'
import useResource from '../useResource.js'

const PANEL_ID = 'panel-pelanggar'

const EMPTY_TEXT = {
  unverified: 'Semua pelanggar dari kamera ini sudah diverifikasi.',
  verified: 'Belum ada pelanggar terverifikasi dari kamera ini.',
}

// Perubahan status, dikunci menurut status asal.
const TRANSITIONS = {
  unverified: {
    next: 'verified',
    run: verifyViolation,
    done: (name) => `Pelanggar ${name} terverifikasi dan dipindahkan ke tab Terverifikasi.`,
    failed: (name) => `Gagal memverifikasi pelanggar ${name}. Coba lagi.`,
  },
  verified: {
    next: 'unverified',
    run: unverifyViolation,
    done: (name) =>
      `Verifikasi pelanggar ${name} dibatalkan dan dipindahkan ke tab Belum terverifikasi.`,
    failed: (name) => `Gagal membatalkan verifikasi pelanggar ${name}. Coba lagi.`,
  },
}

export default function DataPelanggar() {
  useDocumentTitle('Data pelanggar')
  const { data, failed, setData } = useResource(fetchViolations)
  const [tab, setTab] = useState('unverified')
  const [camera, setCamera] = useState('all')
  const [selected, setSelected] = useState(null)
  const [result, setResult] = useState(null) // null | { variant, message }
  const [pendingIds, setPendingIds] = useState([])
  const activeTabRef = useRef(null)

  // Baris yang diubah pindah tab, jadi tombolnya hilang. Fokus dikembalikan ke tab aktif.
  useEffect(() => {
    if (result) activeTabRef.current?.focus({ preventScroll: true })
  }, [result])

  async function changeStatus(row) {
    const { next, run, done, failed: failure } = TRANSITIONS[row.status]
    const name = describeViolation(row)
    setPendingIds((ids) => [...ids, row.id])
    try {
      await run(row.id)
      setData((rows) =>
        rows.map((item) => (item.id === row.id ? { ...item, status: next } : item)),
      )
      setResult({ variant: 'success', message: done(name) })
    } catch {
      setResult({ variant: 'error', message: failure(name) })
    } finally {
      setPendingIds((ids) => ids.filter((id) => id !== row.id))
    }
  }

  const byCamera = data?.filter((row) => camera === 'all' || row.camera === camera) ?? []
  const counts = {
    unverified: byCamera.filter((row) => row.status === 'unverified').length,
    verified: byCamera.filter((row) => row.status === 'verified').length,
  }

  return (
    <>
      <PageHeader
        title="Data pelanggar"
        description="Pelanggar ETLE yang terdeteksi kamera, belum dan sudah diverifikasi petugas"
      />

      {!data ? (
        <LoadState failed={failed} />
      ) : (
        <>
          {result && <Notice variant={result.variant}>{result.message}</Notice>}
          <StatusTabs
            value={tab}
            counts={counts}
            onChange={setTab}
            panelId={PANEL_ID}
            activeRef={activeTabRef}
          />
          <CameraFilter value={camera} onChange={setCamera} />
          <div id={PANEL_ID} role="tabpanel" aria-labelledby={tabId(tab)}>
            <ViolationTable
              rows={byCamera.filter((row) => row.status === tab)}
              emptyText={EMPTY_TEXT[tab]}
              pendingIds={pendingIds}
              onOpen={setSelected}
              onChangeStatus={changeStatus}
            />
          </div>
        </>
      )}

      {selected && (
        <ViolationDialog
          violation={selected}
          onClose={() => setSelected(null)}
          onChangeStatus={changeStatus}
        />
      )}
    </>
  )
}

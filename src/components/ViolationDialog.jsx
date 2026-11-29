import { Camera, ChevronLeft, ChevronRight, CircleCheck, Download, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { downloadEvidence, downloadPhoto } from '../data/mock.js'
import { formatCamera, formatTime } from '../format.js'
import Notice from './Notice.jsx'
import { STATUS } from './status.js'
import './ViolationDialog.css'

const icon = { size: 20, strokeWidth: 1.5, 'aria-hidden': true }

export default function ViolationDialog({ violation, onClose, onChangeStatus }) {
  const dialogRef = useRef(null)
  const [photoIndex, setPhotoIndex] = useState(0)
  const [download, setDownload] = useState(null) // null | { name, note } | { failed: true }

  useEffect(() => {
    // showModal memberi jebakan fokus, tombol Esc, dan latar yang tidak aktif.
    if (!dialogRef.current.open) dialogRef.current.showModal()
  }, [])

  // Semua jalur tutup lewat dialog.close() agar fokus kembali ke tombol pembuka.
  const close = () => dialogRef.current.close()

  const place = formatCamera(violation.camera)
  const time = formatTime(violation.detectedAt)
  const count = violation.photos.length
  const number = photoIndex + 1
  const { label: statusLabel, Icon: StatusIcon } = STATUS[violation.status]
  const verified = violation.status === 'verified'

  // Tutup dulu, baru ubah status, agar halaman bisa mengatur fokus sesudahnya.
  function changeStatus() {
    close()
    onChangeStatus(violation)
  }

  function showPhoto(index) {
    setPhotoIndex(index)
    setDownload(null)
  }

  async function startDownload(request, note) {
    try {
      setDownload({ name: await request(), note })
    } catch {
      setDownload({ failed: true })
    }
  }

  const downloadCurrentPhoto = () =>
    startDownload(() => downloadPhoto(violation.id, number), `foto ${number} dari ${count}`)

  const downloadAll = () =>
    startDownload(() => downloadEvidence(violation.id), `${count} foto dan lembar data PDF`)

  return (
    <dialog
      ref={dialogRef}
      className="violation-dialog"
      aria-labelledby="detail-title"
      onClose={onClose}
    >
      <div className="violation-dialog__body">
        <div className="violation-dialog__header">
          <div>
            <h2 id="detail-title" className="violation-dialog__title">
              Detail pelanggar
            </h2>
            <p className="text-muted">
              {place}, pukul {time} WIB
            </p>
          </div>
          <button
            type="button"
            className="violation-dialog__x"
            onClick={close}
            aria-label="Tutup detail"
          >
            <X {...icon} />
          </button>
        </div>

        <div className="gallery">
          <div className="gallery__stage">
            <div
              className="gallery__photo"
              role="img"
              aria-label={`Foto ${number} dari ${count}, ${place} pukul ${time}`}
            >
              <Camera size={40} strokeWidth={1.5} aria-hidden="true" />
              Foto tangkapan {number}
            </div>
            <button
              type="button"
              className="gallery__arrow gallery__arrow--prev"
              onClick={() => showPhoto(photoIndex - 1)}
              disabled={photoIndex === 0}
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft {...icon} />
            </button>
            <button
              type="button"
              className="gallery__arrow gallery__arrow--next"
              onClick={() => showPhoto(photoIndex + 1)}
              disabled={photoIndex === count - 1}
              aria-label="Foto berikutnya"
            >
              <ChevronRight {...icon} />
            </button>
            <span className="gallery__counter" aria-live="polite">
              Foto {number} dari {count}
            </span>
          </div>
          <div className="gallery__thumbs" role="group" aria-label="Pilih foto">
            {violation.photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => showPhoto(index)}
                aria-label={`Foto ${index + 1}`}
                aria-pressed={index === photoIndex}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>

        <dl className="violation-dialog__data">
          <div>
            <dt className="eyebrow">Lokasi</dt>
            <dd>{place}</dd>
          </div>
          <div>
            <dt className="eyebrow">Waktu</dt>
            <dd className="violation-dialog__time">{time} WIB</dd>
          </div>
          <div>
            <dt className="eyebrow">Jumlah foto</dt>
            <dd>{count}</dd>
          </div>
          <div>
            <dt className="eyebrow">Status</dt>
            <dd className={`violation-dialog__status status--${violation.status}`}>
              <StatusIcon size={16} strokeWidth={1.5} aria-hidden="true" />
              {statusLabel}
            </dd>
          </div>
        </dl>

        {download?.failed && <Notice variant="error">Gagal mengunduh. Coba lagi.</Notice>}
        {download?.name && (
          <Notice variant="success">
            Mengunduh <span className="violation-dialog__file">{download.name}</span> (
            {download.note}).
          </Notice>
        )}

        <div className="violation-dialog__actions">
          <button type="button" className="btn btn--text" onClick={close}>
            Tutup
          </button>
          {verified ? (
            <div className="violation-dialog__buttons">
              <button type="button" className="btn btn--outline" onClick={changeStatus}>
                Batalkan verifikasi
              </button>
              <button type="button" className="btn btn--outline" onClick={downloadCurrentPhoto}>
                <Download {...icon} />
                Unduh foto ini
              </button>
              <button type="button" className="btn btn--primary" onClick={downloadAll}>
                <Download {...icon} />
                Unduh bukti
              </button>
            </div>
          ) : (
            <button type="button" className="btn btn--primary" onClick={changeStatus}>
              <CircleCheck {...icon} />
              Verifikasi pelanggar
            </button>
          )}
        </div>

        <p className="text-muted">
          {verified
            ? 'Bukti berisi semua foto tangkapan dan lembar data pelanggar (PDF) dalam satu berkas ZIP.'
            : 'Periksa semua foto sebelum memverifikasi. Pelanggar yang diverifikasi pindah ke tab Terverifikasi.'}
        </p>
      </div>
    </dialog>
  )
}

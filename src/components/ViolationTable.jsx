import { Camera } from 'lucide-react'
import { formatTime, formatCamera, describeViolation } from '../format.js'
import StatusBadge from './StatusBadge.jsx'
import './ViolationTable.css'

export default function ViolationTable({ rows, emptyText, pendingIds, onOpen, onChangeStatus }) {
  return (
    <section className="card violation-table">
      <p className="violation-table__count text-muted" role="status">
        Menampilkan {rows.length} data
      </p>
      {/* tabIndex agar tabel lebar bisa digulir dengan keyboard. */}
      <div
        className="violation-table__scroll"
        tabIndex={0}
        role="region"
        aria-label="Tabel pelanggar"
      >
        <table>
          <thead>
            <tr>
              <th scope="col">Gambar</th>
              <th scope="col">Waktu</th>
              <th scope="col">Lokasi</th>
              <th scope="col">Status</th>
              <th scope="col">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const action = row.status === 'verified' ? 'Batalkan verifikasi' : 'Verifikasi'
              return (
                <tr key={row.id}>
                  <td className="violation-table__image">
                    <button
                      type="button"
                      className="thumbnail"
                      onClick={() => onOpen(row)}
                      aria-label={`Lihat ${row.photos.length} foto tangkapan ${describeViolation(row)}`}
                    >
                      <Camera size={20} strokeWidth={1.5} aria-hidden="true" />
                      {row.photos.length} foto
                    </button>
                  </td>
                  <td className="violation-table__time">{formatTime(row.detectedAt)}</td>
                  <td className="violation-table__camera">{formatCamera(row.camera)}</td>
                  <td>
                    <StatusBadge status={row.status} />
                  </td>
                  <td>
                    <div className="violation-table__actions">
                      <button
                        type="button"
                        className="btn btn--outline"
                        onClick={() => onOpen(row)}
                        aria-label={`Lihat detail ${describeViolation(row)}`}
                      >
                        Lihat detail
                      </button>
                      <button
                        type="button"
                        className="btn btn--outline"
                        onClick={() => onChangeStatus(row)}
                        disabled={pendingIds.includes(row.id)}
                        aria-label={`${action} ${describeViolation(row)}`}
                      >
                        {action}
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="violation-table__empty">{emptyText}</p>}
    </section>
  )
}

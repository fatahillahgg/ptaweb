import { formatCamera, formatTime } from '../format.js'
import StatusBadge from './StatusBadge.jsx'
import './ViolationTable.css'

/** Tabel pelanggar. Isi kolom Gambar dan Aksi ditentukan halaman pemakai. */
export default function ViolationTable({ rows, minWidth, emptyText, renderImage, renderAction }) {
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
        <table style={{ minWidth }}>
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
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="violation-table__image">{renderImage(row)}</td>
                <td className="violation-table__time">{formatTime(row.detectedAt)}</td>
                <td>{formatCamera(row.camera)}</td>
                <td>
                  <StatusBadge status={row.status} />
                </td>
                <td>{renderAction(row)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="violation-table__empty">{emptyText}</p>}
    </section>
  )
}

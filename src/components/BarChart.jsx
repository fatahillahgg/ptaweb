import './BarChart.css'

// Tinggi batang tertinggi, sesuai desain. Batang lain sebanding dengannya.
const MAX_BAR_PX = 144

/**
 * Grafik batang (bisa bertumpuk).
 * bars: [{ key, label, description, segments: [{ key, value, variant }] }]
 * Segmen digambar dari atas ke bawah sesuai urutan larik.
 */
export default function BarChart({ title, description, legend, bars }) {
  const totals = bars.map((bar) => bar.segments.reduce((sum, s) => sum + s.value, 0))
  const max = Math.max(1, ...totals)

  return (
    <section className="card chart">
      <div>
        <h2 className="chart__title">{title}</h2>
        <p className="text-muted">{description}</p>
      </div>

      {legend && (
        <ul className="chart__legend">
          {legend.map((item) => (
            <li key={item.variant}>
              <span className={`chart__swatch chart__swatch--${item.variant}`} aria-hidden="true" />
              {item.label}
            </li>
          ))}
        </ul>
      )}

      {/* Wadah ini menempel di bawah agar kedua grafik sejajar di dasar yang sama. */}
      <div className="chart__body">
        <ul className="chart__plot">
          {bars.map((bar, index) => (
            <li key={bar.key} className="chart__column">
              <span className="sr-only">{bar.description}</span>
              <span className="chart__value" aria-hidden="true">
                {totals[index]}
              </span>
              <div className="chart__stack" aria-hidden="true">
                {bar.segments.map((segment) => (
                  <div
                    key={segment.key}
                    className={`chart__bar chart__bar--${segment.variant}`}
                    style={{ height: (segment.value / max) * MAX_BAR_PX }}
                  />
                ))}
              </div>
            </li>
          ))}
        </ul>
        <div className="chart__axis" aria-hidden="true">
          {bars.map((bar) => (
            <span key={bar.key}>{bar.label}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

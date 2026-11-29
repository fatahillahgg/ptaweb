import { useEffect, useRef, useState } from 'react'
import './BarChart.css'

// Tinggi batang tertinggi, sesuai desain. Batang lain sebanding dengannya.
const MAX_BAR_PX = 144
// Jarak tooltip di atas batang: angka total (18px) + sela (4px) + jarak (8px).
const TOOLTIP_OFFSET_PX = 30

/**
 * Grafik batang (bisa bertumpuk).
 * bars: [{ key, label, title, description, segments: [{ key, value, variant }] }]
 * Segmen digambar dari atas ke bawah sesuai urutan larik.
 * showTooltip: rincian per seri muncul saat batang disorot, difokuskan, atau diketuk.
 *   Butuh `legend` dan `title` pada tiap batang.
 */
export default function BarChart({ title, description, legend, bars, showTooltip = false }) {
  const [activeKey, setActiveKey] = useState(null)
  const areaRef = useRef(null)
  const totals = bars.map((bar) => bar.segments.reduce((sum, s) => sum + s.value, 0))
  const max = Math.max(1, ...totals)
  const barHeight = (value) => (value / max) * MAX_BAR_PX
  const activeIndex = bars.findIndex((bar) => bar.key === activeKey)

  // Esc atau ketukan di luar grafik menutup tooltip.
  useEffect(() => {
    if (activeKey === null) return undefined
    const onKeyDown = (event) => event.key === 'Escape' && setActiveKey(null)
    const onPointerDown = (event) =>
      !areaRef.current.contains(event.target) && setActiveKey(null)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [activeKey])

  // Layar sentuh memicu pointerleave saat jari diangkat, jadi hanya tetikus yang menutup.
  const handlePointerLeave = (event) => event.pointerType === 'mouse' && setActiveKey(null)

  function interactiveProps(bar) {
    const show = () => setActiveKey(bar.key)
    return {
      type: 'button',
      'aria-label': bar.description,
      'data-active': bar.key === activeKey,
      onPointerEnter: show,
      onClick: show,
      onFocus: show,
      onBlur: () => setActiveKey(null),
    }
  }

  const Mark = showTooltip ? 'button' : 'div'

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
        <div
          ref={areaRef}
          className="chart__area"
          onPointerLeave={showTooltip ? handlePointerLeave : undefined}
        >
          <ul className="chart__plot">
            {bars.map((bar, index) => (
              <li key={bar.key} className="chart__column">
                {!showTooltip && <span className="sr-only">{bar.description}</span>}
                <Mark className="chart__mark" {...(showTooltip ? interactiveProps(bar) : null)}>
                  <span className="chart__value" aria-hidden="true">
                    {totals[index]}
                  </span>
                  <span className="chart__stack" aria-hidden="true">
                    {/* Nilai nol tidak digambar agar garis tepinya tidak tersisa. */}
                    {bar.segments
                      .filter((segment) => segment.value > 0)
                      .map((segment) => (
                        <span
                          key={segment.key}
                          className={`chart__bar chart__bar--${segment.variant}`}
                          style={{ height: barHeight(segment.value) }}
                        />
                      ))}
                  </span>
                </Mark>
              </li>
            ))}
          </ul>

          {showTooltip && activeIndex >= 0 && (
            <Tooltip
              bar={bars[activeIndex]}
              legend={legend}
              // Posisi mendatar dalam persen, sehingga tooltip tidak keluar dari grafik.
              position={((activeIndex + 0.5) / bars.length) * 100}
              bottom={barHeight(totals[activeIndex]) + TOOLTIP_OFFSET_PX}
            />
          )}
        </div>
        <div className="chart__axis" aria-hidden="true">
          {bars.map((bar) => (
            <span key={bar.key}>{bar.label}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

// Isinya sudah dibacakan lewat aria-label batang, jadi disembunyikan dari pembaca layar.
function Tooltip({ bar, legend, position, bottom }) {
  return (
    <div
      className="chart__tooltip"
      style={{ left: `${position}%`, bottom, transform: `translateX(-${position}%)` }}
      aria-hidden="true"
    >
      <p className="chart__tooltip-title">{bar.title}</p>
      {legend.map((item) => (
        <p key={item.variant} className="chart__tooltip-row">
          <span className={`chart__swatch chart__swatch--${item.variant}`} />
          <strong>{bar.segments.find((s) => s.variant === item.variant).value}</strong>
          <span>{item.label}</span>
        </p>
      ))}
    </div>
  )
}

import { STATUS, tabId } from './status.js'
import './StatusTabs.css'

const ORDER = ['unverified', 'verified']

/** Tab status verifikasi. Panah kiri/kanan, Home, dan End memindahkan tab. */
export default function StatusTabs({ value, counts, onChange, panelId, activeRef }) {
  function handleKeyDown(event) {
    const index = ORDER.indexOf(value)
    const target = {
      ArrowLeft: ORDER.at(index - 1),
      ArrowRight: ORDER[(index + 1) % ORDER.length],
      Home: ORDER[0],
      End: ORDER.at(-1),
    }[event.key]
    if (!target) return
    event.preventDefault()
    onChange(target)
    document.getElementById(tabId(target)).focus()
  }

  return (
    <div className="status-tabs" role="tablist" aria-label="Status verifikasi">
      {ORDER.map((status) => {
        const selected = status === value
        return (
          <button
            key={status}
            ref={selected ? activeRef : undefined}
            id={tabId(status)}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={panelId}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(status)}
            onKeyDown={handleKeyDown}
          >
            {STATUS[status].label}
            <span className="status-tabs__count">{counts[status]}</span>
          </button>
        )
      })}
    </div>
  )
}

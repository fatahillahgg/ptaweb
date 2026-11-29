import { formatCamera } from '../format.js'
import './CameraFilter.css'

const OPTIONS = [
  { value: 'all', label: 'Semua kamera' },
  { value: 1, label: formatCamera(1) },
  { value: 2, label: formatCamera(2) },
]

export default function CameraFilter({ value, onChange }) {
  return (
    <div className="camera-filter" role="group" aria-label="Filter kamera">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

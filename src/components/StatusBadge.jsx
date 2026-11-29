import { STATUS } from './status.js'
import './StatusBadge.css'

export default function StatusBadge({ status }) {
  const { label, Icon } = STATUS[status]

  return (
    <span className={`status-badge status--${status}`}>
      <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
      {label}
    </span>
  )
}

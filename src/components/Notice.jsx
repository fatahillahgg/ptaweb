import { CircleAlert, CircleCheck } from 'lucide-react'
import './Notice.css'

const VARIANTS = {
  error: { Icon: CircleAlert, role: 'alert' },
  success: { Icon: CircleCheck, role: 'status' },
}

export default function Notice({ variant, children }) {
  const { Icon, role } = VARIANTS[variant]

  return (
    <div role={role} className={`notice notice--${variant}`}>
      <Icon className="notice__icon" size={20} strokeWidth={1.5} aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}

import './StatCard.css'

export default function StatCard({ label, value, tone, Icon, children }) {
  return (
    <div className="card stat-card">
      <div className="stat-card__label">
        <span className={`stat-card__icon stat-card__icon--${tone}`}>
          <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
        </span>
        {label}
      </div>
      <p className="stat-card__value">{value}</p>
      {children}
    </div>
  )
}

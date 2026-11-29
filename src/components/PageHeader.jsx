import './PageHeader.css'

export default function PageHeader({ title, description }) {
  return (
    <header>
      <h1 className="page-header__title">{title}</h1>
      {description && <p className="text-muted">{description}</p>}
    </header>
  )
}

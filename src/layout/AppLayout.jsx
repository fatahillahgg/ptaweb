import { LayoutGrid, List, LogOut, SquareCheckBig } from 'lucide-react'
import { Link, Navigate, NavLink, Outlet } from 'react-router'
import { isSignedIn, signOut } from '../auth.js'
import './AppLayout.css'

const MENU = [
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutGrid },
  { to: '/data-pelanggar', label: 'Data pelanggar', Icon: List },
  { to: '/verifikasi', label: 'Verifikasi', Icon: SquareCheckBig },
]

const icon = { size: 20, strokeWidth: 1.5, 'aria-hidden': true }

export default function AppLayout() {
  if (!isSignedIn()) return <Navigate to="/login" replace />

  return (
    <div className="shell">
      <nav className="sidebar" aria-label="Menu utama">
        <div className="sidebar__brand">
          <p className="eyebrow">Proyek Capstone Design</p>
          <p className="sidebar__name">Manajemen Pelanggar BEAM</p>
        </div>
        <div className="sidebar__menu">
          {MENU.map(({ to, label, Icon }) => (
            // NavLink memberi aria-current="page" pada menu yang aktif.
            <NavLink key={to} to={to} className="nav-link">
              <Icon {...icon} />
              {label}
            </NavLink>
          ))}
        </div>
        <Link to="/login" className="nav-link" onClick={signOut}>
          <LogOut {...icon} />
          Keluar
        </Link>
      </nav>
      <main className="shell__main">
        <Outlet />
      </main>
    </div>
  )
}

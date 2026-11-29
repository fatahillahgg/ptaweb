import { Navigate, Route, Routes } from 'react-router'
import AppLayout from './layout/AppLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import DataPelanggar from './pages/DataPelanggar.jsx'
import Login from './pages/Login.jsx'
import Verifikasi from './pages/Verifikasi.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/data-pelanggar" element={<DataPelanggar />} />
        <Route path="/verifikasi" element={<Verifikasi />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

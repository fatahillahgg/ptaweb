import { CircleAlert, Eye, EyeOff } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { signIn } from '../auth.js'
import Notice from '../components/Notice.jsx'
import useDocumentTitle from '../useDocumentTitle.js'
import './Login.css'

// Jeda agar pesan berhasil sempat terbaca sebelum pindah halaman.
const REDIRECT_DELAY_MS = 800

function FieldError({ id, children }) {
  return (
    <div id={id} className="login__field-error">
      <CircleAlert size={16} strokeWidth={1.5} aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}

export default function Login() {
  useDocumentTitle('Masuk')
  const navigate = useNavigate()
  const [values, setValues] = useState({ username: '', password: '' })
  const [errors, setErrors] = useState({ username: false, password: false })
  const [result, setResult] = useState(null) // null | 'failed' | 'ok'
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    if (result !== 'ok') return undefined
    const timer = setTimeout(() => {
      signIn(values.username.trim())
      navigate('/dashboard')
    }, REDIRECT_DELAY_MS)
    return () => clearTimeout(timer)
  }, [result, values.username, navigate])

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: false }))
    setResult(null)
  }

  function handleSubmit(event) {
    event.preventDefault()
    // Data contoh: isian apa pun diterima selama tidak kosong.
    const next = {
      username: values.username.trim() === '',
      password: values.password === '',
    }
    setErrors(next)
    setResult(next.username || next.password ? 'failed' : 'ok')
  }

  const PasswordIcon = showPassword ? EyeOff : Eye

  return (
    <div className="login">
      <div className="login__brand">
        <div className="login__brand-top">
          <div className="login__rule" />
          <p className="eyebrow">Proyek Capstone Design</p>
        </div>
        <p className="login__brand-title">Manajemen Pelanggar BEAM</p>
      </div>

      <main className="login__panel">
        <div className="login__box">
          <div className="login__heading">
            <h1 className="login__title">Masuk</h1>
            <p className="text-muted">Gunakan akun yang diberikan administrator sistem.</p>
          </div>

          {result === 'failed' && (
            <Notice variant="error">
              Gagal masuk. Isi username dan kata sandi, lalu coba lagi.
            </Notice>
          )}
          {result === 'ok' && (
            <Notice variant="success">Berhasil masuk. Mengalihkan ke dasbor.</Notice>
          )}

          <form className="login__form" onSubmit={handleSubmit} noValidate>
            <div className="login__field">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                value={values.username}
                onChange={handleChange}
                aria-invalid={errors.username}
                aria-describedby={errors.username ? 'username-error' : undefined}
              />
              {errors.username && <FieldError id="username-error">Isi username.</FieldError>}
            </div>

            <div className="login__field">
              <label htmlFor="password">Kata sandi</label>
              <div className="login__password">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={values.password}
                  onChange={handleChange}
                  aria-invalid={errors.password}
                  aria-describedby={errors.password ? 'password-error' : undefined}
                />
                <button
                  type="button"
                  className="login__toggle"
                  onClick={() => setShowPassword((shown) => !shown)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  aria-pressed={showPassword}
                >
                  <PasswordIcon size={20} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
              {errors.password && <FieldError id="password-error">Isi kata sandi.</FieldError>}
            </div>

            <button type="submit" className="login__submit">
              Masuk
            </button>
          </form>

          <p className="text-muted">Belum punya akun? Hubungi administrator sistem.</p>
        </div>
      </main>
    </div>
  )
}

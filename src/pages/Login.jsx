import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/auth.css'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.email.trim() || !form.password) {
      setError('Please enter email and password')
      return
    }
    const result = login(form.email, form.password, form.remember)
    if (result.success) navigate('/home')
    else setError(result.error || 'Invalid credentials')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">NETFLIX</div>
        <h1 className="auth-title">Sign in</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <p className="auth-error">{error}</p>}
          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) =>
                setForm((f) => ({ ...f, email: e.target.value }))
              }
              autoComplete="email"
            />
          </div>
          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) =>
                setForm((f) => ({ ...f, password: e.target.value }))
              }
              autoComplete="current-password"
            />
          </div>
          <div className="auth-field auth-remember">
            <input
              id="remember"
              type="checkbox"
              checked={form.remember}
              onChange={(e) =>
                setForm((f) => ({ ...f, remember: e.target.checked }))
              }
            />
            <label htmlFor="remember">Remember me</label>
          </div>
          <button type="submit" className="auth-submit">
            Sign in
          </button>
        </form>
        <p className="auth-footer">
          New to Netflix? <Link to="/signup">Sign up now</Link>
        </p>
      </div>
    </div>
  )
}

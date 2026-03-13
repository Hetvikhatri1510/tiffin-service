import { useContext, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AppContext } from '../App'
import { getUsers, setCurrentUser } from '../utils/storage'

export default function Login() {
  const { setCurrentUser: setUser, showToast } = useContext(AppContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    const users = getUsers()
    const user = users.find((u) => u.email === email && u.password === password)
    if (!user) {
      showToast('Invalid email or password for this demo account.', 'warning')
      setSubmitting(false)
      return
    }
    setUser(user)
    setCurrentUser(user)
    setSubmitting(false)
    showToast('Welcome back to Homely Tiffin!', 'success')
    const redirectTo = location.state?.from?.pathname || '/'
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="page page-narrow">
      <h1 className="section-heading">Login</h1>
      <p className="section-subtitle">
        Sign in to access your wallet, subscription and order history.
      </p>
      <section className="card">
        <form onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
            style={{ marginTop: '0.4rem' }}
          >
            {submitting ? 'Signing in…' : 'Login'}
          </button>
        </form>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#7a5540' }}>
          New to Homely Tiffin?{' '}
          <Link to="/register" style={{ color: '#c25200', fontWeight: 600 }}>
            Create an account
          </Link>
        </p>
      </section>
    </div>
  )
}


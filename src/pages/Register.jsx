import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../App'
import { getUsers, saveUsers, setCurrentUser } from '../utils/storage'

export default function Register() {
  const { setCurrentUser: setUser, showToast } = useContext(AppContext)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    const users = getUsers()
    if (users.some((u) => u.email === email)) {
      showToast('An account with this email already exists.', 'warning')
      setSubmitting(false)
      return
    }
    const user = { name, email, password }
    saveUsers([...users, user])
    setUser(user)
    setCurrentUser(user)
    setSubmitting(false)
    showToast('Account created. Welcome to Homely Tiffin!', 'success')
    navigate('/')
  }

  return (
    <div className="page page-narrow">
      <h1 className="section-heading">Create an Account</h1>
      <p className="section-subtitle">
        Save your delivery details, wallet balance and subscription preferences securely on this
        device.
      </p>
      <section className="card">
        <form onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="reg-name">Full Name</label>
            <input
              id="reg-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="reg-email">Email</label>
            <input
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="reg-password">Password</label>
            <input
              id="reg-password"
              type="password"
              required
              minLength={4}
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
            {submitting ? 'Creating account…' : 'Register'}
          </button>
        </form>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#7a5540' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#c25200', fontWeight: 600 }}>
            Login here
          </Link>
        </p>
      </section>
    </div>
  )
}


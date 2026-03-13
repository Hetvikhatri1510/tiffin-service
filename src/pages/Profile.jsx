import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../App'
import { setCurrentUser, saveSubscription, saveWalletBalance } from '../utils/storage'

export default function Profile() {
  const { currentUser, wallet, subscription, setCurrentUser: setUser, setSubscription } =
    useContext(AppContext)
  const navigate = useNavigate()

  if (!currentUser) {
    return null
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentUser(null)
    saveSubscription(null)
    saveWalletBalance(wallet)
    navigate('/')
  }

  return (
    <div className="page page-narrow">
      <h1 className="section-heading">Your Profile</h1>
      <p className="section-subtitle">Manage your wallet, subscriptions and orders.</p>
      <section className="card">
        <h2
          style={{
            fontFamily: 'Poppins, system-ui, sans-serif',
            fontSize: '1.1rem',
            marginBottom: '0.4rem',
          }}
        >
          {currentUser.name}
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#7a5540', marginBottom: '0.4rem' }}>
          {currentUser.email}
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1.2rem',
            marginTop: '0.8rem',
          }}
        >
          <div>
            <p style={{ fontSize: '0.8rem', color: '#8c6a47' }}>Wallet Balance</p>
            <p className="price-tag">₹{wallet}</p>
          </div>
          <div>
            <p style={{ fontSize: '0.8rem', color: '#8c6a47' }}>Active Subscription</p>
            {subscription && subscription.status === 'active' ? (
              <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{subscription.name}</p>
            ) : (
              <p style={{ fontSize: '0.9rem' }}>No active plan</p>
            )}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginTop: '1.2rem',
          }}
        >
          <Link to="/orders" className="btn btn-primary">
            View Order History
          </Link>
          <Link to="/subscription" className="btn btn-outline">
            Manage Subscription
          </Link>
          <button type="button" className="btn btn-ghost" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </section>
    </div>
  )
}


import { useContext, useState } from 'react'
import { AppContext } from '../App'
import SubscriptionCard from '../components/SubscriptionCard'
import { getOrders, saveOrders, saveSubscription } from '../utils/storage'

const plans = [
  {
    id: 'weekly',
    name: 'Weekly Plan',
    price: 700,
    perMeal: 700 / 6,
    description: '6 working days a week. Perfect for exam weeks or hectic projects.',
    features: ['6 lunches', 'Daily auto-confirm', 'Cut-off at 10:00 AM for same-day cancel'],
    highlight: false,
  },
  {
    id: 'monthly',
    name: 'Monthly Plan',
    price: 2500,
    perMeal: 2500 / 22,
    description: '22 working days a month. Best value for regular tiffin lovers.',
    features: [
      '22 lunches',
      'Priority delivery',
      'Complimentary sweet twice a week',
      'Auto-confirm on non-cancelled days',
    ],
    highlight: true,
  },
]

export default function Subscription() {
  const { subscription, setSubscription, showToast } = useContext(AppContext)
  const [loading, setLoading] = useState(false)

  const handleSelect = (plan) => {
    setLoading(true)
    const next = {
      id: plan.id,
      name: plan.name,
      price: plan.price,
      startedAt: new Date().toISOString(),
      status: 'active',
      lastAutoOrderDate: null,
    }
    setSubscription(next)
    saveSubscription(next)
    setLoading(false)
    showToast(`${plan.name} activated. Your meals will auto-confirm daily.`, 'success')
  }

  const todayString = new Date().toISOString().slice(0, 10)

  const handleCancelTodayMeal = () => {
    if (!subscription || subscription.status !== 'active') return
    const cutoff = new Date()
    cutoff.setHours(10, 0, 0, 0)
    const now = new Date()
    if (now > cutoff) {
      showToast('Cut-off time passed. Today’s subscription meal is locked.', 'warning')
      return
    }
    const orders = getOrders()
    const todaysSubOrderIndex = orders.findIndex(
      (o) =>
        o.isSubscriptionOrder &&
        o.createdAt.slice(0, 10) === todayString &&
        o.status === 'Confirmed',
    )
    if (todaysSubOrderIndex === -1) {
      showToast('No confirmed subscription meal for today to cancel.', 'info')
      return
    }
    orders[todaysSubOrderIndex].status = 'Canceled'
    saveOrders(orders)
    showToast('Today’s subscription meal has been canceled. No refund for subscription meals.', 'info')
  }

  const handleStopSubscription = () => {
    if (!subscription) return
    const updated = { ...subscription, status: 'stopped', stoppedAt: new Date().toISOString() }
    setSubscription(updated)
    saveSubscription(updated)
    showToast('Subscription stopped. You can start again anytime.', 'info')
  }

  return (
    <div className="page">
      <h1 className="section-heading">Subscription Plans</h1>
      <p className="section-subtitle">
        Let Homely Tiffin take over your weekday meal planning with daily auto-confirmed meals.
      </p>

      {subscription && (
        <section className="card" style={{ marginBottom: '2rem' }}>
          <h2
            style={{
              fontFamily: 'Poppins, system-ui, sans-serif',
              fontSize: '1.1rem',
              marginBottom: '0.3rem',
            }}
          >
            Your Current Plan
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#7a5540', marginBottom: '0.4rem' }}>
            {subscription.name} • Started on {new Date(subscription.startedAt).toLocaleDateString()}
          </p>
          <p
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '0.1rem 0.6rem',
              borderRadius: 999,
              fontSize: '0.78rem',
              backgroundColor:
                subscription.status === 'active' ? '#e4f7eb' : 'rgba(250, 204, 21, 0.16)',
              color: subscription.status === 'active' ? '#217a3a' : '#854d0e',
              marginBottom: '0.7rem',
            }}
          >
            Status: {subscription.status}
          </p>
          <p style={{ fontSize: '0.84rem', color: '#8c6a47', marginBottom: '0.8rem' }}>
            Subscription meals are automatically confirmed every working day. Cancel before 10:00 AM
            if you do not want today&apos;s meal.
          </p>
          <div className="layout-inline" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleCancelTodayMeal}
              disabled={subscription.status !== 'active'}
            >
              Cancel Today’s Meal
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleStopSubscription}
              disabled={subscription.status !== 'active'}
            >
              Stop Subscription
            </button>
          </div>
        </section>
      )}

      <section>
        <div className="grid grid-3">
          {plans.map((plan) => (
            <SubscriptionCard
              key={plan.id}
              plan={plan}
              onSelect={handleSelect}
              isActive={subscription?.id === plan.id && subscription.status === 'active'}
            />
          ))}
        </div>
      </section>
      <section style={{ marginTop: '2.5rem' }}>
        <h2 className="section-heading">Subscription Rules</h2>
        <ul
          style={{
            marginTop: '0.6rem',
            fontSize: '0.9rem',
            color: '#7a5540',
            display: 'grid',
            gap: '0.35rem',
          }}
        >
          <li>Meals are auto-confirmed daily for active subscribers.</li>
          <li>Cancel before the 10:00 AM cut-off to skip a day.</li>
          <li>No wallet refund is issued for cancelled subscription meals.</li>
          <li>One-time orders can be refunded to wallet on cancellation.</li>
        </ul>
      </section>
    </div>
  )
}


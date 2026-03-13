import { useEffect, useState } from 'react'
import { getOrders } from '../utils/storage'

export default function OrderHistory() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    setOrders(getOrders())
  }, [])

  return (
    <div className="page page-narrow">
      <h1 className="section-heading">Order History</h1>
      <p className="section-subtitle">
        Track all your one-time and subscription orders along with delivery and refund status.
      </p>
      {orders.length === 0 ? (
        <div className="empty-state">
          <p>No orders yet.</p>
          <p style={{ marginTop: 4, fontSize: '0.9rem' }}>
            Place your first tiffin order to see it appear here.
          </p>
        </div>
      ) : (
        <div className="layout-stack">
          {orders.map((order) => (
            <article key={order.id} className="card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '0.6rem',
                  marginBottom: '0.4rem',
                }}
              >
                <div>
                  <p
                    style={{
                      fontFamily: 'Poppins, system-ui, sans-serif',
                      fontSize: '0.95rem',
                      fontWeight: 600,
                    }}
                  >
                    {order.isSubscriptionOrder ? 'Subscription Meal' : 'One-time Order'}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: '#8c6a47' }}>
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: '#8c6a47' }}>
                    Delivery slot: {order.deliveryTime || 'Standard lunch window'}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p className="price-tag">₹{order.amount}</p>
                  <span
                    className={`pill-status ${
                      order.status === 'Delivered'
                        ? 'delivered'
                        : order.status === 'Canceled'
                        ? 'canceled'
                        : 'confirmed'
                    }`}
                  >
                    {order.status}
                  </span>
                  {order.refundAmount > 0 && (
                    <p
                      style={{
                        marginTop: 4,
                        fontSize: '0.78rem',
                        color: '#217a3a',
                      }}
                    >
                      Refunded: ₹{order.refundAmount} to wallet
                    </p>
                  )}
                </div>
              </div>
              <ul
                style={{
                  fontSize: '0.82rem',
                  color: '#7a5540',
                  marginTop: '0.4rem',
                }}
              >
                {order.items.map((item, idx) => (
                  <li key={idx}>
                    {item.name} ×{item.quantity || 1} • {item.foodType} • {item.spiceLevel}
                  </li>
                ))}
              </ul>
              {order.instructions && (
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: '#8c6a47',
                    marginTop: '0.4rem',
                  }}
                >
                  Note: {order.instructions}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}


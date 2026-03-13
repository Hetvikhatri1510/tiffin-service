import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../App'
import OrderSummary from '../components/OrderSummary'

export default function Cart() {
  const { cart, updateCartItem, removeCartItem, clearCart, showToast } = useContext(AppContext)
  const navigate = useNavigate()

  const handleQty = (index, quantity) => {
    updateCartItem(index, { quantity })
  }

  const handleProceed = () => {
    if (cart.length === 0) {
      showToast('Please add at least one meal before checkout.', 'warning')
      return
    }
    navigate('/order', { state: { fromCart: true } })
  }

  return (
    <div className="page layout-split page-narrow">
      <section>
        <h1 className="section-heading">Your Cart</h1>
        <p className="section-subtitle">
          Review your customised meals before confirming your order and delivery slot.
        </p>
        {cart.length === 0 ? (
          <div className="empty-state">
            <p>Your cart is empty right now.</p>
            <p style={{ marginTop: 4, fontSize: '0.9rem' }}>
              Browse our menu to add your first homely tiffin.
            </p>
            <Link to="/menu" className="btn btn-primary" style={{ marginTop: '1.3rem' }}>
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="layout-stack">
            {cart.map((item, index) => (
              <article key={`${item.id}-${index}`} className="card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: 'Poppins, system-ui, sans-serif',
                        fontSize: '1rem',
                        marginBottom: 2,
                      }}
                    >
                      {item.name}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#8c6a47' }}>
                      {item.foodType} • {item.spiceLevel}
                    </p>
                    {(item.extraRotis || item.extraSweet) && (
                      <p style={{ fontSize: '0.82rem', color: '#a17651', marginTop: 2 }}>
                        {item.extraRotis && 'Extra Rotis'}{' '}
                        {item.extraRotis && item.extraSweet && '• '}{' '}
                        {item.extraSweet && 'Extra Sweet'}
                      </p>
                    )}
                    <div style={{ marginTop: '0.5rem', fontSize: '0.82rem' }}>
                      <label>
                        Qty:{' '}
                        <input
                          type="number"
                          min={1}
                          max={10}
                          value={item.quantity}
                          onChange={(e) =>
                            handleQty(index, Math.max(1, Number(e.target.value) || 1))
                          }
                          style={{
                            width: 56,
                            padding: '0.2rem 0.45rem',
                            borderRadius: 999,
                            border: '1px solid #e2c4a5',
                          }}
                        />
                      </label>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p className="price-tag">₹{item.unitPrice * item.quantity}</p>
                    <p style={{ fontSize: '0.8rem', color: '#8c6a47' }}>₹{item.unitPrice} each</p>
                    <button
                      type="button"
                      onClick={() => removeCartItem(index)}
                      style={{
                        marginTop: '0.6rem',
                        fontSize: '0.82rem',
                        color: '#b42318',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
            <button
              type="button"
              className="btn btn-ghost"
              style={{ alignSelf: 'flex-start' }}
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>
        )}
      </section>
      <aside>
        <OrderSummary cart={cart} />
        <button
          type="button"
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '1rem', justifyContent: 'center' }}
          onClick={handleProceed}
        >
          Proceed to Checkout
        </button>
      </aside>
    </div>
  )
}


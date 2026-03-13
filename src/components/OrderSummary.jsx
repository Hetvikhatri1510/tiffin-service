import { useMemo } from 'react'

export default function OrderSummary({ cart }) {
  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
    const delivery = subtotal >= 500 || subtotal === 0 ? 0 : 25
    const total = subtotal + delivery
    return { subtotal, delivery, total }
  }, [cart])

  return (
    <section className="card" style={{ position: 'sticky', top: '6rem' }}>
      <h2 className="section-heading" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
        Order Summary
      </h2>
      {cart.length === 0 ? (
        <p className="muted" style={{ fontSize: '0.9rem' }}>
          Add meals from the menu to see a detailed breakdown here.
        </p>
      ) : (
        <>
          <div style={{ fontSize: '0.85rem', marginBottom: '0.6rem' }}>
            {cart.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 4,
                }}
              >
                <div>
                  <div style={{ fontWeight: 500 }}>{item.name}</div>
                  <div style={{ fontSize: '0.78rem', color: '#8c6a47' }}>
                    x{item.quantity} • {item.foodType} • {item.spiceLevel}
                  </div>
                </div>
                <div style={{ fontWeight: 600 }}>₹{item.unitPrice * item.quantity}</div>
              </div>
            ))}
          </div>
          <hr className="subtle-divider" />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.9rem',
              marginBottom: 4,
            }}
          >
            <span>Subtotal</span>
            <span>₹{totals.subtotal}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.85rem',
              color: '#8c6a47',
            }}
          >
            <span>Delivery</span>
            <span>{totals.delivery === 0 ? 'Free' : `₹${totals.delivery}`}</span>
          </div>
          <hr className="subtle-divider" />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontWeight: 600 }}>Total Payable</span>
            <span className="price-tag">₹{totals.total}</span>
          </div>
        </>
      )}
    </section>
  )
}


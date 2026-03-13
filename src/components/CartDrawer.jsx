import { useContext, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { AppContext } from '../App'

function CartItemRow({ item, index, onChangeQty, onRemove }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 2.3fr) auto',
        gap: '0.6rem',
        padding: '0.65rem 0',
        borderBottom: '1px dashed rgba(0,0,0,0.05)',
      }}
    >
      <div style={{ fontSize: '0.82rem' }}>
        <div style={{ fontWeight: 600, marginBottom: 2 }}>{item.name}</div>
        <div style={{ color: '#8a6647', marginBottom: 2 }}>
          {item.foodType} • {item.spiceLevel}
        </div>
        {(item.extraRotis || item.extraSweet) && (
          <div style={{ fontSize: '0.78rem', color: '#a17651' }}>
            {item.extraRotis && 'Extra Rotis'} {item.extraRotis && item.extraSweet && '• '}{' '}
            {item.extraSweet && 'Extra Sweet'}
          </div>
        )}
        <button
          type="button"
          onClick={() => onRemove(index)}
          style={{
            marginTop: 4,
            background: 'transparent',
            border: 'none',
            fontSize: '0.8rem',
            color: '#b42318',
            cursor: 'pointer',
          }}
        >
          Remove
        </button>
      </div>
      <div style={{ textAlign: 'right', fontSize: '0.82rem' }}>
        <div style={{ marginBottom: 4 }}>
          <span>x</span>
          <input
            type="number"
            min={1}
            max={10}
            value={item.quantity}
            onChange={(e) => {
              const qty = Math.max(1, Number(e.target.value) || 1)
              onChangeQty(index, qty)
            }}
            style={{
              width: 46,
              marginLeft: 6,
              padding: '0.15rem 0.35rem',
              borderRadius: 999,
              border: '1px solid #e2c4a5',
            }}
          />
        </div>
        <div style={{ fontWeight: 600 }}>₹{item.unitPrice * item.quantity}</div>
        <div style={{ fontSize: '0.75rem', color: '#8c6a47' }}>₹{item.unitPrice} each</div>
      </div>
    </div>
  )
}

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, updateCartItem, removeCartItem } = useContext(AppContext)

  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
    const delivery = subtotal >= 500 || subtotal === 0 ? 0 : 25
    const total = subtotal + delivery
    return { subtotal, delivery, total }
  }, [cart])

  const handleQtyChange = (index, quantity) => {
    updateCartItem(index, { quantity })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: '#000',
              zIndex: 60,
            }}
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              maxWidth: 420,
              background: 'linear-gradient(to bottom, #fff9f2, #fffdf9)',
              boxShadow: '-18px 0 45px rgba(0,0,0,0.18)',
              zIndex: 70,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                padding: '1rem 1.25rem',
                borderBottom: '1px solid rgba(234, 205, 179, 0.9)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'Poppins, system-ui, sans-serif',
                    fontWeight: 600,
                    fontSize: '1rem',
                  }}
                >
                  Your Cart
                </div>
                <div style={{ fontSize: '0.8rem', color: '#8c6a47' }}>
                  {cart.length === 0 ? 'No items added yet' : `${cart.length} item(s) in bag`}
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                style={{
                  borderRadius: 999,
                  border: '1px solid rgba(210, 169, 136, 0.9)',
                  padding: '0.25rem 0.5rem',
                  backgroundColor: '#fffaf3',
                }}
              >
                <FiX size={18} />
              </button>
            </div>

            <div
              style={{
                flex: 1,
                padding: '0.75rem 1.25rem 1rem',
                overflowY: 'auto',
              }}
            >
              {cart.length === 0 ? (
                <div className="empty-state">
                  <p>Looks a little empty in here.</p>
                  <p style={{ marginTop: 4, fontSize: '0.85rem' }}>
                    Explore our menu and add your first tiffin.
                  </p>
                  <Link
                    to="/menu"
                    onClick={onClose}
                    className="btn btn-primary"
                    style={{ marginTop: '1.3rem' }}
                  >
                    Browse Menu
                  </Link>
                </div>
              ) : (
                <>
                  {cart.map((item, index) => (
                    <CartItemRow
                      key={`${item.id}-${index}`}
                      item={item}
                      index={index}
                      onChangeQty={handleQtyChange}
                      onRemove={removeCartItem}
                    />
                  ))}
                </>
              )}
            </div>

            <div
              style={{
                padding: '0.85rem 1.25rem 1.1rem',
                borderTop: '1px solid rgba(234, 205, 179, 0.9)',
                background: 'linear-gradient(to top, #fff4e6, #fffaf3)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 4,
                  fontSize: '0.85rem',
                }}
              >
                <span>Subtotal</span>
                <span>₹{totals.subtotal}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                  fontSize: '0.8rem',
                  color: '#8c6a47',
                }}
              >
                <span>Delivery</span>
                <span>{totals.delivery === 0 ? 'Free' : `₹${totals.delivery}`}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                  fontWeight: 600,
                }}
              >
                <span>Total</span>
                <span>₹{totals.total}</span>
              </div>

              <Link
                to="/cart"
                onClick={onClose}
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Review &amp; Checkout
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}


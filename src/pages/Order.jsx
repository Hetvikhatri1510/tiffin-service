import { useContext, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AppContext } from '../App'
import { MENU_ITEMS, MEAL_TYPES, SPICE_LEVELS } from '../data/menuData'
import { getOrders, saveOrders, creditWallet } from '../utils/storage'

export default function Order() {
  const { currentUser, cart, clearCart, showToast, setWallet } = useContext(AppContext)
  const location = useLocation()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: currentUser?.name || '',
    phone: '',
    address: '',
    mealPlan: MENU_ITEMS[1]?.id || '',
    foodType: MEAL_TYPES.NORMAL,
    spiceLevel: SPICE_LEVELS[1],
    deliveryTime: '13:00',
    instructions: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successOrder, setSuccessOrder] = useState(null)

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.address) {
      showToast('Please fill in name, phone and address.', 'warning')
      return
    }
    setIsSubmitting(true)

    const now = new Date()
    const newOrder = {
      id: `ORD-${now.getTime()}`,
      userEmail: currentUser?.email || null,
      createdAt: now.toISOString(),
      type: location.state?.fromCart ? 'cart' : 'single',
      items:
        location.state?.fromCart && cart.length
          ? cart
          : [
              {
                id: form.mealPlan,
                name: MENU_ITEMS.find((m) => m.id === form.mealPlan)?.name || 'Selected Tiffin',
                foodType: form.foodType,
                spiceLevel: form.spiceLevel,
                quantity: 1,
                extraRotis: false,
                extraSweet: false,
                unitPrice: MENU_ITEMS.find((m) => m.id === form.mealPlan)?.price || 0,
              },
            ],
      address: form.address,
      phone: form.phone,
      deliveryTime: form.deliveryTime,
      instructions: form.instructions,
      status: 'Confirmed',
      isSubscriptionOrder: false,
      amount: 0,
      refundAmount: 0,
    }

    newOrder.amount = newOrder.items.reduce(
      (sum, item) => sum + item.unitPrice * (item.quantity || 1),
      0,
    )

    const orders = getOrders()
    orders.unshift(newOrder)
    saveOrders(orders)
    clearCart()
    setSuccessOrder(newOrder)
    setIsSubmitting(false)
    showToast('Order confirmed! Check Order History for status.', 'success')
  }

  const handleGoToHistory = () => {
    navigate('/orders')
  }

  const handleSimulateCancelWithRefund = () => {
    if (!successOrder) return
    const orders = getOrders()
    const idx = orders.findIndex((o) => o.id === successOrder.id)
    if (idx === -1) return
    orders[idx].status = 'Canceled'
    orders[idx].refundAmount = orders[idx].amount
    saveOrders(orders)
    const updatedWallet = creditWallet(orders[idx].amount)
    setWallet(updatedWallet)
    showToast('Order canceled. Refund added to your wallet.', 'success')
    navigate('/orders')
  }

  if (successOrder) {
    return (
      <div className="page page-narrow">
        <section className="card">
          <div className="badge" style={{ marginBottom: '0.6rem' }}>
            Order Confirmed
          </div>
          <h1 className="section-heading" style={{ fontSize: '1.6rem' }}>
            Your homely tiffin is on its way
          </h1>
          <p className="section-subtitle" style={{ marginBottom: '1rem' }}>
            Order ID: <strong>{successOrder.id}</strong>
          </p>
          <p style={{ fontSize: '0.9rem', color: '#7a5540', marginBottom: '0.9rem' }}>
            We&apos;ve shared your order details and delivery window in the Order History section. In
            case of change in plan, you can cancel this order and simulate a wallet refund using the
            options below.
          </p>
          <div className="layout-stack">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleGoToHistory}
              style={{ maxWidth: 260 }}
            >
              View Order History
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleSimulateCancelWithRefund}
              style={{ maxWidth: 260 }}
            >
              Cancel &amp; Simulate Refund
            </button>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="page page-narrow">
      <h1 className="section-heading">Delivery &amp; Order Details</h1>
      <p className="section-subtitle">
        Share your delivery address and preferred time slot. Cart items will be confirmed as a
        single order.
      </p>
      <form className="card" onSubmit={handleSubmit}>
        <div className="field-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            required
          />
        </div>
        <div className="field-group">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            required
          />
        </div>
        <div className="field-group">
          <label htmlFor="address">Delivery Address</label>
          <textarea
            id="address"
            value={form.address}
            onChange={(e) => handleChange('address', e.target.value)}
            required
          />
        </div>
        {!location.state?.fromCart && (
          <>
            <div className="field-group">
              <label htmlFor="mealPlan">Select Meal Plan</label>
              <select
                id="mealPlan"
                value={form.mealPlan}
                onChange={(e) => handleChange('mealPlan', e.target.value)}
              >
                {MENU_ITEMS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} (₹{m.price})
                  </option>
                ))}
              </select>
            </div>
            <div className="field-group">
              <label>Food Type</label>
              <div className="field-inline">
                {Object.values(MEAL_TYPES).map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`pill-option ${form.foodType === type ? 'selected' : ''}`}
                    onClick={() => handleChange('foodType', type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            <div className="field-group">
              <label>Spice Level</label>
              <div className="field-inline">
                {SPICE_LEVELS.map((level) => (
                  <button
                    key={level}
                    type="button"
                    className={`pill-option ${form.spiceLevel === level ? 'selected' : ''}`}
                    onClick={() => handleChange('spiceLevel', level)}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
        <div className="field-group">
          <label htmlFor="deliveryTime">Preferred Delivery Time</label>
          <input
            id="deliveryTime"
            type="time"
            value={form.deliveryTime}
            onChange={(e) => handleChange('deliveryTime', e.target.value)}
          />
        </div>
        <div className="field-group">
          <label htmlFor="instructions">Special Instructions</label>
          <textarea
            id="instructions"
            value={form.instructions}
            onChange={(e) => handleChange('instructions', e.target.value)}
            placeholder="Eg. Please call on arrival, no green chilli, send fork & spoon etc."
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
          style={{ marginTop: '0.6rem' }}
        >
          {isSubmitting ? 'Confirming...' : 'Place Order'}
        </button>
      </form>
    </div>
  )
}


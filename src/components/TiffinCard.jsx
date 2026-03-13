import { useContext, useState } from 'react'
import { FiPlus } from 'react-icons/fi'
import { AppContext } from '../App'
import { MEAL_TYPES, SPICE_LEVELS, EXTRA_PRICING } from '../data/menuData'

export default function TiffinCard({ item }) {
  const { addToCart } = useContext(AppContext)
  const [foodType, setFoodType] = useState(MEAL_TYPES.NORMAL)
  const [spiceLevel, setSpiceLevel] = useState(SPICE_LEVELS[1])
  const [extraRotis, setExtraRotis] = useState(false)
  const [extraSweet, setExtraSweet] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const extrasCost =
    (extraRotis ? EXTRA_PRICING.extraRoti : 0) + (extraSweet ? EXTRA_PRICING.extraSweet : 0)
  const unitPrice = item.price + extrasCost
  const totalPrice = unitPrice * quantity

  const handleAdd = () => {
    addToCart({
      id: item.id,
      name: item.name,
      basePrice: item.price,
      unitPrice,
      totalPrice,
      foodType,
      spiceLevel,
      extraRotis,
      extraSweet,
      quantity,
    })
  }

  return (
    <article
      className="card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.9rem',
        height: '100%',
      }}
    >
      <div
        style={{
          borderRadius: 16,
          overflow: 'hidden',
          position: 'relative',
          marginBottom: '0.4rem',
        }}
      >
        <img src={item.image} alt={item.name} style={{ height: 180, width: '100%', objectFit: 'cover' }} />
        {item.tag && (
          <span
            className="badge"
            style={{
              position: 'absolute',
              left: 10,
              top: 10,
              backgroundColor: 'rgba(255, 122, 0, 0.96)',
              color: '#fffefb',
              boxShadow: '0 12px 26px rgba(0,0,0,0.22)',
            }}
          >
            {item.tag}
          </span>
        )}
      </div>
      <div style={{ flex: 1 }}>
        <h3
          style={{
            fontFamily: 'Poppins, system-ui, sans-serif',
            fontSize: '1.1rem',
            marginBottom: '0.1rem',
          }}
        >
          {item.name}
        </h3>
        <p style={{ fontSize: '0.86rem', color: '#7b5a3a', marginBottom: '0.3rem' }}>
          {item.shortDescription}
        </p>
        <ul style={{ fontSize: '0.8rem', color: '#8c6a47', marginBottom: '0.7rem' }}>
          {item.details.map((d) => (
            <li key={d}>• {d}</li>
          ))}
        </ul>
      </div>
      <div className="field-group" style={{ marginBottom: '0.4rem' }}>
        <label>Food type</label>
        <div className="field-inline">
          {Object.values(MEAL_TYPES).map((type) => (
            <button
              key={type}
              type="button"
              className={`pill-option ${foodType === type ? 'selected' : ''}`}
              onClick={() => setFoodType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
      <div className="field-group" style={{ marginBottom: '0.4rem' }}>
        <label>Spice level</label>
        <div className="field-inline">
          {SPICE_LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              className={`pill-option ${spiceLevel === level ? 'selected' : ''}`}
              onClick={() => setSpiceLevel(level)}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: '0.6rem',
          fontSize: '0.82rem',
          marginBottom: '0.35rem',
        }}
      >
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={extraRotis}
            onChange={(e) => setExtraRotis(e.target.checked)}
          />
          <span>Extra rotis (+₹{EXTRA_PRICING.extraRoti})</span>
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={extraSweet}
            onChange={(e) => setExtraSweet(e.target.checked)}
          />
          <span>Extra sweet (+₹{EXTRA_PRICING.extraSweet})</span>
        </label>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.8rem',
          marginTop: '0.3rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span className="price-tag">₹{unitPrice}</span>
          <span style={{ fontSize: '0.78rem', color: '#8c6a47' }}>per meal</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input
            type="number"
            min={1}
            max={10}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
            style={{ width: 56 }}
          />
          <button type="button" className="btn btn-primary" onClick={handleAdd}>
            <FiPlus size={16} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  )
}


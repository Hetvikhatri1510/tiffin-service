import { FiCheck } from 'react-icons/fi'

export default function SubscriptionCard({ plan, onSelect, isActive }) {
  return (
    <article
      className="card"
      style={{
        border:
          plan.highlight || isActive ? '1.5px solid rgba(255, 122, 0, 0.8)' : '1px solid #f0decd',
        position: 'relative',
      }}
    >
      {plan.highlight && (
        <span
          className="badge"
          style={{
            position: 'absolute',
            top: 10,
            right: 10,
            backgroundColor: '#ff7a00',
            color: '#fffaf5',
          }}
        >
          Most Popular
        </span>
      )}
      {isActive && !plan.highlight && (
        <span
          className="badge"
          style={{
            position: 'absolute',
            top: 10,
            right: 10,
            backgroundColor: '#e3f2ff',
            color: '#145c9e',
          }}
        >
          Active
        </span>
      )}
      <h3
        style={{
          fontFamily: 'Poppins, system-ui, sans-serif',
          fontSize: '1.1rem',
          marginBottom: '0.2rem',
        }}
      >
        {plan.name}
      </h3>
      <p className="muted" style={{ fontSize: '0.9rem', marginBottom: '0.7rem' }}>
        {plan.description}
      </p>
      <p className="price-tag" style={{ marginBottom: '0.15rem' }}>
        ₹{plan.price}
      </p>
      <p style={{ fontSize: '0.82rem', color: '#8c6a47', marginBottom: '0.7rem' }}>
        ~₹{plan.perMeal.toFixed(0)} / meal equivalent
      </p>
      <ul
        style={{
          fontSize: '0.85rem',
          color: '#7a5540',
          display: 'grid',
          gap: '0.3rem',
          marginBottom: '1rem',
        }}
      >
        {plan.features.map((f) => (
          <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <FiCheck size={14} color="#2e7d32" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={isActive ? 'btn btn-outline' : 'btn btn-primary'}
        style={{ width: '100%', justifyContent: 'center' }}
        onClick={() => onSelect(plan)}
      >
        {isActive ? 'Manage Plan' : 'Start Subscription'}
      </button>
    </article>
  )
}


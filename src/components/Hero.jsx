import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="page" style={{ paddingTop: '4.5rem', paddingBottom: '2rem' }}>
      <div className="layout-split" style={{ alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="pill" style={{ marginBottom: '0.9rem' }}>
            <span>Healthy Homemade Meals Delivered Daily</span>
          </div>
          <h1
            style={{
              fontFamily: 'Poppins, system-ui, sans-serif',
              fontSize: '2.6rem',
              lineHeight: 1.1,
              marginBottom: '0.8rem',
              color: '#1c1209',
            }}
          >
            Healthy Homemade Tiffin
            <br />
            Delivered To Your Door
          </h1>
          <p style={{ maxWidth: 480, color: '#6a4a33', marginBottom: '1.4rem' }}>
            Freshly cooked, portion-balanced Gujarati & North Indian meals prepared in a FSSAI
            compliant kitchen. Jain-friendly, customisable and perfect for busy weekdays.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.2rem' }}>
            <Link to="/menu" className="btn btn-primary">
              View Menu
            </Link>
            <Link to="/subscription" className="btn btn-outline">
              Subscribe Now
            </Link>
          </div>
          <div className="chip-row">
            <span className="chip">Jain Options</span>
            <span className="chip">Spice Control</span>
            <span className="chip">Daily Delivery</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card"
          style={{
            borderRadius: 26,
            padding: '1.2rem',
            background:
              'radial-gradient(circle at top left, #fff6eb 0, #ffffff 55%, #ffe8cf 100%)',
          }}
        >
          <div
            style={{
              borderRadius: 22,
              overflow: 'hidden',
              boxShadow: '0 28px 50px rgba(0, 0, 0, 0.18)',
              marginBottom: '1rem',
            }}
          >
            <img
              src="https://images.pexels.com/photos/1437812/pexels-photo-1437812.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Homely tiffin illustration"
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.9rem' }}>
            <div>
              <p style={{ fontSize: '0.8rem', color: '#b45b13', marginBottom: '0.2rem' }}>
                Today&apos;s Featured
              </p>
              <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>Premium Paneer Tiffin</p>
              <p style={{ fontSize: '0.8rem', color: '#8a6647' }}>4 Rotis • Paneer • Dal • Rice</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p className="price-tag" style={{ marginBottom: 4 }}>
                ₹160
              </p>
              <p style={{ fontSize: '0.72rem', color: '#8a6647' }}>Free delivery for subscribers</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


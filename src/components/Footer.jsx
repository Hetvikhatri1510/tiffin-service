import { Link } from 'react-router-dom'
import { FiInstagram, FiFacebook, FiPhoneCall, FiMail } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: 'auto',
        borderTop: '1px solid rgba(234, 205, 179, 0.7)',
        background:
          'radial-gradient(circle at top, rgba(255, 247, 237, 0.95), rgba(255, 241, 224, 0.98))',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '2.5rem 1.5rem 1.5rem',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))',
          gap: '2rem',
        }}
      >
        <div>
          <h3
            style={{
              fontFamily: 'Poppins, system-ui, sans-serif',
              fontWeight: 700,
              marginBottom: '0.5rem',
              fontSize: '1.1rem',
            }}
          >
            Homely Tiffin
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#7a5540', maxWidth: 360 }}>
            Healthy homemade meals for busy students and working professionals in Anand. Freshly
            cooked in small batches, packed with care, and delivered daily.
          </p>
          <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.2rem' }}>
            <a
              href="#"
              aria-label="Instagram"
              style={{
                width: 32,
                height: 32,
                borderRadius: 999,
                border: '1px solid rgba(210, 169, 136, 0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#b45b13',
              }}
            >
              <FiInstagram size={16} />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              style={{
                width: 32,
                height: 32,
                borderRadius: 999,
                border: '1px solid rgba(210, 169, 136, 0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#b45b13',
              }}
            >
              <FiFacebook size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.8rem' }}>Quick Links</h4>
          <ul style={{ display: 'grid', gap: '0.4rem', fontSize: '0.9rem', color: '#7a5540' }}>
            <li>
              <Link to="/menu">Today&apos;s Menu</Link>
            </li>
            <li>
              <Link to="/subscription">Subscription Plans</Link>
            </li>
            <li>
              <Link to="/orders">Order History</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.8rem' }}>Support</h4>
          <ul style={{ display: 'grid', gap: '0.4rem', fontSize: '0.9rem', color: '#7a5540' }}>
            <li>
              <Link to="/faq">FAQs (coming inline)</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>Delivery in Anand city only</li>
          </ul>
        </div>

        <div>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.8rem' }}>Contact</h4>
          <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.9rem', color: '#7a5540' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <FiPhoneCall />
              <span>+91 9876543210</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <FiMail />
              <span>homelytiffin@gmail.com</span>
            </div>
            <p>Vidyapith Road, Anand, Gujarat</p>
          </div>
        </div>
      </div>
      <div
        style={{
          borderTop: '1px solid rgba(234, 205, 179, 0.65)',
          padding: '0.8rem 1.5rem',
          fontSize: '0.78rem',
          color: '#8f6a4b',
          textAlign: 'center',
        }}
      >
        © {new Date().getFullYear()} Homely Tiffin Service. All rights reserved.
      </div>
    </footer>
  )
}


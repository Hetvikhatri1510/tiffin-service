import { useState, useContext } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiMenu, FiX, FiShoppingBag, FiUser } from 'react-icons/fi'
import { AppContext } from '../App'

export default function Navbar() {
  const { cart, currentUser, openCart } = useContext(AppContext)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'blur(16px)',
        background:
          'linear-gradient(to bottom, rgba(255, 250, 244, 0.92), rgba(255, 250, 244, 0.92))',
        borderBottom: '1px solid rgba(244, 219, 197, 0.7)',
      }}
    >
      <nav
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0.8rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              background:
                'conic-gradient(from 200deg, #ff9b3d 0, #ff7a00 30%, #ffb36a 60%, #ffe8c0 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 12px 26px rgba(255, 122, 0, 0.45)',
            }}
          >
            <span style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 700 }}>H</span>
          </div>
          <div style={{ lineHeight: 1.1 }}>
            <div
              style={{
                fontFamily: 'Poppins, system-ui, sans-serif',
                fontWeight: 700,
                letterSpacing: '0.04em',
                fontSize: '0.96rem',
                textTransform: 'uppercase',
                color: '#1f130a',
              }}
            >
              Homely Tiffin
            </div>
            <div style={{ fontSize: '0.75rem', color: '#b45b13' }}>Healthy Homemade Meals</div>
          </div>
        </Link>

        <button
          onClick={() => setOpen((v) => !v)}
          className="nav-toggle"
          style={{
            borderRadius: 999,
            padding: '0.4rem 0.55rem',
            border: '1px solid rgba(228, 195, 168, 0.9)',
            backgroundColor: '#fffaf3',
            display: 'none',
          }}
        >
          {open ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>

        <div
          className="nav-links"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            fontSize: '0.9rem',
            fontWeight: 500,
          }}
        >
          {[
            { to: '/', label: 'Home' },
            { to: '/menu', label: 'Menu' },
            { to: '/subscription', label: 'Subscription' },
            { to: '/order', label: 'Order' },
            { to: '/about', label: 'About' },
            { to: '/contact', label: 'Contact' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link-active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <button
            onClick={() => {
              openCart()
            }}
            className="btn btn-ghost"
            style={{ paddingInline: '0.95rem', position: 'relative' }}
            aria-label="Open cart"
          >
            <FiShoppingBag />
            {cartCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -4,
                  right: -4,
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  backgroundColor: '#ff7a00',
                  color: '#fff',
                  fontSize: '0.65rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 18px rgba(255, 122, 0, 0.5)',
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
          {!isAuthPage && (
            <>
              {currentUser ? (
                <Link to="/profile" className="btn btn-outline">
                  <FiUser />
                  <span>Hi, {currentUser.name.split(' ')[0]}</span>
                </Link>
              ) : (
                <Link to="/login" className="btn btn-primary">
                  <FiUser />
                  <span>Login</span>
                </Link>
              )}
            </>
          )}
        </div>
      </nav>

      <style>
        {`
        .nav-link {
          position: relative;
          color: #7a4d22;
          padding-bottom: 0.1rem;
        }
        .nav-link-active {
          color: #2b1a0c;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -0.35rem;
          width: 0;
          height: 2px;
          border-radius: 999px;
          background: linear-gradient(90deg, #ff7a00, #ffb36a);
          transition: width 0.2s ease-out;
        }
        .nav-link:hover::after,
        .nav-link-active::after {
          width: 100%;
        }

        @media (max-width: 960px) {
          .nav-toggle {
            display: inline-flex;
          }
          .nav-links {
            display: none;
          }
        }
      `}
      </style>
    </header>
  )
}


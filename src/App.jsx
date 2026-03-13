import React, { useMemo, useState, useCallback, useEffect } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart'
import Order from './pages/Order'
import Subscription from './pages/Subscription'
import Profile from './pages/Profile'
import OrderHistory from './pages/OrderHistory'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import {
  getCurrentUser,
  getCart,
  saveCart,
  getWalletBalance,
  getSubscription,
} from './utils/storage'

export const AppContext = React.createContext(null)

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

function AppShell() {
  const location = useLocation()
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser())
  const [cart, setCart] = useState(() => getCart())
  const [wallet, setWallet] = useState(() => getWalletBalance())
  const [subscription, setSubscription] = useState(() => getSubscription())
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    saveCart(cart)
  }, [cart])

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3200)
  }, [])

  const addToCart = useCallback(
    (item) => {
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (c) =>
            c.id === item.id &&
            c.foodType === item.foodType &&
            c.spiceLevel === item.spiceLevel &&
            c.extraRotis === item.extraRotis &&
            c.extraSweet === item.extraSweet,
        )
        if (existingIndex >= 0) {
          const updated = [...prev]
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + item.quantity,
          }
          return updated
        }
        return [...prev, item]
      })
      setIsCartOpen(true)
      showToast('Added to cart', 'success')
    },
    [showToast],
  )

  const updateCartItem = useCallback((index, changes) => {
    setCart((prev) => {
      const updated = [...prev]
      updated[index] = { ...updated[index], ...changes }
      return updated
    })
  }, [])

  const removeCartItem = useCallback((index) => {
    setCart((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const updateWallet = useCallback((amount) => {
    setWallet(amount)
  }, [])

  const updateSubscription = useCallback((sub) => {
    setSubscription(sub)
  }, [])

  const value = useMemo(
    () => ({
      currentUser,
      setCurrentUser,
      cart,
      addToCart,
      updateCartItem,
      removeCartItem,
      clearCart,
      wallet,
      setWallet: updateWallet,
      subscription,
      setSubscription: updateSubscription,
      showToast,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
    }),
    [
      currentUser,
      cart,
      wallet,
      subscription,
      addToCart,
      updateCartItem,
      removeCartItem,
      clearCart,
      updateWallet,
      updateSubscription,
      showToast,
    ],
  )

  return (
    <AppContext.Provider value={value}>
      <div className="app-shell">
        <Navbar />
        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        <div className="toast-container">
          <AnimatePresence>
            {toasts.map((toast) => (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 350, damping: 24 }}
                className={`toast ${
                  toast.type === 'warning'
                    ? 'toast-warning'
                    : toast.type === 'info'
                    ? 'toast-info'
                    : 'toast-success'
                }`}
              >
                <span>{toast.message}</span>
                <button onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}>×</button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/subscription" element={<Subscription />} />
              <Route path="/order" element={<Order />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/profile" element={<RequireAuth element={<Profile />} />} />
              <Route path="/orders" element={<RequireAuth element={<OrderHistory />} />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.main>
        </AnimatePresence>
        <Footer />
      </div>
    </AppContext.Provider>
  )
}

function RequireAuth({ element }) {
  const { currentUser } = React.useContext(AppContext)
  const location = useLocation()
  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return element
}

export default function App() {
  return <AppShell />
}

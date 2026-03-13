import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { testimonials } from '../data/testimonials'

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [])

  const active = testimonials[index]

  return (
    <section className="card" style={{ marginTop: '1rem' }}>
      <div className="pill" style={{ marginBottom: '0.7rem' }}>
        <span>What our regulars say</span>
      </div>
      <h2 className="section-heading" style={{ fontSize: '1.4rem', marginBottom: '0.6rem' }}>
        Trusted by students &amp; working professionals
      </h2>
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <p style={{ fontSize: '0.95rem', color: '#5d402a', marginBottom: '0.9rem' }}>
            “{active.message}”
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.9rem',
            }}
          >
            <div>
              <div style={{ fontWeight: 600 }}>{active.name}</div>
              <div style={{ fontSize: '0.8rem', color: '#8c6a47' }}>{active.role}</div>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                backgroundColor: '#fff4e6',
                padding: '0.25rem 0.5rem',
                borderRadius: 999,
              }}
            >
              <FiStar color="#ff7a00" />
              <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{active.rating}</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}


export default function Contact() {
  return (
    <div className="page page-narrow">
      <h1 className="section-heading">Contact Us</h1>
      <p className="section-subtitle">
        Have a question about subscriptions, Jain meals or delivery? We&apos;re just a message
        away.
      </p>
      <div className="layout-split">
        <section className="card">
          <h2
            style={{
              fontFamily: 'Poppins, system-ui, sans-serif',
              fontSize: '1.1rem',
              marginBottom: '0.6rem',
            }}
          >
            Drop us a message
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              alert('Thank you for reaching out! This demo records your query on this device only.')
              e.target.reset()
            }}
          >
            <div className="field-group">
              <label htmlFor="c-name">Name</label>
              <input id="c-name" type="text" required />
            </div>
            <div className="field-group">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" type="email" required />
            </div>
            <div className="field-group">
              <label htmlFor="c-message">Message</label>
              <textarea
                id="c-message"
                placeholder="Tell us how we can help – subscription change, feedback, delivery issue etc."
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </form>
        </section>
        <aside className="card">
          <h2
            style={{
              fontFamily: 'Poppins, system-ui, sans-serif',
              fontSize: '1.1rem',
              marginBottom: '0.6rem',
            }}
          >
            Our kitchen
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#7a5540', marginBottom: '0.8rem' }}>
            Homely Tiffin Service
            <br />
            Vidyapith Road, Anand, Gujarat
          </p>
          <p style={{ fontSize: '0.9rem', color: '#7a5540', marginBottom: '0.6rem' }}>
            Phone: <strong>+91 9876543210</strong>
            <br />
            Email: <strong>homelytiffin@gmail.com</strong>
          </p>
          <div
            style={{
              marginTop: '1rem',
              borderRadius: 16,
              background:
                'linear-gradient(135deg, rgba(255,122,0,0.08), rgba(255,179,106,0.15))',
              padding: '0.75rem',
              fontSize: '0.82rem',
              color: '#7a5540',
            }}
          >
            <p style={{ marginBottom: '0.4rem' }}>Serviceable areas</p>
            <p>We currently deliver within Anand city limits and selected college hostels nearby.</p>
          </div>
          <div
            style={{
              marginTop: '1.1rem',
              borderRadius: 14,
              overflow: 'hidden',
              backgroundColor: '#e5e7eb',
              height: 180,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.85rem',
              color: '#4b5563',
            }}
          >
            Google Maps preview
            <br />
            (placeholder for live map)
          </div>
        </aside>
      </div>
    </div>
  )
}


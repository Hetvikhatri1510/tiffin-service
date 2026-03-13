export default function FAQ() {
  const faqs = [
    {
      q: 'How does the subscription work?',
      a: 'Choose a weekly or monthly plan, customise your preference once and we will send a fresh tiffin every working day. You only need to cancel on days you do not want a meal.',
    },
    {
      q: 'Can I cancel meals on certain days?',
      a: 'Yes. For subscription users, you can cancel the upcoming meal before the daily cut-off time. For one-time orders, you can cancel until the tiffin is marked as prepared and the amount will be refunded to your in-app wallet.',
    },
    {
      q: 'Do you provide Jain food?',
      a: 'Absolutely. While placing an order or subscribing, choose the Jain option and we will ensure your meals are prepared without onion and garlic.',
    },
    {
      q: 'What if I miss a delivery?',
      a: 'If our delivery partner is unable to reach you, your tiffin is marked as returned. For subscription users this day is counted as consumed; for one-time orders you can raise a support request from your order history.',
    },
  ]

  return (
    <section style={{ marginTop: '2.5rem' }}>
      <h2 className="section-heading">Frequently Asked Questions</h2>
      <p className="section-subtitle">
        Everything you need to know about how Homely Tiffin fits into your daily routine.
      </p>
      <div className="grid" style={{ gap: '0.8rem' }}>
        {faqs.map((item) => (
          <details
            key={item.q}
            className="card"
            style={{
              padding: '0.9rem 1rem',
              cursor: 'pointer',
            }}
          >
            <summary
              style={{
                fontWeight: 600,
                fontSize: '0.95rem',
                listStyle: 'none',
              }}
            >
              {item.q}
            </summary>
            <p
              style={{
                fontSize: '0.88rem',
                color: '#7a5540',
                marginTop: '0.5rem',
              }}
            >
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  )
}


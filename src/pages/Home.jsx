import Hero from '../components/Hero'
import TestimonialSlider from '../components/TestimonialSlider'
import FAQ from '../components/FAQ'
import SubscriptionCard from '../components/SubscriptionCard'
import { useContext } from 'react'
import { AppContext } from '../App'

const plans = [
  {
    id: 'weekly',
    name: 'Weekly Plan',
    price: 700,
    description: 'Ideal if you want to try us out or need meals for a busy exam week.',
    perMeal: 700 / 6,
    features: ['6 lunches per week', 'Daily customisation', 'Pause for exams or travel'],
    highlight: false,
  },
  {
    id: 'monthly',
    name: 'Monthly Plan',
    price: 2500,
    description: 'Best value for regulars who prefer homely tiffin over outside food.',
    perMeal: 2500 / 22,
    features: ['22 lunches a month', 'Priority delivery slot', 'Complimentary sweet twice a week'],
    highlight: true,
  },
]

export default function Home() {
  const { subscription, showToast, setSubscription } = useContext(AppContext)

  const handleSelectPlan = (plan) => {
    const sub = {
      id: plan.id,
      name: plan.name,
      price: plan.price,
      startedAt: new Date().toISOString(),
      status: 'active',
    }
    setSubscription(sub)
    showToast(`${plan.name} activated. Your meals will auto-confirm daily.`, 'success')
  }

  return (
    <>
      <Hero />
      <section className="page">
        <section style={{ marginBottom: '2.5rem' }}>
          <h2 className="section-heading">Why choose Homely Tiffin?</h2>
          <p className="section-subtitle">
            Designed for students, hostellers and working professionals who miss ghar ka khana.
          </p>
          <div className="grid grid-3">
            {[
              {
                title: 'Fresh Ingredients',
                text: 'We source vegetables daily from local markets and cook in small batches so your food never tastes reheated.',
              },
              {
                title: 'Home Style Cooking',
                text: 'No heavy cream or excessive oil. We follow homely recipes passed down from our chefs’ families.',
              },
              {
                title: 'Hygienic Packaging',
                text: 'Tamper-evident, spill-proof containers packed in insulated delivery bags for safe transit.',
              },
              {
                title: 'Affordable Pricing',
                text: 'Plans start at just ₹80 per meal with additional savings on weekly and monthly subscriptions.',
              },
              {
                title: 'Jain & Custom Options',
                text: 'Toggle Jain mode, choose your spice level and add extras like rotis or sweet on busy days.',
              },
              {
                title: 'Reliable Delivery',
                text: 'Fixed lunch-time slots so your tiffin reaches before your break, not after it ends.',
              },
            ].map((item) => (
              <article key={item.title} className="card">
                <h3
                  style={{
                    fontFamily: 'Poppins, system-ui, sans-serif',
                    fontSize: '1rem',
                    marginBottom: '0.35rem',
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#7a5540' }}>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <h2 className="section-heading">Featured Tiffin Plans</h2>
          <p className="section-subtitle">
            Pick a flexible plan, customise your meal once and let us handle the rest.
          </p>
          <div className="grid grid-3">
            {plans.map((plan) => (
              <SubscriptionCard
                key={plan.id}
                plan={plan}
                onSelect={handleSelectPlan}
                isActive={subscription?.id === plan.id && subscription.status === 'active'}
              />
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <h2 className="section-heading">How it works</h2>
          <p className="section-subtitle">
            From craving to clean plate in three simple steps.
          </p>
          <div className="grid grid-3">
            {[
              {
                step: 'Step 1',
                title: 'Choose your meal plan',
                text: 'Browse the menu or pick a weekly / monthly subscription that matches your routine.',
              },
              {
                step: 'Step 2',
                title: 'Customise your tiffin',
                text: 'Select Jain or Normal, adjust spice level and add extras like rotis or sweet.',
              },
              {
                step: 'Step 3',
                title: 'Get daily delivery',
                text: 'Your tiffin is prepared fresh each morning and delivered during your preferred lunch slot.',
              },
            ].map((item) => (
              <article key={item.step} className="card">
                <div className="badge" style={{ marginBottom: '0.4rem' }}>
                  {item.step}
                </div>
                <h3
                  style={{
                    fontFamily: 'Poppins, system-ui, sans-serif',
                    fontSize: '1rem',
                    marginBottom: '0.3rem',
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#7a5540' }}>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <TestimonialSlider />
        <FAQ />
      </section>
    </>
  )
}


import Hero from '../components/Hero'

export default function About() {
  return (
    <>
      <Hero />
      <div className="page page-narrow">
        <section style={{ marginBottom: '2.2rem' }}>
          <h1 className="section-heading">Our Story</h1>
          <p className="section-subtitle">
            Homely Tiffin started as a small kitchen in Anand solving one simple problem – students
            and working professionals missing home-cooked food.
          </p>
          <p style={{ fontSize: '0.95rem', color: '#7a5540', marginBottom: '0.8rem' }}>
            What began as a handful of tiffins packed for neighbours has grown into a full-fledged
            service delivering hundreds of fresh meals every month. Our chefs bring recipes from
            Gujarati and North Indian homes, ensuring your dabba tastes like it&apos;s coming from
            your own kitchen.
          </p>
          <p style={{ fontSize: '0.95rem', color: '#7a5540' }}>
            We focus on balanced portions, low oil and consistent taste so your body feels light
            even after a full plate. Every menu is designed to work for regular office days, long
            study sessions and late-night deadlines.
          </p>
        </section>

        <section style={{ marginBottom: '2.2rem' }}>
          <h2 className="section-heading">Our Mission</h2>
          <p style={{ fontSize: '0.95rem', color: '#7a5540' }}>
            To make ghar ka khana accessible, affordable and dependable for everyone living away
            from home – without compromising on quality or hygiene.
          </p>
        </section>

        <section style={{ marginBottom: '2.2rem' }}>
          <h2 className="section-heading">Quality &amp; Hygiene</h2>
          <div className="grid">
            <article className="card">
              <h3
                style={{
                  fontFamily: 'Poppins, system-ui, sans-serif',
                  fontSize: '1rem',
                  marginBottom: '0.3rem',
                }}
              >
                FSSAI-Compliant Kitchen
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#7a5540' }}>
                Our kitchen follows strict hygiene checks, regular audits and separate prep zones
                for veg and Jain food.
              </p>
            </article>
            <article className="card">
              <h3
                style={{
                  fontFamily: 'Poppins, system-ui, sans-serif',
                  fontSize: '1rem',
                  marginBottom: '0.3rem',
                }}
              >
                Chef-Led Team
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#7a5540' }}>
                Our core team includes home chefs with 10+ years of experience in running tiffin
                and catering services.
              </p>
            </article>
            <article className="card">
              <h3
                style={{
                  fontFamily: 'Poppins, system-ui, sans-serif',
                  fontSize: '1rem',
                  marginBottom: '0.3rem',
                }}
              >
                Hygiene Standards
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#7a5540' }}>
                Mandatory gloves, caps and aprons in the kitchen, with hourly hand-wash protocols
                and surface sanitisation.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2 className="section-heading">Meet our Chefs</h2>
          <div className="grid grid-3" style={{ marginTop: '1rem' }}>
            {[
              {
                name: 'Chef Meera',
                role: 'Head Home Chef',
                text: 'Specialises in Gujarati staples and ensures every meal tastes like home.',
              },
              {
                name: 'Chef Rakesh',
                role: 'North Indian Specialist',
                text: 'Loves experimenting with paneer gravies while keeping them light and homely.',
              },
              {
                name: 'Chef Aarti',
                role: 'Quality & Hygiene Lead',
                text: 'Monitors sourcing, prep and packing to maintain our hygiene promise.',
              },
            ].map((chef) => (
              <article key={chef.name} className="card" style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    margin: '0 auto 0.7rem',
                    background:
                      'linear-gradient(135deg, #ff7a00, #ffb36a)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '1.2rem',
                  }}
                >
                  {chef.name.charAt(5)}
                </div>
                <h3
                  style={{
                    fontFamily: 'Poppins, system-ui, sans-serif',
                    fontSize: '1rem',
                    marginBottom: '0.2rem',
                  }}
                >
                  {chef.name}
                </h3>
                <p style={{ fontSize: '0.82rem', color: '#8c6a47', marginBottom: '0.4rem' }}>
                  {chef.role}
                </p>
                <p style={{ fontSize: '0.86rem', color: '#7a5540' }}>{chef.text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}


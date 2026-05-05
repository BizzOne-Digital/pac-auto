import './Services.css'
import services from '../data/services'

const SERVICE_GROUPS = [
  {
    id: 'tires-wheels',
    title: 'Tires & Wheels',
    match: (item) => item.id === 'tires',
  },
  {
    id: 'engine-oil',
    title: 'Engine & Oil Services',
    match: (item) => item.id === 'oil-changes',
  },
  {
    id: 'safety-inspection',
    title: 'Safety & Inspection Services',
    match: (item) => item.id === 'brakes' || item.id === 'safety-certification',
  },
]

function Services() {
  return (
    <main className="services-page">
      <section className="services-hero" aria-label="Services page hero">
        <div className="services-hero__bg" aria-hidden="true" />
        <div className="services-hero__inner">
          <div className="services-hero__glow" aria-hidden="true" />
          <h1>Our Professional Mechanical Services</h1>
          <p>Precision. Performance. Reliability.</p>
        </div>
      </section>

      <section className="services-main" aria-label="Mechanical services">
        <div className="services-main__inner">
          {SERVICE_GROUPS.map((group) => {
            const items = services.filter(group.match)
            if (items.length === 0) return null

            return (
              <section className="services-group-block reveal-up" key={group.id}>
                <header className="services-group-block__head">
                  <h2>{group.title}</h2>
                  <div className="services-group-block__divider" aria-hidden="true" />
                </header>

                <div className="services-grid">
                  {items.map((service) => (
                    <article className="service-card service-card--premium" key={service.id}>
                      <div className="service-image-wrap">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="service-image"
                          loading="lazy"
                        />
                      </div>
                      <div className="service-body">
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </section>
    </main>
  )
}

export default Services

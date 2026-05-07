import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './HomeServicesSection.css'

const homeServices = [
  {
    id: 1,
    title: 'Premium Car Wash',
    description: 'Professional hand washing with premium foam and careful drying for a spotless finish.',
    image: '/WashService.jpg'
  },
  {
    id: 2,
    title: 'Vehicle Inspection',
    description: 'Comprehensive multi-point inspection and diagnostics to keep your vehicle running smoothly.',
    image: '/VehicleInspectionService.jpg'
  },
  {
    id: 3,
    title: 'Tyre Services',
    description: 'Expert tyre fitting, wheel balancing, and alignment for optimal road performance.',
    image: '/TyreService.jpg'
  },
  {
    id: 4,
    title: 'Showroom Shine',
    description: 'Premium polishing and waxing treatment that brings back your car\'s original showroom glow.',
    image: '/ShineService.jpg'
  },
  {
    id: 5,
    title: 'Engine Diagnostics',
    description: 'Advanced computer diagnostics and performance tuning for maximum engine efficiency.',
    image: '/EngineService.jpg'
  },
  {
    id: 6,
    title: 'Brake System Service',
    description: 'Complete brake inspection, pad replacement, and fluid service for your safety.',
    image: '/BrakeSysytemService.jpg'
  }
]

function useScrollAnimation(threshold = 0.2) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, isVisible }
}

function ServiceCard({ service, index }) {
  const { ref, isVisible } = useScrollAnimation(0.15)

  return (
    <div
      ref={ref}
      className={`hss-card ${isVisible ? 'hss-animate-in' : ''}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="hss-card-image-wrap">
        <img
          src={service.image}
          alt={service.title}
          className="hss-card-image"
          loading="lazy"
        />
        <div className="hss-card-overlay" />
      </div>
      <div className="hss-card-content">
        <h3 className="hss-card-title">{service.title}</h3>
        <p className="hss-card-description">{service.description}</p>
      </div>
    </div>
  )
}

function HomeServicesSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.3)

  return (
    <section className="hss-section" aria-label="Our Services">
      <div className="hss-container">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`hss-header ${headerVisible ? 'hss-header-visible' : ''}`}
        >
          <span className="hss-subtitle">What We Offer</span>
          <h2 className="hss-title">Premium Auto Services</h2>
          <p className="hss-intro">
            From routine maintenance to luxury detailing, we provide comprehensive care for your vehicle
          </p>
        </div>

        {/* Services Grid */}
        <div className="hss-grid">
          {homeServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* CTA Button */}
        <div className="hss-cta-wrap">
          <Link to="/services" className="hss-cta-btn">
            <span>View All Services</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HomeServicesSection

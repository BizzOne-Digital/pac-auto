import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FiClock, FiUsers, FiTool, FiCalendar } from 'react-icons/fi'
import './Home.css'
import services from '../data/services'
import Reviews from '../components/Reviews'
import BeforeAfterSection from '../components/BeforeAfterSection'

// Hook for scroll-triggered animations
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

// Animated service card component (outside Home to maintain hook consistency)
function AnimatedServiceCard({ service, direction, delay }) {
  const { ref, isVisible } = useScrollAnimation(0.15)
  return (
    <article
      ref={ref}
      className={`service-card ${direction} ${isVisible ? 'animate-in' : ''}`}
      style={{ animationDelay: delay }}
    >
      <div className="service-image-wrap">
        <img src={service.image} alt={service.title} className="service-image" />
      </div>
      <div className="service-body">
        <h4>{service.title}</h4>
        <p>{service.description}</p>
      </div>
    </article>
  )
}

const heroImages = ['/HomePic1.jpg', '/HomePic2.jpg', '/HomePic3.jpg']

const statsData = [
  { icon: FiClock, target: 65250, suffix: '+', label: 'Hours of Works' },
  { icon: FiUsers, target: 23160, suffix: '+', label: 'Happy Customers' },
  { icon: FiTool, target: 1500, suffix: '+', label: 'Experienced Workers' },
  { icon: FiCalendar, target: 20, suffix: '+', label: 'Years of Experience' },
]

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }
    requestAnimationFrame(step)
  }, [target, duration, start])

  return count
}

function StatCard({ icon: Icon, target, suffix, label, start }) {
  const count = useCountUp(target, 2000, start)
  return (
    <article className="stats-card">
      <div className="stats-icon">
        <Icon size={32} />
      </div>
      <div className="stats-number">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="stats-label">{label}</div>
    </article>
  )
}

function StatsSection() {
  const [start, setStart] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="stats-section" ref={ref} aria-label="Statistics">
      <div className="stats-section__inner">
        <div className="stats-grid">
          {statsData.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
              start={start}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function Home() {
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  useEffect(() => {
    const intervalId = setInterval(() => {
      setActiveImageIndex((current) => (current + 1) % heroImages.length)
    }, 4500)

    return () => clearInterval(intervalId)
  }, [])

  const previewServices = services.slice(0, 3)

  // Animation directions for each card
  const slideDirections = ['slide-left', 'slide-up', 'slide-right']

  return (
    <>
      <section className="hero-section">
        <div className="hero-slider" aria-hidden="true">
          {heroImages.map((image, index) => (
            <div
              key={image}
              className={`hero-slide ${index === activeImageIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}
        </div>

        <div className="hero-overlay" />

        <div className="hero-content">
          <h1>Premium Car Care & Mobile Detailing Services</h1>
          <p>
            Mechanical Repairs • Customization • Professional Mobile Detailing
          </p>

          <div className="hero-actions">
            <Link to="/mobile-detailing" className="hero-btn primary-btn">
              Book Mobile Detailing
            </Link>
            <Link to="/services" className="hero-btn secondary-btn">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      <section className="home-services-preview" aria-label="Service preview">
        <div className="home-services-preview__inner">
          <header className="home-services-preview__head">
            <h2>Our Premium Services</h2>
            <p>Mechanical services crafted for performance and peace of mind.</p>
          </header>

          <div className="services-grid">
            {previewServices.map((service, index) => (
              <AnimatedServiceCard
                key={service.id}
                service={service}
                direction={slideDirections[index % slideDirections.length]}
                delay={`${index * 150}ms`}
              />
            ))}
          </div>

          <div className="home-services-preview__foot">
            <Link to="/services" className="home-services-preview__link">
              View all services
            </Link>
          </div>
        </div>
      </section>

      <section className="booking-cta" aria-label="Book mobile detailing">
        <div className="booking-cta__inner">
          <div className="booking-cta__left">
            <div className="booking-cta__glow" aria-hidden="true" />
            <h2>Book Your Mobile Detailing Service Today</h2>
            <p>We come to your location. Premium car care at your doorstep.</p>

            <ul className="booking-cta__bullets">
              <li>On-site convenience for home or office</li>
              <li>Showroom-grade wash, interior, and finishing</li>
              <li>Trusted care for luxury and performance vehicles</li>
            </ul>

            <div className="booking-cta__actions">
              <Link to="/mobile-detailing" className="booking-cta__btn booking-cta__btn--primary">
                Book Now
              </Link>
              <Link
                to="/mobile-detailing"
                className="booking-cta__btn booking-cta__btn--secondary"
              >
                View Packages
              </Link>
            </div>
          </div>

          <div className="booking-cta__right">
            <div className="booking-cta-card">
              <div className="booking-cta-card__top">
                <div className="booking-cta-card__badge">Mobile Detailing</div>
                <div className="booking-cta-card__title">Booking Preview</div>
                <div className="booking-cta-card__subtitle">
                  Choose a package, pick a time, and we’ll handle the rest.
                </div>
              </div>

              <div className="booking-cta-card__form" aria-hidden="true">
                <div className="booking-cta-card__row">
                  <div className="booking-cta-card__field">
                    <div className="booking-cta-card__label">Package</div>
                    <div className="booking-cta-card__input">Premium Interior + Exterior</div>
                  </div>
                </div>
                <div className="booking-cta-card__row booking-cta-card__row--two">
                  <div className="booking-cta-card__field">
                    <div className="booking-cta-card__label">Date</div>
                    <div className="booking-cta-card__input">Select</div>
                  </div>
                  <div className="booking-cta-card__field">
                    <div className="booking-cta-card__label">Time</div>
                    <div className="booking-cta-card__input">Select</div>
                  </div>
                </div>
                <div className="booking-cta-card__row">
                  <div className="booking-cta-card__field">
                    <div className="booking-cta-card__label">Location</div>
                    <div className="booking-cta-card__input">Your address</div>
                  </div>
                </div>
              </div>

              <div className="booking-cta-card__bottom">
                <Link to="/mobile-detailing" className="booking-cta-card__cta">
                  Continue to Booking
                </Link>
                <div className="booking-cta-card__note">No payment required to request a slot.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="why-preview" aria-label="Why choose us">
        <div className="why-preview__inner">
          <header className="why-preview__head">
            <h2>Why Choose Us</h2>
            <p>Luxury-grade care, delivered with precision and consistency.</p>
          </header>

          <div className="why-preview__grid">
            <article className="why-preview__card">
              <div className="why-preview__title">Premium Products</div>
              <div className="why-preview__desc">
                High-end compounds, coatings, and tools designed for deep gloss and long-lasting results.
              </div>
            </article>
            <article className="why-preview__card">
              <div className="why-preview__title">Trusted Process</div>
              <div className="why-preview__desc">
                Careful prep, controlled finishing, and clean delivery—no shortcuts, no harsh surprises.
              </div>
            </article>
            <article className="why-preview__card">
              <div className="why-preview__title">Mobile Convenience</div>
              <div className="why-preview__desc">
                We come to you for detailing—home or office—so your time stays protected.
              </div>
            </article>
          </div>
        </div>
      </section>

      <StatsSection />
      <BeforeAfterSection />
      <Reviews />
    </>
  )
}

export default Home

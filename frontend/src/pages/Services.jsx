import { useState, useEffect, useRef, useCallback } from 'react'
import './Services.css'

const CAROUSEL_SERVICES = [
  {
    id: 1,
    title: 'Premium Detailing',
    description: 'Expert interior and exterior detailing for a showroom finish. Ceramic coating, paint correction, and luxury treatment.',
    image: '/Serive1.jpg',
    tag: 'Most Popular',
  },
  {
    id: 2,
    title: 'Engine Diagnostics',
    description: 'Advanced computer diagnostics and engine tuning. Keep your vehicle performing at peak efficiency.',
    image: '/serivce2.jpg',
    tag: 'Expert Service',
  },
  {
    id: 3,
    title: 'Brake Systems',
    description: 'Complete brake inspection, pad replacement, and rotor resurfacing. Safety is our priority.',
    image: '/service3.jpg',
    tag: 'Safety First',
  },
  {
    id: 4,
    title: 'Luxury Upgrades',
    description: 'Custom modifications, ambient lighting, starlight roofs, and premium accessory installations.',
    image: '/service4.jpg',
    tag: 'Premium',
  },
]

function Services() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const intervalRef = useRef(null)
  const touchStartX = useRef(0)

  const nextSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % CAROUSEL_SERVICES.length)
    setTimeout(() => setIsAnimating(false), 800)
  }, [isAnimating])

  const prevSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + CAROUSEL_SERVICES.length) % CAROUSEL_SERVICES.length)
    setTimeout(() => setIsAnimating(false), 800)
  }, [isAnimating])

  const goToSlide = (index) => {
    if (isAnimating || index === currentIndex) return
    setIsAnimating(true)
    setCurrentIndex(index)
    setTimeout(() => setIsAnimating(false), 800)
  }

  // Auto-play
  useEffect(() => {
    if (!isHovered && !isAnimating) {
      intervalRef.current = setInterval(nextSlide, 4000)
    }
    return () => clearInterval(intervalRef.current)
  }, [isHovered, isAnimating, nextSlide])

  // Page load animation
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX
    const diff = touchStartX.current - touchEndX
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide()
      else prevSlide()
    }
  }

  const getSlidePosition = (index) => {
    const diff = index - currentIndex
    if (diff === 0) return 'active'
    if (diff === 1 || diff === -(CAROUSEL_SERVICES.length - 1)) return 'next'
    if (diff === -1 || diff === CAROUSEL_SERVICES.length - 1) return 'prev'
    return 'hidden'
  }

  return (
    <main className="services-page">
      {/* Animated Background */}
      <div className="services-bg-effects">
        <div className="gradient-orb orb-1" />
        <div className="gradient-orb orb-2" />
        <div className="gradient-orb orb-3" />
      </div>

      {/* Hero Section */}
      <section className={`services-hero ${isLoaded ? 'loaded' : ''}`}>
        <div className="services-hero__content">
          <h1 className="hero-title">
            <span className="title-line title-line-1">Premium</span>
            <span className="title-line title-line-2">Auto Services</span>
          </h1>
          <p className="hero-subtitle">Excellence in every detail. Luxury care for your vehicle.</p>
        </div>
        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel" />
          </div>
        </div>
      </section>

      {/* Premium Carousel Section */}
      <section 
        className={`services-carousel-section ${isLoaded ? 'loaded' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Section Header */}
        <div className="carousel-header">
          <h2 className="carousel-title">Our Services</h2>
          <div className="title-accent" />
        </div>

        {/* Main Carousel Container */}
        <div className="carousel-container">
          {/* Navigation Arrows */}
          <button 
            className="carousel-nav carousel-nav-prev" 
            onClick={prevSlide}
            aria-label="Previous service"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button 
            className="carousel-nav carousel-nav-next" 
            onClick={nextSlide}
            aria-label="Next service"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Slides Track */}
          <div className="carousel-track">
            {CAROUSEL_SERVICES.map((service, index) => {
              const position = getSlidePosition(index)
              return (
                <div
                  key={service.id}
                  className={`carousel-slide slide-${position}`}
                  style={{ '--slide-index': index }}
                >
                  {/* Glassmorphism Card */}
                  <div className="service-card-luxury">
                    {/* Image Container */}
                    <div className="service-image-container">
                      <div className="image-shimmer" />
                      <img
                        src={service.image}
                        alt={service.title}
                        className="service-image-luxury"
                        loading={index === 0 ? 'eager' : 'lazy'}
                      />
                      {/* Overlay Gradient */}
                      <div className="image-overlay" />
                      {/* Tag Badge */}
                      <span className="service-tag">{service.tag}</span>
                    </div>

                    {/* Content */}
                    <div className="service-content">
                      <h3 className="service-title">{service.title}</h3>
                      <p className="service-description">{service.description}</p>
                      <button className="service-cta">
                        <span>Book Now</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </button>
                    </div>

                    {/* Glow Effect */}
                    <div className="card-glow" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="carousel-dots">
          {CAROUSEL_SERVICES.map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to service ${index + 1}`}
            >
              <span className="dot-inner" />
            </button>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="carousel-progress">
          <div 
            className="progress-bar" 
            style={{ 
              animationPlayState: isHovered ? 'paused' : 'running',
              animationDuration: '4s'
            }} 
          />
        </div>
      </section>

      {/* Feature Grid Below Carousel */}
      <section className={`services-features ${isLoaded ? 'loaded' : ''}`}>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h4>24/7 Service</h4>
            <p>Round the clock availability</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <h4>Premium Quality</h4>
            <p>Best products and techniques</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 12l2 2 4-4" />
                <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3" />
                <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3" />
              </svg>
            </div>
            <h4>Certified Experts</h4>
            <p>Trained professionals</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h4>Secure Service</h4>
            <p>Your vehicle is protected</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Services

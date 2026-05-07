import { useState, useEffect, useRef, useCallback } from 'react'
import './Services.css'

const CAROUSEL_SERVICES = [
  {
    id: 1,
    title: 'Premium Detailing',
    description: 'Expert interior and exterior detailing for a showroom finish. Ceramic coating, paint correction, and luxury treatment.',
    image: '/Serive1.jpg',
    tag: 'Most Popular',
    features: ['Ceramic Coating', 'Paint Correction', 'Interior Deep Clean', 'Leather Treatment']
  },
  {
    id: 2,
    title: 'Engine Diagnostics',
    description: 'Advanced computer diagnostics and engine tuning. Keep your vehicle performing at peak efficiency.',
    image: '/serivce2.jpg',
    tag: 'Expert Service',
    features: ['ECU Tuning', 'Performance Analysis', 'Fault Detection', 'Fuel System Check']
  },
  {
    id: 3,
    title: 'Brake Systems',
    description: 'Complete brake inspection, pad replacement, and rotor resurfacing. Safety is our priority.',
    image: '/service3.jpg',
    tag: 'Safety First',
    features: ['Brake Inspection', 'Pad Replacement', 'Rotor Resurfacing', 'Fluid Flush']
  },
  {
    id: 4,
    title: 'Luxury Upgrades',
    description: 'Custom modifications, ambient lighting, starlight roofs, and premium accessory installations.',
    image: '/service4.jpg',
    tag: 'Premium',
    features: ['Custom Lighting', 'Starlight Roofs', 'Audio Systems', 'Interior Styling']
  },
  {
    id: 5,
    title: 'Performance Tuning',
    description: 'Professional performance enhancement with dyno testing and custom ECU mapping.',
    image: '/ShineService.jpg',
    tag: 'High Performance',
    features: ['Dyno Testing', 'ECU Mapping', 'Exhaust Systems', 'Suspension Setup']
  },
  {
    id: 6,
    title: 'Protection Packages',
    description: 'Paint protection film, ceramic coatings, and environmental protection solutions.',
    image: '/paint protection film glossy car surface close up.jpg',
    tag: 'Protection',
    features: ['PPF Installation', 'Ceramic Coating', 'Window Tinting', 'Undercoating']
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

  // Auto-play with error handling
  useEffect(() => {
    if (!isHovered && !isAnimating) {
      intervalRef.current = setInterval(() => {
        try {
          nextSlide()
        } catch (error) {
          // Ignore AbortError from animation interruptions
          if (error.name !== 'AbortError') {
            console.error('Auto-play error:', error)
          }
        }
      }, 4000)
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
        <div className="hero-background">
          <img src="/CarServiceMan1.jpg" alt="Premium Car Services" className="hero-bg-image" />
          <div className="hero-overlay" />
        </div>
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
                      {/* Tag Badge */}
                      <span className="service-tag">{service.tag}</span>
                      {/* Description Overlay */}
                      <div className="service-overlay-description">
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="service-content">
                      <h3 className="service-title">{service.title}</h3>
                      <p className="service-description">{service.description}</p>
                      
                      {/* Features List */}
                      <div className="service-features">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="service-feature">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      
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

      {/* Premium Process Section */}
      <section className={`services-process ${isLoaded ? 'loaded' : ''}`}>
        <div className="process-container">
          <div className="process-header">
            <h2>Our Premium Process</h2>
            <p>Every service follows our meticulous 5-step process for perfection</p>
          </div>
          <div className="process-timeline">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Consultation</h3>
                <p>Personalized assessment of your vehicle's needs</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Preparation</h3>
                <p>Careful preparation and protection of all surfaces</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Execution</h3>
                <p>Precision application of premium products and techniques</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Quality Check</h3>
                <p>Thorough inspection to ensure perfection</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <div className="step-content">
                <h3>Delivery</h3>
                <p>Final presentation and customer satisfaction guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={`services-testimonials ${isLoaded ? 'loaded' : ''}`}>
        <div className="testimonials-container">
          <div className="testimonials-header">
            <h2>Client Testimonials</h2>
            <p>What our valued clients say about our premium services</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Exceptional service! My car looks better than when I bought it. The attention to detail is unmatched."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">JD</div>
                <div className="author-info">
                  <h4>John Davidson</h4>
                  <span>Porsche 911 Owner</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Professional, reliable, and outstanding results. They transformed my BMW's interior completely."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">SC</div>
                <div className="author-info">
                  <h4>Sarah Chen</h4>
                  <span>BMW M4 Owner</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The ceramic coating they applied has protected my Mercedes perfectly. Worth every penny!"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">MR</div>
                <div className="author-info">
                  <h4>Michael Roberts</h4>
                  <span>Mercedes AMG Owner</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Image Gallery with Loading Effects */}
      <section className={`service-image-gallery ${isLoaded ? 'loaded' : ''}`}>
        <div className="gallery-header">
          <h2>Our Service Gallery</h2>
          <p>Explore our premium services and transformations</p>
        </div>
        <div className="gallery-grid">
          {CAROUSEL_SERVICES.map((service, index) => (
            <div 
              key={service.id} 
              className="gallery-item"
              style={{ '--delay': `${index * 0.15}s` }}
            >
              <div className="gallery-image-wrapper">
                <div className="gallery-shimmer" />
                <img
                  src={service.image}
                  alt={service.title}
                  className="gallery-image"
                  loading="lazy"
                  onLoad={(e) => {
                    e.target.classList.add('loaded')
                  }}
                  onError={(e) => {
                    e.target.src = '/ShineService.jpg'
                    e.target.classList.add('loaded')
                  }}
                />
                <div className="gallery-image-overlay">
                  <span className="gallery-tag">{service.tag}</span>
                </div>
              </div>
              <div className="gallery-content">
                <h3 className="gallery-title">{service.title}</h3>
                <p className="gallery-description">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Services

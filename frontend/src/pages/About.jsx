import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiMapPin, FiPhone, FiMail, FiClock, FiAward, FiUsers, FiTarget, FiEye, FiCheckCircle } from 'react-icons/fi'
import './About.css'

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

// Team member data
const teamMembers = [
  {
    id: 1,
    name: "Alex Thompson",
    role: "Master Detailer",
    image: "/CarServiceMan1.jpg",
    expertise: "Paint Correction & Ceramic Coating"
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    role: "Lead Technician",
    image: "/CarServiceMan2.jpg",
    expertise: "Mechanical Repairs & Diagnostics"
  },
  {
    id: 3,
    name: "James Chen",
    role: "Customization Specialist",
    image: "/CarServiceMan3.jpg",
    expertise: "Vehicle Customization & Performance"
  },
  {
    id: 4,
    name: "David Kumar",
    role: "Senior Detailer",
    image: "/CarServiceMan4.jpg",
    expertise: "Interior Deep Cleaning & Restoration"
  },
  {
    id: 5,
    name: "Robert Williams",
    role: "Service Manager",
    image: "/CarServiceMan5.jpg",
    expertise: "Customer Service & Quality Control"
  }
]

// Gallery images
const galleryImages = [
  "/HomePic1.jpg",
  "/HomePic2.jpg", 
  "/HomePic3.jpg",
  "/HomePic4.jpg",
  "/HomePic5.jpg",
  "/HeroPic2.jpg",
  "/HeroPic3.jpg",
  "/After.jpg"
]

function About() {
  const [activeGalleryImage, setActiveGalleryImage] = useState(null)
  const [activeServiceMan, setActiveServiceMan] = useState(0)
  const [isAutoSliding, setIsAutoSliding] = useState(true)

  // Auto-slide service men (only on desktop)
  useEffect(() => {
    if (!isAutoSliding) return
    
    const interval = setInterval(() => {
      setActiveServiceMan((prev) => (prev + 1) % teamMembers.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [isAutoSliding])

  // Handle user interaction to pause auto-slide
  const handleServiceManClick = (index) => {
    setActiveServiceMan(index)
    setIsAutoSliding(false)
    // Resume auto-slide after 10 seconds of inactivity
    setTimeout(() => setIsAutoSliding(true), 10000)
  }

  return (
    <>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero__overlay" />
        <div className="about-hero__content">
          <h1 className="about-hero__title">
            <span className="title-line">About Phantom</span>
            <span className="title-line">Auto Centre</span>
          </h1>
          <p className="about-hero__subtitle">
            Premium automotive care where precision meets passion
          </p>
        </div>
      </section>

      {/* About Intro Section */}
      <section className="about-intro">
        <div className="about-intro__container">
          <div className="about-intro__grid">
            <div className="about-intro__image">
              <div className="image-wrapper">
                <img src="/Before.png" alt="Premium Car Detailing" />
                <div className="image-overlay" />
              </div>
            </div>
            <div className="about-intro__content">
              <h2 className="section-title">Crafting Automotive Excellence</h2>
              <p className="section-text">
                At Phantom Auto Centre, we transform vehicles into works of art. 
                With over two decades of expertise in luxury automotive care, 
                our team delivers unparalleled detailing, customization, and 
                mechanical services that exceed expectations.
              </p>
              <div className="about-stats">
                <div className="stat-item">
                  <FiAward className="stat-icon" />
                  <div className="stat-content">
                    <div className="stat-number">20+</div>
                    <div className="stat-label">Years Experience</div>
                  </div>
                </div>
                <div className="stat-item">
                  <FiUsers className="stat-icon" />
                  <div className="stat-content">
                    <div className="stat-number">5000+</div>
                    <div className="stat-label">Happy Clients</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Men Slider Section */}
      <section className="service-men-slider">
        <div className="service-men__container">
          <div className="service-men__header">
            <h2 className="section-title">Our Expert Team</h2>
            <p className="section-subtitle">Meet the skilled professionals behind our premium services</p>
          </div>
          <div className="service-men__slider">
            {teamMembers.map((member, index) => (
              <div 
                key={member.id}
                className={`service-man-card ${index === activeServiceMan ? 'active' : ''}`}
                onClick={() => handleServiceManClick(index)}
              >
                <div className="service-man-image">
                  <img src={member.image} alt={member.name} />
                  <div className="service-man-overlay">
                    <div className="service-man-info">
                      <h4>{member.name}</h4>
                      <p>{member.role}</p>
                      <span className="expertise">{member.expertise}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="service-men__indicators">
            {teamMembers.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === activeServiceMan ? 'active' : ''}`}
                onClick={() => handleServiceManClick(index)}
                aria-label={`View team member ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="about-gallery">
        <div className="about-gallery__container">
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div 
                key={index}
                className="gallery-item"
                onClick={() => setActiveGalleryImage(image)}
              >
                <img src={image} alt={`Gallery ${index + 1}`} />
                <div className="gallery-overlay">
                  <FiEye className="gallery-icon" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {activeGalleryImage && (
        <div className="lightbox" onClick={() => setActiveGalleryImage(null)}>
          <div className="lightbox-content">
            <img src={activeGalleryImage} alt="Gallery" />
            <button className="lightbox-close" onClick={() => setActiveGalleryImage(null)}>
              ×
            </button>
          </div>
        </div>
      )}

      {/* Vision & Mission Section */}
      <section className="about-vision-mission">
        <div className="about-vision-mission__container">
          <div className="vision-mission-grid">
            {/* Vision Card */}
            <AnimatedCard delay="0ms">
              <div className="vision-card">
                <div className="card-icon">
                  <FiEye />
                </div>
                <h3>Our Vision</h3>
                <p>
                  To be the premier destination for automotive excellence, 
                  setting the standard in luxury vehicle care and customization 
                  across the industry.
                </p>
              </div>
            </AnimatedCard>

            {/* Mission Cards */}
            <div className="mission-grid">
              {[
                {
                  icon: FiTarget,
                  title: "Precision Service",
                  text: "Delivering meticulous attention to detail in every service we provide."
                },
                {
                  icon: FiAward,
                  title: "Quality Excellence",
                  text: "Using only premium products and proven techniques for lasting results."
                },
                {
                  icon: FiUsers,
                  title: "Customer Satisfaction",
                  text: "Building lasting relationships through exceptional service and trust."
                }
              ].map((mission, index) => (
                <AnimatedCard key={index} delay={`${(index + 1) * 150}ms`}>
                  <div className="mission-card">
                    <div className="card-icon">
                      <mission.icon />
                    </div>
                    <h4>{mission.title}</h4>
                    <p>{mission.text}</p>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team">
        <div className="about-team__container">
          <div className="team-header">
            <h2 className="team-experts-title">Our Experts</h2>
            <p className="section-subtitle">The skilled professionals behind our premium services</p>
          </div>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <AnimatedCard key={member.id} delay={`${index * 150}ms`}>
                <div className="team-card">
                  <div 
                    className="team-image" 
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <img src={member.image} alt={member.name} />
                    <div className="team-overlay">
                      <div className="team-expertise">
                        {member.expertise}
                      </div>
                    </div>
                  </div>
                  <div 
                    className="team-info" 
                    style={{ animationDelay: `${index * 200 + 300}ms` }}
                  >
                    <h4>{member.name}</h4>
                    <p className="team-role">{member.role}</p>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="about-cta">
        <div className="about-cta__container">
          <div className="cta-content">
            <h2>Ready to Experience Premium Automotive Care?</h2>
            <p>Join thousands of satisfied customers who trust Phantom Auto Centre</p>
            <div className="cta-buttons">
              <Link to="/contact" className="cta-btn primary">
                Get In Touch
              </Link>
              <Link to="/services" className="cta-btn secondary">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

// Animated Card Component
function AnimatedCard({ children, delay }) {
  const { ref, isVisible } = useScrollAnimation(0.15)
  return (
    <div
      ref={ref}
      className={`animated-card ${isVisible ? 'animate-in' : ''}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  )
}

export default About

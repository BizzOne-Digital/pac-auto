import { useState, useEffect, useRef } from 'react'
import { FiPhone, FiMail, FiMapPin, FiSend, FiUser, FiMessageSquare } from 'react-icons/fi'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')
  const [submitError, setSubmitError] = useState(false)
  const sectionRef = useRef(null)
  const formRef = useRef(null)

  useEffect(() => {
    // Smooth scroll to top on mount
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('')
    setSubmitError(false)
    
    try {
      // EmailJS configuration - Replace with your actual credentials
      const serviceID = 'YOUR_SERVICE_ID'
      const templateID = 'YOUR_TEMPLATE_ID'
      const publicKey = 'YOUR_PUBLIC_KEY'

      await emailjs.send(
        serviceID,
        templateID,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message
        },
        publicKey
      )
      
      setIsSubmitted(true)
      setSubmitMessage('Message Sent Successfully!')
      setSubmitError(false)
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', message: '' })
        setIsSubmitted(false)
        setSubmitMessage('')
      }, 3000)
      
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitMessage('Failed to send message. Please try again.')
      setSubmitError(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: FiPhone,
      label: 'Phone',
      value: '905-299-9267',
      href: 'tel:905-299-9267'
    },
    {
      icon: FiMail,
      label: 'Email',
      value: 'info@phantomautocenter.com',
      href: 'mailto:info@phantomautocenter.com'
    },
    {
      icon: FiMapPin,
      label: 'Address',
      value: '345 Wyecroft Road Unit 5 & 6',
      href: '#'
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero__overlay" />
        <div className="contact-hero__content">
          <h1 className="contact-hero__title">Get In Touch</h1>
          <p className="contact-hero__subtitle">
            We're here to help with your premium automotive care needs
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section id="contact" className="contact-section" ref={sectionRef}>
        <div className="contact-container">
          <div className="contact-grid">
            {/* Left Side - Contact Info */}
            <div className="contact-info-section">
              <div className="contact-info-header">
                <h2>Contact Information</h2>
                <p>Reach out to us through any of these channels</p>
              </div>
              
              <div className="contact-info-list">
                {contactInfo.map((info, index) => (
                  <div key={index} className="contact-info-item">
                    <div className="contact-info-icon">
                      <info.icon />
                    </div>
                    <div className="contact-info-content">
                      <h4>{info.label}</h4>
                      {info.href.startsWith('#') ? (
                        <span>{info.value}</span>
                      ) : (
                        <a href={info.href} className="contact-info-link">
                          {info.value}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-hours">
                <h3>Business Hours</h3>
                <div className="hours-list">
                  <div className="hours-item">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span>Saturday</span>
                    <span>9:00 AM - 4:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="contact-form-section">
              <div className="contact-form-header">
                <h2>Send Us a Message</h2>
                <p>Fill out the form below and we'll get back to you soon</p>
              </div>

              <form
                ref={formRef}
                action="https://formspree.io/f/xojrnqez"
                method="POST"
                className="contact-form"
              >
                {/* Hidden fields for professional email template */}
                <input type="hidden" name="_subject" value="New Contact Form Submission - Phantom Auto Centre" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_replyto" value="{{email}}" />
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">
                      <FiUser />
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-input"
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">
                      <FiMail />
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-input"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="phone">
                    <FiPhone />
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-input"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="service_type">
                    Service Type
                  </label>
                  <select
                    id="service_type"
                    name="service_type"
                    className="form-input"
                    required
                  >
                    <option value="">Select a service...</option>
                    <option value="Car Detailing">Car Detailing</option>
                    <option value="Mobile Detailing">Mobile Detailing</option>
                    <option value="Paint Protection">Paint Protection</option>
                    <option value="Ceramic Coating">Ceramic Coating</option>
                    <option value="Vehicle Customization">Vehicle Customization</option>
                    <option value="Mechanical Services">Mechanical Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message">
                    <FiMessageSquare />
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder="Tell us about your automotive needs..."
                    required
                  />
                </div>

                <button type="submit" className="submit-btn">
                  <FiSend />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact

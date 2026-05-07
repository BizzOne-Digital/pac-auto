import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiPhone, FiMail, FiMapPin } from 'react-icons/fi'
import './Footer.css'
import logo from '/Logo.png'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="lux-footer" aria-label="Site footer">
      <div className="lux-footer__topline" aria-hidden="true" />

      <div className="lux-footer__inner">
        <div className="lux-footer__grid">
          <section className="lux-footer__brand" aria-label="Brand">
            <Link to="/" className="lux-footer__logo">
              <img src={logo} alt="PHANTOM" className="logo-img" />
            </Link>
            <p className="lux-footer__tagline">
              PHANTOM AUTO CENTER 
            </p>
          </section>

          <nav className="lux-footer__col" aria-label="Quick links">
            <div className="lux-footer__title">Quick Links</div>
            <ul className="lux-footer__list">
              <li>
                <Link className="lux-footer__link" to="/">
                  <FiArrowUpRight aria-hidden="true" /> Home
                </Link>
              </li>
              <li>
                <Link className="lux-footer__link" to="/services">
                  <FiArrowUpRight aria-hidden="true" /> Services
                </Link>
              </li>
              <li>
                <Link className="lux-footer__link" to="/customizations">
                  <FiArrowUpRight aria-hidden="true" /> Customizations
                </Link>
              </li>
              <li>
                <Link className="lux-footer__link" to="/mobile-detailing">
                  <FiArrowUpRight aria-hidden="true" /> Mobile Detailing
                </Link>
              </li>
            </ul>
          </nav>

          <section className="lux-footer__col" aria-label="Services list">
            <div className="lux-footer__title">Services</div>
            <ul className="lux-footer__list">
              <li>
                <Link className="lux-footer__link" to="/services#tires">
                  <FiArrowUpRight aria-hidden="true" /> Tires
                </Link>
              </li>
              <li>
                <Link className="lux-footer__link" to="/services#brakes">
                  <FiArrowUpRight aria-hidden="true" /> Brakes
                </Link>
              </li>
              <li>
                <Link className="lux-footer__link" to="/services#oil-change">
                  <FiArrowUpRight aria-hidden="true" /> Oil Change
                </Link>
              </li>
              <li>
                <Link className="lux-footer__link" to="/services#ceramic-coating">
                  <FiArrowUpRight aria-hidden="true" /> Ceramic Coating
                </Link>
              </li>
              <li>
                <Link className="lux-footer__link" to="/services#vinyl-wrap">
                  <FiArrowUpRight aria-hidden="true" /> Vinyl Wrap
                </Link>
              </li>
            </ul>
          </section>

          <section className="lux-footer__col" aria-label="Contact">
            <div className="lux-footer__title">Contact</div>
            <div className="lux-footer__contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <FiPhone size={16} />
                </div>
                <div className="contact-text">
                  <a href="tel:905-299-9267" className="contact-link">
                    905-299-9267
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <FiMail size={16} />
                </div>
                <div className="contact-text">
                  <a href="mailto:info@phantomautocenter.com" className="contact-link">
                    info@phantomautocenter.com
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <FiMapPin size={16} />
                </div>
                <div className="contact-text">
                  <span className="contact-link">
                    345 Wyecroft Road Unit 5 & 6
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="lux-footer__bottom">
        <div className="lux-footer__bottom-inner">
          <div>© {year} PAC</div>
          <div className="lux-footer__dot" aria-hidden="true" />
          <div>All Rights Reserved</div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

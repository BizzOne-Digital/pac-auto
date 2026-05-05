import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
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
              <li className="lux-footer__muted">Tires</li>
              <li className="lux-footer__muted">Brakes</li>
              <li className="lux-footer__muted">Oil Change</li>
              <li className="lux-footer__muted">Ceramic Coating</li>
              <li className="lux-footer__muted">Vinyl Wrap</li>
            </ul>
          </section>

          <section className="lux-footer__col" aria-label="Contact">
            <div className="lux-footer__title">Contact</div>
            <ul className="lux-footer__list">
              <li>
                <a className="lux-footer__link" href="tel:+923001234567">
                  <FiPhone aria-hidden="true" /> +92 300 123 4567
                </a>
              </li>
              <li>
                <a className="lux-footer__link" href="mailto:book@autodetailpro.com">
                  <FiMail aria-hidden="true" /> book@pac.com
                </a>
              </li>
              <li className="lux-footer__muted">
                <FiMapPin aria-hidden="true" /> Available in your city (Mobile Service)
              </li>
            </ul>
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

import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <nav className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Primary navigation">
      <div className="site-nav-top">
        <Link to="/" className="site-logo">
          PHANTOM AUTO CENTER
        </Link>

        <div className="nav-actions">

          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="site-nav-links" data-open={open ? 'true' : 'false'}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/customizations">Customizations</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/mobile-detailing">Book Now</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  )
}

export default Navbar

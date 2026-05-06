import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar({ cartItemCount, setIsCartOpen }) {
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
          {/* Cart Button */}
          <button
            type="button"
            className="cart-btn"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Shopping cart with ${cartItemCount} items`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
              <path d="M20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {cartItemCount > 0 && (
              <span className="cart-count">{cartItemCount}</span>
            )}
          </button>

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
        <Link to="/services">Services</Link>
        <Link to="/customizations">Customizations</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/mobile-detailing">Book Now</Link>
      </div>
    </nav>
  )
}

export default Navbar

import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Checkout.css'

function Checkout({ cart, clearCart }) {
  const navigate = useNavigate()
  const [isLoaded, setIsLoaded] = useState(false)
  const [notification, setNotification] = useState(null)
  
  // Checkout Form State
  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'cash'
  })

  // Page load animation
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  // Calculate totals
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartTotal = cartSubtotal
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  // Show notification
  const showNotification = (message) => {
    setNotification(message)
    setTimeout(() => setNotification(null), 3000)
  }

  // Handle checkout
  const handleCheckout = (e) => {
    e.preventDefault()
    showNotification('Order placed successfully! (Demo)')
    clearCart()
    setTimeout(() => {
      navigate('/shop')
    }, 2000)
  }

  // Handle input changes
  const handleInputChange = (field, value) => {
    setCheckoutForm(prev => ({ ...prev, [field]: value }))
  }

  if (cart.length === 0) {
    return (
      <main className={`checkout-page ${isLoaded ? 'loaded' : ''}`}>
        <div className="checkout-empty">
          <div className="empty-cart-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
              <path d="M20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </div>
          <h2>Your cart is empty</h2>
          <p>Add some products to your cart before checkout</p>
          <Link to="/shop" className="back-to-shop-btn">
            Continue Shopping
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className={`checkout-page ${isLoaded ? 'loaded' : ''}`}>
      {/* Background Effects */}
      <div className="checkout-bg-effects">
        <div className="checkout-orb orb-1" />
        <div className="checkout-orb orb-2" />
      </div>

      {/* Notification */}
      {notification && (
        <div className="checkout-notification">
          <span>{notification}</span>
        </div>
      )}

      {/* Header */}
      <header className="checkout-header">
        <div className="checkout-header-content">
          <Link to="/shop" className="back-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to Shop
          </Link>
          <h1 className="checkout-title">Secure Checkout</h1>
          <span className="checkout-badge">{cartItemCount} {cartItemCount === 1 ? 'Item' : 'Items'}</span>
        </div>
      </header>

      <div className="checkout-container">
        {/* Order Summary */}
        <section className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-items">
            {cart.map((item) => (
              <div key={item.id} className="summary-item">
                <div className="summary-item-info">
                  <img src={item.image} alt={item.name} />
                  <div className="summary-item-details">
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                  </div>
                </div>
                <span className="summary-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div className="summary-totals">
            <div className="total-row">
              <span>Subtotal</span>
              <span>${cartSubtotal.toFixed(2)}</span>
            </div>
            <div className="total-row">
              <span>Delivery</span>
              <span>Free</span>
            </div>
            <div className="total-row final">
              <span>Total</span>
              <span className="final-price">${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </section>

        {/* Checkout Form */}
        <section className="checkout-form-section">
          <div className="form-header">
            <div className="form-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 11H3v10h6V11z"/>
                <path d="M15 3H9v18h6V3z"/>
                <path d="M21 7h-6v14h6V7z"/>
              </svg>
            </div>
            <div className="form-header-text">
              <h2>Delivery Information</h2>
              <p>Enter your details for secure delivery</p>
            </div>
          </div>
          
          <form onSubmit={handleCheckout} className="checkout-form">
            <div className="form-section">
              <h3>Personal Information</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">
                    <span>Full Name</span>
                    <span className="required">*</span>
                  </label>
                  <div className="input-wrapper">
                    <input
                      id="name"
                      type="text"
                      value={checkoutForm.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="John Doe"
                      required
                    />
                    <div className="input-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="phone">
                    <span>Phone Number</span>
                    <span className="required">*</span>
                  </label>
                  <div className="input-wrapper">
                    <input
                      id="phone"
                      type="tel"
                      value={checkoutForm.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+1 234 567 8900"
                      required
                    />
                    <div className="input-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Delivery Address</h3>
              <div className="form-group full-width">
                <label htmlFor="address">
                  <span>Street Address</span>
                  <span className="required">*</span>
                </label>
                <div className="input-wrapper textarea-wrapper">
                  <textarea
                    id="address"
                    value={checkoutForm.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Enter your complete street address"
                    required
                    rows={3}
                  />
                  <div className="input-icon textarea-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                </div>
              </div>
              
              <div className="form-group full-width">
                <label htmlFor="city">
                  <span>City</span>
                  <span className="required">*</span>
                </label>
                <div className="input-wrapper">
                  <input
                    id="city"
                    type="text"
                    value={checkoutForm.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    placeholder="Enter your city"
                    required
                  />
                  <div className="input-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Payment Method</h3>
              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={checkoutForm.paymentMethod === 'cash'}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                  />
                  <div className="payment-card">
                    <div className="payment-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                        <line x1="1" y1="10" x2="23" y2="10"/>
                      </svg>
                    </div>
                    <div className="payment-details">
                      <h4>Cash on Delivery</h4>
                      <p>Pay when you receive your order</p>
                    </div>
                  </div>
                </label>
                
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={checkoutForm.paymentMethod === 'card'}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                  />
                  <div className="payment-card">
                    <div className="payment-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                        <line x1="1" y1="10" x2="23" y2="10"/>
                      </svg>
                    </div>
                    <div className="payment-details">
                      <h4>Credit/Debit Card</h4>
                      <p>Secure online payment</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>
            
            <button type="submit" className="place-order-btn">
              <div className="btn-content">
                <span className="btn-text">Place Order</span>
                <span className="order-total">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="btn-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </div>
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}

export default Checkout

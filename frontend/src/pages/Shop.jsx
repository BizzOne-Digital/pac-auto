import { useState, useEffect } from 'react'
import './Shop.css'
import products from '../data/products'

function Shop({ cart, addToCart }) {
  // State
  const [isLoaded, setIsLoaded] = useState(false)
  const [notification, setNotification] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  
  // Pagination
  const itemsPerPage = 12
  const totalPages = Math.ceil(products.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentProducts = products.slice(startIndex, endIndex)

  // Page load animation
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  // Calculate totals
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartTotal = cartSubtotal // Same for now
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  // Show notification
  const showNotification = (message) => {
    setNotification(message)
    setTimeout(() => setNotification(null), 3000)
  }

  return (
    <main className={`shop-page ${isLoaded ? 'loaded' : ''}`}>
      {/* Background Effects */}
      <div className="shop-bg-effects">
        <div className="shop-orb orb-1" />
        <div className="shop-orb orb-2" />
      </div>

      {/* Notification */}
      {notification && (
        <div className="shop-notification">
          <span>{notification}</span>
        </div>
      )}

      {/* Header */}
      <header className="shop-header">
        <div className="shop-header-content">
          <span className="shop-badge">Premium Store</span>
          <h1 className="shop-title">Car Care Products</h1>
          <p className="shop-subtitle">Premium tools & products for ultimate detailing</p>
        </div>
      </header>

      {/* Products Grid */}
      <section className="products-section">
        <div className="products-grid">
          {currentProducts.map((product, index) => (
            <div
              key={product.id}
              className="product-card"
              style={{ '--item-index': index }}
            >
              <div className="product-image-wrap">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => { e.target.src = '/HomePic1.jpg' }}
                />
                <div className="product-image-glow" />
              </div>

              <div className="product-content">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>

                <div className="product-footer">
                  <span className="product-price">${product.price.toFixed(2)}</span>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          
          <div className="pagination-info">
            Page {currentPage} of {totalPages}
          </div>
          
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}

    </main>
  )
}

export default Shop

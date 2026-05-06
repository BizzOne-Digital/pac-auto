import { useState, useEffect } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartPanel from './components/CartPanel'
import Home from './pages/Home'
import Services from './pages/Services'
import Customizations from './pages/Customizations'
import Shop from './pages/Shop'
import Checkout from './pages/Checkout'
import MobileDetailing from './pages/MobileDetailing'
import FAQ from './pages/FAQ'

function App() {
  const navigate = useNavigate()
  
  // Global cart state
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('phantomCart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('phantomCart', JSON.stringify(cart))
  }, [cart])

  // Add to cart function
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
  }

  // Remove item from cart
  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id))
  }

  // Update item quantity
  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id)
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      )
    }
  }

  // Clear cart
  const clearCart = () => {
    setCart([])
  }

  // Calculate cart totals
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  // Handle checkout from cart panel
  const handleCheckout = () => {
    navigate('/checkout')
  }

  return (
    <>
      <Navbar 
        cartItemCount={cartItemCount}
        setIsCartOpen={setIsCartOpen}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/customizations" element={<Customizations />} />
        <Route path="/shop" element={<Shop 
          cart={cart}
          addToCart={addToCart}
        />} />
        <Route path="/checkout" element={<Checkout 
          cart={cart}
          clearCart={clearCart}
        />} />
        <Route path="/mobile-detailing" element={<MobileDetailing />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>
      <Footer />
      
      {/* Cart Panel */}
      <CartPanel
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        cartTotal={cartTotal}
        onCheckout={handleCheckout}
      />
    </>
  )
}

export default App

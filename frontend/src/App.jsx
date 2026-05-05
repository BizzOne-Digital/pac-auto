import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import Customizations from './pages/Customizations'
import MobileDetailing from './pages/MobileDetailing'
import FAQ from './pages/FAQ'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/customizations" element={<Customizations />} />
        <Route path="/mobile-detailing" element={<MobileDetailing />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App

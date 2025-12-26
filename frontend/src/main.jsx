import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import{ BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './landing_page/home/HomePage'
import Signup from './landing_page/signup/Signup'
import Aboutpage from './landing_page/about/AboutPage'
import Productpage from './landing_page/products/Productpage'
import Pricingpage from './landing_page/pricing/PricingPage'
import Supportpage from './landing_page/support/SuppoortPage'
import Navbar from './landing_page/Navbar'
import Footer from './landing_page/Footer'
import NotFound from './landing_page/NotFound'
import Login from './components/Signup/Login'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Navbar/>
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/signup" element={<Signup/>} />
    <Route path="/login" element={<Login/>} />
    <Route path="/about" element={<Aboutpage />} />
    <Route path="/products" element={<Productpage />} />
    <Route path="/pricing" element={<Pricingpage />} />
    <Route path="/support" element={<Supportpage />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
  <Footer/>
  </BrowserRouter>
)

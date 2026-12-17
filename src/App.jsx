import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Loader from './components/Loader'
import WhatsAppFloat from './components/WhatsAppFloat'
import BackToTop from './components/BackToTop'
import { useScrollToTop } from './hooks/usePageEffects'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Gallery from './pages/Gallery'
import Projects from './pages/Projects'
import Certification from './pages/Certification'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function RouteContent() {
  const location = useLocation()
  return <AnimatePresence mode="wait"><motion.main key={location.pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .28, ease: 'easeOut' }}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/services/:serviceId" element={<ServiceDetail/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/projects" element={<Projects/>}/><Route path="/certification" element={<Certification/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></motion.main></AnimatePresence>
}

export default function App() {
  const [loading, setLoading] = useState(true)
  useScrollToTop()
  useEffect(() => { const timer = window.setTimeout(() => setLoading(false), 1250); return () => window.clearTimeout(timer) }, [])
  return <><AnimatePresence>{loading && <Loader/>}</AnimatePresence><div className={loading ? 'app-shell app-shell-loading' : 'app-shell'}><Navbar/><RouteContent/><Footer/><WhatsAppFloat/><BackToTop/></div></>
}

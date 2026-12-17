import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight, Phone, Mail } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { company } from '../data/siteData'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Certification', to: '/certification' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const close = () => setOpen(false)

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="nv-wrap">
      {/* Slim Utility Topbar */}
      <div className="nv-topbar">
        <div className="container nv-topbar-inner">
          <span className="nv-topbar-tag">
            <span className="nv-live-dot" aria-hidden="true" />
            OIL, MARINE &amp; ALLIED SERVICES
          </span>
          <div className="nv-topbar-links">
            <a href={`mailto:${company.email}`}>
              <Mail size={12} />
              {company.email}
            </a>
            <span className="nv-topbar-sep" aria-hidden="true" />
            <a href={`tel:${company.phones[0].replaceAll(' ', '')}`}>
              <Phone size={12} />
              {company.phones[0]}
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`nv-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nv-inner">
         <Link to="/" className="nv-brand" onClick={close}>
  <img
    src="./documents/logo.png"
    alt="Fortress Marine Logistics Logo"
    className="nv-logo"
  />

  <span className="nv-brand-copy">
    <strong>
      FORTRESS<span>.</span>
    </strong>
    <small>MARINE LOGISTICS</small>
  </span>
</Link>

          <nav className="nv-desktop" aria-label="Main navigation">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nv-link-item ${isActive ? 'is-active' : ''}`}
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.i
                        layoutId="nv-active-indicator"
                        className="nv-active-bar"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="nv-actions">
            <Link to="/contact" className="nv-cta-btn">
              <span>Talk to our team</span>
              <ArrowUpRight size={15} />
            </Link>

            <button
              type="button"
              className="nv-toggle"
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle navigation"
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            className="nv-mobile"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container nv-mobile-inner">
              {links.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.24 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={close}
                    className={({ isActive }) => `nv-mobile-link ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="nv-mobile-idx">{String(i + 1).padStart(2, '0')}</span>
                    <span>{link.label}</span>
                  </NavLink>
                </motion.div>
              ))}

              <div className="nv-mobile-footer">
                <Link to="/contact" className="nv-mobile-cta" onClick={close}>
                  <Phone size={15} />
                  <span>Talk to our team</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}
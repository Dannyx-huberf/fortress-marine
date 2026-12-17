import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, ChevronDown } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { services } from '../data/siteData'

const heroImage =
  'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1800&q=85'

function useIsMobile(breakpoint = 960) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= breakpoint : false
  )

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`)
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [breakpoint])

  return isMobile
}

export default function Services() {
  const reduceMotion = useReducedMotion()
  const isMobile = useIsMobile(960)
  const list = Array.isArray(services) ? services : []

  // null = closed on initial load
  const [openIdx, setOpenIdx] = useState(null)
  const current = openIdx !== null ? list[openIdx] || null : null

  const handleToggle = (i, e) => {
    setOpenIdx((prev) => {
      const next = prev === i ? null : i
      if (next !== null && isMobile && e?.currentTarget) {
        requestAnimationFrame(() => {
          e.currentTarget.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'nearest',
          })
        })
      }
      return next
    })
  }

  const renderSheet = (service, idx, isInline = false) => {
    const num = service.number || String(idx + 1).padStart(2, '0')
    return (
      <article className={`sv-sheet ${isInline ? 'is-inline' : ''}`}>
        <div className="sv-sheet-media">
          <img src={service.image || heroImage} alt={service.title} />
          <div className="sv-sheet-shade" aria-hidden="true" />
          <span className="sv-sheet-badge">DISCIPLINE {num}</span>
        </div>

        <div className="sv-sheet-body">
          <h3>{service.title}</h3>
          <p className="sv-sheet-desc">{service.description}</p>

          {Array.isArray(service.details) && service.details.length > 0 && (
            <ul className="sv-sheet-scope">
              {service.details.slice(0, 4).map((detail) => (
                <li key={detail}>
                  <CheckCircle2 size={15} />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="sv-sheet-actions">
            <Link to={`/services/${service.id}`} className="sv-btn sv-btn-primary">
              Open full specification <ArrowUpRight size={16} />
            </Link>
            <Link to="/contact" className="sv-btn sv-btn-ghost">
              Request support
            </Link>
          </div>
        </div>
      </article>
    )
  }

  return (
    <main className="sv">
      <PageHero
        eyebrow="Our Capabilities"
        title="Marine and industrial services, connected by expertise."
        description="Explore the surveying, offshore, engineering and allied capabilities described in the Fortress company profile."
        image={heroImage}
        meta={`CAPABILITY INDEX · ${String(list.length).padStart(2, '0')} DISCIPLINES`}
      />

      <section className="sv-section">
        <div className="container">
          <Reveal className="sv-head">
            <span className="sv-kicker">Service portfolio</span>
            <h2 className="sv-h2">A broad range of specialist capabilities.</h2>
            <p className="sv-body">
              Tap any capability to open its details; tap again to close it.
            </p>
          </Reveal>

          {list.length > 0 && (
            <div className="sv-workspace">
              {/* Index List */}
              <div className="sv-index">
                {list.map((service, i) => {
                  const isOpen = openIdx === i
                  const num = service.number || String(i + 1).padStart(2, '0')
                  return (
                    <div key={service.id ?? i} className="sv-item-group">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className={`sv-row ${isOpen ? 'is-active' : ''}`}
                        onClick={(e) => handleToggle(i, e)}
                      >
                        <span className="sv-row-num">{num}</span>
                        <span className="sv-row-main">
                          <strong>{service.title}</strong>
                          {Array.isArray(service.details) && service.details.length > 0 && (
                            <small>{service.details.length} documented activities</small>
                          )}
                        </span>
                        {isMobile ? (
                          <ChevronDown
                            size={18}
                            className={`sv-row-chevron ${isOpen ? 'is-open' : ''}`}
                          />
                        ) : (
                          <ArrowUpRight size={16} className="sv-row-arrow" />
                        )}
                      </button>

                      {/* Mobile: expands directly under the tapped row */}
                      {isMobile && (
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              className="sv-mobile-panel"
                              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            >
                              {renderSheet(service, i, true)}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Desktop: right-side panel (starts closed until clicked) */}
              {!isMobile && (
                <div className="sv-sheet-wrap">
                  <AnimatePresence mode="wait">
                    {current ? (
                      <motion.div
                        key={current.id ?? openIdx}
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {renderSheet(current, openIdx, false)}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="sv-empty"
                        className="sv-empty-panel"
                        initial={reduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={reduceMotion ? undefined : { opacity: 0 }}
                      >
                        <span>NO CAPABILITY OPEN</span>
                        <p>
                          Click any discipline on the left to inspect its scope, or click an open
                          one to close it.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="sv-cta">
        <div className="container sv-cta-inner">
          <div>
            <span className="sv-kicker">Need a specialist team?</span>
            <h2>Tell us about your operational requirements.</h2>
            <p>Connect with Fortress Marine Logistics for marine, cargo, or offshore scope.</p>
          </div>
          <Link to="/contact" className="sv-btn sv-btn-primary">
            Make an enquiry <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  )
}
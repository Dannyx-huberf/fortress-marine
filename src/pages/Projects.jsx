import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, MapPin, CalendarDays, Compass, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { projects } from '../data/siteData'

const heroImage =
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85'
const dossierFallbackImage =
  './images/about-hero.png'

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

export default function Projects() {
  const reduceMotion = useReducedMotion()
  const isMobile = useIsMobile(960)
  const list = Array.isArray(projects) ? projects : []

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

  const renderDossier = (project, idx, isInline = false) => (
    <article className={`pj-dossier ${isInline ? 'is-inline' : ''}`}>
      <div className="pj-dossier-banner">
        <img
          src={project.image || dossierFallbackImage}
          alt={project.title}
        />
        <div className="pj-dossier-shade" aria-hidden="true" />
        <div className="pj-dossier-tag">
          <Compass size={13} />
          <span>
            RECORD {String(idx + 1).padStart(2, '0')} OF{' '}
            {String(list.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="pj-dossier-body">
        <div className="pj-dossier-meta">
          <span>
            <MapPin size={14} />
            {project.location}
          </span>
          <span>
            <CalendarDays size={14} />
            {project.date}
          </span>
        </div>

        <h3>{project.title}</h3>
        <p className="pj-dossier-desc">{project.description}</p>

        <div className="pj-dossier-footer">
          <div className="pj-client-box">
            <span>Client reference</span>
            <strong>{project.client}</strong>
          </div>
          <Link to="/contact" className="pj-inline-cta">
            Inquire on similar scope <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  )

  return (
    <main className="pj">
      <PageHero
        eyebrow="Project Experience"
        title="Field experience across marine environments."
        description="A selection of assignments recorded in the supplied Fortress company profile."
        image={heroImage}
        meta="FIELD LOGBOOK · MARINE & OFFSHORE"
      />

      <section className="pj-section">
        <div className="container">
          <Reveal className="pj-head">
            <span className="pj-kicker">Selected experience</span>
            <h2 className="pj-h2">Work documented in the company profile.</h2>
            <p className="pj-body">
              Tap any project record to open its dossier; tap again to close it.
            </p>
          </Reveal>

          {list.length > 0 && (
            <div className="pj-workspace">
              {/* Left: Operations Index */}
              <div className="pj-index">
                {list.map((project, i) => {
                  const isOpen = openIdx === i
                  return (
                    <div key={`${project.title}-${i}`} className="pj-item-group">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className={`pj-index-row ${isOpen ? 'is-active' : ''}`}
                        onClick={(e) => handleToggle(i, e)}
                      >
                        <span className="pj-index-code">
                          LOG / {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="pj-index-main">
                          <strong>{project.title}</strong>
                          <small>
                            {project.location} · {project.date}
                          </small>
                        </span>
                        {isMobile ? (
                          <ChevronDown
                            size={18}
                            className={`pj-index-chevron ${isOpen ? 'is-open' : ''}`}
                          />
                        ) : (
                          <ArrowUpRight size={15} className="pj-index-arrow" />
                        )}
                      </button>

                      {/* Mobile: expands directly under the tapped row */}
                      {isMobile && (
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              className="pj-mobile-panel"
                              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            >
                              {renderDossier(project, i, true)}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Desktop: Dossier Sheet (starts closed until clicked) */}
              {!isMobile && (
                <div className="pj-dossier-wrap">
                  <AnimatePresence mode="wait">
                    {current ? (
                      <motion.div
                        key={`${current.title}-${openIdx}`}
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {renderDossier(current, openIdx, false)}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="pj-empty"
                        className="pj-empty-panel"
                        initial={reduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={reduceMotion ? undefined : { opacity: 0 }}
                      >
                        <span>NO LOG ENTRY OPEN</span>
                        <p>
                          Click any project on the left to inspect its dossier, or click an open
                          entry to close it.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}

          {/* Full Manifest Table Strip */}
          {list.length > 0 && (
            <div className="pj-manifest">
              <div className="pj-manifest-head">
                <span>Complete archive summary</span>
                <span>{String(list.length).padStart(2, '0')} entries</span>
              </div>
              <div className="pj-manifest-rows">
                {list.map((project, i) => {
                  const isOpen = openIdx === i
                  return (
                    <button
                      type="button"
                      key={`row-${project.title}-${i}`}
                      className={`pj-manifest-row ${isOpen ? 'is-active' : ''}`}
                      onClick={(e) => handleToggle(i, e)}
                    >
                      <span className="pj-m-num">{String(i + 1).padStart(2, '0')}</span>
                      <strong className="pj-m-title">{project.title}</strong>
                      <span className="pj-m-client">{project.client}</span>
                      <span className="pj-m-loc">{project.location}</span>
                      <span className="pj-m-date">{project.date}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="pj-cta">
        <div className="container pj-cta-inner">
          <div>
            <span className="pj-kicker">Your next project</span>
            <h2>Looking for marine survey or offshore support?</h2>
            <p>Speak with our operations team regarding vessel, cargo, or offshore scope.</p>
          </div>
          <Link to="/contact" className="pj-btn">
            Start a conversation <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  )
}
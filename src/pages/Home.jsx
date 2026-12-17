import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ShieldCheck,
  Compass,
  Waves,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { services, clients } from '../data/siteData'

const heroImage =
  './images/about-hero.png'
const capImage =
  './images/mc2.png'

const facts = [
  ['07', 'Service disciplines'],
  ['360°', 'Marine & allied support'],
  ['03', 'Marine, energy & industry'],
]

const stats = [
  ['09', 'Core service categories'],
  ['4+', 'Nigerian operating locations*'],
  ['04', 'West African representative markets*'],
  ['360°', 'Marine & allied capabilities'],
]

function useIsMobile(breakpoint = 980) {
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

export default function Home() {
  const reduceMotion = useReducedMotion()
  const isMobile = useIsMobile(980)
  const featuredServices = services.slice(0, 6)

  // null = closed by default when the page loads
  const [openIdx, setOpenIdx] = useState(null)
  const activeService = openIdx !== null ? featuredServices[openIdx] || null : null

  const toggleItem = (i, e) => {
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

  const enter = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  })

  const renderPreview = (service, idx, isInline = false) => (
    <div className={`hm-ledger-preview ${isInline ? 'is-inline' : ''}`}>
      <div className="hm-preview-inner">
        <div className="hm-preview-media">
          <img
            src={service.image || capImage}
            alt={service.title || service.name}
          />
          <span className="hm-preview-badge">
            {String(idx + 1).padStart(2, '0')} /{' '}
            {String(featuredServices.length).padStart(2, '0')}
          </span>
        </div>

        <div className="hm-preview-copy">
          <h3>{service.title || service.name}</h3>
          <p>
            {service.description ||
              service.summary ||
              service.text ||
              'Technical marine, survey and offshore support tailored to operational requirements.'}
          </p>
          <Link to="/services" className="hm-link">
            View capability details <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )

  return (
    <main className="hm">
      {/* HERO */}
      <section className="hm-hero">
        <motion.div
          className="hm-hero-photo"
          style={{ backgroundImage: `url(${heroImage})` }}
          initial={reduceMotion ? false : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="hm-hero-shade" />
        <div className="hm-hero-grid" aria-hidden="true" />

        <div className="container hm-hero-inner">
          <motion.div className="hm-hero-eyebrow" {...enter(0.08)}>
            <span className="hm-bar" aria-hidden="true" />
            <span>Fortress Marine Logistics Services Ltd. · Lagos, Nigeria</span>
          </motion.div>

          <motion.h1 className="hm-hero-title" {...enter(0.16)}>
            Precision on the water.
            <span>Confidence on land.</span>
          </motion.h1>

          <motion.p className="hm-hero-text" {...enter(0.26)}>
            Marine expertise, offshore support and technical services for operations where every
            detail matters.
          </motion.p>

          <motion.div className="hm-actions" {...enter(0.34)}>
            <Link to="/services" className="hm-btn hm-btn-primary">
              Explore our services <ArrowUpRight size={16} />
            </Link>
            <Link to="/contact" className="hm-btn hm-btn-ghost">
              Talk to our team
            </Link>
          </motion.div>

          <motion.dl className="hm-facts" {...enter(0.42)}>
            {facts.map(([value, label]) => (
              <div key={label}>
                <dt>{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="hm-hero-bottom">
          <div className="container hm-hero-bottom-inner">
            <span>OIL, MARINE &amp; ALLIED SERVICES</span>
            <span>6.4281° N, 3.4219° E · LAGOS</span>
          </div>
        </div>
      </section>

      {/* INTRO / WHO WE ARE */}
      <section className="hm-section">
        <div className="container hm-intro-grid">
          <Reveal className="hm-intro-visual">
            <div className="hm-frame-main">
              <img
                src="./images/mc1.png"
                alt="Container vessel at port"
              />
            </div>
            <div className="hm-frame-sub">
              <img
                src="./images/gallery-hero.png"
                alt="Underwater marine work"
              />
            </div>
            <div className="hm-stamp">
              <strong>2001</strong>
              <span>
                Company
                <br />
                incorporated
              </span>
            </div>
          </Reveal>

          <Reveal className="hm-intro-copy" delay={0.1}>
            <span className="hm-kicker">Who we are</span>
            <h2 className="hm-h2">
              Trusted marine insight. <span>Practical offshore solutions.</span>
            </h2>
            <p className="hm-lead">
              Fortress Marine Logistics Services Limited (FMLS) is an independent marine consultancy
              and marine survey company serving the marine, dry cargo and offshore oil industries.
            </p>
            <p className="hm-body">
              Our work brings together experienced marine professionals and trained survey teams to
              support local and international clients with surveying, inspection, consultancy and
              allied services.
            </p>

            <div className="hm-check-list">
              <span>
                <CheckCircle2 size={16} /> Marine &amp; cargo expertise
              </span>
              <span>
                <CheckCircle2 size={16} /> Offshore industry support
              </span>
              <span>
                <CheckCircle2 size={16} /> Local knowledge, regional reach
              </span>
            </div>

            <Link to="/about" className="hm-link">
              More about Fortress <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="hm-stats-band">
        <div className="container">
          <div className="hm-stats-grid">
            {stats.map(([num, label]) => (
              <div className="hm-stat" key={label}>
                <strong>{num}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
         
        </div>
      </section>

      {/* SERVICES — STARTS CLOSED, CLICK TO OPEN OR CLOSE */}
      <section className="hm-section">
        <div className="container">
          <div className="hm-topline">
            <div className="hm-head">
              <span className="hm-kicker">What we do</span>
              <h2 className="hm-h2">Services built around the realities of the sea.</h2>
              <p className="hm-body">
                Click any discipline to open its preview; click again to close it.
              </p>
            </div>
            <Link to="/services" className="hm-btn hm-btn-ghost hm-desktop-only">
              View all services <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className={`hm-ledger ${!isMobile && !activeService ? 'is-collapsed' : ''}`}>
            <div className="hm-ledger-list">
              {featuredServices.map((service, i) => {
                const isOpen = openIdx === i
                const label = service.title || service.name
                return (
                  <div key={service.id ?? i} className="hm-ledger-group">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      className={`hm-ledger-row ${isOpen ? 'is-active' : ''}`}
                      onClick={(e) => toggleItem(i, e)}
                    >
                      <span className="hm-ledger-num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="hm-ledger-title">{label}</span>
                      {isMobile ? (
                        <ChevronDown
                          size={18}
                          className={`hm-ledger-chevron ${isOpen ? 'is-open' : ''}`}
                        />
                      ) : (
                        <ArrowUpRight size={16} className="hm-ledger-arrow" />
                      )}
                    </button>

                    {isMobile && (
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            className="hm-mobile-panel"
                            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          >
                            {renderPreview(service, i, true)}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                )
              })}
            </div>

            {!isMobile && (
              <div className="hm-ledger-side">
                <AnimatePresence mode="wait">
                  {activeService ? (
                    <motion.div
                      key={activeService.id ?? openIdx}
                      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {renderPreview(activeService, openIdx, false)}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty-state"
                      className="hm-ledger-placeholder"
                      initial={reduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0 }}
                    >
                      <span>NO DISCIPLINE OPEN</span>
                      <p>Click any service on the left to inspect its overview and image.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          <Link to="/services" className="hm-btn hm-btn-ghost hm-mobile-only">
            View all services <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* CAPABILITY SPLIT */}
      <section className="hm-cap">
        <div className="hm-cap-visual">
          <img src={capImage} alt="Offshore vessel operations" />
          <div className="hm-cap-shade" />
        </div>
        <div className="hm-cap-content">
          <Reveal>
            <span className="hm-kicker">Built on experience</span>
            <h2 className="hm-h2">We understand what is at stake in every operation.</h2>
            <p className="hm-body">
              Marine and offshore activities demand sound judgement, careful inspection and clear
              reporting. FMLS brings together technical expertise and practical field experience to
              help clients make informed decisions.
            </p>
            <div className="hm-cap-list">
              <span>
                <ShieldCheck size={17} /> Safety-conscious inspection
              </span>
              <span>
                <Compass size={17} /> Experienced marine personnel
              </span>
              <span>
                <Waves size={17} /> Regional operational knowledge
              </span>
            </div>
            <Link to="/contact" className="hm-btn hm-btn-primary">
              Discuss your requirements <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

     {/* CLIENTS — CONTINUOUS MARQUEE TICKER */}
      <section className="hm-section hm-clients-band">
        <div className="container">
          <div className="hm-head hm-head-center">
            <span className="hm-kicker">Clientele</span>
            <h2 className="hm-h2">Working across the maritime value chain.</h2>
            <p className="hm-body">
              The company profile records experience serving shipping, logistics, energy and
              industrial organisations.
            </p>
          </div>
        </div>

        <div className="hm-marquee" role="region" aria-label="Client organisations ticker">
          <div className="hm-marquee-track">
            <div className="hm-marquee-group">
              {clients.map((client, i) => (
                <div className="hm-ticker-item" key={`a-${client}-${i}`}>
                  <span className="hm-ticker-idx">{String(i + 1).padStart(2, '0')}</span>
                  <strong>{client}</strong>
                  <span className="hm-ticker-dot" aria-hidden="true" />
                </div>
              ))}
            </div>

            <div className="hm-marquee-group" aria-hidden="true">
              {clients.map((client, i) => (
                <div className="hm-ticker-item" key={`b-${client}-${i}`}>
                  <span className="hm-ticker-idx">{String(i + 1).padStart(2, '0')}</span>
                  <strong>{client}</strong>
                  <span className="hm-ticker-dot" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="container">
          <p className="hm-client-note">
            Client names are reproduced from the supplied company profile and are not presented as
            current endorsements.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="hm-cta">
        <div className="container hm-cta-inner">
          <div>
            <span className="hm-kicker">Let’s work together</span>
            <h2>Have a marine or offshore project in mind?</h2>
            <p>Speak with our team about your inspection, survey or operational requirements.</p>
          </div>
          <Link to="/contact" className="hm-btn hm-btn-primary">
            Talk to our team <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  )
}
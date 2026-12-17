import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X, Expand, ArrowLeft, ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import { galleryItems } from '../data/siteData'

const categories = ['All', ...new Set(galleryItems.map((item) => item.category))]

export default function Gallery() {
  const reduceMotion = useReducedMotion()
  const [activeCat, setActiveCat] = useState('All')
  const [activeIdx, setActiveIdx] = useState(0)
  const [selected, setSelected] = useState(null)

  const filtered =
    activeCat === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCat)

  const safeIdx = Math.min(activeIdx, Math.max(filtered.length - 1, 0))
  const current = filtered[safeIdx] || filtered[0]

  const selectCategory = (cat) => {
    setActiveCat(cat)
    setActiveIdx(0)
  }

  const prev = () => setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length)
  const next = () => setActiveIdx((i) => (i + 1) % filtered.length)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null)
      if (!selected && filtered.length > 1) {
        if (e.key === 'ArrowRight') next()
        if (e.key === 'ArrowLeft') prev()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected, filtered.length])

  return (
    <main className="gl">
      <PageHero
        eyebrow="Our Gallery"
        title="A closer look at marine operations."
        description="Explore visual references representing the marine, cargo, engineering and offshore environments in which our services operate."
        image="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1800&q=85"
        meta="VISUAL ARCHIVE · SEA & SHORE"
      />

      <section className="gl-section">
        <div className="container">
          <div className="gl-topbar">
            <div className="gl-head">
              <span className="gl-kicker">In pictures</span>
              <h2 className="gl-h2">Operations across sea and shore.</h2>
            </div>

            <div className="gl-filters" role="tablist" aria-label="Filter gallery by category">
              {categories.map((category) => {
                const isActive = activeCat === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`gl-filter-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => selectCategory(category)}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Cinematic Main Stage */}
          {current && (
            <div className="gl-stage">
              <div className="gl-stage-media" onClick={() => setSelected(current)}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.title}
                    src={current.image}
                    alt={current.title}
                    initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                <div className="gl-stage-shade" aria-hidden="true" />

                <span className="gl-stage-counter">
                  <strong>{String(safeIdx + 1).padStart(2, '0')}</strong> /{' '}
                  {String(filtered.length).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  className="gl-stage-expand"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelected(current)
                  }}
                  aria-label="Open full view"
                >
                  <Expand size={16} />
                  <span>Full view</span>
                </button>
              </div>

              <div className="gl-stage-info">
                <div className="gl-stage-copy">
                  <small>{current.category}</small>
                  <h3>{current.title}</h3>
                  <p>
                    Illustrative visual reference. Approved company project photographs can be
                    swapped in directly via <code>siteData.js</code>.
                  </p>
                </div>

                {filtered.length > 1 && (
                  <div className="gl-stage-nav">
                    <button type="button" onClick={prev} aria-label="Previous image">
                      <ArrowLeft size={16} />
                    </button>
                    <button type="button" onClick={next} aria-label="Next image">
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Horizontal Filmstrip Rail (No Stacked Grid) */}
          <div className="gl-rail" role="tablist" aria-label="Gallery thumbnails">
            {filtered.map((item, i) => {
              const isActive = i === safeIdx
              return (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`gl-rail-item ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIdx(i)}
                  onFocus={() => setActiveIdx(i)}
                  onClick={() => setActiveIdx(i)}
                >
                  <span className="gl-rail-thumb">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </span>
                  <span className="gl-rail-meta">
                    <span className="gl-rail-idx">{String(i + 1).padStart(2, '0')}</span>
                    <strong>{item.title}</strong>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="gl-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="gl-lightbox-box"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="gl-lightbox-close"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
              >
                <X size={18} />
              </button>

              <div className="gl-lightbox-media">
                <img src={selected.image} alt={selected.title} />
              </div>

              <div className="gl-lightbox-bar">
                <span>{selected.category}</span>
                <strong>{selected.title}</strong>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
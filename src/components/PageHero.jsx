import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Compass } from 'lucide-react'

const fallback =
  'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=1800&q=85'
const ease = [0.22, 1, 0.36, 1]

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  meta = '6.4281° N, 3.4219° E',
}) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const imgY = useTransform(scrollY, [0, 600], [0, 56])
  const lineScale = useTransform(scrollY, [0, 500], [0.18, 1])

  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease },
  })

  return (
    <section className="ph-ed">
      {/* Subtle architectural grid backdrop */}
      <div className="ph-ed-grid" aria-hidden="true" />
      <div className="ph-ed-glow" aria-hidden="true" />

      <div className="container ph-ed-inner">
        {/* Left: Editorial Copy */}
        <div className="ph-ed-copy">
          <motion.nav className="ph-ed-crumbs" aria-label="Breadcrumb" {...fade(0.05)}>
            <Link to="/">Home</Link>
            <span className="ph-ed-slash">/</span>
            <span>{title}</span>
          </motion.nav>

          {eyebrow && (
            <motion.div className="ph-ed-eyebrow" {...fade(0.12)}>
              <span className="ph-ed-bar" aria-hidden="true" />
              <span>{eyebrow}</span>
            </motion.div>
          )}

          <h1 className="ph-ed-title">
            {String(title)
              .split(' ')
              .map((word, i) => (
                <span className="ph-ed-word" key={`${word}-${i}`}>
                  <motion.span
                    initial={reduce ? false : { y: '108%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.75, delay: 0.16 + i * 0.06, ease }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
          </h1>

          {description && (
            <motion.p className="ph-ed-desc" {...fade(0.32)}>
              {description}
            </motion.p>
          )}

          <motion.div className="ph-ed-meta" {...fade(0.42)}>
            <Compass size={14} className="ph-ed-icon" />
            <span>{meta}</span>
          </motion.div>
        </div>

        {/* Right: Framed Parallax Visual */}
        <motion.div
          className="ph-ed-visual"
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease }}
        >
          {/* Corner registration ticks */}
          <span className="ph-tick tl" aria-hidden="true" />
          <span className="ph-tick tr" aria-hidden="true" />
          <span className="ph-tick bl" aria-hidden="true" />
          <span className="ph-tick br" aria-hidden="true" />

          <div className="ph-ed-frame">
            <motion.div
              className="ph-ed-photo"
              style={{
                backgroundImage: `url(${image || fallback})`,
                y: reduce ? 0 : imgY,
              }}
            />
            <div className="ph-ed-vignette" />
            {!reduce && <div className="ph-ed-scan" aria-hidden="true" />}
          </div>

          <div className="ph-ed-caption">
            <span>{eyebrow || 'Overview'}</span>
            <ArrowUpRight size={14} />
          </div>
        </motion.div>
      </div>

      {/* Crisp bottom rule with scroll-linked accent */}
      <div className="ph-ed-rule" aria-hidden="true">
        <motion.div
          className="ph-ed-rule-fill"
          style={{ scaleX: reduce ? 1 : lineScale }}
        />
      </div>
    </section>
  )
}
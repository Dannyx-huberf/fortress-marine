import { motion } from 'framer-motion'
import { Anchor } from 'lucide-react'

export default function Loader() {
  return (
    <motion.div className="site-loader fh-loader" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .7, ease: 'easeInOut' }}>
      <motion.div className="fh-loader-grid" initial={{ scale: 1.08, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: .8 }}/>
      <motion.div className="fh-loader-emblem" initial={{ rotate: -45, scale: .7 }} animate={{ rotate: 0, scale: 1 }} transition={{ duration: .8, ease: [.2, .8, .2, 1] }}><Anchor size={31}/></motion.div>
      <motion.p className="loader-name" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>FORTRESS</motion.p>
      <p className="loader-sub">MARINE LOGISTICS SERVICES</p>
      <div className="fh-loader-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.35, ease: 'easeInOut' }}/></div>
      <motion.span className="loader-caption" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>CHARTING YOUR COURSE</motion.span>
      <motion.div className="fh-loader-coordinate" animate={{ opacity: [.35, .9, .35] }} transition={{ duration: 2, repeat: Infinity }}>06° 27' N — 03° 24' E</motion.div>
    </motion.div>
  )
}

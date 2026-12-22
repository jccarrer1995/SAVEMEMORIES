import { motion } from 'framer-motion'
import { EASE } from '../utils/motion.js'
import { Bat } from './Illustrations.jsx'

/** @param {{ children: import('react').ReactNode, delay?: number, className?: string }} props */
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Bandada que sale disparada hacia el invitado. @param {{ count?: number, delay?: number }} props */
export function BatBurst({ count = 14, delay = 0 }) {
  return (
    <div className="hw-burst" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const angle = -Math.PI * (0.06 + (0.88 * ((i * 5) % count)) / count)
        const reach = 60 + ((i * 23) % 40)
        return (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, scale: 0.1, opacity: 0 }}
            animate={{
              x: `${Math.cos(angle) * reach}vw`,
              y: `${Math.sin(angle) * reach}vh`,
              scale: 1.1 + (i % 4) * 0.45,
              opacity: [0, 1, 1, 0],
            }}
            transition={{ duration: 1.7 + (i % 5) * 0.2, delay: delay + (i % 6) * 0.07, ease: 'easeIn' }}
          >
            <Bat />
          </motion.span>
        )
      })}
    </div>
  )
}

/** Niebla que se arrastra por el suelo. */
export function Fog() {
  return (
    <div className="hw-fog" aria-hidden="true">
      <span />
      <span />
    </div>
  )
}

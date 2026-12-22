import { motion } from 'framer-motion'
import { EASE } from '../utils/motion.js'
import { Star } from './Illustrations.jsx'

/**
 * @param {{ children: import('react').ReactNode, delay?: number, className?: string }} props
 */
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Cielo con estrellas que titilan. @param {{ count?: number }} props */
export function StarField({ count = 46 }) {
  return (
    <div className="bb-stars" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 61.8) % 100}%`,
            top: `${(i * 37.3 + (i % 7) * 5) % 100}%`,
            '--size': `${i % 9 === 0 ? 5 : 1.5 + (i % 3)}px`,
            animationDelay: `${-(i % 11) * 0.45}s`,
          }}
        />
      ))}
    </div>
  )
}

const CONFETTI_COLORS = ['#e8806a', '#f5cf7a', '#7fa9c4', '#a8cbb8', '#fff3dc']

/**
 * Estallido de confeti que sale del centro del contenedor.
 * @param {{ count?: number, spread?: number }} props
 */
export function Confetti({ count = 18, spread = 120 }) {
  return (
    <div className="bb-confetti" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2
        const distance = spread * (0.55 + ((i * 37) % 45) / 100)
        return (
          <motion.span
            key={i}
            style={{ color: CONFETTI_COLORS[i % CONFETTI_COLORS.length] }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
            animate={{
              x: Math.cos(angle) * distance,
              y: [0, Math.sin(angle) * distance, Math.sin(angle) * distance + spread * 0.7],
              scale: [0, 1, 0.8],
              opacity: [1, 1, 0],
              rotate: 200 + i * 20,
            }}
            transition={{ duration: 1.5 + (i % 4) * 0.15, ease: 'easeOut' }}
          >
            {i % 2 ? <Star /> : <i />}
          </motion.span>
        )
      })}
    </div>
  )
}

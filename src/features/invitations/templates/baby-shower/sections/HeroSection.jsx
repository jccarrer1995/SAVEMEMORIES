import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { EASE } from '../utils/motion.js'
import { BearBalloon, Cloud, CloudBank } from '../components/Illustrations.jsx'
import { getBabyDateParts } from '../utils/babyContent.js'

const TONES = ['coral', 'sky', 'butter', 'mint']

/** Nombre del bebé en letras que flotan; saltan al tocarlas. @param {{ name: string }} props */
function FloatingName({ name }) {
  const words = name.trim().split(/\s+/)
  const longest = Math.max(...words.map((word) => word.length), 3)
  const starts = words.map((_, i) => words.slice(0, i).join('').length)

  return (
    <h1 className="bb-name" style={{ '--letters': longest }} aria-label={name}>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="bb-name-word" aria-hidden="true">
          {[...word].map((letter, i) => {
            const order = starts[wordIndex] + i
            return (
              <motion.span
                key={i}
                className="bb-letter-pop"
                initial={{ opacity: 0, y: 160, rotate: order % 2 ? 14 : -14 }}
                animate={{ opacity: 1, y: 0, rotate: order % 2 ? 3 : -3 }}
                transition={{ type: 'spring', stiffness: 90, damping: 11, delay: 0.5 + order * 0.1 }}
                whileTap={{ scale: 1.2, y: -16 }}
              >
                <span
                  className={`bb-letter is-${TONES[order % TONES.length]}`}
                  data-letter={letter}
                  style={{ animationDelay: `${order * -0.7}s` }}
                >
                  {letter}
                </span>
              </motion.span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}

export function HeroSection() {
  const project = useInvitationProject()
  const date = getBabyDateParts(project.fechaIso)
  const ref = useRef(/** @type {HTMLElement | null} */ (null))
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const balloonY = useTransform(scrollYProgress, [0, 1], ['0%', '-55%'])
  const farY = useTransform(scrollYProgress, [0, 1], ['0%', '45%'])
  const midY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])

  return (
    <section ref={ref} className="bb-hero">
      <div className="bb-sun" aria-hidden="true" />
      <Cloud className="bb-hero-cloud bb-hero-cloud--a" />
      <Cloud className="bb-hero-cloud bb-hero-cloud--b" />
      <Cloud className="bb-hero-cloud bb-hero-cloud--c" />

      <div className="bb-hero-text">
        <motion.p
          className="bb-hero-top"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
        >
          Baby shower de
        </motion.p>
        <FloatingName name={project.novio || 'Bebé'} />
        <motion.p
          className="bb-hero-date"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 1.2 }}
        >
          {date ? `${date.weekday} ${date.day} de ${date.month}` : project.fechaLabel}
        </motion.p>
      </div>

      <motion.div className="bb-hero-balloon" style={{ y: balloonY }}>
        <motion.div
          initial={{ y: '90%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 2.4, ease: EASE, delay: 0.4 }}
        >
          <BearBalloon className="bb-balloon" />
        </motion.div>
      </motion.div>

      <motion.div className="bb-hero-bank" style={{ y: farY }}>
        <CloudBank color="#f9d3b4" variant={1} />
      </motion.div>
      <motion.div className="bb-hero-bank bb-hero-bank--mid" style={{ y: midY }}>
        <CloudBank color="#fce7cd" />
      </motion.div>
      <CloudBank className="bb-hero-front" color="#fff8ea" variant={1} />
    </section>
  )
}

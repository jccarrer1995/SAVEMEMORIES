import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useSfx } from '../utils/soundContext.js'
import { EASE } from '../utils/motion.js'
import { BatBurst, Fog } from './Effects.jsx'
import { Bat, DeadTree, Mansion } from './Illustrations.jsx'

const KNOCKS = 3
const OPEN_MS = 2300
const LINES = ['¿Te atreves a entrar?', 'Alguien te escuchó…', 'Te están mirando…', 'Pasa. Te esperábamos.']
const ZOOM = [1, 1.35, 1.85, 13]

/**
 * Apertura: la mansión de noche. Cada golpe a la puerta acerca la cámara y
 * despierta más ojos; al tercero la puerta se abre y salen los murciélagos.
 * @param {{ grupoInvitados: string, onKnock: () => void, onOpen: () => void }} props
 */
export function KnockIntro({ grupoInvitados, onKnock, onOpen }) {
  const sfx = useSfx()
  const reduced = useReducedMotion()
  const [knocks, setKnocks] = useState(0)
  const timersRef = useRef(/** @type {number[]} */ ([]))
  const open = knocks >= KNOCKS

  useEffect(() => () => timersRef.current.forEach((id) => window.clearTimeout(id)), [])

  function knock() {
    if (open) return
    const next = knocks + 1
    setKnocks(next)
    // La música arranca con el toque: iOS bloquea el audio que empieza más tarde.
    onKnock()
    sfx('knock')
    if (next < KNOCKS) {
      sfx('thunder')
      return
    }
    timersRef.current.push(
      window.setTimeout(() => sfx('creak'), 250),
      window.setTimeout(() => sfx('cackle'), 1300),
      window.setTimeout(onOpen, OPEN_MS),
    )
  }

  return (
    <button type="button" className="hw-intro" onClick={knock} aria-label={`Golpear la puerta, faltan ${KNOCKS - knocks}`}>
      <motion.div
        className="hw-scene"
        animate={{ scale: reduced ? 1 : ZOOM[knocks] }}
        transition={open ? { duration: 1.5, ease: [0.7, 0, 0.6, 1], delay: 0.75 } : { type: 'spring', stiffness: 70, damping: 14 }}
      >
        <div className="hw-moon" />
        <Bat className="hw-bat--a" />
        <Bat className="hw-bat--b" />
        <DeadTree className="hw-tree--l" />
        <DeadTree className="hw-tree--r" />
        <div className="hw-ground" />
        <motion.div
          key={knocks}
          className="hw-mansion-wrap"
          animate={knocks > 0 && !open ? { x: [0, -5, 5, -3, 2, 0] } : undefined}
          transition={{ duration: 0.4 }}
        >
          <Mansion stage={knocks} />
        </motion.div>
        <Fog />
      </motion.div>
      <span className="hw-intro-shade" />

      {knocks > 0 && !reduced ? <span key={`flash-${knocks}`} className="hw-flash" /> : null}
      {open ? <BatBurst delay={0.7} /> : null}

      <span className="hw-intro-text">
        <span className="hw-intro-guest">{grupoInvitados}</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={knocks}
            className="hw-intro-line"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {LINES[knocks]}
          </motion.span>
        </AnimatePresence>
      </span>

      <span className={`hw-knock-hint ${open ? 'is-hidden' : ''}`}>
        {knocks === 0 ? 'Golpea la puerta 3 veces' : knocks === 1 ? 'Otra vez' : 'Una más…'}
        <span className="hw-knock-dots" aria-hidden="true">
          {Array.from({ length: KNOCKS }, (_, i) => (
            <i key={i} className={i < knocks ? 'is-on' : ''} />
          ))}
        </span>
      </span>
      <motion.span
        className="hw-intro-light"
        initial={{ opacity: 0 }}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: 0.7, delay: 1.5 }}
      />
    </button>
  )
}

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { EASE } from '../utils/motion.js'
import { StarField } from './Effects.jsx'
import { CloudBank, SleepingMoon, Star } from './Illustrations.jsx'

const OPEN_MS = 2100
const PULL_THRESHOLD = 36

/**
 * Apertura: es de noche y el osito duerme en la luna. Al jalar (o tocar) la
 * estrella amanece y las nubes suben hasta cubrir la pantalla.
 * @param {{ grupoInvitados: string, onOpen: () => void, onOpening?: () => void }} props
 */
export function MoonIntro({ grupoInvitados, onOpen, onOpening }) {
  const project = useInvitationProject()
  const [opening, setOpening] = useState(false)
  const timerRef = useRef(0)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function handleOpen() {
    if (opening) return
    setOpening(true)
    onOpening?.()
    timerRef.current = window.setTimeout(onOpen, OPEN_MS)
  }

  return (
    <div className={`bb-intro ${opening ? 'is-opening' : ''}`}>
      <div className="bb-intro-dawn" aria-hidden="true" />
      <StarField />

      <motion.div
        className="bb-intro-moon"
        initial={{ opacity: 0, y: 60 }}
        animate={opening ? { opacity: 0, y: 260 } : { opacity: 1, y: 0 }}
        transition={{ duration: opening ? 1.6 : 1.4, ease: EASE }}
      >
        <SleepingMoon className="bb-moon" />
        <span className="bb-zzz" aria-hidden="true">
          <i>z</i>
          <i>z</i>
          <i>z</i>
        </span>
      </motion.div>

      <motion.div
        className="bb-intro-text"
        initial={{ opacity: 0, y: 20 }}
        animate={opening ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
        transition={{ duration: opening ? 0.4 : 1, ease: EASE, delay: opening ? 0 : 0.5 }}
      >
        <p className="bb-intro-shh">Shhh…</p>
        <p className="bb-intro-line">{project.novio} viene en camino</p>
        <p className="bb-intro-guest">
          Una invitación para <strong>{grupoInvitados}</strong>
        </p>
      </motion.div>

      <motion.div
        className="bb-pull"
        initial={{ y: -420 }}
        animate={{ y: opening ? -700 : 0 }}
        transition={opening ? { duration: 0.9, ease: [0.6, 0, 0.4, 1] } : { type: 'spring', stiffness: 60, damping: 9, delay: 0.9 }}
      >
        <motion.button
          type="button"
          className="bb-pull-star"
          onClick={handleOpen}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.55 }}
          onDragEnd={(_, info) => {
            if (info.offset.y > PULL_THRESHOLD) handleOpen()
          }}
          aria-label="Abrir la invitación"
        >
          <span className="bb-pull-string" aria-hidden="true" />
          <Star />
        </motion.button>
        <span className="bb-pull-hint">Jala la estrella</span>
      </motion.div>

      <CloudBank className="bb-intro-clouds bb-intro-clouds--back" color="#4a5688" variant={1} />
      <CloudBank className="bb-intro-clouds" color="#38446f" />

      <motion.div
        className="bb-intro-cover"
        initial={{ y: 'calc(100% + 190px)' }}
        animate={{ y: opening ? 'calc(0% + 0px)' : 'calc(100% + 190px)' }}
        transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1], delay: 0.75 }}
        aria-hidden="true"
      >
        <CloudBank color="#fff8ea" variant={1} />
      </motion.div>
    </div>
  )
}

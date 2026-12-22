import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Ghost } from '../components/Illustrations.jsx'
import { useSfx } from '../utils/soundContext.js'

/** Cierre: "no toques este botón"… */
export function FooterSection() {
  const project = useInvitationProject()
  const sfx = useSfx()
  const [boo, setBoo] = useState(false)
  const timerRef = useRef(0)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function scare() {
    if (boo) return
    sfx('boo')
    setBoo(true)
    timerRef.current = window.setTimeout(() => setBoo(false), 1700)
  }

  return (
    <footer className="hw-section hw-footer">
      <button type="button" className="hw-dont" onClick={scare}>
        No tocar
      </button>
      <p className="hw-lead">En serio, no lo toques.</p>
      <p className="hw-footer-bye">Te esperan {project.novia}… y los demás.</p>
      <p className="hw-footer-credit">Invitación digital de SAVEMEMORIES</p>
      <AnimatePresence>
        {boo ? (
          <motion.div
            className="hw-boo"
            initial={{ y: '110%', scale: 0.6 }}
            animate={{ y: '0%', scale: 1 }}
            exit={{ y: '110%', scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 17 }}
            aria-hidden="true"
          >
            <strong>¡Bú!</strong>
            <Ghost />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </footer>
  )
}

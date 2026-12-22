import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'
import { Cauldron, Drips } from '../components/Illustrations.jsx'
import { brewCostume } from '../utils/costumes.js'
import { useSfx } from '../utils/soundContext.js'

const BREW_MS = 1300

/**
 * El caldero inventa un disfraz; el elegido pasa al formulario de confirmación.
 * @param {{ costume: string, onChoose: (value: string) => void }} props
 */
export function CauldronSection({ costume, onChoose }) {
  const project = useInvitationProject()
  const sfx = useSfx()
  const [idea, setIdea] = useState('')
  const [brewing, setBrewing] = useState(false)
  const timerRef = useRef(0)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function brew() {
    if (brewing) return
    sfx('bubble')
    setBrewing(true)
    timerRef.current = window.setTimeout(() => {
      setIdea((prev) => brewCostume(prev))
      setBrewing(false)
      sfx('found')
    }, BREW_MS)
  }

  const chosen = idea !== '' && costume === idea

  return (
    <section className="hw-section hw-kitchen">
      <Drips color="#070d0e" />
      <Reveal>
        <h2 className="hw-title">¿Aún sin disfraz?</h2>
        <p className="hw-lead">El caldero sabe qué te queda bien. Revuélvelo.</p>
      </Reveal>

      <div className="hw-potion" aria-live="polite">
        <AnimatePresence mode="wait">
          {brewing ? null : (
            <motion.p
              key={idea || 'vacio'}
              initial={{ opacity: 0, y: 60, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.6 }}
              transition={{ type: 'spring', stiffness: 170, damping: 14 }}
            >
              {idea || 'Hoy irás de…'}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <button type="button" className="hw-cauldron-btn" onClick={brew} aria-label="Revolver el caldero">
        <Cauldron brewing={brewing} />
      </button>

      <div className="hw-actions">
        <button type="button" className="hw-btn" onClick={brew} disabled={brewing}>
          {idea ? 'Revolver otra vez' : 'Revolver el caldero'}
        </button>
        {idea && !brewing ? (
          <button type="button" className="hw-btn hw-btn--ghost" onClick={() => onChoose(idea)} disabled={chosen}>
            {chosen ? 'Guardado para tu confirmación' : 'Me lo quedo'}
          </button>
        ) : null}
      </div>

      {project.dressCode?.estilo || project.dressCode?.detalle ? (
        <Reveal className="hw-dress">
          {project.dressCode.estilo ? <strong>{project.dressCode.estilo}</strong> : null}
          {project.dressCode.detalle ? <p>{project.dressCode.detalle}</p> : null}
        </Reveal>
      ) : null}
    </section>
  )
}

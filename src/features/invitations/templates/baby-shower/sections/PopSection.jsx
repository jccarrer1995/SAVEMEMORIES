import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Confetti, Reveal } from '../components/Effects.jsx'
import { PartyBalloon } from '../components/Illustrations.jsx'
import { getBabyDateParts } from '../utils/babyContent.js'

/** Juego: reventar los globos para descubrir día, hora y lugar. */
export function PopSection() {
  const project = useInvitationProject()
  const [popped, setPopped] = useState(/** @type {string[]} */ ([]))
  const date = getBabyDateParts(project.fechaIso)

  const clues = [
    {
      id: 'dia',
      label: 'El día',
      value: date ? `${date.day} de ${date.month}` : project.fechaLabel,
      color: '#e8806a',
    },
    { id: 'hora', label: 'La hora', value: project.recepcion?.hora, color: '#f1c261' },
    { id: 'lugar', label: 'El lugar', value: project.recepcion?.lugar, color: '#7fa9c4' },
  ].filter((clue) => clue.value)

  if (clues.length === 0) return null
  const done = popped.length === clues.length

  return (
    <section className="bb-section bb-pop">
      <Reveal>
        <h2 className="bb-title">Revienta los globos</h2>
        <p className="bb-lead" aria-live="polite">
          {done ? '¡Listo! Ya sabes todo, ahora solo faltas tú.' : 'Cada uno guarda un secreto de la fiesta.'}
        </p>
      </Reveal>

      <Reveal delay={0.1} className="bb-pop-grid">
        {clues.map((clue, index) => {
          const isPopped = popped.includes(clue.id)
          return (
            <div key={clue.id} className="bb-pop-cell">
              <AnimatePresence initial={false}>
                {isPopped ? (
                  <motion.div
                    key="clue"
                    className="bb-clue"
                    initial={{ scale: 0.3, opacity: 0, rotate: -8 }}
                    animate={{ scale: 1, opacity: 1, rotate: index % 2 ? 2 : -2 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}
                  >
                    <span>{clue.label}</span>
                    <strong>{clue.value}</strong>
                  </motion.div>
                ) : (
                  <motion.button
                    key="balloon"
                    type="button"
                    className="bb-pop-balloon"
                    onClick={() => setPopped((prev) => (prev.includes(clue.id) ? prev : [...prev, clue.id]))}
                    aria-label={`Reventar globo: ${clue.label.toLowerCase()}`}
                    exit={{ scale: 1.35, opacity: 0 }}
                    transition={{ duration: 0.14 }}
                    whileTap={{ scale: 1.1 }}
                  >
                    <span className="bb-bob" style={{ animationDelay: `${index * -1.1}s` }}>
                      <PartyBalloon color={clue.color} />
                      <b>?</b>
                    </span>
                  </motion.button>
                )}
              </AnimatePresence>
              {isPopped ? <Confetti /> : null}
            </div>
          )
        })}
      </Reveal>
    </section>
  )
}

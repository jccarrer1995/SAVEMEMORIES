import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Fog, Reveal } from '../components/Effects.jsx'
import { ZombieHand } from '../components/Illustrations.jsx'
import { useSfx } from '../utils/soundContext.js'

/** La entrada la dispara el contenedor: la lápida enterrada queda recortada y nunca se "vería" sola. */
const RISE = {
  buried: { y: '105%' },
  risen: { y: '0%', transition: { type: 'spring', stiffness: 60, damping: 11 } },
}

/** @param {number} targetMs */
function getRemaining(targetMs) {
  const total = Math.max(0, Math.floor((targetMs - Date.now()) / 1000))
  return {
    done: total === 0,
    units: [
      { id: 'dias', label: 'días', value: Math.floor(total / 86400) },
      { id: 'horas', label: 'horas', value: Math.floor((total % 86400) / 3600) },
      { id: 'min', label: 'minutos', value: Math.floor((total % 3600) / 60) },
      { id: 'seg', label: 'segundos', value: total % 60 },
    ],
  }
}

/** Cementerio: el tiempo tallado en lápidas; al tocarlas sale una mano. */
export function CountdownSection() {
  const project = useInvitationProject()
  const sfx = useSfx()
  const targetMs = new Date(project.fechaIso).getTime()
  const [time, setTime] = useState(() => getRemaining(targetMs))
  const [awake, setAwake] = useState(/** @type {string[]} */ ([]))

  useEffect(() => {
    const timer = window.setInterval(() => setTime(getRemaining(targetMs)), 1000)
    return () => window.clearInterval(timer)
  }, [targetMs])

  if (Number.isNaN(targetMs)) return null

  function toggle(id) {
    sfx('knock')
    setAwake((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  return (
    <section className="hw-section hw-graveyard">
      <Reveal>
        <h2 className="hw-title">{time.done ? 'Llegó la hora' : 'Descansa mientras puedas'}</h2>
        <p className="hw-lead">{time.done ? 'Los muertos ya están en la pista.' : 'Los muertos despiertan en:'}</p>
      </Reveal>
      {time.done ? null : (
        <motion.div
          className="hw-tombs"
          initial="buried"
          whileInView="risen"
          viewport={{ once: true, amount: 0.4 }}
          variants={{ risen: { transition: { staggerChildren: 0.15 } } }}
        >
          {time.units.map((unit) => (
            <div key={unit.id} className="hw-tomb-slot">
              <motion.button
                type="button"
                className="hw-tomb"
                aria-label={`${unit.value} ${unit.label}`}
                onClick={() => toggle(unit.id)}
                variants={RISE}
              >
                <strong>{String(unit.value).padStart(2, '0')}</strong>
                <span>{unit.label}</span>
              </motion.button>
              <motion.span
                className="hw-hand-wrap"
                initial={false}
                animate={{ y: awake.includes(unit.id) ? '8%' : '110%' }}
                transition={{ type: 'spring', stiffness: 190, damping: 12 }}
              >
                <ZombieHand />
              </motion.span>
            </div>
          ))}
        </motion.div>
      )}
      <div className="hw-grass" aria-hidden="true" />
      <Fog />
    </section>
  )
}

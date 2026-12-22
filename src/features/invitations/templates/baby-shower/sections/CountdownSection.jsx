import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'
import { EASE } from '../utils/motion.js'
import { Cloud, CloudBank } from '../components/Illustrations.jsx'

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

export function CountdownSection() {
  const project = useInvitationProject()
  const targetMs = new Date(project.fechaIso).getTime()
  const [time, setTime] = useState(() => getRemaining(targetMs))

  useEffect(() => {
    const timer = window.setInterval(() => setTime(getRemaining(targetMs)), 1000)
    return () => window.clearInterval(timer)
  }, [targetMs])

  if (Number.isNaN(targetMs)) return null

  return (
    <section className="bb-section bb-countdown">
      <CloudBank className="bb-top-clouds" color="#fff8ea" />
      <Cloud className="bb-drift bb-drift--a" />
      <Cloud className="bb-drift bb-drift--b" />
      <Reveal>
        <h2 className="bb-title">{time.done ? '¡Llegó el gran día!' : 'La dulce espera'}</h2>
        {time.done ? null : <p className="bb-lead">Ya falta poquito para celebrar juntos.</p>}
      </Reveal>
      {time.done ? null : (
        <Reveal delay={0.1} className="bb-blocks">
          {time.units.map((unit) => {
            const text = String(unit.value).padStart(2, '0')
            return (
              <div key={unit.id} className="bb-block-wrap">
                <div className="bb-block">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={text}
                      initial={{ y: '-70%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={{ y: '70%', opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      {text}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="bb-block-label">{unit.label}</span>
              </div>
            )
          })}
        </Reveal>
      )}
      <CloudBank className="bb-bottom-clouds" color="#fff8ea" variant={1} />
    </section>
  )
}

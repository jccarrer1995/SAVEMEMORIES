import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'
import { Drips, Spider } from '../components/Illustrations.jsx'

/** Programa: una araña baja por su hilo a medida que se avanza. */
export function ProgramSection() {
  const project = useInvitationProject()
  const items = Array.isArray(project.cronograma) ? project.cronograma : []
  const listRef = useRef(/** @type {HTMLOListElement | null} */ (null))
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 65%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 16 })
  const top = useTransform(progress, [0, 1], ['0%', '94%'])

  if (items.length === 0) return null

  return (
    <section className="hw-section hw-program">
      <Drips color="#25401f" />
      <Reveal>
        <h2 className="hw-title">El ritual</h2>
      </Reveal>
      <ol ref={listRef} className="hw-ritual">
        <motion.span className="hw-thread" style={{ height: top }} aria-hidden="true" />
        <motion.span className="hw-spider" style={{ top }} aria-hidden="true">
          <Spider />
        </motion.span>
        {items.map((item, index) => (
          <motion.li
            key={item.id ?? index}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          >
            {item.hora ? <span>{item.hora}</span> : null}
            <strong>{item.label}</strong>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}

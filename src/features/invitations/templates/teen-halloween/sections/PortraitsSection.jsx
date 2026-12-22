import { useState } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'
import { Portrait } from '../components/Illustrations.jsx'
import { useSfx } from '../utils/soundContext.js'

const GUESTS = [
  { id: 'vampiro', name: 'El conde', line: 'Yo solo vengo a la barra. Bueno, a los cuellos.' },
  { id: 'bruja', name: 'La tía Griselda', line: 'Llevo trescientos años ensayando este baile.' },
  { id: 'calavera', name: 'Don Huesos', line: 'No tengo cuerpo para fiestas, pero igual voy.' },
]

/** Pasillo de retratos: siguen al invitado con la mirada y hablan al tocarlos. */
export function PortraitsSection() {
  const project = useInvitationProject()
  const sfx = useSfx()
  const [speaking, setSpeaking] = useState('')
  const active = GUESTS.find((guest) => guest.id === speaking)

  return (
    <section className="hw-section hw-hall">
      <Reveal>
        {project.cita ? <p className="hw-quote">{project.cita}</p> : null}
      </Reveal>
      <Reveal delay={0.1} className="hw-portraits">
        {GUESTS.map((guest) => (
          <button
            key={guest.id}
            type="button"
            aria-pressed={speaking === guest.id}
            aria-label={`Hablar con ${guest.name}`}
            onClick={() => {
              sfx('cackle')
              setSpeaking(guest.id)
            }}
          >
            <Portrait who={guest.id} />
          </button>
        ))}
      </Reveal>
      <p className="hw-speech" aria-live="polite">
        {active ? (
          <>
            <strong>{active.name}:</strong> {active.line}
          </>
        ) : (
          'Los otros invitados ya llegaron. Tócalos, a ver qué dicen.'
        )}
      </p>
    </section>
  )
}

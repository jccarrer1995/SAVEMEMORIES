import { useEffect, useState } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { getRemainingText } from '../utils/eventDate.js'

/** Carta al invitado y tiempo que falta, en una sola frase. @param {{ grupoInvitados: string }} props */
export function LetterSection({ grupoInvitados }) {
  const project = useInvitationProject()
  const [remaining, setRemaining] = useState(() => getRemainingText(project.fechaIso))

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemainingText(project.fechaIso)), 30000)
    return () => window.clearInterval(timer)
  }, [project.fechaIso])

  return (
    <section className="dh-section dh-letter">
      <p className="dh-letter-to">{grupoInvitados}:</p>
      {project.cita ? <p className="dh-letter-body">{project.cita}</p> : null}
      {project.novia ? <p className="dh-letter-from">{project.novia}</p> : null}
      <p className="dh-remaining">
        {remaining ? (
          <>
            Faltan <strong>{remaining.main}</strong> y {remaining.rest}.
          </>
        ) : (
          <strong>Es esta noche.</strong>
        )}
      </p>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { getDateParts, getRemainingText } from '../utils/eventDate.js'

/** El día escrito con luces y lo que falta. */
export function DateSection() {
  const project = useInvitationProject()
  const date = getDateParts(project.fechaIso)
  const [remaining, setRemaining] = useState(() => getRemainingText(project.fechaIso))

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemainingText(project.fechaIso)), 30000)
    return () => window.clearInterval(timer)
  }, [project.fechaIso])

  if (!date) return null
  return (
    <section className="nv-scene nv-date" data-shape="texto" data-value={date.day} data-side="-1">
      <div className="nv-copy" data-content>
        <h2 className="nv-title">
          <span className="nv-sr">{date.day} </span>de {date.month}
        </h2>
        <p className="nv-lead">
          {date.weekday}
          {project.recepcion?.hora ? `, desde las ${project.recepcion.hora}` : ''}
        </p>
        {remaining ? <p className="nv-remaining">{remaining}</p> : null}
      </div>
    </section>
  )
}

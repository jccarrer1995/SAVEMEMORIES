import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { getDateParts } from '../utils/eventDate.js'

/** Portada: el árbol encendido y el nombre de la noche. */
export function HeroSection() {
  const project = useInvitationProject()
  const date = getDateParts(project.fechaIso)
  const longest = Math.max(4, ...String(project.novio ?? '').split(/\s+/).map((word) => word.length))

  return (
    <header className="nv-scene nv-hero" data-shape="arbol" data-side="1" data-big="">
      <div className="nv-copy">
        <h1 style={{ '--letters': longest }}>{project.novio}</h1>
        <p className="nv-hero-host">Una invitación de {project.novia}</p>
        <p>{date ? `${date.weekday} ${date.day} de ${date.month}` : project.fechaLabel}</p>
      </div>
    </header>
  )
}

import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { HOUSE } from '../utils/scenes.js'

/** Portada: la casa de noche con una sola ventana encendida. */
export function HeroSection() {
  const project = useInvitationProject()
  const title = project.novio || 'Halloween'
  const longest = Math.max(...title.split(/\s+/).map((word) => word.length), 6)

  return (
    <header className="dh-hero">
      <img
        className="dh-hero-photo"
        src={HOUSE.src}
        srcSet={HOUSE.srcSet}
        sizes="100vw"
        alt="Una mansión de noche con una sola ventana encendida"
        fetchPriority="high"
      />
      <div className="dh-hero-text">
        <h1 style={{ '--letters': longest }}>{title}</h1>
        <p>{project.fechaLabel}</p>
        {project.novia ? <p>{project.novia} te espera.</p> : null}
      </div>
    </header>
  )
}

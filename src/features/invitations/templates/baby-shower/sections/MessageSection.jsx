import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'
import { getBabyPhotos } from '../utils/babyContent.js'

export function MessageSection() {
  const project = useInvitationProject()
  const { hero } = getBabyPhotos(project.fotos)

  if (!project.cita && !hero) return null

  return (
    <section className="bb-section bb-message">
      {hero ? (
        <Reveal className="bb-porthole">
          <img src={hero} alt={`Baby shower de ${project.novio}`} loading="lazy" decoding="async" />
        </Reveal>
      ) : null}
      <Reveal>
        {project.cita ? <p className="bb-quote">{project.cita}</p> : null}
        {project.novia ? <p className="bb-from">Con amor, {project.novia}</p> : null}
      </Reveal>
    </section>
  )
}

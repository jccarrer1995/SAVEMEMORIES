import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'

/** Foto a pantalla completa con las palabras de quien invita. */
export function TableSection() {
  const project = useInvitationProject()
  if (!project.fotos?.hero && !project.cita) return null
  return (
    <section className="nv-table">
      {project.fotos?.hero ? <img src={project.fotos.hero} alt="" loading="lazy" decoding="async" /> : null}
      {project.cita ? <p>{project.cita}</p> : null}
    </section>
  )
}

import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'

/** Vestimenta, intercambio y fotos. */
export function DetailsSection() {
  const project = useInvitationProject()
  const dress = project.dressCode
  const notes = String(project.regalos?.texto ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
  const photos = project.fotos?.galeria ?? []

  return (
    <>
      {dress?.estilo || notes.length > 0 ? (
        <section className="nv-scene" data-shape="esfera" data-side="1">
          <div className="nv-copy" data-content>
            {dress?.estilo ? (
              <>
                <h2 className="nv-title">{dress.estilo}</h2>
                {dress.detalle ? <p className="nv-lead">{dress.detalle}</p> : null}
              </>
            ) : null}
            {notes.length > 0 ? (
              <div className="nv-notes">
                <h3>Intercambio y detalles</h3>
                {notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}
      {photos.length > 0 ? (
        <div className={`nv-photos nv-photos--${Math.min(3, photos.length)}`}>
          {photos.map((src) => (
            <img key={src} src={src} alt="" loading="lazy" decoding="async" />
          ))}
        </div>
      ) : null}
    </>
  )
}

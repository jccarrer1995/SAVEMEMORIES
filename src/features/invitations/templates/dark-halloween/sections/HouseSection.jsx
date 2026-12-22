import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'

/** Dónde es, cómo ir vestido y las condiciones para entrar. */
export function HouseSection() {
  const project = useInvitationProject()
  const venue = project.recepcion
  const dress = project.dressCode
  const rules = (project.regalos?.texto ?? '').split('\n').map((line) => line.trim()).filter(Boolean)
  const photos = [project.fotos?.hero, ...(project.fotos?.galeria ?? [])].filter(Boolean)

  return (
    <>
      {venue?.lugar ? (
        <section className="dh-section dh-venue">
          <h2>{venue.lugar}</h2>
          {venue.direccion ? <p>{venue.direccion}</p> : null}
          <p>{[project.fechaLabel, venue.hora].filter(Boolean).join(', ')}</p>
          <p className="dh-aside">Busca la única ventana encendida.</p>
          {venue.mapsUrl ? (
            <a className="dh-btn" href={venue.mapsUrl} target="_blank" rel="noreferrer">
              Abrir en el mapa
            </a>
          ) : null}
        </section>
      ) : null}

      {dress?.estilo || dress?.detalle || rules.length > 0 ? (
        <section className="dh-section dh-terms">
          {dress?.estilo || dress?.detalle ? (
            <div>
              <h2>{dress.estilo || 'Vestimenta'}</h2>
              {dress.detalle ? <p>{dress.detalle}</p> : null}
            </div>
          ) : null}
          {rules.length > 0 ? (
            <div>
              <h2>Condiciones</h2>
              <ul>
                {rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      {photos.length > 0 ? (
        <section className="dh-section dh-gallery">
          <h2>Los que vinieron antes</h2>
          <div>
            {photos.map((src, index) => (
              <img key={src} src={src} alt={`Foto ${index + 1} de la fiesta`} loading="lazy" decoding="async" />
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}

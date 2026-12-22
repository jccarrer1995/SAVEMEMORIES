import { MapPin } from 'lucide-react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'

/** Lugar en un letrero que cruje y lista de lo que hay que traer. */
export function VenueSection() {
  const project = useInvitationProject()
  const venue = project.recepcion
  const rules = (project.regalos?.texto ?? '').split('\n').map((line) => line.trim()).filter(Boolean)

  return (
    <>
      {venue?.lugar ? (
        <section className="hw-section hw-venue">
          <div className="hw-sign">
            <p>{venue.titulo || 'El lugar'}</p>
            <h2>{venue.lugar}</h2>
            {venue.direccion ? <p>{venue.direccion}</p> : null}
            <p>{[project.fechaLabel, venue.hora].filter(Boolean).join(', ')}</p>
          </div>
          {venue.mapsUrl ? (
            <Reveal>
              <a className="hw-btn" href={venue.mapsUrl} target="_blank" rel="noreferrer">
                <MapPin size={19} aria-hidden="true" />
                Seguir el camino
              </a>
            </Reveal>
          ) : null}
        </section>
      ) : null}

      {rules.length > 0 ? (
        <section className="hw-section hw-rules">
          <Reveal>
            <h2 className="hw-title">Reglas para salir con vida</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul>
              {rules.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </Reveal>
        </section>
      ) : null}
    </>
  )
}

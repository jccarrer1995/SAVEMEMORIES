import { MapPin } from 'lucide-react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'

/** El lugar, señalado por la estrella. */
export function PlaceSection() {
  const project = useInvitationProject()
  const venue = project.recepcion
  if (!venue?.lugar) return null
  return (
    <section className="nv-scene" data-shape="estrella" data-side="-1">
      <div className="nv-copy" data-content>
        <p className="nv-lead">Sigue la estrella hasta</p>
        <h2 className="nv-title">{venue.lugar}</h2>
        {venue.direccion ? <p className="nv-lead">{venue.direccion}</p> : null}
        {venue.mapsUrl ? (
          <a className="nv-btn" href={venue.mapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={19} aria-hidden="true" />
            Cómo llegar
          </a>
        ) : null}
      </div>
    </section>
  )
}

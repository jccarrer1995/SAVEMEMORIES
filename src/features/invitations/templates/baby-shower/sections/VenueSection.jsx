import { CalendarPlus, MapPin } from 'lucide-react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'
import { getCalendarUrl } from '../utils/babyContent.js'

export function VenueSection() {
  const project = useInvitationProject()
  const venue = project.recepcion
  const calendarUrl = getCalendarUrl(project)

  if (!venue?.lugar) return null

  return (
    <section className="bb-section bb-venue">
      <Reveal className="bb-card">
        <p className="bb-tag">{venue.titulo || 'Celebración'}</p>
        <h2 className="bb-venue-place">{venue.lugar}</h2>
        {venue.direccion ? <p className="bb-venue-address">{venue.direccion}</p> : null}
        <p className="bb-venue-when">{[project.fechaLabel, venue.hora].filter(Boolean).join(', ')}</p>
        <div className="bb-actions">
          {venue.mapsUrl ? (
            <a className="bb-btn" href={venue.mapsUrl} target="_blank" rel="noreferrer">
              <MapPin size={18} aria-hidden="true" />
              Cómo llegar
            </a>
          ) : null}
          {calendarUrl ? (
            <a className="bb-btn bb-btn--soft" href={calendarUrl} target="_blank" rel="noreferrer">
              <CalendarPlus size={18} aria-hidden="true" />
              Guardar la fecha
            </a>
          ) : null}
        </div>
      </Reveal>
    </section>
  )
}

import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Figure } from '../components/Figure.jsx'
import { getEventStamp } from '../utils/eventDate.js'
import { cameraFor } from '../utils/scenes.js'

/** Programa contado con las cámaras de seguridad: en cada hora, la figura está más cerca. */
export function CamerasSection() {
  const project = useInvitationProject()
  const items = Array.isArray(project.cronograma) ? project.cronograma : []
  const stamp = getEventStamp(project.fechaIso)
  if (items.length === 0) return null

  return (
    <section className="dh-section dh-cameras">
      <h2>Lo que grabaron las cámaras el año pasado</h2>
      <ol>
        {items.map((item, index) => {
          const camera = cameraFor(index, items.length)
          return (
            <li key={item.id ?? index}>
              <figure>
                <div className={`dh-frame ${camera.figure ? 'has-figure' : ''}`}>
                  <img
                    src={camera.src}
                    srcSet={camera.srcSet}
                    sizes="(min-width: 768px) 60vw, 100vw"
                    alt={camera.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: camera.focus }}
                  />
                  {camera.figure ? (
                    <span className="dh-figure dh-figure--camera">
                      <Figure />
                    </span>
                  ) : null}
                  <span className="dh-frame-name">{camera.name}</span>
                  <span className="dh-frame-time">{[stamp, item.hora].filter(Boolean).join('  ')}</span>
                </div>
                <figcaption>
                  {item.hora ? <span>{item.hora}</span> : null}
                  <strong>{item.label}</strong>
                </figcaption>
              </figure>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

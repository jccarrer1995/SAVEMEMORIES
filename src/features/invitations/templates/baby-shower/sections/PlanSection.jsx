import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'
import { CloudBank, Garment } from '../components/Illustrations.jsx'

/** "BIENVENIDA" → "Bienvenida" (los proyectos antiguos guardan mayúsculas). @param {string} label */
function toSentence(label) {
  if (!label || label !== label.toUpperCase()) return label
  return label.charAt(0) + label.slice(1).toLowerCase()
}

/** Programa colgado en un tendedero de ropita. */
export function PlanSection() {
  const project = useInvitationProject()
  const items = Array.isArray(project.cronograma) ? project.cronograma : []
  if (items.length === 0) return null

  return (
    <section className="bb-section bb-plan">
      <CloudBank className="bb-top-clouds" color="#fff8ea" variant={1} />
      <Reveal>
        <h2 className="bb-title">El plan del día</h2>
      </Reveal>
      <Reveal delay={0.1}>
        {/* tabIndex: la lista se desplaza en horizontal y debe poder recorrerse con teclado */}
        <ol className="bb-line" tabIndex={0} aria-label="Programa de la celebración">
          {items.map((item, index) => (
            <li key={item.id ?? index}>
              <svg className="bb-rope" viewBox="0 0 150 30" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 3Q75 40 150 3" fill="none" stroke="#a87443" strokeWidth="2.5" />
              </svg>
              <div className="bb-hang" style={{ animationDelay: `${index * -0.8}s` }}>
                <Garment index={index} />
                {item.hora ? <span className="bb-hang-time">{item.hora.replace(/\s*hrs\.?$/i, '')}</span> : null}
              </div>
              <p>{toSentence(item.label)}</p>
            </li>
          ))}
        </ol>
      </Reveal>
      <CloudBank className="bb-bottom-clouds" color="#fff8ea" />
    </section>
  )
}

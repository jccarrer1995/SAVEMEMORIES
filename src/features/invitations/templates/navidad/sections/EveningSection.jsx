import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'

/** Programa de la noche, junto a la copa de luces. */
export function EveningSection() {
  const project = useInvitationProject()
  const items = Array.isArray(project.cronograma) ? project.cronograma : []
  if (items.length === 0) return null
  return (
    <section className="nv-scene" data-shape="copa" data-side="1">
      <div className="nv-copy" data-content>
        <h2 className="nv-title">Así será la noche</h2>
        <ol className="nv-evening">
          {items.map((item, index) => (
            <li key={item.id ?? index}>
              {item.hora ? <span>{item.hora}</span> : null}
              <strong>{item.label}</strong>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'
import { Star } from '../components/Illustrations.jsx'

export function FamilySection() {
  const project = useInvitationProject()
  const groups = [
    { label: 'Familia materna', names: project.padres?.novio },
    { label: 'Familia paterna', names: project.padres?.novia },
  ].filter((group) => Array.isArray(group.names) && group.names.length > 0)

  if (groups.length === 0) return null

  return (
    <section className="bb-section bb-family">
      <Reveal>
        <Star className="bb-family-star" />
        <h2 className="bb-title">Ya esperan a {project.novio}</h2>
      </Reveal>
      <Reveal delay={0.1} className="bb-family-grid">
        {groups.map((group) => (
          <div key={group.label}>
            <h3>{group.label}</h3>
            {group.names.map((name) => (
              <p key={name}>{name}</p>
            ))}
          </div>
        ))}
      </Reveal>
    </section>
  )
}

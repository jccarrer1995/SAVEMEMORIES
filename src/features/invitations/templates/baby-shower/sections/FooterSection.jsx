import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal, StarField } from '../components/Effects.jsx'
import { CloudBank, SleepingMoon } from '../components/Illustrations.jsx'

export function FooterSection() {
  const project = useInvitationProject()

  return (
    <footer className="bb-section bb-footer">
      <CloudBank className="bb-top-clouds" color="#8d8fbb" variant={1} />
      <StarField count={34} />
      <Reveal>
        <SleepingMoon className="bb-moon bb-moon--footer" />
        <p className="bb-footer-title">{project.novio} ya sueña con conocerte</p>
        <p className="bb-footer-credit">Invitación digital de SAVEMEMORIES</p>
      </Reveal>
    </footer>
  )
}

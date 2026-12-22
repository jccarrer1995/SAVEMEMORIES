import { CamerasSection } from './sections/CamerasSection.jsx'
import { HeroSection } from './sections/HeroSection.jsx'
import { HouseSection } from './sections/HouseSection.jsx'
import { LetterSection } from './sections/LetterSection.jsx'
import { LightsOutSection } from './sections/LightsOutSection.jsx'
import { RsvpSection } from './sections/RsvpSection.jsx'

/** @param {{ grupoInvitados: string, cupos: number, linkCode?: string, mesa?: string }} props */
export function DarkHalloweenLanding({ grupoInvitados, cupos, linkCode, mesa }) {
  return (
    <main className="dh-page">
      <HeroSection />
      <LetterSection grupoInvitados={grupoInvitados} />
      <CamerasSection />
      <HouseSection />
      <RsvpSection grupoInvitados={grupoInvitados} cupos={cupos} linkCode={linkCode} mesa={mesa} />
      <LightsOutSection />
    </main>
  )
}

import { CountdownSection } from './sections/CountdownSection.jsx'
import { DetailsSection } from './sections/DetailsSection.jsx'
import { FamilySection } from './sections/FamilySection.jsx'
import { FooterSection } from './sections/FooterSection.jsx'
import { GallerySection } from './sections/GallerySection.jsx'
import { HeroSection } from './sections/HeroSection.jsx'
import { MessageSection } from './sections/MessageSection.jsx'
import { PlanSection } from './sections/PlanSection.jsx'
import { PopSection } from './sections/PopSection.jsx'
import { RsvpSection } from './sections/RsvpSection.jsx'
import { VenueSection } from './sections/VenueSection.jsx'

/**
 * El recorrido va del amanecer a la noche: abre con la luna y cierra con ella.
 * @param {{ grupoInvitados: string, cupos: number, linkCode?: string, mesa?: string }} props
 */
export function BabyShowerLanding({ grupoInvitados, cupos, linkCode, mesa }) {
  return (
    <main>
      <HeroSection />
      <MessageSection />
      <CountdownSection />
      <PopSection />
      <VenueSection />
      <PlanSection />
      <GallerySection />
      <DetailsSection />
      <FamilySection />
      <RsvpSection grupoInvitados={grupoInvitados} cupos={cupos} linkCode={linkCode} mesa={mesa} />
      <FooterSection />
    </main>
  )
}

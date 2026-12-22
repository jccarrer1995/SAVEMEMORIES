import { useState } from 'react'
import { CauldronSection } from './sections/CauldronSection.jsx'
import { CountdownSection } from './sections/CountdownSection.jsx'
import { DarkRoomSection } from './sections/DarkRoomSection.jsx'
import { FooterSection } from './sections/FooterSection.jsx'
import { GallerySection } from './sections/GallerySection.jsx'
import { HeroSection } from './sections/HeroSection.jsx'
import { PortraitsSection } from './sections/PortraitsSection.jsx'
import { ProgramSection } from './sections/ProgramSection.jsx'
import { RsvpSection } from './sections/RsvpSection.jsx'
import { VenueSection } from './sections/VenueSection.jsx'

/**
 * Recorrido por la casa: pasillo, cementerio, cuarto oscuro, cocina y pacto final.
 * @param {{ grupoInvitados: string, cupos: number, linkCode?: string, mesa?: string }} props
 */
export function HalloweenLanding({ grupoInvitados, cupos, linkCode, mesa }) {
  const [costume, setCostume] = useState('')

  return (
    <main>
      <HeroSection />
      <PortraitsSection />
      <CountdownSection />
      <DarkRoomSection />
      <CauldronSection costume={costume} onChoose={setCostume} />
      <ProgramSection />
      <VenueSection />
      <GallerySection />
      <RsvpSection
        grupoInvitados={grupoInvitados}
        cupos={cupos}
        linkCode={linkCode}
        mesa={mesa}
        costume={costume}
        onCostumeChange={setCostume}
      />
      <FooterSection />
    </main>
  )
}

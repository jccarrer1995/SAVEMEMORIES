import { useRef } from 'react'
import { useLightDirector } from './lights/useLightDirector.js'
import { DateSection } from './sections/DateSection.jsx'
import { DetailsSection } from './sections/DetailsSection.jsx'
import { EveningSection } from './sections/EveningSection.jsx'
import { HeroSection } from './sections/HeroSection.jsx'
import { PlaceSection } from './sections/PlaceSection.jsx'
import { RsvpSection } from './sections/RsvpSection.jsx'
import { TableSection } from './sections/TableSection.jsx'
import { useNight } from './utils/nightContext.js'

/** @param {{ grupoInvitados: string, cupos: number, linkCode?: string, mesa?: string }} props */
export function NavidadLanding({ grupoInvitados, cupos, linkCode, mesa }) {
  const { scene } = useNight()
  const rootRef = useRef(/** @type {HTMLElement | null} */ (null))
  const dragRef = useRef(/** @type {null | number} */ (null))
  useLightDirector(scene, rootRef)

  return (
    <main
      ref={rootRef}
      className="nv-main"
      onPointerDown={(event) => {
        dragRef.current = event.clientX
      }}
      onPointerMove={(event) => {
        if (dragRef.current === null || event.buttons === 0) return
        scene.current?.push((event.clientX - dragRef.current) * 0.018)
        dragRef.current = event.clientX
      }}
      onPointerUp={() => {
        dragRef.current = null
      }}
    >
      <HeroSection />
      <DateSection />
      <TableSection />
      <EveningSection />
      <PlaceSection />
      <DetailsSection />
      <RsvpSection grupoInvitados={grupoInvitados} cupos={cupos} linkCode={linkCode} mesa={mesa} />
      <footer className="nv-footer">Invitación digital de SAVEMEMORIES</footer>
    </main>
  )
}

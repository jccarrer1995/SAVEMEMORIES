import { useEffect, useRef, useState } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { Reveal } from '../components/Effects.jsx'
import { Cobweb, Ghost, Spider } from '../components/Illustrations.jsx'
import { getPartyDateParts } from '../utils/partyDate.js'
import { useSfx } from '../utils/soundContext.js'

const FIND_RADIUS = 78

/** Cuarto a oscuras: el dedo o el mouse es la linterna que descubre las pistas. */
export function DarkRoomSection() {
  const project = useInvitationProject()
  const sfx = useSfx()
  const roomRef = useRef(/** @type {HTMLDivElement | null} */ (null))
  const clueRefs = useRef(/** @type {Record<string, HTMLElement | null>} */ ({}))
  const foundRef = useRef(new Set())
  const [found, setFound] = useState(/** @type {string[]} */ ([]))
  const [searching, setSearching] = useState(false)
  const date = getPartyDateParts(project.fechaIso)

  const clues = [
    { id: 'dia', label: 'El día', value: date ? `${date.day} de ${date.month}` : project.fechaLabel },
    { id: 'hora', label: 'La hora', value: project.recepcion?.hora },
    { id: 'lugar', label: 'El lugar', value: project.recepcion?.lugar },
  ].filter((clue) => clue.value)

  // Mientras nadie la toma, la linterna se pasea sola para invitar a jugar.
  useEffect(() => {
    if (searching) return undefined
    const room = roomRef.current
    let step = 0
    const timer = window.setInterval(() => {
      step += 1
      room?.style.setProperty('--beam-x', `${50 + Math.sin(step / 2) * 26}%`)
      room?.style.setProperty('--beam-y', `${50 + Math.cos(step / 3) * 14}%`)
    }, 900)
    return () => window.clearInterval(timer)
  }, [searching])

  function reveal(id) {
    if (foundRef.current.has(id)) return
    foundRef.current.add(id)
    sfx('found')
    setFound([...foundRef.current])
  }

  function aim(event) {
    const room = roomRef.current
    if (!room) return
    const rect = room.getBoundingClientRect()
    room.style.setProperty('--beam-x', `${event.clientX - rect.left}px`)
    room.style.setProperty('--beam-y', `${event.clientY - rect.top}px`)
    if (!searching) setSearching(true)
    clues.forEach(({ id }) => {
      const box = clueRefs.current[id]?.getBoundingClientRect()
      if (!box) return
      const distance = Math.hypot(event.clientX - (box.left + box.width / 2), event.clientY - (box.top + box.height / 2))
      if (distance < FIND_RADIUS) reveal(id)
    })
  }

  if (clues.length === 0) return null
  const done = found.length === clues.length

  return (
    <section className="hw-section hw-dark">
      <Reveal>
        <h2 className="hw-title">¡Se fue la luz!</h2>
        <p className="hw-lead" aria-live="polite">
          {done
            ? 'Encontraste todo. Ya no tienes excusa para faltar.'
            : `Pasa la linterna por el cuarto. Pistas encontradas: ${found.length} de ${clues.length}.`}
        </p>
      </Reveal>
      <div
        ref={roomRef}
        className={`hw-room ${searching ? 'is-searching' : ''} ${done ? 'is-done' : ''}`}
        onPointerMove={aim}
        onPointerDown={aim}
      >
        <div className="hw-room-wall" aria-hidden="true">
          <Cobweb />
          <Spider className="hw-room-spider" />
          <Ghost className="hw-room-ghost" />
          <span className="hw-room-scrawl">detrás de ti</span>
        </div>
        <div className="hw-room-shade" aria-hidden="true" />
        {clues.map((clue) => (
          <button
            key={clue.id}
            ref={(node) => {
              clueRefs.current[clue.id] = node
            }}
            type="button"
            className={`hw-clue hw-clue--${clue.id} ${found.includes(clue.id) ? 'is-found' : ''}`}
            onFocus={(event) => event.target.matches(':focus-visible') && reveal(clue.id)}
            onClick={() => reveal(clue.id)}
          >
            <span>{clue.label}</span>
            <strong>{clue.value}</strong>
          </button>
        ))}
      </div>
    </section>
  )
}

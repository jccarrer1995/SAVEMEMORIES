import { useEffect, useRef, useState } from 'react'
import { Corridor } from '../components/Corridor.jsx'
import { useSfx } from '../utils/soundContext.js'

const DARK_MS = 6500

/** Cierre: al apagar la luz, el pasillo reaparece muy despacio y ya no está al fondo. */
export function LightsOutSection() {
  const sfx = useSfx()
  const [dark, setDark] = useState(false)
  const timerRef = useRef(0)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function lightsOut() {
    sfx('breath')
    setDark(true)
    timerRef.current = window.setTimeout(() => setDark(false), DARK_MS)
  }

  return (
    <footer className="dh-section dh-end">
      <button type="button" className="dh-btn dh-btn--quiet" onClick={lightsOut} disabled={dark}>
        Apagar la luz al salir
      </button>
      <p>Invitación digital de SAVEMEMORIES</p>
      {dark ? (
        <div className="dh-lightsout" onClick={() => setDark(false)}>
          <Corridor distance="near" />
        </div>
      ) : null}
    </footer>
  )
}

import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { FACE } from '../utils/scenes.js'
import { useSfx } from '../utils/soundContext.js'
import { Corridor } from './Corridor.jsx'

const HOLD_MS = 3600
const DARK_MS = 1700
const FACE_MS = 750
const AFTER_MS = 1100

/**
 * Apertura: a oscuras. Al mantener presionado se enciende un fósforo y se ve
 * el pasillo; cuando se consume, hay algo mucho más cerca. "Entrar sin luz" evita el susto.
 * @param {{ grupoInvitados: string, onOpen: () => void }} props
 */
export function MatchIntro({ grupoInvitados, onOpen }) {
  const sfx = useSfx()
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState(/** @type {'idle' | 'lit' | 'dark' | 'face' | 'after'} */ ('idle'))
  const [released, setReleased] = useState(false)
  const rootRef = useRef(/** @type {HTMLDivElement | null} */ (null))
  const timersRef = useRef(/** @type {number[]} */ ([]))

  function clearTimers() {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => clearTimers, [])

  function burnOut() {
    setPhase('dark')
    sfx('breath')
    const steps = reduced
      ? [[onOpen, DARK_MS]]
      : [
          [
            () => {
              setPhase('face')
              sfx('scare')
            },
            DARK_MS,
          ],
          [() => setPhase('after'), DARK_MS + FACE_MS],
          [onOpen, DARK_MS + FACE_MS + AFTER_MS],
        ]
    timersRef.current = steps.map(([step, ms]) => window.setTimeout(step, ms))
  }

  function light(event) {
    if (phase !== 'idle') return
    if (event.type === 'pointerdown') {
      event.currentTarget.setPointerCapture?.(event.pointerId)
      rootRef.current?.style.setProperty('--match-x', `${event.clientX}px`)
      rootRef.current?.style.setProperty('--match-y', `${event.clientY}px`)
    }
    setPhase('lit')
    sfx('match')
    timersRef.current = [window.setTimeout(burnOut, HOLD_MS)]
  }

  function release() {
    if (phase !== 'lit') return
    clearTimers()
    setPhase('idle')
    setReleased(true)
  }

  function onKey(event) {
    if (event.key !== ' ' && event.key !== 'Enter') return
    event.preventDefault()
    if (event.type === 'keydown' && !event.repeat) light(event)
    if (event.type === 'keyup') release()
  }

  return (
    <div ref={rootRef} className={`dh-intro is-${phase}`}>
      <Corridor distance="far" />
      <span className="dh-matchlight" aria-hidden="true" />
      <img className="dh-face" src={FACE.src} srcSet={FACE.srcSet} sizes="100vw" alt="" />

      <button
        type="button"
        className="dh-hold"
        aria-label="Mantén presionado para encender un fósforo"
        onPointerDown={light}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={onKey}
        onKeyUp={onKey}
        onContextMenu={(event) => event.preventDefault()}
      >
        <span className="dh-intro-guest">{grupoInvitados}</span>
        <span className="dh-intro-hint">
          {phase === 'lit'
            ? 'No lo sueltes.'
            : released
              ? 'Se apagó. Mantén presionado.'
              : 'Está oscuro. Mantén presionado para encender un fósforo.'}
        </span>
      </button>

      {phase === 'idle' ? (
        <button type="button" className="dh-skip" onClick={onOpen}>
          Entrar sin luz
        </button>
      ) : null}
    </div>
  )
}

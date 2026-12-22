import { useCallback, useEffect, useRef, useState } from 'react'
import { useNight } from '../utils/nightContext.js'

const HOLD_SECONDS = 2.6
const LEAVE_MS = 1500

/**
 * Apertura: mantener presionado reúne las luces hasta formar el árbol.
 * @param {{ grupoInvitados: string, onLit: () => void, onOpen: () => void }} props
 */
export function LightIntro({ grupoInvitados, onLit, onOpen }) {
  const { scene, unlock, shimmer } = useNight()
  const [stage, setStage] = useState(/** @type {'espera' | 'enciende' | 'lista'} */ ('espera'))
  const holdingRef = useRef(false)
  const doneRef = useRef(false)
  const timerRef = useRef(0)

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    onLit()
    setStage('lista')
    timerRef.current = window.setTimeout(onOpen, LEAVE_MS)
  }, [onLit, onOpen])

  useEffect(() => {
    let frame = 0
    let last = performance.now()
    let progress = 0
    let nextBell = 0
    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      progress = Math.min(1, Math.max(0, progress + (holdingRef.current ? dt / HOLD_SECONDS : -dt / 1.4)))
      if (!doneRef.current) {
        scene.current?.setGather(progress)
        if (holdingRef.current && now > nextBell) {
          shimmer(progress)
          nextBell = now + 230 - progress * 130
        }
        if (progress >= 1) finish()
      }
      frame = window.requestAnimationFrame(tick)
    }
    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [scene, shimmer, finish])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  // En reposo las luces bajan para que se lea el texto.
  useEffect(() => {
    scene.current?.frameTo({ light: stage === 'espera' ? 0.5 : 1 })
  }, [scene, stage])

  function hold() {
    if (doneRef.current) return
    unlock()
    holdingRef.current = true
    setStage('enciende')
  }
  function release() {
    holdingRef.current = false
    if (!doneRef.current) setStage('espera')
  }

  return (
    <div className={`nv-intro is-${stage}`}>
      <button
        type="button"
        className="nv-intro-touch"
        aria-label="Mantén presionado para encender la Navidad"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          hold()
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onContextMenu={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) hold()
        }}
        onKeyUp={release}
        onBlur={release}
      >
        <span className="nv-intro-text">
          <span className="nv-intro-name">{grupoInvitados}</span>
          <span className="nv-intro-line">esta noche falta tu luz</span>
        </span>
        <span className="nv-intro-hint">{stage === 'enciende' ? 'No sueltes' : 'Mantén presionado para encenderla'}</span>
      </button>
      <button type="button" className="nv-link nv-intro-skip" onClick={finish}>
        Entrar directamente
      </button>
    </div>
  )
}

import { useCallback, useEffect, useRef, useState } from 'react'
import { createScore, PART_SECONDS } from './score.js'

/**
 * Efectos siempre generados; la música es la del proyecto o, si no hay, la pieza generada.
 * @param {string | undefined} musicaSrc
 */
export function useSoundtrack(musicaSrc) {
  const audioRef = useRef(/** @type {HTMLAudioElement | null} */ (null))
  const engineRef = useRef(/** @type {{ ctx: AudioContext, score: ReturnType<typeof createScore> } | null} */ (null))
  const timerRef = useRef(0)
  const partRef = useRef({ index: 0, at: 0 })
  const startedRef = useRef(false)
  const soundOnRef = useRef(true)
  const [soundOn, setSoundOn] = useState(true)

  const engine = useCallback(() => {
    if (!engineRef.current) {
      const Ctor = window.AudioContext ?? window.webkitAudioContext
      if (!Ctor) return null
      const ctx = new Ctor()
      engineRef.current = { ctx, score: createScore(ctx) }
    }
    void engineRef.current.ctx.resume()
    return engineRef.current
  }, [])

  const startMusic = useCallback(() => {
    startedRef.current = true
    if (!soundOnRef.current) return
    if (musicaSrc) {
      void audioRef.current?.play().catch(() => {})
      return
    }
    const current = engine()
    if (!current || timerRef.current) return
    const { ctx, score } = current
    if (partRef.current.at < ctx.currentTime) partRef.current.at = ctx.currentTime + 0.1
    function fill() {
      while (partRef.current.at < ctx.currentTime + 3) {
        score.schedulePart(partRef.current.index, partRef.current.at)
        partRef.current = { index: partRef.current.index + 1, at: partRef.current.at + PART_SECONDS }
      }
    }
    fill()
    timerRef.current = window.setInterval(fill, 1000)
  }, [engine, musicaSrc])

  const silence = useCallback(() => {
    audioRef.current?.pause()
    window.clearInterval(timerRef.current)
    timerRef.current = 0
    void engineRef.current?.ctx.suspend()
  }, [])

  const sfx = useCallback(
    (name) => {
      if (soundOnRef.current) engine()?.score.play(name)
    },
    [engine],
  )

  const toggleSound = useCallback(() => {
    const next = !soundOnRef.current
    soundOnRef.current = next
    setSoundOn(next)
    if (!next) silence()
    else if (startedRef.current) startMusic()
  }, [silence, startMusic])

  useEffect(() => {
    function onVisibility() {
      if (document.hidden) silence()
      else if (startedRef.current) startMusic()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.clearInterval(timerRef.current)
      timerRef.current = 0
      void engineRef.current?.ctx.close()
      engineRef.current = null
      partRef.current = { index: 0, at: 0 }
    }
  }, [silence, startMusic])

  return { audioRef, soundOn, toggleSound, startMusic, sfx }
}

import { useCallback, useEffect, useRef, useState } from 'react'
import { BAR_SECONDS, createScore } from './score.js'

/**
 * Destellos generados y música: la del proyecto o, si no hay, el piano incluido.
 * @param {string | undefined} musicaSrc
 */
export function useNightSound(musicaSrc) {
  const audioRef = useRef(/** @type {HTMLAudioElement | null} */ (null))
  const engineRef = useRef(/** @type {{ ctx: AudioContext, score: ReturnType<typeof createScore> } | null} */ (null))
  const timerRef = useRef(0)
  const barRef = useRef({ index: 0, at: 0 })
  const startedRef = useRef(false)
  const soundOnRef = useRef(true)
  const [soundOn, setSoundOn] = useState(true)

  /** Hay que llamarla dentro de un toque: así el navegador permite el sonido. */
  const unlock = useCallback(() => {
    if (!soundOnRef.current) return null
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
    const engine = unlock()
    if (!engine || timerRef.current) return
    const { ctx, score } = engine
    function fill() {
      if (barRef.current.at < ctx.currentTime) barRef.current.at = ctx.currentTime + 0.15
      while (barRef.current.at < ctx.currentTime + 3) {
        score.scheduleBar(barRef.current.index, barRef.current.at)
        barRef.current = { index: barRef.current.index + 1, at: barRef.current.at + BAR_SECONDS }
      }
    }
    if (barRef.current.index === 0) barRef.current.at = ctx.currentTime + 1.6
    fill()
    timerRef.current = window.setInterval(fill, 700)
  }, [musicaSrc, unlock])

  const silence = useCallback(() => {
    audioRef.current?.pause()
    window.clearInterval(timerRef.current)
    timerRef.current = 0
    void engineRef.current?.ctx.suspend()
  }, [])

  const shimmer = useCallback((progress) => unlock()?.score.shimmer(progress), [unlock])
  const chime = useCallback(() => unlock()?.score.chime(), [unlock])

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
    // En iPhone el permiso llega al soltar el dedo, no al presionar.
    function onRelease() {
      if (startedRef.current) startMusic()
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pointerup', onRelease)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointerup', onRelease)
      window.clearInterval(timerRef.current)
      timerRef.current = 0
      void engineRef.current?.ctx.close()
      engineRef.current = null
      barRef.current = { index: 0, at: 0 }
    }
  }, [silence, startMusic])

  return { audioRef, soundOn, toggleSound, unlock, startMusic, shimmer, chime }
}

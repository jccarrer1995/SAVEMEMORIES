import { useEffect } from 'react'

/**
 * Publica hacia dónde "miran" los ojos en --look-x / --look-y (de -1 a 1).
 * Siguen al puntero; si nadie lo mueve, miran al azar.
 * @param {import('react').RefObject<HTMLElement | null>} ref
 */
export function useLook(ref) {
  useEffect(() => {
    let lastMove = 0

    function look(x, y) {
      ref.current?.style.setProperty('--look-x', x.toFixed(2))
      ref.current?.style.setProperty('--look-y', y.toFixed(2))
    }

    function onPointer(event) {
      lastMove = Date.now()
      look((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1)
    }

    const idle = window.setInterval(() => {
      if (Date.now() - lastMove < 2500) return
      look(Math.random() * 2 - 1, Math.random() * 1.4 - 0.7)
    }, 1900)

    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('pointerdown', onPointer, { passive: true })
    return () => {
      window.clearInterval(idle)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [ref])
}

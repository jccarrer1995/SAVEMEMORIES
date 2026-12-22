import { useEffect } from 'react'

/** Dónde va la figura: arriba en el teléfono, a un lado en pantallas anchas. */
function framing(side, big) {
  const aspect = window.innerWidth / window.innerHeight
  if (aspect < 1) return { x: 0, y: big ? 0.27 : 0.36, scale: Math.min(big ? 0.62 : 0.46, aspect * (big ? 1.16 : 0.86)) }
  return { x: side * Math.min(0.46, aspect * 0.26), y: -0.02, scale: 0.74 }
}

/**
 * Cambia la figura de luces según la sección visible y las atenúa cuando el texto pasa por encima.
 * Cada sección declara data-shape, data-side y data-value; su texto lleva data-content.
 * @param {{ current: ReturnType<typeof import('./scene.js').createLightScene> }} sceneRef
 * @param {{ current: HTMLElement | null }} rootRef
 */
export function useLightDirector(sceneRef, rootRef) {
  useEffect(() => {
    let current = ''
    let pending = 0

    function update() {
      pending = 0
      const scene = sceneRef.current
      const middle = window.innerHeight * (window.innerWidth < window.innerHeight ? 0.55 : 0.75)
      const section = [...(rootRef.current?.querySelectorAll('[data-shape]') ?? [])].findLast(
        (item) => item.getBoundingClientRect().top < middle,
      )
      if (!scene || !(section instanceof HTMLElement)) return
      const { shape = 'arbol', value = '', side = '1', big } = section.dataset
      const key = `${shape}:${value}`
      if (key !== current) {
        current = key
        scene.setShape(shape, value)
      }
      const place = framing(Number(side), big !== undefined)
      const content = section.querySelector('[data-content]')
      let light = 1
      if (content && window.innerWidth < window.innerHeight) {
        const top = content.getBoundingClientRect().top / window.innerHeight
        light = Math.min(1, Math.max(0.2, (top - 0.12) / 0.32))
      }
      scene.frameTo({ ...place, light })
    }
    function request() {
      if (!pending) pending = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      window.cancelAnimationFrame(pending)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [sceneRef, rootRef])
}

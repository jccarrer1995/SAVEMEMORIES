import { createContext, useContext } from 'react'

/** Escena de luces y sonido, compartidos por la apertura y las secciones. */
export const NightContext = createContext({
  scene: /** @type {{ current: ReturnType<typeof import('../lights/scene.js').createLightScene> }} */ ({ current: null }),
  unlock: () => {},
  shimmer: /** @type {(progress: number) => void} */ (() => {}),
  chime: () => {},
})

export function useNight() {
  return useContext(NightContext)
}

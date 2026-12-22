import { createContext, useContext } from 'react'

/** Función para lanzar un efecto de sonido; no hace nada si el invitado silenció la invitación. */
export const SoundContext = createContext(/** @type {(name: string) => void} */ (() => {}))

export function useSfx() {
  return useContext(SoundContext)
}

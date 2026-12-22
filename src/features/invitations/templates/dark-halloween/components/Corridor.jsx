import { Figure } from './Figure.jsx'
import { CORRIDOR } from '../utils/scenes.js'

/**
 * El pasillo con alguien al fondo (`far`) o a unos pasos (`near`).
 * @param {{ distance: 'far' | 'near' }} props
 */
export function Corridor({ distance }) {
  return (
    <div className="dh-corridor" aria-hidden="true">
      <img src={CORRIDOR.src} srcSet={CORRIDOR.srcSet} sizes="100vw" alt="" />
      <span className={`dh-figure dh-figure--${distance}`}>
        <Figure />
      </span>
    </div>
  )
}

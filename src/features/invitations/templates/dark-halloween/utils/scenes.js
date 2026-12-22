/** Fotos de Unsplash (licencia libre). @param {string} id @param {number} width */
function unsplash(id, width) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=72`
}

/** @param {string} id @param {number[]} widths */
function scene(id, widths) {
  return {
    src: unsplash(id, widths.at(-1)),
    srcSet: widths.map((width) => `${unsplash(id, width)} ${width}w`).join(', '),
  }
}

export const HOUSE = scene('1647722823818-ab3ba5faddd9', [800, 1400, 2000])
export const CORRIDOR = scene('1605707471580-101f496794fc', [800, 1400, 2000])
export const FACE = scene('1697812378323-64cd954e86d0', [800, 1400])

/** Cámaras de la casa: en cada toma "eso" está más cerca. */
export const CAMERAS = [
  { ...scene('1792508550177-8f094d337b39', [600, 1100]), name: 'Bosque', alt: 'Una figura con velo negro entre los árboles', focus: '56% 50%' },
  { ...CORRIDOR, name: 'Pasillo', alt: 'Alguien de pie en un pasillo a oscuras', focus: '50% 34%', figure: true },
  { ...scene('1504701954957-2010ec3bcec1', [600, 1100]), name: 'Baño', alt: 'Dos manos apoyadas detrás de un vidrio empañado', focus: '50% 50%' },
  { ...scene('1698079996296-fafe75951b0b', [600, 1100]), name: 'Puerta', alt: 'Un rostro pálido asomado en la puerta', focus: '50% 45%' },
]

/**
 * Reparte las cámaras entre los momentos del programa; el último siempre es la puerta.
 * @param {number} index @param {number} total
 */
export function cameraFor(index, total) {
  if (total <= 1) return CAMERAS.at(-1)
  return CAMERAS[Math.round((index * (CAMERAS.length - 1)) / (total - 1))]
}

import { createDefaultBabyShowerContent, buildBabyShowerProjectConfig } from '../../../../admin/data/defaultBabyShowerContent.js'

/**
 * Foto de Unsplash (licencia libre). `params` define el recorte y el tamaño.
 * @param {string} id
 * @param {string} params
 */
function unsplash(id, params) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&${params}`
}

const PINK_CAKE = '1768776182433-eff58e44d66d'
const BEAR_CAKE = '1760172551485-cea07abc5634'

const content = {
  ...createDefaultBabyShowerContent(),
  fechaLabel: 'Domingo 18 de abril, 2027',
  fechaIso: '2027-04-18T15:00:00-05:00',
  fotos: {
    // Solo el osito: más abajo el pastel lleva escrito otro nombre.
    hero: unsplash(BEAR_CAKE, 'rect=1040,0,2140,4630&w=1000'),
    galeria: [
      unsplash(PINK_CAKE, 'rect=600,1000,3020,3775&w=800&h=1000'),
      unsplash(BEAR_CAKE, 'rect=900,150,3520,4400&w=800&h=1000'),
    ],
  },
}

export const demoBabyShowerProject = buildBabyShowerProjectConfig(
  'demo-baby-shower',
  'Baby Shower · Emma',
  content,
)

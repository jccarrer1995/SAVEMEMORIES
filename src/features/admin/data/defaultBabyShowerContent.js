import { publicUrl } from '../../invitations/core/utils/publicUrl.js'

export function createDefaultBabyShowerContent() {
  return {
    novio: 'Emma',
    novia: 'Ana',
    iniciales: 'E',
    fechaLabel: 'Domingo 18 de abril, 2027',
    fechaIso: '2027-04-18T15:00:00-05:00',
    cita: 'Un nuevo milagro está por llegar y queremos compartir esta alegría contigo.',
    padres: {
      novio: ['María González', 'Carlos González'],
      novia: ['Patricia Ruiz', 'Jorge Ruiz'],
    },
    recepcion: {
      titulo: 'Celebración',
      hora: '3:00pm',
      lugar: 'Salón Jardines del Valle',
      direccion: 'Av. Principal 123, Quito',
      mapsUrl: 'https://maps.google.com',
    },
    cronograma: [
      { id: 'bienvenida', hora: '15:00', label: 'Bienvenida', icon: 'people' },
      { id: 'juegos', hora: '16:00', label: 'Juegos', icon: 'glasses' },
      { id: 'regalos', hora: '17:00', label: 'Regalos', icon: 'gift' },
      { id: 'pastel', hora: '18:00', label: 'Pastel', icon: 'cake' },
    ],
    regalos: {
      texto:
        'Tu cariño es nuestro mayor regalo.\nSi deseas obsequiar algo, agradecemos sobres o pañales talla M.',
    },
    dressCode: {
      estilo: 'Tonos pasteles',
      detalle: 'Rosa · Menta · Lavanda · Amarillo suave',
    },
    noNinos: 'Niños bienvenidos. Contamos con rincón de diversión para los pequeños.',
    invitadosPorDefecto: {
      nombre: 'Invitado demo',
      cupos: 2,
    },
    // Opcionales: sin fotos la plantilla se muestra solo con sus ilustraciones.
    fotos: { hero: '', galeria: [] },
    musicaSrc: publicUrl('/baby-shower/baby-shower.mp3'),
  }
}

/** @param {string} slug @param {string} title @param {ReturnType<typeof createDefaultBabyShowerContent>} content */
export function buildBabyShowerProjectConfig(slug, title, content) {
  return {
    id: slug,
    templateId: 'babyshower',
    title,
    ...content,
  }
}

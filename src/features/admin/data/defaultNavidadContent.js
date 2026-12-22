export const NAVIDAD_TEMPLATE_ID = 'navidad'

const photo = (id, width) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=78`

/**
 * Cena de Navidad para adultos. `novio` es el nombre de la noche y `novia` quien invita.
 * Sin música: el piano viene generado con la plantilla. Fotos de Unsplash (licencia libre).
 */
export function createDefaultNavidadContent() {
  return {
    novio: 'Noche de luz',
    novia: 'Elena y Tomás',
    iniciales: 'NL',
    fechaLabel: 'Sábado 18 de diciembre de 2027',
    fechaIso: '2027-12-18T20:00:00-05:00',
    cita: 'Este año no queremos regalos. Queremos una mesa larga, y a ti en ella.',
    padres: { novio: [], novia: [] },
    recepcion: {
      titulo: 'La cena',
      hora: '8:00 pm',
      lugar: 'Casa Montalvo',
      direccion: 'Calle Francisco Salazar y Tamayo, Quito',
      mapsUrl: 'https://maps.google.com',
    },
    cronograma: [
      { id: 'momento-1', hora: '20:00', label: 'Champaña de bienvenida', icon: 'glasses' },
      { id: 'momento-2', hora: '21:00', label: 'Cena a la luz de las velas', icon: 'dinner' },
      { id: 'momento-3', hora: '22:30', label: 'Intercambio de libros', icon: 'people' },
      { id: 'momento-4', hora: '23:00', label: 'Jazz en vivo y pista abierta', icon: 'music' },
      { id: 'momento-5', hora: '00:00', label: 'El brindis', icon: 'glasses' },
    ],
    regalos: { texto: 'Trae un libro que te haya marcado, envuelto y sin firmar.\nTe irás a casa con el de alguien más.' },
    dressCode: {
      estilo: 'De gala',
      detalle: 'Negro, verde profundo o un toque de dorado.',
      mujeres: '',
      mujeresEvitar: '',
      hombres: '',
      hombresEvitar: '',
    },
    noNinos: '',
    invitadosPorDefecto: { nombre: 'Valentina', cupos: 2 },
    fotos: {
      hero: photo('1608538242779-113f7b19baa1', 1600),
      galeria: [
        photo('1735324475925-10c4a2c6bf10', 800),
        photo('1511229577011-6b24bfc30871', 800),
        photo('1639681228725-a1eaa36dc02d', 800),
      ],
    },
    musicaSrc: '',
  }
}

/** @param {string} slug @param {string} title @param {ReturnType<typeof createDefaultNavidadContent>} content */
export function buildNavidadProjectConfig(slug, title, content) {
  return {
    id: slug,
    templateId: NAVIDAD_TEMPLATE_ID,
    title,
    ...content,
  }
}

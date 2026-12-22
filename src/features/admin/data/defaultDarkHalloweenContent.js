export const DARK_HALLOWEEN_TEMPLATE_ID = 'dark-halloween'

/**
 * Halloween para adultos. `novio` es el nombre de la fiesta y `novia` quien invita.
 * Sin fotos ni música: las escenas y la música sombría vienen con la plantilla.
 */
export function createDefaultDarkHalloweenContent() {
  return {
    novio: 'Vigilia',
    novia: 'Elena Montúfar',
    iniciales: 'V',
    fechaLabel: 'Sábado 30 de octubre de 2027',
    fechaIso: '2027-10-30T21:00:00-05:00',
    cita: 'Una noche al año abrimos la casa. Cenamos, bebemos y esperamos las doce. Siempre terminamos siendo uno más de los que invitamos.',
    padres: { novio: [], novia: [] },
    recepcion: {
      titulo: 'La casa',
      hora: '9:00 pm',
      lugar: 'Casa Montúfar',
      direccion: 'Camino viejo a Nono, km 9, Quito',
      mapsUrl: 'https://maps.google.com',
    },
    cronograma: [
      { id: 'momento-1', hora: '21:00', label: 'Recepción y primer trago', icon: 'glasses' },
      { id: 'momento-2', hora: '22:00', label: 'Cena a la luz de las velas', icon: 'dinner' },
      { id: 'momento-3', hora: '23:00', label: 'Música y baile en el salón', icon: 'music' },
      { id: 'momento-4', hora: '00:00', label: 'Se abre la última puerta', icon: 'clock' },
    ],
    regalos: {
      texto:
        'Llega antes de las diez. Después no abrimos a nadie, aunque diga tu nombre.\nNo traigas a quien no esté en la lista. Los contamos.\nSi encuentras una puerta cerrada, déjala cerrada.',
    },
    dressCode: {
      estilo: 'Negro riguroso',
      detalle: 'Con máscara hasta la medianoche. No te la quites, aunque te lo pidan.',
      mujeres: '',
      mujeresEvitar: '',
      hombres: '',
      hombresEvitar: '',
    },
    noNinos: '',
    invitadosPorDefecto: { nombre: 'Gabriel y Lucía', cupos: 2 },
    fotos: { hero: '', galeria: [] },
    musicaSrc: '',
  }
}

/** @param {string} slug @param {string} title @param {ReturnType<typeof createDefaultDarkHalloweenContent>} content */
export function buildDarkHalloweenProjectConfig(slug, title, content) {
  return {
    id: slug,
    templateId: DARK_HALLOWEEN_TEMPLATE_ID,
    title,
    ...content,
  }
}

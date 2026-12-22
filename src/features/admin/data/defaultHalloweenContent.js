import { publicUrl } from '../../invitations/core/utils/publicUrl.js'

export const HALLOWEEN_TEMPLATE_ID = 'teen-halloween'

/**
 * En esta plantilla `novio` es el nombre de la fiesta y `novia` quien invita.
 * Sin fotos a propósito: es ilustrada.
 */
export function createDefaultHalloweenContent() {
  return {
    novio: 'La noche sin fin',
    novia: 'Sofía y Tomás',
    iniciales: 'H',
    fechaLabel: 'Sábado 30 de octubre de 2027',
    fechaIso: '2027-10-30T20:00:00-05:00',
    cita: 'Dicen que en esta casa nadie duerme. Es verdad: el DJ no deja.',
    padres: { novio: [], novia: [] },
    recepcion: {
      titulo: 'La casa embrujada',
      hora: '8:00 pm',
      lugar: 'Casona El Cuervo',
      direccion: 'Calle Larga y Los Cipreses, Quito',
      mapsUrl: 'https://maps.google.com',
    },
    cronograma: [
      { id: 'momento-1', hora: '20:00', label: 'Se abren las puertas', icon: 'glasses' },
      { id: 'momento-2', hora: '21:00', label: 'Desfile de disfraces', icon: 'people' },
      { id: 'momento-3', hora: '22:00', label: 'Banquete de los condenados', icon: 'dinner' },
      { id: 'momento-4', hora: '23:00', label: 'Baile de los muertos', icon: 'music' },
      { id: 'momento-5', hora: '00:00', label: 'Premio al mejor disfraz', icon: 'gift' },
    ],
    regalos: {
      texto: 'Nadie entra sin disfraz.\nTrae algo para el caldero: bebida o dulces.\nSi escuchas tu nombre en el sótano, no bajes.',
    },
    dressCode: {
      estilo: 'Disfraz obligatorio',
      detalle: 'Hay premio para el mejor y castigo para quien venga de civil.',
      mujeres: '',
      mujeresEvitar: '',
      hombres: '',
      hombresEvitar: '',
    },
    noNinos: '',
    invitadosPorDefecto: { nombre: 'Daniela y Mateo', cupos: 2 },
    fotos: { hero: '', galeria: [] },
    musicaSrc: publicUrl('/teen-halloween/background-teen-horror.mp3'),
  }
}

/** @param {string} slug @param {string} title @param {ReturnType<typeof createDefaultHalloweenContent>} content */
export function buildHalloweenProjectConfig(slug, title, content) {
  return {
    id: slug,
    templateId: HALLOWEEN_TEMPLATE_ID,
    title,
    ...content,
  }
}

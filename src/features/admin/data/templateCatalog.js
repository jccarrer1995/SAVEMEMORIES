import { publicUrl } from '../../invitations/core/utils/publicUrl.js'
import { TEMPLATE_OPTIONS } from './templateOptions.js'

/**
 * @typedef {{
 *   id: string,
 *   label: string,
 *   available: boolean,
 *   tagline: string,
 *   description: string,
 *   cover: { src?: string, srcSet?: string, alt: string, gradient?: string },
 *   palette: string[],
 *   demoPath?: string,
 *   music?: { src: string, title: string },
 *   sections: string[],
 *   highlights: string[],
 * }} TemplateCatalogItem
 */

/** Ficha de catálogo de cada plantilla (lo que el admin necesita para venderla y usarla). */
const CATALOG_DETAILS = {
  boda: {
    tagline: 'Elegante · verde oliva',
    description:
      'Invitación editorial con sobre animado, ramas en verde oliva, cuenta regresiva y confirmación por cupos.',
    cover: { src: publicUrl('/boda/hero-couple.jpg'), alt: 'Novios celebrando con pétalos' },
    palette: ['#556248', '#8d9a7c', '#c9a962', '#ebe4d4', '#f3ede4'],
    demoPath: '/demo/boda',
    music: { src: publicUrl('/boda/musica.mp3'), title: 'Música de la boda' },
    sections: [
      'Sobre animado',
      'Portada con la pareja',
      'Cita y padres',
      'Save the date + cuenta regresiva',
      'Cronograma',
      'Lugar con mapa',
      'Código de vestimenta',
      'Aviso sin niños',
      'Regalos',
      'Confirmación (RSVP)',
    ],
    highlights: ['Sobre animado', 'Cuenta regresiva', 'Música', 'Mapa', 'RSVP por cupos'],
  },
  xv: {
    tagline: 'Formal · azul empolvado y oro',
    description:
      'Puertas de salón que se abren en 3D, retrato en arco, ornamentos que se dibujan solos, silla de reina y pase de honor dorado.',
    cover: {
      src: 'https://images.unsplash.com/photo-1763959952707-7f4b2c3c2219?auto=format&fit=crop&w=800&q=72',
      srcSet: [480, 800, 1200]
        .map(
          (w) =>
            `https://images.unsplash.com/photo-1763959952707-7f4b2c3c2219?auto=format&fit=crop&w=${w}&q=72 ${w}w`,
        )
        .join(', '),
      alt: 'Quinceañera con vestido azul y tiara',
    },
    palette: ['#131a29', '#7f98b8', '#c6d4e5', '#c8a76c', '#fbf8f3'],
    demoPath: '/demo/quinceanera',
    music: { src: publicUrl('/boda/musica.mp3'), title: 'Música de la quinceañera' },
    sections: [
      'Puertas de salón con sello',
      'Retrato en arco',
      'Mensaje de la quinceañera',
      'Cuenta regresiva',
      'Padres y padrinos',
      'Misa y recepción',
      'Programa',
      'Galería',
      'Código de vestimenta y regalos',
      'Silla de reina + confirmación',
    ],
    highlights: ['Puertas 3D', 'Ornamentos animados', 'Ceremonia', 'Música', 'Pase de honor'],
  },
  babyshower: {
    tagline: 'Ilustrada · cielo de papel',
    description:
      'Un osito duerme en la luna: al jalar una estrella amanece y sale en globo con el nombre del bebé. Se luce aunque no haya fotos.',
    cover: { src: publicUrl('/home/plantilla-baby.webp'), alt: 'Globo con un osito y el nombre del bebé' },
    palette: ['#28325a', '#7fa9c4', '#a8cbb8', '#f5cf7a', '#e8806a'],
    demoPath: '/demo/baby-shower',
    music: { src: publicUrl('/baby-shower/baby-shower.mp3'), title: 'Música del baby shower' },
    sections: [
      'Luna con estrella para jalar',
      'Nombre en letras flotantes',
      'Mensaje y foto (opcional)',
      'Cuenta regresiva en cubos',
      'Globos que se revientan',
      'Lugar con mapa y calendario',
      'Plan del día en tendedero',
      'Galería (opcional)',
      'Regalos, colores y familia',
      'Confirmación con pase de abordar',
    ],
    highlights: ['Ilustrada', 'Juego de globos', 'Tendedero', 'Música', 'Pase de abordar'],
  },
  despedida: {
    tagline: 'Juvenil · pop y neón',
    description:
      'Estética pop con stickers, pantalla de bloqueo, plan de la noche editable, playlist y lista de qué traer.',
    cover: {
      alt: 'Portada de la despedida de soltera',
      gradient:
        'radial-gradient(circle at 20% 20%, #ffe066 0 12%, transparent 13%), radial-gradient(circle at 82% 78%, #cdf564 0 10%, transparent 11%), linear-gradient(135deg, #ff3d9a 0%, #7b4dff 100%)',
    },
    palette: ['#ff3d9a', '#7b4dff', '#cdf564', '#ffe066', '#8fd8ff'],
    demoPath: '/demo/despedida',
    music: { src: publicUrl('/despedida/Beyonce-Crazy-In-Love.mp3'), title: 'Canción de la despedida' },
    sections: [
      'Pantalla de bloqueo',
      'Portada con stickers',
      'Cuenta regresiva',
      'Mensaje',
      'Plan de la noche',
      'Lugar con mapa',
      'Qué traer',
      'Playlist',
      'Galería',
      'Confirmación (RSVP)',
    ],
    highlights: ['Plan editable', 'Playlist', 'Confetti', 'Qué traer', 'RSVP'],
  },
  'teen-halloween': {
    tagline: 'Ilustrada · casa embrujada',
    description:
      'El invitado golpea la puerta de una mansión y la recorre: retratos que lo miran, un cuarto a oscuras con linterna y un caldero que inventa disfraces.',
    cover: { src: publicUrl('/home/plantilla-teen-halloween.webp'), alt: 'Calabaza tallada entre velas' },
    palette: ['#0d1a1b', '#ef7a26', '#f6ecd0', '#b8e64c', '#a3221c'],
    demoPath: '/demo/teen-halloween',
    music: { src: publicUrl('/teen-halloween/background-teen-horror.mp3'), title: 'Música de Teen halloween' },
    sections: [
      'Mansión que se abre a golpes',
      'Portada con calabaza que ríe',
      'Retratos que siguen con la mirada',
      'Cuenta regresiva en lápidas',
      'Cuarto oscuro con linterna',
      'Caldero de disfraces',
      'Programa con araña',
      'Lugar con mapa y reglas',
      'Galería (opcional)',
      'Pacto con boleto al más allá',
    ],
    highlights: ['Puerta interactiva', 'Linterna', 'Disfraces', 'Efectos de sonido', 'RSVP'],
  },
  navidad: {
    tagline: 'Navidad · adultos',
    description:
      'Miles de luces en 3D que forman un árbol y se transforman en la fecha, una copa y una estrella. Al confirmar, la luz del invitado sube al árbol con su nombre.',
    cover: { src: publicUrl('/home/plantilla-navidad.webp'), alt: 'Árbol de Navidad hecho de luces doradas' },
    palette: ['#060d0b', '#0d1f19', '#7c1c26', '#efc37c', '#f5ead6'],
    demoPath: '/demo/navidad',
    sections: [
      'Árbol que se enciende al mantener presionado',
      'Portada',
      'Fecha escrita con luces',
      'Foto y palabras de quien invita',
      'Programa de la noche',
      'Lugar con mapa',
      'Vestimenta e intercambio',
      'Galería (opcional)',
      'Confirmación con luz propia en el árbol',
    ],
    highlights: ['Luces en 3D', 'Elegante', 'Interactiva', 'Piano incluido', 'RSVP'],
  },
  'dark-halloween': {
    tagline: 'Adultos · terror fotográfico',
    description:
      'Casi sin animación. Un fósforo ilumina un pasillo donde hay alguien, y el programa se cuenta con cámaras de seguridad en las que cada hora está más cerca.',
    cover: { src: publicUrl('/home/plantilla-dark-halloween.webp'), alt: 'Mansión de noche con una ventana encendida' },
    palette: ['#07080a', '#101216', '#a19d93', '#dcd7cb', '#e3b545'],
    demoPath: '/demo/dark-halloween',
    sections: [
      'Apertura con fósforo',
      'Portada fotográfica',
      'Carta al invitado',
      'Tiempo restante',
      'Programa en cámaras de seguridad',
      'Lugar con mapa',
      'Vestimenta y condiciones',
      'Galería (opcional)',
      'Confirmación con tarjeta de entrada',
      'Cierre a oscuras',
    ],
    highlights: ['Fotográfica', 'Da miedo', 'Cámaras', 'Música sombría', 'RSVP'],
  },
}

/** @type {TemplateCatalogItem[]} */
export const TEMPLATE_CATALOG = TEMPLATE_OPTIONS.map((option) => ({
  ...option,
  tagline: '',
  description: '',
  cover: { alt: option.label },
  palette: [],
  sections: [],
  highlights: [],
  ...CATALOG_DETAILS[option.id],
}))

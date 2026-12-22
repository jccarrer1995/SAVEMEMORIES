import { LEGACY_BODA_PROJECT_ID } from '../../../app/router/routes.js'

export const SITE = {
  name: 'SAVEMEMORIES',
  tagline: 'Invitaciones digitales con alma',
  email: 'contacto@savememories.com',
  whatsapp: '593988099638',
  whatsappMessage:
    'Estoy interesado en tener unas invitaciones digitales, me ayuda con más información.',
}

export const NAV_LINKS = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'plantillas', label: 'Plantillas' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contacto', label: 'Contacto' },
]

export const FEATURES = [
  {
    title: 'Diseño personalizado',
    text: 'Textos, fotos, música, ubicación y cronograma adaptados a tu evento.',
  },
  {
    title: 'Enlaces por invitado',
    text: 'Cada familia recibe su enlace con cupos definidos. Sin confusiones.',
  },
  {
    title: 'Confirmaciones en vivo',
    text: 'Recibe respuestas en un panel y expórtalas a Excel cuando quieras.',
  },
]

export const TEMPLATES = [
  {
    id: 'boda',
    name: 'Boda',
    description: 'Sobre animado, galería, countdown y formulario de confirmación.',
    demoPath: `/invitacion/${LEGACY_BODA_PROJECT_ID}`,
    available: true,
  },
  {
    id: 'xv',
    name: 'Quinceañera Elegante',
    description: 'Puertas de salón que se abren, ornamentos dorados que se dibujan solos y pase de honor.',
    demoPath: '/demo/quinceanera',
    available: true,
  },
  {
    id: 'despedida',
    name: 'Despedida de soltera',
    description: 'Pantalla de bloqueo con chats, stickers que se mueven, playlist del plan y pase VIP.',
    demoPath: '/demo/despedida',
    available: true,
  },
  {
    id: 'baby',
    name: 'Baby shower',
    description: 'Un osito en la luna, globos que se revientan, tendedero de ropita y pase de abordar.',
    demoPath: '/demo/baby-shower',
    available: true,
  },
  {
    id: 'teen-halloween',
    name: 'Teen halloween',
    description: 'Una mansión que se abre a golpes, retratos que te miran, linterna y caldero de disfraces.',
    demoPath: '/demo/teen-halloween',
    available: true,
  },
  {
    id: 'dark-halloween',
    name: 'Dark halloween',
    description: 'Para adultos: un fósforo, un pasillo a oscuras y cámaras que grabaron a alguien en la casa.',
    demoPath: '/demo/dark-halloween',
    available: true,
  },
  {
    id: 'navidad',
    name: 'Navidad',
    description: 'Para adultos: miles de luces que forman un árbol, una copa y una estrella. La tuya lleva tu nombre.',
    demoPath: '/demo/navidad',
    available: true,
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Cuéntanos tu evento',
    text: 'Fecha, tipo de celebración, estilo visual y cantidad de invitados.',
  },
  {
    step: '02',
    title: 'Diseñamos tu invitación',
    text: 'Configuramos plantilla, textos, fotos, mapa y música.',
  },
  {
    step: '03',
    title: 'Generamos tus enlaces',
    text: 'Creamos un link único por grupo con sus cupos asignados.',
  },
  {
    step: '04',
    title: 'Recibe confirmaciones',
    text: 'Consulta respuestas desde tu panel y descarga el reporte.',
  },
]

export const FAQ_ITEMS = [
  {
    question: '¿Puedo ver una demo antes de contratar?',
    answer:
      'Sí. Tenemos demos en vivo de boda, quinceañera, despedida de soltera, baby shower y Halloween para que explores la experiencia completa del invitado.',
  },
  {
    question: '¿Los invitados necesitan crear cuenta?',
    answer: 'No. Solo abren su enlace, confirman asistencia y listo.',
  },
  {
    question: '¿Puedo modificar textos o fotos después?',
    answer:
      'Dependiendo de tu plan, podrás solicitar ajustes. El panel de administración permitirá cambios en etapas posteriores.',
  },
  {
    question: '¿Qué pasa si alguien cambia la URL del enlace?',
    answer:
      'En la versión final los cupos se validan en la nube. Si el enlace no es válido, se muestra un mensaje de error.',
  },
]

/**
 * @param {string} phone
 * @param {string} message
 */
export function whatsappUrl(phone, message) {
  const text = encodeURIComponent(message)
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${text}`
}

/**
 * @param {string} subject
 */
export function mailtoQuote(subject = 'Cotización invitación digital') {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`
}

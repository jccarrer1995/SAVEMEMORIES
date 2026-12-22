/** Fotos de ejemplo antiguas (eran de una boda): se tratan como "sin foto". */
const LEGACY_PLACEHOLDER = /\/baby-shower\/(hero|gallery-[12])\.jpg$/

/** @param {unknown} url */
function isRealPhoto(url) {
  return typeof url === 'string' && url.trim() !== '' && !LEGACY_PLACEHOLDER.test(url)
}

/** @param {{ hero?: string, galeria?: string[] } | undefined} fotos */
export function getBabyPhotos(fotos) {
  return {
    hero: isRealPhoto(fotos?.hero) ? fotos.hero : '',
    galeria: Array.isArray(fotos?.galeria) ? fotos.galeria.filter(isRealPhoto) : [],
  }
}

/**
 * Partes de la fecha según la hora local escrita en fechaIso.
 * @param {string | undefined} fechaIso
 */
export function getBabyDateParts(fechaIso) {
  const match = typeof fechaIso === 'string' ? /^(\d{4})-(\d{2})-(\d{2})/.exec(fechaIso) : null
  if (!match) return null
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  return {
    day: String(date.getDate()),
    month: date.toLocaleDateString('es-EC', { month: 'long' }),
    weekday: date.toLocaleDateString('es-EC', { weekday: 'long' }),
    year: match[1],
  }
}

const EVENT_HOURS = 3

/** @param {number} ms */
function toCalendarStamp(ms) {
  return new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, '')
}

/**
 * Enlace para guardar el evento en Google Calendar.
 * @param {import('../../../core/types/invitationProject.js').InvitationProjectConfig} project
 */
export function getCalendarUrl(project) {
  const start = new Date(project.fechaIso).getTime()
  if (Number.isNaN(start)) return ''
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Baby shower de ${project.novio}`,
    dates: `${toCalendarStamp(start)}/${toCalendarStamp(start + EVENT_HOURS * 3600 * 1000)}`,
    location: [project.recepcion?.lugar, project.recepcion?.direccion].filter(Boolean).join(', '),
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

const COLOR_RULES = [
  { hex: '#f3b8c2', pattern: /rosa|rosad/i },
  { hex: '#b5d8c4', pattern: /menta/i },
  { hex: '#a9bf9a', pattern: /verde|salvia|oliva/i },
  { hex: '#cdbce6', pattern: /lavanda|lila|morad|violeta/i },
  { hex: '#f7dc8c', pattern: /amarill|mantequilla|vainilla/i },
  { hex: '#a9cde8', pattern: /celeste|azul|cielo/i },
  { hex: '#f8c3a0', pattern: /durazno|melocot|salm[oó]n|coral|naranja/i },
  { hex: '#e8d6bb', pattern: /beige|arena|crema|nude|marfil/i },
  { hex: '#c79a72', pattern: /caf[eé]|marr[oó]n|terracota|camel/i },
  { hex: '#ffffff', pattern: /blanc/i },
  { hex: '#c9cbd1', pattern: /gris|platead/i },
  { hex: '#e2bf73', pattern: /dorad|oro/i },
]

/**
 * "Rosa · Menta · Lavanda" → muestras de color. Los nombres que no conoce salen sin muestra.
 * @param {string | undefined} detalle
 */
export function parsePalette(detalle) {
  if (!detalle) return []
  return detalle
    .split(/[·,;|\n]+/)
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => ({ name, hex: COLOR_RULES.find((rule) => rule.pattern.test(name))?.hex ?? '' }))
}

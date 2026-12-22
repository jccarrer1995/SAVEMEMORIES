/**
 * Fecha del evento según lo escrito en fechaIso, sin depender de la zona del invitado.
 * @param {string | undefined} fechaIso
 */
export function getEventStamp(fechaIso) {
  const match = typeof fechaIso === 'string' ? /^(\d{4})-(\d{2})-(\d{2})/.exec(fechaIso) : null
  return match ? `${match[3]}-${match[2]}` : ''
}

/** @param {number} value @param {string} one @param {string} many */
function count(value, one, many) {
  return `${value} ${value === 1 ? one : many}`
}

/**
 * Tiempo restante en una sola frase; null si la fecha ya llegó o no es válida.
 * @param {string | undefined} fechaIso
 */
export function getRemainingText(fechaIso) {
  const minutes = Math.floor((new Date(fechaIso ?? '').getTime() - Date.now()) / 60000)
  if (!(minutes > 0)) return null
  const days = Math.floor(minutes / 1440)
  const hours = Math.floor((minutes % 1440) / 60)
  return days > 0
    ? { main: count(days, 'día', 'días'), rest: count(hours, 'hora', 'horas') }
    : { main: count(hours, 'hora', 'horas'), rest: count(minutes % 60, 'minuto', 'minutos') }
}

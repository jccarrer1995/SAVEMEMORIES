/**
 * Partes de la fecha según lo escrito en fechaIso, sin depender de la zona del invitado.
 * @param {string | undefined} fechaIso
 */
export function getDateParts(fechaIso) {
  const match = typeof fechaIso === 'string' ? /^(\d{4})-(\d{2})-(\d{2})/.exec(fechaIso) : null
  if (!match) return null
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  return {
    day: String(date.getDate()),
    month: date.toLocaleDateString('es-EC', { month: 'long' }),
    weekday: date.toLocaleDateString('es-EC', { weekday: 'long' }),
  }
}

const count = (value, one, many) => `${value} ${value === 1 ? one : many}`

/**
 * Lo que falta, en una frase; vacío si la fecha ya llegó o no es válida.
 * @param {string | undefined} fechaIso
 */
export function getRemainingText(fechaIso) {
  const minutes = Math.floor((new Date(fechaIso ?? '').getTime() - Date.now()) / 60000)
  if (!(minutes > 0)) return ''
  const days = Math.floor(minutes / 1440)
  const hours = Math.floor((minutes % 1440) / 60)
  const parts = days > 0
    ? [count(days, 'día', 'días'), count(hours, 'hora', 'horas')]
    : [count(hours, 'hora', 'horas'), count(minutes % 60, 'minuto', 'minutos')]
  return `Faltan ${parts.join(' y ')}`
}

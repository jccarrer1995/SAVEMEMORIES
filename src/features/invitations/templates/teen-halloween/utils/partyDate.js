/**
 * Partes de la fecha según la hora local escrita en fechaIso.
 * @param {string | undefined} fechaIso
 */
export function getPartyDateParts(fechaIso) {
  const match = typeof fechaIso === 'string' ? /^(\d{4})-(\d{2})-(\d{2})/.exec(fechaIso) : null
  if (!match) return null
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  return {
    day: String(date.getDate()),
    month: date.toLocaleDateString('es-EC', { month: 'long' }),
    weekday: date.toLocaleDateString('es-EC', { weekday: 'long' }),
  }
}

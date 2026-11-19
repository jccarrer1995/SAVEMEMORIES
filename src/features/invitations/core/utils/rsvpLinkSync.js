import { normalizeMesa } from '../../../../shared/utils/normalizeMesa.js'

/**
 * Cada respuesta guarda una copia del nombre del grupo y la mesa del enlace en el
 * momento en que el invitado confirmó. Si después se renombra el enlace o se cambia
 * la mesa, esa copia queda vieja. Aquí se reemplaza por los datos actuales del enlace
 * (se busca por linkCode); las respuestas sin enlace conservan lo que guardaron.
 *
 * @template {Record<string, unknown>} T
 * @param {T[]} rows
 * @param {Array<{ id: string, guestLabel?: string, mesa?: string }>} links
 * @returns {T[]}
 */
export function withCurrentLinkData(rows, links) {
  if (links.length === 0) return rows
  const byCode = new Map(links.map((link) => [link.id, link]))

  return rows.map((row) => {
    const code = typeof row.linkCode === 'string' ? row.linkCode.trim() : ''
    const link = code ? byCode.get(code) : undefined
    if (!link) return row

    const label = typeof link.guestLabel === 'string' ? link.guestLabel.trim() : ''
    const mesa = normalizeMesa(link.mesa)
    return {
      ...row,
      ...(label ? { grupoInvitados: label } : {}),
      ...(mesa ? { mesaAsignada: mesa } : {}),
    }
  })
}

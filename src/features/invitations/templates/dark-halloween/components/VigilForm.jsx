import { useState } from 'react'
import { toast } from 'sonner'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { saveRsvp } from '../../boda/services/saveRsvp.js'
import { isAttendanceConfirmed } from '../../boda/utils/rsvpConfirmation.js'

/**
 * Mismas opciones que la boda para que el panel interprete las respuestas igual.
 * @param {number} cupos
 */
function confirmationOptions(cupos) {
  if (cupos === 1) return ['Confirmo mi asistencia', 'No podré asistir']
  if (cupos === 2) return ['Asistiremos los 2', 'Solo irá 1', 'No podremos asistir']
  return ['Asistiremos todos', 'Solo iremos 2', 'Solo irá 1', 'No podremos asistir']
}

/**
 * @param {{
 *   grupoInvitados: string,
 *   cupos: number,
 *   linkCode?: string,
 *   mesaAsignada?: string,
 *   onAnswered: (data: { confirmacion: string, nombres: string }) => void,
 * }} props
 */
export function VigilForm({ grupoInvitados, cupos, linkCode, mesaAsignada, onAnswered }) {
  const project = useInvitationProject()
  const [confirmacion, setConfirmacion] = useState('')
  const [nombres, setNombres] = useState('')
  const [telefono, setTelefono] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const declining = confirmacion !== '' && !isAttendanceConfirmed(confirmacion)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    if (!confirmacion || !nombres.trim() || !telefono.trim()) {
      setError('Elige una opción y completa tu nombre y teléfono.')
      return
    }

    setSubmitting(true)
    try {
      await saveRsvp(project.id, {
        confirmacion,
        nombres: nombres.trim(),
        telefono: telefono.trim(),
        mensaje: mensaje.trim(),
        grupoInvitados,
        cupos,
        linkCode,
        mesaAsignada,
      })
      toast.success(declining ? 'Gracias por avisarnos' : 'Tu asistencia quedó confirmada')
      onAnswered({ confirmacion, nombres: nombres.trim() })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo enviar. Intenta de nuevo.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="dh-form" noValidate>
      <fieldset>
        <legend>Tu respuesta</legend>
        {confirmationOptions(cupos).map((option) => (
          <label key={option} className="dh-option">
            <input
              type="radio"
              name="confirmacion"
              value={option}
              checked={confirmacion === option}
              onChange={() => setConfirmacion(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>
      <label className="dh-field">
        <span>{cupos === 1 ? 'Tu nombre' : 'Nombres de quienes asisten'}</span>
        <input value={nombres} onChange={(event) => setNombres(event.target.value)} autoComplete="name" required />
      </label>
      <label className="dh-field">
        <span>Teléfono</span>
        <input
          value={telefono}
          onChange={(event) => setTelefono(event.target.value)}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
        />
      </label>
      <label className="dh-field">
        <span>Mensaje (opcional)</span>
        <textarea value={mensaje} onChange={(event) => setMensaje(event.target.value)} rows={2} />
      </label>
      {error ? (
        <p className="dh-form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={submitting} className="dh-btn">
        {submitting ? 'Enviando…' : 'Enviar respuesta'}
      </button>
    </form>
  )
}

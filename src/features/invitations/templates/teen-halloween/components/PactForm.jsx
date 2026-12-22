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
 * El disfraz se guarda dentro del mensaje para que el anfitrión lo vea en su panel.
 * @param {{
 *   grupoInvitados: string,
 *   cupos: number,
 *   linkCode?: string,
 *   mesaAsignada?: string,
 *   costume: string,
 *   onCostumeChange: (value: string) => void,
 *   onConfirmed: (data: { confirmacion: string, nombres: string }) => void,
 * }} props
 */
export function PactForm({ grupoInvitados, cupos, linkCode, mesaAsignada, costume, onCostumeChange, onConfirmed }) {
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

    const disfraz = declining ? '' : costume.trim()
    setSubmitting(true)
    try {
      await saveRsvp(project.id, {
        confirmacion,
        nombres: nombres.trim(),
        telefono: telefono.trim(),
        mensaje: [disfraz ? `Disfraz: ${disfraz}` : '', mensaje.trim()].filter(Boolean).join('\n'),
        grupoInvitados,
        cupos,
        linkCode,
        mesaAsignada,
      })
      toast.success(declining ? 'Gracias por avisarnos' : 'Tu asistencia quedó confirmada')
      onConfirmed({ confirmacion, nombres: nombres.trim() })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo enviar. Intenta de nuevo.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="hw-form" noValidate>
      <fieldset>
        <legend>¿Aceptas el pacto?</legend>
        <div className="hw-choices">
          {confirmationOptions(cupos).map((option) => (
            <button key={option} type="button" aria-pressed={confirmacion === option} onClick={() => setConfirmacion(option)}>
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <label>
        <span>{cupos === 1 ? 'Tu nombre' : 'Nombres de quienes asisten'}</span>
        <input value={nombres} onChange={(event) => setNombres(event.target.value)} autoComplete="name" required />
      </label>

      <label>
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

      {declining ? null : (
        <label>
          <span>{cupos === 1 ? 'Tu disfraz' : 'Sus disfraces'} (opcional)</span>
          <input value={costume} onChange={(event) => onCostumeChange(event.target.value)} />
        </label>
      )}

      <label>
        <span>Mensaje para {project.novia || 'los anfitriones'} (opcional)</span>
        <textarea value={mensaje} onChange={(event) => setMensaje(event.target.value)} rows={2} />
      </label>

      {error ? (
        <p className="hw-form-error" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={submitting} className="hw-btn hw-btn--blood">
        {submitting ? 'Firmando…' : declining ? 'Enviar respuesta' : 'Firmar el pacto'}
      </button>
    </form>
  )
}

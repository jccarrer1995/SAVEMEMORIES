import { useEffect, useMemo, useState } from 'react'
import { normalizeMesa } from '../../../../../shared/utils/normalizeMesa.js'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { fetchGuestRsvpState } from '../../boda/services/saveRsvp.js'
import { isAttendanceConfirmed } from '../../boda/utils/rsvpConfirmation.js'
import { VigilForm } from '../components/VigilForm.jsx'

/** Tarjeta de entrada. @param {{ nombres: string, cupos: number, mesa?: string }} props */
function EntryCard({ nombres, cupos, mesa }) {
  const project = useInvitationProject()
  const facts = [
    { label: 'Fecha', value: project.fechaLabel },
    { label: 'Hora', value: project.recepcion?.hora },
    { label: 'Lugar', value: project.recepcion?.lugar },
    { label: 'Mesa', value: mesa },
  ].filter((fact) => fact.value)

  return (
    <div className="dh-card">
      <h2>{nombres}</h2>
      <dl>
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <p>
        Reservamos {cupos === 1 ? 'un lugar' : `${cupos} lugares`} a tu nombre. Pondremos uno más en la mesa, como
        todos los años.
      </p>
    </div>
  )
}

/** @param {{ grupoInvitados: string, cupos: number, linkCode?: string, mesa?: string }} props */
export function RsvpSection({ grupoInvitados, cupos, linkCode, mesa }) {
  const project = useInvitationProject()
  const mesaAsignada = useMemo(
    () => normalizeMesa(mesa) ?? normalizeMesa(project.mesaAsignada),
    [mesa, project.mesaAsignada],
  )
  const [state, setState] = useState(
    /** @type {{ kind: 'loading' | 'none' | 'confirmed' | 'declined', nombres?: string, mesa?: string }} */ ({
      kind: 'loading',
    }),
  )

  useEffect(() => {
    let cancelled = false
    fetchGuestRsvpState(project.id, { grupoInvitados, linkCode })
      .then((result) => {
        if (cancelled) return
        if (result.kind === 'confirmed') {
          setState({
            kind: 'confirmed',
            nombres: result.data.nombres,
            mesa: mesaAsignada ?? normalizeMesa(result.data.mesaAsignada),
          })
        } else if (result.kind === 'declined') {
          setState({ kind: 'declined', nombres: result.data.nombres })
        } else {
          setState({ kind: 'none' })
        }
      })
      .catch(() => {
        if (!cancelled) setState({ kind: 'none' })
      })
    return () => {
      cancelled = true
    }
  }, [project.id, grupoInvitados, linkCode, mesaAsignada])

  function handleAnswered({ confirmacion, nombres }) {
    if (isAttendanceConfirmed(confirmacion)) setState({ kind: 'confirmed', nombres, mesa: mesaAsignada })
    else setState({ kind: 'declined', nombres })
  }

  return (
    <section id="dh-rsvp" className="dh-section dh-rsvp" aria-live="polite">
      {state.kind === 'confirmed' ? (
        <EntryCard nombres={state.nombres || grupoInvitados} cupos={cupos} mesa={state.mesa} />
      ) : state.kind === 'declined' ? (
        <div className="dh-card">
          <h2>Tu silla quedará puesta</h2>
          <p>Gracias por avisar, {state.nombres || grupoInvitados}. No la retiramos. Alguien suele ocuparla.</p>
        </div>
      ) : (
        <>
          <h2>¿Vas a venir?</h2>
          <p>
            Hay {cupos === 1 ? 'un lugar' : `${cupos} lugares`} a nombre de {grupoInvitados}.
          </p>
          {state.kind === 'loading' ? (
            <p>Buscando tu nombre en la lista…</p>
          ) : (
            <VigilForm
              grupoInvitados={grupoInvitados}
              cupos={cupos}
              linkCode={linkCode}
              mesaAsignada={mesaAsignada}
              onAnswered={handleAnswered}
            />
          )}
        </>
      )}
    </section>
  )
}

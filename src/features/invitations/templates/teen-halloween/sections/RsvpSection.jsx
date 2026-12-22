import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { normalizeMesa } from '../../../../../shared/utils/normalizeMesa.js'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { fetchGuestRsvpState } from '../../boda/services/saveRsvp.js'
import { isAttendanceConfirmed } from '../../boda/utils/rsvpConfirmation.js'
import { BatBurst, Reveal } from '../components/Effects.jsx'
import { Ghost, Pumpkin } from '../components/Illustrations.jsx'
import { PactForm } from '../components/PactForm.jsx'
import { useSfx } from '../utils/soundContext.js'

/** Boleto al más allá. @param {{ invitados: string, cupos: number, mesa?: string, costume: string }} props */
function AfterlifeTicket({ invitados, cupos, mesa, costume }) {
  const project = useInvitationProject()
  const facts = [
    { label: 'Fecha', value: project.fechaLabel, wide: true },
    { label: 'Hora', value: project.recepcion?.hora },
    { label: 'Almas', value: String(cupos) },
    { label: 'Mesa', value: mesa },
    { label: 'Lugar', value: project.recepcion?.lugar, wide: true },
    { label: 'Disfraz', value: costume, wide: true },
  ].filter((fact) => fact.value)

  return (
    <motion.div
      className="hw-ticket"
      initial={{ opacity: 0, rotateX: -80, y: 60 }}
      animate={{ opacity: 1, rotateX: 0, y: 0 }}
      transition={{ type: 'spring', stiffness: 70, damping: 12 }}
    >
      <div className="hw-ticket-art">
        <Pumpkin laughing={false} />
      </div>
      <div className="hw-ticket-body">
        <p>Boleto al más allá</p>
        <strong>{invitados}</strong>
        <dl>
          {facts.map((fact) => (
            <div key={fact.label} className={fact.wide ? 'is-wide' : undefined}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className="hw-ticket-foot">Muéstralo en la puerta. El regreso no está garantizado.</p>
      </div>
    </motion.div>
  )
}

/**
 * @param {{
 *   grupoInvitados: string,
 *   cupos: number,
 *   linkCode?: string,
 *   mesa?: string,
 *   costume: string,
 *   onCostumeChange: (value: string) => void,
 * }} props
 */
export function RsvpSection({ grupoInvitados, cupos, linkCode, mesa, costume, onCostumeChange }) {
  const project = useInvitationProject()
  const sfx = useSfx()
  const mesaAsignada = useMemo(
    () => normalizeMesa(mesa) ?? normalizeMesa(project.mesaAsignada),
    [mesa, project.mesaAsignada],
  )
  const [state, setState] = useState(
    /** @type {{ kind: 'loading' | 'none' | 'confirmed' | 'declined', nombres?: string, mesa?: string }} */ ({
      kind: 'loading',
    }),
  )
  const [celebrate, setCelebrate] = useState(false)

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

  function handleConfirmed({ confirmacion, nombres }) {
    if (isAttendanceConfirmed(confirmacion)) {
      sfx('cackle')
      setState({ kind: 'confirmed', nombres, mesa: mesaAsignada })
      setCelebrate(true)
      return
    }
    setState({ kind: 'declined', nombres })
  }

  const confirmed = state.kind === 'confirmed'

  return (
    <section id="hw-rsvp" className="hw-section hw-rsvp">
      {state.kind === 'declined' ? null : (
        <Reveal>
          <h2 className="hw-title">{confirmed ? 'El pacto está sellado' : 'Firma, si te atreves'}</h2>
          {confirmed ? null : (
            <p className="hw-lead">
              Hay <strong>{cupos}</strong> {cupos === 1 ? 'lugar reservado' : 'lugares reservados'} para{' '}
              <strong>{grupoInvitados}</strong>.
            </p>
          )}
        </Reveal>
      )}

      <div className="hw-rsvp-body">
        {state.kind === 'loading' ? (
          <p className="hw-lead">Invocando…</p>
        ) : confirmed ? (
          <AfterlifeTicket invitados={state.nombres || grupoInvitados} cupos={cupos} mesa={state.mesa} costume={costume} />
        ) : state.kind === 'declined' ? (
          <div className="hw-declined">
            <Ghost />
            <h2 className="hw-title">Nos dejas helados</h2>
            <p className="hw-lead">
              Gracias por avisar, {state.nombres || grupoInvitados}. {cupos === 1 ? 'Tu fantasma tiene' : 'Sus fantasmas tienen'}{' '}
              un lugar en la pista.
            </p>
          </div>
        ) : (
          <Reveal className="hw-pact">
            <PactForm
              grupoInvitados={grupoInvitados}
              cupos={cupos}
              linkCode={linkCode}
              mesaAsignada={mesaAsignada}
              costume={costume}
              onCostumeChange={onCostumeChange}
              onConfirmed={handleConfirmed}
            />
          </Reveal>
        )}
        {celebrate ? <BatBurst count={18} /> : null}
      </div>
    </section>
  )
}

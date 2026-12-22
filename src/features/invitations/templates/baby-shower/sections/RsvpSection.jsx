import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { normalizeMesa } from '../../../../../shared/utils/normalizeMesa.js'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { fetchGuestRsvpState } from '../../boda/services/saveRsvp.js'
import { isAttendanceConfirmed } from '../../boda/utils/rsvpConfirmation.js'
import { BabyRsvpForm } from '../components/BabyRsvpForm.jsx'
import { Confetti, Reveal } from '../components/Effects.jsx'
import { EASE } from '../utils/motion.js'
import { BearBalloon, CloudBank } from '../components/Illustrations.jsx'

/** Pase de abordar del globo. @param {{ invitados: string, cupos: number, mesa?: string }} props */
function BoardingPass({ invitados, cupos, mesa }) {
  const project = useInvitationProject()
  const facts = [
    { label: 'Fecha', value: project.fechaLabel, wide: true },
    { label: 'Hora', value: project.recepcion?.hora },
    { label: 'Asientos', value: String(cupos) },
    { label: 'Mesa', value: mesa },
    { label: 'Destino', value: project.recepcion?.lugar, wide: true },
  ].filter((fact) => fact.value)

  return (
    <motion.div
      className="bb-pass"
      initial={{ opacity: 0, y: 80, rotate: -5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 90, damping: 12 }}
    >
      <div className="bb-pass-head">
        <div>
          <p>Pase de abordar</p>
          <strong>{project.novio}</strong>
        </div>
        <BearBalloon />
      </div>
      <div className="bb-pass-body">
        <p className="bb-pass-label">Pasajeros</p>
        <p className="bb-pass-name">{invitados}</p>
        <dl>
          {facts.map((fact) => (
            <div key={fact.label} className={fact.wide ? 'is-wide' : undefined}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="bb-pass-foot">¡Nos vemos a bordo! Muestra este pase al llegar.</p>
    </motion.div>
  )
}

/** @param {{ invitados: string, cupos: number }} props */
function DeclineNote({ invitados, cupos }) {
  return (
    <motion.div
      className="bb-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <h3 className="bb-title bb-title--sm">Gracias por avisar</h3>
      <p className="bb-lead">
        {invitados}, {cupos === 1 ? 'te vamos a extrañar' : 'los vamos a extrañar'}. Tu cariño nos llega igual.
      </p>
    </motion.div>
  )
}

/**
 * @param {{ grupoInvitados: string, cupos: number, linkCode?: string, mesa?: string }} props
 */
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
      setState({ kind: 'confirmed', nombres, mesa: mesaAsignada })
      setCelebrate(true)
      return
    }
    setState({ kind: 'declined', nombres })
  }

  const confirmed = state.kind === 'confirmed'

  return (
    <section id="bb-rsvp" className="bb-section bb-rsvp">
      <CloudBank className="bb-top-clouds" color="#fff8ea" />
      <Reveal>
        <h2 className="bb-title">{confirmed ? '¡Todo listo para volar!' : 'Hay lugar para ti'}</h2>
        {confirmed ? null : (
          <p className="bb-lead">
            Guardamos <strong>{cupos}</strong> {cupos === 1 ? 'asiento' : 'asientos'} en el globo para{' '}
            <strong>{grupoInvitados}</strong>.
          </p>
        )}
      </Reveal>

      <div className="bb-rsvp-body">
        {state.kind === 'loading' ? (
          <p className="bb-lead">Cargando…</p>
        ) : confirmed ? (
          <BoardingPass invitados={state.nombres || grupoInvitados} cupos={cupos} mesa={state.mesa} />
        ) : state.kind === 'declined' ? (
          <DeclineNote invitados={state.nombres || grupoInvitados} cupos={cupos} />
        ) : (
          <Reveal className="bb-card bb-card--form">
            <BabyRsvpForm
              grupoInvitados={grupoInvitados}
              cupos={cupos}
              linkCode={linkCode}
              mesaAsignada={mesaAsignada}
              onConfirmed={handleConfirmed}
            />
          </Reveal>
        )}
        {celebrate ? <Confetti count={44} spread={260} /> : null}
      </div>
    </section>
  )
}

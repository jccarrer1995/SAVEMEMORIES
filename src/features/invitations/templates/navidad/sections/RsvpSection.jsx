import { useEffect, useMemo, useRef, useState } from 'react'
import { normalizeMesa } from '../../../../../shared/utils/normalizeMesa.js'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { fetchGuestRsvpState } from '../../boda/services/saveRsvp.js'
import { isAttendanceConfirmed } from '../../boda/utils/rsvpConfirmation.js'
import { LightForm } from '../components/LightForm.jsx'
import { useNight } from '../utils/nightContext.js'

/** @param {{ grupoInvitados: string, cupos: number, linkCode?: string, mesa?: string }} props */
export function RsvpSection({ grupoInvitados, cupos, linkCode, mesa }) {
  const project = useInvitationProject()
  const { scene, chime } = useNight()
  const sectionRef = useRef(/** @type {HTMLElement | null} */ (null))
  const labelRef = useRef(/** @type {HTMLDivElement | null} */ (null))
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

  useEffect(() => {
    if (state.kind === 'confirmed') scene.current?.lightGuest(labelRef.current)
  }, [state.kind, scene])

  function handleAnswered({ confirmacion, nombres }) {
    window.requestAnimationFrame(() => sectionRef.current?.scrollIntoView({ block: 'start' }))
    if (isAttendanceConfirmed(confirmacion)) {
      chime()
      setState({ kind: 'confirmed', nombres, mesa: mesaAsignada })
      return
    }
    setState({ kind: 'declined', nombres })
  }

  const name = state.nombres || grupoInvitados
  return (
    <section ref={sectionRef} id="nv-rsvp" className="nv-scene nv-rsvp" data-shape="arbol" data-side="-1">
      {state.kind === 'confirmed' ? (
        <div className="nv-guest" ref={labelRef} aria-hidden="true">
          <span>{name}</span>
        </div>
      ) : null}
      <div className="nv-copy" data-content>
        {state.kind === 'confirmed' ? (
          <>
            <h2 className="nv-title">Tu luz ya está en el árbol</h2>
            <p className="nv-lead">
              Te esperamos, {name}. {project.fechaLabel}, {project.recepcion?.hora}.{state.mesa ? ` Tu mesa es la ${state.mesa}.` : ''}
            </p>
          </>
        ) : state.kind === 'declined' ? (
          <>
            <h2 className="nv-title">Te vamos a extrañar</h2>
            <p className="nv-lead">Gracias por avisar, {name}. Dejaremos una luz encendida por ti.</p>
          </>
        ) : (
          <>
            <h2 className="nv-title">Al árbol le falta una luz</h2>
            <p className="nv-lead">
              Hay {cupos === 1 ? 'un lugar' : `${cupos} lugares`} en la mesa para {grupoInvitados}.
            </p>
            {state.kind === 'loading' ? (
              <p className="nv-lead">Buscando tu lugar…</p>
            ) : (
              <LightForm
                grupoInvitados={grupoInvitados}
                cupos={cupos}
                linkCode={linkCode}
                mesaAsignada={mesaAsignada}
                onAnswered={handleAnswered}
              />
            )}
          </>
        )}
      </div>
    </section>
  )
}

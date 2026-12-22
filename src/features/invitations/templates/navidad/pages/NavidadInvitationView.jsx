import { Volume2, VolumeX } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { InvitationProjectProvider } from '../../../core/context/InvitationProjectProvider.jsx'
import { getDefaultGuestInvite, getGuestInviteFromSearch } from '../../../core/utils/guestInvite.js'
import { LightIntro } from '../components/LightIntro.jsx'
import { createLightScene } from '../lights/scene.js'
import { NavidadLanding } from '../NavidadLanding.jsx'
import { NightContext } from '../utils/nightContext.js'
import { useNightSound } from '../utils/useNightSound.js'
import '../styles/navidad.css'

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..600&family=Mulish:wght@400;500;600&display=swap'

/**
 * @param {{
 *   project: import('../../../core/types/invitationProject.js').InvitationProjectConfig,
 *   guestInvite?: import('../../../core/types/invitationProject.js').GuestInvite,
 *   allowQueryParams?: boolean,
 * }} props
 */
export function NavidadInvitationView({ project, guestInvite, allowQueryParams = false }) {
  const [searchParams] = useSearchParams()
  const invite =
    guestInvite ??
    (allowQueryParams
      ? getGuestInviteFromSearch(project, `?${searchParams.toString()}`)
      : getDefaultGuestInvite(project))
  const [opened, setOpened] = useState(false)
  const anchorRef = useRef(/** @type {HTMLSpanElement | null} */ (null))
  const scene = useRef(/** @type {ReturnType<typeof createLightScene>} */ (null))
  const { audioRef, soundOn, toggleSound, unlock, startMusic, shimmer, chime } = useNightSound(project.musicaSrc)
  const night = useMemo(() => ({ scene, unlock, shimmer, chime }), [unlock, shimmer, chime])

  useEffect(() => {
    document.title = project.title
    if (document.getElementById('navidad-fonts')) return
    const link = document.createElement('link')
    link.id = 'navidad-fonts'
    link.rel = 'stylesheet'
    link.href = FONT_HREF
    // El día se dibuja con esta tipografía: tenerla lista antes de abrir.
    link.onload = () => void document.fonts?.load('600 100px "Bodoni Moda"', '0123456789').catch(() => {})
    document.head.appendChild(link)
  }, [project.title])

  useEffect(() => {
    const holder = anchorRef.current?.parentElement
    if (!holder) return undefined
    // Un canvas nuevo por montaje: el contexto WebGL no se puede reutilizar tras liberarlo.
    const canvas = document.createElement('canvas')
    canvas.className = 'nv-lights'
    canvas.setAttribute('aria-hidden', 'true')
    holder.prepend(canvas)
    scene.current = createLightScene(canvas)
    const portrait = window.innerWidth < window.innerHeight
    scene.current?.frameTo({ x: 0, y: portrait ? 0.12 : 0.1, scale: portrait ? Math.min(0.62, (window.innerWidth / window.innerHeight) * 1.16) : 0.66, light: 0.5 })
    return () => {
      scene.current?.destroy()
      scene.current = null
      canvas.remove()
    }
  }, [])

  useEffect(() => {
    if (opened) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [opened])

  const handleLit = useCallback(() => {
    scene.current?.setGather(1)
    scene.current?.flare()
    chime()
    startMusic()
  }, [chime, startMusic])

  const handleOpen = useCallback(() => {
    window.scrollTo(0, 0)
    setOpened(true)
  }, [])

  return (
    <InvitationProjectProvider project={project}>
      <NightContext.Provider value={night}>
        <div className="nv-site">
          <span ref={anchorRef} hidden />
          {project.musicaSrc ? <audio ref={audioRef} src={project.musicaSrc} loop preload="auto" aria-hidden /> : null}
          {opened ? (
            <NavidadLanding
              grupoInvitados={invite.nombre}
              cupos={invite.cupos}
              linkCode={invite.linkCode}
              mesa={invite.mesa}
            />
          ) : (
            <LightIntro grupoInvitados={invite.nombre} onLit={handleLit} onOpen={handleOpen} />
          )}
          <button type="button" className="nv-sound" onClick={toggleSound} aria-label={soundOn ? 'Silenciar' : 'Activar sonido'}>
            {soundOn ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
          </button>
        </div>
      </NightContext.Provider>
    </InvitationProjectProvider>
  )
}

import { Volume2, VolumeX } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { InvitationProjectProvider } from '../../../core/context/InvitationProjectProvider.jsx'
import { getDefaultGuestInvite, getGuestInviteFromSearch } from '../../../core/utils/guestInvite.js'
import { MatchIntro } from '../components/MatchIntro.jsx'
import { DarkHalloweenLanding } from '../DarkHalloweenLanding.jsx'
import { SoundContext } from '../utils/soundContext.js'
import { useSoundtrack } from '../utils/useSoundtrack.js'
import '../styles/dark-halloween.css'

/** Crimson Text se pide solo con cifras: el "1" de IM Fell se confunde con una "I". */
const FONT_HREFS = [
  'https://fonts.googleapis.com/css2?family=IM+Fell+Double+Pica:ital@0;1&family=Share+Tech+Mono&display=swap',
  'https://fonts.googleapis.com/css2?family=Crimson+Text&text=0123456789&display=swap',
]

/**
 * @param {{
 *   project: import('../../../core/types/invitationProject.js').InvitationProjectConfig,
 *   guestInvite?: import('../../../core/types/invitationProject.js').GuestInvite,
 *   allowQueryParams?: boolean,
 * }} props
 */
export function DarkHalloweenInvitationView({ project, guestInvite, allowQueryParams = false }) {
  const [searchParams] = useSearchParams()
  const invite =
    guestInvite ??
    (allowQueryParams
      ? getGuestInviteFromSearch(project, `?${searchParams.toString()}`)
      : getDefaultGuestInvite(project))
  const [opened, setOpened] = useState(false)
  const { audioRef, soundOn, toggleSound, startMusic, sfx } = useSoundtrack(project.musicaSrc)

  useEffect(() => {
    FONT_HREFS.forEach((href, index) => {
      const id = `dark-halloween-fonts-${index}`
      if (document.getElementById(id)) return
      const link = document.createElement('link')
      link.id = id
      link.rel = 'stylesheet'
      link.href = href
      document.head.appendChild(link)
    })
  }, [])

  // Si el invitado cambia de pestaña, el título le habla.
  useEffect(() => {
    function updateTitle() {
      document.title = document.hidden ? 'No te vayas' : project.title
    }
    updateTitle()
    document.addEventListener('visibilitychange', updateTitle)
    return () => document.removeEventListener('visibilitychange', updateTitle)
  }, [project.title])

  useEffect(() => {
    if (opened) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [opened])

  function handleOpen() {
    window.scrollTo(0, 0)
    setOpened(true)
    startMusic()
  }

  return (
    <InvitationProjectProvider project={project}>
      <SoundContext.Provider value={sfx}>
        <div className="dh-site">
          {project.musicaSrc ? <audio ref={audioRef} src={project.musicaSrc} loop preload="auto" aria-hidden /> : null}
          {opened ? (
            <DarkHalloweenLanding
              grupoInvitados={invite.nombre}
              cupos={invite.cupos}
              linkCode={invite.linkCode}
              mesa={invite.mesa}
            />
          ) : (
            <MatchIntro grupoInvitados={invite.nombre} onOpen={handleOpen} />
          )}
          <button
            type="button"
            className="dh-sound"
            onClick={toggleSound}
            aria-label={soundOn ? 'Silenciar' : 'Activar sonido'}
          >
            {soundOn ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
          </button>
        </div>
      </SoundContext.Provider>
    </InvitationProjectProvider>
  )
}

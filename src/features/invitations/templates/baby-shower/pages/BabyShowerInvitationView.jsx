import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { Music } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { InvitationProjectProvider } from '../../../core/context/InvitationProjectProvider.jsx'
import { getDefaultGuestInvite, getGuestInviteFromSearch } from '../../../core/utils/guestInvite.js'
import { useInvitationMusic } from '../../boda/hooks/useInvitationMusic.js'
import { BabyShowerLanding } from '../BabyShowerLanding.jsx'
import { MoonIntro } from '../components/MoonIntro.jsx'
import '../styles/baby-shower.css'

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Figtree:wght@400;500;600;700&display=swap'

/**
 * @param {{
 *   project: import('../../../core/types/invitationProject.js').InvitationProjectConfig,
 *   guestInvite?: import('../../../core/types/invitationProject.js').GuestInvite,
 *   allowQueryParams?: boolean,
 * }} props
 */
export function BabyShowerInvitationView({ project, guestInvite, allowQueryParams = false }) {
  const [searchParams] = useSearchParams()
  const invite =
    guestInvite ??
    (allowQueryParams
      ? getGuestInviteFromSearch(project, `?${searchParams.toString()}`)
      : getDefaultGuestInvite(project))
  const [opened, setOpened] = useState(false)
  const { musicPlaying, playMusic, toggleMusic, audioRef, resolvedSrc } = useInvitationMusic(
    project.musicaSrc,
    { fallbackPath: '/baby-shower/baby-shower.mp3' },
  )

  useEffect(() => {
    document.title = project.title
    if (!document.getElementById('baby-shower-fonts')) {
      const link = document.createElement('link')
      link.id = 'baby-shower-fonts'
      link.rel = 'stylesheet'
      link.href = FONT_HREF
      document.head.appendChild(link)
    }
  }, [project.title])

  useEffect(() => {
    if (opened) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [opened])

  function handleOpened() {
    window.scrollTo(0, 0)
    setOpened(true)
  }

  return (
    <InvitationProjectProvider project={project}>
      <MotionConfig reducedMotion="user">
        <div className="bb-site">
          <audio ref={audioRef} src={resolvedSrc} loop playsInline preload="auto" className="hidden" aria-hidden />

          <AnimatePresence>
            {!opened ? (
              <motion.div key="intro" className="bb-intro-layer" exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
                <MoonIntro grupoInvitados={invite.nombre} onOpening={() => void playMusic()} onOpen={handleOpened} />
              </motion.div>
            ) : null}
          </AnimatePresence>

          {opened ? (
            <>
              <BabyShowerLanding
                grupoInvitados={invite.nombre}
                cupos={invite.cupos}
                linkCode={invite.linkCode}
                mesa={invite.mesa}
              />
              <button
                type="button"
                onClick={toggleMusic}
                className={`bb-music ${musicPlaying ? 'is-playing' : ''}`}
                aria-label={musicPlaying ? 'Pausar música' : 'Reproducir música'}
              >
                <Music size={20} aria-hidden="true" />
              </button>
            </>
          ) : null}
        </div>
      </MotionConfig>
    </InvitationProjectProvider>
  )
}

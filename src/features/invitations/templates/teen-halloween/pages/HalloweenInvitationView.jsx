import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { InvitationProjectProvider } from '../../../core/context/InvitationProjectProvider.jsx'
import { getDefaultGuestInvite, getGuestInviteFromSearch } from '../../../core/utils/guestInvite.js'
import { KnockIntro } from '../components/KnockIntro.jsx'
import { HalloweenLanding } from '../HalloweenLanding.jsx'
import { SoundContext } from '../utils/soundContext.js'
import { createSpookySound } from '../utils/spookySound.js'
import { useLook } from '../utils/useLook.js'
import '../styles/halloween.css'

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Alegreya+Sans:wght@400;500;700;800&family=Grenze+Gotisch:wght@600;800&display=swap'

/**
 * Efectos siempre generados; la música es la del proyecto o, si no hay, el vals generado.
 * @param {string | undefined} musicaSrc
 */
function useSpookySound(musicaSrc) {
  const audioRef = useRef(/** @type {HTMLAudioElement | null} */ (null))
  const synthRef = useRef(/** @type {ReturnType<typeof createSpookySound> | null} */ (null))
  const startedRef = useRef(false)
  const [soundOn, setSoundOn] = useState(true)
  const soundOnRef = useRef(true)

  const startMusic = useCallback(() => {
    startedRef.current = true
    if (musicaSrc) void audioRef.current?.play().catch(() => {})
    else synthRef.current?.startMusic()
  }, [musicaSrc])

  const silence = useCallback(() => {
    audioRef.current?.pause()
    synthRef.current?.silence()
  }, [])

  useEffect(() => {
    synthRef.current = createSpookySound()
    function onVisibility() {
      if (document.hidden) silence()
      else if (startedRef.current && soundOnRef.current) startMusic()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      synthRef.current?.close()
    }
  }, [silence, startMusic])

  const sfx = useCallback((name) => {
    if (soundOnRef.current) synthRef.current?.play(name)
  }, [])

  function toggleSound() {
    const next = !soundOn
    soundOnRef.current = next
    setSoundOn(next)
    if (next) startMusic()
    else silence()
  }

  return { audioRef, soundOn, toggleSound, startMusic, sfx }
}

/**
 * @param {{
 *   project: import('../../../core/types/invitationProject.js').InvitationProjectConfig,
 *   guestInvite?: import('../../../core/types/invitationProject.js').GuestInvite,
 *   allowQueryParams?: boolean,
 * }} props
 */
export function HalloweenInvitationView({ project, guestInvite, allowQueryParams = false }) {
  const [searchParams] = useSearchParams()
  const invite =
    guestInvite ??
    (allowQueryParams
      ? getGuestInviteFromSearch(project, `?${searchParams.toString()}`)
      : getDefaultGuestInvite(project))
  const [opened, setOpened] = useState(false)
  const siteRef = useRef(/** @type {HTMLDivElement | null} */ (null))
  const { audioRef, soundOn, toggleSound, startMusic, sfx } = useSpookySound(project.musicaSrc)
  useLook(siteRef)

  useEffect(() => {
    document.title = project.title
    if (!document.getElementById('halloween-fonts')) {
      const link = document.createElement('link')
      link.id = 'halloween-fonts'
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
    if (soundOn) startMusic()
  }

  return (
    <InvitationProjectProvider project={project}>
      <SoundContext.Provider value={sfx}>
        <MotionConfig reducedMotion="user">
          <div ref={siteRef} className="hw-site">
            {project.musicaSrc ? <audio ref={audioRef} src={project.musicaSrc} loop preload="auto" aria-hidden /> : null}

            <AnimatePresence>
              {!opened ? (
                <motion.div key="intro" className="hw-intro-layer" exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
                  <KnockIntro grupoInvitados={invite.nombre} onOpen={handleOpened} />
                </motion.div>
              ) : null}
            </AnimatePresence>

            {opened ? (
              <HalloweenLanding
                grupoInvitados={invite.nombre}
                cupos={invite.cupos}
                linkCode={invite.linkCode}
                mesa={invite.mesa}
              />
            ) : null}

            <button
              type="button"
              className="hw-sound"
              onClick={toggleSound}
              aria-label={soundOn ? 'Silenciar' : 'Activar sonido'}
            >
              {soundOn ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
            </button>
          </div>
        </MotionConfig>
      </SoundContext.Provider>
    </InvitationProjectProvider>
  )
}

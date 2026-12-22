import { motion } from 'framer-motion'
import { useState } from 'react'
import { useInvitationProject } from '../../../core/hooks/useInvitationProject.js'
import { BatBurst } from '../components/Effects.jsx'
import { Candle, Cobweb, Pumpkin } from '../components/Illustrations.jsx'
import { EASE } from '../utils/motion.js'
import { getPartyDateParts } from '../utils/partyDate.js'
import { useSfx } from '../utils/soundContext.js'

const MIN_LINE = 9

/**
 * Junta palabras cortas para que el título ocupe pocas líneas y salga grande.
 * @param {string} text
 */
function splitTitle(text) {
  const words = text.trim().split(/\s+/)
  const limit = Math.max(MIN_LINE, ...words.map((word) => word.length))
  return words.reduce((lines, word) => {
    const last = lines.at(-1)
    if (last && `${last} ${word}`.length <= limit) lines[lines.length - 1] = `${last} ${word}`
    else lines.push(word)
    return lines
  }, /** @type {string[]} */ ([]))
}

/** Título con letras que quedan colgando al tocarlas. @param {{ text: string }} props */
function HauntedTitle({ text }) {
  const [loose, setLoose] = useState(/** @type {string[]} */ ([]))
  const lines = splitTitle(text)
  const longest = Math.max(...lines.map((line) => line.length), 5)

  function toggle(id) {
    setLoose((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  return (
    <h1 className="hw-title-main" style={{ '--letters': longest, '--rows': lines.length }} aria-label={text}>
      {lines.map((line, w) => (
        <motion.span
          key={`${line}-${w}`}
          className="hw-title-word"
          aria-hidden="true"
          initial={{ opacity: 0, y: 50, rotate: w % 2 ? 4 : -4 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.35 + w * 0.16 }}
        >
          {[...line].map((letter, i) => (
            <span
              key={i}
              className={loose.includes(`${w}-${i}`) ? 'is-loose' : ''}
              onClick={() => toggle(`${w}-${i}`)}
            >
              {letter}
            </span>
          ))}
        </motion.span>
      ))}
    </h1>
  )
}

export function HeroSection() {
  const project = useInvitationProject()
  const sfx = useSfx()
  const date = getPartyDateParts(project.fechaIso)
  const [laughs, setLaughs] = useState(0)
  const [laughing, setLaughing] = useState(false)

  function laugh() {
    if (laughing) return
    sfx('cackle')
    setLaughs((count) => count + 1)
    setLaughing(true)
    window.setTimeout(() => setLaughing(false), 1100)
  }

  return (
    <section className="hw-hero">
      <Cobweb className="hw-cobweb--tl" />
      <Cobweb className="hw-cobweb--tr" />

      <div className="hw-hero-text">
        <p className="hw-hero-host">Una fiesta de {project.novia}</p>
        <HauntedTitle text={project.novio || 'Noche de Halloween'} />
        <p className="hw-hero-date">{date ? `${date.weekday} ${date.day} de ${date.month}` : project.fechaLabel}</p>
      </div>

      <motion.div
        className="hw-hero-pumpkin"
        initial={{ y: '70%' }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 55, damping: 12, delay: 0.5 }}
      >
        <button type="button" onClick={laugh} aria-label="Hacer reír a la calabaza">
          <Pumpkin laughing={laughing} />
        </button>
        {laughs > 0 ? <BatBurst key={laughs} count={9} /> : null}
      </motion.div>

      <div className="hw-candles hw-candles--l">
        <Candle height="5.5rem" />
        <Candle height="8.5rem" />
      </div>
      <div className="hw-candles hw-candles--r">
        <Candle height="7.5rem" />
        <Candle height="4.5rem" />
      </div>
      <div className="hw-table" aria-hidden="true" />
    </section>
  )
}

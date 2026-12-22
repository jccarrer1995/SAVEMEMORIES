/**
 * Cara del osito, centrada en (0, 0). Va dentro de un <svg>.
 * @param {{ asleep?: boolean }} props
 */
function BearFace({ asleep = false }) {
  return (
    <g>
      <circle cx="-29" cy="-27" r="14" fill="#c08a5e" />
      <circle cx="29" cy="-27" r="14" fill="#c08a5e" />
      <circle cx="-29" cy="-26" r="7.5" fill="#f0c4a4" />
      <circle cx="29" cy="-26" r="7.5" fill="#f0c4a4" />
      <ellipse rx="42" ry="37" fill="#cf9a6c" />
      <ellipse cy="13" rx="18" ry="13.5" fill="#f5dcc0" />
      <circle cx="-27" cy="10" r="7" fill="#ec8d78" opacity="0.5" />
      <circle cx="27" cy="10" r="7" fill="#ec8d78" opacity="0.5" />
      {asleep ? (
        <path
          d="M-22-3q6 6 12 0M10-3q6 6 12 0"
          fill="none"
          stroke="#4a3226"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : (
        <g className="bb-blink" fill="#4a3226">
          <circle cx="-16" cy="-3" r="4" />
          <circle cx="16" cy="-3" r="4" />
        </g>
      )}
      <ellipse cy="6.5" rx="6" ry="4.2" fill="#4a3226" />
      <path d="M0 10v4m-6 1q3 4 6 0q3 4 6 0" fill="none" stroke="#4a3226" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  )
}

/** Luna creciente con el osito dormido. @param {{ className?: string }} props */
export function SleepingMoon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 320 320" aria-hidden="true">
      <path d="M205 43A125 125 0 1 0 277 205A92 92 0 1 1 205 43Z" fill="#f8dc93" />
      <path
        d="M205 43A125 125 0 1 0 277 205A110 110 0 1 1 205 43Z"
        fill="#efc56d"
        opacity="0.55"
      />
      <circle cx="66" cy="150" r="10" fill="#e9bb60" opacity="0.6" />
      <circle cx="88" cy="196" r="6" fill="#e9bb60" opacity="0.6" />
      <g className="bb-breathe">
        <ellipse cx="205" cy="212" rx="50" ry="32" fill="#c08a5e" transform="rotate(-8 205 212)" />
        <path d="M160 222q42 36 92-14l6 22q-46 44-96 16Z" fill="#7fa9c4" />
        <path d="M160 222q42 36 92-14" fill="none" stroke="#fff6e4" strokeWidth="6" strokeLinecap="round" />
        <g transform="translate(158 182) rotate(-14) scale(0.98)">
          <BearFace asleep />
          <path d="M-33-24Q-8-78 46-62Q34-48 33-24Q0-38-33-24Z" fill="#e8806a" />
          <path d="M-36-22Q0-40 36-22" fill="none" stroke="#fff6e4" strokeWidth="10" strokeLinecap="round" />
          <circle cx="49" cy="-60" r="9" fill="#fff6e4" />
        </g>
      </g>
    </svg>
  )
}

/** Globo aerostático de papel con el osito a bordo. @param {{ className?: string }} props */
export function BearBalloon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 300 452" aria-hidden="true">
      <path
        d="M150 8C238 8 288 74 288 146C288 222 212 262 188 312H112C88 262 12 222 12 146C12 74 62 8 150 8Z"
        fill="#e8806a"
      />
      <path
        d="M150 8C206 8 236 74 236 146C236 222 188 262 175 312H125C112 262 64 222 64 146C64 74 94 8 150 8Z"
        fill="#fff3dc"
      />
      <path
        d="M150 8C174 8 188 74 188 146C188 222 166 262 161 312H139C134 262 112 222 112 146C112 74 126 8 150 8Z"
        fill="#f5cf7a"
      />
      <path
        d="M150 8C238 8 288 74 288 146C288 222 212 262 188 312H158C196 250 246 200 240 128C235 66 196 20 150 8Z"
        fill="#7a2f3a"
        opacity="0.1"
      />
      <path d="M44 74C62 42 88 26 112 20" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.4" />
      <path
        d="M15 170q17 26 34 14q18 26 38 10q18 24 40 8q23 20 46 0q22 16 40-8q20 16 38-10q17 12 34-14"
        fill="none"
        stroke="#7fa9c4"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M110 306h80v13a5 5 0 0 1-5 5h-70a5 5 0 0 1-5-5Z" fill="#b85a4a" />
      <path d="M117 322 108 392M183 322l9 70M139 322l-6 70M161 322l6 70" stroke="#8d6748" strokeWidth="2.5" />
      <g transform="translate(150 366) scale(0.92)">
        <BearFace />
      </g>
      <path d="M98 390h104l-9 50a10 10 0 0 1-10 8h-66a10 10 0 0 1-10-8Z" fill="#c8955f" />
      <path
        d="M103 412h94M106 430h88M124 396l5 50M150 396v50M176 396l-5 50"
        stroke="#a87443"
        strokeWidth="3"
        opacity="0.65"
      />
      <rect x="92" y="384" width="116" height="13" rx="6.5" fill="#a87443" />
      <circle cx="122" cy="386" r="10.5" fill="#cf9a6c" />
      <circle cx="178" cy="386" r="10.5" fill="#cf9a6c" />
    </svg>
  )
}

/** @param {{ className?: string }} props */
export function Star({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 9 61 35l28 3-21 19 6 28-24-14-24 14 6-28-21-19 28-3Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Globo de fiesta con su hilo. @param {{ className?: string, color: string }} props */
export function PartyBalloon({ className = '', color }) {
  return (
    <svg className={className} viewBox="0 0 120 210" aria-hidden="true">
      <path d="M60 140q-14 18 0 34t0 34" fill="none" stroke="#2f3a63" strokeOpacity="0.35" strokeWidth="2" />
      <path d="M50 146 60 132l10 14Z" fill={color} stroke={color} strokeWidth="4" strokeLinejoin="round" />
      <path d="M60 6C92 6 112 32 112 66C112 104 84 136 60 136C36 136 8 104 8 66C8 32 28 6 60 6Z" fill={color} />
      <path
        d="M60 6C92 6 112 32 112 66C112 104 84 136 60 136C92 112 104 60 60 6Z"
        fill="#2f3a63"
        opacity="0.09"
      />
      <path d="M26 58C27 42 34 30 45 24" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}

/** Regalo cuya tapa salta al aparecer en pantalla (ver .bb-gift en CSS). */
export function GiftBox() {
  return (
    <svg className="bb-gift" viewBox="0 0 220 210" aria-hidden="true">
      <g className="bb-gift-hearts" fill="#e8806a">
        <path d="M108 84c-16-10-20-20-13-26 6-5 12-1 13 4 2-5 8-9 13-4 7 6 3 16-13 26Z" />
        <path d="M68 92c-10-6-13-13-8-17 4-3 7 0 8 3 1-3 5-6 9-3 4 4 1 11-9 17Z" fill="#f5cf7a" />
        <path d="M152 92c-10-6-13-13-8-17 4-3 7 0 8 3 1-3 5-6 9-3 4 4 1 11-9 17Z" fill="#7fa9c4" />
      </g>
      <path d="M36 112h148v80a10 10 0 0 1-10 10H46a10 10 0 0 1-10-10Z" fill="#a8cbb8" />
      <path d="M36 112h148v14H36Z" fill="#2f3a63" opacity="0.1" />
      <path d="M96 112h28v90H96Z" fill="#fff3dc" />
      <g className="bb-gift-lid">
        <rect x="26" y="84" width="168" height="32" rx="8" fill="#93bba6" />
        <path d="M96 84h28v32H96Z" fill="#fff3dc" />
        <path
          d="M110 82C84 80 66 66 74 50C82 36 106 52 110 82C114 52 138 36 146 50C154 66 136 80 110 82Z"
          fill="none"
          stroke="#e8806a"
          strokeWidth="11"
          strokeLinejoin="round"
        />
        <circle cx="110" cy="80" r="9" fill="#d56a55" />
      </g>
    </svg>
  )
}

const GARMENTS = [
  { fill: '#f3b9a6', d: 'M38 8C44 20 76 20 82 8L110 24 99 50 86 43V84C86 100 72 106 70 120H50C48 106 34 100 34 84V43L21 50 10 24Z' },
  { fill: '#a8cbb8', d: 'M60 120C24 120 12 90 21 60C26 42 32 26 38 8C42 30 50 40 60 40C70 40 78 30 82 8C88 26 94 42 99 60C108 90 96 120 60 120Z' },
  { fill: '#f5d68b', d: 'M26 8H94L101 118H69L60 62 51 118H19Z' },
  { fill: '#a9c9dd', d: 'M34 8H82L108 34 96 52 86 46V112Q60 124 34 112V46L24 52 12 34Z' },
]

/** Ropita colgada con pinzas. @param {{ index: number }} props */
export function Garment({ index }) {
  const { fill, d } = GARMENTS[index % GARMENTS.length]
  return (
    <svg className="bb-garment" viewBox="0 0 120 128" aria-hidden="true">
      <path d={d} fill={fill} stroke={fill} strokeWidth="6" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="2" strokeDasharray="4 5" transform="translate(6 7) scale(0.9)" />
      <rect x="34" y="-6" width="8" height="24" rx="3" fill="#c8955f" />
      <rect x="78" y="-6" width="8" height="24" rx="3" fill="#c8955f" />
    </svg>
  )
}

const CLOUD_PUFFS = [
  [
    [40, 92, 74], [150, 70, 80], [265, 96, 66], [380, 62, 92], [510, 88, 72], [630, 58, 94],
    [765, 90, 76], [885, 66, 88], [1010, 96, 68], [1120, 60, 94], [1255, 88, 74], [1380, 66, 90],
  ],
  [
    [10, 70, 88], [130, 98, 62], [240, 64, 90], [375, 92, 70], [490, 60, 92], [620, 94, 68],
    [735, 64, 90], [865, 96, 66], [980, 58, 94], [1110, 92, 72], [1235, 64, 88], [1365, 92, 72], [1440, 70, 70],
  ],
]

/**
 * Franja de nubes de papel. Sirve de separador entre secciones.
 * @param {{ className?: string, color: string, variant?: 0 | 1 }} props
 */
export function CloudBank({ className = '', color, variant = 0 }) {
  return (
    <svg className={`bb-clouds ${className}`} viewBox="0 0 1440 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill={color}>
        {CLOUD_PUFFS[variant].map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy + 38} r={r} />
        ))}
        <rect y="112" width="1440" height="40" />
      </g>
    </svg>
  )
}

/** Nube suelta. @param {{ className?: string }} props */
export function Cloud({ className = '' }) {
  return (
    <svg className={`bb-cloud ${className}`} viewBox="0 0 200 100" aria-hidden="true">
      <g fill="currentColor">
        <circle cx="48" cy="66" r="28" />
        <circle cx="88" cy="46" r="38" />
        <circle cx="132" cy="54" r="32" />
        <circle cx="162" cy="72" r="22" />
        <rect x="42" y="60" width="124" height="34" rx="17" />
      </g>
    </svg>
  )
}

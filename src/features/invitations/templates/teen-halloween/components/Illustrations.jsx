const BAT = 'M50 22C46 12 47 8 44 4L41 10H59L56 4C53 8 54 12 50 22Z'

/** Murciélago que aletea. @param {{ className?: string }} props */
export function Bat({ className = '' }) {
  return (
    <svg className={`hw-bat ${className}`} viewBox="0 0 100 60" aria-hidden="true">
      <g className="hw-wing hw-wing--l">
        <path d="M50 18C36 4 18 2 2 14C12 16 14 24 14 32C20 26 27 28 30 36C35 30 42 32 50 44Z" />
      </g>
      <g className="hw-wing hw-wing--r">
        <path d="M50 18C64 4 82 2 98 14C88 16 86 24 86 32C80 26 73 28 70 36C65 30 58 32 50 44Z" />
      </g>
      <ellipse cx="50" cy="28" rx="7" ry="15" />
      <path d={BAT} transform="translate(0 6)" />
    </svg>
  )
}

/** Par de ojos cuyas pupilas siguen al invitado. */
function Eyes({ x: cx = 0, y, gap, r, color = '#f6ecd0', pupil = '#12100e' }) {
  return (
    <g className="hw-eyes">
      {[-gap, gap].map((x) => (
        <g key={x} transform={`translate(${cx + x} ${y})`}>
          <circle r={r} fill={color} />
          <circle className="hw-pupil" r={r * 0.46} fill={pupil} style={{ '--reach': `${r * 0.46}px` }} />
        </g>
      ))}
    </g>
  )
}

const WINDOWS = [
  { x: 82, y: 216, w: 26, h: 42, at: 1 },
  { x: 82, y: 320, w: 26, h: 46, at: 3 },
  { x: 146, y: 282, w: 30, h: 48, at: 2 },
  { x: 224, y: 282, w: 30, h: 48, at: 1 },
  { x: 298, y: 258, w: 26, h: 42, at: 2 },
  { x: 298, y: 356, w: 26, h: 46, at: 3 },
]

/**
 * Mansión. Con cada golpe (`stage`) se asoman más ojos; en 3 se abre la puerta.
 * @param {{ stage: number }} props
 */
export function Mansion({ stage }) {
  return (
    <svg className="hw-mansion" viewBox="0 0 400 520" aria-hidden="true">
      <defs>
        <linearGradient id="hw-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#23403f" />
          <stop offset="1" stopColor="#0d1b1c" />
        </linearGradient>
      </defs>
      <path d="M252 244V132H276V244Z" fill="#132627" />
      <path d="M62 186H130V492H62Z" fill="url(#hw-wall)" />
      <path d="M276 226H346V492H276Z" fill="url(#hw-wall)" />
      <path d="M108 244H294V492H108Z" fill="#1b3231" />
      <path d="M46 194C70 160 86 122 93 62L97 62C104 122 122 160 146 192Z" fill="#0a1516" />
      <path d="M262 234C286 206 302 176 309 122L313 122C320 176 338 206 360 232Z" fill="#0a1516" />
      <path d="M92 252C140 226 178 190 199 146C222 190 262 226 310 250Z" fill="#0a1516" />
      <path d="M95 62V42M311 122V102" stroke="#0a1516" strokeWidth="3" />
      <path d="M95 46l16-5-16-6ZM311 106l16-5-16-6Z" fill="#ef7a26" />
      <circle cx="200" cy="212" r="15" fill="#f2a43c" />
      <path d="M200 197v30M185 212h30" stroke="#0a1516" strokeWidth="3" />

      {WINDOWS.map((win) => {
        const awake = stage >= win.at
        return (
          <g key={`${win.x}-${win.y}`} transform={`translate(${win.x} ${win.y})`}>
            <path
              d={`M0 ${win.h}V${win.w / 2}a${win.w / 2} ${win.w / 2} 0 0 1 ${win.w} 0V${win.h}Z`}
              fill={awake ? '#060c0c' : '#f2a43c'}
              className={awake ? '' : 'hw-window-lit'}
            />
            {awake ? (
              <g transform={`translate(${win.w / 2} 0)`} className="hw-peek">
                <Eyes y={win.h * 0.52} gap={5.4} r={4.2} color="#c8ec5a" />
              </g>
            ) : (
              <path d={`M${win.w / 2} 0V${win.h}M0 ${win.h * 0.55}H${win.w}`} stroke="#0a1516" strokeWidth="2.5" />
            )}
            <path d={`M-4 ${win.h}h${win.w + 8}v5h-${win.w + 8}Z`} fill="#0a1516" />
          </g>
        )
      })}

      <path d="M150 404 200 368 250 404Z" fill="#0a1516" />
      <path d="M158 404h8v86h-8ZM234 404h8v86h-8Z" fill="#0a1516" />
      <path d="M174 492V434a26 26 0 0 1 52 0V492Z" fill="#ffcf6b" />
      <g className={`hw-door ${stage >= 3 ? 'is-open' : ''}`}>
        <path d="M174 492V434a26 26 0 0 1 52 0V492Z" fill="#7d2620" />
        <path d="M187 412V492M200 408V492M213 412V492" stroke="#57170f" strokeWidth="2" />
        <circle cx="200" cy="446" r="6.5" fill="none" stroke="#e8c26a" strokeWidth="3" />
        <circle cx="200" cy="438" r="3.6" fill="#e8c26a" />
      </g>
      <path d="M150 490h100v8H150ZM140 498h120v9H140ZM130 507h140v13H130Z" fill="#0a1516" />
    </svg>
  )
}

/** Árbol seco. @param {{ className?: string }} props */
export function DeadTree({ className = '' }) {
  return (
    <svg className={`hw-tree ${className}`} viewBox="0 0 200 320" aria-hidden="true">
      <g fill="none" stroke="#071011" strokeLinecap="round" strokeLinejoin="round">
        <path d="M96 320C104 250 86 220 98 150" strokeWidth="20" />
        <path d="M98 170C96 120 118 92 112 36" strokeWidth="11" />
        <path d="M97 190C70 160 48 156 22 124M52 150C52 128 40 116 38 96M104 130C134 110 150 104 176 66M144 104C164 104 176 110 188 104M112 74C100 56 92 48 92 24" strokeWidth="6" />
      </g>
    </svg>
  )
}

/** Calabaza tallada que mira al invitado. @param {{ laughing: boolean }} props */
export function Pumpkin({ laughing }) {
  return (
    <svg className={`hw-pumpkin ${laughing ? 'is-laughing' : ''}`} viewBox="0 0 400 350" aria-hidden="true">
      <defs>
        <radialGradient id="hw-glow" cx="0.5" cy="0.6" r="0.6">
          <stop offset="0" stopColor="#fff3a8" />
          <stop offset="0.6" stopColor="#ffc53d" />
          <stop offset="1" stopColor="#f08a1d" />
        </radialGradient>
      </defs>
      <path d="M186 74C182 44 164 34 172 12L204 4C202 28 222 42 220 74Z" fill="#5c7a35" />
      <path d="M214 34C244 14 262 30 284 14" fill="none" stroke="#5c7a35" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="76" cy="206" rx="74" ry="116" fill="#b84a10" />
      <ellipse cx="324" cy="206" rx="74" ry="116" fill="#b84a10" />
      <ellipse cx="124" cy="202" rx="82" ry="132" fill="#d65f14" />
      <ellipse cx="276" cy="202" rx="82" ry="132" fill="#d65f14" />
      <ellipse cx="200" cy="202" rx="88" ry="140" fill="#ef7a26" />
      <path d="M150 88C132 130 126 220 146 314M250 88C268 130 274 220 254 314" fill="none" stroke="#b84a10" strokeWidth="4" opacity="0.6" />
      <g className="hw-pumpkin-face">
        <path d="M82 176 124 112 170 178C142 190 110 190 82 176Z" fill="url(#hw-glow)" />
        <path d="M318 176 276 112 230 178C258 190 290 190 318 176Z" fill="url(#hw-glow)" />
        <path d="M200 186 184 214H216Z" fill="url(#hw-glow)" />
        <g className="hw-pupil" style={{ '--reach': '13px' }} fill="#3a1204">
          <ellipse cx="126" cy="160" rx="11" ry="14" />
          <ellipse cx="274" cy="160" rx="11" ry="14" />
        </g>
        <path
          className="hw-pumpkin-mouth"
          d="M74 226 106 240 112 224 132 246 156 244 162 226 182 250 218 250 238 226 244 244 268 246 288 224 294 240 326 226C312 278 262 306 200 306C138 306 88 278 74 226Z"
          fill="url(#hw-glow)"
        />
        <path d="M150 304V284H172V306ZM226 306V284H248V303Z" fill="#ef7a26" />
      </g>
    </svg>
  )
}

/** Telaraña de esquina (arriba a la izquierda). @param {{ className?: string }} props */
export function Cobweb({ className = '' }) {
  return (
    <svg className={`hw-cobweb ${className}`} viewBox="0 0 160 160" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M0 0 156 30M0 0 128 84M0 0 84 128M0 0 30 156" />
        <path d="M44 0Q38 5 43 8Q34 14 36 24Q26 26 24 36Q14 34 8 43Q5 38 0 44" />
        <path d="M86 0Q76 8 84 16Q66 26 70 46Q50 50 46 70Q26 66 16 84Q8 76 0 86" />
        <path d="M130 0Q116 12 127 24Q100 40 107 70Q76 76 70 107Q40 100 24 127Q12 116 0 130" />
      </g>
    </svg>
  )
}

/** @param {{ className?: string }} props */
export function Spider({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 100 80" aria-hidden="true">
      <g fill="none" stroke="#141010" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path className="hw-legs" d="M38 38 18 22 6 32M36 44 14 42 3 56M38 50 20 60 14 76M62 38 82 22 94 32M64 44 86 42 97 56M62 50 80 60 86 76" />
      </g>
      <circle cx="50" cy="44" r="21" fill="#141010" />
      <g transform="translate(50 42)">
        <Eyes y={0} gap={7.5} r={6.4} />
      </g>
    </svg>
  )
}

/** @param {{ className?: string }} props */
export function Ghost({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 160 190" aria-hidden="true">
      <path
        d="M80 8C120 8 140 40 140 82V164C140 184 124 184 116 170C108 184 92 184 80 170C68 184 52 184 44 170C36 184 20 184 20 164V82C20 40 40 8 80 8Z"
        fill="#f6ecd0"
      />
      <path d="M118 28C134 44 140 62 140 82V164C140 184 124 184 116 170C126 130 132 70 118 28Z" fill="#c9bf9f" opacity="0.6" />
      <g transform="translate(80 72)">
        <Eyes y={0} gap={21} r={12} color="#141010" pupil="#f6ecd0" />
      </g>
      <ellipse className="hw-ghost-mouth" cx="80" cy="108" rx="11" ry="15" fill="#141010" />
      <circle cx="44" cy="98" r="8" fill="#ef7a26" opacity="0.45" />
      <circle cx="116" cy="98" r="8" fill="#ef7a26" opacity="0.45" />
    </svg>
  )
}

function VampireFace() {
  return (
    <>
      <path d="M22 196C28 146 58 140 80 140C102 140 132 146 138 196Z" fill="#141010" />
      <path d="M36 150 28 96 62 136ZM124 150 132 96 98 136Z" fill="#a3221c" />
      <ellipse cx="80" cy="92" rx="37" ry="47" fill="#d8dcc4" />
      <path d="M40 96C34 34 66 32 80 34C94 32 126 34 120 96C116 74 104 64 94 62L80 76 66 62C56 64 44 74 40 96Z" fill="#141010" />
      <Eyes x={80} y={92} gap={15} r={8} />
      <path d="M55 78 74 83M105 78 86 83" stroke="#141010" strokeWidth="4" strokeLinecap="round" />
      <path d="M64 116Q80 125 96 116" fill="none" stroke="#7d2620" strokeWidth="4" strokeLinecap="round" />
      <path d="M68 118l4 11 4-9ZM84 120l4 9 4-11Z" fill="#fff" />
    </>
  )
}

function WitchFace() {
  return (
    <>
      <path d="M34 96C22 150 34 176 26 196H134C126 176 138 150 126 96Z" fill="#c2521a" />
      <ellipse cx="80" cy="106" rx="35" ry="42" fill="#9dbb55" />
      <path d="M18 80C52 66 108 66 142 80L138 88C108 78 52 78 22 88Z" fill="#141010" />
      <path d="M48 76C60 52 66 30 96 4C92 30 104 52 112 76C92 70 68 70 48 76Z" fill="#141010" />
      <path d="M50 70C70 63 92 63 110 70L112 77C92 70 68 70 48 76Z" fill="#ef7a26" />
      <Eyes x={80} y={100} gap={15} r={8.5} />
      <path d="M78 106 72 124 86 122" fill="#7f9b3f" />
      <circle cx="98" cy="126" r="3" fill="#5f7a2c" />
      <path d="M62 134Q82 146 98 132" fill="none" stroke="#3d4f1c" strokeWidth="4" strokeLinecap="round" />
    </>
  )
}

function SkullFace() {
  return (
    <>
      <path d="M30 196C36 160 60 154 80 154C100 154 124 160 130 196Z" fill="#33524f" />
      <path d="M80 34C116 34 128 62 124 92C122 108 112 112 110 122V142H50V122C48 112 38 108 36 92C32 62 44 34 80 34Z" fill="#f1e6c6" />
      <circle cx="62" cy="88" r="16" fill="#141010" />
      <circle cx="98" cy="88" r="16" fill="#141010" />
      <Eyes x={80} y={88} gap={18} r={7} color="#ffc53d" />
      <path d="M80 104l-7 13h14Z" fill="#141010" />
      <path d="M62 128V142M74 128V142M86 128V142M98 128V142" stroke="#141010" strokeWidth="3" />
      <path d="M50 38C60 14 104 14 112 38Z" fill="#a3221c" />
    </>
  )
}

const FACES = { vampiro: VampireFace, bruja: WitchFace, calavera: SkullFace }

/** Retrato de la pared: la mirada sigue al invitado. @param {{ who: keyof typeof FACES }} props */
export function Portrait({ who }) {
  const Face = FACES[who]
  return (
    <svg viewBox="0 0 160 200" aria-hidden="true">
      <defs>
        <clipPath id={`hw-clip-${who}`}>
          <ellipse cx="80" cy="100" rx="66" ry="86" />
        </clipPath>
      </defs>
      <ellipse cx="80" cy="100" rx="79" ry="99" fill="#8a5f22" />
      <ellipse cx="80" cy="100" rx="74" ry="94" fill="#d9a94e" />
      <ellipse cx="80" cy="100" rx="66" ry="86" fill="#4f3a2c" />
      <g clipPath={`url(#hw-clip-${who})`}>
        <Face />
      </g>
    </svg>
  )
}

/** Mano que sale de la tumba. */
export function ZombieHand() {
  return (
    <svg className="hw-hand" viewBox="0 0 80 110" aria-hidden="true">
      <path
        d="M28 110V72L10 50C6 44 14 38 19 44L29 54V18C29 10 39 10 39 18V44V12C39 4 49 4 49 12V46V18C50 10 59 11 59 19V50V32C60 25 69 26 69 33V68C69 82 60 86 58 110Z"
        fill="#8fae4a"
        stroke="#5f7a2c"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Caldero burbujeante. @param {{ brewing: boolean }} props */
export function Cauldron({ brewing }) {
  return (
    <svg className={`hw-cauldron ${brewing ? 'is-brewing' : ''}`} viewBox="0 0 300 270" aria-hidden="true">
      <g className="hw-bubbles" fill="#b8e64c">
        <circle cx="96" cy="66" r="13" />
        <circle cx="150" cy="58" r="19" />
        <circle cx="198" cy="66" r="11" />
        <circle cx="122" cy="60" r="8" />
        <circle cx="176" cy="54" r="7" />
      </g>
      <path d="M36 92C16 178 70 236 150 236C230 236 284 178 264 92Z" fill="#141c1d" />
      <path d="M54 116C46 168 66 202 96 218" fill="none" stroke="#3c5553" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="150" cy="86" rx="128" ry="25" fill="#26393a" />
      <ellipse cx="150" cy="84" rx="108" ry="17" fill="#9bd13c" />
      <path d="M210 88C214 116 206 128 214 146C218 156 230 152 228 140C224 122 236 112 236 86Z" fill="#9bd13c" />
      <path d="M22 112a20 20 0 0 0 10 34M278 112a20 20 0 0 1-10 34" fill="none" stroke="#26393a" strokeWidth="10" strokeLinecap="round" />
      <path d="M82 226 70 250M218 226 230 250" stroke="#141c1d" strokeWidth="14" strokeLinecap="round" />
      <g className="hw-flames" fill="#ef7a26">
        <path d="M58 268C40 232 78 222 72 184C104 210 112 240 100 268ZM200 268C186 236 222 220 226 180C250 214 262 238 244 268Z" />
        <path d="M94 268C76 226 122 214 114 172C156 204 162 242 146 268ZM146 268C134 232 176 220 172 184C206 212 214 244 198 268Z" fill="#ffc53d" />
      </g>
    </svg>
  )
}

const DRIP_WIDTHS = [52, 34, 66, 40, 58, 30, 72, 44, 54, 36, 62, 48, 40, 70, 34, 56, 44, 64, 38, 58]
const DRIP_LENGTHS = [40, 88, 24, 62, 104, 30, 52, 96, 20, 70, 44, 110, 28, 58, 90, 36, 76, 22, 98, 48]
const DRIP_TOTAL = DRIP_WIDTHS.reduce((sum, width) => sum + width, 0)

const DRIP_PATH = (() => {
  let d = 'M0 0V14'
  DRIP_WIDTHS.forEach((width, i) => {
    const drip = width * 0.62
    const side = (width - drip) / 2
    const length = 14 + DRIP_LENGTHS[i]
    d += `q0 8 ${side / 2} 8q${side / 2} 0 ${side / 2} 10V${length}a${drip / 2} ${drip / 2} 0 0 0 ${drip} 0V32q0 -10 ${side / 2} -10q${side / 2} 0 ${side / 2} -8`
  })
  return `${d}V0H0Z`
})()

/** Borde que chorrea sobre la sección siguiente. @param {{ color: string }} props */
export function Drips({ color }) {
  return (
    <svg className="hw-drips" viewBox={`0 0 ${DRIP_TOTAL} 150`} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path d={DRIP_PATH} fill={color} />
    </svg>
  )
}

/** Vela que titila. @param {{ height: number }} props */
export function Candle({ height }) {
  return (
    <span className="hw-candle" style={{ height }} aria-hidden="true">
      <i />
    </span>
  )
}

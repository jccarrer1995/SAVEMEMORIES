/**
 * Pieza que acompaña al teléfono en la vitrina de plantillas: evoca la apertura
 * de cada invitación (sobre, puertas de salón, pase VIP, noche con luna o puerta embrujada). Decorativa.
 * @param {{ templateId: string }} props
 */
export function TemplateKeepsake({ templateId }) {
  const Piece = PIECES[templateId] ?? BodaEnvelope
  return (
    <svg className="sm-showcase-keepsake" viewBox="0 0 200 270" aria-hidden focusable="false">
      <Piece />
    </svg>
  )
}

/**
 * @param {{ id: string, light: string, base: string, dark: string, children: import('react').ReactNode }} props
 */
function Envelope({ id, light, base, dark, children }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={base} />
        </linearGradient>
        <linearGradient id={`${id}-flap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={base} />
          <stop offset="1" stopColor={light} />
        </linearGradient>
      </defs>
      <rect width="200" height="270" rx="7" fill={`url(#${id}-body)`} />
      <path d="M0 263 100 158 200 263a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7Z" fill={dark} opacity="0.16" />
      <path d="M0 10 92 160q8 11 16 0L200 10v7l-92 151q-8 11-16 0L0 17Z" fill={dark} opacity="0.35" />
      <path d="M0 7a7 7 0 0 1 7-7h186a7 7 0 0 1 7 7L108 156q-8 11-16 0Z" fill={`url(#${id}-flap)`} />
      <path d="M0 7 92 156q8 11 16 0L200 7" fill="none" stroke="#fff" strokeOpacity="0.35" />
      {children}
    </>
  )
}

/**
 * @param {{ id: string, cy: number, light: string, base: string, dark: string, children: import('react').ReactNode }} props
 */
function Seal({ id, cy, light, base, dark, children }) {
  return (
    <>
      <defs>
        <radialGradient id={id} cx="0.35" cy="0.28" r="0.8">
          <stop offset="0" stopColor={light} />
          <stop offset="0.5" stopColor={base} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
      </defs>
      <circle cx="101" cy={cy + 4} r="29" fill="#000" opacity="0.16" />
      <circle cx="100" cy={cy} r="29" fill={`url(#${id})`} />
      <circle cx="100" cy={cy} r="22.5" fill="none" stroke={dark} strokeOpacity="0.55" />
      {children}
    </>
  )
}

function BodaEnvelope() {
  return (
    <Envelope id="ks-boda" light="#a3b18e" base="#8a9a76" dark="#3f4c33">
      <Seal id="ks-boda-seal" cy={150} light="#f0d48a" base="#d4ad56" dark="#94732c">
        <text x="100" y="156" textAnchor="middle" fontSize="17" fill="#6b5019" fontFamily="Instrument Serif, serif" fontStyle="italic">
          V&amp;M
        </text>
      </Seal>
    </Envelope>
  )
}

/** Noche con luna y la estrella que se jala para abrir. */
function MoonNight() {
  return (
    <>
      <defs>
        <linearGradient id="ks-baby" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f2850" />
          <stop offset="1" stopColor="#5a6296" />
        </linearGradient>
        <clipPath id="ks-baby-clip">
          <rect width="200" height="270" rx="7" />
        </clipPath>
      </defs>
      <g clipPath="url(#ks-baby-clip)">
        <rect width="200" height="270" fill="url(#ks-baby)" />
        <g fill="#fff3cf">
          {[[70, 24], [188, 60], [62, 120], [96, 176], [182, 176], [120, 20], [60, 190]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />
          ))}
        </g>
        <path d="M122 46A47 47 0 1 0 149 107A35 35 0 1 1 122 46Z" fill="#f8dc93" />
        <path d="M164 0v112" stroke="#fff8ea" strokeOpacity="0.6" strokeWidth="1.5" />
        <path
          d="m164 113 6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2Z"
          fill="#f8dc93"
          stroke="#f8dc93"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <g fill="#4a5688">
          {[[20, 250, 34], [72, 238, 38], [128, 250, 34], [182, 236, 40]].map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
        </g>
        <g fill="#fff8ea">
          {[[0, 274, 34], [50, 268, 32], [100, 276, 36], [152, 266, 33], [200, 274, 34]].map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
        </g>
      </g>
    </>
  )
}

function PalaceDoors() {
  return (
    <>
      <defs>
        <linearGradient id="ks-xv-door" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2b3d63" />
          <stop offset="1" stopColor="#131a2b" />
        </linearGradient>
      </defs>
      <rect width="200" height="270" rx="7" fill="url(#ks-xv-door)" />
      <g fill="none" stroke="#c8a76c">
        <path d="M100 0v270" strokeOpacity="0.7" />
        {[14, 112].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M0 160V52a37 37 0 0 1 74 0v108Z" />
            <path d="M6 154V53a31 31 0 0 1 62 0v101Z" strokeOpacity="0.45" />
            <path d="M0 180h74v74H0Z" />
            <path d="M6 186h62v62H6Z" strokeOpacity="0.45" />
          </g>
        ))}
      </g>
      <Seal id="ks-xv-seal" cy={135} light="#f3dfb0" base="#d0ab68" dark="#93713a">
        <text x="100" y="142" textAnchor="middle" fontSize="20" fill="#5d451c" fontFamily="Instrument Serif, serif">
          XV
        </text>
      </Seal>
    </>
  )
}

function VipPass() {
  return (
    <>
      <defs>
        <linearGradient id="ks-dsp" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8f66ff" />
          <stop offset="1" stopColor="#5a2fd6" />
        </linearGradient>
      </defs>
      <path
        d="M14 0h172a14 14 0 0 1 14 14v162a13 13 0 0 0 0 26v54a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14v-54a13 13 0 0 0 0-26V14A14 14 0 0 1 14 0Z"
        fill="url(#ks-dsp)"
      />
      <path d="M20 189h160" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" />
      <g textAnchor="middle" fontFamily="Geist, sans-serif" fontWeight="600">
        <text x="112" y="44" fontSize="13" letterSpacing="3" fill="#ffe066">
          PASE
        </text>
        <text x="112" y="104" fontSize="58" letterSpacing="-1" fill="#cdf564">
          VIP
        </text>
        <text x="112" y="152" fontSize="30">
          💃
        </text>
      </g>
      <g fill="#fff">
        {[0, 7, 11, 20, 26, 31, 41, 46, 54, 60, 69, 73, 82, 90, 95].map((x, i) => (
          <rect key={x} x={64 + x} y="212" width={i % 3 === 0 ? 4 : 2} height="34" />
        ))}
      </g>
    </>
  )
}

/** La puerta de la mansión: entreabierta y con alguien mirando. */
function HauntedDoor() {
  return (
    <>
      <defs>
        <linearGradient id="ks-hw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12292a" />
          <stop offset="1" stopColor="#23504c" />
        </linearGradient>
      </defs>
      <rect width="200" height="270" rx="7" fill="url(#ks-hw)" />
      <path d="M52 270V112a56 56 0 0 1 112 0v158Z" fill="#0a1516" />
      <path d="M62 270V112a46 46 0 0 1 92 0v158Z" fill="#ffc53d" />
      <path d="M62 270V112c0-24 18-44 42-46l22 22v182Z" fill="#7d2620" />
      <path d="M76 84v186M92 72v198M108 74v196" stroke="#57170f" strokeWidth="3" />
      <circle cx="108" cy="158" r="10" fill="none" stroke="#e8c26a" strokeWidth="4" />
      <circle cx="108" cy="146" r="5" fill="#e8c26a" />
      <path d="M126 116h28v60h-28Z" fill="#0a1516" />
      <g>
        <circle cx="134" cy="142" r="6" fill="#c8ec5a" />
        <circle cx="147" cy="142" r="6" fill="#c8ec5a" />
        <circle cx="136" cy="142" r="2.6" fill="#0a1516" />
        <circle cx="149" cy="142" r="2.6" fill="#0a1516" />
      </g>
      <path d="M150 34c6 6 10 4 14-3l3 5h6l3-5c4 7 8 9 14 3-2 14-12 14-20 22-8-8-18-8-20-22Z" fill="#050909" />
    </>
  )
}

/** Fachada a oscuras con una sola ventana encendida. */
function LitWindow() {
  return (
    <>
      <rect width="200" height="270" rx="7" fill="#0b0d10" />
      <rect x="86" y="82" width="62" height="96" fill="#e3b545" />
      <path d="M86 114h62M86 146h62M106.7 82v96M127.3 82v96" stroke="#0b0d10" strokeWidth="4" />
      <path d="M112 178c0-22 1-34 5-37-3-3-4-13 1-13s4 10 1 13c5 3 6 15 6 37Z" fill="#0b0d10" />
      <path d="M80 178h74v5H80Z" fill="#1c2026" />
    </>
  )
}

/** Tarjeta verde profundo con la estrella dorada. */
function StarCard() {
  return (
    <>
      <rect width="200" height="270" rx="7" fill="#12291f" />
      <rect x="12" y="12" width="176" height="246" rx="3" fill="none" stroke="#efc37c" strokeWidth="1.5" />
      <circle cx="118" cy="122" r="42" fill="none" stroke="#efc37c" strokeWidth="1.2" />
      <path d="M118 44l6 72 48 6-48 6-6 98-6-98-48-6 48-6Z" fill="#efc37c" />
      <path d="M118 122l24-24-18 26 18 24-24-20-24 20 18-24-18-26Z" fill="#ffe2ac" />
    </>
  )
}

const PIECES = {
  boda: BodaEnvelope,
  xv: PalaceDoors,
  despedida: VipPass,
  baby: MoonNight,
  'teen-halloween': HauntedDoor,
  'dark-halloween': LitWindow,
  navidad: StarCard,
}

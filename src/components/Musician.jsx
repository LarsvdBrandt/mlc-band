// Geanimeerde SVG-muzikanten. Alle animaties zitten in CSS (styles.css → "MUZIKANTEN").
// Coördinaten: viewBox 0 0 220 250, hoofd op (110,62), schouders op (82,98) en (138,98).

const SKIN = '#f2c6a0'
const INK = '#1d1420'

function Arm({ d, color, hand }) {
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={hand[0]} cy={hand[1]} r="6.5" fill={SKIN} />
    </g>
  )
}

function HairBack({ look }) {
  if (look.hair !== 'long') return null
  return <path d="M86 58 Q84 32 110 32 Q136 32 134 58 L142 118 L78 118 Z" fill={look.hairColor} />
}

function Body({ look, legs = true }) {
  return (
    <g>
      {legs && (
        <g>
          <path d="M82 158 L99 158 L98 232 L83 232 Z" fill={look.legs} />
          <path d="M121 158 L138 158 L137 232 L122 232 Z" fill={look.legs} />
          <ellipse cx="89" cy="234" rx="12" ry="5" fill="#111" />
          <ellipse cx="131" cy="234" rx="12" ry="5" fill="#111" />
        </g>
      )}
      <path d="M76 94 Q110 84 144 94 L148 162 Q110 170 72 162 Z" fill={look.jacket} />
      <path d="M100 90 L110 124 L120 90 Z" fill={look.shirt} />
      <path d="M100 90 L106 140 M120 90 L114 140" stroke="rgba(255,255,255,.12)" strokeWidth="2" fill="none" />
    </g>
  )
}

function HairFront({ look }) {
  const c = look.hairColor
  switch (look.hair) {
    case 'bob':
      return (
        <path
          d="M87 66 Q84 37 110 37 Q136 37 133 66 L133 82 Q127 84 126 74 Q128 58 120 50 Q106 57 94 54 Q92 62 94 74 Q93 84 87 82 Z"
          fill={c}
        />
      )
    case 'long':
      return (
        <g fill={c}>
          <path d="M89 62 Q88 37 110 37 Q132 37 131 62 Q124 47 110 46 Q97 47 89 62 Z" />
          <path d="M88 58 Q81 88 88 114 Q93 116 97 111 Q91 88 93 68 Z" />
          <path d="M132 58 Q139 88 132 114 Q127 116 123 111 Q129 88 127 68 Z" />
        </g>
      )
    case 'curly':
      return (
        <g fill={c}>
          {[[91, 50, 8], [100, 43, 9], [112, 40, 10], [123, 44, 9], [130, 53, 7], [88, 59, 6], [132, 61, 5]].map(
            ([x, y, r]) => <circle key={x + '-' + y} cx={x} cy={y} r={r} />,
          )}
        </g>
      )
    case 'thin':
      return (
        <g fill={c}>
          <path d="M89 64 Q88 50 96 44 L99 50 Q92 55 92 66 Z" />
          <path d="M131 64 Q132 50 124 44 L121 50 Q128 55 128 66 Z" />
          <path d="M100 42 Q110 39 120 42 Q110 44 100 42 Z" />
        </g>
      )
    case 'spiky':
      return (
        <path
          d="M89 60 L91 45 L98 49 L101 37 L108 46 L114 35 L118 46 L126 39 L127 50 L131 60 Q121 50 110 50 Q99 50 89 60 Z"
          fill={c}
        />
      )
    default:
      return <path d="M89 60 Q88 39 110 39 Q132 39 131 60 Q127 50 118 48 Q104 52 92 52 Q90 56 89 60 Z" fill={c} />
  }
}

function Head({ look, sing = false }) {
  return (
    <g className="m-head">
      <rect x="103" y="78" width="14" height="14" fill={SKIN} />
      <circle cx="89" cy="64" r="4" fill={SKIN} />
      <circle cx="131" cy="64" r="4" fill={SKIN} />
      <circle cx="110" cy="62" r="21" fill={SKIN} />
      <HairFront look={look} />
      <g className="m-eyes">
        <circle cx="102" cy="61" r="2.3" fill={INK} />
        <circle cx="118" cy="61" r="2.3" fill={INK} />
      </g>
      <path d="M98 55 L105 54 M115 54 L122 55" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity=".6" />
      <circle cx="97" cy="69" r="3.5" fill="#ff6b8a" opacity=".3" />
      <circle cx="123" cy="69" r="3.5" fill="#ff6b8a" opacity=".3" />
      {look.glasses && (
        <g fill="none" stroke={INK} strokeWidth="1.6">
          <circle cx="102" cy="61" r="5.5" />
          <circle cx="118" cy="61" r="5.5" />
          <path d="M107.5 61 L112.5 61" />
        </g>
      )}
      {sing ? (
        <ellipse className="m-mouth sing" cx="110" cy="72" rx="4.2" ry="1.8" fill="#7a2335" />
      ) : (
        <path d="M104 71 Q110 76 116 71" stroke="#7a2335" strokeWidth="2" fill="none" strokeLinecap="round" />
      )}
    </g>
  )
}

function Notes({ at, color }) {
  return (
    <g fill={color} fontSize="18" fontFamily="serif">
      {['♪', '♫', '♪'].map((n, i) => (
        <text
          key={i}
          className="m-note"
          x={at[0] + i * 8}
          y={at[1]}
          style={{ animationDelay: `${i * 0.6}s` }}
        >
          {n}
        </text>
      ))}
    </g>
  )
}

function MicStand({ x = 168 }) {
  return (
    <g>
      <path d={`M${x - 14} 236 L${x} 226 L${x + 14} 236`} stroke="#555" strokeWidth="3" fill="none" />
      <path d={`M${x} 226 L${x} 122 L126 82`} stroke="#666" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <ellipse cx="123" cy="79" rx="6" ry="5" fill="#9aa0a6" transform="rotate(-40 123 79)" />
    </g>
  )
}

function Guitar({ id, bass = false }) {
  const neckEnd = bass ? [22, 84] : [40, 96]
  const body = bass ? '#c1121f' : `url(#burst-${id})`
  const strings = bass ? 4 : 6
  return (
    <g>
      <defs>
        <radialGradient id={`burst-${id}`} cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="#ffcf6b" />
          <stop offset="55%" stopColor="#d9731a" />
          <stop offset="100%" stopColor="#3a1606" />
        </radialGradient>
      </defs>
      <path d="M84 96 L142 152" stroke="#111" strokeWidth="4" />
      <path d={`M106 134 L${neckEnd[0]} ${neckEnd[1]}`} stroke="#6b4423" strokeWidth="8" strokeLinecap="round" />
      <rect
        x={neckEnd[0] - 9}
        y={neckEnd[1] - 6}
        width="16"
        height="12"
        rx="3"
        fill="#2a1a10"
        transform={`rotate(30 ${neckEnd[0]} ${neckEnd[1]})`}
      />
      <ellipse cx="108" cy="134" rx="17" ry="14" fill={body} />
      <ellipse cx="124" cy="147" rx="27" ry="21" fill={body} />
      {!bass && <path d="M112 138 Q130 132 140 150 Q128 160 114 152 Z" fill="#f4ead8" opacity=".85" />}
      <rect x="112" y="138" width="5" height="12" rx="1" fill="#222" transform="rotate(-60 114 144)" />
      <rect x="122" y="146" width="5" height="12" rx="1" fill="#222" transform="rotate(-60 124 152)" />
      <rect x="130" y="152" width="10" height="4" rx="1" fill="#111" transform="rotate(30 135 154)" />
      {Array.from({ length: strings }).map((_, i) => (
        <path
          key={i}
          d={`M${neckEnd[0] + 2} ${neckEnd[1] - 1.5 + i * 0.7} L134 ${152 - 1.5 + i * 0.7}`}
          stroke="#eee"
          strokeWidth=".5"
          opacity=".6"
        />
      ))}
    </g>
  )
}

function Vocals({ look, color }) {
  return (
    <g className="m-body">
      <HairBack look={look} />
      <Body look={look} />
      <g className="wave">
        <Arm d="M138 98 L158 78 L164 52" color={look.jacket} hand={[164, 50]} />
      </g>
      <Head look={look} sing />
      <g className="mic-arm">
        <Arm d="M82 98 L76 128 L98 90" color={look.jacket} hand={[98, 90]} />
        <rect x="96" y="76" width="7" height="18" rx="3" fill="#1b1b1b" transform="rotate(-20 99 85)" />
        <circle cx="102" cy="77" r="6" fill="#9aa0a6" />
        <circle cx="102" cy="77" r="6" fill="url(#mesh)" opacity=".4" />
      </g>
      <Notes at={[150, 40]} color={color} />
    </g>
  )
}

function GuitarPlayer({ id, look, color }) {
  return (
    <g className="m-body">
      <HairBack look={look} />
      <Body look={look} />
      <Head look={look} sing />
      <Guitar id={id} />
      <Arm d="M82 98 L62 128 L56 104" color={look.jacket} hand={[56, 104]} />
      <g className="strum">
        <Arm d="M138 98 L154 128 L128 144" color={look.jacket} hand={[128, 144]} />
      </g>
      <MicStand />
      <Notes at={[30, 80]} color={color} />
    </g>
  )
}

function BassPlayer({ id, look, color }) {
  return (
    <g className="m-body">
      <Body look={look} />
      <Head look={look} />
      <Guitar id={id} bass />
      <Arm d="M82 98 L52 120 L44 98" color={look.jacket} hand={[44, 98]} />
      <g className="pluck">
        <Arm d="M138 98 L154 128 L126 144" color={look.jacket} hand={[126, 144]} />
      </g>
      <Notes at={[150, 110]} color={color} />
    </g>
  )
}

function SaxPlayer({ look, color }) {
  return (
    <g className="m-body">
      <g className="lean">
        <HairBack look={look} />
        <Body look={look} />
        <Head look={look} />
        <path
          d="M110 75 Q117 80 121 92 L123 156 Q124 172 138 170 Q149 168 149 150 L151 132"
          stroke="#e0b13a"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M110 75 Q117 80 121 92 L123 156" stroke="#fff2b8" strokeWidth="2" fill="none" opacity=".5" />
        <ellipse cx="151" cy="130" rx="12" ry="5" fill="#b8861c" stroke="#f3cd5c" strokeWidth="2" />
        {[108, 120, 132, 144].map((y) => (
          <circle key={y} cx="123" cy={y} r="2.6" fill="#fff3c4" />
        ))}
        <rect x="106" y="72" width="7" height="5" rx="1.5" fill="#222" />
        <Arm d="M82 98 L84 124 L119 112" color={look.jacket} hand={[119, 112]} />
        <Arm d="M138 98 L152 128 L126 146" color={look.jacket} hand={[126, 146]} />
        <Notes at={[154, 120]} color={color} />
      </g>
    </g>
  )
}

function KeysPlayer({ look, color }) {
  return (
    <g className="m-body">
      <Body look={look} />
      <Head look={look} />
      <path d="M62 236 L158 160 M158 236 L62 160" stroke="#444" strokeWidth="4" />
      <rect x="44" y="144" width="132" height="20" rx="4" fill="#141418" />
      <rect x="50" y="151" width="120" height="10" fill="#f4f4f4" />
      {Array.from({ length: 15 }).map((_, i) =>
        [2, 6, 9, 13].includes(i) ? null : (
          <rect key={i} x={54 + i * 7.8} y="151" width="4" height="6" fill="#111" />
        ),
      )}
      <circle cx="54" cy="147.5" r="1.8" fill={color} className="led" />
      <circle cx="60" cy="147.5" r="1.8" fill="#39ff88" className="led" />
      <g className="keys-l">
        <Arm d="M82 98 L70 130 L88 150" color={look.jacket} hand={[88, 150]} />
      </g>
      <g className="keys-r">
        <Arm d="M138 98 L150 130 L132 150" color={look.jacket} hand={[132, 150]} />
      </g>
      <Notes at={[150, 130]} color={color} />
    </g>
  )
}

function Drummer({ look, color }) {
  return (
    <g className="m-body drummer">
      <Body look={look} legs={false} />
      <Head look={look} />
      {/* bekkens */}
      <path d="M186 236 L186 112" stroke="#666" strokeWidth="3" />
      <ellipse className="cymbal" cx="186" cy="110" rx="26" ry="5" fill="#e6b93c" stroke="#ffe08a" strokeWidth="1.5" />
      <path d="M34 236 L34 140" stroke="#666" strokeWidth="3" />
      <ellipse className="hihat" cx="34" cy="136" rx="20" ry="4" fill="#e6b93c" />
      <ellipse cx="34" cy="141" rx="20" ry="4" fill="#c99a26" />
      {/* toms */}
      <rect x="80" y="148" width="24" height="16" fill="#c1121f" />
      <ellipse cx="92" cy="148" rx="12" ry="4" fill="#eee" />
      <rect x="116" y="148" width="24" height="16" fill="#c1121f" />
      <ellipse cx="128" cy="148" rx="12" ry="4" fill="#eee" />
      {/* snare */}
      <path d="M66 236 L66 186" stroke="#666" strokeWidth="3" />
      <rect x="48" y="172" width="36" height="14" fill="#bfc5cc" />
      <ellipse cx="66" cy="172" rx="18" ry="5" fill="#f2f2f2" />
      {/* floor tom */}
      <rect x="148" y="178" width="34" height="34" fill="#a50f1a" />
      <ellipse cx="165" cy="178" rx="17" ry="5" fill="#eee" />
      {/* bassdrum */}
      <g className="bassdrum">
        <circle cx="110" cy="198" r="37" fill="#f6f2ea" stroke="#c1121f" strokeWidth="6" />
        <text x="110" y="200" textAnchor="middle" fontFamily="'Alfa Slab One', Georgia, serif" fontSize="17" fill="#111">
          MLC
        </text>
        <text x="110" y="216" textAnchor="middle" fontFamily="Satisfy, cursive" fontSize="13" fill="#c1121f">
          Band
        </text>
      </g>
      {/* armen + stokken */}
      <g className="stick-l">
        <Arm d="M82 98 L68 128 L64 150" color={look.jacket} hand={[64, 150]} />
        <path d="M64 150 L74 170" stroke="#e8d2a6" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <g className="stick-r">
        <Arm d="M138 98 L154 122 L156 140" color={look.jacket} hand={[156, 140]} />
        <path d="M156 140 L134 150" stroke="#e8d2a6" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <Notes at={[176, 90]} color={color} />
    </g>
  )
}

export default function Musician({ member }) {
  const { id, look, color, instrument } = member
  let inner
  switch (instrument) {
    case 'vocals':
      inner = <Vocals look={look} color={color} />
      break
    case 'guitar':
      inner = <GuitarPlayer id={id} look={look} color={color} />
      break
    case 'bass':
      inner = <BassPlayer id={id} look={look} color={color} />
      break
    case 'sax':
      inner = <SaxPlayer look={look} color={color} />
      break
    case 'keys':
      inner = <KeysPlayer look={look} color={color} />
      break
    default:
      inner = <Drummer look={look} color={color} />
  }
  return (
    <svg viewBox="0 0 220 250" className="m-svg" aria-hidden="true">
      <defs>
        <pattern id="mesh" width="2" height="2" patternUnits="userSpaceOnUse">
          <rect width="1" height="1" fill="#000" />
        </pattern>
      </defs>
      <ellipse cx="110" cy="238" rx="70" ry="8" fill="rgba(0,0,0,.45)" />
      {inner}
    </svg>
  )
}

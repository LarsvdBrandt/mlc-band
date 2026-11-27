import { party } from '../data.js'
import { relativeDay, useNow } from '../hooks.js'
import Confetti from './Confetti.jsx'
import Logo from './Logo.jsx'

// Deterministische "random" zodat het publiek bij elke render hetzelfde staat
const rand = (i) => {
  const x = Math.sin(i * 999.13) * 10000
  return x - Math.floor(x)
}
const CROWD = Array.from({ length: 34 }, (_, i) => ({
  x: (i / 34) * 100 + rand(i) * 2,
  s: 0.75 + rand(i + 7) * 0.5,
  arms: rand(i + 3) > 0.35,
  d: rand(i + 11) * 1.2,
}))

export default function Hero() {
  const now = useNow(60000)
  const start = new Date(party.start)
  const end = new Date(party.end)
  const rel = relativeDay(start, now)
  const live = now >= start && now < end

  return (
    <section id="top" className="hero">
      <div className="spot spot-l" aria-hidden="true" />
      <div className="spot spot-r" aria-hidden="true" />
      <div className="spot spot-c" aria-hidden="true" />
      <Confetti />

      <div className="hero-inner">
        {(rel || live) && (
          <a href="#jubileum" className="hero-badge">
            <span className="pulse-dot" />
            {live ? 'Nu live: 12,5 jaar jubileumfeest in Le Winne!' : `${rel}: 12,5 jaar jubileumfeest!`}
          </a>
        )}
        <Logo className="hero-logo" />
        <h1 className="hero-title">
          <span className="ht-line">Top 2000</span>
          <span className="ht-line ht-pink">live &amp; luid</span>
        </h1>
        <p className="hero-sub">
          De MLC Band uit <strong>Nederweert / Weert</strong> brengt de grootste hits uit de Top 2000 — met
          passie, plezier en vooral veel gezelligheid.
        </p>
        <div className="hero-cta">
          <a href="#jubileum" className="btn btn-gold">
            Vier het jubileum mee
          </a>
          <a href="#band" className="btn btn-ghost">
            ▶ Laat de band spelen
          </a>
        </div>
        <div className="eq" aria-hidden="true">
          {Array.from({ length: 24 }).map((_, i) => (
            <i key={i} style={{ animationDelay: `${-rand(i) * 1.2}s`, animationDuration: `${0.6 + rand(i + 5) * 0.7}s` }} />
          ))}
        </div>
      </div>

      <svg className="crowd" viewBox="0 0 1000 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        {CROWD.map((p, i) => (
          <g key={i} className="fan" style={{ animationDelay: `${-p.d}s` }}>
            <g transform={`translate(${p.x * 10} ${142 - 12 * 5.5 * p.s}) scale(${p.s * 5.5})`}>
              <circle cx="0" cy="0" r="2.2" />
              <path d="M-3 2.5 Q0 1.5 3 2.5 L3.5 12 L-3.5 12 Z" />
              {p.arms && <path d="M-2.6 3 L-4.2 -3.5 M2.6 3 L4.2 -3.5" stroke="#000" strokeWidth="1.2" strokeLinecap="round" />}
            </g>
          </g>
        ))}
      </svg>
    </section>
  )
}

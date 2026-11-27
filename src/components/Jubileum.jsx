import { band, party } from '../data.js'
import { relativeDay, useNow } from '../hooks.js'

const pad = (n) => String(n).padStart(2, '0')

function Countdown({ now }) {
  const start = new Date(party.start)
  const end = new Date(party.end)
  if (now >= end) {
    return <div className="countdown-done">Bedankt voor een onvergetelijk jubileumfeest! 💛</div>
  }
  if (now >= start) {
    return (
      <div className="countdown-done live">
        <span className="pulse-dot" /> Het feest is begonnen — kom snel naar Le Winne!
      </div>
    )
  }
  const diff = Math.max(0, start - now)
  const parts = [
    ['dagen', Math.floor(diff / 86400000)],
    ['uur', Math.floor(diff / 3600000) % 24],
    ['min', Math.floor(diff / 60000) % 60],
    ['sec', Math.floor(diff / 1000) % 60],
  ]
  return (
    <div className="countdown" role="timer" aria-label="Aftellen tot het jubileumfeest">
      {parts.map(([label, v]) => (
        <div className="cd-box" key={label}>
          <span className="cd-num" key={v}>
            {pad(v)}
          </span>
          <span className="cd-label">{label}</span>
        </div>
      ))}
    </div>
  )
}

const mailto = `mailto:${band.email}?subject=${encodeURIComponent(
  'Aanmelding 12,5 jaar MLC Band – 28 november',
)}&body=${encodeURIComponent('Hoi MLC Band!\n\nIk kom graag naar het jubileumfeest.\n\nNaam:\nAantal personen:\n\nTot dan!')}`

export default function Jubileum() {
  const now = useNow(1000)
  const rel = relativeDay(new Date(party.start), now)

  return (
    <section id="jubileum" className="jubileum">
      <div className="jub-bg" aria-hidden="true" />
      <div className="container jub-grid">
        <div className="jub-text reveal">
          {rel && <p className="eyebrow gold">{rel} is het zover</p>}
          <h2 className="jub-title">
            <span className="gold-foil">12,5</span> <span className="brush">jaar!</span>
            <span className="jub-sub">MLC Band</span>
          </h2>
          <div className="ribbon">
            Feestavond ter gelegenheid van het <strong>12,5-jarig bestaan</strong>
          </div>
          <p className="script-line">Een avond vol live muziek, gezelligheid en verrassingen!</p>

          <Countdown now={now} />

          <div className="info-grid">
            <div className="info-card neon-blue">
              <span className="info-ico">📅</span>
              <div>
                <small>Zaterdag</small>
                <strong>28 november 2026</strong>
                <span>Aanvang 20.00 uur</span>
              </div>
            </div>
            <a className="info-card neon-pink" href={party.maps} target="_blank" rel="noreferrer">
              <span className="info-ico">📍</span>
              <div>
                <small>Café-zaal</small>
                <strong>{party.venue}</strong>
                <span>
                  {party.street}, {party.city}
                </span>
              </div>
            </a>
            <div className="info-card neon-gold">
              <span className="info-ico">🎟️</span>
              <div>
                <strong>Gratis entree</strong>
                <span>Iedereen is welkom</span>
              </div>
            </div>
            <div className="info-card neon-green">
              <span className="info-ico">💶</span>
              <div>
                <strong>Consumpties: contant</strong>
                <span>Geen pin aanwezig</span>
              </div>
            </div>
          </div>

          <ul className="perks">
            <li>
              <span>🎸</span>Live muziek
            </li>
            <li>
              <span>🎤</span>Bekende nummers &amp; verrassingen
            </li>
            <li>
              <span>🍻</span>Gezellige sfeer
            </li>
            <li>
              <span>🥂</span>Samen genieten van 12,5 jaar
            </li>
          </ul>

          <div className="jub-cta">
            <a className="btn btn-pink btn-big" href={mailto}>
              Aanmelden ✉️
            </a>
            <a className="btn btn-ghost" href={party.maps} target="_blank" rel="noreferrer">
              Route naar Le Winne
            </a>
          </div>
          <p className="muted small">
            Wil je erbij zijn? Meld je aan via <a href={`mailto:${band.email}`}>{band.email}</a> of via{' '}
            <a href={band.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
            . <span className="script">Tot dan!</span>
          </p>
        </div>

        <div className="jub-flyer reveal">
          <a href="/flyer-jubileum.jpg" target="_blank" rel="noreferrer" className="flyer-frame">
            <img src="/flyer-jubileum.jpg" alt="Flyer: 12,5 jaar MLC Band – feestavond zaterdag 28 november 2026 in Café-zaal Le Winne, Nederweert" loading="lazy" />
          </a>
          <span className="flyer-caption">Klik om de flyer te vergroten</span>
        </div>
      </div>
    </section>
  )
}

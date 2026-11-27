import { band } from '../data.js'
import Logo from './Logo.jsx'

const booking = `mailto:${band.email}?subject=${encodeURIComponent('Boekingsaanvraag MLC Band')}&body=${encodeURIComponent(
  'Hoi MLC Band,\n\nWij willen jullie graag boeken!\n\nDatum:\nLocatie:\nSoort feest:\nAantal gasten:\n\nGroet,\n',
)}`

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-card reveal">
        <div>
          <p className="eyebrow">Boekingen &amp; contact</p>
          <h2 className="section-title">
            Een feestje? <span className="marker pink">Wij spelen!</span>
          </h2>
          <p className="lead">
            Verjaardag, bruiloft, bedrijfsfeest of kroegavond: de MLC Band zorgt voor de soundtrack met de mooiste
            hits uit de Top 2000. Stuur ons een berichtje!
          </p>
          <div className="contact-actions">
            <a className="btn btn-gold btn-big" href={booking}>
              ✉️ {band.email}
            </a>
            <a className="btn btn-fb" href={band.facebook} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8h3.3Z"
                />
              </svg>
              Volg ons op Facebook
            </a>
          </div>
        </div>
        <div className="contact-logo" aria-hidden="true">
          <Logo />
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} MLC Band · Nederweert / Weert
        </span>
        <span className="script">Tot dan! ★</span>
      </div>
    </footer>
  )
}

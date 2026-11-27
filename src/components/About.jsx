import { band, members } from '../data.js'

const GENRES = ['Rock', 'Pop', 'Meezingers', 'Nederlandstalig', '60s', '70s', '80s', '90s', '00s', 'Klassiekers', 'Feestkrakers']

export default function About() {
  const years = 12.5
  return (
    <section id="over" className="about">
      <div className="container about-grid">
        <div className="about-photo reveal">
          <div className="photo-tilt">
            <img src="/band.jpg" alt="De zes leden van de MLC Band op een perron" loading="lazy" />
          </div>
          <div className="photo-sticker">
            <span>Since</span>
            <strong>{band.founded}</strong>
          </div>
        </div>
        <div className="about-text reveal">
          <p className="eyebrow">Over ons</p>
          <h2 className="section-title">
            Muziek, plezier <span className="marker gold">&amp; gezelligheid</span>
          </h2>
          {band.bio.map((p) => (
            <p key={p} className="lead">
              {p}
            </p>
          ))}
          <p className="lead">
            Al {String(years).replace('.', ',')} jaar brengt de MLC Band muziek, plezier en gezelligheid samen. Dat
            laten we natuurlijk niet ongemerkt voorbijgaan!
          </p>
          <div className="stats">
            <div>
              <strong>{members.length}</strong>
              <span>muzikanten</span>
            </div>
            <div>
              <strong>12,5</strong>
              <span>jaar</span>
            </div>
            <div>
              <strong>2000</strong>
              <span>hits om uit te kiezen</span>
            </div>
          </div>
          <ul className="lineup">
            {members.map((m) => (
              <li key={m.id} style={{ '--c': m.color }}>
                <strong>{m.name}</strong>
                <span>{m.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="marquee" aria-label="Repertoire: muziek uit de Top 2000">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <span key={k} aria-hidden={k === 1}>
              {GENRES.map((g) => (
                <span key={g}>
                  {g} <b>★</b>{' '}
                </span>
              ))}
              <span>
                Top 2000 <b>★</b>{' '}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

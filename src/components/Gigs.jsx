import { gigs } from '../data.js'
import { useNow } from '../hooks.js'

const fmt = new Intl.DateTimeFormat('nl-NL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

function GigCard({ g, past }) {
  const d = new Date(g.date + 'T12:00:00')
  const day = d.getDate()
  const month = d.toLocaleDateString('nl-NL', { month: 'short' }).replace('.', '')
  const external = g.link && g.link.startsWith('http')
  const Tag = g.link ? 'a' : 'div'
  return (
    <Tag
      className={`gig reveal ${past ? 'past' : 'upcoming'} ${g.highlight ? 'highlight' : ''} ${g.milestone ? 'milestone' : ''}`}
      {...(g.link ? { href: g.link, target: external ? '_blank' : undefined, rel: external ? 'noreferrer' : undefined } : {})}
    >
      <div className="gig-date">
        {g.yearOnly ? (
          <strong className="gig-year">{d.getFullYear()}</strong>
        ) : (
          <>
            <strong>{day}</strong>
            <span>{month}</span>
            <small>{d.getFullYear()}</small>
          </>
        )}
      </div>
      <div className="gig-body">
        {!past && !g.milestone && <span className="gig-tag">Binnenkort</span>}
        {g.milestone && <span className="gig-tag tag-gold">Mijlpaal</span>}
        <h3>{g.title}</h3>
        <p className="gig-venue">
          {g.venue}
          {g.address && <span> · {g.address}</span>}
        </p>
        {!g.yearOnly && (
          <p className="gig-when">
            {fmt.format(d)}
            {g.time && ` · ${g.time} uur`}
          </p>
        )}
        {g.note && <p className="gig-note">{g.note}</p>}
      </div>
      {g.link && <span className="gig-arrow">→</span>}
    </Tag>
  )
}

export default function Gigs() {
  const now = useNow(60000)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const sorted = [...gigs].sort((a, b) => a.date.localeCompare(b.date))
  const upcoming = sorted.filter((g) => !g.milestone && new Date(g.date + 'T23:59:59') >= today)
  const past = sorted.filter((g) => !upcoming.includes(g)).reverse()

  return (
    <section id="optredens" className="gigs">
      <div className="container">
        <p className="eyebrow">Agenda</p>
        <h2 className="section-title">
          Optredens <span className="marker blue">&amp; mijlpalen</span>
        </h2>

        <h3 className="gigs-sub">Komende optredens</h3>
        {upcoming.length ? (
          <div className="gig-list">
            {upcoming.map((g) => (
              <GigCard key={g.date + g.title} g={g} />
            ))}
          </div>
        ) : (
          <p className="muted">
            Nieuwe optredens volgen snel! Houd onze Facebook-pagina in de gaten of boek ons voor jouw feest.
          </p>
        )}

        <h3 className="gigs-sub">Eerder</h3>
        <div className="gig-list timeline">
          {past.map((g) => (
            <GigCard key={g.date + g.title} g={g} past />
          ))}
        </div>
      </div>
    </section>
  )
}

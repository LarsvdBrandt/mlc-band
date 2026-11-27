import { useEffect, useRef, useState } from 'react'
import { members, stageOrder } from '../data.js'
import { engine } from '../audio/engine.js'
import Musician from './Musician.jsx'

const byId = Object.fromEntries(members.map((m) => [m.id, m]))
const allOn = () => Object.fromEntries(members.map((m) => [m.id, true]))

export default function Stage() {
  const [jamming, setJamming] = useState(false)
  const [enabled, setEnabled] = useState(allOn)
  const [previewing, setPreviewing] = useState(null)
  const refs = useRef({})
  const previewTimer = useRef(null)

  // instrument -> bandlid
  const instToId = Object.fromEntries(members.map((m) => [m.instrument, m.id]))

  // Laat het poppetje "flitsen" exact op de noot
  useEffect(() => {
    const off = engine.on((inst, time) => {
      const delay = Math.max(0, (time - engine.ctx.currentTime) * 1000)
      setTimeout(() => {
        const el = refs.current[instToId[inst]]
        if (!el) return
        el.classList.remove('hit')
        void el.offsetWidth
        el.classList.add('hit')
      }, delay)
    })
    const onHide = () => {
      if (document.hidden) {
        engine.stop()
        setJamming(false)
      }
    }
    document.addEventListener('visibilitychange', onHide)
    return () => {
      off()
      engine.stop()
      document.removeEventListener('visibilitychange', onHide)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleJam = () => {
    if (jamming) {
      engine.stop()
      setJamming(false)
    } else {
      clearTimeout(previewTimer.current)
      setPreviewing(null)
      engine.start()
      setJamming(true)
    }
  }

  const onMember = (m) => {
    if (jamming) {
      engine.enabled[m.instrument] = !engine.enabled[m.instrument]
      setEnabled((e) => ({ ...e, [m.id]: !e[m.id] }))
      return
    }
    const ms = engine.preview(m.instrument)
    setPreviewing(m.id)
    clearTimeout(previewTimer.current)
    previewTimer.current = setTimeout(() => setPreviewing(null), ms)
  }

  const allMuted = jamming && Object.values(enabled).every((v) => !v)

  return (
    <section id="band" className={`stage-section ${jamming ? 'is-jamming' : ''}`}>
      <div className="container">
        <p className="eyebrow">Ontmoet de band</p>
        <h2 className="section-title">
          Zes muzikanten, <span className="marker pink">één groot feest</span>
        </h2>
        <p className="lead">
          Klik op een bandlid voor een solo — of zet de hele band aan het werk met de jam-knop. Tijdens het
          jammen zet je met een klik iedereen aan of uit. <span className="muted">(Geluid aan! 🔊)</span>
        </p>

        <div className="stage-controls">
          <button className={`btn btn-jam ${jamming ? 'active' : ''}`} onClick={toggleJam}>
            <span className="eq-mini" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            {jamming ? 'Stop de jam' : 'Start de jam'}
          </button>
          {jamming && (
            <button
              className="btn btn-ghost"
              onClick={() => {
                for (const m of members) engine.enabled[m.instrument] = true
                setEnabled(allOn())
              }}
            >
              Iedereen erin!
            </button>
          )}
        </div>
      </div>

      <div className="stage">
        <div className="truss" aria-hidden="true">
          {stageOrder.map((id) => (
            <span key={id} className="truss-lamp" style={{ '--c': byId[id].color }} />
          ))}
        </div>
        <div className="stage-backdrop" aria-hidden="true">
          <span>MLC</span>
        </div>

        <div className="stage-row">
          {stageOrder.map((id) => {
            const m = byId[id]
            const playing = (jamming && enabled[id]) || previewing === id
            const muted = jamming && !enabled[id]
            return (
              <button
                key={id}
                ref={(el) => (refs.current[id] = el)}
                className={`musician ${playing ? 'playing' : ''} ${muted ? 'muted' : ''} ${
                  m.instrument === 'drums' || m.instrument === 'keys' ? 'riser' : ''
                }`}
                style={{ '--c': m.color }}
                onClick={() => onMember(m)}
                aria-pressed={jamming ? enabled[id] : undefined}
                aria-label={`${m.name} – ${m.role}${jamming ? (enabled[id] ? ' (speelt mee)' : ' (gedempt)') : ''}`}
              >
                <span className="m-spot" aria-hidden="true" />
                <span className="m-glow" aria-hidden="true" />
                <Musician member={m} />
                <span className="m-plate">
                  <strong>{m.name}</strong>
                  <small>{m.role}</small>
                  {muted && <em>gedempt</em>}
                </span>
              </button>
            )
          })}
        </div>
        <div className="stage-floor" aria-hidden="true" />
        {allMuted && <p className="stage-hint">Stilte op het podium… klik een bandlid om weer in te vallen!</p>}
      </div>
    </section>
  )
}

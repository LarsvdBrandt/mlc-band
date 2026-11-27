// Kleine Web Audio "band": alles wordt live gesynthetiseerd, geen samples nodig.
// Akkoordenschema I–V–vi–IV (C–G–Am–F): het schema achter de helft van de Top 2000.

export const INSTRUMENTS = ['vocals', 'guitar', 'sax', 'keys', 'bass', 'drums']

const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12)

const CHORDS = [
  [60, 64, 67], // C
  [59, 62, 67], // G/B
  [57, 60, 64], // Am
  [57, 60, 65], // F/A
]
const ROOTS = [36, 43, 45, 41]

// [maat, stap, midi, lengte in 16e]
const VOCAL = [
  [0, 0, 76, 3], [0, 4, 74, 2], [0, 6, 72, 2], [0, 8, 76, 4], [0, 12, 79, 4],
  [1, 0, 74, 6], [1, 6, 71, 2], [1, 8, 74, 5],
  [2, 0, 72, 4], [2, 4, 76, 4], [2, 8, 81, 6],
  [3, 0, 79, 2], [3, 2, 77, 2], [3, 4, 77, 4], [3, 8, 76, 4], [3, 12, 72, 4],
]
const SAX = [
  [0, 14, 67, 1], [0, 15, 69, 1],
  [1, 13, 67, 1], [1, 14, 71, 1], [1, 15, 74, 1],
  [2, 14, 76, 1], [2, 15, 79, 1],
  [3, 12, 77, 1], [3, 13, 76, 1], [3, 14, 74, 2],
]
const toMap = (list) => {
  const m = new Map()
  for (const [bar, step, note, len] of list) m.set(bar * 16 + step, { note, len })
  return m
}
const VOCAL_MAP = toMap(VOCAL)
const SAX_MAP = toMap(SAX)
const KEYS_STEPS = new Set([0, 3, 6, 8, 11, 14])

export class BandEngine {
  constructor() {
    this.bpm = 116
    this.enabled = Object.fromEntries(INSTRUMENTS.map((i) => [i, true]))
    this.listeners = new Set()
    this.playing = false
    this.ctx = null
  }

  get stepDur() {
    return 60 / this.bpm / 4
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume()
      return
    }
    const AC = window.AudioContext || window.webkitAudioContext
    const ctx = (this.ctx = new AC())

    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -16
    comp.ratio.value = 4
    this.master = ctx.createGain()
    this.master.gain.value = 0.6
    this.master.connect(comp)
    comp.connect(ctx.destination)

    // galm-achtige delay voor zang & sax
    this.send = ctx.createGain()
    this.send.gain.value = 0.22
    const delay = ctx.createDelay(1)
    delay.delayTime.value = this.stepDur * 3
    const fb = ctx.createGain()
    fb.gain.value = 0.3
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 2400
    this.send.connect(delay)
    delay.connect(lp)
    lp.connect(fb)
    fb.connect(delay)
    lp.connect(this.master)

    const len = ctx.sampleRate
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
    this.noise = buf
  }

  on(fn) {
    this.listeners.add(fn)
    return () => this.listeners.delete(fn)
  }

  emit(inst, time) {
    for (const fn of this.listeners) fn(inst, time)
  }

  start() {
    this.init()
    if (this.playing) return
    this.playing = true
    this.step = 0
    this.nextTime = this.ctx.currentTime + 0.08
    this.timer = setInterval(() => this.tick(), 25)
    this.tick()
  }

  stop() {
    this.playing = false
    clearInterval(this.timer)
  }

  tick() {
    const ahead = this.ctx.currentTime + 0.12
    while (this.nextTime < ahead) {
      this.playStep(this.step, this.nextTime, this.enabled)
      this.nextTime += this.stepDur
      this.step = (this.step + 1) % 64
    }
  }

  // Speelt twee maten van één instrument (solo-preview). Geeft duur in ms terug.
  preview(inst) {
    this.init()
    const t0 = this.ctx.currentTime + 0.05
    const only = { [inst]: true }
    const steps = 32
    for (let s = 0; s < steps; s++) this.playStep(s, t0 + s * this.stepDur, only)
    return steps * this.stepDur * 1000 + 300
  }

  playStep(step, t, on) {
    const bar = Math.floor(step / 16) % 4
    const s = step % 16
    const sd = this.stepDur

    if (on.drums) {
      let hit = false
      if (s === 0 || s === 8 || s === 10) { this.kick(t); hit = true }
      if (s === 4 || s === 12) { this.snare(t); hit = true }
      if (bar === 3 && s >= 13) { this.snare(t, 0.6); hit = true }
      if (s % 2 === 0) this.hat(t, s % 4 === 2 ? 0.12 : 0.07)
      if (step === 0) this.crash(t)
      if (hit) this.emit('drums', t)
    }
    if (on.bass && s % 2 === 0) {
      const r = ROOTS[bar] + (s === 6 || s === 14 ? 12 : 0)
      this.bassNote(mtof(r), t, sd * 1.8)
      this.emit('bass', t)
    }
    if (on.keys && KEYS_STEPS.has(s)) {
      this.keysChord(CHORDS[bar].map(mtof), t, s === 0 ? sd * 3 : sd * 2)
      this.emit('keys', t)
    }
    if (on.guitar && s % 2 === 0) {
      const tones = CHORDS[bar]
      const idx = [0, 1, 2, 1][(s / 2) % 4]
      this.pluck(mtof(tones[idx] + 12), t)
      this.emit('guitar', t)
    }
    const key = (step % 64)
    if (on.vocals && VOCAL_MAP.has(key)) {
      const { note, len } = VOCAL_MAP.get(key)
      this.voice(mtof(note), t, len * sd)
      this.emit('vocals', t)
    }
    if (on.sax && SAX_MAP.has(key)) {
      const { note, len } = SAX_MAP.get(key)
      this.sax(mtof(note), t, len * sd)
      this.emit('sax', t)
    }
  }

  // ---------- stemmen ----------
  out(node, send = false) {
    node.connect(this.master)
    if (send) node.connect(this.send)
  }

  noiseSrc(t, dur) {
    const src = this.ctx.createBufferSource()
    src.buffer = this.noise
    src.start(t, Math.random() * 0.5)
    src.stop(t + dur)
    return src
  }

  kick(t) {
    const { ctx } = this
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.frequency.setValueAtTime(140, t)
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12)
    g.gain.setValueAtTime(1, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.35)
    o.connect(g)
    this.out(g)
    o.start(t)
    o.stop(t + 0.4)
  }

  snare(t, v = 1) {
    const { ctx } = this
    const n = this.noiseSrc(t, 0.2)
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 1200
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.45 * v, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16)
    n.connect(hp).connect(g)
    this.out(g)

    const o = ctx.createOscillator()
    o.type = 'triangle'
    o.frequency.value = 190
    const og = ctx.createGain()
    og.gain.setValueAtTime(0.25 * v, t)
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.08)
    o.connect(og)
    this.out(og)
    o.start(t)
    o.stop(t + 0.1)
  }

  hat(t, v) {
    const { ctx } = this
    const n = this.noiseSrc(t, 0.06)
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 7000
    const g = ctx.createGain()
    g.gain.setValueAtTime(v, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.04)
    n.connect(hp).connect(g)
    this.out(g)
  }

  crash(t) {
    const { ctx } = this
    const n = this.noiseSrc(t, 1.5)
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 4500
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.2, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.4)
    n.connect(hp).connect(g)
    this.out(g)
  }

  bassNote(f, t, dur) {
    const { ctx } = this
    const o = ctx.createOscillator()
    o.type = 'sawtooth'
    o.frequency.value = f
    const sub = ctx.createOscillator()
    sub.frequency.value = f
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.Q.value = 3
    lp.frequency.setValueAtTime(1400, t)
    lp.frequency.exponentialRampToValueAtTime(380, t + 0.12)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.32, t + 0.008)
    g.gain.setTargetAtTime(0, t + dur, 0.04)
    o.connect(lp)
    sub.connect(lp)
    lp.connect(g)
    this.out(g)
    o.start(t)
    sub.start(t)
    o.stop(t + dur + 0.3)
    sub.stop(t + dur + 0.3)
  }

  keysChord(freqs, t, dur) {
    const { ctx } = this
    for (const f of freqs) {
      const o = ctx.createOscillator()
      o.type = 'triangle'
      o.frequency.value = f
      const o2 = ctx.createOscillator()
      o2.frequency.value = f * 2
      const g2 = ctx.createGain()
      g2.gain.value = 0.3
      const g = ctx.createGain()
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.09, t + 0.005)
      g.gain.setTargetAtTime(0.03, t + 0.01, 0.15)
      g.gain.setTargetAtTime(0, t + dur, 0.06)
      o.connect(g)
      o2.connect(g2).connect(g)
      this.out(g)
      o.start(t)
      o2.start(t)
      o.stop(t + dur + 0.4)
      o2.stop(t + dur + 0.4)
    }
  }

  pluck(f, t) {
    const { ctx } = this
    const o = ctx.createOscillator()
    o.type = 'sawtooth'
    o.frequency.value = f
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.setValueAtTime(4000, t)
    lp.frequency.exponentialRampToValueAtTime(700, t + 0.15)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.1, t + 0.003)
    g.gain.setTargetAtTime(0, t + 0.01, 0.12)
    o.connect(lp).connect(g)
    this.out(g)
    o.start(t)
    o.stop(t + 0.8)
  }

  vibrato(t, oscs, f, depth) {
    const { ctx } = this
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 5.4
    const lg = ctx.createGain()
    lg.gain.setValueAtTime(0, t)
    lg.gain.linearRampToValueAtTime(f * depth, t + 0.25)
    lfo.connect(lg)
    for (const o of oscs) lg.connect(o.frequency)
    lfo.start(t)
    return lfo
  }

  sax(f, t, dur) {
    const { ctx } = this
    const o = ctx.createOscillator()
    o.type = 'sawtooth'
    o.frequency.value = f
    const o2 = ctx.createOscillator()
    o2.type = 'square'
    o2.frequency.value = f
    const mix2 = ctx.createGain()
    mix2.gain.value = 0.4
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 1400
    bp.Q.value = 0.8
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 3200
    const g = ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.22, t + 0.04)
    g.gain.setTargetAtTime(0, t + dur, 0.05)
    o.connect(bp)
    o2.connect(mix2).connect(bp)
    bp.connect(lp).connect(g)
    this.out(g, true)
    const lfo = this.vibrato(t, [o, o2], f, 0.006)
    const end = t + dur + 0.4
    o.start(t); o2.start(t)
    o.stop(end); o2.stop(end); lfo.stop(end)
  }

  voice(f, t, dur) {
    const { ctx } = this
    const o = ctx.createOscillator()
    o.type = 'sawtooth'
    o.frequency.value = f
    const o2 = ctx.createOscillator()
    o2.type = 'sawtooth'
    o2.frequency.value = f
    o2.detune.value = 7
    const sum = ctx.createGain()
    sum.gain.value = 0.5
    o.connect(sum)
    o2.connect(sum)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(1.4, t + 0.08)
    g.gain.setTargetAtTime(0, t + dur, 0.09)
    // formanten van een "aah"
    for (const [freq, q, amp] of [[800, 8, 1], [1150, 10, 0.6], [2900, 12, 0.3]]) {
      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.value = freq
      bp.Q.value = q
      const a = ctx.createGain()
      a.gain.value = amp
      sum.connect(bp).connect(a).connect(g)
    }
    this.out(g, true)
    const lfo = this.vibrato(t, [o, o2], f, 0.008)
    const end = t + dur + 0.6
    o.start(t); o2.start(t)
    o.stop(end); o2.stop(end); lfo.stop(end)
  }
}

export const engine = new BandEngine()

import { useEffect, useRef } from 'react'

const COLORS = ['#ff2d8a', '#ffc62b', '#29b6ff', '#39ff88', '#a259ff', '#ffffff']

export default function Confetti({ density = 70 }) {
  const ref = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, raf
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const make = (top) => ({
      x: Math.random() * w,
      y: top ? -20 : Math.random() * h,
      r: 3 + Math.random() * 5,
      vy: 0.4 + Math.random() * 1.1,
      vx: -0.3 + Math.random() * 0.6,
      rot: Math.random() * Math.PI,
      vr: -0.05 + Math.random() * 0.1,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      shape: Math.random() < 0.7 ? 'rect' : 'circle',
    })
    const parts = Array.from({ length: density }, () => make(false))

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        if (!reduce) {
          p.y += p.vy
          p.x += p.vx + Math.sin(p.y / 40) * 0.3
          p.rot += p.vr
          if (p.y > h + 20) Object.assign(p, make(true))
        }
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.c
        ctx.globalAlpha = 0.85
        if (p.shape === 'rect') ctx.fillRect(-p.r, -p.r / 2.5, p.r * 2, p.r / 1.25)
        else {
          ctx.beginPath()
          ctx.arc(0, 0, p.r / 2, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [density])

  return <canvas ref={ref} className="confetti" aria-hidden="true" />
}

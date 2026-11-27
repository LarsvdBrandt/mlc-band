import { useState } from 'react'
import { useScrolled } from '../hooks.js'
import Logo from './Logo.jsx'

const links = [
  ['#jubileum', 'Jubileum'],
  ['#band', 'De band'],
  ['#over', 'Over ons'],
  ['#optredens', 'Optredens'],
  ['#contact', 'Contact'],
]

export default function Nav() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      <a href="#top" className="nav-brand" onClick={() => setOpen(false)}>
        <Logo size={30} />
        <span>MLC Band</span>
      </a>
      <button className="nav-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span />
        <span />
        <span />
      </button>
      <nav className="nav-links">
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="btn btn-small btn-pink" href="#jubileum" onClick={() => setOpen(false)}>
          12,5 jaar! 🎉
        </a>
      </nav>
    </header>
  )
}

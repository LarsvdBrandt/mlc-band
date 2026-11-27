export default function Logo({ className = '', size }) {
  return (
    <svg className={`pick-logo ${className}`} viewBox="0 0 200 240" width={size} aria-label="MLC Band logo" role="img">
      <defs>
        <linearGradient id="pickShine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a2a30" />
          <stop offset=".5" stopColor="#0b0b0f" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
      </defs>
      <path
        d="M100 10C150 10 190 30 190 72c0 58-58 126-90 158C68 198 10 130 10 72 10 30 50 10 100 10Z"
        fill="url(#pickShine)"
        stroke="#ffc62b"
        strokeWidth="5"
      />
      <path d="M40 40 Q100 18 160 40" stroke="rgba(255,255,255,.18)" strokeWidth="6" fill="none" strokeLinecap="round" />
      <text x="100" y="100" textAnchor="middle" fontFamily="'Alfa Slab One', Georgia, serif" fontSize="56" fill="#fff">
        MLC
      </text>
      <text x="112" y="140" textAnchor="middle" fontFamily="Satisfy, cursive" fontSize="40" fill="#fff">
        Band
      </text>
      <circle cx="100" cy="180" r="15" fill="#fff" />
    </svg>
  )
}

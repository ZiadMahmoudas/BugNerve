import brandMark from '../../assets/bugnerve-brand-mark.png'

export default function TeamOrbit() {
  return <div className="team-signal" aria-label="Three connected engineering disciplines">
    <svg viewBox="0 0 500 500" role="img" aria-label="Frontend, backend and AI orbit a shared human-centered system">
      <g fill="none" stroke="var(--team-blue)"><circle cx="250" cy="250" r="224" opacity=".13"/><circle cx="250" cy="250" r="190" opacity=".4" strokeDasharray="2 8"/><circle cx="250" cy="250" r="151" opacity=".38"/><circle cx="250" cy="250" r="110" opacity=".22"/><path d="M250 26v448M26 250h448" opacity=".13" strokeDasharray="5 7"/><path d="M110 110L390 390M390 110L110 390" opacity=".12"/></g>
      <g className="team-orbit" fill="none" stroke="#769aff" strokeLinecap="round" strokeWidth="3"><path d="M250 60 A190 190 0 0 1 433 199"/><circle cx="433" cy="199" r="5" fill="#a7c1ff" stroke="none"/></g>
      <g className="team-orbit team-reverse" fill="none" stroke="#3158e8" strokeLinecap="round" strokeWidth="5"><path d="M250 99 A151 151 0 0 0 104 210"/><circle cx="104" cy="210" r="6" fill="#8aaaff" stroke="none"/></g>
      <g fill="var(--team-ink)" fontFamily="monospace" fontSize="12" fontWeight="600"><path d="M250 99L250 58L311 58" fill="none" stroke="var(--team-blue)"/><circle cx="250" cy="99" r="7" fill="var(--team-blue)"/><text x="317" y="62">01 / FRONTEND</text><path d="M100 250L56 250L56 295" fill="none" stroke="var(--team-blue)"/><circle cx="100" cy="250" r="7" fill="var(--team-blue)"/><text x="20" y="315">02 / BACKEND</text><path d="M356 357L390 391L390 420" fill="none" stroke="var(--team-blue)"/><circle cx="356" cy="357" r="7" fill="var(--team-blue)"/><text x="339" y="442">03 / AI + ML</text></g>
      <g fill="var(--team-blue)" opacity=".4">{[[250,26],[26,250],[474,250],[250,474]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3"/>)}</g>
    </svg>
    <div className="team-signal-core"><img src={brandMark} alt="BugNerve"/><small>ONE SYSTEM</small></div>
  </div>
}

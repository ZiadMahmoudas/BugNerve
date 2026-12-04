import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi'
import TeamOrbit from '../components/team/TeamOrbit'
import TeamCard from '../components/team/TeamCard'
import Reveal from '../components/ui/Reveal'
import { teamMembers } from '../data/team'
import './about.css'

const disciplines = ['Frontend engineering', 'Backend engineering', 'AI & machine learning', 'Human-led decisions', 'Built for better engineering']
const principles = [
  ['Human control', 'Keep the team in charge.', 'Team Leaders retain the final triage and assignment decision.'],
  ['Explainability', 'Make evidence visible.', 'Recommendations should be supported by evidence that people can review.'],
  ['Reliability', 'Keep work moving.', 'The core bug workflow should remain useful when external services are unavailable.'],
]

export default function About() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash !== '#makers') return
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById('makers')
      if (target && window.__bnLenis) window.__bnLenis.scrollTo(target, { offset: -88, immediate: true })
      else target?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash])

  return <div className="team-editorial">
    <section className="team-hero">
      <div className="team-wrap">
        <div className="team-hero-top team-mono"><span>About / Behind the build</span><span><i className="team-dot"/>Human-led engineering</span></div>
        <div className="team-hero-body"><div className="team-hero-copy"><h1>Behind<br/>every fix<span className="team-blue">.</span><br/><em className="team-thin">A human.</em></h1><p>Meet the minds behind BugNerve — an AI-assisted bug triage platform that connects issues, code, and the people who can fix them.</p><div className="team-hero-actions"><a className="team-button team-primary" href="#makers">Meet the makers <FiArrowDown/></a><a className="team-button" href="https://github.com/ZiadMahmoudas/BugNerve" target="_blank" rel="noopener noreferrer">View the project <FiArrowUpRight/></a></div></div><TeamOrbit/></div>
        <div className="team-hero-foot team-mono"><a className="team-scroll-link" href="#makers"><span>↓</span>Scroll to discover</a><span>3 workstreams / One shared mission</span><span>Helwan University · Graduation project</span></div>
      </div>
    </section>
    <div className="team-marquee" aria-label="Engineering disciplines"><div className="team-track" aria-hidden="true">{[0,1].flatMap(copy => disciplines.map(text => <span key={`${copy}-${text}`}>{text}</span>))}</div></div>
    <section className="team-section team-wrap" id="makers">
      <div className="team-mono team-blue">01 / The makers</div>
      <Reveal className="team-section-heading"><h2>Six people.<br/>One nervous system.</h2><p>Six contributors, one shared mission: a clearer, more connected bug resolution workflow. Meet the people behind the product, one profile at a time.</p></Reveal>
      <div className="team-count team-mono"><span className="team-count-mark"><i/><strong>The team / 06</strong></span><span>Select a portrait to explore ↗</span></div>
      <div className="team-grid">{teamMembers.map((member,index) => <TeamCard key={member.slug} member={member} index={index} total={teamMembers.length}/>)}</div>
      <div className="team-note"><span>BugNerve / Team directory</span><span>Additional contributor details will be added when confirmed.</span></div>
    </section>
    <section className="team-manifesto" id="approach"><div className="team-wrap"><div className="team-mono team-manifesto-label">02 / What we believe</div><Reveal><h2>AI recommends.<br/><em>People decide.</em></h2></Reveal><Reveal className="team-principles">{principles.map(([label,title,copy],i) => <div key={label}><span className="team-mono team-manifesto-label">0{i+1} — {label}</span><h3>{title}</h3><p>{copy}</p></div>)}</Reveal></div></section>
  </div>
}

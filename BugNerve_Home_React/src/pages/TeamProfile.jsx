import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowUpRight, FiBookOpen, FiCode, FiDatabase, FiGithub, FiLinkedin, FiMapPin, FiServer, FiUsers } from 'react-icons/fi'
import TeamPortrait from '../components/team/TeamPortrait'
import TeamToolkit from '../components/team/TeamToolkit'
import { teamMembers } from '../data/team'
import NotFound from './NotFound'
import './about.css'

const workIcons = { code: FiCode, users: FiUsers, server: FiServer, database: FiDatabase }
const linkIcons = { GitHub: FiGithub, LinkedIn: FiLinkedin, Portfolio: FiArrowUpRight }

function ProfileSection({ number, label, title, children }) {
  return <section className="team-profile-section" data-reveal="up"><div><span className="team-mono team-blue">{number} / {label}</span><h2>{title}</h2></div><div>{children}</div></section>
}

function WorkRows({ items }) {
  return items.map(({ icon, title, description }) => {
    const Icon = workIcons[icon] || FiCode
    return <div className="team-work-row" key={title}><Icon/><h3>{title}</h3><p>{description}</p></div>
  })
}

export default function TeamProfile() {
  const { memberSlug } = useParams()
  const index = teamMembers.findIndex(member => member.slug === memberSlug)
  if (index < 0) return <NotFound/>
  const member = teamMembers[index]
  const nextIndex = (index + 1) % teamMembers.length
  const next = teamMembers[nextIndex]
  return <div className="team-editorial"><div className="team-wrap team-profile-wrap">
    <div className="team-crumb"><Link to="/about#makers"><FiArrowLeft/> Back to the makers</Link><span className="team-mono">Team / {String(index + 1).padStart(2,'0')}</span></div>
    <section className="team-profile-hero"><div className="team-portrait-frame"><TeamPortrait member={member}/><span className="team-portrait-index">{String(index + 1).padStart(2,'0')}.</span><span className="team-portrait-caption team-mono">{member.discipline}</span></div><div className="team-profile-copy"><div className="team-mono team-blue">BugNerve / {member.discipline}</div><h1>{member.name}<span className="team-blue">.</span></h1><div className="team-profile-role">{member.role}</div><p>{member.bio}</p>
    {(member.location || member.institution) && <div className="team-profile-facts">{member.location && <span><FiMapPin/>{member.location}</span>}{member.institution && <span><FiBookOpen/>{member.institution}</span>}</div>}
    {member.links?.length > 0 && <div className="team-actions">{member.links.map(({label,url}) => {const Icon = linkIcons[label] || FiArrowUpRight;return <a key={label} className={`team-button ${label === 'GitHub' ? 'team-primary' : ''}`} href={url} target="_blank" rel="noopener noreferrer"><Icon/>{label}<FiArrowUpRight/></a>})}</div>}
    {member.pending && <div className="team-profile-pending"><span className="team-mono team-blue">Profile in preparation</span><p>Verified experience and skills will be added when the contributor provides their details.</p></div>}
    </div></section>
    {member.contributions?.length > 0 && <ProfileSection number="01" label="Contribution" title="What I bring to the build."><WorkRows items={member.contributions}/></ProfileSection>}
    {member.workstream?.length > 0 && <ProfileSection number="01" label="Project workstream" title="Behind the API."><p className="team-scope-note">BugNerve architecture scope, not an individual CV.</p><WorkRows items={member.workstream}/></ProfileSection>}
    {member.projectToolkit?.length > 0 && <ProfileSection number="02" label="Project stack" title="The backend stack."><TeamToolkit groups={member.projectToolkit}/></ProfileSection>}
    {member.toolkit?.length > 0 && <ProfileSection number="02" label="Toolkit" title="Tools of the trade."><TeamToolkit groups={member.toolkit}/></ProfileSection>}
    {(member.experience || member.education) && <ProfileSection number="03" label="Background" title="Beyond the project."><div className="team-background-copy">{member.experience && <><h3>{member.experience}</h3><p>{member.projects}</p></>}{member.education && <><h3>Education</h3><p>{member.education}</p></>}</div></ProfileSection>}
    <Link className="team-next-profile" to={`/team/${next.slug}`}><div><span className="team-mono team-blue">Next teammate / {String(nextIndex+1).padStart(2,'0')}</span><br/><b>{next.name}</b></div><span className="team-circle"><FiArrowUpRight/></span></Link>
  </div></div>
}

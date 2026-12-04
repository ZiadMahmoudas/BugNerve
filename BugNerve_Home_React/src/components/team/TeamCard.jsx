import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import TeamPortrait from './TeamPortrait'

export default function TeamCard({ member, index, total }) {
  return <Link className="team-person" to={`/team/${member.slug}`} data-reveal="up" aria-label={`View profile: ${member.name}`}>
    <div className="team-person-media">
      <TeamPortrait member={member} />
      <div className="team-person-top"><span className="team-num">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span><span className="team-photo-status">{member.photo ? 'Contributor' : 'Awaiting portrait'}</span></div>
      <span className="team-person-footmark">BugNerve / People</span>
    </div>
    <div className="team-person-content"><div><h3>{member.name}</h3><span className="team-role">{member.role}</span></div><span className="team-circle"><FiArrowUpRight aria-hidden="true" /></span></div>
  </Link>
}

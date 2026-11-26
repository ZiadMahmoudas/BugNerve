import { FiActivity, FiArrowUpRight, FiCheckCircle, FiCpu, FiGitBranch, FiLayers, FiUsers, FiShield, FiInbox, FiMessageSquare } from 'react-icons/fi'

const artwork = {
  Product: { icon: FiLayers, label: 'WORKSPACE / OVERVIEW', title: 'One connected workflow', rows: ['Report received', 'AI recommendation ready', 'Team Leader review', 'Developer resolution'], footer: 'Verification follows every fix', badge: 'Lifecycle connected' },
  'AI Triage': { icon: FiCpu, label: 'INTELLIGENCE / REVIEW', title: 'Analyze incoming issues', rows: ['Severity · Critical', 'Priority · P1', 'Component · Authentication', 'Potential duplicates'], footer: 'Human review required', badge: 'Evidence ready' },
  'Developer Intelligence': { icon: FiUsers, label: 'ENGINEERING / MATCH', title: 'Find relevant expertise', rows: ['Component experience', 'File contribution history', 'Similar bug resolutions', 'Current workload'], footer: 'Team Leader makes the decision', badge: 'Ranking explained' },
  Integrations: { icon: FiGitBranch, label: 'ENGINEERING / SYNC', title: 'Connect your tools', rows: ['GitHub · Repository context', 'GitLab · Commit history', 'Jira · Issue mapping', 'BugNerve · Unified workflow'], footer: 'Traceable synchronization', badge: 'Sources connected' },
  'How it works': { icon: FiActivity, label: 'WORKFLOW / LIFECYCLE', title: 'From report to resolution', rows: ['Tester reports', 'AI analyzes', 'Team Leader reviews', 'Developer resolves'], footer: 'Tester verifies or reopens', badge: 'Every step traceable' },
  'About BugNerve': { icon: FiShield, label: 'PRINCIPLE / HUMAN CONTROL', title: 'AI recommends. You decide.', rows: ['Explainable predictions', 'Repository evidence', 'Human review', 'Accountable decisions'], footer: 'Human-in-the-loop by design', badge: 'Evidence first' },
  Contact: { icon: FiMessageSquare, label: 'BUGNERVE / CONTACT', title: 'Start a conversation', rows: ['Product questions', 'Integration ideas', 'Technical documentation', 'Project inquiries'], footer: 'Explore the right channel', badge: 'Let’s talk' },
}
export default function ProductArtwork({ name }) {
  const item = artwork[name]
  if (!item) return null
  const Icon = item.icon
  return <div className="bn-sub-art" aria-label={`${name} conceptual product illustration`} role="img">
    <div className="bn-sub-art__orbit"/><div className="bn-sub-art__orbit bn-sub-art__orbit--two"/>
    <div className="bn-sub-art__label"><i/> PRODUCT CONCEPT <span>BUGNERVE / 01</span></div>
    <div className="bn-sub-art__window"><div className="bn-sub-art__chrome"><span>● ● ●</span><span>BugNerve</span><FiInbox/></div><div className="bn-sub-art__body"><div className="bn-sub-art__icon"><Icon/></div><small>{item.label}</small><h3>{item.title}</h3><div className="bn-sub-art__rows">{item.rows.map((row,i)=><div key={row}><b>{String(i+1).padStart(2,'0')}</b><span>{row}</span><FiCheckCircle/></div>)}</div><div className="bn-sub-art__footer"><i/>{item.footer}</div></div></div>
    <div className="bn-sub-art__float"><FiCheckCircle/><div><small>BUGNERVE / SIGNAL</small><b>{item.badge}</b></div><FiArrowUpRight/></div>
  </div>
}

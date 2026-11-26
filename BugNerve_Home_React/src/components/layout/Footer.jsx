import { FiGithub } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Brand from '../ui/Brand'
import RollingLabel from '../ui/RollingLabel'

const cols = [
  { title: 'Product', links: [['Overview','/product'],['AI Triage','/ai-triage'],['Developer Intelligence','/developer-intelligence'],['Integrations','/integrations'],['Pricing','/pricing']] },
  { title: 'Teams', links: [['Admin','/admin'],['Team Leader','/team-leader'],['Developer','/developer'],['Tester','/tester']] },
  { title: 'Developers', links: [['Documentation','/docs'],['GitHub integration','/integrations'],['Jira integration','/integrations'],['Demo workspace','/app']] },
  { title: 'Company', links: [['About','/about'],['Contact','/contact'],['Privacy','/privacy'],['Terms','/terms']] },
]

export default function Footer() {
  return (
    <footer className="pp-footer">
      <div className="container pp-footer__top">
        <div className="pp-footer__brand">
          <Brand compact />
          <p>A connected workspace for software teams. Understand issues, find the right developer, and follow every fix to the finish.</p>
          <div><a href="https://github.com/ZiadMahmoudas/BugNerve" target="_blank" rel="noreferrer" aria-label="BugNerve GitHub repository"><FiGithub /></a></div>
        </div>
        {cols.map(col => <div className="pp-footer__col" key={col.title}><h4>{col.title}</h4>{col.links.map(([label,href]) => <Link to={href} key={label}><RollingLabel>{label}</RollingLabel></Link>)}</div>)}
      </div>
      <div className="container pp-footer__legal">
        <span>© 2026 BugNerve. Graduation project prototype.</span>
        <span>Report. Review. Resolve.</span>
      </div>
    </footer>
  )
}

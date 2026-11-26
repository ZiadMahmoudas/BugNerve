import { useEffect, useRef, useState } from 'react'
import {
  FiActivity,
  FiArrowRight,
  FiArrowUpRight,
  FiBarChart2,
  FiBookOpen,
  FiChevronDown,
  FiCode,
  FiGitBranch,
  FiLayers,
  FiLogIn,
  FiMenu,
  FiShield,
  FiUsers,
  FiX,
  FiZap,
} from 'react-icons/fi'
import { SiGithub, SiJira } from 'react-icons/si'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Brand from '../ui/Brand'
import Button from '../ui/Button'
import ThemeToggle from '../ui/ThemeToggle'

const megaMenus = {
  Product: {
    intro: 'BugNerve product',
    title: 'Turn bug reports into clear next actions.',
    links: [
      { icon: FiLayers, label: 'Product overview', copy: 'See the complete BugNerve workflow.', href: '/product' },
      { icon: FiZap, label: 'AI triage', copy: 'Severity, priority, component and duplicate signals.', href: '/ai-triage' },
      { icon: FiUsers, label: 'Developer intelligence', copy: 'Recommend the best-fit developer using real evidence.', href: '/developer-intelligence' },
      { icon: FiBarChart2, label: 'Analytics', copy: 'Measure triage quality and delivery speed.', href: '/team-leader/analytics' },
    ],
    feature: {
      eyebrow: 'Team decisions',
      title: 'Make the next decision with context.',
      copy: 'Review suggestions and keep ownership of every assignment.',
      href: '/how-it-works',
    },
  },
  Teams: {
    intro: 'Built around real roles',
    title: 'One bug. Different views for every person involved.',
    links: [
      { icon: FiShield, label: 'Admin / Owner', copy: 'Workspace, projects, access, billing and integrations.', href: '/admin' },
      { icon: FiActivity, label: 'Team Leader', copy: 'Review AI triage, workload and assignment decisions.', href: '/team-leader' },
      { icon: FiCode, label: 'Developer', copy: 'Focused bug work, repository context and prior fixes.', href: '/developer' },
      { icon: FiUsers, label: 'Tester', copy: 'Report issues, verify fixes, reopen when needed.', href: '/tester' },
    ],
    feature: {
      eyebrow: 'Shared workflow',
      title: 'No disconnected dashboards.',
      copy: 'Every role works on the same bug record, with the actions that matter to them.',
      href: '/how-it-works',
    },
  },
  Developer: {
    intro: 'Developer platform',
    title: 'Connect BugNerve to the engineering stack you already use.',
    links: [
      { icon: FiBookOpen, label: 'Documentation', copy: 'Architecture, integration flow and API concepts.', href: '/docs' },
      { icon: FiGitBranch, label: 'GitHub intelligence', copy: 'Commits, pull requests, ownership and contributor history.', href: '/developer-intelligence' },
      { icon: SiJira, label: 'Jira sync', copy: 'Import issues and keep assignment and lifecycle in sync.', href: '/integrations' },
      { icon: FiCode, label: 'Developer workspace', copy: 'Open the role-based engineering demo.', href: '/developer' },
    ],
    feature: {
      eyebrow: 'Integrate once',
      title: 'Jira for workflow. GitHub for code context.',
      copy: 'BugNerve connects both sides and adds the intelligence layer between them.',
      href: '/integrations',
    },
  },
}

const mobileLinks = [
  ['Product', '/product'],
  ['AI Triage', '/ai-triage'],
  ['Developer Intelligence', '/developer-intelligence'],
  ['Integrations', '/integrations'],
  ['How It Works', '/how-it-works'],
  ['Pricing', '/pricing'],
  ['Developer Docs', '/docs'],
]

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const headerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setActiveMenu(null)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', mobileOpen)
    return () => document.body.classList.remove('menu-open')
  }, [mobileOpen])

  useEffect(() => {
    const onPointerDown = event => {
      if (activeMenu && headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveMenu(null)
      }
    }
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setActiveMenu(null)
        setMobileOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeMenu])

  const toggleMega = (name, event) => setActiveMenu(current => event?.detail > 0 && window.matchMedia('(hover: hover) and (pointer: fine)').matches ? name : current === name ? null : name)
  const hoverMenu = name => { if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setActiveMenu(name) }

  return (
    <header ref={headerRef} onMouseLeave={()=>hoverMenu(null)} className={`bn-nav-shell ${scrolled ? 'is-scrolled' : ''} ${activeMenu ? 'mega-is-open' : ''}`}>
      <div className="bn-nav container">
        <Brand compact />

        <nav className="bn-nav__primary" aria-label="Primary navigation">
          {['Product', 'Teams'].map(name => (
            <button
              key={name}
              type="button"
              className={activeMenu === name ? 'is-active' : ''}
              onMouseEnter={()=>hoverMenu(name)}
              onClick={event => toggleMega(name, event)}
              aria-expanded={activeMenu === name}
            >
              {name}<FiChevronDown />
            </button>
          ))}

          <NavLink onMouseEnter={()=>hoverMenu(null)} to="/integrations" className={({ isActive }) => isActive ? 'is-active' : ''}>
            Integrations
          </NavLink>

          <button
            type="button"
            className={activeMenu === 'Developer' ? 'is-active' : ''}
            onMouseEnter={()=>hoverMenu('Developer')}
            onClick={event => toggleMega('Developer', event)}
            aria-expanded={activeMenu === 'Developer'}
          >
            Developer<FiChevronDown />
          </button>
        </nav>

        <div className="bn-nav__actions" onMouseEnter={()=>hoverMenu(null)}>
          <NavLink className="bn-nav__docs" to="/docs">Docs</NavLink>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <NavLink className="bn-nav__signin" to="/login">Sign in</NavLink>
          <Button href="/register" className="bn-nav__cta">Start free</Button>
        </div>

        <div className="bn-nav__mobile-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button type="button" className="bn-nav__menu" onClick={() => {setMobileOpen(true);setActiveMenu(null)}} aria-expanded={mobileOpen} aria-label="Open navigation">
            <FiMenu />
          </button>
        </div>
      </div>

      {activeMenu && megaMenus[activeMenu] && (
        <MegaMenu menu={megaMenus[activeMenu]} onNavigate={() => setActiveMenu(null)} />
      )}

      <div
        className={`bn-mobile-menu ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
        onMouseDown={event => {
          if (event.currentTarget === event.target) setMobileOpen(false)
        }}
      >
        <aside className="bn-mobile-menu__panel" data-lenis-prevent>
          <div className="bn-mobile-menu__top">
            <Brand compact />
            <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><FiX /></button>
          </div>

          <div className="bn-mobile-menu__body">
            <div className="bn-mobile-menu__eyebrow">Explore BugNerve</div>
            <nav>
              {mobileLinks.map(([label, href]) => (
                <NavLink to={href} key={label} onClick={()=>setMobileOpen(false)}>
                  <span>{label}</span><FiArrowUpRight />
                </NavLink>
              ))}
            </nav>

            <div className="bn-mobile-menu__footer">
              <NavLink to="/login"><FiLogIn /> Sign in</NavLink>
              <Button href="/register">Start free</Button>
            </div>
          </div>
        </aside>
      </div>
    </header>
  )
}

function MegaMenu({ menu, onNavigate }) {
  return (
    <div className="bn-mega">
      <div className="container bn-mega__inner">
        <div className="bn-mega__intro">
          <span>{menu.intro}</span>
          <h2>{menu.title}</h2>
        </div>

        <div className="bn-mega__links">
          {menu.links.map(({ icon: Icon, label, copy, href }) => (
            <Link to={href} key={label} onClick={onNavigate}>
              <i><Icon /></i>
              <span><strong>{label}</strong><small>{copy}</small></span>
              <FiArrowRight />
            </Link>
          ))}
        </div>

        <Link className="bn-mega__feature" to={menu.feature.href} onClick={onNavigate}>
          <span>{menu.feature.eyebrow}</span>
          <h3>{menu.feature.title}</h3>
          <p>{menu.feature.copy}</p>
          <b>Explore <FiArrowUpRight /></b>
        </Link>
      </div>
    </div>
  )
}

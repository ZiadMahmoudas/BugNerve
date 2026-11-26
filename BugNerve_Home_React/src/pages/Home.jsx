import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import RollingLabel from '../components/ui/RollingLabel'
import { FiArrowRight, FiArrowUpRight, FiCheck, FiCheckCircle, FiChevronRight, FiCode, FiGitBranch, FiGrid, FiLayers, FiPause, FiPlay, FiShield, FiUsers, FiAlertCircle, FiActivity, FiCpu, FiTarget, FiPlus, FiMinus, FiArrowDown, FiTerminal, FiZap, FiMessageCircle } from 'react-icons/fi'
import { SiGithub, SiJira } from 'react-icons/si'

const steps = [
  { n:'01', title:'A clearer report.', text:'Capture the steps to reproduce, expected behavior and actual result. Or bring an existing issue in from Jira.', link:'/tester/report-bug', cta:'Explore bug reporting', image:'work', color:'ink', icon:FiAlertCircle },
  { n:'02', title:'Know what matters first.', text:'Review suggested severity, priority and component, with potential duplicates surfaced before work begins.', link:'/ai-triage', cta:'Explore triage', image:'laptop', color:'blue', icon:FiLayers },
  { n:'03', title:'Find the right person.', text:'Use repository history, relevant fixes and current workload to recommend a developer. Your team lead makes the call.', link:'/developer-intelligence', cta:'Explore recommendations', image:'code', color:'paper', icon:FiUsers },
  { n:'04', title:'Keep the fix connected.', text:'Follow the issue from assignment to resolution and link the commit or pull request that addresses it.', link:'/developer', cta:'Explore developer workspace', image:'desk', color:'sand', icon:FiGitBranch },
  { n:'05', title:'Close with confidence.', text:'A tester verifies the fix against the original report, then closes the issue or reopens it with feedback.', link:'/tester/verification', cta:'Explore verification', image:'meeting', color:'mint', icon:FiCheckCircle },
]
const demoIssues = [
  { id:'BN-1042', title:'Session expires during checkout', component:'Authentication', severity:'Major', priority:'P1', person:'Alex Chen', reason:'Relevant session fixes and a manageable workload.', initials:'AC' },
  { id:'BN-1043', title:'Search results ignore selected filters', component:'Search', severity:'Major', priority:'P2', person:'Maya Patel', reason:'Previous fixes in filtering and search components.', initials:'MP' },
  { id:'BN-1044', title:'Profile avatar fails to upload', component:'Account', severity:'Minor', priority:'P3', person:'Omar Ali', reason:'Recent account and upload-related commits.', initials:'OA' },
]
const visualData = {
  work: {label:'01 / REPORT', title:'New issue', icon:FiAlertCircle, rows:['Steps to reproduce','Expected behavior','Actual behavior'], foot:'Ready for triage'},
  laptop: {label:'02 / TRIAGE', title:'AI analysis', icon:FiCpu, rows:['Severity · Major','Priority · P1','Component · Auth'], foot:'Human review required'},
  code: {label:'03 / MATCH', title:'Developer match', icon:FiUsers, rows:['Repository history','Relevant fixes','Current workload'], foot:'Review recommendation'},
  desk: {label:'04 / RESOLVE', title:'Linked pull request', icon:FiGitBranch, rows:['fix/session-expiry','Checks passed','Issue BN-1042 linked'], foot:'Ready for verification'},
  meeting: {label:'05 / VERIFY', title:'Verification', icon:FiCheckCircle, rows:['Reproduction checked','Expected result confirmed','Tester approval'], foot:'Issue closed'},
  team: {label:'TEAM / WORKSPACE', title:'One connected team', icon:FiLayers, rows:['Team Leader · Review','Developer · Resolve','Tester · Verify'], foot:'Connected workflow'},
}
function Photo({name, className=''}) {
  const v=visualData[name], Icon=v.icon
  return <div className={`ed-photo bn-visual bn-visual--${name} ${className}`} aria-hidden="true"><div className="bn-orbit bn-orbit--a"/><div className="bn-orbit bn-orbit--b"/><div className="bn-visual-shadow"/><div className="bn-visual-window"><div className="bn-visual-top"><span>{v.label}</span><span>● ● ●</span></div><div className="bn-visual-icon"><Icon/></div><h4>{v.title}</h4><div className="bn-visual-rows">{v.rows.map((r,i)=><div key={r}><span>{i+1}</span>{r}<FiCheckCircle/></div>)}</div><div className="bn-visual-foot"><span className="bn-live-dot"/>{v.foot}</div></div><div className="bn-visual-chip"><FiZap/> BugNerve <FiArrowUpRight/></div></div>
}
function HeroArt(){return <div className="bn-hero-stage" data-reveal="right" aria-label="Illustrative BugNerve product interface"><div className="bn-hero-glow"/><div className="bn-hero-grid"/><div className="bn-stage-caption"><span className="bn-live-dot"/> PRODUCT PREVIEW <span>01 — 05</span></div><div className="bn-hero-window"><div className="bn-window-top"><span className="bn-window-dots"><i/><i/><i/></span><strong>BugNerve / Workspace</strong><span>Demo</span></div><div className="bn-window-body"><div className="bn-window-sidebar"><FiGrid/><FiLayers/><FiGitBranch/><FiUsers/><FiActivity/></div><div className="bn-window-content"><div className="bn-window-heading"><div><small>WORKSPACE OVERVIEW</small><h3>Good morning, team.</h3></div><span><FiPlus/> New issue</span></div><div className="bn-window-metrics">{[['Open issues','24'],['In review','08'],['Resolved','18']].map(([a,b])=><div key={a}><small>{a}</small><b>{b}</b><i/></div>)}</div><div className="bn-window-table"><div><b>Issue queue</b><small>Sample data</small></div>{demoIssues.map((x,i)=><div key={x.id}><span className="bn-window-priority">{x.priority}</span><span><small>{x.id}</small><b>{x.title}</b></span><span>{['Review','Assigned','Open'][i]}</span></div>)}</div></div></div></div><div className="bn-float bn-float--left"><span className="bn-float-icon"><FiCpu/></span><div><small>AI TRIAGE</small><b>Severity: Major</b><span>Review suggested priority</span></div></div><div className="bn-float bn-float--right"><span className="bn-float-icon"><FiCheckCircle/></span><div><small>HUMAN REVIEW</small><b>Fix verified</b><span>BN-1042 · Sample issue</span></div></div></div>}
function useScrollMotion(){
  const ref=useRef(null)
  useEffect(()=>{
    const root=ref.current
    if(!root)return
    const media=window.matchMedia('(prefers-reduced-motion: reduce)')
    const cards=[...root.querySelectorAll('.ed-journey-card')]
    const grows=[...root.querySelectorAll('[data-grow]')]
    const hero=root.querySelector('.bn-hero-stage')
    let frame=0, measureFrame=0, vh=window.innerHeight, tops=[], heights=[]
    const clamp=n=>Math.max(0,Math.min(1,n))
    const update=()=>{
      frame=0
      if(media.matches)return
      const growValues=grows.map(el=>clamp((vh-el.getBoundingClientRect().top)/(vh*.65)))
      const nextPositions=cards.map(el=>el.getBoundingClientRect().top)
      const heroRect=hero?.getBoundingClientRect()
      grows.forEach((el,i)=>el.style.setProperty('--grow',growValues[i].toFixed(3)))
      cards.forEach((el,i)=>{
        const progress=tops[i]!=null&&i<cards.length-1?clamp((tops[i]+heights[i]-nextPositions[i+1])/Math.max(1,heights[i])):0
        el.style.setProperty('--stack-scale',(1-progress*.06).toFixed(3))
      })
      if(heroRect)hero.style.setProperty('--hero-scroll',clamp((vh-heroRect.top)/(vh+heroRect.height*.4)).toFixed(3))
    }
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
    const measure=()=>{
      measureFrame=0
      vh=window.innerHeight
      const header=document.querySelector('.bn-nav-shell')?.getBoundingClientRect().height||82
      const compact=window.innerWidth<=1100
      const base=header+(compact?9:24), step=compact?9:20
      root.style.setProperty('--stack-base',`${base}px`)
      root.style.setProperty('--stack-step',`${step}px`)
      // Only pin cards that fully fit above the bottom of the viewport.
      heights=cards.map(el=>el.offsetHeight)
      tops=cards.map((el,i)=>{
        const top=base+i*step
        const enabled=!media.matches&&heights[i]+top+16<=vh
        el.toggleAttribute('data-stack',enabled)
        if(!enabled)el.style.setProperty('--stack-scale','1')
        return enabled?top:null
      })
      schedule()
    }
    const scheduleMeasure=()=>{if(!measureFrame)measureFrame=requestAnimationFrame(measure)}
    const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(scheduleMeasure):null
    cards.forEach(el=>ro?.observe(el))
    measure()
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',scheduleMeasure,{passive:true})
    media.addEventListener?.('change',scheduleMeasure)
    return()=>{ro?.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',scheduleMeasure);media.removeEventListener?.('change',scheduleMeasure);cancelAnimationFrame(frame);cancelAnimationFrame(measureFrame)}
  },[])
  return ref
}
function Action({ to, children, kind='primary' }) {return <Link className={`ed-btn ed-btn--${kind}`} to={to}><RollingLabel>{children}</RollingLabel></Link>}
function TextLink({to,children}){return <Link className="ed-link" to={to}><RollingLabel Icon={FiArrowRight}>{children}</RollingLabel></Link>}
function Marquee(){
  const [paused,setPaused]=useState(false)
  const rows=[['REPORT BETTER','TRIAGE FASTER','FIND THE RIGHT DEVELOPER'],['GITHUB CONTEXT','JIRA WORKFLOW','HUMAN DECISIONS']]
  return <div className={`ed-marquee ${paused?'is-paused':''}`} aria-label="Report, triage, assign and verify">
    {rows.map((words,i)=><div className={`ed-ribbon ed-ribbon--${i}`} key={i}><div className="ed-ribbon-track">{[0,1,2,3].map(n=><div className="ed-ribbon-group" aria-hidden={n!==0} key={n}>{words.map(word=><span key={word}>{word}<b aria-hidden="true">✱</b></span>)}</div>)}</div></div>)}
    <button className="ed-motion" onClick={()=>setPaused(x=>!x)} aria-label={paused?'Play ticker animation':'Pause ticker animation'}>{paused?<FiPlay/>:<FiPause/>}</button>
  </div>
}
function IssuePreview(){
  const [selected,setSelected]=useState(0)
  const [decisions,setDecisions]=useState({})
  const issue=demoIssues[selected]
  const approved=decisions[issue.id]
  return <div className="ed-product-panel" data-reveal>
    <div className="ed-panel-top"><span><FiGrid/> BugNerve / Triage</span><span className="ed-demo-label">Interactive demo</span></div>
    <div className="ed-panel-body"><div className="ed-panel-list"><h3>Issue queue</h3><p>Choose a sample issue.</p>{demoIssues.map((item,i)=><button className={`ed-issue ${i===selected?'is-current':''}`} key={item.id} onClick={()=>setSelected(i)} aria-pressed={i===selected}><span className="ed-issue-dot"/><span><small>{item.id} · {item.priority}</small><strong>{item.title}</strong></span><FiChevronRight/></button>)}</div>
    <div className="ed-panel-detail"><small>{issue.id} / Review</small><h3>{issue.title}</h3><dl><div><dt>Severity</dt><dd>{issue.severity}</dd></div><div><dt>Priority</dt><dd>{issue.priority}</dd></div><div><dt>Component</dt><dd>{issue.component}</dd></div></dl><div className="ed-recommend"><span className="ed-avatar">{issue.initials}</span><div><small>Suggested developer</small><strong>{issue.person}</strong><p>{issue.reason}</p></div></div><button className="ed-demo-assign" onClick={()=>setDecisions(old=>({...old,[issue.id]:!old[issue.id]}))}>{approved?<><FiCheck/> Assignment accepted · Undo</>:<>Accept suggestion <FiArrowRight/></>}</button><small className="ed-demo-note">Sample data. No real issue is modified.</small></div></div>
  </div>
}
function ModeShowcase(){
  const [tab,setTab]=useState(0)
  const tabs=[{title:'Standalone', subtitle:'Start with BugNerve.', text:'Report, assign, resolve and verify issues without an external issue tracker. The workspace owns its bug lifecycle.', icon:FiLayers, rows:['Create a bug in BugNerve','Review and assign','Resolve and verify'], href:'/product'}, {title:'Jira connected', subtitle:'Keep your Jira workflow.', text:'Import issues for analysis, review recommendations and synchronize approved changes with the existing Jira issue.', icon:SiJira,rows:['Import a Jira issue','Review analysis in BugNerve','Sync approved changes'],href:'/integrations'}, {title:'GitHub context',subtitle:'Bring code into the picture.',text:'Repository history gives developer recommendations more context. Link fixes back to the issue using commits and pull requests.',icon:SiGithub,rows:['Connect a repository','Sync contribution history','Link a commit or PR'],href:'/developer-intelligence'}]
  const item=tabs[tab], Icon=item.icon
  return <section className="ed-modes ed-section"><div className="ed-wrap"><h2 data-reveal>Work the way<br/>your team works.</h2><div className="ed-mode-grid"><div data-reveal="left"><div className="ed-tabs" aria-label="Workflow options">{tabs.map((t,i)=><button key={t.title} className={tab===i?'is-active':''} onClick={()=>setTab(i)} aria-pressed={tab===i}>{t.title}<FiArrowRight/></button>)}</div><div className="ed-tab-copy" key={tab}><h3>{item.subtitle}</h3><p>{item.text}</p><TextLink to={item.href}>Learn more</TextLink></div></div><div className="ed-mode-art" key={tab}><div className="ed-mode-icon"><Icon/></div><span>WORKSPACE / {item.title}</span><div className="ed-mode-flow">{item.rows.map((r,i)=><div key={r}><b>0{i+1}</b>{r}<FiCheckCircle/></div>)}</div></div></div></div></section>
}
function FAQ(){const items=[['Do we need Jira to use BugNerve?','No. A standalone project can manage its own bug lifecycle. A Jira-connected project keeps Jira as the source of truth for issue workflow.'],['Does BugNerve automatically assign developers?','No. Recommendations support the Team Leader’s decision. The Team Leader can accept, change or reject a suggestion.'],['What does GitHub contribute?','Repository and contribution history, including commits, changed files and pull requests, provides engineering context for recommendations and linking fixes.'],['Can I try the product before connecting tools?','Yes. The product demo uses sample data and includes the four role-based workspaces. Real integrations require the backend and authorized connections.'],['What happens when a fix fails verification?','A tester can reopen the issue with feedback so the developer can address it.'],['Who can use BugNerve?','The prototype includes Admin, Team Leader, Developer and Tester workspaces with different responsibilities.']];const [open,setOpen]=useState(0);return <section className="ed-section ed-faq"><div className="ed-wrap ed-faq-grid"><div data-reveal="left"><span className="ed-kicker">05 / Frequently asked questions</span><h2>Good questions.<br/>Clear answers.</h2><p>Everything you need to know before your first fix.</p><div className="bn-faq-help"><FiMessageCircle/><div><strong>Still curious?</strong><p>Explore our project documentation.</p><TextLink to="/docs">Read the docs</TextLink></div></div></div><div className="bn-faq-items" data-reveal="right">{items.map(([q,a],i)=><article className={`bn-faq-item ${open===i?'is-open':''}`} key={q}><h3><button id={`faq-q-${i}`} aria-expanded={open===i} aria-controls={`faq-a-${i}`} onClick={()=>setOpen(open===i?-1:i)}><span className="bn-faq-num">0{i+1}</span><span>{q}</span><i>{open===i?<FiMinus/>:<FiPlus/>}</i></button></h3><div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} aria-hidden={open!==i} className="bn-faq-answer"><div><p>{a}</p></div></div></article>)}</div></div></section>}
export default function Home(){
  const motionRef=useScrollMotion()
  return <div className="ed-home bn-home-v20" ref={motionRef}>
    <section className="ed-hero"><div className="ed-wrap ed-hero-copy"><div className="bn-hero-text" data-reveal="left"><div className="ed-kicker"><span className="bn-live-dot"/> THE INTELLIGENT BUG WORKSPACE</div><h1>Less noise.<br/> <em>Better fixes.</em></h1><p>Bring bug reports, code context and team decisions together. From the first signal to the final fix.</p><div className="ed-actions"><Action to="/register">Get started</Action><Action to="/app" kind="secondary">Explore the demo</Action></div><div className="bn-hero-integrations"><span>Works with your workflow</span><SiGithub/> GitHub <SiJira/> Jira</div></div><HeroArt/></div><div className="ed-wrap bn-hero-bottom"><span>01 / BUILD WITH CONFIDENCE</span><a href="#product-preview">Scroll to explore <FiArrowDown/></a></div></section>
    <Marquee/>
    <section className="ed-intro-band" id="product-preview"><div className="ed-wrap"><h2 data-reveal>Report. Review. Resolve.</h2><p>Less time sorting bugs. More time making software better.</p><div data-grow className="bn-grow-frame"><IssuePreview/></div></div></section>
    <section className="ed-section ed-report"><div className="ed-wrap ed-split"><div data-reveal="left"><span className="ed-kicker">01 / The starting point</span><h2>Give every issue<br/>a good beginning.</h2><p>A complete report is the first step toward a useful fix. Capture the details in BugNerve or import the issue from Jira, then keep the original context with the work.</p><TextLink to="/tester/report-bug">Try the report form</TextLink></div><div className="ed-report-visual" data-reveal="right"><Photo name="work" alt="Colleagues planning and discussing work"/><div className="ed-report-ticket"><small>NEW BUG REPORT</small><h3>Checkout session expires</h3><div><FiCheck/> Steps to reproduce</div><div><FiCheck/> Expected and actual behavior</div><div><FiCheck/> Environment and evidence</div><span>Ready for review <FiArrowRight/></span></div></div></div></section>
    <section className="ed-section ed-journey"><div className="ed-wrap"><div className="ed-section-head" data-reveal><span className="ed-kicker">02 / The workflow</span><h2>From the first report<br/>to the final fix.</h2><p>Five moments that make a bug easier to understand, own and resolve.</p></div><div className="ed-journey-list" aria-label="Five stages of the BugNerve workflow">{steps.map(({n,title,text,link,cta,image,color,icon:Icon})=><article className={`ed-journey-card ed-card--${color}`} style={{'--card-index':Number(n)-1}} key={n}><div className="ed-card-copy" data-reveal="up"><div className="ed-card-number"><span>{n}</span><Icon/></div><h3>{title}</h3><p>{text}</p><TextLink to={link}>{cta}</TextLink></div><Photo name={image} alt={`Engineering workflow: ${title}`}/></article>)}</div></div></section>
    <section className="ed-section ed-trust"><div className="ed-wrap"><span className="ed-kicker">03 / People make the decisions</span><h2 data-reveal>Your team stays<br/>in control.</h2><div className="ed-trust-image" data-grow><Photo name="meeting" alt="Team members reviewing a decision together"/><div className="ed-trust-stamp"><FiShield/> Review before assignment</div></div><div className="ed-trust-bottom" data-reveal="up"><p>Suggestions are not final decisions. A Team Leader reviews the evidence, chooses the developer and keeps responsibility for the assignment. Testers decide whether the fix passes.</p><TextLink to="/how-it-works">See how decisions work</TextLink></div></div></section>
    
    <ModeShowcase/>
    
    <section className="ed-section ed-insights"><div className="ed-wrap ed-split"><div data-reveal="left"><span className="ed-kicker">04 / See the whole picture</span><h2>Make progress<br/>visible.</h2><p>Understand how issues move from triage to resolution. Review reopened bugs, workload and recommendation outcomes, without losing the context behind the numbers.</p><TextLink to="/team-leader/analytics">Explore analytics demo</TextLink></div><div className="ed-chart" data-reveal="right"><div className="ed-chart-head"><div><small>WORKSPACE / EXAMPLE DATA</small><h3>Bug lifecycle</h3></div><FiActivity/></div><div className="ed-chart-bars">{[['Mon',48,28],['Tue',65,40],['Wed',57,47],['Thu',83,59],['Fri',72,68],['Sat',53,46],['Sun',89,75]].map(([d,a,b])=><div key={d}><div><i style={{height:`${a}%`}}/><i style={{height:`${b}%`}}/></div><span>{d}</span></div>)}</div><div className="ed-chart-legend"><span>Reported</span><span>Resolved</span></div><small>Illustrative values, not live product metrics.</small></div></div></section>
    <FAQ/>
    <section className="ed-final"><div className="ed-wrap" data-reveal><div className="ed-final-icon"><FiCheckCircle/></div><h2>All the way<br/>to a better fix.</h2><p>Bring your issue tracker, code context and team decisions together.</p><div className="ed-actions"><Action to="/register">Create a workspace</Action><Action to="/app" kind="secondary">Try the demo</Action></div></div></section>
  </div>
}

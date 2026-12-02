import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiCheck, FiChevronDown, FiGitBranch, FiMinus, FiPlus, FiShield, FiStar, FiUsers, FiZap } from 'react-icons/fi'
import { SiGithub, SiJira } from 'react-icons/si'
import ClosingCTA from '../components/marketing/ClosingCTA'
import Button from '../components/ui/Button'
import './pricing-only.css'

// Existing Free / Pro entitlements, grouped for easier comparison.
const groups = [
  { name: 'Core workflow', rows: [['Bug management', true, true], ['Projects', '1 project', 'Multiple'], ['Team members', 'Up to 5', 'Expanded team'], ['Manual assignment', true, true], ['Basic developer list', true, true]] },
  { name: 'AI triage', rows: [['AI predictions', 'Limited', 'Full'], ['Similar bug ranking', false, true], ['Advanced duplicate detection', 'Limited', true], ['AI explainability', 'Basic', 'Full']] },
  { name: 'Developer intelligence', rows: [['AI developer ranking', false, true], ['Git expertise analysis', false, true], ['Code ownership', false, true]] },
  { name: 'Integrations & analytics', rows: [['Jira sync', false, true], ['Advanced analytics', false, true]] },
]
const plans = [
  { name: 'Free', Icon: FiUsers, price: '$0', note: 'Core workflow', description: 'For small teams that want to report, track and assign bugs.', cta: 'Start free', features: ['Bug management', '1 project', 'Up to 5 team members', 'Manual assignment', 'Basic AI predictions', 'Basic developer list'] },
  { name: 'Pro', Icon: FiZap, price: 'Paid', note: '14-day free trial', description: 'For teams that need deeper AI insights and developer intelligence.', cta: 'Start Pro trial', features: ['Everything in Free', 'Multiple projects and expanded team', 'Full AI predictions and explainability', 'AI developer ranking', 'Git expertise and code ownership', 'Similar bug ranking', 'Advanced duplicate detection', 'Jira synchronization', 'Advanced analytics'] },
]
const providers = [
  { name: 'GitHub', Icon: SiGithub, image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=82', alt: 'Laptop displaying source code on a desk', headline: 'Bring repository context into intelligent bug triage.', stats: [['Code context', 'Repositories and commit history'], ['Developer intelligence', 'Engineering experience and relevant code areas']], features: ['Repositories', 'Commits', 'Pull requests'] },
  { name: 'Jira', Icon: SiJira, image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=82', alt: 'Team collaborating and planning work', headline: 'Connect your issue tracking and resolution workflow.', stats: [['Issue tracking', 'Centralized bugs and issue context'], ['Workflow', 'Statuses and priorities in one connected process']], features: ['Issues', 'Statuses', 'Priorities'] },
]
const faqs = [
  ['What happens after the 14-day Pro trial?', 'If you do not subscribe, your workspace continues with the core bug workflow on Free. Your project roles stay the same.'],
  ['Can I start with the Free plan?', 'Yes. Free includes bug management, one project, up to five members and manual assignment.'],
  ['Does my subscription change my team role?', 'No. Admin, Team Leader, Developer and Tester permissions remain separate from subscription capabilities.'],
  ['What is included in Pro?', 'Pro unlocks advanced AI predictions, ranked developer recommendations, repository expertise, Jira sync and deeper analytics.'],
  ['How much does Pro cost?', 'The final Pro price has not been published yet. The existing 14-day trial remains available in the product plan.'],
]
function Heading({ eyebrow, title, text }) { return <div className="bp-heading"><span className="bp-kicker">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div> }
function Value({ value }) { return value === true ? <span className="bp-included" aria-label="Included"><FiCheck aria-hidden="true"/></span> : value === false ? <span className="bp-excluded" aria-label="Not included"><FiMinus aria-hidden="true"/></span> : <span>{value}</span> }
function PlanCards() {
  return <section className="bp-section bp-plans" id="plans"><div className="container">
    <Heading eyebrow="Plans" title="Plans that grow with your team." text="Start with the core workflow. Unlock deeper intelligence when your team needs it."/>
    <div className="bp-plan-grid">{plans.map((plan, i) => <article className={'bp-plan' + (i ? ' bp-plan--pro' : '')} key={plan.name}>
      {i===1&&<div className="bp-plan-banner"><FiStar aria-hidden="true"/> RECOMMENDED · 14-DAY PRO TRIAL</div>}<div className="bp-plan-top"><div className="bp-plan-icon"><plan.Icon/></div><span className="bp-plan-type">{i ? 'Advanced intelligence' : 'Essential workflow'}</span></div>
      <h3>{plan.name}</h3><p className="bp-description">{plan.description}</p>
      <div className="bp-price">{plan.price}<small>{plan.note}</small></div>
      <Button href="/register" variant={i ? 'primary' : 'ghost'}>{plan.cta}</Button>
      <div className="bp-plan-highlight"><FiCheck aria-hidden="true"/>{i ? 'Explore Pro before subscribing' : 'Free core workflow, even after trial'}</div><div className="bp-plan-detail"><strong>{i ? 'More engineering intelligence' : 'Core workflow included'}</strong><ul>{plan.features.map(feature => <li key={feature}><FiCheck aria-hidden="true"/><span>{feature}</span></li>)}</ul></div>
      <p className="bp-plan-foot">{i ? 'Final subscription price to be announced.' : 'Keep the core workflow after your Pro trial.'}</p>
    </article>)}</div>
    <div className="bp-plan-note"><FiShield aria-hidden="true"/><p>Every new workspace receives a 14-day Pro trial. Your roles and permissions do not change when the trial ends.</p></div>
    <div className="bp-center"><Button href="#compare-plans" variant="ghost">Compare all features</Button></div>
  </div></section>
}
function Comparison() {
  const [open, setOpen] = useState(() => groups.map(() => true))
  return <section className="bp-section bp-comparison" id="compare-plans"><div className="container">
    <Heading eyebrow="Plan comparison" title="Compare our plans" text="See exactly what changes as you move from Free to Pro."/>
    <div className="bp-table-actions"><button type="button" onClick={() => setOpen(groups.map(() => true))}>Expand all</button><button type="button" onClick={() => setOpen(groups.map(() => false))}>Collapse all</button></div>
    <div className="bp-table-wrap"><table className="bp-table"><caption className="bp-visually-hidden">Free and Pro feature comparison</caption><colgroup><col className="bp-feature-col"/><col/><col/></colgroup><thead><tr><th scope="col"><span className="bp-table-label">Features</span></th>{plans.map((p,i)=><th scope="col" key={p.name}><strong>{p.name}</strong><small>{i?'14-day trial':'$0'}</small><Button href="/register" variant={i?'primary':'ghost'} icon={false}>{i?'Try Pro':'Start free'}</Button></th>)}</tr></thead>
      {groups.map((group,i)=><tbody key={group.name}><tr className="bp-group"><th colSpan={3}><button type="button" aria-expanded={open[i]} onClick={()=>setOpen(old=>old.map((v,j)=>j===i?!v:v))}><span>{group.name}</span><FiChevronDown aria-hidden="true"/></button></th></tr>{open[i]&&group.rows.map(([label,a,b])=><tr className="bp-feature" key={label}><th scope="row">{label}</th><td><Value value={a}/></td><td><Value value={b}/></td></tr>)}</tbody>)}
    </table></div>
    <div className="bp-roles"><FiGitBranch/><div><strong>Plan is not role.</strong><p>Developer, Tester, Team Leader, and Admin permissions stay the same. Your subscription controls product capabilities, not team permissions.</p></div></div>
  </div></section>
}
function Integrations() {
  const [active,setActive]=useState(0), [hover,setHover]=useState(false), [focus,setFocus]=useState(false), [visible,setVisible]=useState(false), [reduced,setReduced]=useState(false), [tabVisible,setTabVisible]=useState(true), [cycle,setCycle]=useState(0)
  const root=useRef(null), touch=useRef(null)
  const select=(index)=>{setActive(index);setCycle(n=>n+1)}
  useEffect(()=>{const update=()=>setTabVisible(!document.hidden);update();document.addEventListener('visibilitychange',update);return()=>document.removeEventListener('visibilitychange',update)},[])
  useEffect(()=>{const query=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(query.matches);update();query.addEventListener('change',update);if(!('IntersectionObserver' in window)){setVisible(true);return()=>query.removeEventListener('change',update)}const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0.1});observer.observe(root.current);return()=>{query.removeEventListener('change',update);observer.disconnect()}},[])
  const running=visible&&tabVisible&&!hover&&!focus&&!reduced
  useEffect(()=>{if(!running)return;const timer=setTimeout(()=>setActive(v=>1-v),6500);return()=>clearTimeout(timer)},[active,running,cycle])
  const item=providers[active], Icon=item.Icon
  return <section className="bp-section bp-integrations" aria-label="Engineering integrations"><div className="container">
    <div className="bp-showcase-grid"><div className="bp-showcase-heading"><span className="bp-kicker">Engineering ecosystem</span><h2>Built around the tools<br/>your team already uses.</h2><p>Connect code and issues for a more informed bug workflow.</p></div>
      <div className="bp-showcase-main" ref={root} onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(true)}} onPointerLeave={()=>setHover(false)} onFocus={()=>setFocus(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false)}} onTouchStart={e=>{touch.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchCancel={()=>{touch.current=null}} onTouchEnd={e=>{if(!touch.current)return;const dx=e.changedTouches[0].clientX-touch.current[0],dy=e.changedTouches[0].clientY-touch.current[1];if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)setActive(v=>1-v);touch.current=null}}>
        <div className="bp-showcase-info" key={item.name}>{item.stats.map(([title,description])=><div className="bp-stat" key={title}><h3>{title}</h3><p>{description}</p></div>)}<div className="bp-capabilities"><h4>Capabilities</h4>{item.features.map(f=><span key={f}>{f}</span>)}</div></div>
        <div className={'bp-photo bp-photo--'+item.name.toLowerCase()}>{providers.map((provider,i)=><img key={provider.name} className={i===active?'is-current':''} src={provider.image} alt={i===active?provider.alt:''} aria-hidden={i!==active} loading="lazy" decoding="async" onError={e=>{e.currentTarget.style.visibility='hidden'}}/>)}<div className="bp-photo-shade"/><div className="bp-photo-content" key={item.name}><div className="bp-photo-top"><span><Icon aria-hidden="true"/>{item.name}</span><a href="/integrations" aria-label={'Learn about '+item.name+' integration'}><FiArrowUpRight/></a></div><h3>{item.headline}</h3></div></div>
      </div>
      <div className="bp-provider-controls"><div className="bp-provider-tabs" aria-label="Select integration">{providers.map((p,i)=><button type="button" key={p.name} className={active===i?'is-active':''} aria-pressed={active===i} onClick={()=>select(i)}><p.Icon aria-hidden="true"/>{p.name}{active===i&&<span className={'bp-progress '+(running?'is-running':'')} key={item.name+String(running)+cycle}/>}</button>)}</div></div>
    </div>
  </div></section>
}
function Faq(){return <section className="bp-section bp-faq"><div className="container"><Heading eyebrow="Questions" title="Pricing FAQs" text="Everything you need to know about choosing a plan."/><div className="bp-faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<FiPlus className="bp-faq-plus" aria-hidden="true"/><FiMinus className="bp-faq-minus" aria-hidden="true"/></summary><p>{a}</p></details>)}</div></div></section>}
export default function PricingPage(){return <div className="bp-pricing-only">
  <section className="bp-hero" aria-labelledby="bp-title"><div className="container bp-hero-inner"><span className="bp-kicker">Pricing / BugNerve</span><div className="bp-trial"><FiZap aria-hidden="true"/> 14-day Pro trial with every new workspace</div><h1 id="bp-title">Start with the workflow.<br/><span>Grow with intelligence.</span></h1><p>Choose the capabilities your engineering team needs. Start free, explore Pro for 14 days, and keep your team roles unchanged.</p><div className="bp-hero-actions"><Button href="#plans">Explore plans</Button><Button href="#compare-plans" variant="ghost">Compare features</Button></div><div className="bp-hero-promises"><span><FiCheck/> Core workflow on Free</span><span><FiShield/> Human-led decisions</span><span><FiUsers/> Same team permissions</span></div></div></section>
  <PlanCards/><Comparison/><Integrations/><Faq/><ClosingCTA title="Try the complete BugNerve experience for 14 days."/>
</div>}

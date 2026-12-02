import { useEffect, useRef, useState } from 'react'
import { SiGithub, SiJira } from 'react-icons/si'
import { FiArrowUpRight, FiPause, FiPlay } from 'react-icons/fi'
import { Link } from 'react-router-dom'
const providers = [
 {name:'GitHub', Icon:SiGithub, image:'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85', alt:'Laptop displaying source code on a desk', first:'Code', firstText:'Repository activity and commit history', second:'AI insights', secondText:'Developer recommendations based on engineering context', capabilities:['Repositories','Commits','Pull requests'], title:'Connect your repositories to intelligent bug triage.', href:'/integrations#github', source:'https://unsplash.com/photos/xrVDYZRGdw4'},
 {name:'Jira', Icon:SiJira, image:'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85', alt:'Team collaborating and planning work', first:'Issues', firstText:'Centralized bug and issue tracking', second:'Workflow', secondText:'Connect project management and issue resolution', capabilities:['Issues','Statuses','Priorities'], title:'Bring your issues into one connected resolution workflow.', href:'/integrations#jira', source:'https://unsplash.com/s/photos/team-planning'},
]
export default function IntegrationShowcase(){
 const [active,setActive]=useState(0), [paused,setPaused]=useState(false), [hover,setHover]=useState(false), [focus,setFocus]=useState(false), [reduced,setReduced]=useState(false)
 const swipe=useRef(null), root=useRef(null), [visible,setVisible]=useState(false)
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(m.matches);update();m.addEventListener('change',update);const obs=new IntersectionObserver(([e])=>setVisible(e.isIntersecting));if(root.current)obs.observe(root.current);return()=>{m.removeEventListener('change',update);obs.disconnect()}},[])
 useEffect(()=>{if(paused||hover||focus||reduced||!visible)return;const id=setTimeout(()=>setActive(i=>(i+1)%providers.length),6500);return()=>clearTimeout(id)},[active,paused,hover,focus,reduced,visible])
 const item=providers[active], Icon=item.Icon
 return <section ref={root} className="section bn-integrations" aria-label="Engineering integrations" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocus={()=>setFocus(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false)}}>
 <div className="container bn-showcase"><div className="bn-showcase-title"><div className="eyebrow"><span className="eyebrow__dot"/>Connected engineering</div><h2>Connected tools.<br/>Smarter engineering.</h2><p>Bring your code, issues and engineering workflows together.</p></div>
 <div className="bn-showcase-body" onTouchStart={e=>{swipe.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{if(!swipe.current)return;const dx=e.changedTouches[0].clientX-swipe.current[0],dy=e.changedTouches[0].clientY-swipe.current[1];if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)setActive(i=>1-i);swipe.current=null}}>
 <div className="bn-showcase-stats" key={item.name}><div><h3>{item.first}</h3><p>{item.firstText}</p></div><div><h3>{item.second}</h3><p>{item.secondText}</p></div><div><h4>Capabilities</h4>{item.capabilities.map(c=><p key={c}>{c}</p>)}</div></div>
 <div className={'bn-photo bn-photo--'+item.name.toLowerCase()}>
 {providers.map((p,i)=><img key={p.name} className={i===active?'is-current':''} src={p.image} alt={i===active?p.alt:''} aria-hidden={i!==active} onError={e=>e.currentTarget.style.visibility='hidden'}/>)}
 <div className="bn-photo-overlay"/><div className="bn-photo-content" key={item.name}><div className="bn-photo-brand"><span><Icon/> {item.name}</span><Link to={item.href} aria-label={'Learn about '+item.name}><FiArrowUpRight/></Link></div><h3>{item.title}</h3></div>
 </div></div><div className="bn-showcase-tabs" aria-label="Select an integration">{providers.map((p,i)=><button key={p.name} type="button" className={i===active?'is-active':''} aria-pressed={i===active} onClick={()=>setActive(i)}><p.Icon/>{p.name}</button>)}<button className="bn-pause" type="button" aria-label={paused?'Play slideshow':'Pause slideshow'} onClick={()=>setPaused(v=>!v)}>{paused?<FiPlay/>:<FiPause/>}</button></div>
 </div></section>
}

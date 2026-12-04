import { useMemo, useState } from 'react'
import { FiCheck, FiClock, FiFilter, FiRefreshCw, FiSliders, FiUserCheck, FiX } from 'react-icons/fi'
import { SiGithub, SiJira } from 'react-icons/si'
import RolePageShell from '../../layout/RolePageShell'
import Modal from '../../components/Modal'
import StatusPill from '../../components/StatusPill'
import { triageQueue } from '../../data/mockData'

const extra = [
  { id:'BUG-1292', title:'Checkout crashes on payment submission', severity:'Critical', priority:'P0', component:'Checkout', confidence:92, duplicate:12, developer:'Alex Chen', developerScore:94 },
  { id:'BUG-1290', title:'Login times out after ~60 seconds', severity:'High', priority:'P1', component:'Authentication', confidence:89, duplicate:8, developer:'Priya Desai', developerScore:91 },
]

function ReviewModal({item,onClose}){
  const [decision,setDecision]=useState('accept')
  const [developer,setDeveloper]=useState(item.developer)
  return <Modal open onClose={onClose} eyebrow="Human-in-the-loop review" title={`${item.id} · ${item.title}`} size="xl">
    <div className="triage-review-demo triage-review-demo--queue">
      <section><span className="modal-kicker">Original report</span><h3>{item.title}</h3><p>The tester submitted reproduction steps, environment information, and evidence. The report remains available even if the AI service is offline.</p><div className="bug-evidence"><b>Reported context</b><span>Web application · Production</span><span>Chrome / Windows 11</span><span>Evidence: screenshot + log</span></div></section>
      <section className="ai-review-column"><span className="modal-kicker">AI recommendation</span>{[['Severity',item.severity,`${item.confidence}%`],['Priority',item.priority,'86%'],['Component',item.component,'91%'],['Possible duplicate',`${item.duplicate}% match`,`${item.duplicate}%`]].map(row=><div className="ai-review-row" key={row[0]}><span>{row[0]}</span><b>{row[1]}</b><strong>{row[2]}</strong><i><em style={{width:row[2]}}/></i></div>)}<div className="developer-reason"><span>{item.developerScore}%</span><div><b>{item.developer}</b><p>Top candidate from expertise, similar fixes, file history, and workload.</p></div></div></section>
      <section><span className="modal-kicker">Your decision</span><div className="decision-buttons">{[['accept',FiCheck],['modify',FiSliders],['reject',FiX]].map(([key,Icon])=><button className={decision===key?'is-active':''} key={key} onClick={()=>setDecision(key)}><Icon/>{key[0].toUpperCase()+key.slice(1)}</button>)}</div><label>Final developer<select value={developer} onChange={(e)=>setDeveloper(e.target.value)}><option>{item.developer}</option><option>Ahmed Hassan</option><option>Sara Omar</option><option>Youssef Nader</option></select></label><p className="form-help">Accept keeps AI suggestions. Modify lets you override them. Reject discards the recommendation while keeping the bug.</p></section>
    </div>
    <div className="modal-actions"><button className="secondary" onClick={onClose}>Review later</button><button className="primary" onClick={onClose}><FiUserCheck/> Save final decision</button></div>
  </Modal>
}

export default function AITriageQueuePage({theme,onToggleTheme}){
  const items=useMemo(()=>[...extra,...triageQueue],[triageQueue])
  const [selected,setSelected]=useState(items[0])
  const [reviewing,setReviewing]=useState(null)
  const guide={title:'AI Triage',purpose:'AI prepares a first pass, then a Team Leader reviews the evidence and makes the final decision.',role:'Team Leader',actions:['Prioritize pending reviews','Inspect AI signals','Compare duplicate candidates','Assign the final developer'],api:['GET /api/triage/queue','GET /api/bugs/{id}/ai-analysis','POST /api/bugs/{id}/triage-review']}
  return <RolePageShell role="leader" theme={theme} onToggleTheme={onToggleTheme} guide={guide}>
    <div className="triage-queue-head"><div><span>AI-assisted decision workspace</span><h1>AI Triage Queue</h1><p>Review, confirm, or adjust AI suggestions before assignment.</p></div><div><button className="secondary"><FiRefreshCw/> Sync now</button><button className="primary" onClick={()=>setReviewing(selected)}>Assign selected (1)</button></div></div>

    <section className="triage-queue-stats">
      <Stat icon="bug" label="Open bugs" value="1,248" note="-12%"/>
      <Stat icon="check" label="Needs review" value="312" note="-18%"/>
      <Stat icon="copy" label="Duplicate candidates" value="284" note="+9%" bad/>
      <Stat icon="clock" label="Avg triage time" value="6.2 min" note="-36%"/>
    </section>

    <div className="triage-queue-layout">
      <section className="triage-queue-table-card">
        <header><div><h2>Triage queue <span>({items.length})</span></h2></div><div><button><FiFilter/> All repositories</button><button>All severities</button><button>Needs review</button></div></header>
        <div className="triage-queue-table-wrap"><table className="triage-queue-table"><thead><tr><th></th><th>Bug ID</th><th>Title</th><th>Severity</th><th>Priority</th><th>Component</th><th>Dup.</th><th>Suggested developer</th><th>Status</th></tr></thead><tbody>{items.map((item,i)=><tr key={item.id} className={selected?.id===item.id?'is-selected':''} onClick={()=>setSelected(item)}><td><input type="checkbox" checked={selected?.id===item.id} onChange={()=>setSelected(item)}/></td><td><b>{item.id}</b></td><td><strong>{item.title}</strong><small>{i%2===0?'web-app':'auth-service'}</small></td><td><StatusPill tone={item.severity==='Critical'?'red':item.severity==='High'||item.severity==='Major'?'orange':'blue'}>{item.severity}</StatusPill></td><td><StatusPill tone={item.priority==='P0'||item.priority==='P1'?'orange':'blue'}>{item.priority}</StatusPill></td><td>{item.component}</td><td>{item.duplicate}%</td><td><span className="triage-queue-person"><i>{item.developer.split(' ').map(x=>x[0]).join('').slice(0,2)}</i>{item.developer}</span></td><td><span className="triage-queue-status">Needs review</span></td></tr>)}</tbody></table></div>

        <div className="triage-queue-bottom-grid"><div className="triage-queue-chart-card"><header><div><b>Triage throughput</b><small>Last 7 days</small></div><span>178 / day</span></header><svg viewBox="0 0 600 180" preserveAspectRatio="none"><path d="M0 130 C60 105,110 120,160 82 S255 112,315 74 S420 94,470 55 S555 72,600 35" fill="none" stroke="#1f6fff" strokeWidth="4"/><path d="M0 150 H600" stroke="#dfe8f4"/><path d="M0 105 H600" stroke="#edf2f8"/><path d="M0 60 H600" stroke="#edf2f8"/></svg></div><div className="triage-queue-outcome"><header><b>Assignment outcome</b><small>Last 7 days</small></header><div><span className="triage-queue-donut">1,248<small>triaged</small></span><ul><li><i className="blue"/>Assigned <b>72%</b></li><li><i className="sky"/>Duplicate <b>16%</b></li><li><i className="slate"/>Backlog <b>12%</b></li></ul></div></div></div>
      </section>

      <aside className="triage-queue-side">
        <section><header><div><small>Selected bug</small><h2>{selected.id}</h2></div><span>Needs review</span></header><h3>{selected.title}</h3><p>The issue is ready for a human decision after automated analysis.</p><div className="triage-queue-tags"><span>web-app</span><span>Staging</span><span>v2.14.0</span></div><div className="triage-queue-side-actions"><button>View full report</button><button><SiJira/> Open in Jira</button></div></section>
        <section className="triage-queue-analysis"><header><h2>AI Analysis</h2><span>{selected.confidence}% confidence</span></header><dl><div><dt>Predicted severity</dt><dd>{selected.severity}</dd></div><div><dt>Predicted priority</dt><dd>{selected.priority}</dd></div><div><dt>Predicted component</dt><dd>{selected.component}</dd></div><div><dt>Duplicate candidate</dt><dd>{selected.duplicate}% match</dd></div></dl><p><b>Explanation</b> Recommendation combines component ownership, similar fixes, repository history, and current workload.</p><div className="triage-queue-recommend"><span>{selected.developer.split(' ').map(x=>x[0]).join('').slice(0,2)}</span><div><small>Recommended developer</small><b>{selected.developer}</b><em><SiGithub/> {selected.developerScore}% fit</em></div><button onClick={()=>setReviewing(selected)}>Assign</button></div></section>
        <section className="triage-queue-activity"><header><h2>Recent activity</h2></header>{[['green','Jira issue imported', '18 min'],['blue','GitHub PR linked', '15 min'],['slate','Duplicate check completed','12 min'],['blue','Developer recommendation generated','8 min'],['green','Moved to Needs review','2 min']].map(([tone,text,time])=><p key={text}><i className={tone}/><span>{text}</span><small>{time}</small></p>)}</section>
      </aside>
    </div>
    {reviewing&&<ReviewModal item={reviewing} onClose={()=>setReviewing(null)}/>} 
  </RolePageShell>
}

function Stat({label,value,note,bad}){return <article><i><FiClock/></i><div><span>{label}</span><b>{value}</b><small className={bad?'bad':''}>{note} <em>vs. previous 7 days</em></small></div></article>}

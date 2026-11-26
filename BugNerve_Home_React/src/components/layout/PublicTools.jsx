import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import { FiArrowUp, FiMessageCircle, FiSend, FiX, FiArrowUpRight } from 'react-icons/fi'

const topics = [
  { keys:/jira|sync|integration|جيرا|ربط/i, question:'How does Jira sync work?', text:'In a Jira-connected project, BugNerve imports issues, prepares recommendations and can synchronize approved assignment and status changes. Jira remains the workflow source of truth.', href:'/integrations', label:'Explore integrations' },
  { keys:/github|git|commit|repository|code|جت|جيت|كود/i, question:'How does GitHub help?', text:'GitHub provides repository history, commits, changed files and pull requests. BugNerve uses this evidence for developer recommendations and linking fixes to bugs.',href:'/developer-intelligence',label:'Developer intelligence'},
  { keys:/assign|recommend|triage|model|ai|developer|ترشيح|توزيع|تحليل|ذكاء/i, question:'Who assigns the developer?', text:'BugNerve suggests severity, priority, component, possible duplicates and developer matches. The Team Leader reviews the suggestions and makes the final assignment decision.',href:'/ai-triage',label:'Explore triage'},
  { keys:/standalone|without|بدون|من غير/i,question:'Can I work without Jira?',text:'Yes. In standalone mode BugNerve manages reporting, assignment, status, resolution and verification within its own workspace.',href:'/product',label:'Product overview'},
  { keys:/price|pricing|plan|free|trial|سعر|مجاني/i,question:'What plans are available?',text:'The prototype describes a Free plan and a 14-day Pro trial. Pro is designed for advanced recommendations and integrations. See the pricing page for the current project plan.',href:'/pricing',label:'See plans'},
  { keys:/test|verify|close|reopen|اختبار|اختبر/i,question:'How are fixes verified?',text:'After a developer marks a bug resolved, a tester checks the fix. A successful verification closes the bug; a failed verification reopens it with feedback.',href:'/tester/verification',label:'Verification demo'},
  { keys:/report|bug|issue|بلاغ|مشكلة/i,question:'How do I report a bug?',text:'Open the tester workspace and submit a title, description, reproduction steps, expected and actual behavior, and evidence. Jira issues can also be imported when connected.',href:'/tester/report-bug',label:'Report a bug demo'},
  { keys:/demo|start|workspace|role|تجربة|ابدأ/i,question:'Where can I try the demo?',text:'The interactive prototype includes Admin, Team Leader, Developer and Tester workspaces using sample data. No external account is required to explore them.',href:'/app',label:'Open product demo'},
]
function answer(value){return topics.find(t=>t.question===value)||((/standalone|without|بدون|من غير/i.test(value))?topics[3]:null)||topics.find(t=>t.keys.test(value))||{text:'I can explain BugNerve’s workflow, developer recommendations, Jira, GitHub, verification and plans. Choose a topic or visit the documentation for more details.',href:'/docs',label:'Open documentation'}}
export default function PublicTools(){
  const [open,setOpen]=useState(false),[input,setInput]=useState(''),[messages,setMessages]=useState([])
  const historyRef=useRef(null), inputRef=useRef(null), triggerRef=useRef(null)
  const location=useLocation()
  useEffect(()=>{setOpen(false)},[location.pathname])
  useEffect(()=>{if(open) inputRef.current?.focus();const handle=e=>{if(e.key==='Escape'&&open){setOpen(false);triggerRef.current?.focus()}};window.addEventListener('keydown',handle);return()=>window.removeEventListener('keydown',handle)},[open])
  useEffect(()=>{const h=historyRef.current;if(h)h.scrollTop=h.scrollHeight},[messages,open])
  function send(value){const q=value.trim();if(!q)return;setMessages(old=>[...old,{question:q,...answer(q)}]);setInput('')}
  function top(){const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(window.__bnLenis)window.__bnLenis.scrollTo(0,{immediate:reduced});else window.scrollTo({top:0,behavior:reduced?'auto':'smooth'})}
  return createPortal(<div className="bn-public-tools">
    <button className="bn-back-top" onClick={top} aria-label="Back to top" title="Back to top"><FiArrowUp/></button>
    <button ref={triggerRef} className="bn-help-toggle" onClick={()=>setOpen(x=>!x)} aria-label={open?'Close BugNerve assistant':'Open BugNerve assistant'} aria-expanded={open} aria-controls="bn-help-panel">{open?<FiX/>:<FiMessageCircle/>}<span>{open?'Close':'Need help?'}</span></button>
    {open&&<section className="bn-help-panel" id="bn-help-panel" role="dialog" aria-label="BugNerve assistant" data-lenis-prevent><header><div><strong>BugNerve assistant</strong><small>Project guide · demo</small></div><button onClick={()=>{setOpen(false);triggerRef.current?.focus()}} aria-label="Close assistant"><FiX/></button></header><div className="bn-help-history" ref={historyRef} aria-live="polite"><p className="bn-help-msg">Hi! Ask me about BugNerve, Jira, GitHub or how your team can manage a bug.</p><div className="bn-help-prompts">{[topics[0],topics[1],topics[2],topics[3],topics[7]].map(t=><button key={t.question} onClick={()=>send(t.question)}>{t.question}</button>)}</div>{messages.map((m,i)=><div key={i}><p className="bn-help-msg bn-help-msg--user">{m.question}</p><div className="bn-help-msg">{m.text}<Link to={m.href} onClick={()=>setOpen(false)}>{m.label}<FiArrowUpRight/></Link></div></div>)}</div><form onSubmit={e=>{e.preventDefault();send(input)}}><input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask about BugNerve…" aria-label="Your question" maxLength={300}/><button aria-label="Send question" disabled={!input.trim()}><FiSend/></button></form><footer>Local guide with prepared answers · not a connected AI model.</footer></section>}
  </div>, document.body)
}

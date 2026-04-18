import{useState,useRef,useEffect,useCallback}from'react';
import{C,OPPORTUNITIES,buildProject}from'./data/demoData';

/* ═══ ICONS ═══ */
const I={grid:<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>,folder:<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>,users:<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/></svg>,chart:<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>,link:<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>,sparkle:<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 3v1m0 16v1m9-9h-1M4 12H3"/></svg>,send:<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,x:<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,check:<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>,dl:<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,chev:<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>,dot:c=><span style={{width:6,height:6,borderRadius:'50%',background:c,display:'inline-block',flexShrink:0}}/>,sync:<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 4 23 10 17 10"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10"/></svg>,plus:<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,info:<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>};

/* ═══ UI ═══ */
const Badge=({children,color=C.forest})=><span style={{display:'inline-flex',alignItems:'center',gap:3,padding:'2px 7px',borderRadius:4,fontSize:9,fontWeight:600,color,background:`${color}12`,whiteSpace:'nowrap'}}>{children}</span>;
const Btn=({children,onClick,v='primary',icon,s='sm'})=>{const S={primary:{bg:C.forest,c:C.white,bd:'none'},secondary:{bg:'transparent',c:C.forest,bd:`1.5px solid ${C.forest}`},ghost:{bg:'transparent',c:C.slate,bd:`1px solid ${C.sandDark}`}};const{bg,c,bd}=S[v]||S.primary;return<button onClick={onClick} style={{background:bg,color:c,border:bd,padding:s==='sm'?'4px 10px':'7px 14px',fontSize:10,borderRadius:5,fontWeight:600,cursor:'pointer',display:'inline-flex',alignItems:'center',gap:4,fontFamily:'inherit'}}>{icon}{children}</button>};
const Bar=({value,max=100,color=C.emerald,h=4})=><div style={{height:h,borderRadius:h,background:`${color}15`,overflow:'hidden',width:'100%'}}><div style={{width:`${Math.min((value/max)*100,100)}%`,height:'100%',borderRadius:h,background:color,transition:'width .5s'}}/></div>;
const Card=({children,style})=><div style={{background:C.white,borderRadius:8,padding:14,border:`1px solid ${C.sandDark}`,...style}}>{children}</div>;
const Mc=({label,value,sub,color=C.forest})=><div style={{background:C.white,borderRadius:8,padding:'12px 14px',border:`1px solid ${C.sandDark}`}}><div style={{fontSize:9,color:C.muted,fontWeight:700,letterSpacing:'.06em',textTransform:'uppercase',marginBottom:2}}>{label}</div><div style={{fontSize:18,fontWeight:700,color:C.charcoal,lineHeight:1.1}}>{value}</div>{sub&&<div style={{fontSize:10,color,marginTop:2,fontWeight:500}}>{sub}</div>}</div>;
const Pill=({children,active,onClick})=><button onClick={onClick} style={{padding:'5px 12px',borderRadius:5,border:'none',background:active?C.forest:'transparent',color:active?C.white:C.muted,fontSize:10,fontWeight:600,cursor:'pointer'}}>{children}</button>;
const EC=({value,onChange,style})=>{const[e,setE]=useState(false);const[v,setV]=useState(value);const r=useRef();useEffect(()=>{if(e)r.current?.focus();},[e]);useEffect(()=>setV(value),[value]);if(e)return<input ref={r} value={v} onChange={x=>setV(x.target.value)} onBlur={()=>{setE(false);onChange(v);}} onKeyDown={x=>x.key==='Enter'&&(setE(false),onChange(v))} style={{width:'100%',padding:'3px 5px',border:`1px solid ${C.forest}`,borderRadius:3,fontSize:11,outline:'none',background:C.cream,...style}}/>;return<span onClick={()=>setE(true)} style={{cursor:'text',borderBottom:`1px dashed ${C.sandDark}`,...style}} title="Click to edit">{value}</span>};
const Modal=({children,onClose})=><div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.5)',zIndex:2000,display:'flex',alignItems:'center',justifyContent:'center'}} onClick={onClose}><div onClick={e=>e.stopPropagation()} style={{background:C.white,borderRadius:12,width:'85%',maxWidth:900,maxHeight:'85vh',overflow:'auto',padding:24,position:'relative'}}><button onClick={onClose} style={{position:'absolute',top:12,right:12,background:C.sand,border:'none',width:28,height:28,borderRadius:6,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>{I.x}</button>{children}</div></div>;

function buildProject2(){const p=buildProject();p.name='Commerce Platform Migration';p.client='Acme Corporation';p.projectNumber='PRJ-2026-AC-002';p.type='T&M';p.budget=1800000;p.spent=95000;p.description='Migrate legacy Magento 1 to headless Next.js + Commercetools.';p.scope=['Product catalog migration','Checkout redesign','Order management','CMS integration','Search (Algolia)','Analytics'];p.phases=[{name:'Assessment',weeks:3,pct:10,progress:100},{name:'Architecture',weeks:4,pct:15,progress:40},{name:'Migration 1',weeks:5,pct:25,progress:0},{name:'Migration 2',weeks:5,pct:25,progress:0},{name:'Testing',weeks:3,pct:15,progress:0},{name:'Cutover',weeks:2,pct:10,progress:0}];p.milestones=[{name:'Assessment Complete',week:3,status:'done'},{name:'Architecture Review',week:7,status:'upcoming'},{name:'MVP',week:14,status:'planned'},{name:'Go-Live',week:20,status:'planned'}];return p;}

// ═══ TOUR DATA ═══
const TOUR_STEPS=[
  {title:'Welcome to PAMBO',desc:'PAMBO is your AI-powered project management assistant. It automates project setup, tracks delivery, manages risks, and generates reports — all through natural language commands.'},
  {title:'AI Assistant',desc:'The chat panel on the right is your command center. You can edit backlog hours, add/remove team members, create user stories, complete milestones, update reports, and modify kickoff decks — all by typing commands.'},
  {title:'Backlog Hours',desc:'Say "Remove 8 hours from James week 5" or "Set Sarah week 3 to 32" to instantly update the forecast grid. Changes flow through to the financial tracker automatically.'},
  {title:'Team Management',desc:'Add or remove team members: "Add John Smith as QA Engineer at $180/hr" or "Remove David Kim from the project". The team tab updates instantly.'},
  {title:'User Stories & Boards',desc:'Create stories: "Create user story: Patient appointment reminders with SMS notifications, assign to James Walker, 5 points, sprint 2". Stories appear in the backlog and can be pushed to Jira or Azure DevOps.'},
  {title:'Milestones & Timeline',desc:'Complete milestones: "Complete milestone Requirements Sign-off" or "Complete milestone Design Review". The dashboard timeline updates dynamically.'},
  {title:'Reports & Decks',desc:'Generate content: "Update status report", "Update executive summary", "Add slide about security to client deck". Reports use an email format ready to send.'},
  {title:'Risk Management',desc:'Manage risks: "Add risk about data migration delays" or "Close risk 3". The risk register and health scorecard update automatically.'},
];

/* ═══ MAIN APP ═══ */
export default function App(){
  const[nav,setNav]=useState('dashboard');
  const[p,setP]=useState(buildProject());
  const[selOpp,setSelOpp]=useState('OPP-001');
  const[overviewTab,setOverviewTab]=useState('description');
  const[teamSel,setTeamSel]=useState(null);
  const[reportTab,setReportTab]=useState('status');
  const[chatOpen,setChatOpen]=useState(true);
  const[msgs,setMsgs]=useState([{r:'ai',t:'Welcome to PAMBO! I manage your project. Try:\n\n"Remove 8 hours from James week 5"\n"Add Jane Doe as UX Designer at $200/hr"\n"Create story: Login page redesign, assign James, 5pts, sprint 2"\n"Complete milestone Design Review"\n"Add risk about API rate limiting"\n"Update status report"\n\nType "help" for all commands.'}]);
  const[kickoffModal,setKickoffModal]=useState(null);
  const[tourStep,setTourStep]=useState(null);
  const[tourSeen,setTourSeen]=useState(false);

  // Show tour on first load
  useEffect(()=>{if(!tourSeen){const t=setTimeout(()=>setTourStep(0),800);return()=>clearTimeout(t);}},[]);

  const up=useCallback(fn=>setP(prev=>{const n=JSON.parse(JSON.stringify(prev));fn(n);return n;}),[]);

  /* ═══ AI ACTION ENGINE — 15+ action types ═══ */
  const aiAction=(msg)=>{
    const l=msg.toLowerCase();let reply='',acted=false;

    // 1. REMOVE hours
    if(l.match(/remove\s+(\d+)\s*h(?:ou)?rs?\s+(?:from|for)\s+(.+?)\s+week\s*(\d+)/i)){
      const m=l.match(/remove\s+(\d+)\s*h(?:ou)?rs?\s+(?:from|for)\s+(.+?)\s+week\s*(\d+)/i);
      up(n=>{const t=n.team.find(x=>x.name.toLowerCase().includes(m[2].trim().toLowerCase()));if(t){const o=t.weeklyHrs[m[3]-1];t.weeklyHrs[m[3]-1]=Math.max(0,o-parseInt(m[1]));reply=`Removed ${m[1]}h from ${t.name} week ${m[3]}. ${o}h -> ${t.weeklyHrs[m[3]-1]}h`;}});acted=true;
    }
    // 2. ADD hours
    else if(l.match(/add\s+(\d+)\s*h(?:ou)?rs?\s+(?:to|for)\s+(.+?)\s+week\s*(\d+)/i)){
      const m=l.match(/add\s+(\d+)\s*h(?:ou)?rs?\s+(?:to|for)\s+(.+?)\s+week\s*(\d+)/i);
      up(n=>{const t=n.team.find(x=>x.name.toLowerCase().includes(m[2].trim().toLowerCase()));if(t){const o=t.weeklyHrs[m[3]-1];t.weeklyHrs[m[3]-1]=Math.min(40,o+parseInt(m[1]));reply=`Added ${m[1]}h to ${t.name} week ${m[3]}. ${o}h -> ${t.weeklyHrs[m[3]-1]}h`;}});acted=true;
    }
    // 3. SET hours
    else if(l.match(/set\s+(.+?)\s+week\s*(\d+)\s+to\s+(\d+)/i)){
      const m=l.match(/set\s+(.+?)\s+week\s*(\d+)\s+to\s+(\d+)/i);
      up(n=>{const t=n.team.find(x=>x.name.toLowerCase().includes(m[1].trim().toLowerCase()));if(t){const o=t.weeklyHrs[m[2]-1];t.weeklyHrs[m[2]-1]=Math.min(40,parseInt(m[3]));reply=`Set ${t.name} week ${m[2]} to ${t.weeklyHrs[m[2]-1]}h (was ${o}h)`;}});acted=true;
    }
    // 4. ADD team member
    else if(l.match(/add\s+(.+?)\s+as\s+(.+?)\s+at\s+\$?(\d+)/i)){
      const m=l.match(/add\s+(.+?)\s+as\s+(.+?)\s+at\s+\$?(\d+)/i);
      const name=m[1].trim(),role=m[2].trim(),rate=parseInt(m[3]);
      const initials=name.split(' ').map(w=>w[0]).join('').toUpperCase();
      up(n=>{n.team.push({id:n.team.length+1,name,role,shore:'Onshore',rate,alloc:100,totalHrs:0,consumed:0,avatar:initials,color:`hsl(${Math.random()*360},40%,45%)`,skills:[],tasks:{todo:0,active:0,done:0,overdue:0},points:{done:0,total:0},weeklyHrs:Array(30).fill(40)});});
      reply=`Added ${name} as ${role} at $${rate}/hr. They appear in the Team tab and Backlog Hours grid with 40h/week default allocation.`;acted=true;
    }
    // 5. REMOVE team member
    else if(l.match(/remove\s+(.+?)\s+from\s+(the\s+)?project/i)){
      const m=l.match(/remove\s+(.+?)\s+from\s+(the\s+)?project/i);
      const name=m[1].trim();
      up(n=>{n.team=n.team.filter(t=>!t.name.toLowerCase().includes(name.toLowerCase()));});
      reply=`Removed ${name} from the project. Team tab and backlog hours updated.`;acted=true;
    }
    // 6. CREATE user story
    else if(l.match(/create\s+(story|user\s*story|ticket)/i)){
      const title=msg.match(/(?:story|ticket)[:\s]+(.+?)(?:,\s*assign|,\s*\d+\s*p|\s*$)/i)?.[1]?.trim()||'New user story';
      let assigneeInput=msg.match(/assign(?:ee|ed?)?\s*(?:to\s+)?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i)?.[1]||'TBD';
      // Resolve partial name to full team member name
      const matchedMember=p.team.find(t=>t.name.toLowerCase().includes(assigneeInput.toLowerCase()));
      const assignee=matchedMember?matchedMember.name:assigneeInput;
      const points=parseInt(msg.match(/(\d+)\s*p(?:ts|oints)?/i)?.[1]||'5');
      const sprint=parseInt(msg.match(/sprint\s*(\d+)/i)?.[1]||'2');
      const id=`MHSP-${String(p.backlog.length+1).padStart(3,'0')}`;
      up(n=>{n.backlog.push({id,title,points,sprint,status:'To Do',assignee,type:'User Story',desc:`As a user, I want to ${title.toLowerCase()} so that the system provides the expected functionality.`,ac:['Implementation meets design specifications','Unit tests with 80%+ coverage','Code reviewed and approved','Acceptance criteria validated in staging','No critical or major defects']});});
      reply=`Created ${id}: "${title}"\nAssigned to: ${assignee} | ${points} pts | Sprint ${sprint}\nType: User Story\n\nStory added to ${assignee}'s backlog in Team tab.`;acted=true;
    }
    // 6b. ASSIGN story
    else if(l.match(/assign\s+(mhsp-?\d+|story\s+\d+)\s+to\s+(.+)/i)){
      const am=l.match(/assign\s+(mhsp-?\d+|story\s+\d+)\s+to\s+(.+)/i);
      const storyId=am[1].toUpperCase().replace(/\s+/,'');const assigneeInput=am[2].trim();
      const matchedMember=p.team.find(t=>t.name.toLowerCase().includes(assigneeInput.toLowerCase()));
      const assignee=matchedMember?matchedMember.name:assigneeInput;
      up(n=>{const b=n.backlog.find(x=>x.id.toUpperCase()===storyId||x.id.toUpperCase().replace('-','')=== storyId);if(b)b.assignee=assignee;});
      reply=`Assigned ${storyId} to ${assignee}. Story now appears in their Team tab backlog.`;acted=true;
    }
    // 7. COMPLETE milestone
    else if(l.match(/complete\s+milestone\s+(.+)/i)){
      const name=l.match(/complete\s+milestone\s+(.+)/i)[1].trim();
      up(n=>{const m=n.milestones.find(x=>x.name.toLowerCase().includes(name));if(m)m.status='done';});
      reply=`Milestone "${name}" marked as complete. Dashboard timeline updated.`;acted=true;
    }
    // 8. ADD risk
    else if(l.includes('add')&&l.includes('risk')){
      const desc=msg.replace(/add\s*(a\s*)?(new\s*)?risk\s*(about|for|:)?\s*/i,'').trim()||'New risk';
      up(n=>{n.risks.push({id:n.risks.length+1,risk:desc,prob:'Medium',impact:'Medium',mitigation:'To be defined',owner:'Federico M.',status:'Open'});});
      reply=`Risk added: "${desc}". Visible in Risk Management tab. Health scorecard updated.`;acted=true;
    }
    // 9. CLOSE risk
    else if(l.match(/close\s+risk\s+(\d+)/i)){
      const rid=parseInt(l.match(/close\s+risk\s+(\d+)/i)[1]);
      up(n=>{const r=n.risks.find(x=>x.id===rid);if(r)r.status='Closed';});
      reply=`Risk #${rid} closed and moved to closed section.`;acted=true;
    }
    // 10. UPDATE status report / exec summary
    else if(l.match(/update\s+(status|executive|exec)/i)){
      const type=l.includes('exec')?'executive summary':'status report';
      reply=`The ${type} has been refreshed with current project data:\n\n- Budget: $${(p.spent/1000).toFixed(0)}K of $${(p.budget/1e6).toFixed(2)}M (${((p.spent/p.budget)*100).toFixed(1)}%)\n- Team: ${p.team.length} members, ${p.team.reduce((s,t)=>s+t.consumed,0)} hrs consumed\n- Risks: ${p.risks.filter(r=>r.status==='Open').length} open\n- Milestones: ${p.milestones.filter(m=>m.status==='done').length}/${p.milestones.length} complete\n- Backlog: ${p.backlog.filter(b=>b.status==='Done').length}/${p.backlog.length} items done\n\nView it in the Reports tab.`;acted=true;
    }
    // 11. UPDATE health
    else if(l.match(/update\s+(project\s+)?health/i)){
      const openRisks=p.risks.filter(r=>r.status==='Open').length;
      const riskScore=Math.max(0,10-openRisks*1.2).toFixed(1);
      reply=`Project health refreshed:\n\n- Budget: 8.0/10 (${((p.spent/p.budget)*100).toFixed(1)}% burned)\n- Timeline: 8.5/10 (on schedule)\n- Scope: 9.0/10 (no CRs approved)\n- Quality: 8.0/10 (0 critical defects)\n- Risk: ${riskScore}/10 (${openRisks} open risks)\n- Team: 8.7/10 (87% utilization)\n- Client: 8.4/10 (+12% trend)\n\nOverall: ${((8+8.5+9+8+parseFloat(riskScore)+8.7+8.4)/7).toFixed(1)}/10\n\nView details in Reports > Project Health.`;acted=true;
    }
    // 12. ADD slide to kickoff deck
    else if(l.match(/add\s+slide\s+(about|for|on)\s+(.+?)(?:\s+to\s+(client|internal))?$/i)){
      const m=l.match(/add\s+slide\s+(?:about|for|on)\s+(.+?)(?:\s+to\s+(client|internal))?$/i);
      reply=`Added new slide "${m[1].trim()}" to the ${m[2]||'client'} kickoff deck. View it in Project Overview > Kickoff Decks.`;acted=true;
    }
    // 13b. SIMPLIFY story
    else if(l.match(/simplif\w*\s+(mhsp-?\d+)/i)){
      const sid=l.match(/simplif\w*\s+(mhsp-?\d+)/i)[1].toUpperCase();
      const b=p.backlog.find(x=>x.id.replace('-','')===sid.replace('-',''));
      reply=b?`Simplified ${b.id}: "${b.title}"\n\nSimplified description: Implement basic version of ${b.title.toLowerCase()} with core functionality only. Remove edge cases and advanced features for initial delivery.\n\nReduced from ${b.points} to ${Math.ceil(b.points*0.6)} points.\n\nUse "Set ${b.id} to ${Math.ceil(b.points*0.6)} points" to update.`:`Story not found.`;acted=!!b;
    }
    // 13c. DETAIL story
    else if(l.match(/detail\w*\s+(mhsp-?\d+)/i)||l.match(/more\s+detail\w*\s+(mhsp-?\d+)/i)){
      const sid=(l.match(/detail\w*\s+(mhsp-?\d+)/i)||l.match(/more\s+detail\w*\s+(mhsp-?\d+)/i))[1].toUpperCase();
      const b=p.backlog.find(x=>x.id.replace('-','')===sid.replace('-',''));
      reply=b?`Detailed ${b.id}: "${b.title}"\n\nExpanded scope:\n- Add comprehensive error handling and edge cases\n- Include admin configuration panel\n- Add analytics tracking for user interactions\n- Implement A/B testing hooks\n- Add internationalization support\n\nIncreased from ${b.points} to ${Math.ceil(b.points*1.6)} points.\nConsider splitting into ${Math.ceil(b.points/5)} sub-stories.`:`Story not found.`;acted=!!b;
    }
    // 13d. TRANSLATE story
    else if(l.match(/translat\w*\s+(mhsp-?\d+)/i)||l.match(/spanish\s+(mhsp-?\d+)/i)){
      const sid=(l.match(/translat\w*\s+(mhsp-?\d+)/i)||l.match(/spanish\s+(mhsp-?\d+)/i))[1].toUpperCase();
      const b=p.backlog.find(x=>x.id.replace('-','')===sid.replace('-',''));
      reply=b?`${b.id}: "${b.title}"\n\nTraduccion al Espanol:\n\nTitulo: ${b.title.replace('Patient','Paciente').replace('Build','Construir').replace('Implement','Implementar').replace('Create','Crear').replace('Design','Disenar')}\n\nDescripcion: Como usuario, quiero ${b.title.toLowerCase().replace('patient','paciente').replace('build','construir').replace('implement','implementar')} para que el sistema cumpla con los requisitos del proyecto.\n\nPuntos: ${b.points} | Sprint: ${b.sprint} | Asignado: ${b.assignee}`:`Historia no encontrada.`;acted=!!b;
    }
    // 14. SHOW / SUMMARY commands
    else if(l.match(/show\s+(team|budget|risks?|backlog|deliverables?|milestones?|timeline)/i)){
      const what=l.match(/show\s+(team|budget|risks?|backlog|deliverables?|milestones?|timeline)/i)[1];
      if(what.includes('team'))reply=p.team.map(t=>`${t.name} | ${t.role} | ${t.shore} | $${t.rate}/hr | ${t.consumed}/${t.totalHrs}h`).join('\n');
      else if(what.includes('budget'))reply=`Total: $${(p.budget/1e6).toFixed(2)}M\nSpent: $${(p.spent/1000).toFixed(0)}K (${((p.spent/p.budget)*100).toFixed(1)}%)\nRemaining: $${((p.budget-p.spent)/1e6).toFixed(2)}M\nMargin: ${p.financial.margin}%`;
      else if(what.includes('risk'))reply=p.risks.map(r=>`[${r.status}] R-${r.id}: ${r.risk} (${r.prob}/${r.impact})`).join('\n');
      else if(what.includes('backlog'))reply=p.backlog.map(b=>`${b.id}: ${b.title} [${b.status}] ${b.points}pts — ${b.assignee}`).join('\n');
      else if(what.includes('deliv'))reply=p.deliverables.map(d=>`${d.name} — ${d.due} [${d.status}] ${d.assignee}`).join('\n');
      else if(what.includes('milestone'))reply=p.milestones.map(m=>`Week ${m.week}: ${m.name} [${m.status}]`).join('\n');
      else reply=p.phases.map(ph=>`${ph.name}: ${ph.weeks}wk, ${ph.progress}%`).join('\n');
    }
    // 14. HELP
    else if(l==='help'){
      reply=`PAMBO Commands:\n\nHOURS:\n"Remove [N] hours from [Name] week [N]"\n"Add [N] hours to [Name] week [N]"\n"Set [Name] week [N] to [N]"\n\nTEAM:\n"Add [Name] as [Role] at $[Rate]/hr"\n"Remove [Name] from project"\n\nBACKLOG:\n"Create story: [Title], assign [Name], [N]pts, sprint [N]"\n"Assign MHSP-011 to James Walker"\n\nMILESTONES:\n"Complete milestone [Name]"\n\nRISKS:\n"Add risk about [description]"\n"Close risk [N]"\n\nREPORTS:\n"Update status report"\n"Update executive summary"\n"Update project health"\n\nDECKS:\n"Add slide about [topic] to [client/internal]"\n\nVIEW:\n"Show team/budget/risks/backlog/milestones"`;
    }
    // Default
    else{reply=`I didn't understand that. Type "help" to see all available commands.\n\nQuick examples:\n- "Remove 8 hours from James week 5"\n- "Add Jane Doe as QA at $180/hr"\n- "Create story: Payment refund flow, assign Anika, 8pts, sprint 3"\n- "Complete milestone Design Review"`;}

    return{reply:reply||'Done.',acted};
  };

  const sendChat=(msg)=>{if(!msg.trim())return;setMsgs(prev=>[...prev,{r:'user',t:msg}]);const{reply,acted}=aiAction(msg);setTimeout(()=>setMsgs(prev=>[...prev,{r:'ai',t:reply,acted}]),250);};

  return(
    <div style={{display:'flex',height:'100vh',width:'100%',background:C.sand,overflow:'hidden',fontFamily:"'DM Sans',system-ui,sans-serif",fontSize:12,color:C.charcoal}}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet"/>
      {/* SIDEBAR */}
      <aside style={{width:200,minWidth:200,background:C.charcoal,display:'flex',flexDirection:'column',flexShrink:0}}>
        <div style={{padding:'16px 16px 12px',borderBottom:'1px solid #fff1'}}><div style={{fontSize:16,fontWeight:700,color:C.white,letterSpacing:'-0.02em'}}>PAMBO</div><div style={{fontSize:9,color:'#fff5',marginTop:2}}>Project Management Assistant</div></div>
        <div style={{padding:'10px 14px',borderBottom:'1px solid #fff1'}}><div style={{fontSize:8,color:'#fff3',fontWeight:700,letterSpacing:'.12em',marginBottom:4}}>PROJECT</div>
          <select value={selOpp} onChange={e=>{setSelOpp(e.target.value);setP(e.target.value==='OPP-002'?buildProject2():buildProject());}} style={{width:'100%',padding:'5px 7px',borderRadius:4,border:'1px solid #fff2',background:'#fff1',color:C.white,fontSize:10,outline:'none'}}>{OPPORTUNITIES.map(o=><option key={o.id} value={o.id} style={{background:C.charcoal}}>{o.name.split('—')[0]}</option>)}</select>
        </div>
        <nav style={{flex:1,padding:'8px 6px',display:'flex',flexDirection:'column',gap:1}}>
          {[{id:'dashboard',l:'Dashboard',i:I.grid},{id:'requirements',l:'Upload Requirements',i:I.plus},{id:'overview',l:'Project Overview',i:I.folder},{id:'team',l:'Team',i:I.users},{id:'reports',l:'Reports',i:I.chart},{id:'integrations',l:'Integrations',i:I.link}].map(n=><button key={n.id} onClick={()=>setNav(n.id)} style={{display:'flex',alignItems:'center',gap:9,padding:'8px 10px',borderRadius:6,border:'none',cursor:'pointer',background:nav===n.id?'#fff1':'transparent',color:nav===n.id?C.white:'#fff9',fontSize:11,fontWeight:nav===n.id?600:400,width:'100%',textAlign:'left',fontFamily:'inherit'}}><span style={{opacity:nav===n.id?1:.5}}>{n.i}</span>{n.l}</button>)}
        </nav>
        <div style={{padding:'8px 6px',borderTop:'1px solid #fff1',display:'flex',flexDirection:'column',gap:4}}>
          <button onClick={()=>{setTourStep(0);setTourSeen(true);}} style={{display:'flex',alignItems:'center',gap:8,width:'100%',padding:'8px 10px',borderRadius:6,border:'none',background:'#fff08',color:'#fff9',fontSize:11,cursor:'pointer',fontFamily:'inherit'}}>{I.info} Assistant Tour</button>
          <button onClick={()=>setChatOpen(!chatOpen)} style={{display:'flex',alignItems:'center',gap:8,width:'100%',padding:'8px 10px',borderRadius:6,border:'none',background:chatOpen?'#00C98D25':'#00C98D12',color:C.emeraldLight,fontSize:11,fontWeight:600,cursor:'pointer',fontFamily:'inherit'}}>{I.sparkle} AI Assistant</button>
        </div>
      </aside>
      {/* MAIN */}
      <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden',minWidth:0}}>
        <header style={{padding:'9px 18px',background:C.white,borderBottom:`1px solid ${C.sandDark}`,display:'flex',justifyContent:'space-between',alignItems:'center',flexShrink:0}}>
          <div><div style={{fontSize:14,fontWeight:700}}>{p.name}</div><span style={{fontSize:10,color:C.muted}}>{p.client}</span></div>
          <div style={{display:'flex',gap:8,alignItems:'center'}}><Badge color={C.success}>{I.dot(C.success)} On Track</Badge><Badge color={C.info}>{p.type}</Badge></div>
        </header>
        <div style={{flex:1,display:'flex',overflow:'hidden'}}>
          <main style={{flex:1,overflow:'auto',padding:18}}>
            {nav==='dashboard'&&<Dash p={p}/>}
            {nav==='requirements'&&<Requirements p={p} up={up}/>}
            {nav==='overview'&&<Overview p={p} up={up} tab={overviewTab} setTab={setOverviewTab} openKickoff={setKickoffModal}/>}
            {nav==='team'&&<Team p={p} sel={teamSel} setSel={setTeamSel}/>}
            {nav==='reports'&&<Reports p={p} tab={reportTab} setTab={setReportTab}/>}
            {nav==='integrations'&&<Integ p={p}/>}
          </main>
          {chatOpen&&<ChatPanel msgs={msgs} onSend={sendChat} onClose={()=>setChatOpen(false)}/>}
        </div>
      </div>
      {kickoffModal&&<KickoffModal type={kickoffModal} p={p} onClose={()=>setKickoffModal(null)}/>}
      {tourStep!==null&&<TourModal step={tourStep} setStep={setTourStep} onClose={()=>{setTourStep(null);setTourSeen(true);}}/>}
    </div>
  );
}

/* ═══ TOUR MODAL ═══ */
function TourModal({step,setStep,onClose}){
  const s=TOUR_STEPS[step];if(!s)return null;
  return<Modal onClose={onClose}>
    <div style={{textAlign:'center',padding:'10px 20px'}}>
      <div style={{fontSize:9,color:C.muted,fontWeight:600,marginBottom:8}}>PAMBO TOUR — STEP {step+1} OF {TOUR_STEPS.length}</div>
      <div style={{fontSize:20,fontWeight:700,color:C.forest,marginBottom:8}}>{s.title}</div>
      <div style={{fontSize:13,lineHeight:1.7,color:C.slate,maxWidth:500,margin:'0 auto 20px'}}>{s.desc}</div>
      <Bar value={(step+1)} max={TOUR_STEPS.length} color={C.forest} h={4}/>
      <div style={{display:'flex',justifyContent:'center',gap:8,marginTop:16}}>
        {step>0&&<Btn v="ghost" onClick={()=>setStep(step-1)}>Previous</Btn>}
        {step<TOUR_STEPS.length-1?<Btn onClick={()=>setStep(step+1)}>Next</Btn>:<Btn onClick={onClose}>Get Started</Btn>}
        <Btn v="ghost" onClick={onClose}>Skip Tour</Btn>
      </div>
    </div>
  </Modal>;
}

/* ═══ CHAT PANEL ═══ */
function ChatPanel({msgs,onSend,onClose}){
  const[input,setInput]=useState('');const endRef=useRef();
  useEffect(()=>{endRef.current?.scrollIntoView({behavior:'smooth'});},[msgs]);
  const send=()=>{if(input.trim()){onSend(input.trim());setInput('');}};
  return<div style={{width:340,borderLeft:`1px solid ${C.sandDark}`,background:C.white,display:'flex',flexDirection:'column',flexShrink:0}}>
    <div style={{padding:'10px 14px',background:C.charcoal,display:'flex',justifyContent:'space-between',alignItems:'center',flexShrink:0}}><div style={{display:'flex',gap:7,alignItems:'center'}}><span style={{color:C.emeraldLight}}>{I.sparkle}</span><div style={{fontSize:12,fontWeight:700,color:C.white}}>PAMBO Assistant</div></div><button onClick={onClose} style={{background:'#fff2',border:'none',color:C.white,width:22,height:22,borderRadius:4,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>{I.x}</button></div>
    <div style={{padding:'6px 10px',borderBottom:`1px solid ${C.sandDark}`,display:'flex',gap:4,flexWrap:'wrap',flexShrink:0}}>
      {['Remove 8 hours from James week 5','Add Jane Doe as QA at $180/hr','Complete milestone Design Review','Create story: Login redesign, assign James, 5pts, sprint 2','Update project health','help'].map(q=><button key={q} onClick={()=>onSend(q)} style={{padding:'3px 7px',borderRadius:3,border:`1px solid ${C.sandDark}`,background:C.cream,color:C.slate,fontSize:8,cursor:'pointer',fontFamily:'inherit'}}>{q.length>35?q.substring(0,35)+'...':q}</button>)}
    </div>
    <div style={{flex:1,overflow:'auto',padding:10,display:'flex',flexDirection:'column',gap:7}}>{msgs.map((m,i)=><div key={i} style={{display:'flex',justifyContent:m.r==='user'?'flex-end':'flex-start'}}><div style={{maxWidth:'88%',padding:'7px 10px',borderRadius:8,background:m.r==='user'?C.charcoal:C.sand,color:m.r==='user'?C.white:C.charcoal,fontSize:11,lineHeight:1.5,whiteSpace:'pre-wrap',borderBottomRightRadius:m.r==='user'?2:8,borderBottomLeftRadius:m.r==='ai'?2:8}}>{m.t}{m.acted&&<div style={{marginTop:4,padding:'2px 6px',borderRadius:3,background:`${C.success}15`,color:C.success,fontSize:9,fontWeight:600,display:'inline-flex',alignItems:'center',gap:3}}>{I.check} Done</div>}</div></div>)}<div ref={endRef}/></div>
    <div style={{padding:'8px 10px',borderTop:`1px solid ${C.sandDark}`,display:'flex',gap:5,flexShrink:0}}><input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Tell PAMBO what to do..." style={{flex:1,padding:'7px 9px',borderRadius:5,border:`1px solid ${C.sandDark}`,fontSize:11,outline:'none',background:C.cream,fontFamily:'inherit'}}/><button onClick={send} style={{width:32,height:32,borderRadius:5,border:'none',background:C.charcoal,color:C.white,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>{I.send}</button></div>
  </div>;
}

/* ═══ DASHBOARD — dynamic timeline driven by deliverable completion ═══ */
function Dash({p}){
  const burn=((p.spent/p.budget)*100).toFixed(1);const tH=p.team.reduce((s,t)=>s+t.totalHrs,0);const cH=p.team.reduce((s,t)=>s+t.consumed,0);
  const totalWks=p.phases.reduce((s,x)=>s+x.weeks,0);const completedMilestones=p.milestones.filter(m=>m.status==='done').length;
  // Compute phase progress from deliverable groups
  const phaseDeliverables={'Discovery & Planning':['Requirements Document','Solution Architecture Document'],'Design & Prototyping':['UX Wireframes & Prototypes'],'Dev Sprint 1':['Patient Scheduling Module','Provider Messaging'],'Dev Sprint 2':['Telehealth Video Module','Medical Records Portal'],'Testing & QA':['QA Test Suite & Results','Mobile Responsive Design'],'Deploy & Hypercare':['Billing & Payments Module','Deployment Runbook','Post-Launch Hypercare Report'],'Assessment':[],'Architecture':[],'Migration 1':[],'Migration 2':[],'Testing':[],'Cutover':[]};
  const phasesWithProgress=p.phases.map(ph=>{
    const dels=phaseDeliverables[ph.name]||[];
    if(dels.length===0)return{...ph};
    const delivered=dels.filter(dName=>p.deliverables.find(d=>d.name===dName&&d.status==='Delivered')).length;
    const inProgress=dels.filter(dName=>p.deliverables.find(d=>d.name===dName&&d.status==='In Progress')).length;
    const progress=Math.round((delivered/dels.length)*100+(inProgress/dels.length)*30);
    return{...ph,progress:Math.min(100,progress)};
  });
  const overallProgress=phasesWithProgress.reduce((s,ph)=>s+ph.progress*(ph.pct/100),0).toFixed(0);
  const activePhase=phasesWithProgress.find(ph=>ph.progress>0&&ph.progress<100)||phasesWithProgress[0];
  return<div style={{display:'flex',flexDirection:'column',gap:14}}>
    <div style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:10}}>
      <Mc label="Budget" value={`$${(p.budget/1e6).toFixed(1)}M`} sub={`${burn}% burned`} color={burn>15?C.warning:C.success}/>
      <Mc label="Progress" value={`${overallProgress}%`} sub={`${completedMilestones}/${p.milestones.length} milestones`} color={C.info}/>
      <Mc label="Team" value={p.team.length} sub={`${cH}/${tH} hrs`} color={C.info}/>
      <Mc label="Risks" value={p.risks.filter(r=>r.status==='Open').length} color={C.danger}/>
      <Mc label="Backlog" value={`${p.backlog.filter(b=>b.status==='Done').length}/${p.backlog.length}`} sub={`${p.backlog.reduce((s,b)=>s+b.points,0)} pts`} color={C.info}/>
    </div>
    <Card><div style={{fontSize:12,fontWeight:700,marginBottom:8}}>Timeline</div>
      <div style={{display:'flex',gap:2,marginBottom:8}}>{phasesWithProgress.map((ph,i)=>{const complete=ph.progress>=100;return<div key={i} style={{flex:ph.weeks,borderRadius:4,overflow:'hidden',background:complete?`${C.success}12`:C.sand,border:complete?`1.5px solid ${C.success}`:`1px solid ${C.sandDark}`,position:'relative',minWidth:35}}>
        <div style={{position:'absolute',bottom:0,left:0,right:0,height:`${ph.progress}%`,background:complete?`${C.success}25`:`${C.forest}20`,transition:'height .5s'}}/>
        <div style={{position:'relative',padding:'7px 3px',textAlign:'center'}}><div style={{fontSize:8,fontWeight:600,color:complete?C.success:ph.progress>50?C.forest:C.slate,lineHeight:1.2}}>{complete&&<span style={{marginRight:2}}>{I.check}</span>}{ph.name}</div><div style={{fontSize:8,color:complete?C.success:C.muted}}>{complete?'Complete':`${ph.progress}%`}</div></div>
      </div>})}</div>
      <div style={{display:'flex',gap:4,flexWrap:'wrap'}}>{p.milestones.map((m,i)=><Badge key={i} color={m.status==='done'?C.success:m.status==='upcoming'?C.info:C.muted}>{m.status==='done'?'[done] ':''}{m.name}</Badge>)}</div>
    </Card>
    <Card style={{background:`${C.forest}04`,border:`1px solid ${C.forest}20`}}>
      <div style={{fontSize:12,fontWeight:700,color:C.forest,marginBottom:4}}>Contract Timeline Analysis</div>
      <div style={{fontSize:11,lineHeight:1.7,color:C.slate}}>
        Project is <strong>{overallProgress}% complete</strong> with <strong>{completedMilestones}/{p.milestones.length} milestones</strong> achieved. Currently in <strong>{activePhase.name}</strong> ({activePhase.progress}% done). Budget at {burn}% consumed. {parseInt(overallProgress)>=parseInt(burn)?<strong style={{color:C.success}}>Delivery is ahead of budget consumption — healthy position.</strong>:<strong style={{color:C.warning}}>Budget is burning faster than delivery progress — monitor closely.</strong>} {p.risks.filter(r=>r.status==='Open'&&r.prob==='High').length>0&&` ${p.risks.filter(r=>r.status==='Open'&&r.prob==='High').length} high-probability risks may impact timeline.`}
      </div>
    </Card>
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
      <Card><div style={{fontSize:12,fontWeight:700,marginBottom:8}}>Deliverables</div>{p.deliverables.slice(0,6).map((d,i)=><div key={i} style={{display:'flex',justifyContent:'space-between',padding:'4px 0',borderBottom:i<5?`1px solid ${C.sandDark}`:'none',fontSize:11}}><span>{d.name}</span><Badge color={d.status==='Delivered'?C.success:d.status==='In Progress'?C.info:C.muted}>{d.status}</Badge></div>)}</Card>
      <Card><div style={{fontSize:12,fontWeight:700,marginBottom:8}}>Team Hours</div>{p.team.slice(0,5).map((t,i)=><div key={i} style={{marginBottom:6}}><div style={{display:'flex',justifyContent:'space-between',fontSize:10,marginBottom:2}}><span>{t.name}</span><span style={{color:C.muted}}>{t.consumed}/{t.totalHrs}</span></div><Bar value={t.consumed} max={t.totalHrs||1} color={t.consumed/t.totalHrs>.8?C.warning:C.emerald}/></div>)}</Card>
    </div>
  </div>;
}

/* ═══ OVERVIEW — same as before but compact ═══ */
function Overview({p,up,tab,setTab,openKickoff}){
  const[expDel,setExpDel]=useState(null);const[expPhase,setExpPhase]=useState(null);
  const details={'Requirements Document':'Functional/non-functional requirements, user stories, acceptance criteria, data flows.','Solution Architecture Document':'AWS cloud-native: microservices, API Gateway, Lambda, RDS, S3.','UX Wireframes & Prototypes':'42 Figma screens, WCAG 2.1 AA review.','Patient Scheduling Module':'Calendar, provider availability, recurring visits, EHR integration.','Telehealth Video Module':'WebRTC video, waiting room, screen share, HIPAA recording.','Medical Records Portal':'Lab results, visit summaries, medications via Epic FHIR.','Billing & Payments Module':'Insurance verification, Stripe payments, PCI-DSS.','Provider Messaging':'Async secure messaging, attachments, auto-routing.','Mobile Responsive Design':'PWA, offline records, push notifications.','QA Test Suite & Results':'200+ unit, 50+ integration, 30+ E2E tests.','Deployment Runbook':'Terraform, GitHub Actions, rollback, DataDog.','Post-Launch Hypercare Report':'30-day incident log, adoption rates, satisfaction.'};
  const phaseDeliverables={'Discovery & Planning':['Requirements Document','Solution Architecture Document'],'Design & Prototyping':['UX Wireframes & Prototypes'],'Dev Sprint 1':['Patient Scheduling Module','Provider Messaging'],'Dev Sprint 2':['Telehealth Video Module','Medical Records Portal'],'Testing & QA':['QA Test Suite & Results','Mobile Responsive Design'],'Deploy & Hypercare':['Billing & Payments Module','Deployment Runbook','Post-Launch Hypercare Report']};

  return<div style={{display:'flex',flexDirection:'column',gap:12}}>
    <div style={{display:'flex',gap:2,background:C.sand,borderRadius:6,padding:2,flexWrap:'wrap'}}>
      {[['description','Description'],['deliverables','Deliverables'],['timeline','Timeline'],['kickoff','Kickoff Decks'],['team','Team'],['backlog','Backlog Hours'],['financial','Financial'],['raci','RACI'],['calm','CALM'],['risks','Risk Mgmt']].map(([id,l])=><Pill key={id} active={tab===id} onClick={()=>setTab(id)}>{l}</Pill>)}
    </div>
    {tab==='description'&&<Card><div style={{fontSize:13,fontWeight:700,marginBottom:8}}>Project Description</div><textarea value={p.description} onChange={e=>up(n=>{n.description=e.target.value;})} style={{width:'100%',minHeight:80,padding:8,borderRadius:5,border:`1px solid ${C.sandDark}`,fontSize:11,lineHeight:1.5,resize:'vertical',outline:'none',fontFamily:'inherit',background:C.cream}}/><div style={{fontSize:12,fontWeight:700,marginTop:14,marginBottom:6}}>Scope</div>{p.scope.map((s,i)=><div key={i} style={{display:'flex',gap:6,alignItems:'center',marginBottom:3}}>{I.dot(C.emerald)}<EC value={s} onChange={v=>up(n=>{n.scope[i]=v;})} style={{fontSize:11}}/></div>)}</Card>}
    {tab==='deliverables'&&<Card><div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}><div style={{fontSize:13,fontWeight:700}}>Deliverables</div><Btn v="ghost" icon={I.dl} s="sm">Export</Btn></div>{p.deliverables.map((d,i)=><div key={i} style={{border:`1px solid ${C.sandDark}`,borderRadius:6,marginBottom:4,overflow:'hidden'}}><div onClick={()=>setExpDel(expDel===i?null:i)} style={{display:'flex',alignItems:'center',gap:8,padding:'8px 10px',cursor:'pointer',background:expDel===i?`${C.forest}04`:C.white}}><span style={{color:C.muted,transform:expDel===i?'rotate(180deg)':'',transition:'transform .2s',flexShrink:0}}>{I.chev}</span><EC value={d.name} onChange={v=>up(n=>{n.deliverables[i].name=v;})} style={{flex:1,fontSize:11,fontWeight:500}}/><EC value={d.due} onChange={v=>up(n=>{n.deliverables[i].due=v;})} style={{fontSize:10,color:C.muted}}/><select value={d.status} onChange={e=>up(n=>{n.deliverables[i].status=e.target.value;})} style={{fontSize:9,padding:'2px 5px',borderRadius:3,border:`1px solid ${C.sandDark}`,background:C.cream}}><option>Not Started</option><option>In Progress</option><option>Delivered</option></select><EC value={d.assignee} onChange={v=>up(n=>{n.deliverables[i].assignee=v;})} style={{fontSize:10,color:C.slate}}/></div>{expDel===i&&<div style={{padding:'10px 14px 12px 30px',borderTop:`1px solid ${C.sandDark}`,background:C.cream,fontSize:11,lineHeight:1.6,color:C.slate}}>{details[d.name]||'Details TBD.'}</div>}</div>)}</Card>}
    {tab==='timeline'&&<Card><div style={{fontSize:13,fontWeight:700,marginBottom:10}}>Timeline</div><div style={{display:'flex',gap:2,marginBottom:14}}>{p.phases.map((ph,i)=><div key={i} onClick={()=>setExpPhase(expPhase===i?null:i)} style={{flex:ph.weeks,padding:'8px 4px',borderRadius:5,textAlign:'center',background:expPhase===i?`${C.forest}15`:ph.progress>0?`${C.forest}08`:C.sand,border:expPhase===i?`2px solid ${C.forest}`:`1px solid ${C.sandDark}`,cursor:'pointer',position:'relative'}}><EC value={ph.name} onChange={v=>up(n=>{n.phases[i].name=v;})} style={{fontSize:9,fontWeight:600,color:C.forest}}/><div style={{fontSize:8,color:C.muted}}><EC value={String(ph.weeks)} onChange={v=>up(n=>{n.phases[i].weeks=parseInt(v)||1;})} style={{fontSize:8}}/>w</div></div>)}</div>{expPhase!==null&&<div style={{padding:12,borderRadius:6,background:C.cream,border:`1px solid ${C.sandDark}`,marginBottom:12}}><div style={{fontSize:12,fontWeight:700,marginBottom:6}}>{p.phases[expPhase].name}</div>{(phaseDeliverables[p.phases[expPhase].name]||[]).map((dName,j)=>{const d=p.deliverables.find(x=>x.name===dName);return d?<div key={j} style={{display:'flex',justifyContent:'space-between',padding:'4px 8px',borderRadius:4,background:C.white,marginBottom:3,border:`1px solid ${C.sandDark}`,fontSize:11}}><span>{d.name}</span><Badge color={d.status==='Delivered'?C.success:d.status==='In Progress'?C.info:C.muted}>{d.status}</Badge></div>:null;})}</div>}<div style={{fontSize:12,fontWeight:700,marginBottom:6}}>Milestones</div>{p.milestones.map((m,i)=><div key={i} style={{display:'flex',alignItems:'center',gap:8,padding:'5px 8px',borderRadius:4,background:i%2?C.white:C.cream,border:`1px solid ${C.sandDark}`,marginBottom:3}}><div onClick={()=>up(n=>{n.milestones[i].status=m.status==='done'?'planned':'done';})} style={{width:18,height:18,borderRadius:4,border:`1.5px solid ${m.status==='done'?C.success:C.sandDark}`,background:m.status==='done'?C.success:'transparent',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',color:C.white,flexShrink:0}}>{m.status==='done'&&I.check}</div><EC value={m.name} onChange={v=>up(n=>{n.milestones[i].name=v;})} style={{flex:1,fontSize:11,textDecoration:m.status==='done'?'line-through':'none'}}/><span style={{fontSize:10,color:C.muted}}>Wk {m.week}</span></div>)}</Card>}
    {tab==='kickoff'&&<div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}><Card><div style={{fontSize:13,fontWeight:700,marginBottom:4}}>Client Kickoff</div><div style={{fontSize:10,color:C.muted,marginBottom:8}}>6 slides</div><div style={{display:'flex',gap:5}}><Btn v="secondary" s="sm" onClick={()=>openKickoff('client')}>View</Btn><Btn v="ghost" s="sm" icon={I.dl}>Download</Btn></div></Card><Card><div style={{fontSize:13,fontWeight:700,marginBottom:4}}>Internal Kickoff</div><div style={{fontSize:10,color:C.muted,marginBottom:8}}>5 slides</div><div style={{display:'flex',gap:5}}><Btn v="secondary" s="sm" onClick={()=>openKickoff('internal')}>View</Btn><Btn v="ghost" s="sm" icon={I.dl}>Download</Btn></div></Card></div>}
    {tab==='team'&&<Card><div style={{fontSize:13,fontWeight:700,marginBottom:8}}>Team Composition</div><table style={{width:'100%',borderCollapse:'collapse',fontSize:11}}><thead><tr style={{background:C.forest}}>{['Name','Role','Shore','Rate','Hours','Skills'].map(h=><th key={h} style={{padding:'5px 7px',color:C.white,fontWeight:600,fontSize:9,textAlign:'left'}}>{h}</th>)}</tr></thead><tbody>{p.team.map((t,i)=><tr key={i} style={{background:i%2?C.white:C.cream}}><td style={{padding:'5px 7px',fontWeight:600,borderBottom:`1px solid ${C.sandDark}`}}><div style={{display:'flex',alignItems:'center',gap:6}}><div style={{width:20,height:20,borderRadius:'50%',background:t.color,display:'flex',alignItems:'center',justifyContent:'center',color:C.white,fontSize:8,fontWeight:700,flexShrink:0}}>{t.avatar}</div>{t.name}</div></td><td style={{padding:'5px 7px',borderBottom:`1px solid ${C.sandDark}`}}>{t.role}</td><td style={{padding:'5px 7px',borderBottom:`1px solid ${C.sandDark}`}}><Badge color={t.shore==='Onshore'?C.forest:C.info}>{t.shore}</Badge></td><td style={{padding:'5px 7px',borderBottom:`1px solid ${C.sandDark}`,fontSize:10}}>${t.rate}/hr</td><td style={{padding:'5px 7px',borderBottom:`1px solid ${C.sandDark}`}}>{t.consumed}/{t.totalHrs}</td><td style={{padding:'5px 7px',borderBottom:`1px solid ${C.sandDark}`}}><div style={{display:'flex',gap:3,flexWrap:'wrap'}}>{t.skills.slice(0,3).map((s,j)=><Badge key={j} color={C.slate}>{s}</Badge>)}</div></td></tr>)}</tbody></table></Card>}
    {tab==='backlog'&&<Card><div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}><div style={{fontSize:13,fontWeight:700}}>Backlog Hours</div><div style={{display:'flex',gap:5}}><Btn v="ghost" icon={I.sync} s="sm">Push to Backlog Hour Tool</Btn><Btn v="ghost" icon={I.dl} s="sm">Export</Btn></div></div><div style={{overflowX:'auto'}}><table style={{width:'100%',borderCollapse:'collapse',fontSize:10,minWidth:700}}><thead><tr style={{background:C.forest}}><th style={{padding:'5px 6px',color:C.white,fontSize:9,textAlign:'left',position:'sticky',left:0,background:C.forest,zIndex:1}}>Resource</th><th style={{padding:'5px 4px',color:C.white,fontSize:8}}>Rate</th>{Array.from({length:15},(_,i)=><th key={i} style={{padding:'5px 3px',color:C.white,fontSize:8,textAlign:'center',minWidth:34}}>W{i+1}</th>)}<th style={{padding:'5px 4px',color:C.white,fontSize:8}}>$Cost</th></tr></thead><tbody>{p.team.map((m,ri)=>{const wc=m.weeklyHrs.slice(0,15).reduce((s,h)=>s+h*m.rate,0);return<tr key={ri} style={{background:ri%2?C.white:C.cream}}><td style={{padding:'4px 6px',fontSize:10,fontWeight:500,position:'sticky',left:0,background:ri%2?C.white:C.cream,zIndex:1}}>{m.name}</td><td style={{padding:'4px',textAlign:'center',fontSize:9}}>${m.rate}</td>{Array.from({length:15},(_,wi)=>{const v=m.weeklyHrs[wi]||0;const int=v>0?v/40:0;return<td key={wi} style={{padding:0}}><input type="number" value={v} onChange={e=>{const val=Math.min(Math.max(parseInt(e.target.value)||0,0),40);up(n=>{n.team[ri].weeklyHrs[wi]=val;});}} style={{width:'100%',padding:'3px 1px',border:'none',borderBottom:`1px solid ${C.sandDark}`,fontSize:9,textAlign:'center',background:v>0?`rgba(0,77,61,${int*.55+.04})`:'transparent',color:int>.5?C.white:C.charcoal,outline:'none'}}/></td>})}<td style={{padding:'4px',textAlign:'center',fontSize:9}}>${(wc/1000).toFixed(0)}K</td></tr>})}</tbody></table></div></Card>}
    {tab==='financial'&&<div style={{display:'flex',flexDirection:'column',gap:10}}><div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:10}}><Mc label="Contract" value={`$${(p.budget/1e6).toFixed(2)}M`} color={C.forest}/><Mc label="Spent" value={`$${(p.spent/1000).toFixed(0)}K`} sub={`${((p.spent/p.budget)*100).toFixed(1)}%`} color={C.info}/><Mc label="Remaining" value={`$${((p.budget-p.spent)/1e6).toFixed(2)}M`} color={C.success}/><Mc label="Margin" value={`${p.financial.margin}%`} color={C.forest}/></div><Card><div style={{fontSize:13,fontWeight:700,marginBottom:8}}>Budget by Phase</div>{p.financial.byPhase.map((ph,i)=><div key={i} style={{marginBottom:7}}><div style={{display:'flex',justifyContent:'space-between',fontSize:10,marginBottom:2}}><EC value={ph.name} onChange={v=>up(n=>{n.financial.byPhase[i].name=v;})} style={{fontWeight:500,fontSize:10}}/><span style={{color:C.muted}}><EC value={String(ph.spent)} onChange={v=>up(n=>{n.financial.byPhase[i].spent=parseInt(v)||0;})} style={{fontSize:10}}/> / ${(ph.budget/1000).toFixed(0)}K</span></div><Bar value={ph.spent} max={ph.budget||1} color={ph.budget>0&&ph.spent/ph.budget>.9?C.warning:C.emerald}/></div>)}</Card></div>}
    {tab==='raci'&&<Card><div style={{fontSize:13,fontWeight:700,marginBottom:8}}>RACI Matrix</div><table style={{width:'100%',borderCollapse:'collapse',fontSize:11}}><thead><tr style={{background:C.forest}}>{['Task','R','A','C','I'].map(h=><th key={h} style={{padding:'5px 8px',color:C.white,fontWeight:600,fontSize:9,textAlign:'left'}}>{h}</th>)}</tr></thead><tbody>{p.raci.map((r,i)=><tr key={i} style={{background:i%2?C.white:C.cream}}>{['task','R','A','C','I'].map(k=><td key={k} style={{padding:'5px 8px',borderBottom:`1px solid ${C.sandDark}`}}><EC value={r[k]} onChange={v=>up(n=>{n.raci[i][k]=v;})}/></td>)}</tr>)}</tbody></table></Card>}
    {tab==='calm'&&<Card><div style={{fontSize:13,fontWeight:700,marginBottom:4}}>CALM Matrix</div><div style={{fontSize:10,color:C.muted,marginBottom:8}}>C=Consulted A=Accountable L=Lead M=Managed</div><table style={{width:'100%',borderCollapse:'collapse',fontSize:11}}><thead><tr style={{background:C.forest}}>{['Workstream','C','A','L','M'].map(h=><th key={h} style={{padding:'5px 8px',color:C.white,fontWeight:600,fontSize:9,textAlign:'left'}}>{h}</th>)}</tr></thead><tbody>{p.calm.map((r,i)=><tr key={i} style={{background:i%2?C.white:C.cream}}>{['ws','consulted','accountable','lead','managed'].map(k=><td key={k} style={{padding:'5px 8px',borderBottom:`1px solid ${C.sandDark}`}}><EC value={r[k]} onChange={v=>up(n=>{n.calm[i][k]=v;})}/></td>)}</tr>)}</tbody></table></Card>}
    {tab==='risks'&&<Card><div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}><div style={{fontSize:13,fontWeight:700}}>Risk Management</div><Btn v="secondary" s="sm" icon={I.plus} onClick={()=>up(n=>{n.risks.push({id:n.risks.length+1,risk:'New risk',prob:'Medium',impact:'Medium',mitigation:'TBD',owner:'TBD',status:'Open'});})}>Add</Btn></div>{p.risks.filter(r=>r.status!=='Closed').map((r)=>{const ri=p.risks.indexOf(r);return<div key={r.id} style={{padding:'9px 11px',borderRadius:6,border:`1px solid ${C.sandDark}`,marginBottom:5}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:3}}><div style={{display:'flex',gap:5,alignItems:'center',flex:1}}><span style={{fontSize:9,fontWeight:700,color:C.muted}}>R-{r.id}</span><EC value={r.risk} onChange={v=>up(n=>{n.risks[ri].risk=v;})} style={{fontSize:11,fontWeight:600}}/></div><select value={r.status} onChange={e=>up(n=>{n.risks[ri].status=e.target.value;})} style={{fontSize:9,padding:'2px 5px',borderRadius:3,border:`1px solid ${C.sandDark}`,color:r.status==='Open'?C.danger:C.warning,background:C.cream}}><option>Open</option><option>Monitoring</option><option>Closed</option></select></div><div style={{fontSize:10,color:C.slate,background:C.sand,padding:'4px 7px',borderRadius:3}}><EC value={r.mitigation} onChange={v=>up(n=>{n.risks[ri].mitigation=v;})} style={{fontSize:10}}/></div></div>})}{p.risks.filter(r=>r.status==='Closed').length>0&&<><div style={{fontSize:10,fontWeight:700,color:C.muted,marginTop:12,marginBottom:6,textTransform:'uppercase'}}>Closed</div>{p.risks.filter(r=>r.status==='Closed').map(r=><div key={r.id} style={{padding:'6px 11px',borderRadius:6,border:`1px solid ${C.sandDark}`,marginBottom:3,background:`${C.success}04`,opacity:.6}}><span style={{textDecoration:'line-through',fontSize:11}}>{r.risk}</span></div>)}</>}</Card>}
  </div>;
}

function KickoffModal({type,p,onClose}){
  const slides=type==='client'?[{n:1,t:'Project Overview',bg:C.forest,c:`${p.name}\n${p.client}\nBudget: $${(p.budget/1e6).toFixed(2)}M | ${p.phases.reduce((s,x)=>s+x.weeks,0)} weeks\n\n${p.description.substring(0,200)}`},{n:2,t:'Team',bg:C.white,c:p.team.map(t=>`${t.name} — ${t.role} (${t.shore})`).join('\n')},{n:3,t:'Scope',bg:C.white,c:p.scope.map((s,i)=>`${i+1}. ${s}`).join('\n')},{n:4,t:'Timeline',bg:C.white,c:p.phases.map(ph=>`${ph.name}: ${ph.weeks}wk`).join('\n')+'\n\n'+p.milestones.map(m=>`Wk${m.week}: ${m.name}`).join('\n')},{n:5,t:'Governance',bg:C.white,c:Object.entries(p.governance).map(([k,v])=>`${k}: ${v}`).join('\n')},{n:6,t:'Risks',bg:C.forest,c:p.risks.filter(r=>r.status==='Open').map(r=>`- ${r.risk} (${r.prob})`).join('\n')}]:[{n:1,t:'Sales Debrief',bg:C.charcoal,c:`${p.client} | ${p.type} | $${(p.budget/1e6).toFixed(2)}M`},{n:2,t:'Staffing',bg:C.white,c:p.team.map(t=>`${t.name} | ${t.role} | $${t.rate}/hr`).join('\n')+`\n\nMargin: ${p.financial.margin}%`},{n:3,t:'Delivery Framework',bg:C.white,c:'Agile Scrum, 2-week sprints\nStandup: 9:15 AM ET\nReview: Fridays'},{n:4,t:'Tech Setup',bg:C.white,c:'GitFlow | GitHub Actions | AWS'},{n:5,t:'Financials',bg:C.charcoal,c:p.financial.byPhase.map(ph=>`${ph.name}: $${(ph.budget/1000).toFixed(0)}K`).join('\n')}];
  return<Modal onClose={onClose}><div style={{fontSize:18,fontWeight:700,marginBottom:4}}>{type==='client'?'Client':'Internal'} Kickoff</div><div style={{fontSize:11,color:C.muted,marginBottom:16}}>{slides.length} slides | {p.name}</div><div style={{display:'flex',flexDirection:'column',gap:12}}>{slides.map(sl=><div key={sl.n} style={{borderRadius:8,overflow:'hidden',border:`1px solid ${C.sandDark}`}}><div style={{padding:'16px 20px',background:sl.bg===C.white?C.white:sl.bg,color:sl.bg===C.white?C.charcoal:C.white}}><div style={{fontSize:9,fontWeight:700,opacity:.5,marginBottom:4}}>SLIDE {sl.n}</div><div style={{fontSize:16,fontWeight:700,marginBottom:10}}>{sl.t}</div><div style={{fontSize:12,lineHeight:1.6,whiteSpace:'pre-wrap',opacity:.85}}>{sl.c}</div></div></div>)}</div><div style={{display:'flex',gap:8,marginTop:16,justifyContent:'flex-end'}}><Btn v="ghost" icon={I.dl}>Download</Btn><Btn v="secondary">Send to Team</Btn><Btn onClick={onClose}>Close</Btn></div></Modal>;
}

function Team({p,sel,setSel}){
  const m=sel?p.team.find(t=>t.id===sel):null;
  const[expStory,setExpStory]=useState(null);
  const memberBacklog=m?p.backlog.filter(b=>b.assignee===m.name):[];
  return<div style={{display:'flex',gap:14}}><div style={{width:m?280:'100%',flexShrink:0,display:'flex',flexDirection:'column',gap:5}}><div style={{fontSize:14,fontWeight:700,marginBottom:4}}>Team ({p.team.length})</div>{p.team.map(t=>{const bl=p.backlog.filter(b=>b.assignee===t.name);return<div key={t.id} onClick={()=>{setSel(t.id===sel?null:t.id);setExpStory(null);}} style={{display:'flex',alignItems:'center',gap:9,padding:'9px 11px',borderRadius:6,background:t.id===sel?`${C.forest}06`:C.white,border:`1px solid ${t.id===sel?C.forest:C.sandDark}`,cursor:'pointer'}}><div style={{width:30,height:30,borderRadius:'50%',background:t.color,display:'flex',alignItems:'center',justifyContent:'center',color:C.white,fontSize:10,fontWeight:600,flexShrink:0}}>{t.avatar}</div><div style={{flex:1}}><div style={{fontSize:11,fontWeight:600}}>{t.name}</div><div style={{fontSize:9,color:C.muted}}>{t.role} — {bl.length} stories</div></div>{!m&&<div style={{display:'flex',gap:6,fontSize:10}}>{[['T',t.tasks.todo,C.slate],['A',t.tasks.active,C.info],['D',t.tasks.done,C.success]].map(([l,v,c])=><div key={l} style={{textAlign:'center'}}><div style={{fontWeight:700,color:c}}>{v}</div><div style={{fontSize:7,color:C.muted}}>{l}</div></div>)}</div>}</div>})}</div>
  {m&&<div style={{flex:1,display:'flex',flexDirection:'column',gap:12}}>
    <Card>
      <div style={{display:'flex',gap:12,alignItems:'center',marginBottom:12}}><div style={{width:44,height:44,borderRadius:'50%',background:m.color,display:'flex',alignItems:'center',justifyContent:'center',color:C.white,fontSize:16,fontWeight:700}}>{m.avatar}</div><div><div style={{fontSize:15,fontWeight:700}}>{m.name}</div><div style={{fontSize:11,color:C.muted}}>{m.role} | {m.shore} | ${m.rate}/hr</div></div></div>
      <div style={{fontSize:9,fontWeight:700,color:C.muted,marginBottom:4,textTransform:'uppercase'}}>Skills</div>
      <div style={{display:'flex',gap:4,flexWrap:'wrap',marginBottom:12}}>{m.skills.map((s,i)=><Badge key={i} color={C.forest}>{s}</Badge>)}</div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:5,marginBottom:12}}>{(()=>{const todo=memberBacklog.filter(b=>b.status==='To Do').length;const active=memberBacklog.filter(b=>b.status==='In Progress').length;const done=memberBacklog.filter(b=>b.status==='Done').length;return[['Todo',m.tasks.todo+todo,C.slate],['Active',m.tasks.active+active,C.info],['Done',m.tasks.done+done,C.success],['Late',m.tasks.overdue,m.tasks.overdue?C.danger:C.muted]].map(([l,v,c])=><div key={l} style={{padding:7,borderRadius:4,background:C.sand,textAlign:'center'}}><div style={{fontSize:16,fontWeight:700,color:c}}>{v}</div><div style={{fontSize:7,color:C.muted,fontWeight:600,textTransform:'uppercase'}}>{l}</div></div>)})()}</div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:5,marginBottom:12}}><div style={{padding:7,borderRadius:4,background:C.sand,textAlign:'center'}}><div style={{fontSize:16,fontWeight:700,color:C.forest}}>{m.points.done}</div><div style={{fontSize:7,color:C.muted,fontWeight:600}}>PTS DONE</div></div><div style={{padding:7,borderRadius:4,background:C.sand,textAlign:'center'}}><div style={{fontSize:16,fontWeight:700,color:C.info}}>{m.points.total+memberBacklog.length}</div><div style={{fontSize:7,color:C.muted,fontWeight:600}}>PTS TOTAL</div></div></div>
      <div style={{fontSize:9,fontWeight:700,color:C.muted,marginBottom:3,textTransform:'uppercase'}}>Hours</div>
      <div style={{display:'flex',justifyContent:'space-between',fontSize:10,marginBottom:3}}><span>{m.consumed}h</span><span>{m.totalHrs}h</span></div>
      <Bar value={m.consumed} max={m.totalHrs||1} color={m.consumed/m.totalHrs>.8?C.warning:C.emerald} h={5}/>
    </Card>

    {/* Backlog with expandable story content */}
    <Card>
      <div style={{fontSize:13,fontWeight:700,marginBottom:8}}>Assigned Stories ({memberBacklog.length})</div>
      {memberBacklog.length===0&&<div style={{fontSize:11,color:C.muted,padding:10,textAlign:'center'}}>No stories assigned. Use the AI assistant to create or assign stories.</div>}
      {memberBacklog.map((b,i)=><div key={b.id} style={{border:`1px solid ${C.sandDark}`,borderRadius:6,marginBottom:5,overflow:'hidden'}}>
        <div onClick={()=>setExpStory(expStory===b.id?null:b.id)} style={{display:'flex',alignItems:'center',gap:8,padding:'8px 10px',cursor:'pointer',background:expStory===b.id?`${C.forest}04`:C.white}}>
          <span style={{fontFamily:'monospace',fontSize:9,color:C.info,fontWeight:600,flexShrink:0}}>{b.id}</span>
          <span style={{flex:1,fontSize:11,fontWeight:500}}>{b.title}</span>
          <span style={{fontSize:9,color:C.muted}}>{b.points}pts</span>
          <Badge color={{Done:C.success,'In Progress':C.info,'To Do':C.muted}[b.status]||C.muted}>{b.status}</Badge>
          <span style={{color:C.muted,transform:expStory===b.id?'rotate(180deg)':'',transition:'transform .2s'}}>{I.chev}</span>
        </div>
        {expStory===b.id&&<div style={{padding:'12px 14px',borderTop:`1px solid ${C.sandDark}`,background:C.cream}}>
          {b.type&&<Badge color={b.type.includes('Decision')||b.type.includes('Architecture')?C.warning:b.type.includes('QA')?C.info:b.type.includes('Design')?C.muted:C.forest}>{b.type}</Badge>}
          <div style={{fontSize:10,color:C.muted,margin:'6px 0 2px',fontWeight:600,textTransform:'uppercase',letterSpacing:'.04em'}}>Description</div>
          <div style={{fontSize:11,lineHeight:1.6,color:C.slate,marginBottom:10}}>{b.desc||'No description provided.'}</div>
          {b.ac&&b.ac.length>0&&<>
            <div style={{fontSize:10,color:C.muted,marginBottom:4,fontWeight:600,textTransform:'uppercase',letterSpacing:'.04em'}}>Acceptance Criteria</div>
            {b.ac.map((ac,j)=><div key={j} style={{display:'flex',gap:6,alignItems:'flex-start',padding:'3px 0',fontSize:11,color:C.slate}}><span style={{color:C.emerald,flexShrink:0,marginTop:1}}>{I.check}</span>{ac}</div>)}
          </>}
          <div style={{display:'flex',gap:8,marginTop:10,fontSize:10,color:C.muted}}>
            <span>Sprint {b.sprint}</span>
            <span>{b.points} points</span>
            <span>Assignee: {b.assignee}</span>
          </div>
        </div>}
      </div>)}
    </Card>
  </div>}</div>;
}

function Reports({p,tab,setTab}){
  const health=[{d:'Budget',s:8.0,c:C.success,sum:'12.7% burned with 20% timeline elapsed.',ai:null},{d:'Timeline',s:8.5,c:C.success,sum:`${p.milestones.filter(m=>m.status==='done').length}/${p.milestones.length} milestones complete.`,ai:null},{d:'Scope',s:9.0,c:C.success,sum:`${p.scope.length} items tracked, no approved CRs.`,ai:null},{d:'Quality',s:8.0,c:C.success,sum:'Zero critical defects. 100% code review compliance.',ai:null},{d:'Risk',s:Math.max(0,10-p.risks.filter(r=>r.status==='Open').length*1.2),c:C.warning,sum:`${p.risks.filter(r=>r.status==='Open').length} open risks, ${p.risks.filter(r=>r.prob==='High'&&r.status==='Open').length} high probability.`,ai:`Below 7.0 target. ${p.risks.filter(r=>r.prob==='High'&&r.status==='Open').map(r=>`"${r.risk}" needs immediate mitigation.`).join(' ')} Schedule risk review this week.`},{d:'Team',s:8.7,c:C.success,sum:`${p.team.length} members, 87% utilization. ${p.team.filter(t=>t.tasks.overdue>0).length} with overdue tasks.`,ai:null},{d:'Client',s:8.4,c:C.success,sum:'+12% satisfaction trend. 94% standup attendance.',ai:null}];
  const avg=(health.reduce((s,h)=>s+h.s,0)/health.length).toFixed(1);
  return<div style={{display:'flex',flexDirection:'column',gap:12}}>
    <div style={{display:'flex',justifyContent:'space-between'}}><div style={{fontSize:14,fontWeight:700}}>Reports</div><Btn v="ghost" icon={I.dl}>Export All</Btn></div>
    <div style={{display:'flex',gap:2,background:C.sand,borderRadius:6,padding:2}}>{[['status','Status Report'],['health','Project Health'],['exec','Executive Summary']].map(([id,l])=><Pill key={id} active={tab===id} onClick={()=>setTab(id)}>{l}</Pill>)}</div>
    {tab==='status'&&<Card><div style={{padding:'12px 16px',background:C.forest,borderRadius:'8px 8px 0 0',margin:'-14px -14px 14px',color:C.white}}><div style={{fontSize:10,opacity:.6}}>TO: Ryan Cho, Dr. Torres | CC: Lisa Nguyen</div><div style={{fontSize:10,opacity:.6,marginTop:2}}>SUBJECT: {p.name} — Weekly Status (Week 6)</div><div style={{fontSize:14,fontWeight:700,marginTop:8}}>Weekly Status Report</div><div style={{fontSize:11,opacity:.7}}>{p.client} | Week 6 | April 2026</div></div><div style={{fontSize:11,lineHeight:1.7,color:C.slate}}><p>Dear Ryan and Dr. Torres,</p><p style={{marginTop:8}}>Please find the weekly update for <strong>{p.name}</strong>. We are in <strong>Week 6</strong>, progressing through Discovery & Planning (65% complete). The team delivered the patient authentication module to staging this week — our first feature deployment.</p><p style={{marginTop:8}}>Sprint 1 is tracking at 18/26 story points with scheduling and provider directory in active development. The EHR API spike completed successfully with no integration blockers. Budget is at {((p.spent/p.budget)*100).toFixed(1)}% consumed with a 1.2% variance we are actively mitigating.</p><p style={{marginTop:8}}><strong>Items requiring attention:</strong></p><p>1. Billing module CR ($85K impact) — pending committee decision</p><p>2. EHR API rate limiting — need client IT engagement</p><p style={{marginTop:8}}>Next steering committee: Tuesday 2:00 PM ET.</p><p style={{marginTop:8}}>Best regards,<br/><strong>Federico M.</strong>, Project Manager</p></div><div style={{display:'flex',gap:6,marginTop:12,justifyContent:'flex-end'}}><Btn v="ghost" icon={I.dl}>PDF</Btn><Btn v="secondary">Teams</Btn><Btn>Email</Btn></div></Card>}
    {tab==='health'&&<div style={{display:'flex',flexDirection:'column',gap:10}}><Card style={{textAlign:'center',padding:18}}><div style={{fontSize:9,fontWeight:700,color:C.muted,textTransform:'uppercase',marginBottom:3}}>Overall Health</div><div style={{fontSize:38,fontWeight:700,color:avg>7?C.success:C.warning,lineHeight:1}}>{avg}</div><div style={{maxWidth:220,margin:'8px auto 0'}}><Bar value={avg*10} color={avg>7?C.success:C.warning} h={5}/></div></Card><div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>{health.map((h,i)=><Card key={i} style={{border:h.ai?`1.5px solid ${C.warning}`:`1px solid ${C.sandDark}`}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}><span style={{fontSize:12,fontWeight:700}}>{h.d}</span><span style={{fontSize:18,fontWeight:700,color:h.c}}>{typeof h.s==='number'?h.s.toFixed(1):h.s}</span></div><Bar value={(typeof h.s==='number'?h.s:parseFloat(h.s))*10} color={h.c} h={4}/><div style={{fontSize:10,color:C.slate,marginTop:6,lineHeight:1.5}}>{h.sum}</div>{h.ai&&<div style={{marginTop:8,padding:'8px 10px',borderRadius:5,background:`${C.warning}08`,border:`1px solid ${C.warning}20`,fontSize:10,lineHeight:1.5,color:C.slate}}><strong style={{color:C.warning}}>AI Recommendation:</strong> {h.ai}</div>}</Card>)}</div></div>}
    {tab==='exec'&&<Card><div style={{padding:'12px 16px',background:C.charcoal,borderRadius:'8px 8px 0 0',margin:'-14px -14px 14px',color:C.white}}><div style={{fontSize:10,opacity:.6}}>TO: Steering Committee</div><div style={{fontSize:14,fontWeight:700,marginTop:6}}>Executive Summary</div><div style={{fontSize:11,opacity:.7}}>{p.client} | April 2026</div></div><div style={{fontSize:11,lineHeight:1.8,color:C.slate}}><p>Dear Steering Committee,</p><p style={{marginTop:8}}>The <strong>{p.name}</strong> is progressing with overall <strong style={{color:C.success}}>Green</strong> status. {p.milestones.filter(m=>m.status==='done').length} of {p.milestones.length} milestones achieved. Team of {p.team.length} operating at 87% utilization.</p><p style={{marginTop:8}}>Budget: ${(p.spent/1000).toFixed(0)}K of $${(p.budget/1e6).toFixed(2)}M ({((p.spent/p.budget)*100).toFixed(1)}%). {p.risks.filter(r=>r.status==='Open').length} open risks with mitigation plans. Pending decisions: billing CR ($85K) and Spanish language scope.</p><p style={{marginTop:12}}>Respectfully,<br/><strong>Federico M.</strong>, PM | <strong>Lisa Nguyen</strong>, Account Director</p></div><div style={{display:'flex',gap:6,marginTop:12,justifyContent:'flex-end'}}><Btn v="ghost" icon={I.dl}>PDF</Btn><Btn v="secondary">Teams</Btn><Btn>Email</Btn></div></Card>}
  </div>;
}

/* ═══ UPLOAD REQUIREMENTS ═══ */
function Requirements({p,up}){
  const[uploaded,setUploaded]=useState(false);const[generating,setGenerating]=useState(false);const[fileName,setFileName]=useState('');const[expS,setExpS]=useState(null);
  const fileRef=useRef();
  const GS=[
    {gate:'Gate 1: Discovery & Architecture',level:'senior',reason:'High-level decisions requiring senior sign-off before dev begins.',stories:[
      {title:'Define EHR API integration architecture',points:13,assignee:'Marcus Rivera',sprint:1,type:'Architecture Decision',reason:'Solution Architect with EHR/FHIR expertise needed.',desc:'Define integration architecture for Epic EHR: authentication flows, data mapping, error handling, failover.',ac:['Document OAuth2 + SMART on FHIR auth flow','Define FHIR-to-portal data mapping','Design retry strategy for API failures','Create sequence diagrams for all touchpoints','Architecture review approved by client CTO']},
      {title:'Establish HIPAA compliance framework',points:8,assignee:'Sarah Chen',sprint:1,type:'Architecture Decision',reason:'Technical Lead with security background for HIPAA decisions.',desc:'Define security framework ensuring all patient data meets HIPAA across storage, transmission, access.',ac:['Encryption: AES-256 at rest, TLS 1.3 in transit','Role-based access control matrix','Audit logging for all PHI access','Data retention and deletion policies','Compliance sign-off from client legal']},
      {title:'Approve patient data retention policy',points:5,assignee:'Marcus Rivera',sprint:1,type:'Architecture Decision',reason:'Architect-level data lifecycle and regulatory understanding.',desc:'Define data retention periods, archival process, purge conditions per HIPAA and state regulations.',ac:['Retention periods by data category','Archival storage tier strategy','Patient deletion request workflow','Legal review completed','Policy approved by steering committee']},
    ]},
    {gate:'Gate 2: Core Patient Features',level:'development',reason:'Primary features requiring full-stack skills. Sized for 2-week sprints.',stories:[
      {title:'Implement patient registration with email verification',points:8,assignee:'James Walker',sprint:1,type:'User Story',reason:'Full-stack task matching James Walker skills (React, PostgreSQL).',desc:'As a new patient, I want to register using my email and verify my identity to access health information.',ac:['Registration form with validation','Email verification with 24hr token','Password creation with complexity rules','Duplicate account detection','Welcome email on activation']},
      {title:'Build appointment calendar with provider availability',points:13,assignee:'James Walker',sprint:1,type:'User Story',reason:'High complexity feature requiring EHR API integration.',desc:'As a patient, I want to view available slots and book visits without calling the office.',ac:['Month/week/day calendar views','Real-time availability from Epic API','Filter by appointment type','Time zone handling','Booking confirmation via email/SMS']},
      {title:'Create provider search with specialty filters',points:5,assignee:'Anika Patel',sprint:1,type:'User Story',reason:'Moderate complexity, fits Anika full-stack and search skills.',desc:'As a patient, I want to search providers by specialty, location, availability.',ac:['Search by name, specialty, location','Filter by insurance, gender, language','Provider cards with photo and ratings','Distance sorting with map','Direct booking from results']},
      {title:'Design patient dashboard wireframes',points:5,assignee:'Priya Sharma',sprint:1,type:'Design Task',reason:'UX task requiring Figma and design system expertise.',desc:'Create wireframes for patient dashboard: appointments, messages, health summary, quick actions.',ac:['Desktop and mobile wireframes','Component library with reusable patterns','Interactive Figma prototype','WCAG 2.1 AA annotations','Design review approved by client PM']},
      {title:'Build telehealth video call lobby',points:13,assignee:'Anika Patel',sprint:2,type:'User Story',reason:'WebRTC implementation requiring strong frontend skills.',desc:'As a patient, I want a waiting room to test audio/video before the provider joins.',ac:['WebRTC video with camera/mic pre-check','Queue position and wait estimate','Device selector with live preview','Bandwidth detection and quality adjustment','Audio-only fallback mode']},
      {title:'Implement medical records FHIR connector',points:13,assignee:'James Walker',sprint:2,type:'Technical Task',reason:'Backend integration requiring API and FHIR knowledge.',desc:'Build integration layer to Epic FHIR APIs for lab results, visit summaries, medications.',ac:['FHIR R4 client with OAuth2','Support Patient, Observation, MedicationRequest','Data transformation layer','5-minute caching strategy','User-friendly error messages']},
    ]},
    {gate:'Gate 3: Billing & Communication',level:'development',reason:'Financial and messaging features requiring payment integration.',stories:[
      {title:'Build insurance verification lookup',points:8,assignee:'Anika Patel',sprint:3,type:'User Story',reason:'API integration matching Anika backend skills.',desc:'As a patient, I want to verify insurance coverage and co-pay before booking.',ac:['Real-time eligibility via payer API','Coverage details: deductible, co-pay, OOP max','Cost estimator by appointment type','Primary/secondary insurance','24-hour eligibility cache']},
      {title:'Implement Stripe payment processing',points:8,assignee:'James Walker',sprint:3,type:'Technical Task',reason:'PCI-DSS requires experienced dev. James has payment experience.',desc:'Integrate Stripe for co-pays, balances, payment plans with PCI-DSS compliance.',ac:['Stripe Elements for secure card input','ACH bank transfer option','Auto receipt and email','Recurring payment plans','PCI-DSS Level 1 validation']},
      {title:'Create provider messaging with attachments',points:8,assignee:'James Walker',sprint:2,type:'User Story',reason:'Full-stack feature requiring frontend UX and backend handling.',desc:'As a patient, I want to send secure messages with attachments to my care team.',ac:['Threaded conversations by topic','File attachments: images, PDFs up to 10MB','Read receipts and delivery confirmation','Auto-routing by specialty','24-48hr response SLA indicator']},
    ]},
    {gate:'Gate 4: Quality & Launch',level:'senior',reason:'Go-live gates requiring PM and QA leadership sign-off.',stories:[
      {title:'Approve go-live readiness checklist',points:3,assignee:'Federico M.',sprint:4,type:'Decision Gate',reason:'PM decision gate requiring project-wide assessment.',desc:'Validate all go-live criteria before authorizing production deployment.',ac:['Zero P1/P2 defects open','Security pen test passed','Performance meets SLA','Client UAT sign-off received','Deployment runbook rehearsed']},
      {title:'Conduct security penetration testing',points:8,assignee:'David Kim',sprint:4,type:'QA Task',reason:'Specialized security testing requiring OWASP expertise.',desc:'Comprehensive pen testing against OWASP Top 10.',ac:['OWASP ZAP scan: zero high/critical','Manual auth bypass and session testing','SQL injection and XSS testing','API security testing','Security report with remediation plan']},
      {title:'UAT sign-off from client stakeholders',points:3,assignee:'Federico M.',sprint:4,type:'Decision Gate',reason:'Client-facing decision gate requiring PM coordination.',desc:'Coordinate UAT, collect sign-off, document punch list.',ac:['UAT plan approved by client PM','All critical flows tested','Sign-off from Dr. Torres','Punch list with timeline','Go-live date confirmed']},
    ]},
  ];

  const handleUpload=(file)=>{setFileName(file.name);setUploaded(false);setGenerating(true);setTimeout(()=>{setGenerating(false);setUploaded(true);},2500);};
  const addOne=(s)=>{const id=`MHSP-${String(p.backlog.length+1).padStart(3,'0')}`;up(n=>{n.backlog.push({id,title:s.title,points:s.points,sprint:s.sprint,status:'To Do',assignee:s.assignee,type:s.type,desc:s.desc,ac:s.ac});});};
  const addAll=()=>{up(n=>{GS.forEach(g=>{g.stories.forEach(s=>{const id=`MHSP-${String(n.backlog.length+1).padStart(3,'0')}`;n.backlog.push({id,title:s.title,points:s.points,sprint:s.sprint,status:'To Do',assignee:s.assignee,type:s.type,desc:s.desc,ac:s.ac});});});});};

  return<div style={{display:'flex',flexDirection:'column',gap:14}}>
    <div style={{fontSize:16,fontWeight:700}}>Upload Requirements</div>
    <div style={{fontSize:11,color:C.muted}}>Upload a requirements document. PAMBO generates stories with AI-recommended assignees. Use assistant to: assign, simplify, detail, or translate.</div>
    <Card style={{cursor:'pointer',textAlign:'center',padding:24}} onClick={()=>fileRef.current?.click()}>
      <input ref={fileRef} type="file" accept=".pdf,.docx,.txt,.md" style={{display:'none'}} onChange={e=>{if(e.target.files[0])handleUpload(e.target.files[0]);}}/>
      {generating?<div><div style={{fontSize:13,fontWeight:600,color:C.forest}}>Analyzing {fileName}...</div><div style={{fontSize:10,color:C.muted,marginTop:4}}>Extracting requirements, generating stories, matching skills</div></div>
      :uploaded?<div><div style={{fontSize:13,fontWeight:600,color:C.success}}>Analyzed: {fileName}</div><div style={{fontSize:10,color:C.muted,marginTop:4}}>Click to upload a different document</div></div>
      :<div><div style={{color:C.forest,marginBottom:8}}>{I.plus}</div><div style={{fontSize:13,fontWeight:600}}>Drop requirements document here</div><div style={{fontSize:10,color:C.muted,marginTop:4}}>PDF, DOCX, TXT, or MD</div></div>}
    </Card>
    {uploaded&&<>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><div><div style={{fontSize:14,fontWeight:700}}>Generated from {fileName}</div><div style={{fontSize:10,color:C.muted}}>{GS.reduce((s,g)=>s+g.stories.length,0)} stories / {GS.length} gates</div></div><Btn onClick={addAll}>Add All to Backlog</Btn></div>
      {GS.map((gate,gi)=><Card key={gi}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}><div style={{display:'flex',gap:8,alignItems:'center'}}><div style={{fontSize:13,fontWeight:700}}>{gate.gate}</div><Badge color={gate.level==='senior'?C.warning:C.info}>{gate.level==='senior'?'Senior':'Dev'}</Badge></div><span style={{fontSize:10,color:C.muted}}>{gate.stories.length} stories / {gate.stories.reduce((s,st)=>s+st.points,0)}pts</span></div>
        <div style={{fontSize:10,color:C.slate,marginBottom:8,fontStyle:'italic'}}>{gate.reason}</div>
        {gate.stories.map((s,si)=><div key={si} style={{border:`1px solid ${C.sandDark}`,borderRadius:6,marginBottom:5,overflow:'hidden'}}>
          <div onClick={()=>setExpS(expS===`${gi}-${si}`?null:`${gi}-${si}`)} style={{display:'flex',alignItems:'center',gap:6,padding:'8px 10px',cursor:'pointer',background:expS===`${gi}-${si}`?`${C.forest}04`:C.cream}}>
            <Badge color={s.type.includes('Decision')||s.type.includes('Architecture')?C.warning:s.type.includes('QA')?C.info:s.type.includes('Design')?C.muted:C.forest}>{s.type}</Badge>
            <div style={{flex:1,fontSize:11,fontWeight:500}}>{s.title}</div>
            <span style={{fontSize:9,color:C.muted}}>{s.points}pts S{s.sprint}</span>
            <Badge color={C.slate}>{s.assignee.split(' ')[0]}</Badge>
            <Btn v="ghost" s="sm" onClick={e=>{e.stopPropagation();addOne(s);}}>Add</Btn>
            <span style={{color:C.muted,transform:expS===`${gi}-${si}`?'rotate(180deg)':'',transition:'transform .2s'}}>{I.chev}</span>
          </div>
          {expS===`${gi}-${si}`&&<div style={{padding:'12px 14px',borderTop:`1px solid ${C.sandDark}`,background:C.white}}>
            <div style={{padding:'6px 10px',borderRadius:4,background:`${C.info}06`,border:`1px solid ${C.info}15`,fontSize:10,color:C.slate,marginBottom:10}}><strong style={{color:C.info}}>AI Recommendation:</strong> {s.reason}</div>
            <div style={{fontSize:10,color:C.muted,marginBottom:2,fontWeight:600,textTransform:'uppercase'}}>Description</div>
            <div style={{fontSize:11,lineHeight:1.6,color:C.slate,marginBottom:10}}>{s.desc}</div>
            <div style={{fontSize:10,color:C.muted,marginBottom:4,fontWeight:600,textTransform:'uppercase'}}>Acceptance Criteria</div>
            {s.ac.map((ac,j)=><div key={j} style={{display:'flex',gap:6,alignItems:'flex-start',padding:'3px 0',fontSize:11,color:C.slate}}><span style={{color:C.emerald,flexShrink:0,marginTop:1}}>{I.check}</span>{ac}</div>)}
          </div>}
        </div>)}
      </Card>)}
    </>}
  </div>;
}
function Integ({p}){return<div style={{display:'flex',flexDirection:'column',gap:12}}><div style={{fontSize:14,fontWeight:700}}>Integrations</div><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:10}}>{p.integrations.map(int=><Card key={int.name} style={{padding:12}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:5}}><div style={{fontSize:12,fontWeight:700}}>{int.name}</div>{I.dot(int.status==='connected'?C.success:C.warning)}</div><div style={{fontSize:10,color:C.muted,marginBottom:3}}>Sync: {int.sync}</div><div style={{fontSize:10,color:C.slate,marginBottom:8}}>{int.desc}</div><Btn v={int.status==='connected'?'ghost':'secondary'} s="sm">{int.status==='connected'?'Configure':'Connect'}</Btn></Card>)}</div></div>;}

'use strict';
// All demo activity is local to the current page. No API calls or connected accounts.
const areas=[
 ['Overview','layout-dashboard','Company overview'],
 ['Sales','chart-no-axes-combined','Sales',['Pipeline','Find leads','Contacts','Follow-ups']],
 ['Campaigns','megaphone','Campaigns',['Email','WhatsApp','AI calls','LinkedIn']],
 ['Inbox','inbox','Inbox',['All','Email','WhatsApp','LinkedIn','Sent']],
 ['Meetings','calendar-days','Meetings',['Calendar','Recordings']],
 ['Finance','wallet','Finance',['Invoices','Expenses','Reports']],
 ['Operations','workflow','Operations',['Projects','Tasks','Documents','Production']],
 ['Clients','users','Client dashboard'],
 ['Integrations','plug','Integrations',['Connected apps','AI & MCP']],
 ['Inventory','layers','Inventory',['Stock levels','Purchase orders']],
 ['Hiring','briefcase-business','Hiring',['Candidates','Open roles']]
];
const phases=['New lead','Meeting booked','Proposal sent','Awaiting signature','Signed','Paid'];
const periodNames=['This month','Last month','This quarter'];
const accounts=[
 ['Northbridge','Alex Park',12000,2,'Email','Asked for a proposal after the discovery call.','Inbound','Head of Sales'],
 ['Altitude','Maya Shah',8200,0,'LinkedIn','Hiring three account executives this month.','Outbound','Founder'],
 ['Oakridge','Ben Cruz',14500,3,'WhatsApp','Reviewed the scope and requested an agreement.','Inbound','COO'],
 ['Vertex','Jia Lee',9600,1,'Email','Requested a demo through the pricing page.','Inbound','Founder'],
 ['Atlas','Sam Reed',4800,4,'Email','Signed the growth agreement last week.','Inbound','CEO'],
 ['Lumen','Nina Gray',16000,5,'LinkedIn','Paid the first project invoice.','Outbound','CEO'],
 ['Halcyon','Eva Ellis',7000,0,'Email','Requested a demo through the pricing page.','Inbound','COO'],
 ['Meridian','Leo Evans',18500,0,'LinkedIn','Opened a new office and posted six sales roles.','Outbound','Head of Sales'],
 ['Cobalt','Will Hart',9200,0,'Email','Asked for a quote on the website.','Inbound','Founder']
];
const campaigns=[
 ['New market launches',1240,192,24,'Share a relevant client story','Check for a reply after 3 days','Offer a discovery call on day 6'],
 ['Event enquiries',320,145,36,'Welcome opted-in event attendees','Share the meeting link','Remind confirmed guests'],
 ['Demo requests',148,93,31,'Call prospects who requested a callback','AI sales rep checks fit and timing','Offer an open slot and log the call'],
 ['Sales team expansion',632,118,19,'Find recent sales hiring signals','Send a personal introduction','Follow up with a relevant example']
];
let data,area=0,tab=0,period=0,noticeTimer;
function initial(){
 const leads=accounts.map(([name,person,value,step,channel,signal,source,role],i)=>({name,person,value,step,channel,signal,source,role,saved:i<6,slot:i===3?'Wed · 11 AM':'',reminder:true,log:[signal],progress:i===5?75:i===4?25:0,overdue:i===4}));
 const threads=[[0,'Proposal received','Thanks for the proposal. Could you send an agreement for review?','Of course, Alex. I’ll send the agreement with the scope and fee we discussed.'],[1,'New sales team','Can you help us get our new reps up to speed?','Hi Maya, we can set up a shared pipeline and a follow-up plan. Would a short walkthrough help?'],[2,'Scope confirmed','The scope looks good. When can we kick off?','Hi Ben, we can set a kickoff time as soon as the agreement is signed.'],[3,'Discovery call','Can we cover reporting in the demo?','Hi Jia, I’ve added reporting to our agenda.']].map(([id,subject,body,draft])=>({id,subject,body,draft,channel:leads[id].channel}));
 return {leads,threads,jobs:[0,1,2],orders:[0,0,0,0],applicants:[0,1,2,0],queues:[[],[],[],[]],thread:0,client:4,filter:0,record:0,expenses:[['Team costs',58200],['Software',9200],['Operations',9000]],extra:0,paid:0,won:0,bookings:0,
 tasks:[['Send Northbridge the agreement','Sales'],['Follow up on the Atlas invoice','Finance'],['Plan the Atlas kickoff','Operations']].map(([title,team],i)=>({title,team,done:false,id:[0,4,4][i]})),
 channels:campaigns.map(([name,total,replies,meetings,...steps])=>({name,total,replies,meetings,steps,active:true,added:[]})),
 apps:new Set(['Gmail','Slack','Google Calendar']),approvals:new Set(),selectedDay:1,activity:'Atlas signed its agreement. Invoice ready.'};
}
data=initial();
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const act=(cmd,label,cls='',ico='')=>`<button class="do ${cls}" data-do="${cmd}">${ico?icon(ico):''}${label}</button>`;
const badge=(s,cls='')=>`<span class="badge ${cls}">${s}</span>`;
const textpair=(a,b='')=>`<div class="pair"><b>${a}</b>${b?`<small>${b}</small>`:''}</div>`;
const row=(a,b,c='',ico='')=>`<div class="entry">${ico?icon(ico):''}${textpair(a,b)}${c}</div>`;
const panel=(title,inside,action='')=>`<div class="box"><div class="boxtop"><h3>${title}</h3>${action}</div>${inside}</div>`;
const duo=(a,b)=>`<div class="duo">${a}${b}</div>`;
const group=(...a)=>`<div class="ops">${a.join('')}</div>`;
const note=t=>`<div class="tip">${t}</div>`;
const totals=items=>`<div class="totals">${items.map(([key,value])=>textpair(value,key)).join('')}</div>`;
const dayNames=['Mon','Tue','Wed','Thu','Fri'];
function notify(msg){
 const node=$('#feedback');node.textContent=msg;node.hidden=false;
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>node.hidden=true,3400);
}
function go(a=0,t=0,scroll=false){
 if(modal.open)modal.close();$('.shell').classList.remove('drawerOpen');$('#drawer').setAttribute('aria-expanded',false);
 area=a;tab=t;closePickers();render();
 if($('#desk').open){$('#desk').scrollTo({top:0,behavior:'instant'});return}
 if(scroll||$('#dashboard').getBoundingClientRect().top<0||$('#dashboard').getBoundingClientRect().top>innerHeight*.36)$('#dashboard').scrollIntoView({block:'start',behavior:motion.matches?'smooth':'instant'});
}
function jump(a,t=0){
 if($('#desk').open)return go(a,t,true);
 const origin=modal.open?document.querySelector('[data-shot]:focus')||document.activeElement:document.activeElement;
 if(modal.open)modal.close();
 openWorkspace(origin,a,t)
}
$('.sideNav').innerHTML=areas.map(([name,ico],i)=>`<button data-do="go:${i}">${icon(ico)}${name}</button>`).join('');
function render(){
 const [, ,heading,tabs]=areas[area];
 $$('.sideNav button').forEach((b,i)=>b.setAttribute('aria-pressed',i===area));
 $('#viewTitle').textContent=heading;
 $('#period').hidden=area!==0&&!(area===5&&tab===2);
 $('#period span').textContent=periodNames[period];
 $('#period').setAttribute('aria-label','Reporting period, '+periodNames[period]);
 $('#tabs').innerHTML=(tabs||[]).map((name,i)=>`<button data-do="go:${area}:${i}" aria-pressed="${i===tab}">${name}</button>`).join('');
 $('#view').innerHTML=[dashboard,sales,campaign,inbox,meetings,finance,operations,clients,connections,inventory,hiring][area]();
 if(typeof polish==='function')polish();enter($('#view'));
}
$('#period').onclick=()=>{
 $('.periods').hidden=!$('.periods').hidden;
 $('#period').setAttribute('aria-expanded',!$('.periods').hidden);
};
$$('.periods button').forEach((b,i)=>b.onclick=()=>{period=i;closePickers();render();$('#period').focus()});
$('#reset').onclick=()=>{data=initial();period=0;stage=0;showStage();go();notify('Demo reset')};
function report(){
 const [rev,cost,projects,deals]=[[128400,76400,24,38],[109000,69500,21,34],[362700,215800,24,38]][period];
 return period===1?[rev,cost,projects,deals]:[rev+data.paid,cost+data.extra,projects+data.won,deals+data.leads.filter((l,i)=>i>5&&l.saved).length-data.won];
}
function taskList(all=false,limit=3){
 const list=data.tasks.slice(0,all?undefined:limit);
 return list.map((t,i)=>`<button class="todo" data-do="task:${i}" aria-pressed="${t.done}">${icon(t.done?'circle-check':'circle')}<span>${esc(t.title)}${all?`<small>${t.team}</small>`:''}</span></button>`).join('');
}
function trend(id='trend'){
 const labels=period===2?['Month 1','Month 2','Month 3']:['Week 1','Week 2','Week 3','Week 4'];
 return graph(id,colors[0],period,true)+`<div class="axis">${labels.map(l=>'<span>'+l+'</span>').join('')}</div>`;
}
function dashboard(){
 if(tab===1)return analytics();
 if(typeof overviewPlate==='function')return overviewPlate();
 const [rev,,projects,deals]=report();
 const metrics=[['Revenue',money(rev),5,2],['Active projects',projects,6,0],['Open deals',deals,1,0]];
 const stats=metrics.map(([k,n,a,t],i)=>{
 const previous=[[109000,21,34],[100000,20,30],[312135,20,35]][period][i],delta=(((i===0?rev:n)/previous-1)*100).toFixed(1);
 return `<button class="stat" data-do="go:${a}:${t}"><span class="metric">${k}</span><div class="value">${n}</div><span class="delta" title="Change from previous period">${delta>=0?'+':''}${delta}%</span>${graph('mini'+i,colors[i],i+period)}</button>`}).join('');
 return `<div class="metrics">${stats}</div><div class="panels"><div class="panel"><div class="graphbar"><h3>Revenue trend</h3><span>${periodNames[period]}</span></div>${trend()}</div><div class="panel"><div class="graphbar"><h3>Priorities</h3>${act('go:6:1','All tasks','plain')}</div>${taskList()}</div></div>`+row('Latest update',esc(data.activity),act('deal:0','Explore deal'),'activity');
}
const salesOptions=['All','Inbound','Outbound'];
function sales(){
 const leads=data.leads;
 if(tab===0){
 const stages=[[0],[1],[2,3],[4,5]];
 return pipelineFilters()+`<div class="board">${stages.map((set,k)=>{
 const list=leads.filter(l=>l.saved&&set.includes(l.step));
 return `<div class="lane"><h3>${['Interested','Meeting booked','Proposal sent','Closed won'][k]} <small>${list.length}</small></h3>${list.map(l=>`<button data-do="deal:${leads.indexOf(l)}">${textpair(l.name,l.person)}<strong>${money(l.value)}</strong>${badge(phases[l.step],k===3?'green':'')}</button>`).join('')||note('No deals')}</div>`}).join('')}</div>`+row('Open any deal to move it forward.','Sample pipeline · Selected accounts',act('go:1:1','Discover buyers','primary','search'));
 }
 if(tab===1)return panel('Gravity AI · Buying signals','<input type="search" id="prospects" aria-label="Search leads" placeholder="Search company, role or buying signal">'+`<div class="ops">${salesOptions.map((label,i)=>act('filter:'+i,label,data.filter===i?'active':'')).join('')}</div>`+leads.map((l,i)=>(i===1||i===3||i>=6)&&(!data.filter||l.source===salesOptions[data.filter])?row(l.name+' · '+l.role,l.source+' · '+l.signal,act((l.saved?'deal:':'add:')+i,l.saved?'Open deal':'Add to CRM',l.saved?'':'primary')):'').join('')+'<div class="tip" id="emptySearch" hidden>No matches. Try a job title or choose All.</div>');
 const follow=tab===3;
 return panel(follow?'Automatic follow-ups':'CRM contacts',leads.map((l,i)=>l.saved&&(!follow||l.step<5)?row(follow?l.name:l.person+' · '+l.name,follow?(l.reminder?nextReminder(l):'Paused'):l.role+' · '+l.channel,follow?act('auto:'+i,l.reminder?'Pause':'Resume'):act('deal:'+i,'View record')):'').join(''));
}
function nextReminder(l){return ['Send an introduction tomorrow','Remind 1 hour before the call','Check in after 2 days','Email signing reminder in 2 days','Email payment reminder tomorrow','No follow-up needed'][l.step]}
function campaign(){
 const c=data.channels[tab],calls=tab===2;
 const desc=['Unlimited email campaigns. Stop the sequence on reply.','Run WhatsApp campaigns for opted-in contacts.','Run bulk calling campaigns with an AI sales rep (AI SDR).','Personalise outreach using recent buying signals.'][tab];
 return group(act('newCampaign','New campaign','','plus'),...(data.queues[tab].length?[act('switchCampaign','Switch campaign')]:[]))+row(esc(c.name),badge(c.active?'Running':'Paused',c.active?'green':'')+' '+desc,act('toggle',c.active?'Pause':'Resume','',c.active?'pause':'play'))+
 totals([[calls?'Calls':'Sent',c.total.toLocaleString('en-US')],[calls?'Answered':'Replies',c.replies],['Meetings',c.meetings]])+
 duo(panel('Campaign activity',(!c.total?note('Add contacts and run the sample to see activity.'):c.custom?note(c.total+' contacts reached · '+c.replies+' interested.'):graph('campaign',colors[tab%3],tab+4,true))+`<div class="axis"><span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span></div>`,badge('7 days')),panel(calls?'Call workflow':'Sequence',c.steps.map((x,i)=>row(esc(x),'', '',['send','clock-3','calendar-days'][i])).join(''),act('editSeq','Edit')))+row('Audience',c.added.length?c.added.map(i=>data.leads[i].name).join(', ')+' added to the queue':'Add a sample contact to this campaign.',act('enrol','Add contact','primary','plus'))+(c.active&&c.added.length?act('simulate',calls?'Simulate bulk calls':'Run sample sequence','primary','play'):'')+(c.result?note(c.result)+act('go:3','View inbox','plain'):'');
}
function inbox(){
 const list=data.threads.map((m,i)=>({...m,i})).filter(m=>!tab|| (tab===4?m.sent:m.channel===areas[3][3][tab]));
 if(!list.length)return panel('Sent',note('Send a sample reply or compose a new email.'),act('compose','Compose','primary','plus'));
 if(!list.some(m=>m.i===data.thread))data.thread=list[0].i;
 const m=data.threads[data.thread],l=data.leads[m.id];
 return `<div class="mailgrid"><div class="box threads">${act('compose','Compose','primary','plus')}${list.map(x=>`<button data-do="read:${x.i}" aria-pressed="${data.thread===x.i}">${textpair(data.leads[x.id].name,esc(x.subject))}</button>`).join('')}</div>`+
 panel(esc(m.subject),row(l.person,m.channel+' · '+l.name,act('deal:'+m.id,'CRM'))+'<div class="mailBody">'+esc(m.body)+'</div>'+(m.campaign&&!l.slot?act('bookReply:'+m.id,'Book meeting','primary','calendar-days'):'')+(m.sent?note('You · '+esc(m.sent)): '')+(!m.sent?`<div class="suggestion"><strong>${icon("sparkles")} AI proposed reply</strong><p>${esc(m.draft)}</p>${act("draft","Use reply","primary","send")}</div>`:"")+`<form id="reply"><textarea aria-label="Your reply" name="reply" required maxlength="500" placeholder="Write a reply…">${esc(m.typed||'')}</textarea>${group(act('draft','Edit draft','','square-pen'),'<button class="do primary" type="submit">Send reply</button>')}</form>`)+'</div>';
}
function meetings(){
 if(tab===1){
 const recs=[['Northbridge','Discovery call','24 min','Alex wants the rollout plan and a fee breakdown.','Please confirm the onboarding plan and send the fee breakdown.','Thanks for the call, Alex. I’ll send the rollout plan and fee breakdown today.',0],['Atlas','Project review','18 min','Sam approved the initial plan. Jamie will schedule kickoff.','The plan works. Can Jamie send us a kickoff date?','Thanks, Sam. Jamie will follow up with kickoff options.',4]];
 const [n,title,dur,summary,line,reply,id]=recs[data.record];
 return duo(panel('Meeting recordings',recs.map(([a,b,c],i)=>act('rec:'+i,textpair(a,b+' · '+c),i===data.record?'active':'','video')).join('')),panel(n+' · AI notes',note(summary)+'<details><summary>Transcript excerpt</summary>'+note(line)+'</details>'+row('Draft follow-up',reply)+act('follow:'+id,'Review in inbox','primary','mail')));
 }
 return weekView();
}
function invoice(l,i){return row(l.name+' · '+money(l.value),'INV-'+(1041+i)+' · '+(l.step===5?'Paid':l.overdue?'Overdue':'Sent'),act('deal:'+i,l.step===5?'View':'Review',l.step===5?'':'primary'),'receipt')}
function finance(){
 const [rev,cost]=report(),open=data.leads.filter(l=>l.step===4);
 if(tab===0)return totals([['Outstanding',money(open.reduce((s,l)=>s+l.value,0))],['Overdue',open.filter(l=>l.overdue).length],['Paid',data.leads.filter(l=>l.step===5).length]])+panel('Client invoices',data.leads.map((l,i)=>l.step>=4?invoice(l,i):'').join('')+note('Signed agreements automatically create and send an invoice. Open a record to review payment reminders.'),badge('Sample accounts'));
 if(tab===1)return panel('Expenses · This month',data.expenses.map(([title,n])=>row(esc(title),'',money(n),'wallet')).join('')+row('Total','',money(76400+data.extra)),act('expense','Add expense','primary','plus'));
 return totals([['Revenue',money(rev)],['Expenses',money(cost)],['Net income',money(rev-cost)]])+duo(panel('Revenue trend',trend(),badge(periodNames[period])),panel('Profit & loss',row('Income','',money(rev))+row('Costs','',money(cost))+row('Net margin','',((rev-cost)/rev*100).toFixed(1)+'%')+act('go:5:1','View expenses')));
}
function meter(l){return `<progress value="${l.progress}" max="100" aria-label="${l.name} project progress"></progress>`}
function operations(){
 if(tab===3)return production();
 if(tab===1)return panel('Team tasks',taskList(true),act('newTask','Add task','primary','plus'));
 if(tab===2)return panel('Proposals & agreements',data.leads.map((l,i)=>l.step>=2?row(l.name,l.step===2?'Proposal sent':l.step===3?'Agreement sent · '+(l.reminder?'Reminders on':'Reminders off'):'Signed electronically',act('deal:'+i,'Open'),'file-pen-line'):'').join('')+note('When a client signs, Gravity OS updates the CRM, sends the invoice and starts the project.'));
 return panel('Featured projects',data.leads.map((l,i)=>l.step>=4?row(l.name+' · '+l.progress+'%',meter(l),act('project:'+i,l.progress===100?'View client':'Finish step','primary')):'').join('')+note('Completing a step updates the client dashboard.'),act('go:7','Client view'));
}
function clients(){
 const l=data.leads[data.client];
 return group(...data.leads.map((x,i)=>x.step>=3?act('client:'+i,x.name,data.client===i?'active':''):'').filter(Boolean))+panel(l.name+' · Client view',row('Project progress',l.step>=4?meter(l):'Waiting for a signature',badge(l.progress+'%'))+row('Service agreement',l.step>=4?'Signed by '+l.person:'Ready to sign',act('deal:'+data.client,l.step>=4?'View':'Review & sign','primary'),'signature')+(l.step>=4?invoice(l,data.client):'')+row('Next step',l.step===3?'Sign the agreement to begin.':['Confirm project brief','Set kickoff date','Review first draft','Approve delivery','Project complete'][l.progress/25]),badge('Shared view'));
}
function openDeal(i){
 const l=data.leads[i],s=l.step;
 const docs=['Qualified lead',l.slot,'Proposal · '+money(l.value),'Agreement · awaiting signature','E-signed · Invoice sent','Invoice paid'];
 const next=['Book meeting','Send proposal','Send agreement','Simulate e-signature','Record payment','Open client dashboard'];
 const detail=['Choose a time on your calendar.','Send the scope and project fee using your proposal template.','The client gets an agreement by email with a signing link.','Sign as '+l.person+' to see the invoice, project and client dashboard update together.','Record the client’s payment to update revenue and the client dashboard.','The project and payment are visible to the client.'];
 show(`<div class="eyebrow">Sales · ${phases[s]}</div><h2 id="dialogTitle">${l.name}</h2>${row(l.person+' · '+l.role,l.source+' · '+l.channel,money(l.value))}${panel(docs[s],note(detail[s])+group(act('advance:'+i,next[s],'primary'),s<5?act('auto:'+i,l.reminder?'Pause reminders':'Resume reminders'):'')+(l.reminder&&s<5?note(nextReminder(l)):''))}${s>=2?`<details><summary>${s===2?'Proposal':'Service agreement'} · ${l.name}</summary>${note('Sales onboarding and reporting · Four weeks from kickoff. Fee of '+money(l.value)+' due on signing. '+(s>=4?'Signed electronically by '+l.person+'.':'Prepared for '+l.person+'.'))}</details>`:''}${group(act('message:'+i,'Email client','','mail'),s>=4?act('jump:5','View invoices'):'',s>=3?act('portal:'+i,'Client view'):'')}<h3>Activity</h3>${l.log.map(t=>note(esc(t))).join('')}<small>Simulation only. No real messages, signatures or payments.</small>`);
}
function update(i,msg){
 const l=data.leads[i];l.log.unshift(msg);data.activity=l.name+' · '+msg;
}
function advance(i){
 const l=data.leads[i];
 if(!l.step)return book(i);
 if(l.step===5){data.client=i;return jump(7)}
 l.step++;
 if(l.step===2)update(i,'Proposal emailed. Waiting for a reply.');
 if(l.step===3){data.tasks.filter(t=>t.team==='Sales'&&t.id===i).forEach(t=>t.done=true);update(i,'Agreement sent for electronic signature.');}
 if(l.step===4){
  data.won++;data.client=i;
  data.tasks.unshift({title:'Plan the '+l.name+' kickoff',team:'Operations',id:i,done:false});
  update(i,'Signed. Invoice sent and kickoff task created.');
 }
 if(l.step===5){
  data.paid+=l.value;l.overdue=false;
  data.tasks.filter(t=>t.id===i&&t.team==='Finance').forEach(t=>t.done=true);
  update(i,money(l.value)+' received. Revenue updated.');
 }
 render();openDeal(i);
}
function form(title,fields,label,callback){
 show(`<h2 id="dialogTitle">${title}</h2><form id="edit">${fields}<button class="btn blue" type="submit">${label}</button><small>Demo only. Nothing leaves this page.</small></form>`);
 $('#edit').onsubmit=e=>{e.preventDefault();const values=Object.fromEntries(new FormData(e.target));modal.close();callback(values)};
}
const field=(title,key,v='',type='text')=>`<label>${title}<input name="${key}" type="${type}" required maxlength="95" ${type==='number'?'min="1" max="999999" step="0.01"':'pattern=".*\\S.*"'} value="${esc(v)}"></label>`;
const listField=(title,key,items,value='')=>`<label>${title}<select required name="${key}">${items.map(([id,name])=>`<option value="${id}" ${id===value?'selected':''}>${esc(name)}</option>`).join('')}</select></label>`;
const contacts=(test=()=>true)=>data.leads.flatMap((l,i)=>test(l,i)?[[i,l.name+' · '+l.person]]:[]);
function book(id=-1,slot=''){
 const available=dayNames.flatMap(d=>timeSlots.map(t=>d+' · '+t)).filter(t=>!teamEvents.some(e=>e[0]===t)&&!data.leads.some(l=>l.slot===t));
 const people=contacts(l=>!l.slot);
 if(!people.length)return notify('All sample contacts have a meeting.');
 form('Book a meeting',listField('Contact','id',people,id)+listField('Available time','slot',available.map(t=>[t,t]),slot),'Confirm booking',v=>{
 const i=+v.id,l=data.leads[i];const thread=data.threads.find(m=>m.id===i&&m.campaign);if(thread)thread.campaign.meetings++;l.slot=v.slot;data.selectedDay=dayNames.indexOf(l.slot.slice(0,3));data.event=teamEvents.length+data.leads.filter(x=>x.slot).indexOf(l);l.saved=true;l.step=Math.max(1,l.step);data.bookings++;
 update(i,'Meeting booked for '+v.slot+'.');go(4);notify(data.activity);
 });
}
function compose(i=0,follow=false){
 const l=data.leads[i];
 const draft=follow?(i===0?'Thanks for the call, Alex. I’ll send the rollout plan and fee breakdown today.':'Thanks, Sam. Jamie will follow up with kickoff options.'):'';
 form('New email',listField('To','id',contacts(),i)+field('Subject','subject',follow?'Meeting follow-up':'')+`<label>Message<textarea required name="body" maxlength="500">${draft}</textarea></label>`,'Send sample email',v=>{
 data.threads.unshift({channel:'Email',id:+v.id,subject:v.subject,body:'New email to '+data.leads[v.id].person,sent:v.body,draft:'Thanks for the update. Shall we schedule a call?'});
 data.thread=0;update(+v.id,'Email sent · '+v.subject);go(3,4);notify('Sample email added to Sent');
 });
}
function taskForm(){
 form('Add task',field('Task','name')+listField('Team','team',['Sales','Finance','Operations'].map(v=>[v,v])),'Add task',v=>{data.tasks.unshift({title:v.name,team:v.team,done:false});render()});
}
function expense(){
 form('Add expense',field('Description','name')+field('Amount in USD','amount','','number'),'Record expense',v=>{data.extra+=Number(v.amount);data.expenses.unshift([v.name,+v.amount]);render();notify('Expenses and net income updated')});
}
function newCampaign(){
 const channel=areas[2][3][tab],templates=campaigns[tab].slice(4);
 form(channel+' campaign',field('Campaign name','name')+templates.map((s,i)=>field('Step '+(i+1),'step'+i,s)).join(''),'Create campaign',v=>{
 data.queues[tab].push(data.channels[tab]);
 data.channels[tab]={name:v.name,steps:[v.step0,v.step1,v.step2],active:true,added:[],total:0,replies:0,meetings:0,custom:true};
 render();notify('Campaign created. Add a sample contact.');
 });
}
function switchCampaign(){
 const options=[data.channels[tab],...data.queues[tab]];
 form('Switch campaign',listField('Campaign','campaign',options.map((c,i)=>[i,c.name])),'Open campaign',v=>{
 data.channels[tab]=options.splice(+v.campaign,1)[0];data.queues[tab]=options;render();
 });
}
function simulate(){
 const c=data.channels[tab],count=c.added.length,first=c.added[0];
 const response=tab===2?'Thanks for calling. Can we see a demo next week?':'That sounds interesting. When can we meet?';
 c.total+=count;c.replies++;
 c.added.forEach((i,k)=>{data.leads[i].saved=true;update(i,areas[2][3][tab]+' · '+c.name+(k?' · Follow-up scheduled.':' · Interested. Sequence stopped.'))});
 data.threads.unshift({id:first,channel:tab===2?'AI call':areas[2][3][tab],subject:c.name,body:response,campaign:c,draft:'Happy to arrange a call. Would Tuesday morning work?'});
 c.result=(tab===2?'Calls placed':'Contacts reached')+' · '+count+'. '+data.leads[first].name+' asked for a demo. See the reply in your inbox.';
 c.added=[];data.thread=0;render();notify('New response in Inbox');
}
function sequence(){
 const c=data.channels[tab];
 form('Edit sequence',c.steps.map((s,i)=>field('Step '+(i+1),'step'+i,s)).join(''),'Save changes',v=>{c.steps=Object.values(v);render();notify('Sequence updated')});
}
function enrol(){
 const c=data.channels[tab],pool=contacts((l,i)=>!c.added.includes(i));
 if(!pool.length)return notify('All sample contacts are in this campaign.');
 form('Add contact',listField('Sample audience','id',pool)+note('Example contacts have opted in to this channel.'),'Add to sequence',v=>{c.added.push(+v.id);update(+v.id,'Added to '+c.name+'.');render();notify(data.activity)});
}

// Each comparison opens a specific workflow in the demo.
const toolsList=[
 ['Odoo','odoo.webp','Orders & inventory','Connect sales orders to warehouse stock, purchase requests and supplier approvals. Keep any specialist ERP modules you still need.',9,0],
 ['Zoho CRM','zoho.webp','Company sales pipeline','Assign accounts to sales teams, track deal stages and schedule the next follow-up.',1,0],
 ['TallyPrime','tally.webp','Invoicing & expenses','Track invoices, expenses and collections. Keep your accounting system for statutory reporting if needed. The example covers the annual Gold service renewal only.',5,0],
 ['HubSpot','hubspot.webp','CRM & sales pipeline','Keep contacts, deal history, pipeline stages and automatic follow-ups together.',1,0],
 ['Apollo','apollo.svg','Lead search','Find decision-makers who match your target roles, industries and buying signals.',1,1],
 ['Clay','clay.webp','Sales sequences','Use lead details and buying signals to decide who gets each message and when to follow up.',2,3],
 ['Instantly','instantly.webp','Email campaigns','Create unlimited email campaigns, schedule follow-ups and stop a sequence when someone replies.',2,0],
 ['WATI','wati.svg','WhatsApp campaigns','Run WhatsApp campaigns for opted-in contacts and manage replies in the shared inbox.',2,1],
 ['Bland AI','bland.webp','AI calling','Run bulk calling campaigns. AI sales reps qualify interested prospects and offer meeting slots.',2,2],
 ['Calendly','calendly.svg','Meeting booking','Use your own booking page, availability rules and reminders. Confirmed meetings go straight onto your calendar.',4,0],
 ['Fireflies.ai','fireflies.webp','Meeting notes','Record meetings with permission, review transcripts and turn decisions into tasks and follow-up emails.',4,1],
 ['iLovePDF','ilovepdf.webp','Electronic signatures','Send unlimited documents for electronic signature. Track signatures live and send automatic email reminders.',6,2],
 ['Docusign','docusign.webp','Agreement tracking','Prepare agreements from deal details, email a signing link and trigger invoices when a client signs.',6,2],
 ['Asana','asana.svg','Project tracking','Assign work to a team, track each step and share progress on a client dashboard.',6,0],
 ['QuickBooks','quickbooks.webp','Invoices & expenses','Handle routine invoicing, costs, payment reminders and income reports. Keep your accountant’s books connected as needed.',5,0],
 ['ChatGPT','openai.svg','Business assistant','Ask your own AI assistant about deals and finances inside Gravity OS, or connect ChatGPT through MCP.',8,1],
 ['Claude','claude.svg','AI workflows','Draft replies, summarise calls and assign work with your built-in assistant. You can also use Claude through MCP.',8,1],
 ['Gmail','gmail.svg','Business inbox','Read, compose and reply from your business address in Gravity OS. Your email provider can stay connected.',3,0]
];
const integrations=[
 ['Gmail','gmail.svg','Sync your business inbox'],['Slack','slack.svg','Post deal and payment updates'],['Google Calendar','calendar.svg','Check availability and sync meetings'],['WhatsApp','whatsapp.svg','Bring replies into the inbox'],['Microsoft Teams','teams.svg','Notify project owners'],['Google Meet','meet.svg','Create meeting links'],['Zoom','zoom.svg','Attach meeting recordings'],['Google Drive','drive.svg','Store signed documents'],['Google Sheets','googlesheets.svg','Update reporting sheets'],['Notion','notion.webp','Link project notes'],['QuickBooks','quickbooks.webp','Sync invoices and expenses'],['HubSpot','hubspot.webp','Sync contacts and deals'],['ChatGPT','openai.svg','Operate Gravity OS through MCP'],['Claude','claude.svg','Operate Gravity OS through MCP']
];
const logo=item=>`<img src="assets/tools/${item[1]}" alt="" width="28" height="28" loading="lazy" decoding="async">`;
const connectionCopy=[
 'Read your company email in Gravity OS, reply from your own address and save the thread to the right client.',
 'Choose a Slack channel for new deals, signatures and overdue invoices. Include a direct link to the record.',
 'Check your team’s availability before offering meeting times. Keep bookings and cancellations in sync.',
 'Bring replies from WhatsApp campaigns into the shared inbox so a person can take over the conversation.',
 'Notify the team in Microsoft Teams when an agreement is signed or a project is ready for review.',
 'Add a Google Meet link to each confirmed booking and include it in the reminder email.',
 'Save a link to each authorised Zoom recording with the client, meeting notes and next steps.',
 'File proposals, signed agreements and invoices in the client’s shared Drive folder.',
 'Update a reporting sheet with selected sales or finance figures without copying rows by hand.',
 'Keep project briefs in Notion and open them from a client record or task.',
 'Share invoices and payment status with your accountant without re-entering each amount.',
 'Keep your existing pipeline. Sync selected contacts, deal stages and ownership with Gravity OS.',
 'Ask ChatGPT which invoices are overdue, then approve a reminder without leaving the conversation. Your MCP connection controls which records it can access.',
 'Ask Claude to summarise a meeting and assign the next steps in Gravity OS. Your MCP connection limits which records Claude can read or update.'
];
function detailTool(i,mode){
 const item=(mode?integrations:toolsList)[i];
 show(`<div class="brandIcon">${logo(item)}</div><div class="eyebrow">${item[0]} · ${mode?'Custom integration':'Built into Gravity OS'}</div><h2 id="dialogTitle">${item[2]}</h2><p>${mode?connectionCopy[i]:item[3]}</p>${!mode&&[6,11].includes(i)?note('No Gravity OS cap on campaign or document count. Provider usage, delivery limits and fees can still apply.'):''}${group(act(mode?'jump:8:'+(i>=12?1:0):'jump:'+item[4]+':'+item[5],'Explore demo','primary','play'),act('talk','Book a call'))}`);
}
function connections(){
 const ai=tab===1;
 return panel(ai?'Use your preferred AI assistant':'Apps in this workspace',note(ai?'MCP lets a compatible AI assistant read or update the records you allow. Try connecting one below, then ask for an update.':'Try a sample connection. No real accounts or permissions are requested.')+`<div class="connectGrid">${integrations.map((item,i)=>{
 if((i>=12)!==ai)return '';
 const enabled=data.apps.has(item[0]);
 return `<button data-do="app:${i}" aria-pressed="${enabled}">${logo(item)}${textpair(item[0],enabled?'Connected':'Connect')}${icon(enabled?'circle-check':'plus')}</button>`}).join('')}</div>`+(ai?group(...[12,13].filter(i=>data.apps.has(integrations[i][0])).map(i=>act('agent:'+i,'Ask via '+integrations[i][0],'primary','audio-lines')),act('agent','Built-in assistant')):''));
}
function openAgent(source){
 const agent=integrations[source]?.[0]||'Gravity OS';
 const next=data.leads.find(l=>l.saved&&l.step<4),due=data.leads.filter(l=>l.step===4),project=data.leads.find(l=>l.progress<100&&l.step>=4);
 const topics=[
 ['Sales','Who needs a follow-up?',next?next.name+' is at the “'+phases[next.step]+'” stage. I can schedule a follow-up task.':'All sample deals are signed.',next?'Follow up with '+next.name:'',next],
 ['Finance','What do clients owe us?',due.length?money(due.reduce((s,l)=>s+l.value,0))+' outstanding. I can flag '+due[0].name+' for a payment check.':'All sample invoices are paid.',due.length?'Review payment from '+due[0].name:'',due[0]],
 ['Operations','How are projects going?',project?project.name+' is '+project.progress+'% complete. I can ask Jamie to check the next milestone.':'All sample projects are complete.',project?'Jamie · Review '+project.name+' milestone':'',project],
 ['Meetings','What’s on the calendar?',data.leads.filter(l=>l.slot).map(l=>l.name+' on '+l.slot).join('. ')+'. I can prepare an agenda task.','Prepare client meeting agendas']
 ];
 show(`<div class="orb"></div><h2 id="dialogTitle" class="agentTitle">Ask ${agent}</h2><small style="text-align:center">${source!=null?'Simulated MCP connection':'Simulated call transcript'} · Sample data</small><div class="switch">${topics.map(q=>'<button>'+q[0]+'</button>').join('')}</div><div id="response" aria-live="polite"></div><small>Choose a question. No live accounts or microphone are used.</small>`);
 $('#content .orb').innerHTML=$('.orbwrap .orb').innerHTML||sphere();
 function question(i){
 const [team,ask,reply,title,record]=topics[i],done=data.approvals.has(title);
 $$('#content .switch button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
 $('#response').innerHTML=`<b>${ask}</b><p>${icon('audio-lines')}${done?'Added to team tasks · '+title:reply}</p>${title?done?act('jump:6:1','View task','primary'):`<button class="btn blue" id="approve">Approve task</button>`:''}`;
 if($('#approve'))$('#approve').onclick=()=>{
 data.approvals.add(title);data.tasks.unshift({title,team,done:false,id:data.leads.indexOf(record)});data.activity=agent+' · '+title;render();question(i);
 };
 }
 $$('#content .switch button').forEach((b,i)=>b.onclick=()=>question(i));question(({5:1,6:2,4:3})[area]||0);
}
$('#ask').onclick=$('#tryagent').onclick=()=>openAgent();
function signal(i){
 $$('#signalType button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 const l=data.leads[i?7:6];
 $('#signalText').innerHTML=`<h3>${i?'A company starts hiring.':'A buyer requests a demo.'}</h3><p>${i?'Your ideal customer is expanding its sales team. Gravity AI finds the right person and starts a conversation about their hiring plans.':'A prospect asks about pricing. Gravity AI checks the fit, replies to their question and offers times that work for your team.'}</p>${act('signals:'+i,'Try lead finder','primary','radar')}`;
 $('#signalFlow').innerHTML=row(l.name+' · '+l.role,l.signal,'','radar')+row('AI sales rep',i?'“Hi Leo, how are you planning to onboard the six new reps?”':'“Hi Eva, shall we walk through pricing for your team on a short call?”','','messages-square')+row('Qualified meeting','Booked on your calendar · '+(i?'Friday, 11 AM':'Tuesday, 10 AM'),badge('Example','green'),'calendar-check');
 enter($('#signalFlow'));
}
$$('#signalType button').forEach((b,i)=>b.onclick=()=>signal(i));

const actions={
 go,jump,deal:openDeal,advance,tool:detailTool,talk:contact,agent:openAgent,
 signals:i=>{data.filter=i+1;jump(1,1)},
 task:i=>{const t=data.tasks[i];t.done=!t.done;render();$$('.todo')[i]?.focus({preventScroll:true})},
 filter:i=>{data.filter=i;render()},
 add:i=>{data.leads[i].saved=true;update(i,'Added to the CRM.');render();openDeal(i)},
 auto:i=>{const l=data.leads[i];l.reminder=!l.reminder;update(i,l.reminder?'Automatic reminders resumed.':'Automatic reminders paused.');render();if(modal.open)openDeal(i)},
 toggle:()=>{const c=data.channels[tab];c.active=!c.active;render()},
 editSeq:sequence,enrol,newCampaign,switchCampaign,simulate,
 read:i=>{data.thread=i;render()},draft:()=>{const m=data.threads[data.thread];m.typed=m.draft;$('#reply textarea').value=m.draft;$('#reply textarea').focus()},
 compose:()=>compose(),message:i=>compose(i),follow:i=>compose(i,true),
 slot:(d,t)=>book(-1,dayNames[d]+' · '+timeSlots[t]),
 event:i=>show(`<h2 id="dialogTitle">${['Sales review','Atlas kickoff','Team check-in','Weekly review'][i]}</h2><p>${['Monday, 10 AM','Tuesday, 2 PM','Thursday, 11 AM','Friday, 3 PM'][i]} · 30 minutes</p>${act('jump:6:1','View team tasks','primary')}`),
 bookReply:i=>book(i),book:()=>book(),rec:i=>{data.record=i;render()},expense,newTask:taskForm,
 client:i=>{data.client=i;render()},portal:i=>{data.client=i;jump(7)},
 project:i=>{const l=data.leads[i];if(l.progress===100){data.client=i;return go(7)}l.progress+=25;update(i,'Project is '+l.progress+'% complete.');render();notify('Client dashboard updated')},
 app:i=>{const name=integrations[i][0];if(data.apps.has(name))data.apps.delete(name);else data.apps.add(name);render();notify(name+(data.apps.has(name)?' connected':' disconnected')+' · Demo only')}
};
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-do]');if(!button)return;
 e.preventDefault();
 if(!button.dataset.do)return;const [action,...args]=button.dataset.do.split(':');
 actions[action](...args.map(Number));
});
$('#view').addEventListener('input',e=>{
 if(e.target.id==='prospects'){
 const q=e.target.value.toLowerCase().trim();
 const results=$$('#view .entry');
 results.forEach(el=>el.hidden=!$('.pair',el).textContent.toLowerCase().includes(q));
 $('#emptySearch').hidden=results.some(el=>!el.hidden);
 }
 if(e.target.closest('#reply'))data.threads[data.thread].typed=e.target.value});
$('#view').addEventListener('submit',e=>{
 if(e.target.id!=='reply')return;e.preventDefault();
 const m=data.threads[data.thread],v=$('#reply textarea').value.trim();
 if(!v){notify('Enter a message first');return;}
 m.sent=m.sent?m.sent+' · '+v:v;m.typed='';update(m.id,'Replied via '+m.channel+'.');render();notify('Reply saved in the demo inbox');
});
signal(0);render();

const stockRows=[['Drive motors','Pune',48,120],['Control boards','Chennai',72,200],['Sensor kits','Noida',84,160],['Steel housings','Pune',96,180]];
function inventory(){
 const waiting=data.orders.filter(n=>n===1).length,received=data.orders.filter(n=>n===2).length;
 const rows=stockRows.map(([name,site,count,qty],i)=>{
  const stage=data.orders[i];
  if(tab&&!stage)return '';
  const desc=tab?'PO-'+(4812+i)+' · '+site+' · '+qty+' units':site+' · '+(count+(stage===2?qty:0))+' on hand';
  return row(name,desc,stage===2?badge('Received','good'):stage?tab?act('order:'+i,'Receive stock','primary'):act('go:9:1','View order'):act('order:'+i,'Order '+qty,'primary'),'layers')
 }).join('');
 return totals([['Below minimum',4-received],['On order',waiting],['Received',received]])+panel(tab?'Purchase orders':'Reorder queue',rows||note('Approve a replenishment order in Stock levels to see it here.'),act('go:9:'+Number(!tab),tab?'Stock levels':'Orders'))+note('Demo · Receiving a purchase order updates the warehouse count.')+group(act('go:6:3','View production','plain','workflow'))
}
actions.order=i=>{if(data.orders[i]>=2)return;data.orders[i]++;render();notify(data.orders[i]===1?'Demo order created':'Warehouse count updated')};
const applicants=[['Aisha Shah','Plant manager','Pune',2],['Sam Lee','Account director','Mumbai',3],['Maya Rao','Finance lead','Bengaluru',1],['Neil Patel','Quality engineer','Chennai',4]];
function hiring(){
 const next=['Shortlist','Interview','Make offer','Mark hired'],status=['Applied','Shortlisted','Interviewed','Offer sent','Hired'];
 return totals([['Open positions',10-data.applicants.filter(s=>s===4).length],['Offers out',data.applicants.filter(s=>s===3).length],['Hired',data.applicants.filter(s=>s===4).length]])+panel(tab?'Approved headcount':'Candidate shortlist',applicants.map(([name,role,city,vacancies],i)=>{
 const step=data.applicants[i];
 return tab?row(role,city+' · '+(vacancies-Number(step===4))+' open',act('candidate:'+i,name),'briefcase-business'):row(name,role+' · '+status[step],step<4?act('advanceHire:'+i,next[step],'primary'):badge('Hired','good'),'contact-round')
 }).join(''))+note('Demo · When a candidate accepts, the open position count updates.')
}
actions.candidate=i=>{show('<h2 id="dialogTitle">'+applicants[i][0]+'</h2>'+row(applicants[i][1],applicants[i][2])+act('jump:10:0','Review candidates','primary'))};
actions.advanceHire=i=>{if(data.applicants[i]>=4)return;data.applicants[i]++;render();notify(['','Shortlisted','Interview recorded','Demo offer prepared','Hiring dashboard updated'][data.applicants[i]])};

function production(){
 const milestones=['Assembly','Quality check','Dispatch','Delivered'];
 const jobs=[['WO-4852','Pune','Today'],['WO-4863','Chennai','Tomorrow'],['WO-4890','Surat','Friday']];
 const blocked=data.jobs[0]===0&&data.orders[0]!==2;
 return totals([['Open orders',data.jobs.filter(s=>s<3).length],['Blocked',Number(blocked)],['Delivered',data.jobs.filter(s=>s===3).length]])+panel('Production schedule',jobs.map(([id,city,due],i)=>{
  const n=data.jobs[i],hold=i===0&&blocked;
  const state=hold?'Waiting for drive motors':milestones[n]+(n===3?'':' · '+due);
  const button=hold?act('go:9:'+Number(data.orders[0]===1),'Check stock','primary'):n<3?act('workOrder:'+i,['Finish assembly','Pass check','Mark delivered'][n],'primary'):badge('Complete','good');
  return row(id+' · '+city,state,button,'workflow')
 }).join(''))+note(blocked?'Pune needs 120 more drive motors. Order and receive them in Inventory to release assembly.':'Warehouse stock is available for all open work orders.')
}
actions.workOrder=i=>{
 if(data.jobs[i]===3||(!i&&!data.jobs[i]&&data.orders[0]!==2))return;
 data.jobs[i]++;render();notify('Production schedule updated')
};

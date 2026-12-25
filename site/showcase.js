'use strict';
const plates=[
 ['Overview','chroniq-os-dashboard','See tasks, meetings and your pipeline at a glance.',0,0],
 ['Pipeline','sales-pipeline','Move deals from first contact to signature.',1,0],
 ['Inbox','unified-inbox','Review AI drafts and reply from your business inbox.',3,0],
 ['Calendar','calendar-meeting','Book meetings and turn notes into follow-ups.',4,0],
 ['Analytics','business-analytics','See where prospects drop out of your pipeline.',0,1],
 ['Gravity AI','gravity-campaigns','Track replies and qualified meetings.',2,0],
 ['Gravity OS','gravity-os-flagship','Manage your entire company from a single dashboard.',1,0],
 ['Chroniq Assistant','chroniq-assistant','Ask about your business on a call.',0,0],
 ['Overview','team-overview','See revenue, orders and delivery risks across every region.',0,0],
 ['Sales','team-sales','Track large deals, forecast revenue and assign follow-ups.',1,0],
 ['Marketing','team-marketing','See which campaigns turn leads into qualified meetings.',2,0],
 ['Finance','team-finance','Check cash flow, overdue invoices and upcoming payments.',5,0],
 ['Inventory','team-inventory','Spot stock shortages and approve orders across warehouses.',9,0],
 ['Hiring','team-hiring','Follow candidates from first interview to accepted offer.',10,0],
 ['Operations','team-operations','Track production, delivery dates and delays across sites.',6,3]
];
const illustration=(i,original=false)=>`<img width="1536" height="1024" loading="lazy" decoding="async" alt="${plates[i][0]} dashboard" src="assets/screens/${plates[i][1]}.${original?'webp':'svg'}">`;
function placeShot(b,i){
 b.dataset.shot=i;
 b.innerHTML=illustration(i)+'<span class="expand">'+icon('maximize-2')+'</span>';
 b.onclick=()=>enlarge(i)
}
function enlarge(i,source){
 let raw=false,scale=1;
 const details=$('#info'+i);
 if(details){
  show(details.innerHTML,'screen productView');
  $('.zoomBox').innerHTML=illustration(i);
  $('.zoomBox img').loading='eager';
 }else show(`<h2 id="dialogTitle">${plates[i][0]}</h2><div class="lightControls">${(i<8?act('','Original screenshot','raw'):'')+act('','Zoom in','magnify')+act('','Open demo','primary launch')}</div><div class="zoomBox">${illustration(i)}</div>`,'screen');
 animatePreview(i,source);
 const box=$('.zoomBox');
 function size(){
 $('img',box).style.width=scale===1?'100%':Math.max(box.clientWidth*1.6,1280)+'px';
 $('.magnify').textContent=scale===1?'Zoom in':'Fit screen';
 box.scrollLeft=0;box.scrollTop=0
 }
 $('.magnify').onclick=()=>{scale=scale===1?2:1;size()};
 if(i<8)$('.raw').onclick=()=>{raw=!raw;box.innerHTML=illustration(i,raw);$('.raw').textContent=raw?'Scalable view':'Original screenshot';size()};
 $('.launch').onclick=()=>dismissPopup(()=>i===7?openAgent():openWorkspace(source||document.querySelector('[data-shot="'+i+'"]'),i===6?0:plates[i][3],plates[i][4]));
 let start;
 box.onpointerdown=e=>{if(e.pointerType==='mouse'&&scale>1){start=[e.clientX+box.scrollLeft,e.clientY+box.scrollTop];box.setPointerCapture(e.pointerId);e.preventDefault()}};
 box.onpointermove=e=>{if(start){box.scrollLeft=start[0]-e.clientX;box.scrollTop=start[1]-e.clientY}};
 box.onlostpointercapture=()=>start=null;
}
$$('a[data-product]').forEach(link=>link.addEventListener('click',e=>{
 if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 const trigger=link.closest('header')?($('#menu').getClientRects().length?$('#menu'):$('#openPlatform')):link;
 toggleMenu(false);toggleProducts(false);
 trigger.focus({preventScroll:true});
 enlarge(Number(link.dataset.product),trigger)
}));
$$('button.productShot:not(#example)').forEach(b=>placeShot(b,+b.dataset.shot));
// USD list prices, 24 Dec 2026. Rate per month, seats (0 = one workspace), sample selection, plan, source.
const pricing=[
 [31.10,25,false,'Standard · renewal','www.odoo.com/pricing?currency=USD'],
 [40,10,false,'Enterprise','www.zoho.com/crm/zohocrm-pricing-enterprise.html'],
 [378/12,0,false,'TSS Gold · 1-year renewal','tallysolutions.com/us/customer-hub/'],
 [90,3,true,'Sales Hub Professional','www.hubspot.com/pricing/sales'],
 [79,2,true,'Professional','www.apollo.io/pricing'],
 [167,0,false,'Launch','www.clay.com/pricing'],
 [77.6,0,true,'Outreach Hypergrowth','instantly.ai/pricing'],
 [119,0,true,'Pro · 5 users','www.wati.io/en/pricing/'],
 [299,0,false,'Build · platform fee','www.bland.ai/pricing'],
 [16,3,true,'Teams','calendly.com/pricing'],
 [19,3,true,'Business','fireflies.ai/pricing'],
 [5,1,false,'Premium','www.ilovepdf.com/pricing'],
 [25,2,true,'eSignature Standard','ecom.docusign.com/en-us/plans-and-pricing/esignature'],
 [10.99,5,true,'Starter','asana.com/pricing'],
 [140,0,false,'Online Plus','quickbooks.intuit.com/products/'],
 [20,5,false,'Business','openai.com/business/pricing/'],
 [20,5,false,'Team Standard','claude.com/pricing'],
 [14,5,false,'Workspace Business Standard','workspace.google.com/pricing']
];
const subscription=pricing.map(([rate,seats,chosen,plan,url])=>({rate,seats,chosen,plan,url,cost:Math.round(rate*(seats||1)*1200)}));
const dollars=cents=>money(cents/100);
let fees=[0,0],entered=false;
const strip=toolsList.map(t=>`<span>${logo(t)}${t[0]}</span>`).join('');
$('#movingLogos').innerHTML=`<div class="marquee" aria-hidden="true"><div>${strip}</div><div>${strip}</div></div><button aria-label="Pause logo animation">${icon('pause')}</button>`;
$('#movingLogos button').onclick=e=>{
 const paused=$('.marquee').classList.toggle('paused');
 e.currentTarget.innerHTML=icon(paused?'play':'pause');e.currentTarget.setAttribute('aria-label',(paused?'Resume':'Pause')+' logo animation')
};
$('#savings').innerHTML=`<div class="bill">
 <div><span>Selected subscriptions</span><del id="gross"></del><small id="billCount"></small></div>
 <div><span>After switching</span><strong>$0</strong><small>For cancelled tools</small></div>
 <div><span id="savingLabel">Potential annual savings</span><strong id="net"></strong><button id="costs">Add setup &amp; running costs</button></div>
 </div><div class="assumptions"><span id="caveat"></span><button id="adjust">Edit costs &amp; seats</button></div>`;
function updateBill(){
 const active=subscription.filter(p=>p.chosen),gross=active.reduce((a,b)=>a+b.cost,0),net=gross-fees[0]-fees[1];
 $('#gross').textContent=dollars(gross);$('#net').textContent=dollars(Math.abs(net));$('#net').classList.toggle('negative',net<0);
 $('#billCount').textContent=active.length+(active.length===1?' tool':' tools')+' · USD / year';
 $('#savingLabel').textContent=net<0?'Extra first-year cost':entered?'Estimated first-year savings':'Potential annual savings';
 $('#costs').textContent=entered?'Edit setup & running costs':'Add setup & running costs';
 $('#caveat').textContent=entered?'Includes '+dollars(fees[0])+' setup and '+dollars(fees[1])+' yearly running costs.':'USD estimate. Gravity OS setup, usage and support are separate.';
}
$('#costs').onclick=()=>{
 form('Your Gravity OS costs',note('Use your quote. Include API, calling, email, support and any other new service costs.')+['One-time setup (USD)','Annual running costs (USD)'].map((k,i)=>`<label>${k}<input name="f${i}" value="${fees[i]/100}" type="number" inputmode="decimal" min="0" max="99999999" step="0.01" required></label>`).join(''),'Calculate first year',v=>{fees=[v.f0,v.f1].map(n=>Math.round(+n*100));entered=true;updateBill()});
};
function editPrices(){
 show(`<h2 id="dialogTitle">Annual subscriptions</h2><p>Enter the yearly amount you pay. Changing seats restores the plan’s list rate. Select only tools you’ll cancel.</p><form id="priceForm">
 <div class="editRow"><b>Plan</b><b>Seats</b><b>USD / year</b></div>${subscription.map((p,i)=>`<div class="editRow">
 <div><label><input type="checkbox" name="on${i}" ${p.chosen?'checked':''}> ${toolsList[i][0]}</label><a href="https://${p.url}" target="_blank" rel="noopener">${p.plan}</a><small>${money(p.rate)}/mo${p.seats?' per seat':''}</small></div>
 ${p.seats?`<input type="number" inputmode="numeric" required aria-label="${toolsList[i][0]} seats" min="1" max="5000" name="qty${i}" data-seats="${i}" value="${p.seats}">`:'<span>Plan</span>'}
 <input name="amt${i}" required aria-label="${toolsList[i][0]} yearly cost" inputmode="decimal" type="number" min="0" step="0.01" max="99999999" value="${p.cost/100}"></div>`).join('')}
 <small>US list rates × 12, checked 24 Dec 2026. Annual billing where available. Taxes, discounts, minimums, onboarding and usage may change your bill. Keep subscriptions you still need for email hosting, AI access or bookkeeping.</small>
 <div class="priceSubmit"><button class="btn blue" type="submit">Apply costs</button><button id="resetPrices" type="button">Reset example</button></div></form>`,'editor');
 const f=$('#priceForm');
 $$('[data-seats]').forEach(el=>el.oninput=()=>{const i=+el.dataset.seats;if(el.validity.valid)f.elements['amt'+i].value=(el.value*pricing[i][0]*12).toFixed(2)});
 $('#resetPrices').onclick=()=>{pricing.forEach(([r,q,c],i)=>{if(q)f.elements['qty'+i].value=q;f.elements['amt'+i].value=(r*(q||1)*12).toFixed(2);f.elements['on'+i].checked=c})};
 f.onsubmit=e=>{e.preventDefault();subscription.forEach((p,i)=>{p.cost=Math.round(f.elements['amt'+i].value*100);p.chosen=f.elements['on'+i].checked;p.seats=Number(f.elements['qty'+i]?.value||0)});modal.close();showStack();updateBill()};
}
$('#adjust').onclick=editPrices;

const connectedRates=['Workspace · $168/seat','Pro · $87/seat','In Workspace','Usage-based','Essentials · $48/seat','In Workspace','Pro · $169.92/seat','In Workspace','In Workspace','Plus · $120/seat','Plus · $1,680','Sales Pro · $1,080/seat','Business · $240/seat','Team · $240/seat'];
function showStack(mode=0){
 $$('#stackTabs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===mode));
 const list=mode?integrations:toolsList;
 $('#stackBody').innerHTML=`<div class="priceList">${list.map((item,i)=>{
 const p=subscription[i];
 return `<div class="sub ${mode?'connected':''}">${mode?'':`<input type="checkbox" aria-label="Include ${item[0]} in annual savings" data-sub="${i}" ${p.chosen?'checked':''}>`}<button data-do="tool:${i}:${mode}">${logo(item)}${textpair(item[0],mode?connectedRates[i]:item[2])}${mode?'':`<span>${dollars(p.cost)}</span>`}</button></div>`}).join('')}</div>
 <button id="moreTools">Show all ${list.length} tools</button>
 <div class="tip">${mode?'Annual USD examples for connected tools. Keeping a subscription adds no savings.':'Select subscriptions you can cancel. Tap a logo for the workflow.'}</div>`;
 $$('[data-sub]').forEach(el=>el.onchange=()=>{subscription[+el.dataset.sub].chosen=el.checked;updateBill()});
 $('#moreTools').onclick=e=>{const more=$('.priceList').classList.toggle('more');e.target.textContent=more?'Show fewer':'Show all '+list.length+' tools';if(!more)$('#tools').scrollIntoView()};
 enter($('#stackBody'));
}
$$('#stackTabs button').forEach((b,i)=>b.onclick=()=>showStack(i));
showStack();updateBill();

// Demo chrome and department navigation
const navItems=[
 ['Demo workspace'],['Overview','layout-dashboard',0],['Inbox','mail',3],['Tasks','square-check',6,1],['Contacts','users',1,2],['Calendar','calendar-days',4],['Recordings','video',4,1],
 ['AI & Growth'],['Sales pipeline','columns-3',1],['Find leads','radar',1,1],['Follow-ups','send',1,3],['Marketing','megaphone',2],['Analytics','chart-column',0,1],
 ['Company'],['Finance','wallet',5],['Inventory','layers',9],['Hiring','briefcase-business',10],['Operations','workflow',6],['Clients','users',7],['Integrations','plug',8]
];
const rail=$('.sideNav'),shell=$('.shell');
rail.innerHTML=navItems.map(([label,ico,a,t=0])=>ico?`<button data-do="go:${a}:${t}" aria-label="${label}" title="${label}">${icon(ico)}<span>${label}</span></button>`:`<small>${label}</small>`).join('');
const shortcuts=[['Overview',0,0],['Sales',1,0],['Finance',5,0],['Operations',6,0]];
$('.crumbs').insertAdjacentHTML('afterend',`<div class="shortcuts">${shortcuts.map(([s,a,t])=>act('go:'+a+':'+t,s)).join('')+act('sections','More','','ellipsis')}</div>`);
$('#fold').onclick=()=>{const folded=shell.classList.toggle('folded');$('#fold').setAttribute('aria-label',folded?'Expand sidebar':'Collapse sidebar')};
function setTheme(v){
 shell.classList.toggle('day',v==='light'||(v==='auto'&&matchMedia('(prefers-color-scheme:light)').matches));
 $$('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===v))
}
$$('[data-theme]').forEach(b=>b.onclick=()=>setTheme(b.dataset.theme));
function sections(){
 show('<h2 id="dialogTitle">Demo workspace</h2><div class="sectionGrid">'+navItems.filter(x=>x.length>1).map(([label,ico,a,t=0])=>act('jump:'+a+':'+t,label,'',ico)).join('')+'</div>');
}
actions.sections=sections;$('#drawer').onclick=sections;
$('.profile').onclick=()=>{
 show('<h2 id="dialogTitle">Workspace settings</h2>'+row('Jamie Davis','Company owner · Sample workspace')+group(...['Light','Auto','Dark'].map((s,i)=>act('mode:'+i,s)))+act('jump:8','Manage integrations','primary','plug'))
};
actions.mode=i=>{setTheme(['light','auto','dark'][i]);modal.close()};
$('#alerts').onclick=()=>show('<h2 id="dialogTitle">Recent activity</h2>'+note(esc(data.activity))+data.leads.filter(l=>l.saved).map((l,i)=>row(l.name,esc(l.log[0]),act('deal:'+data.leads.indexOf(l),'Open'))).join(''));
function searchAll(){
 show('<h2 id="dialogTitle">Search workspace</h2><input id="searchAll" aria-label="Search contacts and sections" type="search" placeholder="Try Atlas or Calendar"><div id="matches"></div>');
 const field=$('#searchAll');field.focus();
 field.oninput=()=>{
 const q=field.value.toLowerCase().trim(),items=navItems.filter(x=>x.length>1).map(([label,ico,a,t=0])=>[label,'jump:'+a+':'+t,ico]).concat(data.leads.map((l,i)=>[l.name+' · '+l.person,'deal:'+i,'contact']));
 $('#matches').innerHTML=items.filter(x=>x[0].toLowerCase().includes(q)).map(([s,k,ico])=>act(k,s,'',ico)).join('')||note('No matching records.');
 };field.oninput();
}
$('#finder').onclick=searchAll;
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!modal.open){e.preventDefault();searchAll()}});
function pipelineFilters(){
 const sums=[0,0,0];data.leads.filter(l=>l.saved).forEach(l=>{if(l.step<4)sums[0]+=l.value;if([2,3].includes(l.step))sums[1]+=l.value;if(l.step>=4)sums[2]+=l.value});
 return `<div class="filters"><input type="search" placeholder="Search opportunities…" aria-label="Search opportunities" id="queryDeal"><select id="stageFilter" aria-label="Filter by stage"><option>All stages</option><option>Interested</option><option>Meeting booked</option><option>Proposal sent</option><option>Closed won</option></select><select id="sourceFilter" aria-label="Lead source"><option>All sources</option><option>Inbound</option><option>Outbound</option></select></div>
 <div class="pipeSum">${['Open pipeline','Proposal sent','Closed won'].map((s,i)=>`<span>${s} <b>${money(sums[i])}</b></span>`).join('')}</div>`
}
function filterSales(){
 const stage=$('#stageFilter').selectedIndex,source=$('#sourceFilter'),q=$('#queryDeal').value.toLowerCase().trim();let count=0;
 $$('.lane').forEach((col,j)=>{
 col.hidden=stage!==0&&stage!==j+1;
 const cards=$$('button',col);let n=0;
 cards.forEach(b=>{const l=data.leads[+b.dataset.do.split(':')[1]];b.hidden=(source.selectedIndex&&l.source!==source.value)||!b.textContent.toLowerCase().includes(q);if(!b.hidden)n++});
 $('small',col).textContent=n;if(!col.hidden)count+=n
 });
 $('.board').classList.toggle('single',!!stage);
 $('#dealCount').textContent=count+(count===1?' opportunity':' opportunities')
}
function newOpportunity(){
 form('New opportunity',field('Company','name')+field('Contact name','person')+field('Deal value in USD','amount','','number')+listField('Source','source',[['Inbound','Inbound'],['Outbound','Outbound']]),'Add opportunity',v=>{
 const i=data.leads.push({name:esc(v.name),person:esc(v.person),step:0,signal:'Added to pipeline',channel:'Email',source:v.source,value:+v.amount,slot:'',role:'Decision maker',saved:true,progress:0,reminder:true,log:['New opportunity added']})-1;
 update(i,'Added to the pipeline.');go(1);notify('Opportunity added')
 })
}
actions.newOpportunity=newOpportunity;
const timeSlots=['9 AM','10 AM','11 AM','12 PM','1 PM','2 PM','3 PM','4 PM','5 PM'];
const teamEvents=[
 ['Mon · 10 AM','Team sync','Agree on this week’s priorities and assign open tasks.'],
 ['Mon · 2 PM','Product review','Review product feedback and pick the changes to test.'],
 ['Tue · 11 AM','Project update','Reviewed project progress, next milestones and the team needed for the next phase.'],
 ['Tue · 3 PM','Planning session','Confirm scope, timing and owners for the next milestone.'],
 ['Wed · 4 PM','Stakeholder sync','Share changes to the delivery schedule and confirm availability.'],
 ['Thu · 10 AM','Roadmap review','Review the rollout plan and confirm the delivery date.'],
 ['Thu · 2 PM','Design check-in','Check the new layouts with the design team.'],
 ['Fri · 11 AM','Weekly wrap','Review wins, open decisions and next week’s deadlines.'],
 ['Fri · 3 PM','Next steps','Assign the handoff and share a short recap.']
];
function weekView(){
 const day=data.selectedDay;
 const events=teamEvents.concat(data.leads.filter(l=>l.slot).map(l=>[l.slot,l.name,'Discuss project needs with '+l.person+'.',data.leads.indexOf(l)]));
 const chosen=events[data.event??2]||events[2],index=events.indexOf(chosen);
 const reminders=['Confirm scope for next milestone','Share updated project plan','Schedule a follow-up'];
 const slots=timeSlots.map((t,j)=>`<small>${t}</small>`+dayNames.map((d,i)=>{
 const e=events.find(a=>a[0]===d+' · '+t),n=events.indexOf(e);
 return `<button class="slot d${i} ${i===day?'current':''} ${e?'booked':''} ${n===index?'focused':''}" aria-label="${d} ${t} ${e?e[1]:'Book meeting'}" data-do="${e?'selectEvent:'+n+':'+i:'slot:'+i+':'+j}">${e?'<small>'+t+'</small>'+e[1]:''}</button>`
 }).join('')).join('');
 return `<div class="diary"><div class="schedule"><div class="scheduleTitle">${icon('calendar-days')} Mar 10 – 14 <span>Week view</span></div><div class="daySelect">${dayNames.map((d,i)=>act('day:'+i,d+' '+(i+10),i===day?'active':'')).join('')}</div><div class="times"><div></div>${dayNames.map((d,i)=>'<b class="d'+i+' '+(i===day?'current':'')+'">'+d+', Mar '+(10+i)+'</b>').join('')}${slots}</div></div>
 <div class="summaryCard"><h3>${icon('sparkles')} Meeting summary</h3><div class="recap">${textpair(chosen[1],chosen[0])}${note(chosen[2])}</div><h3>${icon('square-check')} Next steps</h3>
 ${reminders.map((r,i)=>`<label><input type="checkbox" data-remind="${index}-${i}" ${data.checks?.[index+'-'+i]?'checked':''}>${r}</label>`).join('')}
 <h3>${icon('mail')} Draft follow-up</h3><div class="recap">Thanks for joining. I’ll share the updated plan and confirm our next steps.</div>
 ${act('recap:'+index,'Draft follow-up','primary','square-pen')}${chosen[3]!=null?act('deal:'+chosen[3],'View deal','plain'):''}</div></div>`;
}
actions.day=i=>{data.selectedDay=i;const n=teamEvents.findIndex(e=>e[0].startsWith(dayNames[i]));data.event=n===-1?teamEvents.length:n;render()};
actions.selectEvent=(i,d)=>{data.event=i;data.selectedDay=d;render();if(innerWidth<740)$('.summaryCard').scrollIntoView({block:'nearest'})};
actions.recap=i=>{
 const lead=data.leads.filter(l=>l.slot)[i-teamEvents.length];
 const subject=teamEvents[i]?.[1]||lead.name;
 form('Draft follow-up',field('To','to',lead?.person||'Project team')+field('Subject','subject',subject+' · Next steps')+`<label>Message<textarea name="body" required>Thanks for joining. I’ll share the updated plan and confirm our next steps.</textarea></label>`,'Save draft',v=>{data.draft=v;notify('Follow-up draft saved');render()})
};
function analytics(){
 const figures=[[480000,137,28],[426000,125,24],[1280000,359,29]][period];
 return totals([['Pipeline value',money(figures[0])],['Active opportunities',figures[1]],['Win rate',figures[2]+'%']])+duo(panel('Pipeline trend',trend()),panel('Acquisition funnel',['Outreach sent','Engaged','Qualified','Proposal sent','Closed won'].map((s,i)=>{const k=Math.round([3000,1200,420,180,54][i]*figures[1]/137);return `<div class="funnel">${s}<i style="width:${[100,42,16,8,4][i]}%"></i><b>${k.toLocaleString('en-US')}</b></div>`}).join('')))+panel('Next actions',taskList(),act('go:6:1','All tasks','plain'))
}
function overviewPlate(){
 const [rev,cost,projects,deals]=report();
 const short=(title,n,d,sym,k,p)=>`<button class="box pulse" data-do="${k}"><h3>${icon(sym)} ${title}</h3><strong>${n}</strong><span>${d}</span><progress aria-label="${title}" value="${p}" max="100"></progress></button>`;
 return `<div class="workQueue">${taskList(false,2)}${act('go:6:1','All tasks','plain')}</div>
 <div class="ovGrid"><button class="box revenue" data-do="go:5:2"><div class="graphbar"><h3>${icon('chart-spline')} Revenue</h3><b>${money(rev)}</b></div>${trend()}</button>
 ${short('Active pipeline',deals,'Open deals','layers','go:1',Math.min(100,deals*2))}
 ${short('Projects',projects,'In progress','folder-kanban','go:6',Math.min(100,projects*3))}
 </div>`+duo(panel('Sales insights',row('Buying signals','Find people ready to talk.',act('go:1:1','View','plain'),'radar')+row('Follow-ups','Review scheduled messages.',act('go:1:3','View','plain'),'send')),panel('Meeting recordings',row('Northbridge','Discovery call · 24 min',act('recording:0','Notes','plain'),'video')+row('Atlas','Project review · 18 min',act('recording:1','Notes','plain'),'video')))+row('Latest update',esc(data.activity),act('deal:0','Explore deal'),'activity')
}
actions.recording=i=>{data.record=i;go(4,1)};
function polish(){
 const active=navItems.find(n=>n[2]===area&&n[3]===tab)||navItems.find(n=>n[2]===area&&!n[3]);
 const title=area===0&&tab===1?'Analytics':area===4&&tab===1?'Meeting recordings':active[0];
 shell.dataset.area=area;
 $('#viewTitle').textContent=title;$('#trail').textContent=title;$('#workspaceHome').title='Company overview';
 $$('.sideNav button').forEach(b=>b.setAttribute('aria-pressed',b.title===active[0]));
 $$('.shortcuts button').forEach((b,i)=>b.classList.toggle('active',i<4&&shortcuts[i][1]===area));
 $('#quickAction')?.remove();
 let plus=area===1&&tab===0?['newOpportunity','New opportunity']:area===4&&!tab?['book','New meeting']:null;
 if(plus)$('#ask').insertAdjacentHTML('beforebegin',`<button id="quickAction" data-do="${plus[0]}">${icon('plus')} ${plus[1]}</button>`);
 if(area===0)$('#tabs').innerHTML='';
 if($('#queryDeal')){
 $('#viewTitle').insertAdjacentHTML('beforeend',' <small id="dealCount"></small>');
 for(const s of ['#queryDeal','#stageFilter','#sourceFilter'])$(s).oninput=filterSales;filterSales()
 }
 $$('[data-remind]').forEach(c=>c.onchange=()=>{data.checks??={};data.checks[c.dataset.remind]=c.checked});
 if(area===4&&tab===0&&data.draft)$('.summaryCard').insertAdjacentHTML('beforeend',act('reviewDraft','Review saved draft','plain'));
}
actions.reviewDraft=()=>{const d=data.draft;show('<h2 id="dialogTitle">Saved draft</h2>'+row(esc(d.subject),esc(d.to))+note(esc(d.body)))};
areas[0][3]=['Overview','Analytics'];
areas[4][3]=['Calendar','Meeting intelligence'];
data.selectedDay=1;render();


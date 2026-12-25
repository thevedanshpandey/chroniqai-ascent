// Run node search.cjs after editing this content or changing SITE_ORIGIN.
const fs=require('node:fs');
const origin=new URL(process.env.SITE_ORIGIN||'https://chroniqai.com').origin;
const js=fs.readFileSync('dist/enterprise.js','utf8');
const district=new Function(js.slice(js.indexOf('function district(kind)'),js.indexOf("$('#industriesList').innerHTML"))+';return district')();
const sectors=new Function(js.slice(js.indexOf('const sectors='),js.indexOf('function district(kind)'))+';return sectors')();
const entries=[
 ['real-estate','Real estate CRM for site visits and bookings','sales',
 'Which site visits turned into reservations?',
 'Match each enquiry to a project, budget and preferred location. When the same buyer calls twice, the assigned agent can see the earlier conversation.',
 'During a visit, record the buyer’s shortlisted units and any objections. Put a time limit on a hold so other agents know when a unit becomes available.',
 'Once a buyer pays a deposit, finance gets a payment schedule and the agent sees the next instalment due.',
 'Visit-to-booking rate','Divide confirmed bookings by completed visits for the same group of buyers. Compare projects separately so a busy launch doesn’t hide a weak conversion rate.'],
 ['retail','Retail CRM and inventory dashboard','inventory',
 'Should you reorder or transfer stock?',
 'Compare sales by branch, size and colour. Subtract items already reserved for collection before showing what a store can sell.',
 'If another store has spare units, request a transfer. Keep the units in transit until the receiving team checks them in.',
 'Alert the salesperson when the item arrives. They can contact the waiting customer and record whether the sale went through.',
 'Days of stock left','Divide sellable units by average daily sales. If a store has six days left and the supplier takes ten days, check nearby branches first.'],
 ['manufacturing','Manufacturing dashboard for production and inventory','operations',
 'Which orders will a parts shortage delay?',
 'Turn a confirmed order into a production requirement with a delivery date. Compare the materials needed with stock already allocated to other jobs.',
 'Show purchasing the shortfall and the first affected production shift. A planner can move a job or request a faster delivery.',
 'After quality checks, record accepted quantities and share the revised dispatch date with the sales team.',
 'On-time completion','Compare jobs completed by their promised date with all jobs due that week. Keep the original promise visible when a planner changes the schedule.'],
 ['b2b-agencies','Agency CRM for retainers and project margins','finance',
 'Which clients need a scope review?',
 'When a proposal is signed, create the project with the agreed fee, deliverables and included hours. Carry the sales notes into the handover.',
 'Compare time spent with the remaining work. Ask the account lead to approve extra hours or send a change request to the client.',
 'Prepare the monthly invoice using the retainer and approved extras. Check the margin before renewing the agreement.',
 'Account margin','Subtract direct delivery costs from fees earned and divide by fees earned. Include contractor costs and record time spent on revisions.'],
 ['b2c-services','Service business CRM for bookings and follow-ups','sales',
 'Which customers are due for another visit?',
 'Match each request to a branch, a service duration and an available staff member. Keep the customer’s preferred time on the booking.',
 'Send a reminder through the agreed channel. If the customer reschedules, release the original slot before offering it to someone else.',
 'After the appointment, record the outcome and the date the next visit is due. Stop reminders once the customer rebooks.',
 'Rebooking rate','Compare customers who booked again within the normal service interval with those due back. Separate first visits from repeat bookings.'],
 ['consumer-brands','Consumer brand dashboard for orders and returns','marketing',
 'Which products are worth promoting again?',
 'Bring store and marketplace orders together by product code. Keep discounts, refunds and shipping charges tied to the original order.',
 'Check returns by batch and reason before increasing spend. A size problem may call for a change to the product page.',
 'Share net demand with the inventory team so the next production run reflects the products customers kept.',
 'Revenue after returns','Deduct discounts and refunds from gross product sales. Compare campaigns after the same return window to avoid overstating recent performance.'],
 ['logistics','Logistics dashboard for dispatch and delivery','operations',
 'Which loads need dispatch help today?',
 'Assign each load to a vehicle and driver with pickup and delivery windows. Flag conflicting trips before the driver leaves.',
 'Compare the last checkpoint with the planned arrival. Give the dispatcher a list of at-risk deliveries and the right customer contact.',
 'When proof of delivery arrives, check for missing signatures or damaged goods. Release complete jobs to billing.',
 'Delivery-to-invoice time','Track the hours from confirmed delivery to invoice creation. Group delays by missing proof, disputed charges and internal approval.'],
 ['construction','Construction dashboard for site costs and approvals','finance',
 'Can the site approve another material order?',
 'Tag the request to a site, work package and budget line. Show approved purchase orders alongside paid invoices.',
 'Route an over-budget request to the project lead with the supplier quote. Record the decision before issuing a purchase order.',
 'Match deliveries against the order. When a supervisor signs off the milestone, finance can check the contractor’s bill.',
 'Budget remaining','Subtract paid costs and outstanding commitments from the approved budget. Reduce a commitment when it becomes a paid cost to avoid double counting.'],
 ['distribution','Distributor CRM for dealer orders and stock','inventory',
 'Which dealer orders can ship today?',
 'Check the dealer’s outstanding balance, available credit and payment terms as the sales rep enters a new order.',
 'Reserve available units at the right warehouse. Send exceptions to finance and offer the dealer a split shipment if stock is short.',
 'Group cleared orders by route. Feed dispatch details and open quantities back to the sales rep for the next dealer call.',
 'First-shipment fill rate','Divide units shipped on the first dispatch by units ordered. Track credit holds separately from stock shortages so the right team can act.'],
 ['hospitality','Hotel operations dashboard and guest CRM','operations',
 'Will rooms be ready when guests arrive?',
 'Compare expected arrivals with departures by room type. Give housekeeping a priority list that accounts for early check-ins.',
 'When a room needs maintenance, assign the issue and remove the room from ready inventory until a supervisor clears it.',
 'Notify the front desk when inspection is complete. Staff can confirm the room and follow up on guest requests.',
 'Room turnaround time','Measure the time from checkout to inspection sign-off. Separate maintenance holds from cleaning time when planning the next shift.']
].map(([slug,title,team,question,one,two,three,metric,formula],i)=>{
 const [name,headline,summary,a,b,c,kind]=sectors[i];
 return {slug,title,team,question,steps:[one,two,three],metric,formula,name,headline,summary,kind,url:'/industries/'+slug+'/'}
});
const guides=[
 {url:'/guides/best-crm/',title:'How to choose the best CRM for your business',desc:'Test a CRM with real sales tasks, from a duplicate enquiry to a signed deal. Compare follow-ups, integrations, permissions and total cost.',team:'sales',intro:'Give each vendor the same sale to walk through. Use a fictional customer and let a sales rep, a manager and a finance lead each try their part.',items:[
 ['Start with a second enquiry','A buyer fills in a form, then sends a WhatsApp message from the same number. Check whether the rep can see one history and one owner. Count how many fields they need to enter twice.'],
 ['Move a meeting','Ask the rep to reschedule a call after a reminder has been queued. The original reminder should stop. Check that the next task moves with the meeting and the manager can find overdue follow-ups.'],
 ['Hand a deal to finance','Change the quote, request approval and mark it signed. Check which amount appears on the invoice, who can see the margin and whether finance can trace the approval.'],
 ['Compare the full annual cost','Add setup, seats, messaging, calling, connectors, training and support. Repeat the calculation at twice the team size. Ask to see a full data export before deciding.']
 ],metric:'When does a custom CRM make sense?',answer:'A standard CRM can work well for a single pipeline. Consider a custom system when closing a sale depends on processes such as reserving a property, checking dealer credit or approving a project budget. Score each task as built in, needs setup or needs manual work.',related:[0,3,8]},
 {url:'/guides/best-business-dashboard/',title:'How to choose the best dashboard for your business',desc:'Compare business dashboards using a late order, a stock shortage and an overdue invoice. Check the data, mobile experience and next actions.',team:'overview',intro:'Choose one decision your team makes every day. For a distributor, it might be whether to promise Friday delivery. Test each dashboard against that decision.',items:[
 ['Agree on what the numbers mean','A sales dashboard might count a signed order as revenue while finance counts invoices. Ask both teams to trace one figure back to its source and agree on a label and reporting period.'],
 ['Try a stock shortage','Start with twelve units on hand, seven reserved and an order for eight. A useful dashboard shows five units available and a shortfall of three. Can the team check another location from that view?'],
 ['Test who can act','Open an overdue invoice as a manager and as a sales rep. Check whether each can find the customer and assign a follow-up without exposing private financial details.'],
 ['Repeat the task on a phone','Ask a branch manager to find a late order, check when the data last changed and contact its owner. Record any steps that require zooming, exporting or switching to a laptop.']
 ],metric:'What belongs on the first screen?',answer:'Start with the exceptions someone needs to handle today. Show the amount or quantity at risk, the deadline and the owner. Put historical trends behind a detail view when they help explain the problem.',related:[1,2,6]}
];
const products=require('./products.cjs');
const home={url:'/',title:'Custom CRM & Business Dashboards | ChroniqAI',desc:'Run your company from one operating system. Explore a custom CRM and dashboards for sales, marketing, hiring, finance, inventory and operations.'};
const hub={url:'/industries/',title:'CRM and business dashboards by industry',desc:'Explore custom CRM software and dashboards for ten industries. See how teams manage sales, stock, bookings, production and payments in Gravity OS.'};
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;');
const a=({url,title},label=title)=>`<a href="${url}">${esc(label)}</a>`;
function meta(page){
 const {url,desc=page.summary}=page,title=page.title+(page===home?'':' | ChroniqAI'),full=origin+url;
 const article=guides.includes(page);
 const org={'@type':'Organization','@id':origin+'/#organization',url:origin+'/',name:'ChroniqAI',logo:origin+'/assets/brand.webp',sameAs:['https://www.linkedin.com/company/chroniqai']};
 org.founder=[{'@type':'Person',name:'Vedansh Pandey',alternateName:'Ved Pandey',sameAs:'https://www.linkedin.com/in/vedansh-pandey/'},{'@type':'Person',name:'Abhay Rawat',sameAs:'https://www.linkedin.com/in/abhayrawat15/'}];
 const web={'@type':'WebSite','@id':origin+'/#site',url:origin+'/',name:'ChroniqAI',publisher:{'@id':org['@id']}};
 const node={'@type':page===hub?'CollectionPage':'WebPage','@id':full+'#page',url:full,name:title,description:desc,inLanguage:'en',isPartOf:{'@id':web['@id']}};
 const graph=[org,web,node];
 if(page===home)node.mentions=products.map(p=>({'@type':'SoftwareApplication','@id':origin+p.url+'#software',name:p.name,url:origin+p.url}));
 if(page!==home){
  const crumbs=[home,...(page.kind?[hub]:[]),page];
  node.breadcrumb={'@type':'BreadcrumbList',itemListElement:crumbs.map((item,i)=>({'@type':'ListItem',position:i+1,name:item===home?'Home':item===hub?'Industries':item.name||item.title,item:origin+item.url}))}
 }
 if(products.includes(page)){
  node.mainEntity={'@type':'SoftwareApplication','@id':full+'#software',name:page.name,url:full,description:page.intro,applicationCategory:'BusinessApplication',operatingSystem:'Web',publisher:{'@id':org['@id']},screenshot:origin+'/assets/screens/'+page.file+'.webp',featureList:page.preview.map(row=>row[1])};
 }else if(article)node.mainEntity={'@type':'Article',headline:page.title,description:desc,author:{'@id':org['@id']},publisher:{'@id':org['@id']},mainEntityOfPage:full,image:origin+'/assets/screens/gravity-os-flagship.webp'};
 else if(page===hub)node.mainEntity={'@type':'ItemList',itemListElement:entries.map((entry,i)=>({'@type':'ListItem',name:entry.title,url:origin+entry.url,position:i+1}))};
 else node.mainEntity={'@type':'Service',name:page===home?'Custom CRM and business dashboards':page.title,description:desc,provider:{'@id':org['@id']}};
 return `<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${full}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="${article?'article':'website'}">
<meta property="og:site_name" content="ChroniqAI">
<meta property="og:url" content="${full}">
<meta property="og:image" content="${origin}/assets/screens/${page.file||'gravity-os-flagship'}.webp">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>`
}
const resources=`<div class="guides">${products.map(p=>a(p,p.name)).join('')}${a(hub,'All industries')}${a(guides[0],'Choosing the best CRM')}${a(guides[1],'Choosing a business dashboard')}<a href="/resources">Resources</a></div>`;
const productCards=`<!-- products:start --><div class="pairings">${products.map(p=>`
   <article><h3>Gravity <em>${p.name.slice(8)}</em></h3><p>${p.card}</p>
   <div class="productShot" data-shot="${p.shot}"><img loading="lazy" decoding="async" width="1536" height="1024" src="/assets/screens/${p.file}.svg" alt="${p.alt}"><span class="expand"><i data-i="maximize-2"></i></span></div>
   <a class="under" data-product="${p.shot}" aria-haspopup="dialog" href="${p.url}">Explore ${p.name} <i data-i="chevron-right"></i></a></article>`).join('')}
  </div>
  ${products.map(p=>`<template id="info${p.shot}">
   <div class="productHeading"><h2 id="dialogTitle">Gravity <em>${p.name.slice(8)}</em></h2></div>
   <div class="productGrid"><p class="productIntro">${p.intro}</p>
    <div class="productImage"><div class="zoomBox"></div><div class="lightControls"><button class="do raw">Original screenshot</button><button class="do magnify">Zoom in</button></div></div>
    <ul>${p.preview.map(([h,d])=>`<li><strong>${h}</strong>${d}</li>`).join('')}</ul>
    <div class="productActions"><button class="btn blue launch">Open demo</button><a href="${p.url}">View ${p.name} ↗</a></div>
   </div></template>`).join('')}
  <!-- products:end -->`;

let index=fs.readFileSync('dist/index.html','utf8')
 .replace(/<!-- metadata:start -->[\s\S]*?<!-- metadata:end -->\s*/,'')
 .replace(/<title>.*?<\/title>\s*|<meta (name="description"|property="og:(title|description)").*?>\s*/g,'')
 .replace(/<!-- navigation:start -->[\s\S]*?<!-- navigation:end -->\s*/,'')
 .replace(/<!-- products:start -->[\s\S]*?<!-- products:end -->/,()=>productCards)
 .replace('<meta name="theme-color"',`<!-- metadata:start -->${meta(home)}<!-- metadata:end -->\n<meta name="theme-color"`)
 .replace('<section class="end">',`<!-- navigation:start --><div class="wrap resourceMap"><details><summary>Industry CRM and dashboard guides</summary><div id="industryLinks">${entries.map(e=>a(e)).join('')}</div></details>${resources}</div><!-- navigation:end -->\n <section class="end">`);
fs.writeFileSync('dist/index.html',index);
const brand='<a href="/"><img src="/assets/brand.webp" alt="ChroniqAI" width="680" height="125"></a>';
const book='<a class="blue" href="https://os.chroniqai.com/book/gravitydiscovery">Book a call</a>';
function write(page,body){
 const dir='dist'+page.url;
 fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(dir+'index.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${meta(page)}
<link rel="icon" href="/assets/favicon.svg"><link rel="stylesheet" href="/guides.css?v=9"></head>
<body><header>${brand}<a href="/industries/">Industries</a>${book}</header>
<main>${body}</main><footer>${resources}<div>${brand.replace('<img ','<img loading=lazy decoding=async ')}<a href="mailto:hello@chroniqai.com">hello@chroniqai.com</a></div></footer></body></html>`)
}
const scene=(e)=>district(e.kind).replaceAll(/(id="|#)(side|front|roof)/g,'$1$2-'+e.kind);
function cards(list){
 return '<div class="grid">'+list.map(e=>`<a href="${e.url}"><div aria-hidden="true">${scene(e)}</div><h2>${e.name} <span>↗</span></h2><p>${e.summary}</p></a>`).join('')+'</div>'
}
for(const p of products){
 const other=products.find(x=>x!==p);
 const tryIt=`<a class="blue" href="/?demo=${p.team}">Open interactive demo &nbsp; ↗</a>`;
 write(p,`<article class="productPage">
  <div class="hero"><div class="intro"><a href="/">ChroniqAI</a> &nbsp; / &nbsp; ${p.name}
   <h1>${p.name}<span>${p.heading}</span></h1><p>${p.intro}</p>${tryIt}
  </div>
  <figure class="art"><a href="/assets/screens/${p.file}.svg" target="_blank" rel="noopener"><img width="1536" height="1024" fetchpriority="high" alt="${p.alt}" src="/assets/screens/${p.file}.svg">View full dashboard ↗</a></figure></div>
  <section><h2>${p.question}</h2><div>${p.steps.map(([key,text])=>`<div class="step"><h3>${key}</h3><p>${text}</p></div>`).join('')}</div></section>
  <section class="metric"><h2>${p.caseTitle}</h2><p>${p.example}</p></section>
  <section><h2>Questions about ${p.name}</h2><div>${p.faqs.map(([q,answer])=>`<div class="step"><h3>${q}</h3><p>${answer}</p></div>`).join('')}</div></section>
  <h2>Industry examples</h2>${cards(p.related.map(j=>entries[j]))}
  <section><h2>How the two systems work together</h2><div><p>Gravity AI finds and qualifies potential clients. Gravity OS takes the relationship from the first meeting through delivery and payment.</p><div class="cross">${book}${a(other,'Explore '+other.name+' ↗')}</div></div></section>
 </article>`)
}

write(hub,`<div class="intro"><a href="/">ChroniqAI</a> &nbsp; / &nbsp; Industries<h1>${hub.title}</h1><p>Choose your industry to see how one dashboard can connect teams, from the first enquiry to the final payment.</p></div>${cards(entries)}`);
for(const [i,e] of [...entries,...guides].entries()){
 const isGuide=!!e.items;
 const steps=e.items||e.steps.map((s,j)=>[['01','02','03'][j],s]);
 const related=e.related||[([8,8,9,4,9,1,8,2,6,4])[i],([7,5,8,0,3,2,1,0,1,2])[i]];
 const demo=`<a class="blue" href="/?demo=${e.team}">Try the ${e.team} demo &nbsp; ↗</a>`;
 write(e,`<article>
 <div class="hero"><div class="intro"><a href="/">ChroniqAI</a> &nbsp; / &nbsp; ${isGuide?'Buying guide':a(hub,'Industries')+' &nbsp; / &nbsp; '+e.name}
 <h1>${e.title}</h1><p>${e.intro||e.summary}</p>${demo}</div>
 <div class="art" aria-hidden="true">${isGuide?`<picture><source media="(max-width:650px)" width="668" height="722" srcset="/assets/screens/team-${e.team}-mobile.svg"><img alt="" decoding="async" width="1536" height="1024" src="/assets/screens/team-${e.team}.svg"></picture>`:scene(e)}</div></div>
 <section><h2>${e.question||'What to test in a demo'}</h2><div>${steps.map(([k,s])=>`<div class="step"><h3>${k}</h3><p>${s}</p></div>`).join('')}</div></section>
 <section class="metric"><h2>${e.metric}</h2><p>${e.answer||e.formula}</p></section>
 <div class="screen"><div><h2>Explore Gravity OS</h2><p>This sample ${e.team} dashboard shows how your team can work in one place. ChroniqAI builds the views and approval steps around your business.</p>${demo}</div><picture><source media="(max-width:650px)" width="668" height="722" srcset="/assets/screens/team-${e.team}-mobile.svg"><img loading="lazy" decoding="async" width="1536" height="1024" src="/assets/screens/team-${e.team}.svg" alt="Gravity OS ${e.team} dashboard with sample data"></picture></div>
 </article><h2>Related industries</h2>${cards(related.map(j=>entries[j]))}`)
}
fs.writeFileSync('dist/robots.txt',`User-agent: *
Allow: /
Sitemap: ${origin}/sitemap.xml
`);
fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[home,...products,hub,...entries,...guides].map(e=>'<url><loc>'+origin+e.url+'</loc></url>').join('\n')}
</urlset>`);
fs.writeFileSync('dist/404.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | ChroniqAI</title><link rel="stylesheet" href="/guides.css?v=7"><main class="intro"><h1>Page not found</h1><a class="blue" href="/">Back to ChroniqAI</a></main></html>');

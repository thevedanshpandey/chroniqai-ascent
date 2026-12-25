'use strict';
(()=>{
 const tour=$('#platform'), pin=$('.tourPin'), example=$('#example'), teams=plates.slice(8);
 const short=matchMedia('(max-height:620px)');

 $('#features').innerHTML=teams.map(p=>'<button>'+p[0]+'</button>').join('');
 const buttons=$$('#features button');
 // Reserve the final aspect ratio until a decoded dashboard is ready.
 // A late result from an earlier tab must never uncover the current image.
 function watchPreview(host){
  const img=$('img',host);
  host.setAttribute('aria-busy','true');
  host.classList.remove('previewFailed');
  function finish(){
   if(!host.contains(img))return;
   host.classList.toggle('previewFailed',!img.naturalWidth);
   host.removeAttribute('aria-busy')
  }
  async function ready(){
   try{await img.decode()}catch{}
   if(img.complete)finish()
  }
  img.addEventListener('load',ready);
  img.addEventListener('error',finish);
  if(img.complete)ready()
 }
 for(const host of $$('.productShot:not(#example)'))watchPreview(host);
 function display(i){
  const [name,file,desc,a,t]=teams[i];
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  example.dataset.shot=i+8;
  example.setAttribute('aria-label','Enlarge '+name+' dashboard');
  example.innerHTML=`<picture><source media="(max-width:600px)" srcset="assets/screens/${file}-mobile.svg"><img width="1536" height="1024" loading="lazy" decoding="async" alt="${name} report with sample data" src="assets/screens/${file}.svg"></picture><span class="expand">${icon('maximize-2')}</span>`;
  watchPreview(example);
  example.onclick=()=>enlarge(i+8);
  $('#previewText').textContent=desc;
  $('#tryScreen').onclick=()=>jump(a,t);
  if(motion.matches){
   enter($('#previewText'))
  }
 }
 // Both tours share one scroll model. Scroll position is the source of
 // truth, so touch, keyboard, direct selection and reverse navigation agree.
 const tours=[];
 const pinned=()=>motion.matches&&!short.matches;
 const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
 function makeTour(root,controls,paint){
  const n=controls.length, panel=root.firstElementChild;
  const counter=$('.tourFoot span',root),bar=$('.tourFoot b',root),skip=$('.tourFoot a',root);
  root.style.setProperty('--steps',n-1);
  for(let i=0;i<n;i++){
   const marker=document.createElement('div');
   marker.className='rest';marker.style.setProperty('--i',i);
   marker.setAttribute('aria-hidden','true');root.append(marker)
  }
  function bounds(){
   const rect=root.getBoundingClientRect(),start=scrollY+rect.top;
   const end=start+rect.height-panel.offsetHeight;
   return {start,end,step:(end-start)/(n-1)}
  }
  let index=-1,visited=false;
  function set(i){
   if(index===i)return;
   index=i;
   paint(i);
   counter.textContent=String(i+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');
   bar.style.width=(i+1)/n*100+'%';
   skip.textContent=visited||i===n-1?skip.dataset.last+' ↓':'Skip tour ↓'
  }
  function select(i){
   stopEase();
   i=(n+i)%n;
   if(pinned()&&!visited){
    const {start,step}=bounds();
    // The panel stays pinned. Direct selections never cycle through intervening items.
    window.scrollTo({top:start+i*step,behavior:'instant'})
   }
   set(i)
  }
  controls.forEach((button,i)=>button.onclick=()=>select(i));
  function finish(){
   if(visited)return;
   // Trim only the artificial travel distance. Preserve the panel's exact
   // screen position when inside it, or the following content when below.
   const {start,end}=bounds();
   const before=scrollY,removed=clamp(before-start,0,Math.max(0,end-start));
   const destination=before-removed;
   visited=true;stepTime=-Infinity;effort=0;
   root.classList.add('visited');
   skip.textContent=skip.dataset.last+' ↓';
   if(removed>.5)window.scrollTo({top:destination,behavior:'instant'});
   if(easing){goal-=removed;lastY=scrollY}
  }
  skip.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   stopEase();finish()
  });
  const api={root,n,bounds,set,select,finish,get visited(){return visited},get index(){return index}};
  tours.push(api);
  return api
 }

 // Apply a short ease-out to wheel input. Native touch momentum, selection,
 // nested lists, the calendar, browser zoom and keyboard navigation stay native.
 let goal=0,easing=0,previous=0,lastY=0;
 function stopEase(){
  cancelAnimationFrame(easing);easing=0;previous=0
 }
 function glide(time){
  if(!motion.matches||modal.open||$('#desk').open||Math.abs(scrollY-lastY)>2){stopEase();return}
  const dt=previous?Math.min(50,time-previous):16;
  previous=time;
  const remainder=goal-scrollY;
  const done=Math.abs(remainder)<1.5;
  const move=Math.sign(remainder)*Math.max(1,Math.abs(remainder)*(1-Math.exp(-dt/70)));
  const before=scrollY;
  window.scrollTo({top:done?goal:scrollY+move,behavior:'instant'});
  lastY=scrollY;
  if(done||lastY===before){stopEase();return}
  easing=requestAnimationFrame(glide)
 }
 function easeTo(y){
  goal=clamp(y,0,document.documentElement.scrollHeight-innerHeight);
  if(!easing){lastY=scrollY;easing=requestAnimationFrame(glide)}
 }
 for(const key of ['pointerdown','touchstart','keydown','resize','hashchange','pagehide'])addEventListener(key,stopEase,{passive:true});
 function scrollableChild(el,direction){
  for(;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement){
   if(el.scrollHeight<=el.clientHeight+1||!/(auto|scroll)/.test(getComputedStyle(el).overflowY))continue;
   if(direction<0?el.scrollTop>0:el.scrollTop+el.clientHeight<el.scrollHeight-1)return true
  }
  return false
 }
 let lastWheel=0,stepTime=-Infinity,sign=0,effort=0;
 addEventListener('wheel',e=>{
  if(!motion.matches||modal.open||$('#desk').open||e.defaultPrevented||e.ctrlKey||e.shiftKey||e.metaKey||!e.cancelable||
     !e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.target.closest('input,textarea,select,dialog,[contenteditable]'))return;
  const dy=e.deltaY*(e.deltaMode===1?20:e.deltaMode===2?innerHeight:1);
  const d=Math.sign(dy),now=performance.now();
  // A quick reversal right after the last report must also pass freely.
  if(d<0&&pinned()&&tours.some(t=>!t.visited&&scrollY>=t.bounds().end-1)){
   stopEase();finishTours()
  }
  if(scrollableChild(e.target,d)){stopEase();return}
  if(d!==sign||now-lastWheel>165){stepTime=-Infinity;effort=0}
  if(d!==sign)stopEase();
  sign=d;lastWheel=now;
  e.preventDefault();
  if(now-stepTime<540)return;
  let dest=(easing?goal:scrollY)+dy;
  if(pinned())for(const tour of tours){
   if(tour.visited)continue;
   const {start,end,step}=tour.bounds();
   if(step<=0)continue;
   // Ease onto the first or last report before allowing the next gesture.
   if((scrollY<start-1&&dest>=start)||(scrollY>end+1&&dest<=end)){
    stepTime=now;effort=0;easeTo(d>0?start:end);return
   }
   if(scrollY<start-1||scrollY>end+1)continue;
   const current=clamp(Math.round((scrollY-start)/step),0,tour.n-1);
   const next=current+d;
   if(next<0)continue;
   if(next>=tour.n){tour.finish();dest=(easing?goal:scrollY)+dy;continue}
   stopEase();
   effort+=Math.abs(dy);
   if(effort>=42){
    stepTime=now;effort=0;tour.select(next)
   }
   return
  }
  easeTo(dest)
 },{passive:false});

 // The dashboard settles flat while it's in use and recedes at the other edge.
 const demo=$('#dashboard'),screen=$('.shell',demo);
 let lastAmount=null,request=0;
 function animateDemo(){
  if($('#desk').open){lastAmount=null;return}
  const {top,bottom}=demo.getBoundingClientRect(),h=innerHeight;
  const incoming=clamp((top-h*.18)/(h*.76));
  const outgoing=clamp((h*.61-bottom)/(h*.55));
  const amount=motion.matches?Math.round((incoming-outgoing)*1000)/1000:0;
  if(amount===lastAmount)return;
  lastAmount=amount;
  if(!amount){screen.style.removeProperty('transform');screen.style.removeProperty('opacity');return}
  const q=Math.abs(amount),k=q*q*(3-2*q);
  screen.style.transformOrigin=amount>0?'50% 0%':'50% 100%';
  screen.style.transform='perspective(1650px) translateY('+(amount*23)+'px) rotateX('+(-amount*5)+'deg) scale('+(1-k*.061)+')';
  screen.style.opacity=1-k*(amount<0 ? .43 : .16)
 }
 function track(){
  request=0;
  if(pinned())for(const tour of tours){
   if(tour.visited)continue;
   const {start,step}=tour.bounds();
   if(step>0)tour.set(clamp(Math.round((scrollY-start)/step),0,tour.n-1))
  }
  animateDemo()
 }
 // Wait for the browser to finish momentum, snapping or anchor scrolling.
 // Collapsing a section during an anchor jump would change the target.
 let settled=0;
 function finishTours(){
  clearTimeout(settled);
  if(modal.open||$('#desk').open)return;
  if(easing){settled=setTimeout(finishTours,120);return}
  for(const t of tours){
   if(t.visited)continue;
   const {end,step}=t.bounds();
   if(scrollY>=end-1 && step>0){
    t.set(t.n-1);t.finish()
   }else if(step<=0 && t.root.getBoundingClientRect().bottom<=0)t.finish()
  }
 }
 function queue(){
  if(!request)request=requestAnimationFrame(track);
  clearTimeout(settled);
  if(tours.some(t=>!t.visited))settled=setTimeout(finishTours,145)
 }
 addEventListener('scroll',queue,{passive:true});
 addEventListener('resize',queue);
 addEventListener('pageshow',queue);
 motion.addEventListener('change',queue);
 if('ResizeObserver' in window){
  const sizes=new ResizeObserver(queue);
  sizes.observe(demo);sizes.observe(document.body)
 }
 makeTour(tour,buttons,display).set(0);

 const sectors=[
 ['Real estate','From enquiry to handover','Assign enquiries by location, book site visits and see which units are reserved before taking a deposit.','Site visits','Unit availability','Payment plans','towers'],
 ['Retail','Keep every store stocked','Compare store sales with stock on hand. Move products between branches before placing a new order.','Store sales','Transfers','Reorders','shops'],
 ['Manufacturing','Keep production on schedule','Check materials against the production plan, flag a shortage and reschedule the affected line.','Materials','Production','Quality checks','plant'],
 ['B2B agencies','See the margin on each account','Turn a signed proposal into a project. Track team hours against the retainer and bill for extra work.','Retainers','Team hours','Billing','studio'],
 ['B2C services','From booking to repeat visit','Match bookings to staff availability, send reminders and follow up when the next visit is due.','Bookings','Staff schedules','Reminders','service'],
 ['Consumer brands','Know what to restock','Compare demand across your store and marketplaces, account for returns and plan the next production run.','Channel sales','Returns','Forecasts','brands'],
 ['Logistics','Catch delays before delivery','Match loads to vehicles, flag late shipments and send invoices when drivers upload proof of delivery.','Dispatch','Fleet','Delivery proof','depot'],
 ['Construction','Track the cost of every site','Approve material requests against the project budget and release contractor payments as work is signed off.','Purchasing','Site budgets','Milestones','crane'],
 ['Distribution','One view of dealer orders','Check dealer credit and warehouse availability before reserving stock and assigning a dispatch route.','Dealer orders','Credit limits','Fulfilment','warehouse'],
 ['Hospitality','Get rooms ready on time','Connect room bookings to housekeeping shifts, maintenance requests and front desk check-ins.','Occupancy','Housekeeping','Check-ins','hotel']
 ];
 // Build a miniature isometric campus for the selected industry.
 function district(kind){
  let scene='',nodes=[],layer=0;
  function build(draw){
   scene+=`<g class="structure" style="--lag:${Math.min(245,layer++*62)}ms">`;
   draw();scene+='</g>'
  }
  const project=(x,y,z)=>[320+(x-y)*1.08,185+(x+y)*.48-z];
  const polygon=(pts,c,s='#5585c1')=>scene+=`<polygon points="${pts.join(' ')}" fill="${c}" stroke="${s}" stroke-width=".8" stroke-linejoin="round"/>`;
  function line(p,q,c,w=1){scene+=`<path d="M${p} L${q}" stroke="${c}" stroke-width="${w}"/>`}
  function block(x,y,w,d,h,z=0,mode='building'){
   const p=(a,b,c)=>project(x+a,y+b,z+c);
   const glass=mode==='building',lit=mode==='lit';
   polygon([p(0,d,0),p(w,d,0),p(w,d,h),p(0,d,h)],lit?'#147fea':'url(#front)');
   polygon([p(w,0,0),p(w,d,0),p(w,d,h),p(w,0,h)],lit?'#154ba9':'url(#side)');
   polygon([p(0,0,h),p(w,0,h),p(w,d,h),p(0,d,h)],lit?'#9cf5ff':'url(#roof)','#86b3fa');
   if(glass){
    for(let a=8;a<h-3;a+=10){
     for(let b=4;b<w-6;b+=9)line(p(b,d,a),p(b+5,d,a),((b+a)%7<2?'#89eaff':'#3768ab'),3);
     for(let b=4;b<d-6;b+=10)line(p(w,b,a),p(w,b+6,a),((a+b)%6===0?'#65afff':'#284679'),3)
    }
    if(h>62)block(x+6,y+6,w*.46,d*.45,6,z+h,'box');
   }
  }
  for(let i=-8;i<=8;i++){
   line(project(-190,i*24,0),project(190,i*24,0),'#254a793d');
   line(project(i*24,-190,0),project(i*24,190,0),'#254a793d')
  }
  block(-117,-117,234,234,9,-13,'base');
  block(-117,-117,234,234,3,-4,'lit');
  block(-117,-117,234,234,3,-3,'base');
  const tower=(x,y,w,d,h)=>{build(()=>block(x,y,w,d,h));nodes.push(project(x+w*.5,y+d*.5,h+12))};
  function store(x,y,w,d,h){build(()=>{
   block(x,y,w,d,h,0,'box');block(x-2,y-2,w+4,d+4,3,h,'lit');
   for(let i=5;i<w-15;i+=18)block(x+i,y+d,14,2,h*.62,0,'lit');
   for(let i=6;i<d-5;i+=8)line(project(x+3,y+i,h+3),project(x+w-4,y+i,h+3),'#3378b4');
   nodes.push(project(x+w*.5,y+d*.5,h+13))})
  }
  const cargo=(x,y)=>build(()=>{for(let j=0;j<3;j++)for(let k=0;k<2;k++)block(x+27*k,y+j*19,23,15,14,0,j===k?'lit':'box')});
  switch(kind){
   case 'towers':tower(-89,-90,62,58,150);tower(6,-70,65,56,110);tower(-75,8,55,65,82);break;
   case 'hotel':tower(-98,-73,165,53,111);tower(-93,-10,50,78,66);block(-15,14,76,48,2,0,'lit');break;
   case 'plant':for(let x=-80;x<=-20;x+=27){block(x,-90,15,14,103,0,'box');block(x,-90,15,14,4,91,'lit')}store(-86,-50,147,72,52);cargo(-64,38);break;
   case 'shops':store(-94,-80,152,68,58);store(-91,4,66,58,36);store(-9,4,67,58,36);break;
   case 'studio':tower(-83,-81,80,86,130);tower(13,-61,64,69,83);store(-72,21,115,37,22);break;
   case 'service':tower(-68,-83,121,70,72);store(-69,-8,122,61,36);break;
   case 'brands':tower(-88,-82,76,69,100);store(0,-85,82,80,49);cargo(-66,17);cargo(0,17);break;
   case 'depot':store(-95,-86,153,68,46);cargo(-95,10);for(let k=0;k<3;k++){block(-20,8+k*25,50,18,20,0,'box');block(32,8+k*25,15,18,14,0,'lit')}break;
   case 'crane':block(10,-75,12,12,167,0,'box');block(-80,-76,127,13,7,161,'lit');line(project(-67,-69,161),project(-67,-69,104),'#9fceff',2);for(let z=0;z<75;z+=17){block(-76,-42,108,81,4,z,'box');for(let a=0;a<4;a++)block(-74+a*33,30,4,6,14,z+4,'lit')}cargo(-50,49);nodes.push(project(16,-69,177));break;
   default:store(-95,-89,80,128,50);store(-1,-89,80,128,50);cargo(-28,51)
  }
  if(nodes.length>1){
   const segments=nodes.slice(1).map(([x,y],i)=>{
    const [sx,sy]=nodes[i];
    return `M${sx} ${sy} Q${(sx+x)/2} ${Math.min(sy,y)-42} ${x} ${y}`
   });
   scene+=`<path class="routeSignal" d="${segments.join(' ')}" fill="none" stroke="#64c2ff" opacity=".66" stroke-width="1.35" pathLength="1"/>`
  }
  nodes.forEach(([x,y],j)=>{scene+=`<g transform="translate(${x} ${y})"><circle r="4" fill="#c3f6ff"/><circle class="ping" r="9" style="animation-delay:-${j*.55}s" fill="none" stroke="#79d8ff"/></g>`});
  return `<svg viewBox="0 -86 640 400"><defs>${[['front','#23519a','#091a38'],['side','#13284d','#050d20'],['roof','#3e74bf','#122954']].map(([id,a,b])=>`<linearGradient id="${id}" x2=".5" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')}</defs>${scene}</svg>`
 }

 $('#industriesList').innerHTML=sectors.map(([label],i)=>`<button><small>${String(i+1).padStart(2,'0')}</small>${label}${icon('chevron-right')}</button>`).join('');
 const choices=$$('#industriesList button');
 function sector(sectorIndex){
  const [label,title,desc,a,b,c,kind]=sectors[sectorIndex];
  choices.forEach((el,j)=>el.setAttribute('aria-pressed',j===sectorIndex));
  const choice=choices[sectorIndex];
  if(innerWidth<=760)$('#industriesList').scrollTo({left:choice.offsetLeft-choice.parentNode.clientWidth/2+choice.clientWidth/2,behavior:motion.matches?'smooth':'instant'});
  $('#district').innerHTML=district(kind);
  const link=$$('#industryLinks a')[sectorIndex];
  $('#sectorText').innerHTML=`<span>${label}</span><h3>${title}</h3><p>${desc}</p><a class="industryLink" href="${link.getAttribute('href')}">Explore ${label.startsWith("B2")?label:label.toLowerCase()} workflows <span aria-hidden="true">→</span></a>`;
  enter($('#sectorText'));
  if(motion.matches)$('#district svg').animate([{opacity:.12,transform:'translateY(9px) scale(.97)'},{opacity:1,transform:'none'}],{duration:470,easing:'cubic-bezier(.2,.7,.15,1)'})
 }
 const industries=makeTour($('#industries'),choices,sector);
 $$('.sectorControls button').forEach((b,i)=>b.onclick=()=>industries.select(industries.index+(i?1:-1)));
 industries.set(0);track();
 const people=$('.people');
 people.onpointermove=e=>{
  if(e.pointerType!=='mouse'||!motion.matches)return;
  const r=people.getBoundingClientRect();
  people.style.setProperty('--shift',((e.clientX-r.left)/r.width-.5)*12+'px')
 };
 people.onpointerleave=()=>people.style.removeProperty('--shift')
})();

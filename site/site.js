'use strict';
const $ = (s,el=document) => el.querySelector(s);
const $$ = (s,el=document) => Array.from(el.querySelectorAll(s));
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" class="icon">'+icons[name]+'</svg>';
$$('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
function enter(el) {
  if (motion.matches) el.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:390,easing:'cubic-bezier(.2,.65,.15,1)'});
}
function toggleMenu(open) {
  $('header').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').setAttribute('aria-label',open?'Close menu':'Open menu');
  $('#menu').innerHTML=icon(open?'x':'menu');
  if(!open) toggleProducts(false);
}
function toggleProducts(open) {
  $('#products').hidden=!open;
  $('#openPlatform').setAttribute('aria-expanded',open);
}
matchMedia('(max-width:920px)').addEventListener('change',()=>toggleMenu(false));
$('#menu').onclick=()=>toggleMenu(!$('header').classList.contains('open'));
$('#openPlatform').onclick=()=>toggleProducts($('#products').hidden);
function closePickers(){
  $('.periods').hidden=true;
  $('#period').setAttribute('aria-expanded',false);
}
document.addEventListener('click',e=>{
  if(!e.target.closest('.drop')) toggleProducts(false);
  if($('header').classList.contains('open')&&(!e.composedPath().includes($('header'))||e.target.closest('a,[data-contact]'))) toggleMenu(false);
  if(!e.target.closest('.tools')) closePickers();
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||$('#modal').open)return;
  if(!$('.periods').hidden){e.preventDefault();closePickers();$('#period').focus()}
  else if(!$('#products').hidden){toggleProducts(false);$('#openPlatform').focus()}
  else if($('header').classList.contains('open')){toggleMenu(false);$('#menu').focus()}
});

const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2});
const colors=['#4986ff','#9478ff','#26cda8'];
function graph(id,color,seed,large=false,falling=false) {
  const shape=[12,17,13,26,30,22,26,41,48,36,39,50,43,54,60,56,72,68,78,87];
  const pos=shape.map((v,i)=>[i*200/19,(falling?v:95-v)-Math.sin(i*2.5+seed*1.9)*7]);
  let d='M'+pos[0];
  for(let j=1;j<pos.length;j++){
    const [x,y]=pos[j],last=pos[j-1];
    d+=' C'+(last[0]+4)+' '+last[1]+' '+(x-4)+' '+y+' '+x+' '+y;
  }
  return '<svg aria-hidden="true" class="'+(large?'graph':'spark')+'" viewBox="0 0 200 100" preserveAspectRatio="none"><defs><linearGradient id="'+id+'" x1="0" x2="0" y1="0" y2="1"><stop stop-color="'+color+'" stop-opacity=".36"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></linearGradient></defs><path d="'+d+' L200 102 H0Z" fill="url(#'+id+')" /><path d="'+d+'" stroke="'+color+'" vector-effect="non-scaling-stroke" stroke-width="'+(large?2.5:1.85)+'" fill="none" class="stroke" pathLength="1" stroke-dasharray="1"/></svg>';
}
const modal=$('#modal'),content=$('#content');
function show(html,cls=''){
  toggleMenu(false);closePickers();
  content.innerHTML=html;
  modal.className=cls;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  $('#close').focus({preventScroll:true});
}
$('#close').onclick=()=>dismissPopup();
modal.addEventListener('cancel',e=>{
 if(modal.classList.contains('screen')){e.preventDefault();dismissPopup()}
});
modal.addEventListener('click',e=>{if(e.target===modal)dismissPopup()});
// This approval is an isolated example. It never sends a request.
function reviewPurchase(choice){
 const result=$('#reviewStatus'),approve=$('#approveOrder'),back=$('#returnOrder'),reset=$('#reviewAgain');
 const approved=choice==='yes',pending=!choice;
 result.classList.toggle('approved',approved);
 result.innerHTML=pending?icon('clock-3')+'Needs your approval':approved?icon('circle-check')+'Approved. Your team can place the order.':icon('rotate-ccw')+'Sent back to your manager for review.';
 approve.hidden=back.hidden=!pending;
 reset.hidden=pending;
 (pending?approve:reset).focus({preventScroll:true});
 enter(result)
}
$('#approveOrder').onclick=()=>reviewPurchase('yes');
$('#returnOrder').onclick=()=>reviewPurchase('no');
$('#reviewAgain').onclick=()=>reviewPurchase('');
$('#estimate').onclick=()=>{
  show('<h2 id="dialogTitle">Time savings estimate</h2><p>Use one recurring task, such as adding new client details to a project tracker.</p><label>How often do you do it each week?<input id="count" type="number" inputmode="numeric" min="0" max="1000000" value="40"></label><label>Minutes saved each time after review<input id="minutes" type="number" inputmode="decimal" min="0" step="any" max="10080" value="6"></label><output aria-live="polite"></output><small>Illustrative estimate based on your inputs. Actual savings depend on your process.</small>');
  function calculate(){
    const a=$('#count'),b=$('#minutes');
    const result=a.valueAsNumber*b.valueAsNumber/60;
    $('output').textContent=Number.isFinite(result)&&a.validity.valid&&b.validity.valid?((result>0&&result<.01?'Under 0.01':+result.toFixed(2))+(result===1?' hour':' hours')+' saved per week'):'Enter two valid, non-negative numbers.';
  }
  $$('#content input').forEach(i=>i.oninput=calculate);calculate();
};

// Three slowly rotating wave surfaces for the voice assistant.
function sphere(){
 return [0,1,2].map(layer=>{
   let paths='';
   for(let j=0;j<44;j++){
     let d='',t=j/43;
     for(let k=0;k<=144;k++){
       const a=Math.PI*2*k/144;
       const r=120+18*Math.sin(a*3+layer+t*4)+9*Math.cos(5*a+layer-t*3)+18*Math.cos(2*a+t*2+layer)-Math.pow(t,3)*45;
       d+=(k?'L':'M')+(Math.cos(a)*r).toFixed(1)+' '+(Math.sin(a)*r).toFixed(1);
     }
     paths+='<path d="'+d+'Z" stroke="hsl('+(190+55*t+layer*6)+' 100% '+(76-t*19)+'%)" opacity="'+(.86-.66*t)+'"/>';
   }
   return '<svg viewBox="-180 -180 360 360" aria-hidden="true" fill="none" stroke-width=".78">'+paths+'</svg>';
 }).join('');
}
function contact(){
 show(`<div class="bookingHead"><h2 id="dialogTitle">Book a call</h2><a target="_blank" rel="noopener" href="https://os.chroniqai.com/book/gravitydiscovery">Open in new tab ↗</a></div><iframe title="Choose a time with ChroniqAI" src="https://os.chroniqai.com/book/gravitydiscovery?embed=1&amp;theme=dark"></iframe>`,'booking')
}
modal.addEventListener('close',()=>{if(!modal.open&&modal.classList.contains('booking'))content.replaceChildren()});
$$('[data-contact]').forEach(btn=>btn.onclick=contact);
$('#privacy').onclick=()=>show(`<h2 id="dialogTitle">Privacy on this site</h2><p>The demo uses sample records. Changes and estimates stay in this page until you reload it. The sample AI conversation uses no microphone.</p><p>Booking opens our calendar at os.chroniqai.com. ChroniqAI uses the details you submit to schedule your call and contact you about it.</p><p>Questions? Email <a href="mailto:hello@chroniqai.com">hello@chroniqai.com</a>.</p>`);

const canvas=$('#stars'),ctx=canvas.getContext('2d');
let dots=[],last=0,animation=0;
function drawStars(time){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 ctx.clearRect(0,0,w,h);
 for(const [x,y,r,a,k] of dots){
   ctx.globalAlpha=(.31+.18*Math.sin(k+time*.001))*a;
   ctx.fillStyle='#d6e6ff';
   ctx.beginPath();ctx.arc(x*w,y*h,r,0,2*Math.PI);ctx.fill();
 }
}
function resizeSky(){
 const ratio=Math.min(2,devicePixelRatio||1);
 canvas.width=canvas.clientWidth*ratio;canvas.height=canvas.clientHeight*ratio;
 ctx.setTransform(ratio,0,0,ratio,0,0);
 dots=Array.from({length:Math.min(500,Math.floor(canvas.clientWidth/3))},()=>[Math.random(),Math.random(),Math.random()*.84+.22,Math.random()*.9+.25,Math.random()*6.28]);
 drawStars(0);
}
function animateSky(t){
 if(!motion.matches||scrollY>canvas.clientHeight||document.hidden){animation=0;return}
 if(t-last>65){drawStars(t);last=t}
 animation=requestAnimationFrame(animateSky);
}
let frame;
function scrollPage(){
 if(frame)return;
 frame=requestAnimationFrame(()=>{
   $('header').classList.toggle('down',scrollY>25);
   if(!animation&&motion.matches&&scrollY<canvas.clientHeight)animation=requestAnimationFrame(animateSky);
   if(scrollY<1500&&motion.matches){

    $('#planet').style.translate='0 '+Math.min(55,scrollY*.08)+'px';
   }
   frame=0;
 });
}
window.addEventListener('scroll',scrollPage,{passive:true});
window.addEventListener('resize',resizeSky);
document.addEventListener('visibilitychange',scrollPage);
motion.addEventListener('change',scrollPage);
resizeSky();scrollPage();
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return;
  if(target.id==='agent'&&!$('.orbwrap .orb').children.length)$('.orbwrap .orb').innerHTML=sphere();
  target.classList.remove('waiting');observer.unobserve(target);
 }),{rootMargin:'100px 0px'});
 $$('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)el.classList.add('waiting');observer.observe(el)});
}else $('.orbwrap .orb').innerHTML=sphere();

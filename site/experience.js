'use strict';
const desk=$('#desk'),inlineDemo=$('#dashboard'),seat=document.createElement('div');
let returnFocus,closingDesk=false,previewOrigin,closingPreview=false;
const openingMotion=new WeakMap();
function tweenDialog(el,rect,exit=false,done){
 if(!motion.matches||!el.animate){done?.();return}
 const b=el.getBoundingClientRect();
 // The close control has a stable touch target from the first frame.
 if(exit){
  for(const anim of openingMotion.get(el)||[])anim.cancel();
  openingMotion.delete(el)
 }
 const onScreen=rect&&rect.height>0&&rect.bottom>0&&rect.top<innerHeight;
 const scale=onScreen?Math.min(.88,Math.max(.45,rect.width/b.width)):.82;
 const x=onScreen?rect.left+rect.width/2-(b.left+b.width/2):0;
 const y=onScreen?Math.max(-innerHeight*.28,Math.min(innerHeight*.28,rect.top+rect.height/2-(b.top+b.height/2))):innerHeight*.09;
 const start={transform:`translate3d(${x}px,${y}px,0) scale(${scale})`,opacity:0};
 const end={transform:'translate3d(0,0,0) scale(1)',opacity:1};
 if(!exit){
  const panel=el===desk?$('#deskPanel'):$('.zoomBox',el);
  const reveal=panel.animate([start,end],{duration:465,easing:'cubic-bezier(.16,.8,.23,1)'});
  const fade=el.animate([{opacity:.12},{opacity:1}],{duration:180,easing:'ease-out'});
  openingMotion.set(el,[reveal,fade]);
  return
 }
 const anim=el.animate([end,start],{duration:265,easing:'cubic-bezier(.46,0,.8,.32)'});
 if(done)anim.onfinish=anim.oncancel=done
}
function animatePreview(i,source){
 previewOrigin=source||$('[data-shot="'+i+'"]');
 tweenDialog(modal,previewOrigin?.getBoundingClientRect())
}
function dismissPopup(next){
 if(closingPreview)return;
 if(!modal.classList.contains('screen')){modal.close();next?.();return}
 closingPreview=true;modal.classList.add('leaving');
 tweenDialog(modal,previewOrigin?.getBoundingClientRect(),true,()=>{
  modal.close();modal.classList.remove('leaving');closingPreview=false;next?.()
 })
}
function openWorkspace(source,a=area,t=tab){
 if(desk.open||closingDesk)return;
 toggleMenu(false);toggleProducts(false);closePickers();
 returnFocus=source?.isConnected?source:document.activeElement;
 if(!returnFocus||returnFocus.closest('dialog')||returnFocus===document.body)returnFocus=$('#explore');
 const origin=returnFocus=== $('#focusDemo')?inlineDemo:returnFocus;
 const from=origin.getBoundingClientRect();
 seat.style.height=inlineDemo.offsetHeight+'px';
 seat.style.marginTop=getComputedStyle(inlineDemo).marginTop;
 seat.setAttribute('aria-hidden','true');
 inlineDemo.replaceWith(seat);
 $('#deskPanel').append(inlineDemo);
 desk.showModal();
 go(a,t);
 $('#closeDesk').focus({preventScroll:true});
 tweenDialog(desk,from)
}
function closeWorkspace(){
 if(!desk.open||closingDesk||modal.open)return;
 closingDesk=true;desk.classList.add('leaving');
 const destination=returnFocus=== $('#focusDemo')?seat:returnFocus;
 tweenDialog(desk,destination?.getBoundingClientRect(),true,()=>{
  const anchor=destination?.getBoundingClientRect().top;
  seat.replaceWith(inlineDemo);
  desk.close();
  desk.classList.remove('leaving');closingDesk=false;
  if(destination?.isConnected&&destination!==inlineDemo&&anchor!=null){
   const change=destination.getBoundingClientRect().top-anchor;
   if(Math.abs(change)>1)window.scrollBy({top:change,behavior:'instant'})
  }
  returnFocus?.focus({preventScroll:true});
  window.dispatchEvent(new Event('scroll'))
 })
}
desk.addEventListener('cancel',e=>{e.preventDefault();closeWorkspace()});
desk.addEventListener('click',e=>{if(e.target===desk)closeWorkspace()});
$('#closeDesk').onclick=closeWorkspace;
$('#focusDemo').onclick=e=>openWorkspace(e.currentTarget);
for(const a of $$('a[href="#dashboard"]'))a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();openWorkspace(a)
});
const requestedModule=new URLSearchParams(location.search).get('demo');
const modules={overview:0,sales:1,marketing:2,finance:5,inventory:9,hiring:10,operations:6};
if(Object.hasOwn(modules,requestedModule)){
 history.replaceState(null,'',location.pathname);
 openWorkspace($('#explore'),modules[requestedModule],requestedModule==='operations'?3:0)
}

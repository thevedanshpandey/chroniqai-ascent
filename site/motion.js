'use strict';
(()=>{
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 const ease='cubic-bezier(.19,1,.22,1)';
 // Match the curve of the photographed horizon. Each flight has a faint
 // guide, a travelling tail and a bright point, all on the same path.
 const planet=$('#planet');
 const routes=[
  ['M-45 319 Q286 77 734 402',7.9,1.6],
  ['M126 491 Q375 194 986 398',10.8,4.7],
  ['M1306 418 Q1610 111 1920 305',8.8,2.5],
  ['M1006 395 Q1492 145 1785 493',12.5,6.8]
 ];
 planet.innerHTML=`<svg class="routes" aria-hidden="true" viewBox="0 0 1859 846" preserveAspectRatio="none"><defs>
 <linearGradient id="railLight"><stop stop-color="#5282ed" stop-opacity="0"/><stop offset=".28" stop-color="#77b9ff" stop-opacity=".28"/><stop offset=".69" stop-color="#6b9bff" stop-opacity=".32"/><stop offset="1" stop-color="#71ccff" stop-opacity=".06"/></linearGradient>
 <radialGradient id="solar"><stop stop-color="white"/><stop offset=".065" stop-color="#bffaff"/><stop offset=".24" stop-color="#279bff" stop-opacity=".82"/><stop offset="1" stop-color="#006bff" stop-opacity="0"/></radialGradient>
 <linearGradient id="wake"><stop stop-color="#347fff" stop-opacity="0"/><stop offset=".8" stop-color="#6cb6ff" stop-opacity=".75"/><stop offset="1" stop-color="#dffaff"/></linearGradient>
 </defs>
 ${routes.map(([path,duration,delay])=>`<g class="flight" style="--duration:${duration}s;--offset:${delay}s">
 <path d="${path}" stroke="url(#railLight)" fill="none"/>
 <g class="beacon" style="offset-path:path('${path}')"><path d="M-82 0 Q-25 -.45 0 -1.2 L0 1.2 Q-25 .45 -82 0" fill="url(#wake)"/><circle r="20" fill="url(#solar)"/><circle r="2.3" fill="white"/></g>
 </g>`).join('')}
 </svg><div class="sunrise"></div>`;
 const once=new WeakMap();
 const seen='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const e of entries){
   if(!e.isIntersecting)continue;
   seen.unobserve(e.target);
   if(motion.matches)once.get(e.target)?.();
   once.delete(e.target)
  }
 },{rootMargin:'0px 0px -6% 0px'}):null;
 function onEnter(el,fn){
  if(!el||!seen||!motion.matches)return;
  once.set(el,fn);seen.observe(el)
 }
 function lift(elements,distance=18,interval=80){
  elements.forEach((el,i)=>el.animate([
   {opacity:.15,transform:'translate3d(0,'+distance+'px,0)'},
   {opacity:1,transform:'none'}
  ],{duration:730,delay:i*interval,easing:ease,fill:'backwards'}))
 }
 onEnter($('.ovGrid'),()=>{
   lift($$('.ovGrid > .box'),16,75);
   $$('.ovGrid progress').forEach((el,i)=>el.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:950,delay:120*i,easing:ease,fill:'backwards'}));
   const plot=$('.revenue svg.graph');
   if(plot)plot.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:1100,easing:'cubic-bezier(.22,.55,.24,1)'});
 });
 onEnter($('.pairings'),()=>lift($$('.pairings article'),26,110));
 onEnter($('.bill'),()=>lift($$('.bill > div'),14,80));
 onEnter($('.story'),()=>lift($$('.story .order'),14,95));
 onEnter($('.people'),()=>{
  $('.people img').animate([{scale:'1.055',opacity:.3},{scale:'1',opacity:1}],{easing:ease,duration:1200});
  lift($$('.people span'),12,100)
 });
 onEnter($('.end h2'),()=>$('.end').classList.add('horizonIn'));
 // In the assistant preview, the waveform is decorative. No microphone access.
 const voice=$('.orbwrap .productShot');
 voice.insertAdjacentHTML('beforeend','<span aria-hidden="true" class="echo"><i></i><i></i></span>');
 const watch='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const e of entries)e.target.classList.toggle('motion-visible',e.isIntersecting)
 }):null;
 [planet,voice,$('#industries'),$('.end')].forEach(el=>watch?.observe(el));

 // Restrained depth on the two product panels. No pointer tracking on touch.
 for(const card of $$('.pairings article')){
  let raf=0,x=0,y=0;
  const image=$('.productShot',card);
  card.addEventListener('pointermove',e=>{
   if(!fine.matches||!motion.matches||e.pointerType!=='mouse')return;
   const box=card.getBoundingClientRect();
   x=(e.clientX-box.left)/box.width;y=(e.clientY-box.top)/box.height;
   if(raf)return;
   raf=requestAnimationFrame(()=>{
    raf=0;
    card.style.setProperty('--point-x',100*x+'%');card.style.setProperty('--point-y',100*y+'%');
    image.style.transform=`perspective(1000px) rotateY(${(x-.5)*6}deg) rotateX(${(.5-y)*5}deg)`
   })
  });
  card.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);raf=0;image.style.removeProperty('transform')})
 }

 // Move a shared highlight between choices without moving the labels.
 for(const container of [$('#features'),$('#industriesList')]){
  let focused=null;
  const highlight=document.createElement('span');
  highlight.className='selectionLight';highlight.setAttribute('aria-hidden','true');container.append(highlight);
  function position(){
   const button=$('button[aria-pressed=true]',container);
   if(!button)return;
   const {offsetWidth:w,offsetHeight:h,offsetLeft:x,offsetTop:y}=button;
   if(!w)return;
   const dest=`translate3d(${x}px,${y}px,0)`;
   if(focused&&focused!==button&&motion.matches){
    const rect=highlight.getBoundingClientRect(),box=container.getBoundingClientRect();
    const dx=rect.left-box.left+container.scrollLeft-container.clientLeft;
    const dy=rect.top-box.top+container.scrollTop-container.clientTop;
    highlight.getAnimations().forEach(a=>a.cancel());
    highlight.animate([{transform:`translate3d(${dx}px,${dy}px,0) scale(${rect.width/w},${rect.height/h})`},{transform:dest}],{duration:340,easing:'cubic-bezier(.2,.78,.27,1)'})
   }
   highlight.style.cssText=`width:${w}px;height:${h}px;transform:${dest}`;
   container.classList.add('hasLight');focused=button
  }
  position();
  new MutationObserver(position).observe(container,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
  if('ResizeObserver' in window){
   const size=new ResizeObserver(position);
   size.observe(container);$$('button',container).forEach(b=>size.observe(b))
  }
  document.fonts?.ready.then(position);
  addEventListener('resize',position)
 }
})();

addEventListener('DOMContentLoaded',()=>{
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 document.querySelectorAll('h1').forEach(h=>{
  const name=h.textContent;if(!/maheen/i.test(name))return;h.classList.add('mz');h.setAttribute('aria-label',name);
  const run=()=>{if(still)return;let n=0;clearInterval(h.t);h.t=setInterval(()=>{
    h.textContent=[...name].map((c,i)=>i<n||c==' '?c:'┼┤├┴┬┘└┐┌01'[Math.random()*12|0]).join('');
    if((n+=.5)>name.length){clearInterval(h.t);h.textContent=name}},55)};
  run();setInterval(run,7000);h.onpointerenter=run;
 });
 /* cursor ke peeche maze jaisa trail */
 if(still||!matchMedia('(pointer:fine)').matches)return;
 let px,py;addEventListener('pointermove',e=>{
  if(px!=null&&Math.hypot(e.clientX-px,e.clientY-py)<22)return;
  const d=document.createElement('i');px=e.clientX;py=e.clientY;
  d.style.cssText=`position:fixed;left:${px+10}px;top:${py+14}px;width:9px;height:9px;border:solid #38f3ff;border-width:2px 2px 0 0;pointer-events:none;z-index:9999;rotate:${(Math.random()*4|0)*90}deg`;
  document.body.append(d);d.animate([{opacity:.8},{opacity:0}],600).onfinish=()=>d.remove();
 });
});

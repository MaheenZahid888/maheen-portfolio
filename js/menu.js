addEventListener('DOMContentLoaded',()=>{
 const b=document.getElementById('burger'),h=document.querySelector('header');
 const set=o=>{h.classList.toggle('menu',o);b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰'};
 b.onclick=()=>set(!h.classList.contains('menu'));
 addEventListener('click',e=>{if(e.target!==b&&(e.target.closest('header nav button')||!e.target.closest('header nav')))set(false)});
});

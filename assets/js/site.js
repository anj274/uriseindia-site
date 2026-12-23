{
const btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
if(btn)btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
function scroller(row,prev,next){
  if(!row)return;
  const step=()=>row.firstElementChild.getBoundingClientRect().width+parseFloat(getComputedStyle(row).columnGap||0);
  prev&&prev.addEventListener('click',()=>row.scrollBy({left:row.scrollLeft<=4?row.scrollWidth:-step(),behavior:'smooth'}));
  next&&next.addEventListener('click',()=>row.scrollBy({left:row.scrollLeft+row.clientWidth>=row.scrollWidth-4?-row.scrollWidth:step(),behavior:'smooth'}));
  row.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();next.click()}if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}});
}
const slides=document.querySelector('.slides');
if(slides){
  const dots=[...document.querySelectorAll('.dots button')];
  const cur=()=>Math.round(slides.scrollLeft/slides.clientWidth);
  const go=i=>slides.scrollTo({left:i*slides.clientWidth,behavior:'smooth'});
  const mark=()=>dots.forEach((d,i)=>i===cur()?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current'));
  slides.addEventListener('scroll',()=>requestAnimationFrame(mark));mark();
  dots.forEach(d=>d.addEventListener('click',()=>go(+d.dataset.i)));
  const n=dots.length,nx=()=>go((cur()+1)%n);
  document.querySelector('.hero .prev').addEventListener('click',()=>go((cur()-1+n)%n));
  document.querySelector('.hero .next').addEventListener('click',nx);
  slides.addEventListener('keydown',e=>{if(e.key==='ArrowRight')nx();if(e.key==='ArrowLeft')go((cur()-1+n)%n)});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let t=setInterval(nx,6000);slides.closest('.hero').addEventListener('pointerenter',()=>clearInterval(t),{once:true})}
}
const pop=document.getElementById('pop');
if(pop){
  let seen=false;try{seen=localStorage.getItem('uif-rebrand-seen')==='1'}catch(e){}
  const close=()=>{pop.hidden=true;try{localStorage.setItem('uif-rebrand-seen','1')}catch(e){}};
  if(!seen)setTimeout(()=>{pop.hidden=false;pop.querySelector('.pop-x').focus()},1200);
  pop.querySelector('.pop-x').addEventListener('click',close);
  pop.addEventListener('click',e=>{if(e.target===pop)close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden)close()});
  pop.querySelector('.btn').addEventListener('click',close);
}
scroller(document.querySelector('.vrow'),document.querySelector('.vprev'),document.querySelector('.vnext'));
scroller(document.querySelector('.trow'),document.querySelector('.tprev'),document.querySelector('.tnext'));
}
document.querySelectorAll('[data-open]').forEach(function(b){var d=document.getElementById(b.getAttribute('data-open'));if(!d)return;b.addEventListener('click',function(){d.showModal()});d.addEventListener('click',function(e){if(e.target===d||e.target.hasAttribute('data-close'))d.close()})});

document.querySelectorAll('.evb').forEach(w=>{const tr=w.querySelector('.evb-track'),n=tr.children.length,d=[...w.querySelectorAll('.evb-dots button')];
const cur=()=>Math.round(tr.scrollLeft/tr.clientWidth),go=i=>tr.scrollTo({left:i*tr.clientWidth,behavior:'smooth'}),nx=()=>go((cur()+1)%n);
const mark=()=>d.forEach((b,i)=>b.setAttribute('aria-current',i===cur()));tr.addEventListener('scroll',()=>requestAnimationFrame(mark));mark();
d.forEach((b,i)=>b.onclick=()=>go(i));w.querySelector('.evb-next').onclick=nx;w.querySelector('.evb-prev').onclick=()=>go((cur()-1+n)%n);
let t;const start=()=>{clearInterval(t);t=setInterval(nx,5000)};if(!matchMedia('(prefers-reduced-motion: reduce)').matches){start();w.addEventListener('pointerenter',()=>clearInterval(t));w.addEventListener('pointerleave',start)}});
(()=>{const lb=document.getElementById('pr-lb');if(!lb)return;const im=lb.querySelector('img'),cp=lb.querySelector('.pr-lbcap');
document.querySelectorAll('.pr-open').forEach(b=>b.addEventListener('click',()=>{im.src=b.dataset.src;im.alt=b.querySelector('img').alt;cp.textContent=b.dataset.cap;lb.showModal()}));
lb.addEventListener('click',e=>{if(e.target===lb||e.target.closest('[data-close]'))lb.close()});
const fb=[...document.querySelectorAll('.pr-filter button')];fb.forEach(b=>b.addEventListener('click',()=>{fb.forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('.pr-card').forEach(c=>c.hidden=!(b.dataset.f==='all'||c.dataset.cat===b.dataset.f))}))})();
document.querySelectorAll('.ct-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);
location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent(d.get('subject'))+'&body='+encodeURIComponent(d.get('msg')+'\n\n'+d.get('name'))}));
document.querySelectorAll('nav .sub-btn').forEach(b=>{const li=b.parentElement;b.addEventListener('click',e=>{e.stopPropagation();const o=!li.classList.contains('open');document.querySelectorAll('nav li.open').forEach(x=>{x.classList.remove('open');x.querySelector('.sub-btn').setAttribute('aria-expanded','false')});if(o){li.classList.add('open');b.setAttribute('aria-expanded','true')}})});
document.addEventListener('click',()=>document.querySelectorAll('nav li.open').forEach(x=>{x.classList.remove('open');x.querySelector('.sub-btn').setAttribute('aria-expanded','false')}));
(()=>{const lb=document.getElementById('gal-lb');if(!lb)return;const im=lb.querySelector('img'),cp=lb.querySelector('.gal-cap'),ct=lb.querySelector('.gal-count');
const items=[...document.querySelectorAll('.gal-item')];let i=0;
const show=n=>{i=(n+items.length)%items.length;const b=items[i];im.src=b.dataset.full;im.alt=b.querySelector('img').alt;cp.textContent=b.dataset.cap;ct.textContent=(i+1)+' / '+items.length;
[1,-1].forEach(d=>{new Image().src=items[(i+d+items.length)%items.length].dataset.full})};
items.forEach(b=>b.addEventListener('click',()=>{show(items.indexOf(b));lb.showModal()}));
lb.querySelector('.gal-prev').addEventListener('click',()=>show(i-1));lb.querySelector('.gal-next').addEventListener('click',()=>show(i+1));
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='FIGURE'||e.target.closest('[data-close]'))lb.close()});
lb.addEventListener('close',()=>items[i]&&items[i].focus());
let x=null;lb.addEventListener('touchstart',e=>{x=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
lb.addEventListener('touchend',e=>{if(x===null)return;const d=e.changedTouches[0].clientX-x;x=null;if(Math.abs(d)>45)show(d<0?i+1:i-1)});})();
(()=>{const j=document.querySelector('.gal-jump');if(!j)return;const l=[...j.querySelectorAll('a')],e=l.map(a=>document.querySelector(a.getAttribute('href')));let c=-1;
const f=()=>{let n=0;e.forEach((x,k)=>{if(x.getBoundingClientRect().top<innerHeight*.45&&(k===0||x.offsetTop>e[k-1].offsetTop))n=k});if(n===c)return;c=n;
l.forEach((a,k)=>{const on=e[k].offsetTop===e[n].offsetTop;on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});j.scrollTo({left:l[n].offsetLeft-j.clientWidth/2+l[n].offsetWidth/2,behavior:'smooth'})};
addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});f()})();

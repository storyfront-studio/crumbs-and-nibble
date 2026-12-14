(()=>{const h=document.querySelector('header'),b=h.querySelector('.burger'),m=h.querySelector('nav');
const set=o=>{m.classList.toggle('open',o);b.setAttribute('aria-expanded',o);if(o){h.classList.add('solid');h.classList.remove('away')}else if(scrollY<10)h.classList.remove('solid')};
b.addEventListener('click',()=>set(!m.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
document.addEventListener('click',e=>{if(!h.contains(e.target))set(false)});
m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
let last=scrollY;addEventListener('scroll',()=>{const y=Math.max(scrollY,0),d=y-last;if(Math.abs(d)<6&&y>10)return;last=y;
if(m.classList.contains('open'))set(false);
h.classList.toggle('solid',y>10);h.classList.toggle('away',d>0&&y>120)},{passive:true});
h.addEventListener('focusin',()=>h.classList.remove('away'));h.classList.toggle('solid',scrollY>10)})();
(()=>{const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const els=document.querySelectorAll('.pins figure,.card,.film,.head,.split>div,.split>img,.chips span,.contents a');
if(!still&&'IntersectionObserver' in window){document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>t.classList.remove('reveal','in'),1100)}}),{threshold:.08});
els.forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)})}
if(!still&&matchMedia('(hover: hover)').matches)document.querySelectorAll('.pins figure,.card').forEach(el=>{
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.classList.add('tilting');el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');el.style.transform=`perspective(900px) rotateX(${(.5-y)*9}deg) rotateY(${(x-.5)*9}deg) translateY(-6px)`});
el.addEventListener('pointerleave',()=>{el.classList.remove('tilting');el.style.transform=''})});
const vs=document.querySelectorAll('video');if('IntersectionObserver' in window){const vo=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting&&!still?e.target.play().catch(()=>{}):e.target.pause()}),{threshold:.2});vs.forEach(v=>vo.observe(v))}
})();
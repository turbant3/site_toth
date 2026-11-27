
(function(){
const body=document.body;
const $=(s,r=document)=>[...r.querySelectorAll(s)];
const rvSel='.sec-head,.ficha,.svc,.sector,.step,details,#contato .box>*';
$(rvSel).forEach(el=>{el.classList.add('rv');const sib=[...el.parentElement.children].filter(c=>c.matches(rvSel));el.style.setProperty('--d',Math.min(sib.indexOf(el),8)*70+'ms');});
$('.sec-head,.steps').forEach(el=>el.classList.add('dr'));
function blob(r,s){const n=72;let d='';for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;const k=1+.18*Math.sin(a*2+s)+.1*Math.sin(a*3+s*1.7)+.06*Math.sin(a*5+s*.6);d+=(i?'L':'M')+(300+Math.cos(a)*r*k).toFixed(1)+' '+(300+Math.sin(a)*r*k*.86).toFixed(1)}return d+'Z'}
function topo(secSel,pos,cls,seed){const sec=document.querySelector(secSel);if(!sec)return;const w=document.createElement('div');w.className='topo dr '+(cls||'');Object.assign(w.style,pos);let p='';for(let i=0,r=36;r<300;i++,r+=29){p+='<path pathLength="1" d="'+blob(r,seed+r*.006)+'" style="transition-delay:'+(i*0.18)+'s"/>'}w.innerHTML='<svg viewBox="0 0 600 600" aria-hidden="true">'+p+'</svg>';sec.prepend(w)}
topo('#triagem',{right:'-200px',top:'-120px'},'',1);
topo('#servicos',{left:'-220px',bottom:'-240px'},'',3.2);
topo('#setores',{right:'-180px',top:'-160px'},'',5.1);
topo('#como',{left:'30%',top:'-220px'},'light',2.4);
topo('#faq',{right:'-220px',bottom:'-200px'},'',4.3);
topo('#contato',{right:'-160px',top:'-180px'},'white',6.2);
const hero=document.getElementById('hero');
['l1','l2','l3'].forEach(c=>{const s=document.createElement('span');s.className='leaf '+c;hero.prepend(s)});
const bar=document.createElement('div');bar.className='fxbar';body.prepend(bar);
function onScroll(){const h=document.documentElement;const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);bar.style.setProperty('--p',Math.min(1,Math.max(0,p)));body.classList.toggle('scrolled',h.scrollTop>40)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
function arm(){$('.rv,.dr').forEach(el=>{el.classList.remove('in');io.unobserve(el);io.observe(el)})}
body.setAttribute('data-fx','a b');arm();
})();


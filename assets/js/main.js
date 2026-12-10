/* LaptopWala.com v1.4.2 */
(()=>{const WA='918108366640',$=(s,c=document)=>[...c.querySelectorAll(s)];
const nav=document.querySelector('.nav'),mn=document.querySelector('.menu'),bg=document.querySelector('.burger');
addEventListener('scroll',()=>nav.classList.toggle('sc',scrollY>10),{passive:true});
const tg=o=>{mn.classList.toggle('open',o);document.body.classList.toggle('lock',o);bg.setAttribute('aria-expanded',o);bg.querySelector('use').setAttribute('href',o?'#i-plus':'#i-menu')};bg&&bg.addEventListener('click',()=>tg(!mn.classList.contains('open')));addEventListener('keydown',e=>{if(e.key==='Escape')tg(false)});document.addEventListener('click',e=>{if(mn.classList.contains('open')&&!e.target.closest('.menu,.burger'))tg(false)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target.dataset.n)count(e.target)}}),{threshold:.15});
$('.rv,.head,[data-n]').forEach((el,i)=>{if(el.classList.contains('rv'))el.style.setProperty('--d',(i%4)*.08+'s');io.observe(el)});
function count(el){const n=+el.dataset.n,s=el.dataset.s||'',t=1600,t0=performance.now();(function f(t1){const p=Math.min((t1-t0)/t,1);el.textContent=Math.round(n*(1-Math.pow(1-p,4))).toLocaleString('en-IN')+s;if(p<1)requestAnimationFrame(f)})(t0)}
$('.btn').forEach(b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')}));
if(matchMedia('(hover:hover)').matches)$('.card').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateX(${-y*5}deg) rotateY(${x*6}deg) translateY(-6px)`});c.addEventListener('pointerleave',()=>c.style.transform='')});
$('a[href]').forEach(a=>{const h=a.getAttribute('href');if(h&&h.endsWith('.html')&&!a.target)a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add('out');setTimeout(()=>location.href=h,230)})});
$('form[data-wa]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const l=['*'+f.dataset.wa+'* - LaptopWala.com'];$('input,select,textarea',f).forEach(i=>{if(i.value.trim())l.push(i.closest('label').firstChild.textContent.trim()+': '+i.value.trim())});window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(l.join('\n')),'_blank','noopener')}));
})();


const D={"cities": ["nyc", "miami", "dubai", "las-vegas", "singapore", "london"], "air": ["aircraft-care", "air-inspection", "airports"], "prod": ["loop", "vector", "os", "mobile", "deliver"]}, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
/* mobile menu */
$('#menu').addEventListener('click',()=>{const o=document.body.classList.toggle('open');$('#menu').setAttribute('aria-expanded',o)});
$$('#mnav a').forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}));
/* city explorer: tabs always visible above the selected city */
let city='nyc';
function showCity(k,mode){
 if(!D.cities.includes(k))return;city=k;
 $$('.citytabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.city===k));
 $$('.cc').forEach(a=>a.classList.toggle('on',a.dataset.city===k));
 $$('.cpanel').forEach(p=>p.hidden=p.dataset.city!==k);
 const t=$(`.citytabs button[data-city="${k}"]`),bar=$('.citytabs');if(t&&bar)bar.scrollTo({left:t.offsetLeft-(bar.clientWidth-t.offsetWidth)/2,behavior:'smooth'});
}
const toExplorer=()=>{const y=$('#explorer').getBoundingClientRect().top+scrollY-72;window.scrollTo({top:y,behavior:'smooth'})};
$$('.citytabs button').forEach(b=>b.addEventListener('click',()=>{showCity(b.dataset.city);history.replaceState(null,'','#city-'+b.dataset.city);toExplorer()}));
$$('.cnav button').forEach(b=>b.addEventListener('click',()=>{showCity(b.dataset.go);history.replaceState(null,'','#city-'+b.dataset.go);toExplorer()}));
$$('.cc').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();showCity(a.dataset.city);history.replaceState(null,'','#city-'+a.dataset.city);toExplorer()}));
/* simple tab groups for aviation and platform */
function group(attr){const tabs=$$(`.modes button[data-${attr}]`),pans=$$(`div[data-${attr}]`);
 const pick=k=>{tabs.forEach(t=>t.setAttribute('aria-pressed',t.dataset[attr]===k));pans.forEach(p=>p.hidden=p.dataset[attr]!==k)};
 tabs.forEach(t=>t.addEventListener('click',()=>{pick(t.dataset[attr]);const bar=t.closest('.modes'),pn=pans.find(p=>!p.hidden);if(!bar||!pn)return;
  const hh=$('header').offsetHeight,y=pn.getBoundingClientRect().top+scrollY-hh-bar.offsetHeight;if(y<scrollY-2)window.scrollTo({top:y,behavior:'smooth'})}));if(tabs[0])pick(tabs[0].dataset[attr]);return pick}
const pickAir=group('air'),pickProd=group('prod');group('mt');
showCity('nyc');
/* deep links from the menu, for example #city-nyc or #city-nyc-rail */
function route(){const h=location.hash.slice(1);
 const m=h.match(/^city-(.+?)(-rail|-dock)?$/);
 if(m&&D.cities.includes(m[1])){showCity(m[1]);setTimeout(toExplorer,30);return}
 if(D.air.includes(h)&&h!=='aviation'){pickAir(h);setTimeout(()=>$('#aviation').scrollIntoView(),30)}}
window.addEventListener('hashchange',route);route();
/* contact buttons pre-fill the form */
$$('[data-interest]').forEach(a=>a.addEventListener('click',()=>{const s=$('#interest');if(s)s.value=a.dataset.interest;const m=$('#message');if(m&&a.dataset.note&&!m.value)m.value=a.dataset.note}));
/* enlarge diagrams: opens fitted to the screen, then zoom with pinch, double-tap or + and - */
const lb=$('#lightbox'),lw=lb.querySelector('.lbwrap'),li=lb.querySelector('img');let lz=1;
function lbSet(z,cx,cy){const old=lz;lz=Math.min(4,Math.max(1,z));const W=lw.clientWidth;
 const rx=(lw.scrollLeft+(cx??lw.clientWidth/2))/(li.offsetWidth||W),ry=(lw.scrollTop+(cy??lw.clientHeight/2))/(li.offsetHeight||1);
 li.style.width=(W*lz)+'px';
 lw.scrollLeft=rx*li.offsetWidth-(cx??lw.clientWidth/2);lw.scrollTop=ry*li.offsetHeight-(cy??lw.clientHeight/2);
 li.style.marginTop=Math.max(0,(lw.clientHeight-li.offsetHeight)/2)+'px';}
$$('.zoom').forEach(z=>z.addEventListener('click',()=>{li.src=z.dataset.src;lb.showModal();lz=1;const go=()=>lbSet(1);li.complete?go():li.onload=go;}));
lb.querySelectorAll('.lbz').forEach(b=>b.addEventListener('click',()=>{const d=+b.dataset.z;lbSet(d===0?1:lz*(d>0?1.5:1/1.5))}));
lb.querySelector('.lbx').addEventListener('click',()=>lb.close());
addEventListener('resize',()=>{if(lb.open)lbSet(lz)});
let lt=0;li.addEventListener('click',e=>{const n=Date.now();if(n-lt<320){const r=lw.getBoundingClientRect();lbSet(lz>1.2?1:2.5,e.clientX-r.left,e.clientY-r.top)}lt=n});
let pd=0,pz=1;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
lw.addEventListener('touchstart',e=>{if(e.touches.length===2){pd=dist(e.touches);pz=lz}},{passive:true});
lw.addEventListener('touchmove',e=>{if(e.touches.length===2&&pd){e.preventDefault();const r=lw.getBoundingClientRect(),cx=(e.touches[0].clientX+e.touches[1].clientX)/2-r.left,cy=(e.touches[0].clientY+e.touches[1].clientY)/2-r.top;lbSet(pz*dist(e.touches)/pd,cx,cy)}},{passive:false});
lw.addEventListener('touchend',e=>{if(e.touches.length<2)pd=0},{passive:true});
/* load the About background only when it is near */
const ab=document.querySelector('.about');if(ab){if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){ab.classList.add('bgon');io.disconnect()}},{rootMargin:'600px'});io.observe(ab)}else ab.classList.add('bgon')}
/* back to top */
const tt=$('#totop');let lastY=scrollY;addEventListener('scroll',()=>{const y=scrollY;tt.classList.toggle('show',y>700&&y<lastY-2);if(Math.abs(y-lastY)>2)lastY=y},{passive:true});tt.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
/* contact form: sends in the background and always shows a clear result */
const form=$('#inquiry'),st=$('#form-status');
form.addEventListener('submit',async e=>{e.preventDefault();
 if(!form.checkValidity()){st.className='error';st.textContent='Please complete all required fields.';form.reportValidity();return}
 const b=form.querySelector('button[type=submit]');b.disabled=true;st.className='';st.textContent='Sending your message...';
 const c=new AbortController(),t=setTimeout(()=>c.abort(),30000);
 try{const r=await fetch(form.action.replace('formsubmit.co/','formsubmit.co/ajax/'),{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form))),signal:c.signal});
  const o=await r.json().catch(()=>({}));if(r.ok&&String(o.success)==='true'){st.className='ok';st.textContent='Thank you. Your message has been sent. We will reply soon.';form.reset()}else throw 0}
 catch(_){st.className='error';st.textContent='Sorry, your message could not be sent right now. Please try again in a moment, or email eligreen@emyrgengroup.com.'}
 finally{clearTimeout(t);b.disabled=false}});
/* start loading images about two screens before they appear */
if('IntersectionObserver' in window)addEventListener('load',()=>{const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.loading='eager';io.unobserve(en.target)}}),{rootMargin:'2000px 0px'});document.querySelectorAll('img[loading=lazy]').forEach(i=>io.observe(i))})

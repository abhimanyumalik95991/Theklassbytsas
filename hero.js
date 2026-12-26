/* Hero showcase: each photo is shown whole, in a gold frame that reshapes to the photo's own proportions. */
(function(){
const lv=document.getElementById('lv'),frm=document.getElementById('frm'),lt=document.getElementById('lt');
if(!lv)return;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PH=[['stair.webp','cap_stair',460,781],['living.webp','cap_lounge',449,776],['sitting.webp','cap_sitting',370,631],['house.webp','cap_house',405,691],['hero.webp','cap_living',1586,738],['workspace.webp','cap_work',1317,527],['villa.webp','cap_villa',453,756],['bath.webp','cap_bath',372,628]];
const imgs=[document.getElementById('imA'),document.getElementById('imB')];
const hn=document.getElementById('hn'),hc=document.getElementById('hcap'),prog=document.getElementById('prog');
let cur=0,slot=0,busy=false,timer=null,hover=false,vis=true;
const tr=k=>typeof T==='function'?T(k):'';
function fit(i){const pad=18,bw=lv.clientWidth,bh=lv.clientHeight,ar=PH[i][2]/PH[i][3];
const iw=Math.max(60,Math.min(bw-pad-30,(bh-pad-24)*ar)),ih=iw/ar;frm.style.width=Math.round(iw+pad)+'px';frm.style.height=Math.round(ih+pad)+'px'}
function ui(i){hn.textContent=String(i+1).padStart(2,'0');hc.dataset.i18n=PH[i][1];hc.textContent=tr(PH[i][1]);
[...lt.children].forEach((b,j)=>b.setAttribute('aria-current',j===i));
prog.style.animation='none';void prog.offsetWidth;if(!RM)prog.style.animation='pg 5.6s linear forwards'}
function show(i,first){const el=imgs[first?slot:1-slot];el.alt=tr(PH[i][1]);el.width=PH[i][2];el.height=PH[i][3];el.src='images/'+PH[i][0];return el}
function go(t){if(busy||t===cur)return;busy=true;const old=imgs[slot],nx=show(t),done=()=>{old.classList.remove('on');nx.classList.remove('in');nx.classList.add('on');slot=1-slot;cur=t;busy=false};
fit(t);ui(t);
if(RM){nx.classList.add('on');done();return}
(nx.decode?nx.decode().catch(()=>{}):Promise.resolve()).then(()=>{nx.classList.remove('in');void nx.offsetWidth;nx.classList.add('in');setTimeout(done,1050)})}
function next(){go((cur+1)%PH.length)}
function arm(){clearInterval(timer);if(RM)return;timer=setInterval(()=>{if(!hover&&vis&&!document.hidden)next()},5600)}
PH.forEach((p,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',p[0]);b.innerHTML=`<img src="images/${p[0]}" alt="" width="34" height="34">`;b.onclick=()=>{go(i);arm()};lt.appendChild(b)});
lv.addEventListener('pointerenter',()=>{hover=true;prog.style.animationPlayState='paused'});lv.addEventListener('pointerleave',()=>{hover=false;prog.style.animationPlayState='running'});
lv.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){next();arm()}if(e.key==='ArrowLeft'){go((cur+PH.length-1)%PH.length);arm()}});
lv.addEventListener('click',()=>{next();arm()});
new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(lv);
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>fit(cur),120)});
const hd=document.querySelector('header');addEventListener('scroll',()=>{hd.classList.toggle('solid',scrollY>40)},{passive:true});hd.classList.toggle('solid',scrollY>40);
show(0,true);imgs[0].classList.add('on');fit(0);ui(0);arm();
})();

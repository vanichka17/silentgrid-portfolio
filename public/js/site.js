(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(hover: hover) and (pointer: fine)').matches;
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- theme ---------- */
function isDark(){const t=root.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
const saved=store.get('v5-theme'); if(saved) root.setAttribute('data-theme',saved);
function syncDark(){root.setAttribute('data-dark',isDark()?'1':'0')} syncDark();
function applyTheme(){const t=isDark()?'light':'dark';root.setAttribute('data-theme',t);store.set('v5-theme',t);syncDark();}
$('#dTheme').addEventListener('click',e=>{
  if(RM||!document.startViewTransition){applyTheme();return}
  const o=window.vtOrigin;window.vtOrigin=null;const b=e.currentTarget.getBoundingClientRect(),x=o?o.x:(e.clientX||b.left+b.width/2),y=o?o.y:(e.clientY||b.top+b.height/2),r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  /* origin goes in CSS variables, the keyframes read them (WebKit-safe, no WAAPI on the pseudo-element) */
  root.style.setProperty('--vx',x+'px');root.style.setProperty('--vy',y+'px');root.style.setProperty('--vr',Math.ceil(r)+'px');
  root.classList.add('vt');const vt=document.startViewTransition(applyTheme);
  vt.finished.finally(()=>root.classList.remove('vt'));});

/* ---------- frame name + live size ---------- */
function bp(w){return w>=1536?'2xl':w>=1280?'xl':w>=1024?'lg':w>=768?'md':'base'}
function dev(w){return w>=1024?'Desktop':w>=768?'Tablet':'Mobile'}
let toastT; const toast=$('#toast');
function frameName(show){const w=innerWidth,h=innerHeight;$('#frameName').innerHTML=`<span class="fn-d">${dev(w)}</span><span class="fn-s"> · </span><span class="fn-r"><span class="fn-b">${bp(w)} · </span>${w} × ${h}</span>`;{const m=document.getElementById('mnFrame');if(m)m.innerHTML=$('#frameName').innerHTML}
  if(show){toast.innerHTML=`${w} × ${h}<small>${dev(w)} · ${bp(w)}</small>`;toast.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>toast.classList.remove('on'),900);}}
frameName(false);

/* ---------- clock ---------- */
const fmt=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Tbilisi'});
function tick(){const t=fmt.format(new Date());$('#clk').textContent=t;$('#clk2').textContent=t;} tick(); setInterval(tick,15000);

/* ---------- work data ---------- */
const P=[
 {slug:'momtabare',name:'Momtabare',cat:'Product · TBD',year:'TBD',bg:'#4A1C16',r:[[8,14,50,10,'#FBEDE6',1,4],[8,30,40,52,'#7A2E25',1,6],[52,30,40,24,'#BA554F',1,6],[52,58,40,24,'#F0C9BE',.9,6]]},
 {slug:'casa-calda',name:'Casa Calda',cat:'Website · TBD',year:'TBD',bg:'#C9D5FF',r:[[10,16,80,1,'#0A1640',.5,0],[10,26,48,56,'#0A1640',1,0],[62,26,28,26,'#EEF2FF',1,0],[62,56,28,26,'#8EA8FF',1,0],[14,30,20,6,'#EEF2FF',1,0]]},
 {slug:'optimoplay',name:'OptimoPlay',cat:'Casino games · TBD',year:'TBD',bg:'#1A2010',r:[[10,14,80,8,'#4E6230',1,4],[10,28,24,30,'#7F9A4E',1,8],[38,28,24,30,'#DCE6C6',1,8],[66,28,24,30,'#7F9A4E',1,8],[10,64,52,6,'#F3F6EA',.9,3],[70,64,20,14,'#F3F6EA',1,8]]},
 {slug:'fsg-post',name:'FSG Post',cat:'Website · Redesign',year:'TBD',bg:'#F8EFF9',r:[[8,12,84,6,'#26102A',1,0],[8,26,44,10,'#26102A',1,0],[8,40,30,4,'#A35BB0',1,0],[8,50,18,7,'#26102A',1,4],[56,24,36,46,'#C99AD2',1,6],[8,76,84,1,'#26102A',.4,0]]}
,
 {slug:'kings-move',name:'Kings Move',cat:'Landing page · TBD',year:'TBD',bg:'#4D340B',r:[[8,14,50,10,'#FDF5E6',1,4],[8,30,40,52,'#8A5C12',1,6],[52,30,40,24,'#D4922A',1,6],[52,58,40,24,'#F5DFB5',.9,6]]},
 {slug:'glampshop',name:'Glampshop',cat:'E-commerce · TBD',year:'TBD',bg:'#F0C9BE',r:[[10,16,80,1,'#2A0F0B',.5,0],[10,26,48,56,'#2A0F0B',1,0],[62,26,28,26,'#FBEDE6',1,0],[62,56,28,26,'#D9897F',1,0],[14,30,20,6,'#FBEDE6',1,0]]},
 {slug:'omnia',name:'Omnia',cat:'TBD',year:'TBD',bg:'#0A1640',r:[[10,14,80,8,'#2346C8',1,4],[10,28,24,30,'#4D73FF',1,8],[38,28,24,30,'#C9D5FF',1,8],[66,28,24,30,'#4D73FF',1,8],[10,64,52,6,'#EEF2FF',.9,3],[70,64,20,14,'#EEF2FF',1,8]]},
 {slug:'12-rounds',name:'12 Rounds',cat:'TBD',year:'TBD',bg:'#F3F6EA',r:[[8,12,84,6,'#1A2010',1,0],[8,26,44,10,'#1A2010',1,0],[8,40,30,4,'#7F9A4E',1,0],[8,50,18,7,'#1A2010',1,4],[56,24,36,46,'#B2C68A',1,6],[8,76,84,1,'#1A2010',.4,0]]},
 {slug:'ge-movie',name:'ge.movie',cat:'Streaming · TBD',year:'TBD',bg:'#42204A',r:[[8,14,50,10,'#F8EFF9',1,4],[8,30,40,52,'#6D3678',1,6],[52,30,40,24,'#A35BB0',1,6],[52,58,40,24,'#E8D2EC',.9,6]]},
 {slug:'brix-card',name:'Brix Card',cat:'Fintech · TBD',year:'TBD',bg:'#F5DFB5',r:[[10,16,80,1,'#2B1D05',.5,0],[10,26,48,56,'#2B1D05',1,0],[62,26,28,26,'#FDF5E6',1,0],[62,56,28,26,'#E8BC6E',1,0],[14,30,20,6,'#FDF5E6',1,0]]},
 {slug:'jsl',name:'JSL',cat:'TBD',year:'TBD',bg:'#2A0F0B',r:[[10,14,80,8,'#7A2E25',1,4],[10,28,24,30,'#BA554F',1,8],[38,28,24,30,'#F0C9BE',1,8],[66,28,24,30,'#BA554F',1,8],[10,64,52,6,'#FBEDE6',.9,3],[70,64,20,14,'#FBEDE6',1,8]]},
 {slug:'bm-ge',name:'BM.GE',cat:'Media · New design',year:'TBD',bg:'#EEF2FF',r:[[8,12,84,6,'#0A1640',1,0],[8,26,44,10,'#0A1640',1,0],[8,40,30,4,'#4D73FF',1,0],[8,50,18,7,'#0A1640',1,4],[56,24,36,46,'#8EA8FF',1,6],[8,76,84,1,'#0A1640',.4,0]]},
 {slug:'forbes-georgia',name:'Forbes Georgia',cat:'Media · New design',year:'TBD',bg:'#2E3A1C',r:[[8,14,50,10,'#F3F6EA',1,4],[8,30,40,52,'#4E6230',1,6],[52,30,40,24,'#7F9A4E',1,6],[52,58,40,24,'#DCE6C6',.9,6]]}
];
const art=(p,flat)=>`<span class="art" style="background:${p.bg}${flat?';top:0;height:100%':''}">${p.r.map(r=>`<i style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%;background:${r[4]};opacity:${r[5]};border-radius:0;${r[7]?'border:'+r[7]:''}"></i>`).join('')}</span>`;
const card=(p,i)=>`<button type="button" class="card" data-i="${i}" data-cursor="open">
  <span class="img">${art(p)}</span>
  <span class="cap"><span><span class="cap-t">${p.name}</span><span class="cap-c mono muted" style="display:block">${p.cat}</span></span><span class="mono muted">${p.year}</span></span></button>`;
$('#workGrid').innerHTML=P.slice(0,4).map(card).join('');
$('#allGrid').innerHTML=P.map(card).join('');
$('#allN').textContent='('+String(P.length).padStart(2,'0')+')';

/* ---------- expertise ---------- */
const tagf=$('#tagf');


/* ---------- modal ---------- */
const modal=$('#modal'), bd=$('#bd'); let cur=0, lastFocus=null;
function fill(i){cur=i;const p=P[i];
  $('#crumb').innerHTML=`vano / work / <b>${p.slug}</b>`;$('#mT').textContent=p.name;
  $('#mMeta').innerHTML=[['Service',p.cat.split(' · ')[0]],['Role','Lead designer'],['Location','Tbilisi'],['Year',p.year]].map(m=>`<div><dt>${m[0]}</dt><dd>${m[1]}</dd></div>`).join('');
  $('#mDesc').textContent='Case study text goes here: the problem, what I changed, and the result in numbers. Content to be added.';
  $('#mGal').innerHTML=`<span class="img" style="display:block">${art(p,true)}</span>`;
  $('#mGal2').innerHTML=`<span class="img" style="display:block">${art(P[(i+1)%P.length],true)}</span><span class="img" style="display:block">${art(P[(i+2)%P.length],true)}</span>`;
  $('#mT').innerHTML=`<span class="rise">${p.name}</span>`;
  $('#rail').innerHTML=P.map((q,j)=>`<button type="button" data-j="${j}" data-n="0${j+1}" aria-label="${q.name}" aria-current="${j===i}">${art(q,true)}</button>`).join('');
  $$('#rail button').forEach(b=>b.addEventListener('click',()=>fill(+b.dataset.j)));
  $('#mScroll').scrollTop=0;}
const curtain=$('#curtain'), IO='cubic-bezier(.76,0,.24,1)';
function riseTitle(){if(RM)return;const t=$('#mT .rise');t&&t.animate([{transform:'translateY(105%)'},{transform:'none'}],{duration:600,easing:'cubic-bezier(.16,1,.3,1)'})}
function openM(i){lastFocus=document.activeElement;C.classList.remove('open');fill(i);document.body.style.overflow='hidden';bd.hidden=false;
  if(RM||!curtain.animate){modal.hidden=false;requestAnimationFrame(()=>{bd.classList.add('on');modal.classList.add('on');$('#mX').focus()});return}
  // TRN-01: curtain up 350ms, modal underneath, curtain away 350ms, title rises
  curtain.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:350,easing:IO,fill:'forwards'}).onfinish=()=>{
    modal.hidden=false;bd.classList.add('on');modal.classList.add('on');
    curtain.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:350,easing:IO,fill:'forwards'});
    setTimeout(riseTitle,120);$('#mX').focus();};}
function closeM(){bd.classList.remove('on');modal.classList.remove('on');document.body.style.overflow='';
  setTimeout(()=>{bd.hidden=true;modal.hidden=true;lastFocus&&lastFocus.focus();},RM?0:400);}
// scrollspy
const spyLinks=$$('#spy a'), mS=$('#mScroll');
spyLinks.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=$(a.getAttribute('href'));mS.scrollTo({top:t.offsetTop-24,behavior:RM?'auto':'smooth'})}));
mS.addEventListener('scroll',()=>{const y=mS.scrollTop+mS.clientHeight*.35;let cur=spyLinks[0];spyLinks.forEach(a=>{if($(a.getAttribute('href')).offsetTop<=y)cur=a});spyLinks.forEach(a=>a.setAttribute('aria-current',a===cur?'true':'false'))},{passive:true});
$$('.card').forEach(c=>c.addEventListener('click',()=>openM(+c.dataset.i)));
$('#mX').addEventListener('click',closeM); bd.addEventListener('click',closeM);
document.addEventListener('keydown',e=>{
  if(!modal.hidden){if(e.key==='Escape')closeM();if(e.key==='ArrowRight')fill((cur+1)%P.length);if(e.key==='ArrowLeft')fill((cur+P.length-1)%P.length);
    if(e.key==='Tab'){const f=[...modal.querySelectorAll('button,a[href]')];const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}return;}
  if(!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.repeat){const k=e.key.toLowerCase();
    if(k==='g')togGrid();else if(k==='r')setDraw(!draw);else if(k==='l')$('#dLang').click();else if(k==='t')$('#dTheme').click();}
});

/* ---------- contact ---------- */
$$('#pills .pill').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true')));
$('#copy').addEventListener('click',()=>{const t=$('#mail').textContent;const done=()=>{$('#copy').textContent='Copied';setTimeout(()=>$('#copy').textContent='Copy',1500)};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,()=>sel())}else sel();
  function sel(){const r=document.createRange();r.selectNodeContents($('#mail'));const s=getSelection();s.removeAllRanges();s.addRange(r);}});
const rules=[['fName','eName',v=>v.trim()?'':'Enter your name'],['fMail','eMail',v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())?'':'Enter an email like name@company.com'],['fMsg','eMsg',v=>v.trim().length>=10?'':'Add a few words about the project (10+ characters)']];
rules.forEach(([f,e])=>$('#'+f).addEventListener('input',()=>{$('#'+e).textContent='';$('#'+f).parentElement.classList.remove('err');$('#'+f).removeAttribute('aria-invalid')}));
$('#form').addEventListener('submit',ev=>{ev.preventDefault();let first=null;
  rules.forEach(([f,e,fn])=>{const el=$('#'+f),m=fn(el.value);$('#'+e).textContent=m;el.parentElement.classList.toggle('err',!!m);if(m){el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',e);first=first||el}});
  if(first){first.focus();return}
  const picks=$$('#pills [aria-pressed="true"]').map(b=>b.textContent);
  $('#formBox').innerHTML=`<div class="sent"><h3>Thanks, ${$('#fName').value.trim().replace(/[<>&]/g,'')}.</h3><p class="muted" style="margin:0">${picks.length?'Topics: '+picks.join(', ')+'. ':''}This is a demo form, so nothing was sent yet.</p></div>`;});

/* ---------- dock ---------- */
const dock=$('#dock'), dMenu=$('#dMenu'), hl=$('#dHl');
function setOpenRaw(o){dock.classList.toggle('open',o);dMenu.setAttribute('aria-expanded',o)}
const GOO=document.getElementById('dkGoo'),GB=GOO?[...GOO.children]:[];let gooRun=0,gooAn=[];
function rects(){const g=[...dock.querySelectorAll('.d-x')].map(e=>e.getBoundingClientRect());return g}
function setOpen(o){if(dock.classList.contains('open')===o&&!gooAn.length){setOpenRaw(o);return}
 if(RM||!GOO||innerWidth<768||!GOO.animate){setOpenRaw(o);return}
 const run=++gooRun;gooAn.forEach(a=>a.cancel());gooAn=[];
 /* start shapes: the goo blobs where they are now (mid-animation), else the current pills */
 const was=dock.classList.contains('open');let from;
 if(GOO.classList.contains('on'))from=GB.map(b=>b.getBoundingClientRect());
 else if(was)from=rects();else{const m=dMenu.getBoundingClientRect();from=[0,1,2].map(()=>m)}
 dock.classList.add('dk-anim');dock.classList.remove('dk-in');setOpenRaw(o);void dock.offsetWidth;
 let to;if(o)to=rects();else{const m=dMenu.getBoundingClientRect();to=[0,1,2].map(()=>m)}
 GOO.classList.add('on');
 const E=o?'cubic-bezier(.65,.05,.25,1)':'cubic-bezier(.55,0,.35,1)',D=o?900:650;
 const kf=(a,b,side)=>{const A={transform:`translate(${a.left}px,${a.top}px)`,width:a.width+'px',height:a.height+'px'},B={transform:`translate(${b.left}px,${b.top}px)`,width:b.width+'px',height:b.height+'px'};
  if(o&&!was&&side){/* droplets: start narrow inside the Menu pill, stretch while they leave, settle at the end */const m=a,w=Math.min(m.width*.5,b.width),x=m.left+(m.width-w)/2;const mid=(m.left+b.left)/2;return [{transform:`translate(${x}px,${m.top}px)`,width:w+'px',height:m.height+'px'},{transform:`translate(${mid}px,${m.top+4}px)`,width:(w*1.25)+'px',height:(m.height-8)+'px',offset:.45},B]}
  if(!o&&side){const mid=(a.left+b.left)/2;return [A,{transform:`translate(${mid}px,${a.top+4}px)`,width:(Math.min(a.width,b.width)*1.1)+'px',height:(a.height-8)+'px',offset:.55},B]}
  return [A,B]};
 GB.forEach((b,k)=>{const side=k!==1;const an=b.animate(kf(from[k],to[k],side),{duration:D,delay:o&&side?40:0,easing:E,fill:'forwards'});gooAn.push(an)});
 Promise.all(gooAn.map(a=>a.finished)).then(()=>{if(run!==gooRun)return;dock.classList.remove('dk-anim');dock.classList.add('dk-in');GOO.classList.remove('on');gooAn.forEach(a=>a.cancel());gooAn=[];setTimeout(()=>{if(run===gooRun)dock.classList.remove('dk-in')},400)}).catch(()=>{})}
/* hover intent: opens only after the pointer rests on the dock for 300ms, closes 250ms after leaving (passing over it no longer opens it) */
if(FINE){let dT=0;dock.addEventListener('mouseenter',()=>{clearTimeout(dT);dT=setTimeout(()=>setOpen(true),300)});dock.addEventListener('mouseleave',()=>{clearTimeout(dT);dT=setTimeout(()=>{if(!dock.contains(document.activeElement))setOpen(false)},250)});}
dMenu.addEventListener('click',()=>{if(innerWidth<768){openMN();return}setOpen(true);setTimeout(()=>$('#dLinks a').focus(),RM?0:300)});
dock.addEventListener('focusin',()=>{if(innerWidth>=768)setOpen(true)});
dock.addEventListener('focusout',e=>{if(!dock.contains(e.relatedTarget))setOpen(false)});
$$('#dLinks a').forEach(a=>{const show=()=>{hl.style.left=a.offsetLeft+'px';hl.style.width=a.offsetWidth+'px';hl.style.opacity=1};a.addEventListener('mouseenter',show);a.addEventListener('focus',show);a.addEventListener('click',()=>{if(!FINE)setOpen(false)})});
$('#dLinks').addEventListener('mouseleave',()=>hl.style.opacity=0);
document.addEventListener('click',e=>{if(!FINE&&!dock.contains(e.target))setOpen(false)});

/* ---------- Figma layer ---------- */
let draw=store.get('v5-draw')!=='0';
if(FINE)root.classList.add('fine');
function setDraw(v){draw=v;$('#dRul').setAttribute('aria-pressed',v);root.classList.toggle('draw',v);root.classList.toggle('cur-on',v&&!RM);$('#drawBtn').innerHTML='Drawing mode: '+(v?'on':'off')+' <kbd>R</kbd>';store.set('v5-draw',v?'1':'0');if(!v)$('#sel').style.opacity=0;req()}
$('#drawBtn').addEventListener('click',()=>setDraw(!draw));
function togGrid(){const on=$('#gridov').classList.toggle('on');$('#dGrid').setAttribute('aria-pressed',on)}
$('#gridBtn').addEventListener('click',togGrid);$('#dGrid').addEventListener('click',togGrid);$('#dRul').addEventListener('click',()=>setDraw(!draw));
const rt=$('#rt canvas'), rl=$('#rl canvas'); let mx=-1,my=-1;
function css(n){return getComputedStyle(root).getPropertyValue(n).trim()}
function drawRulers(){if(!draw||(!FINE&&!root.classList.contains('mrul')))return;const MB=!FINE,L=MB?0:20,TH=MB?14:20,dy=TH-20;const d=devicePixelRatio||1,W=innerWidth-L,H=innerHeight-20;
  const ink=css('--muted'),red=css('--red'),f='10px "Geist Mono", ui-monospace, monospace';
  const og=$('#workGrid').offsetParent?$('#workGrid'):$('#allGrid');const ox=(og.getBoundingClientRect().left)-L; // origin: container left edge
  (MB?[[rt,W,TH,true]]:[[rt,W,20,true],[rl,20,H,false]]).forEach(([c,w,h,top])=>{c.width=w*d;c.height=h*d;c.style.width=w+'px';c.style.height=h+'px';const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.fillStyle=ink;g.font=f;
    if(top){for(let x=ox%10-10;x<w;x+=10){const v=Math.round(x-ox);const big=v%100===0;g.fillRect(Math.round(x),(big?6:v%50===0?12:15)+dy,1,big?14:v%50===0?8:5);if(big&&!(mx>20&&Math.abs(x-(mx-20))<40)){g.fillText(String(v),x+5,MB?9:10)}}
      if(mx>20){g.fillStyle=red;g.fillRect(mx-20,0,1,20);g.fillText(String(Math.round(mx-20-ox)),mx-16,18)}}
    else{const sy=scrollY;for(let y=-(sy%10);y<h;y+=10){const v=Math.round(y+sy);const big=v%100===0;g.fillRect(big?6:v%50===0?12:15,Math.round(y),big?14:v%50===0?8:5,1);if(big&&!(my>20&&Math.abs(y-(my-20))<30)){g.save();g.translate(2,y+5);g.rotate(Math.PI/2);g.fillText(String(v),0,0);g.restore()}}
      if(my>20){g.fillStyle=red;g.fillRect(0,my-20,20,1);g.save();g.translate(2,my-20+5);g.rotate(Math.PI/2);g.fillText(String(Math.round(my-20+sy)),0,0);g.restore()}}});
  const rc=$('#rc');rc.textContent='';}
const sel=$('#sel'); let selEl=null;
function placeSel(){if(!selEl||!draw||!FINE){sel.style.opacity=0;return}const r=selEl.getBoundingClientRect();
  sel.classList.toggle('inv',!!selEl.closest('.room'));Object.assign(sel.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',opacity:1});
  sel.firstElementChild.innerHTML=`${selEl.dataset.frame}<em>${Math.round(r.width)} × ${Math.round(r.height)}</em>`;}

/* ---------- cursors ---------- */
const C=$('#cur'); let cx=-100,cy=-100;
if(FINE){
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;C.classList.remove('hide');
    const t=e.target.closest?e.target.closest('[data-frame]'):null;
    const ui=e.target.closest&&e.target.closest('.btn,.pill,.dock,.m-x,.frow button,#copy,.svc');
    if(ui){selEl=null}else if(t!==selEl){selEl=(t&&t.closest('#modal')===null)?t:null}
    C.classList.toggle('inv',!!(e.target.closest&&e.target.closest('.room')));
    C.classList.toggle('open',!!(e.target.closest&&e.target.closest('[data-cursor="open"]')));
    C.classList.toggle('act',!!(e.target.closest&&e.target.closest('a,button,input,textarea,select,label,[role="button"],.pill')));
    tagf.style.transform=`translate(${mx+18}px,${my+18}px)`;req();},{passive:true});
  document.addEventListener('mouseleave',()=>{C.classList.add('hide');mx=my=-1;selEl=null;req()});
}
function moveCursor(){if(!FINE)return false;const k=RM?1:.35;cx+=(mx-cx)*k;cy+=(my-cy)*k;C.style.transform=`translate3d(${cx}px,${cy}px,0)`;return Math.abs(mx-cx)+Math.abs(my-cy)>.5}

/* Vano walks in once per session */
function vano(){if(!FINE||RM||!draw)return;try{if(sessionStorage.getItem('v5-vano'))return;sessionStorage.setItem('v5-vano','1')}catch(e){}
  const V=$('#vano'),b=$('#heroCta').getBoundingClientRect();if(b.top>innerHeight)return;
  const sx=innerWidth+40,sy=innerHeight*.35,ex=b.left+b.width*.7,ey=b.top+b.height*.6,t0=performance.now(),D=1600;
  V.style.opacity=1;
  (function step(t){const p=clamp((t-t0)/D,0,1),e=1-Math.pow(1-p,4);const x=sx+(ex-sx)*e,y=sy+(ey-sy)*e+Math.sin(p*Math.PI)*-60;
    V.style.transform=`translate3d(${x}px,${y}px,0)`;if(p<1)requestAnimationFrame(step);else{V.classList.add('say');setTimeout(()=>{V.classList.remove('say');V.style.opacity=0},3600)}})(t0);}

/* ---------- hero: interactive dot field (Figma canvas grid) ---------- */
const hf=$('#hfield'),hg=hf.getContext('2d');let hW=0,hH=0,hm={x:-999,y:-999},hCol='',hInk='',hRun=false;
if(window.ResizeObserver){let rw=0,rh=0;new ResizeObserver(e=>{const r=e[0].contentRect;if(Math.abs(r.width-rw)>1||Math.abs(r.height-rh)>1){rw=r.width;rh=r.height;sizeField()}}).observe(document.getElementById('hfield'))}
function sizeField(){const r=hf.getBoundingClientRect(),d=devicePixelRatio||1;hW=r.width;hH=r.height;hf.width=hW*d;hf.height=hH*d;hg.setTransform(d,0,0,d,0,0);hCol=css('--muted');hInk=css('--ink');drawField(performance.now());}
/* design-tool icons (16×16) revealed inside enlarged dots */
/* hero icons by industry zone (2x2): iGaming | Media / Movies | Commerce */
const ci=(x,y,r)=>`M${x+r} ${y}A${r} ${r} 0 1 1 ${x-r} ${y}A${r} ${r} 0 1 1 ${x+r} ${y}Z`;
const ZN=[
 [ // iGaming / casino
  ci(4.5,11.5,2.5)+ci(11.5,11.5,2.5)+'M4.5 9C6 6 7.5 3.8 10 2M11.5 9C11 6.2 10.6 4 10 2',            // cherries
  'M2.5 2.5H13.5V13.5H2.5Z'+ci(5.5,5.5,.6)+ci(10.5,10.5,.6)+ci(8,8,.6)+ci(10.5,5.5,.6)+ci(5.5,10.5,.6), // dice
  ci(8,8,6)+ci(8,8,2.5)+'M8 2V4M8 12V14M2 8H4M12 8H14',                                              // chip
  'M4 3H12L7 13.5',                                                                                   // seven
  'M4 1.5H12V14.5H4ZM8 5.5L10 8L8 10.5L6 8Z',                                                         // card
  'M8 1.8L9.8 5.9L14.2 6.3L10.9 9.2L11.9 13.6L8 11.3L4.1 13.6L5.1 9.2L1.8 6.3L6.2 5.9Z'               // jackpot star
 ],
 [ // Media / news
  'M2 3H12V13H3.5A1.5 1.5 0 0 1 2 11.5ZM12 6H14V11.5A1.5 1.5 0 0 1 12.5 13M4.5 6H9.5M4.5 8.5H9.5M4.5 11H8', // newspaper
  'M6 3.5A2 2 0 0 1 10 3.5V7.5A2 2 0 0 1 6 7.5ZM3.5 7A4.5 4.5 0 0 0 12.5 7M8 11.5V14.5M5.5 14.5H10.5',     // mic
  'M2.5 14H13.5M4 14V9M8 14V4M12 14V7',                                                                     // bar chart
  'M3 10V7A3 3 0 0 1 6 4M3 10H6V7H3M9 10V7A3 3 0 0 1 12 4M9 10H12V7H9',                                     // quote
  ci(8,8,1)+'M5 5A4.2 4.2 0 0 0 5 11M11 5A4.2 4.2 0 0 1 11 11M3 3A7 7 0 0 0 3 13M13 3A7 7 0 0 1 13 13',     // broadcast
  'M2 12L6 8L9 10.5L14 4.5M10.5 4.5H14V8'                                                                    // trend
 ],
 [ // Movies / streaming
  ci(8,8,6)+'M6.5 5.2L11 8L6.5 10.8Z',                                                                       // play
  'M3 1.5H13V14.5H3ZM5.5 1.5V14.5M10.5 1.5V14.5M3 5H5.5M3 8H5.5M3 11H5.5M10.5 5H13M10.5 8H13M10.5 11H13', // film strip
  'M2 6.5H14V13.5H2ZM2 6.5L2.8 3H13.2L14 6.5M5.6 3L4.6 6.5M9.1 3L8.1 6.5M12.6 3L11.6 6.5',                 // clapperboard
  'M2 4H14V6.5A1.5 1.5 0 0 0 14 9.5V12H2V9.5A1.5 1.5 0 0 0 2 6.5ZM10 4V5.5M10 7.2V8.8M10 10.5V12',         // ticket
  'M2 5H10V11H2ZM10 7L14 5V11L10 9',                                                                         // camera
  ci(8,8,6)+ci(8,4.6,1.3)+ci(8,11.4,1.3)+ci(4.6,8,1.3)+ci(11.4,8,1.3)                                     // reel
 ],
 [ // E-commerce / logistics / fintech
  'M1.5 2.5H3.5L5 10.5H12.5L14 5H4.2'+ci(6,13,1)+ci(11.5,13,1),                                             // cart
  'M8 1.5L14 4.5V11.5L8 14.5L2 11.5V4.5ZM2 4.5L8 7.5L14 4.5M8 7.5V14.5',                                    // box
  'M1.5 4H10V11H1.5ZM10 6.5H12.5L14.5 9V11H10'+ci(4.5,12.3,1.3)+ci(12,12.3,1.3),                           // truck
  'M1.5 3.5H14.5V12.5H1.5ZM1.5 6.5H14.5M4 10H7',                                                            // card
  'M2 2H8L14 8L8 14L2 8Z'+ci(5,5,1),                                                                        // tag
  'M2 4.5H13V13H2ZM2 4.5L11 2V4.5M10 8H14V10.5H10Z'                                                         // wallet
 ]
].map(z=>z.map(d=>new Path2D(d)));
let hc={x:-999,y:-999},hI=0,hT=0;
function drawField(t){hg.clearRect(0,0,hW,hH);const S=28,R0=120,SIG=38;hg.lineCap='round';hg.lineJoin='round';
  const hr=hf.getBoundingClientRect();const dtx=hr.left+hW*(.5+.36*Math.sin(t/5400)),dty=Math.max(hr.top,0)+Math.min(hr.bottom,innerHeight)*(.5+.28*Math.sin(t/3800+1.3))-Math.max(hr.top,0)*.5;
  if(!FINE){if(!hTouch&&t-hTouchEnd>2000){if(RM){hT=0}else{hc.x+=(dtx-hc.x)*.06;hc.y+=(dty-hc.y)*.06;hT=1}}}
  else{/* desktop: the cursor leads; when it is away from the hero or idle for 2.5s, the same guest point as on mobile drifts */const live=hIn&&t-hMoveAt<2500;if(live){if(hUI){hT=0}else{hc.x+=(hMx-hc.x)*.35;hc.y+=(hMy-hc.y)*.35;hT=1}}else{hc.x+=(dtx-hc.x)*.04;hc.y+=(dty-hc.y)*.04;hT=1}}
  hm.x=hc.x-hr.left;hm.y=hc.y-hr.top;hI+=(hT-hI)*.16;if(Math.abs(hT-hI)<.01)hI=hT;
  for(let y=S/2;y<hH;y+=S)for(let x=S/2;x<hW;x+=S){let r=1,dx=x-hm.x,dy=y-hm.y,dd=Math.hypot(dx,dy),ox=0,oy=0,a=.32,k=0;
    if(!RM)r+=.45*Math.sin(t/1400+(x+y)/180);
    if(dd<R0&&hI>0){k=Math.exp(-(dd/SIG)*(dd/SIG))*hI;a=.32+.6*k;if(dd>0){ox=dx/dd*6*k;oy=dy/dd*6*k}}
    hg.globalAlpha=a;
    if(k>.08){const sz=6+(FINE?14:10)*k,zs=ZN[(x<hW/2?0:1)+(y<hH/2?0:2)],ic=zs[(((x/S)|0)*7+((y/S)|0)*13)%zs.length];hg.save();hg.translate(x+ox-sz/2,y+oy-sz/2);hg.scale(sz/16,sz/16);
      hg.strokeStyle=hInk;hg.lineWidth=1.5;hg.stroke(ic);hg.restore();continue}
    hg.fillStyle=hCol;hg.beginPath();hg.arc(x+ox,y+oy,Math.max(.4,r),0,6.283);hg.fill();}
  hg.globalAlpha=1;}
let hTouch=false,hTouchEnd=-1e9,hLast=0;
function fieldLoopM(t){if(t-hLast>=33&&scrollY<heroEl.offsetHeight&&!document.hidden){hLast=t;drawField(t)}requestAnimationFrame(fieldLoopM)}
function fieldLoop(t){if(scrollY<heroEl.offsetHeight&&!document.hidden)drawField(t);requestAnimationFrame(fieldLoop)}
let hMx=0,hMy=0,hIn=false,hUI=false,hMoveAt=-1e9;
const heroEl=$('#hero');if(!RM&&FINE){addEventListener('mousemove',e=>{hMx=e.clientX;hMy=e.clientY;const r=hf.getBoundingClientRect();hIn=e.clientY>=r.top&&e.clientY<=r.bottom&&e.clientX>=r.left&&e.clientX<=r.right&&scrollY<heroEl.offsetHeight;hUI=!!(e.target.closest&&e.target.closest('a,button,input,textarea,label,.pill,.dock'));hMoveAt=performance.now()},{passive:true});document.addEventListener('mouseleave',()=>{hIn=false});hc.x=innerWidth/2;hc.y=innerHeight/2;requestAnimationFrame(fieldLoop);}
else if(!FINE){/* touch: the finger leads; idle: an invisible guest point drifts on a loop (off with reduced motion) */
  const tp=e=>{const q=e.touches[0];if(!q)return;hc.x=q.clientX;hc.y=q.clientY;hT=1;hTouch=true};
  heroEl.addEventListener('touchstart',e=>{if(e.target.closest('a,button,.dock'))return;tp(e)},{passive:true});
  heroEl.addEventListener('touchmove',tp,{passive:true});
  const te=()=>{if(!hTouch)return;hTouch=false;hTouchEnd=performance.now();if(RM)hT=0};heroEl.addEventListener('touchend',te);heroEl.addEventListener('touchcancel',te);
  hc.x=innerWidth/2;hc.y=innerHeight/2;requestAnimationFrame(fieldLoopM);}
$('#dTheme').addEventListener('click',()=>setTimeout(()=>{hCol=css('--muted');hInk=css('--ink');drawField(performance.now())},700));

/* ---------- scroll-driven ---------- */
const hero=$('#hero'),heroIn=$('#heroIn'),cards=$$('.svc'),qs=$$('.q'),arts=$$('.work .art');
const foot=$('.over>.foot'),fSp=$('#footSpace');
function layout(){const vh=innerHeight;circ.hidden=RM||innerWidth<768;{const D=Math.ceil(Math.hypot(innerWidth,vh)*1.05);circB.style.width=circB.style.height=D+'px';const AB=$('#apCircB');if(AB)AB.style.width=AB.style.height=D+'px';}sizeField();hero.style.top=Math.min(0,vh-hero.offsetHeight)+'px';['#work','#services'].forEach(q=>{const W=$(q);W.style.top=Math.min(0,vh-W.offsetHeight)+'px';});fSp.style.height=foot.offsetHeight+'px';
  cards.forEach((c,i)=>{c.style.top=(96+i*24)+'px'});}
const circ=$('#circ'),circB=$('#circB'),circT=$('#circT'),wipe=$('#wipe'),wipeC=$('#wipeC');
const secs=$$('.over>.sec:not(.foot)');
function onScroll(){const vh=innerHeight;
  /* Work's top 50vh is see-through so it can sit on the circle; once Work is pinned (tall screens) the circle has scrolled away, so make it solid */
  {const W=document.getElementById('work');if(W){const st=parseFloat(W.style.top)||0;W.classList.toggle('w-solid',W.getBoundingClientRect().top<=st+1&&scrollY>W.offsetTop-vh)}}
  if(!circ.hidden){const r=circ.getBoundingClientRect(),H=r.height*140/240,T=r.top+r.height-H,p=clamp((vh-T)/H,0,1);circB.style.transform=`translate(-50%,-50%) scale(${Math.pow(Math.min(1,p/.62),1.5)})`;circT.style.transform='translateY(-50%)';circT.style.opacity=clamp((p-.35)/.2,0,1);}
  {const AC=$('#apCirc'),AB=$('#apCircB'),AT=$('#apCircT'),A=$('#approach'),SV=$('#services');if(AC&&AC.offsetParent){const r=AC.getBoundingClientRect(),H=r.height*140/240,T=r.top+r.height-H,p=clamp((vh-T)/H,0,1),k=Math.min(1,p/.62);AB.style.transform=`translate(-50%,-50%) scale(${Math.pow(k,1.5)})`;AT.style.opacity=clamp((p-.35)/.2,0,1);if(SV)SV.style.filter=k>0?`brightness(${1-.3*k})`:'';A.classList.toggle('w-solid',A.getBoundingClientRect().top<-vh*.5+1)}}
  [['#work','#services'],['#services','#approach']].filter(([u,o])=>!(o==='#approach'&&$('#apCirc')&&$('#apCirc').offsetParent)).forEach(([u,o])=>{const W=$(u),S=$(o);if(W&&S&&!RM&&S.offsetParent){const q=clamp(1-S.getBoundingClientRect().top/vh,0,1);W.style.transform='';W.style.filter=q>0?`brightness(${1-.3*q})`:''}});
  // circle wipe: next section's colour grows from the boundary until it fills the screen
  {let on=false;if(!RM){const vs=secs.filter(x=>x.offsetParent);for(let i=1;i<vs.length;i++){const t=vs[i].getBoundingClientRect().top;if(vs[i].id!=='services'&&vs[i].id!=='approach'&&t>0&&t<vh&&vs[i].classList.contains('room')!==vs[i-1].classList.contains('room')){
      const p=1-t/vh,R2=(p*p)*Math.hypot(innerWidth/2,vh)*1.02;wipe.style.height=t+'px';wipeC.style.top=t+'px';wipeC.style.width=wipeC.style.height=(2*R2)+'px';wipeC.style.background=getComputedStyle(vs[i]).backgroundColor;on=true;break}}}
   if(!on)wipe.style.height='0px';}
  const fs=fSp.getBoundingClientRect().top<vh+40;foot.classList.toggle('show',fs);hero.style.visibility=fs?'hidden':'';
  // hero shrinks as Work slides over
  const wt=$('#work').getBoundingClientRect().top, p=clamp(1-wt/vh,0,1);
  if(!RM){heroIn.style.transform=`scale(${1-.06*p})`;heroIn.style.opacity=1-.6*p;}
  if(RM)return;
  // parallax inside work images
  arts.forEach(a=>{const r=a.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const d=clamp(((r.top+r.height/2)-vh/2)*-.08,-30,30);a.style.transform=`translate3d(0,${d}px,0)`});
  // stacked service cards
  // depth = how many cards already lie on top of this one (fractional while they slide in)
  const tops=cards.map(c=>c.getBoundingClientRect().top);
  cards.forEach((c,i)=>{let d=0;const h=c.offsetHeight;for(let j=i+1;j<cards.length;j++){d+=clamp(1-(tops[j]-tops[i]-24*(j-i))/h,0,1)}
    c.style.transform='';c.firstElementChild.style.opacity=Math.min(.12*d,.24)});
  // testimonials straighten
  qs.forEach(q=>{const r=q.getBoundingClientRect();const k=clamp((r.top-vh*.3)/(vh*.6),0,1);q.style.transform=`rotate(${(+q.dataset.r)*k}deg) translateY(${k*24}px)`});}

let raf=0; function req(){if(!raf)raf=requestAnimationFrame(frame)}
function frame(){raf=0;onScroll();drawRulers();placeSel();if(moveCursor())req();}
addEventListener('scroll',req,{passive:true});
let rz; addEventListener('resize',()=>{frameName(true);layout();clearTimeout(rz);rz=setTimeout(req,50);req()});
layout(); setDraw(draw); req();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{layout();req()});
setTimeout(vano,1400);
/* MIC-41: count up 1400ms easeOutQuart when 60% visible */
if(!RM&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);const el=en.target,n=+el.dataset.count,t0=performance.now();
  (function st(t){const p=clamp((t-t0)/1400,0,1),e=1-Math.pow(1-p,4);el.textContent=Math.round(n*e);if(p<1)requestAnimationFrame(st)})(t0)}),{threshold:.6});$$('[data-count]').forEach(el=>io.observe(el));}
})();


/* headline fills the full container width: widest line = 100% */
(function(){const h=document.querySelector('.h-big');if(!h)return;
const pr=document.createElement('div');pr.setAttribute('aria-hidden','true');pr.style.cssText='position:fixed;left:0;top:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none';document.body.appendChild(pr);const SH=()=>pr.offsetHeight||innerHeight;let fw=-1,fh=-1;
function fit(){fw=innerWidth;fh=SH();if(innerWidth<768){/* mobile: text flows, largest size that still fits in 3 lines */let lo=16,hi=64;for(let k=0;k<12;k++){const m=(lo+hi)/2;h.style.fontSize=m+'px';(h.getBoundingClientRect().height<=m*3.3?lo=m:hi=m)}h.style.fontSize=Math.floor(lo*10)/10+'px';return}h.style.fontSize='20px';const spans=[...h.querySelectorAll('.ln>span')];const w=Math.max(...spans.map(s=>s.scrollWidth||s.getBoundingClientRect().width));const cw=h.clientWidth;if(w>0){let f=Math.max(28,Math.floor(20*cw/w*.985*100)/100);h.style.fontSize=f+'px';for(let k=0;k<4;k++){const r=h.getBoundingClientRect().right;if(!spans.some(x=>x.getBoundingClientRect().right>r+.5))break;f*=.98;h.style.fontSize=f.toFixed(2)+'px'}const W=h.closest('.wrap');if(W){const mh=W.style.minHeight;W.style.minHeight='0';const vh=SH();for(let k=0;k<6;k++){const ov=W.scrollHeight-vh;if(ov<=1||f<=40)break;const lh=h.offsetHeight/f;f=Math.max(40,f-ov/lh-.5);h.style.fontSize=f.toFixed(2)+'px'}W.style.minHeight=mh}}}
fit();addEventListener('resize',()=>{if(Math.abs(innerWidth-fw)>1||Math.abs(SH()-fh)>1)fit()});if(window.ResizeObserver){let lw=0,raf=0;const sp=[...h.querySelectorAll('.ln>span')];let lws=[];const snap=()=>{lws=sp.map(x=>x.offsetWidth)};const ro=new ResizeObserver(()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const cw=h.clientWidth;const ch=sp.some((x,i)=>Math.abs(x.offsetWidth-(lws[i]||0))>1);if(Math.abs(cw-lw)>1||ch){lw=cw;fit();snap()}})});snap();ro.observe(h);sp.forEach(x=>ro.observe(x))}if(document.fonts){document.fonts.ready.then(fit);document.fonts.addEventListener('loadingdone',fit)}new MutationObserver(()=>{fit();if(document.fonts)document.fonts.ready.then(fit)}).observe(h,{subtree:true,characterData:true,childList:true});})();

/* language toggle in dock (EN / KA), KA = draft copy */
(function(){const B=document.getElementById('dLang');
const st={get(){try{return localStorage.getItem('v5-lang')}catch(e){return null}},set(v){try{localStorage.setItem('v5-lang',v)}catch(e){}}};
function setLang(l){document.documentElement.lang=l;const tip=l==='en'?'ქართული':'English';B.dataset.tip=tip;B.setAttribute('lang',l==='en'?'ka':'en');B.setAttribute('aria-label',l==='en'?'ქართული (Switch to Georgian)':'English (ენის შეცვლა)');const T=document.getElementById('dTip');if(T&&T.classList.contains('on'))T.firstChild.textContent=tip;
document.querySelectorAll('[data-ka]').forEach(el=>{if(el.dataset.en==null)el.dataset.en=el.textContent;el.textContent=l==='ka'?el.dataset.ka:el.dataset.en});
document.querySelectorAll('[data-ka-label]').forEach(el=>{if(el.dataset.enLabel==null)el.dataset.enLabel=el.getAttribute('aria-label');el.setAttribute('aria-label',l==='ka'?el.dataset.kaLabel:el.dataset.enLabel)});st.set(l)}
B.addEventListener('click',()=>setLang(document.documentElement.lang==='ka'?'en':'ka'));setLang(st.get()==='ka'?'ka':'en');})();

/* dock tooltips: icon-only buttons show their name on hover / focus */
(function(){const d=document.getElementById('dock'),t=document.getElementById('dTip');let tm;
const fine=matchMedia('(hover:hover) and (pointer:fine)');
function show(b){if(!fine.matches&&!b.matches(':focus-visible'))return;clearTimeout(tm);tm=setTimeout(()=>{t.textContent='';t.append(document.createTextNode(b.dataset.tip));if(b.dataset.key){const k=document.createElement('kbd');k.textContent=b.dataset.key;t.append(k)}const r=b.getBoundingClientRect(),dr=d.getBoundingClientRect();t.style.left=(r.left+r.width/2-dr.left)+'px';t.style.bottom=(dr.bottom-r.top+10)+'px';t.classList.add('on')},120)}
function hide(){clearTimeout(tm);t.classList.remove('on')}
d.querySelectorAll('[data-tip]').forEach(b=>{b.addEventListener('mouseenter',()=>show(b));b.addEventListener('mouseleave',hide);b.addEventListener('focus',()=>{if(b.matches(':focus-visible'))show(b)});b.addEventListener('blur',hide)});d.addEventListener('mouseleave',hide);})();

/* reveal work cards on scroll */
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;const g=document.getElementById('workGrid');if(!g)return;
document.documentElement.classList.add('rv-on');const cards=[...g.querySelectorAll('.card')];
const io=new IntersectionObserver(es=>{let k=0;es.forEach(en=>{if(!en.isIntersecting)return;en.target.style.setProperty('--d',(k++*90)+'ms');en.target.classList.add('in');io.unobserve(en.target)})},{threshold:0,rootMargin:'0px 0px 10% 0px'});
cards.forEach(c=>io.observe(c));})();

/* hash router: "#/work" shows the all-projects page; anything else is Home */
(function(){const R=document.documentElement;
function route(){const h=location.hash;if(h==='#/work'&&window.PAGE!=='work'){location.replace('work.html');return}const w=window.PAGE==='work',a=h==='#/approach'&&!w;const was=R.classList.contains('r-work')||R.classList.contains('r-ap');R.classList.toggle('r-work',w);R.classList.toggle('r-ap',a);
if((w||a))scrollTo(0,0);else if(was){const h=location.hash&&location.hash.length>2?document.querySelector(location.hash):null;h?h.scrollIntoView():scrollTo(0,0)}
dispatchEvent(new Event('resize'))}
addEventListener('hashchange',route);route();})();

/* How I work: active phase drives the sticky stage */
(function(){const st=document.getElementById('apStage'),lb=document.getElementById('apLbl'),chs=[...document.querySelectorAll('.ap-ch')];if(!st)return;
const names=chs.map(c=>c.querySelector('.mono').textContent+' · '+c.querySelector('h3').textContent);
function set(i){st.dataset.step=i;chs.forEach((c,j)=>c.classList.toggle('on',j===i));lb.textContent=names[i]}
let cur=-1,raf=0;
/* active phase = the last one whose top has passed 55% of the screen; above the first one it stays Strategy (fixes Strategy looking disabled when scrolling back up) */
function pick(){raf=0;const y=innerHeight*.55;let i=0;chs.forEach((c,j)=>{if(c.getBoundingClientRect().top<y)i=j});if(i!==cur){cur=i;set(i)}}
set(0);cur=0;addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(pick)},{passive:true});addEventListener('resize',pick);pick();})();

/* mobile full-screen menu */
(function(){const N=document.getElementById('mnav'),X=document.getElementById('mnX'),M=document.getElementById('dMenu');[...N.querySelectorAll('.mn-l li')].forEach((li,i)=>li.style.setProperty('--i',i));
let last=null;
window.openMN=function(){const r=M.getBoundingClientRect();N.style.setProperty('--mx',(r.left+r.width/2)+'px');N.style.setProperty('--my',(r.top+r.height/2)+'px');N.hidden=false;document.documentElement.classList.add('mn-lock');M.setAttribute('aria-expanded','true');last=document.activeElement;requestAnimationFrame(()=>requestAnimationFrame(()=>{N.classList.add('on');setTimeout(()=>X.focus(),300)}))};
function closeMN(then){N.classList.remove('on');M.setAttribute('aria-expanded','false');document.documentElement.classList.remove('mn-lock');const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;setTimeout(()=>{N.hidden=true;if(then)then();else if(last)last.focus()},rm?0:600)}
X.addEventListener('click',()=>closeMN());
N.querySelectorAll('.mn-l a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const h=a.getAttribute('href');closeMN(()=>{if(h.startsWith('#/'))location.hash=h;else{if(location.hash.startsWith('#/'))location.hash=h;else{const t=document.querySelector(h);t&&t.scrollIntoView()}}})}));
const R=document.documentElement,gB=N.querySelector('[data-act=grid]'),rB=N.querySelector('[data-act=rul]');
function sync(){gB.setAttribute('aria-pressed',document.getElementById('gridov').classList.contains('on'));rB.setAttribute('aria-pressed',R.classList.contains('mrul')&&R.classList.contains('draw'))}
N.querySelectorAll('.mn-btn').forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.act;
  if(a==='lang')document.getElementById('dLang').click();else if(a==='theme'){const r=b.getBoundingClientRect();window.vtOrigin={x:r.left+r.width/2,y:r.top+r.height/2};document.getElementById('dTheme').click()}
  else if(a==='grid')document.getElementById('dGrid').click();
  else if(a==='rul'){const on=!(R.classList.contains('mrul')&&R.classList.contains('draw'));R.classList.toggle('mrul',on);if(on&&!R.classList.contains('draw'))document.getElementById('dRul').click();dispatchEvent(new Event('resize'))}
  sync()}));
M.addEventListener('click',sync);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!N.hidden)closeMN()});
const c3=document.getElementById('clk3');const tick=()=>{c3.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tbilisi',hour:'2-digit',minute:'2-digit'}).format(new Date())};tick();setInterval(tick,15000);})();
/* ---------- How I work timeline + pricing dot-matrix ---------- */
(function(){const tr=document.getElementById('tlTrack');const RMq=matchMedia('(prefers-reduced-motion: reduce)');
const L=()=>document.documentElement.lang==='ka'?'ka':'en';
const S=[
 {k:['Week 1','კვირა 1'],t:['Discovery & brief','Discovery და ბრიფი'],d:['Kick-off call, product audit, audience and 5 to 7 competitor apps. One brief, signed by both sides.','Kick-off შეხვედრა, პროდუქტის აუდიტი, აუდიტორია და 5-7 კონკურენტის ანალიზი. ერთი ბრიფი, ორივე მხრიდან დადასტურებული.']},
 {k:['Week 2','კვირა 2'],t:['Structure','სტრუქტურა'],d:['User flows, sitemap and the full screen list. Your team reviews a low-fi version before any pixels.','User flows, sitemap და ეკრანების სრული სია. გუნდი low-fi ვერსიას განიხილავს, სანამ საბოლოო UI-ზე გადავალთ.']},
 {k:['Weeks 3-5','კვირა 3-5'],t:['UI design','UI დიზაინი'],d:['Wireframes grow into final screens on one component library, with real content and every edge case.','Wireframe-ები საბოლოო ეკრანებად იქცევა ერთიან component library-ზე, რეალური კონტენტით და ყველა edge case-ით.']},
 {k:['Week 6','კვირა 6'],t:['Prototype & handoff','Prototype და handoff'],d:['Clickable flows for testing and demos. Notion handoff, exported assets and a walkthrough with your developers.','Clickable flow-ები ტესტირებისა და დემოსთვის. Handoff Notion-ში, assets და შეხვედრა დეველოპერებთან.']},
 {k:['After launch','გაშვების შემდეგ'],t:['Visual QA','ვიზუალური QA'],d:['I compare the build with the design and log every mismatch, so what ships is what we agreed.','აწყობილ პროდუქტს დიზაინს ვადარებ და ყველა აცდენას ვაფიქსირებ, რომ გაშვებული ვერსია შეთანხმებულს ემთხვეოდეს.']}];
const st=[0,1/7,2/7,5/7,6/7,1],n=S.length;
if(tr){const tk=document.getElementById('tlTicks'),mk=document.getElementById('tlMark'),tag=document.getElementById('tlTag'),lb=document.getElementById('tlLabels'),cp=document.getElementById('tlCopy'),K=document.getElementById('tlK'),T=document.getElementById('tlT'),D=document.getElementById('tlD');
 let ticks=[],B=[],cur=-1,N=0,raf=0;
 function build(){const nn=innerWidth<768?48:112;if(nn===N)return;N=nn;tk.innerHTML='';ticks=[];B=[];const bi=st.slice(0,n).map(p=>Math.round(p*(N-1)));for(let j=0;j<N;j++){const i=document.createElement('i');tk.appendChild(i);ticks.push(i);B.push(bi.includes(j))}}
 lb.innerHTML=S.map((s,i)=>`<button type="button" data-i="${i}" style="left:${st[i]*100}%"></button>`).join('');const bs=[...lb.children];
 bs.forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i,r=tr.getBoundingClientRect(),y=scrollY+r.top+(i+.02)/n*(tr.offsetHeight-innerHeight);scrollTo({top:y,behavior:RMq.matches?'auto':'smooth'})}));
 function text(i){const l=L()==='ka'?1:0,s=S[i];K.textContent=`${s.k[l]} · ${String(i+1).padStart(2,'0')} / ${String(n).padStart(2,'0')}`;T.textContent=s.t[l];D.textContent=s.d[l];tag.textContent=s.k[l];bs.forEach((b,j)=>{b.textContent=S[j].k[l];b.classList.toggle('on',j===i)})}
 function setStep(i){text(i);cp.classList.remove('sw');void cp.offsetWidth;cp.classList.add('sw')}
 function render(){raf=0;const r=tr.getBoundingClientRect(),vh=innerHeight,sp=Math.max(1,tr.offsetHeight-vh),s=Math.min(1,Math.max(0,-r.top/sp)),x=Math.min(s*n,n-1e-6),i=Math.floor(x),f=x-i,pos=st[i]+f*(st[i+1]-st[i]);
  mk.style.left=(pos*100)+'%';tag.style.transform=`translateX(${-Math.min(100,Math.max(0,(pos-.08)/.84*100))}%)`;tag.style.left='50%';const w=.045;for(let j=0;j<N;j++){const d=j/(N-1)-pos,g=Math.exp(-(d*d)/(2*w*w));ticks[j].style.height=((B[j]?40:12)+44*g)+'px';ticks[j].style.opacity=Math.max(B[j]?.6:.25,g)}
  if(i!==cur){cur=i;setStep(i)}}
 const req=()=>{if(!raf)raf=requestAnimationFrame(render)};build();text(0);render();
 addEventListener('scroll',req,{passive:true});addEventListener('resize',()=>{build();req()});
 new MutationObserver(()=>{if(cur>=0)text(cur)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}
/* dot-matrix prices: 5x7 glyphs */
const G={'0':'.###.#...##..###.#.###..##...#.###.','1':'..#...##....#....#....#....#...###.','2':'.###.#...#....#...#...#...#...#####','3':'####.....#....#.###.....#....#####.','4':'...#...##..#.#.#..#.#####...#....#.','5':'######....####.....#....##...#.###.','6':'..##..#...#....####.#...##...#.###.','7':'#####....#...#...#...#....#....#...','8':'.###.#...##...#.###.#...##...#.###.','9':'.###.#...##...#.####....#...#..##..','$':'..#...#####.#...###...#.#####...#..','₾':'.###.#...##.#.##.#.##.#..#.#..#####',',':'...........##.',' ':'..............'};
function dm(str,c){const cols=[];[...str].forEach((ch,k)=>{const g=G[ch];if(!g)return;const w=g.length/7;if(k)cols.push(null);for(let x=0;x<w;x++){const col=[];for(let y=0;y<7;y++)col.push(g[y*w+x]==='#');cols.push(col)}});
 let out='';cols.forEach((col,x)=>{if(!col)return;col.forEach((on,y)=>{out+=`<circle cx="${(x+.5)*c}" cy="${(y+.5)*c}" r="${c*.36}"${on?'':' opacity=".1"'}/>`})});
 return `<svg width="${cols.length*c}" height="${7*c}" viewBox="0 0 ${cols.length*c} ${7*c}" fill="currentColor" aria-hidden="true">${out}</svg>`}
const P=[...document.querySelectorAll('.pr-dm')];
function prices(){const l=L(),c=innerWidth<768?5:7;P.forEach(e=>{e.innerHTML=dm(e.dataset['p'+(l==='ka'?'Ka':'En')],c);e.setAttribute('role','img');e.setAttribute('aria-label',e.dataset['l'+(l==='ka'?'Ka':'En')])})}
if(P.length){prices();let pw=innerWidth<768;addEventListener('resize',()=>{const m=innerWidth<768;if(m!==pw){pw=m;prices()}});new MutationObserver(prices).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}
})();
/* run What I do visuals only while visible */
(function(){const v=[...document.querySelectorAll('.vz')];if(!('IntersectionObserver' in window)){v.forEach(e=>e.classList.add('run'));return}const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('run',e.isIntersecting)),{threshold:.15});v.forEach(e=>io.observe(e))})();
/* What I do tabs */
(function(){const T=document.getElementById('svTabs');if(!T)return;const tabs=[...T.querySelectorAll('.svt')],hl=document.getElementById('svHl'),W=T.parentElement;
function place(t){hl.style.width=t.offsetWidth+'px';hl.style.transform=`translateX(${t.offsetLeft}px)`}
function sel(i,focus){tabs.forEach((t,j)=>{const on=j===i,pn=document.getElementById(t.getAttribute('aria-controls'));t.classList.toggle('on',on);t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;pn.classList.toggle('on',on);pn.hidden=!on});place(tabs[i]);if(focus)tabs[i].focus();const t=tabs[i],l=t.offsetLeft-24,r=t.offsetLeft+t.offsetWidth+24;if(l<W.scrollLeft||r>W.scrollLeft+W.clientWidth)W.scrollTo({left:l,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(i));t.addEventListener('keydown',e=>{const k=e.key;let j=null;if(k==='ArrowRight')j=(i+1)%tabs.length;else if(k==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;else if(k==='Home')j=0;else if(k==='End')j=tabs.length-1;if(j!=null){e.preventDefault();sel(j,true)}})});
document.querySelectorAll('.svp-more[data-soon]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const fit=()=>place(tabs.find(t=>t.classList.contains('on'))||tabs[0]);fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);})();
/* What I do: auto-advance for variants A / B (7s, pauses on mouse hover / keyboard focus / off-screen / hidden tab; off with reduced motion).
   Robust to rotation, resize and touch: hover only counts for a real mouse, focus only for keyboard focus, and the bar restarts whenever it could have ended unseen */
(function(){const S=document.getElementById('services');if(!S)return;const RMq=matchMedia('(prefers-reduced-motion: reduce)');let vis=false,hov=false,foc=false,ended=false,was=null;
const tabs=[...S.querySelectorAll('.svt')];const on=()=>Math.max(0,tabs.findIndex(t=>t.classList.contains('on')));
const auto=()=>(S.classList.contains('sv-a')||S.classList.contains('sv-b'))&&innerWidth>=1024&&!RMq.matches&&!S.classList.contains('sv-scroll');
const restart=()=>{ended=false;const pg=tabs[on()].querySelector('.pg');if(!pg)return;pg.classList.add('rs');void pg.offsetWidth;pg.classList.remove('rs')};
const upd=()=>{S.classList.toggle('sv-paused',!vis||hov||foc||document.hidden);const a=auto();if(a!==was){was=a;if(a)restart()}else if(a&&ended&&vis&&!document.hidden)restart()};
[S.querySelector('.sv-tabs'),...S.querySelectorAll('.svp .viz')].forEach(el=>{if(!el)return;el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hov=true;upd()}});el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hov=false;upd()}})});
S.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){hov=false;foc=false;upd()}},{passive:true});
S.addEventListener('focusin',e=>{let k=false;try{k=e.target.matches(':focus-visible')}catch(_){}foc=k;upd()});S.addEventListener('focusout',()=>{foc=false;upd()});
new IntersectionObserver(es=>{vis=es[0].isIntersecting;upd()},{threshold:[0,.3]}).observe(S);
document.addEventListener('visibilitychange',upd);
let rz=0;const onRz=()=>{clearTimeout(rz);rz=setTimeout(()=>{hov=false;upd();if(auto())restart()},250)};addEventListener('resize',onRz);addEventListener('orientationchange',onRz);
S.addEventListener('click',e=>{if(e.target.closest('.svt'))ended=false});
S.addEventListener('animationend',e=>{if(e.animationName!=='svPg')return;if(!auto()||!vis||document.hidden){ended=true;return}const i=on();tabs[(i+1)%tabs.length].click()});
upd();})();
/* What I do on <1024px: each panel moves under its own service row (accordion); back into the panel on desktop */
(function(){const T=document.getElementById('svTabs'),P=document.getElementById('svPanel');if(!T||!P)return;const items=[...T.querySelectorAll('.svi')];let m=null;
function arrange(){const mm=innerWidth<1024;if(mm===m)return;m=mm;items.forEach(it=>{const pn=document.getElementById(it.querySelector('.svt').getAttribute('aria-controls'));if(mm)it.after(pn);else P.appendChild(pn)})}
arrange();addEventListener('resize',arrange);
document.querySelectorAll('.sva[data-soon]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));})();

/* What I do tabs: always one line; scale font down to the widest label */
(function(){const S=document.getElementById('services');if(!S)return;const bs=[...S.querySelectorAll('.svt')];if(!bs.length)return;const mq=matchMedia('(min-width:1024px)');
function fit(){bs.forEach(b=>b.style.fontSize='');if(!mq.matches||!S.classList.contains('sv-a')){S.classList.remove('sv-fit');return}S.classList.add('sv-fit');const base=parseFloat(getComputedStyle(bs[0]).fontSize);let k=1;bs.forEach(b=>{const n=b.scrollWidth,c=b.clientWidth;if(c>0&&n>c+.5)k=Math.min(k,c/n)});if(k<1){let f=Math.max(18,Math.floor(base*k*10)/10);bs.forEach(b=>b.style.fontSize=f+'px');for(let i=0;i<6&&bs.some(b=>b.scrollWidth>b.clientWidth+.5)&&f>18;i++){f=Math.max(18,f-1);bs.forEach(b=>b.style.fontSize=f+'px')}}}
let raf=0;const go=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;fit()})};fit();addEventListener('resize',go);if(document.fonts)document.fonts.ready.then(fit);if(window.ResizeObserver)new ResizeObserver(go).observe(S.querySelector('.sv-tabs')||S);new MutationObserver(go).observe(S,{subtree:true,characterData:true});})();

/* What I do: scroll drives the tabs on lg+ (variant A / B) */
(function(){const S=document.getElementById('services'),K=document.getElementById('svTrack');if(!S||!K)return;const tabs=[...S.querySelectorAll('.svt')];if(!tabs.length)return;
const STEP=60;let cur=-1,inner=false,raf=0;
const act=()=>K.offsetParent!==null&&(S.classList.contains('sv-a')||S.classList.contains('sv-b'));
const size=()=>{K.style.height=(tabs.length*STEP)+'vh'};size();
function upd(){raf=0;const on=act();S.classList.toggle('sv-scroll',on);if(!on){tabs.forEach(t=>t.style.removeProperty('--f'));return}
 const vh=innerHeight,r=K.getBoundingClientRect(),H=r.height||1,s=Math.min(1,Math.max(0,(vh-r.top)/H)),x=Math.min(s*tabs.length,tabs.length-1e-6),i=Math.floor(x),f=s>=1?1:x-i;
 if(!tabs[i].classList.contains('on')){inner=true;tabs[i].click();inner=false}cur=i;
 tabs.forEach((t,j)=>t.style.setProperty('--f',j===i?f.toFixed(4):(j<i?1:0)))}
const req=()=>{if(!raf)raf=requestAnimationFrame(upd)};
tabs.forEach((t,i)=>t.addEventListener('click',()=>{if(inner||!act())return;const r=K.getBoundingClientRect(),y=scrollY+r.top-innerHeight+(i/tabs.length)*r.height+2;scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}));
addEventListener('scroll',req,{passive:true});addEventListener('resize',()=>{size();req()});upd();})();

/* What I do (lg+): put the visual in the vertical centre of the screen, without touching the title or the dock */
(function(){const S=document.getElementById('services');if(!S)return;const B=S.querySelector('.sv-body'),Hd=S.querySelector('.sec-h');if(!B||!Hd)return;let raf=0;
function fit(){raf=0;B.style.marginTop='';if(innerWidth<1024||!S.classList.contains('sv-a'))return;const v=S.querySelector('.svp.on .vz')||S.querySelector('.vz');if(!v)return;
 const st=S.getBoundingClientRect().top,vh=Math.min(innerHeight,S.offsetHeight),c=v.getBoundingClientRect().top-st+v.offsetHeight/2,bt=B.getBoundingClientRect().top-st,bb=B.getBoundingClientRect().bottom-st,hb=Hd.getBoundingClientRect().bottom-st;
 let d=vh/2-c;d=Math.min(d,innerHeight-88-bb);d=Math.max(d,hb+32-bt);const m=parseFloat(getComputedStyle(B).marginTop)||0;B.style.marginTop=Math.max(0,m+d)+'px'}
const go=()=>{if(!raf)raf=requestAnimationFrame(fit)};fit();addEventListener('resize',go);if(document.fonts)document.fonts.ready.then(go);setTimeout(go,600);})();

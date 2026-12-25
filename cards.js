// ---------- Cartridge deck: rack -> slot-in console -> CRT boot ----------
(function(){
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const deck=document.getElementById('deck'),rack=document.getElementById('rack'),cunit=document.getElementById('cunit'),
      crt=document.getElementById('crt'),crtidle=document.getElementById('crtidle'),crtlog=document.getElementById('crtlog'),
      crtinfo=document.getElementById('crtinfo'),slotcart=document.getElementById('slotcart');
if(!rack||!deck)return;

const PRODS=[
  ['Meta Box','Create apps with AI','#27e39a','MetaBox','metabox','Describe an app or mini game, get it built. The flagship of the lab.','https://play.google.com/store/apps/details?id=com.metaframe.metabox','live'],
  ['Neurodivergence','Consciousness','#e8e8e8','Neurodivergence','neurodivergence','Exploring how different minds work and building for them.','https://play.google.com/store/apps/details?id=com.metaframe.neurodivergence','live'],
  ['Mindhouse','AI study companion','#FF5C1A','Mindhouse','mindhouse','A study partner that adapts to how you learn.','https://play.google.com/store/apps/details?id=com.metaframe.mindhouse','live'],
  ['Divergent AI','Think differently','#a84dff','Divergentai','divergentai','An AI that embraces non-linear thinking.','https://play.google.com/store/apps/details?id=com.metaframe.divergentai','live'],
  ['FocusTabs','Stay in flow','#FF5C1A','FocusTabs','focustabs','Tame your tabs, protect your attention.','https://play.google.com/store/apps/details?id=com.melihcandemir.focustabs','live'],
  ['Mindbook Lite','Lightweight notes','#27e39a','Mindbook-Lite','mindbooklite','Fast, minimal, distraction-free notes.','https://play.google.com/store/apps/details?id=com.melihcandemir.mindbook.free','live'],
  ['Mindbook','Markdown cloud notes','#3d8bff','MindbookPro','mindbook','Markdown notes that follow you across devices.','https://play.google.com/store/apps/details?id=com.melihcandemir.mindbook','live'],
  ['RetroDeck OS','100-in-1 Retro Console & OS','#94B07C','RetroDeck','retrodeck','Authentic Nokia 3310 OS firmware, 100-in-1 60FPS retro arcade cartridges, 9-provider BYOK AI, live WAP browser and real-time piezo ringtone synthesizer.','https://github.com/neurodivergent-dev/retrodeck-arcade','live'],
  ['CyberDeck OS','First Programmable Launcher','#00f0ff','CyberDeck','cyberdeck','The first mobile programmable launcher — live TSX/XML widget studio, autonomous coding agent, 60FPS WebGL hyper-shaders, terminal telemetry and procedural synth.','https://play.google.com/store/apps/details?id=com.metaframe.cyberdeck','live'],
  ['UPS Control','Power Monitor & AI Telemetry','#00E5FF','UPSControl','upscontrol','Real-time UPS battery, AC voltage and load monitor with outage alerts, event timeline and 9-provider BYOK AI diagnostics.','https://play.google.com/store/apps/details?id=com.metaframe.upscore','live'],
  ['Black Box','Offline Notification Archive','#FF5500','BlackBox','blackbox','Zero-internet local notification black box — captures auto-cleared alerts, searches history, and protects privacy in an industrial OLED shell.','https://play.google.com/store/apps/details?id=com.metaframe.blackbox','live'],
  ['Pocket Synthesizer','Offline Polyphonic Synth','#F2501A','PocketSynthizer','pocketsynth','100% offline OP-1 hardware-styled synth — 1-bit OLED oscilloscope, resonant LP/HP filter, ADSR, LFO, echo, step arpeggiator and 44.1kHz WAV tape export.','https://play.google.com/store/apps/details?id=com.metaframe.pocketsynth','live'],
  ['Pocket Chord','12-String Chord Instrument','#D9A441','PocketChord','pocketchord','Tactile 12-string Omnichord-inspired pocket instrument — 15 acoustic & vocal voices, 12 vintage rhythms with Auto-Bass, brushed-brass strumplate, 16 cassettes and Stereo WAV export.','https://play.google.com/store/apps/details?id=com.metaframe.pocketchord','live']
].map((p,i)=>({name:p[0],tag:p[1],color:p[2],icon:p[3],slug:p[4],desc:p[5],url:p[6],status:p[7]||'live',i}));
const cid=p=>`MF-${String(p.i+1).padStart(2,'0')}`;

// one cartridge face, reused by the rack, the slot and the flight clone
function body(p){
  const d=document.createElement('div');d.className='cbody';
  // single long words (e.g. "Neurodivergence") can't wrap -> flag them for a smaller fit
  const lw=Math.max(...p.name.split(/\s+/).map(w=>w.length));
  const soon=p.status==='coming soon'?'<span class="csoon">SOON</span>':'';
  d.innerHTML=`<img class="cico" src="icons/${p.icon}.png" alt="" loading="lazy"><span class="cid">${cid(p)}</span>${soon}<b class="cname${lw>11?' long':''}">${p.name}</b><span class="ctag">${p.tag}</span><i class="notch"></i>`;
  return d;
}
function infoObj(p){return{id:cid(p),index:p.i,name:p.name,tag:p.tag,desc:p.desc,color:p.color,icon:'icons/'+p.icon+'.png',url:p.url,status:p.status}}

const carts=PRODS.map(p=>{
  const b=document.createElement('button');
  b.type='button';b.className='cart reveal';
  b.style.setProperty('--c',p.color);b.style.setProperty('--d',(p.i*.07)+'s');
  b.dataset.cursor='insert';
  b.setAttribute('aria-label',`insert cartridge ${cid(p)}: ${p.name}`);
  b.append(body(p));
  b.onclick=()=>insert(p.i);
  rack.append(b);
  return b;
});

// spring tilt on rack cartridges (fine desktop pointers only, runs on demand)
const fine=matchMedia('(pointer:fine)').matches;
const K=.1,D=.78;let tiltRaf=0;
const S=carts.map(c=>{
  const st={rx:0,ry:0,vx:0,vy:0,tx:0,ty:0,hi:0,thi:0,px:50,py:30,tpx:50,tpy:30,active:false};
  if(fine&&!reduce){
    c.addEventListener('pointermove',e=>{
      const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      st.ty=(x-.5)*18;st.tx=-(y-.5)*15;st.tpx=x*100;st.tpy=y*100;st.thi=1;st.active=true;
      if(!tiltRaf)tiltRaf=requestAnimationFrame(loop);
    });
    c.addEventListener('pointerleave',()=>{st.tx=st.ty=0;st.thi=0;st.tpx=50;st.tpy=30});
  }
  return st;
});
function loop(){
  let any=false;
  for(let i=0;i<S.length;i++){
    const s=S[i];if(!s.active)continue;
    any=true;
    s.vx=(s.vx+(s.tx-s.rx)*K)*D;s.vy=(s.vy+(s.ty-s.ry)*K)*D;
    s.rx+=s.vx;s.ry+=s.vy;
    s.hi+=(s.thi-s.hi)*.12;s.px+=(s.tpx-s.px)*.2;s.py+=(s.tpy-s.py)*.2;
    const c=carts[i];
    c.style.setProperty('--rx',s.rx.toFixed(2)+'deg');c.style.setProperty('--ry',s.ry.toFixed(2)+'deg');
    c.style.setProperty('--px',s.px.toFixed(1)+'%');c.style.setProperty('--py',s.py.toFixed(1)+'%');
    c.style.setProperty('--hi',s.hi.toFixed(3));
    if(!s.thi&&Math.abs(s.rx)+Math.abs(s.ry)+Math.abs(s.vx)+Math.abs(s.vy)<.02&&s.hi<.01)s.active=false;
  }
  tiltRaf=any?requestAnimationFrame(loop):0;
}

const snd=()=>window.__snd;
function tone(f,d,t,v,w){const s=snd();if(s&&s.on)s.tone(f,d,t,v,w)}

let cur=-1,busy=false;

function slotRect(){ // measure where the seated cartridge will sit
  slotcart.hidden=false;slotcart.style.visibility='hidden';
  const r=slotcart.getBoundingClientRect();
  slotcart.style.visibility='';slotcart.hidden=true;return r;
}
function fly(f,t,p){ // clone flies from rack rect to slot rect (or back)
  return new Promise(res=>{
    const w=document.createElement('div');w.className='fly';
    w.style.cssText=`left:${f.left}px;top:${f.top}px;width:${f.width}px;height:${f.height}px`;
    w.append(body(p));document.body.append(w);
    const dx=t.left-f.left+(t.width-f.width)/2,dy=t.top-f.top+(t.height-f.height)/2,sc=t.width/f.width;
    requestAnimationFrame(()=>requestAnimationFrame(()=>w.style.transform=`translate(${dx}px,${dy}px) scale(${sc})`));
    tone(240,.18,'sine',.03);tone(360,.16,'sine',.025,.08);
    setTimeout(()=>{w.remove();res()},reduce?0:520);
  });
}
function boot(p){
  const fast=innerWidth<=860;
  return new Promise(res=>{
    crt.classList.remove('flick');void crt.offsetWidth;crt.classList.add('flick');
    crtinfo.classList.remove('show');crtidle.classList.remove('show');
    crtlog.textContent='';crtlog.classList.add('show');
    const L=[`> scan ···· ${cid(p)} detected`,`> ${p.slug} · checksum ok · signature ok`,`> mounting /apps/${p.slug}`,`> boot complete — ready`];
    if(reduce||fast){crtlog.textContent=L.join('\n');return setTimeout(res,reduce?60:220)}
    let li=0;
    (function nl(){
      if(li>=L.length)return setTimeout(res,200);
      const line=L[li++];let ci=0;
      tone(560+li*160,.05,'square',.015);
      (function nc(){
        crtlog.textContent+=line[ci++];
        if(ci<line.length)setTimeout(nc,9);
        else{crtlog.textContent+='\n';setTimeout(nl,140)}
      })();
    })();
  });
}
function showInfo(p){
  crtlog.classList.remove('show');
  const isSoon=p.status==='coming soon';
  const ver=isSoon?'dev-preview':'1.0';
  const specMiddle=isSoon?'license · closed source':`ver · ${ver}`;
  const actBtn=isSoon
    ? `<span class="csoon-act">closed source · coming soon</span>`
    : `<a data-cursor="open" href="${p.url}" target="_blank" rel="noopener">google play &#8599;</a>`;
  crtinfo.innerHTML=`
    <div class="ihead"><span class="icid">${cid(p)}</span><div><h3>${p.name}</h3><span class="itag">${p.tag}</span></div></div>
    <p class="idesc">${p.desc}</p>
    <div class="ispec"><span>platform · android</span><span>${specMiddle}</span><span>status · ${p.status}</span></div>
    <div class="iacts">
      <button type="button" class="a3d" data-cursor="open">view in 3d</button>
      ${actBtn}
      <span class="ibar"></span>
    </div>`;
  crtinfo.querySelector('.a3d').onclick=e=>{e.stopPropagation();window.__open3D&&window.__open3D(infoObj(p))};
  crtinfo.classList.add('show');
  deck.classList.add('ready');
  tone(523,.22,'sine',.05);tone(784,.22,'sine',.04,.08);tone(1047,.3,'sine',.04,.16);
}
async function ejectCur(){
  const p=PRODS[cur],i=cur;
  deck.classList.remove('ready');
  crtinfo.classList.remove('show');crtlog.classList.remove('show');
  const from=slotcart.getBoundingClientRect();
  slotcart.hidden=true;slotcart.innerHTML='';
  const compact=innerWidth<=860;
  if(!reduce&&!compact)await fly(from,carts[i].getBoundingClientRect(),p);
  carts[i].classList.remove('out');
  cur=-1;
  updateNav();
}
async function insert(i){
  if(busy||i===cur)return;
  const compact=innerWidth<=860;
  busy=true;deck.classList.add('busy');
  const p=PRODS[i];
  deck.style.setProperty('--c',p.color);
  if(cur>-1)await ejectCur();
  cur=i;carts[i].classList.add('out');
  if(compact){
    carts[i].scrollIntoView({behavior:reduce?'auto':'smooth',inline:'center',block:'nearest'});
  }else if(!reduce){
    await fly(carts[i].getBoundingClientRect(),slotRect(),p);
  }
  slotcart.innerHTML='';slotcart.append(body(p));slotcart.hidden=false;
  slotcart.classList.remove('settle');void slotcart.offsetWidth;slotcart.classList.add('settle');
  tone(75,.28,'sine',.11);tone(150,.1,'square',.05);
  cunit.classList.remove('thud');void cunit.offsetWidth;cunit.classList.add('thud');
  updateNav();
  await boot(p);
  showInfo(p);
  deck.classList.remove('busy');busy=false;
}
slotcart.onclick=()=>{
  if(busy||cur<0)return;
  busy=true;deck.classList.add('busy');deck.classList.remove('ready');
  tone(180,.2,'sawtooth',.05);tone(90,.3,'sine',.06,.05);
  ejectCur().then(()=>{
    crtinfo.classList.remove('show');crtlog.classList.remove('show');
    crtinfo.innerHTML='';
    crtidle.classList.add('show');
    deck.classList.remove('busy');busy=false;
    updateNav();
  });
};

// deck transport controls (prev / next buttons + swipe on CRT)
const chin=cunit.querySelector('.chin');
let navCnt=null;
function updateNav(){if(navCnt)navCnt.textContent=cur>=0?`${String(cur+1).padStart(2,'0')} / ${PRODS.length}`:`-- / ${PRODS.length}`}
if(chin){
  const nav=document.createElement('div');nav.className='dnav';
  nav.innerHTML='<button type="button" aria-label="previous cartridge">&#8249;</button><span class="dcnt">--</span><button type="button" aria-label="next cartridge">&#8250;</button>';
  navCnt=nav.querySelector('.dcnt');updateNav();
  const [prevB,nextB]=nav.querySelectorAll('button');
  const step=d=>{const n=PRODS.length;insert(cur<0?0:(cur+d+n)%n)};
  prevB.onclick=()=>step(-1);nextB.onclick=()=>step(1);
  chin.insertBefore(nav,chin.querySelector('.sn'));
}
let sx=0,sy=0;
crt.addEventListener('touchstart',e=>{if(e.touches.length===1){sx=e.touches[0].clientX;sy=e.touches[0].clientY}},{passive:true});
crt.addEventListener('touchend',e=>{
  if(!e.changedTouches.length)return;
  const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
  if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.4){const n=PRODS.length;insert(cur<0?0:(cur+(dx<0?1:-1)+n)%n)}
},{passive:true});

// entrance + auto-boot the first cartridge when the deck scrolls into view
const vio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');vio.unobserve(e.target)}}),{threshold:.15});
carts.forEach(c=>vio.observe(c));
let booted=false;
const dio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting||booted)return;
  booted=true;dio.disconnect();
  setTimeout(()=>{if(cur<0&&!busy)insert(0)},reduce?100:600);
}),{threshold:.3});
dio.observe(deck);
})();

/* =====================================================================
   i18n
   ===================================================================== */
const EN={
 's.eye':'Water puppetry · Vietnam',
 's.p':'Step into the puppet pavilion on the lake. When you touch in, a wordless folk melody will drift across the water.',
 's.enter':'Enter the water pavilion','s.mute':'Enter without music',
 'brand.sub':'Water puppetry','nav.about':'About','nav.stories':'Stories','nav.teu':'Chú Tễu','nav.shows':'Showtimes',
 'a.eye':'Living heritage · Since the 12th century',
 'a.h1':'Water puppetry<br><em>the soul of rice on a lake</em>',
 'a.lead':'A folk stage art born in the flooded paddies of the Red River Delta: the water is the stage, and lacquered wooden puppets tell the stories of the village.',
 'a.view':'View the act','a.cta1':'Explore the stories','a.cta2':'See showtimes','a.cta3':'Ask Chú Tễu',
 'a.capk':'SCENE::PROCESSION',
 'a.cap':'A red swallow-tail flag leads, followed by a smiling figure with clasped hands, a bearer of the five-colour festival banner, a figure carrying an offering tray on his head, and at the rear a carved red lacquer palanquin gliding over the dark lake, its reflection shimmering on the water.',
 'a.s1eye':'Three layers of heritage',
 'a.s1h':'Water, bamboo and fig wood <em>telling stories together</em>',
 'a.c1h':'Rice civilisation','a.c1p':'Water puppetry was born where farmers already stood knee-deep in their fields. Planting, herding buffalo, fishing, chasing ducks: village life retold through laughter.',
 'a.c2h':'The pavilion & hidden rods','a.c2p':'A puppet house stands in the middle of the lake behind a bamboo screen. Puppeteers stand in the water and move the puppets with bamboo rods and strings hidden below the surface, so they seem to swim and dance on their own.',
 'a.c3h':'Fig wood & lacquer','a.c3p':'The puppets are carved from fig wood, light and water-resistant, then lacquered and gilded. Vermilion, bronze gold and jade stand out against the dark water.',
 'a.rk':'Field → lake','a.rh':'From the paddy to the stage','a.rp':'Before they became characters, farmers in conical hats bent over to plant row after row of seedlings. Water puppetry keeps that stoop, that rhythm of the hands, on the lake.',
 'a.d_eye':'Đông Sơn motifs','a.dh':'The bronze drum <em>sets the rhythm of the interface</em>',
 'a.dp':'A many-rayed star at the centre, rings of flying Lạc birds, zigzag bands and dots: Đông Sơn bronze drum patterns form the backbone of this site, turning slowly like the cycle of the harvest.',
 'a.f1b':'Red River Delta','a.f1s':'Cradle of water puppetry','a.f2b':'Fig wood','a.f2s':'The traditional material','a.f3b':'45 minutes','a.f3s':'One show in Ho Chi Minh City','a.f4b':'Live','a.f4s':'Music and voices performed on the spot',
 'a.endh':'Ready to visit the <em>water pavilion?</em>','a.endp':'Check showtimes and ticket prices in Ho Chi Minh City, or let Chú Tễu guide you.',
 'st.eye':'Acts & characters','st.h1':'Acts','st.lead':'Every act is a short chapter of village life. Pick a card to open its details, or switch to the Wheel layout and drag to meet each character.',
 'st.vm':'Layout','st.vm_grid':'Grid','st.vm_list':'List','st.vm_wheel':'Wheel','st.more':'Details','st.see':'What to watch · listen for','st.view':'View',
 'st.hint':'Drag · Scroll · Tap','st.ask':'Ask Chú Tễu',
 'st.t_eye':'A short history','st.t_h':'Nearly nine centuries <em>on the water</em>',
 'st.t1h':'The Lý dynasty','st.t1p':'Water puppetry takes shape in village life in the Red River Delta. The Sùng Thiện Diên Linh stele (1121) is often cited as one of the earliest records.',
 'st.t2h':'Village troupes','st.t2p':'Each village had its own troupe, performing on the village pond on festival days after the harvest. The craft was passed on within the community.',
 'st.t3h':'Onto the stage','st.t3p':'After 1954, water puppetry entered professional training and performance, with dedicated theatres and trade schools.',
 'st.t4y':'TODAY','st.t4h':'Reaching visitors','st.t4p':'Theatres in Hanoi and Ho Chi Minh City perform regularly, with live music and voices, often with an introduction for international audiences.',
 'st.c_eye':'The craft','st.c_h':'Three steps <em>to breathe life into wood</em>',
 'st.c1h':'Carving fig wood','st.c1p':'Light, water-resistant fig wood is carved into bodies, heads and arms. A single puppet can weigh anything from a few kilos to over ten.',
 'st.c2h':'Lacquer & gilding','st.c2p':'Several coats of lacquer protect the wood from water, then red, gold and green are painted on. Faces are drawn to read from afar under stage light.',
 'st.c3h':'Controlling underwater','st.c3p':'Puppeteers stand behind a bamboo screen, immersed in water, using rods and hidden strings to make the puppets walk, bow, dance and spout water.',
 't.eye':'Virtual heritage ambassador','t.lead':'The character who opens every water puppet show now works as your guide. Ask anything: what the puppets are made of, who moves them, which act is funniest, where to watch.',
 't.drag':'Drag to turn · Tap to ripple','t.g1':'Wave','t.g2':'Nod','t.g3':'Swing fan',
 't.note':'Chú Tễu answers with AI and can make mistakes; for showtimes and prices see the Showtimes page or the official ticket sites.','t.ph':'Ask Chú Tễu about water puppetry…',
 'sh.eye':'Theatres & Showtimes','sh.h1':'Showtimes','sh.lead':'Two places to watch water puppetry in Ho Chi Minh City. Every show runs 45 minutes. Open Google Maps for directions, or go to the official ticket page to pick a slot.',
 'sh.note':'Showtimes and prices are compiled from public sources and may change by day, season, programme or sales channel. Please check the official ticket page before you go.',
 'sh.k1h':'Arrive 15 minutes early','sh.k1p':'To collect tickets, settle in and pick the best view before the curtain rises.',
 'sh.k2h':'Front rows may get splashed','sh.k2p':'The puppets splash quite hard in the funny acts; be prepared if you sit close to the stage.',
 'sh.k3h':'Vietnamese dialogue','sh.k3p':'The visuals and music are easy to follow; many theatres have an English leaflet. Ask at the ticket desk.',
 'f.p':'A digital space recreating Vietnamese water puppetry in a cinematic language: night water, red lacquer, bronze gold and bronze-drum patterns.',
 'f.nav':'Navigate','f.more':'Notes','f.m1':'The background music is an original pentatonic melody, synthesised live in your browser.','m.tog':'Music on / off',
 'pr.t':'You\'ve been at the pavilion','pal.ph':'Search pages, acts, commands…'
};
function initI18n(){
  $$('[data-i],[data-ih]').forEach(el=>{el._k=el.dataset.i||el.dataset.ih;el._vi=el.innerHTML});
  $$('[data-iph]').forEach(el=>{el._k=el.dataset.iph;el._vi=el.placeholder});
}
function applyI18n(){
  $$('[data-i],[data-ih]').forEach(el=>{el.innerHTML=LANG==='vi'?el._vi:(EN[el._k]??el._vi)});
  $$('[data-iph]').forEach(el=>{el.placeholder=LANG==='vi'?el._vi:(EN[el._k]??el._vi)});
}
function setLang(l){
  LANG=l;store.set('td-lang',l);document.documentElement.lang=l;
  applyI18n();
  $$('.lang span').forEach(s=>s.classList.toggle('on',s.dataset.l===l));
  $('#ftLang').textContent=l.toUpperCase();
  Dial.relang();Hero.relang();Cards.relang();renderVenues();renderToday();Chat.relang();Pal.rebuild();updateStrip();
}

/* =====================================================================
   Theme · strip · clock · fps · presence
   ===================================================================== */
function setTheme(t){
  document.documentElement.dataset.theme=t;store.set('td-theme',t);
  $$('.seg button').forEach(b=>b.classList.toggle('on',b.dataset.act==='theme-'+t));
}
function updateStrip(){
  const d=new Date(),m=d.getMonth()+1,y=d.getFullYear();
  $('#stBook').innerHTML=`${T('LỊCH','SHOWS')}::<b>${LANG==='vi'?'T':'M'}${m}/${y}</b>`;
  $('#stMusic').innerHTML=`${T('NHẠC','MUSIC')}::<b>${Music.on?'ON':'OFF'}</b>`;
  $('#muBtn').classList.toggle('playing',Music.on);$$('.m-mu').forEach(e=>e.textContent=Music.on?'ON':'OFF');
  $('#muBtn').setAttribute('aria-pressed',Music.on);
}
function startClocks(){
  const clk=$('#clock'),pt=$('#pTime'),t0=Date.now();
  const f=()=>{
    try{clk.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Ho_Chi_Minh',hour12:false})}catch(e){clk.textContent=new Date().toLocaleTimeString()}
    const s=Math.floor((Date.now()-t0)/1000);pt.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
    $$('.m-clock').forEach(e=>e.textContent=clk.textContent.slice(0,5));$$('.m-time').forEach(e=>e.textContent=pt.textContent);
  };f();setInterval(f,1000);
  let n=0,last=performance.now();const fp=$('#fps');
  (function loop(now){n++;if(now-last>=1000){fp.textContent=String(Math.min(n,120));$$('.m-fps').forEach(e=>e.textContent=fp.textContent);n=0;last=now}requestAnimationFrame(loop)})(last);
}

/* =====================================================================
   Water ripples on pointer (canvas overlay)
   ===================================================================== */
const Rip=(()=>{
  const cv=$('#rip'),ctx=cv.getContext('2d');let W=0,H=0,rings=[],raf=0,lx=-99,ly=-99,lt=0;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
  function add(x,y,big){if(reduce)return;const now=performance.now(),n=big?3:1;for(let i=0;i<n;i++)rings.push({x,y,t:now+i*150,max:big?(190-i*34):64,life:big?1700:1000});if(!raf)raf=requestAnimationFrame(frame)}
  function frame(now){
    ctx.clearRect(0,0,W,H);rings=rings.filter(r=>now-r.t<r.life);
    const light=document.documentElement.dataset.theme==='light',col=light?'138,97,0':'255,232,160';
    for(const r of rings){
      const a=(now-r.t)/r.life;if(a<0)continue;const e=1-Math.pow(1-a,2.6),rad=r.max*e;
      ctx.beginPath();ctx.ellipse(r.x,r.y,rad,rad*.46,0,0,6.2832);ctx.lineWidth=2.4*(1-a)+.4;ctx.strokeStyle=`rgba(${col},${.6*(1-a)})`;ctx.stroke();
      ctx.beginPath();ctx.ellipse(r.x,r.y,rad*.66,rad*.66*.46,0,0,6.2832);ctx.lineWidth=1.2*(1-a)+.2;ctx.strokeStyle=`rgba(${col},${.35*(1-a)})`;ctx.stroke();
    }
    raf=rings.length?requestAnimationFrame(frame):0;
  }
  addEventListener('resize',size);size();
  addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const now=performance.now();if(now-lt>70&&Math.hypot(e.clientX-lx,e.clientY-ly)>42){add(e.clientX,e.clientY,false);lx=e.clientX;ly=e.clientY;lt=now}},{passive:true});
  addEventListener('pointerdown',e=>add(e.clientX,e.clientY,true),{passive:true});
  return{add};
})();

/* =====================================================================
   Router + ripple page transition
   ===================================================================== */
const PAGES=['about','stories','teu','shows'];let cur=null,wiping=false,pendingAsk=null,pendingFocus=null;
const TITLES={about:['Giới thiệu','About'],stories:['Câu chuyện','Stories'],teu:['Chú Tễu','Chú Tễu'],shows:['Lịch diễn','Showtimes']};
function closeMenu(){$('#nav').classList.remove('open');const b=$('#menuBtn');b.setAttribute('aria-expanded','false');b.innerHTML='<svg><use href="#i-menu"/></svg>'}
function show(name){
  if(!PAGES.includes(name))name='about';
  $$('.page').forEach(p=>p.classList.toggle('on',p.id==='p-'+name));
  $$('.nav a').forEach(a=>a.classList.toggle('on',a.dataset.go===name));
  const was=cur;cur=name;window.scrollTo(0,0);
  document.title=`${TITLES[name][LANG==='vi'?0:1]} · Thủy Đình`;
  Dial.run(name==='stories');Teu3D.run(name==='teu');Hero.run(name==='about');
  if(name==='stories')Dial.layout();
  if(name==='stories'&&pendingFocus){const id=pendingFocus;pendingFocus=null;setTimeout(()=>Cards.focus(id),900)}
  if(name==='teu'&&pendingAsk){const q=pendingAsk;pendingAsk=null;setTimeout(()=>Chat.ask(q),700)}
  closeMenu();
  watchReveals();
}
function wipe(x,y,mid){
  const w=$('#wipe');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){mid();return}
  wiping=true;
  const R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))*1.05,c0=`circle(0px at ${x}px ${y}px)`,c1=`circle(${R}px at ${x}px ${y}px)`;
  Rip.add(x,y,true);
  const a=w.animate([{clipPath:c0},{clipPath:c1}],{duration:480,easing:'cubic-bezier(.55,0,.25,1)',fill:'forwards'});
  a.onfinish=()=>{mid();
    const b=w.animate([{clipPath:c1},{clipPath:c0}],{duration:640,easing:'cubic-bezier(.55,0,.25,1)',fill:'forwards'});
    b.onfinish=()=>{w.getAnimations().forEach(z=>z.cancel());wiping=false}};
}
function go(name,ev){
  if(wiping)return;
  if(name===cur){window.scrollTo({top:0,behavior:'smooth'});return}
  const x=ev&&ev.clientX?ev.clientX:innerWidth/2,y=ev&&ev.clientY?ev.clientY:innerHeight/2;
  wipe(x,y,()=>{location.hash=name;if(cur!==name)show(name)});
}
addEventListener('hashchange',()=>{const n=location.hash.slice(1);if(n!==cur&&!wiping)show(n)});

/* reveal on scroll */
let io=null;
function watchReveals(){
  const els=$$('.reveal:not(.in)');
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -6% 0px'});
  els.forEach(e=>io.observe(e));
}

/* =====================================================================
   Stories list + interactive dial
   ===================================================================== */
const Dial=(()=>{
  const el=$('#dial'),nodesEl=$('#nodes'),ringBg=$('#ringBg'),pv=$('#pv'),pvArt=$('#pvArt'),pvRefl=$('#pvRefl'),info=$('#info'),listEl=$('#list'),filtersEl=$('#filters');
  let items=[],nodes=[],angle=0,vel=0,target=null,drag=false,act=-1,running=false,raf=0,filter='all';
  let cx=0,cy=0,lastA=0,lastX=0,downX=0,downY=0,downNode=null,moved=0;
  const st=()=>360/Math.max(items.length,1);
  const pad=n=>String(n).padStart(2,'0');

  function renderFilters(){
    filtersEl.innerHTML=Object.keys(CATS).map(k=>`<button class="tag${k===filter?' on':''}" role="tab" aria-selected="${k===filter}" data-f="${k}">${CATS[k][LANG]}</button>`).join('');
  }
  function renderList(){
    listEl.innerHTML=items.map((s,i)=>`<li><button class="li${i===act?' on':''}" data-n="${i}"><span class="n">${pad(i+1)}</span><span class="t">${s[LANG].t}</span><span class="c">${CATS[s.cat][LANG]}</span></button></li>`).join('');
    $('#lhTitle').textContent=T('2026 :: Tích trò','2026 :: Acts');$('#lhCount').textContent=pad(items.length);
  }
  function build(){
    items=STORIES.filter(s=>filter==='all'||s.cat===filter);
    nodesEl.innerHTML=items.map((s,i)=>`<div class="node" data-n="${i}" role="option" aria-label="${s[LANG].t}">${artSVG(s.id)}</div>`).join('');
    nodes=$$('.node',nodesEl);
    if(!ringBg.firstChild)ringBg.innerHTML=drumSVG();
    angle=0;vel=0;target=null;act=-1;renderList();layout();
  }
  function paint(i){
    const s=items[i];if(!s)return;
    const art=artSVG(s.id);pvArt.innerHTML=art;pvRefl.innerHTML=art;
    pv.classList.remove('swap');void pv.offsetWidth;pv.classList.add('swap');
    info.innerHTML=`<div class="k">${pad(i+1)} / ${pad(items.length)} · ${CATS[s.cat][LANG]}</div><h3>${s[LANG].t}</h3><p>${s[LANG].d}</p>`;
  }
  function setActive(i){
    act=i;nodes.forEach((n,k)=>n.classList.toggle('act',k===i));
    $$('.li',listEl).forEach((b,k)=>b.classList.toggle('on',k===i));
    paint(i);
  }
  function layout(){
    const n=items.length;if(!n)return;
    const R=el.clientWidth*.4,s=360/n;let best=0,bd=999;
    nodes.forEach((nd,i)=>{
      const a=i*s+angle,rel=((a%360)+360)%360,dist=Math.min(rel,360-rel);
      if(dist<bd){bd=dist;best=i}
      const r=(a-90)*Math.PI/180,k=Math.max(0,1-dist/70);
      nd.style.transform=`translate(${(Math.cos(r)*R).toFixed(1)}px,${(Math.sin(r)*R).toFixed(1)}px) rotate(${((rel>180?rel-360:rel)*.22).toFixed(1)}deg) scale(${(1+.3*k).toFixed(3)})`;
      nd.style.opacity=(.5+.5*k).toFixed(2);nd.style.zIndex=Math.round(k*10);
    });
    if(ringBg.firstChild)ringBg.firstChild.style.transform=`rotate(${(angle*.55).toFixed(2)}deg)`;
    if(best!==act)setActive(best);
  }
  function tick(){
    raf=0;if(!running)return;
    if(!drag){
      if(target!==null){angle+=(target-angle)*.11;if(Math.abs(target-angle)<.04){angle=target;target=null}}
      else if(Math.abs(vel)>.03){angle+=vel;vel*=.945}
      else if(vel!==0){vel=0;target=Math.round(angle/st())*st()}
    }
    layout();
    if(drag||target!==null||Math.abs(vel)>.03)raf=requestAnimationFrame(tick);
  }
  const start=()=>{if(!raf&&running)raf=requestAnimationFrame(tick)};
  function snapTo(i){ // rotate so item i is at the top, via the shortest path
    const s=st(),k=Math.round((angle+i*s)/360);target=-i*s+360*k;vel=0;start();
  }
  function step(dir){const s=st();target=Math.round(angle/s)*s-dir*s;vel=0;start()}

  /* input */
  el.addEventListener('pointerdown',e=>{
    drag=true;target=null;vel=0;moved=0;el.classList.add('drag');
    const r=el.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;
    lastA=Math.atan2(e.clientY-cy,e.clientX-cx);lastX=e.clientX;downX=e.clientX;downY=e.clientY;downNode=e.target.closest&&e.target.closest('.node');
    try{el.setPointerCapture(e.pointerId)}catch(_){}start();
  });
  el.addEventListener('pointermove',e=>{
    if(!drag)return;let d;
    if(e.pointerType==='touch'){d=(e.clientX-lastX)*.42;lastX=e.clientX}
    else{const a=Math.atan2(e.clientY-cy,e.clientX-cx);d=(a-lastA)*180/Math.PI;if(d>180)d-=360;if(d<-180)d+=360;lastA=a}
    angle+=d;vel=vel*.45+d*.55;moved+=Math.abs(d);
  });
  const up=e=>{
    if(!drag)return;drag=false;el.classList.remove('drag');
    if(Math.hypot(e.clientX-downX,e.clientY-downY)<6&&downNode){snapTo(+downNode.dataset.n)}
    else if(Math.abs(vel)<.5){target=Math.round(angle/st())*st()}
    start();
  };
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('wheel',e=>{
    const d=Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(!d)return;
    e.preventDefault();target=null;vel=Math.max(-9,Math.min(9,vel+d*.035));start();
  },{passive:false});
  el.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();step(1)}
    if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();step(-1)}
  });
  $('#dNext').onclick=()=>step(1);$('#dPrev').onclick=()=>step(-1);
  listEl.addEventListener('click',e=>{const b=e.target.closest('.li');if(b)snapTo(+b.dataset.n)});
  filtersEl.addEventListener('click',e=>{const b=e.target.closest('.tag');if(!b)return;filter=b.dataset.f;renderFilters();build()});
  $('#askBtn').onclick=()=>{const s=items[act];if(s){pendingAsk=s[LANG].q;go('teu')}};
  addEventListener('resize',()=>{if(running)layout()});

  return{
    init(){renderFilters();build()},
    run(on){running=on;if(on){layout();start()}},
    layout,
    relang(){renderFilters();renderList();if(items[act]){$$('.node',nodesEl).forEach((n,i)=>n.setAttribute('aria-label',items[i][LANG].t));paint(act);$$('.li',listEl).forEach((b,k)=>b.classList.toggle('on',k===act))}},
    focus(id){const i=items.findIndex(s=>s.id===id);if(i>=0)snapTo(i)},
    reset(){filter='all';renderFilters();build()},
    filter:()=>filter,
    current:()=>items[act]
  };
})();

/* =====================================================================
   Showtimes
   ===================================================================== */
function vnDay(){
  try{return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Date().toLocaleDateString('en-US',{timeZone:'Asia/Ho_Chi_Minh',weekday:'short'}))}catch(e){return new Date().getDay()}
}
const DAYS={vi:['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'],en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']};
function renderToday(){
  const d=vnDay(),we=d===0||d===6;
  $('#todayTxt').innerHTML=LANG==='vi'
   ?`<b>Hôm nay · ${DAYS.vi[d]}:</b> Rồng Vàng có các suất tối hằng ngày; Phương Nam ${we?'<b>có lịch cuối tuần</b>':'thường chỉ diễn Thứ Bảy &amp; Chủ Nhật'}.`
   :`<b>Today · ${DAYS.en[d]}:</b> Golden Dragon has evening shows daily; Phương Nam ${we?'<b>has its weekend shows</b>':'usually only performs on Saturdays &amp; Sundays'}.`;
}
function renderVenues(){
  const we=(vnDay()===0||vnDay()===6);
  $('#venues').innerHTML=VENUES.map(v=>{
    const L=(k)=>v[k][LANG],open=!v.weekend||we;
    return `<article class="card venue reveal in">
    <div class="vh"><div class="ico"><svg><use href="#i-pin"/></svg></div><div><div class="vk">${L('kind')}${open?` · <span style="color:var(--jade)">${T('hôm nay có suất','shows today')}</span>`:''}</div><h3>${L('name')}</h3></div></div>
    <div class="irow"><svg><use href="#i-pin"/></svg><div><div class="l">${T('Địa chỉ','Address')}</div><div class="v">${L('addr')}<small>${L('addrNote')}</small></div></div></div>
    <div class="irow"><svg><use href="#i-clock"/></svg><div><div class="l">${T('Giờ diễn','Showtimes')}</div><div class="v">${L('days')}<div class="times">${v.times.map(t=>`<span class="time">${t}</span>`).join('')}</div><small>${L('timeNote')}</small></div></div></div>
    <div class="irow"><svg><use href="#i-cal"/></svg><div><div class="l">${T('Thời lượng','Duration')}</div><div class="v">${L('dur')} / ${T('suất','show')}</div></div></div>
    <div class="irow"><svg><use href="#i-coin"/></svg><div><div class="l">${T('Giá vé','Tickets')}</div><div class="v"><div class="price">${L('price')}</div><small>${L('priceNote')}</small></div></div></div>
    ${v.phone?`<div class="irow"><svg><use href="#i-phone"/></svg><div><div class="l">${T('Điện thoại','Phone')}</div><div class="v">${v.phone}</div></div></div>`:''}
    <div class="acts"><a class="btn" href="${v.map}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24"><use href="#i-pin"/></svg>Google Maps</a><a class="btn red" href="${v.book}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24"><use href="#i-ticket"/></svg>${T('Trang đặt vé','Ticket page')} <svg viewBox="0 0 24 24"><use href="#i-ext"/></svg></a></div>
    </article>`}).join('');
}

/* =====================================================================
   Search / command list
   ===================================================================== */
const Pal=(()=>{
  const box=$('#pal'),inp=$('#pin'),ul=$('#plist');let all=[],list=[],sel=0;
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
  function rebuild(){
    all=[
      ...PAGES.map(p=>({l:TITLES[p][LANG==='vi'?0:1],h:T('Trang','Page'),run:()=>go(p)})),
      ...STORIES.map(s=>({l:s[LANG].t,h:T('Tích trò','Act'),run:()=>{go('stories');setTimeout(()=>Cards.focus(s.id),900)}})),
      {l:T('Đổi giao diện sáng / tối','Toggle light / dark'),h:T('Lệnh','Action'),run:()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')},
      {l:T('Chuyển Tiếng Việt ⇄ English','Switch English ⇄ Tiếng Việt'),h:T('Lệnh','Action'),run:()=>setLang(LANG==='vi'?'en':'vi')},
      {l:T('Bật / tắt nhạc nền','Toggle music'),h:T('Lệnh','Action'),run:()=>Music.toggle()},
      ...VENUES.flatMap(v=>[{l:`${v.name[LANG]} · ${T('đặt vé','tickets')}`,h:v.bookHost,href:v.book},{l:`${v.name[LANG]} · Google Maps`,h:'maps',href:v.map}])
    ];
    if(box.classList.contains('on'))draw();
  }
  function draw(){
    const q=norm(inp.value.trim());list=all.filter(c=>!q||norm(c.l+' '+c.h).includes(q));sel=Math.min(sel,Math.max(list.length-1,0));
    ul.innerHTML=list.map((c,i)=>`<li class="${i===sel?'sel':''}" data-i2="${i}">${c.href?`<a href="${c.href}" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;gap:14px;width:100%;align-items:center"><span>${c.l}</span><small>${c.h} ↗</small></a>`:`<span>${c.l}</span><small>${c.h}</small>`}</li>`).join('')||`<li><span>${T('Không tìm thấy','Nothing found')}</span></li>`;
    const s=$('.sel',ul);if(s)s.scrollIntoView({block:'nearest'});
  }
  function open(){box.classList.add('on');inp.value='';sel=0;draw();setTimeout(()=>inp.focus(),30)}
  function close(){box.classList.remove('on')}
  function run(i){const c=list[i];if(!c)return;if(c.href){const a=ul.querySelectorAll('a')[list.filter((x,j)=>j<i&&x.href).length];a&&a.click();close();return}close();c.run()}
  inp.addEventListener('input',()=>{sel=0;draw()});
  inp.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();sel=(sel+1)%Math.max(list.length,1);draw()}
    else if(e.key==='ArrowUp'){e.preventDefault();sel=(sel-1+list.length)%Math.max(list.length,1);draw()}
    else if(e.key==='Enter'){e.preventDefault();run(sel)}
  });
  ul.addEventListener('click',e=>{const li=e.target.closest('li');if(!li||!li.dataset.i2)return;if(e.target.closest('a')){close();return}run(+li.dataset.i2)});
  box.addEventListener('pointerdown',e=>{if(e.target===box)close()});
  addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();box.classList.contains('on')?close():open()}
    else if(e.key==='Escape'){close();closeMenu()}
  });
  return{open,close,rebuild};
})();


/* =====================================================================
   Effects: scramble text, featured hero, magnetic buttons
   ===================================================================== */
const REDUCED=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const scramble=(()=>{
  const G='ĂÂÊÔƠƯĐ#/+*—~',tok=new WeakMap();
  return(el,txt,D=620)=>{
    cancelAnimationFrame(tok.get(el)||0);el.setAttribute('aria-label',txt);
    if(REDUCED()){el.textContent=txt;return}
    const t0=performance.now();
    const step=t=>{
      const p=Math.min(1,(t-t0)/D),k=Math.floor(txt.length*p);let o='';
      for(let i=0;i<txt.length;i++){const ch=txt[i];o+=(ch===' '||i<k)?ch:G[(Math.random()*G.length)|0]}
      el.textContent=o;
      if(p<1)tok.set(el,requestAnimationFrame(step));else el.textContent=txt;
    };
    tok.set(el,requestAnimationFrame(step));
  };
})();

const Hero=(()=>{
  const root=$('#fhero'),cardsEl=$('#fhCards'),main=$('#fhMain'),art=$('#fhArt'),noEl=$('#fhNo'),ofEl=$('#fhOf'),titleEl=$('#fhTitle'),pillsEl=$('#fhPills'),dotsEl=$('#fhDots'),btn=$('#fhGo');
  const SL=[
    {pos:'left:3%;top:30%',r:-7,d:34,fd:6.4,dl:0},
    {pos:'right:3%;top:7%',r:6,d:22,fd:7.2,dl:-2},
    {pos:'left:14%;bottom:5%',r:5,d:48,fd:5.8,dl:-1},
    {pos:'right:8%;bottom:4%',r:-6,d:40,fd:6.8,dl:-3},
    {pos:'right:1%;top:46%',r:4,d:16,fd:7.6,dl:-4}
  ];
  const pad=n=>String(n).padStart(2,'0'),N=STORIES.length;
  let idx=0,timer=0,running=false,hold=false,tx=0,ty=0,cx=0,cy=0,raf=0;
  function init(){
    cardsEl.innerHTML=SL.map((s,k)=>`<div class="fc" data-d="${s.d}" style="${s.pos};--r:${s.r}deg"><div class="fl" style="--fd:${s.fd}s;--dl:${s.dl}s"><button class="in" type="button" tabindex="-1"><span class="art"></span><span class="cp"></span></button></div></div>`).join('');
    dotsEl.innerHTML=STORIES.map((s,i)=>`<button type="button" role="tab" data-n="${i}"></button>`).join('');
    cardsEl.addEventListener('click',e=>{const c=e.target.closest('.fc');if(c)set(+c.dataset.j,true)});
    dotsEl.addEventListener('click',e=>{const d=e.target.closest('[data-n]');if(d)set(+d.dataset.n,true)});
    btn.addEventListener('click',e=>{e.preventDefault();pendingFocus=STORIES[idx].id;go('stories',e)});
    root.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse')return;
      const r=root.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;
    });
    root.addEventListener('pointerleave',()=>{tx=ty=0});
    main.addEventListener('pointerenter',()=>{hold=true});main.addEventListener('pointerleave',()=>{hold=false});
    update();
  }
  function update(){
    const s=STORIES[idx],L=s[LANG];
    art.innerHTML=artSVG(s.id);art.setAttribute('aria-label',L.t);
    noEl.innerHTML=`<i>${pad(idx+1)}</i>`;ofEl.textContent='/ '+pad(N);
    scramble(titleEl,L.t);
    pillsEl.innerHTML=`<span>${CATS[s.cat][LANG]}</span><span>${T('Rối nước','Water puppetry')}</span>`;
    [...cardsEl.children].forEach((el,k)=>{
      const j=(idx+1+k)%N,st=STORIES[j];el.dataset.j=j;
      el.querySelector('.art').innerHTML=artSVG(st.id);el.querySelector('.cp').textContent=st[LANG].t;
    });
    [...dotsEl.children].forEach((d,i)=>{d.classList.toggle('on',i===idx);d.setAttribute('aria-selected',i===idx);d.setAttribute('aria-label',STORIES[i][LANG].t)});
  }
  function set(i,user){idx=((i%N)+N)%N;update();if(user)arm()}
  function arm(){
    clearInterval(timer);
    if(REDUCED()||!running)return;
    timer=setInterval(()=>{if(document.hidden||hold)return;set(idx+1)},4800);
  }
  function loop(){
    if(!running)return;
    const dx=tx-cx,dy=ty-cy;
    if(Math.abs(dx)>.0005||Math.abs(dy)>.0005){
      cx+=dx*.08;cy+=dy*.08;
      main.style.setProperty('--px',cx.toFixed(3));main.style.setProperty('--py',cy.toFixed(3));
      for(const el of cardsEl.children){const d=+el.dataset.d;el.style.transform=`translate3d(${(-cx*d).toFixed(1)}px,${(-cy*d).toFixed(1)}px,0)`}
    }
    raf=requestAnimationFrame(loop);
  }
  function run(on){
    if(on===running)return;running=on;
    if(on){arm();if(!REDUCED())loop()}else{clearInterval(timer);cancelAnimationFrame(raf)}
  }
  return{init,run,relang:update,set};
})();

(function magnet(){
  if(REDUCED()||matchMedia('(hover: none)').matches)return;
  let el=null;
  const reset=b=>{if(b){b.style.setProperty('--mx','0px');b.style.setProperty('--my','0px')}};
  document.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    const b=e.target.closest?e.target.closest('.btn'):null;
    if(b!==el){reset(el);el=b}
    if(!b)return;
    const r=b.getBoundingClientRect();
    b.style.setProperty('--mx',((e.clientX-r.left-r.width/2)*.2).toFixed(1)+'px');
    b.style.setProperty('--my',((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px');
  });
  document.addEventListener('pointerleave',()=>{reset(el);el=null});
})();


/* =====================================================================
   Stories: layout modes (grid / list / wheel) + detail view
   ===================================================================== */
const Cards=(()=>{
  const page=$('#p-stories'),box=$('#cards'),seg=$('#vmode'),dt=$('#detail'),art=$('#dtArt');
  const pad=n=>String(n).padStart(2,'0');
  let mode='grid',cur=null,lastFocus=null;
  const visible=()=>STORIES.filter(s=>{const f=Dial.filter();return f==='all'||s.cat===f});
  function render(){
    if(mode==='wheel'){box.className='cards';box.innerHTML='';return}
    box.className='cards '+(mode==='list'?'lst':'grid');
    box.innerHTML=visible().map((s,i)=>{const L=s[LANG];return `<article class="cd" style="--i:${i}" data-id="${s.id}" tabindex="0" role="button" aria-label="${L.t}">
      <div class="cd-art">${artSVG(s.id)}<span class="cd-n">${pad(STORIES.indexOf(s)+1)}</span></div>
      <div class="cd-b"><h3>${L.t}</h3><p>${L.d}</p><div class="cd-m"><span class="tag">${CATS[s.cat][LANG]}</span><span class="cd-go">${T('Xem','View')} →</span></div></div></article>`}).join('');
  }
  function setMode(m,keep){
    mode=m;store.set('td-vm',m);
    page.classList.remove('vm-grid','vm-list','vm-wheel');page.classList.add('vm-'+m);
    $$('button',seg).forEach(b=>{const on=b.dataset.vm===m;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
    render();
    if(m==='wheel')Dial.layout();
  }
  /* detail */
  function fill(){
    const s=STORIES.find(x=>x.id===cur);if(!s)return;
    const L=s[LANG],M=MORE[s.id][LANG],i=STORIES.indexOf(s);
    art.innerHTML=artSVG(s.id);art.setAttribute('aria-label',L.t);
    $('#dtK').textContent=`${pad(i+1)} / ${pad(STORIES.length)} · ${CATS[s.cat][LANG]}`;
    scramble($('#dtT'),L.t);
    $('#dtD').textContent=L.d;$('#dtL').textContent=M.l;
    $('#dtSee').innerHTML=M.s.map((t,k)=>`<li><b>0${k+1}</b><span>${t}</span></li>`).join('');
  }
  function open(id,x,y){
    cur=id;lastFocus=document.activeElement;
    dt.style.setProperty('--ox',(x??innerWidth/2)+'px');dt.style.setProperty('--oy',(y??innerHeight/2)+'px');
    fill();dt.classList.add('on');dt.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
    $('.dt-in',dt).scrollTop=0;setTimeout(()=>$('#dtX').focus({preventScroll:true}),60);
  }
  function close(instant){
    if(!dt.classList.contains('on'))return;
    if(instant){dt.style.transition='none';setTimeout(()=>dt.style.transition='',60)}
    dt.classList.remove('on');dt.setAttribute('aria-hidden','true');document.body.style.overflow='';
    if(lastFocus&&lastFocus.focus&&!instant)try{lastFocus.focus({preventScroll:true})}catch(_){}
  }
  function step(d){const n=STORIES.length;cur=STORIES[(STORIES.findIndex(s=>s.id===cur)+d+n)%n].id;fill()}
  function init(){
    const saved=store.get('td-vm');
    setMode(['grid','list','wheel'].includes(saved)?saved:'grid');
    seg.addEventListener('click',e=>{const b=e.target.closest('[data-vm]');if(b)setMode(b.dataset.vm)});
    $('#filters').addEventListener('click',e=>{if(e.target.closest('.tag'))render()});
    box.addEventListener('click',e=>{const c=e.target.closest('.cd');if(c)open(c.dataset.id,e.clientX||undefined,e.clientY||undefined)});
    box.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const c=e.target.closest('.cd');if(c){e.preventDefault();const r=c.getBoundingClientRect();open(c.dataset.id,r.left+r.width/2,r.top+r.height/2)}}});
    box.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||mode!=='grid')return;
      const c=e.target.closest('.cd');if(!c)return;const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      c.style.setProperty('--rx',((px-.5)*8).toFixed(2)+'deg');c.style.setProperty('--ry',((.5-py)*8).toFixed(2)+'deg');
      c.style.setProperty('--gx',(px*100).toFixed(1)+'%');c.style.setProperty('--gy',(py*100).toFixed(1)+'%');
    });
    box.addEventListener('pointerout',e=>{const c=e.target.closest('.cd');if(c&&!c.contains(e.relatedTarget)){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}});
    $('#moreBtn').addEventListener('click',e=>{const s=Dial.current();if(s)open(s.id,e.clientX||undefined,e.clientY||undefined)});
    $('#dtX').addEventListener('click',()=>close());
    $('#dtPrev').addEventListener('click',()=>step(-1));$('#dtNext').addEventListener('click',()=>step(1));
    $('#dtAsk').addEventListener('click',e=>{const s=STORIES.find(x=>x.id===cur);pendingAsk=s[LANG].q;close(true);go('teu',e)});
    $('a[data-go]',dt).addEventListener('click',()=>close(true));
    dt.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;art.style.setProperty('--px',((e.clientX/innerWidth-.5)*2).toFixed(3));art.style.setProperty('--py',((e.clientY/innerHeight-.5)*2).toFixed(3))});
    document.addEventListener('keydown',e=>{
      if(!dt.classList.contains('on'))return;
      if(e.key==='Escape')close();else if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1);
    });
  }
  return{
    init,open,close,
    relang(){render();if(dt.classList.contains('on'))fill()},
    focus(id){if(mode==='wheel')Dial.focus(id);else open(id)}
  };
})();

/* =====================================================================
   Ambience: water pavilion (thủy đình), waves, lanterns, fireflies
   ===================================================================== */
function buildAmbient(){
  const amb=$('#amb');if(!amb)return;
  const wave=(amp,per)=>{let d='M0 8';for(let x=0;x<=2000;x+=10)d+=` L${x} ${(8+Math.sin(x/per*Math.PI*2)*amp).toFixed(2)}`;return d};
  const lant=[[262,214],[338,206],[662,206],[738,214],[196,176],[804,176]].map(([x,y],i)=>`<g class="lt" style="animation-delay:${-i*.7}s"><path d="M${x} ${y-16}V${y}" stroke-width="1"/><ellipse cx="${x}" cy="${y+8}" rx="6.5" ry="8.5" fill="currentColor" fill-opacity=".55"/></g>`).join('');
  const pav=`<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M318 80C336 94 360 98 380 98H620C640 98 664 94 682 80C672 74 666 70 658 58L630 36H370L342 58C334 70 328 74 318 80Z"/>
    <path d="M370 36C360 30 356 20 362 10M630 36C640 30 644 20 638 10M470 36V26M500 36V22M530 36V26"/>
    <path d="M380 98V112M620 98V112"/>
    <path d="M150 164C176 182 214 188 252 188H748C786 188 824 182 850 164C838 158 830 152 820 138L770 112H230L180 138C170 152 162 158 150 164Z"/>
    <path d="M230 112C218 106 214 96 220 86M770 112C782 106 786 96 780 86M170 150C160 144 156 134 160 126M830 150C840 144 844 134 840 126"/>
    <path d="M262 188V270M360 188V270M640 188V270M738 188V270M440 188V270M560 188V270"/>
    <path d="M440 214Q500 196 560 214"/><path d="M440 214V270M560 214V270" stroke-width="2"/>
    <path d="M470 270V224M500 270V218M530 270V224" stroke-width=".8" stroke-opacity=".6"/>
    <path d="M222 270H778M206 278H794" stroke-width="1.2"/>
    ${lant}
  </g>`;
  const refl=`<g transform="translate(0,548) scale(1,-1)"><g class="refl" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="14 5 3 5" stroke-linecap="round" mask="url(#ambFade)">${pav.replace(/^<g[^>]*>/,'').replace(/<\/g>$/,'')}</g></g>`;
  amb.innerHTML=`<div class="glow"></div>
  <div class="pavw"><svg viewBox="0 0 1000 480" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="ambG" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/></linearGradient><mask id="ambFade" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="280"><rect x="0" y="0" width="1000" height="280" fill="url(#ambG)"/></mask></defs>${pav}${refl}</svg></div>
  <div class="water">
    <div class="wv" style="top:14%;--wd:52s;opacity:.35"><svg viewBox="0 0 2000 16" preserveAspectRatio="none"><path d="${wave(2.2,250)}" fill="none" stroke="currentColor" stroke-width="1"/></svg></div>
    <div class="wv" style="top:44%;--wd:38s;opacity:.28"><svg viewBox="0 0 2000 16" preserveAspectRatio="none"><path d="${wave(3,200)}" fill="none" stroke="currentColor" stroke-width="1"/></svg></div>
    <div class="wv" style="top:76%;--wd:30s;opacity:.22"><svg viewBox="0 0 2000 16" preserveAspectRatio="none"><path d="${wave(3.6,160)}" fill="none" stroke="currentColor" stroke-width="1"/></svg></div>
  </div>`;
  if(!REDUCED())for(let i=0;i<14;i++){
    const f=document.createElement('i');f.className='ff';
    f.style.cssText=`left:${(Math.random()*96+2).toFixed(1)}%;bottom:${(Math.random()*20+3).toFixed(1)}vh;--d:${(11+Math.random()*10).toFixed(1)}s;--dl:${(-Math.random()*16).toFixed(1)}s;--dx:${((Math.random()-.5)*90).toFixed(0)}px`;
    amb.appendChild(f);
  }
}

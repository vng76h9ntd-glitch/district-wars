/* DISTRICT WARS v15 — Supremacy 1914 Remaster Style */
'use strict';
document.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
function lockTG(){
  if (window.Telegram && window.Telegram.WebApp) {
    const tg = window.Telegram.WebApp;
    tg.ready();
    tg.expand();
    if (tg.disableVerticalSwipes) tg.disableVerticalSwipes();
  }
}
lockTG();
window.addEventListener('load', lockTG);

let snd=1,ac=null;
function bp(f,t,d){
  if(!snd)return;
  try{
    if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();
    let now=ac.currentTime,g=ac.createGain(),o=ac.createOscillator();
    if(f<300){
      o.type='triangle';o.frequency.setValueAtTime(105,now);o.frequency.exponentialRampToValueAtTime(36,now+.32);
      g.gain.setValueAtTime(.22,now);g.gain.exponentialRampToValueAtTime(.001,now+.32);
    }else if(f>580){
      o.type='sine';o.frequency.setValueAtTime(750,now);o.frequency.exponentialRampToValueAtTime(210,now+.045);
      g.gain.setValueAtTime(.05,now);g.gain.exponentialRampToValueAtTime(.001,now+.045);
    }else{
      o.type='sine';o.frequency.setValueAtTime(175,now);o.frequency.exponentialRampToValueAtTime(310,now+.14);
      g.gain.setValueAtTime(.11,now);g.gain.exponentialRampToValueAtTime(.001,now+.14);
    }
    o.connect(g);g.connect(ac.destination);o.start();o.stop(now+(f<300?.32:f>580?.045:.14));
  }catch(e){}
}

const F={
  player:{n:'Твоя банда',c:'#a4cc90',fill:'url(#grad-player)',fo:.85,flag:'#4d7a40',em:'Б',a:1,d:1,k:1,s:1},
  sport:{n:'Спортики',c:'#d38a7c',fill:'url(#grad-sport)',fo:.85,flag:'#a34a3a',em:'С',a:1.2,d:1,k:1,s:1},
  shpana:{n:'Шпана',c:'#8fb0cf',fill:'url(#grad-shpana)',fo:.85,flag:'#3f6a92',em:'Ш',a:1,d:1,k:.75,s:1},
  alko:{n:'Авторитеты',c:'#dbb777',fill:'url(#grad-alko)',fo:.85,flag:'#9c742c',em:'А',a:1,d:1.25,k:1,s:1},
  torchi:{n:'Гонщики',c:'#b79bc9',fill:'url(#grad-torchi)',fo:.85,flag:'#6b4f85',em:'Г',a:1,d:1,k:1,s:1.35},
  neutral:{n:'Нейтралы',c:'#c3c4b1',fill:'url(#grad-neutral)',fo:.78,flag:'#646958',em:'Н',a:1,d:1,k:1,s:1}
};

const N0=[
 {id:0,n:'Ботаника',x:520,y:620,o:'player',u:{i:10,h:2,v:1},r:'c',prod:'+40 MDL',cap:1,b:{s:0,a:0,w:0},l:[1,10,4],p:'340,585 350,445 380,465 440,515 535,555 620,520 665,600 645,725 520,748 400,720 350,635'},
 {id:1,n:'Вокзал',x:470,y:470,o:'neutral',u:{i:6,h:1,v:0},r:'g',prod:'+1',cap:0,b:{s:0,a:0,w:0},l:[0,2,3,4],p:'350,445 435,385 565,355 640,425 620,520 535,555 440,515 380,465'},
 {id:2,n:'Центр',x:340,y:360,o:'neutral',u:{i:8,h:2,v:1},r:'c',prod:'+40 MDL',cap:0,b:{s:1,a:0,w:0},l:[1,3,5,6],p:'245,235 390,225 445,275 435,385 350,445 285,420 305,315'},
 {id:3,n:'Рынок',x:580,y:330,o:'neutral',u:{i:7,h:1,v:0},r:'g',prod:'+4',cap:0,b:{s:0,a:0,w:0},l:[1,2,4,8],p:'445,275 500,260 625,235 690,265 770,320 800,410 730,445 640,425 565,355'},
 {id:4,n:'Промзона',x:750,y:480,o:'neutral',u:{i:6,h:1,v:1},r:'f',prod:'+4',cap:0,b:{s:0,a:1,w:0},l:[0,1,3,10],p:'730,445 800,410 815,275 900,215 900,590 815,640 735,610 620,520 640,425'},
 {id:5,n:'Телецентр',x:200,y:520,o:'neutral',u:{i:6,h:1,v:0},r:'c',prod:'+40 MDL',cap:0,b:{s:0,a:0,w:1},l:[2,6,11],p:'165,455 285,420 335,475 340,585 240,650 195,550'},
 {id:6,n:'Буюканы',x:160,y:310,o:'sport',u:{i:8,h:3,v:1},r:'g',prod:'+4',cap:1,b:{s:0,a:0,w:0},l:[2,5,7,11],p:'70,215 245,235 305,315 285,420 165,455 55,405 40,295'},
 {id:7,n:'Скулянка',x:230,y:160,o:'neutral',u:{i:5,h:1,v:0},r:'f',prod:'+4',cap:0,b:{s:0,a:0,w:0},l:[6,8],p:'90,45 335,40 380,120 350,205 245,235 120,215 65,140'},
 {id:8,n:'Рышкановка',x:470,y:170,o:'shpana',u:{i:11,h:2,v:1},r:'c',prod:'+40 MDL',cap:1,b:{s:0,a:0,w:0},l:[2,3,7,9],p:'380,40 605,45 655,130 625,235 500,260 390,225 350,205 380,120'},
 {id:9,n:'Чеканы',x:730,y:170,o:'alko',u:{i:9,h:3,v:1},r:'f',prod:'+4',cap:1,b:{s:0,a:0,w:0},l:[3,8],p:'655,45 905,65 900,215 815,275 690,265 625,235 655,130'},
 {id:10,n:'Аэропорт',x:760,y:660,o:'torchi',u:{i:8,h:2,v:2},r:'f',prod:'+4',cap:1,b:{s:0,a:0,w:0},l:[0,4],p:'735,610 815,640 900,590 900,735 765,748 665,725 645,645'},
 {id:11,n:'Дурлешты',x:90,y:470,o:'neutral',u:{i:5,h:1,v:0},r:'g',prod:'+1',cap:0,b:{s:0,a:0,w:0},l:[5,6],p:'55,405 165,455 195,550 150,660 35,650 10,510'}
];
let N=JSON.parse(JSON.stringify(N0));

let S={c:450,g:50,f:50,o:35,sel:0,atk:0,tab:'map',frz:0,m:[],wars:[],spd:1,mins:480,lastTs:Date.now(),nw:['Оперативная обстановка: война за сектора началась!'],ok:0,fk:'sport',pct:50,ai:{}};
let TARGETING=false,PCT=50,PICK_MODE=1;
const ECO_GAP=900,WAR_GAP=600,AI_GAP=1800,MARCH_BASE=1200;

const pwr=u=>u.i+u.h*2.2+u.v*3.5;
const tot=u=>u.i+u.h+u.v;
function pwrAtk(units,def){
  let p=units.i;
  p+=units.h*2.2*(def.u.i>0?1.25:1);
  p+=units.v*3.5*(def.b&&def.b.w?0.8:1);
  return p;
}
function aiBud(k){if(!S.ai[k])S.ai[k]={c:0,g:0,f:0};return S.ai[k];}
function logBattle(e){
  try{let a=JSON.parse(localStorage.getItem('dw8_logs')||'[]');a.push(e);if(a.length>50)a=a.slice(-50);localStorage.setItem('dw8_logs',JSON.stringify(a));}catch(x){}
}
function lg(s){
  const el=document.getElementById('log');if(!el)return;
  el.textContent=s;el.classList.add('show');clearTimeout(lg._t);
  lg._t=setTimeout(()=>el.classList.remove('show'),3200);
}

const svgEl=document.getElementById('svg');
const nodesEl=document.getElementById('nodes');
const markersEl=document.getElementById('markers');
const tcEl=document.getElementById('tc');
const vp=document.getElementById('vp');
const wld=document.getElementById('wld');

let cam={x:0,y:0,s:1},userMoved=false;
function acam(){wld.style.transform=`translate(${cam.x}px,${cam.y}px) scale(${cam.s})`;nodesEl.classList.toggle('zoom-far',cam.s<0.65);}
function fitView(){
  const r=vp.getBoundingClientRect(),vw=r.width,vh=r.height;
  if(!vw||!vh)return;
  const k=Math.min(vw/900,vh/750);
  cam.s=k;cam.x=(vw-900*k)/2;cam.y=(vh-750*k)/2;
  userMoved=false;acam();
}
function zoomAt(factor,cx,cy){
  const r=vp.getBoundingClientRect();
  cx=cx??r.width/2;cy=cy??r.height/2;
  const wx=(cx-cam.x)/cam.s,wy=(cy-cam.y)/cam.s;
  cam.s=Math.max(.42,Math.min(1.75,cam.s*factor));
  cam.x=cx-wx*cam.s;cam.y=cy-wy*cam.s;userMoved=true;acam();
}
const ptrs=new Map();let drag=null,pinch=null,downPos=null,dragged=false;
vp.addEventListener('pointerdown',e=>{
  if(e.target.closest('.node'))return;
  vp.setPointerCapture(e.pointerId);
  ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptrs.size===1){drag={sx:e.clientX,sy:e.clientY,cx:cam.x,cy:cam.y};dragged=false;downPos={x:e.clientX,y:e.clientY};pinch=null;}
  else if(ptrs.size===2){const a=[...ptrs.values()];pinch={d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),s:cam.s};drag=null;}
});
vp.addEventListener('pointermove',e=>{
  if(!ptrs.has(e.pointerId))return;
  ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptrs.size===2&&pinch){
    const a=[...ptrs.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
    if(pinch.d>0){
      const r=vp.getBoundingClientRect(),mx=(a[0].x+a[1].x)/2-r.left,my=(a[0].y+a[1].y)/2-r.top;
      const ns=Math.max(.42,Math.min(1.75,pinch.s*d/pinch.d));
      const wx=(mx-cam.x)/cam.s,wy=(my-cam.y)/cam.s;
      cam.s=ns;cam.x=mx-wx*ns;cam.y=my-wy*ns;userMoved=true;acam();
    }
    dragged=true;
  }else if(ptrs.size===1&&drag){
    const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;
    if(Math.hypot(dx,dy)>4)dragged=true;
    cam.x=drag.cx+dx;cam.y=drag.cy+dy;userMoved=true;acam();
  }
});
function ptrEnd(e){
  if(!ptrs.has(e.pointerId))return;
  if(ptrs.size===1&&!dragged&&downPos){
    const el=document.elementFromPoint(e.clientX,e.clientY);
    const sec=el&&el.closest?el.closest('.provf'):null;
    if(sec)onProvClick(+sec.dataset.id);
  }
  ptrs.delete(e.pointerId);
  if(ptrs.size<2)pinch=null;
  if(ptrs.size===0){drag=null;downPos=null;setTimeout(()=>{dragged=false;},0);}
}
vp.addEventListener('pointerup',ptrEnd);
vp.addEventListener('pointercancel',ptrEnd);
vp.addEventListener('wheel',e=>{
  e.preventDefault();const r=vp.getBoundingClientRect();
  zoomAt(e.deltaY<0?1.12:.89,e.clientX-r.left,e.clientY-r.top);
},{passive:false});
document.getElementById('zp').onclick=()=>zoomAt(1.2);
document.getElementById('zm').onclick=()=>zoomAt(.83);
document.getElementById('zr').onclick=()=>fitView();
window.addEventListener('resize',()=>{if(!userMoved)fitView();});
function drawBase(){
  const roads=[];const seen=new Set();
  N.forEach(a=>a.l.forEach(b=>{
    const key=Math.min(a.id,b)+'-'+Math.max(a.id,b);if(seen.has(key))return;seen.add(key);
    const bb=N[b];
    roads.push(`<line class="road-c" x1="${a.x}" y1="${a.y}" x2="${bb.x}" y2="${bb.y}" stroke="rgba(15,18,12,0.55)" stroke-width="3" stroke-linecap="round"/><line class="road" x1="${a.x}" y1="${a.y}" x2="${bb.x}" y2="${bb.y}" stroke="rgba(235,225,195,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/>`);
  }));

  const hubs=N.map(n=>`
    <g transform="translate(${n.x},${n.y})" pointer-events="none">
      <circle cx="0" cy="0" r="6.5" fill="rgba(20,24,18,0.85)" stroke="#efe4c4" stroke-width="1.5"/>
      <circle cx="0" cy="0" r="2.2" fill="#efe4c4"/>
    </g>`).join('');

  // 1. Базовая полупрозрачная заливка сектора (чтобы просвечивал рельеф Кишинёва)
  const pf=N.map(n=>`<polygon class="provf" data-id="${n.id}" points="${n.p}" fill="${F[n.o].fill}" fill-opacity="0.14" style="mix-blend-mode:multiply"/>`).join('');

  // 2. Быстрый Inner Glow через clipPath (60 FPS на iPhone без feGaussianBlur)
  const clips=N.map(n=>`<clipPath id="cp-${n.id}"><polygon points="${n.p}"/></clipPath>`).join('');
  const innerGlow=N.map(n=>`
    <g clip-path="url(#cp-${n.id})" pointer-events="none">
      <polygon class="prov-glow-wide" data-id="${n.id}" points="${n.p}" fill="none" stroke="${F[n.o].c}" stroke-width="28" stroke-opacity="0.42" stroke-linejoin="round"/>
      <polygon class="prov-glow-mid" data-id="${n.id}" points="${n.p}" fill="none" stroke="${F[n.o].c}" stroke-width="9" stroke-opacity="0.75" stroke-linejoin="round"/>
      <polygon points="${n.p}" fill="none" stroke="rgba(255,248,225,0.92)" stroke-width="2.2" stroke-linejoin="round"/>
    </g>`).join('');

  const pb=N.map(n=>`<polygon class="provb" data-id="${n.id}" points="${n.p}"/>`).join('');
  const wm=N.map(n=>`<text x="${n.x}" y="${n.y-36}" text-anchor="middle" font-family="Oswald,sans-serif" font-size="${n.cap?21:16}" font-weight="700" letter-spacing="3.5" fill="rgba(255,250,232,0.22)" pointer-events="none">${n.n.toUpperCase()}</text>`).join('');

  const compass=`<g transform="translate(835,65)" opacity="0.82" pointer-events="none">
    <circle cx="0" cy="0" r="26" fill="rgba(12,18,14,0.82)" stroke="#c7b075" stroke-width="1.3"/>
    <circle cx="0" cy="0" r="21" fill="none" stroke="rgba(210,190,140,0.35)" stroke-width="0.7" stroke-dasharray="2 2"/>
    <polygon points="0,-20 4,-4 0,-7 -4,-4" fill="#e6c470"/>
    <polygon points="0,20 4,4 0,7 -4,4" fill="#7c8772"/>
    <polygon points="20,0 4,4 7,0 4,-4" fill="#9ea892"/>
    <polygon points="-20,0 -4,4 -7,0 -4,-4" fill="#9ea892"/>
    <text x="0" y="-29" text-anchor="middle" font-family="Oswald,sans-serif" font-size="9" font-weight="700" fill="#e6c470">N</text>
  </g>`;

  const resVis = N.map(n => {
  const sym = n.r === 'c' ? 'cash' : n.r === 'a' ? 'ammo' : 'fuel';
  return `<g transform="translate(${n.x - 42}, ${n.y - 8})" pointer-events="none">
    <ellipse cx="0" cy="6" rx="11" ry="5.5" fill="rgba(0,0,0,0.45)"/>
    <image href="assets/${sym}.png" x="-15" y="-15" width="30" height="30" preserveAspectRatio="xMidYMid meet"/>
  </g>`;
}).join('');

  svgEl.innerHTML=`
    <defs>
   ${clips}
   <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0c66a"/></marker>
   <radialGradient id="grad-player" cx="50%" cy="45%" r="65%"><stop offset="0%" stop-color="#76c454"/><stop offset="100%" stop-color="#386b24"/></radialGradient>
   <radialGradient id="grad-sport" cx="50%" cy="45%" r="65%"><stop offset="0%" stop-color="#e06552"/><stop offset="100%" stop-color="#8f2d20"/></radialGradient>
   <radialGradient id="grad-shpana" cx="50%" cy="45%" r="65%"><stop offset="0%" stop-color="#5c9ee0"/><stop offset="100%" stop-color="#2b5a8a"/></radialGradient>
   <radialGradient id="grad-alko" cx="50%" cy="45%" r="65%"><stop offset="0%" stop-color="#e6ad45"/><stop offset="100%" stop-color="#946519"/></radialGradient>
   <radialGradient id="grad-torchi" cx="50%" cy="45%" r="65%"><stop offset="0%" stop-color="#b57ce0"/><stop offset="100%" stop-color="#693b8c"/></radialGradient>
   <radialGradient id="grad-neutral" cx="50%" cy="45%" r="65%"><stop offset="0%" stop-color="#969c84"/><stop offset="100%" stop-color="#595e4c"/></radialGradient>
   <marker id="atk-arrow" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
  <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.5 6 z" fill="#ff4d3d" stroke="#1b1410" stroke-width="1"/>
</marker>
  </defs>
  <rect x="-600" y="-600" width="2100" height="1950" fill="#1e251b" pointer-events="none"/>
  <image href="assets/map-bg.jpg" x="0" y="0" width="900" height="750" preserveAspectRatio="xMidYMid slice" pointer-events="none"/>
  <g id="g-fill">${pf}</g>
  <g id="g-glow" pointer-events="none">${innerGlow}</g>
  <g pointer-events="none">${wm}</g>
  <g id="g-roads" pointer-events="none">${roads.join('')}${hubs}</g>
<g id="g-bld" pointer-events="none"></g>
<g pointer-events="none">${resVis}</g>
  <g id="g-border" pointer-events="none">${pb}</g>
<image href="assets/desk-frame.png" x="-110" y="-95" width="1120" height="940" preserveAspectRatio="none" pointer-events="none"/>
${compass}
<g id="g-fx"></g>`;
  svgEl.querySelectorAll('.provf').forEach(el=>{
    el.addEventListener('click',()=>onProvClick(+el.dataset.id));
  });
}

function refreshMap(){
  svgEl.querySelectorAll('.provf').forEach(el=>{
    const n=N[+el.dataset.id];
    el.setAttribute('fill',F[n.o].fill);
    el.setAttribute('fill-opacity',0.14);
    el.classList.toggle('sel',+el.dataset.id===S.sel);
  });
  // Обновляем цвет внутреннего свечения при захвате сектора другой бандой
  svgEl.querySelectorAll('.prov-glow-wide, .prov-glow-mid').forEach(el=>{
    const n=N[+el.dataset.id];
    el.setAttribute('stroke',F[n.o].c);
  });
  svgEl.querySelectorAll('.provb').forEach(el=>{
    const id=+el.dataset.id,cur=N[S.sel];
    el.classList.toggle('sel',id===S.sel);
    el.classList.toggle('targetable',TARGETING&&cur&&cur.o==='player'&&cur.l.includes(id)&&N[id].o!=='player');
  });
  const bldEl = document.getElementById('g-bld');
  if (bldEl) {
    bldEl.innerHTML = N.map(n => {
      let out = '';
      if (n.b.s > 0) out += `<image href="assets/workshop.png" x="${n.x + 14}" y="${n.y - 26}" width="38" height="38" pointer-events="none"/>`;
      if (n.b.a > 0) out += `<image href="assets/gas.png" x="${n.x - 16}" y="${n.y + 8}" width="36" height="36" pointer-events="none"/>`;
      if (n.b.w > 0) out += `<image href="assets/barricade.png" x="${n.x + 18}" y="${n.y + 6}" width="36" height="36" pointer-events="none"/>`;
      return out;
    }).join('');
  }
}

function unitHTML(sym,cnt,flag,veh){
  const file=sym.replace('s-','');
  return `<div class="sup-unit${veh?' veh':''}">
    <div class="sup-badge">
      <span class="sup-flag" style="background:${flag}"></span>
      <span class="sup-num">${cnt}</span>
      <i class="sup-tip"></i>
    </div>
    <div class="sup-shadow"></div>
    <img class="sup-sprite" src="assets/${file}.png" alt=""/>
  </div>`;
}

function renderNodes(){
  if(!nodesEl.children.length){
    nodesEl.innerHTML=N.map(n=>`<div class="node" data-id="${n.id}" style="left:${n.x}px;top:${n.y}px"></div>`).join('');
    nodesEl.querySelectorAll('.node').forEach(el=>{
      el.addEventListener('click',ev=>{ev.stopPropagation();onProvClick(+el.dataset.id);});
    });
  }
  N.forEach(n=>{
    const el=nodesEl.children[n.id];if(!el)return;
    const f=F[n.o],infTotal=n.u.i+n.u.h;
    const blds=[];if(n.b.s)blds.push('⚙');if(n.b.a)blds.push('⛽');if(n.b.w)blds.push('🛡');
    el.className=`node${S.sel===n.id?' sel':''}${n.o==='neutral'?' neutral':''}`;
    const hasWar=S.wars&&S.wars.some(w=>w.t===n.id);
    const sig=`${n.o}|${n.cap}|${hasWar}|${blds.join('')}|${n.u.i}|${n.u.h}|${n.u.v}`;
    if(el.dataset.sig===sig)return;
    el.dataset.sig=sig;
    el.innerHTML=`
      <div class="city-art">
        ${hasWar?'<div class="war-pin">⚔ ИДЁТ БОЙ</div>':''}
        ${n.cap?'<img class="hq" src="assets/hq.png" alt=""/>':'<img class="hq" src="assets/city.png" alt=""/>'}
      </div>
      <div class="sup-plate">
        <div class="sup-city-title">
          ${n.cap?`<span class="sup-em" style="background:${f.flag}">${f.em}</span>`:''}
          <span>${n.n.toUpperCase()}</span>
        </div>
        <div class="sup-city-sub">
          <span>${n.prod}</span>
          ${blds.length?`<span class="sup-blds">${blds.join(' ')}</span>`:''}
        </div>
      </div>
      <div class="troop tl">${infTotal?unitHTML(n.u.h>n.u.i?'s-assault':'s-sold',infTotal,f.flag,false):''}</div>
      <div class="troop tr">${n.u.v?unitHTML('s-truck',n.u.v,f.flag,true):''}</div>`;
  });
}

function fmtTime(sec){
  sec=Math.max(1,Math.ceil(sec));
  const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60;
  if(h>0)return h+'ч '+String(m).padStart(2,'0')+'м';
  if(m>0)return m+'м '+String(s).padStart(2,'0')+'с';
  return s+'с';
}

function renderMarkers(){
  markersEl.innerHTML=S.m.map(m=>{
    const a=N[m.f],b=N[m.t];
    const x=a.x+(b.x-a.x)*m.p,y=a.y+(b.y-a.y)*m.p;
    if(m._line){
      m._line.setAttribute('x1',x);
      m._line.setAttribute('y1',y);
    }
    return `<div class="mrc" style="left:${x}px;top:${y}px">
      ${unitHTML(m.u.v>0?'s-truck':'s-sold',tot(m.u),F[m.o].flag,m.u.v>0)}
      <span class="sup-eta">${fmtTime(m.tl/(S.spd||1))}</span>
    </div>`;
  }).join('');
}

function updateHud(){
  document.getElementById('rc').textContent=Math.floor(S.c);
  document.getElementById('rg').textContent=Math.floor(S.g);
  document.getElementById('rf').textContent=Math.floor(S.f);
  document.getElementById('ro').textContent=S.o;
}

function renderDock(){
  const n=N[S.sel],f=F[n.o];
  if(S.tab==='map'){
    if(n.o==='player'){
      const c1=Math.round(30*F.player.k),c2=Math.round(70*F.player.k);
      const dis=(c,g,fu)=>((S.c<c||S.g<(g||0)||S.f<(fu||0))?'disabled':'');
      tcEl.innerHTML=`<div class="dhead"><div class="dtitle">${n.n} <small>МОЩЬ ${Math.round(pwr(n.u))}</small></div><div class="dfac" style="color:${f.c}"><i style="background:${f.flag};color:${f.flag}"></i>${f.n}</div></div>
      <div class="dbody">
       <div class="drow">
        <button class="cbtn" data-act="hire" data-t="i" ${dis(c1,0,0)}><img class="ua" src="assets/sold.png" alt=""/><span class="ct"><b>+2 Шпана</b><span>${c1} MDL</span></span></button>
        <button class="cbtn" data-act="hire" data-t="h" ${dis(c2,6,0)}><img class="ua" src="assets/assault.png" alt=""/><span class="ct"><b>+2 Штурм</b><span>${c2} MDL + 6🔫</span></span></button>
        <button class="cbtn" data-act="hire" data-t="v" ${dis(110,4,8)}><img class="ua veh" src="assets/truck.png" alt=""/><span class="ct"><b>+1 Тачка</b><span>110 MDL + 4🔫 + 8⛽</span></span></button>
       </div>
       <div class="drow">
        <button class="cbtn ${n.b.s?'done':''}" data-act="build" data-b="s" ${(n.b.s||S.c<380)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-fac"/></svg><span class="ct"><b>${n.b.s?'Цех готов':'Цех'}</b><span>${n.b.s?'+5 🔫 / тик':'380 MDL'}</span></span></button>
        <button class="cbtn ${n.b.a?'done':''}" data-act="build" data-b="a" ${(n.b.a||S.c<380)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-fuel"/></svg><span class="ct"><b>${n.b.a?'АЗС готова':'АЗС'}</b><span>${n.b.a?'+5 ⛽ / тик':'380 MDL'}</span></span></button>
        <button class="cbtn ${n.b.w?'done':''}" data-act="build" data-b="w" ${(n.b.w||S.c<220)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-wall"/></svg><span class="ct"><b>${n.b.w?'Баррикады':'Баррикады'}</b><span>${n.b.w?'+35% оборона':'220 MDL'}</span></span></button>
       </div>
       <div class="brow">
        <div class="pctrow">${[25,50,100].map(p=>`<button class="pctb${PCT===p?' on':''}" data-act="pct" data-p="${p}">${p}%</button>`).join('')}</div>
        <button class="attack${TARGETING?' targeting':''}" data-act="atk">${TARGETING?'ВЫБЕРИ ЦЕЛЬ НА КАРТЕ':'⚔ АТАКА • '+PCT+'% • СИЛА '+Math.round(pwr(n.u)*PCT/100)}</button>
       </div>
      </div>`;
    }else{
      tcEl.innerHTML=`<div class="dhead"><div class="dtitle">${n.n} <small>МОЩЬ ${Math.round(pwr(n.u))}</small></div><div class="dfac" style="color:${f.c}"><i style="background:${f.flag};color:${f.flag}"></i>${f.n}</div></div>
      <div class="hint"><b>${f.n}</b> контролируют сектор «${n.n}».<br>Выбери свой район, затем нажми «Атака» и укажи цель на карте.</div>`;
    }
    return;
  }
  if(S.tab==='nws'){
    tcEl.innerHTML=`<div class="dhead"><div class="dtitle">Криминальная хроника</div><div class="dfac" style="color:#d3b475">ГАЗЕТА</div></div><div class="news-list">${S.nw.slice(0,12).map(x=>`<div>• ${x}</div>`).join('')||'<div style="color:#8b9bb0">Пока тихо...</div>'}</div>`;
    return;
  }
  if(S.tab==='mkt'){
    tcEl.innerHTML=`<div class="dhead"><div class="dtitle">Чёрный рынок</div><div class="dfac" style="color:#d3b475">6 MDL / 7 MDL</div></div>
    <div class="dbody"><div class="drow">
      <button class="cbtn" data-act="trade" data-r="g" data-dir="sell" ${(S.g<20)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-ammo"/></svg><span class="ct"><b>Продать 20🔫</b><span>+120 MDL</span></span></button>
      <button class="cbtn" data-act="trade" data-r="g" data-dir="buy" ${(S.c<140)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-ammo"/></svg><span class="ct"><b>Купить 20🔫</b><span>−140 MDL</span></span></button>
      <button class="cbtn" data-act="trade" data-r="f" data-dir="sell" ${(S.f<20)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-fuel"/></svg><span class="ct"><b>Продать 20⛽</b><span>+120 MDL</span></span></button>
      <button class="cbtn" data-act="trade" data-r="f" data-dir="buy" ${(S.c<140)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-fuel"/></svg><span class="ct"><b>Купить 20⛽</b><span>−140 MDL</span></span></button>
    </div></div>`;
    return;
  }
  if(S.tab==='gangs'){
    const keys=['player','sport','shpana','alko','torchi'];
    tcEl.innerHTML=`<div class="dhead"><div class="dtitle">Контроль секторов</div><div class="dfac" style="color:#d3b475">${N.filter(x=>x.o==='player').length}/12</div></div>
    <div class="gang-grid">${keys.map(k=>`<div class="gang-row"><span>● ${F[k].n}</span><b>${N.filter(x=>x.o===k).length}</b></div>`).join('')}</div>`;
    return;
  }
}
function onProvClick(id){
  if(TARGETING){
    const cur=N[S.sel];
    if(cur&&cur.o==='player'&&cur.l.includes(id)&&N[id].o!=='player'){
      TARGETING=false;refreshMap();renderDock();go(S.sel,id,PCT);return;
    }
    TARGETING=false;
  }
  S.sel=id;S.tab='map';refreshMap();renderNodes();renderDock();
}
function rec(tp){
  const c=N[S.sel];
  if(tot(c.u)>=40){lg('[ШТАБ]: Гарнизон переполнен (макс. 40)');return;}
  const c1=Math.round(30*F.player.k),c2=Math.round(70*F.player.k);
  if(tp==='i'&&S.c>=c1){S.c-=c1;c.u.i+=2;bp(450,'triangle',.08);updateHud();renderNodes();renderDock();}
  else if(tp==='h'&&S.c>=c2&&S.g>=6){S.c-=c2;S.g-=6;c.u.h+=2;bp(450,'triangle',.08);updateHud();renderNodes();renderDock();}
  else if(tp==='v'&&S.c>=110&&S.g>=4&&S.f>=8){S.c-=110;S.g-=4;S.f-=8;c.u.v+=1;bp(450,'triangle',.08);updateHud();renderNodes();renderDock();}
  lg('[ШТАБ]: Пополнение в секторе '+c.n);
}
function bld(t){
  const c=N[S.sel],p=t==='w'?220:380;
  if(S.c>=p&&!c.b[t]){
    S.c-=p;c.b[t]=1;bp(450,'square',.12);
    lg('[ШТАБ]: Инфраструктура развернута в '+c.n);
    S.nw.unshift('В секторе '+c.n+' запущен новый объект.');
    updateHud();renderNodes();renderDock();
  }
}
function go(f,t,pct){
  pct=pct||S.pct||50;
  const a=N[f];
  let si=Math.floor(a.u.i*pct/100),sh=Math.floor(a.u.h*pct/100),sv=Math.floor(a.u.v*pct/100);
  if(si+sh+sv<1){if(a.u.i>0)si=1;else if(a.u.h>0)sh=1;else if(a.u.v>0)sv=1;else return;}
  if(sv>0){
    if(a.o==='player'){if(S.f>=sv*3)S.f-=sv*3;else sv=0;}
    else if(a.o!=='neutral'){const b=aiBud(a.o);if(b.f>=sv*3)b.f-=sv*3;else sv=0;}
  }
  if(si+sh+sv<1)return;
  a.u.i-=si;a.u.h-=sh;a.u.v-=sv;
    const hasVokzal = N.some(x => x.n === 'Вокзал' && x.o === a.o);
  const spd = (F[a.o].s || 1) * (sv > 0 ? 1.5 : 1) * (hasVokzal ? 1.25 : 1), d = Math.max(60, Math.round(MARCH_BASE / spd));
  S.m.push({ o: a.o, f, t, u: { i: si, h: sh, v: sv }, tt: d, tl: d, p: 0 });
  if (a.o === 'player') bp(200, 'sawtooth', .15);
  const fx = document.getElementById('g-fx');
if (fx) {
  const isAtk = N[t].o !== N[f].o;
  const col = isAtk ? '#ff4d3d' : '#52d681';
  const marker = isAtk ? ' marker-end="url(#atk-arrow)"' : '';
  fx.insertAdjacentHTML('beforeend', `<line x1="${a.x}" y1="${a.y}" x2="${N[t].x}" y2="${N[t].y}" class="mvline" style="stroke:${col}"${marker}/>`);
  S.m[S.m.length - 1]._line = fx.lastElementChild;
}
  }
  lg('[ШТАБ]: Отряд выдвинулся на '+N[t].n);
  updateHud();renderNodes();renderMarkers();

function aiShop(n){
  const b=aiBud(n.o),f=F[n.o],cap=40,need=cap-tot(n.u);
  const cI=Math.round(30*f.k),cH=Math.round(70*f.k);
  if(need>=1&&b.c>=110&&b.g>=4&&b.f>=8){b.c-=110;b.g-=4;b.f-=8;n.u.v+=1;return;}
  if(need>=2&&b.c>=cH&&b.g>=6){b.c-=cH;b.g-=6;n.u.h+=2;return;}
  if(need>=2&&b.c>=cI){b.c-=cI;n.u.i+=2;return;}
  if(!n.b.s&&b.c>=380){b.c-=380;n.b.s=1;return;}
  if(!n.b.a&&b.c>=380){b.c-=380;n.b.a=1;return;}
  if(!n.b.w&&b.c>=220){b.c-=220;n.b.w=1;}
}
let aiTurn=0;
function aiAttackTick() {
  if (!S.ok || Date.now() < S.frz) return;
  const fl = ['sport', 'shpana', 'alko', 'torchi'];
  const fk = fl[aiTurn % 4]; aiTurn++;
  const mine = N.filter(x => x.o === fk);
  if (!mine.length) return;

  // Ищем лучший ударный кулак банды
  const attackers = mine.filter(x => tot(x.u) >= 12).sort((a, b) => pwr(b.u) - pwr(a.u));
  for (const atk of attackers) {
    // Ищем соседние цели, которые по силам пробить с учётом баррикад
    const targets = atk.l.map(i => N[i]).filter(x => x.o !== fk && (x.o !== 'neutral' || pwr(atk.u) > pwr(x.u) * 1.1));
    targets.sort((a, b) => (pwr(a.u) * (a.b.w ? 1.35 : 1)) - (pwr(b.u) * (b.b.w ? 1.35 : 1)));

    const target = targets[0];
    if (target && pwr(atk.u) * 0.75 > pwr(target.u) * (target.b.w ? 1.35 : 1)) {
      if (target.o === 'player') {
        bp(200, 'sawtooth', .25);
        lg(`⚠️ ${F[fk].n} атакуют ${target.n}!`);
      }
      go(atk.id, target.id, 75);
      return;
    }
  }

  // Если сил для штурма мало — стягиваем войска из тыла к границе фронта
  const rear = mine.find(x => tot(x.u) >= 10 && x.l.every(i => N[i].o === fk));
  if (rear) {
    const front = rear.l.map(i => N[i]).find(x => x.l.some(j => N[j].o !== fk));
    if (front) go(rear.id, front.id, 60);
  }
}
function spawnBattleFX(x,y,txt,col){
  const fx=document.getElementById('g-fx');
  if(fx){
    fx.insertAdjacentHTML('beforeend',`<circle cx="${x}" cy="${y}" r="26" class="fx-wave" style="stroke:${col||'#ffcf70'}"/>`);
    const c=fx.lastElementChild;if(c)setTimeout(()=>c.remove(),800);
  }
  const el=document.createElement('div');
  el.className='fx-txt';el.style.left=x+'px';el.style.top=(y-24)+'px';
  el.style.color=col||'#ffe49a';el.textContent=txt;
  markersEl.appendChild(el);setTimeout(()=>el.remove(),1350);
}
let ecoAcc=0,aiAcc=0,warAcc=0;
function updateClock(){
  const day=Math.floor(S.mins/1440)+1;
  const h=String(Math.floor((S.mins%1440)/60)).padStart(2,'0');
  const m=String(Math.floor(S.mins%60)).padStart(2,'0');
  const el=document.getElementById('gclock'),gm=document.getElementById('gmode');
  if(el)el.innerHTML=`ДЕНЬ <b>${day}</b> • ${h}:${m}`;
  if(gm)gm.textContent=(S.spd||1)+'x';
}
function saveGame(){
  S.lastTs=Date.now();
  try{localStorage.setItem('dw8',JSON.stringify({S:S,N:N}));}catch(e){}
}
function tickEco(silent){
  N.forEach(n=>{
    if(n.o==='player'){
      S.c+=18+(n.r==='c'?22:0);
      S.g+=(n.r==='g'?4:1)+(n.b.s?5:0);
      S.f+=(n.r==='f'?4:1)+(n.b.a?5:0);
    }else if(n.o!=='neutral'){
      const b=aiBud(n.o);
      b.c+=18+(n.r==='c'?22:0);
      b.g+=(n.r==='g'?4:1)+(n.b.s?5:0);
      b.f+=(n.r==='f'?4:1)+(n.b.a?5:0);
      aiShop(n);
    }
  });
    N.forEach(n => {
    if (n.o === 'neutral') return;
    const isPl = n.o === 'player';
    const b = isPl ? S : aiBud(n.o);
    if (n.n === 'Центр') b.c += 25;
    if (n.n === 'Рынок') { b.a += 6; b.c += 10; }
    if (n.n === 'Вокзал') b.f += 6;
  });
  if(!silent){saveGame();updateHud();renderNodes();renderDock();}
}
function resolveWarRound(w,silent){
  const t=N[w.t];
  if(t.o===w.o){t.u.i+=w.u.i;t.u.h+=w.u.h;t.u.v+=w.u.v;return true;}
  const df=F[t.o].d*(t.b.w?1.35:1);
  const ap=pwrAtk(w.u,t)*F[w.o].a*(0.85+Math.random()*0.3);
  const dp=pwr(t.u)*df*(0.85+Math.random()*0.3);
  const dmgToDef=Math.max(1,Math.round(ap*0.32));
  const dmgToAtk=Math.max(1,Math.round(dp*0.32));
  const hit=(u,dmg)=>{
    let rem=dmg;
    const di=Math.min(u.i,rem);u.i-=di;rem-=di;
    if(rem>0){const dh=Math.min(u.h,Math.ceil(rem/2));u.h-=dh;rem-=dh*2;}
    if(rem>0){const dv=Math.min(u.v,Math.ceil(rem/3));u.v-=dv;}
  };
  hit(t.u,dmgToDef);hit(w.u,dmgToAtk);
  if(!silent)spawnBattleFX(t.x,t.y,`-${dmgToDef} / -${dmgToAtk}`,'#ffcf70');
  if(tot(t.u)<=0){
    t.o=w.o;t.u={i:Math.max(1,w.u.i),h:w.u.h,v:w.u.v};
    S.nw.unshift('«'+F[w.o].n+'» захватили сектор '+t.n+'!');
    if(!silent)spawnBattleFX(t.x,t.y,'⚔ ЗАХВАТ!','#8ef08a');
    if(w.o==='player'){S.o+=10;if(!silent){bp(450,'triangle',.25);lg('🔥 Сектор '+t.n+' взят! (+10 🪙)');}S.sel=w.t;}
    return true;
  }
  if(tot(w.u)<=0){
    if(!silent)spawnBattleFX(t.x,t.y,'🛡 ОТБИТО!','#ff9878');
    if(t.o==='player')S.nw.unshift('«'+F[w.o].n+'» разбились о '+t.n+' — оборона держится.');
    return true;
  }
  return false;
}
function stepWorld(dt,silent){
  S.mins+=(dt/60);
  ecoAcc+=dt;if(ecoAcc>=ECO_GAP){ecoAcc-=ECO_GAP;tickEco(silent);}
  aiAcc+=dt;if(aiAcc>=AI_GAP){aiAcc-=AI_GAP;aiAttackTick();}
  let dirty=false;
  for(let i=S.m.length-1;i>=0;i--){
    const m=S.m[i];
    m.tl-=dt;m.p=Math.min(1,1-m.tl/m.tt);
    if(m.tl<=0){
      const t=N[m.t];
      if(t.o===m.o){t.u.i+=m.u.i;t.u.h+=m.u.h;t.u.v+=m.u.v;}
      else{
        const ex=S.wars.find(w=>w.t===m.t&&w.o===m.o);
        if(ex){ex.u.i+=m.u.i;ex.u.h+=m.u.h;ex.u.v+=m.u.v;}
        else{S.wars.push({o:m.o,t:m.t,u:m.u});if(!silent)lg('⚔ Начался бой за '+t.n+'!');}
      }
      if(m._line)m._line.remove();
      S.m.splice(i,1);dirty=true;
    }
  }
  warAcc+=dt;
  if(warAcc>=WAR_GAP&&S.wars.length){
    warAcc-=WAR_GAP;
    for(let i=S.wars.length-1;i>=0;i--){
      if(resolveWarRound(S.wars[i],silent))S.wars.splice(i,1);
      dirty=true;
    }
  }
  return dirty;
}
function tickMaster(){
  if(!S.ok)return;
  const dt=0.25*(S.spd||1);
  const dirty=stepWorld(dt,false);
  updateClock();
  if(dirty){saveGame();refreshMap();updateHud();renderNodes();renderDock();}
  renderMarkers();
}
function attachUI(){
  document.querySelectorAll('#mode-pick [data-mode]').forEach(b=>{
    b.addEventListener('click',()=>{
      document.querySelectorAll('#mode-pick [data-mode]').forEach(x=>x.classList.remove('on'));
      b.classList.add('on');PICK_MODE=+b.dataset.mode;
    });
  });
  tcEl.addEventListener('click',e=>{
    const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
    const act=b.dataset.act;
    if(act==='pct'){PCT=+b.dataset.p;S.pct=PCT;renderDock();return;}
    if(act==='hire'){rec(b.dataset.t);return;}
    if(act==='build'){bld(b.dataset.b);return;}
    if(act==='atk'){TARGETING=!TARGETING;refreshMap();renderDock();return;}
    if(act==='trade'){
      const r=b.dataset.r,dir=b.dataset.dir;
      if(dir==='sell'&&S[r]>=20){S[r]-=20;S.c+=120;}
      else if(dir==='buy'&&S.c>=140){S.c-=140;S[r]+=20;}
      saveGame();updateHud();renderDock();return;
    }
  });
  document.querySelectorAll('.side .sb').forEach(b=>{
    b.addEventListener('click',()=>{
      document.querySelectorAll('.side .sb').forEach(x=>x.classList.remove('act'));
      b.classList.add('act');S.tab=b.dataset.t;TARGETING=false;refreshMap();renderDock();bp(650,'sine',.04);
    });
  });
  document.getElementById('bsnd').addEventListener('click',e=>{snd=!snd;e.target.textContent=snd?'🔊':'🔇';if(snd)bp(450,'sine',.1);});
  document.getElementById('brst').addEventListener('click',()=>{if(confirm('Сбросить операцию и начать заново?')){localStorage.removeItem('dw8');localStorage.removeItem('dw8_logs');location.reload();}});
  document.getElementById('bshp').addEventListener('click',()=>{document.getElementById('m-shop').style.display='flex';});
  document.getElementById('cshp').addEventListener('click',()=>{document.getElementById('m-shop').style.display='none';});
  document.getElementById('bpck').addEventListener('click',()=>{if(S.o>=20){S.o-=20;S.c+=1000;S.g+=50;S.f+=50;bp(450,'sine',.2);saveGame();updateHud();}document.getElementById('m-shop').style.display='none';renderDock();});
  document.getElementById('bfrz').addEventListener('click',()=>{if(S.o>=30){S.o-=30;S.frz=Date.now()+20000;bp(200,'sawtooth',.3);lg('[ШТАБ]: Полиция перекрыла магистрали на 20с!');}document.getElementById('m-shop').style.display='none';saveGame();updateHud();});
  document.getElementById('bmrc').addEventListener('click',()=>{const c=N[S.sel];if(c.o==='player'&&S.o>=40){S.o-=40;c.u.h+=10;c.u.v+=3;bp(450,'square',.2);lg('[ШТАБ]: Автоколонна ЧВК прибыла в '+c.n);saveGame();updateHud();renderNodes();renderDock();}document.getElementById('m-shop').style.display='none';});
  document.querySelectorAll('#m-start [data-f]').forEach(b=>{b.addEventListener('click',()=>startGame(b.dataset.f));});
}
function startGame(fk){
  S.fk=fk;S.ok=1;S.spd=PICK_MODE||1;S.mins=480;S.lastTs=Date.now();
  F.player=Object.assign({},F[fk],{c:'#a4cc90',fill:'url(#grad-player)',fo:.85,flag:F[fk].flag,em:'Б',n:'Твоя банда'});
  N.forEach(n=>{if(n.o===fk&&n.id!==0)n.o='neutral';});
  document.getElementById('m-start').style.display='none';
  S.nw.unshift(`«${F[fk].n}» развернули штаб в Ботанике (режим ${S.spd}x).`);
  saveGame();bp(440,'triangle',.15);refreshMap();renderNodes();renderDock();updateHud();updateClock();fitView();
}
function tryLoad(){
  try{
    const sv=localStorage.getItem('dw8');if(!sv)return false;
    const d=JSON.parse(sv);if(!d||!d.S||!d.N)return false;
    const s=d.S,n=d.N;
    if(Array.isArray(n)&&n.length===N.length){
      n.forEach(saved=>{const cur=N[saved.id];if(!cur)return;cur.o=saved.o||cur.o;if(saved.u)cur.u=Object.assign({i:0,h:0,v:0},saved.u);if(saved.b)cur.b=Object.assign({s:0,a:0,w:0},saved.b);});
    }
        if(N[0].o!=='player')N[0].o='player';
    S=Object.assign({},S,s);if(!S.ai)S.ai={};if(!S.pct)S.pct=50;if(!S.m)S.m=[];if(!S.wars)S.wars=[];if(!S.spd)S.spd=1;if(!S.mins)S.mins=480;S.atk=0;S.tab='map';
    if(S.fk&&F[S.fk])F.player=Object.assign({},F[S.fk],{c:'#a4cc90',fill:'url(#grad-player)',fo:.85,flag:F[S.fk].flag,em:'Б',n:'Твоя банда'});
    const offlineSec=S.lastTs?Math.min(86400,Math.max(0,(Date.now()-S.lastTs)/1000))*(S.spd||1):0;
    document.getElementById('cbox').style.display='flex';
    document.getElementById('cinf').textContent=`Режим ${S.spd}x • Секторов: ${N.filter(x=>x.o==='player').length}/12 • $${Math.floor(S.c)}`;
    document.getElementById('bcnt').addEventListener('click',()=>{
      S.ok=1;document.getElementById('cbox').style.display='none';
      if(offlineSec>=15){
        for(let t=0;t<offlineSec;t+=10)stepWorld(10,true);
        lg(`⏱ Пока тебя не было, прошло ${fmtTime(offlineSec)} игрового времени`);
      }
      saveGame();bp(440,'triangle',.15);refreshMap();renderNodes();renderDock();updateHud();updateClock();fitView();
    });
    return true;
  }catch(e){console.error(e);return false;}
}
function init(){
  drawBase();attachUI();
  if(!tryLoad())document.getElementById('m-start').style.display='flex';
  refreshMap();renderNodes();renderDock();updateHud();updateClock();
  requestAnimationFrame(()=>fitView());
  setInterval(tickMaster,250);
  window.addEventListener('beforeunload',saveGame);
}
init();

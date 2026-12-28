/* DISTRICT WARS v9 — tactical map render */
'use strict';

/* ---------- AUDIO ---------- */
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

/* ---------- FACTIONS ---------- */
const F={
  player:{n:'Твоя банда',c:'#a4cc90',fill:'#7c9a67',fo:.42,flag:'#4d7a40',em:'Б',a:1,d:1,k:1,s:1},
  sport:{n:'Спортики',c:'#d38a7c',fill:'#a36d63',fo:.42,flag:'#a34a3a',em:'С',a:1.2,d:1,k:1,s:1},
  shpana:{n:'Шпана',c:'#8fb0cf',fill:'#617d96',fo:.42,flag:'#3f6a92',em:'Ш',a:1,d:1,k:.75,s:1},
  alko:{n:'Авторитеты',c:'#dbb777',fill:'#b09158',fo:.42,flag:'#9c742c',em:'А',a:1,d:1.25,k:1,s:1},
  torchi:{n:'Гонщики',c:'#b79bc9',fill:'#8a7398',fo:.42,flag:'#6b4f85',em:'Г',a:1,d:1,k:1,s:1.35},
  neutral:{n:'Нейтралы',c:'#c3c4b1',fill:'#8b8e7b',fo:.28,flag:'#707463',em:'Н',a:1,d:1,k:1,s:1}
};

/* ---------- SECTORS ---------- */
const N0=[
 {id:0,n:'Ботаника',x:520,y:620,o:'player',u:{i:10,h:2,v:1},r:'c',prod:'+$40',cap:1,b:{s:0,a:0,w:0},l:[1,10,4],p:'340,585 350,445 380,465 440,515 535,555 620,520 665,600 645,725 520,748 400,720 350,635'},
 {id:1,n:'Вокзал',x:470,y:470,o:'neutral',u:{i:6,h:1,v:0},r:'g',prod:'+1',cap:0,b:{s:0,a:0,w:0},l:[0,2,3,4],p:'350,445 435,385 565,355 640,425 620,520 535,555 440,515 380,465'},
 {id:2,n:'Центр',x:340,y:360,o:'neutral',u:{i:8,h:2,v:1},r:'c',prod:'+$40',cap:0,b:{s:1,a:0,w:0},l:[1,3,5,6],p:'245,235 390,225 445,275 435,385 350,445 285,420 305,315'},
 {id:3,n:'Рынок',x:580,y:330,o:'neutral',u:{i:7,h:1,v:0},r:'g',prod:'+4',cap:0,b:{s:0,a:0,w:0},l:[1,2,4,8],p:'445,275 500,260 625,235 690,265 770,320 800,410 730,445 640,425 565,355'},
 {id:4,n:'Промзона',x:750,y:480,o:'neutral',u:{i:6,h:1,v:1},r:'f',prod:'+4',cap:0,b:{s:0,a:1,w:0},l:[0,1,3,10],p:'730,445 800,410 815,275 900,215 900,590 815,640 735,610 620,520 640,425'},
 {id:5,n:'Телецентр',x:200,y:520,o:'neutral',u:{i:6,h:1,v:0},r:'c',prod:'+$40',cap:0,b:{s:0,a:0,w:1},l:[2,6,11],p:'165,455 285,420 335,475 340,585 240,650 195,550'},
 {id:6,n:'Буюканы',x:160,y:310,o:'sport',u:{i:8,h:3,v:1},r:'g',prod:'+4',cap:1,b:{s:0,a:0,w:0},l:[2,5,7,11],p:'70,215 245,235 305,315 285,420 165,455 55,405 40,295'},
 {id:7,n:'Скулянка',x:230,y:160,o:'neutral',u:{i:5,h:1,v:0},r:'f',prod:'+4',cap:0,b:{s:0,a:0,w:0},l:[6,8],p:'90,45 335,40 380,120 350,205 245,235 120,215 65,140'},
 {id:8,n:'Рышкановка',x:470,y:170,o:'shpana',u:{i:11,h:2,v:1},r:'c',prod:'+$40',cap:1,b:{s:0,a:0,w:0},l:[2,3,7,9],p:'380,40 605,45 655,130 625,235 500,260 390,225 350,205 380,120'},
 {id:9,n:'Чеканы',x:730,y:170,o:'alko',u:{i:9,h:3,v:1},r:'f',prod:'+4',cap:1,b:{s:0,a:0,w:0},l:[3,8],p:'655,45 905,65 900,215 815,275 690,265 625,235 655,130'},
 {id:10,n:'Аэропорт',x:760,y:660,o:'torchi',u:{i:8,h:2,v:2},r:'f',prod:'+4',cap:1,b:{s:0,a:0,w:0},l:[0,4],p:'735,610 815,640 900,590 900,735 765,748 665,725 645,645'},
 {id:11,n:'Дурлешты',x:90,y:470,o:'neutral',u:{i:5,h:1,v:0},r:'g',prod:'+1',cap:0,b:{s:0,a:0,w:0},l:[5,6],p:'55,405 165,455 195,550 150,660 35,650 10,510'}
];
let N=JSON.parse(JSON.stringify(N0));

/* ---------- STATE ---------- */
let S={c:450,g:50,f:50,o:35,sel:0,atk:0,tab:'map',frz:0,m:[],nw:['Оперативная обстановка: война за сектора началась!'],ok:0,fk:'sport',pct:50,ai:{}};
let TARGETING=false,PCT=50;
const AI_TURN_GAP=12000;

/* ---------- UTIL ---------- */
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

/* ---------- DOM ---------- */
const svgEl=document.getElementById('svg');
const nodesEl=document.getElementById('nodes');
const markersEl=document.getElementById('markers');
const tcEl=document.getElementById('tc');
const vp=document.getElementById('vp');
const wld=document.getElementById('wld');

/* ---------- CAMERA ---------- */
let cam={x:0,y:0,s:1},userMoved=false;
function acam(){wld.style.transform=`translate(${cam.x}px,${cam.y}px) scale(${cam.s})`;}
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

/* ---------- SVG MAP (base) ---------- */
const FORESTS=[[-680,560,320,190],[-260,830,250,150],[1160,280,350,230],[1400,760,330,190],[300,-190,320,150],[840,-130,270,150],[1100,1060,380,170],[-480,-160,280,150],[2000,0,420,320],[-1350,-200,480,320],[-1050,900,370,260],[1850,900,440,320],[-1500,1100,400,300],[2500,800,500,350],[300,350,260,110],[820,540,240,120],[300,780,220,100],[60,180,180,100]];
const FIELDS=[[300,590,90,55,'rgba(190,175,110,.35)'],[560,730,80,45,'rgba(170,165,95,.3)'],[850,600,100,60,'rgba(180,170,105,.32)'],[180,730,90,50,'rgba(175,170,100,.28)'],[680,80,110,50,'rgba(190,175,110,.3)'],[100,60,80,45,'rgba(170,165,95,.25)'],[1050,720,120,55,'rgba(185,175,105,.3)']];
const BRIDGES=[[400,235,-38],[620,415,-32],[830,565,-30]];
const CLOUDS=[[200,120,220,40],[700,80,260,45],[520,680,240,40],[-100,380,180,35],[950,320,220,40],[120,700,200,35],[1350,180,300,50]];
const RIVER='M 210,15 C 270,90 330,165 405,235 C 480,305 545,365 635,425 C 725,485 820,555 950,650';

function drawBase(){
  const roads=[];const seen=new Set();
  N.forEach(a=>a.l.forEach(b=>{
    const key=Math.min(a.id,b)+'-'+Math.max(a.id,b);if(seen.has(key))return;seen.add(key);
    const bb=N[b];
    roads.push(`<line class="road-c" x1="${a.x}" y1="${a.y}" x2="${bb.x}" y2="${bb.y}"/><line class="road" x1="${a.x}" y1="${a.y}" x2="${bb.x}" y2="${bb.y}"/>`);
  }));
  const pf=N.map(n=>`<polygon class="provf" data-id="${n.id}" points="${n.p}" fill="${F[n.o].fill}" fill-opacity="${F[n.o].fo}"/>`).join('');
  const pb=N.map(n=>`<polygon class="provb" data-id="${n.id}" points="${n.p}"/>`).join('');
  const forests=FORESTS.map(([cx,cy,rx,ry])=>`<g><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="rgba(30,47,31,.28)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#trees)" opacity=".9"/></g>`).join('');
  const fields=FIELDS.map(([x,y,w,h,col])=>`<g transform="translate(${x},${y})"><rect width="${w}" height="${h}" fill="${col}" stroke="rgba(120,110,70,.35)" stroke-width="1"/><path d="M0 8h${w}M0 16h${w}M0 24h${w}M0 32h${w}M0 40h${w}" stroke="rgba(120,105,60,.35)" stroke-width=".7"/></g>`).join('');
  const bridges=BRIDGES.map(([x,y,rot])=>`<g transform="translate(${x},${y}) rotate(${rot})"><rect x="-20" y="-8" width="40" height="16" fill="#7a6d54" stroke="#2c2517" stroke-width="1.2"/><rect x="-20" y="-8" width="40" height="3" fill="#a89a7a" stroke="#2c2517" stroke-width=".6"/><rect x="-20" y="5" width="40" height="3" fill="#a89a7a" stroke="#2c2517" stroke-width=".6"/></g>`).join('');
  const clouds=CLOUDS.map(([cx,cy,rx,ry])=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="rgba(230,235,210,.09)"/><ellipse cx="${cx+10}" cy="${cy+3}" rx="${rx*.75}" ry="${ry*.85}" fill="rgba(230,235,210,.07)"/>`).join('');
  const resVis=N.map(n=>{
    const y=n.y+38,x=n.x;
    if(n.r==='c')return `<g transform="translate(${x-20},${y-4})"><use href="#r-cash"/></g>`;
    if(n.r==='g')return `<g transform="translate(${x-20},${y-4})"><use href="#r-wheat"/></g>`;
    if(n.r==='f')return `<g transform="translate(${x-20},${y-4})"><use href="#r-factory"/></g>`;
    return '';
  }).join('');
  svgEl.innerHTML=`
  <defs>
   <pattern id="terr" width="180" height="180" patternUnits="userSpaceOnUse">
    <rect width="180" height="180" fill="#5b6551"/>
    <rect width="180" height="180" filter="url(#grain)"/>
    <ellipse cx="40" cy="50" rx="45" ry="30" fill="#4d5843" opacity=".38"/>
    <ellipse cx="130" cy="120" rx="55" ry="35" fill="#68735a" opacity=".3"/>
    <path d="M0 90Q60 70 120 100T180 90" stroke="rgba(35,45,35,.28)" stroke-width="1.2" fill="none"/>
    <ellipse cx="80" cy="150" rx="30" ry="18" fill="#4a5642" opacity=".28"/>
   </pattern>
   <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 .24  0 0 0 0 .29  0 0 0 0 .19  0 0 0 .32 0"/>
   </filter>
   <pattern id="trees" width="26" height="26" patternUnits="userSpaceOnUse">
    <path d="M6 16l3-8 3 8z" fill="rgba(25,43,27,.6)"/>
    <circle cx="19" cy="8" r="3.4" fill="rgba(33,53,32,.5)"/>
    <path d="M16 22l2.6-6 2.6 6z" fill="rgba(24,40,25,.48)"/>
    <path d="M3 24l2.4-5 2.4 5z" fill="rgba(28,46,28,.55)"/>
    <circle cx="11" cy="14" r="2.6" fill="rgba(30,48,29,.5)"/>
   </pattern>
   <pattern id="rip" width="18" height="10" patternUnits="userSpaceOnUse">
    <path d="M0 5Q4 2 8 5T16 5" fill="none" stroke="rgba(205,228,224,.18)" stroke-width=".8"/>
   </pattern>
   <filter id="rough" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="5" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"/>
   </filter>
   <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0c66a"/></marker>
   <linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6af97"/><stop offset=".55" stop-color="#6b7860"/><stop offset="1" stop-color="#414d3b"/></linearGradient>
   <linearGradient id="gm2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3a991"/><stop offset="1" stop-color="#6d614a"/></linearGradient>
   <linearGradient id="gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9da48b"/><stop offset="1" stop-color="#495542"/></linearGradient>
  </defs>
  <rect x="-2000" y="-2000" width="5000" height="5000" fill="url(#terr)" pointer-events="none"/>
  <g pointer-events="none">${fields}</g>
  <g pointer-events="none">${forests}</g>
  <g pointer-events="none" filter="url(#rough)">
   <path d="M -1600,-1200 L 620,-1200 C 560,-500 470,-180 320,-70 C 200,20 40,50 -140,40 L -1600,20 Z" fill="#2b464c" stroke="rgba(210,222,198,.28)" stroke-width="1.6"/>
   <path d="M -1600,-1200 L 620,-1200 C 560,-500 470,-180 320,-70 C 200,20 40,50 -140,40 L -1600,20 Z" fill="url(#rip)" opacity=".7"/>
   <ellipse cx="395" cy="445" rx="34" ry="17" transform="rotate(-12 395 445)" fill="#2d494f" stroke="rgba(210,222,198,.32)" stroke-width="1.6"/>
   <ellipse cx="395" cy="445" rx="28" ry="13" transform="rotate(-12 395 445)" fill="url(#rip)" opacity=".7"/>
   <ellipse cx="455" cy="655" rx="25" ry="11" fill="#2d494f" stroke="rgba(210,222,198,.28)" stroke-width="1.3"/>
   <path d="${RIVER}" fill="none" stroke="rgba(20,35,38,.8)" stroke-width="29" stroke-linecap="round"/>
   <path d="${RIVER}" fill="none" stroke="#2b464d" stroke-width="24" stroke-linecap="round"/>
   <path d="${RIVER}" fill="none" stroke="#335760" stroke-width="16" stroke-linecap="round"/>
   <path d="${RIVER}" fill="none" stroke="rgba(125,170,175,.38)" stroke-width="6" stroke-linecap="round"/>
   <path d="${RIVER}" fill="none" stroke="rgba(215,238,232,.25)" stroke-width="1.2" stroke-dasharray="2 10"/>
  </g>
  ${bridges}
  <g id="g-fill">${pf}</g>
  <g pointer-events="none">${resVis}</g>
  <g id="g-roads" pointer-events="none">${roads.join('')}</g>
  <g id="g-border" pointer-events="none">${pb}</g>
  <g pointer-events="none">${clouds}</g>
  <g id="g-fx"></g>`;
  svgEl.querySelectorAll('.provf').forEach(el=>{
    el.addEventListener('click',()=>onProvClick(+el.dataset.id));
  });
}

function refreshMap(){
  svgEl.querySelectorAll('.provf').forEach(el=>{
    const n=N[+el.dataset.id];
    el.setAttribute('fill',F[n.o].fill);
    el.setAttribute('fill-opacity',F[n.o].fo);
    el.classList.toggle('sel',+el.dataset.id===S.sel);
  });
  svgEl.querySelectorAll('.provb').forEach(el=>{
    const id=+el.dataset.id,cur=N[S.sel];
    el.classList.toggle('sel',id===S.sel);
    el.classList.toggle('targetable',TARGETING&&cur&&cur.o==='player'&&cur.l.includes(id)&&N[id].o!=='player');
  });
}

/* ---------- NODES ---------- */
function unitHTML(sym,cnt,flag,veh){
  return `<div class="unit${veh?' veh':''}"><svg viewBox="${veh?'0 0 54 32':'0 0 32 40'}"><use href="#${sym}"/></svg><span class="ucnt">${cnt}</span><span class="ufl" style="background:${flag}"></span></div>`;
}
function renderNodes(){
  nodesEl.innerHTML=N.map(n=>{
    const f=F[n.o];
    const blds=[];if(n.b.s)blds.push('i-fac');if(n.b.a)blds.push('i-fuel');if(n.b.w)blds.push('i-wall');
    return `<div class="node${S.sel===n.id?' sel':''}${n.o==='neutral'?' neutral':''}" data-id="${n.id}" style="left:${n.x}px;top:${n.y}px">
      <div class="city-art">
        ${n.cap?`<div class="capbadge" style="background:${f.flag}">${f.em}</div>`:''}
        <svg class="${n.cap?'hq':''}" viewBox="${n.cap?'0 0 96 64':'0 0 80 56'}"><use href="#${n.cap?'s-hq':'s-city'}"/></svg>
        ${blds.length?`<div class="blds">${blds.map(b=>`<svg viewBox="0 0 18 18"><use href="#${b}"/></svg>`).join('')}</div>`:''}
      </div>
      <div class="city-name">${n.n}</div>
      <div class="city-res"><svg viewBox="0 0 18 18"><use href="#${n.r==='c'?'i-cash':n.r==='g'?'i-ammo':'i-fuel'}"/></svg><span>${n.prod}</span></div>
      <div class="troop tl">${n.u.i?unitHTML('s-sold',n.u.i,f.flag,false):''}${n.u.h?unitHTML('s-assault',n.u.h,f.flag,false):''}</div>
      <div class="troop tr">${n.u.v?unitHTML('s-truck',n.u.v,f.flag,true):''}</div>
    </div>`;
  }).join('');
  nodesEl.querySelectorAll('.node').forEach(el=>{
    el.addEventListener('click',ev=>{ev.stopPropagation();onProvClick(+el.dataset.id);});
  });
}

/* ---------- MARKERS ---------- */
function renderMarkers(){
  markersEl.innerHTML=S.m.map(m=>{
    const a=N[m.f],b=N[m.t];
    const x=a.x+(b.x-a.x)*m.p,y=a.y+(b.y-a.y)*m.p;
    return `<div class="mrc" style="left:${x}px;top:${y}px">${unitHTML(m.u.v>0?'s-truck':'s-sold',tot(m.u),F[m.o].flag,m.u.v>0)}</div>`;
  }).join('');
}

/* ---------- HUD ---------- */
function updateHud(){
  document.getElementById('rc').textContent=Math.floor(S.c);
  document.getElementById('rg').textContent=Math.floor(S.g);
  document.getElementById('rf').textContent=Math.floor(S.f);
  document.getElementById('ro').textContent=S.o;
}

/* ---------- DOCK ---------- */
function renderDock(){
  const n=N[S.sel],f=F[n.o];
  if(S.tab==='map'){
    if(n.o==='player'){
      const c1=Math.round(30*F.player.k),c2=Math.round(70*F.player.k);
      const dis=(c,g,fu)=>((S.c<c||S.g<(g||0)||S.f<(fu||0))?'disabled':'');
      tcEl.innerHTML=`<div class="dhead"><div class="dtitle">${n.n} <small>МОЩЬ ${Math.round(pwr(n.u))}</small></div><div class="dfac" style="color:${f.c}"><i style="background:${f.flag};color:${f.flag}"></i>${f.n}</div></div>
      <div class="dbody">
       <div class="drow">
        <button class="cbtn" data-act="hire" data-t="i" ${dis(c1,0,0)}><svg class="ua" viewBox="0 0 32 40"><use href="#s-sold"/></svg><span class="ct"><b>+2 Шпана</b><span>$${c1}</span></span></button>
        <button class="cbtn" data-act="hire" data-t="h" ${dis(c2,6,0)}><svg class="ua" viewBox="0 0 32 40"><use href="#s-assault"/></svg><span class="ct"><b>+2 Штурм</b><span>$${c2} + 6🔫</span></span></button>
        <button class="cbtn" data-act="hire" data-t="v" ${dis(110,4,8)}><svg class="ua veh" viewBox="0 0 54 32"><use href="#s-truck"/></svg><span class="ct"><b>+1 Тачка</b><span>$110 + 4🔫 + 8⛽</span></span></button>
       </div>
       <div class="drow">
        <button class="cbtn ${n.b.s?'done':''}" data-act="build" data-b="s" ${(n.b.s||S.c<380)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-fac"/></svg><span class="ct"><b>${n.b.s?'Цех готов':'Цех'}</b><span>${n.b.s?'+5 🔫 / тик':'$380'}</span></span></button>
        <button class="cbtn ${n.b.a?'done':''}" data-act="build" data-b="a" ${(n.b.a||S.c<380)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-fuel"/></svg><span class="ct"><b>${n.b.a?'АЗС готова':'АЗС'}</b><span>${n.b.a?'+5 ⛽ / тик':'$380'}</span></span></button>
        <button class="cbtn ${n.b.w?'done':''}" data-act="build" data-b="w" ${(n.b.w||S.c<220)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-wall"/></svg><span class="ct"><b>${n.b.w?'Баррикады':'Баррикады'}</b><span>${n.b.w?'+35% оборона':'$220'}</span></span></button>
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
    tcEl.innerHTML=`<div class="dhead"><div class="dtitle">Чёрный рынок</div><div class="dfac" style="color:#d3b475">$6 / $7</div></div>
    <div class="dbody"><div class="drow">
      <button class="cbtn" data-act="trade" data-r="g" data-dir="sell" ${(S.g<20)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-ammo"/></svg><span class="ct"><b>Продать 20🔫</b><span>+$120</span></span></button>
      <button class="cbtn" data-act="trade" data-r="g" data-dir="buy" ${(S.c<140)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-ammo"/></svg><span class="ct"><b>Купить 20🔫</b><span>−$140</span></span></button>
      <button class="cbtn" data-act="trade" data-r="f" data-dir="sell" ${(S.f<20)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-fuel"/></svg><span class="ct"><b>Продать 20⛽</b><span>+$120</span></span></button>
      <button class="cbtn" data-act="trade" data-r="f" data-dir="buy" ${(S.c<140)?'disabled':''}><svg class="bi" viewBox="0 0 18 18"><use href="#i-fuel"/></svg><span class="ct"><b>Купить 20⛽</b><span>−$140</span></span></button>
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

/* ---------- ACTIONS ---------- */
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
  const spd=(F[a.o].s||1)*(sv>0?1.35:1),d=Math.max(2.5,Math.round(7/spd));
  S.m.push({o:a.o,f:f,t:t,u:{i:si,h:sh,v:sv},tt:d,tl:d,p:0});
  if(a.o==='player'){
    bp(200,'sawtooth',.15);
    const line=document.createElementNS('http://www.w3.org/2000/svg','line');
    line.setAttribute('x1',a.x);line.setAttribute('y1',a.y);
    line.setAttribute('x2',N[t].x);line.setAttribute('y2',N[t].y);
    line.setAttribute('class','mvline');
    document.getElementById('g-fx').appendChild(line);
    S.m[S.m.length-1]._line=line;
  }
  lg('[ШТАБ]: Отряд выдвинулся на '+N[t].n);
  updateHud();renderNodes();renderMarkers();
}

/* ---------- AI ---------- */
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
function aiAttackTick(){
  if(!S.ok||Date.now()<S.frz)return;
  const fl=['sport','shpana','alko','torchi'];
  const fk=fl[aiTurn%4];aiTurn++;
  const mine=N.filter(x=>x.o===fk);
  if(!mine.length)return;
  let attacker=mine.find(x=>tot(x.u)>=35);
  if(!attacker){
    const ready=mine.filter(x=>tot(x.u)>=7);
    if(!ready.length)return;
    attacker=ready[Math.floor(Math.random()*ready.length)];
  }
  const targets=attacker.l.map(i=>N[i]).filter(x=>x.o!==fk).sort((x,y)=>pwr(x.u)-pwr(y.u));
  if(!targets.length)return;
  const target=targets[0];
  if(target.o==='player'){bp(200,'sawtooth',.25);lg('⚠️ '+F[fk].n+' идут на '+target.n+'!');}
  go(attacker.id,target.id,50);
}

/* ---------- TIMERS ---------- */
function tickEco(){
  if(!S.ok)return;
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
  try{localStorage.setItem('dw8',JSON.stringify({S:S,N:N}));}catch(e){}
  updateHud();renderNodes();renderDock();
}
function tickBattle(){
  if(!S.ok)return;
  let dirty=false;
  for(let i=S.m.length-1;i>=0;i--){
    const m=S.m[i];
    m.tl-=0.25;m.p=1-m.tl/m.tt;
    if(m.tl<=0){
      const t=N[m.t];
      if(t.o===m.o){
        t.u.i+=m.u.i;t.u.h+=m.u.h;t.u.v+=m.u.v;
      }else{
        const df=F[t.o].d*(t.b.w?1.35:1);
        const ap=pwrAtk(m.u,t)*F[m.o].a*(0.9+Math.random()*0.25);
        const dp=pwr(t.u)*df*(0.95+Math.random()*0.25);
        const won=ap>dp;
        logBattle({ts:Date.now(),atk:m.o,def:t.o,sector:t.n,atkU:m.u,defU:{i:t.u.i,h:t.u.h,v:t.u.v},ap:Math.round(ap),dp:Math.round(dp),won:won});
        if(won){
          const r=Math.max(0.25,1-(dp/ap)*0.7);
          t.o=m.o;t.u={i:Math.max(1,Math.round(m.u.i*r)),h:Math.round(m.u.h*r),v:Math.round(m.u.v*r)};
          S.nw.unshift('«'+F[m.o].n+'» захватили сектор '+t.n+'!');
          if(m.o==='player'){S.o+=10;bp(450,'triangle',.25);lg('🔥 Сектор '+t.n+' взят! (+10 🪙)');S.sel=m.t;}
        }else{
          const r=Math.max(0.2,1-(ap/dp)*0.6);
          t.u={i:Math.max(1,Math.round(t.u.i*r)),h:Math.round(t.u.h*r),v:Math.round(t.u.v*r)};
          if(t.o==='player')S.nw.unshift('«'+F[m.o].n+'» разбились о '+t.n+' — оборона держится.');
        }
        dirty=true;
      }
      if(m._line)m._line.remove();
      S.m.splice(i,1);
      if(N.every(x=>x.o==='player')){setTimeout(()=>alert('🏆 ОПЕРАЦИЯ ЗАВЕРШЕНА: ВЕСЬ ГОРОД ПОД ТВОИМ КОНТРОЛЕМ!'),50);}
    }
  }
  if(dirty){refreshMap();updateHud();renderNodes();renderDock();}
  renderMarkers();
}

/* ---------- INIT ---------- */
function attachUI(){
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
      updateHud();renderDock();return;
    }
  });
  document.querySelectorAll('.side .sb').forEach(b=>{
    b.addEventListener('click',()=>{
      document.querySelectorAll('.side .sb').forEach(x=>x.classList.remove('act'));
      b.classList.add('act');
      S.tab=b.dataset.t;TARGETING=false;
      refreshMap();renderDock();bp(650,'sine',.04);
    });
  });
  document.getElementById('bsnd').addEventListener('click',e=>{
    snd=!snd;e.target.textContent=snd?'🔊':'🔇';
    if(snd)bp(450,'sine',.1);
  });
  document.getElementById('brst').addEventListener('click',()=>{
    if(confirm('Сбросить операцию и начать заново?')){
      localStorage.removeItem('dw8');localStorage.removeItem('dw8_logs');location.reload();
    }
  });
  document.getElementById('bshp').addEventListener('click',()=>{
    document.getElementById('m-shop').style.display='flex';
  });
  document.getElementById('cshp').addEventListener('click',()=>{
    document.getElementById('m-shop').style.display='none';
  });
  document.getElementById('bpck').addEventListener('click',()=>{
    if(S.o>=20){S.o-=20;S.c+=1000;S.g+=50;S.f+=50;bp(450,'sine',.2);updateHud();}
    document.getElementById('m-shop').style.display='none';renderDock();
  });
  document.getElementById('bfrz').addEventListener('click',()=>{
    if(S.o>=30){S.o-=30;S.frz=Date.now()+20000;bp(200,'sawtooth',.3);lg('[ШТАБ]: Полиция перекрыла магистрали на 20с!');}
    document.getElementById('m-shop').style.display='none';updateHud();
  });
  document.getElementById('bmrc').addEventListener('click',()=>{
    const c=N[S.sel];
    if(c.o==='player'&&S.o>=40){S.o-=40;c.u.h+=10;c.u.v+=3;bp(450,'square',.2);lg('[ШТАБ]: Автоколонна ЧВК прибыла в '+c.n);updateHud();renderNodes();renderDock();}
    document.getElementById('m-shop').style.display='none';
  });
  document.querySelectorAll('#m-start [data-f]').forEach(b=>{
    b.addEventListener('click',()=>startGame(b.dataset.f));
  });
}

function startGame(fk){
  S.fk=fk;S.ok=1;
  F.player=Object.assign({},F[fk],{c:'#a4cc90',fill:'#7c9a67',fo:.42,flag:F[fk].flag,em:'Б',n:'Твоя банда'});
  N.forEach(n=>{if(n.o===fk&&n.id!==0)n.o='neutral';});
  document.getElementById('m-start').style.display='none';
  S.nw.unshift('«'+F[fk].n+'» развернули штаб в Ботанике.');
  bp(440,'triangle',.15);
  refreshMap();renderNodes();renderDock();updateHud();
  fitView();
}

function tryLoad(){
  try{
    const sv=localStorage.getItem('dw8');
    if(!sv)return false;
    const d=JSON.parse(sv);
    if(!d||!d.S||!d.N)return false;
    const s=d.S,n=d.N;
    // merge saved ownership/troops onto fresh map
    if(Array.isArray(n)&&n.length===N.length){
      n.forEach(saved=>{
        const cur=N[saved.id];
        if(!cur)return;
        cur.o=saved.o||cur.o;
        if(saved.u)cur.u=Object.assign({i:0,h:0,v:0},saved.u);
        if(saved.b)cur.b=Object.assign({s:0,a:0,w:0},saved.b);
      });
    }
    S=Object.assign({},S,s);
    if(!S.ai)S.ai={};
    if(!S.pct)S.pct=50;
    S.m=[];S.atk=0;S.tab='map';S.frz=0;
    if(S.fk&&F[S.fk])F.player=Object.assign({},F[S.fk],{c:'#a4cc90',fill:'#7c9a67',fo:.42,flag:F[S.fk].flag,em:'Б',n:'Твоя банда'});
    document.getElementById('cbox').style.display='flex';
    document.getElementById('cinf').textContent='Секторов: '+N.filter(x=>x.o==='player').length+'/12 • $'+Math.floor(S.c);
    document.getElementById('bcnt').addEventListener('click',()=>{
      S.ok=1;
      document.getElementById('cbox').style.display='none';
      bp(440,'triangle',.15);
      refreshMap();renderNodes();renderDock();updateHud();
      fitView();
    });
    return true;
  }catch(e){console.error(e);return false;}
}

function startTimers(){
  setInterval(tickEco,5000);
  setInterval(aiAttackTick,AI_TURN_GAP);
  setInterval(tickBattle,250);
}

function init(){
  drawBase();
  attachUI();
  const loaded=tryLoad();
  if(!loaded){
    document.getElementById('m-start').style.display='flex';
  }
  refreshMap();
  renderNodes();
  renderDock();
  updateHud();
  requestAnimationFrame(()=>{fitView();});
  startTimers();
}
init();

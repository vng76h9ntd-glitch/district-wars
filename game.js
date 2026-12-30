// === DISTRICT WARS 4.0: ДОРОЖНАЯ ПАУТИНА И МАРШРУТЫ (SUPREMACY / WW3 STYLE) ===
const tg = window.Telegram?.WebApp;
function lockTelegramSwipe() {
  try {
    tg?.ready();
    tg?.expand();
    tg?.disableVerticalSwipes?.();
    window.TelegramWebviewProxy?.postEvent('web_app_setup_swipe_behavior', JSON.stringify({ allow_vertical_swipe: false }));
  } catch (e) {}
  window.scrollTo(0, 1);
}
lockTelegramSwipe();
window.addEventListener('load', lockTelegramSwipe);

const haptic = (type = 'light') => {
  try { tg?.HapticFeedback?.impactOccurred(type); } catch (e) {}
};

// 1. Фракции в палитре Supremacy 1914
const F = {
  player:  { n: 'Ботаника (Вы)',    c: '#7A8B69', fill: '#7A8B69', d: '+10% доход MDL, старт в Ботанике',          start: 0 },
  sport:   { n: 'Спортсмены',       c: '#9E5A54', fill: '#9E5A54', d: 'Атака +20%, старт на Рышкановке',          start: 3 },
  shpana:  { n: 'Шпана',            c: '#6E7F8D', fill: '#6E7F8D', d: 'Дешёвый найм, старт на Буюканах',          start: 5 },
  alko:    { n: 'Старая гвардия',   c: '#9C8A5E', fill: '#9C8A5E', d: 'Оборона +15%, старт на Телецентре',        start: 7 },
  torchi:  { n: 'Теневой синдикат', c: '#7D6A85', fill: '#7D6A85', d: 'Бонус патронов и ночных атак, Чеканы',     start: 2 },
  neutral: { n: 'Местные',          c: '#B5B09C', fill: '#B5B09C', d: 'Нейтральный сектор',                       start: -1 }
};

// 2. 16 районов Кишинёва
const P = [
  { id: 0,  n: 'Ботаника',     x: 655, y: 515, r: 'c', inc: 40, o: 'neutral', l: new Array(1, 8, 9, 15),      b: { s: 0, a: 0, w: 0 }, p: '565,445 735,445 775,565 695,620 555,585' },
  { id: 1,  n: 'Вокзал',       x: 545, y: 405, r: 'f', inc: 25, o: 'neutral', l: new Array(0, 2, 4, 8),       b: { s: 0, a: 0, w: 0 }, p: '485,355 615,345 645,440 565,450 485,435' },
  { id: 2,  n: 'Чеканы',       x: 715, y: 270, r: 'a', inc: 30, o: 'neutral', l: new Array(1, 3, 14),         b: { s: 0, a: 0, w: 0 }, p: '615,175 815,190 835,355 635,350 605,260' },
  { id: 3,  n: 'Рышкановка',   x: 525, y: 225, r: 'c', inc: 35, o: 'neutral', l: new Array(2, 4, 10, 11),     b: { s: 0, a: 0, w: 0 }, p: '435,145 615,160 605,280 490,310 425,245' },
  { id: 4,  n: 'Центр',        x: 430, y: 365, r: 'c', inc: 45, o: 'neutral', l: new Array(1, 3, 5, 7, 8),  b: { s: 0, a: 0, w: 0 }, p: '360,305 490,310 490,435 370,435 350,365' },
  { id: 5,  n: 'Буюканы',      x: 255, y: 285, r: 'a', inc: 35, o: 'neutral', l: new Array(4, 6, 7, 11, 13),  b: { s: 0, a: 0, w: 0 }, p: '145,215 355,215 360,355 225,375 135,310' },
  { id: 6,  n: 'Дурлешты',     x: 185, y: 425, r: 'f', inc: 25, o: 'neutral', l: new Array(5, 7, 12, 13),     b: { s: 0, a: 0, w: 0 }, p: '115,365 245,375 260,485 130,495 105,430' },
  { id: 7,  n: 'Телецентр',    x: 335, y: 495, r: 'f', inc: 30, o: 'neutral', l: new Array(4, 5, 6, 8, 12),   b: { s: 0, a: 0, w: 0 }, p: '255,425 415,435 420,560 265,570 245,495' },
  { id: 8,  n: 'Рынок',        x: 490, y: 500, r: 'a', inc: 30, o: 'neutral', l: new Array(0, 1, 4, 7),       b: { s: 0, a: 0, w: 0 }, p: '415,440 565,450 555,575 420,560' },
  { id: 9,  n: 'Аэропорт',     x: 745, y: 635, r: 'f', inc: 35, o: 'neutral', l: new Array(0, 15),            b: { s: 0, a: 0, w: 0 }, p: '695,585 815,580 825,685 680,690' },
  { id: 10, n: 'Старая Почта', x: 535, y: 115, r: 'f', inc: 25, o: 'neutral', l: new Array(3, 11, 14),        b: { s: 0, a: 0, w: 0 }, p: '445,70 645,75 655,160 440,145' },
  { id: 11, n: 'Скулянка',     x: 325, y: 160, r: 'c', inc: 25, o: 'neutral', l: new Array(3, 5, 10, 13),     b: { s: 0, a: 0, w: 0 }, p: '225,105 435,120 425,220 220,205' },
  { id: 12, n: 'Кодру',        x: 215, y: 615, r: 'f', inc: 25, o: 'neutral', l: new Array(6, 7),           b: { s: 0, a: 0, w: 0 }, p: '115,505 265,570 315,675 135,680 95,595' },
  { id: 13, n: 'Ватра',        x: 105, y: 215, r: 'f', inc: 25, o: 'neutral', l: new Array(5, 6, 11),       b: { s: 0, a: 0, w: 0 }, p: '35,140 220,130 220,210 135,310 40,295' },
  { id: 14, n: 'Крикова',      x: 735, y: 105, r: 'a', inc: 30, o: 'neutral', l: new Array(2, 10),          b: { s: 0, a: 0, w: 0 }, p: '645,45 845,50 855,185 655,165' },
  { id: 15, n: 'Сынжера',      x: 835, y: 505, r: 'c', inc: 30, o: 'neutral', l: new Array(0, 9),           b: { s: 0, a: 0, w: 0 }, p: '745,425 875,430 880,585 775,565' }
];
// 3. Граф дорожной сети (16 городских центров + пограничные перекрёстки на каждой трассе)
const RN = [];
function buildRoadGraph() {
  RN.length = 0;
  P.forEach(p => {
    RN.push({ id: p.id, pid: p.id, kind: 'city', x: p.x, y: p.y, l: new Array() });
  });

  const done = new Set();
  P.forEach(a => a.l.forEach(bi => {
    const key = a.id < bi ? `${a.id}-${bi}` : `${bi}-${a.id}`;
    if (done.has(key)) return;
    done.add(key);
    const b = P[bi];

    const jA = {
      id: RN.length, pid: a.id, kind: 'junc',
      x: Math.round(a.x + (b.x - a.x) * 0.33),
      y: Math.round(a.y + (b.y - a.y) * 0.33),
      l: new Array()
    };
    RN.push(jA);

    const jB = {
      id: RN.length, pid: b.id, kind: 'junc',
      x: Math.round(a.x + (b.x - a.x) * 0.67),
      y: Math.round(a.y + (b.y - a.y) * 0.67),
      l: new Array()
    };
    RN.push(jB);

    const link = (u, v) => {
      if (!RN[u].l.includes(v)) RN[u].l.push(v);
      if (!RN[v].l.includes(u)) RN[v].l.push(u);
    };
    link(a.id, jA.id);
    link(jA.id, jB.id);
    link(jB.id, b.id);
  }));

  // Объездные дороги между перекрёстками внутри одного района
  P.forEach(p => {
    const localJuncs = RN.filter(n => n.pid === p.id && n.kind === 'junc');
    for (let i = 0; i < localJuncs.length; i++) {
      for (let j = i + 1; j < localJuncs.length; j++) {
        const d = Math.hypot(localJuncs[i].x - localJuncs[j].x, localJuncs[i].y - localJuncs[j].y);
        if (d < 195) {
          if (!localJuncs[i].l.includes(localJuncs[j].id)) localJuncs[i].l.push(localJuncs[j].id);
          if (!localJuncs[j].l.includes(localJuncs[i].id)) localJuncs[j].l.push(localJuncs[i].id);
        }
      }
    }
  });
}

function findNearestRoadNode(x, y, preferPid = null) {
  let best = RN[0], bestScore = 999999;
  RN.forEach(nd => {
    let d = Math.hypot(nd.x - x, nd.y - y);
    if (preferPid !== null && nd.pid !== preferPid) d += 35;
    if (d < bestScore) { bestScore = d; best = nd; }
  });
  return best;
}
function projectOnNearestRoad(x, y) {
  let best = { x, y, a: 0, b: 0, dist: 999999 };
  const seen = new Set();
  RN.forEach(u => u.l.forEach(vid => {
    const key = u.id < vid ? `${u.id}-${vid}` : `${vid}-${u.id}`;
    if (seen.has(key)) return;
    seen.add(key);
    const v = RN[vid];
    const dx = v.x - u.x, dy = v.y - u.y;
    const len2 = dx * dx + dy * dy;
    const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((x - u.x) * dx + (y - u.y) * dy) / len2));
    const px = Math.round(u.x + t * dx);
    const py = Math.round(u.y + t * dy);
    const d = Math.hypot(x - px, y - py);
    if (d < best.dist) best = { x: px, y: py, a: u.id, b: v.id, pid: t < 0.5 ? u.pid : v.pid, dist: d };
  }));
  return best;
}

function findRoadPath(startNodeId, goalNodeId) {
  if (startNodeId === goalNodeId) return new Array();
  const dist = {}, prev = {}, unvisited = new Set();
  RN.forEach(n => { dist[n.id] = Infinity; prev[n.id] = null; unvisited.add(n.id); });
  dist[startNodeId] = 0;

  while (unvisited.size > 0) {
    let u = null, minD = Infinity;
    unvisited.forEach(id => { if (dist[id] < minD) { minD = dist[id]; u = id; } });
    if (u === null || u === goalNodeId) break;
    unvisited.delete(u);

    RN[u].l.forEach(v => {
      if (!unvisited.has(v)) return;
      const w = Math.hypot(RN[v].x - RN[u].x, RN[v].y - RN[u].y);
      const alt = dist[u] + w;
      if (alt < dist[v]) { dist[v] = alt; prev[v] = u; }
    });
  }

  const path = new Array();
  let cur = goalNodeId;
  while (cur !== null) {
    path.unshift(cur);
    cur = prev[cur];
  }
  return path[0] === startNodeId ? path.slice(1) : new Array();
}

// 4. Состояние кампании 4.0
let nextSquadId = 1;
const S = {
  ok: false, fac: 'player',
  selProv: 0,
  selSquadId: -1,
  tab: 'move', pct: 100,
  c: 500, a: 80, f: 60, ecoSec: 20, tickCount: 0, isNight: false, questStep: 0,
  squads: [],
  pacts: {},
  marketRate: 1.0,
  ai: { sport: { c: 360, a: 60, f: 45 }, shpana: { c: 360, a: 60, f: 45 }, alko: { c: 360, a: 60, f: 45 }, torchi: { c: 360, a: 60, f: 45 } }
};

const tot = u => (u.i || 0) + (u.h || 0) + (u.v || 0) + (u.t || 0);
const pwr = u => (u.i || 0) * 1.0 + (u.h || 0) * 2.2 + (u.v || 0) * 4.8 + (u.t || 0) * 9.5;

function createSquad(owner, nodeId, units) {
  const nd = RN[nodeId];
  const sq = {
    id: nextSquadId++, o: owner, pid: nd.pid, nodeId: nd.id,
    x: nd.x, y: nd.y, path: new Array(),
    u: { i: units.i || 0, h: units.h || 0, v: units.v || 0, t: units.t || 0 }
  };
  S.squads.push(sq);
  return sq;
}

function isPointVisible(x, y, pid) {
  if (P[pid] && P[pid].o === S.fac) return true;
  if (P[pid] && P[pid].l.some(i => P[i].o === S.fac)) return true;
  if (S.squads.some(sq => sq.o === S.fac && Math.hypot(sq.x - x, sq.y - y) < 215)) return true;
  return P.some(rad => rad.o === S.fac && rad.b.w > 0 && rad.l.some(mid => P[mid].l.includes(pid)));
}

// 5. Отрисовка SVG-карты с полноценной дорожной паутиной
// 5. Отрисовка SVG-карты в стиле Supremacy 1914 (бумажная векторная закраска)
function drawMap() {
  const svg = document.getElementById('map-svg');
  const clips = P.map(p => `<clipPath id="cp-${p.id}"><polygon points="${p.p}"/></clipPath>`).join('');

    // Бесшовная матовая заливка районов + двойная граница Supremacy 1914
  const polys = P.map(p => `
    <polygon class="prov-pad" data-pid="${p.id}" points="${p.p}" fill="${F[p.o].fill}" stroke="${F[p.o].fill}" stroke-width="18" stroke-linejoin="round" opacity="0.88"/>
    <polygon class="provf" data-pid="${p.id}" points="${p.p}" fill="${F[p.o].fill}" fill-opacity="0.92" stroke="#3D423A" stroke-width="1" stroke-linejoin="round"/>
    <g clip-path="url(#cp-${p.id})" pointer-events="none">
      <polygon class="glow-w" data-pid="${p.id}" points="${p.p}" fill="none" stroke="#2B3028" stroke-width="6" stroke-opacity="0.5" stroke-linejoin="round"/>
      <polygon class="glow-m" data-pid="${p.id}" points="${p.p}" fill="none" stroke="#E6E2D3" stroke-width="2.2" stroke-opacity="0.94" stroke-linejoin="round"/>
    </g>`).join('');

  // Изящная река Бык и озёра Кишинёва (#3A4A54) внутри границ карты
  const waterSvg = `
    <g pointer-events="none">
      <path d="M 135,295 Q 340,355 510,450 T 910,635 T 1245,755" fill="none" stroke="#3A4A54" stroke-width="5" stroke-linecap="round" opacity="0.9"/>
      <ellipse cx="965" cy="795" rx="20" ry="10" transform="rotate(-18 965 795)" fill="#3A4A54" stroke="#2B363D" stroke-width="0.9"/>
      <ellipse cx="565" cy="595" rx="24" ry="13" transform="rotate(14 565 595)" fill="#3A4A54" stroke="#2B363D" stroke-width="0.9"/>
      <ellipse cx="145" cy="305" rx="30" ry="14" transform="rotate(-22 145 305)" fill="#3A4A54" stroke="#2B363D" stroke-width="0.9"/>
      <ellipse cx="790" cy="315" rx="16" ry="9" fill="#3A4A54" stroke="#2B363D" stroke-width="0.9"/>
    </g>`;

  // Непрерывные дороги цвета тёмной оливы (#4A5442, 1.5px)
  const drawn = new Set();
  let roads = '';
  RN.forEach(a => a.l.forEach(bi => {
    const key = a.id < bi ? `${a.id}-${bi}` : `${bi}-${a.id}`;
    if (drawn.has(key)) return;
    drawn.add(key);
    const b = RN[bi];
    roads += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#4A5442" stroke-width="1.5" stroke-opacity="0.85" stroke-linecap="round"/>`;
  }));

  const juncsSvg = RN.map(nd => {
    if (nd.kind === 'city') return '';
    return `<circle class="r-junc" data-nid="${nd.id}" cx="${nd.x}" cy="${nd.y}" r="3.4" fill="#E6E2D3" stroke="#3D423A" stroke-width="1.2"/>`;
  }).join('');

  // Углы наклона крупных фоновых названий по форме районов
  const angles = { 0: -14, 1: -8, 2: 16, 3: -12, 4: -5, 5: 10, 6: -15, 7: 8, 8: -10, 9: 12, 10: -6, 11: 9, 12: -16, 13: 14, 14: -10, 15: 15 };
  const specialNames = new Set(['Центр', 'Рынок', 'Вокзал', 'Кодру', 'Ватра', 'Крикова', 'Сынжера']);

    const hubs = P.map(p => {
    const resIcon = p.r === 'c' ? 'cash' : p.r === 'a' ? 'ammo' : 'fuel';
    const star = specialNames.has(p.n) ? '★ ' : '';
    const spacedTitle = p.n.toUpperCase().split('').join(' ');
    const ang = angles[p.id] || 0;
    const fSize = p.n.length >= 9 ? 11.5 : 13.5;
    const boxW = Math.max(76, p.n.length * 9 + 24);

    return `
      <g pointer-events="none">
        <text x="${p.x}" y="${p.y - 16}" style="font-size:${fSize}px;letter-spacing:4.5px" transform="rotate(${ang} ${p.x} ${p.y - 16})" class="prov-region-lbl">${spacedTitle}</text>
        <image href="assets/${resIcon}.png" x="${p.x - boxW / 2 - 22}" y="${p.y + 8}" width="19" height="19"/>
        <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#191C18" stroke="#E6E2D3" stroke-width="1.6"/>
        <rect x="${p.x - boxW / 2}" y="${p.y + 9}" width="${boxW}" height="17" class="prov-city-box"/>
        <text x="${p.x}" y="${p.y + 21}" class="prov-lbl">${star}${p.n.toUpperCase()}</text>
        <text x="${p.x}" y="${p.y + 36}" class="prov-sub">+${p.inc} MDL</text>
      </g>`;
  }).join('');

  svg.innerHTML = `
    <defs>
      <filter id="paper-tex"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="1.2"/><feFuncG type="linear" slope="1.2"/><feFuncB type="linear" slope="1.2"/></feComponentTransfer></filter>
      <marker id="atk-arrow" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.5 6 z" fill="#8F2D28" stroke="#E6E2D3" stroke-width="0.8"/>
      </marker>
      <marker id="mov-arrow" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.5 6 z" fill="#4A5442" stroke="#E6E2D3" stroke-width="0.8"/>
      </marker>
      ${clips}
    </defs>
    <rect x="0" y="0" width="1350" height="1125" fill="#CFC9B6"/>
    <image href="assets/map-bg.jpg" x="0" y="0" width="1350" height="1125" opacity="0.14" filter="url(#paper-tex)" preserveAspectRatio="xMidYMid slice"/>
    ${polys}
    ${waterSvg}
    <g id="g-roads">${roads}</g>
    <g id="g-juncs">${juncsSvg}</g>
    <g id="g-bld" pointer-events="none"></g>
    ${hubs}
    <g id="g-fx" pointer-events="none"></g>
    <image href="assets/desk-frame.png" x="-165" y="-142" width="1680" height="1410" preserveAspectRatio="none" pointer-events="none"/>
  `;

  svg.querySelectorAll('.provf').forEach(el => {
    let tx = 0, ty = 0;
    el.addEventListener('pointerdown', e => { tx = e.clientX; ty = e.clientY; });
    el.addEventListener('pointerup', e => {
      if (Math.hypot(e.clientX - tx, e.clientY - ty) < 18) {
        e.stopPropagation();
        const mapX = Math.round((e.clientX - cam.x) / cam.s);
        const mapY = Math.round((e.clientY - cam.y) / cam.s);
        onMapPointClick(+el.dataset.pid, mapX, mapY);
      }
    });
  });

  svg.querySelectorAll('.r-junc').forEach(el => {
    let tx = 0, ty = 0;
    el.addEventListener('pointerdown', e => { tx = e.clientX; ty = e.clientY; });
    el.addEventListener('pointerup', e => {
      if (Math.hypot(e.clientX - tx, e.clientY - ty) < 18) {
        e.stopPropagation();
        const nd = RN[+el.dataset.nid];
        onMapPointClick(nd.pid, nd.x, nd.y, nd.id);
      }
    });
  });
}
// 6. Отрисовка карты, построек и отрядов на дорожной сети
function refreshMap() {
    document.querySelectorAll('.provf, .prov-pad').forEach(el => {
    const pid = +el.dataset.pid, p = P[pid];
    el.setAttribute('fill', F[p.o].fill);
    if (el.classList.contains('prov-pad')) el.setAttribute('stroke', F[p.o].fill);
    el.classList.toggle('sel', pid === S.selProv);
  });

  document.querySelectorAll('.glow-w').forEach(el => el.setAttribute('stroke', '#2B3028'));
document.querySelectorAll('.glow-m').forEach(el => el.setAttribute('stroke', '#E6E2D3'));

  const bldEl = document.getElementById('g-bld');
  if (bldEl) {
    bldEl.innerHTML = P.map(p => {
      let out = '';
      if (p.o !== 'neutral' && F[p.o].start === p.id) {
        out += `<image href="assets/city.png" x="${p.x - 21}" y="${p.y - 34}" width="42" height="42"/>`;
      }
      if (p.b.s > 0) out += `<image href="assets/workshop.png" x="${p.x + 15}" y="${p.y - 23}" width="36" height="36"/>`;
      if (p.b.a > 0) out += `<image href="assets/gas.png" x="${p.x - 19}" y="${p.y + 9}" width="34" height="34"/>`;
      if (p.b.w > 0) out += `<image href="assets/barricade.png" x="${p.x + 17}" y="${p.y + 7}" width="34" height="34"/>`;
      return out;
    }).join('');
  }

  renderSquads();
}

function renderSquads() {
  const svgInf = `<svg width="12" height="8" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1 1L13 9M13 1L1 9" stroke="currentColor" stroke-width="1.2"/></svg>`;
  const svgAsl = `<svg width="12" height="8" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1 1L13 9M13 1L1 9M7 1V9" stroke="currentColor" stroke-width="1.2"/></svg>`;
  const svgVeh = `<svg width="12" height="8" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><ellipse cx="7" cy="5" rx="4" ry="2.2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`;
  const svgApc = `<svg width="12" height="8" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><ellipse cx="7" cy="5" rx="4.5" ry="2.4" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.3"/></svg>`;

  const uLayer = document.getElementById('units-layer');
  const fx = document.getElementById('g-fx');
  let linesHTML = '';

  uLayer.innerHTML = S.squads.map(sq => {
    if (tot(sq.u) <= 0) return '';
    if (!isPointVisible(sq.x, sq.y, sq.pid)) {
      return `<div class="sup-stack" style="left:${sq.x}px;top:${sq.y}px;pointer-events:none"><div class="fog-tag">?</div></div>`;
    }

    // Рисуем ломаный маршрут движения строго по всем промежуточным перекрёсткам трассы
        if (sq.path && sq.path.length > 0) {
      const pts = [`${Math.round(sq.x)},${Math.round(sq.y)}`];
      sq.path.forEach(step => {
        const pt = typeof step === 'number' ? RN[step] : step;
        pts.push(`${pt.x},${pt.y}`);
      });
      const lastStep = sq.path[sq.path.length - 1];
      const lastObj = typeof lastStep === 'number' ? RN[lastStep] : lastStep;
      const isAtk = P[lastObj.pid].o !== sq.o;
            const col = isAtk ? '#8F2D28' : '#5C4328';
      const mk = isAtk ? 'url(#atk-arrow)' : 'url(#mov-arrow)';
      linesHTML += `<polyline points="${pts.join(' ')}" class="mvline" style="stroke:${col}" marker-end="${mk}"/>`;
    }

    const isEnemy = sq.o !== S.fac;
    const isSel = (sq.id === S.selSquadId);
    const tagCls = isEnemy ? 'sup-tag enemy' : 'sup-tag';
    const dotCol = F[sq.o].c;

    let figs = '';
    if (sq.u.i > 0) figs += `<div class="sup-unit"><img class="sup-sprite" src="assets/sold.png"><span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgInf}${sq.u.i}</span></div>`;
    if (sq.u.h > 0) figs += `<div class="sup-unit"><img class="sup-sprite" src="assets/assault.png"><span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgAsl}${sq.u.h}</span></div>`;
    if (sq.u.v > 0) figs += `<div class="sup-unit veh"><img class="sup-sprite" src="assets/truck.png"><span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgVeh}${sq.u.v}</span></div>`;
    if (sq.u.t > 0) figs += `<div class="sup-unit veh"><img class="sup-sprite" src="assets/apc.png"><span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgApc}${sq.u.t}</span></div>`;

    const movingBadge = (sq.path && sq.path.length > 0) ? `<div class="march-eta">▶</div>` : '';
    return `<div class="sup-stack ${isSel ? 'selected-unit' : ''}" data-sqid="${sq.id}" style="left:${sq.x}px;top:${sq.y}px"><div class="sup-row">${figs}</div>${movingBadge}</div>`;
  }).join('');

  if (fx) fx.innerHTML = linesHTML;

  uLayer.querySelectorAll('.sup-stack[data-sqid]').forEach(el => {
    let tx = 0, ty = 0;
    el.addEventListener('pointerdown', e => { tx = e.clientX; ty = e.clientY; });
    el.addEventListener('pointerup', e => {
      if (Math.hypot(e.clientX - tx, e.clientY - ty) < 18) {
        e.stopPropagation();
        onSquadClick(+el.dataset.sqid);
      }
    });
  });
}

// 7. Клик по отряду VS клик по дороге/перекрёстку/району
function onSquadClick(sqId) {
  const sq = S.squads.find(x => x.id === sqId);
  if (!sq) return;

  if (S.selSquadId >= 0) {
    if (S.selSquadId === sqId) {
      S.selSquadId = -1;
      logMsg('Выделение отряда снято.');
      refreshMap();
      renderUI();
      return;
    }
    orderSquadRoadMove(S.selSquadId, sq.nodeId, { x: sq.x, y: sq.y, pid: sq.pid, a: sq.nodeId, b: sq.nodeId });
    return;
  }

  if (sq.o === S.fac) {
    haptic('medium');
    S.selSquadId = sqId;
    S.selProv = sq.pid;
    S.tab = 'move';
    logMsg(`🎯 Отряд #${sq.id} выделен! Тапните в любую точку дороги.`);
    refreshMap();
    renderUI();
    return;
  }

  S.selProv = sq.pid;
  refreshMap();
  renderUI();
}

function onMapPointClick(pid, mapX, mapY, exactNodeId = null) {
  haptic('light');
  if (S.selSquadId >= 0) {
    if (exactNodeId !== null) {
      const nd = RN[exactNodeId];
      orderSquadRoadMove(S.selSquadId, nd.id, { x: nd.x, y: nd.y, pid: nd.pid, a: nd.id, b: nd.id });
    } else {
      const spot = projectOnNearestRoad(mapX, mapY);
      orderSquadRoadMove(S.selSquadId, spot.a, spot);
    }
    return;
  }

  S.selProv = pid;
  refreshMap();
  renderUI();
}

function orderSquadRoadMove(sqId, goalNodeId, exactSpot = null) {
  const sq = S.squads.find(x => x.id === sqId);
  if (!sq) return;

  const targetPid = exactSpot ? exactSpot.pid : RN[goalNodeId].pid;
  const targetProv = P[targetPid];
  if (sq.o === S.fac && targetProv.o !== S.fac && S.pacts[targetProv.o] > 0) {
    logMsg(`🤝 Действует пакт с «${F[targetProv.o].n}» (${S.pacts[targetProv.o]} тик.)!`);
    return;
  }

  // Проверяем, не находится ли отряд уже на том же отрезке дороги [a - b]
  const curSpot = projectOnNearestRoad(sq.x, sq.y);
  const sameSegment = exactSpot && curSpot.dist < 14 &&
    ((curSpot.a === exactSpot.a && curSpot.b === exactSpot.b) || (curSpot.a === exactSpot.b && curSpot.b === exactSpot.a));

  let fullPath = new Array();
  if (sameSegment) {
    // Едем напрямую по этой же дороге без заезда на перекрёсток!
    fullPath.push({ x: exactSpot.x, y: exactSpot.y, pid: exactSpot.pid });
  } else {
    const startNode = (sq.path && sq.path.length > 0 && typeof sq.path[0] === 'number') ? RN[sq.path[0]] : RN[sq.nodeId];
    const candA = exactSpot ? exactSpot.a : goalNodeId;
    const candB = exactSpot ? exactSpot.b : goalNodeId;
    const pathA = findRoadPath(startNode.id, candA);
    const pathB = findRoadPath(startNode.id, candB);
    const bestRoute = (candA === candB || pathA.length <= pathB.length) ? pathA : pathB;
    const chosenEntry = (bestRoute === pathA) ? candA : candB;

    if (startNode.id !== sq.nodeId && sq.path.length > 0) fullPath.push(startNode.id);
    if (startNode.id !== chosenEntry) fullPath.push(...bestRoute);
    if (exactSpot && (exactSpot.x !== RN[chosenEntry].x || exactSpot.y !== RN[chosenEntry].y)) {
      fullPath.push({ x: exactSpot.x, y: exactSpot.y, pid: exactSpot.pid });
    }
  }

  if (fullPath.length === 0) return;

  // Поштучное отделение бойцов
  let mover = sq;
  const totalHere = tot(sq.u);
  const wantSend = (sq.o === S.fac && S.splitCount > 0 && S.splitCount < totalHere) ? S.splitCount : totalHere;
  const needSplit = (sq.o === S.fac && (wantSend < totalHere || moveOnlyType !== null));

  if (needSplit) {
    let si = 0, sh = 0, sv = 0, st = 0;
    if (moveOnlyType) {
      const avail = sq.u[moveOnlyType] || 0;
      const take = Math.min(avail, wantSend > 0 ? wantSend : avail);
      if (moveOnlyType === 'i') si = take;
      if (moveOnlyType === 'h') sh = take;
      if (moveOnlyType === 'v') sv = take;
      if (moveOnlyType === 't') st = take;
    } else {
      let rem = wantSend;
      si = Math.min(sq.u.i, rem); rem -= si;
      sh = Math.min(sq.u.h, rem); rem -= sh;
      sv = Math.min(sq.u.v, rem); rem -= sv;
      st = Math.min(sq.u.t, rem); rem -= st;
    }
    if (si + sh + sv + st <= 0) return;

    if (si + sh + sv + st < totalHere) {
      sq.u.i -= si; sq.u.h -= sh; sq.u.v -= sv; sq.u.t -= st;
      mover = createSquad(sq.o, sq.nodeId, { i: si, h: sh, v: sv, t: st });
      mover.x = sq.x; mover.y = sq.y;
    }
  }

  if (sq.o === S.fac && targetPid !== sq.pid) {
    const fuelNeed = mover.u.v * 2 + mover.u.t * 4;
    if (S.f < fuelNeed) {
      logMsg(`Нужно ${fuelNeed} топлива для марша техники в другой район!`);
      return;
    }
    S.f -= fuelNeed;
  }

  mover.path = fullPath;

  if (sq.o === S.fac) {
    haptic('medium');
    S.selSquadId = mover.id;
    S.splitCount = 0;
    logMsg(`🛣️ Маршрут задан (${tot(mover.u)} ед.). Можно сразу указать новую точку.`);
    renderUI();
  }
  refreshMap();
}

// 9. Движение отрядов строго по звеньям дорожной сети и бои на трассах
function stepSquads() {
  let moved = false;
  const hasVokzalMap = {};
  P.forEach(p => { if (p.n === 'Вокзал' && p.o !== 'neutral') hasVokzalMap[p.o] = true; });

  for (let i = S.squads.length - 1; i >= 0; i--) {
    const sq = S.squads[i];
    if (!sq.path || sq.path.length === 0) continue;

        moved = true;
    const step = sq.path[0];
    const targetPt = typeof step === 'number' ? RN[step] : step;
    const dx = targetPt.x - sq.x, dy = targetPt.y - sq.y;
    const dist = Math.hypot(dx, dy);
    const baseSpd = (sq.u.v > 0 || sq.u.t > 0) ? 7.2 : 5.0;
    const spd = baseSpd * (hasVokzalMap[sq.o] ? 1.25 : 1.0);

    if (dist <= spd) {
      sq.x = targetPt.x;
      sq.y = targetPt.y;
      sq.pid = targetPt.pid;
      if (typeof step === 'number') {
        sq.nodeId = step;
        onSquadNodeReached(sq, RN[step]);
      } else {
        sq.nodeId = findNearestRoadNode(sq.x, sq.y, sq.pid).id;
      }
      sq.path.shift();
    } else {
      sq.x += (dx / dist) * spd;
      sq.y += (dy / dist) * spd;
    }
  }
  // Перехват и встречный бой на дороге (радиус 26px)
  for (let i = 0; i < S.squads.length; i++) {
    const a = S.squads[i];
    if (tot(a.u) <= 0) continue;
    for (let j = i + 1; j < S.squads.length; j++) {
      const b = S.squads[j];
      if (tot(b.u) <= 0 || a.o === b.o) continue;
      if (Math.hypot(a.x - b.x, a.y - b.y) < 26) {
        resolveSquadClash(a, b);
        moved = true;
      }
    }
  }

  for (let i = S.squads.length - 1; i >= 0; i--) {
    if (tot(S.squads[i].u) <= 0) {
      if (S.selSquadId === S.squads[i].id) S.selSquadId = -1;
      S.squads.splice(i, 1);
      moved = true;
    }
  }

  if (moved) renderSquads();
}

function onSquadNodeReached(sq, node) {
  const prov = P[node.pid];
  // Захват района происходит при выходе на его городской центр (если там нет защитников)
  if (node.kind === 'city' && prov.o !== sq.o) {
    const defenders = S.squads.filter(x => x.pid === prov.id && x.o !== sq.o && tot(x.u) > 0);
    if (defenders.length === 0) {
      if (prov.n === 'Крикова' && !prov._cricovaUsed && prov.o !== 'neutral') {
        prov._cricovaUsed = true;
        createSquad(prov.o, prov.id, { i: 2, h: 1, v: 0, t: 0 });
        if (sq.o === S.fac) logMsg('🕳️ Катакомбы Крикова! Из подземелий вышел резерв.');
        refreshMap();
        return;
      }
      const oldOwner = prov.o;
      prov.o = sq.o;
      if (prov.b.w > 0) prov.b.w = 0;
      if (sq.o === S.fac) {
        haptic('heavy');
        logMsg(`🏆 Городской центр «${prov.n}» захвачен!`);
        checkQuests();
      } else if (oldOwner === S.fac) {
        haptic('heavy');
        logMsg(`🚨 Противник занял «${prov.n}»!`);
      }
      checkWin();
      refreshMap();
      renderUI();
    }
  }
}

function spawnBattleFX(x, y, text) {
  const layer = document.getElementById('fx-layer');
  if (!layer) return;
  const el = document.createElement('div');
  el.className = 'battle-fx';
  el.style.left = `${x}px`;
  el.style.top = `${y - 16}px`;
  el.textContent = text;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1350);
}

function resolveSquadClash(a, b) {
  const prov = P[b.pid];
  const nightA = S.isNight ? (1 + (a.u.h * 0.4) / Math.max(1, tot(a.u))) : 1.0;
  const nightB = S.isNight ? (1 + (b.u.h * 0.4) / Math.max(1, tot(b.u))) : 1.0;

  let pwrA = pwr(a.u) * (a.o === 'sport' ? 1.2 : 1.0) * nightA;
  let pwrB = pwr(b.u) * (b.o === 'sport' ? 1.2 : 1.0) * nightB;

  if (prov.o === b.o) {
    const barEff = Math.max(1.0, 1.35 - a.u.t * 0.12);
    const kodruBonus = prov.l.some(i => P[i].n === 'Кодру' && P[i].o === b.o) ? 1.2 : 1.0;
    pwrB *= (prov.b.w > 0 ? barEff : 1.0) * (b.o === 'alko' ? 1.15 : 1.0) * kodruBonus;
  }

  if (isPointVisible(b.x, b.y, b.pid)) {
    spawnBattleFX(b.x, b.y, `💥 ${Math.round(pwrA)} vs ${Math.round(pwrB)}`);
  }

  if (pwrA >= pwrB) {
    const surv = Math.max(0.2, (pwrA - pwrB) / Math.max(1, pwrA));
    a.u = { i: Math.round(a.u.i * surv), h: Math.round(a.u.h * surv), v: Math.round(a.u.v * surv), t: Math.round(a.u.t * surv) };
    if (tot(a.u) === 0) a.u.i = 1;
    b.u = { i: 0, h: 0, v: 0, t: 0 };
    onSquadNodeReached(a, RN[a.nodeId]);
  } else {
    const surv = Math.max(0.2, (pwrB - pwrA) / Math.max(1, pwrB));
    b.u = { i: Math.round(b.u.i * surv), h: Math.round(b.u.h * surv), v: Math.round(b.u.v * surv), t: Math.round(b.u.t * surv) };
    if (tot(b.u) === 0) b.u.i = 1;
    a.u = { i: 0, h: 0, v: 0, t: 0 };
  }
}
// 10. Нижняя панель управления районом и маршрутами отрядов
let moveOnlyType = null;

function renderUI() {
  const prov = P[S.selProv];
  const isMine = prov.o === S.fac;

  let incC = 0, incA = 0, incF = 0;
  P.forEach(x => {
    if (x.o !== S.fac) return;
    incC += x.inc + (x.b.s * 20) + (x.n === 'Центр' ? 25 : 0) + (x.n === 'Рынок' ? 10 : 0);
    incA += 2 + (x.r === 'a' ? 4 : 0) + (x.n === 'Рынок' ? 6 : 0);
    incF += 2 + (x.r === 'f' ? 4 : 0) + (x.b.a * 5) + (x.n === 'Вокзал' ? 6 : 0) + (x.n === 'Ватра' ? 8 : 0);
  });
  if (S.fac === 'player') incC = Math.round(incC * 1.1);

  document.getElementById('r-cash').textContent = `${S.c} MDL`;
  document.getElementById('i-cash').textContent = `+${incC}/тик`;
  document.getElementById('r-ammo').textContent = S.a;
  document.getElementById('i-ammo').textContent = `+${incA}/тик`;
  document.getElementById('r-fuel').textContent = S.f;
  document.getElementById('i-fuel').textContent = `+${incF}/тик`;

  document.getElementById('p-name').textContent = prov.n;
  const ow = document.getElementById('p-owner');
  ow.textContent = isMine ? 'Ваш сектор' : F[prov.o].n;
  ow.style.background = F[prov.o].fill;

  const perks = {
    'Центр': '+25 MDL', 'Рынок': '+6 патр.', 'Вокзал': '+25% скор.',
    'Кодру': '+20% защ. соседям', 'Ватра': '+8 топл.', 'Крикова': 'Катакомбы', 'Сынжера': '-20% цена тех.'
  };
  document.getElementById('p-bonus').textContent = `+${prov.inc} MDL` + (perks[prov.n] ? ` • ★ ${perks[prov.n]}` : '');

  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('act', t.dataset.tab === S.tab));
  const box = document.getElementById('tab-content');

  // Вкладка 4: ШТАБ (Пакты, Подкуп нейтралов, Чёрный рынок)
  if (S.tab === 'diplo') {
    const ammoCost = Math.round(45 * S.marketRate);
    const fuelCost = Math.round(40 * S.marketRate);
    const rivals = ['sport', 'shpana', 'alko', 'torchi'].filter(k => k !== S.fac && P.some(x => x.o === k));
    const pactHTML = rivals.map(k => {
      const left = S.pacts[k] || 0;
      return `<div class="diplo-row">
        <span><b style="color:${F[k].c}">●</b> ${F[k].n}</span>
        ${left > 0
          ? `<span style="color:#74c69d;font-weight:800">Пакт (${left} тик.)</span>`
          : `<button class="diplo-btn" ${S.c < 120 ? 'disabled' : ''} onclick="signPact('${k}')">Пакт 120 MDL</button>`}
      </div>`;
    }).join('');

    box.innerHTML = `
      <div class="split-bar" style="justify-content:space-between">
        <span class="split-lbl">Чёрный рынок (x${S.marketRate.toFixed(1)}):</span>
        <div style="display:flex;gap:4px">
          <button class="diplo-btn" ${S.c < ammoCost ? 'disabled' : ''} onclick="buyRes('a',${ammoCost},15)">+15 патр (${ammoCost})</button>
          <button class="diplo-btn" ${S.c < fuelCost ? 'disabled' : ''} onclick="buyRes('f',${fuelCost},15)">+15 топл (${fuelCost})</button>
        </div>
      </div>
      ${pactHTML || '<div style="font-size:11px;color:#9aa69b;text-align:center">Все банды разбиты.</div>'}`;
    return;
  }

  // Если выбран чужой сектор (и при этом не выделен свой отряд)
  if (!isMine && S.selSquadId < 0) {
    const canBribe = (prov.o === 'neutral' && P.some(x => x.o === S.fac && x.l.includes(prov.id)));
    const bribeCost = 160;
    const enemiesHere = S.squads.filter(x => x.pid === prov.id && x.o !== S.fac);
    const totalEnemy = enemiesHere.reduce((acc, s) => acc + tot(s.u), 0);
    const vis = isPointVisible(prov.x, prov.y, prov.id);

    box.innerHTML = `
      <div class="split-bar" style="justify-content:space-between">
        <span class="split-lbl">${vis ? `Силы в районе: ~${totalEnemy} ед. (${enemiesHere.length} отр.)` : '❓ Туман войны (подведите разведку)'}</span>
        ${canBribe
          ? `<button class="diplo-btn" ${S.c < bribeCost ? 'disabled' : ''} onclick="bribeProv(${prov.id},${bribeCost})">Подкуп ${bribeCost}</button>`
          : ''}
      </div>
      <div style="font-size:10.5px;color:#aebaae;text-align:center">
        Нажмите на <b>свой отряд</b> на карте, затем тапните на перекрёсток или город для маршрута по трассе.
      </div>`;
    return;
  }
  // Вкладка 1: ОТРЯД (управление маршрутом по дорогам, остановка на перекрёстке и слияние)
  if (S.tab === 'move') {
    const selSq = S.squads.find(x => x.id === S.selSquadId && x.o === S.fac);
    const localSquads = S.squads.filter(x => x.pid === prov.id && x.o === S.fac && tot(x.u) > 0);
    const firstLocal = localSquads[0];
        const isMoving = selSq && selSq.path && selSq.path.length > 0;
    const maxUnits = selSq ? tot(selSq.u) : (firstLocal ? tot(firstLocal.u) : 1);
    const curSplit = (S.splitCount > 0 && S.splitCount < maxUnits) ? S.splitCount : maxUnits;

    box.innerHTML = `
      <div class="split-bar">
        <span class="split-lbl">Бойцов:</span>
        <button class="pct-btn" onclick="adjSplit(-1, ${maxUnits})">−</button>
        <span style="font-size:11px;font-weight:900;color:#ffd166;min-width:34px;text-align:center">${curSplit}/${maxUnits}</span>
        <button class="pct-btn" onclick="adjSplit(1, ${maxUnits})">+</button>
        <button class="pct-btn ${curSplit === maxUnits ? 'act' : ''}" onclick="adjSplit(999, ${maxUnits})">Все</button>
        <span class="split-lbl" style="margin-left:3px">Род:</span>
        <button class="pct-btn ${moveOnlyType === null ? 'act' : ''}" onclick="setType(null)">Все</button>
        <button class="pct-btn ${moveOnlyType === 'i' ? 'act' : ''}" onclick="setType('i')">Шп</button>
        <button class="pct-btn ${moveOnlyType === 'h' ? 'act' : ''}" onclick="setType('h')">Шт</button>
        <button class="pct-btn ${moveOnlyType === 'v' ? 'act' : ''}" onclick="setType('v')">Тач</button>
        <button class="pct-btn ${moveOnlyType === 't' ? 'act' : ''}" onclick="setType('t')">БТР</button>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:5px">
        <span style="font-size:10px;color:${selSq ? '#ffd166' : '#b7c2b8'};font-weight:700">
          ${selSq
            ? `🎯 Отряд #${selSq.id} (${tot(selSq.u)} ед.) — тапните на перекрёсток или город по трассе!`
            : `Отрядов в районе: ${localSquads.length}. Нажмите на отряд для прокладки маршрута.`}
        </span>
        <div style="display:flex;gap:4px;flex-shrink:0">
          ${isMoving
            ? `<button class="diplo-btn" style="background:#5c4518;border-color:#ffd166" onclick="haltSquad(${selSq.id})">⏸ Стоп</button>`
            : ''}
          ${localSquads.length >= 2
            ? `<button class="diplo-btn" onclick="mergeSquads(${prov.id})">Слить</button>`
            : ''}
          ${selSq
            ? `<button class="diplo-btn" style="background:#5c2323;border-color:#ff595e" onclick="clearSquadSel()">✕</button>`
            : (firstLocal ? `<button class="diplo-btn" style="border-color:#ffd166" onclick="selectSquad(${firstLocal.id})">🎯 Выбрать</button>` : '')}
        </div>
      </div>`;
  }

  // Вкладка 2: НАЙМ
  if (S.tab === 'hire') {
    const disc = S.fac === 'shpana' ? 0.85 : 1.0;
    const vehDisc = P.some(x => x.n === 'Сынжера' && x.o === S.fac) ? 0.8 : 1.0;
    const c1 = Math.round(30 * disc), c2 = Math.round(70 * disc);
    const c3 = Math.round(130 * disc * vehDisc), c4 = Math.round(240 * disc * vehDisc);
    box.innerHTML = `
      <div class="grid-btns">
        <button class="act-btn" ${S.c < c1 || S.a < 4 ? 'disabled' : ''} onclick="hire('i',${c1},4,0)">
          <img src="assets/sold.png"><span class="act-t">+2 Шпана</span><span class="act-c">${c1} MDL</span>
        </button>
        <button class="act-btn" ${S.c < c2 || S.a < 10 ? 'disabled' : ''} onclick="hire('h',${c2},10,0)">
          <img src="assets/assault.png"><span class="act-t">+2 Штурм</span><span class="act-c">${c2} MDL</span>
        </button>
        <button class="act-btn" ${S.c < c3 || S.a < 15 || S.f < 10 ? 'disabled' : ''} onclick="hire('v',${c3},15,10)">
          <img src="assets/truck.png"><span class="act-t">+1 Тачка</span><span class="act-c">${c3} MDL</span>
        </button>
        <button class="act-btn" ${S.c < c4 || S.a < 25 || S.f < 18 ? 'disabled' : ''} onclick="hire('t',${c4},25,18)">
          <img src="assets/apc.png"><span class="act-t">+1 БТР</span><span class="act-c">${c4} MDL</span>
        </button>
      </div>`;
  }

  // Вкладка 3: СТРОЙКА
  if (S.tab === 'build') {
    box.innerHTML = `
      <div class="grid-btns three">
        <button class="act-btn" ${!isMine || prov.b.s > 0 || S.c < 260 ? 'disabled' : ''} onclick="build('s',260)">
          <img src="assets/workshop.png"><span class="act-t">${prov.b.s ? '✓ Цех' : 'Цех'}</span><span class="act-c">${prov.b.s ? '+20 MDL' : '260 MDL'}</span>
        </button>
        <button class="act-btn" ${!isMine || prov.b.a > 0 || S.c < 200 ? 'disabled' : ''} onclick="build('a',200)">
          <img src="assets/gas.png"><span class="act-t">${prov.b.a ? '✓ АЗС' : 'АЗС'}</span><span class="act-c">${prov.b.a ? '+5 топл.' : '200 MDL'}</span>
        </button>
        <button class="act-btn" ${!isMine || prov.b.w > 0 || S.c < 180 ? 'disabled' : ''} onclick="build('w',180)">
          <img src="assets/barricade.png"><span class="act-t">${prov.b.w ? '✓ Радар+ДОТ' : 'Радар+ДОТ'}</span><span class="act-c">${prov.b.w ? 'Обзор+Защ' : '180 MDL'}</span>
        </button>
      </div>`;
  }
}

window.selectSquad = id => { S.selSquadId = id; haptic('medium'); refreshMap(); renderUI(); };
window.clearSquadSel = () => { S.selSquadId = -1; refreshMap(); renderUI(); };
S.splitCount = 0;
window.adjSplit = (delta, maxU) => {
  const cur = (S.splitCount > 0 && S.splitCount < maxU) ? S.splitCount : maxU;
  const next = Math.max(1, Math.min(maxU, cur + delta));
  S.splitCount = (next >= maxU) ? 0 : next;
  haptic('light');
  renderUI();
};
window.setType = t => { moveOnlyType = t; renderUI(); };

window.haltSquad = id => {
  const sq = S.squads.find(x => x.id === id && x.o === S.fac);
  if (!sq) return;
  sq.nodeId = findNearestRoadNode(sq.x, sq.y, sq.pid).id;
  sq.path = new Array();
  haptic('medium');
  logMsg(`⏸ Отряд #${sq.id} остановлен на позиции на трассе.`);
  refreshMap();
  renderUI();
};

window.mergeSquads = pid => {
  const list = S.squads.filter(x => x.pid === pid && x.o === S.fac && tot(x.u) > 0);
  if (list.length < 2) return;
  const main = list[0];
  for (let k = 1; k < list.length; k++) {
    main.u.i += list[k].u.i;
    main.u.h += list[k].u.h;
    main.u.v += list[k].u.v;
    main.u.t += list[k].u.t;
    list[k].u = { i: 0, h: 0, v: 0, t: 0 };
  }
  S.squads = S.squads.filter(x => tot(x.u) > 0);
  S.selSquadId = main.id;
  haptic('medium');
  logMsg(`Отряды в секторе «${P[pid].n}» объединены!`);
  refreshMap();
  renderUI();
};

window.hire = (type, costC, costA, costF) => {
  const prov = P[S.selProv];
  if (prov.o !== S.fac || S.c < costC || S.a < costA || S.f < costF) return;
  S.c -= costC; S.a -= costA; S.f -= costF;
  const add = (type === 'i' || type === 'h') ? 2 : 1;

  let sq = S.squads.find(x => x.nodeId === prov.id && x.o === S.fac && (!x.path || x.path.length === 0));
  if (sq) {
    sq.u[type] += add;
  } else {
    const u = { i: 0, h: 0, v: 0, t: 0 };
    u[type] = add;
    sq = createSquad(S.fac, prov.id, u);
  }
  S.selSquadId = sq.id;
  haptic('medium');
  logMsg(`Пополнение в «${prov.n}» готово к маршу по трассе!`);
  refreshMap();
  renderUI();
};

window.build = (type, cost) => {
  const prov = P[S.selProv];
  if (prov.o !== S.fac || prov.b[type] > 0 || S.c < cost) return;
  S.c -= cost;
  prov.b[type] = 1;
  haptic('medium');
  logMsg(`Объект построен в районе ${prov.n}!`);
  checkQuests();
  refreshMap();
  renderUI();
};

window.signPact = fk => {
  if (S.c < 120) return;
  S.c -= 120;
  S.pacts[fk] = 3;
  haptic('medium');
  logMsg(`🤝 Пакт о ненападении с «${F[fk].n}» на 3 тика!`);
  renderUI();
};

window.bribeProv = (pid, cost) => {
  const prov = P[pid];
  if (!prov || prov.o !== 'neutral' || S.c < cost) return;
  S.c -= cost;
  prov.o = S.fac;
  S.squads.forEach(sq => { if (sq.pid === pid && sq.o === 'neutral') sq.o = S.fac; });
  haptic('heavy');
  logMsg(`💰 Район ${prov.n} перешёл на вашу сторону без боя!`);
  checkQuests();
  checkWin();
  refreshMap();
  renderUI();
};

window.buyRes = (res, cost, amt) => {
  if (S.c < cost) return;
  S.c -= cost;
  S[res] += amt;
  S.marketRate = Math.min(1.8, +(S.marketRate + 0.1).toFixed(1));
  haptic('light');
  logMsg(`Куплено +${amt} ${res === 'a' ? 'патронов' : 'топлива'} на Чёрном рынке`);
  renderUI();
};
// 11. Экономика 16 районов, Ночной цикл и умный ИИ на дорожной сети
function tickEconomy() {
  S.tickCount++;
  S.isNight = (S.tickCount % 4 === 3);
  document.body.classList.toggle('is-night', S.isNight);
  document.getElementById('day-lbl').textContent = S.isNight ? '🌙 Ночь' : '☀️ День';
  if (S.isNight) logMsg('🌙 Ночь над Кишинёвом! Бонус атаки штурмовиков.');

  Object.keys(S.pacts).forEach(k => {
    if (S.pacts[k] > 0) {
      S.pacts[k]--;
      if (S.pacts[k] === 0) logMsg(`⏳ Срок пакта с «${F[k].n}» истёк.`);
    }
  });
  S.marketRate = Math.max(1.0, +(S.marketRate - 0.05).toFixed(2));

  P.forEach(p => {
    if (p.o === 'neutral') return;
    const b = p.o === S.fac ? S : S.ai[p.o];
    let cAdd = p.inc + (p.b.s * 20) + (p.n === 'Центр' ? 25 : 0) + (p.n === 'Рынок' ? 10 : 0);
    if (p.o === 'player') cAdd = Math.round(cAdd * 1.1);
    b.c += cAdd;
    b.a += 2 + (p.r === 'a' ? 4 : 0) + (p.n === 'Рынок' ? 6 : 0) + (p.o === 'torchi' ? 3 : 0);
    b.f += 2 + (p.r === 'f' ? 4 : 0) + (p.b.a * 5) + (p.n === 'Вокзал' ? 6 : 0) + (p.n === 'Ватра' ? 8 : 0);
  });
  renderUI();
}

let aiIdx = 0;
function tickAI() {
  if (!S.ok) return;
  const facs = Object.keys(S.ai).filter(k => k !== S.fac);
  const fk = facs[aiIdx % facs.length]; aiIdx++;
  const myProvs = P.filter(x => x.o === fk);
  const mySquads = S.squads.filter(x => x.o === fk && tot(x.u) > 0);
  if (!myProvs.length) return;
  const b = S.ai[fk];

  const prov = myProvs.find(x => x.l.some(i => P[i].o !== fk)) || myProvs[0];
  let sq = mySquads.find(x => x.nodeId === prov.id && (!x.path || x.path.length === 0));

  const addAiUnit = (type, cnt) => {
    if (sq) { sq.u[type] += cnt; }
    else {
      const u = { i: 0, h: 0, v: 0, t: 0 }; u[type] = cnt;
      sq = createSquad(fk, prov.id, u);
    }
    refreshMap();
  };

  if (b.c >= 260 && !prov.b.s) { b.c -= 260; prov.b.s = 1; refreshMap(); }
  else if (b.c >= 240 && b.a >= 25 && b.f >= 18) { b.c -= 240; b.a -= 25; b.f -= 18; addAiUnit('t', 1); }
  else if (b.c >= 180 && !prov.b.w) { b.c -= 180; prov.b.w = 1; refreshMap(); }
  else if (b.c >= 130 && b.a >= 15 && b.f >= 10) { b.c -= 130; b.a -= 15; b.f -= 10; addAiUnit('v', 1); }
  else if (b.c >= 70 && b.a >= 10) { b.c -= 70; b.a -= 10; addAiUnit('h', 2); }

  const atk = mySquads.filter(x => tot(x.u) >= 8 && (!x.path || x.path.length === 0)).sort((a, b) => pwr(b.u) - pwr(a.u))[0];
  if (atk) {
    const atkProv = P[atk.pid];
    const targets = atkProv.l.map(i => P[i])
      .filter(x => x.o !== fk && !(x.o === S.fac && S.pacts[fk] > 0))
      .sort((a, b) => {
        const pa = S.squads.filter(s => s.pid === a.id && s.o !== fk).reduce((acc, s) => acc + pwr(s.u), 0);
        const pb = S.squads.filter(s => s.pid === b.id && s.o !== fk).reduce((acc, s) => acc + pwr(s.u), 0);
        return pa - pb;
      });
    const tgt = targets[0];
    if (tgt) {
      const defPwr = S.squads.filter(s => s.pid === tgt.id && s.o !== fk).reduce((acc, s) => acc + pwr(s.u), 0);
      if (pwr(atk.u) * 0.8 > defPwr) {
        if (tgt.o === S.fac) logMsg(`⚠️ ${F[fk].n} наступают по трассе на «${tgt.n}»!`);
        orderSquadRoadMove(atk.id, tgt.id);
      }
    }
  }
}

function checkQuests() {
  const mineProvs = P.filter(x => x.o === S.fac).length;
  const qt = document.getElementById('quest-text');

  if (S.questStep === 0 && mineProvs >= 2) {
    S.questStep = 1; S.c += 150;
    logMsg('★ Задача выполнена! Награда: +150 MDL');
    qt.textContent = 'Захватите пригород (Кодру, Ватра, Крикова, Сынжера) или ключевой узел (+200 MDL).';
  } else if (S.questStep === 1 && P.some(x => x.o === S.fac && ['Центр', 'Рынок', 'Вокзал', 'Кодру', 'Ватра', 'Крикова', 'Сынжера'].includes(x.n))) {
    S.questStep = 2; S.c += 200; S.a += 25;
    logMsg('★ Плацдарм взят! Награда: +200 MDL и +25 патр.');
    qt.textContent = 'Установите контроль над всеми 16 районами Кишинёва.';
  }
}

function checkWin() {
  const mine = P.filter(x => x.o === S.fac).length;
  if (mine === P.length) {
    S.ok = false;
    document.getElementById('m-win').classList.remove('hide');
  } else if (mine === 0 && S.squads.filter(x => x.o === S.fac).length === 0) {
    S.ok = false;
    document.getElementById('win-t').textContent = 'ПОРАЖЕНИЕ';
    document.getElementById('win-d').textContent = 'Ваша группировка выбита из Кишинёва.';
    document.getElementById('m-win').classList.remove('hide');
  }
}

function logMsg(txt) {
  const el = document.getElementById('log-box');
  if (el) el.textContent = txt;
}

// 12. Камера 60 FPS (плавный зум в точку между двумя пальцами + блокировка свайпа)
let cam = { x: 0, y: 0, s: 1 };
function applyCam() {
  const vw = window.innerWidth, vh = window.innerHeight;
  const minS = Math.min(vw / 1500, (vh - 180) / 1300);
  cam.s = Math.max(minS, Math.min(3.2, cam.s));
  const maxX = vw * 0.65, minX = vw * 0.35 - 1350 * cam.s;
  const maxY = vh * 0.65, minY = vh * 0.35 - 1125 * cam.s;
  cam.x = Math.max(minX, Math.min(maxX, cam.x));
  cam.y = Math.max(minY, Math.min(maxY, cam.y));
  const w = document.getElementById('world');
  if (w) w.style.transform = `translate3d(${cam.x}px, ${cam.y}px, 0) scale(${cam.s})`;
}

function resetCam() {
  const vw = window.innerWidth, vh = window.innerHeight;
  cam.s = Math.min(vw / 1350, (vh - 180) / 1125) * 1.15;
  cam.x = (vw - 1350 * cam.s) / 2;
  cam.y = (vh - 1125 * cam.s) / 2 - 20;
  applyCam();
}

function zoomCenter(factor) {
  const cx = window.innerWidth / 2;
  const cy = (window.innerHeight - 120) / 2;
  const oldS = cam.s;
  cam.s *= factor;
  applyCam();
  const ratio = cam.s / oldS;
  cam.x = cx - (cx - cam.x) * ratio;
  cam.y = cy - (cy - cam.y) * ratio;
  applyCam();
}

function initCam() {
  const vp = document.getElementById('viewport');
  let drag = false, sx = 0, sy = 0, pinchD = 0;

  vp.addEventListener('pointerdown', e => {
    if (e.target.closest('button,.modal,#bottom-panel')) return;
    if (pinchD > 0) return;
    drag = true;
    sx = e.clientX - cam.x;
    sy = e.clientY - cam.y;
  });

  window.addEventListener('pointermove', e => {
    if (!drag || pinchD > 0) return;
    cam.x = e.clientX - sx;
    cam.y = e.clientY - sy;
    applyCam();
  });

  window.addEventListener('pointerup', () => { drag = false; });

  vp.addEventListener('touchstart', e => {
    if (e.touches.length === 2) {
      drag = false;
      pinchD = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
    }
  }, { passive: true });

  vp.addEventListener('touchmove', e => {
    if (e.touches.length === 2) {
      e.preventDefault();
      drag = false;
      const t0 = e.touches[0], t1 = e.touches[1];
      const d = Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY);
      if (pinchD > 0 && d > 10) {
        const midX = (t0.clientX + t1.clientX) / 2;
        const midY = (t0.clientY + t1.clientY) / 2;
        const oldS = cam.s;
        cam.s *= (d / pinchD);
        applyCam();
        const ratio = cam.s / oldS;
        cam.x = midX - (midX - cam.x) * ratio;
        cam.y = midY - (midY - cam.y) * ratio;
        applyCam();
      }
      pinchD = d;
    }
  }, { passive: false });

  vp.addEventListener('touchend', e => {
    if (e.touches.length < 2) {
      pinchD = 0;
      drag = false;
    }
  }, { passive: true });

  document.getElementById('z-in').onclick = () => zoomCenter(1.2);
  document.getElementById('z-out').onclick = () => zoomCenter(1 / 1.2);
  document.getElementById('z-rst').onclick = resetCam;
}

function startGame(facKey) {
  lockTelegramSwipe();
  haptic('medium');
  S.fac = facKey;
  S.ok = true;
  S.squads = [];
  nextSquadId = 1;
    if (!P._scaled) {
    P._scaled = true;
    P.forEach(p => {
      p.x = Math.round(p.x * 1.5);
      p.y = Math.round(p.y * 1.5);
      p.p = p.p.split(' ').map(pair => {
        const [px, py] = pair.split(',').map(Number);
        return `${Math.round(px * 1.5)},${Math.round(py * 1.5)}`;
      }).join(' ');
    });
  }
  buildRoadGraph();

  P.forEach(p => {
    const ownerEntry = Object.entries(F).find(([k, v]) => v.start === p.id);
    if (ownerEntry) {
      const k = ownerEntry[0];
      p.o = k;
      createSquad(k, p.id, { i: 6, h: 2, v: 1, t: 0 });
    } else {
      p.o = 'neutral';
      createSquad('neutral', p.id, { i: 4, h: 1, v: 0, t: 0 });
    }
  });

  S.selProv = F[facKey].start;
  S.selSquadId = -1;
  document.getElementById('m-start').classList.add('hide');
  drawMap();
  refreshMap();
  renderUI();
  resetCam();
}

function init() {
  const fl = document.getElementById('f-list');
  fl.innerHTML = Object.entries(F).filter(([k]) => k !== 'neutral').map(([k, v]) => `
    <button class="fbtn" data-f="${k}">
      <div><div class="fn">${v.n}</div><div class="fd">${v.d}</div></div>
      <span style="width:14px;height:14px;border-radius:50%;background:${v.c};flex-shrink:0"></span>
    </button>`).join('');

  fl.querySelectorAll('.fbtn').forEach(btn => {
    btn.addEventListener('click', () => startGame(btn.dataset.f));
  });

  document.querySelectorAll('.tab').forEach(t => {
    t.addEventListener('click', () => { haptic('light'); S.tab = t.dataset.tab; renderUI(); });
  });

  initCam();

  setInterval(() => {
    if (!S.ok) return;
    stepSquads();
  }, 200);

  setInterval(() => {
    if (!S.ok) return;
    S.ecoSec--;
    if (S.ecoSec <= 0) {
      S.ecoSec = 20;
      tickEconomy();
      tickAI();
    }
    const s = String(S.ecoSec).padStart(2, '0');
    document.getElementById('eco-timer').textContent = `00:${s}`;
  }, 1000);
}

window.addEventListener('DOMContentLoaded', init);

// === DISTRICT WARS 3.0: ТАКТИЧЕСКАЯ СЕТКА И ОБОРОНА РУБЕЖЕЙ ===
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
  player:  { n: 'Ботаника (Вы)',    c: '#6ba378', fill: '#3d6b48', d: '+10% доход MDL, старт в Ботанике',          start: 0 },
  sport:   { n: 'Спортсмены',       c: '#c96a5b', fill: '#7d382d', d: 'Атака +20%, старт на Рышкановке',          start: 3 },
  shpana:  { n: 'Шпана',            c: '#6e8eb5', fill: '#385170', d: 'Дешёвый найм, старт на Буюканах',          start: 5 },
  alko:    { n: 'Старая гвардия',   c: '#c7a454', fill: '#785e22', d: 'Оборона +15%, старт на Телецентре',        start: 7 },
  torchi:  { n: 'Теневой синдикат', c: '#9a73b5', fill: '#573a6e', d: 'Бонус патронов и ночных атак, Чеканы',     start: 2 },
  neutral: { n: 'Местные',          c: '#8c948e', fill: '#4c524e', d: 'Нейтральный сектор',                       start: -1 }
};

// 2. 16 базовых районов Кишинёва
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
// 3. Генератор 48 тактических узлов (по 3 ячейки в каждом из 16 районов: Штаб + 2 приграничных рубежа)
const N = [];
function buildTacticalNodes() {
  N.length = 0;
  P.forEach(p => {
    const n1 = P[p.l[0]];
    const n2 = P[p.l[1] !== undefined ? p.l[1] : p.l[0]];
    // Узел 0: Центральный штаб района
    N.push({
      id: p.id * 3, pid: p.id, kind: 'hq', name: `${p.n} • Штаб`,
      x: p.x, y: p.y, o: 'neutral', l: new Array(),
      u: { i: 3, h: 1, v: 0, t: 0 }
    });
    // Узел 1: Передовой рубеж №1 (сдвинут к первому соседу на 34%)
    N.push({
      id: p.id * 3 + 1, pid: p.id, kind: 'outpost', name: `${p.n} • Рубеж Сев/Зап`,
      x: Math.round(p.x + (n1.x - p.x) * 0.34),
      y: Math.round(p.y + (n1.y - p.y) * 0.34),
      o: 'neutral', l: new Array(),
      u: { i: 1, h: 0, v: 0, t: 0 }
    });
    // Узел 2: Передовой рубеж №2 (сдвинут ко второму соседу на 34%)
    const dx2 = n2.id === n1.id ? -(n1.x - p.x) * 0.3 : (n2.x - p.x) * 0.34;
    const dy2 = n2.id === n1.id ? -(n1.y - p.y) * 0.3 : (n2.y - p.y) * 0.34;
    N.push({
      id: p.id * 3 + 2, pid: p.id, kind: 'outpost', name: `${p.n} • Рубеж Юг/Вост`,
      x: Math.round(p.x + dx2),
      y: Math.round(p.y + dy2),
      o: 'neutral', l: new Array(),
      u: { i: 1, h: 0, v: 0, t: 0 }
    });
  });

  const link = (a, b) => {
    if (a === b) return;
    if (!N[a].l.includes(b)) N[a].l.push(b);
    if (!N[b].l.includes(a)) N[b].l.push(a);
  };

  P.forEach(p => {
    const hq = p.id * 3, o1 = p.id * 3 + 1, o2 = p.id * 3 + 2;
    link(hq, o1);
    link(hq, o2);
    link(o1, o2);

    p.l.forEach(nbPid => {
      const myCandidates = new Array(o1, o2);
      const nbCandidates = new Array(nbPid * 3 + 1, nbPid * 3 + 2);
      let bestA = o1, bestB = nbPid * 3 + 1, bestD = 99999;
      myCandidates.forEach(ca => nbCandidates.forEach(cb => {
        const d = Math.hypot(N[ca].x - N[cb].x, N[ca].y - N[cb].y);
        if (d < bestD) { bestD = d; bestA = ca; bestB = cb; }
      }));
      link(bestA, bestB);
    });
  });
}

// 4. Состояние кампании 3.0
const S = {
  ok: false, fac: 'player',
  selNode: 0,      // выбранный узел для просмотра/стройки (0..47)
  selUnitNode: -1, // узел с ВЫДЕЛЕННЫМ отрядом (-1 = отряд не выделен)
  tab: 'move', pct: 100,
  c: 500, a: 80, f: 60, ecoSec: 20, tickCount: 0, isNight: false, questStep: 0,
  m: [],
  pacts: {},
  marketRate: 1.0,
  ai: { sport: { c: 360, a: 60, f: 45 }, shpana: { c: 360, a: 60, f: 45 }, alko: { c: 360, a: 60, f: 45 }, torchi: { c: 360, a: 60, f: 45 } }
};

const tot = u => (u.i || 0) + (u.h || 0) + (u.v || 0) + (u.t || 0);
const pwr = u => (u.i || 0) * 1.0 + (u.h || 0) * 2.2 + (u.v || 0) * 4.8 + (u.t || 0) * 9.5;

function isNodeVisible(nid) {
  const nd = N[nid];
  if (nd.o === S.fac) return true;
  if (nd.l.some(i => N[i].o === S.fac)) return true;
  return N.some(rad => rad.o === S.fac && P[rad.pid].b.w > 0 && rad.l.some(mid => N[mid].l.includes(nid)));
}

// 5. Отрисовка SVG-карты (16 районов и 48 тактических узлов)
function drawMap() {
  const svg = document.getElementById('map-svg');
  const clips = P.map(p => `<clipPath id="cp-${p.id}"><polygon points="${p.p}"/></clipPath>`).join('');

  const polys = P.map(p => `
    <polygon class="provf" data-pid="${p.id}" points="${p.p}" fill="${F[p.o].fill}" fill-opacity="0.16"/>
    <g clip-path="url(#cp-${p.id})" pointer-events="none">
      <polygon class="glow-w" data-pid="${p.id}" points="${p.p}" fill="none" stroke="${F[p.o].c}" stroke-width="22" stroke-opacity="0.38" stroke-linejoin="round"/>
      <polygon class="glow-m" data-pid="${p.id}" points="${p.p}" fill="none" stroke="${F[p.o].c}" stroke-width="7" stroke-opacity="0.72" stroke-linejoin="round"/>
      <polygon points="${p.p}" fill="none" stroke="rgba(245,242,230,0.82)" stroke-width="1.6" stroke-linejoin="round"/>
    </g>`).join('');

  const drawn = new Set();
  let roads = '';
  N.forEach(a => a.l.forEach(bi => {
    const key = a.id < bi ? `${a.id}-${bi}` : `${bi}-${a.id}`;
    if (drawn.has(key)) return;
    drawn.add(key);
    const b = N[bi];
    const isInternal = a.pid === b.pid;
    roads += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="rgba(20,24,20,0.55)" stroke-width="${isInternal ? 2.5 : 3.5}" stroke-linecap="round"/>
              <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${isInternal ? 'rgba(210,225,210,0.45)' : 'rgba(245,235,195,0.65)'}" stroke-width="${isInternal ? 1.1 : 1.5}" stroke-dasharray="${isInternal ? '3 3' : '5 3'}" stroke-linecap="round"/>`;
  }));

  const nodesSvg = N.map(nd => {
    const r = nd.kind === 'hq' ? 5.5 : 4.2;
    return `<circle class="t-node" data-nid="${nd.id}" cx="${nd.x}" cy="${nd.y}" r="${r}" fill="#1b211d" stroke="#e8ece6" stroke-width="1.6"/>`;
  }).join('');

  const specialNames = new Set(['Центр', 'Рынок', 'Вокзал', 'Кодру', 'Ватра', 'Крикова', 'Сынжера']);
  const hubs = P.map(p => {
    const resIcon = p.r === 'c' ? 'cash' : p.r === 'a' ? 'ammo' : 'fuel';
    const star = specialNames.has(p.n) ? '★ ' : '';
    return `
      <g pointer-events="none">
        <image href="assets/${resIcon}.png" x="${p.x - 42}" y="${p.y - 12}" width="21" height="21"/>
        <text x="${p.x}" y="${p.y + 18}" class="prov-lbl">${star}${p.n.toUpperCase()}</text>
        <text x="${p.x}" y="${p.y + 28}" class="prov-sub">+${p.inc} MDL</text>
      </g>`;
  }).join('');

  svg.innerHTML = `
    <defs>
      <marker id="atk-arrow" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.5 6 z" fill="#ff595e" stroke="#181412" stroke-width="1"/>
      </marker>
      <marker id="mov-arrow" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.5 6 z" fill="#74c69d" stroke="#181412" stroke-width="1"/>
      </marker>
      ${clips}
    </defs>
    <image href="assets/map-bg.jpg" x="0" y="0" width="900" height="750" preserveAspectRatio="xMidYMid slice"/>
    ${polys}
    <g id="g-roads">${roads}</g>
    <g id="g-bld" pointer-events="none"></g>
    <g id="g-nodes">${nodesSvg}</g>
    ${hubs}
    <g id="g-fx" pointer-events="none"></g>
    <image href="assets/desk-frame.png" x="-110" y="-95" width="1120" height="940" preserveAspectRatio="none" pointer-events="none"/>
  `;

  const bindTap = (selector, fn) => {
    svg.querySelectorAll(selector).forEach(el => {
      let tx = 0, ty = 0;
      el.addEventListener('pointerdown', e => { tx = e.clientX; ty = e.clientY; });
      el.addEventListener('pointerup', e => {
        if (Math.hypot(e.clientX - tx, e.clientY - ty) < 8) {
          e.stopPropagation();
          fn(el);
        }
      });
    });
  };

  bindTap('.t-node', el => onNodeClick(+el.dataset.nid));
  bindTap('.provf', el => onNodeClick((+el.dataset.pid) * 3));
}
// 6. Отрисовка 48 тактических узлов, выделенного отряда и подсветка маршрутов
function refreshMap() {
  const curNode = N[S.selNode];
  const curPid = curNode ? curNode.pid : 0;

  document.querySelectorAll('.provf').forEach(el => {
    const pid = +el.dataset.pid, p = P[pid];
    el.setAttribute('fill', F[p.o].fill);
    el.classList.toggle('sel', pid === curPid);
  });

  document.querySelectorAll('.glow-w, .glow-m').forEach(el => {
    const p = P[+el.dataset.pid];
    el.setAttribute('stroke', F[p.o].c);
  });

  const unitSource = S.selUnitNode >= 0 ? N[S.selUnitNode] : null;
  const reachSet = new Set(unitSource ? unitSource.l : []);

  document.querySelectorAll('.t-node').forEach(el => {
    const nid = +el.dataset.nid, nd = N[nid];
    el.setAttribute('fill', F[nd.o].c);
    el.classList.toggle('sel-node', nid === S.selNode);
    el.classList.toggle('reach-ally', reachSet.has(nid) && nd.o === S.fac);
    el.classList.toggle('reach-enemy', reachSet.has(nid) && nd.o !== S.fac);
  });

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

  const svgInf = `<svg width="12" height="8" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1 1L13 9M13 1L1 9" stroke="currentColor" stroke-width="1.2"/></svg>`;
  const svgAsl = `<svg width="12" height="8" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1 1L13 9M13 1L1 9M7 1V9" stroke="currentColor" stroke-width="1.2"/></svg>`;
  const svgVeh = `<svg width="12" height="8" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><ellipse cx="7" cy="5" rx="4" ry="2.2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`;
  const svgApc = `<svg width="12" height="8" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><ellipse cx="7" cy="5" rx="4.5" ry="2.4" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.3"/></svg>`;

  const uLayer = document.getElementById('units-layer');
  uLayer.innerHTML = N.map(nd => {
    if (tot(nd.u) <= 0) return '';
    if (!isNodeVisible(nd.id)) {
      return `<div class="sup-stack" style="left:${nd.x}px;top:${nd.y - 10}px;pointer-events:none"><div class="fog-tag">?</div></div>`;
    }

    const isEnemy = nd.o !== S.fac;
    const isSelUnit = (nd.id === S.selUnitNode);
    const tagCls = isEnemy ? 'sup-tag enemy' : 'sup-tag';
    const dotCol = F[nd.o].c;

    let figs = '';
    if (nd.u.i > 0) figs += `<div class="sup-unit"><img class="sup-sprite" src="assets/sold.png"><span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgInf}${nd.u.i}</span></div>`;
    if (nd.u.h > 0) figs += `<div class="sup-unit"><img class="sup-sprite" src="assets/assault.png"><span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgAsl}${nd.u.h}</span></div>`;
    if (nd.u.v > 0) figs += `<div class="sup-unit veh"><img class="sup-sprite" src="assets/truck.png"><span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgVeh}${nd.u.v}</span></div>`;
    if (nd.u.t > 0) figs += `<div class="sup-unit veh"><img class="sup-sprite" src="assets/apc.png"><span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgApc}${nd.u.t}</span></div>`;

    return `<div class="sup-stack ${isSelUnit ? 'selected-unit' : ''}" data-nid="${nd.id}" style="left:${nd.x}px;top:${nd.y - 12}px"><div class="sup-row">${figs}</div></div>`;
  }).join('');

  uLayer.querySelectorAll('.sup-stack[data-nid]').forEach(el => {
    let tx = 0, ty = 0;
    el.addEventListener('pointerdown', e => { tx = e.clientX; ty = e.clientY; });
    el.addEventListener('pointerup', e => {
      if (Math.hypot(e.clientX - tx, e.clientY - ty) < 8) {
        e.stopPropagation();
        onUnitClick(+el.dataset.nid);
      }
    });
  });
}

// 7. Чёткое разделение: клик по отряду VS клик по ячейке
function onUnitClick(nid) {
  const nd = N[nid];
  if (S.selUnitNode >= 0 && nd.o !== S.fac && N[S.selUnitNode].l.includes(nid)) {
    launchMarch(S.selUnitNode, nid, S.pct, moveOnlyType);
    S.selUnitNode = -1;
    refreshMap();
    renderUI();
    return;
  }

  if (nd.o === S.fac && tot(nd.u) > 0) {
    haptic('medium');
    S.selUnitNode = (S.selUnitNode === nid) ? -1 : nid;
    S.selNode = nid;
    S.tab = 'move';
    logMsg(S.selUnitNode >= 0
      ? `🎯 Отряд выделен (${nd.name}). Укажите зелёный рубеж или красную цель.`
      : 'Выделение отряда снято.');
    refreshMap();
    renderUI();
    return;
  }

  onNodeClick(nid);
}

function onNodeClick(nid) {
  haptic('light');
  if (S.selUnitNode >= 0 && nid !== S.selUnitNode && N[S.selUnitNode].l.includes(nid)) {
    launchMarch(S.selUnitNode, nid, S.pct, moveOnlyType);
    S.selUnitNode = -1;
    refreshMap();
    renderUI();
    return;
  }

  S.selUnitNode = -1;
  S.selNode = nid;
  refreshMap();
  renderUI();
}
// 8. Марш между любыми связанными узлами (внутри района на границу или в атаку)
function launchMarch(fromNid, toNid, pct, onlyType = null) {
  const a = N[fromNid], b = N[toNid];
  if (!a || !b || !a.l.includes(toNid)) return;

  if (a.o === S.fac && b.o !== S.fac && S.pacts[b.o] > 0) {
    logMsg(`🤝 Действует пакт с «${F[b.o].n}» (${S.pacts[b.o]} тик.)!`);
    return;
  }

  let si = 0, sh = 0, sv = 0, st = 0;
  if (onlyType) {
    if (onlyType === 'i') si = Math.max(1, Math.ceil(a.u.i * pct / 100));
    if (onlyType === 'h') sh = Math.max(1, Math.ceil(a.u.h * pct / 100));
    if (onlyType === 'v') sv = Math.max(1, Math.ceil(a.u.v * pct / 100));
    if (onlyType === 't') st = Math.max(1, Math.ceil(a.u.t * pct / 100));
  } else {
    si = Math.floor(a.u.i * pct / 100);
    sh = Math.floor(a.u.h * pct / 100);
    sv = Math.floor(a.u.v * pct / 100);
    st = Math.floor(a.u.t * pct / 100);
    if (si + sh + sv + st === 0 && tot(a.u) > 0) {
      if (a.u.i > 0) si = 1; else if (a.u.h > 0) sh = 1; else if (a.u.v > 0) sv = 1; else st = 1;
    }
  }

  si = Math.min(si, a.u.i); sh = Math.min(sh, a.u.h); sv = Math.min(sv, a.u.v); st = Math.min(st, a.u.t);
  if (si + sh + sv + st <= 0) return;

  const fuelNeed = sv * 2 + st * 4;
  if (a.o === S.fac && S.f < fuelNeed) {
    logMsg(`Нужно ${fuelNeed} топлива для выезда техники!`);
    return;
  }
  if (a.o === S.fac) S.f -= fuelNeed;

  a.u.i -= si; a.u.h -= sh; a.u.v -= sv; a.u.t -= st;

  const hasVokzal = P.some(x => x.n === 'Вокзал' && x.o === a.o);
  const spd = (sv > 0 || st > 0 ? 1.35 : 1.0) * (hasVokzal ? 1.25 : 1.0);
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  const sec = Math.max(3, Math.round(dist / (24 * spd)));

  S.m.push({ o: a.o, f: fromNid, t: toNid, u: { i: si, h: sh, v: sv, t: st }, tt: sec, tl: sec });
  if (a.o === S.fac) {
    haptic('medium');
    logMsg(`${b.o === S.fac ? 'Передислокация' : 'Штурм рубежа'}: ${a.name} → ${b.name} (${sec}с)`);
    renderUI();
  }
  refreshMap();
}
window.launchMarch = launchMarch;

// 9. Движение по дорогам и поэтапные бои на рубежах
function stepMarches() {
  const fx = document.getElementById('g-fx');
  const mLayer = document.getElementById('marches-layer');
  if (S.m.length === 0) {
    if (fx && fx.innerHTML) fx.innerHTML = '';
    if (mLayer && mLayer.innerHTML) mLayer.innerHTML = '';
    return;
  }

  let linesHTML = '', squadsHTML = '';
  for (let i = S.m.length - 1; i >= 0; i--) {
    const m = S.m[i];
    m.tl -= 0.25;
    if (m.tl <= 0) {
      resolveArrival(m);
      S.m.splice(i, 1);
      continue;
    }

    if (!isNodeVisible(m.f) && !isNodeVisible(m.t)) continue;

    const a = N[m.f], b = N[m.t];
    const p = 1 - m.tl / m.tt;
    const cx = a.x + (b.x - a.x) * p;
    const cy = a.y + (b.y - a.y) * p;
    const isAtk = b.o !== m.o;
    const col = isAtk ? '#ff595e' : '#74c69d';
    const mk = isAtk ? 'url(#atk-arrow)' : 'url(#mov-arrow)';

    linesHTML += `<line x1="${cx}" y1="${cy}" x2="${b.x}" y2="${b.y}" class="mvline" style="stroke:${col}" marker-end="${mk}"/>`;

    const spr = m.u.t > 0 ? 'apc.png' : (m.u.v > 0 ? 'truck.png' : (m.u.h > 0 ? 'assault.png' : 'sold.png'));
    const cls = (m.u.t > 0 || m.u.v > 0) ? 'sup-unit veh' : 'sup-unit';
    const tagCls = m.o !== S.fac ? 'sup-tag enemy' : 'sup-tag';
    squadsHTML += `
      <div class="sup-stack" style="left:${cx}px;top:${cy}px;pointer-events:none">
        <div class="${cls}"><img class="sup-sprite" src="assets/${spr}"></div>
        <div class="${tagCls}"><i class="dot" style="background:${F[m.o].c}"></i>${tot(m.u)}</div>
        <div class="march-eta">${Math.ceil(m.tl)}с</div>
      </div>`;
  }

  if (fx) fx.innerHTML = linesHTML;
  if (mLayer) mLayer.innerHTML = squadsHTML;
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

function syncProvinceOwner(pid) {
  P[pid].o = N[pid * 3].o;
}

function resolveArrival(m) {
  const dest = N[m.t];
  if (dest.o === m.o) {
    dest.u.i += m.u.i; dest.u.h += m.u.h; dest.u.v += m.u.v; dest.u.t += m.u.t;
    refreshMap();
    return;
  }

  const prov = P[dest.pid];
  const nightBonus = S.isNight ? (1 + (m.u.h * 0.4) / Math.max(1, tot(m.u))) : 1.0;
  let atkPwr = pwr(m.u) * (m.o === 'sport' ? 1.2 : 1.0) * nightBonus;

  const barEff = Math.max(1.0, 1.35 - m.u.t * 0.12);
  const kodruBonus = prov.l.some(i => P[i].n === 'Кодру' && P[i].o === dest.o) ? 1.2 : 1.0;
  let defMult = (prov.b.w > 0 ? barEff : 1.0) * (dest.o === 'alko' ? 1.15 : 1.0) * kodruBonus;
  let defPwr = pwr(dest.u) * defMult;

  if (isNodeVisible(dest.id)) {
    spawnBattleFX(dest.x, dest.y, `💥 ${Math.round(atkPwr)} vs ${Math.round(defPwr)}`);
  }

  if (atkPwr > defPwr) {
    if (prov.n === 'Крикова' && dest.kind === 'hq' && !prov._cricovaUsed && tot(dest.u) > 0) {
      prov._cricovaUsed = true;
      dest.u = { i: 2, h: 1, v: 0, t: 0 };
      if (m.o === S.fac) logMsg('🕳️ Катакомбы Крикова! Гарнизон ушёл в подземелья.');
      refreshMap();
      renderUI();
      return;
    }

    const surv = Math.max(0.2, (atkPwr - defPwr) / Math.max(1, atkPwr));
    dest.o = m.o;
    dest.u = {
      i: Math.round(m.u.i * surv),
      h: Math.round(m.u.h * surv),
      v: Math.round(m.u.v * surv),
      t: Math.round(m.u.t * surv)
    };
    if (tot(dest.u) === 0) dest.u.i = 1;

    if (dest.kind === 'hq') {
      syncProvinceOwner(dest.pid);
      if (prov.b.w > 0) prov.b.w = 0;
    }

    if (m.o === S.fac) {
      haptic('heavy');
      logMsg(dest.kind === 'hq' ? `🏆 Район ${prov.n} захвачен!` : `🚩 Занят рубеж: ${dest.name}`);
      checkQuests();
    } else if (dest.o === S.fac) {
      haptic('heavy');
      logMsg(`🚨 Враг прорвал рубеж: ${dest.name}!`);
    }
  } else {
    const defRatio = Math.max(0.2, (defPwr - atkPwr) / Math.max(1, defPwr));
    dest.u = {
      i: Math.round(dest.u.i * defRatio),
      h: Math.round(dest.u.h * defRatio),
      v: Math.round(dest.u.v * defRatio),
      t: Math.round(dest.u.t * defRatio)
    };
    if (m.o === S.fac) logMsg(`❌ Атака на ${dest.name} отбита.`);
  }

  checkWin();
  refreshMap();
  renderUI();
}
// 10. Нижняя панель управления узлом и выделенным отрядом
let moveOnlyType = null;

function renderUI() {
  const nd = N[S.selNode];
  const prov = P[nd.pid];
  const isMineNode = nd.o === S.fac;
  const isMineProv = prov.o === S.fac;
  const vis = isNodeVisible(nd.id);

  // Расчёт дохода по захваченным районам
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

  // Заголовок выбранного тактического узла
  document.getElementById('p-name').textContent = nd.name;
  const ow = document.getElementById('p-owner');
  ow.textContent = isMineNode ? (nd.kind === 'hq' ? 'Ваш штаб' : 'Ваш рубеж') : F[nd.o].n;
  ow.style.background = F[nd.o].fill;

  const perks = {
    'Центр': '+25 MDL', 'Рынок': '+6 патр.', 'Вокзал': '+25% скор.',
    'Кодру': '+20% защ. соседям', 'Ватра': '+8 топл.', 'Крикова': 'Катакомбы', 'Сынжера': '-20% цена тех.'
  };
  document.getElementById('p-bonus').textContent = `+${prov.inc} MDL` + (perks[prov.n] ? ` • ★ ${perks[prov.n]}` : '');

  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('act', t.dataset.tab === S.tab));
  const box = document.getElementById('tab-content');

  // Вкладка 4: ШТАБ (Пакты, Подкуп нейтральных районов, Чёрный рынок)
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

  // Если выбран вражеский/нейтральный узел
  if (!isMineNode) {
    const canBribe = (prov.o === 'neutral' && nd.kind === 'hq' && P.some(x => x.o === S.fac && x.l.includes(prov.id)));
    const bribeCost = 160;
    const garTxt = vis
      ? `Гарнизон узла: 🪖 ${nd.u.i} | 🔫 ${nd.u.h} | 🚙 ${nd.u.v} | 🛡️ ${nd.u.t}`
      : '❓ Туман войны (подведите войска к соседнему рубежу)';
    box.innerHTML = `
      <div class="split-bar" style="justify-content:space-between">
        <span class="split-lbl">${garTxt}</span>
        ${canBribe
          ? `<button class="diplo-btn" ${S.c < bribeCost ? 'disabled' : ''} onclick="bribeProv(${prov.id},${bribeCost})">Подкуп ${bribeCost}</button>`
          : ''}
      </div>
      <div style="font-size:10.5px;color:#aebaae;text-align:center">
        Нажмите на <b>свой отряд</b> на карте (выделится золотым кольцом), затем нажмите сюда для штурма.
      </div>`;
    return;
  }
  // Вкладка 1: ОТРЯД (управление выделенным юнитом или выбор отряда в узле)
  if (S.tab === 'move') {
    const activeNid = S.selUnitNode >= 0 ? S.selUnitNode : nd.id;
    const activeNd = N[activeNid];
    const hasUnits = tot(activeNd.u) > 0;
    const isArmed = (S.selUnitNode === activeNid && hasUnits);

    box.innerHTML = `
      <div class="split-bar">
        <span class="split-lbl">Доля:</span>
        ${[25, 50, 100].map(v => `<button class="pct-btn ${S.pct === v ? 'act' : ''}" onclick="setPct(${v})">${v}%</button>`).join('')}
        <span class="split-lbl" style="margin-left:2px">Род:</span>
        <button class="pct-btn ${moveOnlyType === null ? 'act' : ''}" onclick="setType(null)">Все</button>
        <button class="pct-btn ${moveOnlyType === 'i' ? 'act' : ''}" onclick="setType('i')">Шп</button>
        <button class="pct-btn ${moveOnlyType === 'h' ? 'act' : ''}" onclick="setType('h')">Шт</button>
        <button class="pct-btn ${moveOnlyType === 'v' ? 'act' : ''}" onclick="setType('v')">Тач</button>
        <button class="pct-btn ${moveOnlyType === 't' ? 'act' : ''}" onclick="setType('t')">БТР</button>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
        <span style="font-size:10.5px;color:${isArmed ? '#ffd166' : '#b7c2b8'};font-weight:700">
          ${isArmed ? '🎯 Отряд готов к маршу! Тапните по зелёному/красному узлу.' : (hasUnits ? 'Нажмите на свой отряд на карте или кнопку справа:' : 'В этом узле нет войск.')}
        </span>
        ${hasUnits
          ? `<button class="diplo-btn" style="background:${isArmed ? '#5c2323' : '#2d3b2f'};border-color:${isArmed ? '#ff595e' : '#ffd166'};white-space:nowrap" onclick="toggleArm(${activeNid})">${isArmed ? '✕ Отмена' : '🎯 Выделить'}</button>`
          : ''}
      </div>`;
  }

  // Вкладка 2: НАЙМ (можно нанять бойцов сразу в Штаб или прямо на приграничный Рубеж)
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

  // Вкладка 3: СТРОЙКА (на уровне района)
  if (S.tab === 'build') {
    box.innerHTML = `
      <div class="grid-btns three">
        <button class="act-btn" ${!isMineProv || prov.b.s > 0 || S.c < 260 ? 'disabled' : ''} onclick="build('s',260)">
          <img src="assets/workshop.png"><span class="act-t">${prov.b.s ? '✓ Цех' : 'Цех'}</span><span class="act-c">${prov.b.s ? '+20 MDL' : '260 MDL'}</span>
        </button>
        <button class="act-btn" ${!isMineProv || prov.b.a > 0 || S.c < 200 ? 'disabled' : ''} onclick="build('a',200)">
          <img src="assets/gas.png"><span class="act-t">${prov.b.a ? '✓ АЗС' : 'АЗС'}</span><span class="act-c">${prov.b.a ? '+5 топл.' : '200 MDL'}</span>
        </button>
        <button class="act-btn" ${!isMineProv || prov.b.w > 0 || S.c < 180 ? 'disabled' : ''} onclick="build('w',180)">
          <img src="assets/barricade.png"><span class="act-t">${prov.b.w ? '✓ Радар+ДОТ' : 'Радар+ДОТ'}</span><span class="act-c">${prov.b.w ? 'Обзор+Защ' : '180 MDL'}</span>
        </button>
      </div>`;
  }
}

window.toggleArm = nid => {
  S.selUnitNode = (S.selUnitNode === nid) ? -1 : nid;
  haptic('medium');
  refreshMap();
  renderUI();
};
window.setPct = v => { S.pct = v; renderUI(); };
window.setType = t => { moveOnlyType = t; renderUI(); };

window.hire = (type, costC, costA, costF) => {
  const nd = N[S.selNode];
  if (nd.o !== S.fac || S.c < costC || S.a < costA || S.f < costF) return;
  S.c -= costC; S.a -= costA; S.f -= costF;
  nd.u[type] += (type === 'i' || type === 'h') ? 2 : 1;
  haptic('medium');
  logMsg(`Пополнение прибыло: ${nd.name}`);
  refreshMap();
  renderUI();
};

window.build = (type, cost) => {
  const prov = P[N[S.selNode].pid];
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
  [0, 1, 2].forEach(off => { N[pid * 3 + off].o = S.fac; });
  haptic('heavy');
  logMsg(`💰 Весь район ${prov.n} (штаб и рубежи) перешёл к вам!`);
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
// 11. Экономика 16 районов, Ночной цикл и умный ИИ с обороной границ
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
  const myNodes = N.filter(x => x.o === fk);
  if (!myProvs.length || !myNodes.length) return;
  const b = S.ai[fk];

  // Стройка в штабах ИИ и найм войск сразу на приграничные рубежи
  const prov = myProvs.find(x => x.l.some(i => P[i].o !== fk)) || myProvs[0];
  const borderNd = myNodes.find(x => x.kind === 'outpost' && x.l.some(i => N[i].o !== fk)) || myNodes[0];

  if (b.c >= 260 && !prov.b.s) { b.c -= 260; prov.b.s = 1; refreshMap(); }
  else if (b.c >= 240 && b.a >= 25 && b.f >= 18) { b.c -= 240; b.a -= 25; b.f -= 18; borderNd.u.t += 1; refreshMap(); }
  else if (b.c >= 180 && !prov.b.w) { b.c -= 180; prov.b.w = 1; refreshMap(); }
  else if (b.c >= 130 && b.a >= 15 && b.f >= 10) { b.c -= 130; b.a -= 15; b.f -= 10; borderNd.u.v += 1; refreshMap(); }
  else if (b.c >= 70 && b.a >= 10) { b.c -= 70; b.a -= 10; borderNd.u.h += 2; refreshMap(); }

  // Атака ИИ по пограничным узлам или переброска из штаба на границу
  const atk = myNodes.filter(x => tot(x.u) >= 5).sort((a, b) => pwr(b.u) - pwr(a.u))[0];
  if (atk) {
    const targets = atk.l.map(i => N[i])
      .filter(x => x.o !== fk && !(x.o === S.fac && S.pacts[fk] > 0))
      .sort((a, b) => pwr(a.u) - pwr(b.u));
    const tgt = targets[0];
    if (tgt && pwr(atk.u) * 0.8 > pwr(tgt.u)) {
      if (tgt.o === S.fac) logMsg(`⚠️ ${F[fk].n} атакуют узел ${tgt.name}!`);
      launchMarch(atk.id, tgt.id, 75);
    } else if (atk.kind === 'hq') {
      const outpost = atk.l.map(i => N[i]).find(x => x.o === fk && x.kind === 'outpost');
      if (outpost && tot(outpost.u) < 4) launchMarch(atk.id, outpost.id, 60);
    }
  }
}

function checkQuests() {
  const mineProvs = P.filter(x => x.o === S.fac).length;
  const hasOutpostMove = N.some(x => x.o === S.fac && x.kind === 'outpost' && tot(x.u) >= 3);
  const qt = document.getElementById('quest-text');

  if (S.questStep === 0 && (mineProvs >= 2 || hasOutpostMove)) {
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
  } else if (mine === 0) {
    S.ok = false;
    document.getElementById('win-t').textContent = 'ПОРАЖЕНИЕ';
    document.getElementById('win-d').textContent = 'Все ваши штабы в Кишинёве захвачены.';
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
  const minS = Math.min(vw / 1050, (vh - 180) / 900);
  cam.s = Math.max(minS, Math.min(2.2, cam.s));
  const maxX = vw * 0.65, minX = vw * 0.35 - 900 * cam.s;
  const maxY = vh * 0.65, minY = vh * 0.35 - 750 * cam.s;
  cam.x = Math.max(minX, Math.min(maxX, cam.x));
  cam.y = Math.max(minY, Math.min(maxY, cam.y));
  const w = document.getElementById('world');
  if (w) w.style.transform = `translate3d(${cam.x}px, ${cam.y}px, 0) scale(${cam.s})`;
}

function resetCam() {
  const vw = window.innerWidth, vh = window.innerHeight;
  cam.s = Math.min(vw / 900, (vh - 180) / 750) * 1.1;
  cam.x = (vw - 900 * cam.s) / 2;
  cam.y = (vh - 750 * cam.s) / 2 - 20;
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
  buildTacticalNodes();

  Object.entries(F).forEach(([k, v]) => {
    if (v.start >= 0) {
      const pid = v.start;
      P[pid].o = k;
      N[pid * 3].o = k;
      N[pid * 3].u = { i: 5, h: 2, v: 1, t: 0 };
      N[pid * 3 + 1].o = k;
      N[pid * 3 + 1].u = { i: 2, h: 0, v: 0, t: 0 };
      N[pid * 3 + 2].o = k;
      N[pid * 3 + 2].u = { i: 2, h: 0, v: 0, t: 0 };
    }
  });

  S.selNode = F[facKey].start * 3;
  S.selUnitNode = -1;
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
    stepMarches();
  }, 250);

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

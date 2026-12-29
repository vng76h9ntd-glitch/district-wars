// === DISTRICT WARS v1.0 — SUPREMACY EDITION ===
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  if (tg.disableVerticalSwipes) tg.disableVerticalSwipes();
}

// 1. Благородная штабная палитра в стиле Supremacy 1914
const F = {
  player:  { n: 'Ботаника (Вы)',   c: '#6ba378', fill: '#3d6b48', d: 'Баланс: +10% доход MDL, старт в Ботанике', start: 0 },
  sport:   { n: 'Спортсмены',      c: '#c96a5b', fill: '#7d382d', d: 'Атака +20%, старт на Рышкановке',        start: 3 },
  shpana:  { n: 'Шпана',           c: '#6e8eb5', fill: '#385170', d: 'Дешёвый найм, старт на Буюканах',        start: 5 },
  alko:    { n: 'Старая гвардия',  c: '#c7a454', fill: '#785e22', d: 'Крепкая оборона, старт на Телецентре',   start: 7 },
  torchi:  { n: 'Теневой синдикат',c: '#9a73b5', fill: '#573a6e', d: 'Бонус патронов, старт на Чеканах',       start: 2 },
  neutral: { n: 'Местные',         c: '#8c948e', fill: '#4c524e', d: 'Нейтральный сектор',                     start: -1 }
};

// 2. Полигоны и узлы 12 районов Кишинёва
const N = [
  { id: 0,  n: 'Ботаника',     x: 685, y: 545, r: 'c', inc: 40, o: 'neutral', l: new Array(1, 8, 9),     u: { i: 5, h: 2, v: 1 }, b: { s: 0, a: 0, w: 0 }, p: '580,455 775,455 835,585 735,665 565,620' },
  { id: 1,  n: 'Вокзал',       x: 560, y: 420, r: 'f', inc: 25, o: 'neutral', l: new Array(0, 2, 4, 8),  u: { i: 4, h: 1, v: 0 }, b: { s: 0, a: 0, w: 0 }, p: '495,365 625,355 660,445 580,465 495,445' },
  { id: 2,  n: 'Чеканы',       x: 725, y: 270, r: 'a', inc: 30, o: 'neutral', l: new Array(1, 3),        u: { i: 5, h: 2, v: 1 }, b: { s: 0, a: 0, w: 0 }, p: '620,165 825,180 845,355 645,355 615,260' },
  { id: 3,  n: 'Рышкановка',   x: 530, y: 215, r: 'c', inc: 35, o: 'neutral', l: new Array(2, 4, 10, 11),u: { i: 5, h: 2, v: 1 }, b: { s: 0, a: 0, w: 0 }, p: '435,135 620,150 615,275 495,310 425,245' },
  { id: 4,  n: 'Центр',        x: 435, y: 365, r: 'c', inc: 45, o: 'neutral', l: new Array(1, 3, 5, 7, 8),u:{ i: 6, h: 2, v: 1 }, b: { s: 0, a: 0, w: 0 }, p: '365,305 495,310 500,435 375,435 350,365' },
  { id: 5,  n: 'Буюканы',      x: 245, y: 285, r: 'a', inc: 35, o: 'neutral', l: new Array(4, 6, 7, 11), u: { i: 5, h: 2, v: 1 }, b: { s: 0, a: 0, w: 0 }, p: '115,205 355,215 365,355 215,380 105,310' },
  { id: 6,  n: 'Дурлешты',     x: 165, y: 435, r: 'f', inc: 25, o: 'neutral', l: new Array(5, 7),        u: { i: 3, h: 1, v: 0 }, b: { s: 0, a: 0, w: 0 }, p: '85,365 245,375 265,495 110,515 70,440' },
  { id: 7,  n: 'Телецентр',    x: 335, y: 495, r: 'f', inc: 30, o: 'neutral', l: new Array(4, 5, 6, 8),  u: { i: 5, h: 2, v: 1 }, b: { s: 0, a: 0, w: 0 }, p: '255,425 415,435 425,565 265,575 245,495' },
  { id: 8,  n: 'Рынок',        x: 495, y: 505, r: 'a', inc: 30, o: 'neutral', l: new Array(0, 1, 4, 7),  u: { i: 4, h: 2, v: 0 }, b: { s: 0, a: 0, w: 0 }, p: '420,440 575,455 565,580 425,565' },
  { id: 9,  n: 'Аэропорт',     x: 785, y: 655, r: 'f', inc: 35, o: 'neutral', l: new Array(0),           u: { i: 4, h: 2, v: 1 }, b: { s: 0, a: 0, w: 0 }, p: '735,600 865,595 875,710 715,715' },
  { id: 10, n: 'Старая Почта', x: 545, y: 105, r: 'f', inc: 25, o: 'neutral', l: new Array(3, 11),       u: { i: 3, h: 1, v: 0 }, b: { s: 0, a: 0, w: 0 }, p: '445,55 655,60 665,155 440,140' },
  { id: 11, n: 'Скулянка',     x: 315, y: 155, r: 'c', inc: 25, o: 'neutral', l: new Array(3, 5, 10),    u: { i: 3, h: 1, v: 0 }, b: { s: 0, a: 0, w: 0 }, p: '215,95 435,115 425,220 210,205' }
];

// 3. Состояние кампании
const S = {
  ok: false, fac: 'player', sel: 0, tab: 'move', pct: 50,
  c: 450, a: 60, f: 40, ecoSec: 20, questStep: 0,
  m: [], // активные марши отрядов по дорогам
  ai: { sport: { c: 320, a: 50, f: 35 }, shpana: { c: 320, a: 50, f: 35 }, alko: { c: 320, a: 50, f: 35 }, torchi: { c: 320, a: 50, f: 35 } }
};

const tot = u => (u.i || 0) + (u.h || 0) + (u.v || 0);
const pwr = u => (u.i || 0) * 1.0 + (u.h || 0) * 2.2 + (u.v || 0) * 5.0;

// 4. Генерация SVG-карты в стиле Supremacy 1914
function drawMap() {
  const svg = document.getElementById('map-svg');
  const clips = N.map(n => `<clipPath id="cp-${n.id}"><polygon points="${n.p}"/></clipPath>`).join('');

  // Заливка и внутреннее свечение от границ (Supremacy 1914)
  const polys = N.map(n => `
    <polygon class="provf" data-id="${n.id}" points="${n.p}" fill="${F[n.o].fill}" fill-opacity="0.16"/>
    <g clip-path="url(#cp-${n.id})" pointer-events="none">
      <polygon class="glow-w" data-id="${n.id}" points="${n.p}" fill="none" stroke="${F[n.o].c}" stroke-width="26" stroke-opacity="0.38" stroke-linejoin="round"/>
      <polygon class="glow-m" data-id="${n.id}" points="${n.p}" fill="none" stroke="${F[n.o].c}" stroke-width="9" stroke-opacity="0.72" stroke-linejoin="round"/>
      <polygon points="${n.p}" fill="none" stroke="rgba(245,242,230,0.85)" stroke-width="2" stroke-linejoin="round"/>
    </g>`).join('');

  // Дороги и узлы между районами
  const drawn = new Set();
  let roads = '';
  N.forEach(a => a.l.forEach(bi => {
    const key = a.id < bi ? `${a.id}-${bi}` : `${bi}-${a.id}`;
    if (drawn.has(key)) return;
    drawn.add(key);
    const b = N[bi];
    roads += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="rgba(20,24,20,0.65)" stroke-width="4" stroke-linecap="round"/>
              <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="rgba(235,230,210,0.55)" stroke-width="1.5" stroke-dasharray="4 3" stroke-linecap="round"/>`;
  }));

  // Городские центры, 2.5D-ресурсы и подписи районов
  const hubs = N.map(n => {
    const resIcon = n.r === 'c' ? 'cash' : n.r === 'a' ? 'ammo' : 'fuel';
    const star = (n.n === 'Центр' || n.n === 'Рынок' || n.n === 'Вокзал') ? '★ ' : '';
    return `
      <g pointer-events="none">
        <ellipse cx="${n.x - 36}" cy="${n.y + 4}" rx="10" ry="5" fill="rgba(0,0,0,0.45)"/>
        <image href="assets/${resIcon}.png" x="${n.x - 49}" y="${n.y - 14}" width="26" height="26"/>
        <circle cx="${n.x}" cy="${n.y}" r="5.5" fill="#181c19" stroke="#f3f0e6" stroke-width="2"/>
        <text x="${n.x}" y="${n.y + 20}" class="prov-lbl">${star}${n.n.toUpperCase()}</text>
        <text x="${n.x}" y="${n.y + 31}" class="prov-sub">+${n.inc} MDL</text>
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
    ${hubs}
    <g id="g-fx" pointer-events="none"></g>
    <image href="assets/desk-frame.png" x="-110" y="-95" width="1120" height="940" preserveAspectRatio="none" pointer-events="none"/>
  `;

  svg.querySelectorAll('.provf').forEach(el => {
    el.addEventListener('click', () => onProvClick(+el.dataset.id));
  });
}
// 5. Обновление визуала карты, 2.5D-построек и разделённых юнитов (Supremacy 1914)
function refreshMap() {
  const selNode = N[S.sel];
  const canReach = new Set(selNode && selNode.o === S.fac ? selNode.l : []);

  document.querySelectorAll('.provf').forEach(el => {
    const id = +el.dataset.id, n = N[id];
    el.setAttribute('fill', F[n.o].fill);
    el.classList.toggle('sel', id === S.sel);
    el.classList.toggle('target-ok', canReach.has(id) && n.o !== S.fac);
  });

  document.querySelectorAll('.glow-w, .glow-m').forEach(el => {
    const n = N[+el.dataset.id];
    el.setAttribute('stroke', F[n.o].c);
  });

  // Отрисовка 2.5D-построек (Цех, АЗС, Баррикады) и штаба
  const bldEl = document.getElementById('g-bld');
  if (bldEl) {
    bldEl.innerHTML = N.map(n => {
      let out = '';
      if (n.o !== 'neutral' && F[n.o].start === n.id) {
        out += `<image href="assets/city.png" x="${n.x - 22}" y="${n.y - 36}" width="44" height="44"/>`;
      }
      if (n.b.s > 0) out += `<image href="assets/workshop.png" x="${n.x + 16}" y="${n.y - 24}" width="38" height="38"/>`;
      if (n.b.a > 0) out += `<image href="assets/gas.png" x="${n.x - 20}" y="${n.y + 10}" width="36" height="36"/>`;
      if (n.b.w > 0) out += `<image href="assets/barricade.png" x="${n.x + 18}" y="${n.y + 8}" width="36" height="36"/>`;
      return out;
    }).join('');
  }

  // Отрисовка гарнизонов: каждый тип войск стоит отдельной 2.5D-фигуркой со своей табличкой
  const uLayer = document.getElementById('units-layer');
  uLayer.innerHTML = N.map(n => {
    if (tot(n.u) <= 0) return '';
    const isEnemy = n.o !== S.fac;
    const tagCls = isEnemy ? 'sup-tag enemy' : 'sup-tag';
    const dotCol = F[n.o].c;

            const svgInf = `<svg width="14" height="10" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1 1L13 9M13 1L1 9" stroke="currentColor" stroke-width="1.2"/></svg>`;
    const svgAsl = `<svg width="14" height="10" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1 1L13 9M13 1L1 9M7 1V9" stroke="currentColor" stroke-width="1.2"/></svg>`;
    const svgVeh = `<svg width="14" height="10" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><ellipse cx="7" cy="5" rx="4" ry="2.2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`;
    const st = c => c >= 20 ? 'border-color:#ffd166;transform:scale(1.15);box-shadow:0 0 8px rgba(255,209,102,0.75)' : (c >= 10 ? 'transform:scale(1.08)' : '');

    let figs = '';
    if (n.u.i > 0) figs += `<div class="sup-unit"><img class="sup-sprite" src="assets/sold.png"><span class="${tagCls}" style="${st(n.u.i)}"><i class="dot" style="background:${dotCol}"></i>${svgInf}${n.u.i}</span></div>`;
    if (n.u.h > 0) figs += `<div class="sup-unit"><img class="sup-sprite" src="assets/assault.png"><span class="${tagCls}" style="${st(n.u.h)}"><i class="dot" style="background:${dotCol}"></i>${svgAsl}${n.u.h}</span></div>`;
    if (n.u.v > 0) figs += `<div class="sup-unit veh"><img class="sup-sprite" src="assets/truck.png"><span class="${tagCls}" style="${st(n.u.v)}"><i class="dot" style="background:${dotCol}"></i>${svgVeh}${n.u.v}</span></div>`;

    return `<div class="sup-stack" style="left:${n.x}px;top:${n.y - 14}px"><div class="sup-row">${figs}</div></div>`;
  }).join('');
}

// 6. Запуск марша (разделение отряда по проценту или типу)
function launchMarch(fromId, toId, pct, onlyType = null) {
  const a = N[fromId], b = N[toId];
  if (!a || !b || !a.l.includes(toId)) return;

  let si = 0, sh = 0, sv = 0;
  if (onlyType) {
    if (onlyType === 'i') si = Math.max(1, Math.ceil(a.u.i * pct / 100));
    if (onlyType === 'h') sh = Math.max(1, Math.ceil(a.u.h * pct / 100));
    if (onlyType === 'v') sv = Math.max(1, Math.ceil(a.u.v * pct / 100));
  } else {
    si = Math.floor(a.u.i * pct / 100);
    sh = Math.floor(a.u.h * pct / 100);
    sv = Math.floor(a.u.v * pct / 100);
    if (si + sh + sv === 0 && tot(a.u) > 0) {
      if (a.u.i > 0) si = 1; else if (a.u.h > 0) sh = 1; else sv = 1;
    }
  }

  si = Math.min(si, a.u.i); sh = Math.min(sh, a.u.h); sv = Math.min(sv, a.u.v);
  if (si + sh + sv <= 0) return;

  // Затраты топлива на технику
  const fuelNeed = sv * 4;
  if (a.o === S.fac && S.f < fuelNeed) {
    logMsg('Недостаточно топлива для выезда тачек!');
    return;
  }
  if (a.o === S.fac) S.f -= fuelNeed;

  a.u.i -= si; a.u.h -= sh; a.u.v -= sv;

  // Бонус скорости от захваченного Вокзала (+25%)
    const hasVokzal = N.some(x => x.n === 'Вокзал' && x.o === a.o);
  const spd = (sv > 0 ? 1.35 : 1.0) * (hasVokzal ? 1.25 : 1.0);
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  const sec = Math.max(5, Math.round(dist / (22 * spd)));

  S.m.push({ o: a.o, f: fromId, t: toId, u: { i: si, h: sh, v: sv }, tt: sec, tl: sec });
  if (a.o === S.fac) {
    logMsg(`${b.o === S.fac ? 'Переброска' : 'Атака'}: ${a.n} → ${b.n} (${sec}с)`);
    renderUI();
  }
  refreshMap();
}

// 7. Обновление движения отрядов по дорогам и расчёт боя при прибытии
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

    const a = N[m.f], b = N[m.t];
    const p = 1 - m.tl / m.tt;
    const cx = a.x + (b.x - a.x) * p;
    const cy = a.y + (b.y - a.y) * p;
    const isAtk = b.o !== m.o;
    const col = isAtk ? '#ff595e' : '#74c69d';
    const mk = isAtk ? 'url(#atk-arrow)' : 'url(#mov-arrow)';

    linesHTML += `<line x1="${cx}" y1="${cy}" x2="${b.x}" y2="${b.y}" class="mvline" style="stroke:${col}" marker-end="${mk}"/>`;

    const spr = m.u.v > 0 ? 'truck.png' : (m.u.h > 0 ? 'assault.png' : 'sold.png');
    const cls = m.u.v > 0 ? 'sup-unit veh' : 'sup-unit';
        const tagCls = m.o !== S.fac ? 'sup-tag enemy' : 'sup-tag';
    const cnt = tot(m.u);
    const tierStyle = cnt >= 20 ? 'border-color:#ffd166;transform:scale(1.15);box-shadow:0 0 8px rgba(255,209,102,0.75)' : (cnt >= 10 ? 'transform:scale(1.08);font-weight:900' : '');
    const natoSvg = m.u.v > 0
      ? `<svg width="14" height="10" viewBox="0 0 14 10" style="flex-shrink:0"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><ellipse cx="7" cy="5" rx="4" ry="2.2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`
      : (m.u.h > 0
        ? `<svg width="14" height="10" viewBox="0 0 14 10" style="flex-shrink:0"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1 1L13 9M13 1L1 9M7 1V9" stroke="currentColor" stroke-width="1.2"/></svg>`
        : `<svg width="14" height="10" viewBox="0 0 14 10" style="flex-shrink:0"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1 1L13 9M13 1L1 9" stroke="currentColor" stroke-width="1.2"/></svg>`);
    squadsHTML += `
      <div class="sup-stack" style="left:${cx}px;top:${cy}px">
        <div class="${cls}"><img class="sup-sprite" src="assets/${spr}"></div>
        <div class="${tagCls}" style="${tierStyle}"><i class="dot" style="background:${F[m.o].c}"></i>${natoSvg}${cnt}</div>
        <div class="march-eta">${Math.ceil(m.tl)}с</div>
      </div>`;
  }

  if (fx) fx.innerHTML = linesHTML;
  if (mLayer) mLayer.innerHTML = squadsHTML;
}

function resolveArrival(m) {
  const dest = N[m.t];
  // Подкрепление в свой сектор
  if (dest.o === m.o) {
    dest.u.i += m.u.i; dest.u.h += m.u.h; dest.u.v += m.u.v;
    refreshMap();
    return;
  }

  // Бой с учётом бонусов фракции и баррикад
  let atkPwr = pwr(m.u) * (m.o === 'sport' ? 1.2 : 1.0);
  let defMult = (dest.b.w > 0 ? 1.35 : 1.0) * (dest.o === 'alko' ? 1.15 : 1.0);
  let defPwr = pwr(dest.u) * defMult;

  if (atkPwr > defPwr) {
    const survRatio = Math.max(0.15, (atkPwr - defPwr) / Math.max(1, atkPwr));
    dest.o = m.o;
    dest.u = {
      i: Math.round(m.u.i * survRatio),
      h: Math.round(m.u.h * survRatio),
      v: Math.round(m.u.v * survRatio)
    };
    if (tot(dest.u) === 0) dest.u.i = 1;
    if (dest.b.w > 0) dest.b.w = Math.max(0, dest.b.w - 1);

    if (m.o === S.fac) {
      logMsg(`🏆 Сектор ${dest.n} захвачен!`);
      checkQuests();
    } else if (dest.o === S.fac) {
      logMsg(`💥 Враг прорвал оборону: ${dest.n}!`);
    }
  } else {
    const defRatio = Math.max(0.15, (defPwr - atkPwr) / Math.max(1, defPwr));
    dest.u = {
      i: Math.round(dest.u.i * defRatio),
      h: Math.round(dest.u.h * defRatio),
      v: Math.round(dest.u.v * defRatio)
    };
    if (m.o === S.fac) logMsg(`❌ Штурм района ${dest.n} отбит.`);
  }

  checkWin();
  refreshMap();
  renderUI();
}

// 8. Взаимодействие с картой и нижняя тактическая панель
let moveOnlyType = null; // null = все типы, 'i' = шпана, 'h' = штурм, 'v' = тачки

function onProvClick(id) {
  const cur = N[S.sel];
  if (cur && cur.o === S.fac && id !== S.sel && cur.l.includes(id)) {
    launchMarch(S.sel, id, S.pct, moveOnlyType);
    return;
  }
  S.sel = id;
  refreshMap();
  renderUI();
}

function renderUI() {
  const n = N[S.sel];
  const isMine = n.o === S.fac;

  let incC = 0, incA = 0, incF = 0;
  N.forEach(x => {
    if (x.o !== S.fac) return;
    incC += x.inc + (x.b.s * 20) + (x.n === 'Центр' ? 25 : 0) + (x.n === 'Рынок' ? 10 : 0);
    incA += 2 + (x.r === 'a' ? 4 : 0) + (x.n === 'Рынок' ? 6 : 0);
    incF += 2 + (x.r === 'f' ? 4 : 0) + (x.b.a * 5) + (x.n === 'Вокзал' ? 6 : 0);
  });
  if (S.fac === 'player') incC = Math.round(incC * 1.1);

  document.getElementById('r-cash').textContent = `${S.c} MDL`;
  document.getElementById('i-cash').textContent = `+${incC}/тик`;
  document.getElementById('r-ammo').textContent = S.a;
  document.getElementById('i-ammo').textContent = `+${incA}/тик`;
  document.getElementById('r-fuel').textContent = S.f;
  document.getElementById('i-fuel').textContent = `+${incF}/тик`;

  document.getElementById('p-name').textContent = n.n;
  const ow = document.getElementById('p-owner');
  ow.textContent = isMine ? 'Ваш сектор' : F[n.o].n;
  ow.style.background = F[n.o].fill;

  let spec = `+${n.inc} MDL`;
  if (n.n === 'Центр') spec += ' • ★ +25 MDL';
  if (n.n === 'Рынок') spec += ' • ★ +6 патр.';
  if (n.n === 'Вокзал') spec += ' • ★ +25% скор.';
  document.getElementById('p-bonus').textContent = spec;

  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('act', t.dataset.tab === S.tab));
  const box = document.getElementById('tab-content');

  if (!isMine) {
    const canAtk = N.some(x => x.o === S.fac && x.l.includes(n.id) && tot(x.u) > 0);
    box.innerHTML = `
      <div class="split-bar" style="justify-content:space-between">
        <span class="split-lbl">Гарнизон: 🪖 ${n.u.i} | 🔫 ${n.u.h} | 🚙 ${n.u.v} ${n.b.w ? '• 🛡️ Баррикады' : ''}</span>
        <span class="sec-bonus">Сила: ${Math.round(pwr(n.u) * (n.b.w ? 1.35 : 1))}</span>
      </div>
      <div style="font-size:11px;color:#aebaae;text-align:center;padding:4px">
        ${canAtk ? '💡 Выберите свой соседний район и нажмите сюда, чтобы начать штурм.' : 'Захватите соседний район, чтобы пробить дорогу сюда.'}
      </div>`;
    return;
  }

  if (S.tab === 'move') {
    box.innerHTML = `
      <div class="split-bar">
        <span class="split-lbl">Доля:</span>
        ${[25, 50, 100].map(v => `<button class="pct-btn ${S.pct === v ? 'act' : ''}" onclick="setPct(${v})">${v}%</button>`).join('')}
        <span class="split-lbl" style="margin-left:4px">Род:</span>
        <button class="pct-btn ${moveOnlyType === null ? 'act' : ''}" onclick="setType(null)">Все</button>
        <button class="pct-btn ${moveOnlyType === 'i' ? 'act' : ''}" onclick="setType('i')">Шпана</button>
        <button class="pct-btn ${moveOnlyType === 'h' ? 'act' : ''}" onclick="setType('h')">Штурм</button>
        <button class="pct-btn ${moveOnlyType === 'v' ? 'act' : ''}" onclick="setType('v')">Тачки</button>
      </div>
      <div style="font-size:11px;color:#b7c2b8;text-align:center">
        Нажмите на <b>соседний свой</b> район (переброска) или <b>вражеский</b> (штурм).
      </div>`;
  }

  if (S.tab === 'hire') {
    const disc = S.fac === 'shpana' ? 0.85 : 1.0;
    const c1 = Math.round(30 * disc), c2 = Math.round(70 * disc), c3 = Math.round(130 * disc);
    box.innerHTML = `
      <div class="grid-btns">
        <button class="act-btn" ${S.c < c1 || S.a < 4 ? 'disabled' : ''} onclick="hire('i',${c1},4,0)">
          <img src="assets/sold.png"><span class="act-t">+2 Шпана</span><span class="act-c">${c1} MDL • 4 патр</span>
        </button>
        <button class="act-btn" ${S.c < c2 || S.a < 10 ? 'disabled' : ''} onclick="hire('h',${c2},10,0)">
          <img src="assets/assault.png"><span class="act-t">+2 Штурм</span><span class="act-c">${c2} MDL • 10 патр</span>
        </button>
        <button class="act-btn" ${S.c < c3 || S.a < 15 || S.f < 10 ? 'disabled' : ''} onclick="hire('v',${c3},15,10)">
          <img src="assets/truck.png"><span class="act-t">+1 Тачка</span><span class="act-c">${c3} MDL • 10 топл</span>
        </button>
      </div>`;
  }

  if (S.tab === 'build') {
    box.innerHTML = `
      <div class="grid-btns">
        <button class="act-btn" ${n.b.s > 0 || S.c < 260 ? 'disabled' : ''} onclick="build('s',260)">
          <img src="assets/workshop.png"><span class="act-t">${n.b.s ? '✓ Цех' : 'Цех'}</span><span class="act-c">${n.b.s ? '+20 MDL/тик' : '260 MDL'}</span>
        </button>
        <button class="act-btn" ${n.b.a > 0 || S.c < 200 ? 'disabled' : ''} onclick="build('a',200)">
          <img src="assets/gas.png"><span class="act-t">${n.b.a ? '✓ АЗС' : 'АЗС'}</span><span class="act-c">${n.b.a ? '+5 топл/тик' : '200 MDL'}</span>
        </button>
        <button class="act-btn" ${n.b.w > 0 || S.c < 180 ? 'disabled' : ''} onclick="build('w',180)">
          <img src="assets/barricade.png"><span class="act-t">${n.b.w ? '✓ Баррикады' : 'Баррикады'}</span><span class="act-c">${n.b.w ? '+35% защита' : '180 MDL'}</span>
        </button>
      </div>`;
  }
}

window.setPct = v => { S.pct = v; renderUI(); };
window.setType = t => { moveOnlyType = t; renderUI(); };

window.hire = (type, costC, costA, costF) => {
  const n = N[S.sel];
  if (n.o !== S.fac || S.c < costC || S.a < costA || S.f < costF) return;
  S.c -= costC; S.a -= costA; S.f -= costF;
  if (type === 'i') n.u.i += 2;
  if (type === 'h') n.u.h += 2;
  if (type === 'v') n.u.v += 1;
  logMsg(`Пополнение в районе ${n.n}`);
  refreshMap();
  renderUI();
};

window.build = (type, cost) => {
  const n = N[S.sel];
  if (n.o !== S.fac || n.b[type] > 0 || S.c < cost) return;
  S.c -= cost;
  n.b[type] = 1;
  logMsg(`Построено в районе ${n.n}!`);
  checkQuests();
  refreshMap();
  renderUI();
};
// 9. Экономика, умный ИИ и миссии
function tickEconomy() {
  N.forEach(n => {
    if (n.o === 'neutral') return;
    const b = n.o === S.fac ? S : S.ai[n.o];
    let cAdd = n.inc + (n.b.s * 20) + (n.n === 'Центр' ? 25 : 0) + (n.n === 'Рынок' ? 10 : 0);
    if (n.o === 'player') cAdd = Math.round(cAdd * 1.1);
    b.c += cAdd;
    b.a += 2 + (n.r === 'a' ? 4 : 0) + (n.n === 'Рынок' ? 6 : 0) + (n.o === 'torchi' ? 3 : 0);
    b.f += 2 + (n.r === 'f' ? 4 : 0) + (n.b.a * 5) + (n.n === 'Вокзал' ? 6 : 0);
  });
  renderUI();
}

let aiIdx = 0;
function tickAI() {
  if (!S.ok) return;
  const facs = Object.keys(S.ai).filter(k => k !== S.fac);
  const fk = facs[aiIdx % facs.length]; aiIdx++;
  const mine = N.filter(x => x.o === fk);
  if (!mine.length) return;
  const b = S.ai[fk];

  const frontNode = mine.find(x => x.l.some(i => N[i].o !== fk)) || mine[0];
  if (b.c >= 260 && !frontNode.b.s) { b.c -= 260; frontNode.b.s = 1; refreshMap(); }
  else if (b.c >= 180 && !frontNode.b.w) { b.c -= 180; frontNode.b.w = 1; refreshMap(); }
  else if (b.c >= 130 && b.a >= 15 && b.f >= 10) { b.c -= 130; b.a -= 15; b.f -= 10; frontNode.u.v += 1; refreshMap(); }
  else if (b.c >= 70 && b.a >= 10) { b.c -= 70; b.a -= 10; frontNode.u.h += 2; refreshMap(); }

  const atk = mine.filter(x => tot(x.u) >= 9).sort((a, b) => pwr(b.u) - pwr(a.u))[0];
  if (atk) {
    const targets = atk.l.map(i => N[i]).filter(x => x.o !== fk)
      .sort((a, b) => (pwr(a.u) * (a.b.w ? 1.35 : 1)) - (pwr(b.u) * (b.b.w ? 1.35 : 1)));
    const tgt = targets[0];
    if (tgt && pwr(atk.u) * 0.75 > pwr(tgt.u) * (tgt.b.w ? 1.35 : 1)) {
      if (tgt.o === S.fac) logMsg(`⚠️ ${F[fk].n} наступают на ${tgt.n}!`);
      launchMarch(atk.id, tgt.id, 75);
    }
  }
}

function checkQuests() {
  const mineCount = N.filter(x => x.o === S.fac).length;
  const hasBld = N.some(x => x.o === S.fac && (x.b.s || x.b.a || x.b.w));
  const qt = document.getElementById('quest-text');

  if (S.questStep === 0 && (mineCount >= 2 || hasBld)) {
    S.questStep = 1; S.c += 150;
    logMsg('★ Задача выполнена! Награда: +150 MDL');
    qt.textContent = 'Захватите стратегический узел: Вокзал, Рынок или Центр (+200 MDL).';
  } else if (S.questStep === 1 && N.some(x => x.o === S.fac && (x.n === 'Центр' || x.n === 'Рынок' || x.n === 'Вокзал'))) {
    S.questStep = 2; S.c += 200; S.a += 25;
    logMsg('★ Узел захвачен! Награда: +200 MDL и +25 патр.');
    qt.textContent = 'Установите полный контроль над Кишинёвом (12/12 секторов).';
  }
}

function checkWin() {
  const mine = N.filter(x => x.o === S.fac).length;
  if (mine === N.length) {
    S.ok = false;
    document.getElementById('m-win').classList.remove('hide');
  } else if (mine === 0) {
    S.ok = false;
    document.getElementById('win-t').textContent = 'ПОРАЖЕНИЕ';
    document.getElementById('win-d').textContent = 'Ваша группировка выбита из города.';
    document.getElementById('m-win').classList.remove('hide');
  }
}

function logMsg(txt) {
  const el = document.getElementById('log-box');
  if (el) el.textContent = txt;
}

// 10. Управление камерой и запуск
let cam = { x: 0, y: 0, s: 1 };
function applyCam() {
  const w = document.getElementById('world');
  if (w) w.style.transform = `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`;
}
function resetCam() {
  const vw = window.innerWidth, vh = window.innerHeight;
  cam.s = Math.min(vw / 900, (vh - 180) / 750) * 1.15;
  cam.x = (vw - 900 * cam.s) / 2;
  cam.y = (vh - 750 * cam.s) / 2 - 20;
  applyCam();
}

function initCam() {
  const vp = document.getElementById('viewport');
  let drag = false, sx = 0, sy = 0, pinchD = 0;

  vp.addEventListener('pointerdown', e => {
    if (e.target.closest('button,.modal,#bottom-panel')) return;
    drag = true; sx = e.clientX - cam.x; sy = e.clientY - cam.y;
  });
  window.addEventListener('pointermove', e => {
    if (!drag) return;
    cam.x = e.clientX - sx; cam.y = e.clientY - sy;
    applyCam();
  });
  window.addEventListener('pointerup', () => { drag = false; });

  vp.addEventListener('touchmove', e => {
    if (e.touches.length === 2) {
      drag = false;
      const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      if (pinchD > 0) {
        cam.s = Math.max(0.32, Math.min(2.2, cam.s * (d / pinchD)));
        applyCam();
      }
      pinchD = d;
    }
  }, { passive: true });
  vp.addEventListener('touchend', () => { pinchD = 0; });

  document.getElementById('z-in').onclick = () => { cam.s = Math.min(2.2, cam.s * 1.2); applyCam(); };
  document.getElementById('z-out').onclick = () => { cam.s = Math.max(0.32, cam.s / 1.2); applyCam(); };
  document.getElementById('z-rst').onclick = resetCam;
}

function startGame(facKey) {
  S.fac = facKey;
  S.ok = true;
  Object.entries(F).forEach(([k, v]) => {
    if (v.start >= 0) {
      N[v.start].o = k;
      N[v.start].u = { i: 6, h: 2, v: 1 };
    }
  });
  S.sel = F[facKey].start;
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
    t.addEventListener('click', () => { S.tab = t.dataset.tab; renderUI(); });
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

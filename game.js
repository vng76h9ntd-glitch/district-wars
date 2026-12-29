// === DISTRICT WARS 2.0: ОСАДА И КОНТРОЛЬ ===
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

// 2. 16 секторов: 12 городских + 4 стратегических пригорода (Кодру, Ватра, Крикова, Сынжера)
// u: { i: шпана, h: штурм, v: тачки, t: БТР }, b: { s: Цех, a: АЗС, w: Баррикады/Радар }
const N = [
  { id: 0,  n: 'Ботаника',     x: 655, y: 515, r: 'c', inc: 40, o: 'neutral', l: new Array(1, 8, 9, 15),      u: { i: 5, h: 2, v: 1, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '565,445 735,445 775,565 695,620 555,585' },
  { id: 1,  n: 'Вокзал',       x: 545, y: 405, r: 'f', inc: 25, o: 'neutral', l: new Array(0, 2, 4, 8),       u: { i: 4, h: 1, v: 0, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '485,355 615,345 645,440 565,450 485,435' },
  { id: 2,  n: 'Чеканы',       x: 715, y: 270, r: 'a', inc: 30, o: 'neutral', l: new Array(1, 3, 14),         u: { i: 5, h: 2, v: 1, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '615,175 815,190 835,355 635,350 605,260' },
  { id: 3,  n: 'Рышкановка',   x: 525, y: 225, r: 'c', inc: 35, o: 'neutral', l: new Array(2, 4, 10, 11),     u: { i: 5, h: 2, v: 1, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '435,145 615,160 605,280 490,310 425,245' },
  { id: 4,  n: 'Центр',        x: 430, y: 365, r: 'c', inc: 45, o: 'neutral', l: new Array(1, 3, 5, 7, 8),  u: { i: 6, h: 2, v: 1, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '360,305 490,310 490,435 370,435 350,365' },
  { id: 5,  n: 'Буюканы',      x: 255, y: 285, r: 'a', inc: 35, o: 'neutral', l: new Array(4, 6, 7, 11, 13),  u: { i: 5, h: 2, v: 1, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '145,215 355,215 360,355 225,375 135,310' },
  { id: 6,  n: 'Дурлешты',     x: 185, y: 425, r: 'f', inc: 25, o: 'neutral', l: new Array(5, 7, 12, 13),     u: { i: 3, h: 1, v: 0, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '115,365 245,375 260,485 130,495 105,430' },
  { id: 7,  n: 'Телецентр',    x: 335, y: 495, r: 'f', inc: 30, o: 'neutral', l: new Array(4, 5, 6, 8, 12),   u: { i: 5, h: 2, v: 1, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '255,425 415,435 420,560 265,570 245,495' },
  { id: 8,  n: 'Рынок',        x: 490, y: 500, r: 'a', inc: 30, o: 'neutral', l: new Array(0, 1, 4, 7),       u: { i: 4, h: 2, v: 0, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '415,440 565,450 555,575 420,560' },
  { id: 9,  n: 'Аэропорт',     x: 745, y: 635, r: 'f', inc: 35, o: 'neutral', l: new Array(0, 15),            u: { i: 4, h: 2, v: 1, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '695,585 815,580 825,685 680,690' },
  { id: 10, n: 'Старая Почта', x: 535, y: 115, r: 'f', inc: 25, o: 'neutral', l: new Array(3, 11, 14),        u: { i: 3, h: 1, v: 0, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '445,70 645,75 655,160 440,145' },
  { id: 11, n: 'Скулянка',     x: 325, y: 160, r: 'c', inc: 25, o: 'neutral', l: new Array(3, 5, 10, 13),     u: { i: 3, h: 1, v: 0, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '225,105 435,120 425,220 220,205' },
  // 4 Пригорода Кишинёва
  { id: 12, n: 'Кодру',        x: 215, y: 615, r: 'f', inc: 25, o: 'neutral', l: new Array(6, 7),           u: { i: 4, h: 1, v: 0, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '115,505 265,570 315,675 135,680 95,595' },
  { id: 13, n: 'Ватра',        x: 105, y: 215, r: 'f', inc: 25, o: 'neutral', l: new Array(5, 6, 11),       u: { i: 3, h: 1, v: 1, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '35,140 220,130 220,210 135,310 40,295' },
  { id: 14, n: 'Крикова',      x: 735, y: 105, r: 'a', inc: 30, o: 'neutral', l: new Array(2, 10),          u: { i: 4, h: 2, v: 0, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '645,45 845,50 855,185 655,165' },
  { id: 15, n: 'Сынжера',      x: 835, y: 505, r: 'c', inc: 30, o: 'neutral', l: new Array(0, 9),           u: { i: 3, h: 1, v: 1, t: 0 }, b: { s: 0, a: 0, w: 0 }, p: '745,425 875,430 880,585 775,565' }
];

// 3. Состояние кампании 2.0
const S = {
  ok: false, fac: 'player', sel: 0, tab: 'move', pct: 50,
  c: 480, a: 70, f: 50, ecoSec: 20, tickCount: 0, isNight: false, questStep: 0,
  m: [],
  pacts: {},   // { sport: 3 } — оставшиеся тики пакта о ненападении
  marketRate: 1.0, // плавающий курс Чёрного рынка
  ai: { sport: { c: 340, a: 55, f: 40 }, shpana: { c: 340, a: 55, f: 40 }, alko: { c: 340, a: 55, f: 40 }, torchi: { c: 340, a: 55, f: 40 } }
};

const tot = u => (u.i || 0) + (u.h || 0) + (u.v || 0) + (u.t || 0);
const pwr = u => (u.i || 0) * 1.0 + (u.h || 0) * 2.2 + (u.v || 0) * 4.8 + (u.t || 0) * 9.5;

// Проверка видимости сектора (Туман войны + Радар/Баррикады на 2 шага)
function isSectorVisible(id) {
  const n = N[id];
  if (n.o === S.fac) return true;
  if (n.l.some(i => N[i].o === S.fac)) return true;
  // Радар (постройка Баррикады/Вышка w > 0) открывает обзор на 2 сектора вокруг
  return N.some(rad => rad.o === S.fac && rad.b.w > 0 && rad.l.some(mid => N[mid].l.includes(id)));
}

// 4. Генерация SVG-карты
function drawMap() {
  const svg = document.getElementById('map-svg');
  const clips = N.map(n => `<clipPath id="cp-${n.id}"><polygon points="${n.p}"/></clipPath>`).join('');

  const polys = N.map(n => `
    <polygon class="provf" data-id="${n.id}" points="${n.p}" fill="${F[n.o].fill}" fill-opacity="0.16"/>
    <g clip-path="url(#cp-${n.id})" pointer-events="none">
      <polygon class="glow-w" data-id="${n.id}" points="${n.p}" fill="none" stroke="${F[n.o].c}" stroke-width="24" stroke-opacity="0.38" stroke-linejoin="round"/>
      <polygon class="glow-m" data-id="${n.id}" points="${n.p}" fill="none" stroke="${F[n.o].c}" stroke-width="8" stroke-opacity="0.72" stroke-linejoin="round"/>
      <polygon points="${n.p}" fill="none" stroke="rgba(245,242,230,0.85)" stroke-width="1.8" stroke-linejoin="round"/>
    </g>`).join('');

  const drawn = new Set();
  let roads = '';
  N.forEach(a => a.l.forEach(bi => {
    const key = a.id < bi ? `${a.id}-${bi}` : `${bi}-${a.id}`;
    if (drawn.has(key)) return;
    drawn.add(key);
    const b = N[bi];
    roads += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="rgba(20,24,20,0.65)" stroke-width="3.8" stroke-linecap="round"/>
              <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="rgba(235,230,210,0.52)" stroke-width="1.4" stroke-dasharray="4 3" stroke-linecap="round"/>`;
  }));

  const specialNames = new Set(['Центр', 'Рынок', 'Вокзал', 'Кодру', 'Ватра', 'Крикова', 'Сынжера']);
  const hubs = N.map(n => {
    const resIcon = n.r === 'c' ? 'cash' : n.r === 'a' ? 'ammo' : 'fuel';
    const star = specialNames.has(n.n) ? '★ ' : '';
    return `
      <g pointer-events="none">
        <ellipse cx="${n.x - 34}" cy="${n.y + 4}" rx="9" ry="4.5" fill="rgba(0,0,0,0.45)"/>
        <image href="assets/${resIcon}.png" x="${n.x - 46}" y="${n.y - 13}" width="24" height="24"/>
        <circle cx="${n.x}" cy="${n.y}" r="5" fill="#181c19" stroke="#f3f0e6" stroke-width="1.8"/>
        <text x="${n.x}" y="${n.y + 19}" class="prov-lbl">${star}${n.n.toUpperCase()}</text>
        <text x="${n.x}" y="${n.y + 29}" class="prov-sub">+${n.inc} MDL</text>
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
    let tx = 0, ty = 0;
    el.addEventListener('pointerdown', e => { tx = e.clientX; ty = e.clientY; });
    el.addEventListener('pointerup', e => {
      if (Math.hypot(e.clientX - tx, e.clientY - ty) < 8) {
        onProvClick(+el.dataset.id);
      }
    });
  });
}
// 5. Обновление визуала карты, построек, Тумана войны (?) и разделённых юнитов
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

  const bldEl = document.getElementById('g-bld');
  if (bldEl) {
    bldEl.innerHTML = N.map(n => {
      let out = '';
      if (n.o !== 'neutral' && F[n.o].start === n.id) {
        out += `<image href="assets/city.png" x="${n.x - 21}" y="${n.y - 34}" width="42" height="42"/>`;
      }
      if (n.b.s > 0) out += `<image href="assets/workshop.png" x="${n.x + 15}" y="${n.y - 23}" width="36" height="36"/>`;
      if (n.b.a > 0) out += `<image href="assets/gas.png" x="${n.x - 19}" y="${n.y + 9}" width="34" height="34"/>`;
      if (n.b.w > 0) out += `<image href="assets/barricade.png" x="${n.x + 17}" y="${n.y + 7}" width="34" height="34"/>`;
      return out;
    }).join('');
  }

  const svgInf = `<svg width="13" height="9" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1 1L13 9M13 1L1 9" stroke="currentColor" stroke-width="1.2"/></svg>`;
  const svgAsl = `<svg width="13" height="9" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1 1L13 9M13 1L1 9M7 1V9" stroke="currentColor" stroke-width="1.2"/></svg>`;
  const svgVeh = `<svg width="13" height="9" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><ellipse cx="7" cy="5" rx="4" ry="2.2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`;
  const svgApc = `<svg width="13" height="9" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><ellipse cx="7" cy="5" rx="4.5" ry="2.4" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.3"/></svg>`;
  const st = c => c >= 20 ? 'border-color:#ffd166;transform:scale(1.14)' : (c >= 10 ? 'transform:scale(1.06)' : '');

  const uLayer = document.getElementById('units-layer');
  uLayer.innerHTML = N.map(n => {
    if (tot(n.u) <= 0) return '';
    if (!isSectorVisible(n.id)) {
      return `<div class="sup-stack" style="left:${n.x}px;top:${n.y - 12}px"><div class="fog-tag">?</div></div>`;
    }

    const isEnemy = n.o !== S.fac;
    const tagCls = isEnemy ? 'sup-tag enemy' : 'sup-tag';
    const dotCol = F[n.o].c;

    let figs = '';
    if (n.u.i > 0) figs += `<div class="sup-unit"><img class="sup-sprite" src="assets/sold.png"><span class="${tagCls}" style="${st(n.u.i)}"><i class="dot" style="background:${dotCol}"></i>${svgInf}${n.u.i}</span></div>`;
    if (n.u.h > 0) figs += `<div class="sup-unit"><img class="sup-sprite" src="assets/assault.png"><span class="${tagCls}" style="${st(n.u.h)}"><i class="dot" style="background:${dotCol}"></i>${svgAsl}${n.u.h}</span></div>`;
    if (n.u.v > 0) figs += `<div class="sup-unit veh"><img class="sup-sprite" src="assets/truck.png"><span class="${tagCls}" style="${st(n.u.v)}"><i class="dot" style="background:${dotCol}"></i>${svgVeh}${n.u.v}</span></div>`;
    if (n.u.t > 0) figs += `<div class="sup-unit veh"><img class="sup-sprite" src="assets/apc.png"><span class="${tagCls}" style="${st(n.u.t)}"><i class="dot" style="background:${dotCol}"></i>${svgApc}${n.u.t}</span></div>`;

    return `<div class="sup-stack" style="left:${n.x}px;top:${n.y - 13}px"><div class="sup-row">${figs}</div></div>`;
  }).join('');
}

// 6. Запуск марша
function launchMarch(fromId, toId, pct, onlyType = null) {
  const a = N[fromId], b = N[toId];
  if (!a || !b || !a.l.includes(toId)) return;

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

  const fuelNeed = sv * 3 + st * 6;
  if (a.o === S.fac && S.f < fuelNeed) {
    logMsg(`Нужно ${fuelNeed} топлива для выезда техники!`);
    return;
  }
  if (a.o === S.fac) S.f -= fuelNeed;

  a.u.i -= si; a.u.h -= sh; a.u.v -= sv; a.u.t -= st;

  const hasVokzal = N.some(x => x.n === 'Вокзал' && x.o === a.o);
  const spd = (sv > 0 || st > 0 ? 1.3 : 1.0) * (hasVokzal ? 1.25 : 1.0);
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  const sec = Math.max(5, Math.round(dist / (22 * spd)));

  S.m.push({ o: a.o, f: fromId, t: toId, u: { i: si, h: sh, v: sv, t: st }, tt: sec, tl: sec });
  if (a.o === S.fac) {
    haptic('medium');
    logMsg(`${b.o === S.fac ? 'Переброска' : 'Штурм'}: ${a.n} → ${b.n} (${sec}с)`);
    renderUI();
  }
  refreshMap();
}

// 7. Отрисовка маршей на 60 FPS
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

    if (!isSectorVisible(m.f) && !isSectorVisible(m.t)) continue;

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
      <div class="sup-stack" style="left:${cx}px;top:${cy}px">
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

// 8. Бой с учётом Ночного режима, БТР, катакомб Крикова и лесов Кодру
function resolveArrival(m) {
  const dest = N[m.t];
  if (dest.o === m.o) {
    dest.u.i += m.u.i; dest.u.h += m.u.h; dest.u.v += m.u.v; dest.u.t += m.u.t;
    refreshMap();
    return;
  }

  const nightBonus = S.isNight ? (1 + (m.u.h * 0.4) / Math.max(1, tot(m.u))) : 1.0;
  let atkPwr = pwr(m.u) * (m.o === 'sport' ? 1.2 : 1.0) * nightBonus;

  const barEff = Math.max(1.0, 1.35 - m.u.t * 0.12);
  const kodruBonus = dest.l.some(i => N[i].n === 'Кодру' && N[i].o === dest.o) ? 1.2 : 1.0;
  let defMult = (dest.b.w > 0 ? barEff : 1.0) * (dest.o === 'alko' ? 1.15 : 1.0) * kodruBonus;
  let defPwr = pwr(dest.u) * defMult;

  if (isSectorVisible(dest.id)) {
    spawnBattleFX(dest.x, dest.y, `💥 ${Math.round(atkPwr)} vs ${Math.round(defPwr)}`);
  }

  if (atkPwr > defPwr) {
    if (dest.n === 'Крикова' && !dest._cricovaUsed && tot(dest.u) > 0) {
      dest._cricovaUsed = true;
      dest.u = { i: 2, h: 1, v: 0, t: 0 };
      if (m.o === S.fac) logMsg('🕳️ Катакомбы Крикова! Гарнизон ушёл в подземелья.');
      refreshMap();
      renderUI();
      return;
    }

    const surv = Math.max(0.18, (atkPwr - defPwr) / Math.max(1, atkPwr));
    dest.o = m.o;
    dest.u = {
      i: Math.round(m.u.i * surv),
      h: Math.round(m.u.h * surv),
      v: Math.round(m.u.v * surv),
      t: Math.round(m.u.t * surv)
    };
    if (tot(dest.u) === 0) dest.u.i = 1;
    if (dest.b.w > 0) dest.b.w = 0;

    if (m.o === S.fac) {
      haptic('heavy');
      logMsg(`🏆 Сектор ${dest.n} взят под контроль!`);
      checkQuests();
    } else if (dest.o === S.fac) {
      haptic('heavy');
      logMsg(`🚨 Потерян район ${dest.n}!`);
    }
  } else {
    const defRatio = Math.max(0.18, (defPwr - atkPwr) / Math.max(1, defPwr));
    dest.u = {
      i: Math.round(dest.u.i * defRatio),
      h: Math.round(dest.u.h * defRatio),
      v: Math.round(dest.u.v * defRatio),
      t: Math.round(dest.u.t * defRatio)
    };
    if (m.o === S.fac) logMsg(`❌ Штурм района ${dest.n} захлебнулся.`);
  }

  checkWin();
  refreshMap();
  renderUI();
}

// 9. Интерфейс 4 вкладок (Манёвр, Найм с БТР, Стройка, Штаб/Дипломатия)
let moveOnlyType = null;
window.launchMarch = launchMarch;
function onProvClick(id) {
  haptic('light');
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
  const vis = isSectorVisible(n.id);

  // Расчёт дохода по 16 секторам
  let incC = 0, incA = 0, incF = 0;
  N.forEach(x => {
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

  document.getElementById('p-name').textContent = n.n;
  const ow = document.getElementById('p-owner');
  ow.textContent = isMine ? 'Ваш сектор' : F[n.o].n;
  ow.style.background = F[n.o].fill;

  const perks = {
    'Центр': '+25 MDL', 'Рынок': '+6 патр.', 'Вокзал': '+25% скор.',
    'Кодру': '+20% защ. соседям', 'Ватра': '+8 топл.', 'Крикова': 'Катакомбы', 'Сынжера': '-20% цена тех.'
  };
  document.getElementById('p-bonus').textContent = `+${n.inc} MDL` + (perks[n.n] ? ` • ★ ${perks[n.n]}` : '');

  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('act', t.dataset.tab === S.tab));
  const box = document.getElementById('tab-content');

  // Вкладка 4: ШТАБ (Дипломатия, Пакты, Подкуп нейтралов и Чёрный рынок)
  if (S.tab === 'diplo') {
    const ammoCost = Math.round(45 * S.marketRate);
    const fuelCost = Math.round(40 * S.marketRate);
    const rivals = ['sport', 'shpana', 'alko', 'torchi'].filter(k => k !== S.fac && N.some(x => x.o === k));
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
        <span class="split-lbl">Чёрный рынок (курс x${S.marketRate.toFixed(1)}):</span>
        <div style="display:flex;gap:4px">
          <button class="diplo-btn" ${S.c < ammoCost ? 'disabled' : ''} onclick="buyRes('a',${ammoCost},15)">+15 патр (${ammoCost})</button>
          <button class="diplo-btn" ${S.c < fuelCost ? 'disabled' : ''} onclick="buyRes('f',${fuelCost},15)">+15 топл (${fuelCost})</button>
        </div>
      </div>
      ${pactHTML || '<div style="font-size:11px;color:#9aa69b;text-align:center">Все банды разбиты.</div>'}`;
    return;
  }

  // Если выбран чужой сектор
  if (!isMine) {
  const adjAlly = N.filter(x => x.o === S.fac && x.l.includes(n.id) && tot(x.u) > 0)
    .sort((a, b) => pwr(b.u) - pwr(a.u))[0];
  const bribeCost = 140 + tot(n.u) * 20;
  const garTxt = vis
    ? `🪖 ${n.u.i} | 🔫 ${n.u.h} | 🚙 ${n.u.v} | 🛡️ ${n.u.t} ${n.b.w ? '• Радар/ДОТ' : ''}`
    : '❓ Туман войны';
  box.innerHTML = `
    <div class="split-bar" style="justify-content:space-between">
      <span class="split-lbl">${garTxt}</span>
      ${n.o === 'neutral' && adjAlly
        ? `<button class="diplo-btn" ${S.c < bribeCost ? 'disabled' : ''} onclick="bribeSector(${n.id},${bribeCost})">Подкуп ${bribeCost}</button>`
        : ''}
    </div>
    ${adjAlly
      ? `<button class="act-btn" style="width:100%;background:#5c2323;border-color:#ff595e;flex-direction:row;justify-content:center;gap:6px;padding:7px" onclick="launchMarch(${adjAlly.id},${n.id},${S.pct},moveOnlyType)">
           <span class="act-t">⚔️ Атаковать из «${adjAlly.n}» (${S.pct}%)</span>
         </button>`
      : `<div style="font-size:10.5px;color:#aebaae;text-align:center">Захватите граничащий с ним сектор.</div>`}`;
  return;
}

  // Вкладка 1: МАНЁВР
  if (S.tab === 'move') {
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
      <div style="font-size:10.5px;color:#b7c2b8;text-align:center">
        Нажмите на соседний свой сектор (усиление) или вражеский (штурм).
      </div>`;
  }

  // Вкладка 2: НАЙМ (4 рода войск включая БТР)
  if (S.tab === 'hire') {
    const disc = S.fac === 'shpana' ? 0.85 : 1.0;
    const vehDisc = N.some(x => x.n === 'Сынжера' && x.o === S.fac) ? 0.8 : 1.0;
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
        <button class="act-btn" ${n.b.s > 0 || S.c < 260 ? 'disabled' : ''} onclick="build('s',260)">
          <img src="assets/workshop.png"><span class="act-t">${n.b.s ? '✓ Цех' : 'Цех'}</span><span class="act-c">${n.b.s ? '+20 MDL' : '260 MDL'}</span>
        </button>
        <button class="act-btn" ${n.b.a > 0 || S.c < 200 ? 'disabled' : ''} onclick="build('a',200)">
          <img src="assets/gas.png"><span class="act-t">${n.b.a ? '✓ АЗС' : 'АЗС'}</span><span class="act-c">${n.b.a ? '+5 топл.' : '200 MDL'}</span>
        </button>
        <button class="act-btn" ${n.b.w > 0 || S.c < 180 ? 'disabled' : ''} onclick="build('w',180)">
          <img src="assets/barricade.png"><span class="act-t">${n.b.w ? '✓ Радар+ДОТ' : 'Радар+ДОТ'}</span><span class="act-c">${n.b.w ? 'Обзор+Защ' : '180 MDL'}</span>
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
  n.u[type] += (type === 'i' || type === 'h') ? 2 : 1;
  haptic('medium');
  logMsg(`Пополнение в районе ${n.n}`);
  refreshMap();
  renderUI();
};

window.build = (type, cost) => {
  const n = N[S.sel];
  if (n.o !== S.fac || n.b[type] > 0 || S.c < cost) return;
  S.c -= cost;
  n.b[type] = 1;
  haptic('medium');
  logMsg(`Объект возведён: ${n.n}!`);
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

window.bribeSector = (id, cost) => {
  const n = N[id];
  if (!n || n.o !== 'neutral' || S.c < cost) return;
  S.c -= cost;
  n.o = S.fac;
  haptic('heavy');
  logMsg(`💰 Район ${n.n} перешёл на вашу сторону без боя!`);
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
// 10. Экономика 16 секторов, Ночной цикл и умный ИИ с учётом пактов
function tickEconomy() {
  S.tickCount++;
  // Каждые 3 тика на Кишинёв опускается Ночь (бонус штурмовикам +25%)
  S.isNight = (S.tickCount % 4 === 3);
  document.body.classList.toggle('is-night', S.isNight);
  document.getElementById('day-lbl').textContent = S.isNight ? '🌙 Ночь' : '☀️ День';
  if (S.isNight) logMsg('🌙 На город опустилась ночь! Бонус атаки штурмовиков.');

  // Уменьшаем срок действия пактов и плавно стабилизируем курс рынка
  Object.keys(S.pacts).forEach(k => {
    if (S.pacts[k] > 0) {
      S.pacts[k]--;
      if (S.pacts[k] === 0) logMsg(`⏳ Срок пакта с «${F[k].n}» истёк.`);
    }
  });
  S.marketRate = Math.max(1.0, +(S.marketRate - 0.05).toFixed(2));

  N.forEach(n => {
    if (n.o === 'neutral') return;
    const b = n.o === S.fac ? S : S.ai[n.o];
    let cAdd = n.inc + (n.b.s * 20) + (n.n === 'Центр' ? 25 : 0) + (n.n === 'Рынок' ? 10 : 0);
    if (n.o === 'player') cAdd = Math.round(cAdd * 1.1);
    b.c += cAdd;
    b.a += 2 + (n.r === 'a' ? 4 : 0) + (n.n === 'Рынок' ? 6 : 0) + (n.o === 'torchi' ? 3 : 0);
    b.f += 2 + (n.r === 'f' ? 4 : 0) + (n.b.a * 5) + (n.n === 'Вокзал' ? 6 : 0) + (n.n === 'Ватра' ? 8 : 0);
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

  // Стройка и найм БТР / техники ИИ
  const frontNode = mine.find(x => x.l.some(i => N[i].o !== fk)) || mine[0];
  if (b.c >= 260 && !frontNode.b.s) { b.c -= 260; frontNode.b.s = 1; refreshMap(); }
  else if (b.c >= 240 && b.a >= 25 && b.f >= 18) { b.c -= 240; b.a -= 25; b.f -= 18; frontNode.u.t += 1; refreshMap(); }
  else if (b.c >= 180 && !frontNode.b.w) { b.c -= 180; frontNode.b.w = 1; refreshMap(); }
  else if (b.c >= 130 && b.a >= 15 && b.f >= 10) { b.c -= 130; b.a -= 15; b.f -= 10; frontNode.u.v += 1; refreshMap(); }
  else if (b.c >= 70 && b.a >= 10) { b.c -= 70; b.a -= 10; frontNode.u.h += 2; refreshMap(); }

  // Атака ИИ с уважением пактов о ненападении
  const atk = mine.filter(x => tot(x.u) >= 9).sort((a, b) => pwr(b.u) - pwr(a.u))[0];
  if (atk) {
    const targets = atk.l.map(i => N[i])
      .filter(x => x.o !== fk && !(x.o === S.fac && S.pacts[fk] > 0))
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
    qt.textContent = 'Возьмите пригород (Кодру, Ватра, Крикова, Сынжера) или узел (+200 MDL).';
  } else if (S.questStep === 1 && N.some(x => x.o === S.fac && ['Центр', 'Рынок', 'Вокзал', 'Кодру', 'Ватра', 'Крикова', 'Сынжера'].includes(x.n))) {
    S.questStep = 2; S.c += 200; S.a += 25;
    logMsg('★ Плацдарм захвачен! Награда: +200 MDL и +25 патр.');
    qt.textContent = 'Установите контроль над всем Большим Кишинёвом (16/16 секторов).';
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
    document.getElementById('win-d').textContent = 'Ваша группировка выбита из Кишинёва.';
    document.getElementById('m-win').classList.remove('hide');
  }
}

function logMsg(txt) {
  const el = document.getElementById('log-box');
  if (el) el.textContent = txt;
}

// 11. Камера на GPU (translate3d для 60 FPS) и запуск
let cam = { x: 0, y: 0, s: 1 };
function applyCam() {
  const vw = window.innerWidth, vh = window.innerHeight;
  const minS = Math.min(vw / 1050, (vh - 180) / 900);
  cam.s = Math.max(minS, Math.min(2.0, cam.s));
  // Ограничиваем камеру, чтобы карта не улетала в пустоту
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

function initCam() {
  const vp = document.getElementById('viewport');
  let drag = false, sx = 0, sy = 0, pinchD = 0;

  // Намертво запрещаем iOS Safari и Telegram тянуть окно свайпом вниз
  document.addEventListener('touchmove', e => {
    e.preventDefault();
  }, { passive: false });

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
  }, { passive: true });

  vp.addEventListener('touchend', e => {
    if (e.touches.length < 2) {
      pinchD = 0;
      drag = false;
    }
  }, { passive: true });

  document.getElementById('z-in').onclick = () => zoomCenter(1.2);
  document.getElementById('z-out').onclick = () => { zoomCenter(1 / 1.2); };
  document.getElementById('z-rst').onclick = resetCam;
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

function startGame(facKey) {
      lockTelegramSwipe();
  haptic('medium');
  S.fac = facKey;
  S.ok = true;
  Object.entries(F).forEach(([k, v]) => {
    if (v.start >= 0) {
      N[v.start].o = k;
      N[v.start].u = { i: 6, h: 2, v: 1, t: 0 };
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

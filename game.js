// === DISTRICT WARS 5.0: МИНОМЁТЫ, МОРАЛЬ, КОНВОИ, ПОГОДА И СОХРАНЕНИЯ ===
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
const MORTAR_SVG = `<svg viewBox="0 0 64 64" width="32" height="32" style="display:block"><ellipse cx="32" cy="52" rx="22" ry="7" fill="rgba(0,0,0,0.45)"/><rect x="8" y="42" width="16" height="9" rx="3" fill="#8c7a5b" stroke="#26221a" stroke-width="2"/><rect x="13" y="36" width="15" height="8" rx="3" fill="#9e8b69" stroke="#26221a" stroke-width="2"/><rect x="42" y="43" width="14" height="9" rx="1.5" fill="#4f5d3e" stroke="#1e2418" stroke-width="2"/><ellipse cx="26" cy="50" rx="8" ry="3.5" fill="#3a403d" stroke="#181b19" stroke-width="2"/><line x1="36" y1="30" x2="31" y2="49" stroke="#5c6661" stroke-width="3" stroke-linecap="round"/><line x1="36" y1="30" x2="43" y2="49" stroke="#464f4a" stroke-width="3" stroke-linecap="round"/><line x1="26" y1="49" x2="46" y2="17" stroke="#7a8780" stroke-width="7" stroke-linecap="round"/><ellipse cx="46" cy="17" rx="4" ry="2.5" transform="rotate(-52 46 17)" fill="#181a19" stroke="#9eb0a7" stroke-width="1.5"/></svg>`;
let soundOn = true;
let audioCtx = null;

window.addEventListener('pointerdown', () => {
  if (soundOn) ensureAudio();
}, { passive: true });

function ensureAudio() {
  if (!soundOn) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}
const SFX = {
  click() {
    const ctx = ensureAudio(); if (!ctx) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(520, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(280, ctx.currentTime + 0.045);
    g.gain.setValueAtTime(0.08, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.05);
  },
  march() {
    const ctx = ensureAudio(); if (!ctx) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(440, ctx.currentTime);
    o.frequency.setValueAtTime(660, ctx.currentTime + 0.05);
    g.gain.setValueAtTime(0.09, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.13);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.14);
  },
  mortar() {
    const ctx = ensureAudio(); if (!ctx) return;
    const now = ctx.currentTime;
    const w = ctx.createOscillator(), wg = ctx.createGain();
    w.type = 'sine'; w.frequency.setValueAtTime(950, now);
    w.frequency.exponentialRampToValueAtTime(240, now + 0.35);
    wg.gain.setValueAtTime(0.06, now);
    wg.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    w.connect(wg); wg.connect(ctx.destination);
    w.start(now); w.stop(now + 0.37);

    const b = ctx.createOscillator(), bg = ctx.createGain();
    b.type = 'sawtooth'; b.frequency.setValueAtTime(115, now + 0.32);
    b.frequency.exponentialRampToValueAtTime(28, now + 0.85);
    bg.gain.setValueAtTime(0.22, now + 0.32);
    bg.gain.exponentialRampToValueAtTime(0.001, now + 0.86);
    b.connect(bg); bg.connect(ctx.destination);
    b.start(now + 0.32); b.stop(now + 0.87);
  },
  clash() {
    const ctx = ensureAudio(); if (!ctx) return;
    const now = ctx.currentTime;
    for (let k = 0; k < 3; k++) {
      const t = now + k * 0.07;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'square'; o.frequency.setValueAtTime(190 - k * 25, t);
      o.frequency.exponentialRampToValueAtTime(45, t + 0.06);
      g.gain.setValueAtTime(0.11, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.07);
    }
  },
  capture() {
    const ctx = ensureAudio(); if (!ctx) return;
    const notes = new Array(523, 659, 784);
    notes.forEach((f, idx) => {
      const t = ctx.currentTime + idx * 0.08;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.1, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.23);
    });
  }
};

function triggerBlastVFX(x, y, doShake = true) {
  const mLayer = document.getElementById('g-mortar');
  if (mLayer) {
    const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    ring.setAttribute('cx', x);
    ring.setAttribute('cy', y);
    ring.setAttribute('r', '4');
    ring.setAttribute('class', 'blast-wave');
    mLayer.appendChild(ring);
    setTimeout(() => ring.remove(), 700);
  }
  if (doShake) {
    const vp = document.getElementById('viewport');
    if (vp) {
      vp.classList.remove('shake');
      void vp.offsetWidth;
      vp.classList.add('shake');
    }
  }
}
// 1. Матовая пастельная палитра фракций (Supremacy 1914)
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

function scaleProvincesOnce() {
  if (P._scaled) return;
  P._scaled = true;
  P.forEach(p => {
    p.x = Math.round(p.x * 2.67);
    p.y = Math.round(p.y * 2.67);
    p.p = p.p.split(' ').map(pair => {
      const [px, py] = pair.split(',').map(Number);
      return `${Math.round(px * 2.67)},${Math.round(py * 2.67)}`;
    }).join(' ');
  });
}

// 3. Граф дорожной сети и поиск маршрутов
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

    const jA = { id: RN.length, pid: a.id, kind: 'junc', x: Math.round(a.x + (b.x - a.x) * 0.33), y: Math.round(a.y + (b.y - a.y) * 0.33), l: new Array() };
    RN.push(jA);
    const jB = { id: RN.length, pid: b.id, kind: 'junc', x: Math.round(a.x + (b.x - a.x) * 0.67), y: Math.round(a.y + (b.y - a.y) * 0.67), l: new Array() };
    RN.push(jB);

    const link = (u, v) => {
      if (!RN[u].l.includes(v)) RN[u].l.push(v);
      if (!RN[v].l.includes(u)) RN[v].l.push(u);
    };
    link(a.id, jA.id);
    link(jA.id, jB.id);
    link(jB.id, b.id);
  }));

  P.forEach(p => {
    const localJuncs = RN.filter(n => n.pid === p.id && n.kind === 'junc');
    for (let i = 0; i < localJuncs.length; i++) {
      for (let j = i + 1; j < localJuncs.length; j++) {
        const d = Math.hypot(localJuncs[i].x - localJuncs[j].x, localJuncs[i].y - localJuncs[j].y);
        if (d < 345) {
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
  let best = { x, y, a: 0, b: 0, pid: 0, dist: 999999 };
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
// 4. Состояние кампании 5.0 (Миномёты, Мораль, Ветеранство, Конвои, Погода и Автосохранение)
const SAVE_KEY = 'dw_chisinau_save_v7';
let nextSquadId = 1;

const S = {
  ok: false, fac: 'player',
  selProv: 0,
  selSquadId: -1,
  splitCount: 0,
  tab: 'move',
  c: 520, a: 85, f: 65,
  ecoSec: 20, tickCount: 0,
  weather: 'clear', // 'clear' | 'rain' | 'fog' | 'night'
  questStep: 0,
  squads: [],       // { id, o, pid, nodeId, x, y, path:[], u:{i,h,v,t,m}, morale:100, vet:0 }
  convoy: null,     // { x, y, pid, path:[], reward:{c,a,f} }
  pacts: {},
  marketRate: 1.0,
    officers: { brigadir: false, mechanic: false, spotter: false },
  doctrines: { war: 0, log: 0, econ: 0 },
  ai: { sport: { c: 360, a: 60, f: 45 }, shpana: { c: 360, a: 60, f: 45 }, alko: { c: 360, a: 60, f: 45 }, torchi: { c: 360, a: 60, f: 45 } }
};

const tot = u => (u.i || 0) + (u.h || 0) + (u.v || 0) + (u.t || 0) + (u.m || 0);
const pwr = (u, morale = 100, vet = 0) => {
  const base = (u.i || 0) * 1.0 + (u.h || 0) * 2.2 + (u.v || 0) * 4.8 + (u.t || 0) * 9.5 + (u.m || 0) * 1.8;
  const mMult = 0.65 + (Math.max(0, Math.min(100, morale)) / 100) * 0.45;
  const vMult = 1 + Math.min(3, vet) * 0.12;
  return base * mMult * vMult;
};

function createSquad(owner, nodeId, units, morale = 90, vet = 0) {
  const nd = RN[nodeId];
  const sq = {
    id: nextSquadId++, o: owner, pid: nd.pid, nodeId: nd.id,
    x: nd.x, y: nd.y, path: new Array(),
    u: { i: units.i || 0, h: units.h || 0, v: units.v || 0, t: units.t || 0, m: units.m || 0 },
    morale, vet
  };
  S.squads.push(sq);
  return sq;
}

function isPointVisible(x, y, pid) {
  if (P[pid] && P[pid].o === S.fac) return true;
  if (P[pid] && P[pid].l.some(i => P[i].o === S.fac)) return true;
  const sight = S.weather === 'fog' ? 250 : 380;
  if (S.squads.some(sq => sq.o === S.fac && Math.hypot(sq.x - x, sq.y - y) < sight)) return true;
  return P.some(rad => rad.o === S.fac && rad.b.w > 0 && rad.l.some(mid => P[mid].l.includes(pid)));
}

// Автосохранение и загрузка из localStorage
function saveGame() {
  if (!S.ok) return;
  try {
    const payload = {
      fac: S.fac, c: S.c, a: S.a, f: S.f,
      tickCount: S.tickCount, weather: S.weather, questStep: S.questStep,
      marketRate: S.marketRate, pacts: S.pacts, ai: S.ai, nextSquadId,
      provs: P.map(p => ({ id: p.id, o: p.o, b: p.b, _cricovaUsed: !!p._cricovaUsed })),
      squads: S.squads, convoy: S.convoy
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  } catch (e) {}
}

function loadSavedGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (!data || !data.fac || !Array.isArray(data.provs)) return false;

    lockTelegramSwipe();
    scaleProvincesOnce();
    buildRoadGraph();

    S.fac = data.fac;
    S.c = data.c; S.a = data.a; S.f = data.f;
    S.tickCount = data.tickCount || 0;
    S.weather = data.weather || 'clear';
    S.questStep = data.questStep || 0;
    S.marketRate = data.marketRate || 1.0;
    S.pacts = data.pacts || {};
    if (data.ai) S.ai = data.ai;
    nextSquadId = data.nextSquadId || 50;

    data.provs.forEach(sp => {
      if (P[sp.id]) {
        P[sp.id].o = sp.o;
        P[sp.id].b = sp.b || { s: 0, a: 0, w: 0 };
        P[sp.id]._cricovaUsed = !!sp._cricovaUsed;
      }
    });

    S.squads = data.squads || [];
    S.convoy = data.convoy || null;
    S.ok = true;
    S.selProv = P.find(x => x.o === S.fac)?.id ?? 0;
    S.selSquadId = -1;

    applyWeatherVisuals();
    document.getElementById('m-start').classList.add('hide');
    drawMap();
    refreshMap();
    renderUI();
    resetCam();
    logMsg('💾 Кампания восстановлена с последнего сохранения.');
    return true;
  } catch (e) {
    return false;
  }
}

function applyWeatherVisuals() {
  document.body.classList.toggle('is-night', S.weather === 'night');
  document.body.classList.toggle('w-rain', S.weather === 'rain');
  document.body.classList.toggle('w-fog', S.weather === 'fog');
  const mapLbl = { clear: '☀️ Ясно', rain: '🌧️ Дождь', fog: '🌫️ Туман', night: '🌙 Ночь' };
  const el = document.getElementById('day-lbl');
  if (el) el.textContent = mapLbl[S.weather] || '☀️ Ясно';
}

// 5. Отрисовка SVG-карты Кишинёва в штабном стиле Supremacy 1914
function drawMap() {
  const svg = document.getElementById('map-svg');
  const clips = P.map(p => `<clipPath id="cp-${p.id}"><polygon points="${p.p}"/></clipPath>`).join('');

  const polys = P.map(p => `
    <polygon class="provf" data-pid="${p.id}" points="${p.p}" fill="${F[p.o].fill}" fill-opacity="0.26" stroke="#3D423A" stroke-width="1" stroke-linejoin="round"/>
    <g clip-path="url(#cp-${p.id})" pointer-events="none">
      <polygon class="glow-w" data-pid="${p.id}" points="${p.p}" fill="none" stroke="#2B3028" stroke-width="7" stroke-opacity="0.45" stroke-linejoin="round"/>
      <polygon class="glow-m" data-pid="${p.id}" points="${p.p}" fill="none" stroke="#E6E2D3" stroke-width="2.2" stroke-opacity="0.9" stroke-linejoin="round"/>
    </g>`).join('');

    const waterSvg = `
    <g pointer-events="none">
      <path d="M 240,525 Q 605,630 905,800 T 1615,1130 T 2215,1340" fill="none" stroke="#3A4A54" stroke-width="11" stroke-linecap="round" opacity="0.92"/>
      <path d="M 240,525 Q 605,630 905,800 T 1615,1130 T 2215,1340" class="river-current"/>
      <ellipse cx="1715" cy="1410" rx="36" ry="18" transform="rotate(-18 1715 1410)" fill="#3A4A54" stroke="#2B363D" stroke-width="1.4"/>
      <ellipse cx="1005" cy="1055" rx="44" ry="24" transform="rotate(14 1005 1055)" fill="#3A4A54" stroke="#2B363D" stroke-width="1.4"/>
      <ellipse cx="260" cy="540" rx="54" ry="26" transform="rotate(-22 260 540)" fill="#3A4A54" stroke="#2B363D" stroke-width="1.4"/>
      <ellipse cx="1405" cy="560" rx="30" ry="16" fill="#3A4A54" stroke="#2B363D" stroke-width="1.4"/>
    </g>`;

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
    return `<circle class="r-junc" data-nid="${nd.id}" cx="${nd.x}" cy="${nd.y}" r="3.6" fill="#E6E2D3" stroke="#3D423A" stroke-width="1.2"/>`;
  }).join('');

  const angles = { 0: -14, 1: -8, 2: 16, 3: -12, 4: -5, 5: 10, 6: -15, 7: 8, 8: -10, 9: 12, 10: -6, 11: 9, 12: -16, 13: 14, 14: -10, 15: 15 };
  const specialNames = new Set(['Центр', 'Рынок', 'Вокзал', 'Кодру', 'Ватра', 'Крикова', 'Сынжера']);

  const hubs = P.map(p => {
    const resIcon = p.r === 'c' ? 'cash' : p.r === 'a' ? 'ammo' : 'fuel';
    const star = specialNames.has(p.n) ? '★ ' : '';
        const spacedTitle = p.n.toUpperCase().split('').join(' ');
    const ang = angles[p.id] || 0;
    const fSize = p.n.length >= 9 ? 17 : 21;
    const boxW = Math.max(92, p.n.length * 10.5 + 28);

    return `
      <g pointer-events="none">
        <text x="${p.x}" y="${p.y - 24}" style="font-size:${fSize}px;letter-spacing:6px" transform="rotate(${ang} ${p.x} ${p.y - 24})" class="prov-region-lbl">${spacedTitle}</text>
        <image href="assets/${resIcon}.png" x="${p.x - boxW / 2 - 26}" y="${p.y + 11}" width="22" height="22"/>
        <circle cx="${p.x}" cy="${p.y}" r="5.5" fill="#191C18" stroke="#E6E2D3" stroke-width="2"/>
        <rect x="${p.x - boxW / 2}" y="${p.y + 13}" width="${boxW}" height="18" class="prov-city-box"/>
        <text x="${p.x}" y="${p.y + 25}" class="prov-lbl" style="font-size:10.5px">${star}${p.n.toUpperCase()}</text>
        <text x="${p.x}" y="${p.y + 40}" class="prov-sub" style="font-size:9px">+${p.inc} MDL</text>
      </g>`;
  }).join('');

  svg.innerHTML = `
    <defs>
      <marker id="atk-arrow" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.5 6 z" fill="#8F2D28" stroke="#E6E2D3" stroke-width="0.8"/>
      </marker>
      <marker id="mov-arrow" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.5 6 z" fill="#4A5442" stroke="#E6E2D3" stroke-width="0.8"/>
      </marker>
      ${clips}
    </defs>
    <image href="assets/map-bg.jpg" x="0" y="0" width="2400" height="2000" opacity="0.88" preserveAspectRatio="xMidYMid slice"/>
    ${polys}
    ${waterSvg}
    <g id="g-roads">${roads}</g>
    <g id="g-juncs">${juncsSvg}</g>
    <g id="g-bld" pointer-events="none"></g>
    ${hubs}
    <g id="g-fx" pointer-events="none"></g>
    <g id="g-mortar" pointer-events="none"></g>
        <image href="assets/desk-frame.png" x="-295" y="-250" width="2990" height="2500" preserveAspectRatio="none" pointer-events="none"/>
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
// 6. Отрисовка карты, построек, отрядов со шкалой морали и конвоев снабжения
function refreshMap() {
  document.querySelectorAll('.provf').forEach(el => {
    const pid = +el.dataset.pid, p = P[pid];
    el.setAttribute('fill', F[p.o].fill);
    el.classList.toggle('sel', pid === S.selProv);
  });

  document.querySelectorAll('.glow-w').forEach(el => el.setAttribute('stroke', '#2B3028'));
  document.querySelectorAll('.glow-m').forEach(el => el.setAttribute('stroke', '#E6E2D3'));

     const bldEl = document.getElementById('g-bld');
  if (bldEl) {
    bldEl.innerHTML = P.map(p => {
      let out = '';
      if (p.o !== 'neutral' && F[p.o].start === p.id) {
        out += `<image href="assets/city.png" x="${p.x - 32}" y="${p.y - 52}" width="64" height="64"/>`;
      }
      if (p.b.s > 0) {
        out += `<image href="assets/workshop.png" x="${p.x + 24}" y="${p.y - 36}" width="54" height="54"/>`;
        out += `<circle cx="${p.x + 54}" cy="${p.y - 32}" r="4.5" class="factory-smoke"/>`;
      }
      if (p.b.a > 0) {
        out += `<image href="assets/gas.png" x="${p.x - 30}" y="${p.y + 16}" width="50" height="50"/>`;
      }
      if (p.b.w > 0) {
        out += `<image href="assets/barricade.png" x="${p.x + 28}" y="${p.y + 12}" width="50" height="50"/>`;
        out += `<circle cx="${p.x + 53}" cy="${p.y + 18}" r="4" class="radar-beacon"/>`;
      }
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
  const svgArt = `<svg width="12" height="8" viewBox="0 0 14 10"><rect x="1" y="1" width="12" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="7" cy="5" r="2.2" fill="currentColor"/></svg>`;

  const uLayer = document.getElementById('units-layer');
  const fx = document.getElementById('g-fx');
  let linesHTML = '';

  let html = S.squads.map(sq => {
    if (tot(sq.u) <= 0) return '';
    if (!isPointVisible(sq.x, sq.y, sq.pid)) {
      return `<div class="sup-stack" style="left:${sq.x}px;top:${sq.y}px;pointer-events:none"><div class="fog-tag">?</div></div>`;
    }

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
    const vetStars = sq.vet > 0 ? '★'.repeat(Math.min(3, sq.vet)) : '';
    const mPct = Math.max(0, Math.min(100, Math.round(sq.morale ?? 100)));
    const mCol = mPct >= 70 ? '#74c69d' : (mPct >= 40 ? '#ffd166' : '#ff595e');

    let figs = '';
    if (sq.u.i > 0) figs += `<div class="sup-unit"><img class="sup-sprite" src="assets/sold.png"><span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgInf}${sq.u.i}</span></div>`;
    if (sq.u.h > 0) figs += `<div class="sup-unit"><img class="sup-sprite" src="assets/assault.png"><span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgAsl}${sq.u.h}</span></div>`;
    if (sq.u.m > 0) figs += `<div class="sup-unit">${MORTAR_SVG}<span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgArt}${sq.u.m}</span></div>`;
    if (sq.u.v > 0) figs += `<div class="sup-unit veh"><img class="sup-sprite" src="assets/truck.png"><span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgVeh}${sq.u.v}</span></div>`;
    if (sq.u.t > 0) figs += `<div class="sup-unit veh"><img class="sup-sprite" src="assets/apc.png"><span class="${tagCls}"><i class="dot" style="background:${dotCol}"></i>${svgApc}${sq.u.t}</span></div>`;

        const isMoving = Boolean(sq.path && sq.path.length > 0);
    let faceLeft = false;
    let etaSec = 0;

    if (isMoving) {
      const nextStep = sq.path[0];
      const nextPt = typeof nextStep === 'number' ? RN[nextStep] : nextStep;
      if (nextPt && nextPt.x < sq.x - 1) faceLeft = true;

      let totalDist = 0;
      let cx = sq.x, cy = sq.y;
      sq.path.forEach(st => {
        const pt = typeof st === 'number' ? RN[st] : st;
        totalDist += Math.hypot(pt.x - cx, pt.y - cy);
        cx = pt.x; cy = pt.y;
      });
      const spdPerSec = ((sq.u.v > 0 || sq.u.t > 0) ? 11.5 : 8.0) * 5;
      etaSec = Math.max(1, Math.round(totalDist / spdPerSec));
    }

    const hasVeh = (sq.u.v > 0 || sq.u.t > 0);
    const dustHTML = (isMoving && hasVeh) ? `<div class="dust-trail"></div>` : '';
    const officerBadge = sq.officer ? `<span style="color:#ffd166;font-weight:900">✪</span> ` : '';

    const badge = isMoving
      ? `<div class="march-eta">${officerBadge}${hasVeh ? '🛞' : '🥾'} ${etaSec}с ${vetStars}</div>`
      : ((vetStars || sq.officer) ? `<div class="march-eta" style="color:#ffd166">${officerBadge}${vetStars}</div>` : '');

    return `
      <div class="sup-stack ${isSel ? 'selected-unit' : ''} ${isMoving ? 'marching' : ''} ${faceLeft ? 'face-left' : ''}" data-sqid="${sq.id}" style="left:${sq.x}px;top:${sq.y}px">
        <div class="sup-row">${figs}</div>
        ${dustHTML}
        <div class="morale-bar"><div class="morale-fill" style="width:${mPct}%;background:${mCol}"></div></div>
        ${badge}
      </div>`;
  }).join('');

  // Отрисовка конвоя снабжения на трассе, если он активен
    if (S.convoy && isPointVisible(S.convoy.x, S.convoy.y, S.convoy.pid)) {
    html += `
      <div class="sup-stack convoy-stack" style="left:${S.convoy.x}px;top:${S.convoy.y}px;pointer-events:none">
        <div class="sup-unit veh"><img class="sup-sprite" src="assets/truck.png"></div>
        <div class="convoy-tag">📦 ГРУЗ</div>
      </div>`;
  }

  if (fx) fx.innerHTML = linesHTML;

  const sig = S.squads.map(s => `${s.id}:${s.o}:${s.u.i}_${s.u.h}_${s.u.m}_${s.u.v}_${s.u.t}:${s.officer || ''}:${s.vet || 0}`).join('|') + `|sel:${S.selSquadId}|conv:${S.convoy ? 1 : 0}`;
  if (uLayer._lastSig === sig) {
    S.squads.forEach(sq => {
      const el = uLayer.querySelector(`.sup-stack[data-sqid="${sq.id}"]`);
      if (!el) return;
      el.style.left = `${sq.x}px`;
      el.style.top = `${sq.y}px`;
      const mov = Boolean(sq.path && sq.path.length > 0);
      el.classList.toggle('marching', mov);
      if (mov) {
        const ns = sq.path[0];
        const np = typeof ns === 'number' ? RN[ns] : ns;
        if (np) el.classList.toggle('face-left', np.x < sq.x - 1);
      }
      const etaEl = el.querySelector('.march-eta');
      if (etaEl && mov) {
        let td = 0, cx = sq.x, cy = sq.y;
        sq.path.forEach(st => { const pt = typeof st === 'number' ? RN[st] : st; td += Math.hypot(pt.x - cx, pt.y - cy); cx = pt.x; cy = pt.y; });
        const spdSec = ((sq.u.v > 0 || sq.u.t > 0) ? 11.5 : 8.0) * 5;
        const sec = Math.max(1, Math.round(td / spdSec));
        const hv = (sq.u.v > 0 || sq.u.t > 0);
        const ob = sq.officer ? '✪ ' : '';
        const vs = sq.vet > 0 ? '★'.repeat(Math.min(3, sq.vet)) : '';
        etaEl.textContent = `${ob}${hv ? '🛞' : '🥾'} ${sec}с ${vs}`;
      }
    });
    const convEl = uLayer.querySelector('.convoy-stack');
    if (convEl && S.convoy) {
      convEl.style.left = `${S.convoy.x}px`;
      convEl.style.top = `${S.convoy.y}px`;
    }
    return;
  }

  uLayer._lastSig = sig;
  uLayer.innerHTML = html;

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

// 7. Клик по отряду, режим миномётного огня (mortarMode) и клик по трассе
let mortarMode = false;

function onSquadClick(sqId) {
  const sq = S.squads.find(x => x.id === sqId);
  if (!sq) return;

  // Если включён прицел миномётов и кликнули по врагу — открываем дистанционный огонь!
  if (mortarMode && S.selSquadId >= 0 && sq.o !== S.fac) {
    fireMortarSalvo(S.selSquadId, sq.x, sq.y, sq.pid);
    return;
  }

  if (S.selSquadId >= 0) {
    if (S.selSquadId === sqId) {
      S.selSquadId = -1;
      mortarMode = false;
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
    mortarMode = false;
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
  if (mortarMode && S.selSquadId >= 0) {
    fireMortarSalvo(S.selSquadId, mapX, mapY, pid);
    return;
  }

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
// 8. Дальний миномётный обстрел без входа в ближний бой
function fireMortarSalvo(sqId, tx, ty, tPid) {
  const sq = S.squads.find(x => x.id === sqId);
  if (!sq || (sq.u.m || 0) <= 0) {
    mortarMode = false;
    renderUI();
    return;
  }

  const dist = Math.hypot(tx - sq.x, ty - sq.y);
  if (dist > 340) {
    logMsg('⚠️ Цель вне дальности миномётов (макс. 340м). Подведите батарею ближе.');
    return;
  }

  const mLayer = document.getElementById('g-mortar');
  if (mLayer && (isPointVisible(sq.x, sq.y, sq.pid) || isPointVisible(tx, ty, tPid))) {
    const mx = (sq.x + tx) / 2;
    const my = Math.min(sq.y, ty) - Math.max(45, dist * 0.25);
    arc.setAttribute('d', `M ${sq.x} ${sq.y} Q ${mx} ${my} ${tx} ${ty}`);
    arc.setAttribute('class', 'mortar-arc');
    mLayer.appendChild(arc);
    setTimeout(() => arc.remove(), 950);
    SFX.mortar();
    setTimeout(() => triggerBlastVFX(tx, ty, true), 320);
  }

  const salvoPwr = sq.u.m * 5.2 * (1 + Math.min(3, sq.vet || 0) * 0.12);
  let hitCount = 0;

  S.squads.forEach(tgt => {
    if (tgt.o === sq.o || tot(tgt.u) <= 0) return;
    if (Math.hypot(tgt.x - tx, tgt.y - ty) <= 58) {
      hitCount++;
      const defPwr = pwr(tgt.u, tgt.morale, tgt.vet);
      const lossRatio = Math.min(0.65, salvoPwr / Math.max(4, defPwr * 1.4));
      tgt.u.i = Math.max(0, Math.round(tgt.u.i * (1 - lossRatio)));
      tgt.u.h = Math.max(0, Math.round(tgt.u.h * (1 - lossRatio)));
      tgt.u.m = Math.max(0, Math.round(tgt.u.m * (1 - lossRatio)));
      tgt.u.v = Math.max(0, Math.round(tgt.u.v * (1 - lossRatio * 0.7)));
      tgt.u.t = Math.max(0, Math.round(tgt.u.t * (1 - lossRatio * 0.4)));
      tgt.morale = Math.max(15, (tgt.morale || 100) - 18);

      if (isPointVisible(tgt.x, tgt.y, tgt.pid)) {
        spawnBattleFX(tgt.x, tgt.y, `💣 Залп! Мораль -18%`);
      }
    }
  });

  for (let i = S.squads.length - 1; i >= 0; i--) {
    if (tot(S.squads[i].u) <= 0) {
      if (S.selSquadId === S.squads[i].id) S.selSquadId = -1;
      S.squads.splice(i, 1);
    }
  }

  if (sq.o === S.fac) {
    haptic('heavy');
    mortarMode = false;
    logMsg(hitCount > 0 ? `💣 Миномётный налёт накрыл целей: ${hitCount}!` : '💣 Залп произведён по пустому квадрату.');
    saveGame();
    renderUI();
  }
  refreshMap();
}

// 9. Приказ на движение по дорожной сети с поштучным делением
function orderSquadRoadMove(sqId, goalNodeId, exactSpot = null) {
  const sq = S.squads.find(x => x.id === sqId);
  if (!sq) return;

  const targetPid = exactSpot ? exactSpot.pid : RN[goalNodeId].pid;
  const targetProv = P[targetPid];
  if (sq.o === S.fac && targetProv.o !== S.fac && S.pacts[targetProv.o] > 0) {
    logMsg(`🤝 Действует пакт с «${F[targetProv.o].n}» (${S.pacts[targetProv.o]} тик.)!`);
    return;
  }

  const curSpot = projectOnNearestRoad(sq.x, sq.y);
  const sameSegment = exactSpot && curSpot.dist < 16 &&
    ((curSpot.a === exactSpot.a && curSpot.b === exactSpot.b) || (curSpot.a === exactSpot.b && curSpot.b === exactSpot.a));

  let fullPath = new Array();
  if (sameSegment) {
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

  let mover = sq;
  const totalHere = tot(sq.u);
  const wantSend = (sq.o === S.fac && S.splitCount > 0 && S.splitCount < totalHere) ? S.splitCount : totalHere;
  const needSplit = (sq.o === S.fac && (wantSend < totalHere || moveOnlyType !== null));

  if (needSplit) {
    let si = 0, sh = 0, sv = 0, st = 0, sm = 0;
    if (moveOnlyType) {
      const avail = sq.u[moveOnlyType] || 0;
      const take = Math.min(avail, wantSend > 0 ? wantSend : avail);
      if (moveOnlyType === 'i') si = take;
      if (moveOnlyType === 'h') sh = take;
      if (moveOnlyType === 'v') sv = take;
      if (moveOnlyType === 't') st = take;
      if (moveOnlyType === 'm') sm = take;
    } else {
      let rem = wantSend;
      si = Math.min(sq.u.i, rem); rem -= si;
      sh = Math.min(sq.u.h, rem); rem -= sh;
      sm = Math.min(sq.u.m, rem); rem -= sm;
      sv = Math.min(sq.u.v, rem); rem -= sv;
      st = Math.min(sq.u.t, rem); rem -= st;
    }
    if (si + sh + sv + st + sm <= 0) return;

    if (si + sh + sv + st + sm < totalHere) {
      sq.u.i -= si; sq.u.h -= sh; sq.u.v -= sv; sq.u.t -= st; sq.u.m -= sm;
      mover = createSquad(sq.o, sq.nodeId, { i: si, h: sh, v: sv, t: st, m: sm }, sq.morale, sq.vet);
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
        SFX.march();
    logMsg(`🛣️ Маршрут задан (${tot(mover.u)} ед.).`);
    saveGame();
    renderUI();
  }
  refreshMap();
}
// 10. Движение отрядов (с учётом дождя), движение конвоев и бои с моралью
function stepSquads() {
  let moved = false;
  const hasVokzalMap = {};
  P.forEach(p => { if (p.n === 'Вокзал' && p.o !== 'neutral') hasVokzalMap[p.o] = true; });
  const rainPenalty = S.weather === 'rain' ? 0.78 : 1.0;

  for (let i = S.squads.length - 1; i >= 0; i--) {
    const sq = S.squads[i];
    if (!sq.path || sq.path.length === 0) continue;

    moved = true;
    const step = sq.path[0];
    const targetPt = typeof step === 'number' ? RN[step] : step;
    const dx = targetPt.x - sq.x, dy = targetPt.y - sq.y;
    const dist = Math.hypot(dx, dy);
    const hasVeh = (sq.u.v > 0 || sq.u.t > 0);
    const baseSpd = hasVeh ? 11.5 * rainPenalty : 8.0;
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

  // Движение конвоя снабжения по трассе и проверка перехвата
  if (S.convoy) {
    moved = true;
    if (S.convoy.path && S.convoy.path.length > 0) {
      const nextNd = RN[S.convoy.path[0]];
      const dx = nextNd.x - S.convoy.x, dy = nextNd.y - S.convoy.y;
      const d = Math.hypot(dx, dy);
      if (d <= 4.2) {
        S.convoy.x = nextNd.x; S.convoy.y = nextNd.y; S.convoy.pid = nextNd.pid;
        S.convoy.path.shift();
      } else {
        S.convoy.x += (dx / d) * 4.2;
        S.convoy.y += (dy / d) * 4.2;
      }
    } else {
      S.convoy = null;
    }

    if (S.convoy) {
      const captor = S.squads.find(sq => sq.o !== 'neutral' && tot(sq.u) > 0 && Math.hypot(sq.x - S.convoy.x, sq.y - S.convoy.y) < 30);
      if (captor) {
        const rw = S.convoy.reward;
        if (captor.o === S.fac) {
          S.c += rw.c; S.a += rw.a; S.f += rw.f;
          captor.morale = Math.min(100, (captor.morale || 90) + 15);
          haptic('heavy');
          spawnBattleFX(S.convoy.x, S.convoy.y, `📦 +${rw.c} MDL +${rw.a} патр!`);
          logMsg(`📦 Конвой перехвачен! Трофеи: +${rw.c} MDL, +${rw.a} патр., +${rw.f} топл.`);
          renderUI();
        } else if (S.ai[captor.o]) {
          S.ai[captor.o].c += rw.c; S.ai[captor.o].a += rw.a; S.ai[captor.o].f += rw.f;
        }
        S.convoy = null;
      }
    }
  }

  // Перехват и бой на дороге
  for (let i = 0; i < S.squads.length; i++) {
    const a = S.squads[i];
    if (tot(a.u) <= 0) continue;
    for (let j = i + 1; j < S.squads.length; j++) {
      const b = S.squads[j];
      if (tot(b.u) <= 0 || a.o === b.o) continue;
      if (Math.hypot(a.x - b.x, a.y - b.y) < 28) {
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
  if (node.kind === 'city' && prov.o !== sq.o) {
    const defenders = S.squads.filter(x => x.pid === prov.id && x.o !== sq.o && tot(x.u) > 0);
    if (defenders.length === 0) {
      if (prov.n === 'Крикова' && !prov._cricovaUsed && prov.o !== 'neutral') {
        prov._cricovaUsed = true;
        createSquad(prov.o, prov.id, { i: 2, h: 1, v: 0, t: 0 }, 95, 1);
        if (sq.o === S.fac) logMsg('🕳️ Катакомбы Крикова! Из подземелий вышел резерв.');
        refreshMap();
        return;
      }
      const oldOwner = prov.o;
      prov.o = sq.o;
      if (prov.b.w > 0) prov.b.w = 0;
      if (sq.o === S.fac) {
        haptic('heavy');
        SFX.capture();
        logMsg(`🏆 Городской центр «${prov.n}» захвачен!`);
        checkQuests();
      } else if (oldOwner === S.fac) {
        haptic('heavy');
        logMsg(`🚨 Противник занял «${prov.n}»!`);
      }
      checkWin();
      saveGame();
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
  const isNight = S.weather === 'night';
  const nightA = isNight ? (1 + (a.u.h * 0.4) / Math.max(1, tot(a.u))) : 1.0;
  const nightB = isNight ? (1 + (b.u.h * 0.4) / Math.max(1, tot(b.u))) : 1.0;

  let pwrA = pwr(a.u, a.morale, a.vet) * (a.o === 'sport' ? 1.2 : 1.0) * nightA;
  let pwrB = pwr(b.u, b.morale, b.vet) * (b.o === 'sport' ? 1.2 : 1.0) * nightB;

  if (prov.o === b.o) {
    const fortBonus = prov.b.w > 0 ? Math.max(1.0, 1.25 + prov.b.w * 0.1 - a.u.t * 0.1) : 1.0;
    const kodruBonus = prov.l.some(i => P[i].n === 'Кодру' && P[i].o === b.o) ? 1.2 : 1.0;
    pwrB *= fortBonus * (b.o === 'alko' ? 1.15 : 1.0) * kodruBonus;
  }

  if (isPointVisible(b.x, b.y, b.pid)) {
    spawnBattleFX(b.x, b.y, `💥 ${Math.round(pwrA)} vs ${Math.round(pwrB)}`);
        SFX.clash();
    triggerBlastVFX(b.x, b.y, false);
  }

  if (pwrA >= pwrB) {
    const surv = Math.max(0.22, (pwrA - pwrB) / Math.max(1, pwrA));
    a.u = {
      i: Math.round(a.u.i * surv), h: Math.round(a.u.h * surv),
      v: Math.round(a.u.v * surv), t: Math.round(a.u.t * surv), m: Math.round((a.u.m || 0) * surv)
    };
    if (tot(a.u) === 0) a.u.i = 1;
    a.vet = Math.min(3, (a.vet || 0) + 1);
    a.morale = Math.min(100, (a.morale || 90) + 12);
    b.u = { i: 0, h: 0, v: 0, t: 0, m: 0 };
    onSquadNodeReached(a, RN[a.nodeId]);
  } else {
    const surv = Math.max(0.22, (pwrB - pwrA) / Math.max(1, pwrB));
    b.u = {
      i: Math.round(b.u.i * surv), h: Math.round(b.u.h * surv),
      v: Math.round(b.u.v * surv), t: Math.round(b.u.t * surv), m: Math.round((b.u.m || 0) * surv)
    };
    if (tot(b.u) === 0) b.u.i = 1;
    b.vet = Math.min(3, (b.vet || 0) + 1);
    b.morale = Math.min(100, (b.morale || 90) + 12);
    a.u = { i: 0, h: 0, v: 0, t: 0, m: 0 };
  }
}

// 11. Нижняя панель управления районом, миномётами и уровнями зданий (1-3)
let moveOnlyType = null;

function renderUI() {
  const prov = P[S.selProv];
  const isMine = prov.o === S.fac;

  let incC = 0, incA = 0, incF = 0;
  P.forEach(x => {
    if (x.o !== S.fac) return;
    incC += x.inc + (x.b.s * 22) + (x.n === 'Центр' ? 25 : 0) + (x.n === 'Рынок' ? 10 : 0);
    incA += 2 + (x.r === 'a' ? 4 : 0) + (x.n === 'Рынок' ? 6 : 0);
    incF += 2 + (x.r === 'f' ? 4 : 0) + (x.b.a * 6) + (x.n === 'Вокзал' ? 6 : 0) + (x.n === 'Ватра' ? 8 : 0);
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

  // Вкладка 4: ШТАБ (Пакты, Подкуп, Чёрный рынок и Сохранение)
    if (S.tab === 'diplo') {
    const ammoCost = Math.round(45 * S.marketRate);
    const fuelCost = Math.round(40 * S.marketRate);
    const selSq = S.squads.find(x => x.id === S.selSquadId && x.o === S.fac);
    const docWar = S.doctrines?.war || 0;
    const docLog = S.doctrines?.log || 0;
    const docEcon = S.doctrines?.econ || 0;

    const rivals = ['sport', 'shpana', 'alko', 'torchi'].filter(k => k !== S.fac && P.some(x => x.o === k));
    const pactHTML = rivals.map(k => {
      const left = S.pacts[k] || 0;
      return `<div class="diplo-row">
        <span><b style="color:${F[k].c}">●</b> ${F[k].n}</span>
        ${left > 0
          ? `<span style="color:#74c69d;font-weight:800">Пакт (${left})</span>`
          : `<button class="diplo-btn" ${S.c < 120 ? 'disabled' : ''} onclick="signPact('${k}')">Пакт 120</button>`}
      </div>`;
    }).join('');

    box.innerHTML = `
      <div class="split-bar" style="justify-content:space-between;flex-wrap:wrap;gap:3px">
        <span class="split-lbl" style="color:#ffd166">✪ Офицер (${selSq ? '#' + selSq.id : 'выберите отряд'}):</span>
        <div style="display:flex;gap:3px">
          <button class="diplo-btn" ${!selSq || S.officers.brigadir || S.c < 150 ? 'disabled' : ''} onclick="hireOfficer('brigadir')">Бригадир 150</button>
          <button class="diplo-btn" ${!selSq || S.officers.mechanic || S.c < 150 ? 'disabled' : ''} onclick="hireOfficer('mechanic')">Механик 150</button>
          <button class="diplo-btn" ${!selSq || S.officers.spotter || S.c < 150 ? 'disabled' : ''} onclick="hireOfficer('spotter')">Наводчик 150</button>
        </div>
      </div>
      <div class="split-bar" style="justify-content:space-between;flex-wrap:wrap;gap:3px">
        <span class="split-lbl">Доктрины (140 MDL):</span>
        <div style="display:flex;gap:3px">
          <button class="diplo-btn" ${docWar >= 3 || S.c < 140 ? 'disabled' : ''} onclick="upDoctrine('war')">Война ${docWar}/3</button>
          <button class="diplo-btn" ${docLog >= 3 || S.c < 140 ? 'disabled' : ''} onclick="upDoctrine('log')">Логист. ${docLog}/3</button>
          <button class="diplo-btn" ${docEcon >= 3 || S.c < 140 ? 'disabled' : ''} onclick="upDoctrine('econ')">Экон. ${docEcon}/3</button>
        </div>
      </div>
      <div class="split-bar" style="justify-content:space-between">
        <span class="split-lbl">Рынок (x${S.marketRate.toFixed(1)}):</span>
        <div style="display:flex;gap:3px">
          <button class="diplo-btn" ${S.c < ammoCost ? 'disabled' : ''} onclick="buyRes('a',${ammoCost},15)">+15 патр (${ammoCost})</button>
          <button class="diplo-btn" ${S.c < fuelCost ? 'disabled' : ''} onclick="buyRes('f',${fuelCost},15)">+15 топл (${fuelCost})</button>
          <button class="diplo-btn" style="border-color:#ffd166" onclick="manualSave()">💾</button>
        </div>
      </div>
      ${pactHTML}`;
    return;
  }

  // Если выбран чужой сектор (и не выделен свой отряд)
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
        Нажмите на <b>свой отряд</b> на карте, затем тапните по дороге для атаки или залпа миномётов.
      </div>`;
    return;
  }
  // Вкладка 1: ОТРЯД (поштучное деление, прицел миномётов, мораль и остановка)
  if (S.tab === 'move') {
    const selSq = S.squads.find(x => x.id === S.selSquadId && x.o === S.fac);
    const localSquads = S.squads.filter(x => x.pid === prov.id && x.o === S.fac && tot(x.u) > 0);
    const firstLocal = localSquads[0];
    const isMoving = selSq && selSq.path && selSq.path.length > 0;
    const hasMortar = selSq && (selSq.u.m || 0) > 0;
    const maxUnits = selSq ? tot(selSq.u) : (firstLocal ? tot(firstLocal.u) : 1);
    const curSplit = (S.splitCount > 0 && S.splitCount < maxUnits) ? S.splitCount : maxUnits;

    box.innerHTML = `
      <div class="split-bar">
        <span class="split-lbl">Бойцов:</span>
        <button class="pct-btn" onclick="adjSplit(-1, ${maxUnits})">−</button>
        <span style="font-size:11px;font-weight:900;color:#ffd166;min-width:32px;text-align:center">${curSplit}/${maxUnits}</span>
        <button class="pct-btn" onclick="adjSplit(1, ${maxUnits})">+</button>
        <button class="pct-btn ${curSplit === maxUnits ? 'act' : ''}" onclick="adjSplit(999, ${maxUnits})">Все</button>
        <button class="pct-btn ${moveOnlyType === null ? 'act' : ''}" onclick="setType(null)">Все</button>
        <button class="pct-btn ${moveOnlyType === 'i' ? 'act' : ''}" onclick="setType('i')">Шп</button>
        <button class="pct-btn ${moveOnlyType === 'h' ? 'act' : ''}" onclick="setType('h')">Шт</button>
        <button class="pct-btn ${moveOnlyType === 'm' ? 'act' : ''}" onclick="setType('m')">Мин</button>
        <button class="pct-btn ${moveOnlyType === 'v' ? 'act' : ''}" onclick="setType('v')">Тач</button>
        <button class="pct-btn ${moveOnlyType === 't' ? 'act' : ''}" onclick="setType('t')">БТР</button>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
        <span style="font-size:9.5px;color:${selSq ? '#ffd166' : '#b7c2b8'};font-weight:700">
          ${selSq
            ? (mortarMode ? '💣 ПРИЦЕЛ МИНОМЁТОВ: тапните по цели в радиусе 340м!' : `🎯 #${selSq.id} • Мораль ${Math.round(selSq.morale ?? 100)}% • Ур.${(selSq.vet || 0) + 1}`)
            : `Отрядов: ${localSquads.length}. Нажмите на юнита для манёвра.`}
        </span>
        <div style="display:flex;gap:3px;flex-shrink:0">
          ${hasMortar
            ? `<button class="diplo-btn" style="background:${mortarMode ? '#7d2e28' : '#3a2e16'};border-color:#ff9f1c" onclick="toggleMortar()">💣 Залп</button>`
            : ''}
          ${isMoving
            ? `<button class="diplo-btn" style="background:#5c4518;border-color:#ffd166" onclick="haltSquad(${selSq.id})">⏸</button>`
            : ''}
          ${localSquads.length >= 2
            ? `<button class="diplo-btn" onclick="mergeSquads(${prov.id})">Слить</button>`
            : ''}
          ${selSq
            ? `<button class="diplo-btn" style="background:#5c2323;border-color:#ff595e" onclick="clearSquadSel()">✕</button>`
            : (firstLocal ? `<button class="diplo-btn" style="border-color:#ffd166" onclick="selectSquad(${firstLocal.id})">🎯</button>` : '')}
        </div>
      </div>`;
  }

  // Вкладка 2: НАЙМ (добавлены Миномёты 'm')
  if (S.tab === 'hire') {
    const disc = S.fac === 'shpana' ? 0.85 : 1.0;
    const vehDisc = P.some(x => x.n === 'Сынжера' && x.o === S.fac) ? 0.8 : 1.0;
    const c1 = Math.round(30 * disc), c2 = Math.round(70 * disc), cM = Math.round(110 * disc);
    const c3 = Math.round(130 * disc * vehDisc), c4 = Math.round(240 * disc * vehDisc);
    box.innerHTML = `
      <div class="grid-btns" style="grid-template-columns:repeat(5,1fr)">
        <button class="act-btn" ${S.c < c1 || S.a < 4 ? 'disabled' : ''} onclick="hire('i',${c1},4,0)">
          <img src="assets/sold.png"><span class="act-t">+2 Шпана</span><span class="act-c">${c1}</span>
        </button>
        <button class="act-btn" ${S.c < c2 || S.a < 10 ? 'disabled' : ''} onclick="hire('h',${c2},10,0)">
          <img src="assets/assault.png"><span class="act-t">+2 Штурм</span><span class="act-c">${c2}</span>
        </button>
        <button class="act-btn" ${S.c < cM || S.a < 16 ? 'disabled' : ''} onclick="hire('m',${cM},16,0)">
          ${MORTAR_SVG}<span class="act-t">+1 Мином.</span><span class="act-c">${cM}</span>
        </button>
        <button class="act-btn" ${S.c < c3 || S.a < 15 || S.f < 10 ? 'disabled' : ''} onclick="hire('v',${c3},15,10)">
          <img src="assets/truck.png"><span class="act-t">+1 Тачка</span><span class="act-c">${c3}</span>
        </button>
        <button class="act-btn" ${S.c < c4 || S.a < 25 || S.f < 18 ? 'disabled' : ''} onclick="hire('t',${c4},25,18)">
          <img src="assets/apc.png"><span class="act-t">+1 БТР</span><span class="act-c">${c4}</span>
        </button>
      </div>`;
  }

  // Вкладка 3: СТРОЙКА (Уровни 1 -> 2 -> 3 для Цеха, АЗС и Радара+ДОТ)
  if (S.tab === 'build') {
    const costS = 240 + prov.b.s * 140;
    const costA = 190 + prov.b.a * 110;
    const costW = 170 + prov.b.w * 100;
    box.innerHTML = `
      <div class="grid-btns three">
        <button class="act-btn" ${!isMine || prov.b.s >= 3 || S.c < costS ? 'disabled' : ''} onclick="build('s',${costS})">
          <img src="assets/workshop.png"><span class="act-t">Цех Ур.${prov.b.s}/3</span><span class="act-c">${prov.b.s >= 3 ? 'Макс.' : costS + ' MDL'}</span>
        </button>
        <button class="act-btn" ${!isMine || prov.b.a >= 3 || S.c < costA ? 'disabled' : ''} onclick="build('a',${costA})">
          <img src="assets/gas.png"><span class="act-t">АЗС Ур.${prov.b.a}/3</span><span class="act-c">${prov.b.a >= 3 ? 'Макс.' : costA + ' MDL'}</span>
        </button>
        <button class="act-btn" ${!isMine || prov.b.w >= 3 || S.c < costW ? 'disabled' : ''} onclick="build('w',${costW})">
          <img src="assets/barricade.png"><span class="act-t">ДОТ Ур.${prov.b.w}/3</span><span class="act-c">${prov.b.w >= 3 ? 'Макс.' : costW + ' MDL'}</span>
        </button>
      </div>`;
  }
}

window.selectSquad = id => { S.selSquadId = id; mortarMode = false; haptic('medium'); refreshMap(); renderUI(); };
window.clearSquadSel = () => { S.selSquadId = -1; mortarMode = false; refreshMap(); renderUI(); };
window.toggleMortar = () => { mortarMode = !mortarMode; haptic('medium'); renderUI(); };
window.manualSave = () => { saveGame(); haptic('medium'); logMsg('💾 Прогресс кампании сохранён!'); };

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
    main.u.m = (main.u.m || 0) + (list[k].u.m || 0);
    main.morale = Math.round(((main.morale || 90) + (list[k].morale || 90)) / 2);
    main.vet = Math.max(main.vet || 0, list[k].vet || 0);
    list[k].u = { i: 0, h: 0, v: 0, t: 0, m: 0 };
  }
  S.squads = S.squads.filter(x => tot(x.u) > 0);
  S.selSquadId = main.id;
  haptic('medium');
  logMsg(`Отряды в секторе «${P[pid].n}» объединены!`);
  saveGame();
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
    sq.u[type] = (sq.u[type] || 0) + add;
  } else {
    const u = { i: 0, h: 0, v: 0, t: 0, m: 0 };
    u[type] = add;
    sq = createSquad(S.fac, prov.id, u, 95, 0);
  }
  S.selSquadId = sq.id;
  haptic('medium');
  logMsg(`Пополнение в «${prov.n}» готово к бою!`);
  saveGame();
  refreshMap();
  renderUI();
};

window.build = (type, cost) => {
  const prov = P[S.selProv];
  if (prov.o !== S.fac || prov.b[type] >= 3 || S.c < cost) return;
  S.c -= cost;
  prov.b[type]++;
  haptic('medium');
  logMsg(`Постройка в «${prov.n}» улучшена до Ур.${prov.b[type]}!`);
  checkQuests();
  saveGame();
  refreshMap();
  renderUI();
};

window.signPact = fk => {
  if (S.c < 120) return;
  S.c -= 120;
  S.pacts[fk] = 3;
  haptic('medium');
  logMsg(`🤝 Пакт о ненападении с «${F[fk].n}» на 3 тика!`);
  saveGame();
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
  saveGame();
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
  saveGame();
  renderUI();
};
window.hireOfficer = type => {
  const sq = S.squads.find(x => x.id === S.selSquadId && x.o === S.fac);
  if (!sq || S.officers[type] || S.c < 150) return;
  S.c -= 150;
  S.officers[type] = true;
  sq.officer = type;
  sq.morale = 100;
  const names = { brigadir: 'Бригадир (+25% атака/скорость)', mechanic: 'Механик (-30% расход топлива)', spotter: 'Наводчик (+100м дальность миномётов)' };
  haptic('heavy');
  SFX.capture();
  logMsg(`✪ Офицер «${names[type]}» назначен в отряд #${sq.id}!`);
  saveGame();
  refreshMap();
  renderUI();
};

window.upDoctrine = branch => {
  if (!S.doctrines) S.doctrines = { war: 0, log: 0, econ: 0 };
  if (S.doctrines[branch] >= 3 || S.c < 140) return;
  S.c -= 140;
  S.doctrines[branch]++;
  if (branch === 'econ') S.c += 40;
  if (branch === 'log') S.f += 15;
  if (branch === 'war') S.a += 20;
  const labels = { war: 'Военная доктрина', log: 'Доктрина логистики', econ: 'Теневая экономика' };
  haptic('medium');
  SFX.capture();
  logMsg(`📜 ${labels[branch]} повышена до Ур.${S.doctrines[branch]}/3!`);
  saveGame();
  renderUI();
};
// 12. Экономика, динамическая погода, мораль отрядов, конвои снабжения и ИИ 5.0
function spawnSupplyConvoy() {
  if (S.convoy) return;
  const neutrals = P.filter(p => p.o === 'neutral');
  if (neutrals.length < 2) return;
  const a = neutrals[Math.floor(Math.random() * neutrals.length)];
  const b = neutrals.find(x => x.id !== a.id) || P[4];
  const path = findRoadPath(a.id, b.id);
  if (path.length < 2) return;

  S.convoy = {
    x: a.x, y: a.y, pid: a.id, path,
    reward: { c: 160, a: 25, f: 20 }
  };
  logMsg(`📦 По трассе через «${a.n}» вышел конвой с припасами! Перехватите его.`);
}

function tickEconomy() {
  S.tickCount++;

  // Динамическая смена погоды и времени суток каждые 2 тика
  const weathers = ['clear', 'clear', 'rain', 'fog', 'night'];
  if (S.tickCount % 2 === 0) {
    S.weather = weathers[Math.floor(Math.random() * weathers.length)];
    applyWeatherVisuals();
    const wNotes = {
      rain: '🌧️ Ливень над Кишинёвом! Скорость техники снижена на 22%.',
      fog: '🌫️ Густой туман! Радиус обзора отрядов снижен.',
      night: '🌙 Ночь! Штурмовики получают бонус +40% в бою.',
      clear: '☀️ Погода прояснилась, видимость отличная.'
    };
    logMsg(wNotes[S.weather]);
  }
  // Автоматический обстрел миномётными батареями всех фракций в радиусе 340м
  const mortarRange = S.officers?.spotter ? 440 : 340;
  S.squads.forEach(sq => {
    if ((sq.u.m || 0) <= 0 || tot(sq.u) <= 0) return;
    const rng = sq.o === S.fac ? mortarRange : 340;
    const target = S.squads.find(e => e.o !== sq.o && e.o !== 'neutral' && tot(e.u) > 0 && Math.hypot(e.x - sq.x, e.y - sq.y) <= rng);
    if (target) {
      fireMortarSalvo(sq.id, target.x, target.y, target.pid);
    }
  });
  // Раз в 3 тика запускаем конвой снабжения по нейтральным трассам
  if (S.tickCount % 3 === 1) spawnSupplyConvoy();

  Object.keys(S.pacts).forEach(k => {
    if (S.pacts[k] > 0) {
      S.pacts[k]--;
      if (S.pacts[k] === 0) logMsg(`⏳ Срок пакта с «${F[k].n}» истёк.`);
    }
  });
  S.marketRate = Math.max(1.0, +(S.marketRate - 0.05).toFixed(2));

  // Доход от 16 районов с учётом уровней зданий (Ур. 1-3)
  P.forEach(p => {
    if (p.o === 'neutral') return;
    const b = p.o === S.fac ? S : S.ai[p.o];
    let cAdd = p.inc + (p.b.s * 22) + (p.n === 'Центр' ? 25 : 0) + (p.n === 'Рынок' ? 10 : 0);
    if (p.o === 'player') cAdd = Math.round(cAdd * 1.1);
    b.c += cAdd;
    b.a += 2 + (p.r === 'a' ? 4 : 0) + (p.n === 'Рынок' ? 6 : 0) + (p.o === 'torchi' ? 3 : 0);
    b.f += 2 + (p.r === 'f' ? 4 : 0) + (p.b.a * 6) + (p.n === 'Вокзал' ? 6 : 0) + (p.n === 'Ватра' ? 8 : 0);
  });

  // Обновление морали отрядов: на своей территории растёт, в окружении — падает
  S.squads.forEach(sq => {
    if (sq.o === 'neutral') return;
    const curProv = P[sq.pid];
    const hasSupply = (curProv.o === sq.o) || curProv.l.some(i => P[i].o === sq.o);
    if (hasSupply) {
      sq.morale = Math.min(100, (sq.morale ?? 90) + 6);
    } else {
      sq.morale = Math.max(20, (sq.morale ?? 90) - 10);
      if (sq.o === S.fac && sq.morale <= 40) {
        logMsg(`⚠️ Отряд #${sq.id} в окружении (${P[sq.pid].n}) теряет мораль (${sq.morale}%)!`);
      }
    }
  });

  saveGame();
  renderSquads();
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
    if (sq) { sq.u[type] = (sq.u[type] || 0) + cnt; }
    else {
      const u = { i: 0, h: 0, v: 0, t: 0, m: 0 }; u[type] = cnt;
      sq = createSquad(fk, prov.id, u, 90, 0);
    }
    refreshMap();
  };

  if (b.c >= 240 && prov.b.s < 2) { b.c -= 240; prov.b.s++; refreshMap(); }
  else if (b.c >= 240 && b.a >= 25 && b.f >= 18) { b.c -= 240; b.a -= 25; b.f -= 18; addAiUnit('t', 1); }
  else if (b.c >= 110 && b.a >= 16) { b.c -= 110; b.a -= 16; addAiUnit('m', 1); }
  else if (b.c >= 130 && b.a >= 15 && b.f >= 10) { b.c -= 130; b.a -= 15; b.f -= 10; addAiUnit('v', 1); }
  else if (b.c >= 70 && b.a >= 10) { b.c -= 70; b.a -= 10; addAiUnit('h', 2); }

  const mortarSq = mySquads.find(x => (x.u.m || 0) > 0);
  if (mortarSq && b.a >= mortarSq.u.m * 3) {
    const enemyNearby = S.squads.find(e => e.o !== fk && e.o !== 'neutral' && Math.hypot(e.x - mortarSq.x, e.y - mortarSq.y) <= 320);
    if (enemyNearby) {
      b.a -= mortarSq.u.m * 3;
      fireMortarSalvo(mortarSq.id, enemyNearby.x, enemyNearby.y, enemyNearby.pid);
    }
  }

  const atk = mySquads.filter(x => tot(x.u) >= 8 && (!x.path || x.path.length === 0)).sort((a, b) => pwr(b.u, b.morale, b.vet) - pwr(a.u, a.morale, a.vet))[0];
  if (atk) {
    const atkProv = P[atk.pid];
    const targets = atkProv.l.map(i => P[i])
      .filter(x => x.o !== fk && !(x.o === S.fac && S.pacts[fk] > 0))
      .sort((a, b) => {
        const pa = S.squads.filter(s => s.pid === a.id && s.o !== fk).reduce((acc, s) => acc + pwr(s.u, s.morale, s.vet), 0);
        const pb = S.squads.filter(s => s.pid === b.id && s.o !== fk).reduce((acc, s) => acc + pwr(s.u, s.morale, s.vet), 0);
        return pa - pb;
      });
    const tgt = targets[0];
    if (tgt) {
      const defPwr = S.squads.filter(s => s.pid === tgt.id && s.o !== fk).reduce((acc, s) => acc + pwr(s.u, s.morale, s.vet), 0);
      if (pwr(atk.u, atk.morale, atk.vet) * 0.8 > defPwr) {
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
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
    document.getElementById('m-win').classList.remove('hide');
  } else if (mine === 0 && S.squads.filter(x => x.o === S.fac).length === 0) {
    S.ok = false;
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
    document.getElementById('win-t').textContent = 'ПОРАЖЕНИЕ';
    document.getElementById('win-d').textContent = 'Ваша группировка выбита из Кишинёва.';
    document.getElementById('m-win').classList.remove('hide');
  }
}

function logMsg(txt) {
  const el = document.getElementById('log-box');
  if (el) el.textContent = txt;
}

// 13. Камера 60 FPS (плавный зум до 3.2x + блокировка свайпа)
let cam = { x: 0, y: 0, s: 1 };
function applyCam() {
  const vw = window.innerWidth, vh = window.innerHeight;
  const minS = Math.min(vw / 2650, (vh - 180) / 2250);
  cam.s = Math.max(minS, Math.min(4.0, cam.s));
  const maxX = vw * 0.65, minX = vw * 0.35 - 2400 * cam.s;
  const maxY = vh * 0.65, minY = vh * 0.35 - 2000 * cam.s;
  cam.x = Math.max(minX, Math.min(maxX, cam.x));
  cam.y = Math.max(minY, Math.min(maxY, cam.y));
  const w = document.getElementById('world');
  if (w) w.style.transform = `translate3d(${cam.x}px, ${cam.y}px, 0) scale(${cam.s})`;
}

function resetCam() {
  const vw = window.innerWidth, vh = window.innerHeight;
  cam.s = Math.min(vw / 2400, (vh - 180) / 2000) * 1.25;
  cam.x = (vw - 2400 * cam.s) / 2;
  cam.y = (vh - 2000 * cam.s) / 2 - 20;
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
  S.convoy = null;
  nextSquadId = 1;
  scaleProvincesOnce();
  buildRoadGraph();

  P.forEach(p => {
    const ownerEntry = Object.entries(F).find(([k, v]) => v.start === p.id);
    if (ownerEntry) {
      const k = ownerEntry[0];
      p.o = k;
      createSquad(k, p.id, { i: 6, h: 2, v: 1, t: 0, m: 0 }, 95, 0);
    } else {
      p.o = 'neutral';
      createSquad('neutral', p.id, { i: 4, h: 1, v: 0, t: 0, m: 0 }, 85, 0);
    }
  });

  S.selProv = F[facKey].start;
  S.selSquadId = -1;
  applyWeatherVisuals();
  document.getElementById('m-start').classList.add('hide');
  drawMap();
  refreshMap();
  renderUI();
  resetCam();
  saveGame();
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

  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.fac && F[parsed.fac]) {
        const wrap = document.getElementById('continue-wrap');
        const info = document.getElementById('cont-info');
        if (wrap && info) {
          info.textContent = `${F[parsed.fac].n} • Тик ${parsed.tickCount || 0} • ${parsed.c || 0} MDL`;
          wrap.style.display = 'block';
          document.getElementById('btn-continue').onclick = () => loadSavedGame();
        }
      }
    }
  } catch (e) {}

  document.querySelectorAll('.tab').forEach(t => {
    t.addEventListener('click', () => { haptic('light'); S.tab = t.dataset.tab; renderUI(); });
  });
  const btnSnd = document.getElementById('btn-sound');
  if (btnSnd) {
    btnSnd.onclick = () => {
      soundOn = !soundOn;
      btnSnd.textContent = soundOn ? '🔊' : '🔇';
      if (soundOn) SFX.click();
    };
  }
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


const IC = {
  i: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="3"/><path d="M9 10h6l2 7h-2v5h-6v-5H7l2-7z"/></svg>',
  h: '<svg class="ico" viewBox="0 0 24 24" fill="#ff6b68"><path d="M12 2L4 5v6.1c0 5 3.4 9.8 8 10.9 4.6-1.1 8-5.9 8-10.9V5l-8-3z"/></svg>',
  v: '<svg class="ico" viewBox="0 0 24 24" fill="#ffa657"><path d="M5 11l1.5-4.5h11L19 11m-1.5 5a1.5 1.5 0 110-3 1.5 1.5 0 010 3m-11 0a1.5 1.5 0 110-3 1.5 1.5 0 010 3M19 6c-.2-.6-.8-1-1.4-1H6.4c-.7 0-1.2.4-1.4 1L3 12v8a1 1 0 001 1h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a1 1 0 001-1v-8l-2-6z"/></svg>'
};

let snd = 1, ac = null;
function bp(f, t, d) {
  if (!snd) return;
  try {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    let now = ac.currentTime, g = ac.createGain(), o = ac.createOscillator();
    if (f < 300) {
      o.type = "triangle"; o.frequency.setValueAtTime(105, now); o.frequency.exponentialRampToValueAtTime(36, now + 0.32);
      g.gain.setValueAtTime(0.22, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(now + 0.32);
    } else if (f > 580) {
      o.type = "sine"; o.frequency.setValueAtTime(750, now); o.frequency.exponentialRampToValueAtTime(210, now + 0.045);
      g.gain.setValueAtTime(0.05, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(now + 0.045);
    } else {
      o.type = "sine"; o.frequency.setValueAtTime(175, now); o.frequency.exponentialRampToValueAtTime(310, now + 0.14);
      g.gain.setValueAtTime(0.11, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(now + 0.14);
    }
  } catch (e) {}
}
document.getElementById("bsnd").onclick = e => { snd = !snd; e.target.innerText = snd ? "🔊" : "🔇"; if (snd) bp(450, "sine", 0.1); };

const F = {
  player:  { n: "Твоя банда", c: "#2ea043", fl: "rgba(46, 160, 67, 0.24)",  a: 1,   d: 1,    k: 1,    s: 1 },
  sport:   { n: "Спортики",   c: "#f85149", fl: "rgba(248, 81, 73, 0.24)",  a: 1.2, d: 1,    k: 1,    s: 1 },
  shpana:  { n: "Шпана",      c: "#58a6ff", fl: "rgba(88, 166, 255, 0.24)", a: 1,   d: 1,    k: 0.75, s: 1 },
  alko:    { n: "Авторитеты", c: "#d29922", fl: "rgba(210, 153, 34, 0.24)", a: 1,   d: 1.25, k: 1,    s: 1 },
  torchi:  { n: "Гонщики",    c: "#a371f7", fl: "rgba(163, 113, 247, 0.24)",a: 1,   d: 1,    k: 1,    s: 1.35 },
  neutral: { n: "Нейтралы",   c: "#54657d", fl: "rgba(84, 101, 125, 0.14)", a: 1,   d: 1,    k: 1,    s: 1 }
};

let S = { c: 600, g: 50, f: 50, o: 50, sel: 0, atk: 0, tab: "map", frz: 0, m: [], nw: ["Оперативная обстановка: война за сектора началась!"], ok: 0, fk: "sport", pct: 50, ai: {} };
function aiBud(k) { if (!S.ai[k]) S.ai[k] = { c: 0, g: 0, f: 0 }; return S.ai[k]; }

let N = [
  { id: 0,  n: "Ботаника",   x: 520, y: 620, o: "player",  u: { i: 10, h: 2, v: 1 }, r: "c", b: { s: 0, a: 0, w: 0 }, l: new Array(1, 2, 10),    p: "420,540 620,530 660,710 400,710" },
  { id: 1,  n: "Вокзал",     x: 470, y: 470, o: "neutral", u: { i: 6,  h: 1, v: 0 }, r: "g", b: { s: 0, a: 0, w: 0 }, l: new Array(0, 2, 3, 4),  p: "380,410 560,400 620,530 420,540" },
  { id: 2,  n: "Центр",      x: 340, y: 360, o: "neutral", u: { i: 8,  h: 2, v: 1 }, r: "c", b: { s: 0, a: 0, w: 0 }, l: new Array(0, 1, 3, 5, 6), p: "250,290 430,280 380,410 240,430" },
  { id: 3,  n: "Рынок",      x: 580, y: 330, o: "neutral", u: { i: 7,  h: 1, v: 0 }, r: "g", b: { s: 0, a: 0, w: 0 }, l: new Array(1, 2, 4, 8),  p: "430,280 680,260 700,400 560,400" },
  { id: 4,  n: "Промзона",   x: 750, y: 480, o: "neutral", u: { i: 6,  h: 1, v: 1 }, r: "f", b: { s: 0, a: 0, w: 0 }, l: new Array(1, 3, 10),    p: "620,530 700,400 860,420 840,590" },
  { id: 5,  n: "Телецентр",  x: 200, y: 520, o: "neutral", u: { i: 6,  h: 1, v: 0 }, r: "c", b: { s: 0, a: 0, w: 0 }, l: new Array(2, 6, 11),    p: "100,440 240,430 320,610 110,600" },
  { id: 6,  n: "Буюканы",    x: 160, y: 310, o: "sport",   u: { i: 8,  h: 3, v: 1 }, r: "g", b: { s: 0, a: 0, w: 0 }, l: new Array(2, 5, 7, 11), p: "70,220 250,220 250,290 100,440" },
  { id: 7,  n: "Скулянка",   x: 230, y: 160, o: "neutral", u: { i: 5,  h: 1, v: 0 }, r: "f", b: { s: 0, a: 0, w: 0 }, l: new Array(6, 8),        p: "120,80 350,80 360,220 250,220" },
  { id: 8,  n: "Рышкановка", x: 470, y: 170, o: "shpana",  u: { i: 11, h: 2, v: 1 }, r: "c", b: { s: 0, a: 0, w: 0 }, l: new Array(2, 3, 7, 9),  p: "360,80 590,80 580,260 430,280" },
  { id: 9,  n: "Чеканы",     x: 730, y: 170, o: "alko",    u: { i: 9,  h: 3, v: 1 }, r: "f", b: { s: 0, a: 0, w: 0 }, l: new Array(3, 8),        p: "590,80 860,90 850,260 680,260" },
  { id: 10, n: "Аэропорт",   x: 760, y: 660, o: "torchi",  u: { i: 8,  h: 2, v: 2 }, r: "f", b: { s: 0, a: 0, w: 0 }, l: new Array(0, 4),        p: "660,590 860,590 870,730 660,710" },
  { id: 11, n: "Дурлешты",   x: 90,  y: 470, o: "neutral", u: { i: 5,  h: 1, v: 0 }, r: "g", b: { s: 0, a: 0, w: 0 }, l: new Array(5, 6),        p: "20,380 100,440 110,600 20,580" }
];
const pwr = u => u.i + u.h * 2.2 + u.v * 3.5;
const tot = u => u.i + u.h + u.v;

function pwrAtk(units, defender) {
  let p = units.i;
  p += units.h * 2.2 * (defender.u.i > 0 ? 1.25 : 1);
  p += units.v * 3.5 * (defender.b.w ? 0.8 : 1);
  return p;
}

function logBattle(e) {
  try {
    let a = JSON.parse(localStorage.getItem("dw8_logs") || "[]");
    a.push(e);
    if (a.length > 50) a = a.slice(-50);
    localStorage.setItem("dw8_logs", JSON.stringify(a));
  } catch (x) {}
}

function bsvg() {
  let s = document.getElementById("svg"), ns = s.namespaceURI;
  s.innerHTML =
    '<defs><pattern id="grid" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M 90 0 L 0 0 0 90" fill="none" stroke="rgba(88,166,255,0.07)" stroke-width="1"/></pattern></defs>' +
    '<path d="M 410,560 Q 460,510 510,550 T 550,640 Q 480,660 410,560 Z" fill="rgba(46,160,67,0.08)" stroke="rgba(46,160,67,0.2)" stroke-width="1"/>' +
    '<path d="M 110,250 Q 190,220 230,280 T 140,360 Z" fill="rgba(46,160,67,0.08)" stroke="rgba(46,160,67,0.2)" stroke-width="1"/>' +
    '<path d="M 20,120 Q 250,150 420,240 T 720,360 T 890,520" fill="none" stroke="rgba(31,111,235,0.28)" stroke-width="14" stroke-linecap="round"/>' +
    '<path d="M 20,120 Q 250,150 420,240 T 720,360 T 890,520" fill="none" stroke="rgba(88,166,255,0.45)" stroke-width="2" stroke-dasharray="10,6"/>' +
    '<ellipse cx="475" cy="575" rx="18" ry="10" fill="rgba(56,139,253,0.35)" stroke="#58a6ff" stroke-width="1"/>' +
    '<ellipse cx="215" cy="340" rx="22" ry="12" fill="rgba(56,139,253,0.35)" stroke="#58a6ff" stroke-width="1"/>' +
    '<text x="35" y="108" fill="rgba(88,166,255,0.4)" font-size="10" font-family="monospace">R. BÎC // SECTOR-04</text>' +
    '<text x="680" y="735" fill="rgba(139,148,158,0.35)" font-size="10" font-family="monospace">46.9885° N, 28.8576° E</text>';

  N.forEach(n => {
    let p = document.createElementNS(ns, "polygon");
    p.setAttribute("points", n.p);
    p.setAttribute("class", "sec");
    p.id = "pl-" + n.id;
    s.appendChild(p);
  });
  N.forEach(a => a.l.forEach(b => {
    if (a.id < b) {
      let l1 = document.createElementNS(ns, "line");
      l1.setAttribute("class", "rd-bg");
      l1.setAttribute("x1", a.x); l1.setAttribute("y1", a.y);
      l1.setAttribute("x2", N[b].x); l1.setAttribute("y2", N[b].y);
      s.appendChild(l1);
      let l2 = document.createElementNS(ns, "line");
      l2.setAttribute("class", "rd");
      l2.setAttribute("x1", a.x); l2.setAttribute("y1", a.y);
      l2.setAttribute("x2", N[b].x); l2.setAttribute("y2", N[b].y);
      s.appendChild(l2);
    }
  }));
}

try {
  let sv = localStorage.getItem("dw8");
  if (sv) {
    let d = JSON.parse(sv);
    if (d && d.N && d.S) {
      document.getElementById("cbox").style.display = "block";
      document.getElementById("cinf").innerText = "Секторов: " + d.N.filter(x => x.o == "player").length + "/12 • $" + Math.floor(d.S.c);
      document.getElementById("bcnt").onclick = () => {
        S = d.S; N = d.N;
        if (!S.ai) S.ai = {};
        if (!S.pct) S.pct = 50;
        F.player = { ...F[S.fk], c: "#2ea043", fl: "rgba(46, 160, 67, 0.25)" };
        document.getElementById("m-start").style.display = "none";
        S.ok = 1; bp(440, "triangle", 0.15); bsvg(); acam(); rnd();
      };
    }
  }
} catch (e) {}

document.getElementById("brst").onclick = () => { if (confirm("Сбросить операцию и начать заново?")) { localStorage.removeItem("dw8"); localStorage.removeItem("dw8_logs"); location.reload(); } };

document.querySelectorAll("[data-f]").forEach(b => {
  b.onclick = () => {
    let k = b.dataset.f; S.fk = k;
    F.player = { ...F[k], c: "#2ea043", fl: "rgba(46, 160, 67, 0.25)" };
    N.forEach(n => { if (n.o == k) n.o = "neutral"; });
    document.getElementById("m-start").style.display = "none";
    S.ok = 1; S.nw.unshift("«" + F.player.n + "» развернули штаб в Ботанике.");
    bp(440, "triangle", 0.15); bsvg(); acam(); rnd();
  };
});

let cam = { x: -160, y: -220, s: 0.75 }, vp = document.getElementById("vp"), wld = document.getElementById("wld"), dg = 0, sx = 0, sy = 0, pd = 0;
function acam() { wld.style.transform = "translate(" + cam.x + "px," + cam.y + "px) scale(" + cam.s + ")"; }
document.getElementById("zp").onclick = () => { cam.s = Math.min(1.6, cam.s + 0.2); acam(); };
document.getElementById("zm").onclick = () => { cam.s = Math.max(0.42, cam.s - 0.2); acam(); };
document.getElementById("zr").onclick = () => { cam = { x: -160, y: -220, s: 0.75 }; acam(); };

vp.onpointerdown = e => { if (e.target.closest(".nd")) return; dg = 1; sx = e.clientX - cam.x; sy = e.clientY - cam.y; };
window.onpointermove = e => { if (!dg) return; cam.x = e.clientX - sx; cam.y = e.clientY - sy; acam(); };
window.onpointerup = () => { dg = 0; };
vp.addEventListener("wheel", e => { e.preventDefault(); cam.s = Math.min(1.6, Math.max(0.42, cam.s - e.deltaY * 0.001)); acam(); }, { passive: false });
vp.addEventListener("touchstart", e => { if (e.touches.length == 2) { dg = 0; pd = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); } }, { passive: true });
vp.addEventListener("touchmove", e => { if (e.touches.length == 2) { let d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); if (pd > 0) { cam.s = Math.min(1.6, Math.max(0.42, cam.s + (d - pd) * 0.004)); acam(); } pd = d; } }, { passive: true });
document.getElementById("bshp").onclick = () => { document.getElementById("m-shop").style.display = "flex"; };
document.getElementById("cshp").onclick = () => { document.getElementById("m-shop").style.display = "none"; };
document.getElementById("bpck").onclick = () => { S.c += 1000; S.g += 50; S.f += 50; bp(450, "sine", 0.2); document.getElementById("m-shop").style.display = "none"; rnd(); };
document.getElementById("bfrz").onclick = () => { if (S.o >= 30) { S.o -= 30; S.frz = Date.now() + 20000; bp(200, "sawtooth", 0.3); lg("[ШТАБ]: Полиция перекрыла магистрали на 20с!"); document.getElementById("m-shop").style.display = "none"; rnd(); } };
document.getElementById("bmrc").onclick = () => { let c = N[S.sel]; if (c.o == "player" && S.o >= 40) { S.o -= 40; c.u.h += 10; c.u.v += 3; bp(450, "square", 0.2); lg("[ШТАБ]: Автоколонна ЧВК прибыла в " + c.n); document.getElementById("m-shop").style.display = "none"; rnd(); } };
document.querySelectorAll("[data-t]").forEach(t => { t.onclick = () => { S.tab = t.dataset.t; bp(650, "sine", 0.04); rnd(); }; });

function rnd() {
  document.getElementById("rc").innerText = Math.floor(S.c);
  document.getElementById("rg").innerText = Math.floor(S.g);
  document.getElementById("rf").innerText = Math.floor(S.f);
  document.getElementById("ro").innerText = S.o;
  document.querySelectorAll(".nd,.mrc").forEach(e => e.remove());
  let cur = N[S.sel];

  N.forEach(n => {
    let f = F[n.o], pl = document.getElementById("pl-" + n.id);
    if (pl) { pl.style.fill = f.fl; pl.style.stroke = f.c; }
    let d = document.createElement("div");
    d.className = "nd" + (S.sel == n.id ? " sel" : "") + (S.atk && cur && cur.l.includes(n.id) ? " trg" : "");
    d.style.left = n.x + "px"; d.style.top = n.y + "px"; d.style.borderColor = f.c;
    let bi = (n.b.s ? "🏭" : "") + (n.b.a ? "⛽" : "") + (n.b.w ? "🧱" : "");
    d.innerHTML =
      '<div class="nd-hd" style="background:' + f.fl + '"><span>' + n.n + '</span><span>' + (n.r == "c" ? "💵" : n.r == "g" ? "🔫" : "⛽") + bi + '</span></div>' +
      '<div class="nd-bd"><span>' + IC.i + n.u.i + '</span><span>' + IC.h + n.u.h + '</span><span>' + IC.v + n.u.v + '</span></div>';
    d.onclick = () => {
      if (S.atk && cur && cur.l.includes(n.id)) { go(cur.id, n.id); S.atk = 0; rnd(); return; }
      S.sel = n.id; S.atk = 0; S.tab = "map"; bp(650, "sine", 0.04); rnd();
    };
    wld.appendChild(d);
  });

  S.m.forEach(m => {
    let a = N[m.f], b = N[m.t], d = document.createElement("div");
    d.className = "mrc";
    d.style.left = (a.x + (b.x - a.x) * m.p) + "px";
    d.style.top = (a.y + (b.y - a.y) * m.p) + "px";
    d.style.borderColor = F[m.o].c;
    d.innerText = (m.u.v > 0 ? "🚘 " : "🥷 ") + tot(m.u) + " • " + Math.ceil(m.tl) + "с";
    wld.appendChild(d);
  });

  document.querySelectorAll(".tab").forEach(e => e.classList.remove("act"));
  document.querySelector('[data-t="' + S.tab + '"]').classList.add("act");
  let bx = document.getElementById("tc"), c = N[S.sel];

  if (S.tab == "map") {
    let f = F[c.o];
    if (c.o == "player") {
      let c1 = Math.round(30 * F.player.k), c2 = Math.round(70 * F.player.k);
      bx.innerHTML =
        '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:bold"><span>' + c.n + ' (Мощь: ' + Math.round(pwr(c.u)) + ' • Гарнизон: ' + tot(c.u) + '/40)</span><span style="color:' + f.c + '">' + f.n + '</span></div>' +
        '<div class="grd3">' +
        '<button class="act" onclick="rec(\'i\',' + c1 + ',0,0)" ' + (S.c < c1 || tot(c.u) >= 40 ? "disabled" : "") + '>' + IC.i + ' +2 Шпана<br>$' + c1 + '</button>' +
        '<button class="act" onclick="rec(\'h\',' + c2 + ',6,0)" ' + (S.c < c2 || S.g < 6 || tot(c.u) >= 40 ? "disabled" : "") + '>' + IC.h + ' +2 Штурм<br>$' + c2 + ' 6🔫</button>' +
        '<button class="act" onclick="rec(\'v\',110,4,8)" ' + (S.c < 110 || S.g < 4 || S.f < 8 || tot(c.u) >= 40 ? "disabled" : "") + '>' + IC.v + ' +1 Тачка<br>$110 4🔫 8⛽</button>' +
        '<button class="act" onclick="bld(\'s\')" ' + (c.b.s || S.c < 380 ? "disabled" : "") + '>' + (c.b.s ? '✅ Цех' : '🏭 Цех $380') + '</button>' +
        '<button class="act" onclick="bld(\'a\')" ' + (c.b.a || S.c < 380 ? "disabled" : "") + '>' + (c.b.a ? '✅ АЗС' : '⛽ АЗС $380') + '</button>' +
        '<button class="act" onclick="bld(\'w\')" ' + (c.b.w || S.c < 220 ? "disabled" : "") + '>' + (c.b.w ? '✅ Защита' : '🧱 Защита $220') + '</button>' +
        '</div>' +
        '<div style="display:flex;gap:5px;margin-top:5px">' +
        '<button class="act" style="width:46px;' + (S.pct == 25 ? 'border-color:#58a6ff;color:#58a6ff' : '') + '" onclick="S.pct=25;rnd()">25%</button>' +
        '<button class="act" style="width:46px;' + (S.pct == 50 ? 'border-color:#58a6ff;color:#58a6ff' : '') + '" onclick="S.pct=50;rnd()">50%</button>' +
        '<button class="act" style="width:48px;' + (S.pct == 100 ? 'border-color:#58a6ff;color:#58a6ff' : '') + '" onclick="S.pct=100;rnd()">100%</button>' +
        '<button class="act atk" style="flex:1;margin:0" onclick="S.atk=!S.atk;rnd()" ' + (tot(c.u) < 1 ? "disabled" : "") + '>' + (S.atk ? '❌ Выбери цель на карте' : '⚔️ Атака ' + S.pct + '% (' + Math.round(pwr(c.u) * S.pct / 100) + ')') + '</button>' +
        '</div>';
    } else {
      bx.innerHTML = '<div style="font-size:13px;font-weight:bold">' + c.n + ' — <span style="color:' + f.c + '">' + f.n + '</span> (Мощь: ' + Math.round(pwr(c.u)) + ')</div><div style="font-size:11px;color:#8b9bb0;margin-top:6px">Выбери свой соседний зеленый сектор, чтобы начать штурм.</div>';
    }
  } else if (S.tab == "mkt") {
    bx.innerHTML =
      '<div style="font-size:12px;font-weight:bold">Черный рынок</div><div class="grd2">' +
      '<button class="act" onclick="if(S.g>=20){S.g-=20;S.c+=120;bp(450,\'sine\',0.08);rnd()}" ' + (S.g < 20 ? "disabled" : "") + '>Продать 20🔫 → +$120</button>' +
      '<button class="act" onclick="if(S.c>=140){S.c-=140;S.g+=20;bp(450,\'sine\',0.08);rnd()}" ' + (S.c < 140 ? "disabled" : "") + '>Купить 20🔫 → -$140</button>' +
      '<button class="act" onclick="if(S.f>=20){S.f-=20;S.c+=120;bp(450,\'sine\',0.08);rnd()}" ' + (S.f < 20 ? "disabled" : "") + '>Продать 20⛽ → +$120</button>' +
      '<button class="act" onclick="if(S.c>=140){S.c-=140;S.f+=20;bp(450,\'sine\',0.08);rnd()}" ' + (S.c < 140 ? "disabled" : "") + '>Купить 20⛽ → -$140</button>' +
      '</div>';
  } else if (S.tab == "nws") {
    bx.innerHTML = '<div style="font-size:12px;font-weight:bold">📰 Криминальная хроника</div><div style="font-size:11px;color:#c9d1d9;max-height:90px;overflow-y:auto;margin-top:4px">' + S.nw.slice(0, 5).map(x => "• " + x).join("<br>") + '</div>';
  } else {
    let fList = new Array("player", "sport", "shpana", "alko", "torchi");
    bx.innerHTML = '<div style="font-size:12px;font-weight:bold;margin-bottom:4px">Контроль секторов</div><div style="font-size:11px;display:grid;grid-template-columns:1fr 1fr;gap:4px">' + fList.map(k => '<div><span style="color:' + F[k].c + '">●</span> ' + F[k].n + ': <b>' + N.filter(x => x.o == k).length + '</b></div>').join("") + '</div>';
  }
}
function rec(tp, cc, cg, cf) {
  let c = N[S.sel];
  if (S.c >= cc && S.g >= cg && S.f >= cf && tot(c.u) < 40) {
    S.c -= cc; S.g -= cg; S.f -= cf; c.u[tp] += (tp == "v" ? 1 : 2);
    bp(450, "triangle", 0.08); lg("[ШТАБ]: Пополнение в секторе " + c.n); rnd();
  }
}

function bld(t) {
  let c = N[S.sel], p = t == "w" ? 220 : 380;
  if (S.c >= p && !c.b[t]) {
    S.c -= p; c.b[t] = 1; bp(450, "square", 0.12);
    lg("[ШТАБ]: Инфраструктура развернута в " + c.n);
    S.nw.unshift("В секторе " + c.n + " запущен новый объект.");
    rnd();
  }
}

function go(f, t, pct) {
  pct = pct || S.pct || 50;
  let a = N[f];
  let si = Math.floor(a.u.i * pct / 100), sh = Math.floor(a.u.h * pct / 100), sv = Math.floor(a.u.v * pct / 100);
  if (si + sh + sv < 1) {
    if (a.u.i > 0) si = 1; else if (a.u.h > 0) sh = 1; else if (a.u.v > 0) sv = 1; else return;
  }
  if (sv > 0) {
    if (a.o == "player") { if (S.f >= sv * 3) S.f -= sv * 3; else sv = 0; }
    else if (a.o != "neutral") { let b = aiBud(a.o); if (b.f >= sv * 3) b.f -= sv * 3; else sv = 0; }
  }
  if (si + sh + sv < 1) return;
  a.u.i -= si; a.u.h -= sh; a.u.v -= sv;
  let spd = (F[a.o].s || 1) * (sv > 0 ? 1.35 : 1), d = Math.max(2.5, Math.round(7 / spd));
  S.m.push({ o: a.o, f: f, t: t, u: { i: si, h: sh, v: sv }, tt: d, tl: d, p: 0 });
  if (a.o == "player") bp(200, "sawtooth", 0.15);
  lg("[ШТАБ]: Отряд выдвинулся на " + N[t].n);
}

function lg(s) { document.getElementById("log").innerText = s; }

function aiShop(n) {
  let b = aiBud(n.o), f = F[n.o], cap = 40, need = cap - tot(n.u);
  let cI = Math.round(30 * f.k), cH = Math.round(70 * f.k);
  if (need >= 1 && b.c >= 110 && b.g >= 4 && b.f >= 8) { b.c -= 110; b.g -= 4; b.f -= 8; n.u.v += 1; return; }
  if (need >= 2 && b.c >= cH && b.g >= 6) { b.c -= cH; b.g -= 6; n.u.h += 2; return; }
  if (need >= 2 && b.c >= cI) { b.c -= cI; n.u.i += 2; return; }
  if (!n.b.s && b.c >= 380) { b.c -= 380; n.b.s = 1; return; }
  if (!n.b.a && b.c >= 380) { b.c -= 380; n.b.a = 1; return; }
  if (!n.b.w && b.c >= 220) { b.c -= 220; n.b.w = 1; }
}

setInterval(() => {
  if (!S.ok) return;
  N.forEach(n => {
    if (n.o == "player") {
      S.c += 18 + (n.r == "c" ? 22 : 0);
      S.g += (n.r == "g" ? 4 : 1) + (n.b.s ? 5 : 0);
      S.f += (n.r == "f" ? 4 : 1) + (n.b.a ? 5 : 0);
    } else if (n.o != "neutral") {
      let b = aiBud(n.o);
      b.c += 18 + (n.r == "c" ? 22 : 0);
      b.g += (n.r == "g" ? 4 : 1) + (n.b.s ? 5 : 0);
      b.f += (n.r == "f" ? 4 : 1) + (n.b.a ? 5 : 0);
      aiShop(n);
    }
  });
  try { localStorage.setItem("dw8", JSON.stringify({ S: S, N: N })); } catch (e) {}
  rnd();
}, 5000);

let aiTurn = 0;
setInterval(() => {
  if (!S.ok || Date.now() < S.frz) return;
  let fl = new Array("sport", "shpana", "alko", "torchi");
  let fk = fl[aiTurn % 4]; aiTurn++;
  let mine = N.filter(x => x.o == fk);
  if (!mine.length) return;
  let attacker = mine.find(x => tot(x.u) >= 35);
  if (!attacker) {
    let ready = mine.filter(x => tot(x.u) >= 7);
    if (!ready.length) return;
    attacker = ready[Math.floor(Math.random() * ready.length)];
  }
  let targets = attacker.l.map(i => N[i]).filter(x => x.o != fk).sort((x, y) => pwr(x.u) - pwr(y.u));
  if (!targets.length) return;
  let target = targets[0];
  if (target.o == "player") { bp(200, "sawtooth", 0.25); lg("⚠️ " + F[fk].n + " идут на " + target.n + "!"); }
  go(attacker.id, target.id, 50);
}, 12000);

setInterval(() => {
  if (!S.ok || !S.m.length) return;
  for (let i = S.m.length - 1; i >= 0; i--) {
    let m = S.m[i]; m.tl -= 0.25; m.p = 1 - m.tl / m.tt;
    if (m.tl <= 0) {
      let t = N[m.t];
      if (t.o == m.o) { t.u.i += m.u.i; t.u.h += m.u.h; t.u.v += m.u.v; }
      else {
        let df = F[t.o].d * (t.b.w ? 1.35 : 1);
        let ap = pwrAtk(m.u, t) * F[m.o].a * (0.9 + Math.random() * 0.25);
        let dp = pwr(t.u) * df * (0.95 + Math.random() * 0.25);
        let won = ap > dp;
        logBattle({
          ts: Date.now(), atk: m.o, def: t.o, sector: t.n,
          atkU: { i: m.u.i, h: m.u.h, v: m.u.v },
          defU: { i: t.u.i, h: t.u.h, v: t.u.v },
          ap: Math.round(ap), dp: Math.round(dp), won: won
        });
        if (won) {
          let r = Math.max(0.25, 1 - (dp / ap) * 0.7);
          t.o = m.o; t.u = { i: Math.max(1, Math.round(m.u.i * r)), h: Math.round(m.u.h * r), v: Math.round(m.u.v * r) };
          S.nw.unshift("«" + F[m.o].n + "» захватили сектор " + t.n + "!");
          if (m.o == "player") { S.o += 10; bp(450, "triangle", 0.25); lg("🔥 Сектор " + t.n + " взят под контроль! (+10 🪙)"); }
        } else {
          let r = Math.max(0.2, 1 - (ap / dp) * 0.6);
          t.u = { i: Math.max(1, Math.round(t.u.i * r)), h: Math.round(t.u.h * r), v: Math.round(t.u.v * r) };
          if (t.o == "player") S.nw.unshift("«" + F[m.o].n + "» разбились о " + t.n + " — оборона держится.");
        }
      }
      S.m.splice(i, 1);
      if (N.every(x => x.o == "player")) alert("🏆 ОПЕРАЦИЯ ЗАВЕРШЕНА: ВЕСЬ ГОРОД ПОД ТВОИМ КОНТРОЛЕМ!");
    }
  }
  rnd();
}, 250);
let lmap = null;
try {
  if (window.L) {
    lmap = L.map("rmap", {
      center: [47.0105, 28.8550],
      zoom: 12,
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      scrollWheelZoom: false,
      touchZoom: false
    });
    let tUrl = "https://{s}.basemaps.cartocdn.com" + "/dark_all/{z}/{x}/{y}{r}.png";
    L.tileLayer(tUrl, { maxZoom: 18 }).addTo(lmap);
  }
} catch (e) {}

const origAcam = acam;
acam = function() {
  origAcam();
  if (lmap) {
    let lat = 47.0105 + (cam.y + 220) * 0.00012;
    let lng = 28.8550 - (cam.x + 160) * 0.00016;
    let z = Math.round(11 + (cam.s - 0.42) * 3.2);
    lmap.setView([lat, lng], Math.min(15, Math.max(11, z)), { animate: false });
  }
};

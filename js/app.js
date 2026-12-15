/* EduCode · navigazione, motori delle attività, Blockly */
(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const W = EC.WORLDS;
const STAR = on => `<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" fill="${on ? '#f5b400' : '#d9d3c7'}"/></svg>`;
const starsHtml = (n, max = 3) => `<span class="stars" aria-label="${n} stelle su ${max}">${Array.from({length: Math.min(max, 9)}, (_, i) => STAR(i < (max > 9 ? Math.round(n / max * 9) : n))).join('')}</span>`;
const byErr = f => f === 0 ? 3 : f <= 2 ? 2 : 1;
const put = (art, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
const T = (x, y, txt, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 16}" font-weight="${o.w || 700}" fill="${o.c || '#1d2340'}" font-family="Lexend,sans-serif">${esc(txt)}</text>`;

/* ---------- progressi ---------- */
const KEY = 'educode.v2';
let prog = {};
try { prog = JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch (e) { prog = {}; }
try { const v1 = JSON.parse(localStorage.getItem('educode.v1') || 'null'); if (v1 && !prog._m) { ['frecce', 'pixel', 'ripeti', 'merenda', 'torta', 'bugfrecce'].forEach((k, i) => { if (v1['a' + (i + 1)]) prog['villaggio/' + k] = v1['a' + (i + 1)]; }); prog._m = 1; } } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(prog)); } catch (e) {} };
const pk = (w, a) => w.id + '/' + a.id;
const starsOf = (w, a, l) => ((prog[pk(w, a)] || [])[l]) || 0;
const actStars = (w, a) => [0, 1, 2].reduce((s, l) => s + starsOf(w, a, l), 0);
const actDone = (w, a) => [0, 1, 2].every(l => starsOf(w, a, l) > 0);
const worldStars = w => w.acts.reduce((s, a) => s + actStars(w, a), 0);
const badgeOn = b => W.every(w => w.acts.filter(a => a.badge === b).every(a => actDone(w, a)));

/* ---------- stato ---------- */
let wi = 0, ai = 0, li = 0, Wd = W[0], A = null, L = null, S = {}, fails = 0, hintN = 0, busy = false, abort = false, sess = null, ws = null, blk = null, sel = null;
const isBlockly = t => ['grid', 'pixel', 'recipe', 'cakewrite', 'maze', 'draw'].includes(t);
function say(t, mood = 'ok') { $('#sayTxt').textContent = t; $('#sayBit').innerHTML = EC.bit(mood, Wd.acc); }
function speak(t, it) { try { const u = new SpeechSynthesisUtterance(it ? t : EC.tr(t)); u.lang = it ? 'it-IT' : EC.L[2]; const v = speechSynthesis.getVoices().find(x => x.lang && x.lang.toLowerCase().startsWith(u.lang.slice(0, 2).toLowerCase())); if (v) u.voice = v; u.rate = Wd.n === 1 ? .9 : 1; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }
const talk = (t, mood) => { say(t, mood); if (Wd.n === 1) speak(t); };
let actx = null;
function tone(f) { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = f; o.type = 'triangle'; g.gain.setValueAtTime(.15, actx.currentTime); g.gain.exponentialRampToValueAtTime(.001, actx.currentTime + .35); o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + .36); } catch (e) {} }
function shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
function err(msg, el) { fails++; shake(el); talk(msg, 'sad'); }

/* =================== HOME E MONDI =================== */
function renderHome() {
  $('#worlds').innerHTML = W.map((w, i) => `<button class="wcard" data-w="${i}" style="--wc:${w.col};--wd:${w.dark};--ws:${w.soft}">
    <span class="wtop"><svg viewBox="0 0 100 100" aria-hidden="true">${EC.bit('happy', w.acc)}</svg><span><small>Mondo ${w.n}</small><b>${w.name}</b><em>${w.age}</em></span></span>
    <span class="wbot">${starsHtml(worldStars(w), 54)}<span>${worldStars(w)} / 54</span></span></button>`).join('');
  $('#starTot span').textContent = W.reduce((s, w) => s + worldStars(w), 0);
}
function openWorld(i) {
  wi = i; Wd = W[i]; abort = true;
  show('world'); document.body.style.setProperty('--wc', Wd.col); document.body.style.setProperty('--wd', Wd.dark); document.body.style.setProperty('--ws', Wd.soft);
  $('#wName').textContent = Wd.name; $('#wAge').textContent = `Mondo ${Wd.n} · ${Wd.age}`; $('#wIntro').textContent = Wd.intro;
  $('#wArt').innerHTML = worldArt(Wd);
  $('#acts').innerHTML = Wd.acts.map((a, k) => `<button class="card" data-a="${k}"><span class="ic"><svg viewBox="0 0 100 100" aria-hidden="true">${a.icon}</svg></span><span><b>${k + 1}. ${a.title}</b><small>${a.con}</small>${starsHtml(actStars(Wd, a), 9)}</span></button>`).join('');
  const bs = [...new Set(Wd.acts.map(a => a.badge))];
  $('#badges').innerHTML = bs.map(b => { const [n, c] = EC.BADGES[b], on = badgeOn(b), who = Wd.acts.filter(a => a.badge === b).map(a => a.title).join(' e '); return `<div class="badge ${on ? 'on' : ''}"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="${on ? c : '#d9d3c7'}"/><path d="M24 12l3.5 7.4 8 .9-6 5.4 1.7 8L24 29.8 16.8 33.7l1.7-8-6-5.4 8-.9z" fill="#fff"/></svg><span><b>${n}</b><small>${on ? 'Conquistato' : 'Completa: ' + esc(who)}</small></span></div>`; }).join('');
  setHash(Wd.id); window.scrollTo(0, 0);
}
function worldArt(w) {
  const bg = {
    prato: '<rect width="400" height="220" fill="#bfe8a0"/><circle cx="330" cy="50" r="30" fill="#ffd34d"/><path d="M0 170 Q100 130 200 165 T400 150 V220 H0z" fill="#8fd16b"/>' + [[40, 180], [90, 196], [160, 186], [250, 200], [300, 182], [360, 198]].map(([x, y]) => put(EC.ART.flower, x - 15, y - 34, .34)).join('') + put(EC.ART.strawberry, 300, 120, .5),
    villaggio: '<rect width="400" height="220" fill="#ffe1b8"/><circle cx="60" cy="50" r="26" fill="#fff2c9"/><path d="M0 180 H400 V220 H0z" fill="#d5efbf"/>' + put(EC.ART.oven, 250, 92, 1) + put(EC.ART.tree, 330, 100, .9) + put(EC.ART.tree, 20, 110, .8),
    isola: '<rect width="400" height="220" fill="#8ed3f5"/><circle cx="320" cy="46" r="26" fill="#ffd34d"/><ellipse cx="220" cy="196" rx="200" ry="44" fill="#f6dc9b"/><path d="M0 200 q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V220 H0z" fill="#5fb8ea"/>' + put(EC.ART.palm, 280, 88, 1.1) + put(EC.ART.chest, 330, 140, .6) + put(EC.ART.shell, 90, 160, .4),
    stazione: '<rect width="400" height="220" fill="#1b1f45"/>' + Array.from({length: 40}, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 220}" r="${i % 3 ? 1.2 : 2}" fill="#fff" opacity=".8"/>`).join('') + '<circle cx="330" cy="70" r="34" fill="#7b5cd6"/><ellipse cx="330" cy="70" rx="56" ry="10" fill="none" stroke="#c7b6ff" stroke-width="4"/><rect x="200" y="140" width="160" height="40" rx="12" fill="#3a3f78"/><rect x="250" y="120" width="60" height="30" rx="8" fill="#4a5094"/><rect x="170" y="150" width="30" height="20" fill="#2b9fd8"/><rect x="360" y="150" width="30" height="20" fill="#2b9fd8"/>'
  }[w.id];
  return `<svg viewBox="0 0 400 220" role="img" aria-label="${esc(w.name)}">${bg}<g transform="translate(60 70) scale(1.25)">${EC.bit('happy', w.acc)}</g></svg>`;
}
function show(v) { ['home', 'world', 'play'].forEach(k => $('#' + k).hidden = k !== v); }
function setHash(h) { try { history.replaceState(null, '', location.pathname + '#' + h); } catch (e) { location.hash = h; } }

/* =================== ATTIVITÀ =================== */
async function openAct(a, l = 0) {
  ai = a; li = l; A = Wd.acts[ai]; L = A.levels[li]; fails = 0; hintN = 0; sel = null; abort = true; busy = false; sess = null;
  show('play'); setHash(Wd.id + '-' + A.id);
  $('#aTitle').textContent = A.title; $('#aCon').textContent = `Mondo ${Wd.n} · ${A.con}`;
  renderLv(); $('#aTask').textContent = L.text; $('#aTaskIt').hidden = EC.lang === 'it'; $('#aTaskIt span').textContent = L.text; hideWin();
  const bl = isBlockly(L.type);
  $('#blk').hidden = !bl; $('#pal').hidden = bl; $('#runBtn').hidden = !bl; $('#stepBtn').hidden = !bl;
  $('#codeHd').textContent = bl ? 'Il programma di Bit' : L.type === 'cakefollow' ? "L'algoritmo da seguire" : Wd.n === 1 ? 'Tocca qui' : 'Strumenti';
  $('#codeInfo').textContent = '';
  $('#play').dataset.t = L.type;
  $('#stage').innerHTML = '<g id="lay"></g><g id="bitg" class="bitg"></g>';
  setBusy(false);
  if (bl) {
    $('#codeInfo').textContent = 'Carico i blocchi…';
    await ensureBlockly();
    if (Wd.acts[ai] !== A || A.levels[li] !== L) return;
    loadProgram();
  }
  initState(); draw(); if (!bl) panel(); updateInfo();
  const first = L.debug ? 'Qualcosa non va nel mio programma. Mi aiuti?' : Wd.n === 1 ? L.text : bl ? 'Sono pronto! Dammi i comandi.' : 'Pronto! Leggi la consegna.';
  say(first, L.debug ? 'think' : 'ok'); if (Wd.n === 1) speak(L.text);
}
function renderLv() { $('#lvBtns').innerHTML = A.levels.map((_, k) => `<button data-l="${k}" aria-current="${k === li}">Livello ${k + 1}${starsHtml(starsOf(Wd, A, k))}</button>`).join(''); }
function setBusy(b) { busy = b; ['#runBtn', '#stepBtn', '#hintBtn'].forEach(s => $(s).disabled = b); }
function hideWin() { $('#win').hidden = true; $('#confetti').innerHTML = ''; }

/* stato iniziale per tipo */
function parseMap(m) {
  const rows = m.map, cells = [], shells = []; let goal = m.goal ? [...m.goal] : null;
  rows.forEach((r, y) => [...r].forEach((c, x) => { if (c === 'T') goal = [x, y]; if (c === 'S') shells.push(x + ',' + y); cells.push(c); }));
  return {rows, goal, shells, n: rows.length, bit: m.bit};
}
function initState(mi = 0) {
  const t = L.type;
  if (t === 'grid') S = {x: L.bit[0], y: L.bit[1], apples: (L.apples || []).map(p => p.join(',')), got: 0};
  else if (t === 'pixel') S = {x: L.bit[0], y: L.bit[1], paint: {}};
  else if (t === 'recipe') S = {done: []};
  else if (t === 'cakewrite' || t === 'cakefollow') S = {cake: [], k: 0};
  else if (t === 'maze') { const maps = L.maps || [{map: L.map, bit: L.bit}]; const M = parseMap(maps[mi]); S = {mi, nm: maps.length, M, x: M.bit[0], y: M.bit[1], d: M.bit[2], shells: [...M.shells], trail: [[M.bit[0], M.bit[1]]]}; }
  else if (t === 'draw') S = {x: L.pos[0], y: L.pos[1], h: L.pos[2], segs: []};
  else if (t === 'dress') S = {k: 0};
  else if (t === 'order') S = {placed: [], cards: shuffle(L.seq, li + 2)};
  else if (t === 'direct') S = {x: L.bit[0], y: L.bit[1], moves: 0};
  else if (t === 'pattern') S = {k: L.seq.length - L.hide};
  else if (t === 'weather') S = {r: 0, ok: false};
  else if (t === 'oddone') S = {done: false};
  else if (t === 'binary') S = {round: 0, bits: [0, 0, 0, 0, 0], cells: {}, done: false};
  else if (t === 'flow') S = {fill: {}, cards: shuffle([...Object.values(EC.FLOWS[L.flow].sol), ...EC.FLOWS[L.flow].extra], li + 5), lit: null, bad: []};
  else if (t === 'pseudo') S = {prog: [], avail: shuffle(L.lines.map((_, i) => i), li + 3), res: null};
  else if (t === 'trace') S = {vals: {}, bad: []};
  else if (t === 'sort') S = {arr: [...L.arr], swaps: 0, inv: inversions(L.arr)};
  else if (t === 'guess') S = {lo: 1, hi: L.max, tries: [], secret: 1 + Math.floor(Math.random() * L.max), done: false};
  else if (t === 'logic') S = {...L.start};
  S.mood = 'ok';
}
function shuffle(arr, seed) {
  const a = [...arr]; let s = seed * 9301 + 49297;
  for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  if (a.length > 1 && a.every((v, i) => v === arr[i])) a.push(a.shift());
  return a;
}
const inversions = a => { let n = 0; for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] > a[j]) n++; return n; };

/* =================== DISEGNO DELLA SCENA =================== */
function setBit(x, y, s, extra = '') { const b = $('#bitg'); if (!b) return; b.setAttribute('style', `transform:translate(${x}px,${y}px) scale(${s})`); b.innerHTML = EC.bit(S.mood || 'ok', Wd.acc) + extra; }
function clearBit() { const b = $('#bitg'); if (b) { b.innerHTML = ''; b.removeAttribute('style'); } }
function draw() {
  const lay = $('#lay'); if (!lay) return;
  const f = DRAW[L.type]; lay.innerHTML = f ? f() : '';
}
const DRAW = {
  grid() {
    const n = L.n, c = 500 / n; let h = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) h += `<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}" fill="${EC.tile.m2(x, y)}"/>`;
    (L.trees || []).forEach(([x, y]) => h += put(EC.ART.tree, x * c, y * c, c / 100));
    (L.orto || []).forEach(([x, y]) => h += put(EC.ART.cabbage, x * c, y * c, c / 100));
    h += put(EC.ART.oven, L.goal[0] * c, L.goal[1] * c, c / 100);
    S.apples.forEach(p => { const [x, y] = p.split(',').map(Number); h += put(EC.ART.apple, x * c, y * c, c / 100); });
    setBit(S.x * c, S.y * c, c / 100);
    return h;
  },
  pixel() {
    const n = L.n, c = 500 / n; let h = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const p = S.paint[x + ',' + y]; h += `<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}" fill="${p ? EC.COL[p][0] : '#fff'}" stroke="#e3dccf" stroke-width="2"/>`; }
    h += `<rect x="${S.x * c + 3}" y="${S.y * c + 3}" width="${c - 6}" height="${c - 6}" fill="none" stroke="#1d2340" stroke-width="4" stroke-dasharray="8 6" rx="6"/>`;
    const m = 112, mc = m / n;
    h += `<g transform="translate(${500 - m - 14} 38)"><rect x="-6" y="-26" width="${m + 12}" height="${m + 32}" rx="10" fill="#fff" stroke="#1d2340" stroke-width="2"/>${T(m / 2, -9, 'Modello', {s: 14})}`;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const t = L.target.find(q => q[0] === x && q[1] === y); h += `<rect x="${x * mc}" y="${y * mc}" width="${mc}" height="${mc}" fill="${t ? EC.COL[t[2]][0] : '#fff'}" stroke="#e3dccf"/>`; }
    h += '</g>';
    setBit(S.x * c + c * .15, S.y * c + c * .15, c / 100 * .7);
    return h;
  },
  recipe() { clearBit(); return drawRecipe(); },
  cakewrite() { clearBit(); return drawCake(); },
  cakefollow() { clearBit(); return drawCake(); },
  maze() {
    const M = S.M, n = M.n, c = 500 / n; let h = '';
    M.rows.forEach((r, y) => [...r].forEach((ch, x) => {
      h += ch === '~' ? EC.water(x * c, y * c, c) : `<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}" fill="${EC.tile.m3(x, y)}"/>`;
      if (ch === 'R') h += put(EC.ART.rock, x * c, y * c, c / 100);
      if (ch === 'P') h += put(EC.ART.palm, x * c, y * c, c / 100);
    }));
    if (M.goal) h += put(EC.ART.chest, M.goal[0] * c, M.goal[1] * c, c / 100);
    S.shells.forEach(p => { const [x, y] = p.split(',').map(Number); h += put(EC.ART.shell, x * c + c * .15, y * c + c * .15, c / 100 * .7); });
    if (L.ghost) { const g = ghostPath(); h += `<polyline points="${g.map(([x, y]) => `${x * c + c / 2},${y * c + c / 2}`).join(' ')}" fill="none" stroke="#1d2340" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round" opacity=".55"/>`; }
    if (S.trail.length > 1) h += `<polyline points="${S.trail.map(([x, y]) => `${x * c + c / 2},${y * c + c / 2}`).join(' ')}" fill="none" stroke="#ff7a3d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>`;
    if (S.nm > 1) h += `<rect x="12" y="12" width="150" height="36" rx="18" fill="#fff" stroke="#1d2340" stroke-width="2"/>${T(87, 36, `Mappa ${S.mi + 1} di ${S.nm}`, {s: 15})}`;
    setBit(S.x * c, S.y * c, c / 100, `<g transform="rotate(${S.d * 90} 50 50)"><path d="M50 -10 l13 14 h-26z" fill="#ff7a3d" stroke="#fff" stroke-width="3"/></g>`);
    return h;
  },
  draw() {
    const u = 50; let h = '<rect width="500" height="500" fill="#1b1f45"/>';
    for (let x = 0; x <= 10; x++) for (let y = 0; y <= 10; y++) h += `<circle cx="${x * u}" cy="${y * u}" r="1.6" fill="#4a5094"/>`;
    targetSegs().forEach(([a, b]) => h += `<line x1="${a[0] * u}" y1="${a[1] * u}" x2="${b[0] * u}" y2="${b[1] * u}" stroke="#fff" stroke-opacity=".45" stroke-width="6" stroke-dasharray="10 9" stroke-linecap="round"/>`);
    S.segs.forEach(([a, b]) => h += `<line x1="${a[0] * u}" y1="${a[1] * u}" x2="${b[0] * u}" y2="${b[1] * u}" stroke="#4fe0d0" stroke-width="7" stroke-linecap="round"/>`);
    h += `<rect x="12" y="12" width="176" height="34" rx="17" fill="#2a2f66"/>${T(100, 35, 'Tratteggio = modello', {s: 13, c: '#fff', w: 600})}`;
    setBit(S.x * u - 22, S.y * u - 22, .44, `<g transform="rotate(${S.h} 50 50)"><path d="M50 -14 l14 16 h-28z" fill="#ffd34d" stroke="#1b1f45" stroke-width="3"/></g>`);
    return h;
  },
  dress() {
    clearBit(); const n = L.seq.length, w = 84, gap = 10, x0 = 250 - (n * w + (n - 1) * gap) / 2;
    let h = `<rect width="500" height="500" fill="#d8f3bf"/><path d="M0 400 Q250 360 500 400 V500 H0z" fill="#9bd86f"/>`;
    L.seq.forEach((k, i) => { const x = x0 + i * (w + gap), now = i === S.k, ok = i < S.k; h += `<rect x="${x}" y="16" width="${w}" height="${w}" rx="16" fill="${ok ? '#e7f7dc' : '#fff'}" stroke="${now ? '#f28c28' : ok ? '#2fa84f' : '#cfe6bd'}" stroke-width="${now ? 6 : 3}"/>${EC.clothIcon(k, `x="${x + 10}" y="26" width="${w - 20}" height="${w - 20}"`)}${ok ? `<circle cx="${x + w - 8}" cy="24" r="13" fill="#2fa84f"/><path d="M${x + w - 14} 24 l5 5 l9 -10" stroke="#fff" stroke-width="3.5" fill="none"/>` : ''}`; });
    h += `<g transform="translate(130 130) scale(2.4)">${EC.bit(S.mood, '')}${L.seq.slice(0, S.k).map(k => EC.CLOTH[k][2]).join('')}</g>`;
    return h;
  },
  order() {
    clearBit(); const n = L.seq.length, w = n === 3 ? 130 : 104, gap = 16, x0 = 250 - (n * w + (n - 1) * gap) / 2;
    let h = `<rect width="500" height="500" fill="#fff4e6"/><g transform="translate(190 330) scale(1.2)">${EC.bit(S.mood, Wd.acc)}</g>`;
    L.seq.forEach((_, i) => { const x = x0 + i * (w + gap), p = S.placed[i]; h += `<rect x="${x}" y="90" width="${w}" height="${w}" rx="18" fill="${p ? '#fff' : '#fde7cc'}" stroke="${i === S.placed.length ? '#f28c28' : '#f0c999'}" stroke-width="${i === S.placed.length ? 6 : 3}" ${p ? '' : 'stroke-dasharray="10 8"'}/>${p ? `<svg x="${x + 8}" y="98" width="${w - 16}" height="${w - 16}" viewBox="0 0 100 100">${EC.PIC[p]}</svg>` : T(x + w / 2, 90 + w / 2 + 14, String(i + 1), {s: 40, c: '#f0b77a', w: 800})}`; if (i < n - 1) h += `<path d="M${x + w + 3} ${90 + w / 2} h${gap - 6}" stroke="#f28c28" stroke-width="4" marker-end="url(#ar)"/>`; });
    h += '<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f28c28"/></marker></defs>';
    return h;
  },
  direct() {
    const n = L.n, c = 500 / n; let h = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) h += `<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}" fill="${EC.tile.m1(x, y)}"/>`;
    [[.2, .2], [.75, .7], [.4, .85]].forEach(([fx, fy], i) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if ((x + y + i) % 3 === 0) h += `<circle cx="${(x + fx) * c}" cy="${(y + fy) * c}" r="${c * .03}" fill="${['#fff', '#ff8fb1', '#ffd34d'][i]}"/>`; });
    L.obs.forEach(([x, y, k]) => h += put(EC.ART[k], x * c, y * c, c / 100));
    h += put(EC.ART.strawberry, L.goal[0] * c, L.goal[1] * c, c / 100);
    setBit(S.x * c, S.y * c, c / 100);
    return h;
  },
  pattern() {
    clearBit(); const n = L.seq.length, r = Math.min(30, 420 / n / 2.1), gap = r * 2.05, x0 = 250 - (n - 1) * gap / 2 - 20;
    let h = '<rect width="500" height="500" fill="#e7f7dc"/><path d="M0 360 Q250 330 500 360 V500 H0z" fill="#9bd86f"/>' + put(EC.ART.flower, 30, 300, .9) + put(EC.ART.flower, 400, 310, .8);
    L.seq.forEach((c, i) => { const x = x0 + i * gap, y = 230 + Math.sin(i * .9) * 14, shown = i < S.k; h += shown ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${EC.COL[c][0]}" stroke="rgba(0,0,0,.18)" stroke-width="3"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .22}" fill="#fff" opacity=".5"/><path d="M${x - r * .4} ${y + r} l-4 14 M${x + r * .4} ${y + r} l4 14" stroke="#4a3a2a" stroke-width="3"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#d6457a" stroke-width="4" stroke-dasharray="7 6"/>${T(x, y + 9, '?', {s: 26, c: '#d6457a', w: 800})}`; });
    const hx = x0 + n * gap, hy = 226;
    h += `<circle cx="${hx}" cy="${hy}" r="${r * 1.25}" fill="#9bd86f" stroke="#4f9a44" stroke-width="3"/><circle cx="${hx + r * .35}" cy="${hy - r * .3}" r="${r * .28}" fill="#fff"/><circle cx="${hx + r * .42}" cy="${hy - r * .3}" r="${r * .13}" fill="#1d2340"/><path d="M${hx + r * .1} ${hy + r * .45} q${r * .4} ${r * .3} ${r * .8} 0" stroke="#1d2340" stroke-width="3" fill="none"/><path d="M${hx} ${hy - r * 1.2} l-8 -22 M${hx + r * .5} ${hy - r * 1.1} l8 -20" stroke="#4a3a2a" stroke-width="3"/>`;
    return h;
  },
  weather() {
    clearBit(); const w = L.rounds[Math.min(S.r, L.rounds.length - 1)];
    let h = '<rect width="500" height="500" fill="#fff4e6"/><rect x="0" y="400" width="500" height="100" fill="#e9c79c"/>';
    h += `<rect x="190" y="40" width="270" height="250" rx="16" fill="${w === 'sole' ? '#bfe8ff' : w === 'neve' ? '#dfe7f2' : '#b9c9dd'}" stroke="#a0612e" stroke-width="12"/><svg x="215" y="55" width="220" height="220" viewBox="0 0 100 100">${EC.WEATHER[w][1]}</svg>`;
    h += `<g transform="translate(30 220) scale(1.8)">${EC.bit(S.mood, '')}</g>`;
    if (S.ok) { const o = EC.NEED[w]; h += `<svg x="120" y="260" width="110" height="110" viewBox="0 0 100 100">${EC.OBJ[o][1]}</svg>`; }
    L.rounds.forEach((_, i) => h += `<circle cx="${250 - (L.rounds.length - 1) * 14 + i * 28}" cy="460" r="9" fill="${i < S.r ? '#2fa84f' : i === S.r ? '#f28c28' : '#fff'}" stroke="#a0612e" stroke-width="2"/>`);
    return h;
  },
  oddone() {
    clearBit(); const arr = S.done ? L.fixed : L.shown, n = arr.length, w = n === 3 ? 130 : 104, gap = 14, x0 = 250 - (n * w + (n - 1) * gap) / 2;
    let h = `<rect width="500" height="500" fill="#e3f6f3"/><g transform="translate(190 300) scale(1.3)">${EC.bit(S.done ? 'happy' : 'think', Wd.acc)}</g>`;
    if (!S.done) h += `<path d="M290 300 q40 -40 70 -20" stroke="#17a397" stroke-width="4" fill="none" stroke-dasharray="6 6"/>${T(390, 290, '?', {s: 60, c: '#17a397', w: 800})}`;
    arr.forEach((p, i) => { const x = x0 + i * (w + gap); h += `<rect x="${x}" y="70" width="${w}" height="${w}" rx="18" fill="#fff" stroke="${S.done ? '#2fa84f' : '#9fd8cf'}" stroke-width="4"/><svg x="${x + 8}" y="78" width="${w - 16}" height="${w - 16}" viewBox="0 0 100 100">${EC.PIC[p]}</svg>${T(x + 18, 98, String(i + 1), {s: 18, c: '#17a397'})}`; });
    return h;
  },
  binary() {
    clearBit(); let h = '<rect width="500" height="500" fill="#efeaff"/>';
    if (L.mode === 'cards') {
      const t = L.targets[Math.min(S.round, L.targets.length - 1)], vals = [16, 8, 4, 2, 1], sum = S.bits.reduce((s, b, i) => s + b * vals[i], 0);
      h += T(250, 60, `Forma il numero ${t}`, {s: 30, w: 800, c: '#4a30a8'});
      vals.forEach((v, i) => { const x = 22 + i * 94, up = S.bits[i]; h += `<rect x="${x}" y="100" width="82" height="120" rx="12" fill="${up ? '#fff' : '#5b45c2'}" stroke="#4a30a8" stroke-width="3"/>`; if (up) { const cols = v >= 8 ? 4 : v >= 2 ? 2 : 1; for (let k = 0; k < v; k++) { const cx = x + 41 + ((k % cols) - (cols - 1) / 2) * 16, cy = 160 + (Math.floor(k / cols) - (Math.ceil(v / cols) - 1) / 2) * 14; h += `<circle cx="${cx}" cy="${cy}" r="5.5" fill="#1d2340"/>`; } } else h += T(x + 41, 172, '?', {s: 40, c: '#c7b6ff', w: 800}); h += T(x + 41, 250, String(v), {s: 16, c: '#4a30a8'}) + T(x + 41, 296, String(up), {s: 34, c: up ? '#1d2340' : '#9c8fd6', w: 800}); });
      h += T(250, 360, `Puntini: ${sum}`, {s: 24, c: sum === t ? '#2fa84f' : '#1d2340'}) + T(250, 400, `Codice: ${S.bits.join('')}`, {s: 20, w: 600});
      L.targets.forEach((_, i) => h += `<circle cx="${226 + i * 24}" cy="450" r="8" fill="${i < S.round ? '#2fa84f' : i === S.round ? '#7b5cd6' : '#fff'}" stroke="#4a30a8" stroke-width="2"/>`);
    } else if (L.mode === 'decode') {
      h += '<rect x="30" y="24" width="440" height="270" rx="18" fill="#f6e3b4" stroke="#a0612e" stroke-width="4"/>' + T(250, 62, 'Messaggio dei pirati', {s: 22, w: 800, c: '#6e3e18'});
      [...L.word].forEach((ch, i) => { const code = (ch.charCodeAt(0) - 64).toString(2).padStart(5, '0'); h += T(170, 110 + i * 46, code, {s: 30, w: 800, c: '#1d2340'}) + T(270, 110 + i * 46, '→', {s: 26, c: '#a0612e'}) + T(330, 110 + i * 46, S.done ? ch : '?', {s: 30, w: 800, c: S.done ? '#2fa84f' : '#a0612e'}); });
      h += T(250, 330, 'Valori delle cifre: 16 · 8 · 4 · 2 · 1', {s: 16, c: '#4a30a8'});
      const ab = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; [...ab].forEach((c, i) => { const x = 34 + (i % 9) * 48, y = 370 + Math.floor(i / 9) * 40; h += `<rect x="${x}" y="${y - 22}" width="44" height="32" rx="6" fill="#fff" stroke="#c7b6ff"/>${T(x + 22, y, `${c} ${i + 1}`, {s: 13, w: 600})}`; });
    } else {
      const n = L.rows.length, c = 52, x0 = 250 - n * c / 2, y0 = 70;
      h += T(250, 46, S.done ? 'Una barca a vela!' : 'Tocca le caselle: 1 = nero', {s: 20, w: 700, c: '#4a30a8'});
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const on = S.cells[x + ',' + y]; h += `<rect data-cell="${x},${y}" x="${x0 + x * c}" y="${y0 + y * c}" width="${c}" height="${c}" fill="${on ? (S.done ? (y >= 4 ? '#a0612e' : '#e5413b') : '#1d2340') : '#fff'}" stroke="#c7b6ff" stroke-width="2" style="cursor:pointer"/>`; }
      if (S.done) h += `<path d="M0 ${y0 + n * c + 10} q40 -12 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#3d8fe0" stroke-width="6" fill="none"/>`;
    }
    return h;
  },
  flow() { clearBit(); return drawFlow(); },
  pseudo() {
    clearBit(); let h = '<rect width="500" height="500" fill="#1b1f45"/><rect x="20" y="20" width="460" height="460" rx="20" fill="#232a5a" stroke="#4a5094" stroke-width="3"/>' + T(250, 60, L.name, {s: 22, c: '#fff', w: 800}) + T(250, 88, 'Dati di prova del computer di bordo', {s: 14, c: '#c7b6ff', w: 500});
    L.data.forEach((d, i) => { const y = 130 + i * 100, r = S.res && S.res[i]; h += `<rect x="40" y="${y}" width="420" height="82" rx="12" fill="#2a3170"/>` + T(56, y + 30, 'Dati: ' + d.join(', '), {a: 'start', s: 16, c: '#fff', w: 600}) + T(56, y + 62, 'Atteso: ' + fmt(L.ref(d)), {a: 'start', s: 15, c: '#c7b6ff', w: 500}) + T(270, y + 62, 'Ottenuto: ' + (r ? r.got : '—'), {a: 'start', s: 15, c: r ? (r.ok ? '#7ef0a0' : '#ff9c9c') : '#8890c8', w: 600}) + (r ? T(440, y + 46, r.ok ? '✓' : '✗', {s: 30, c: r.ok ? '#7ef0a0' : '#ff9c9c', w: 800}) : ''); });
    return h;
  },
  trace() {
    clearBit(); let h = '<rect width="500" height="500" fill="#fdeef4"/>' + T(250, 50, 'La memoria del computer', {s: 22, w: 800, c: '#9c2d5a'});
    const vars = L.cols.slice(1).concat(L.cols[0] === 'i' ? ['i'] : []), last = lastRow();
    vars.forEach((v, i) => { const x = 60 + i * 210; h += `<path d="M${x} 110 h160 v150 h-160z" fill="#fff" stroke="#d6457a" stroke-width="4"/><path d="M${x} 110 l20 -24 h160 l-20 24z M${x + 160} 110 l20 -24 v150 l-20 24z" fill="#f7c6d3" stroke="#d6457a" stroke-width="4"/>${T(x + 80, 160, v, {s: 28, w: 800, c: '#9c2d5a'})}${T(x + 80, 225, last[v] !== undefined ? String(last[v]) : '?', {s: 46, w: 800})}`; });
    h += T(250, 320, 'Ogni variabile è una scatola con un nome.', {s: 16, w: 500, c: '#5b6076'}) + T(250, 346, 'Un nuovo valore sostituisce quello di prima.', {s: 16, w: 500, c: '#5b6076'});
    h += `<g transform="translate(200 370) scale(1.1)">${EC.bit(S.mood, Wd.acc)}</g>`;
    return h;
  },
  sort() {
    clearBit(); const n = S.arr.length, w = Math.min(70, 400 / n - 12), gap = (460 - n * w) / (n - 1), mx = Math.max(...S.arr);
    let h = '<rect width="500" height="500" fill="#1b1f45"/><rect x="0" y="380" width="500" height="120" fill="#3a3f78"/>';
    S.arr.forEach((v, i) => { const x = 20 + i * (w + gap), hh = 40 + v / mx * 260, ok = sorted(S.arr); h += `<rect x="${x}" y="${380 - hh}" width="${w}" height="${hh}" rx="6" fill="${ok ? '#2fa84f' : ['#f28c28', '#2b9fd8', '#d6457a', '#c99700', '#7b5cd6', '#17a397', '#e5413b', '#3d6fe0'][v % 8]}" stroke="#fff" stroke-width="2"/>${T(x + w / 2, 372, String(v), {s: 20, c: '#fff', w: 800})}`; if (i < n - 1) h += `<g data-sw="${i}" style="cursor:pointer"><circle cx="${x + w + gap / 2}" cy="430" r="${Math.min(22, gap / 2 + 10)}" fill="#fff"/>${T(x + w + gap / 2, 437, '⇄', {s: 20, c: '#4a30a8', w: 800})}</g>`; });
    return h;
  },
  guess() {
    clearBit(); const x = v => 40 + (v - 1) / (L.max - 1) * 420;
    let h = '<rect width="500" height="500" fill="#e3f4fc"/>' + T(250, 60, `Un numero da 1 a ${L.max}`, {s: 24, w: 800, c: '#136f9e'});
    h += `<rect x="40" y="150" width="420" height="40" rx="20" fill="#cfd8e6"/><rect x="${x(S.lo) - 6}" y="150" width="${Math.max(12, x(S.hi) - x(S.lo) + 12)}" height="40" rx="20" fill="#2b9fd8"/>`;
    h += T(40, 220, '1', {s: 14}) + T(460, 220, String(L.max), {s: 14});
    S.tries.forEach((t, i) => h += `<path d="M${x(t.v)} 140 l-8 -16 h16z" fill="${t.r === 0 ? '#2fa84f' : '#e5413b'}"/>${T(x(t.v), 116 - (i % 2) * 18, String(t.v), {s: 13})}`);
    const lastT = S.tries[S.tries.length - 1];
    h += T(250, 290, S.done ? `Trovato: ${S.secret}!` : lastT ? (lastT.r > 0 ? 'Più grande!' : 'Più piccolo!') : 'Fai il primo tentativo', {s: 34, w: 800, c: S.done ? '#2fa84f' : '#1d2340'});
    h += T(250, 330, `Numeri ancora possibili: ${S.done ? 1 : S.hi - S.lo + 1}`, {s: 17, w: 500, c: '#5b6076'}) + T(250, 358, `Tentativi: ${S.tries.length} · per 3 stelle: ${L.opt} o meno`, {s: 17, w: 500, c: '#5b6076'});
    h += `<g transform="translate(205 380) scale(1)">${EC.bit(S.done ? 'happy' : 'think', Wd.acc)}</g>`;
    return h;
  },
  logic() {
    clearBit(); const f = (a, b) => (S.na ? !a : a) === undefined ? false : (S.op === 'E' ? ((S.na ? !a : a) && (S.nb ? !b : b)) : ((S.na ? !a : a) || (S.nb ? !b : b)));
    let h = '<rect width="500" height="500" fill="#e3f6f3"/>' + T(250, 44, L.door, {s: 20, w: 800, c: '#0f6e64'});
    const rows = [[true, true], [true, false], [false, true], [false, false]];
    const cx = [100, 210, 320, 420];
    [L.vars[0], L.vars[1], 'deve aprirsi?', 'la tua regola'].forEach((v, i) => { const ls = wrap(v, 14); ls.forEach((l, j) => h += T(cx[i], 96 - (ls.length - 1) * 7 + j * 14, l, {s: 12})); });
    const icon = v => v ? '<path d="M-10 0 l7 7 l13 -14" stroke="#2fa84f" stroke-width="5" fill="none" stroke-linecap="round"/>' : '<path d="M-8 -8 l16 16 M8 -8 l-16 16" stroke="#e5413b" stroke-width="5" stroke-linecap="round"/>';
    rows.forEach(([a, b], i) => { const y = 140 + i * 74, want = L.rule(a, b), got = f(a, b); h += `<rect x="30" y="${y - 30}" width="440" height="62" rx="12" fill="#fff" stroke="${want === got ? '#9fd8cf' : '#ff9c9c'}" stroke-width="3"/><g transform="translate(${cx[0]} ${y})">${icon(a)}</g><g transform="translate(${cx[1]} ${y})">${icon(b)}</g>${T(cx[2], y + 6, want ? 'sì' : 'no', {s: 18})}<circle cx="${cx[3]}" cy="${y}" r="16" fill="${got ? '#2fa84f' : '#cfd8e6'}" stroke="#1d2340" stroke-width="2"/>`; });
    h += T(250, 450, 'Verde = la porta si apre', {s: 15, w: 500, c: '#5b6076'});
    return h;
  }
};
const fmt = a => a.map(v => Number.isFinite(v) ? Math.round(v * 100) / 100 : v === undefined ? 'nulla' : String(v)).join(', ') || 'nulla';
const sorted = a => a.every((v, i) => i === 0 || a[i - 1] <= v);
function lastRow() { const o = {}; L.rows.forEach((r, i) => { const v = S.vals[i]; if (v !== undefined && v !== '') { if (L.cols[0] === 'i') o.i = r[0]; o[L.cols[1]] = v; } }); return o; }

function drawRecipe() {
  const d = S.done, has = k => d.includes(k);
  let h = '<rect width="500" height="500" fill="#fff4e6"/><rect x="0" y="300" width="500" height="200" fill="#e9c79c"/><rect x="0" y="292" width="500" height="16" fill="#d6a86f"/><rect x="330" y="40" width="120" height="90" rx="8" fill="#bfe8ff" stroke="#a0612e" stroke-width="8"/>';
  h += `<g transform="translate(20 170) scale(1.2)">${EC.bit(S.mood, Wd.acc)}</g>`;
  const cx = 300;
  if (L.dish === 'panino') {
    if (has('lava')) h += '<g fill="#bfe3ff"><circle cx="90" cy="150" r="9"/><circle cx="118" cy="132" r="7"/><circle cx="70" cy="128" r="6"/></g>';
    if (has('piatto')) h += `<ellipse cx="${cx}" cy="292" rx="120" ry="24" fill="#fff" stroke="#c9d3dc" stroke-width="3"/>`;
    if (has('pane')) h += `<rect x="${cx - 90}" y="250" width="180" height="34" rx="14" fill="#f3d39b" stroke="#c8913f" stroke-width="5"/>`;
    if (has('spalma')) h += `<path d="M${cx - 84} 252 q20 -12 42 0 q20 -12 42 0 q20 -12 42 0 q20 -12 42 0 v-8 h-168z" fill="#d7263d"/>`;
    if (has('pane') && !has('chiudi')) h += `<rect x="${cx + 100}" y="250" width="80" height="34" rx="14" fill="#f3d39b" stroke="#c8913f" stroke-width="5" transform="rotate(8 ${cx + 140} 267)"/>`;
    if (has('chiudi')) h += `<rect x="${cx - 90}" y="210" width="180" height="34" rx="14" fill="#f3d39b" stroke="#c8913f" stroke-width="5"/>`;
  }
  if (L.dish === 'spremuta') {
    if (has('arance') && !has('taglia')) h += `<circle cx="${cx - 40}" cy="260" r="34" fill="#ff9d1a"/><circle cx="${cx + 40}" cy="262" r="34" fill="#ff9d1a"/><circle cx="${cx - 52}" cy="248" r="6" fill="#ffd08a"/>`;
    if (has('taglia') && !has('spremi')) [-90, -30, 30, 90].forEach(o => h += `<path d="M${cx + o - 28} 290 a28 28 0 0156 0z" fill="#ff9d1a"/><path d="M${cx + o - 20} 290 a20 20 0 0140 0z" fill="#ffd08a"/>`);
    if (has('spremi')) h += `<path d="M${cx - 150} 250 h90 l-14 42 h-62z" fill="#fff" stroke="#c9d3dc" stroke-width="3"/><path d="M${cx - 140} 262 h70 l-8 22 h-54z" fill="#ffb347"/>`;
    if (has('versa')) h += `<path d="M${cx + 10} 180 h90 l-12 112 h-66z" fill="#fff" stroke="#c9d3dc" stroke-width="4"/><path d="M${cx + 18} 210 h74 l-9 78 h-56z" fill="#ff9d1a"/>`;
    if (has('cannuccia')) h += `<path d="M${cx + 70} 240 L${cx + 100} 130 h26" stroke="#ff5a8a" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  }
  if (L.dish === 'macedonia') {
    const fr = !has('pezzi');
    if (fr) { h += `<circle cx="${cx - 60}" cy="262" r="28" fill="#e5413b"/><circle cx="${cx + 60}" cy="262" r="26" fill="#9bd86f"/>`; h += has('sbuccia') ? `<path d="M${cx - 30} 290 q40 0 60 -60" stroke="#fff3b0" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M${cx + 20} 292 l-22 -10 l10 -20" fill="#ffe14d"/>` : `<path d="M${cx - 30} 290 q40 0 60 -60" stroke="#ffe14d" stroke-width="20" fill="none" stroke-linecap="round"/>`; }
    if (has('lavaf') && fr) h += `<g fill="#bfe3ff"><circle cx="${cx - 70}" cy="220" r="7"/><circle cx="${cx + 70}" cy="218" r="6"/><circle cx="${cx}" cy="206" r="6"/></g>`;
    if (has('pezzi') && !has('ciotola')) for (let k = 0; k < 9; k++) h += `<rect x="${cx - 110 + k * 24}" y="${266 + (k % 2) * 10}" width="18" height="18" rx="4" fill="${['#e5413b', '#ffe14d', '#9bd86f'][k % 3]}"/>`;
    if (has('ciotola')) { h += `<path d="M${cx - 110} 220 h220 a110 76 0 01-220 0z" fill="#fff" stroke="#c9d3dc" stroke-width="4"/>`; for (let k = 0; k < 8; k++) h += `<rect x="${cx - 86 + k * 22}" y="${208 + (k % 3) * 4}" width="18" height="18" rx="4" fill="${['#e5413b', '#ffe14d', '#9bd86f'][k % 3]}"/>`; }
    if (has('limone')) h += `<ellipse cx="${cx + 120}" cy="160" rx="26" ry="18" fill="#ffe14d"/><circle cx="${cx + 104}" cy="192" r="5" fill="#ffe14d"/>`;
    if (has('mescola')) h += `<path d="M${cx + 40} 120 L${cx - 10} 222" stroke="#c8913f" stroke-width="10" stroke-linecap="round"/><path d="M${cx - 60} 196 q40 -20 80 0" stroke="#fff" stroke-width="4" fill="none"/>`;
  }
  const ks = Object.keys(L.steps), w = 500 / ks.length;
  ks.forEach((k, i) => { const on = has(k); h += `<g transform="translate(${i * w + w / 2 - 34} 352)"><rect width="68" height="68" rx="14" fill="${on ? '#8a5cd6' : '#fff'}" stroke="#8a5cd6" stroke-width="3"/>${on ? `<image href="${EC.RC[k][1]}" x="10" y="10" width="48" height="48"/>` : T(34, 45, '?', {s: 26, c: '#8a5cd6', w: 800})}</g>`; });
  return h + T(250, 460, 'Passi completati', {s: 16, w: 600, c: '#5b4430'});
}
function cakeSvg(layers, cx, by, sc) {
  let h = `<ellipse cx="${cx}" cy="${by + 6 * sc}" rx="${150 * sc}" ry="${18 * sc}" fill="#fff" stroke="#c9d3dc" stroke-width="${3 * sc}"/>`;
  let y = by, w = 240 * sc; const decos = [];
  layers.forEach(([t, v], i) => {
    if (t === 'base') { if (layers.slice(0, i).some(q => q[0] === 'base')) w *= .74; const hh = 50 * sc; y -= hh; h += `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${hh}" rx="${8 * sc}" fill="${EC.CAKE.base[v][0]}" stroke="rgba(0,0,0,.15)" stroke-width="${2 * sc}"/>`; }
    if (t === 'crema') { const hh = 16 * sc; y -= hh; h += `<rect x="${cx - w / 2 - 4 * sc}" y="${y}" width="${w + 8 * sc}" height="${hh}" rx="${8 * sc}" fill="${EC.CAKE.crema[v][0]}" stroke="rgba(0,0,0,.18)" stroke-width="${2 * sc}"/>`; }
    if (t === 'deco') decos.push(v);
  });
  decos.forEach((d, i) => { const x = cx - (decos.length - 1) * 26 * sc + i * 52 * sc; h += `<g transform="translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})">${EC.decoArt(d, x, y)}</g>`; });
  return h;
}
function drawCake() {
  let h = '<rect width="500" height="500" fill="#fdeef2"/><rect x="0" y="380" width="500" height="120" fill="#e9c79c"/><rect x="0" y="372" width="500" height="14" fill="#d6a86f"/>';
  h += `<g transform="translate(10 250) scale(1.1)">${EC.bit(S.mood, Wd.acc)}</g>` + cakeSvg(S.cake, 300, 372, 1);
  if (L.type === 'cakewrite') h += `<rect x="330" y="14" width="156" height="150" rx="12" fill="#fff" stroke="#1d2340" stroke-width="2"/>${T(408, 38, 'Modello', {s: 14})}` + cakeSvg(L.target, 408, 150, .42);
  return h;
}
function wrap(t, n = 15) { t = EC.tr(t); if (!t.includes(' ')) { const c = /[\u3000-\u9fff]/.test(t) ? Math.ceil(n / 2) : n, o = []; for (let i = 0; i < t.length; i += c) o.push(t.slice(i, i + c)); return o; } const out = []; let cur = ''; t.split(' ').forEach(w => { if ((cur + ' ' + w).trim().length > n) { if (cur) out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); if (cur) out.push(cur); return out; }
function drawFlow() {
  const F = EC.FLOWS[L.flow], N = F.nodes; let h = '<rect width="500" height="500" fill="#fff6ec"/><defs><marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#5b4430"/></marker></defs>';
  const box = k => { const [t, x, y] = N[k]; return t === 'dec' ? {x, y, w: 150, h: 70} : t === 'act' ? {x, y, w: 150, h: 56} : {x, y, w: 110, h: 40}; };
  F.edges.forEach(([a, b, lab, kind]) => {
    const A1 = box(a), B1 = box(b); let p;
    if (kind === 'loop') p = `M${A1.x} ${A1.y - A1.h / 2} V${B1.y} H${B1.x + B1.w / 2}`;
    else if (kind === 'down') p = `M${A1.x} ${A1.y + A1.h / 2} V${B1.y} H${B1.x + B1.w / 2}`;
    else if (kind === 'loopR') p = `M${A1.x + A1.w / 2} ${A1.y} H475 V${B1.y} H${B1.x + B1.w / 2}`;
    else if (kind === 'loopL') p = `M${A1.x} ${A1.y + A1.h / 2} V458 H475 V${B1.y} H${B1.x + B1.w / 2}`;
    else if (Math.abs(A1.y - B1.y) < 5) p = A1.x < B1.x ? `M${A1.x + A1.w / 2} ${A1.y} H${B1.x - B1.w / 2}` : `M${A1.x - A1.w / 2} ${A1.y} H${B1.x + B1.w / 2}`;
    else if (Math.abs(A1.x - B1.x) < 5) p = `M${A1.x} ${A1.y + A1.h / 2} V${B1.y - B1.h / 2}`;
    else p = `M${A1.x} ${A1.y + A1.h / 2} V${B1.y - B1.h / 2 - 16} H${B1.x} V${B1.y - B1.h / 2}`;
    h += `<path d="${p}" fill="none" stroke="#5b4430" stroke-width="3" marker-end="url(#fa)"/>`;
    if (lab) { const hor = Math.abs(A1.y - B1.y) < 5; h += T(hor ? (A1.x < B1.x ? A1.x + A1.w / 2 + 4 : A1.x - A1.w / 2 - 4) : A1.x + 10, hor ? A1.y - 10 : A1.y + A1.h / 2 + 16, lab, {s: 14, c: lab === 'sì' ? '#2fa84f' : '#e5413b', w: 800, a: hor ? (A1.x < B1.x ? 'start' : 'end') : 'start'}); }
  });
  Object.entries(N).forEach(([k, [t, x, y, lab]]) => {
    const b = box(k), lit = S.lit === k || S.lit === +k, bad = S.bad.includes(k);
    const fill = lit ? '#ffd34d' : bad ? '#ffd6d6' : '#fff', st = bad ? '#e5413b' : t === 'dec' ? '#e07a10' : '#1d2340';
    const shape = t === 'dec' ? `<path d="M${x} ${y - 35} L${x + 75} ${y} L${x} ${y + 35} L${x - 75} ${y}Z" fill="${fill}" stroke="${st}" stroke-width="3"/>` : t === 'act' ? `<rect x="${x - 75}" y="${y - 28}" width="150" height="56" rx="6" fill="${fill}" stroke="${st}" stroke-width="3"/>` : `<rect x="${x - 55}" y="${y - 20}" width="110" height="40" rx="20" fill="${lit ? '#ffd34d' : '#1d2340'}"/>`;
    let txt;
    if (lab) txt = T(x, y + 5, lab, {s: 15, c: lit ? '#1d2340' : '#fff'});
    else { const f = S.fill[k]; if (f) { const ls = wrap(f, t === 'dec' ? 13 : 17); txt = ls.map((l, i) => T(x, y + 5 + (i - (ls.length - 1) / 2) * 16, l, {s: 13, w: 600})).join(''); } else txt = T(x, y + 7, String(k), {s: 22, c: '#c9a27a', w: 800}); }
    h += `<g ${lab ? '' : `data-slot="${k}" style="cursor:pointer"`}>${shape}${txt}${!lab && sel !== null && !S.fill[k] ? `<rect x="${x - 75}" y="${y - 35}" width="150" height="70" fill="none" stroke="#2b9fd8" stroke-width="3" stroke-dasharray="6 5" rx="8"/>` : ''}</g>`;
  });
  return h;
}

/* =================== PANNELLI (attività senza Blockly) =================== */
function panel() {
  const p = $('#pal'), t = L.type; let h = '';
  if (t === 'dress') h = `<div class="grid3 lg">${L.pal.map(k => `<button class="tile" data-k="${k}" aria-label="${EC.CLOTH[k][0]}">${EC.clothIcon(k)}</button>`).join('')}</div>`;
  else if (t === 'order') h = `<div class="grid3 lg">${S.cards.filter(c => !S.placed.includes(c)).map(c => `<button class="tile pic" data-c="${c}" aria-label="figura"><svg viewBox="0 0 100 100" aria-hidden="true">${EC.PIC[c]}</svg></button>`).join('')}</div>`;
  else if (t === 'direct') h = `<div class="pad">${['su', 'sinistra', 'destra', 'giu'].map(d => `<button class="arrow a-${d}" data-d="${d}" aria-label="${d === 'giu' ? 'giù' : d}"><svg viewBox="0 0 40 40" aria-hidden="true"><g transform="rotate(${{su: 0, destra: 90, giu: 180, sinistra: 270}[d]} 20 20)"><path d="M20 4 L35 20 H26 V36 H14 V20 H5 Z" fill="#fff"/></g></svg></button>`).join('')}</div><p class="cnt">Passi: <b>${S.moves}</b></p>`;
  else if (t === 'pattern') h = `<div class="grid2 lg">${L.colors.map(c => `<button class="tile dot" data-c="${c}" aria-label="${EC.COL[c][1]}"><span style="background:${EC.COL[c][0]}"></span></button>`).join('')}</div>`;
  else if (t === 'weather') h = `<div class="grid2 lg">${L.objs.map(o => `<button class="tile" data-o="${o}" aria-label="${EC.OBJ[o][0]}"><svg viewBox="0 0 100 100" aria-hidden="true">${EC.OBJ[o][1]}</svg></button>`).join('')}</div>`;
  else if (t === 'oddone') h = `<p class="pl">Tocca la figura sbagliata:</p><div class="row lg">${L.shown.map((c, i) => `<button class="tile pic" data-i="${i}" aria-label="figura ${i + 1}" ${S.done ? 'disabled' : ''}><svg viewBox="0 0 100 100" aria-hidden="true">${EC.PIC[c]}</svg><span class="num">${i + 1}</span></button>`).join('')}</div>`;
  else if (t === 'cakefollow') { const k = S.k; const PIECES = cakePieces(); h = `<ol class="algo">${L.algo.map((s, i) => `<li class="${i < k ? 'ok' : i === k ? 'now' : ''}"><span>${i + 1}</span>${stepText(s)}</li>`).join('')}</ol><div class="pieces">${PIECES.map((p, i) => `<button class="piece" data-p="${i}"><svg viewBox="0 0 60 44" aria-hidden="true">${pieceArt(p)}</svg>${pieceName(p)}</button>`).join('')}</div>`; }
  else if (t === 'binary') {
    if (L.mode === 'cards') h = `<p class="pl">Tocca le carte per girarle.</p><div class="row">${[16, 8, 4, 2, 1].map((v, i) => `<button class="chip ${S.bits[i] ? 'on' : ''}" data-b="${i}" aria-pressed="${!!S.bits[i]}">${v}</button>`).join('')}</div><button class="big go" id="chk">Controlla</button>`;
    else if (L.mode === 'decode') h = `<p class="pl">Scrivi una lettera per ogni codice.</p><div class="row">${[...L.word].map((_, i) => `<label class="lt">${i + 1}<input maxlength="1" data-i="${i}" autocomplete="off" autocapitalize="characters" aria-label="Lettera ${i + 1}"></label>`).join('')}</div><button class="big go" id="chk">Controlla</button>`;
    else h = `<p class="pl">Il codice, riga per riga:</p><ol class="code">${L.rows.map(r => `<li>${r.split('').join(' ')}</li>`).join('')}</ol><button class="big go" id="chk">Controlla il disegno</button>`;
  }
  else if (t === 'flow') h = `<p class="pl">${sel === null ? 'Tocca una carta…' : '…poi tocca una casella numerata nel diagramma.'}</p><div class="cards2">${S.cards.map((c, i) => { const used = Object.values(S.fill).includes(c); return `<button class="fcard ${sel === i ? 'sel' : ''} ${used ? 'used' : ''}" data-i="${i}">${esc(c)}</button>`; }).join('')}</div><button class="big go" id="chk" ${Object.keys(S.fill).length < Object.keys(EC.FLOWS[L.flow].sol).length ? 'disabled' : ''}>Prova il diagramma</button>`;
  else if (t === 'pseudo') h = `<p class="pl">Righe disponibili: tocca per aggiungere</p><div class="avail">${S.avail.map(i => `<button class="pline" data-add="${i}">${esc(L.lines[i].t)}</button>`).join('') || '<em>Nessuna</em>'}</div><p class="pl">Il tuo programma</p><ol class="prog">${S.prog.map((i, k) => `<li style="--ind:${L.lines[i].ind}"><code>${esc(L.lines[i].t)}</code><span><button data-up="${k}" aria-label="Su">↑</button><button data-dn="${k}" aria-label="Giù">↓</button><button data-rm="${k}" aria-label="Togli">✕</button></span></li>`).join('') || '<li class="empty">Ancora vuoto</li>'}</ol><button class="big go" id="chk" ${S.prog.length ? '' : 'disabled'}>Esegui sui dati di prova</button>`;
  else if (t === 'trace') h = `<pre class="pcode">${L.prog.map(esc).join('\n')}</pre><table class="ttab"><thead><tr>${L.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${L.rows.map((r, i) => `<tr><td>${r[0]}</td><td><input inputmode="numeric" data-r="${i}" value="${esc(S.vals[i] ?? '')}" class="${S.bad.includes(i) ? 'bad' : ''}" aria-label="${L.cols[1]} al giro ${r[0]}"></td></tr>`).join('')}</tbody></table>${L.final !== undefined ? `<label class="fin">Che cosa scrive il programma? <input inputmode="numeric" data-r="f" value="${esc(S.vals.f ?? '')}" class="${S.bad.includes('f') ? 'bad' : ''}"></label>` : ''}<button class="big go" id="chk">Controlla</button>`;
  else if (t === 'sort') h = `<div class="stat"><div><b>${S.swaps}</b><small>scambi</small></div><div><b>${S.inv}</b><small>record da battere</small></div></div><p class="pl">Tocca ⇄ tra due contenitori per scambiarli.</p><div class="row">${S.arr.slice(0, -1).map((_, i) => `<button class="chip" data-sw="${i}">${i + 1} ⇄ ${i + 2}</button>`).join('')}</div>`;
  else if (t === 'guess') h = `<form id="gform" class="gform"><label for="gin">Il tuo numero</label><input id="gin" type="number" min="1" max="${L.max}" inputmode="numeric" ${S.done ? 'disabled' : ''}><button class="big go" ${S.done ? 'disabled' : ''}>Prova</button></form><ol class="tries">${S.tries.map(t => `<li>${t.v}: ${t.r === 0 ? 'trovato!' : t.r > 0 ? 'più grande' : 'più piccolo'}</li>`).join('')}</ol>`;
  else if (t === 'logic') h = `<p class="pl">Costruisci la regola della porta:</p><div class="expr"><button class="tog ${S.na ? 'on' : ''}" data-x="na">NON</button><span class="var">${esc(L.vars[0])}</span><button class="tog op" data-x="op">${S.op}</button><button class="tog ${S.nb ? 'on' : ''}" data-x="nb">NON</button><span class="var">${esc(L.vars[1])}</span></div><p class="pl">Regola: <b data-notr>${S.na ? esc(EC.tr('NON')) + ' ' : ''}${esc(EC.tr(L.vars[0]))} ${esc(EC.tr(S.op))} ${S.nb ? esc(EC.tr('NON')) + ' ' : ''}${esc(EC.tr(L.vars[1]))}</b></p><button class="big go" id="chk">Prova la porta</button>`;
  p.innerHTML = h;
}
const cakePieces = () => [...Object.keys(EC.CAKE.base).map(v => ['base', v]), ...Object.keys(EC.CAKE.crema).map(v => ['crema', v]), ...Object.keys(EC.CAKE.deco).map(v => ['deco', v])];
const pieceName = ([t, v]) => t === 'base' ? 'base ' + EC.CAKE.base[v][1] : t === 'crema' ? 'crema ' + EC.CAKE.crema[v][1] : EC.CAKE.deco[v];
const stepText = ([t, v]) => t === 'base' ? `Metti la base ${EC.CAKE.base[v][1]}` : t === 'crema' ? `Aggiungi la crema ${EC.CAKE.crema[v][1]}` : `Decora con una ${EC.CAKE.deco[v]}`;
function pieceArt([t, v]) {
  if (t === 'base') return `<rect x="6" y="14" width="48" height="24" rx="5" fill="${EC.CAKE.base[v][0]}" stroke="rgba(0,0,0,.2)" stroke-width="2"/>`;
  if (t === 'crema') return `<rect x="4" y="20" width="52" height="11" rx="5" fill="${EC.CAKE.crema[v][0]}" stroke="rgba(0,0,0,.25)" stroke-width="2"/>`;
  return `<g transform="translate(30 42) scale(.85) translate(-30 -42)">${EC.decoArt(v, 30, 42)}</g>`;
}
const refresh = () => { draw(); panel(); };

$('#pal').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || busy || !$('#win').hidden) return;
  const t = L.type;
  if (t === 'dress' && b.dataset.k) { const k = b.dataset.k; if (k === L.seq[S.k]) { S.k++; S.mood = 'happy'; draw(); tone(520 + S.k * 60); if (S.k === L.seq.length) return win(byErr(fails)); talk(`Sì, ${EC.CLOTH[k][0]}! E adesso?`, 'happy'); } else err('No, non è questo. Guarda la figura!', b); }
  if (t === 'order' && b.dataset.c) { const c = b.dataset.c; if (c === L.seq[S.placed.length]) { S.placed.push(c); S.mood = 'happy'; tone(520 + S.placed.length * 80); refresh(); if (S.placed.length === L.seq.length) return win(byErr(fails)); talk('Giusto! E dopo?', 'happy'); } else err('Non ancora. Che cosa viene prima?', b); }
  if (t === 'direct' && b.dataset.d) directMove(b.dataset.d, b);
  if (t === 'pattern' && b.dataset.c) { if (b.dataset.c === L.seq[S.k]) { tone({r: 523, b: 659, y: 784, g: 587}[b.dataset.c]); S.k++; draw(); if (S.k === L.seq.length) return win(byErr(fails)); talk('Bravo! Continua.', 'happy'); } else err('Ascolta il ritmo: quale colore viene adesso?', b); }
  if (t === 'weather' && b.dataset.o) { const w = L.rounds[S.r]; if (b.dataset.o === EC.NEED[w]) { S.ok = true; S.mood = 'happy'; draw(); tone(660); talk(`Sì! ${EC.WEATHER[w][0]}: prendo ${EC.OBJ[b.dataset.o][0]}.`, 'happy'); busy = true; setTimeout(() => { busy = false; S.r++; S.ok = false; S.mood = 'ok'; if (S.r === L.rounds.length) return win(byErr(fails)); draw(); talk('E adesso che tempo fa?'); }, 1400); } else err(`Hmm, con ${EC.WEATHER[w][0].toLowerCase()} serve un\'altra cosa.`, b); }
  if (t === 'oddone' && b.dataset.i) { const i = +b.dataset.i; if (L.shown[i] !== L.fixed[i]) { S.done = true; refresh(); tone(700); return win(byErr(fails)); } err('Questa è al posto giusto. Guarda le altre.', b); }
  if (t === 'cakefollow' && b.dataset.p) { const p = cakePieces()[+b.dataset.p], want = L.algo[S.k]; if (p[0] === want[0] && p[1] === want[1]) { S.cake.push(p); S.k++; S.mood = 'happy'; refresh(); if (S.k === L.algo.length) return win(byErr(fails)); say('Giusto! Ora il passo ' + (S.k + 1) + '.', 'happy'); } else err('Non è questo pezzo. Rileggi il passo ' + (S.k + 1) + '.', b); }
  if (t === 'binary') {
    if (b.dataset.b) { S.bits[+b.dataset.b] ^= 1; refresh(); }
    if (b.id === 'chk') binaryCheck(b);
  }
  if (t === 'flow') {
    if (b.dataset.i !== undefined) { const i = +b.dataset.i, c = S.cards[i]; const k = Object.keys(S.fill).find(k => S.fill[k] === c); if (k) { delete S.fill[k]; sel = i; } else sel = sel === i ? null : i; S.bad = []; refresh(); }
    if (b.id === 'chk') flowCheck(b);
  }
  if (t === 'pseudo') {
    const d = b.dataset;
    if (d.add !== undefined) { S.prog.push(+d.add); S.avail = S.avail.filter(i => i !== +d.add); }
    if (d.rm !== undefined) { const [i] = S.prog.splice(+d.rm, 1); S.avail.push(i); }
    if (d.up !== undefined && +d.up > 0) { const k = +d.up; [S.prog[k - 1], S.prog[k]] = [S.prog[k], S.prog[k - 1]]; }
    if (d.dn !== undefined && +d.dn < S.prog.length - 1) { const k = +d.dn; [S.prog[k + 1], S.prog[k]] = [S.prog[k], S.prog[k + 1]]; }
    if (b.id === 'chk') return pseudoRun(b);
    S.res = null; refresh();
  }
  if (t === 'trace' && b.id === 'chk') traceCheck(b);
  if (t === 'sort' && b.dataset.sw) doSwap(+b.dataset.sw);
  if (t === 'logic') { if (b.dataset.x === 'op') S.op = S.op === 'E' ? 'O' : 'E'; else if (b.dataset.x) S[b.dataset.x] = !S[b.dataset.x]; if (b.id === 'chk') return logicCheck(b); refresh(); }
});
$('#pal').addEventListener('input', e => {
  const i = e.target;
  if (L.type === 'trace' && i.dataset.r !== undefined) { S.vals[i.dataset.r] = i.value.trim(); draw(); }
  if (L.type === 'binary' && i.dataset.i !== undefined) i.value = i.value.toUpperCase();
});
$('#pal').addEventListener('submit', e => { e.preventDefault(); if (L.type === 'guess') guessTry(); });
$('#stage').addEventListener('click', e => {
  if (busy || !$('#win').hidden) return;
  const c = e.target.closest('[data-cell]'), s = e.target.closest('[data-slot]'), w = e.target.closest('[data-sw]');
  if (c && L.type === 'binary' && !S.done) { const k = c.dataset.cell; S.cells[k] = !S.cells[k]; draw(); }
  if (s && L.type === 'flow') { const k = s.dataset.slot; if (sel !== null) { S.fill[k] = S.cards[sel]; sel = null; S.bad = []; refresh(); } else if (S.fill[k]) { delete S.fill[k]; refresh(); } else say('Prima tocca una carta qui a fianco.', 'think'); }
  if (w && L.type === 'sort') doSwap(+w.dataset.sw);
});

function directMove(d, b) {
  const D = {su: [0, -1], giu: [0, 1], sinistra: [-1, 0], destra: [1, 0]}[d], nx = S.x + D[0], ny = S.y + D[1];
  if (nx < 0 || ny < 0 || nx >= L.n || ny >= L.n) return err('Di là il prato finisce!', b);
  const ob = L.obs.find(([x, y]) => x === nx && y === ny);
  if (ob) { S.mood = 'sad'; draw(); return err(ob[2] === 'pond' ? 'Splash! C\'è il laghetto.' : 'Ahi, il cespuglio punge!', b); }
  S.x = nx; S.y = ny; S.moves++; S.mood = 'ok'; tone(440 + S.moves * 30); refresh();
  if (nx === L.goal[0] && ny === L.goal[1]) { S.mood = 'happy'; draw(); win(1 + (fails === 0 ? 1 : 0) + (S.moves <= L.opt ? 1 : 0)); }
}
function binaryCheck(b) {
  if (L.mode === 'cards') { const t = L.targets[S.round], sum = S.bits.reduce((s, v, i) => s + v * [16, 8, 4, 2, 1][i], 0); if (sum !== t) return err(`Hai ${sum} puntini, ne servono ${t}.`, b); S.round++; S.bits = [0, 0, 0, 0, 0]; tone(700); if (S.round === L.targets.length) { refresh(); return win(byErr(fails)); } refresh(); say(`Giusto! ${t} in binario è ${t.toString(2).padStart(5, '0')}. Ora il prossimo.`, 'happy'); }
  else if (L.mode === 'decode') { const ins = [...document.querySelectorAll('#pal input')]; const bad = ins.filter((x, i) => x.value.toUpperCase() !== L.word[i]); ins.forEach(x => x.classList.toggle('bad', bad.includes(x))); if (bad.length) return err(bad.length === 1 ? 'Una lettera non è giusta.' : `${bad.length} lettere non sono giuste.`, b); S.done = true; draw(); win(byErr(fails)); }
  else { const n = L.rows.length; let ok = true; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!!S.cells[x + ',' + y] !== (L.rows[y][x] === '1')) ok = false; if (!ok) return err('Il disegno non corrisponde ancora al codice.', b); S.done = true; draw(); win(byErr(fails)); }
}
async function flowCheck(b) {
  const F = EC.FLOWS[L.flow]; S.bad = Object.keys(F.sol).filter(k => S.fill[k] !== F.sol[k]);
  if (S.bad.length) { draw(); return err(S.bad.length === 1 ? 'Una casella non va bene: è segnata in rosso.' : `${S.bad.length} caselle non vanno bene: sono in rosso.`, b); }
  setBusy(true);
  for (const [title, path] of F.cases) { say('Proviamo: ' + title.toLowerCase() + '.', 'think'); for (const k of path) { S.lit = k; draw(); await sleep(550); } S.lit = null; draw(); await sleep(300); }
  setBusy(false); S.mood = 'happy'; win(byErr(fails));
}
function buildTree(idx) {
  const root = {ch: [], ind: -1, line: null}, stack = [root];
  for (const i of idx) {
    const ln = L.lines[i]; while (stack[stack.length - 1].ind >= ln.ind) stack.pop();
    const par = stack[stack.length - 1];
    if (ln.ind > par.ind + 1 || (ln.ind > 0 && !par.line)) throw `La riga «${ln.t}» è rientrata, ma sopra non c'è un «per ogni» o un «se» che la contenga.`;
    const node = {line: ln, ch: [], ind: ln.ind}; par.ch.push(node);
    if (ln.loop || ln.cond) stack.push(node);
  }
  const chk = n => { if (n.line && (n.line.loop || n.line.cond) && !n.ch.length) throw `Dopo «${n.line.t}» manca la riga che va dentro.`; n.ch.forEach(chk); }; chk(root);
  return root;
}
function execTree(n, e) { if (++e.steps > 2000) throw 'Il programma non finisce più.'; const l = n.line; if (!l) { n.ch.forEach(c => execTree(c, e)); return; } if (l.f) l.f(e); else if (l.loop) for (const v of l.loop(e)) { e[l.v] = v; n.ch.forEach(c => execTree(c, e)); } else if (l.cond) { if (l.cond(e)) n.ch.forEach(c => execTree(c, e)); } }
function pseudoRun(b) {
  let tree; try { tree = buildTree(S.prog); } catch (m) { S.res = null; draw(); return err(m, b); }
  S.res = L.data.map(d => { const e = {L: d, out: [], steps: 0}; try { execTree(tree, e); } catch (m) { return {got: 'errore', ok: false}; } const want = L.ref(d), ok = e.out.length === want.length && e.out.every((v, i) => Math.abs(v - want[i]) < 1e-9); return {got: fmt(e.out), ok}; });
  refresh();
  if (S.res.every(r => r.ok)) { S.mood = 'happy'; return win(byErr(fails)); }
  err('Il risultato non è quello atteso in tutti i casi. Guarda la scheda dei dati.', b);
}
function traceCheck(b) {
  S.bad = []; L.rows.forEach((r, i) => { if (String(S.vals[i] ?? '').replace(',', '.') !== String(r[1])) S.bad.push(i); });
  if (L.final !== undefined && String(S.vals.f ?? '') !== String(L.final)) S.bad.push('f');
  panel(); draw();
  if (S.bad.length) return err(S.bad.length === 1 ? 'Un valore non è giusto: è segnato in rosso.' : `${S.bad.length} valori non sono giusti: sono in rosso.`, b);
  S.mood = 'happy'; draw(); win(byErr(fails));
}
function doSwap(i) {
  const a = S.arr, useless = a[i] <= a[i + 1]; [a[i], a[i + 1]] = [a[i + 1], a[i]]; S.swaps++; tone(400 + a[i] * 40); refresh();
  if (useless) say('Attenzione: quei due erano già in ordine. Scambio inutile!', 'think'); else say('Scambio fatto.', 'ok');
  if (sorted(a)) { S.mood = 'happy'; draw(); win(S.swaps === S.inv ? 3 : S.swaps <= S.inv + 3 ? 2 : 1); }
}
function guessTry() {
  const inp = $('#gin'), v = Math.round(+inp.value); if (!v || v < 1 || v > L.max) { shake(inp); return say(`Scrivi un numero da 1 a ${L.max}.`, 'think'); }
  const r = Math.sign(S.secret - v); S.tries.push({v, r});
  if (r > 0) S.lo = Math.max(S.lo, v + 1); if (r < 0) S.hi = Math.min(S.hi, v - 1);
  if (r === 0) { S.done = true; refresh(); const n = S.tries.length; return win(n <= L.opt ? 3 : n <= L.opt + 2 ? 2 : 1); }
  refresh(); $('#gin').focus(); say(r > 0 ? `Più grande di ${v}.` : `Più piccolo di ${v}.`, 'think');
}
function logicCheck(b) {
  const f = (a, c) => { const x = S.na ? !a : a, y = S.nb ? !c : c; return S.op === 'E' ? x && y : x || y; };
  const ok = [[1, 1], [1, 0], [0, 1], [0, 0]].every(([a, c]) => f(!!a, !!c) === L.rule(!!a, !!c));
  refresh(); if (!ok) return err('In qualche caso la porta si comporta male: guarda le righe in rosso.', b);
  S.mood = 'happy'; draw(); win(byErr(fails));
}

/* =================== BLOCKLY =================== */
let bReady = null;
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.body.appendChild(s); }); }
function ensureBlockly() { if (!bReady) bReady = loadScript('js/blockly.js').then(() => loadScript(EC.lang === 'it' || EC.lang === 'xx' ? 'js/blockly-it.js' : 'js/blockly-msg/' + EC.L[3] + '.js')).then(setupBlockly); return bReady; }
function setupBlockly() {
  const STY = {inizio: '#22a447', movimento: '#3d6fe0', ripeti: '#e07a10', azione: '#d6457a', cucina: '#8a5cd6', torta: '#d14b6b', condizione: '#b88a00', funzione: '#6a4bd1'};
  const blockStyles = {}; for (const [k, c] of Object.entries(STY)) blockStyles[k] = {colourPrimary: c, colourSecondary: c, colourTertiary: '#1d2340', hat: k === 'inizio' ? 'cap' : ''};
  const theme = Blockly.Theme.defineTheme('educode', {base: Blockly.Themes.Classic, blockStyles, startHats: true,
    componentStyles: {workspaceBackgroundColour: '#fffdf9', toolboxBackgroundColour: '#f4efe6', flyoutBackgroundColour: '#f4efe6', flyoutOpacity: 1, scrollbarColour: '#d9c8b0', insertionMarkerColour: '#1d2340', insertionMarkerOpacity: .3},
    fontStyle: {family: 'Lexend, sans-serif', weight: '600', size: 15}});
  const img = (src, alt, w = 30) => ({type: 'field_image', src, width: w, height: w, alt});
  const st = (o, style) => Object.assign({previousStatement: null, nextStatement: null, style}, o);
  const NAME = {su: 'su', giu: 'giù', sinistra: 'sinistra', destra: 'destra'}, ROT = {su: 0, destra: 90, giu: 180, sinistra: 270};
  const dd = (name, arr) => ({type: 'field_dropdown', name, options: arr.map(v => Array.isArray(v) ? v : [String(v).replace('.', ','), String(v)])});
  const defs = [
    {type: 'bit_inizio', message0: '%1 Via!', args0: [img(EC.ICON.flag, 'Via')], nextStatement: null, style: 'inizio', tooltip: 'Bit esegue i blocchi attaccati qui sotto'},
    ...Object.keys(NAME).map(d => st({type: 'bit_' + d, message0: '%1 ' + NAME[d], args0: [img(EC.arrowIcon(ROT[d]), NAME[d])]}, 'movimento')),
    st({type: 'bit_ripeti', message0: '%1 ripeti %2 volte', args0: [img(EC.ICON.repeat, 'ripeti', 28), dd('N', [2, 3, 4, 5, 6])], message1: '%1', args1: [{type: 'input_statement', name: 'DO'}]}, 'ripeti'),
    st({type: 'bit_raccogli', message0: '%1 raccogli', args0: [img(EC.ICON.basket, 'raccogli')]}, 'azione'),
    st({type: 'bit_colora', message0: '%1 colora %2', args0: [img(EC.ICON.brush, 'colora'), {type: 'field_dropdown', name: 'C', options: Object.entries(EC.COL).map(([k, [c, n]]) => [{src: EC.swatch(c), width: 28, height: 28, alt: n}, k])}]}, 'azione'),
    st({type: 'bit_base', message0: 'metti la base %1', args0: [{type: 'field_dropdown', name: 'V', options: Object.entries(EC.CAKE.base).map(([k, [c, n]]) => [{src: EC.swatch(c), width: 28, height: 28, alt: n}, k])}]}, 'torta'),
    st({type: 'bit_crema', message0: 'aggiungi la crema %1', args0: [{type: 'field_dropdown', name: 'V', options: Object.entries(EC.CAKE.crema).map(([k, [c, n]]) => [{src: EC.swatch(c === '#ffffff' ? '#f4f4f4' : c), width: 28, height: 28, alt: n}, k])}]}, 'torta'),
    st({type: 'bit_deco', message0: 'decora con %1', args0: [{type: 'field_dropdown', name: 'V', options: Object.entries(EC.CAKE.deco).map(([k, n]) => [{src: EC.uri(`<g transform="translate(20 38) scale(.95) translate(-20 -6)">${EC.decoArt(k, 20, 6)}</g>`), width: 30, height: 30, alt: n}, k])}]}, 'torta'),
    ...Object.entries(EC.RC).map(([k, [lab, ic]]) => st({type: 'rc_' + k, message0: '%1 ' + lab, args0: [img(ic, lab)]}, 'cucina')),
    st({type: 't_avanti', message0: '%1 avanti', args0: [img(EC.ICON.fwd, 'avanti')]}, 'movimento'),
    st({type: 't_sinistra', message0: '%1 gira a sinistra', args0: [img(EC.ICON.left, 'gira a sinistra')]}, 'movimento'),
    st({type: 't_destra', message0: '%1 gira a destra', args0: [img(EC.ICON.right, 'gira a destra')]}, 'movimento'),
    st({type: 't_salta', message0: '%1 salta il masso', args0: [img(EC.ICON.jump, 'salta')]}, 'azione'),
    st({type: 'c_se', message0: '%1 se %2', args0: [img(EC.ICON.ifq, 'se', 28), dd('C', [['c\'è un masso davanti', 'masso'], ['c\'è una conchiglia qui', 'conchiglia'], ['c\'è acqua davanti', 'acqua']])], message1: 'allora %1', args1: [{type: 'input_statement', name: 'DO'}], message2: 'altrimenti %1', args2: [{type: 'input_statement', name: 'ELSE'}]}, 'condizione'),
    st({type: 'c_finche', message0: '%1 ripeti fino al tesoro %2', args0: [img(EC.ICON.repeat, 'ripeti', 28), img(EC.ICON.chest, 'tesoro', 26)], message1: '%1', args1: [{type: 'input_statement', name: 'DO'}]}, 'ripeti'),
    st({type: 'd_fd', message0: '%1 avanti di %2', args0: [img(EC.ICON.fwd, 'avanti'), dd('N', [1, 2, 3, 4, 5])]}, 'movimento'),
    st({type: 'd_rt', message0: '%1 gira a destra di %2 °', args0: [img(EC.ICON.right, 'destra'), dd('A', [90, 120, 60, 30, 45, 72, 135, 150, 180])]}, 'movimento'),
    st({type: 'd_lt', message0: '%1 gira a sinistra di %2 °', args0: [img(EC.ICON.left, 'sinistra'), dd('A', [90, 120, 60, 30, 45, 72, 135, 150, 180])]}, 'movimento'),
    st({type: 'd_jump', message0: '%1 salta avanti di %2 senza disegnare', args0: [img(EC.ICON.jump, 'salta'), dd('N', [1, 1.5, 2, 2.5, 3])]}, 'azione'),
    {type: 'f_def', message0: '%1 definisci %2', args0: [img(EC.ICON.fn, 'funzione', 28), dd('F', ['quadrato', 'triangolo', 'casa'])], message1: '%1', args1: [{type: 'input_statement', name: 'DO'}], style: 'funzione', tooltip: 'I blocchi qui dentro hanno un nome e si usano con «usa»'},
    st({type: 'f_call', message0: '%1 usa %2', args0: [img(EC.ICON.fn, 'usa'), dd('F', ['quadrato', 'triangolo', 'casa'])]}, 'funzione')
  ];
  const tr = EC.tr; defs.forEach(d => { ['message0', 'message1', 'message2', 'tooltip'].forEach(k => { if (typeof d[k] === 'string') d[k] = tr(d[k]); }); ['args0', 'args1', 'args2'].forEach(k => (d[k] || []).forEach(a => { if (a.alt) a.alt = tr(a.alt); if (a.options) a.options = a.options.map(([l, v]) => [typeof l === 'string' ? tr(l) : {...l, alt: tr(l.alt)}, v]); })); });
  Blockly.defineBlocksWithJsonArray(defs);
  ws = Blockly.inject('blk', {rtl: !!EC.rtl, toolbox: {kind: 'flyoutToolbox', contents: []}, renderer: 'zelos', theme, media: 'media/', sounds: true, trashcan: true,
    zoom: {controls: true, startScale: innerWidth < 600 ? .62 : .82, wheel: false, maxScale: 1.6, minScale: .45}, move: {scrollbars: true, drag: true, wheel: true}});
  if (Blockly.Events.disableOrphans) ws.addChangeListener(Blockly.Events.disableOrphans);
  ws.addChangeListener(e => { if (!busy && e.isUiEvent === false) { sess = null; hl(null); updateInfo(); } });
  const fws = ws.getFlyout && ws.getFlyout() && ws.getFlyout().getWorkspace();
  if (fws) fws.addChangeListener(e => {
    if (e.type !== Blockly.Events.CLICK || !e.blockId || busy) return;
    const src = fws.getBlockById(e.blockId); if (!src) return; const root = src.getRootBlock();
    const state = Blockly.serialization.blocks.save(root, {addCoordinates: false, addNextBlocks: false});
    const nb = Blockly.serialization.blocks.append(state, ws);
    if (!nb.previousConnection) { nb.moveBy(40, 200 + Math.random() * 60); return; }
    const s = startBlock(); if (!s) return; let last = s; while (last.getNextBlock()) last = last.getNextBlock();
    last.nextConnection.connect(nb.previousConnection);
  });
  window.addEventListener('resize', () => Blockly.svgResize(ws));
  blk = true;
}
const startBlock = () => ws.getBlocksByType('bit_inizio', false)[0];
function specBlock(s) {
  if (typeof s === 'object') {
    if (s.rep) return {type: 'bit_ripeti', fields: {N: String(s.rep)}, inputs: {DO: {block: chain(s.body)}}};
    if (s.until) return {type: 'c_finche', inputs: {DO: {block: chain(s.until)}}};
    if (s.if) { const b = {type: 'c_se', fields: {C: s.if}, inputs: {}}; if (s.then && s.then.length) b.inputs.DO = {block: chain(s.then)}; if (s.else && s.else.length) b.inputs.ELSE = {block: chain(s.else)}; return b; }
  }
  if (['su', 'giu', 'sinistra', 'destra'].includes(s) && L.type !== 'maze') return {type: 'bit_' + s};
  if (['avanti', 'sinistra', 'destra', 'salta'].includes(s)) return {type: 't_' + s};
  if (s === 'raccogli') return {type: 'bit_raccogli'};
  if (s.includes(':')) { const [t, v] = s.split(':'); if (t === 'c') return {type: 'bit_colora', fields: {C: v}}; if (['fd', 'jump'].includes(t)) return {type: 'd_' + t, fields: {N: v}}; if (['rt', 'lt'].includes(t)) return {type: 'd_' + t, fields: {A: v}}; if (t === 'call') return {type: 'f_call', fields: {F: v}}; return {type: 'bit_' + t, fields: {V: v}}; }
  if (EC.RC[s]) return {type: 'rc_' + s};
  return {type: 'bit_' + s};
}
function chain(arr) { let next = null; for (let i = arr.length - 1; i >= 0; i--) { const b = specBlock(arr[i]); if (next) b.next = {block: next}; next = b; } return next; }
function toolboxFor() {
  let list;
  if (L.type === 'recipe') list = [...Object.keys(L.steps), ...L.extra].sort().map(k => ({kind: 'block', type: 'rc_' + k}));
  else list = L.tools.map(t => {
    const c = L.tools.includes('salta') ? 'masso' : L.tools.includes('raccogli') ? 'conchiglia' : 'acqua';
    const M = {ripeti: {type: 'bit_ripeti', fields: {N: '3'}}, colora: {type: 'bit_colora'}, se: {type: 'c_se', fields: {C: c}}, finche: {type: 'c_finche'},
      fd: {type: 'd_fd', fields: {N: '2'}}, rt: {type: 'd_rt'}, lt: {type: 'd_lt'}, jump: {type: 'd_jump', fields: {N: '2'}},
      def: {type: 'f_def', fields: {F: (L.fns || ['quadrato'])[0]}}, call: {type: 'f_call', fields: {F: (L.fns || ['quadrato'])[0]}}};
    if (M[t]) return {kind: 'block', ...M[t]};
    if (L.type === 'maze' && ['avanti', 'sinistra', 'destra', 'salta'].includes(t)) return {kind: 'block', type: 't_' + t};
    if (t === 'raccogli') return {kind: 'block', type: 'bit_raccogli'};
    return {kind: 'block', type: 'bit_' + t};
  });
  return {kind: 'flyoutToolbox', contents: list};
}
function loadProgram() {
  ws.updateToolbox(toolboxFor()); ws.clear();
  const s0 = {type: 'bit_inizio', x: 30, y: 30, deletable: false};
  if (L.start && L.start.length) s0.next = {block: chain(L.start)};
  Blockly.serialization.workspaces.load({blocks: {languageVersion: 0, blocks: [s0]}}, ws);
  setTimeout(() => { Blockly.svgResize(ws); const b = startBlock(); try { if (b && ws.scrollBoundsIntoView) ws.scrollBoundsIntoView(b.getBoundingRectangle()); } catch (e) {} }, 60);
}
function countBlocks() { return ws ? ws.getAllBlocks(false).filter(b => b.type !== 'bit_inizio' && b.isEnabled()).length : 0; }
function updateInfo() { if (!L || !isBlockly(L.type) || !ws) return; $('#codeInfo').textContent = `Blocchi: ${countBlocks()} · per 3 stelle: ${L.opt} o meno`; }
function hl(id) { try { ws && ws.highlightBlock(id); } catch (e) {} }

/* ---- interprete: genera un'azione alla volta, così le condizioni leggono lo stato vero ---- */
function* walk(b, depth = 0) {
  for (; b; b = b.getNextBlock()) {
    if (!b.isEnabled()) continue;
    const t = b.type;
    if (t === 'bit_ripeti') { const n = +b.getFieldValue('N'); for (let i = 0; i < n; i++) yield* walk(b.getInputTargetBlock('DO'), depth); }
    else if (t === 'c_finche') { let k = 0; const inner = b.getInputTargetBlock('DO'); while (!atGoal()) { if (!inner || ++k > 60) { yield {op: 'loop', id: b.id}; return; } yield* walk(inner, depth); } }
    else if (t === 'c_se') { yield {op: 'test', id: b.id}; yield* walk(b.getInputTargetBlock(cond(b.getFieldValue('C')) ? 'DO' : 'ELSE'), depth); }
    else if (t === 'f_call') { const name = b.getFieldValue('F'); const def = ws.getTopBlocks(false).find(x => x.type === 'f_def' && x.getFieldValue('F') === name && x.isEnabled()); if (!def) { yield {op: 'nofn', name, id: b.id}; continue; } if (depth > 5) { yield {op: 'deep', id: b.id}; return; } yield {op: 'test', id: b.id}; yield* walk(def.getInputTargetBlock('DO'), depth + 1); }
    else if (t.startsWith('bit_') && ['su', 'giu', 'sinistra', 'destra'].includes(t.slice(4))) yield {op: 'move', d: t.slice(4), id: b.id};
    else if (t === 'bit_raccogli') yield {op: 'collect', id: b.id};
    else if (t === 'bit_colora') yield {op: 'paint', c: b.getFieldValue('C'), id: b.id};
    else if (['bit_base', 'bit_crema', 'bit_deco'].includes(t)) yield {op: 'cake', t: t.slice(4), v: b.getFieldValue('V'), id: b.id};
    else if (t.startsWith('rc_')) yield {op: 'step', s: t.slice(3), id: b.id};
    else if (t === 't_avanti') yield {op: 'fwd', id: b.id};
    else if (t === 't_sinistra') yield {op: 'turn', r: -1, id: b.id};
    else if (t === 't_destra') yield {op: 'turn', r: 1, id: b.id};
    else if (t === 't_salta') yield {op: 'jumprock', id: b.id};
    else if (t === 'd_fd') yield {op: 'tfd', n: +b.getFieldValue('N'), id: b.id};
    else if (t === 'd_jump') yield {op: 'tjump', n: +b.getFieldValue('N'), id: b.id};
    else if (t === 'd_rt') yield {op: 'tturn', a: +b.getFieldValue('A'), id: b.id};
    else if (t === 'd_lt') yield {op: 'tturn', a: -b.getFieldValue('A'), id: b.id};
  }
}
const DX = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const cellAt = (x, y) => (x < 0 || y < 0 || x >= S.M.n || y >= S.M.n) ? 'X' : S.M.rows[y][x];
const atGoal = () => L.type === 'maze' && S.M.goal && S.x === S.M.goal[0] && S.y === S.M.goal[1];
function cond(c) {
  const [dx, dy] = DX[S.d], ahead = cellAt(S.x + dx, S.y + dy);
  if (c === 'masso') return ahead === 'R';
  if (c === 'acqua') return ahead === '~' || ahead === 'X';
  if (c === 'conchiglia') return S.shells.includes(S.x + ',' + S.y);
  return false;
}
function apply(a) {
  if (a.op === 'test') return null;
  if (a.op === 'loop') return 'Giro in tondo senza arrivare al tesoro! Controlla i blocchi dentro «ripeti fino al tesoro».';
  if (a.op === 'nofn') return `Non trovo la funzione «${a.name}». Va prima definita con «definisci».`;
  if (a.op === 'deep') return 'La funzione chiama sé stessa troppe volte!';
  if (a.op === 'move') {
    const [dx, dy] = {su: [0, -1], giu: [0, 1], sinistra: [-1, 0], destra: [1, 0]}[a.d], nx = S.x + dx, ny = S.y + dy;
    if (nx < 0 || ny < 0 || nx >= L.n || ny >= L.n) return 'Ops! Questa freccia mi porta fuori dal villaggio.';
    if ((L.trees || []).some(([x, y]) => x === nx && y === ny)) return 'Ahi! Con questa freccia sbatto contro un albero.';
    if ((L.orto || []).some(([x, y]) => x === nx && y === ny)) return "Non posso calpestare l'orto!";
    S.x = nx; S.y = ny; return null;
  }
  if (a.op === 'fwd' || a.op === 'jumprock') {
    const [dx, dy] = DX[S.d], c1 = cellAt(S.x + dx, S.y + dy);
    let nx = S.x + dx, ny = S.y + dy;
    if (a.op === 'jumprock') { if (c1 !== 'R') return 'Qui davanti non c\'è nessun masso da saltare!'; nx += dx; ny += dy; }
    const c = cellAt(nx, ny);
    if (c === 'X') return 'Ops! Esco dalla mappa.';
    if (c === '~') return 'Splash! Davanti c\'era l\'acqua.';
    if (c === 'R') return 'Ahi! C\'è un masso: bisogna saltarlo.';
    if (c === 'P') return 'Bum! Ho urtato una palma.';
    S.x = nx; S.y = ny; S.trail.push([nx, ny]); return null;
  }
  if (a.op === 'turn') { S.d = (S.d + a.r + 4) % 4; return null; }
  if (a.op === 'collect') {
    if (L.type === 'maze') { const k = S.x + ',' + S.y, i = S.shells.indexOf(k); if (i < 0) return 'Qui non c\'è nessuna conchiglia.'; S.shells.splice(i, 1); return null; }
    const k = S.x + ',' + S.y, i = S.apples.indexOf(k); if (i < 0) return 'Qui non c\'è niente da raccogliere.'; S.apples.splice(i, 1); return null;
  }
  if (a.op === 'paint') { S.paint[S.x + ',' + S.y] = a.c; return null; }
  if (a.op === 'step') {
    const need = L.steps[a.s];
    if (need === undefined) return `«${EC.RC[a.s][0]}»? Questo non serve per la ${L.dish === 'panino' ? 'merenda' : L.dish}!`;
    if (S.done.includes(a.s)) return `«${EC.RC[a.s][0]}»: l'ho già fatto!`;
    const miss = need.find(n => !S.done.includes(n));
    if (miss) return `Non posso: «${EC.RC[a.s][0]}». Prima devo: ${EC.RC[miss][0]}.`;
    S.done.push(a.s); return null;
  }
  if (a.op === 'cake') {
    const top = S.cake[S.cake.length - 1];
    if (top && top[0] === 'deco' && a.t !== 'deco') return 'Le decorazioni vanno alla fine, sopra la torta!';
    if (a.t === 'crema' && (!top || top[0] !== 'base')) return 'La crema va sopra una base.';
    if (a.t === 'deco' && !top) return 'Non posso decorare un piatto vuoto!';
    S.cake.push([a.t, a.v]); return null;
  }
  if (a.op === 'tfd' || a.op === 'tjump') {
    const r = S.h * Math.PI / 180, nx = S.x + Math.sin(r) * a.n, ny = S.y - Math.cos(r) * a.n;
    if (nx < -.01 || ny < -.01 || nx > 10.01 || ny > 10.01) return 'Esco dal foglio! Il disegno è troppo grande.';
    if (a.op === 'tfd') S.segs.push([[S.x, S.y], [nx, ny], a.n]);
    S.x = nx; S.y = ny; return null;
  }
  if (a.op === 'tturn') { S.h = (S.h + a.a + 360) % 360; return null; }
  return null;
}
function check() {
  const t = L.type;
  if (t === 'grid') { if (S.apples.length) return S.apples.length === 1 ? 'Mi manca ancora una mela da raccogliere.' : `Mi mancano ancora ${S.apples.length} mele.`; if (S.x !== L.goal[0] || S.y !== L.goal[1]) return 'Ho finito i comandi, ma non sono arrivato al forno.'; return null; }
  if (t === 'pixel') { const want = {}; L.target.forEach(([x, y, c]) => want[x + ',' + y] = c); for (const k of new Set([...Object.keys(want), ...Object.keys(S.paint)])) if (want[k] !== S.paint[k]) return 'Il mio disegno è diverso dal modello. Confrontali casella per casella.'; return null; }
  if (t === 'recipe') return Object.keys(L.steps).some(k => !S.done.includes(k)) ? 'La merenda non è pronta: manca ancora qualcosa.' : null;
  if (t === 'cakewrite') { const ser = c => c.filter(q => q[0] !== 'deco').map(q => q.join(':')).join('|') + '#' + c.filter(q => q[0] === 'deco').map(q => q[1]).sort().join(','); return ser(S.cake) === ser(L.target) ? null : 'La mia torta è diversa dal modello: guarda che cosa cambia.'; }
  if (t === 'maze') { if (S.shells.length && L.tools.includes('raccogli')) return S.shells.length === 1 ? 'È rimasta una conchiglia sulla spiaggia.' : `Sono rimaste ${S.shells.length} conchiglie.`; if (!atGoal()) return 'Ho finito i comandi, ma il tesoro è ancora lontano.'; return null; }
  if (t === 'draw') { const a = segKeys(S.segs), b = segKeys(targetSegs()); if (a.size === b.size && [...a].every(k => b.has(k))) return null; return [...b].every(k => a.has(k)) ? 'Il disegno ha delle linee in più rispetto al modello.' : 'Il mio disegno è diverso dal modello tratteggiato.'; }
  return null;
}
/* tartaruga: figura del modello e confronto per segmenti unitari */
function turtleRun(spec, st) {
  const defs = {}; const segs = []; let x = st[0], y = st[1], h = st[2];
  spec.filter(s => s.def).forEach(s => defs[s.def] = s.body);
  const run = (arr, d = 0) => arr.forEach(s => {
    if (s.def) return; if (s.rep) { for (let i = 0; i < s.rep; i++) run(s.body, d); return; }
    const [t, v] = s.split(':'), n = +v;
    if (t === 'call') { if (d < 6) run(defs[v], d + 1); return; }
    if (t === 'rt') h = (h + n) % 360; if (t === 'lt') h = (h - n + 360) % 360;
    if (t === 'fd' || t === 'jump') { const r = h * Math.PI / 180, nx = x + Math.sin(r) * n, ny = y - Math.cos(r) * n; if (t === 'fd') segs.push([[x, y], [nx, ny], n]); x = nx; y = ny; }
  });
  run(spec); return segs;
}
let tCache = null;
function targetSegs() { if (!tCache || tCache.L !== L) tCache = {L, s: turtleRun(L.target, L.pos)}; return tCache.s; }
function segKeys(segs) {
  const k = new Set(), r = v => (Math.round(v * 100) / 100).toFixed(2);
  segs.forEach(([a, b, n]) => { const m = Math.max(1, Math.round(n * 2)); for (let i = 0; i < m; i++) { const p = [a[0] + (b[0] - a[0]) * i / m, a[1] + (b[1] - a[1]) * i / m], q = [a[0] + (b[0] - a[0]) * (i + 1) / m, a[1] + (b[1] - a[1]) * (i + 1) / m]; const s1 = r(p[0]) + ',' + r(p[1]), s2 = r(q[0]) + ',' + r(q[1]); k.add(s1 < s2 ? s1 + '|' + s2 : s2 + '|' + s1); } });
  return k;
}
function ghostPath() {
  const M = S.M; let x = M.bit[0], y = M.bit[1], d = M.bit[2]; const pts = [[x, y]];
  const run = arr => arr.forEach(s => { if (s.rep) { for (let i = 0; i < s.rep; i++) run(s.body); return; } if (s === 'avanti') { x += DX[d][0]; y += DX[d][1]; pts.push([x, y]); } if (s === 'destra') d = (d + 1) % 4; if (s === 'sinistra') d = (d + 3) % 4; });
  run(L.ghost); return pts;
}

/* ---- esecuzione: Via! e Un passo ---- */
function newSession() { initState(0); draw(); hideWin(); const s = startBlock(); return {gen: walk(s ? s.getNextBlock() : null), steps: 0, any: false}; }
async function run(stepOnly) {
  if (!sess) { sess = newSession(); }
  setBusy(true); abort = false; S.mood = 'ok';
  const delay = ['grid', 'pixel', 'maze'].includes(L.type) ? 420 : L.type === 'draw' ? 380 : 620;
  while (true) {
    const nx = sess.gen.next();
    if (nx.done) {
      hl(null);
      if (!sess.any) { setBusy(false); sess = null; return say('Non ho nessun comando. Attacca i blocchi sotto «Via!».', 'sad'); }
      const bad = check();
      if (bad) { S.mood = 'sad'; draw(); say(bad, 'sad'); fails++; setBusy(false); sess = null; return; }
      if (L.type === 'maze' && S.mi + 1 < S.nm) { S.mood = 'happy'; draw(); say(`Mappa ${S.mi + 1} superata! Proviamo la stessa idea sulla prossima.`, 'happy'); await sleep(900); if (abort) { setBusy(false); return; } initState(S.mi + 1); draw(); const s = startBlock(); sess.gen = walk(s.getNextBlock()); if (stepOnly) { setBusy(false); return; } continue; }
      setBusy(false); sess = null; S.mood = 'happy'; draw();
      const free = L.debug ? 1 : 0; return win(1 + (fails <= free ? 1 : 0) + (countBlocks() <= L.opt ? 1 : 0));
    }
    const a = nx.value; sess.any = true; hl(a.id);
    if (++sess.steps > 600) { setBusy(false); sess = null; return say('Il programma è troppo lungo: forse gira in tondo.', 'sad'); }
    const e = apply(a);
    if (e) { S.mood = 'sad'; draw(); const st = $('#stage'); st.classList.remove('bump'); void st.offsetWidth; st.classList.add('bump'); say(e, 'sad'); fails++; setBusy(false); sess = null; return; }
    draw();
    if (stepOnly && a.op !== 'test') { setBusy(false); say('Un passo fatto. Premi ancora «Un passo».', 'ok'); return; }
    await sleep(a.op === 'test' ? 260 : delay);
    if (abort) { setBusy(false); return; }
  }
}

/* =================== VITTORIA =================== */
function win(st) {
  const k = pk(Wd, A), old = starsOf(Wd, A, li), wasOn = badgeOn(A.badge);
  prog[k] = prog[k] || []; prog[k][li] = Math.max(old, st); save();
  S.mood = 'happy'; if (isBlockly(L.type)) draw();
  const last = li === A.levels.length - 1;
  const why = isBlockly(L.type) ? (st < 3 ? `Tre stelle: al primo tentativo e con ${L.opt} blocchi o meno.` : 'Al primo tentativo e con il programma più corto!')
    : L.type === 'sort' ? (st < 3 ? `Tre stelle con ${S.inv} scambi: tu ne hai fatti ${S.swaps}.` : 'Numero minimo di scambi!')
    : L.type === 'guess' ? (st < 3 ? `Tre stelle con ${L.opt} tentativi o meno.` : 'Ricerca perfetta!')
    : L.type === 'direct' ? (st < 3 ? 'Tre stelle: senza sbattere e con la strada più corta.' : 'Strada più corta, senza errori!')
    : (st < 3 ? 'Tre stelle se non sbagli nessuna volta.' : 'Nessun errore!');
  $('#win').innerHTML = `<h3>${st === 3 ? 'Fantastico!' : 'Livello superato!'}</h3>${starsHtml(st)}<p>${why}</p><div class="row"><button class="sec-btn" id="again">Rifai</button><button class="big" id="next">${last ? 'Altre attività' : 'Livello ' + (li + 2)}</button></div>`;
  $('#win').hidden = false; renderLv(); renderHome();
  talk(st === 3 ? 'Perfetto! Tre stelle!' : 'Ce l\'abbiamo fatta!', 'happy');
  $('#confetti').innerHTML = Array.from({length: 28}, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${['#f28c28', '#2b9fd8', '#d6457a', '#ffd34d', '#2fa84f', '#7b5cd6'][i % 6]};animation-delay:${(i % 7) * .08}s;--r:${(i * 47) % 360}deg"></i>`).join('');
  tone(660); setTimeout(() => tone(880), 140);
  if (!wasOn && badgeOn(A.badge)) toast(A.badge);
}
function toast(b) {
  const [n, c] = EC.BADGES[b]; const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="${c}"/><path d="M24 12l3.5 7.4 8 .9-6 5.4 1.7 8L24 29.8 16.8 33.7l1.7-8-6-5.4 8-.9z" fill="#fff"/></svg>Badge conquistato: ${n}`;
  document.body.appendChild(t); setTimeout(() => t.remove(), 4000);
}

/* =================== EVENTI =================== */
$('#worlds').addEventListener('click', e => { const b = e.target.closest('.wcard'); if (b) openWorld(+b.dataset.w); });
$('#map').addEventListener('click', e => { const g = e.target.closest('[data-w]'); if (g) openWorld(+g.dataset.w); });
$('#map').addEventListener('keydown', e => { const g = e.target.closest('[data-w]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openWorld(+g.dataset.w); } });
$('#acts').addEventListener('click', e => { const b = e.target.closest('.card'); if (b) openAct(+b.dataset.a); });
const goHome = () => { abort = true; show('home'); renderHome(); setHash('mappa'); document.body.style.removeProperty('--wc'); };
$('#goHome').addEventListener('click', goHome); $('#toMap').addEventListener('click', goHome);
$('#backBtn').addEventListener('click', () => openWorld(wi));
$('#lvBtns').addEventListener('click', e => { const b = e.target.closest('button'); if (b) openAct(ai, +b.dataset.l); });
$('#runBtn').addEventListener('click', () => run(false));
$('#stepBtn').addEventListener('click', () => run(true));
$('#resetBtn').addEventListener('click', () => { abort = true; sess = null; hl(null); setBusy(false); sel = null; initState(); hideWin(); draw(); if (!isBlockly(L.type)) panel(); say('Ricominciamo. Sono pronto!'); });
$('#hintBtn').addEventListener('click', () => { const h = L.hints[Math.min(hintN, L.hints.length - 1)]; hintN++; say(h, 'think'); speak(h); });
$('#speakBtn').addEventListener('click', () => speak(L.text));
$('#win').addEventListener('click', e => { if (e.target.id === 'again') openAct(ai, li); if (e.target.id === 'next') { if (li < A.levels.length - 1) openAct(ai, li + 1); else openWorld(wi); } });

/* ---- docente ---- */
let tW = 0, tSel = 'ora';
function renderTeacher() {
  const w = W[tW];
  $('#tWorlds').innerHTML = W.map((x, i) => `<button role="tab" aria-selected="${i === tW}" data-tw="${i}" style="--c:${x.col}">Mondo ${x.n} · ${x.name}</button>`).join('');
  $('#tTabs').innerHTML = [['ora', "Percorso da un'ora"], ['uso', 'Come si usa'], ...w.acts.map((a, i) => [a.id, (i + 1) + '. ' + a.title])].map(([k, n]) => `<button role="tab" aria-selected="${k === tSel}" data-t="${k}">${n}</button>`).join('');
  let h = '';
  if (tSel === 'ora') { const o = EC.ONEHOUR[w.id]; h = `<h3>Percorso da un'ora · ${w.name} (${w.age})</h3><ol><li><b>10 minuti senza schermo.</b> ${o[0]}</li><li><b>35 minuti al dispositivo.</b> ${o[1]}</li><li><b>15 minuti di discussione.</b> ${o[2]} Si guardano insieme i badge conquistati.</li></ol>`; }
  else if (tSel === 'uso') h = `<h3>Come si usa EduCode</h3><ul><li>Quattro mondi per fasce d'età; il docente può aprirli tutti, per recupero, potenziamento e pluriclassi.</li><li>Mondo 1: si gioca toccando le figure, Bit legge le consegne ad alta voce.</li><li>Mondi 2-4: si trascinano i blocchi sotto «Via!», oppure si tocca un blocco della tavolozza per aggiungerlo in fondo al programma.</li><li>«Un passo» esegue un comando alla volta: utile per trovare gli errori.</li><li>Stelle: una per il livello superato, le altre per la precisione (pochi errori, programma corto).</li><li>«Aiuto» dà un suggerimento alla volta e non toglie stelle.</li><li>Nessun dato raccolto: i progressi restano nel browser di questo dispositivo.</li></ul>`;
  else { const a = w.acts.find(x => x.id === tSel), t = EC.TEACH[tSel]; h = `<h3>${a.title} · ${a.con}</h3><p><b>Obiettivo.</b> ${t.ob}</p><p><b>Versione senza schermo.</b> ${t.un}</p><p><b>Domande per la discussione</b></p><ul>${t.dom.map(d => `<li>${d}</li>`).join('')}</ul><p><b>Collegamenti.</b> ${t.li}</p><p><b>I tre livelli</b></p><ol>${a.levels.map(l => `<li>${esc(l.text)}</li>`).join('')}</ol>`; }
  $('#tBody').innerHTML = h;
}
const openTeacher = (sel = 'ora') => { tW = $('#home').hidden ? wi : 0; tSel = $('#play').hidden ? sel : A.id; renderTeacher(); $('#teacher').showModal(); };
$('#openTeacher').addEventListener('click', () => openTeacher());
$('#oneHour').addEventListener('click', () => openTeacher('ora'));
$('#closeTeacher').addEventListener('click', () => $('#teacher').close());
$('#tWorlds').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tW = +b.dataset.tw; tSel = 'ora'; renderTeacher(); } });
$('#tTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tSel = b.dataset.t; renderTeacher(); } });
$('#resetAll').addEventListener('click', () => { prog = {_m: 1}; save(); renderHome(); $('#resetAll').textContent = 'Progressi cancellati'; });

/* ---- lingua ---- */
$('#langSel').innerHTML = EC.LANGS.map(([c, n]) => `<option value="${c}" ${c === EC.lang ? 'selected' : ''}>${n}</option>`).join('');
$('#langSel').addEventListener('change', e => EC.setLang(e.target.value));
if (EC.lang !== 'it' && EC.lang !== 'xx') { const b = $('#biBtn'); b.hidden = false; b.setAttribute('aria-pressed', String(EC.bilingual)); b.addEventListener('click', () => { EC.setBilingual(!EC.bilingual); b.setAttribute('aria-pressed', String(EC.bilingual)); }); }
$('#speakIt').addEventListener('click', () => speak(L.text, true));

{ const h = document.getElementById('heroT'); if (h && EC.lang !== 'it') { const t = EC.tr('Il mondo di Bit'); h.innerHTML = esc(t).replace(/(Bit|Біт\S*|بِت|বিট\S*)/u, '<span>$1</span>'); } }
/* ---- avvio ---- */
renderHome();
const h0 = location.hash.slice(1), [hw, ha] = h0.split('-'), w0 = W.findIndex(w => w.id === hw);
if (w0 >= 0) { openWorld(w0); const a0 = W[w0].acts.findIndex(a => a.id === ha); if (a0 >= 0) openAct(a0); } else show('home');
window.EDU = {W, openWorld, openAct: (w, a, l) => { openWorld(w); return openAct(a, l); }, run: () => run(false), state: () => ({S, L, busy, sess, fails}), ws: () => ws, ensureBlockly, specLoad: spec => { const s = startBlock(); let n = s.getNextBlock(); if (n) n.dispose(false); ws.getTopBlocks(false).filter(b => b.type === 'f_def').forEach(b => b.dispose(false)); const defs = spec.filter(x => x.def), main = spec.filter(x => !x.def); defs.forEach((d, i) => { const st = {type: 'f_def', x: 320, y: 30 + i * 260, fields: {F: d.def}, inputs: {DO: {block: chain(d.body)}}}; Blockly.serialization.blocks.append(st, ws); }); if (main.length) { const nb = Blockly.serialization.blocks.append(chain(main), ws); s.nextConnection.connect(nb.previousConnection); } }};
})();

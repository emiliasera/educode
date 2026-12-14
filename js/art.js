/* EduCode · disegni: Bit, ambienti, figure, icone. Tutto in SVG, nessuna immagine esterna. */
window.EC = window.EC || {};
(() => {
const uri = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.startsWith('<svg') ? s : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">${s}</svg>`);
EC.uri = uri;

/* ---------- Bit (riquadro 0-100) ---------- */
EC.bit = (mood = 'ok', acc = '') => {
  const eyes = mood === 'happy' ? '<path d="M36 43 Q41 36 46 43 M54 43 Q59 36 64 43" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"/>'
    : mood === 'sad' ? '<path d="M37 38 l8 8 M45 38 l-8 8 M55 38 l8 8 M63 38 l-8 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'
    : mood === 'think' ? '<ellipse cx="41" cy="40" rx="4.5" ry="5" fill="#fff"/><ellipse cx="59" cy="40" rx="4.5" ry="5" fill="#fff"/><circle cx="43" cy="38" r="1.8" fill="#1d2340"/><circle cx="61" cy="38" r="1.8" fill="#1d2340"/>'
    : '<ellipse cx="41" cy="41" rx="4.5" ry="6" fill="#fff"/><ellipse cx="59" cy="41" rx="4.5" ry="6" fill="#fff"/><circle cx="42.5" cy="39" r="1.6" fill="#1d2340"/><circle cx="60.5" cy="39" r="1.6" fill="#1d2340"/>';
  const mouth = mood === 'happy' ? '<path d="M41 48 Q50 57 59 48" stroke="#fff" stroke-width="3" fill="#ff8fb1" stroke-linecap="round"/>'
    : mood === 'sad' ? '<path d="M42 52 q4 -4 8 0 q4 4 8 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    : '<path d="M43 49 Q50 54 57 49" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  let back = '', front = '';
  if (acc === 'm2') back = '<rect x="66" y="58" width="13" height="24" rx="4" fill="#f28c28" stroke="#b85d10" stroke-width="2"/>';
  if (acc === 'm1') front = '<ellipse cx="50" cy="22" rx="38" ry="7" fill="#f2cf6b" stroke="#c99a2e" stroke-width="2"/><path d="M30 22 Q32 6 50 6 Q68 6 70 22z" fill="#f6dc8a" stroke="#c99a2e" stroke-width="2"/><rect x="31" y="15" width="38" height="5" fill="#e5413b"/>';
  if (acc === 'm3') front = '<rect x="26" y="26" width="48" height="16" rx="8" fill="#9fe3ff" fill-opacity=".55" stroke="#ff7a3d" stroke-width="3"/><path d="M78 30 v-16 h-6" stroke="#ff7a3d" stroke-width="4" fill="none" stroke-linecap="round"/>';
  if (acc === 'm4') front = '<circle cx="50" cy="42" r="40" fill="#bfe8ff" fill-opacity=".22" stroke="#cfefff" stroke-width="3"/><path d="M28 24 a30 30 0 0 1 18 -12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>';
  const ant = acc === 'm1' ? '' : '<line x1="50" y1="8" x2="50" y2="20" stroke="#24304f" stroke-width="4"/><circle cx="50" cy="8" r="6" fill="#f28c28"/>';
  return `${back}${ant}<rect x="20" y="20" width="60" height="44" rx="14" fill="#2ec4b6" stroke="#1b8c82" stroke-width="3"/><rect x="28" y="28" width="44" height="28" rx="9" fill="#1d2340"/>${eyes}${mouth}
  <path d="M30 70 L18 78 M70 70 L82 78" stroke="#1b8c82" stroke-width="4" stroke-linecap="round"/>
  <rect x="30" y="64" width="40" height="20" rx="6" fill="#2ec4b6" stroke="#1b8c82" stroke-width="3"/><circle cx="50" cy="74" r="4" fill="#ffd34d"/>
  <circle cx="38" cy="88" r="7" fill="#24304f"/><circle cx="62" cy="88" r="7" fill="#24304f"/><circle cx="38" cy="88" r="2.5" fill="#8a94b8"/><circle cx="62" cy="88" r="2.5" fill="#8a94b8"/>${front}`;
};

/* ---------- elementi di scena (riquadro 0-100) ---------- */
EC.ART = {
  tree: '<ellipse cx="50" cy="90" rx="24" ry="5" fill="#000" opacity=".12"/><rect x="44" y="58" width="12" height="32" rx="3" fill="#8b5a2b"/><circle cx="50" cy="42" r="28" fill="#3e9b4f"/><circle cx="38" cy="34" r="10" fill="#5cb85c"/><circle cx="62" cy="50" r="6" fill="#e5413b"/>',
  apple: '<ellipse cx="50" cy="82" rx="16" ry="4" fill="#000" opacity=".12"/><circle cx="50" cy="58" r="20" fill="#e5413b"/><rect x="48" y="30" width="4" height="12" rx="2" fill="#6b3e1d"/><ellipse cx="60" cy="36" rx="9" ry="5" fill="#3e9b4f"/><circle cx="43" cy="52" r="5" fill="#ff8a80"/>',
  oven: '<ellipse cx="50" cy="90" rx="34" ry="5" fill="#000" opacity=".12"/><rect x="62" y="16" width="10" height="22" fill="#9c4a1f"/><circle cx="67" cy="9" r="5" fill="#fff" opacity=".85"/><circle cx="74" cy="4" r="3.5" fill="#fff" opacity=".6"/><polygon points="12,46 50,14 88,46" fill="#d9622b"/><rect x="18" y="44" width="64" height="44" rx="6" fill="#f6c78f"/><path d="M38 88 v-18 a12 12 0 0124 0 v18z" fill="#7a3b16"/><circle cx="50" cy="74" r="5" fill="#ffb347"/><rect x="24" y="52" width="10" height="10" rx="2" fill="#bfe3ff"/><rect x="66" y="52" width="10" height="10" rx="2" fill="#bfe3ff"/>',
  cabbage: '<circle cx="50" cy="56" r="24" fill="#7cc36b"/><circle cx="42" cy="50" r="12" fill="#9bd86f"/><circle cx="58" cy="52" r="11" fill="#9bd86f"/><path d="M50 36 v40" stroke="#4f9a44" stroke-width="3"/>',
  bush: '<ellipse cx="50" cy="86" rx="30" ry="5" fill="#000" opacity=".12"/><circle cx="34" cy="62" r="18" fill="#4fae5a"/><circle cx="62" cy="58" r="22" fill="#3e9b4f"/><circle cx="48" cy="46" r="16" fill="#5cb85c"/><circle cx="40" cy="58" r="3" fill="#ff8fb1"/><circle cx="64" cy="48" r="3" fill="#fff"/>',
  pond: '<ellipse cx="50" cy="56" rx="40" ry="28" fill="#6cc3f0"/><ellipse cx="50" cy="56" rx="40" ry="28" fill="none" stroke="#4aa6d6" stroke-width="3"/><ellipse cx="38" cy="50" rx="10" ry="4" fill="#fff" opacity=".5"/><ellipse cx="64" cy="64" rx="8" ry="5" fill="#3e9b4f"/>',
  strawberry: '<ellipse cx="50" cy="84" rx="16" ry="4" fill="#000" opacity=".12"/><path d="M50 82 C28 70 26 46 36 40 C42 36 58 36 64 40 C74 46 72 70 50 82z" fill="#e5413b"/><path d="M38 40 l6 -10 l6 8 l6 -8 l6 10z" fill="#3e9b4f"/><g fill="#ffe08a"><circle cx="44" cy="52" r="2"/><circle cx="56" cy="52" r="2"/><circle cx="50" cy="62" r="2"/><circle cx="42" cy="66" r="2"/><circle cx="58" cy="66" r="2"/></g>',
  flower: '<rect x="48" y="50" width="4" height="34" fill="#3e9b4f"/><g fill="#ff8fb1"><circle cx="50" cy="34" r="10"/><circle cx="36" cy="44" r="10"/><circle cx="64" cy="44" r="10"/><circle cx="42" cy="58" r="10"/><circle cx="58" cy="58" r="10"/></g><circle cx="50" cy="47" r="8" fill="#ffd34d"/>',
  rock: '<ellipse cx="50" cy="84" rx="32" ry="6" fill="#000" opacity=".15"/><path d="M18 80 L26 50 L46 34 L70 40 L84 62 L80 82z" fill="#8d93a8"/><path d="M46 34 L54 56 L84 62" stroke="#6b7088" stroke-width="3" fill="none"/><path d="M30 52 L40 44" stroke="#b5bacb" stroke-width="4" stroke-linecap="round"/>',
  palm: '<ellipse cx="50" cy="90" rx="22" ry="5" fill="#000" opacity=".12"/><path d="M50 90 Q46 60 54 34" stroke="#a5713e" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M54 34 q-24 -8 -38 6 q18 -2 38 -6z M54 34 q24 -10 36 4 q-18 -4 -36 -4z M54 34 q-8 -22 -26 -24 q12 10 26 24z M54 34 q14 -20 32 -18 q-16 6 -32 18z" fill="#2f9a4e"/><circle cx="50" cy="38" r="4" fill="#7a4a1f"/><circle cx="58" cy="38" r="4" fill="#7a4a1f"/>',
  shell: '<path d="M28 74 Q30 40 50 34 Q70 40 72 74z" fill="#ffb3c7" stroke="#e57a9a" stroke-width="3"/><path d="M50 36 v38 M38 40 l-4 34 M62 40 l4 34" stroke="#e57a9a" stroke-width="2.5"/><rect x="42" y="72" width="16" height="7" rx="3" fill="#e57a9a"/>',
  chest: '<ellipse cx="50" cy="88" rx="32" ry="5" fill="#000" opacity=".15"/><rect x="18" y="46" width="64" height="38" rx="5" fill="#a0612e" stroke="#6e3e18" stroke-width="3"/><path d="M18 50 Q18 26 50 26 Q82 26 82 50z" fill="#c07a3c" stroke="#6e3e18" stroke-width="3"/><rect x="44" y="46" width="12" height="16" rx="2" fill="#ffd34d" stroke="#b58a12" stroke-width="2"/><path d="M18 60 h64" stroke="#ffd34d" stroke-width="4"/><circle cx="30" cy="34" r="3" fill="#fff8b0"/><circle cx="72" cy="30" r="2.5" fill="#fff8b0"/>'
};
EC.tile = {
  m1: (x, y) => (x + y) % 2 ? '#c9ecaa' : '#d8f3bf',
  m2: (x, y) => (x + y) % 2 ? '#d5efbf' : '#e3f5d2',
  m3: (x, y) => (x + y) % 2 ? '#f6dc9b' : '#f9e6b4',
  m4: (x, y) => (x + y) % 2 ? '#232a52' : '#283060'
};
EC.water = (x, y, c) => `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="#5fb8ea"/><path d="M${x + c * .15} ${y + c * .4} q${c * .12} -${c * .1} ${c * .24} 0 t${c * .24} 0 M${x + c * .35} ${y + c * .72} q${c * .12} -${c * .1} ${c * .24} 0 t${c * .24} 0" stroke="#bde6fb" stroke-width="${c * .04}" fill="none" stroke-linecap="round"/>`;

/* ---------- figure delle storie (riquadro 0-100) ---------- */
const soil = '<path d="M10 78 Q50 62 90 78 V92 H10z" fill="#8b5a2b"/>';
EC.PIC = {
  seme: soil + '<ellipse cx="50" cy="72" rx="7" ry="5" fill="#d9a35b" stroke="#8b5a2b" stroke-width="2"/><path d="M38 40 q12 -12 24 0" stroke="#6cc3f0" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 6"/>',
  germoglio: soil + '<path d="M50 72 V52" stroke="#3e9b4f" stroke-width="4"/><path d="M50 56 q-14 -2 -16 -14 q12 0 16 14z M50 52 q12 -4 16 -16 q-14 0 -16 16z" fill="#5cb85c"/>',
  fiore: soil + EC.ART.flower.replace('y="50" width="4" height="34"', 'y="44" width="4" height="30"'),
  bagna: '<rect x="40" y="6" width="20" height="12" rx="3" fill="#8d93a8"/><g fill="#6cc3f0"><path d="M44 24 q3 6 0 9 q-3 -3 0 -9z"/><path d="M52 30 q3 6 0 9 q-3 -3 0 -9z"/><path d="M58 22 q3 6 0 9 q-3 -3 0 -9z"/></g><path d="M22 60 q0 -14 14 -14 h12 v28 h-12 q-14 0 -14 -14z M78 60 q0 -14 -14 -14 h-12 v28 h12 q14 0 14 -14z" fill="#f2c39b" stroke="#c8915f" stroke-width="2"/>',
  sapone: '<rect x="22" y="44" width="56" height="30" rx="12" fill="#ff8fb1" stroke="#e05a86" stroke-width="3"/><g fill="#fff" stroke="#bfe3ff" stroke-width="2"><circle cx="34" cy="32" r="7"/><circle cx="52" cy="24" r="9"/><circle cx="68" cy="34" r="6"/></g>',
  sfrega: '<path d="M18 58 q0 -14 14 -14 h18 v28 h-18 q-14 0 -14 -14z M82 58 q0 -14 -14 -14 h-18 v28 h18 q14 0 14 -14z" fill="#f2c39b" stroke="#c8915f" stroke-width="2"/><g fill="#fff" stroke="#bfe3ff" stroke-width="2"><circle cx="40" cy="40" r="6"/><circle cx="56" cy="36" r="8"/><circle cx="64" cy="76" r="6"/><circle cx="34" cy="78" r="5"/></g>',
  asciuga: '<rect x="24" y="20" width="52" height="62" rx="6" fill="#6cc3f0" stroke="#3d8fc0" stroke-width="3"/><path d="M24 66 h52 M24 72 h52" stroke="#fff" stroke-width="3"/><rect x="18" y="14" width="64" height="8" rx="4" fill="#8d93a8"/>',
  sveglia: '<rect x="0" y="64" width="100" height="36" fill="#9bd86f"/><circle cx="50" cy="64" r="22" fill="#ffd34d"/><g stroke="#ffb000" stroke-width="4" stroke-linecap="round"><path d="M50 32 v-12 M24 44 l-9 -8 M76 44 l9 -8 M18 64 h-10 M82 64 h10"/></g><rect x="0" y="64" width="100" height="36" fill="#9bd86f"/>',
  colazione: '<path d="M22 44 h44 v22 a22 18 0 01-44 0z" fill="#fff" stroke="#c9d3dc" stroke-width="3"/><path d="M66 50 h8 a8 8 0 010 16 h-8" stroke="#c9d3dc" stroke-width="4" fill="none"/><path d="M34 34 q4 -8 0 -14 M46 34 q4 -8 0 -14" stroke="#bbb" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="84" rx="34" ry="6" fill="#e3dccf"/>',
  gioco: '<circle cx="50" cy="54" r="28" fill="#e5413b"/><path d="M22 54 h56 M50 26 v56" stroke="#fff" stroke-width="5"/><path d="M28 36 q22 18 44 0 M28 72 q22 -18 44 0" stroke="#ffd34d" stroke-width="5" fill="none"/>',
  nanna: '<rect width="100" height="100" rx="14" fill="#1d2340"/><path d="M60 20 a26 26 0 1 0 18 40 a20 20 0 0 1 -18 -40z" fill="#ffd34d"/><g fill="#fff"><circle cx="24" cy="24" r="2.5"/><circle cx="36" cy="72" r="2"/><circle cx="80" cy="80" r="2.5"/><circle cx="18" cy="56" r="1.8"/></g>',
  maglietta: '<path d="M30 20 L16 32 L24 44 L32 38 V84 H68 V38 L76 44 L84 32 L70 20 Q50 32 30 20z" fill="#3d6fe0" stroke="#2a52b0" stroke-width="3"/><circle cx="50" cy="56" r="7" fill="#ffd34d"/>',
  calze: '<path d="M30 14 h18 v40 l14 12 q6 10 -4 16 l-26 -14 q-4 -4 -2 -10z" fill="#fff" stroke="#c9d3dc" stroke-width="3"/><path d="M30 24 h18 M30 34 h18" stroke="#e5413b" stroke-width="4"/>',
  scarpe: '<path d="M16 50 q0 -12 10 -12 h18 q6 12 22 16 q20 4 20 16 v6 h-70z" fill="#a0612e" stroke="#6e3e18" stroke-width="3"/><path d="M14 76 h74" stroke="#4a2a12" stroke-width="6" stroke-linecap="round"/><path d="M40 46 l8 -4 M44 52 l8 -4" stroke="#fff" stroke-width="2.5"/>'
};

/* ---------- vestiti di Bit (coordinate di Bit) ---------- */
const hat = c => `<ellipse cx="50" cy="20" rx="30" ry="6" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2"/><path d="M32 20 Q34 2 50 2 Q66 2 68 20z" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="50" cy="3" r="4" fill="#fff"/>`;
const scarf = c => `<rect x="24" y="60" width="52" height="9" rx="4" fill="${c}" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/><path d="M62 66 l4 18 l8 -2 l-4 -16z" fill="${c}" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/>`;
const boots = c => `<rect x="28" y="80" width="20" height="16" rx="5" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2"/><rect x="52" y="80" width="20" height="16" rx="5" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2"/>`;
const gloves = c => `<circle cx="16" cy="79" r="7" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="84" cy="79" r="7" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2"/>`;
const iScarf = c => `<path d="M8 34 Q50 18 92 34 V50 Q50 34 8 50z" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2.5"/><path d="M52 44 L44 90 H60 L64 44z M60 44 L72 86 H86 L70 42z" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2.5"/><path d="M20 38 v10 M34 33 v10 M66 33 v10 M80 38 v10 M46 80 h12 M74 78 h10" stroke="#fff" stroke-width="3" opacity=".7"/>`;
const iBoots = c => [10, 54].map(x => `<path d="M${x} 16 h22 v46 h14 q6 0 6 8 v14 h-42z" fill="${c}" stroke="rgba(0,0,0,.3)" stroke-width="2.5"/><path d="M${x} 78 h42" stroke="rgba(0,0,0,.35)" stroke-width="6"/><rect x="${x}" y="16" width="22" height="8" fill="#fff" opacity=".6"/>`).join('');
const iGloves = c => [[2, 1], [98, -1]].map(([x, s]) => `<g transform="translate(${x} 12) scale(${s * .85} .85)"><path d="M10 40 Q10 18 26 18 Q42 18 42 40 V72 H10z" fill="${c}" stroke="rgba(0,0,0,.3)" stroke-width="2.5"/><ellipse cx="44" cy="54" rx="7" ry="11" fill="${c}" stroke="rgba(0,0,0,.3)" stroke-width="2.5"/><rect x="8" y="70" width="36" height="12" rx="4" fill="#fff" stroke="rgba(0,0,0,.2)" stroke-width="2"/></g>`).join('');
EC.CLOTH = {
  hatY: ['il cappello giallo', 'hat', hat('#ffd34d')], hatR: ['il cappello rosso', 'hat', hat('#e5413b')],
  scarfB: ['la sciarpa blu', 'scarf', scarf('#3d6fe0'), iScarf('#3d6fe0')], scarfG: ['la sciarpa verde', 'scarf', scarf('#2fa84f'), iScarf('#2fa84f')],
  bootsR: ['gli stivali rossi', 'boots', boots('#e5413b'), iBoots('#e5413b')], bootsY: ['gli stivali gialli', 'boots', boots('#ffd34d'), iBoots('#ffd34d')],
  glovesP: ['i guanti rosa', 'gloves', gloves('#ff8fb1'), iGloves('#ff8fb1')], glovesO: ['i guanti arancioni', 'gloves', gloves('#f28c28'), iGloves('#f28c28')],
  glasses: ['gli occhiali neri', 'glasses', '<circle cx="40" cy="41" r="9" fill="#111" stroke="#444" stroke-width="2"/><circle cx="60" cy="41" r="9" fill="#111" stroke="#444" stroke-width="2"/><path d="M49 41 h2" stroke="#444" stroke-width="3"/>'],
  glassesH: ['gli occhiali a cuore', 'glasses', '<path d="M40 50 l-10 -10 a6 6 0 0 1 10 -7 a6 6 0 0 1 10 7z M60 50 l-10 -10 a6 6 0 0 1 10 -7 a6 6 0 0 1 10 7z" fill="#ff5a8a" stroke="#c23266" stroke-width="2"/>']
};
EC.clothIcon = (k, at = '') => {
  const [, part, art, icon] = EC.CLOTH[k];
  if (icon) return `<svg ${at} viewBox="0 0 100 100" aria-hidden="true">${icon}</svg>`;
  const vb = {hat: '20 -2 60 30', scarf: '20 56 60 32', boots: '24 76 52 24', gloves: '6 66 88 26', glasses: '26 28 48 26'}[part];
  return `<svg ${at} viewBox="${vb}" aria-hidden="true">${art}</svg>`;
};

/* ---------- meteo e oggetti ---------- */
EC.WEATHER = {
  sole: ['Il sole', '<circle cx="50" cy="44" r="18" fill="#ffd34d"/><g stroke="#ffb000" stroke-width="5" stroke-linecap="round"><path d="M50 14 v-8 M50 74 v8 M20 44 h-8 M80 44 h8 M29 23 l-6 -6 M71 23 l6 -6 M29 65 l-6 6 M71 65 l6 6"/></g>'],
  pioggia: ['La pioggia', '<g fill="#cfd8e6"><circle cx="36" cy="38" r="14"/><circle cx="54" cy="32" r="18"/><circle cx="68" cy="42" r="12"/><rect x="30" y="38" width="44" height="14" rx="7"/></g><g stroke="#3d8fe0" stroke-width="4" stroke-linecap="round"><path d="M36 62 l-4 10 M52 62 l-4 10 M68 62 l-4 10 M44 78 l-4 10 M60 78 l-4 10"/></g>'],
  neve: ['La neve', '<g fill="#e3eaf5"><circle cx="36" cy="38" r="14"/><circle cx="54" cy="32" r="18"/><circle cx="68" cy="42" r="12"/><rect x="30" y="38" width="44" height="14" rx="7"/></g><g stroke="#9cc4ff" stroke-width="3" stroke-linecap="round"><path d="M36 64 v12 M30 70 h12 M60 66 v12 M54 72 h12 M48 82 v10 M43 87 h10"/></g>'],
  vento: ['Il vento', '<g stroke="#8fb7d8" stroke-width="6" fill="none" stroke-linecap="round"><path d="M10 34 h46 a10 10 0 1 0 -10 -10"/><path d="M10 52 h62 a10 10 0 1 1 -10 10"/><path d="M18 70 h30"/></g><path d="M76 30 q8 -2 10 6 q-8 4 -10 -6z" fill="#5cb85c"/><path d="M80 72 q8 2 6 10 q-8 -2 -6 -10z" fill="#f28c28"/>']
};
EC.OBJ = {
  ombrello: ['l\'ombrello', '<path d="M14 50 Q50 0 86 50 Q74 42 62 50 Q50 42 38 50 Q26 42 14 50z" fill="#e5413b" stroke="#b02a26" stroke-width="2"/><path d="M50 48 V82 q0 8 -8 8 q-6 0 -6 -6" stroke="#4a2a12" stroke-width="4" fill="none" stroke-linecap="round"/>'],
  occhiali: ['gli occhiali da sole', '<circle cx="32" cy="52" r="15" fill="#1d2340" stroke="#f28c28" stroke-width="4"/><circle cx="68" cy="52" r="15" fill="#1d2340" stroke="#f28c28" stroke-width="4"/><path d="M47 50 h6 M17 48 l-8 -8 M83 48 l8 -8" stroke="#f28c28" stroke-width="4" stroke-linecap="round"/><path d="M24 46 l8 -4 M60 46 l8 -4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'],
  berretto: ['il berretto di lana', '<path d="M18 66 Q18 22 50 22 Q82 22 82 66z" fill="#3d6fe0"/><rect x="14" y="62" width="72" height="16" rx="7" fill="#ffd34d"/><circle cx="50" cy="18" r="9" fill="#fff"/><path d="M34 34 v26 M50 26 v34 M66 34 v26" stroke="#2a52b0" stroke-width="3"/>'],
  aquilone: ['l\'aquilone', '<path d="M50 8 L80 40 L50 76 L20 40z" fill="#ff8fb1" stroke="#c23266" stroke-width="3"/><path d="M50 8 V76 M20 40 H80" stroke="#c23266" stroke-width="2"/><path d="M50 76 q-6 8 0 12 q6 4 0 10" stroke="#4a2a12" stroke-width="2" fill="none"/><path d="M44 86 l6 -2 l-2 6z M52 94 l6 -2 l-2 6z" fill="#ffd34d"/>']
};
EC.NEED = {pioggia: 'ombrello', sole: 'occhiali', neve: 'berretto', vento: 'aquilone'};

/* ---------- icone dei blocchi ---------- */
EC.arrowIcon = r => uri(`<g transform="rotate(${r} 20 20)"><path d="M20 5 L33 20 H25 V35 H15 V20 H7 Z" fill="#fff"/></g>`);
EC.ICON = {
  flag: uri('<path d="M10 5 L33 20 L10 35 Z" fill="#fff"/>'),
  basket: uri('<path d="M8 17h24l-3 16H11z" fill="#fff"/><path d="M13 17 Q20 4 27 17" stroke="#fff" stroke-width="3" fill="none"/>'),
  brush: uri('<path d="M28 5 L35 12 L18 29 L11 22 Z" fill="#fff"/><path d="M10 24 L16 30 Q12 37 4 36 Q5 28 10 24z" fill="#ffe08a"/>'),
  repeat: uri('<path d="M30 14 A11 11 0 1 0 31 25" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M24 9 L32 14 L25 20" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  fwd: uri('<path d="M20 4 L32 18 H24 V36 H16 V18 H8 Z" fill="#fff"/>'),
  left: uri('<path d="M30 36 V22 Q30 12 20 12 H14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M16 4 L6 12 L16 20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  right: uri('<path d="M10 36 V22 Q10 12 20 12 H26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M24 4 L34 12 L24 20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  jump: uri('<path d="M5 32 Q20 0 35 32" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M28 28 L35 33 L37 25" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M14 36 h12" stroke="#fff" stroke-width="3" opacity=".6"/>'),
  ifq: uri('<path d="M20 3 L37 20 L20 37 L3 20Z" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M16 15 q0 -5 5 -5 q5 0 5 5 q0 4 -5 6 v3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="21" cy="29" r="2" fill="#fff"/>'),
  chest: uri('<rect x="6" y="18" width="28" height="16" rx="2" fill="#fff"/><path d="M6 20 Q6 8 20 8 Q34 8 34 20z" fill="#fff"/><rect x="17" y="17" width="6" height="7" fill="#c99700"/>'),
  pen: uri('<path d="M28 5 L35 12 L15 32 L6 34 L8 25 Z" fill="#fff"/>'),
  fn: uri('<rect x="5" y="9" width="30" height="22" rx="5" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M14 15 h12 M14 20 h8 M14 25 h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>')
};
EC.swatch = c => uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30"><circle cx="15" cy="15" r="12" fill="${c}" stroke="#ffffff" stroke-width="3"/></svg>`);
})();

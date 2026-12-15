/* EduCode · lingue. L'italiano è la lingua di partenza: ogni testo italiano mostrato nella pagina
   viene sostituito con la traduzione della lingua scelta, se c'è; altrimenti resta in italiano. */
(() => {
const LANGS = [
  ['it', 'Italiano', 'it-IT', 'it'], ['en', 'English', 'en-GB', 'en'], ['fr', 'Français', 'fr-FR', 'fr'], ['es', 'Español', 'es-ES', 'es'],
  ['ro', 'Română', 'ro-RO', 'ro'], ['sq', 'Shqip', 'sq-AL', 'sq'], ['uk', 'Українська', 'uk-UA', 'uk'], ['zh', '中文', 'zh-CN', 'zh-hans'],
  ['ar', 'العربية', 'ar-SA', 'ar'], ['bn', 'বাংলা', 'bn-BD', 'bn']
];
const EC = window.EC = window.EC || {};
const qs = new URLSearchParams(location.search), q = qs.get('lang'), collect = qs.get('collect') === '1';
let saved = null; try { saved = localStorage.getItem('educode.lang'); } catch (e) {}
const ok = c => LANGS.some(l => l[0] === c);
const lang = collect ? 'xx' : ok(q) ? q : ok(saved) ? saved : 'it';
if (ok(q)) try { localStorage.setItem('educode.lang', q); } catch (e) {}
let bi = '1'; try { bi = localStorage.getItem('educode.bi') ?? '1'; } catch (e) {}
EC.LANGS = LANGS; EC.lang = lang; EC.L = LANGS.find(l => l[0] === lang) || LANGS[0]; EC.rtl = lang === 'ar'; EC.bilingual = lang !== 'it' && bi === '1';
EC.DICT = {}; EC.SEEN = collect ? new Map() : null;
document.documentElement.lang = lang === 'xx' ? 'it' : EC.L[0];
if (EC.rtl) document.documentElement.dir = 'rtl';

EC.setLang = c => { try { localStorage.setItem('educode.lang', c); } catch (e) {} const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.set('lang', c); location.href = u.toString(); } else location.reload(); };
EC.setBilingual = v => { try { localStorage.setItem('educode.bi', v ? '1' : '0'); } catch (e) {} EC.bilingual = v; document.body.classList.toggle('bi', v); };

const NUM = /(?<![%\d])\d+(?:[.,]\d+)?/g;
let PAT = [];
function buildPat() {
  PAT = Object.keys(EC.DICT).filter(k => /\{[a-z]\}/.test(k)).map(k => {
    const names = [];
    const src = k.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{([a-z])\}/g, (_, n) => { names.push(n); return '(.+?)'; });
    return {re: new RegExp('^' + src + '$', 's'), names, v: EC.DICT[k]};
  });
}
function seen(k, ctx) { if (EC.SEEN && !EC.SEEN.has(k)) EC.SEEN.set(k, ctx || 'app'); }
const hasWord = s => /\p{L}/u.test(s);
EC.tr = (s, ctx) => {
  if (typeof s !== 'string' || (lang === 'it')) return s;
  const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2];
  if (!core || !hasWord(core)) return s;
  let out = EC.DICT[core];
  if (out === undefined) {
    const nums = []; const k = core.replace(NUM, x => { nums.push(x); return '{' + (nums.length - 1) + '}'; });
    if (nums.length) { seen(k, ctx); const v = EC.DICT[k]; if (v !== undefined) out = v.replace(/\{(\d+)\}/g, (_, i) => nums[i] ?? ''); }
    else seen(core, ctx);
  }
  if (out === undefined) for (const p of PAT) { const r = core.match(p.re); if (r) { out = p.v; p.names.forEach((n, i) => { out = out.split('{' + n + '}').join(EC.tr(r[i + 1], ctx)); }); break; } }
  return out === undefined ? s : m[1] + out + m[3];
};

/* traduzione automatica di tutto ciò che compare nella pagina */
const SKIP = '[data-notr], #blk, script, style, [class*="blockly"], .blocklyWidgetDiv, .blocklyTooltipDiv, .blocklyDropDownDiv';
const ATTR = ['aria-label', 'title', 'placeholder', 'alt'];
function ctxOf(el) { return el && el.closest && el.closest('#teacher') ? 'doc' : 'app'; }
function trText(n) { const p = n.parentElement; if (!p || p.closest(SKIP)) return; const v = EC.tr(n.data, ctxOf(p)); if (v !== n.data) n.data = v; }
function trEl(el) { if (el.closest(SKIP)) return; ATTR.forEach(a => { const o = el.getAttribute(a); if (o) { const v = EC.tr(o, ctxOf(el)); if (v !== o) el.setAttribute(a, v); } }); }
function walk(root) {
  if (root.nodeType === 3) return trText(root);
  if (root.nodeType !== 1) return;
  if (root.closest(SKIP)) return;
  trEl(root); root.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(trEl);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) trText(n);
}
EC.startI18n = () => {
  buildPat();
  document.body.classList.toggle('bi', EC.bilingual);
  if (lang === 'it') return;
  walk(document.body); document.title = EC.tr(document.title);
  new MutationObserver(ms => ms.forEach(m => {
    if (m.type === 'characterData') trText(m.target);
    else if (m.type === 'attributes') trEl(m.target);
    else m.addedNodes.forEach(walk);
  })).observe(document.body, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR});
};

/* caricamento in ordine: dizionario, disegni, livelli, app */
const files = [];
if (lang !== 'it' && lang !== 'xx') files.push('js/lang/' + lang + '.js');
files.push('js/art.js', 'js/levels.js', 'js/app.js');
(function next() {
  const f = files.shift();
  if (!f) { EC.startI18n(); return; }
  const s = document.createElement('script'); s.src = f; s.onload = next; s.onerror = next; document.body.appendChild(s);
})();
})();

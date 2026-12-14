/* EduCode · i quattro mondi, le 24 attività e i 72 livelli */
(() => {
const g = s => EC.uri(s);

/* ---- dati comuni del Mondo 2 ---- */
EC.COL = {r: ['#e5413b', 'rosso'], b: ['#3d6fe0', 'blu'], y: ['#f5c400', 'giallo'], g: ['#2fa84f', 'verde']};
EC.CAKE = {
  base: {c: ['#7b4a2d', 'al cioccolato'], v: ['#f6dfa4', 'alla vaniglia'], f: ['#f4a3b5', 'alla fragola']},
  crema: {w: ['#ffffff', 'bianca'], r: ['#f7c6d3', 'rosa'], c: ['#a0673f', 'al cioccolato']},
  deco: {ciliegia: 'ciliegia', candela: 'candelina', fragola: 'fragola'}
};
EC.decoArt = (d, x, y) => {
  if (d === 'ciliegia') return `<path d="M${x} ${y - 14} q6 -12 14 -14" stroke="#3e7d2f" stroke-width="3" fill="none"/><circle cx="${x}" cy="${y - 8}" r="9" fill="#d7263d"/><circle cx="${x - 3}" cy="${y - 11}" r="2.5" fill="#fff" opacity=".7"/>`;
  if (d === 'candela') return `<rect x="${x - 4}" y="${y - 34}" width="8" height="34" rx="2" fill="#7fb7ff"/><path d="M${x} ${y - 50} q7 8 0 13 q-7 -5 0 -13z" fill="#ffb000"/>`;
  return `<path d="M${x} ${y} q-13 -10 -9 -20 q9 -5 18 0 q4 10 -9 20z" fill="#e5413b"/><path d="M${x - 7} ${y - 21} l7 -6 l7 6" fill="#3e9b4f"/><circle cx="${x - 3}" cy="${y - 12}" r="1.4" fill="#ffe08a"/><circle cx="${x + 3}" cy="${y - 8}" r="1.4" fill="#ffe08a"/>`;
};
EC.RC = {
  lava: ['lava le mani', g('<path d="M10 22 q10 -6 20 0 v8 q-10 6 -20 0z" fill="#fff"/><circle cx="14" cy="10" r="3" fill="#bfe3ff"/><circle cx="22" cy="7" r="3" fill="#bfe3ff"/><circle cx="29" cy="12" r="3" fill="#bfe3ff"/>')],
  pane: ['prendi due fette di pane', g('<rect x="6" y="12" width="15" height="18" rx="5" fill="#f3d39b" stroke="#fff" stroke-width="2"/><rect x="19" y="12" width="15" height="18" rx="5" fill="#f3d39b" stroke="#fff" stroke-width="2"/>')],
  spalma: ['spalma la marmellata', g('<rect x="11" y="14" width="18" height="20" rx="4" fill="#d7263d" stroke="#fff" stroke-width="2"/><rect x="10" y="8" width="20" height="7" rx="2" fill="#fff"/>')],
  chiudi: ['chiudi il panino', g('<rect x="7" y="10" width="26" height="8" rx="4" fill="#f3d39b" stroke="#fff" stroke-width="2"/><rect x="7" y="18" width="26" height="4" fill="#d7263d"/><rect x="7" y="22" width="26" height="8" rx="4" fill="#f3d39b" stroke="#fff" stroke-width="2"/>')],
  piatto: ['metti nel piatto', g('<ellipse cx="20" cy="26" rx="16" ry="7" fill="#fff"/><ellipse cx="20" cy="25" rx="9" ry="3.5" fill="#dfe7ef"/>')],
  arance: ['prendi le arance', g('<circle cx="14" cy="22" r="9" fill="#ff9d1a" stroke="#fff" stroke-width="2"/><circle cx="27" cy="22" r="9" fill="#ff9d1a" stroke="#fff" stroke-width="2"/>')],
  taglia: ['tagliale a metà', g('<path d="M8 30 L30 8" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M6 26 a8 8 0 0116 0z" fill="#ffb347" stroke="#fff" stroke-width="2"/>')],
  spremi: ['spremi le arance', g('<path d="M8 22 h24 l-4 12 h-16z" fill="#fff"/><path d="M14 22 q6 -14 12 0" fill="#ffb347" stroke="#fff" stroke-width="2"/>')],
  versa: ['versa nel bicchiere', g('<path d="M11 8 h18 l-3 26 h-12z" fill="#fff"/><path d="M13 18 h14 l-2 14 h-10z" fill="#ff9d1a"/>')],
  cannuccia: ['metti la cannuccia', g('<path d="M13 14 h14 l-2 20 h-10z" fill="#fff"/><path d="M22 20 L28 4 h5" stroke="#ff5a8a" stroke-width="3" fill="none"/>')],
  ghiaccio: ['scalda sul fuoco', g('<path d="M20 6 q10 12 2 26 q-12 -4 -6 -18 q2 6 4 -8z" fill="#ffb000"/>')],
  lavaf: ['lava la frutta', g('<circle cx="16" cy="24" r="8" fill="#e5413b" stroke="#fff" stroke-width="2"/><circle cx="26" cy="12" r="3" fill="#bfe3ff"/><circle cx="31" cy="20" r="3" fill="#bfe3ff"/>')],
  sbuccia: ['sbuccia la banana', g('<path d="M10 30 q16 0 22 -20 q-2 16 -22 20z" fill="#ffe14d" stroke="#fff" stroke-width="2"/>')],
  pezzi: ['taglia la frutta a pezzi', g('<rect x="6" y="18" width="9" height="9" rx="2" fill="#e5413b"/><rect x="17" y="22" width="9" height="9" rx="2" fill="#ffe14d"/><rect x="27" y="16" width="9" height="9" rx="2" fill="#9bd86f"/>')],
  ciotola: ['metti tutto nella ciotola', g('<path d="M5 18 h30 a15 13 0 01-30 0z" fill="#fff"/><circle cx="14" cy="17" r="4" fill="#e5413b"/><circle cx="24" cy="15" r="4" fill="#ffe14d"/>')],
  limone: ['aggiungi il succo di limone', g('<ellipse cx="20" cy="22" rx="12" ry="9" fill="#ffe14d" stroke="#fff" stroke-width="2"/><path d="M20 4 q4 6 0 9 q-4 -3 0 -9z" fill="#ffe14d"/>')],
  mescola: ['mescola', g('<path d="M5 22 h30 a15 12 0 01-30 0z" fill="#fff"/><path d="M28 4 L18 24" stroke="#ffd9a0" stroke-width="4" stroke-linecap="round"/>')],
  inforna: ['cuoci nel forno', g('<rect x="6" y="8" width="28" height="26" rx="4" fill="#fff"/><rect x="10" y="14" width="20" height="14" rx="2" fill="#ff9d4d"/>')]
};
const GT = ['su', 'giu', 'sinistra', 'destra'];
const TT = ['avanti', 'sinistra', 'destra'];

EC.WORLDS = [
/* =================== MONDO 1 =================== */
{id: 'prato', n: 1, name: 'Il prato', age: 'Infanzia, 4-5 anni', col: '#4fae3e', dark: '#2f7a22', soft: '#e7f7dc', acc: 'm1',
 intro: 'Niente da leggere: Bit parla e si gioca toccando le figure grandi. Prima con il corpo, poi sullo schermo.',
 acts: [
  {id: 'vesti', title: 'Vesti Bit', con: 'Sequenza', col: '#e5413b', badge: 'p-seq',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#e5413b"/><ellipse cx="50" cy="38" rx="28" ry="6" fill="#ffd34d"/><path d="M34 38 Q36 18 50 18 Q64 18 66 38z" fill="#ffd34d"/><rect x="26" y="56" width="48" height="10" rx="5" fill="#fff"/><rect x="62" y="62" width="9" height="20" rx="3" fill="#fff"/>',
   levels: [
    {type: 'dress', seq: ['hatY', 'scarfB', 'bootsR'], pal: ['hatY', 'hatR', 'scarfB', 'scarfG', 'bootsR', 'bootsY'], text: 'Guarda le figure in alto. Vesti Bit in questo ordine!', hints: ['Tocca la figura che si illumina.', 'Attenzione ai colori!']},
    {type: 'dress', seq: ['bootsY', 'scarfG', 'glovesP', 'hatR'], pal: ['hatY', 'hatR', 'scarfB', 'scarfG', 'bootsR', 'bootsY', 'glovesP', 'glovesO'], text: 'Adesso quattro vestiti. Segui le figure, una alla volta.', hints: ['Si parte dagli stivali.', 'Guarda bene il colore di ogni vestito.']},
    {type: 'dress', seq: ['glovesO', 'bootsR', 'scarfB', 'glassesH', 'hatY'], pal: ['hatY', 'hatR', 'scarfB', 'scarfG', 'bootsR', 'bootsY', 'glovesP', 'glovesO', 'glasses', 'glassesH'], text: 'Bit va alla festa: cinque vestiti in fila!', hints: ['Primo: i guanti arancioni.', 'Gli occhiali sono quelli a cuore.']}
   ]},
  {id: 'primadopo', title: 'Prima e dopo', con: 'Sequenza', col: '#f28c28', badge: 'p-seq',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#f28c28"/><rect x="16" y="34" width="20" height="30" rx="5" fill="#fff"/><rect x="40" y="34" width="20" height="30" rx="5" fill="#fff"/><rect x="64" y="34" width="20" height="30" rx="5" fill="#fff"/><circle cx="26" cy="54" r="4" fill="#8b5a2b"/><path d="M50 58 v-12" stroke="#3e9b4f" stroke-width="4"/><circle cx="74" cy="44" r="6" fill="#ff8fb1"/>',
   levels: [
    {type: 'order', seq: ['seme', 'germoglio', 'fiore'], text: 'Come nasce un fiore? Metti le figure in ordine: prima, poi, alla fine.', hints: ['Prima c\'è il seme nella terra.', 'Il fiore arriva alla fine.']},
    {type: 'order', seq: ['bagna', 'sapone', 'sfrega', 'asciuga'], text: 'Come si lavano le mani? Metti le figure in ordine.', hints: ['Prima si bagnano le mani.', 'Alla fine ci si asciuga.']},
    {type: 'order', seq: ['sveglia', 'colazione', 'gioco', 'nanna'], text: 'La giornata di Bit: dalla mattina alla sera.', hints: ['Il sole che sorge è la mattina.', 'La luna è la sera: si va a nanna.']}
   ]},
  {id: 'strada', title: 'La strada di Bit', con: 'Sequenza', col: '#3d6fe0', badge: 'p-seq',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#3d6fe0"/><path d="M50 20 L64 36 H56 V52 H44 V36 H36z M50 80 L36 64 H44 V48 H56 V64 H64z" fill="#fff"/>',
   levels: [
    {type: 'direct', n: 3, bit: [0, 1], goal: [2, 1], obs: [[1, 0, 'bush'], [1, 2, 'pond']], opt: 2, text: 'Bit vuole la fragola. Tocca le frecce per farlo camminare.', hints: ['La fragola è a destra.', 'Tocca due volte la freccia verso destra.']},
    {type: 'direct', n: 3, bit: [0, 2], goal: [2, 0], obs: [[1, 1, 'bush']], opt: 4, text: 'C\'è un cespuglio in mezzo. Giraci intorno!', hints: ['Puoi salire prima e poi andare a destra.', 'Il cespuglio non si attraversa.']},
    {type: 'direct', n: 4, bit: [0, 3], goal: [3, 0], obs: [[1, 3, 'pond'], [1, 2, 'bush'], [3, 2, 'bush'], [2, 0, 'pond']], opt: 6, text: 'Un prato più grande, con il laghetto. Trova la strada per la fragola.', hints: ['Sali di due caselle, poi vai a destra.', 'In alto c\'è il laghetto: arrivaci da sotto.']}
   ]},
  {id: 'ritmo', title: 'Il ritmo dei colori', con: 'Ripetizione', col: '#d6457a', badge: 'p-rip',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#d6457a"/><circle cx="24" cy="50" r="10" fill="#ffd34d"/><circle cx="42" cy="50" r="10" fill="#fff"/><circle cx="60" cy="50" r="10" fill="#ffd34d"/><circle cx="78" cy="50" r="10" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="4 4"/>',
   levels: [
    {type: 'pattern', seq: ['r', 'b', 'r', 'b', 'r', 'b'], hide: 1, colors: ['r', 'b', 'y'], text: 'Il bruco ha i colori a ritmo. Quale colore manca alla fine?', hints: ['Rosso, blu, rosso, blu...', 'Dopo il rosso viene il blu.']},
    {type: 'pattern', seq: ['r', 'y', 'b', 'r', 'y', 'b', 'r', 'y'], hide: 2, colors: ['r', 'y', 'b', 'g'], text: 'Adesso tre colori che si ripetono. Completa il bruco!', hints: ['Rosso, giallo, blu, e poi si ricomincia.', 'Mancano il giallo e poi...']},
    {type: 'pattern', seq: ['g', 'g', 'y', 'g', 'g', 'y', 'g', 'g', 'y'], hide: 3, colors: ['g', 'y', 'r', 'b'], text: 'Verde, verde, giallo... Completa il ritmo!', hints: ['Due verdi e un giallo, sempre così.', 'Mancano: verde, verde, giallo.']}
   ]},
  {id: 'meteo', title: 'Che tempo fa?', con: 'Condizione', col: '#2b9fd8', badge: 'p-cond',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#2b9fd8"/><circle cx="38" cy="40" r="14" fill="#ffd34d"/><g fill="#fff"><circle cx="54" cy="56" r="12"/><circle cx="68" cy="52" r="14"/><rect x="48" y="56" width="32" height="12" rx="6"/></g>',
   levels: [
    {type: 'weather', rounds: ['pioggia', 'sole', 'pioggia'], objs: ['ombrello', 'occhiali'], text: 'Che tempo fa? Se piove, Bit prende... Tocca la cosa giusta!', hints: ['Se piove, serve l\'ombrello.', 'Se c\'è il sole, gli occhiali.']},
    {type: 'weather', rounds: ['neve', 'sole', 'pioggia', 'neve'], objs: ['ombrello', 'occhiali', 'berretto'], text: 'Adesso c\'è anche la neve. Che cosa serve a Bit?', hints: ['Con la neve fa freddo: serve il berretto.', 'Guarda bene la finestra.']},
    {type: 'weather', rounds: ['vento', 'pioggia', 'neve', 'sole', 'vento'], objs: ['ombrello', 'occhiali', 'berretto', 'aquilone'], text: 'Quattro tempi diversi! Con il vento Bit gioca con...', hints: ['Con il vento si fa volare l\'aquilone.', 'Pioggia: ombrello. Neve: berretto. Sole: occhiali.']}
   ]},
  {id: 'confuso', title: 'Bit si è confuso', con: 'Debug', col: '#17a397', badge: 'p-bug',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#17a397"/><path d="M36 36 l28 28 M64 36 l-28 28" stroke="#fff" stroke-width="10" stroke-linecap="round"/>',
   levels: [
    {type: 'oddone', shown: ['maglietta', 'scarpe', 'calze'], fixed: ['maglietta', 'calze', 'scarpe'], text: 'Bit si è vestito, ma ha sbagliato qualcosa. Tocca la figura al posto sbagliato!', hints: ['Si mettono prima le calze o le scarpe?', 'Prima le calze, poi le scarpe.']},
    {type: 'oddone', shown: ['seme', 'fiore', 'germoglio'], fixed: ['seme', 'germoglio', 'fiore'], text: 'Bit racconta come nasce un fiore. Che cosa ha sbagliato?', hints: ['Il fiore arriva prima del germoglio?', 'Il fiore viene alla fine.']},
    {type: 'oddone', shown: ['bagna', 'sfrega', 'sapone', 'asciuga'], fixed: ['bagna', 'sapone', 'sfrega', 'asciuga'], text: 'Bit si lava le mani. Quale figura è fuori posto?', hints: ['Si può sfregare senza sapone?', 'Il sapone va prima di sfregare.']}
   ]}
 ]},
/* =================== MONDO 2 =================== */
{id: 'villaggio', n: 2, name: 'Il villaggio', age: 'Primaria, classi 1-2', col: '#f28c28', dark: '#b85d10', soft: '#fff0dd', acc: 'm2',
 intro: 'Carte-comando a icone e il pulsante Via!: prima si prepara tutto il programma, poi Bit lo esegue.',
 acts: [
  {id: 'frecce', title: 'Percorso a frecce', con: 'Sequenza', col: '#3d6fe0', badge: 'v-seq',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#3d6fe0"/><path d="M24 64 h22 v-26 h22" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M62 28 l12 10 l-12 10" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
   levels: [
    {type: 'grid', n: 5, bit: [0, 2], goal: [3, 2], trees: [[1, 1], [2, 3], [4, 0], [0, 4]], tools: GT, opt: 3, text: 'Porta Bit al forno. Attacca le frecce sotto «Via!», poi premi il pulsante verde.', hints: ['Il forno è a destra di Bit.', 'Servono tre frecce verso destra.']},
    {type: 'grid', n: 5, bit: [0, 4], goal: [3, 1], trees: [[1, 3], [2, 3], [1, 2], [2, 2], [3, 3], [4, 4]], tools: GT, opt: 6, text: 'Gli alberi bloccano la strada. Trova il percorso per il forno.', hints: ['Prima sali, poi vai a destra.', 'Tre frecce in su e tre a destra.']},
    {type: 'grid', n: 5, bit: [0, 0], goal: [4, 2], apples: [[2, 0], [2, 2]], trees: [[1, 1], [3, 1], [1, 2], [0, 3], [3, 3]], tools: [...GT, 'raccogli'], opt: 8, text: 'Raccogli le due mele, poi porta Bit al forno.', hints: ['Sulla mela usa il blocco raccogli.', 'Destra, destra, raccogli: poi scendi verso la seconda mela.']}
   ]},
  {id: 'pixel', title: 'Pixel art in codice', con: 'Dati e codifica', col: '#d6457a', badge: 'v-pix',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#d6457a"/><rect x="24" y="24" width="16" height="16" fill="#fff"/><rect x="42" y="24" width="16" height="16" fill="#ffd34d"/><rect x="60" y="24" width="16" height="16" fill="#fff"/><rect x="24" y="42" width="16" height="16" fill="#ffd34d"/><rect x="42" y="42" width="16" height="16" fill="#fff"/><rect x="60" y="42" width="16" height="16" fill="#ffd34d"/><rect x="42" y="60" width="16" height="16" fill="#fff"/>',
   levels: [
    {type: 'pixel', n: 5, bit: [1, 2], target: [[1, 2, 'r'], [2, 2, 'r'], [3, 2, 'r']], tools: [...GT, 'colora'], opt: 5, text: 'Bit ha un pennello. Colora le caselle come nel modello.', hints: ['Usa colora, poi una freccia, poi di nuovo colora.', 'Colora rosso, destra, colora rosso, destra, colora rosso.']},
    {type: 'pixel', n: 5, bit: [1, 3], target: [[1, 3, 'b'], [1, 2, 'b'], [1, 1, 'b'], [2, 1, 'y']], tools: [...GT, 'colora'], opt: 7, text: 'Disegna una bandierina: asta blu e bandiera gialla.', hints: ['Parti colorando di blu, poi sali.', 'In cima vai a destra e colora di giallo.']},
    {type: 'pixel', n: 5, bit: [0, 1], target: [[0, 1, 'r'], [1, 1, 'r'], [2, 1, 'r'], [3, 1, 'r'], [0, 2, 'y'], [1, 2, 'y'], [2, 2, 'y'], [3, 2, 'y']], tools: [...GT, 'colora', 'ripeti'], opt: 9, text: 'Due righe: rossa sopra, gialla sotto. Con ripeti scrivi meno blocchi.', hints: ['Ripeti 3 volte: colora rosso e vai a destra.', 'Poi scendi e torna indietro colorando di giallo.']}
   ]},
  {id: 'ripeti', title: 'Ripeti!', con: 'Ripetizione', col: '#e07a10', badge: 'v-rip',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#e07a10"/><path d="M68 38 A20 20 0 1 0 70 58" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M57 28 L71 38 L58 49" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
   levels: [
    {type: 'grid', n: 5, bit: [0, 2], goal: [4, 2], trees: [[0, 0], [2, 0], [4, 4], [1, 4], [3, 1]], tools: [...GT, 'ripeti'], opt: 2, text: 'Il forno è lontano. Arrivaci usando solo 2 blocchi.', hints: ['Metti una freccia dentro il blocco ripeti.', 'Ripeti 4 volte: destra.']},
    {type: 'grid', n: 5, bit: [0, 4], goal: [4, 0], trees: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [3, 0]], tools: [...GT, 'ripeti'], opt: 3, text: 'Sali la scala fino al forno. Bastano 3 blocchi.', hints: ['Ogni gradino è: destra, su.', 'Ripeti 4 volte: destra, su.']},
    {type: 'grid', n: 5, bit: [0, 0], goal: [0, 3], apples: [[4, 0], [4, 4], [0, 4]], orto: [[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3], [3, 3]], tools: [...GT, 'ripeti', 'raccogli'], opt: 10, text: "Fai il giro dell'orto, raccogli le tre mele negli angoli e torna al forno.", hints: ['Un lato: ripeti 4 volte destra, poi raccogli.', 'Fai lo stesso verso il basso e verso sinistra, poi sali di un passo.']}
   ]},
  {id: 'merenda', title: 'La merenda di Bit', con: 'Scomposizione', col: '#8a5cd6', badge: 'v-sco',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#8a5cd6"/><rect x="24" y="30" width="52" height="14" rx="7" fill="#f3d39b"/><rect x="24" y="44" width="52" height="8" fill="#d7263d"/><rect x="24" y="52" width="52" height="14" rx="7" fill="#f3d39b"/><ellipse cx="50" cy="74" rx="32" ry="7" fill="#fff"/>',
   levels: [
    {type: 'recipe', dish: 'panino', steps: {lava: [], pane: ['lava'], spalma: ['pane'], chiudi: ['spalma'], piatto: ['chiudi']}, extra: [], start: ['lava', 'pane', 'chiudi', 'piatto'], opt: 5, text: 'Bit vuole un panino con la marmellata, ma il programma ha un passo mancante. Trovalo!', hints: ['Prova a premere Via!: dove si ferma Bit?', 'Prima di chiudere il panino bisogna spalmare la marmellata.']},
    {type: 'recipe', dish: 'spremuta', steps: {arance: [], taglia: ['arance'], spremi: ['taglia'], versa: ['spremi'], cannuccia: ['versa']}, extra: ['ghiaccio'], start: ['arance', 'spremi', 'versa'], opt: 5, text: 'Una spremuta per Bit. Mancano due passi: trovali e mettili al posto giusto.', hints: ['Le arance intere non si possono spremere.', 'Alla fine manca qualcosa per bere.']},
    {type: 'recipe', dish: 'macedonia', steps: {lavaf: [], sbuccia: ['lavaf'], pezzi: ['sbuccia'], ciotola: ['pezzi'], limone: ['ciotola'], mescola: ['limone']}, extra: ['inforna'], start: [], opt: 6, text: 'Scrivi tu tutti i passi per preparare la macedonia. Attenzione: un blocco non serve.', hints: ['Si comincia sempre lavando la frutta.', 'Il limone va nella ciotola, prima di mescolare.']}
   ]},
  {id: 'torta', title: 'Il pasticciere', con: 'Sequenza e algoritmo', col: '#d14b6b', badge: 'v-seq',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#d14b6b"/><rect x="22" y="52" width="56" height="20" rx="4" fill="#f6dfa4"/><rect x="22" y="44" width="56" height="9" rx="4" fill="#fff"/><rect x="30" y="30" width="40" height="16" rx="4" fill="#7b4a2d"/><circle cx="50" cy="24" r="7" fill="#ffd34d"/>',
   levels: [
    {type: 'cakefollow', algo: [['base', 'v'], ['crema', 'r'], ['base', 'c'], ['deco', 'ciliegia']], text: "Segui l'algoritmo: tocca i pezzi della torta nell'ordine giusto.", hints: ['Leggi il passo evidenziato in arancione.', 'Attenzione ai colori: ci sono pezzi simili.']},
    {type: 'cakewrite', target: [['base', 'c'], ['crema', 'w'], ['deco', 'fragola']], tools: ['base', 'crema', 'deco'], opt: 3, text: "Guarda il modello e scrivi tu l'algoritmo. Bit lo eseguirà alla lettera.", hints: ['Si parte sempre dalla base.', 'Base al cioccolato, crema bianca, decorazione fragola.']},
    {type: 'cakewrite', target: [['base', 'v'], ['crema', 'r'], ['base', 'v'], ['crema', 'r'], ['deco', 'candela'], ['deco', 'candela'], ['deco', 'candela']], tools: ['base', 'crema', 'deco', 'ripeti'], opt: 5, text: 'Una torta a due piani con tre candeline. Con ripeti bastano 5 blocchi.', hints: ['Un piano è: base alla vaniglia, crema rosa.', 'Ripeti 2 volte il piano, poi ripeti 3 volte la candelina.']}
   ]},
  {id: 'bugfrecce', title: 'Caccia alla freccia sbagliata', con: 'Debug', col: '#17a397', badge: 'v-bug',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#17a397"/><circle cx="46" cy="46" r="18" stroke="#fff" stroke-width="8" fill="none"/><path d="M59 59 L74 74" stroke="#fff" stroke-width="10" stroke-linecap="round"/>',
   levels: [
    {type: 'grid', n: 5, bit: [0, 2], goal: [4, 2], trees: [[2, 1], [1, 3], [3, 0]], tools: GT, opt: 4, debug: true, start: ['destra', 'destra', 'su', 'destra', 'destra'], text: 'Questo programma ha una freccia sbagliata. Premi Via!, guarda dove sbaglia Bit e correggi.', hints: ['Bit va sempre dritto verso destra.', 'Cambia la freccia in su con una freccia a destra.']},
    {type: 'grid', n: 5, bit: [0, 4], goal: [2, 0], trees: [[1, 1], [1, 0], [1, 3], [3, 2], [3, 1]], tools: GT, opt: 6, debug: true, start: ['su', 'su', 'destra', 'su', 'su', 'su'], text: 'Bit sbatte contro un albero. Trova la freccia sbagliata.', hints: ['Usa «Un passo» per vedere Bit muoversi lentamente.', 'Dopo la prima freccia a destra ne serve una seconda.']},
    {type: 'grid', n: 5, bit: [0, 0], goal: [4, 4], trees: [[0, 2], [2, 0], [3, 1], [1, 3], [4, 2]], tools: [...GT, 'ripeti'], opt: 3, debug: true, start: [{rep: 3, body: ['destra', 'giu']}], text: "Bit si ferma prima del forno. Questa volta l'errore è nel blocco ripeti.", hints: ['Conta i gradini fino al forno.', 'Il blocco deve ripetere 4 volte, non 3.']}
   ]}
 ]},
/* =================== MONDO 3 =================== */
{id: 'isola', n: 3, name: "L'isola", age: 'Primaria, classi 3-5', col: '#1f9ad6', dark: '#136f9e', soft: '#e3f4fc', acc: 'm3',
 intro: 'Blocchi a incastro come in Scratch: avanti e gira, condizioni, codice binario, disegni e diagrammi di flusso.',
 acts: [
  {id: 'labirinto', title: 'Il labirinto a blocchi', con: 'Sequenza e ripetizione', col: '#3d6fe0', badge: 'i-seq',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#3d6fe0"/><path d="M26 74 V42 H50 V60 H74 V26" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
   levels: [
    {type: 'maze', map: ['~~~~~~', '~~~~~~', '...T~~', '.~~~P~', '.~P~~~', 'B~~~~~'], bit: [0, 5, 0], tools: [...TT, 'ripeti'], opt: 5, text: 'Bit guarda in su. Con avanti e gira portalo al tesoro. Usa al massimo 5 blocchi.', hints: ['Gira cambia la direzione, ma Bit resta sulla casella.', 'Ripeti 3 volte avanti, gira a destra, ripeti 3 volte avanti.']},
    {type: 'maze', map: ['~~~~~~', '~~~~~~', '~~.T~~', '~..~~~', '..~~P~', 'B~~~~~'], bit: [0, 5, 0], tools: [...TT, 'ripeti'], opt: 5, text: 'Una scala sulla sabbia. Trova i passi che si ripetono.', hints: ['Un gradino: avanti, gira a destra, avanti, gira a sinistra.', 'Ripeti il gradino 3 volte.']},
    {type: 'maze', map: ['......', '.PPPP.', '.P~~P.', '.P~~P.', '.PPPP.', 'B~~~~T'], bit: [0, 5, 0], tools: [...TT, 'ripeti'], opt: 4, text: "Il giro dell'isola: tre lati lunghi uguali. Bastano 4 blocchi!", hints: ['Un lato: ripeti 5 volte avanti, poi gira a destra.', 'Metti un ripeti dentro un altro ripeti.']}
   ]},
  {id: 'binario', title: 'Il messaggio segreto', con: 'Dati e codifica', col: '#7b5cd6', badge: 'i-dat',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#7b5cd6"/><text x="50" y="44" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="800" font-size="22" fill="#fff">1 0 1</text><text x="50" y="70" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="800" font-size="22" fill="#ffd34d">0 1 1</text>',
   levels: [
    {type: 'binary', mode: 'cards', targets: [5, 12, 21], text: 'Le carte valgono 16, 8, 4, 2, 1 puntini. Girale per formare il numero. Carta girata = 1, coperta = 0.', hints: ['Parti dalla carta più grande che ci sta.', 'Per esempio 5 = 4 + 1: carte 4 e 1 girate, cioè 00101.']},
    {type: 'binary', mode: 'decode', word: 'MARE', text: 'I pirati scrivono in binario: A = 1, B = 2, C = 3... Decifra la parola segreta!', hints: ['Somma i valori delle cifre 1: 16, 8, 4, 2, 1.', 'La prima lettera vale 13: è la M.']},
    {type: 'binary', mode: 'image', rows: ['001000', '001100', '001110', '001000', '111111', '011110'], text: 'Un disegno in codice: 1 = casella nera, 0 = casella bianca. Tocca le caselle e scopri il disegno.', hints: ['Leggi una riga alla volta, da sinistra a destra.', 'È una barca a vela.']}
   ]},
  {id: 'masso', title: 'Se c\'è un masso', con: 'Condizione', col: '#c99700', badge: 'i-cond',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#c99700"/><path d="M50 18 L80 50 L50 82 L20 50Z" fill="none" stroke="#fff" stroke-width="7"/><text x="50" y="60" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="800" font-size="28" fill="#fff">se</text>',
   levels: [
    {type: 'maze', maps: [
      {map: ['~~~~~~', '~~~~~~', 'B.R..T', '~~~~~~', '~~~~~~', '~~~~~~'], bit: [0, 2, 1]},
      {map: ['~~~~~~', '~~~~~~', 'B..R.T', '~~~~~~', '~~~~~~', '~~~~~~'], bit: [0, 2, 1]},
      {map: ['~~~~~~', '~~~~~~', 'BR..RT', '~~~~~~', '~~~~~~', '~~~~~~'], bit: [0, 2, 1]}],
     tools: ['avanti', 'salta', 'se', 'finche'], opt: 4, text: 'I massi cambiano posto a ogni mappa. Scrivi un programma che funzioni su tutte e 3.', hints: ['Ripeti fino al tesoro: se c\'è un masso davanti salta, altrimenti avanti.', 'Il blocco «se» ha due bocche: allora e altrimenti.']},
    {type: 'maze', maps: [
      {map: ['~~~~~~', '~~~~~~', 'B.S.ST', '~~~~~~', '~~~~~~', '~~~~~~'], bit: [0, 2, 1]},
      {map: ['~~~~~~', '~~~~~~', 'BS.S.S', '~~~~~~', '~~~~~~', '~~~~~~'], bit: [0, 2, 1], goal: [5, 2]},
      {map: ['~~~~~~', '~~~~~~', 'B..S.T', '~~~~~~', '~~~~~~', '~~~~~~'], bit: [0, 2, 1]}],
     tools: ['avanti', 'raccogli', 'se', 'finche'], opt: 4, text: 'Raccogli tutte le conchiglie, ovunque siano. Il programma deve funzionare su 3 spiagge.', hints: ['Prima fai un passo avanti, poi controlla se c\'è una conchiglia.', 'Ripeti fino al tesoro: avanti, se c\'è una conchiglia raccogli.']},
    {type: 'maze', maps: [
      {map: ['~~~~~~', '.....~', '.~~~.~', '.~~~.~', '.~~~T~', 'B~~~~~'], bit: [0, 5, 0]},
      {map: ['~~~~~~', '~~~~~~', '~.....', '~.~~~.', '~.~~~T', '~B~~~~'], bit: [1, 5, 0]},
      {map: ['....~~', '.~~.~~', '.~~.~~', '.~~T~~', 'B~~~~~', '~~~~~~'], bit: [0, 4, 0]}],
     tools: ['avanti', 'sinistra', 'destra', 'se', 'finche'], opt: 4, text: 'Sentieri diversi su 3 isole. Quando c\'è l\'acqua davanti, Bit deve girare a destra.', hints: ['Se c\'è acqua davanti: gira a destra, altrimenti: avanti.', 'Metti il «se» dentro «ripeti fino al tesoro».']}
   ]},
  {id: 'tartaruga', title: 'La tartaruga disegnatrice', con: 'Scomposizione', col: '#2fa84f', badge: 'i-sco',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#2fa84f"/><path d="M50 18 L78 70 H22Z" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>',
   levels: [
    {type: 'draw', pos: [4, 7, 0], target: [{rep: 4, body: ['fd:2', 'rt:90']}], tools: ['fd', 'rt', 'lt', 'ripeti'], opt: 3, text: 'Bit lascia una scia dove passa. Disegna il quadrato del modello.', hints: ['Un lato: avanti di 2, gira a destra di 90.', 'Ripeti il lato 4 volte.']},
    {type: 'draw', pos: [3.5, 7.5, 0], target: [{rep: 3, body: ['fd:3', 'rt:120']}], tools: ['fd', 'rt', 'lt', 'ripeti'], opt: 3, text: 'Ora un triangolo con tre lati uguali. Di quanti gradi deve girare Bit?', hints: ['Per chiudere la figura Bit gira in tutto 360 gradi.', '360 diviso 3 fa 120.']},
    {type: 'draw', pos: [4, 8, 0], target: [{rep: 4, body: ['fd:2', 'rt:90']}, 'fd:2', 'rt:30', 'fd:2', 'rt:120', 'fd:2'], tools: ['fd', 'rt', 'lt', 'ripeti'], opt: 8, text: 'Una casa: il quadrato e poi il tetto a triangolo.', hints: ['Prima il quadrato, poi sali sul lato sinistro.', 'Per il tetto: gira a destra di 30, avanti 2, gira a destra di 120, avanti 2.']}
   ]},
  {id: 'flusso', title: 'Il diagramma di flusso', con: 'Condizione e sequenza', col: '#e07a10', badge: 'i-cond',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#e07a10"/><rect x="34" y="16" width="32" height="16" rx="8" fill="#fff"/><path d="M50 40 L66 52 L50 64 L34 52Z" fill="#fff"/><rect x="34" y="70" width="32" height="14" rx="3" fill="#fff"/><path d="M50 32 v8 M50 64 v6" stroke="#fff" stroke-width="4"/>',
   levels: [
    {type: 'flow', flow: 'semaforo', text: 'Completa il diagramma per attraversare la strada. Tocca una carta, poi la casella dove va.', hints: ['Il rombo è una domanda: ha due uscite, sì e no.', 'Se il semaforo non è verde, si aspetta e si guarda di nuovo.']},
    {type: 'flow', flow: 'zaino', text: 'Bit prepara lo zaino per la gita. Completa il diagramma.', hints: ['La domanda va nel rombo.', 'Se piove serve l\'impermeabile, poi si parte comunque.']},
    {type: 'flow', flow: 'conchiglie', text: 'Bit divide le conchiglie in due cesti. Questo diagramma ha un ciclo!', hints: ['La prima domanda controlla se ci sono ancora conchiglie.', 'Dopo aver messo la conchiglia nel cesto si torna alla prima domanda.']}
   ]},
  {id: 'detective', title: 'Detective del codice', con: 'Debug', col: '#17a397', badge: 'i-bug',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#17a397"/><circle cx="44" cy="44" r="18" stroke="#fff" stroke-width="8" fill="none"/><path d="M57 57 L74 74" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M36 44 h16" stroke="#ffd34d" stroke-width="5" stroke-linecap="round"/>',
   levels: [
    {type: 'maze', debug: true, ghost: [{rep: 3, body: ['avanti']}, 'destra', {rep: 3, body: ['avanti']}], map: ['~~~~~~', '~~~~~~', '...T~~', '.~~~P~', '.~P~~~', 'B~~~~~'], bit: [0, 5, 0], tools: [...TT, 'ripeti'], opt: 5, start: [{rep: 3, body: ['avanti']}, 'sinistra', {rep: 3, body: ['avanti']}], text: 'La linea tratteggiata è il percorso atteso. Premi Via!, confronta e correggi.', hints: ['Dove Bit lascia la linea tratteggiata?', 'In cima deve girare dall\'altra parte.']},
    {type: 'maze', debug: true, ghost: [{rep: 3, body: ['avanti', 'destra', 'avanti', 'sinistra']}], map: ['~~~~~~', '~~~~~~', '~~.T~~', '~..~~~', '..~~P~', 'B~~~~~'], bit: [0, 5, 0], tools: [...TT, 'ripeti'], opt: 5, start: [{rep: 2, body: ['avanti', 'destra', 'avanti', 'destra']}], text: 'Questo programma ha due errori. Trovali entrambi!', hints: ['Un errore è nel numero delle ripetizioni.', 'L\'altro è una svolta: dopo il secondo avanti si gira a sinistra.']},
    {type: 'maze', debug: true, ghost: [{rep: 3, body: [{rep: 5, body: ['avanti']}, 'destra']}], map: ['......', '.PPPP.', '.P~~P.', '.P~~P.', '.PPPP.', 'B~~~~T'], bit: [0, 5, 0], tools: [...TT, 'ripeti'], opt: 4, start: [{rep: 3, body: [{rep: 4, body: ['avanti']}, 'destra']}], text: 'Bit sbatte contro una palma. Dov\'è l\'errore?', hints: ['Conta le caselle di un lato.', 'Il ripeti interno deve fare 5 passi.']}
   ]}
 ]},
/* =================== MONDO 4 =================== */
{id: 'stazione', n: 4, name: 'La stazione spaziale', age: 'Secondaria di I grado', col: '#6a4bd1', dark: '#4a30a8', soft: '#eeeaff', acc: 'm4',
 intro: 'Pseudocodice in italiano, variabili, algoritmi di ordinamento e di ricerca, funzioni e logica.',
 acts: [
  {id: 'pseudo', title: 'Pseudocodice', con: 'Sequenza e condizione', col: '#3d6fe0', badge: 's-alg',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#3d6fe0"/><path d="M24 30 h40 M34 44 h40 M44 58 h30 M24 72 h30" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
   levels: [
    {type: 'pseudo', name: 'Il valore più alto', data: [[3, 9, 4], [7, 2, 5], [1, 1, 8, 6]], ref: L => [Math.max(...L)],
     lines: [
      {t: 'max ← il primo numero della lista', ind: 0, f: e => { e.max = e.L[0]; }},
      {t: 'per ogni numero n della lista:', ind: 0, loop: e => e.L, v: 'n'},
      {t: 'se n > max allora:', ind: 1, cond: e => e.n > e.max},
      {t: 'max ← n', ind: 2, f: e => { e.max = e.n; }},
      {t: 'scrivi max', ind: 0, f: e => e.out.push(e.max)}],
     text: 'Il computer di bordo deve trovare la temperatura più alta. Metti in ordine le righe del programma.', hints: ['Prima si dà un valore di partenza a max.', 'La riga «scrivi max» va alla fine, fuori dal ciclo.']},
    {type: 'pseudo', name: 'La media', data: [[4, 6, 8], [10, 0, 5, 5], [3]], ref: L => [L.reduce((a, b) => a + b, 0) / L.length],
     lines: [
      {t: 'somma ← 0', ind: 0, f: e => { e.somma = 0; }},
      {t: 'conta ← 0', ind: 0, f: e => { e.conta = 0; }},
      {t: 'per ogni numero n della lista:', ind: 0, loop: e => e.L, v: 'n'},
      {t: 'somma ← somma + n', ind: 1, f: e => { e.somma = e.somma + e.n; }},
      {t: 'conta ← conta + 1', ind: 1, f: e => { e.conta = e.conta + 1; }},
      {t: 'scrivi somma ÷ conta', ind: 0, f: e => e.out.push(e.somma / e.conta)}],
     text: 'Calcola la media dei dati dei sensori. Ordina le righe: alcune possono scambiarsi di posto.', hints: ['Le variabili si azzerano prima del ciclo.', 'Dentro il ciclo si aggiorna la somma e si conta.']},
    {type: 'pseudo', name: 'Quanti sono pari', data: [[2, 5, 8, 11], [1, 3], [6, 6, 6]], ref: L => [L.filter(n => n % 2 === 0).length],
     lines: [
      {t: 'quanti ← 0', ind: 0, f: e => { e.quanti = 0; }},
      {t: 'per ogni numero n della lista:', ind: 0, loop: e => e.L, v: 'n'},
      {t: 'se n è pari allora:', ind: 1, cond: e => e.n % 2 === 0},
      {t: 'quanti ← quanti + 1', ind: 2, f: e => { e.quanti = e.quanti + 1; }},
      {t: 'scrivi n', ind: 1, f: e => e.out.push(e.n)},
      {t: 'scrivi quanti', ind: 0, f: e => e.out.push(e.quanti)}],
     text: 'Conta i numeri pari. Attenzione: una riga non serve e va lasciata fuori.', hints: ['Il programma deve scrivere un solo numero.', 'La riga «scrivi n» non serve.']}
   ]},
  {id: 'traccia', title: 'Traccia la variabile', con: 'Variabili', col: '#d6457a', badge: 's-var',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#d6457a"/><rect x="24" y="30" width="52" height="40" rx="6" fill="#fff"/><text x="50" y="58" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="800" font-size="22" fill="#d6457a">x=3</text>',
   levels: [
    {type: 'trace', prog: ['x ← 0', 'ripeti 4 volte:', '    x ← x + 3'], cols: ['giro', 'x'], rows: [[1, 3], [2, 6], [3, 9], [4, 12]], text: 'Esegui il programma a mente e scrivi il valore di x dopo ogni giro.', hints: ['x parte da 0 e a ogni giro aumenta di 3.', 'Dopo il primo giro x vale 3.']},
    {type: 'trace', prog: ['a ← 1', 'ripeti 5 volte:', '    a ← a × 2'], cols: ['giro', 'a'], rows: [[1, 2], [2, 4], [3, 8], [4, 16], [5, 32]], text: 'Questa volta la variabile raddoppia. Scrivi il valore di a dopo ogni giro.', hints: ['a parte da 1.', 'Ogni giro: il valore di prima per 2.']},
    {type: 'trace', prog: ['s ← 0', 'per i da 1 a 5:', '    s ← s + i', 'scrivi s'], cols: ['i', 's'], rows: [[1, 1], [2, 3], [3, 6], [4, 10], [5, 15]], final: 15, text: 'Due variabili: i conta i giri, s accumula la somma. Completa la tabella e l\'uscita.', hints: ['A ogni giro s aumenta del valore di i.', 'Dopo il secondo giro s vale 1 + 2 = 3.']}
   ]},
  {id: 'ordina', title: 'Metti in ordine', con: 'Ordinamento', col: '#e07a10', badge: 's-alg',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#e07a10"/><rect x="20" y="58" width="12" height="20" fill="#fff"/><rect x="36" y="46" width="12" height="32" fill="#fff"/><rect x="52" y="34" width="12" height="44" fill="#fff"/><rect x="68" y="22" width="12" height="56" fill="#fff"/>',
   levels: [
    {type: 'sort', arr: [3, 1, 4, 2, 5], text: 'Ordina i contenitori dal più basso al più alto. Puoi solo scambiare due vicini.', hints: ['Confronta due vicini: se il primo è più alto, scambiali.', 'Ogni scambio inutile ti allontana dal record.']},
    {type: 'sort', arr: [5, 2, 6, 1, 4, 3], text: 'Sei contenitori. Riesci a ordinarli con il numero minimo di scambi?', hints: ['Porta il più alto in fondo, un passo alla volta.', 'Poi ricomincia dal primo: è il bubble sort.']},
    {type: 'sort', arr: [7, 3, 8, 1, 6, 2, 5, 4], text: 'Otto contenitori nella stiva. Ordina con meno scambi possibile.', hints: ['Scambia solo quando il sinistro è più alto del destro.', 'Il record è il numero di coppie in disordine.']}
   ]},
  {id: 'indovina', title: 'Indovina il numero', con: 'Ricerca ed efficienza', col: '#2b9fd8', badge: 's-eff',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#2b9fd8"/><text x="50" y="66" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="800" font-size="44" fill="#fff">?</text>',
   levels: [
    {type: 'guess', max: 20, opt: 5, text: 'Il computer ha pensato un numero da 1 a 20. Ti dice solo «più grande» o «più piccolo».', hints: ['Prova sempre il numero a metà dell\'intervallo rimasto.', 'Con 20 numeri bastano 5 tentativi.']},
    {type: 'guess', max: 100, opt: 7, text: 'Ora da 1 a 100. Qual è la strategia migliore?', hints: ['Parti da 50.', 'Ogni tentativo deve dimezzare i numeri possibili.']},
    {type: 'guess', max: 1000, opt: 10, text: 'Da 1 a 1000! Con la ricerca dimezzando bastano 10 tentativi.', hints: ['Parti da 500.', '1000 → 500 → 250 → 125... dimezza ogni volta.']}
   ]},
  {id: 'funzioni', title: 'Funzioni con nome', con: 'Astrazione', col: '#6a4bd1', badge: 's-fun',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#6a4bd1"/><rect x="20" y="24" width="60" height="22" rx="6" fill="#fff"/><text x="50" y="40" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="700" font-size="13" fill="#6a4bd1">quadrato</text><rect x="22" y="56" width="20" height="20" fill="none" stroke="#fff" stroke-width="4"/><rect x="58" y="56" width="20" height="20" fill="none" stroke="#fff" stroke-width="4"/>',
   levels: [
    {type: 'draw', fns: ['quadrato'], pos: [1.5, 6, 0], target: [{def: 'quadrato', body: [{rep: 4, body: ['fd:2', 'rt:90']}]}, 'call:quadrato', 'rt:90', 'jump:3', 'lt:90', 'call:quadrato'], tools: ['def', 'call', 'fd', 'rt', 'lt', 'jump', 'ripeti'], opt: 9, text: 'Definisci la funzione «quadrato» una volta, poi usala due volte per i due moduli.', hints: ['Nel blocco «definisci quadrato» metti ripeti 4: avanti 2, gira a destra 90.', 'Tra i due quadrati: gira a destra, salta 3, gira a sinistra.']},
    {type: 'draw', fns: ['triangolo'], pos: [1, 6.5, 0], target: [{def: 'triangolo', body: [{rep: 3, body: ['fd:2', 'rt:120']}]}, {rep: 3, body: ['call:triangolo', 'rt:90', 'jump:2.5', 'lt:90']}], tools: ['def', 'call', 'fd', 'rt', 'lt', 'jump', 'ripeti'], opt: 9, text: 'Tre pannelli solari a triangolo, in fila. Usa una funzione e un ripeti.', hints: ['La funzione triangolo: ripeti 3 volte avanti 2, gira a destra 120.', 'Ripeti 3: usa triangolo, gira a destra 90, salta 2,5, gira a sinistra 90.']},
    {type: 'draw', fns: ['casa'], pos: [0.8, 7.5, 0], target: [{def: 'casa', body: [{rep: 4, body: ['fd:2', 'rt:90']}, 'fd:2', 'rt:30', 'fd:2', 'rt:120', 'fd:2', 'rt:30', 'fd:2', 'rt:180']}, {rep: 3, body: ['call:casa', 'rt:90', 'jump:1', 'lt:90']}], tools: ['def', 'call', 'fd', 'rt', 'lt', 'jump', 'ripeti'], opt: 17, text: 'La base lunare: tre moduli a casetta. La funzione «casa» deve finire in basso a destra, con Bit rivolto in su.', hints: ['Casa: quadrato, tetto, poi scendi sul lato destro e gira di 180.', 'Ripeti 3: usa casa, gira a destra 90, salta 1, gira a sinistra 90.']}
   ]},
  {id: 'logica', title: 'I cancelli logici', con: 'Condizioni composte', col: '#17a397', badge: 's-log',
   icon: '<rect x="8" y="8" width="84" height="84" rx="22" fill="#17a397"/><rect x="26" y="20" width="48" height="60" rx="6" fill="none" stroke="#fff" stroke-width="6"/><circle cx="50" cy="50" r="8" fill="#ffd34d"/><text x="50" y="90" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="800" font-size="12" fill="#fff">E · O · NON</text>',
   levels: [
    {type: 'logic', vars: ['ha la tessera', 'ha il casco'], rule: (a, b) => a && b, start: {na: false, op: 'O', nb: false}, door: 'La porta della camera stagna', text: 'La porta si apre solo se l\'astronauta ha la tessera E il casco. Correggi la condizione.', hints: ['Con O basta una delle due cose.', 'Servono entrambe: usa E.']},
    {type: 'logic', vars: ['c\'è fumo', 'fa troppo caldo'], rule: (a, b) => a || b, start: {na: false, op: 'E', nb: false}, door: 'L\'allarme antincendio', text: 'L\'allarme deve suonare se c\'è fumo OPPURE se fa troppo caldo. Sistema la condizione.', hints: ['Con E l\'allarme suona solo se ci sono entrambe le cose.', 'Basta una delle due: usa O.']},
    {type: 'logic', vars: ['è giorno', 'c\'è una tempesta solare'], rule: (a, b) => a && !b, start: {na: true, op: 'E', nb: false}, door: 'La serra', text: 'La serra si apre se è giorno E NON c\'è una tempesta solare. Trova la condizione giusta.', hints: ['Il NON va davanti alla tempesta, non al giorno.', 'Condizione: è giorno E NON c\'è una tempesta.']}
   ]}
 ]}
];

/* diagrammi di flusso: nodi, frecce, carte, casi da provare */
EC.FLOWS = {
  semaforo: {nodes: {s: ['start', 250, 40, 'Inizio'], 1: ['act', 250, 120], 2: ['dec', 250, 215], 3: ['act', 250, 320], e: ['end', 250, 410, 'Fine'], 4: ['act', 420, 215]},
    edges: [['s', 1], [1, 2], [2, 3, 'sì'], [3, 'e'], [2, 4, 'no'], [4, 1, '', 'loop']],
    sol: {1: 'Guarda il semaforo', 2: 'È verde?', 3: 'Attraversa', 4: 'Aspetta'}, extra: ['Corri'],
    cases: [['Il semaforo è rosso, poi verde', ['s', 1, 2, 4, 1, 2, 3, 'e']], ['Il semaforo è verde', ['s', 1, 2, 3, 'e']]]},
  zaino: {nodes: {s: ['start', 250, 40, 'Inizio'], 1: ['act', 250, 120], 2: ['dec', 250, 215], 3: ['act', 420, 215], 4: ['act', 250, 320], e: ['end', 250, 410, 'Fine']},
    edges: [['s', 1], [1, 2], [2, 3, 'sì'], [2, 4, 'no'], [3, 4, '', 'down'], [4, 'e']],
    sol: {1: 'Guarda il cielo', 2: 'Piove?', 3: "Prendi l'impermeabile", 4: 'Parti per la gita'}, extra: ['Torna a letto'],
    cases: [['Piove', ['s', 1, 2, 3, 4, 'e']], ['C\'è il sole', ['s', 1, 2, 4, 'e']]]},
  conchiglie: {nodes: {s: ['start', 250, 34, 'Inizio'], 1: ['dec', 250, 115], e: ['end', 430, 115, 'Fine'], 2: ['act', 250, 205], 3: ['dec', 250, 290], 4: ['act', 110, 395], 5: ['act', 390, 395]},
    edges: [['s', 1], [1, 'e', 'no'], [1, 2, 'sì'], [2, 3], [3, 4, 'sì'], [3, 5, 'no'], [4, 1, '', 'loopL'], [5, 1, '', 'loopR']],
    sol: {1: 'Ci sono conchiglie?', 2: 'Prendi una conchiglia', 3: 'È grande?', 4: 'Mettila nel cesto blu', 5: 'Mettila nel cesto rosso'}, extra: [],
    cases: [['Una conchiglia grande e una piccola', ['s', 1, 2, 3, 4, 1, 2, 3, 5, 1, 'e']]]}
};

/* guida per il docente */
EC.TEACH = {
  vesti: {ob: 'Eseguire una sequenza di istruzioni date per immagini, rispettando ordine e dettagli (il colore).', un: 'Una fila di cartoncini con vestiti disegnati: un bambino veste una bambola o un compagno seguendo la fila.', dom: ['Che cosa succede se saltiamo una figura?', 'Perché bisogna guardare anche il colore?'], li: 'Campi di esperienza: Il corpo e il movimento; La conoscenza del mondo.'},
  primadopo: {ob: 'Ordinare le fasi di un evento o di una routine usando prima, poi, alla fine.', un: 'Carte di una storia da riordinare a terra, in fila da sinistra a destra.', dom: ['Che cosa viene prima? E dopo?', 'Si può cambiare l\'ordine?'], li: 'I discorsi e le parole: raccontare in sequenza.'},
  strada: {ob: 'Orientarsi su un reticolo e guidare un personaggio con le frecce.', un: 'Reticolo di nastro adesivo sul pavimento: un bambino fa Bit, un compagno mostra le frecce.', dom: ['Quale freccia ci porta più vicino alla fragola?', 'C\'è una strada più corta?'], li: 'Il corpo e il movimento: destra, sinistra, avanti, indietro.'},
  ritmo: {ob: 'Riconoscere e continuare uno schema che si ripete.', un: 'Collane di perline o sequenze di battiti di mani e piedi da continuare.', dom: ['Quale pezzo si ripete?', 'Come continua il ritmo?'], li: 'Immagini, suoni, colori; prime abilità logico-matematiche.'},
  meteo: {ob: 'Scegliere un\'azione in base a una condizione: se… allora.', un: 'Gioco del meteo: il docente mostra una carta del tempo e i bambini mimano che cosa prendono.', dom: ['Se piove, che cosa facciamo?', 'E se c\'è il sole?'], li: 'La conoscenza del mondo: fenomeni atmosferici.'},
  confuso: {ob: 'Individuare l\'errore in una sequenza e correggerlo.', un: 'Il docente si veste in ordine sbagliato: chi lo ferma e spiega l\'errore?', dom: ['Che cosa ha sbagliato Bit?', 'Come si sistema?'], li: 'Il sé e l\'altro: aiutare chi sbaglia.'},
  frecce: {ob: 'Pianificare e rappresentare una sequenza di spostamenti con le frecce prima di eseguirla.', un: 'Griglia 5×5 di nastro adesivo sul pavimento. Un bambino fa Bit, un compagno prepara le frecce su cartoncini, tutte prima di dire «Via!».', dom: ['Perché conviene preparare tutte le frecce prima di partire?', 'Esiste un\'altra strada lunga uguale?'], li: 'Geografia: orientamento e reticoli.'},
  pixel: {ob: 'Capire che un disegno si può descrivere con un codice di posizioni e colori.', un: 'Su un foglio a quadretti un compagno legge il codice riga per riga, l\'altro colora senza vedere il modello; poi si confronta.', dom: ['Come fa un computer a salvare un disegno?', 'Che cosa succede se nel codice c\'è un errore?'], li: 'Arte e immagine; matematica (coordinate).'},
  ripeti: {ob: 'Riconoscere uno schema che si ripete e scriverlo in modo più breve con il blocco ripeti.', un: 'Una piccola coreografia scritta come sequenza di mosse; la classe la riscrive usando «ripeti».', dom: ['Come facciamo a scrivere meno blocchi?', 'Come si capisce quante volte ripetere?'], li: 'Musica (il ritornello); matematica (moltiplicazione come addizione ripetuta).'},
  merenda: {ob: 'Scomporre un compito quotidiano in passi ordinati e individuare il passo mancante.', un: 'Carte con i passi di una routine (lavarsi i denti) da ordinare in gruppo; una carta è nascosta: chi la scopre?', dom: ['Che cosa succede se si salta un passo?', 'Ci sono passi che si possono scambiare di posto?'], li: 'Italiano: il testo regolativo; educazione alimentare.'},
  torta: {ob: 'Eseguire un algoritmo con precisione e poi scriverne uno che un altro esegua alla lettera.', un: 'Torta di carta: un bambino detta i passi, il compagno incolla i cartoncini senza vedere il modello; poi si confrontano le due torte.', dom: ['Perché la torta del compagno è diversa dal modello?', 'Come si scrive un\'istruzione chiara?'], li: 'Italiano: dare istruzioni; arte e immagine.'},
  bugfrecce: {ob: 'Trovare e correggere un errore in un programma confrontando risultato atteso e ottenuto.', un: 'Il docente esegue a terra un percorso che contiene un errore: chi lo ferma al passo sbagliato e lo corregge guida il turno successivo.', dom: ['Come hai trovato l\'errore?', 'Perché conviene provare un passo alla volta?'], li: 'Tutte le discipline: rivedere e correggere il proprio lavoro.'},
  labirinto: {ob: 'Usare comandi relativi (avanti, gira) e ripetizioni anche annidate.', un: 'Percorso in palestra: il «robot» ha gli occhi bendati e riceve solo i comandi avanti, gira a destra, gira a sinistra.', dom: ['Che differenza c\'è tra «destra» e «gira a destra»?', 'Quando conviene un ripeti dentro un ripeti?'], li: 'Matematica: angoli e rotazioni; geografia: punti di vista.'},
  binario: {ob: 'Rappresentare numeri, lettere e immagini con due soli simboli.', un: 'Le carte a puntini di CS Unplugged: cinque bambini con le carte 16-8-4-2-1 formano i numeri girandosi.', dom: ['Perché bastano 0 e 1?', 'Con 5 carte qual è il numero più grande?'], li: 'Matematica: valore posizionale e potenze di 2; storia: i messaggi cifrati.'},
  masso: {ob: 'Scrivere un programma generale con condizioni e ripetizioni che funziona in situazioni diverse.', un: 'Percorso con ostacoli spostati a ogni turno: le stesse istruzioni devono funzionare sempre.', dom: ['Perché il programma senza «se» funziona solo su una mappa?', 'Che cosa controlla Bit prima di muoversi?'], li: 'Scienze: osservare e decidere; italiano: periodo ipotetico (se… allora…).'},
  tartaruga: {ob: 'Scomporre una figura in segmenti e angoli e collegare la rotazione completa ai 360 gradi.', un: 'Disegnare figure camminando sul pavimento con un gessetto e contando passi e giri.', dom: ['Perché per il triangolo si gira di 120 e non di 60?', 'Quante volte si ripete il lato?'], li: 'Matematica: poligoni regolari e angoli esterni.'},
  flusso: {ob: 'Rappresentare un procedimento con un diagramma di flusso, con decisioni e cicli.', un: 'Diagramma gigante disegnato a terra: i bambini lo percorrono rispondendo alle domande nei rombi.', dom: ['Che differenza c\'è tra il rettangolo e il rombo?', 'Dove si trova il ciclo nel diagramma?'], li: 'Tecnologia; scienze (classificare).'},
  detective: {ob: 'Confrontare il comportamento atteso con quello ottenuto per localizzare e correggere più errori.', un: 'Coppie: uno scrive un percorso con un errore nascosto, l\'altro lo esegue e lo trova.', dom: ['Come ti ha aiutato il percorso tratteggiato?', 'Quanti errori c\'erano e di che tipo?'], li: 'Tutte le discipline: autocorrezione.'},
  pseudo: {ob: 'Leggere e ordinare un algoritmo in pseudocodice con variabili, cicli e condizioni.', un: 'Strisce di carta con le righe del programma da ordinare e «eseguire» a voce su una lista di numeri.', dom: ['Perché max va inizializzato prima del ciclo?', 'Quali righe si possono scambiare senza cambiare il risultato?'], li: 'Matematica: statistica (massimo, media); tecnologia.'},
  traccia: {ob: 'Simulare a mente l\'esecuzione di un programma con una tabella di traccia.', un: 'Scatole con etichette (le variabili) e foglietti con i valori: a ogni giro si sostituisce il foglietto.', dom: ['Che cosa c\'è nella variabile prima del ciclo?', 'Perché a ogni giro il valore di prima conta?'], li: 'Matematica: successioni, potenze, somme.'},
  ordina: {ob: 'Ordinare con scambi tra vicini e misurare l\'efficienza contando le operazioni.', un: 'Bambini in fila per altezza: si possono scambiare solo i vicini; si contano gli scambi.', dom: ['Qual è il numero minimo di scambi?', 'Come si fa a sapere che la lista è ordinata?'], li: 'Matematica: confronto e ordinamento; tecnologia.'},
  indovina: {ob: 'Scoprire la ricerca binaria e confrontare l\'efficienza di strategie diverse.', un: 'Gioco del numero segreto alla lavagna: chi indovina con meno domande?', dom: ['Perché conviene partire dalla metà?', 'Quanti tentativi servono con 2000 numeri?'], li: 'Matematica: potenze di 2 e logaritmo intuitivo.'},
  funzioni: {ob: 'Definire e riusare funzioni per scomporre un problema e accorciare il programma.', un: 'Una «ricetta» con un nome (es. «fai il saluto») definita una volta e richiamata più volte in una coreografia.', dom: ['Che cosa cambia se modifico la funzione?', 'Quante righe risparmi usando la funzione?'], li: 'Tecnologia; arte (moduli ripetuti, pattern).'},
  logica: {ob: 'Costruire condizioni composte con E, O, NON e verificarle con una tabella di verità.', un: 'Carte vero/falso: la classe si alza o resta seduta secondo regole con E, O, NON.', dom: ['Quando una condizione con E è vera?', 'Che cosa fa il NON?'], li: 'Matematica: logica e insiemi; italiano: congiunzioni.'}
};
EC.ONEHOUR = {
  prato: ['Robot a terra: un bambino fa Bit su un reticolo di nastro adesivo, un compagno mostra le frecce.', 'Vesti Bit (livello 1), La strada di Bit (livelli 1 e 2), Il ritmo dei colori (livello 1). Alla LIM, a turno.', '«Che cosa ha fatto Bit?» «Che cosa succede se sbagliamo una figura?»'],
  villaggio: ['Robot e programmatore su una griglia di nastro adesivo: le frecce si preparano tutte prima del «Via!».', 'Percorso a frecce (livelli 1 e 2), Ripeti! (livelli 1 e 2), Caccia alla freccia sbagliata (livello 1). In coppia: uno sposta i blocchi, l\'altro controlla.', '«Perché Bit si è fermato lì?» «Si poteva fare con meno blocchi?»'],
  isola: ['Percorso bendato in palestra con i soli comandi avanti, gira a destra, gira a sinistra.', 'Il labirinto a blocchi (livelli 1 e 2), Se c\'è un masso (livello 1), La tartaruga disegnatrice (livello 1). In coppia, a ruoli alterni.', '«Perché il programma funziona su tutte le mappe?» «Quanti gradi in un giro completo?»'],
  stazione: ['Bambini in fila per altezza: si ordinano solo con scambi tra vicini, contando gli scambi.', 'Metti in ordine (livello 1), Indovina il numero (livelli 1 e 2), Pseudocodice (livello 1). Individuale o in coppia.', '«Qual è la strategia più efficiente?» «Che cos\'è una variabile?»']
};
EC.BADGES = {
  'p-seq': ['Piccolo ordinatore', '#e5413b'], 'p-rip': ['Re del ritmo', '#d6457a'], 'p-cond': ['Meteorologo', '#2b9fd8'], 'p-bug': ['Occhio di falco', '#17a397'],
  'v-seq': ['Maestro delle sequenze', '#3d6fe0'], 'v-pix': ['Pittore di codice', '#d6457a'], 'v-rip': ['Re dei cicli', '#e07a10'], 'v-sco': ['Cuoco ordinato', '#8a5cd6'], 'v-bug': ['Cacciatore di bug', '#17a397'],
  'i-seq': ['Navigatore', '#3d6fe0'], 'i-dat': ['Decifratore', '#7b5cd6'], 'i-cond': ['Stratega del se', '#c99700'], 'i-sco': ['Geometra', '#2fa84f'], 'i-bug': ['Detective', '#17a397'],
  's-alg': ['Algoritmista', '#3d6fe0'], 's-var': ['Custode delle variabili', '#d6457a'], 's-eff': ['Cervello efficiente', '#2b9fd8'], 's-fun': ['Architetto di funzioni', '#6a4bd1'], 's-log': ['Logico spaziale', '#17a397']
};
})();

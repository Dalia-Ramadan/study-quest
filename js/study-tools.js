// Automatic study tools. NO AI: frequency-based summary + fill-in-the-blank questions. Works for Arabic and English.
export const MAX_CHARS = 30000;
const norm = w => w.toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا');
const STOP = new Set(('the and for with from this that these those into than then such not can could will would should may might does did have has had which who whom what when where why how also more most other some any each both their there here about over under between during after before while because are was were been being its every several different various many much very just only another same own they them you your our his her him she itself using use used uses ' +
  'في من على الى إلى عن مع هذا هذه ذلك تلك التي الذي الذين هو هي هم هن كان كانت يكون تكون ان أن إن او أو ثم كما لكن لا ما لم لن قد كل بعد قبل بين حتى عند اذا إذا هنا هناك').split(' ').map(norm));
const WORD = /[\p{L}\p{N}]+/gu;
// Rough stem key: drop Arabic "ال"-type prefixes, compare the first 4 letters (device / devices, الأجهزة / أجهزة).
const stem = w => norm(w).replace(/^(وال|بال|فال|كال|لل|ال)/, '').slice(0, 4);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tokens = s => [...s.matchAll(WORD)];
export const sentences = text => text.replace(/\s+/g, ' ').split(/(?<=[.!?؟…])\s+/).map(s => s.trim()).filter(s => s.length >= 30 && s.length <= 300);
function freq(ss) {
  const f = new Map(), surf = new Map();
  for (const s of ss) for (const m of tokens(s)) {
    const w = norm(m[0]);
    if (w.length >= 3 && !STOP.has(w) && !/^\d+$/.test(w)) { f.set(w, (f.get(w) || 0) + 1); if (!surf.has(w)) surf.set(w, m[0].toLowerCase()); }
  }
  return { f, surf };
}
// Picks the highest-scoring sentences (word frequency, slight bonus for the opening), returned in original order.
export function summarize(text, n = 5) {
  const ss = sentences(text); if (ss.length < 3) return [];
  const { f } = freq(ss), max = Math.max(...f.values());
  const scored = ss.map((s, i) => {
    const ws = tokens(s).map(m => norm(m[0])).filter(w => f.has(w));
    return { s, i, score: ws.reduce((a, w) => a + f.get(w) / max, 0) / Math.sqrt(ws.length + 1) + (i < 3 ? .15 : 0) };
  });
  return scored.sort((a, b) => b.score - a.score).slice(0, Math.min(n, Math.max(3, Math.round(ss.length * .2)))).sort((a, b) => a.i - b.i).map(x => x.s);
}
// Fill-in-the-blank questions with 4 options. Returns [] when the text is too short.
export function makeQuestions(text, n = 8) {
  const all = sentences(text), ss = all.filter(s => s.length <= 220), { f, surf } = freq(all);
  const terms = [...f.entries()].filter(([w]) => w.length >= 4).sort((a, b) => b[1] - a[1] || b[0].length - a[0].length).map(x => x[0]).slice(0, 40);
  const used = new Set(), out = [];
  for (const term of terms) {
    if (out.length >= n) break;
    const si = ss.findIndex((s, i) => !used.has(i) && tokens(s).some(m => norm(m[0]) === term));
    if (si < 0) continue;
    const s = ss[si], m = tokens(s).find(m => norm(m[0]) === term), answer = m[0].toLowerCase();
    const inSentence = new Set(tokens(s).map(x => stem(x[0])));
    const cands = shuffle(terms.filter(t => t !== term && !inSentence.has(stem(t))).map(t => surf.get(t)).filter(x => x !== answer && stem(x) !== stem(answer))), wrong = [];
    for (const c of cands) { if (wrong.every(w => stem(w) !== stem(c))) wrong.push(c); if (wrong.length === 3) break; }   // no near-duplicates (network / networks)
    if (wrong.length < 3) continue;
    used.add(si);
    const options = shuffle([answer, ...wrong]);
    out.push({ prompt: s.slice(0, m.index) + '_____' + s.slice(m.index + m[0].length), answer, sentence: s, options, correct: options.indexOf(answer) });
  }
  return out.length >= 3 ? out : [];
}
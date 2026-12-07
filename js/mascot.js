// Original mascot (inspired by a toy figure: pale-teal head, green mask, big grin). Rename it here.
import * as S from './storage.js';
import { t, lang } from './translations.js';
import { levelInfo, currentStreak } from './gamification.js';
import { aiEnabled, aiChat } from './ai.js';
export const NAME = { en: 'Zizo', ar: 'زيزو' };
const TIERS = [3, 6, 10];   // levels where Zizo gets a scarf, then a cape, then a crown with a glow
export const tierOf = level => TIERS.filter(l => level >= l).length;
const currentLevel = () => { try { return levelInfo(S.get().progress.xp).level; } catch { return 1; } };
export const svg = (mood = 'happy', level = currentLevel()) => {
  const ay = mood === 'cheer' ? 62 : 100, k = '#2a3a55', tier = tierOf(level);
  return `<svg viewBox="0 -12 120 162" role="img" aria-label="${NAME[lang()]}" class="mascot ${mood} tier${tier}">
  ${tier >= 3 ? '<circle cx="60" cy="68" r="68" fill="rgba(251,191,36,.16)"/>' : ''}
  ${tier >= 2 ? '<path d="M30 92 Q6 122 12 146 L108 146 Q114 122 90 92 Z" fill="#7c5cff" stroke="#4c35b8" stroke-width="3"/>' : ''}
  <rect x="40" y="126" width="15" height="16" rx="7" fill="#8fd3d6" stroke="${k}" stroke-width="3"/><rect x="65" y="126" width="15" height="16" rx="7" fill="#8fd3d6" stroke="${k}" stroke-width="3"/>
  <ellipse cx="60" cy="110" rx="26" ry="22" fill="#8fd3d6" stroke="${k}" stroke-width="3"/>
  <circle cx="22" cy="${ay}" r="9" fill="#8fd3d6" stroke="${k}" stroke-width="3"/><circle cx="98" cy="${ay}" r="9" fill="#8fd3d6" stroke="${k}" stroke-width="3"/>
  <ellipse cx="60" cy="52" rx="42" ry="40" fill="#9be0e0" stroke="${k}" stroke-width="3"/>
  <path d="M19 44 Q60 26 101 44 L99 66 Q60 54 21 66 Z" fill="#3fbf5b" stroke="#1d7a38" stroke-width="3"/>
  <path d="M33 49 L53 56 L36 63 Z" fill="#111"/><path d="M87 49 L67 56 L84 63 Z" fill="#111"/><circle cx="43" cy="56" r="2" fill="#fff"/><circle cx="77" cy="56" r="2" fill="#fff"/>
  <path d="M30 73 Q60 100 90 73 Q60 82 30 73 Z" fill="#fff" stroke="#111" stroke-width="3" stroke-linejoin="round"/><path d="M45 78 V87 M60 80 V91 M75 78 V87" stroke="#111" stroke-width="2"/>
  ${tier >= 1 ? '<path d="M36 94 Q60 106 84 94 L82 104 Q60 116 38 104 Z" fill="#e5736e" stroke="#9b2c2c" stroke-width="2"/><path d="M76 102 L90 124 L80 126 L70 108 Z" fill="#e5736e" stroke="#9b2c2c" stroke-width="2"/>' : ''}
  ${tier >= 3 ? '<path d="M38 20 L42 0 L52 12 L60 -4 L68 12 L78 0 L82 20 Z" fill="#fbbf24" stroke="#b7791f" stroke-width="2" stroke-linejoin="round"/>' : ''}</svg>`;
};
function tips() {
  const s = S.get(), i = levelInfo(s.progress.xp), n = NAME[lang()], pend = s.quests.filter(q => q.status === 'pending').length, l = [];
  l.push(t(pend ? 'mas.t1' : 'mas.t0', { name: n, n: pend }), t('mas.t2', { xp: i.xpNeeded - i.xpIntoLevel, n: i.level + 1 }));
  if (currentStreak() > 0) l.push(t('mas.t6', { n: currentStreak() }));
  return l.concat(t('mas.t3'), t('mas.t4'), t('mas.t5'));
}
let idx = 0, timer;
// ---- Zizo chat: kept in sessionStorage, so it survives page changes and ends when the tab/window is closed ----
const KEY = 'sq:chat';
const chat = (() => {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY));
    const c = { open: v.open === true,
      log: v.log.filter(x => x && (x.who === 'me' || x.who === 'bot') && typeof x.text === 'string'),
      history: v.history.filter(x => x && (x.role === 'user' || x.role === 'assistant') && typeof x.content === 'string') };
    if (c.history.at(-1)?.role === 'user') c.history.pop();     // a question whose answer never arrived (page changed mid-request)
    return c;
  } catch { return { open: false, log: [], history: [] }; }
})();
const persist = () => { try { chat.log = chat.log.slice(-40); chat.history = chat.history.slice(-20); sessionStorage.setItem(KEY, JSON.stringify(chat)); } catch { /* storage unavailable: the chat just will not survive page changes */ } };
let panel = null;
// Zizo may point to a page with a token like [[go:materials]]. Only these pages can become links.
const PAGES = { dashboard: ['dashboard.html', 'nav.overview'], quests: ['quests.html', 'nav.quests'], generator: ['generator.html', 'nav.generator'], materials: ['materials.html', 'nav.materials'],
  focus: ['focus.html', 'nav.focus'], achievements: ['achievements.html', 'nav.achievements'], statistics: ['statistics.html', 'nav.stats'], settings: ['settings.html', 'nav.settings'] };
function fill(el, text) {
  el.textContent = '';
  const re = /\[\[go:([a-z]+)\]\]/g; let last = 0, m;
  while ((m = re.exec(text))) {
    el.append(text.slice(last, m.index)); last = re.lastIndex;
    const p = PAGES[m[1]]; if (!p) continue;                      // unknown keys are dropped
    const a = document.createElement('a'); a.className = 'btn zlink'; a.href = p[0]; a.textContent = t(p[1]); el.append(a);
  }
  el.append(text.slice(last));                                      // all text is added as text nodes, never parsed as HTML
}
function buildPanel(focus) {
  panel = document.createElement('section'); panel.className = 'zchat'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', NAME[lang()]);
  panel.innerHTML = `<header><b>${NAME[lang()]}</b><span class="zh"><button type="button" class="btn" data-new>${t('chat.new')}</button><button type="button" class="btn icon-btn" data-x aria-label="${t('ex.close')}">×</button></span></header>
    <div class="zlog" aria-live="polite"></div>
    <form><input maxlength="500" placeholder="${t('chat.ph')}" aria-label="${t('chat.ph')}"><button class="btn btn-primary">${t('chat.send')}</button></form>
    <small class="muted">${t('chat.note')}</small>`;
  document.body.append(panel);
  const log = panel.querySelector('.zlog'), input = panel.querySelector('input');
  const close = () => { chat.open = false; persist(); panel?.remove(); panel = null; };
  const add = (who, text, keep = true) => {
    const d = document.createElement('div'); d.className = `zmsg ${who}`; d.dir = 'auto';
    if (who === 'bot') fill(d, text); else d.textContent = text;
    log.append(d); log.scrollTop = log.scrollHeight;
    if (keep) { chat.log.push({ who, text }); persist(); }
    return d;
  };
  if (chat.log.length) chat.log.forEach(x => add(x.who, x.text, false)); else add('bot', tips()[0]);
  panel.querySelector('[data-x]').onclick = close;
  panel.querySelector('[data-new]').onclick = () => { chat.log = []; chat.history = []; persist(); log.textContent = ''; add('bot', tips()[0]); input.focus(); };
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  panel.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const text = input.value.trim(); if (!text || input.disabled) return;
    input.value = ''; add('me', text); chat.history.push({ role: 'user', content: text }); persist();
    const wait = add('bot', '…', false); input.disabled = true;
    try {
      const reply = await aiChat(chat.history.slice(-6));
      fill(wait, reply); chat.log.push({ who: 'bot', text: reply }); chat.history.push({ role: 'assistant', content: reply });
    } catch (err) {
      const msg = t(String(err.message).startsWith('ai.') ? err.message : 'ai.err.generic') + (err.code && err.message === 'ai.err.generic' ? ` (${err.code})` : '');
      wait.textContent = msg; chat.log.push({ who: 'bot', text: msg }); chat.history.pop();
    }
    persist(); input.disabled = false; input.focus();
  };
  if (focus) input.focus();
}
async function toggleChat(confirm) {
  if (panel) { chat.open = false; persist(); panel.remove(); panel = null; return; }
  if (!S.get().prefs.aiChatConsent) {
    if (!(await confirm(t('ai.consent.chat')))) return;
    S.update(s => { s.prefs.aiChatConsent = true; });
  }
  chat.open = true; persist(); buildPanel(true);
}
// With the AI server configured, the mascot opens a chat; otherwise it shows rule-based tips.
export function mountWidget(confirm) {
  const w = document.createElement('div'); w.className = 'mascot-widget';
  w.innerHTML = `<div class="bubble" role="status" hidden></div><button class="mascot-btn" type="button" aria-label="${t('mas.label', { name: NAME[lang()] })}">${svg()}</button>`;
  document.body.append(w);
  const bub = w.querySelector('.bubble');
  const show = () => { const l = tips(); bub.textContent = l[idx++ % l.length]; bub.hidden = false; clearTimeout(timer); timer = setTimeout(() => { bub.hidden = true; }, 6000); };
  const ai = aiEnabled() && confirm;
  w.querySelector('button').onclick = ai ? () => toggleChat(confirm) : show;
  const tr = tierOf(currentLevel()); if (S.get().prefs.zizoTier !== tr) S.update(s => { s.prefs.zizoTier = tr; });   // so a later level-up only celebrates a NEW look
  if (ai && chat.open && S.get().prefs.aiChatConsent) buildPanel(false);     // restore the open chat after a page change
  else if (document.body.dataset.page === 'overview') setTimeout(show, 1200);
}

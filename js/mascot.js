// Original mascot (inspired by a toy figure: pale-teal head, green mask, big grin). Rename it here.
import * as S from './storage.js';
import { t, lang } from './translations.js';
import { levelInfo, currentStreak } from './gamification.js';
export const NAME = { en: 'Zizo', ar: 'زيزو' };
export const svg = (mood = 'happy') => {
  const ay = mood === 'cheer' ? 62 : 100, k = '#2a3a55';
  return `<svg viewBox="0 0 120 150" role="img" aria-label="${NAME[lang()]}" class="mascot ${mood}">
  <rect x="40" y="126" width="15" height="16" rx="7" fill="#8fd3d6" stroke="${k}" stroke-width="3"/><rect x="65" y="126" width="15" height="16" rx="7" fill="#8fd3d6" stroke="${k}" stroke-width="3"/>
  <ellipse cx="60" cy="110" rx="26" ry="22" fill="#8fd3d6" stroke="${k}" stroke-width="3"/>
  <circle cx="22" cy="${ay}" r="9" fill="#8fd3d6" stroke="${k}" stroke-width="3"/><circle cx="98" cy="${ay}" r="9" fill="#8fd3d6" stroke="${k}" stroke-width="3"/>
  <ellipse cx="60" cy="52" rx="42" ry="40" fill="#9be0e0" stroke="${k}" stroke-width="3"/>
  <path d="M19 44 Q60 26 101 44 L99 66 Q60 54 21 66 Z" fill="#3fbf5b" stroke="#1d7a38" stroke-width="3"/>
  <path d="M33 49 L53 56 L36 63 Z" fill="#111"/><path d="M87 49 L67 56 L84 63 Z" fill="#111"/><circle cx="43" cy="56" r="2" fill="#fff"/><circle cx="77" cy="56" r="2" fill="#fff"/>
  <path d="M30 73 Q60 100 90 73 Q60 82 30 73 Z" fill="#fff" stroke="#111" stroke-width="3" stroke-linejoin="round"/><path d="M45 78 V87 M60 80 V91 M75 78 V87" stroke="#111" stroke-width="2"/></svg>`;
};
function tips() {
  const s = S.get(), i = levelInfo(s.progress.xp), n = NAME[lang()], pend = s.quests.filter(q => q.status === 'pending').length, l = [];
  l.push(t(pend ? 'mas.t1' : 'mas.t0', { name: n, n: pend }), t('mas.t2', { xp: i.xpNeeded - i.xpIntoLevel, n: i.level + 1 }));
  if (currentStreak() > 0) l.push(t('mas.t6', { n: currentStreak() }));
  return l.concat(t('mas.t3'), t('mas.t4'), t('mas.t5'));
}
let idx = 0, timer;
export function mountWidget() {
  const w = document.createElement('div'); w.className = 'mascot-widget';
  w.innerHTML = `<button class="mascot-btn" type="button" aria-label="${t('mas.label', { name: NAME[lang()] })}">${svg()}</button><div class="bubble" role="status" hidden></div>`;
  document.body.append(w);
  const bub = w.querySelector('.bubble');
  const show = () => { const l = tips(); bub.textContent = l[idx++ % l.length]; bub.hidden = false; clearTimeout(timer); timer = setTimeout(() => { bub.hidden = true; }, 6000); };
  w.querySelector('button').onclick = show;
  if (document.body.dataset.page === 'overview') setTimeout(show, 1200);
}

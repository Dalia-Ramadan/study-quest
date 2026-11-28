import * as S from './storage.js';
import { XP, awardXP, touchStreak } from './gamification.js';
import { check } from './achievements.js';
import { uid, esc } from './utils.js';
import { t, lang } from './translations.js';
export const CATS = ['studying', 'revision', 'assignments', 'reading', 'programming', 'personal', 'detox'];
export const DIFFS = ['easy', 'medium', 'hard'];
export function add(list) {
  S.update(s => { for (const q of list) s.quests.push({ id: uid('q'), status: 'pending', createdAt: new Date().toISOString(), completedAt: null, source: 'generator', steps: [], ...q, xp: XP[q.difficulty] }); });
}
export function complete(id) {
  const q = S.get().quests.find(x => x.id === id);
  if (!q || q.status === 'done') return null;
  S.update(s => { const x = s.quests.find(x => x.id === id); x.status = 'done'; x.completedAt = new Date().toISOString(); });
  const r = awardXP('quest', q.xp, 'quest:' + id);
  touchStreak();
  return { xp: r.awarded, leveledUp: r.leveledUp, level: r.level, ach: check() };
}
export function query({ cat, diff, status, sort } = {}) {
  let l = S.get().quests.filter(q => (!cat || q.category === cat) && (!diff || q.difficulty === diff) && (!status || q.status === status));
  if (sort === 'duration') l = [...l].sort((a, b) => a.durationMin - b.durationMin);
  else if (sort === 'xp') l = [...l].sort((a, b) => b.xp - a.xp);
  else l = [...l].reverse();
  return l;
}
export const card = q => {
  const done = q.status === 'done', x = q.tr?.[lang()] || q;
  return `<article class="card quest ${q.status}"><div class="qhead"><h3>${esc(x.title)}</h3><span class="tag">${t('cat.' + q.category)}</span></div>
  <p class="muted">${esc(x.description)}</p>
  <div class="meta"><span class="tag d-${q.difficulty}">${t('diff.' + q.difficulty)}</span><span>${t('q.minutes', { n: q.durationMin })}</span><span>${t('q.xp', { n: q.xp })}</span><span>${t(done ? 'st.done' : 'st.pending')}</span></div>
  ${x.steps.length ? `<details><summary>${t('q.steps')}</summary><ol>${x.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>` : ''}
  <button class="btn ${done ? '' : 'btn-primary'}" data-complete="${q.id}" ${done ? 'disabled' : ''}>${t(done ? 'q.completed' : 'q.complete')}</button></article>`;
};
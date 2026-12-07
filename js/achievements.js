import * as S from './storage.js';
const done = s => s.quests.filter(q => q.status === 'done').length;
const bosses = s => s.xpLog.filter(e => e.source === 'boss').length;
export const LIST = [
  { id: 'first', icon: 'sword', test: s => done(s) >= 1 },
  { id: 'early', icon: 'sunrise', test: s => s.quests.some(q => q.status === 'done' && new Date(q.completedAt).getHours() < 12) },
  { id: 'focus', icon: 'brain', test: s => s.focusSessions.length >= 5 },
  { id: 'consistency', icon: 'flame', test: s => s.progress.longestStreak >= 3 },
  { id: 'hunter', icon: 'target', test: s => done(s) >= 10 },
  { id: 'scholar', icon: 'graduation-cap', test: s => done(s) >= 25 },
  { id: 'slayer', icon: 'skull', test: s => bosses(s) >= 1 },
  { id: 'bossmaster', icon: 'crown', test: s => bosses(s) >= 5 }
];
// Returns ids unlocked by this call.
export function check() {
  const fresh = [];
  S.update(s => { for (const a of LIST) if (!s.achievements[a.id] && a.test(s)) { s.achievements[a.id] = { unlockedAt: new Date().toISOString() }; fresh.push(a.id); s.notifications.push({ type: 'ach', ref: a.id, date: new Date().toISOString(), read: false }); } s.notifications = s.notifications.slice(-50); });
  return fresh;
}

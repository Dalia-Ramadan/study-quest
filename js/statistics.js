// Every number is derived from saved quests, focus sessions and progress.
import * as S from './storage.js';
import { dateKey } from './utils.js';
export function compute() {
  const s = S.get(), done = s.quests.filter(q => q.status === 'done');
  const sum = (l, f) => l.reduce((a, x) => a + f(x), 0);
  const week = [...Array(7)].map((_, k) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - k)); const key = dateKey(d);
    const m = sum(done.filter(q => dateKey(new Date(q.completedAt)) === key), q => q.durationMin) + sum(s.focusSessions.filter(f => dateKey(new Date(f.completedAt)) === key), f => f.minutes);
    return { date: d, minutes: m };
  });
  return { hours: Math.round((sum(done, q => q.durationMin) + sum(s.focusSessions, f => f.minutes)) / 6) / 10, completed: done.length, total: s.quests.length,
    rate: s.quests.length ? Math.round(done.length / s.quests.length * 100) : 0, xp: s.progress.xp, longest: s.progress.longestStreak, focus: s.focusSessions.length, week };
}

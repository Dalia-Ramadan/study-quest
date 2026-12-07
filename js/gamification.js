// Single source of truth for XP, levels and streaks.
import * as S from './storage.js';
import { dateKey } from './utils.js';
export const XP = { easy: 20, medium: 40, hard: 70, pomodoro: 15, boss: 120 };
export const xpForNext = l => 100 + 50 * (l - 1);
export function levelInfo(total) {
  let level = 1, left = Math.max(0, total | 0);
  while (left >= xpForNext(level)) { left -= xpForNext(level); level++; }
  const need = xpForNext(level);
  return { level, xpIntoLevel: left, xpNeeded: need, percent: Math.round((left / need) * 100) };
}
// refId makes every reward idempotent (no duplicate XP for the same quest/session).
export function awardXP(source, amount, refId) {
  if (S.get().xpLog.some(e => e.refId === refId)) return { awarded: 0, leveledUp: false, level: S.get().progress.level };
  const before = levelInfo(S.get().progress.xp).level;
  S.update(s => { s.xpLog.push({ refId, source, amount, date: dateKey() }); s.progress.xp += amount; const nl = levelInfo(s.progress.xp).level; if (nl > s.progress.level) s.notifications.push({ type: 'level', ref: nl, date: new Date().toISOString(), read: false }); s.progress.level = nl; });
  const level = S.get().progress.level;
  return { awarded: amount, leveledUp: level > before, level };
}
export function touchStreak() {
  S.update(s => {
    const p = s.progress, today = dateKey();
    if (p.lastActiveDate === today) return;
    const y = new Date(); y.setDate(y.getDate() - 1);
    p.streak = p.lastActiveDate === dateKey(y) ? p.streak + 1 : 1;
    p.longestStreak = Math.max(p.longestStreak, p.streak);
    p.lastActiveDate = today;
  });
}
export function currentStreak() {
  const p = S.get().progress, y = new Date(); y.setDate(y.getDate() - 1);
  return p.lastActiveDate === dateKey() || p.lastActiveDate === dateKey(y) ? p.streak : 0;
}

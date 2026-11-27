// Timestamp-based Pomodoro: survives refresh/navigation because only endsAt is stored.
import * as S from './storage.js';
import { awardXP, touchStreak, XP } from './gamification.js';
import { check } from './achievements.js';
import { uid, dateKey } from './utils.js';
export const MIN = { focus: 25, short: 5, long: 15 };
const ts = () => S.get().timerState, ms = m => MIN[m] * 60000;
export const remaining = () => { const x = ts(); return x.running ? Math.max(0, x.endsAt - Date.now()) : (x.remainingMs ?? ms(x.mode)); };
export const start = () => S.update(s => { const x = s.timerState; Object.assign(x, { running: true, endsAt: Date.now() + ms(x.mode), remainingMs: null, sessionId: uid('f'), startedAt: new Date().toISOString() }); });
export const pause = () => S.update(s => { const x = s.timerState; if (!x.running) return; x.remainingMs = Math.max(0, x.endsAt - Date.now()); x.running = false; x.endsAt = null; });
export const resume = () => S.update(s => { const x = s.timerState; if (x.running || x.remainingMs == null) return; x.endsAt = Date.now() + x.remainingMs; x.running = true; x.remainingMs = null; });
export const reset = () => S.update(s => { Object.assign(s.timerState, { running: false, endsAt: null, remainingMs: null, sessionId: null, startedAt: null }); });
export const setMode = m => { reset(); S.update(s => { s.timerState.mode = m; }); };
// Call often; completes the session once (XP deduped by session id). Returns a result object when a session ended.
export function tick() {
  const x = ts();
  if (!x.running || Date.now() < x.endsAt) return null;
  const id = x.sessionId, started = x.startedAt, mode = x.mode;
  let res = { mode, xp: 0, leveledUp: false, ach: [] };
  if (mode === 'focus') {
    S.update(s => { if (!s.focusSessions.some(f => f.id === id)) s.focusSessions.push({ id, mode, startedAt: started, completedAt: new Date().toISOString(), minutes: MIN.focus }); });
    const r = awardXP('pomodoro', XP.pomodoro, 'focus:' + id);
    touchStreak();
    res = { mode, xp: r.awarded, leveledUp: r.leveledUp, level: r.level, ach: check() };
  }
  const next = mode === 'focus' ? (S.get().focusSessions.length % 4 === 0 ? 'long' : 'short') : 'focus';
  setMode(next);
  return res;
}
export function today() {
  const f = S.get().focusSessions.filter(f => dateKey(new Date(f.completedAt)) === dateKey());
  return { sessions: f.length, minutes: f.reduce((a, x) => a + x.minutes, 0) };
}

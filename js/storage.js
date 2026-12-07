// The ONLY module that touches localStorage.
const KEY = 'studyquest:v1', VERSION = 1;
export const defaults = () => ({
  version: VERSION,
  profile: { name: '', major: '', goals: '', studyMinutes: 45, challenges: [], onboarded: false },
  prefs: { difficulty: 'medium', language: 'en', theme: 'dark', zizoTier: 0, notifications: { toasts: true, reminders: true }, aiConsent: false, aiChatConsent: false },
  progress: { xp: 0, level: 1, streak: 0, longestStreak: 0, lastActiveDate: null },
  boss: { date: null, idx: 0, done: [false, false, false], status: 'pending' },
  quests: [], focusSessions: [], xpLog: [], achievements: {}, materials: [], notifications: [],
  timerState: { mode: 'focus', running: false, endsAt: null, remainingMs: null, sessionId: null, startedAt: null }
});
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
// Merge stored data onto defaults; wrong types fall back to defaults.
function validate(raw) {
  const d = defaults();
  if (!isObj(raw)) return d;
  for (const k of Object.keys(d)) {
    if (!(k in raw)) continue;
    if (Array.isArray(d[k])) { if (Array.isArray(raw[k])) d[k] = raw[k]; }
    else if (isObj(d[k])) { if (isObj(raw[k])) d[k] = { ...d[k], ...raw[k] }; }
    else d[k] = raw[k];
  }
  d.prefs.notifications = { ...defaults().prefs.notifications, ...(isObj(raw.prefs?.notifications) ? raw.prefs.notifications : {}) };
  if (!['ar', 'en'].includes(d.prefs.language)) d.prefs.language = 'en';
  d.version = VERSION;
  return d;
}
let state = null;
export function init() {
  try { state = validate(JSON.parse(localStorage.getItem(KEY))); }
  catch { state = defaults(); }
  save();
  return state;
}
export const get = () => state || init();
export function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; } }
export function update(fn) { fn(get()); save(); return state; }
export function reset() { const lang = get().prefs.language; state = defaults(); state.prefs.language = lang; save(); return state; }

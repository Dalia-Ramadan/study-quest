import * as Storage from './storage.js';
import { t, lang, applyLang, applyI18n } from './translations.js';
import { renderShell, refreshTop } from './navigation.js';
import { complete } from './quests.js';
import { svg, mountWidget, tierOf } from './mascot.js';
import { defeatBoss } from './boss.js';
import { tick } from './timer.js';
import { esc } from './utils.js';

export function toast(msg, type = 'info') {
  if (Storage.get().prefs.notifications.toasts === false) return;
  let box = document.querySelector('.toasts');
  if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.append(box); }
  const el = document.createElement('div'); el.className = `toast ${type}`; el.innerHTML = esc(msg); box.append(el);
  setTimeout(() => el.remove(), 4000);
}
export function confirmDialog(message, { danger = false } = {}) {
  return new Promise(resolve => {
    const d = document.createElement('dialog');
    d.innerHTML = `<p>${esc(message)}</p><div class="actions"><button class="btn" value="no">${t('common.cancel')}</button><button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" value="yes">${t('common.confirm')}</button></div>`;
    d.onclick = e => { const v = e.target.value; if (v) d.close(v); };
    d.onclose = () => { resolve(d.returnValue === 'yes'); d.remove(); };
    document.body.append(d); d.showModal();
  });
}
export function initPage() {
  Storage.init(); applyLang();
  if (!Storage.get().profile.onboarded) { location.replace('onboarding.html'); return false; }
  renderShell(document.body.dataset.page);
  applyI18n();
  document.addEventListener('sq:notifications', showNotifications);
  mountWidget(confirmDialog);
  const f = tick(); if (f) announceFocus(f);
  return true;
}
export function announceFocus(r) {
  if (!r.xp) return;
  toast(t('fo.done', { n: r.xp }), 'success');
  if (r.leveledUp) celebrateLevel(r.level);
  r.ach.forEach(a => toast(t('ach.unlocked', { name: t('ach.' + a) }), 'success'));
  refreshTop();
}
export function completeQuest(id) {
  const r = complete(id); if (!r) return;
  toast(t('q.done', { n: r.xp }), 'success');
  if (r.leveledUp) celebrateLevel(r.level);
  r.ach.forEach(a => toast(t('ach.unlocked', { name: t('ach.' + a) }), 'success'));
  refreshTop();
}

const nText = n => n.type === 'ach' ? t('ach.unlocked', { name: t('ach.' + n.ref) }) : t('q.levelup', { n: n.ref });
function showNotifications() {
  const l = [...Storage.get().notifications].reverse(), d = document.createElement('dialog');
  d.innerHTML = `<h2>${t('top.notifications')}</h2>` + (l.length ? `<ul class="nlist">${l.map(n => `<li class="${n.read ? '' : 'unread'}">${esc(nText(n))} <small class="muted">${new Date(n.date).toLocaleDateString(lang())}</small></li>`).join('')}</ul>` : `<p class="muted">${t('notif.none')}</p>`) +
    `<div class="actions"><button class="btn btn-primary" value="x">${t('common.ok')}</button></div>`;
  d.onclick = e => { if (e.target.value) d.close(); };
  d.onclose = () => d.remove();
  Storage.update(s => s.notifications.forEach(n => { n.read = true; }));
  document.querySelector('.topbar .dot')?.remove();
  document.body.append(d); d.showModal();
}

export function celebrateLevel(level) {
  const tier = tierOf(level), evolved = tier > (Storage.get().prefs.zizoTier || 0);   // Zizo got a new look at this level
  if (tier !== Storage.get().prefs.zizoTier) Storage.update(s => { s.prefs.zizoTier = tier; });
  const o = document.createElement('div'); o.className = 'levelup'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', t('lv.title'));
  o.innerHTML = `<canvas aria-hidden="true"></canvas><div class="lv-card">${svg('cheer', level)}<h2>${t('lv.title')}</h2><div class="lv-num">${level}</div><p>${t('lv.sub', { n: level })}</p>${evolved ? `<p class="evolved">${t('lv.evolved')}</p>` : ''}<button class="btn btn-primary">${t('lv.go')}</button></div>`;
  document.body.append(o);
  const btn = o.querySelector('button'), onKey = e => { if (e.key === 'Escape') close(); };
  const close = () => { o.remove(); document.removeEventListener('keydown', onKey); };
  btn.onclick = close; document.addEventListener('keydown', onKey); btn.focus();
  refreshTop();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) confetti(o.querySelector('canvas'));
}
function confetti(cv) {
  cv.width = innerWidth; cv.height = innerHeight;
  const cx = cv.getContext('2d'), cols = ['#7c5cff', '#b9a8ff', '#5cc8ff', '#fbbf24', '#4ade80'], rnd = Math.random;
  const P = Array.from({ length: 130 }, () => ({ x: rnd() * cv.width, y: -rnd() * cv.height * .6, w: 6 + rnd() * 6, h: 8 + rnd() * 8, vy: 2 + rnd() * 3, vx: rnd() * 2 - 1, r: rnd() * 6, vr: rnd() * .4 - .2, c: cols[Math.floor(rnd() * cols.length)] }));
  let f = 0;
  (function draw() {
    cx.clearRect(0, 0, cv.width, cv.height);
    for (const p of P) { p.x += p.vx; p.y += p.vy; p.r += p.vr; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore(); }
    if (++f < 320 && cv.isConnected) requestAnimationFrame(draw);
  })();
}
export function completeBoss() {
  const r = defeatBoss(); if (!r || !r.xp) return false;
  toast(t('boss.done', { n: r.xp }), 'success');
  if (r.leveledUp) celebrateLevel(r.level);
  r.ach.forEach(a => toast(t('ach.unlocked', { name: t('ach.' + a) }), 'success'));
  refreshTop();
  return true;
}

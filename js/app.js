import * as Storage from './storage.js';
import { t, lang, applyLang, applyI18n } from './translations.js';
import { renderShell, refreshTop } from './navigation.js';
import { complete } from './quests.js';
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
  const f = tick(); if (f) announceFocus(f);
  return true;
}
export function announceFocus(r) {
  if (!r.xp) return;
  toast(t('fo.done', { n: r.xp }), 'success');
  if (r.leveledUp) toast(t('q.levelup', { n: r.level }), 'success');
  r.ach.forEach(a => toast(t('ach.unlocked', { name: t('ach.' + a) }), 'success'));
  refreshTop();
}
export function completeQuest(id) {
  const r = complete(id); if (!r) return;
  toast(t('q.done', { n: r.xp }), 'success');
  if (r.leveledUp) toast(t('q.levelup', { n: r.level }), 'success');
  r.ach.forEach(a => toast(t('ach.unlocked', { name: t('ach.' + a) }), 'success'));
  refreshTop();
  if (r.leveledUp) document.querySelector('.badge-lvl')?.classList.add('pulse');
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

import * as Storage from './storage.js';
import { t, lang, setLang, applyI18n } from './translations.js';
import { levelInfo } from './gamification.js';
import { esc } from './utils.js';
const NAV = [
  ['overview', 'dashboard.html', 'layout-dashboard'], ['quests', 'quests.html', 'scroll-text'], ['generator', 'generator.html', 'wand-sparkles'],
  ['materials', 'materials.html', 'book-open'], ['focus', 'focus.html', 'timer'], ['achievements', 'achievements.html', 'trophy'],
  ['stats', 'statistics.html', 'chart-column'], ['settings', 'settings.html', 'settings']
];
// Wraps the page's <main> in the shared shell (sidebar + topbar).
export function renderShell(page) {
  const st = Storage.get(), info = levelInfo(st.progress.xp), main = document.querySelector('main');
  const name = st.profile.name || t('top.guest');
  const shell = document.createElement('div');
  shell.className = 'shell';
  shell.innerHTML = `
  <aside class="sidebar" id="sidebar"><a class="brand" href="index.html"><i data-lucide="swords"></i><span data-i18n="app.name"></span></a>
    <nav aria-label="Main">${NAV.map(([k, href, ic]) => `<a class="nav-link" href="${href}" ${k === page ? 'aria-current="page"' : ''}><i data-lucide="${ic}"></i><span data-i18n="nav.${k}"></span></a>`).join('')}</nav></aside>
  <div class="scrim" data-close-nav></div>
  <div class="main-col"><header class="topbar">
    <button class="btn icon-btn menu-btn" data-menu data-i18n-aria="top.menu" aria-expanded="false" aria-controls="sidebar"><i data-lucide="menu"></i></button>
    <div class="xp-chip"><span class="badge-lvl">${t('top.level', { n: info.level })}</span>
      <div class="bar" role="progressbar" aria-valuenow="${info.percent}" aria-valuemin="0" aria-valuemax="100"><span style="width:${info.percent}%"></span></div>
      <small class="muted">${t('top.xp', { a: info.xpIntoLevel, b: info.xpNeeded })}</small></div>
    <span class="spacer"></span>
    <button class="btn icon-btn" data-notif data-i18n-aria="top.notifications"><i data-lucide="bell"></i>${st.notifications.some(n => !n.read) ? '<span class="dot"></span>' : ''}</button>
    <button class="btn" data-lang data-i18n-aria="top.language"><i data-lucide="languages"></i><span class="lang-label" data-i18n="top.langName"></span></button>
    <a class="avatar" href="settings.html" data-i18n-aria="top.profile">${esc(name.charAt(0).toUpperCase())}</a>
  </header></div>`;
  main.replaceWith(shell);
  shell.querySelector('.main-col').append(main);
  const toggle = open => { shell.classList.toggle('nav-open', open); shell.querySelector('[data-menu]').setAttribute('aria-expanded', open); };
  shell.querySelector('[data-menu]').onclick = () => toggle(!shell.classList.contains('nav-open'));
  shell.querySelector('[data-close-nav]').onclick = () => toggle(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  shell.querySelector('[data-lang]').onclick = () => { setLang(lang() === 'en' ? 'ar' : 'en'); location.reload(); };
  shell.querySelector('[data-notif]').onclick = () => document.dispatchEvent(new CustomEvent('sq:notifications'));
  applyI18n(shell);
  window.lucide?.createIcons();
}
export function refreshTop() {
  const i = levelInfo(Storage.get().progress.xp), b = document.querySelector('.badge-lvl');
  if (!b) return;
  b.textContent = t('top.level', { n: i.level });
  document.querySelector('.xp-chip .bar span').style.width = i.percent + '%';
  document.querySelector('.xp-chip small').textContent = t('top.xp', { a: i.xpIntoLevel, b: i.xpNeeded });
}

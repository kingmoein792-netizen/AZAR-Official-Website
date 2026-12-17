/* AZAR V13 — reliable first-visit welcome experience */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const screen = $('welcomeScreen');
  const stages = { intro: $('introStage'), profile: $('profileStage'), creator: $('creatorStage') };
  if (!screen || Object.values(stages).some(x => !x)) return;
  const KEY = 'azar_welcome_seen_v14';
  const LEGACY_KEY = 'azar_welcome_seen_v13';
  const show = name => {
    for (const [key, node] of Object.entries(stages)) {
      node.hidden = key !== name;
      node.setAttribute('aria-hidden', String(key !== name));
    }
    screen.hidden = false;
    screen.dataset.stage = name;
    const card = screen.querySelector('.welcome-card');
    if (card) card.scrollTop = 0;
  };
  const close = () => {
    screen.hidden = true;
    screen.setAttribute('aria-hidden', 'true');
    try { localStorage.setItem(KEY, '1'); localStorage.setItem(LEGACY_KEY, '1'); } catch (_) {}
  };
  const click = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', e => { e.preventDefault(); fn(); }); };
  click('introContinue', () => show('profile'));
  click('introSkip', close);
  click('introSkipButton', close);
  click('welcomeClose', close);
  click('welcomeLater', () => show('creator'));
  click('creatorBack', () => show('profile'));
  click('enterWebsite', close);
  const form = $('welcomeForm');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = new FormData(form);
    const first = String(data.get('firstName') || '').trim().slice(0,40);
    const last = String(data.get('lastName') || '').trim().slice(0,50);
    try { if (first || last) localStorage.setItem('azar_visitor_name', JSON.stringify({first,last})); } catch (_) {}
    const opt = $('notifyOptIn');
    if (opt?.checked && 'Notification' in window && window.isSecureContext) {
      try { localStorage.setItem('azar_notification_permission', await Notification.requestPermission()); } catch (_) {}
    }
    show('creator');
  });
  const replay = document.createElement('button');
  replay.type = 'button'; replay.className = 'welcome-replay';
  replay.dataset.fa = 'نمایش دوباره مقدمه'; replay.dataset.en = 'Replay welcome intro'; replay.textContent = document.documentElement.lang === 'en' ? replay.dataset.en : replay.dataset.fa;
  replay.addEventListener('click', () => show('intro'));
  const footer = document.querySelector('.footer-links');
  if (footer) footer.append(replay);
  let force = false, seen = false;
  try { force = new URLSearchParams(location.search).get('intro') === '1'; seen = localStorage.getItem(KEY) === '1' || localStorage.getItem(LEGACY_KEY) === '1'; } catch (_) {}
  if (seen && !force) { screen.hidden = true; screen.setAttribute('aria-hidden','true'); }
  else show('intro');
  if (force) { try { history.replaceState(null,'',location.pathname+location.hash); } catch (_) {} }
})();

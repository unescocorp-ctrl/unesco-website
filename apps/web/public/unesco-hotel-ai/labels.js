/* Version labels for the catalogue and the industry tab. No remote HTML or script loading. */
(() => {
  'use strict';
  const manifest = new URL('release.json', document.currentScript.src);
  const card = document.getElementById('unesco-hotel-restaurant-ai');
  const model = () => document.querySelector('[data-uhr-version]');
  let pending = false, current = null, last = 0;
  const set = (el, text) => { if (el && el.textContent !== text) el.textContent = text; };
  function paint() {
    if (!current) return;
    const { version, summary, features } = current;
    set(model(), version);
    if (!card) return;
    set(card.querySelector('.pd-badge'), 'Bản thử ' + version);
    if (typeof summary === 'string' && summary.trim()) set(card.querySelector('p'), summary);
    const points = card.querySelectorAll('ul li');
    if (Array.isArray(features) && features.length === points.length && features.every(t=>typeof t === 'string' && t.trim())) {
      points.forEach((el,i) => set(el,features[i]));
    }
  }
  async function update(force = false) {
    if (document.hidden || pending || (!card && !model()) || !/^https?:$/.test(location.protocol)) return;
    paint();
    if (!force && current && Date.now()-last < 300000) return;
    pending = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(),10000);
    try {
      const res = await fetch(manifest, {cache:'no-store', mode:'same-origin', credentials:'omit', redirect:'error', signal:controller.signal});
      if (!res.ok) return;
      const release = await res.json();
      if (release?.product !== 'unesco-hotel-restaurant-ai' || release.channel !== 'demo' || typeof release.version !== 'string' ||
          !/^\d{1,8}\.\d{1,8}\.\d{1,8}$/.test(release.version)) return;
      current = release; last = Date.now(); paint();
    } catch { /* Keep existing labels offline. */ }
    finally { clearTimeout(timeout);pending = false; }
  }
  const afterRender = () => requestAnimationFrame(()=>update());
  if (!card) {
    window.addEventListener('hashchange', afterRender);
    // The industry screen can also be rendered asynchronously after the route changes.
    const host = document.querySelector('main') || document.body;
    let scheduled = false;
    new MutationObserver(() => {
      if (scheduled || !model()) return;
      scheduled = true;
      requestAnimationFrame(()=>{ scheduled = false; update(); });
    }).observe(host,{childList:true,subtree:true});
  }
  document.addEventListener('visibilitychange',()=>{ if (!document.hidden) update(true); });
  window.addEventListener('pageshow', afterRender);
  window.addEventListener('online',()=>update(true));
  setInterval(()=>update(true),300000);
  afterRender();
})();

(() => {
  'use strict';
  const shot = document.getElementById('shot');
  const choices = document.querySelectorAll('.choices button');
  choices.forEach(button => button.addEventListener('click', () => {
    const imagePath = './detail/1350-' + button.dataset.page + '.png';
    shot.src = imagePath;
    shot.alt = 'Phóng to giao diện ' + button.querySelector('strong').textContent;
    shot.parentElement.href = imagePath;
    choices.forEach(other => other.setAttribute('aria-pressed', String(button === other)));
  }));

  const dialog = document.getElementById('lightbox');
  if (typeof dialog.showModal === 'function') {
    document.querySelectorAll('[data-enlarge]').forEach(link => {
      link.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const large = dialog.querySelector('img');
        large.src = link.href;
        large.alt = link.querySelector('img').alt;
        dialog.showModal();
      });
    });
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  }

  const slider = document.getElementById('paid');
  const dong = value => value.toLocaleString('vi-VN') + ' ₫';
  function recalc() {
    const paid = Number(slider.value);
    const transfer = 600000 - paid;
    document.getElementById('paid-number').value = dong(paid);
    document.getElementById('transfer').textContent = dong(transfer);
    document.getElementById('amount').textContent = dong(2000000 + transfer - 500000);
    slider.setAttribute('aria-valuetext', dong(paid));
  }
  slider.addEventListener('input', recalc);
  recalc();

  // The product page only reads display fields. Never execute URLs from the manifest.
  async function refreshVersion() {
    if (location.protocol === 'file:') return;
    try {
      const result = await fetch('./release.json', {cache:'no-store', mode:'same-origin'});
      if (!result.ok) return;
      const manifest = await result.json();
      if (manifest?.product !== 'unesco-hotel-restaurant-ai' || manifest.channel !== 'demo') return;
      if (typeof manifest.version !== 'string' || !/^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(manifest.version)) return;
      document.querySelectorAll('[data-version]').forEach(n => n.textContent = manifest.version);
      const date = manifest.updatedOn;
      document.getElementById('updated').textContent =
        typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)
        ? ' · Cập nhật ' + date.split('-').reverse().join('/') : '';
    } catch {
      // Keep the last displayed release while disconnected.
    }
  }
  refreshVersion();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshVersion(); });
  window.setInterval(refreshVersion, 300000);
})();

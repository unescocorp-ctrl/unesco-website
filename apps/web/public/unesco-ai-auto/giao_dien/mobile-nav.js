/* Mobile navigation mirrors the authorized menu rendered by veNav().
 * Keep routing in app.js: copied data-go/data-q/href use its existing handler. */
(function () {
  'use strict';
  if (window.UNESCOMobileNav) return;

  function init() {
    var source = document.getElementById('nav');
    var header = document.querySelector('#khung .workspace > .top');
    var shell = document.getElementById('khung');
    if (!source || !header || !shell) return;

    var mobile = window.matchMedia('(max-width: 760px)');
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var bar = document.createElement('div');
    bar.className = 'mobile-nav';
    bar.hidden = true;

    function arrow(direction, label) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'mobile-nav__arrow';
      button.setAttribute('aria-label', label);
      button.setAttribute('aria-controls', 'mobileNavItems');
      var icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = direction;
      button.appendChild(icon);
      return button;
    }

    var previous = arrow('‹', 'Cuộn các mục điều hướng sang trái');
    var next = arrow('›', 'Cuộn các mục điều hướng sang phải');
    var items = document.createElement('nav');
    items.id = 'mobileNavItems';
    items.className = 'mobile-nav__items';
    items.setAttribute('aria-label', 'Chức năng UNESCO AI AUTO');
    bar.append(previous, items, next);
    header.insertAdjacentElement('afterend', bar);

    var signature = null;
    var activeKey = null;
    var syncFrame = 0;
    var layoutFrame = 0;
    var revealRequested = true;
    var pendingNavigation = null;
    var banners = new Set();

    function keyFor(element) {
      var label = element.querySelector('span:not(.nav-badge):not(.nav-cham)');
      return [element.tagName, element.getAttribute('data-go') || '',
        element.getAttribute('data-q') || '', element.getAttribute('href') || '',
        label ? label.textContent.trim() : ''].join('|');
    }

    function buttons() {
      return Array.from(items.querySelectorAll('.nav-item'));
    }

    function updateArrows() {
      var remaining = items.scrollWidth - items.clientWidth;
      previous.disabled = remaining <= 2 || items.scrollLeft <= 2;
      next.disabled = remaining <= 2 || items.scrollLeft >= remaining - 2;
    }

    // Move only this horizontal strip, never the page or its sticky header.
    function reveal(element) {
      if (!element || !mobile.matches || bar.hidden || !items.clientWidth) return;
      var bounds = items.getBoundingClientRect();
      var target = element.getBoundingClientRect();
      var delta = target.left < bounds.left + 4 ? target.left - bounds.left - 4
        : target.right > bounds.right - 4 ? target.right - bounds.right + 4 : 0;
      if (delta) items.scrollLeft += delta;
      updateArrows();
    }

    function current() {
      return items.querySelector('[aria-current="page"], .nav-item.active');
    }

    function sync() {
      syncFrame = 0;
      var changed = signature !== source.innerHTML;
      if (changed) {
        signature = source.innerHTML;
        var focused = items.contains(document.activeElement)
          ? document.activeElement.closest('.nav-item') : null;
        var focusedKey = focused && focused.dataset.mobileNavKey;
        var oldScroll = items.scrollLeft;
        var fragment = document.createDocumentFragment();

        source.querySelectorAll('.nav-item').forEach(function (original) {
          if (original.matches('[hidden], [aria-hidden="true"]')) return;
          var clone = original.cloneNode(true);
          clone.removeAttribute('id');
          clone.querySelectorAll('[id]').forEach(function (node) { node.removeAttribute('id'); });
          clone.querySelectorAll('svg').forEach(function (svg) {
            svg.setAttribute('aria-hidden', 'true');
            svg.setAttribute('focusable', 'false');
          });
          if (clone.tagName === 'BUTTON') clone.type = 'button';
          clone.dataset.mobileNavKey = keyFor(original);

          // Preserve the visible label and explain numeric/dot badges to screen readers.
          var label = original.getAttribute('aria-label') || Array.from(original.children)
            .filter(function (node) {
              return node.tagName === 'SPAN' && !node.matches('.nav-badge, .nav-cham');
            }).map(function (node) { return node.textContent.trim(); }).join(' ')
            || original.textContent.trim();
          var badges = Array.from(original.querySelectorAll('.nav-badge, .nav-cham'))
            .map(function (badge) {
              return [badge.textContent.trim(), badge.getAttribute('title') || ''].filter(Boolean).join(' · ');
            }).filter(Boolean);
          clone.setAttribute('aria-label', [label].concat(badges).join(', '));
          fragment.appendChild(clone);
        });

        items.replaceChildren(fragment);
        bar.hidden = !items.children.length;
        items.scrollLeft = oldScroll;
        if (focusedKey) {
          var replacement = buttons().find(function (item) { return item.dataset.mobileNavKey === focusedKey; });
          if (replacement) {
            replacement.focus({ preventScroll: true });
            reveal(replacement);
          }
        }
      }
      var selected = current();
      var selectedKey = selected ? selected.dataset.mobileNavKey : null;
      if (revealRequested || selectedKey !== activeKey) reveal(selected);
      activeKey = selectedKey;
      revealRequested = false;
      updateArrows();
      scheduleLayout();
    }

    function scheduleSync(shouldReveal) {
      revealRequested = revealRequested || shouldReveal === true;
      if (!syncFrame) syncFrame = requestAnimationFrame(sync);
    }

    function setVariable(name, value) {
      if (shell.style.getPropertyValue(name) !== value) shell.style.setProperty(name, value);
    }

    function measure() {
      layoutFrame = 0;
      var offset = 0;
      // demoDai currently sits at the bottom. Only reserve space for a visible top banner.
      document.querySelectorAll('#demoDai, #demoBanner, .demo-banner').forEach(function (banner) {
        if (resizeObserver && !banners.has(banner)) {
          banners.add(banner);
          resizeObserver.observe(banner);
        }
        var style = getComputedStyle(banner);
        var rect = banner.getBoundingClientRect();
        if ((style.position === 'fixed' || style.position === 'sticky') &&
          style.visibility !== 'hidden' && rect.top <= 1 && rect.bottom > 0 &&
          rect.height < window.innerHeight / 2) offset = Math.max(offset, rect.bottom);
      });
      setVariable('--mobile-nav-banner-offset', Math.ceil(offset) + 'px');
      setVariable('--mobile-nav-header-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
      updateArrows();
    }

    function scheduleLayout() {
      if (!layoutFrame) layoutFrame = requestAnimationFrame(measure);
    }

    function scroll(direction) {
      items.scrollBy({
        left: direction * Math.max(120, items.clientWidth * 0.8),
        behavior: reducedMotion.matches ? 'auto' : 'smooth'
      });
    }
    previous.addEventListener('click', function () { scroll(-1); });
    next.addEventListener('click', function () { scroll(1); });
    items.addEventListener('scroll', updateArrows, { passive: true });
    items.addEventListener('focusin', function (event) { reveal(event.target.closest('.nav-item')); });
    items.addEventListener('click', function (event) {
      // Do not prevent or duplicate app.js's delegated routing or hamburger dismissal.
      var item = event.target.closest('.nav-item');
      reveal(item);
      if (!item || !mobile.matches || item.disabled || item.getAttribute('aria-disabled') === 'true' ||
        event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      var destination = null;
      if (item.hasAttribute('data-go')) {
        try {
          var query = new URLSearchParams(item.dataset.q ? JSON.parse(item.dataset.q) : {}).toString();
          destination = '#/' + item.dataset.go + (query ? '?' + query : '');
        } catch (error) { return; }
      } else if (item.hasAttribute('href')) {
        var url = new URL(item.getAttribute('href'), location.href);
        if (url.origin === location.origin && url.pathname === location.pathname && url.search === location.search) {
          destination = url.hash;
        }
      }
      // Arm a one-shot reset only for an explicit tab click that changes its destination.
      pendingNavigation = destination && destination !== location.hash
        ? { from: location.hash, to: destination } : null;
    });
    items.addEventListener('keydown', function (event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      var available = buttons().filter(function (item) { return !item.disabled && item.getAttribute('aria-disabled') !== 'true'; });
      var index = available.indexOf(event.target.closest('.nav-item'));
      if (index < 0) return;
      var target = event.key === 'Home' ? 0 : event.key === 'End' ? available.length - 1
        : Math.max(0, Math.min(available.length - 1, index + (event.key === 'ArrowRight' ? 1 : -1)));
      event.preventDefault();
      available[target].focus({ preventScroll: true });
      reveal(available[target]);
    });

    new MutationObserver(function () { scheduleSync(false); }).observe(source, {
      subtree: true, childList: true, characterData: true, attributes: true
    });
    new MutationObserver(function () { scheduleSync(true); }).observe(shell, {
      attributes: true, attributeFilter: ['hidden']
    });
    new MutationObserver(scheduleLayout).observe(document.body, { childList: true });
    var resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(scheduleLayout) : null;
    if (resizeObserver) {
      resizeObserver.observe(header);
      resizeObserver.observe(items);
    }
    window.addEventListener('resize', function () { scheduleLayout(); scheduleSync(true); }, { passive: true });
    window.addEventListener('scroll', scheduleLayout, { passive: true });
    window.addEventListener('hashchange', function (event) {
      scheduleSync(true);
      var navigation = pendingNavigation;
      pendingNavigation = null;
      if (!navigation || new URL(event.oldURL).hash !== navigation.from || location.hash !== navigation.to) return;
      requestAnimationFrame(function () {
        if (mobile.matches && location.hash === navigation.to) {
          window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        }
      });
    });
    window.UNESCOMobileNav = { sync: function () { scheduleSync(true); } };
    scheduleSync(true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
}());

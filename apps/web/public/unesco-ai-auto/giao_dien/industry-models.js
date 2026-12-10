/* UNESCO industry models: explanatory content for the public website only. */
'use strict';
let aimNavigation = '';

function aimCurrentModel() {
  const models = window.UNESCO_AI_MODELS || [];
  return models.find(model => model.id === ROUTE.q.nganh) || models[0];
}

function aiModelsPage() {
  if (typeof vp23Huy3D === 'function') vp23Huy3D();
  const models = window.UNESCO_AI_MODELS || [], model = aimCurrentModel();
  if (!model) return '<p class="note-box">Chưa tải được mô hình. Vui lòng tải lại trang.</p>';
  const number = models.indexOf(model) + 1;
  const href = id => '#/mo_hinh_ai?nganh=' + encodeURIComponent(id);
  const list = items => '<ul class="aim-list">' + items.map(item => '<li>' + esc(item) + '</li>').join('') + '</ul>';
  const section = (title, items) => '<section class="aim-section"><header class="aim-section-head"><h3>' + esc(title) + '</h3></header>' + list(items) + '</section>';
  return `<div class="aim-hub">
    <header class="aim-hero">
      <p class="aim-eyebrow">UNESCO AI · TỪ QUY TRÌNH ĐẾN ỨNG DỤNG</p>
      <h1>MÔ HÌNH HỆ THỐNG AI</h1>
      <p>Khám phá cách AI hỗ trợ từng lĩnh vực: công việc rõ ràng, dữ liệu có căn cứ và quyết định có người chịu trách nhiệm.</p>
      <div class="aim-hero-meta"><span>05 mô hình theo ngành</span><span>Sơ đồ + phân tích từng bước</span><span>AI hỗ trợ · Con người phê duyệt</span></div>
    </header>
    <nav class="aim-tabs" aria-label="Chọn mô hình theo ngành">${models.map((item, i) => `<a class="aim-tab" href="${href(item.id)}" ${item.id === model.id ? 'aria-current="page"' : ''}><span class="aim-tab-number">${String(i + 1).padStart(2, '0')}</span><span>${esc(item.shortTitle)}</span></a>`).join('')}</nav>
    <article class="aim-model" data-model-id="${esc(model.id)}" aria-labelledby="aimModelTitle">
      <header class="aim-model-head"><span class="aim-number">${String(number).padStart(2, '0')}</span><div><p class="aim-eyebrow">${esc(model.eyebrow)}</p><h2 id="aimModelTitle" tabindex="-1">${esc(model.title)}</h2><p>${esc(model.intro)}</p></div></header>
      <div class="aim-tools"><button type="button" class="btn" data-aim-zoom>${ic('eye')} Phóng to sơ đồ</button><a class="btn" href="${esc(model.image)}" download="${esc(model.id)}.png">${ic('download')} Tải sơ đồ</a><button type="button" class="btn" data-aim-read>${ic('book')} Đọc phân tích</button></div>
      <figure class="aim-diagram"><button class="aim-image-button" type="button" data-aim-zoom aria-label="Phóng to sơ đồ ${esc(model.shortTitle)}"><img src="${esc(model.image)}" width="${model.width}" height="${model.height}" alt="${esc(model.alt)}" decoding="async" fetchpriority="high"></button><figcaption>${esc(model.caption)} Chạm vào ảnh để phóng to; phần phân tích bên dưới diễn giải từng bước.</figcaption></figure>
      <section class="aim-section aim-fit"><header class="aim-section-head"><h3>Phù hợp với doanh nghiệp nào?</h3></header>${list(model.fit)}</section>
      <section class="aim-section" id="aimAnalysis" aria-labelledby="aimAnalysisTitle"><header class="aim-section-head"><div><p class="aim-eyebrow">HIỂU QUY TRÌNH · BIẾT AI LÀM GÌ</p><h3 id="aimAnalysisTitle" tabindex="-1">Phân tích chi tiết quy trình</h3><p>Mỗi bước có công việc, phần AI hỗ trợ, đầu ra và người chịu trách nhiệm.</p></div><div class="aim-section-tools"><button type="button" class="btn" data-aim-expand aria-expanded="false">Mở tất cả ${model.stages.length} bước</button></div></header>
        <div class="aim-steps">${model.stages.map((step, i) => `<details class="aim-step" ${i === 0 ? 'open' : ''}><summary><span class="aim-step-no">${String(i + 1).padStart(2, '0')}</span><b>${esc(step.title.replace(/^\d+[.\s]+/, ''))}</b><span class="aim-step-owner">${esc(step.owner)}</span></summary><div class="aim-step-body"><dl><dt>Công việc cần làm</dt><dd>${esc(step.work)}</dd><dt class="aim-step-ai">AI hỗ trợ</dt><dd class="aim-step-ai">${esc(step.ai)}</dd><dt>Kết quả đầu ra</dt><dd>${esc(step.output)}</dd><dt>Người phụ trách</dt><dd>${esc(step.owner)}</dd></dl></div></details>`).join('')}</div>
      </section>
      <div class="aim-columns">${section('Điểm kiểm soát và phê duyệt', model.controls)}${section('Dữ liệu cần chuẩn bị', model.data)}</div>
      <section class="aim-section aim-scenario"><header class="aim-section-head"><p class="aim-eyebrow">TÌNH HUỐNG ỨNG DỤNG</p><h3>${esc(model.scenario.title)}</h3></header><div class="aim-scenario-grid"><div><b>Tình huống phát sinh</b><p>${esc(model.scenario.before)}</p></div><div><b>AI hỗ trợ như thế nào?</b><p>${esc(model.scenario.withAI)}</p></div><div><b>Con người quyết định</b><p>${esc(model.scenario.decision)}</p></div></div></section>
      <div class="aim-columns">${section('Chỉ số cần theo dõi', model.metrics)}<section class="aim-section"><header class="aim-section-head"><h3>Lộ trình áp dụng</h3></header><ol class="aim-rollout">${model.rollout.map(item => '<li>' + esc(item) + '</li>').join('')}</ol></section></div>
      <p class="aim-principle">Mô hình định hướng áp dụng. Phạm vi AI phụ thuộc dữ liệu, kết nối và quy tắc được doanh nghiệp xác nhận. AI đề xuất; nhân viên kiểm tra; người có thẩm quyền phê duyệt.</p>
      ${model.id === 'dich-vu-ke-toan' ? `<details class="aim-legacy"><summary>Xem quy trình điều phối và đội ngũ AI trên website</summary><div class="aim-legacy-body"><p>Đang tải quy trình…</p></div></details><div class="aim-tools"><a class="btn" href="#/doi_ngu">${ic('users')} Xem Đội ngũ AI</a></div>` : ''}
      <nav class="aim-next" aria-label="Mô hình tiếp theo">${number > 1 ? `<a href="${href(models[number - 2].id)}">← ${esc(models[number - 2].shortTitle)}</a>` : '<span></span>'}${number < models.length ? `<a href="${href(models[number].id)}">${esc(models[number].shortTitle)} →</a>` : `<a href="${href(models[0].id)}">Về mô hình Dịch vụ kế toán →</a>`}</nav>
    </article>
    <dialog class="aim-dialog" id="aimImageDialog" aria-labelledby="aimImageTitle"><div class="aim-dialog-bar"><h2 id="aimImageTitle">${esc(model.shortTitle)} · Sơ đồ</h2><div class="aim-tools"><button type="button" class="btn" data-aim-scale="-" aria-label="Thu nhỏ sơ đồ">−</button><span id="aimZoomLevel" aria-live="polite">100%</span><button type="button" class="btn" data-aim-scale="+" aria-label="Phóng lớn sơ đồ">+</button><button type="button" class="btn" data-aim-scale="fit">Vừa màn hình</button><button type="button" class="btn" data-aim-close aria-label="Đóng sơ đồ">Đóng ×</button></div></div><div class="aim-zoom-viewport" tabindex="0" aria-label="Sơ đồ phóng to, cuộn để xem toàn bộ"><img src="${esc(model.image)}" width="${model.width}" height="${model.height}" alt="${esc(model.alt)}" loading="lazy"></div></dialog>
  </div>`;
}

function aiModelsAfterRender() {
  const hub = document.querySelector('.aim-hub'), model = aimCurrentModel();
  if (!hub || !model) return;
  document.title = model.shortTitle + ' · Mô hình hệ thống AI · UNESCO';
  const tabs = hub.querySelector('.aim-tabs'), selected = tabs.querySelector('[aria-current]');
  if (selected) tabs.scrollLeft = Math.max(0, selected.offsetLeft - tabs.offsetLeft - 16);
  if (aimNavigation === 'tab' && selected) selected.focus({preventScroll:true});
  if (aimNavigation === 'next') { hub.querySelector('#aimModelTitle').focus({preventScroll:true}); hub.scrollIntoView({block:'start'}); }
  aimNavigation = '';
  hub.querySelectorAll('.aim-tab').forEach(link => link.addEventListener('click', () => { aimNavigation = 'tab'; }));
  hub.querySelectorAll('.aim-next a').forEach(link => link.addEventListener('click', () => { aimNavigation = 'next'; }));
  const steps = [...hub.querySelectorAll('.aim-step')], expand = hub.querySelector('[data-aim-expand]');
  const syncExpand = () => { const all = steps.every(step => step.open); expand.textContent = all ? 'Thu gọn tất cả' : 'Mở tất cả ' + steps.length + ' bước'; expand.setAttribute('aria-expanded', String(all)); };
  expand.onclick = () => { const open = !steps.every(step => step.open); steps.forEach(step => { step.open = open; }); syncExpand(); };
  steps.forEach(step => step.addEventListener('toggle', syncExpand));
  hub.querySelector('[data-aim-read]').onclick = () => { const title = hub.querySelector('#aimAnalysisTitle'); title.focus({preventScroll:true}); title.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); };
  const dialog = hub.querySelector('#aimImageDialog'), image = dialog.querySelector('img'), viewport = dialog.querySelector('.aim-zoom-viewport');
  let zoom = 1;
  const scale = value => { zoom = Math.max(1, Math.min(4, value)); image.style.width = (zoom * 100) + '%'; dialog.querySelector('#aimZoomLevel').textContent = Math.round(zoom * 100) + '%'; if (zoom === 1) { viewport.scrollTop = 0; viewport.scrollLeft = 0; } };
  hub.querySelectorAll('[data-aim-zoom]').forEach(button => button.onclick = () => { scale(1); dialog.showModal(); });
  dialog.querySelector('[data-aim-close]').onclick = () => dialog.close();
  dialog.querySelectorAll('[data-aim-scale]').forEach(button => button.onclick = () => { const action = button.dataset.aimScale; scale(action === 'fit' ? 1 : zoom + (action === '+' ? 0.5 : -0.5)); });
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  const legacy = hub.querySelector('.aim-legacy');
  if (legacy) {
    let loaded = false, loading = false;
    const loadLegacy = async () => {
      if (loaded || loading || !legacy.open) return;
      loading = true;
      const body = legacy.querySelector('.aim-legacy-body');
      try {
        const html = await vp23DoiNgu({moHinh:true, embedded:true});
        if (!document.contains(legacy)) return;
        body.innerHTML = html;
        vp23SauVe('mo_hinh_ai');
        loaded = true;
      } catch (error) {
        if (document.contains(legacy)) { body.innerHTML = '<p>Chưa tải được quy trình. Các sơ đồ và phân tích phía trên vẫn xem được.</p><button type="button" class="btn">Thử lại</button>'; body.querySelector('button').onclick = loadLegacy; }
      } finally { loading = false; }
    };
    legacy.addEventListener('toggle', loadLegacy);
  }
}

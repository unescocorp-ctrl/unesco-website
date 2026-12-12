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
  const heroIcon = body => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  const industryIcons = [
    heroIcon('<rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="M8 5h8v4H8zM8 13h1m3 0h1m3 0h0M8 17h1m3 0h1m3 0v2M8 20h1m3 0h1"/>'),
    heroIcon('<path d="M5 7h14l1 14H4L5 7Z"/><path d="M8 8V5a4 4 0 0 1 8 0v3"/>'),
    heroIcon('<path d="m3 14 4-2 4 2v6l-4 2-4-2v-6Zm10 0 4-2 4 2v6l-4 2-4-2v-6ZM8 4l4-2 4 2v6l-4 2-4-2V4Z"/><path d="m3 14 4 2 4-2m-4 2v6m6-8 4 2 4-2m-4 2v6M8 4l4 2 4-2m-4 2v6"/>'),
    heroIcon('<path d="M4 21V3h3v18M2 5h19M5 2l14 3M18 5v5m-2 0h4M11 21V12h5v9m2 0v-6h4v6M2 21h21M13 15h1m-1 3h1m6 0h0"/>'),
    heroIcon('<path d="M2 21V11l6 3V9l6 4V6h5l2 15H2Z"/><path d="M14 6V3h4v3M5 17h2m3 0h2m4 0h2M17 1h4"/>'),
    heroIcon('<path d="M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6l-9-4Z"/><path d="m8 12 3 3 5-6"/>'),
    heroIcon('<path d="M3 21h18M5 21V3h10v18M15 9h4v12M8 7h1m2 0h1M8 11h1m2 0h1M8 15h1m2 0h1M9 21v-3h3v3"/>'),
    heroIcon('<path d="M3 21V5h18v16M1 21h22M7 5V2h10v3M7 9h2m6 0h2M7 13h2m6 0h2M9 21v-4h6v4"/>')
  ];
  return `<div class="aim-hub">
    <header class="aim-hero">
      <div class="aim-hero-copy">
        <p class="aim-eyebrow">UNESCO AI · TỪ QUY TRÌNH ĐẾN ỨNG DỤNG</p>
        <h1>MÔ HÌNH HỆ THỐNG AI</h1>
        <p>Khám phá cách AI hỗ trợ từng lĩnh vực: công việc rõ ràng, dữ liệu có căn cứ và quyết định có người chịu trách nhiệm.</p>
        <div class="aim-hero-meta"><span>${heroIcon('<path d="m12 2 10 5-10 5L2 7l10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5"/>')}${String(models.length).padStart(2, '0')} mô hình theo ngành</span><span>${heroIcon('<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4m-7 4v-4h14v4"/>')}Sơ đồ + phân tích từng bước</span><span>${heroIcon('<circle cx="9" cy="7" r="4"/><path d="M2 22v-3a7 7 0 0 1 14 0v3H2ZM17 3a4 4 0 0 1 0 8m1 4a6 6 0 0 1 4 6"/>')}AI hỗ trợ · Con người phê duyệt</span></div>
      </div>
      <div class="aim-hero-art" aria-hidden="true"><img src="giao_dien/assets/industry-ai-metallic.webp?v=20261210-1" width="680" height="473" alt="" decoding="async" fetchpriority="low"></div>
    </header>
    <nav class="aim-tabs" data-model-count="${models.length}" aria-label="Chọn mô hình theo ngành">${models.map((item, i) => `<a class="aim-tab" href="${href(item.id)}" ${item.id === model.id ? 'aria-current="page"' : ''}><span class="aim-tab-number">${String(i + 1).padStart(2, '0')}</span><span class="aim-tab-icon" aria-hidden="true">${industryIcons[i] || ''}</span><span class="aim-tab-label">${esc(item.shortTitle)}</span></a>`).join('')}</nav>
    <article class="aim-model" data-model-id="${esc(model.id)}" aria-labelledby="aimModelTitle">
      <header class="aim-model-head"><span class="aim-number">${String(number).padStart(2, '0')}</span><div><p class="aim-eyebrow">${esc(model.eyebrow)}</p><h2 id="aimModelTitle" tabindex="-1">${esc(model.title)}</h2><p>${esc(model.intro)}</p></div></header>
      <div class="aim-tools">${model.demo ? `<a class="btn" href="${esc(model.demo.product)}">${ic('shield')} Giới thiệu sản phẩm</a>` : model.image && model.id !== 'dich-vu-ke-toan' ? `<a class="btn" href="${esc(model.image)}" download="${esc(model.id)}.png">${ic('download')} Tải ảnh tham khảo</a>` : model.id === 'dich-vu-ke-toan' ? `<a class="btn" href="#/doi_ngu">${ic('users')} Xem Đội ngũ AI</a>` : ''}<button type="button" class="btn" data-aim-read>${ic('book')} Đọc phân tích</button></div>
      ${model.demo ? `<section class="aim-security-demo" aria-labelledby="aimDemoTitle"><div class="aim-security-copy"><p class="aim-eyebrow">TRẢI NGHIỆM PHẦN MỀM</p><h3 id="aimDemoTitle">UNESCO Security</h3><p>Khám phá trung tâm điều hành, nhân sự, lịch trực, theo dõi ca và báo cáo ngay trên web.</p><div class="aim-demo-actions"><a class="aim-demo-primary" href="${esc(model.demo.href)}">Mở demo UNESCO Security <span aria-hidden="true">↗</span></a><a class="aim-demo-secondary" href="${esc(model.demo.duty)}">Xem màn hình ca trực →</a></div><p class="aim-demo-note">Không cần đăng nhập · Dữ liệu minh họa · Không theo dõi nhân viên thật</p></div><dl class="aim-demo-stats" aria-label="Số liệu minh họa trong demo"><div><dt>Ca cần bố trí</dt><dd>26</dd></div><div><dt>Ca đã bố trí</dt><dd>24<span>/26</span></dd></div><div><dt>Ca đã xác minh</dt><dd>19<span>/26</span></dd></div></dl></section>` : ''}
      ${model.id === 'unesco-hotel-restaurant-ai' ? `<section class="aim-security-demo" aria-labelledby="hotelDemoTitle">
        <div class="aim-security-copy">
          <p class="aim-eyebrow">BẢN THỬ <span data-uhr-version>1.2.0</span> · DỮ LIỆU MẪU</p>
          <h3 id="hotelDemoTitle">Từ bàn B06 đến lúc trả phòng</h3>
          <p>Thu 200.000 đ tại bàn, ghi 400.000 đ còn lại vào phòng 301 rồi chuyển khách sang phòng 502. Khi trả phòng, trừ 500.000 đ tiền cọc và thu thêm 1.900.000 đ. Đối chiếu ba khoản thu với tổng 2.600.000 đ.</p>
          <div class="aim-demo-actions">
            <a class="aim-demo-primary" href="../unesco-hotel-ai/demo/">Mở bản demo <span aria-hidden="true">↗</span></a>
            <a class="aim-demo-secondary" href="../unesco-hotel-ai/">Xem sản phẩm →</a>
            <a class="aim-demo-secondary" href="../unesco-hotel-ai/huong-dan.pdf">Hướng dẫn PDF</a>
          </div>
          <p class="aim-demo-note">Không cần đăng nhập · Trợ lý theo quy tắc · Chỉ dùng dữ liệu mẫu</p>
        </div>
        <dl class="aim-demo-stats" aria-label="Dữ liệu mẫu Nhà hàng – Khách sạn">
          <div><dt>Phòng</dt><dd>40</dd></div>
          <div><dt>Bàn</dt><dd>20</dd></div>
          <div><dt>Vai trò</dt><dd>6</dd></div>
        </dl>
      </section>` : ''}
      ${model.id === 'dich-vu-ke-toan' ? '<div class="aim-accounting" aria-busy="true"><p class="note-box" role="status">Đang tải quy trình điều phối và kiểm soát chất lượng…</p></div>' : renderIndustryFlow(model)}
      ${model.id === 'unesco-property-ai' ? `<section class="aim-security-demo" aria-labelledby="propertyDemoTitle">
        <div class="aim-security-copy"><p class="aim-eyebrow">TRẢI NGHIỆM PHẦN MỀM</p><h3 id="propertyDemoTitle">UNESCO PROPERTY AI</h3>
          <p>Thử quản lý căn hộ, nhà trọ và homestay trong một ca. Xếp phòng, nhận khách, đối chiếu tiền cọc, thu tiền và giao việc dọn phòng.</p>
          <div class="aim-demo-actions"><a class="aim-demo-primary" href="../san-pham/unesco-property-ai/demo/">Mở bản demo <span aria-hidden="true">↗</span></a><a class="aim-demo-secondary" href="../san-pham/unesco-property-ai/">Khám phá 23 phân hệ →</a></div>
          <p class="aim-demo-note">Bản đang phát triển · Trợ lý AI theo kịch bản · Chỉ nhập dữ liệu mẫu</p>
        </div>
        <dl class="aim-demo-stats" aria-label="Dữ liệu mẫu PROPERTY AI"><div><dt>Cơ sở</dt><dd>3</dd></div><div><dt>Phòng</dt><dd>150</dd></div><div><dt>Phân hệ</dt><dd>23</dd></div></dl>
      </section>` : ''}
      <section class="aim-section aim-fit"><header class="aim-section-head"><h3>Phù hợp với doanh nghiệp nào?</h3></header>${list(model.fit)}</section>
      <section class="aim-section" id="aimAnalysis" aria-labelledby="aimAnalysisTitle"><header class="aim-section-head"><div><p class="aim-eyebrow">HIỂU QUY TRÌNH · BIẾT AI LÀM GÌ</p><h3 id="aimAnalysisTitle" tabindex="-1">Phân tích chi tiết quy trình</h3><p>Mỗi bước có công việc, phần AI hỗ trợ, đầu ra và người chịu trách nhiệm.</p></div><div class="aim-section-tools"><button type="button" class="btn" data-aim-expand aria-expanded="false">Mở tất cả ${model.stages.length} bước</button></div></header>
        <div class="aim-steps">${model.stages.map((step, i) => `<details class="aim-step" ${i === 0 ? 'open' : ''}><summary><span class="aim-step-no">${model.id === 'dich-vu-ke-toan' ? ['1','2A','2B','3','4','5','6','7'][i] : String(i + 1).padStart(2, '0')}</span><b>${esc(step.title.replace(/^\d+[A-Z]?[.\s]+/, ''))}</b><span class="aim-step-owner">${esc(step.owner)}</span></summary><div class="aim-step-body"><dl><dt>Công việc cần làm</dt><dd>${esc(step.work)}</dd><dt class="aim-step-ai">AI hỗ trợ</dt><dd class="aim-step-ai">${esc(step.ai)}</dd><dt>Kết quả đầu ra</dt><dd>${esc(step.output)}</dd><dt>Người phụ trách</dt><dd>${esc(step.owner)}</dd></dl></div></details>`).join('')}</div>
      </section>
      <div class="aim-columns">${section('Điểm kiểm soát và phê duyệt', model.controls)}${section('Dữ liệu cần chuẩn bị', model.data)}</div>
      <section class="aim-section aim-scenario"><header class="aim-section-head"><p class="aim-eyebrow">TÌNH HUỐNG ỨNG DỤNG</p><h3>${esc(model.scenario.title)}</h3></header><div class="aim-scenario-grid"><div><b>Tình huống phát sinh</b><p>${esc(model.scenario.before)}</p></div><div><b>AI hỗ trợ như thế nào?</b><p>${esc(model.scenario.withAI)}</p></div><div><b>Con người quyết định</b><p>${esc(model.scenario.decision)}</p></div></div></section>
      <div class="aim-columns">${section('Chỉ số cần theo dõi', model.metrics)}<section class="aim-section"><header class="aim-section-head"><h3>Lộ trình áp dụng</h3></header><ol class="aim-rollout">${model.rollout.map(item => '<li>' + esc(item) + '</li>').join('')}</ol></section></div>
      <p class="aim-principle">Mô hình định hướng áp dụng. Phạm vi AI phụ thuộc dữ liệu, kết nối và quy tắc được doanh nghiệp xác nhận. AI đề xuất; nhân viên kiểm tra; người có thẩm quyền phê duyệt.</p>
      <nav class="aim-next" aria-label="Mô hình tiếp theo">${number > 1 ? `<a href="${href(models[number - 2].id)}">← ${esc(models[number - 2].shortTitle)}</a>` : '<span></span>'}${number < models.length ? `<a href="${href(models[number].id)}">${esc(models[number].shortTitle)} →</a>` : `<a href="${href(models[0].id)}">Về mô hình Dịch vụ kế toán →</a>`}</nav>
    </article>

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
  if (model.id !== 'dich-vu-ke-toan') {
    bindIndustryFlow(hub);
    return;
  }
  const target = hub.querySelector('.aim-accounting');
  const loadAccounting = async () => {
    target.setAttribute('aria-busy', 'true');
    try {
      const html = await vp23DoiNgu({moHinh:true, embedded:true, soDoOnly:true});
      if (!target.isConnected) return;
      target.innerHTML = html;
      vp23SauVe('mo_hinh_ai');
    } catch (error) {
      if (!target.isConnected) return;
      target.innerHTML = '<p class="note-box">Chưa tải được quy trình. Vui lòng thử lại.</p><button type="button" class="btn">Thử lại</button>';
      target.querySelector('button').onclick = loadAccounting;
    } finally {
      target.setAttribute('aria-busy', 'false');
    }
  };
  loadAccounting();
}

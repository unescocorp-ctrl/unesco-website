/* UNESCO industry models: explanatory content for the public website only. */
'use strict';
let aimNavigation = '';

function aimCurrentModel() {
  const models = window.UNESCO_AI_MODELS || [];
  return models.find(model => model.id === ROUTE.q.nganh) || models[0];
}

// One entry point per industry. Only link to demos and guides published on this site.
function aimLauncher(model) {
  const samples = {
    'cung-ung-ban-le': {
      title: 'Điều hàng giữa hai cửa hàng', label: 'Số hộp có thể chuyển từ cửa hàng B',
      text: 'Cửa hàng A cần 60 hộp, đang có 18 hộp và sắp nhận thêm 12 hộp. Cửa hàng B có thể chuyển tối đa 40 hộp.',
      need: 30, max: 40, start: 20, unit: 'hộp', source: 'Điều chuyển',
      check: 'Kiểm tra hàng đang đi đường và xác nhận bàn giao tại cả hai cửa hàng.'
    },
    'xay-dung': {
      title: 'Cấp gạch cho công trình', label: 'Số thùng nhà cung cấp giao đúng hạn',
      text: 'Đội thi công cần 120 thùng gạch vào sáng mai. Kho công trình còn 45 thùng. Nhà cung cấp báo có thể giao trễ một phần.',
      need: 75, max: 75, start: 50, unit: 'thùng', source: 'Nhận đúng hạn',
      check: 'Xác nhận lịch giao với nhà cung cấp trước khi mua bù hoặc đổi lịch thi công.'
    },
    'san-xuat': {
      title: 'Cân đối gỗ cho đơn bàn', label: 'Số tấm gỗ tận dụng đạt yêu cầu',
      text: 'Một đơn gồm 40 bàn, mỗi bàn cần 2 tấm gỗ. Kho có 50 tấm mới và 35 tấm tận dụng chờ kiểm tra quy cách.',
      need: 30, max: 35, start: 15, unit: 'tấm', source: 'Dùng lại',
      check: 'Kỹ thuật xác nhận chất lượng và kích thước trước khi quản lý duyệt lượng mua.'
    }
  };
  const sample = samples[model.id];
  const entries = {
    'dich-vu-ke-toan': { href: '#/doi_ngu', product: '/san-pham/erp-unesco/', note: 'Đội ngũ AI · Quy trình dịch vụ kế toán mẫu' },
    'thuong-mai': { href: '/salescrm/demo/index.html', product: '/san-pham/salescrm/', note: 'SalesCRM AI · Mô phỏng quy trình bán hàng' },
    'cung-ung-ban-le': { product: '/san-pham/unesco-sale/' },
    'xay-dung': { solution: '/giai-phap/xay-dung/' },
    'san-xuat': { solution: '/giai-phap/san-xuat/' },
    'dich-vu-bao-ve': { pdf: '/san-pham/unesco-security/tai-lieu/huong-dan-su-dung.pdf', note: 'Dữ liệu minh họa · Không theo dõi nhân viên thật' },
    'unesco-property-ai': { href: '../san-pham/unesco-property-ai/demo/', product: '../san-pham/unesco-property-ai/', modules: '../san-pham/unesco-property-ai/#phan-he', note: 'Trợ lý AI theo kịch bản · Chỉ nhập dữ liệu mẫu' },
    'unesco-hotel-restaurant-ai': { href: '../unesco-hotel-ai/demo/', product: '../unesco-hotel-ai/', pdf: '../unesco-hotel-ai/huong-dan.pdf', note: 'Không cần đăng nhập · Trợ lý theo quy tắc · Chỉ dùng dữ liệu mẫu' }
  };
  const entry = { ...entries[model.id], ...model.demo };
  if (!entry.href && !sample) return '';
  const demo = entry.href ? '<a class="aim-demo-primary" href="' + esc(entry.href) + '">Mở bản demo <span aria-hidden="true">↗</span></a>' :
    '<button class="aim-demo-primary" type="button" data-aim-sample aria-haspopup="dialog">Mở bản demo <span aria-hidden="true">↗</span></button>';
  const link = (url, text) => url ? '<a class="aim-demo-secondary" href="' + esc(url) + '">' + text + '</a>' : '';
  const links = link(entry.product, 'Xem sản phẩm →') + link(entry.solution, 'Xem giải pháp →') +
    link(entry.pdf, 'Hướng dẫn PDF') + link(entry.modules, '23 phân hệ') +
    (model.image && model.id !== 'dich-vu-ke-toan' ? '<a class="aim-demo-secondary" href="' + esc(model.image) + '" download="' + esc(model.id) + '.png">Tải sơ đồ</a>' : '');
  const note = entry.note || 'Mô phỏng tương tác · Chỉ dùng dữ liệu mẫu';
  return '<aside class="aim-launch" aria-label="Dùng thử ' + esc(model.shortTitle) + '">' +
    '<div class="aim-demo-actions">' + demo + '<div class="aim-links">' + links + '</div></div>' +
    '<small class="aim-demo-note">' + esc(note) + '</small>' +
    (sample && !entry.href ? aimSampleDialog(sample) : '') + '</aside>';
}

function aimSampleDialog(s) {
  return `<dialog class="aim-sample" aria-labelledby="aimSampleTitle">
    <form method="dialog">
      <div class="aim-sample-top"><strong>MÔ PHỎNG · DỮ LIỆU MẪU</strong><button type="submit" aria-label="Đóng bản demo" autofocus>×</button></div>
      <h3 id="aimSampleTitle">${esc(s.title)}</h3><p>${esc(s.text)}</p>
      <label for="aimQty">${esc(s.label)}</label>
      <div class="aim-sample-input"><input type="range" id="aimQty" min="0" max="${s.max}" value="${s.start}" data-need="${s.need}" data-unit="${esc(s.unit)}"><output for="aimQty"></output></div>
      <dl><div><dt>${esc(s.source)}</dt><dd></dd></div><div><dt>Còn thiếu</dt><dd></dd></div></dl>
      <div role="status"></div><p>${esc(s.check)}</p>
      <footer><button type="button" data-aim-reset>Đặt lại</button><button type="submit">Đóng</button></footer>
    </form>
  </dialog>`;
}

function bindAimSample(hub) {
  const open = hub.querySelector('[data-aim-sample]');
  if (!open) return;
  const dialog = hub.querySelector('.aim-sample'), input = dialog.querySelector('input');
  const need = Number(input.dataset.need), unit = ' ' + input.dataset.unit;
  const [used, missing] = dialog.querySelectorAll('dd');
  const sync = () => {
    const n = input.valueAsNumber;
    dialog.querySelector('output').value = n + unit;
    used.textContent = Math.min(n, need) + unit;
    missing.textContent = Math.max(0, need - n) + unit;
    dialog.querySelector('[role="status"]').textContent = n < need ? 'Cần bổ sung ' + (need - n) + unit + ' để đủ số lượng.' :
      n === need ? 'Vừa đủ số lượng theo kế hoạch.' : 'Đã đủ số lượng. Giữ lại ' + (n - need) + unit + ' chưa cần dùng.';
  };
  const reset = () => { input.value = input.defaultValue; sync(); };
  open.onclick = () => { reset(); dialog.showModal(); };
  input.oninput = sync;
  dialog.querySelector('[data-aim-reset]').onclick = reset;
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
      <header class="aim-model-head"><span class="aim-number">${String(number).padStart(2, '0')}</span><div><p class="aim-eyebrow">${esc(model.eyebrow)}</p><h2 id="aimModelTitle" tabindex="-1">${esc(model.title)}</h2><p>${esc(model.intro)}</p></div>
        ${aimLauncher(model)}
      </header>
      <div class="aim-tools">${model.demo?.duty ? `<a class="btn" href="${esc(model.demo.duty)}">${ic('shield')} Xem màn hình ca trực →</a>` : ''}<button type="button" class="btn" data-aim-read>${ic('book')} Đọc phân tích</button></div>
      ${model.id === 'dich-vu-bao-ve' ? `<section class="aim-security-demo" aria-labelledby="aimDemoTitle"><div class="aim-security-copy"><p class="aim-eyebrow">TRẢI NGHIỆM PHẦN MỀM</p><h3 id="aimDemoTitle">UNESCO Security</h3><p>Khám phá trung tâm điều hành, nhân sự, lịch trực, theo dõi ca và báo cáo ngay trên web.</p></div><dl class="aim-demo-stats" aria-label="Số liệu minh họa trong demo"><div><dt>Ca cần bố trí</dt><dd>26</dd></div><div><dt>Ca đã bố trí</dt><dd>24<span>/26</span></dd></div><div><dt>Ca đã xác minh</dt><dd>19<span>/26</span></dd></div></dl></section>` : ''}
      ${model.id === 'unesco-hotel-restaurant-ai' ? `<section class="aim-security-demo" aria-labelledby="hotelDemoTitle">
        <div class="aim-security-copy">
          <p class="aim-eyebrow">BẢN THỬ <span data-uhr-version>1.2.0</span> · DỮ LIỆU MẪU</p>
          <h3 id="hotelDemoTitle">Từ bàn B06 đến lúc trả phòng</h3>
          <p>Thu 200.000 đ tại bàn, ghi 400.000 đ còn lại vào phòng 301 rồi chuyển khách sang phòng 502. Khi trả phòng, trừ 500.000 đ tiền cọc và thu thêm 1.900.000 đ. Đối chiếu ba khoản thu với tổng 2.600.000 đ.</p>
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
  bindAimSample(hub);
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

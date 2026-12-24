/* UNESCO industry models: explanatory content for the public website only. */
'use strict';
let aimNavigation = '';

// Keep the existing industry IDs, order, process diagrams and deep links intact.
const aimSale = {id:'unesco-sale', shortTitle:'Quản lý bán hàng'};
function aimEntries() {
  const source = window.UNESCO_AI_MODELS || [];
  return source.some(item => item.id === aimSale.id) ? source : [...source, aimSale];
}

function aimCurrentModel() {
  const models = aimEntries();
  return models.find(model => model.id === ROUTE.q.nganh) || models[0];
}

// One entry point per industry. Only link to demos and guides published on this site.
function aimLauncher(model) {
  const sample = ['cung-ung-ban-le','xay-dung','san-xuat'].includes(model.id);
  const entries = {
    'dich-vu-ke-toan': { href: '#/doi_ngu', product: '/san-pham/erp-unesco/', note: 'Đội ngũ AI · Quy trình dịch vụ kế toán mẫu' },
    'thuong-mai': { href: '/salescrm/demo/index.html', product: '/san-pham/salescrm/', note: 'SalesCRM AI · Mô phỏng quy trình bán hàng' },
    'cung-ung-ban-le': { href: '#/mo_hinh_ai?nganh=unesco-sale', product: '/san-pham/unesco-sale/' },
    'xay-dung': { href: '../san-pham/unesco-construction-demo.html', cta: 'Mở demo 20 phân hệ', product: '../san-pham/unesco-construction-ai/', solution: '/giai-phap/xay-dung/', pdf: '../san-pham/unesco-construction-huong-dan.pdf', note: 'UNESCO Construction AI · Mô phỏng bằng dữ liệu mẫu' },
    'san-xuat': { cta: 'Mở demo UNESCO SẢN XUẤT AI', href: '../san-pham/unesco-san-xuat-ai/demo/', product: '../san-pham/unesco-san-xuat-ai/', solution: '/giai-phap/san-xuat/', note: 'Dữ liệu mẫu lưu trên trình duyệt · Trợ lý theo quy tắc' },
    'dich-vu-bao-ve': { pdf: '/san-pham/unesco-security/tai-lieu/huong-dan-su-dung.pdf', note: 'Dữ liệu minh họa · Không theo dõi nhân viên thật' },
    'unesco-property-ai': { href: '../san-pham/unesco-property-ai/demo/', cta: 'Mở demo UNESCO PROPERTY AI', product: '../san-pham/unesco-property-ai/', modules: '../san-pham/unesco-property-ai/#phan-he', note: 'Demo trực tiếp trên web · Trợ lý AI theo kịch bản · Chỉ nhập dữ liệu mẫu' },
    'unesco-hotel-restaurant-ai': { href: '../unesco-hotel-ai/demo/', product: '../unesco-hotel-ai/', pdf: '../unesco-hotel-ai/huong-dan.pdf', modules: '../unesco-hotel-ai/#phan-he', modulesLabel: '13 phân hệ', cta: 'Mở demo UNESCO HOTEL & RESTAURANT AI', note: 'Demo trực tiếp trên web · Dữ liệu mẫu · Trợ lý AI theo quy tắc' }
  };
  const entry = { ...entries[model.id], ...model.demo };
  if (!entry.href && !sample) return '';
  const demo = entry.href ? '<a class="aim-demo-primary" href="' + esc(entry.href) + '">' + esc(entry.cta || 'Mở bản demo') + ' <span aria-hidden="true">↗</span></a>' :
    '<button class="aim-demo-primary" type="button" data-aim-sample aria-haspopup="dialog">Mở bản demo <span aria-hidden="true">↗</span></button>';
  const link = (url, text) => url ? '<a class="aim-demo-secondary" href="' + esc(url) + '">' + text + '</a>' : '';
  const trial = model.id === 'san-xuat' ? '<button class="aim-demo-secondary" type="button" data-aim-sample aria-haspopup="dialog">Thử cân đối gỗ</button>' : model.id === 'xay-dung' ? '<button class="aim-demo-secondary" type="button" data-aim-sample aria-haspopup="dialog">Thử mua vật tư</button>' : model.id === 'cung-ung-ban-le' ?
    '<button class="aim-demo-secondary sale-retail" type="button" data-aim-sample aria-haspopup="dialog">Thử điều hàng</button>' : '';
  const links = trial + link(entry.product, 'Xem sản phẩm →') + link(entry.solution, 'Xem giải pháp →') +
    link(entry.pdf, 'Hướng dẫn PDF') + link(entry.modules, esc(entry.modulesLabel || '23 phân hệ')) +
    (model.image && model.id !== 'dich-vu-ke-toan' && model.id !== 'san-xuat' ? '<a class="aim-demo-secondary" href="' + esc(model.image) + '" download="' + esc(model.id) + '.png">Tải sơ đồ</a>' : '');
  const note = entry.note || 'Mô phỏng tương tác · Chỉ dùng dữ liệu mẫu';
  return '<aside class="aim-launch" aria-label="Dùng thử ' + esc(model.shortTitle) + '">' +
    '<div class="aim-demo-actions">' + demo + '<div class="aim-links">' + links + '</div></div>' +
    '<small class="aim-demo-note">' + esc(note) + '</small>' +
    (sample && (!entry.href || trial) ? aimSampleDialog() : '') + '</aside>';
}

// One isolated, in-memory trial per industry. No requests, orders or payments leave this tab.
const aimTrials = new Map();
function aimSampleDialog() {
  return `<dialog class="aim-sample aim-trial" aria-labelledby="aimSampleTitle">
    <form novalidate>
      <div class="aim-sample-top"><strong>MÔ PHỎNG · DỮ LIỆU MẪU</strong>
        <button type="button" data-close aria-label="Đóng bản demo" autofocus>×</button>
      </div>
      <h3 id="aimSampleTitle" tabindex="-1"></h3>
      <div data-stage></div>
      <footer><button type="button" data-aim-reset>Đặt lại</button>
        <button type="submit"></button></footer>
    </form>
  </dialog>`;
}

function bindAimSample(hub) {
  const button = hub.querySelector('[data-aim-sample]');
  if (!button) return;
  const id = hub.querySelector('.aim-model').dataset.modelId;
  const dialog = hub.querySelector('.aim-trial'), find = s => dialog.querySelector(s);
  const money = n => Math.round(n).toLocaleString('vi-VN') + ' đ';
  const qty = (n, unit) => n + ' ' + unit;
  const price = (label, amount) => [label + ' (đồng)', amount, 1, 100000000];
  const sale = id === 'cung-ung-ban-le', build = id === 'xay-dung';
  const name = sale ? 'UNESCO SALE' : build ? 'UNESCO Construction AI' : 'Sản xuất';
  const steps = sale ? ['Điều hàng','Bán tại quầy','Thu tiền','Báo cáo'] :
    build ? ['Mua vật tư','Thi công','Nghiệm thu','Chi phí'] : ['Lệnh sản xuất','Vật tư','Nhập kho','Giá thành'];
  let s = aimTrials.get(id) || {step:0, log:[]};
  const heading = find('h3'), body = find('[data-stage]'), next = find('[type=submit]'), reset = find('[data-aim-reset]');
  const stage = (stats, guide, fields, action, compute) => ({stats, guide, fields, action, compute});
  // Only the confirmation handler commits the proposed snapshot.
  function retail() {
    const boxes = n => qty(n,'hộp');
    if (!s.step) return stage([['Tồn A','18 hộp'],['Đang về A','12 hộp'],['Tồn B','40 hộp']],
      'Cửa hàng A vừa nhận 12 hộp đang đi đường. Ghi nhận lô này cùng số hộp chuyển từ B để phục vụ đơn 60 hộp.',
      [['Chuyển từ B sang A (hộp)',30,0,40]], 'Xác nhận nhập kho',
      n => ({a:30+n,b:40-n, note:'Kho A có '+boxes(30+n)+', kho B còn '+boxes(40-n)+'.'}));
    const stock = [['Tồn A',boxes(s.a)],['Tồn B',boxes(s.b)]];
    if (s.step===1) return stage(stock,'Lập một đơn bán tại cửa hàng A. Giá vốn mẫu là 18.000 đ/hộp. Nếu lượng hàng chưa đủ, giảm số bán hoặc đặt lại để điều chuyển thêm.',
      [['Số hộp bán',60,1,s.a],price('Giá bán mỗi hộp',25000)],'Xác nhận bán',
      (n,p) => ({a:s.a-n,sold:n,total:n*p,paid:0,note:'Bán '+boxes(n)+' với tổng tiền '+money(n*p)+'. Kho A còn '+boxes(s.a-n)+'.'}));
    const debt = s.total-s.paid;
    if (s.step===2) return stage([['Đơn hàng',money(s.total)],['Đã thu',money(s.paid)],['Còn nợ',money(debt)]],
      'Thử thu một phần hoặc thu đủ. Mỗi lần ghi thu chỉ giảm công nợ, không trừ kho lần nữa.',
      [['Số tiền thu (đồng)',debt,1,debt]],'Xác nhận thu',
      n => ({paid:s.paid+n,step:n===debt?3:2,note:'Thu '+money(n)+'. Còn nợ '+money(debt-n)+'.'}));
    return stage([...stock,['Đã bán',boxes(s.sold)],['Doanh thu',money(s.total)],['Thực thu',money(s.paid)],['Còn nợ',money(debt)],['Giá vốn',money(s.sold*18000)],['Lãi gộp',money(s.total-s.sold*18000)]],
      'Đã thu đủ. Tổng số hộp còn ở hai cửa hàng cộng số đã bán bằng 70 hộp.');
  }
  function construction() {
    const crates = n => qty(n,'thùng');
    if (!s.step) return stage([['Dự toán','120 thùng'],['Tồn kho','45 thùng'],['Thiếu','75 thùng']],
      'Đặt mua và nhập thêm gạch cho công trình A. Kho có sẵn 45 thùng, giá vốn 120.000 đ/thùng.',
      [['Số thùng mua',75,1,200],price('Đơn giá mua',125000)],'Xác nhận mua và nhập',
      (n,p) => ({stock:45+n,price:p,bill:n*p,note:'Nhập '+crates(n)+' trị giá '+money(n*p)+'. Kho có '+crates(45+n)+'.'}));
    if (s.step===1) return stage([['Kho công trình',crates(s.stock)],['Tiền mua',money(s.bill)]],
      'Xuất gạch theo thứ tự nhập. Hạng mục cần tối đa 120 thùng. Nếu giao thiếu, có thể thi công từng phần.',
      [['Số thùng xuất thi công',120,1,Math.min(120,s.stock)]],'Xác nhận xuất',
      n => {const material=Math.min(45,n)*120000+Math.max(0,n-45)*s.price;
        return {stock:s.stock-n,issued:n,material,note:'Xuất '+crates(n)+' cho công trình A. Chi phí vật tư '+money(material)+'.'};});
    if (s.step===2) return stage([['Đã xuất',crates(s.issued)],['Vật tư',money(s.material)]],
      'Một thùng lát được 2 m². Chỉ nghiệm thu phần đã hoàn thành. Đơn giá nhân công mẫu là 45.000 đ/m².',
      [['Diện tích nghiệm thu (m²)',s.issued*2,1,s.issued*2]],'Xác nhận nghiệm thu',
      n => ({area:n,labor:n*45000,note:'Nghiệm thu '+n+' m², ghi nhận nhân công '+money(n*45000)+'.'}));
    return stage([['Nghiệm thu',s.area+' / 240 m²'],['Còn lại',240-s.area+' m²'],['Tồn kho',crates(s.stock)],['Đã xuất',crates(s.issued)],['Vật tư đã xuất',money(s.material)],['Nhân công',money(s.labor)],['Chi phí lũy kế',money(s.material+s.labor)]],
      'Tổng chi phí gồm toàn bộ vật tư đã xuất và nhân công đã nghiệm thu. Tiền mua vật tư không cộng lần hai.');
  }
  function production() {
    const sheets = n => qty(n,'tấm');
    if (!s.step) return stage([['Gỗ mới','50 tấm'],['Gỗ chờ kiểm','35 tấm']],
      'Lập lệnh sản xuất bàn gỗ. Mỗi bàn cần 2 tấm gỗ và 80.000 đ nhân công.',
      [['Số bàn cần sản xuất',40,1,100]],'Xác nhận lệnh',
      n => ({order:n,need:n*2,note:'Lệnh sản xuất '+n+' bàn cần '+sheets(n*2)+' gỗ.'}));
    if (s.step===1) return stage([['Theo lệnh',sheets(s.need)],['Tồn mới','50 tấm'],['Chờ kiểm','35 tấm']],
      'Ưu tiên gỗ tận dụng đạt chuẩn, giá vốn 35.000 đ/tấm. Gỗ mới có giá 120.000 đ/tấm. Hệ thống chỉ mua bù đúng phần thiếu.',
      [['Số tấm tận dụng đạt chuẩn',15,0,35]],'Xác nhận mua bù và xuất',
      n => {const reused=Math.min(n,s.need), fresh=s.need-reused, buy=Math.max(0,fresh-50), material=reused*35000+fresh*120000;
        return {buy,reused,material,left:50+buy-fresh+n-reused,note:'Tận dụng '+sheets(reused)+', mua bù '+sheets(buy)+'. Xuất '+sheets(s.need)+' trị giá '+money(material)+'.'};});
    if (s.step===2) return stage([['Lệnh',s.order+' bàn'],['Vật tư',money(s.material)],['Nhân công',money(s.order*80000)]],
      'Kiểm tra chất lượng và nhập kho số bàn đạt chuẩn. Bàn lỗi được ghi riêng và không nhập kho.',
      [['Số bàn đạt chuẩn',s.order,1,s.order]],'Xác nhận nhập kho',
      n => ({good:n,cost:s.material+s.order*80000,note:'Nhập kho '+n+' bàn. Có '+(s.order-n)+' bàn lỗi.'}));
    return stage([['Mua bù',sheets(s.buy)],['Gỗ đạt chuẩn còn lại',sheets(s.left)],['Thành phẩm',s.good+' bàn'],['Bàn lỗi',s.order-s.good+' bàn'],['Vật tư',money(s.material)],['Nhân công',money(s.order*80000)],['Tổng chi phí',money(s.cost)],['Giá thành mỗi bàn',money(s.cost/s.good)]],
      'Chi phí của lệnh mẫu được phân bổ cho số bàn đạt chuẩn, làm tròn đến đồng.');
  }
  function save(record) { s=record; aimTrials.set(id,s); }
  function show(clearing=false) {
    const d=sale?retail():build?construction():production();
    const finished=s.step===3;
    heading.textContent=name+' · '+steps[s.step];
    reset.textContent=clearing?'Quay lại':'Đặt lại';
    next.textContent=clearing?'Xóa lượt thử này':finished?'Đóng báo cáo':d.action;
    next.disabled=false;
    body.innerHTML=clearing?'<p>Đặt lại toàn bộ lượt thử '+name+'? Các ngành khác vẫn giữ nguyên.</p>':
      '<ol>'+steps.map((step,i)=>'<li '+(s.step===i?'aria-current="step"':'')+'>'+(i<s.step?'✓ ':i+1+'. ')+step+'</li>').join('')+'</ol>'+
      '<dl>'+d.stats.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl><p>'+d.guide+'</p>'+
      (d.fields||[]).map(([k,v,min,max])=>'<label>'+k+'<input type="number" inputmode="numeric" min="'+min+'" max="'+max+'" value="'+v+'" required></label>').join('')+
      '<div role="status"></div>'+(s.log.length?'<details '+(finished?'open':'')+'><summary>Nhật ký · '+s.log.length+' thao tác</summary>'+s.log.map(line=>'<p>'+line+'</p>').join('')+'</details>':'');
    const preview=()=>{
      const inputs=[...body.querySelectorAll('input')], bad=inputs.find(el=>!el.validity.valid);
      const data=bad?null:d.compute(...inputs.map(el=>el.valueAsNumber));
      inputs.forEach(el=>el.setAttribute('aria-invalid',String(!el.validity.valid)));
      next.disabled=!!bad;
      find('[role="status"]').textContent=bad?'Nhập số nguyên từ '+bad.min+' đến '+Number(bad.max).toLocaleString('vi-VN')+'.':data.note;
      return data;
    };
    body.oninput=null;
    if (!clearing&&!finished) {body.oninput=preview;preview();}
    reset.onclick=()=>show(!clearing);
    find('form').onsubmit=e=>{
      e.preventDefault();
      if(clearing) save({step:0,log:[]});
      else if(finished) return dialog.close();
      else {
        const patch=preview();
        if(!patch)return;
        save({...s,step:s.step+1,...patch,log:[...s.log,patch.note]});
      }
      show();
    };
    dialog.scrollTop=0;
    if(dialog.open)heading.focus({preventScroll:true});
  }
  find('[data-close]').onclick=()=>dialog.close();
  button.onclick=()=>{show();dialog.showModal();};
}

// Phim của từng mô hình: [tên tệp, tiêu đề, thời lượng, mô tả, tệp phim riêng, ảnh bìa riêng].
const AIM_PHIM_GHI_CHU = 'Phim quay BOT TỔNG trong UNESCO XII với công ty và số liệu trình diễn. Có lời đọc, phụ đề in trên hình.';
const AIM_PHIM = {
  'san-xuat': ['bot-tong-san-xuat', 'BOT TỔNG cho doanh nghiệp sản xuất', '15:42', 'Điều hành mỗi ngày, theo một đơn hàng qua từng công đoạn, kiểm soát người và việc, kiểm soát sổ và nối sang kế toán. ' + AIM_PHIM_GHI_CHU],
  'xay-dung': ['bot-tong-xay-dung', 'BOT TỔNG cho doanh nghiệp xây dựng', '8:29', 'Sơ đồ quy trình, số liệu từng công trình, kiểm soát sổ và nối sang kế toán. ' + AIM_PHIM_GHI_CHU],
  'thuong-mai': ['bot-tong-thuong-mai', 'BOT TỔNG cho doanh nghiệp thương mại', '8:39', 'Sơ đồ quy trình, số liệu từng khâu mua – kho – bán, kiểm soát sổ và nối sang kế toán. ' + AIM_PHIM_GHI_CHU],
  'cung-ung-ban-le': ['bot-tong-thuong-mai', 'BOT TỔNG cho chuỗi cung ứng và bán lẻ', '8:39', 'Quy trình cung ứng và bán lẻ có AI, số liệu từng khâu mua – kho – bán, kiểm soát sổ và nối sang kế toán. Dùng chung phim với mô hình Thương mại. ' + AIM_PHIM_GHI_CHU],
  'unesco-hotel-restaurant-ai': ['bot-tong-khach-san-nha-hang', 'BOT TỔNG cho khách sạn và nhà hàng', '7:01', 'Sơ đồ quy trình, số liệu từng bộ phận, kiểm soát sổ và nối sang kế toán. ' + AIM_PHIM_GHI_CHU],
  'unesco-property-ai': ['unesco-property-ai-huong-dan', 'UNESCO PROPERTY AI: một ca trực căn hộ, nhà trọ và homestay', '3:28', 'Đi hết một ca trực: phòng trống, giao phòng homestay đúng giờ, thu nợ nhà trọ, chuyển phòng căn hộ, điện nước và bàn giao ca. Quay trên bản thử 2.3.0 với dữ liệu minh họa. Có lời đọc, phụ đề in trên hình.'],
  'dich-vu-ke-toan': ['bot-tong-dich-vu-ke-toan', 'BOT TỔNG cho công ty dịch vụ kế toán', '3:30', 'Giao việc cho đội AI, hoá đơn, sổ phụ, lương, kho, kết chuyển, báo cáo và tờ khai; kế toán duyệt phần cần phán đoán. Phim quay trên phần mềm với công ty và số liệu trình diễn. Có lời đọc, phụ đề in trên hình.'],
  'dich-vu-bao-ve': ['', 'UNESCO Security: từ hồ sơ đến từng ca trực', '', 'Demo quy trình quản lý dịch vụ bảo vệ với dữ liệu minh họa, có lời đọc tiếng Việt.', '../san-pham/unesco-security/media/unesco-security-demo.mp4', '../san-pham/unesco-security/assets/video-poster.jpg'],
  'unesco-sale': ['unesco-sale-huong-dan', 'Hướng dẫn sử dụng UNESCO SALE', '1:39', 'Hàng hóa và kho, bán tại quầy, chứng từ, công nợ, sổ sách và dùng trên điện thoại. Phụ đề in trên hình.'],
};
function aimPhim(id) {
  const p = AIM_PHIM[id];
  if (!p) return '';
  const tep = p[4] || '../videos/' + p[0] + '.mp4', bia = p[5] || '../videos/' + p[0] + '.webp';
  return `<section class="aim-section" id="aimPhim" aria-labelledby="aimPhimTitle"><header class="aim-section-head"><p class="aim-eyebrow">PHIM THEO MÔ HÌNH${p[2] ? ' · ' + esc(p[2]) : ''}</p><h3 id="aimPhimTitle">${esc(p[1])}</h3><p>${esc(p[3])}</p></header><video controls playsinline preload="none" width="1280" height="720" poster="${esc(bia)}" aria-label="${esc('Phim: ' + p[1])}" style="display:block;width:100%;height:auto;aspect-ratio:16/9;border-radius:16px;background:#0b2d3f"><source src="${esc(tep)}" type="video/mp4">Trình duyệt chưa hỗ trợ phim. <a href="${esc(tep)}">Tải phim</a>.</video></section>`;
}

function aiModelsPage() {
  if (typeof vp23Huy3D === 'function') vp23Huy3D();
  const models = aimEntries(), model = aimCurrentModel();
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
  const saleIcon = heroIcon('<path d="M3 10v10h18V10M2 10l2-7h16l2 7M2 10q2 5 5 0 2 5 5 0 3 5 5 0 3 5 5 0M8 20v-5h5v5"/>');
  const head = `<div class="aim-hub">
    <header class="aim-hero">
      <div class="aim-hero-copy">
        <p class="aim-eyebrow">UNESCO AI · TỪ QUY TRÌNH ĐẾN ỨNG DỤNG</p>
        <h1>MÔ HÌNH HỆ THỐNG AI</h1>
        <p>Khám phá cách AI hỗ trợ từng lĩnh vực: công việc rõ ràng, dữ liệu có căn cứ và quyết định có người chịu trách nhiệm.</p>
        <div class="aim-hero-meta"><span>${heroIcon('<path d="m12 2 10 5-10 5L2 7l10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5"/>')}${String(models.length).padStart(2, '0')} mô hình theo ngành</span><span>${heroIcon('<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4m-7 4v-4h14v4"/>')}Sơ đồ + phân tích từng bước</span><span>${heroIcon('<circle cx="9" cy="7" r="4"/><path d="M2 22v-3a7 7 0 0 1 14 0v3H2ZM17 3a4 4 0 0 1 0 8m1 4a6 6 0 0 1 4 6"/>')}AI hỗ trợ · Con người phê duyệt</span></div>
      </div>
      <div class="aim-hero-art" aria-hidden="true"><img src="giao_dien/assets/industry-ai-metallic.webp?v=20261210-1" width="680" height="473" alt="" decoding="async" fetchpriority="low"></div>
    </header>
    <nav class="aim-tabs" data-model-count="${models.length}" aria-label="Chọn mô hình theo ngành">${models.map((item, i) => `<a class="aim-tab" href="${href(item.id)}" ${item.id === model.id ? 'aria-current="page"' : ''}><span class="aim-tab-number">${String(i + 1).padStart(2, '0')}</span><span class="aim-tab-icon" aria-hidden="true">${item.id === aimSale.id ? saleIcon : industryIcons[i] || ''}</span><span class="aim-tab-label">${esc(item.shortTitle)}</span></a>`).join('')}</nav>
    `;
  if (model.id === aimSale.id) {
    return head + `<article class="aim-model sale-model" data-model-id="unesco-sale" aria-labelledby="aimModelTitle">
      <header class="aim-model-head"><span class="aim-number">${saleIcon}</span><div>
        <p class="aim-eyebrow">BÁN HÀNG ĐA KÊNH</p>
        <h2 id="aimModelTitle" tabindex="-1">UNESCO SALE</h2>
        <p>Thử bán tại quầy, nhập hàng, chuyển kho và thu công nợ. Theo dõi doanh thu và tồn kho thay đổi sau từng giao dịch.</p>
      </div>
      <aside class="aim-launch" aria-label="Dùng thử UNESCO SALE">
        <div class="aim-demo-actions"><a class="aim-demo-primary" href="../san-pham/unesco-sale/demo/">Mở demo UNESCO SALE <span aria-hidden="true">↗</span></a>
          <div class="aim-links"><a class="aim-demo-secondary" href="../san-pham/unesco-sale/">Xem sản phẩm →</a>
          <a class="aim-demo-secondary" href="../san-pham/unesco-sale/#dang-ky">Đăng ký tư vấn</a></div></div>
        <small class="aim-demo-note">16 màn hình · Không cần đăng nhập · Dữ liệu minh họa lưu trên trình duyệt · Có video hướng dẫn</small>
      </aside></header>
      <section class="sale-web-demo" aria-label="Demo UNESCO SALE trực tiếp"><h3>Thao tác ngay trên giao diện phần mềm</h3><p>Bán thử, chuyển kho và thu tiền để xem tồn kho, công nợ, báo cáo thay đổi. Các kết nối sàn, ngân hàng, hóa đơn thật chưa hoạt động trong demo.</p><iframe src="../san-pham/unesco-sale/demo/" title="UNESCO SALE · Demo bán hàng tương tác" loading="lazy" style="width:100%;height:950px;border:1px solid #c4ded2;border-radius:16px;background:#effbf7"></iframe><p><a class="btn primary" href="../san-pham/unesco-sale/demo/">Mở demo toàn màn hình ↗</a></p></section>
      <div class="aim-tools"><a class="btn" href="../san-pham/unesco-sale/#video">Video hướng dẫn sử dụng</a>
        <a class="btn" href="../kien-thuc/huong-dan-su-dung-unesco-sale/">Đọc hướng dẫn</a>
        <a class="btn" href="${href('cung-ung-ban-le')}">Quy trình điều hàng giữa hai cửa hàng</a></div>
      ${aimPhim('unesco-sale')}
      <nav class="aim-next" aria-label="Chuyển mô hình"><a href="${href(models[number - 2]?.id || 'thuong-mai')}">← ${esc(models[number - 2]?.shortTitle || 'Thương mại')}</a>
        <a href="${href('cung-ung-ban-le')}">Chuỗi cung ứng &amp; Bán lẻ →</a></nav>
    </article></div>`;
  }
  return head + `<article class="aim-model" data-model-id="${esc(model.id)}" aria-labelledby="aimModelTitle">
      <header class="aim-model-head"><span class="aim-number">${String(number).padStart(2, '0')}</span><div><p class="aim-eyebrow">${esc(model.eyebrow)}</p><h2 id="aimModelTitle" tabindex="-1">${esc(model.title)}</h2><p>${esc(model.intro)}</p></div>
        ${aimLauncher(model)}
      </header>
      <div class="aim-tools">${model.id === 'xay-dung' ? '<a class="btn primary" href="../san-pham/unesco-construction-ai/#thu-nghiem">Thử dự báo lãi gộp</a>' : ''}${model.id === 'thuong-mai' ? `<a class="btn primary" href="${href('unesco-sale')}">Thử bán hàng với UNESCO SALE →</a>` : ''}${model.demo?.duty ? `<a class="btn" href="${esc(model.demo.duty)}">${ic('shield')} Xem màn hình ca trực →</a>` : ''}<button type="button" class="btn" data-aim-read>${ic('book')} Đọc phân tích</button></div>
      ${aimPhim(model.id)}
      ${model.id === 'dich-vu-bao-ve' ? `<section class="aim-security-demo" aria-labelledby="aimDemoTitle"><div class="aim-security-copy"><p class="aim-eyebrow">TRẢI NGHIỆM PHẦN MỀM</p><h3 id="aimDemoTitle">UNESCO Security</h3><p>Khám phá trung tâm điều hành, nhân sự, lịch trực, theo dõi ca và báo cáo ngay trên web.</p></div><dl class="aim-demo-stats" aria-label="Số liệu minh họa trong demo"><div><dt>Ca cần bố trí</dt><dd>26</dd></div><div><dt>Ca đã bố trí</dt><dd>24<span>/26</span></dd></div><div><dt>Ca đã xác minh</dt><dd>19<span>/26</span></dd></div></dl></section>` : ''}
      ${model.id === 'unesco-hotel-restaurant-ai' ? `<figure class="hotel-dashboard">
        <a href="../unesco-hotel-ai/demo/?module=0" aria-label="Mở màn hình chính với 13 phân hệ"><img src="../unesco-hotel-ai/detail/1350-0.png" width="1350" height="960" decoding="async" alt="Màn hình điều hành UNESCO Hotel &amp; Restaurant AI gồm sơ đồ phòng và 13 phân hệ"></a>
        <figcaption><span>Giao diện chính · Dữ liệu mẫu</span><a href="../unesco-hotel-ai/#thu-trong-ca">Thử đón khách, kiểm quỹ và đối chiếu sao kê →</a><a href="../unesco-hotel-ai/detail/1350-0.png" target="_blank" rel="noopener">Xem ảnh đầy đủ ↗</a></figcaption>
      </figure>
      <section class="aim-security-demo" aria-labelledby="hotelDemoTitle">
        <div class="aim-security-copy">
          <p class="aim-eyebrow">BẢN THỬ <span data-uhr-version>2.2.0</span> · 13 PHÂN HỆ</p>
          <h3 id="hotelDemoTitle">Từ bàn B06 đến lúc trả phòng</h3>
          <p>Trên màn hình chính, hỏi trợ lý về bàn B06 hoặc chọn “Thử quy trình B06”. Thu 200.000 đ tại bàn, ghi 400.000 đ vào phòng 301 rồi chuyển khách sang phòng 502. Sau khi trừ cọc 500.000 đ, thu thêm 1.900.000 đ và đối chiếu tổng thu 2.600.000 đ.</p>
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
  if (model.id === aimSale.id) {
    const move = element => {element.focus({preventScroll:true});element.scrollIntoView({block:'start'});};
    requestAnimationFrame(() => {if (hub.isConnected) move(hub.querySelector('#aimModelTitle'));});
    return;
  }
  const steps = [...hub.querySelectorAll('.aim-step')], expand = hub.querySelector('[data-aim-expand]');
  const syncExpand = () => { const all = steps.every(step => step.open); expand.textContent = all ? 'Thu gọn tất cả' : 'Mở tất cả ' + steps.length + ' bước'; expand.setAttribute('aria-expanded', String(all)); };
  expand.onclick = () => { const open = !steps.every(step => step.open); steps.forEach(step => { step.open = open; }); syncExpand(); };
  steps.forEach(step => step.addEventListener('toggle', syncExpand));
  hub.querySelector('[data-aim-read]').onclick = () => { const title = hub.querySelector('#aimAnalysisTitle'); title.focus({preventScroll:true}); title.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); };
  if (['unesco-property-ai','unesco-hotel-restaurant-ai'].includes(model.id)) {
    // On phones the industry tiles alone can fill the first screen.
    const heading = hub.querySelector('.aim-model-head');
    requestAnimationFrame(() => {
      if (heading?.isConnected && heading.getBoundingClientRect().top + 160 > window.innerHeight) {
        heading.scrollIntoView({ block:'start', behavior:'instant' });
      }
    });
  }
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

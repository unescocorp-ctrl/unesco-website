/* UNESCO Construction AI 2.2 · drawing control browser demonstration. */
(function (root) {
  'use strict';
  const clone = x => JSON.parse(JSON.stringify(x));
  const ensure = (condition, message) => { if (!condition) throw new Error(message); };
  const statuses = ['draft', 'submitted', 'approved'];
  const note = x => typeof x === 'string' && x.trim().length >= 10 && x.trim().length <= 500;
  const teams = ['technical', 'site', 'installation', 'workshop'];
  function initial() {
    return {schema: 22, rev: 0, document: {id: 'TB-01', current: 3, previous: 2},
      acknowledgements: {technical: 3, site: 3, installation: 3, workshop: 0},
      assessment: {version: 1, status: 'draft', reuse: null, note: '', costApproved: false},
      workOrder: null, safety: {status: 'open', evidence: '', reviewer: null},
      journal: {id: 'NK-024', drawing: 1, status: 'draft', note: ''}, events: [], requests: []};
  }
  function totals(s) {
    const a = s.assessment, count = teams.filter(t => s.acknowledgements[t] === s.document.current).length;
    const assessed = a.reuse !== null, remake = assessed ? 8 - a.reuse : 8;
    return {acknowledged: count, percent: count * 25, assessed, remake,
      reworkCost: assessed ? remake * 2.5 : null,
      ready: s.acknowledgements.workshop === 3 && a.status === 'approved' && (remake === 0 || a.costApproved),
      released: s.workOrder?.status === 'released', siteReady: s.safety.status === 'closed' && s.journal.status === 'confirmed'};
  }
  function valid(s) {
    if (!s || s.schema !== 22 || !Number.isSafeInteger(s.rev) || s.rev < 0 || s.document?.id !== 'TB-01' || s.document.current !== 3 || s.document.previous !== 2) return false;
    if (!s.acknowledgements || teams.some(t => ![0, 3].includes(s.acknowledgements[t]))) return false;
    const a = s.assessment, w = s.workOrder, f = s.safety, j = s.journal;
    if (!a || !statuses.includes(a.status) || !Number.isSafeInteger(a.version) || a.version < 1 || !(a.reuse === null || Number.isInteger(a.reuse) && a.reuse >= 0 && a.reuse <= 8) || typeof a.note !== 'string' || a.note.length > 500 || typeof a.costApproved !== 'boolean') return false;
    if (a.status !== 'draft' && (a.reuse === null || !note(a.note)) || a.costApproved && a.status !== 'approved') return false;
    if (w && (w.id !== 'LSX-030' || !['draft', 'released'].includes(w.status) || ![1, 2, 3].includes(w.drawing) || !Number.isSafeInteger(w.version) || w.version < 1 || !Number.isSafeInteger(w.assessmentVersion) || w.assessmentVersion < 1)) return false;
    if (!f || !['open', 'review', 'closed'].includes(f.status) || typeof f.evidence !== 'string' || f.evidence.length > 500 || f.status !== 'open' && !note(f.evidence) || f.status === 'closed' && !['manager', 'director'].includes(f.reviewer)) return false;
    if (!j || j.id !== 'NK-024' || ![1, 3].includes(j.drawing) || !['draft', 'review', 'confirmed'].includes(j.status) || typeof j.note !== 'string' || j.note.length > 500 || j.status !== 'draft' && (j.drawing !== 3 || !note(j.note))) return false;
    if (j.status === 'confirmed' && f.status !== 'closed') return false;
    if (w?.status === 'released' && (!totals(s).ready || w.drawing !== 3 || w.assessmentVersion !== a.version)) return false;
    return Array.isArray(s.events) && s.events.length <= 500 && s.events.length === s.rev && s.events.every((e, i) => e && e.rev === i + 1 && ['maker','foreman','manager','director'].includes(e.actor) && typeof e.label === 'string' && e.label.length <= 800 && typeof e.at === 'string' && !Number.isNaN(Date.parse(e.at)) && /^M\d{2}$/.test(e.module)) && Array.isArray(s.requests) && s.requests.length === s.rev && new Set(s.requests).size === s.requests.length && s.requests.every(x => typeof x === 'string' && x.length > 0 && x.length <= 100);
  }
  function decode(raw) { try { const s = JSON.parse(raw); return valid(s) ? s : null; } catch { return null; } }
  function reviewer(actor) {
    ensure(actor !== 'bot', 'BOT chỉ đề xuất; không được xác nhận hoặc duyệt.');
    ensure(actor !== 'maker', 'Người lập không được tự duyệt hồ sơ.');
    ensure(['manager', 'director'].includes(actor), 'Cần quản lý hoặc Giám đốc kiểm tra độc lập.');
  }
  function reduce(before, command) {
    try {
      ensure(valid(before), 'Phiên kiểm soát bản vẽ không hợp lệ. Xuất và đặt lại mẫu.');
      const c = command;
      ensure(c && typeof c.requestId === 'string' && c.requestId.length > 0 && c.requestId.length <= 100, 'Thiếu mã yêu cầu.');
      ensure(!before.requests.includes(c.requestId), 'Yêu cầu đã xử lý; không ghi lần hai.');
      ensure(c.rev === before.rev, 'Phiên đã thay đổi. Mở lại hồ sơ trước khi xử lý.');
      ensure(!c.offline, 'Đang ngoại tuyến mẫu; chưa xác nhận hoặc phát hành hiệu lực mới.');
      ensure(before.rev < 500, 'Phiên đủ 500 thao tác. Xuất dữ liệu trước khi đặt lại.');
      const s = clone(before), a = s.assessment; let label, moduleId = 'M18';
      const version = () => ensure(c.version === a.version, 'Đánh giá đã đổi phiên bản. Hãy mở lại hồ sơ.');
      switch (c.type) {
        case 'acknowledge':
          ensure(c.team === 'workshop' && c.actor === 'foreman', 'Chỉ đội trưởng xưởng xác nhận tiếp nhận cho đội xưởng trong mẫu.');
          ensure(c.drawing === s.document.current, 'Chỉ tiếp nhận bản TB-01 V3 hiện hành.');
          ensure(s.acknowledgements.workshop !== 3, 'Đội xưởng đã xác nhận V3.');
          s.acknowledgements.workshop = 3; label = 'Đội trưởng xưởng xác nhận TB-01 V3 · 4/4 đội tiếp nhận'; break;
        case 'assessment-save':
          ensure(!totals(s).released, 'Lệnh mới đã phát hành. Giữ hồ sơ đã duyệt; không sửa trực tiếp.');
          version(); ensure(Number.isInteger(c.reuse) && c.reuse >= 0 && c.reuse <= 8, 'Số tấm dùng lại phải là số nguyên từ 0 đến 8.');
          ensure(note(c.note), 'Ghi căn cứ kiểm tra từ 10 đến 500 ký tự.');
          s.assessment = {version: a.version + 1, status: 'draft', reuse: c.reuse, note: c.note.trim(), costApproved: false};
          label = 'Lưu đánh giá V' + s.assessment.version + ' · dùng lại ' + c.reuse + '/8 tấm; hủy hiệu lực duyệt trước'; moduleId = 'M10'; break;
        case 'assessment-submit':
          version(); ensure(a.status === 'draft' && a.reuse !== null && note(a.note), 'Cần lưu đánh giá 8 tấm và căn cứ trước khi trình.');
          a.status = 'submitted'; label = 'Trình đánh giá ảnh hưởng V' + a.version; moduleId = 'M10'; break;
        case 'assessment-approve':
          version(); reviewer(c.actor); ensure(a.status === 'submitted', 'Đánh giá phải được trình trước khi duyệt.');
          a.status = 'approved'; label = 'Duyệt kỹ thuật V' + a.version + ' · chưa tự ghi nhận chi phí'; moduleId = 'M10'; break;
        case 'rework-approve':
          version(); reviewer(c.actor); ensure(a.status === 'approved', 'Cần duyệt đánh giá kỹ thuật trước.');
          ensure(totals(s).reworkCost > 0 && !a.costApproved, 'Không có chi phí làm lại mới cần duyệt.');
          a.costApproved = true; label = 'Duyệt ngân sách làm lại mẫu ' + totals(s).reworkCost + ' triệu · chỉ cho phép lệnh mẫu, chưa ghi M16'; moduleId = 'M10'; break;
        case 'workorder-draft':
          ensure(!totals(s).released, 'LSX-030 đã phát hành; không lập trùng.');
          ensure(c.drawing === s.document.current, 'TB-01 V1/V2 đã bị thay thế; lệnh mới phải dùng V3.');
          version(); s.workOrder = {id: 'LSX-030', version: (s.workOrder?.version || 0) + 1, drawing: c.drawing, assessmentVersion: a.version, status: 'draft'};
          label = 'Lập nháp LSX-030 theo V3 · gắn đánh giá V' + a.version; moduleId = 'M10'; break;
        case 'workorder-release':
          reviewer(c.actor); ensure(s.workOrder?.status === 'draft', 'Cần lập nháp LSX-030 trước khi phát hành.');
          ensure(c.version === s.workOrder.version, 'Lệnh đã đổi phiên bản. Mở lại lệnh.');
          ensure(s.acknowledgements.workshop === 3, 'Đội xưởng chưa xác nhận tiếp nhận V3.');
          ensure(a.status === 'approved', 'Đánh giá 8 tấm chưa được duyệt kỹ thuật.');
          ensure(s.workOrder.assessmentVersion === a.version, 'Lệnh dùng đánh giá cũ. Lập lại nháp theo đánh giá hiện hành.');
          ensure(totals(s).ready, 'Ngân sách làm lại chưa được duyệt.');
          s.workOrder.status = 'released'; label = 'Phát hành LSX-030 V3 trong mẫu · LSX-026 vẫn giữ V2 trong lịch sử'; moduleId = 'M10'; break;
        case 'safety-report':
          ensure(s.safety.status === 'open', 'Sự cố đã gửi kiểm tra hoặc đã đóng.');
          ensure(note(c.evidence), 'Ghi bằng chứng khắc phục từ 10 đến 500 ký tự.');
          s.safety = {status: 'review', evidence: c.evidence.trim(), reviewer: null}; label = 'Gửi bằng chứng khắc phục AT-001 · chờ kiểm tra độc lập'; moduleId = 'M07'; break;
        case 'safety-close':
          reviewer(c.actor); ensure(s.safety.status === 'review', 'Cần bằng chứng khắc phục trước khi đóng sự cố.');
          s.safety.status = 'closed'; s.safety.reviewer = c.actor; label = 'Quản lý xác nhận khắc phục AT-001 trong mẫu · chưa tự xác nhận nhật ký'; moduleId = 'M07'; break;
        case 'journal-review':
          ensure(s.journal.status === 'draft', 'Nhật ký đã gửi đối chiếu hoặc đã xác nhận.');
          ensure(c.drawing === 3 && c.checked === true, 'Phải kiểm tra tại hiện trường theo TB-01 V3 và xác nhận đã đối chiếu.');
          ensure(note(c.note), 'Ghi kết quả đối chiếu từ 10 đến 500 ký tự.');
          s.journal.drawing = 3; s.journal.status = 'review'; s.journal.note = c.note.trim();
          label = 'NK-024: đối chiếu V1 → V3, giữ nguồn V1 trong lịch sử · chưa tăng sản lượng'; moduleId = 'M07'; break;
        case 'journal-confirm':
          reviewer(c.actor); ensure(s.journal.status === 'review', 'Nhật ký phải được đối chiếu V3 trước.');
          ensure(s.safety.status === 'closed', 'AT-001 chưa đóng; gói lắp đặt vẫn khóa xác nhận.');
          s.journal.status = 'confirmed'; label = 'Xác nhận NK-024 theo V3 trong mẫu · 0 bộ mới, chưa tạo nghiệm thu'; moduleId = 'M07'; break;
        default: throw new Error('Thao tác không được hỗ trợ.');
      }
      s.rev++; s.requests.push(c.requestId); s.events.push({rev: s.rev, module: moduleId, actor: c.actor || 'maker', label, at: new Date().toISOString()});
      ensure(valid(s), 'Thao tác làm mất tính nhất quán; đã chặn.');
      return {ok: true, state: s, label};
    } catch (e) { return {ok: false, state: before, error: e.message}; }
  }
  const engine = {initial, totals, valid, decode, reduce};
  if (typeof module === 'object' && module.exports) module.exports = engine;
  root.ConstructionDesignControl = engine;
  if (!root.document || typeof UNESCO_DESIGN === 'undefined') return;

  const KEY = 'unesco-construction-design-control-2.2';
  let session = initial(), warning = '';
  try { const raw = localStorage.getItem(KEY); if (raw) { const parsed = decode(raw); if (parsed) session = parsed; else warning = 'Phiên bản vẽ lưu trước đó bị lỗi; đang xem bộ mẫu gốc. Đặt lại mẫu trước khi thử tiếp.'; } } catch { warning = 'Không lưu được lâu dài trên trình duyệt này; hãy xuất phiên nếu cần giữ.'; }
  const ids = ['M03', 'M07', 'M10', 'M18'];
  const originals = new Map(ids.map(id => [id, clone(modules.find(m => m.id === id))]));
  const oldRender = render, oldWidget = widget, oldAudit = auditContent, oldCreate = create, oldDetail = detail, oldTrace = trace, oldAnswer = answer, oldCopilot = copilot, oldOverview = overview;
  const oldInsight = actions.insight, oldCompare = actions.compare, oldExport = actions.export, oldHistory = actions['wf-history'];
  const fmt = n => n === null ? 'Chưa đánh giá' : Number(n).toLocaleString('vi-VN', {maximumFractionDigits: 2});
  const status = s => ({draft:'Bản nháp', submitted:'Chờ duyệt', approved:'Đã duyệt', open:'Đang mở', review:'Chờ kiểm tra', closed:'Đã đóng mẫu', confirmed:'Đã xác nhận mẫu', released:'Đã phát hành mẫu'}[s] || s);
  const btn = (label, action, extra = '', disabled = false) => `<button class="btn secondary" data-action="${action}" ${extra} ${disabled ? 'disabled' : ''}>${esc(label)}</button>`;
  const input = (label, id, value, type = 'text', extra = '') => `<label class="wf-field" for="${id}">${esc(label)}<input id="${id}" type="${type}" value="${esc(value)}" ${extra}></label>`;
  const roles = (selected = 'manager') => `<label class="wf-field" for="dcActor">Người xử lý trong mô phỏng<select id="dcActor">${[['manager','Minh Khoa · Quản lý'],['director','Giám đốc'],['foreman','Quốc Bảo · Đội trưởng xưởng'],['maker','Hoài An · Người lập'],['bot','BOT · Chỉ đề xuất']].map(([id, name]) => `<option value="${id}" ${selected===id?'selected':''}>${name}</option>`).join('')}</select></label>`;
  function comparePanel() { return `<div class="dc-compare"><article><small>Hồ sơ trước</small><h3>TB-01 / V2</h3><p>LSX-026 · 8 tấm đã cắt. Giữ bản gốc và dấu vết lệnh cũ.</p>${badge('Bị thay thế')}</article><article><small>Bản dùng cho lệnh mới</small><h3>TB-01 / V3</h3><p>Phát hành mẫu 12/12/2026 · 08:30. Kiểm tra lại kích thước, chiều vân và liên kết trước khi cắt.</p>${badge('Hiện hành')}</article></div><p class="wf-muted">Minh họa kiểm soát phiên bản; chưa có tệp CAD để xác minh hình học hoặc tự tính sơ đồ cắt.</p>`; }
  function stats() { const t=totals(session); return `<div class="dc-stats"><div><small>Đã nhận V3</small><strong>${t.acknowledged}/4 đội</strong></div><div><small>Đánh giá 8 tấm</small><strong>${session.assessment.reuse===null?'Chưa có':session.assessment.reuse+' dùng lại'}</strong></div><div><small>Ngân sách làm lại mẫu</small><strong>${fmt(t.reworkCost)}${t.reworkCost===null?'':' tr'}</strong></div><div><small>Lệnh LSX-030</small><strong>${t.released?'Đã phát hành':'Chưa phát hành'}</strong></div></div>`; }
  function ackPanel() { return `<div class="dc-team-grid">${teams.map((id, i) => `<article><span>${['Đội kỹ thuật','Đội thi công','Đội lắp đặt','Đội xưởng'][i]}</span><strong>${session.acknowledgements[id]===3?'Đã nhận V3':'Chưa nhận V3'}</strong>${id==='workshop'&&session.acknowledgements[id]!==3?btn('Xác nhận đội xưởng','dc-ack'):badge('Đã xác nhận mẫu')}</article>`).join('')}</div><p class="wf-muted">Xác nhận tiếp nhận chỉ ghi nhận đội đã kiểm tra bản phát hành. Chưa cho phép cắt hoặc tự duyệt chi phí.</p>`; }
  function impactPanel() { const a=session.assessment, t=totals(session); return `<section class="wf-block"><h3>Đánh giá 8 tấm theo V2</h3><p>Đánh giá V${a.version} · ${status(a.status)}. Dùng lại ${a.reuse===null?'chưa xác định':a.reuse+'/8 tấm'}; làm lại ${a.reuse===null?'chưa xác định':t.remake+' tấm'}.</p>${a.note?`<p class="dc-evidence">Căn cứ người lập: ${esc(a.note)}</p>`:''}<p>Đơn giá kịch bản: 2,5 triệu/tấm làm lại. Ngân sách ${fmt(t.reworkCost)}${t.reworkCost===null?'':' triệu'}; ${a.costApproved?'đã được duyệt trong mẫu':t.reworkCost===0?'không phát sinh thêm trong kịch bản':'chưa có duyệt ngân sách'}.</p><div class="wf-buttons">${btn('Lập / sửa đánh giá','dc-assessment','',t.released)}${a.status==='draft'?btn('Trình đánh giá','dc-submit'):a.status==='submitted'?btn('Duyệt kỹ thuật','dc-technical'):''}${a.status==='approved'&&!a.costApproved&&t.reworkCost>0?btn('Duyệt ngân sách làm lại','dc-budget'):''}</div><p class="notice">Ngân sách làm lại chỉ phục vụ kịch bản phát hành lệnh. Chưa ghi sổ hay tự cộng vào dự báo M16; cần chứng từ và phân bổ thực tế ở bước triển khai.</p></section>`; }
  function orderPanel() { const w=session.workOrder, t=totals(session); return `<section class="wf-block"><h3>Phát hành lệnh theo bản hiện hành</h3><ol class="dc-checklist"><li>${session.acknowledgements.workshop===3?'✓':'○'} Đội xưởng tiếp nhận V3</li><li>${session.assessment.status==='approved'?'✓':'○'} Đánh giá kỹ thuật được duyệt</li><li>${session.assessment.costApproved||t.reworkCost===0?'✓':'○'} Ngân sách làm lại đủ điều kiện</li><li>${w&&w.assessmentVersion===session.assessment.version?'✓':'○'} Lệnh gắn đánh giá hiện hành</li></ol><p>LSX-026 / V2 được giữ nguyên. ${w?'LSX-030 V'+w.version+' · TB-01 V'+w.drawing+' · đánh giá V'+w.assessmentVersion+' · '+status(w.status):'Chưa có nháp LSX-030.'}</p><div class="wf-buttons">${btn('Lập nháp lệnh V3','dc-order','',t.released)}${btn('Thử lập lệnh theo V2','dc-old-order','',t.released)}${w?.status==='draft'?btn('Phát hành lệnh mẫu','dc-release'):''}</div></section>`; }
  function sitePanel() { const f=session.safety,j=session.journal; return `<section class="wf-block"><h3>Kiểm soát hiện trường trước khi tiếp tục</h3><article class="wf-order"><div class="wf-line"><strong>AT-001 · An toàn gói lắp đặt</strong>${badge(status(f.status))}</div><p>${f.evidence?esc(f.evidence):'Cần khắc phục và ghi bằng chứng trước khi quản lý kiểm tra.'}</p>${f.status==='open'?btn('Gửi bằng chứng khắc phục','dc-safety'):f.status==='review'?btn('Kiểm tra đóng sự cố','dc-safety-close'):''}</article><article class="wf-order"><div class="wf-line"><strong>NK-024 · TB-01 V${j.drawing}</strong>${badge(status(j.status))}</div><p>Nguồn gốc V1 được giữ trong lịch sử. Sản lượng mẫu: 0 bộ mới; không tạo nghiệm thu hoặc công nợ.</p>${j.note?`<p class="dc-evidence">Kết quả đối chiếu: ${esc(j.note)}</p>`:''}${j.status==='draft'?btn('Đối chiếu lại theo V3','dc-journal'):j.status==='review'?btn('Xác nhận nhật ký mẫu','dc-journal-confirm'):''}</article></section>`; }
  function historyPanel() { return session.events.length?`<ol class="wf-events">${session.events.slice(-30).reverse().map(e => `<li><span>${esc(e.module)} · kiểm soát ${e.rev} · ${esc({maker:'Hoài An · Người lập',foreman:'Quốc Bảo · Đội trưởng xưởng',manager:'Minh Khoa · Quản lý',director:'Giám đốc'}[e.actor])} · ${esc(new Date(e.at).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}))}</span><p>${esc(e.label)}</p></li>`).join('')}</ol>`:'<p class="wf-muted">Chưa có thao tác kiểm soát mới. Các hồ sơ gốc vẫn được giữ để đối chiếu.</p>'; }
  function panel() { if(state.id==='M18')return comparePanel()+ackPanel();if(state.id==='M07')return sitePanel();if(state.id==='M03')return comparePanel()+impactPanel();return impactPanel()+orderPanel(); }
  function open() { openDrawer('Kiểm soát bản vẽ và hiện trường','TB-01 · V3 · kiểm soát '+session.rev+' · mô phỏng trên thiết bị',`<div id="dcMessage" role="status" aria-live="polite"></div>${warning?`<p class="notice amber">${esc(warning)}</p>`:''}${stats()}${panel()}<div class="wf-buttons">${btn('Hồ sơ / đội tiếp nhận','dc-go','data-id="M18"')}${btn('Xưởng / phát hành lệnh','dc-go','data-id="M10"')}${btn('Thi công / an toàn','dc-go','data-id="M07"')}${btn('Xuất phiên kiểm soát','dc-export')}${btn('Nhật ký kiểm soát','dc-history')}</div>`); }
  function form(title, body) { openDrawer(title,'Dữ liệu mẫu · quyết định do người xử lý chọn trong mô phỏng',`<div id="dcMessage" role="status" aria-live="polite"></div>${body}`); }
  function feedback(text, error=false) { if(!$('#dcMessage')||$('#drawer').hidden)open();const el=$('#dcMessage');el.textContent=text;el.className='notice'+(error?' amber':'');el.scrollIntoView({block:'nearest'}); }
  function run(c) {
    try { const raw=localStorage.getItem(KEY);if(raw){const fresh=decode(raw);if(!fresh){feedback('Phiên lưu bị lỗi. Xuất và đặt lại mẫu trước khi xử lý.',true);return;}if(JSON.stringify(fresh)!==JSON.stringify(session)){session=fresh;render();open();feedback('Hồ sơ vừa đổi ở thẻ khác. Đã cập nhật; mở lại thao tác.',true);return;}}else if(session.rev>0&&!warning){session=initial();render();open();feedback('Phiên đã được đặt lại ở thẻ khác. Hãy mở lại thao tác.',true);return;} }catch{}
    const r=reduce(session,{...c,rev:session.rev,offline:state.offline,requestId:root.crypto?.randomUUID?.()||Date.now()+'-'+Math.random()});
    if(!r.ok)return feedback(r.error,true);session=r.state;
    try{localStorage.setItem(KEY,JSON.stringify(session));warning='';}catch{warning='Phiên chỉ giữ khi trang còn mở. Xuất dữ liệu để giữ kết quả.';}
    render();open();feedback(r.label);
  }
  function sync() {
    const t=totals(session),a=session.assessment;
    for(const id of ids){const m=modules.find(x=>x.id===id),b=originals.get(id);m.metrics=clone(b.metrics);m.table=clone(b.table);m.insights=clone(b.insights);}
    const doc=modules.find(m=>m.id==='M18');doc.action='Kiểm soát bản phát hành';doc.metrics[1]={label:'Đội nhận bản V3',value:t.percent+'%',delta:t.acknowledged+' / 4 đội đã xác nhận',tone:t.percent===100?'green':'amber'};doc.metrics[2]={label:'Đánh giá 8 tấm',value:status(a.status),delta:a.reuse===null?'Chưa xác định phần dùng lại':a.reuse+' dùng lại · '+t.remake+' làm lại',tone:a.status==='approved'?'green':'amber'};doc.table.rows[0][4]=t.acknowledged+' / 4 đội';
    const design=modules.find(m=>m.id==='M03');design.action='Kiểm soát thay đổi';design.metrics[3]={label:'Đã tiếp nhận V3',value:t.percent+'%',delta:t.acknowledged+' / 4 đội · xem M18',tone:t.percent===100?'green':'amber'};
    const shop=modules.find(m=>m.id==='M10');shop.metrics[0]={label:'Lệnh TB-01 mới',value:t.released?'Đã phát hành':'Chưa phát hành',delta:'LSX-030 / V3 · lệnh gốc giữ V2',tone:t.released?'green':'amber'};shop.metrics[1]={label:'Tấm dùng lại / làm lại',value:a.reuse===null?'Chưa đánh giá':a.reuse+' / '+t.remake,delta:'Trong 8 tấm đã cắt theo V2',tone:a.status==='approved'?'green':'amber'};shop.metrics[2]={label:'Ngân sách làm lại mẫu',value:fmt(t.reworkCost)+(t.reworkCost===null?'':' tr'),delta:a.costApproved?'Đã duyệt · chưa ghi M16':'Chưa ghi nhận vào giá thành',tone:'blue'};shop.metrics[3]={label:'Duyệt kỹ thuật',value:status(a.status),delta:'Đánh giá V'+a.version,tone:a.status==='approved'?'green':'amber'};
    if(session.workOrder)shop.table.rows.push(['LSX-030 · Tủ bếp lệnh mới','TB-01 · V3','Theo đánh giá V'+session.workOrder.assessmentVersion,'Nháp / phát hành mẫu','Chưa chốt lại lịch',status(session.workOrder.status)]);
    const site=modules.find(m=>m.id==='M07');site.table.rows[3][1]='TB-01 / V'+session.journal.drawing;site.table.rows[3][4]=status(session.journal.status);site.metrics[3]={label:'Gói lắp đặt / an toàn',value:session.safety.status==='closed'?'Đã đóng mẫu':'Đang khóa',delta:'AT-001 · '+status(session.safety.status),tone:session.safety.status==='closed'?'green':'red'};
    for(const m of [design,shop,doc])m.insights[0]={title:t.released?'LSX-030 đã phát hành theo V3':t.acknowledged<4?'Đội xưởng còn thiếu tiếp nhận V3':a.status!=='approved'?'Cần duyệt đánh giá 8 tấm':!t.ready?'Cần duyệt ngân sách làm lại':'Đủ điều kiện kiểm tra phát hành lệnh',body:`Nguồn TB-01 V3 · ${t.acknowledged}/4 đội; đánh giá V${a.version}: ${status(a.status)}. LSX-026 vẫn giữ V2. Ngân sách làm lại mẫu ${fmt(t.reworkCost)}${t.reworkCost===null?'':' triệu'}, chưa ghi vào M16.`,tone:t.released?'green':'amber',action:'Mở hồ sơ kiểm soát'};
    doc.insights[1]={title:'V2 được giữ trong lịch sử',body:'Xác nhận đội tiếp nhận, duyệt đánh giá và phát hành lệnh là ba bước riêng. Không tự ghi đè lệnh cũ.',tone:'blue',action:'So sánh bản phát hành'};
    site.insights[0]={title:'NK-024 · '+status(session.journal.status),body:'Nguồn TB-01 V'+session.journal.drawing+'. Cần đối chiếu V3 và quản lý kiểm tra; 0 bộ mới, không tăng nghiệm thu.',tone:session.journal.status==='confirmed'?'green':'amber',action:'Mở kiểm soát hiện trường'};
    site.insights[1]={title:'AT-001 · '+status(session.safety.status),body:session.safety.status==='closed'?'Đã kiểm tra bằng chứng khắc phục trong mô phỏng; việc xác nhận nhật ký là bước riêng.':'Gói lắp đặt chưa được tiếp tục xác nhận. Cần bằng chứng khắc phục và kiểm tra độc lập.',tone:session.safety.status==='closed'?'green':'red',action:'Mở sự cố an toàn'};
    const dash=modules[0];dash.table.rows[1]=['LSX-026 → LSX-030 · Bản vẽ tủ bếp','Hoài An',t.released?'Lệnh mới V3 đã phát hành':'8 tấm · '+status(a.status),'Hôm nay · 14:00',t.released?'Đã phát hành mẫu':'Cần kiểm tra'];
    dash.insights[1]={title:'KH-003 · Lịch lắp cần người phụ trách xác nhận',body:`Dự kiến 18/12 so với hạn 15/12: nguy cơ trễ 3 ngày. TB-01 V3 đã có ${t.acknowledged}/4 đội nhận; ${t.released?'LSX-030 đã phát hành mẫu':'lệnh mới chưa phát hành'}. Hoàn tất kiểm soát không tự đổi lịch cam kết.`,tone:'amber',action:'Xem căn cứ bản vẽ và lịch KH-003'};
  }
  function source() { openDrawer('Căn cứ bản vẽ và điều kiện tiếp tục','TB-01 V3 · kiểm soát '+session.rev+' · dữ liệu mẫu',`${stats()}${comparePanel()}<p class="notice">Nguồn mẫu: TB-01 V3, LSX-026/V2, đánh giá V${session.assessment.version}, AT-001 và NK-024. Số đội, tấm dùng lại và trạng thái được cập nhật từ thao tác trong phiên.</p><p>KH-003: dự kiến lắp 18/12 so với hạn 15/12; chênh lệch 3 ngày. Chưa có lịch mới được duyệt. Cần kiểm tra năng lực xưởng, lịch vật tư và thực tế hiện trường trước khi điều phối.</p><p>Giả định 2,5 triệu/tấm làm lại chỉ là đơn giá kịch bản; chưa có CAD, báo giá hay bằng chứng kiểm định thực tế. Chưa tự ghi chi phí vào M16 hoặc khối lượng vào M14.</p>${historyPanel()}${btn('Mở kiểm soát bản vẽ','dc-open')}`); }
  overview=function(){sync();return oldOverview();};
  render=function(){sync();oldRender();const bar=$('.wf-banner .wf-buttons');if(bar){if(ids.includes(state.id)){const title=$('.wf-banner b'),sub=$('.wf-banner span');title.textContent='Kiểm soát TB-01 / V3';sub.textContent='Phiên kiểm soát '+session.rev+' · '+totals(session).acknowledged+'/4 đội đã nhận';bar.innerHTML=btn('Mở kiểm soát bản vẽ','dc-open')+btn('Nhật ký kiểm soát','dc-history')+(/^https?:$/.test(location.protocol)?'<a class="btn" href="unesco-construction-ui-2.2.zip" download>Tải bản ZIP</a>':'');}else bar.insertAdjacentHTML('afterbegin',btn('Bản vẽ → Xưởng','dc-open'));}if(warning&&ids.includes(state.id)){const p=document.createElement('p');p.className='notice amber';p.textContent=warning;$('.wf-banner').after(p);}};
  widget=function(m){if(!ids.includes(m.id))return oldWidget(m);return shellCard(m.id==='M07'?'Nhật ký và điều kiện an toàn':'Bản vẽ hiện hành · TB-01 V3','Kiểm soát '+session.rev+' · bấm thử theo từng điều kiện',stats()+panel());};
  auditContent=function(m){if(!ids.includes(m.id))return oldAudit(m);let body;if(m.id==='M18')body=state.tab===1?comparePanel():state.tab===2?ackPanel():historyPanel()+btn('Xuất hồ sơ kiểm soát','dc-export');else if(m.id==='M10')body=state.tab===1?orderPanel():state.tab===2?impactPanel():historyPanel();else if(m.id==='M07')body=state.tab===3?'<p class="notice">Phiên lưu trên thiết bị. Khi bật ngoại tuyến mẫu, chỉ xem và xuất; chưa xác nhận mới hoặc đồng bộ máy chủ.</p>'+historyPanel():sitePanel();else body=state.tab===1?comparePanel():state.tab===2?impactPanel():historyPanel();return shellCard(m.tabs[state.tab],'TB-01 V3 · phiên kiểm soát '+session.rev,body);};
  create=function(){return ids.includes(state.id)?open():oldCreate();};
  detail=function(row){return ids.includes(state.id)?open():oldDetail(row);};
  trace=function(index=0){return ids.includes(state.id)||state.id==='M00'&&index===1?source():oldTrace(index);};
  answer=function(q){return /bản vẽ|ban ve|đội xưởng|doi xuong|làm lại|lam lai|an toàn|an toan|V[123]|LSX|NK-024/i.test(q)?source():oldAnswer(q);};
  copilot=function(m){oldCopilot(m);if(ids.includes(m.id))document.querySelectorAll('#copilot [data-action="ai-source"]').forEach(el=>el.textContent='TB-01 / V3 · kiểm soát '+session.rev);if(m.id==='M00'){const el=document.querySelectorAll('#copilot [data-action="ai-source"]')[1];if(el)el.textContent='KH-003 / TB-01 · kiểm soát '+session.rev;}};
  function downloadJSON(){const payload={prototype:true,version:'2.2',project:'MAU-01',exportedAt:new Date().toISOString(),scope:'Kiểm soát TB-01, xưởng và hiện trường. Ngân sách làm lại chưa ghi M16.',totals:totals(session),session};const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='UNESCO_Construction_AI_Kiem_soat_2.2.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  Object.assign(actions,{
    'dc-open':open,'dc-source':source,'dc-export':downloadJSON,
    'dc-go':el=>{closeDrawer();go(el.dataset.id);},
    insight:el=>ids.includes(state.id)||state.id==='M00'&&Number(el.dataset.index)===1?source():oldInsight(el),
    compare:()=>ids.includes(state.id)?source():oldCompare(),
    export:()=>ids.includes(state.id)?downloadJSON():oldExport(),
    'wf-history':()=>{oldHistory();$('#drawer').insertAdjacentHTML('beforeend','<div class="drawer-section"><h3>Kiểm soát bản vẽ · phiên riêng</h3>'+historyPanel()+btn('Xuất phiên kiểm soát','dc-export')+'</div>');},
    'dc-history':()=>form('Nhật ký kiểm soát bản vẽ',historyPanel()+`<div class="wf-buttons">${btn('Xuất phiên kiểm soát','dc-export')}${btn('Đặt lại kiểm soát mẫu','dc-reset')}</div>`),
    'dc-ack':()=>form('Đội xưởng tiếp nhận TB-01 V3',comparePanel()+roles('foreman')+btn('Xác nhận đã kiểm tra V3','dc-ack-confirm')),
    'dc-ack-confirm':()=>run({type:'acknowledge',team:'workshop',drawing:3,actor:$('#dcActor').value}),
    'dc-assessment':()=>form('Đánh giá phần dùng lại và làm lại',input('Số tấm dùng lại / 8 tấm','dcReuse',session.assessment.reuse??4,'number','min="0" max="8" step="1"')+input('Căn cứ kiểm tra kích thước, vân và liên kết','dcNote',session.assessment.note,'text','maxlength="500"')+'<p class="notice amber">Sửa đánh giá hủy duyệt kỹ thuật và ngân sách trước. Lệnh nháp phải lập lại theo đánh giá mới.</p>'+btn('Lưu đánh giá mẫu','dc-assessment-save',`data-version="${session.assessment.version}"`)),
    'dc-assessment-save':el=>run({type:'assessment-save',version:Number(el.dataset.version),reuse:$('#dcReuse').value.trim()===''?NaN:Number($('#dcReuse').value),note:$('#dcNote').value}),
    'dc-submit':()=>run({type:'assessment-submit',version:session.assessment.version}),
    'dc-technical':()=>form('Duyệt đánh giá kỹ thuật',roles()+btn('Xác nhận duyệt kỹ thuật','dc-technical-confirm',`data-version="${session.assessment.version}"`)),
    'dc-technical-confirm':el=>run({type:'assessment-approve',version:Number(el.dataset.version),actor:$('#dcActor').value}),
    'dc-budget':()=>form('Duyệt ngân sách làm lại mẫu',`<p class="notice">${totals(session).remake} tấm × 2,5 = ${fmt(totals(session).reworkCost)} triệu. Chỉ cho phép lệnh mẫu; chưa ghi chi phí M16.</p>`+roles()+btn('Xác nhận duyệt ngân sách','dc-budget-confirm',`data-version="${session.assessment.version}"`)),
    'dc-budget-confirm':el=>run({type:'rework-approve',version:Number(el.dataset.version),actor:$('#dcActor').value}),
    'dc-order':()=>run({type:'workorder-draft',version:session.assessment.version,drawing:3}),
    'dc-old-order':()=>run({type:'workorder-draft',version:session.assessment.version,drawing:2}),
    'dc-release':()=>form('Phát hành LSX-030 theo TB-01 V3',orderPanel()+roles()+btn('Xác nhận phát hành mẫu','dc-release-confirm',`data-version="${session.workOrder?.version}"`)),
    'dc-release-confirm':el=>run({type:'workorder-release',version:Number(el.dataset.version),actor:$('#dcActor').value}),
    'dc-safety':()=>form('Bằng chứng khắc phục AT-001',input('Ghi bằng chứng và kết quả khắc phục','dcEvidence','','text','maxlength="500"')+btn('Gửi quản lý kiểm tra mẫu','dc-safety-report')),
    'dc-safety-report':()=>run({type:'safety-report',evidence:$('#dcEvidence').value}),
    'dc-safety-close':()=>form('Kiểm tra độc lập AT-001',`<p class="dc-evidence">${esc(session.safety.evidence)}</p>`+roles()+btn('Xác nhận đã kiểm tra khắc phục','dc-safety-close-confirm')),
    'dc-safety-close-confirm':()=>run({type:'safety-close',actor:$('#dcActor').value}),
    'dc-journal':()=>form('Đối chiếu NK-024 theo V3',input('Kết quả kiểm tra tại hiện trường','dcNote','','text','maxlength="500"')+'<label class="dc-checkbox"><input type="checkbox" id="dcChecked"> Đã đối chiếu tại hiện trường với TB-01 V3</label>'+btn('Lưu kết quả đối chiếu mẫu','dc-journal-review')),
    'dc-journal-review':()=>run({type:'journal-review',drawing:3,checked:$('#dcChecked').checked,note:$('#dcNote').value}),
    'dc-journal-confirm':()=>form('Xác nhận NK-024',`<p class="dc-evidence">${esc(session.journal.note)}</p><p class="notice">Cần đóng AT-001 trước. Không tăng sản lượng hoặc nghiệm thu.</p>`+roles()+btn('Xác nhận nhật ký trong mẫu','dc-journal-confirm-save')),
    'dc-journal-confirm-save':()=>run({type:'journal-confirm',actor:$('#dcActor').value}),
    'dc-reset':()=>form('Đặt lại kiểm soát bản vẽ',`<p class="notice amber">Xóa riêng thử nghiệm bản vẽ, đánh giá xưởng và an toàn trong phiên này. Phiên tài chính và nháp công việc được giữ riêng.</p><div class="wf-buttons">${btn('Xuất trước khi đặt lại','dc-export')}${btn('Xác nhận đặt lại kiểm soát','dc-reset-confirm')}${btn('Hủy','close')}</div>`),
    'dc-reset-confirm':()=>{try{localStorage.removeItem(KEY);session=initial();warning='';render();open();feedback('Đã đặt lại riêng phiên kiểm soát.');}catch{feedback('Chưa xóa được phiên lưu. Dữ liệu đang được giữ nguyên.',true);}}
  });
  const style=document.createElement('style');style.textContent=`.dc-compare,.dc-team-grid,.dc-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:18px 0}.dc-compare article,.dc-team-grid article,.dc-stats>div{border:1px solid #d5e5e7;background:#f5faf9;border-radius:10px;padding:16px}.dc-compare small,.dc-stats small{display:block;font-size:12px;color:#516b79}.dc-compare h3{font-size:21px;margin:8px 0}.dc-compare p,.dc-evidence,.dc-checklist{font-size:14px;line-height:1.7;overflow-wrap:anywhere}.dc-compare .pill{margin-top:10px}.dc-team-grid strong{display:block;margin:10px 0;font-size:17px}.dc-team-grid span{font-size:14px}.dc-stats strong{display:block;font-size:21px;line-height:1.3;margin-top:8px}.dc-checklist{padding:12px 18px;list-style:none;background:#edf5fa;border-radius:8px}.dc-evidence{padding:12px;background:#eef5fa;border-left:3px solid #638fa4}.dc-checkbox{display:flex;gap:12px;align-items:flex-start;font-size:14px;line-height:1.6;margin:18px 0}.dc-checkbox input{width:20px;height:20px;flex-shrink:0}.drawer:has(#dcMessage){width:min(710px,100vw)}.drawer:has(#dcMessage) .btn{min-height:42px;font-size:13px}.drawer:has(#dcMessage) p{font-size:14px;line-height:1.7}.drawer:has(#dcMessage)>h2{font-size:24px}.drawer:has(#dcMessage) .notice{font-size:14px;line-height:1.7}.dc-team-grid .btn{margin-top:8px}@media(min-width:1500px){.dc-stats{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(max-width:600px){.dc-compare,.dc-team-grid{grid-template-columns:1fr}.dc-stats{gap:8px}.dc-stats>div{padding:12px}.dc-stats strong{font-size:18px}.dc-compare article,.dc-team-grid article{padding:14px}.drawer:has(#dcMessage){padding-bottom:85px}.wf-banner .wf-buttons .btn{flex:initial}}`;
  document.head.append(style);
  root.addEventListener('storage',e=>{if(e.key===KEY){const next=e.newValue?decode(e.newValue):initial();if(next){session=next;warning='';}else warning='Phiên kiểm soát ở thẻ khác không hợp lệ; giữ số liệu đang xem.';closeDrawer();render();toast('Đã nhận thay đổi phiên kiểm soát từ thẻ khác.');}});
  render();
})(typeof window !== 'undefined' ? window : globalThis);

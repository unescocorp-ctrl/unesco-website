/* UNESCO Construction AI 2.1 · Shared browser demo. No API or bank connection. */
(function (root) {
  'use strict';
  const round = n => Math.round((n + Number.EPSILON) * 100) / 100;
  const money = n => typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= 1000000000 && Math.abs(n - round(n)) < 0.000001;
  const copy = x => JSON.parse(JSON.stringify(x));
  const fail = text => { throw new Error(text); };
  const must = (condition, text) => { if (!condition) fail(text); };
  function initial() {
    return {schema: 21, rev: 0, actualOther: 500, remaining: 280, contract: 1000, scope: 100, signed: 100,
      advance: 20, retentionRate: 0.05,
      orders: [{id: 'PO-001', title: 'Vật tư công trình · đơn gốc', amount: 250, recognized: 100, status: 'approved', version: 1, creator: 'maker', approver: 'director'}],
      receipts: [{id: 'PT-001', ref: 'GB-2026-128', amount: 60}],
      amendment: {status: 'draft', version: 1, amount: 10}, acceptance: {status: 'draft', version: 1, amount: 10},
      events: [], requests: []};
  }
  function totals(s) {
    const approved = s.orders.filter(o => o.status === 'approved');
    const committed = round(approved.reduce((n, o) => n + o.amount - o.recognized, 0));
    const recognized = round(approved.reduce((n, o) => n + o.recognized, 0));
    const actual = round(s.actualOther + recognized), forecast = round(actual + committed + s.remaining);
    const retained = round(s.signed * s.retentionRate), received = round(s.receipts.reduce((n, r) => n + r.amount, 0));
    return {actual, recognized, committed, forecast, remaining: s.remaining, retained, received,
      due: round(s.signed - retained - s.advance - received), profit: round(s.contract - forecast), overBudget: round(forecast - 800)};
  }
  function valid(s) {
    if (!s || s.schema !== 21 || !Number.isSafeInteger(s.rev) || s.rev < 0 || !Array.isArray(s.orders) || !s.orders.length || s.orders.length > 200 || !Array.isArray(s.receipts) || s.receipts.length > 500 || !Array.isArray(s.events) || s.events.length > 1000 || !Array.isArray(s.requests) || s.requests.length > 1000) return false;
    if (![s.actualOther, s.remaining, s.contract, s.scope, s.signed, s.advance].every(money) || s.retentionRate !== .05 || s.signed > s.scope) return false;
    if (s.orders.some(o => typeof o.id !== 'string' || typeof o.title !== 'string' || o.title.length > 120 || !money(o.amount) || o.amount <= 0 || !money(o.recognized) || o.recognized > o.amount || !['draft','submitted','approved'].includes(o.status) || (o.status !== 'approved' && o.recognized !== 0) || !Number.isSafeInteger(o.version) || o.version < 1)) return false;
    if (new Set(s.orders.map(o => o.id)).size !== s.orders.length || s.receipts.some(r => typeof r.id !== 'string' || typeof r.ref !== 'string' || !/^[A-Z0-9][A-Z0-9._/-]{2,49}$/.test(r.ref) || !money(r.amount) || r.amount <= 0) || new Set(s.receipts.map(r => r.ref)).size !== s.receipts.length) return false;
    for (const o of [s.amendment, s.acceptance]) if (!o || !['draft','submitted','approved'].includes(o.status) || o.amount !== 10 || !Number.isSafeInteger(o.version) || o.version < 1) return false;
    return totals(s).due >= 0 && s.events.every(e => e && typeof e.label === 'string' && e.label.length <= 300 && typeof e.module === 'string' && typeof e.at === 'string') && s.requests.every(x => typeof x === 'string' && x.length <= 100);
  }
  function decode(raw) { try { const s = JSON.parse(raw); return valid(s) ? s : null; } catch { return null; } }
  function approve(actor, amount) {
    must(actor !== 'maker', 'Người lập không được tự duyệt hồ sơ.');
    must(actor !== 'bot', 'BOT chỉ đề xuất; không có quyền ký duyệt.');
    must(['manager', 'director'].includes(actor), 'Chọn người duyệt hợp lệ.');
    must(actor === 'director' || amount <= 50, 'Vượt hạn mức 50 triệu: chuyển Giám đốc duyệt.');
  }
  function reduce(before, cmd) {
    try {
      must(valid(before), 'Bộ dữ liệu mẫu không hợp lệ. Hãy đặt lại dữ liệu mẫu.');
      must(cmd && typeof cmd.requestId === 'string' && cmd.requestId.length > 0 && cmd.requestId.length <= 100, 'Thiếu mã yêu cầu.');
      must(!before.requests.includes(cmd.requestId), 'Yêu cầu này đã được xử lý; không ghi lần hai.');
      must(cmd.rev === before.rev, 'Dữ liệu đã đổi phiên bản. Mở lại hồ sơ trước khi xử lý.');
      must(!cmd.offline, 'Đang ngoại tuyến mẫu. Chỉ xem dữ liệu hoặc lưu nháp; chưa xác nhận hiệu lực mới.');
      must(before.events.length < 1000, 'Phiên mẫu đã đủ 1.000 thao tác. Xuất dữ liệu rồi đặt lại để thử tiếp.');
      const s = copy(before); let label = '', moduleId = 'M08';
      const order = () => { const o = s.orders.find(x => x.id === cmd.id); must(o, 'Không tìm thấy đơn mua.'); must(o.version === cmd.version, 'Phiên bản đơn đã đổi. Hãy mở lại.'); return o; };
      switch (cmd.type) {
        case 'order-create':
          must(s.orders.length < 200, 'Phiên mẫu tối đa 200 đơn mua.');
          must(money(cmd.amount) && cmd.amount > 0 && cmd.amount <= s.remaining, 'Giá trị đơn phải lớn hơn 0 và trong phần chi phí chưa cam kết.');
          must(typeof cmd.title === 'string' && cmd.title.trim().length > 0 && cmd.title.trim().length <= 120, 'Nhập tên đơn mua, tối đa 120 ký tự.');
          s.orders.push({id: 'PO-' + String(s.orders.length + 1).padStart(3, '0'), title: cmd.title.trim(), amount: cmd.amount, recognized: 0, status: 'draft', version: 1, creator: 'maker'});
          label = 'Lập nháp ' + s.orders.at(-1).id + ' · ' + cmd.amount + ' triệu'; break;
        case 'order-submit': {
          const o = order(); must(o.status === 'draft', 'Chỉ trình đơn đang ở bản nháp.'); o.status = 'submitted'; o.version++; label = 'Trình duyệt ' + o.id; break;
        }
        case 'order-edit': {
          const o = order(); must(o.recognized === 0, 'Đơn đã ghi nhận chi phí: giữ lịch sử, không sửa trực tiếp.');
          const available = s.remaining + (o.status === 'approved' ? o.amount : 0);
          must(money(cmd.amount) && cmd.amount > 0 && cmd.amount <= available, 'Giá trị mới phải trong phần chưa cam kết.');
          if (o.status === 'approved') s.remaining = round(s.remaining + o.amount);
          o.amount = cmd.amount; o.status = 'draft'; delete o.approver; o.version++;
          label = 'Sửa ' + o.id + ' V' + o.version + ' · phải trình duyệt lại'; break;
        }
        case 'order-approve': {
          const o = order(); must(o.status === 'submitted', 'Chỉ duyệt đơn đã được trình.'); approve(cmd.actor, o.amount);
          must(o.amount <= s.remaining, 'Cam kết đã thay đổi; không đủ phần chi phí còn lại.');
          s.remaining = round(s.remaining - o.amount); o.status = 'approved'; o.approver = cmd.actor; o.version++;
          label = 'Duyệt ' + o.id + ' · chuyển ' + o.amount + ' triệu từ chưa cam kết sang cam kết'; break;
        }
        case 'cost-recognize': {
          const o = order(); must(o.status === 'approved', 'Đơn chưa duyệt không tạo chi phí trong phiên mẫu.');
          must(money(cmd.amount) && cmd.amount > 0 && cmd.amount <= round(o.amount - o.recognized), 'Số ghi nhận phải trong cam kết còn mở của đơn.');
          o.recognized = round(o.recognized + cmd.amount); o.version++;
          label = 'Ghi nhận chi phí ' + o.id + ' · ' + cmd.amount + ' triệu; giảm cam kết tương ứng'; moduleId = 'M16'; break;
        }
        case 'amendment-submit':
          must(s.amendment.status === 'draft', 'Phụ lục đã được trình.'); s.amendment.status = 'submitted'; s.amendment.version++; label = 'Trình phụ lục PL-001 · thêm 10 m² / 10 triệu'; moduleId = 'M05'; break;
        case 'amendment-approve':
          must(s.amendment.status === 'submitted', 'Phải trình phụ lục trước khi duyệt.'); approve(cmd.actor, 10);
          must(cmd.actor === 'director', 'Phụ lục hợp đồng cần Giám đốc trong chính sách mẫu.');
          s.amendment.status = 'approved'; s.amendment.version++; s.contract = round(s.contract + 10); s.scope = round(s.scope + 10);
          label = 'Duyệt PL-001 · hợp đồng 1.010 triệu; chưa tăng nghiệm thu hoặc tiền thu'; moduleId = 'M05'; break;
        case 'acceptance-submit':
          must(s.acceptance.status === 'draft', 'Biên bản bổ sung đã được trình.');
          must(s.amendment.status === 'approved' && s.signed + 10 <= s.scope, 'Chưa có phụ lục hiệu lực cho 10 m² vượt phạm vi.');
          s.acceptance.status = 'submitted'; s.acceptance.version++; label = 'Trình NT-002 · 10 m² đã đạt kiểm tra nội bộ mẫu'; moduleId = 'M14'; break;
        case 'acceptance-approve':
          must(s.acceptance.status === 'submitted', 'Phải trình biên bản trước khi xác nhận.'); approve(cmd.actor, 10);
          must(s.signed + 10 <= s.scope, 'Khối lượng vượt phạm vi được duyệt.');
          s.acceptance.status = 'approved'; s.acceptance.version++; s.signed = round(s.signed + 10);
          label = 'Xác nhận NT-002 trong mô phỏng · nghiệm thu 110 triệu; giữ lại 5,5 triệu'; moduleId = 'M14'; break;
        case 'receipt-add': {
          must(typeof cmd.ref === 'string', 'Nhập mã giao dịch.');
          const ref = cmd.ref.trim().toUpperCase(); must(/^[A-Z0-9][A-Z0-9._/-]{2,49}$/.test(ref), 'Mã giao dịch 3–50 ký tự chữ, số hoặc . _ / -; không có khoảng trắng.');
          must(!s.receipts.some(r => r.ref === ref), 'Mã giao dịch đã phân bổ. Đổi số phiếu cũng không tạo khoản thu mới.');
          must(money(cmd.amount) && cmd.amount > 0 && cmd.amount <= totals(s).due, 'Khoản thu phải lớn hơn 0 và không vượt công nợ còn thu.');
          s.receipts.push({id: 'PT-' + String(s.receipts.length + 1).padStart(3,'0'), ref, amount: cmd.amount});
          label = 'Phân bổ ' + ref + ' · ' + cmd.amount + ' triệu vào công nợ nghiệm thu'; moduleId = 'M15'; break;
        }
        default: fail('Thao tác không được hỗ trợ.');
      }
      s.rev++; s.requests.push(cmd.requestId);
      s.events.push({module: moduleId, label, at: new Date().toISOString(), rev: s.rev});
      must(valid(s), 'Thao tác làm mất cân đối số liệu, đã chặn.');
      return {ok: true, state: s, label};
    } catch (e) { return {ok: false, state: before, error: e.message}; }
  }
  const engine = {initial, totals, valid, decode, reduce};
  if (typeof module === 'object' && module.exports) module.exports = engine;
  root.ConstructionWorkflow = engine;
  if (!root.document || typeof UNESCO_DESIGN === 'undefined') return;

  const KEY = 'unesco-construction-workflow-2.1';
  let session = initial(), warning = '';
  try { const raw = localStorage.getItem(KEY); if (raw) { const saved = decode(raw); if (saved) session = saved; else warning = 'Dữ liệu mẫu lưu trước đó không hợp lệ. Đang hiển thị bộ mẫu gốc; hãy xuất hoặc đặt lại trước khi thử tiếp.'; } } catch { warning = 'Trình duyệt không cho lưu lâu dài; phiên thử chỉ được giữ khi trang còn mở.'; }
  const fmt = n => Number(n).toLocaleString('vi-VN', {maximumFractionDigits: 2});
  const textStatus = {draft:'Bản nháp',submitted:'Chờ duyệt',approved:'Đã duyệt'};
  const original = new Map(modules.map(m => [m.id, copy(m)]));
  const baseRender = render, baseWidget = widget, baseOverview = overview, baseAudit = auditContent, baseTrace = trace, baseCreate = create, baseAnswer = answer, baseDetail = detail, baseInsight = actions.insight, baseCopilot = copilot;
  const related = ['M00','M05','M08','M14','M15','M16','M19'];
  const button = (label, action, extra = '', disabled = false) => `<button class="btn ${action === 'workflow' ? 'primary' : 'secondary'}" data-action="${action}" ${extra} ${disabled ? 'disabled' : ''}>${esc(label)}</button>`;
  const field = (label, id, value, type = 'number', extra = '') => `<label class="wf-field" for="${id}">${esc(label)}<input id="${id}" type="${type}" value="${esc(value)}" ${type==='number'?'min="0.01" step="0.01"':''} ${extra}></label>`;
  const actor = () => `<label class="wf-field" for="wfActor">Người xử lý trong mô phỏng<select id="wfActor"><option value="manager">Minh Khoa · Quản lý · hạn mức 50 triệu</option><option value="director">Giám đốc · duyệt hợp đồng và vượt hạn mức</option><option value="maker">Hoài An · Người lập (thử tự duyệt)</option><option value="bot">BOT · Chỉ đề xuất (thử chặn)</option></select></label>`;
  function kpis() { const t = totals(session); return `<div class="wf-kpis"><div><small>Thực tế</small><strong>${fmt(t.actual)} tr</strong></div><div><small>Cam kết còn mở</small><strong>${fmt(t.committed)} tr</strong></div><div><small>Dự báo hoàn thành</small><strong>${fmt(t.forecast)} tr</strong></div><div><small>Còn phải thu</small><strong>${fmt(t.due)} tr</strong></div></div>`; }
  function sync() {
    for (const id of related) { const m = modules.find(x => x.id === id), b = original.get(id); m.metrics = copy(b.metrics); m.table = copy(b.table); m.insights = copy(b.insights); }
    const t = totals(session), d = modules[0];
    d.metrics[1] = {label:'Dự báo khi hoàn thành',value:fmt(t.forecast)+' triệu',delta:'Vượt ngân sách '+fmt(t.overBudget)+' triệu',tone:'red'};
    d.metrics[2] = {label:'Công nợ còn phải thu',value:fmt(t.due)+' triệu',delta:'Theo nghiệm thu và các khoản đã phân bổ',tone:'blue'};
    const costInsight = {title: (t.profit < 0 ? 'Cần đối chiếu lỗ dự báo ' : 'Lãi gộp dự báo ') + fmt(Math.abs(t.profit))+' triệu',body:`Dự báo ${fmt(t.forecast)} triệu so với hợp đồng có hiệu lực ${fmt(session.contract)} triệu. Thực tế ${fmt(t.actual)}; cam kết mở ${fmt(t.committed)}; chưa cam kết ${fmt(t.remaining)}.`,tone:t.profit<0?'red':'green',action:'Xem căn cứ phiên mẫu'};
    d.insights[0] = costInsight; d.table.rows[0][2] = 'Lãi gộp dự báo '+fmt(t.profit)+' triệu'; d.table.rows[2][2] = 'Còn thu '+fmt(t.due)+' triệu'; d.table.rows[2][0] = (session.acceptance.status==='approved'?'NT-001 + NT-002':'NT-001')+' · Thu tiền công trình';
    const set = (id, metrics, tableData) => { const m=modules.find(x=>x.id===id); m.metrics=metrics.map(([label,value,delta,tone])=>({label,value,delta,tone:tone||'green'})); if(tableData)m.table=tableData; };
    set('M08', [['Đơn mua trong phiên',String(session.orders.length),'Gồm đơn gốc và đơn vừa lập'],['Cam kết còn mở',fmt(t.committed)+' tr','Chỉ đơn đã duyệt','blue'],['Chưa cam kết',fmt(t.remaining)+' tr','Giảm khi duyệt đơn mua'],['Đã ghi từ đơn',fmt(t.recognized)+' tr','Đã nằm trong chi phí thực tế']], {title:'Đơn mua liên thông',columns:['Đơn mua','Giá trị / triệu','Đã ghi / triệu','Phiên bản','Trạng thái'],rows:session.orders.map(o=>[o.id+' · '+o.title,fmt(o.amount),fmt(o.recognized),'V'+o.version,textStatus[o.status]])});
    set('M05', [['Hợp đồng hiệu lực',fmt(session.contract)+' tr','Cùng cơ sở chưa thuế'],['Phạm vi được ký',fmt(session.scope)+' m²','Phụ lục tăng phạm vi có kiểm soát','blue'],['Phụ lục PL-001','10 tr',textStatus[session.amendment.status],'amber'],['Lãi gộp dự báo',fmt(t.profit)+' tr','Hợp đồng trừ dự báo',t.profit<0?'red':'green']]);
    modules.find(x=>x.id==='M05').table = {title:'Hợp đồng và phụ lục phiên mẫu',columns:['Hồ sơ','Giá trị / triệu','Phạm vi','Phiên bản','Trạng thái'],rows:[['HĐ-001',fmt(session.contract),fmt(session.scope)+' m²','Cơ sở + phụ lục có hiệu lực','Đã duyệt'],['PL-001', '10','Thêm 10 m²','V'+session.amendment.version,textStatus[session.amendment.status]]]};
    set('M14', [['Đã ký lũy kế',fmt(session.signed)+' m²','Không vượt phạm vi đã duyệt'],['Trần còn được ký',fmt(session.scope-session.signed)+' m²','Theo hợp đồng và phụ lục','blue'],['Giá trị nghiệm thu',fmt(session.signed)+' tr','Đơn giá mẫu 1 triệu / m²'],['Tiền giữ lại',fmt(t.retained)+' tr','5% giá trị được ký','amber']], {title:'Biên bản nghiệm thu phiên mẫu',columns:['Biên bản','Khối lượng','Giá trị / triệu','Căn cứ','Trạng thái'],rows:[['NT-001','100 m²','100','HĐ-001','Đã ký mẫu'],['NT-002','10 m²','10','PL-001',session.acceptance.status==='approved'?'Đã ký mẫu':textStatus[session.acceptance.status]]]});
    set('M15', [['Nghiệm thu được ký',fmt(session.signed)+' tr','Nguồn M14'],['Tiền giữ lại',fmt(t.retained)+' tr','5% theo thỏa thuận mẫu','amber'],['Đã thu trong đợt',fmt(t.received)+' tr','Tách riêng thu hồi ứng 20 triệu','blue'],['Còn phải thu',fmt(t.due)+' tr','Trừ giữ lại, thu hồi ứng và tiền thu']], {title:'Giao dịch đã phân bổ trong phiên',columns:['Phiếu thu','Mã giao dịch','Giá trị / triệu','Phân bổ','Trạng thái'],rows:session.receipts.map(r=>[r.id,r.ref,fmt(r.amount),'Nghiệm thu MAU-01','Đã phân bổ'])});
    const f = modules.find(x=>x.id==='M15'); f.insights[0]={title:'Còn phải thu '+fmt(t.due)+' triệu',body:`${fmt(session.signed)} − ${fmt(t.retained)} giữ lại − 20 thu hồi ứng − ${fmt(t.received)} đã thu = ${fmt(t.due)} triệu.`,tone:'blue',action:'Phân bổ khoản thu mẫu'};
    set('M16', [['Chi phí thực tế',fmt(t.actual)+' tr','Đã bao gồm chi phí từ đơn mua'],['Cam kết còn mở',fmt(t.committed)+' tr','Chỉ cộng phần chưa ghi nhận','blue'],['Dự báo hoàn thành',fmt(t.forecast)+' tr','Thực tế + cam kết + chưa cam kết'],['Lãi gộp dự báo',fmt(t.profit)+' tr','Hợp đồng hiệu lực '+fmt(session.contract)+' triệu',t.profit<0?'red':'green']], {title:'Căn cứ dự báo trong phiên',columns:['Thành phần','Giá trị / triệu','Nguồn','Phạm vi','Trạng thái'],rows:[['Thực tế',fmt(t.actual),'500 chi phí khác + '+fmt(t.recognized)+' từ đơn','MAU-01','Đã ghi mẫu'],['Cam kết mở',fmt(t.committed),'Đơn mua đã duyệt trừ đã ghi','M08','Đã đối chiếu'],['Chưa cam kết',fmt(t.remaining),'Phần việc còn lại trong ngân sách dự báo','M16','Cần rà soát']]});
    modules.find(x=>x.id==='M16').insights[0] = costInsight;
    modules.find(x=>x.id==='M16').insights[1] = {title:'Cam kết còn mở '+fmt(t.committed)+' triệu',body:'Phần đã ghi từ đơn là '+fmt(t.recognized)+' triệu, đã nằm trong thực tế. Khi ghi thêm từ đơn, cam kết giảm cùng số tiền.',tone:'blue',action:'Đối chiếu đơn mua'};
    modules.find(x=>x.id==='M08').insights = [
      {title:session.orders.filter(o=>o.status==='submitted').length+' đơn đang chờ duyệt',body:'Chỉ đơn đã duyệt được đưa vào cam kết. Phần chưa cam kết còn '+fmt(t.remaining)+' triệu.',tone:'blue',action:'Xem đơn mua trong phiên'},
      {title:'Kiểm người duyệt và phiên bản đơn',body:'Bản mẫu kiểm hạn mức từng đơn: quản lý 50 triệu, vượt mức cần Giám đốc. Người lập và BOT không duyệt. Sửa tiền phải trình lại.',tone:'amber',action:'Thử quy tắc phê duyệt'}];
    modules.find(x=>x.id==='M05').insights[0]={title:'PL-001 · '+textStatus[session.amendment.status],body:'Hợp đồng hiệu lực '+fmt(session.contract)+' triệu, phạm vi '+fmt(session.scope)+' m². Nghiệm thu và tiền thu được cập nhật ở bước riêng.',tone:'blue',action:'Xem phụ lục'};
    modules.find(x=>x.id==='M05').insights[1]={title:'Nghiệm thu và thu tiền là hai bước riêng',body:'Giá trị đã ký '+fmt(session.signed)+' triệu; đã thu '+fmt(t.received)+' triệu và thu hồi ứng 20 triệu. Công nợ còn '+fmt(t.due)+' triệu.',tone:'blue',action:'Đối chiếu căn cứ công nợ'};
    modules.find(x=>x.id==='M14').insights[0]={title:'Còn được ký '+fmt(session.scope-session.signed)+' m² trong phạm vi',body:'Đã ký '+fmt(session.signed)+' m² / phạm vi '+fmt(session.scope)+' m². NT-002: '+textStatus[session.acceptance.status]+'. Chưa ký không tạo công nợ.',tone:'blue',action:'Xem nghiệm thu bổ sung'};
    modules.find(x=>x.id==='M14').insights[1]={title:'Giữ lại theo nghiệm thu '+fmt(t.retained)+' triệu',body:'Tỷ lệ giữ lại mẫu 5%. Xác nhận NT-002 cần phụ lục hiệu lực và hồ sơ đã đủ chữ ký; BOT không ký thay.',tone:'amber',action:'Xem điều kiện xác nhận'};
    modules.find(x=>x.id==='M15').insights[1]={title:session.receipts.length+' giao dịch đã phân bổ',body:'Tiền thu '+fmt(t.received)+' triệu; giữ lại '+fmt(t.retained)+' triệu; ứng đã thu hồi 20 triệu. Giao dịch đã dùng không được phân bổ lần hai.',tone:'blue',action:'Kiểm mã giao dịch'};
  }
  function formula() { const t=totals(session); return `<div class="wf-formula"><p><b>Dự báo:</b> ${fmt(t.actual)} + ${fmt(t.committed)} + ${fmt(t.remaining)} = <b>${fmt(t.forecast)} triệu</b></p><p><b>Lãi gộp:</b> ${fmt(session.contract)} − ${fmt(t.forecast)} = <b>${fmt(t.profit)} triệu</b></p><p><b>Còn thu:</b> ${fmt(session.signed)} − ${fmt(t.retained)} − 20 − ${fmt(t.received)} = <b>${fmt(t.due)} triệu</b></p></div>`; }
  function panel(id) {
    const t=totals(session);
    if (id==='M08'||id==='M16') return `<div class="wf-block"><h3>Mua hàng và giá thành</h3><p>Đơn mới lấy từ phần việc chưa cam kết. Ghi chi phí từ đơn làm tăng thực tế và giảm cam kết cùng số tiền.</p>${session.orders.map(o=>`<article class="wf-order"><div class="wf-line"><strong>${esc(o.id)} · ${esc(o.title)}</strong>${badge(textStatus[o.status])}</div><p>V${o.version} · Giá trị ${fmt(o.amount)} · Đã ghi ${fmt(o.recognized)} · Còn mở ${fmt(o.amount-o.recognized)} triệu</p><div class="wf-buttons">${o.status==='draft'?button('Trình duyệt','wf-submit',`data-id="${o.id}"`):o.status==='submitted'?button('Duyệt đơn','wf-approve',`data-id="${o.id}"`):button('Ghi nhận chi phí','wf-recognize',`data-id="${o.id}"`,o.recognized>=o.amount)}${o.recognized===0?button('Sửa giá trị','wf-edit',`data-id="${o.id}"`):''}</div></article>`).join('')}<div class="wf-buttons">${button('Lập đơn mua mẫu','wf-new')}${button('Xem M16','wf-go','data-id="M16"')}${button('Xem M08','wf-go','data-id="M08"')}</div></div>`;
    if (id==='M05'||id==='M14') return `<div class="wf-block"><h3>Phụ lục và nghiệm thu bổ sung</h3><p>10 m² đã đạt kiểm tra nội bộ mẫu cần phụ lục có hiệu lực trước khi ký thêm. Đơn giá 1 triệu/m², giữ lại 5%.</p><article class="wf-order"><div class="wf-line"><strong>PL-001 · Tăng phạm vi 10 m²</strong>${badge(textStatus[session.amendment.status])}</div><p>Duyệt phụ lục chỉ tăng hợp đồng và phạm vi; chưa tăng nghiệm thu hoặc tiền thu.</p>${session.amendment.status==='draft'?button('Trình phụ lục','wf-amend-submit'):session.amendment.status==='submitted'?button('Duyệt phụ lục','wf-amend-approve'):badge('Đã có hiệu lực trong phiên mẫu')}</article><article class="wf-order"><div class="wf-line"><strong>NT-002 · Ký thêm 10 m²</strong>${badge(textStatus[session.acceptance.status])}</div><p>Đã ký ${fmt(session.signed)} / phạm vi ${fmt(session.scope)} m². Còn được ký ${fmt(session.scope-session.signed)} m².</p>${session.acceptance.status==='draft'?button('Trình nghiệm thu bổ sung','wf-accept-submit'):session.acceptance.status==='submitted'?button('Xác nhận ký mẫu','wf-accept-approve'):badge('Đã ký mẫu · đã cập nhật công nợ')}</article>${button('Xem công nợ M15','wf-go','data-id="M15"')}</div>`;
    if(id==='M15')return `<div class="wf-block"><h3>Phân bổ tiền thu</h3><p>Ghi nhận khoản thu mẫu trên phần công nợ đã đủ điều kiện. Giữ lại ${fmt(t.retained)} triệu và thu hồi ứng 20 triệu được tách riêng.</p><div class="wf-big">Còn phải thu <strong>${fmt(t.due)} triệu</strong></div><div class="wf-buttons">${button('Phân bổ khoản thu mẫu','wf-receipt','',t.due<=0)}${button('Thử mã giao dịch đã dùng','wf-duplicate')}${button('Xem nghiệm thu M14','wf-go','data-id="M14"')}</div><p class="wf-muted">Mã giao dịch mới chỉ được dùng một lần, kể cả khi đổi số phiếu hoặc tải lại trang.</p></div>`;
    return `<div class="wf-block"><h3>Một phiên dữ liệu cho nhiều phân hệ</h3><p>Thử từ đơn mua đến chi phí, hoặc từ phụ lục đến nghiệm thu và tiền thu. M00, M05, M08, M14, M15, M16 dùng cùng dữ liệu.</p><div class="wf-buttons">${button('Mua hàng → Giá thành','wf-go','data-id="M08"')}${button('Phụ lục → Nghiệm thu','wf-go','data-id="M05"')}${button('Theo dõi công nợ','wf-go','data-id="M15"')}</div></div>`;
  }
  function eventsHtml() { return session.events.length?`<ol class="wf-events">${session.events.slice(-20).reverse().map(e=>`<li><span>${esc(e.module)} · phiên ${e.rev} · ${esc(new Date(e.at).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}))}</span><p>${esc(e.label)}</p></li>`).join('')}</ol>`:'<p class="wf-muted">Chưa có thao tác mới. Bộ mẫu gốc là nguồn đối chiếu ban đầu.</p>'; }
  function workbench() { openDrawer('Luồng liên thông · '+current().name,'Phiên mẫu 2.1 · dữ liệu lưu trên trình duyệt · không kết nối máy chủ',`<div id="wfMessage" role="status" aria-live="polite"></div>${kpis()}${formula()}${panel(state.id)}<div class="drawer-section"><h3>Lịch sử phiên mẫu</h3>${eventsHtml()}</div><div class="wf-buttons">${button('Xuất dữ liệu phiên','wf-export')}${button('Đặt lại dữ liệu mẫu','wf-reset')}</div>`); }
  function message(msg, error=false) { let el=$('#wfMessage'); if(!el){toast(msg);return;} el.className='notice'+(error?' amber':''); el.textContent=msg; el.scrollIntoView({block:'nearest'}); }
  function run(cmd) {
    try { const raw=localStorage.getItem(KEY), fresh=raw&&decode(raw); if(fresh&&JSON.stringify(fresh)!==JSON.stringify(session)){session=fresh;render();workbench();message('Phiên mẫu đã đổi ở thẻ khác. Đã tải số liệu mới; hãy mở lại thao tác.',true);return false;} } catch {}
    const result=reduce(session,{...cmd,rev:session.rev,offline:state.offline,requestId:root.crypto?.randomUUID?.()||Date.now()+'-'+Math.random()});
    if(!result.ok){message(result.error,true);return false;}
    session=result.state;
    try{localStorage.setItem(KEY,JSON.stringify(session));warning='';}catch{warning='Không lưu được phiên khi đóng trang. Hãy xuất dữ liệu nếu cần giữ kết quả.';}
    render();workbench();message(result.label);return true;
  }
  function form(title, html) {openDrawer(title,'Dữ liệu mẫu · số tiền tính bằng triệu đồng',`<div id="wfMessage" role="status" aria-live="polite"></div>${html}`);}
  function source(index=0) { if(!related.includes(state.id)||state.id==='M19'||(state.id==='M00'&&index===1)) return baseTrace(index); openDrawer('Căn cứ số liệu liên thông','MAU-01 · phiên '+session.rev+' · cập nhật theo thao tác trong trình duyệt',`${kpis()}${formula()}<div class="drawer-section"><h3>Phân biệt nguồn và phép tính</h3><p>Thực tế gốc gồm 500 triệu chi phí khác và 100 triệu đã ghi từ PO-001. Danh sách đơn mua ở M08 cung cấp cam kết còn mở. M14 cung cấp nghiệm thu được ký; M15 giữ từng mã giao dịch đã phân bổ.</p><p>Phần chi phí chưa cam kết còn ${fmt(totals(session).remaining)} triệu là giả định dự báo, cần người phụ trách xác minh khi áp dụng thực tế.</p></div>${eventsHtml()}${button('Mở luồng liên thông','workflow')}`); }
  function exportData() {
    const m=current();const csv=[m.table.columns,...m.table.rows].map(row=>row.map(v=>{let cell=String(v);if(/^[=+@\-\t\r]/.test(cell))cell="'"+cell;return '"'+cell.replaceAll('"','""')+'"';}).join(',')).join('\r\n');
    download('\uFEFF'+csv,'UNESCO_'+m.id+'_Phien_mau_2.1.csv','text/csv;charset=utf-8');toast('Đã xuất bảng hiện tại dạng CSV, có thể mở bằng Excel.');
  }
  function download(content,name,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

  overview=function(){const t=totals(session);return baseOverview().replace('Dự báo lỗ 30 triệu',(t.profit<0?'Dự báo lỗ ':'Lãi gộp dự báo ')+fmt(Math.abs(t.profit))+' triệu');};
  widget=function(m){return ['M05','M08','M14','M15','M16'].includes(m.id)?shellCard('Luồng liên thông đang thử','Phiên '+session.rev+' · cùng số liệu trên các phân hệ',formula()+panel(m.id)):baseWidget(m);};
  auditContent=function(m){if(related.includes(m.id)&&state.tab===m.tabs.length-1)return shellCard('Nhật ký phiên mẫu','Chỉ các thao tác thành công được ghi vào lịch sử',eventsHtml());return baseAudit(m);};
  copilot=function(m){baseCopilot(m);if(related.includes(m.id)&&m.id!=='M19')document.querySelectorAll('#copilot [data-action="ai-source"]').forEach((el,i)=>{if(m.id==='M00'&&i===1)return;el.textContent=(m.id==='M00'?'GT-001 / M16':'Nguồn phiên mẫu / '+m.id)+' · phiên '+session.rev;});};
  render=function(){sync();baseRender();const heading=$('#main .tabs');const bar=document.createElement('section');bar.className='wf-banner';bar.setAttribute('aria-label','Phiên dữ liệu liên thông');bar.innerHTML=`<div><b>Phiên liên thông 2.1</b><span>MAU-01 · ${session.events.length} thao tác · lưu trên thiết bị</span></div><div class="wf-buttons">${button('Thử luồng liên thông','workflow')}${button('Nhật ký','wf-history')}${/^https?:$/.test(location.protocol)?'<a class="btn" href="unesco-construction-ui-2.1.zip" download>Tải bản ZIP</a>':''}</div>`;heading.after(bar);if(warning){const note=document.createElement('p');note.className='notice amber';note.textContent=warning;bar.after(note);} const footer=$('.sidebar-bottom small');if(footer)footer.textContent='Giao diện 2.1 · dữ liệu mẫu'; const statusSpans=document.querySelectorAll('.statusbar>span');if(statusSpans[0])statusSpans[0].textContent='MAU-01 · Giao diện 2.1 · Phiên '+session.rev;if(statusSpans[1])statusSpans[1].textContent='Dữ liệu mẫu lưu trên thiết bị · GMT+7';const prompt=$('#copilot .prompt');if(prompt&&state.id==='M15')prompt.innerHTML='<span>↗</span>Vì sao còn phải thu '+fmt(totals(session).due)+' triệu?';};
  trace=function(index){return related.includes(state.id)?source(index):baseTrace(index);};
  create=function(){if(state.id==='M08')return actions['wf-new']();if(['M05','M14','M15','M16'].includes(state.id))return workbench();return baseCreate();};
  detail=function(row){if(['M05','M08','M14','M15','M16'].includes(state.id))return workbench();return baseDetail(row);};
  answer=function(q){if(/(chi ph[ií]|gi[aá] th[aà]nh|c[oô]ng n[oợ]|ph[aả]i thu|d[oò]ng ti[eề]n|d[uự] b[aá]o|l[aã]i|l[oỗ])/i.test(q))return sourceForQuestion();return baseAnswer(q);};
  function sourceForQuestion(){const t=totals(session);openDrawer('Số liệu phiên liên thông hiện tại','Câu trả lời theo quy tắc từ dữ liệu mẫu · phiên '+session.rev,`${kpis()}${formula()}<div class="notice">Dự báo và công nợ lấy từ cùng bộ dữ liệu phiên. Đây là phép tính theo quy tắc, chưa gọi mô hình AI.</div>${button('Mở luồng liên thông','workflow')}`);}
  Object.assign(actions,{
    workflow:workbench,trace:()=>source(0),calculator:workbench,export:exportData,
    insight:el=>related.includes(state.id)&&state.id!=='M19'&&(state.id!=='M00'||Number(el.dataset.index)===0)?workbench():baseInsight(el),
    'wf-go':el=>{closeDrawer();go(el.dataset.id);},
    'wf-history':()=>form('Nhật ký phiên liên thông',eventsHtml()+`<div class="wf-buttons">${button('Xuất dữ liệu phiên','wf-export')}${button('Đặt lại dữ liệu mẫu','wf-reset')}</div>`),
    'wf-new':()=>form('Lập đơn mua mẫu',`<p class="notice">Nguồn: phần việc chưa cam kết còn ${fmt(totals(session).remaining)} triệu. Nháp chưa tác động dự báo.</p>${field('Tên đơn mua','wfTitle','Vật tư hoàn thiện mẫu','text','maxlength="120"')}${field('Giá trị đơn / triệu','wfAmount',30)}${button('Lưu đơn mẫu','wf-save-order')}`),
    'wf-save-order':()=>run({type:'order-create',title:$('#wfTitle').value,amount:Number($('#wfAmount').value)}),
    'wf-submit':el=>{const o=session.orders.find(o=>o.id===el.dataset.id);run({type:'order-submit',id:o.id,version:o.version});},
    'wf-approve':el=>{const o=session.orders.find(o=>o.id===el.dataset.id);form('Duyệt '+o.id+ ' · V'+o.version,`<p class="notice">Giá trị ${fmt(o.amount)} triệu. Người lập: Hoài An. Người lập và BOT không được duyệt.</p>${actor()}${button('Xác nhận duyệt mẫu','wf-confirm-approve',`data-id="${o.id}" data-version="${o.version}"`)}`);},
    'wf-confirm-approve':el=>run({type:'order-approve',id:el.dataset.id,version:Number(el.dataset.version),actor:$('#wfActor').value}),
    'wf-edit':el=>{const o=session.orders.find(o=>o.id===el.dataset.id);form('Sửa '+o.id,`<p class="notice amber">Sửa giá trị làm mất hiệu lực phê duyệt cũ. Đơn trở lại bản nháp và phải trình duyệt lại.</p>${field('Giá trị mới / triệu','wfAmount',o.amount)}${button('Lưu phiên bản mới','wf-confirm-edit',`data-id="${o.id}" data-version="${o.version}"`)}`);},
    'wf-confirm-edit':el=>run({type:'order-edit',id:el.dataset.id,version:Number(el.dataset.version),amount:Number($('#wfAmount').value)}),
    'wf-recognize':el=>{const o=session.orders.find(o=>o.id===el.dataset.id);form('Ghi nhận chi phí từ '+o.id,`<p class="notice">Còn mở ${fmt(o.amount-o.recognized)} triệu. Tổng dự báo không tăng khi chỉ chuyển từ cam kết sang thực tế.</p>${field('Chi phí ghi nhận / triệu','wfAmount',Math.min(50,o.amount-o.recognized))}${button('Ghi nhận mẫu','wf-confirm-cost',`data-id="${o.id}" data-version="${o.version}"`)}`);},
    'wf-confirm-cost':el=>run({type:'cost-recognize',id:el.dataset.id,version:Number(el.dataset.version),amount:Number($('#wfAmount').value)}),
    'wf-amend-submit':()=>run({type:'amendment-submit'}),
    'wf-amend-approve':()=>form('Duyệt phụ lục PL-001',actor()+button('Duyệt phụ lục mẫu','wf-confirm-amend')),
    'wf-confirm-amend':()=>run({type:'amendment-approve',actor:$('#wfActor').value}),
    'wf-accept-submit':()=>run({type:'acceptance-submit'}),
    'wf-accept-approve':()=>form('Xác nhận ký NT-002',`<p class="notice">Trong mô phỏng, đây là bước người có thẩm quyền xác nhận hồ sơ đã đủ chữ ký hai bên. Không tạo chữ ký điện tử.</p>${actor()}${button('Xác nhận đủ chữ ký mẫu','wf-confirm-accept')}`),
    'wf-confirm-accept':()=>run({type:'acceptance-approve',actor:$('#wfActor').value}),
    'wf-receipt':()=>form('Phân bổ khoản thu mẫu',field('Mã giao dịch ngân hàng','wfRef','GB-2026-129','text','maxlength="50"')+field('Số tiền / triệu','wfAmount',Math.min(10,totals(session).due))+button('Phân bổ mẫu','wf-confirm-receipt')),
    'wf-confirm-receipt':()=>run({type:'receipt-add',ref:$('#wfRef').value,amount:Number($('#wfAmount').value)}),
    'wf-duplicate':()=>{const s0=JSON.stringify(session);const r=reduce(session,{type:'receipt-add',ref:session.receipts[0].ref,amount:Math.min(1,totals(session).due)||1,rev:session.rev,requestId:'duplicate-test-'+Date.now(),offline:state.offline});form('Kiểm tra giao dịch trùng',`<div class="notice amber">${esc(r.error)}</div><p>Mã ${esc(session.receipts[0].ref)} đã có trong ${esc(session.receipts[0].id)}. ${s0===JSON.stringify(session)?'Công nợ và số giao dịch được giữ nguyên.':''}</p>${button('Về luồng liên thông','workflow')}`);},
    'wf-export':()=>download(JSON.stringify({prototype:true,version:'2.1',project:'MAU-01',exportedAt:new Date().toISOString(),totals:totals(session),session},null,2),'UNESCO_Construction_AI_Phien_mau_2.1.json','application/json'),
    'wf-reset':()=>form('Đặt lại phiên dữ liệu mẫu',`<p class="notice amber">Xóa thao tác mua hàng, nghiệm thu và tiền thu trong phiên thử này; trở về số gốc. Các nháp công việc cũ được giữ riêng. Có thể xuất phiên trước khi đặt lại.</p><div class="wf-buttons">${button('Xuất phiên trước','wf-export')}${button('Xác nhận đặt lại mẫu','wf-confirm-reset')}${button('Hủy','close')}</div>`),
    'wf-confirm-reset':()=>{session=initial();warning='';try{localStorage.removeItem(KEY);}catch{warning='Không xóa được dữ liệu lưu; phiên này đã về số gốc nhưng có thể xuất hiện lại khi tải trang.';}render();workbench();message('Đã đặt lại riêng phiên liên thông về bộ số liệu gốc.');}
  });
  const style=document.createElement('style');style.textContent=`
    .wf-banner{display:flex;justify-content:space-between;gap:16px;align-items:center;padding:16px 18px;margin:0 0 20px;background:#edf8f4;border:1px solid #b9d9cf;border-radius:10px}.wf-banner b{display:block;color:#087b68;font-size:14px}.wf-banner span{display:block;color:#516e73;font-size:12px;margin-top:4px}.wf-buttons{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.wf-buttons .btn,.wf-block>.btn{min-height:40px;font-size:13px;padding:9px 12px}.wf-block{padding:18px 0}.wf-block h3{font-size:17px;margin-bottom:8px}.wf-block p,.wf-formula p{font-size:14px;line-height:1.65;color:#405d6c;margin:8px 0 12px}.wf-order{border:1px solid #dce7ec;border-radius:9px;padding:14px;margin:12px 0;background:#fff}.wf-line{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:14px}.wf-line .pill{font-size:12px}.wf-kpis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:18px 0}.wf-kpis div{padding:12px;border:1px solid #dce7ec;border-radius:8px;background:#f5faf8}.wf-kpis small{font-size:12px;color:#526e79;display:block}.wf-kpis strong{font-size:21px;display:block;margin-top:6px}.wf-formula{background:#f0f6fa;padding:12px 16px;border-radius:9px}.wf-field{font-size:14px;display:block;margin:16px 0}.wf-field input,.wf-field select{display:block;width:100%;padding:12px;margin-top:6px;border:1px solid #b3c8d2;border-radius:7px;font-size:16px;background:#fff;color:#172d42}.wf-events{list-style:none;margin:10px 0;padding:0;display:grid;gap:12px}.wf-events li{padding:12px 14px;border-left:3px solid #008674;background:#f3f8fa;border-radius:0 7px 7px 0}.wf-events span{font-size:12px;color:#5b7481}.wf-events p{font-size:14px;line-height:1.6;margin-top:5px}.wf-muted{font-size:13px!important;color:#5b7481!important}.wf-big{background:#edf8f4;padding:18px;border-radius:8px;margin:14px 0;font-size:14px}.wf-big strong{display:block;font-size:28px;color:#008674;margin-top:6px}#wfMessage:empty{display:none}.drawer:has(.wf-block),.drawer:has(.wf-field){width:min(650px,100vw)}.drawer:has(.wf-block)>h2,.drawer:has(.wf-field)>h2{font-size:24px}.drawer:has(.wf-block) .notice,.drawer:has(.wf-field) .notice{font-size:14px;line-height:1.7}.wf-banner .btn{min-height:40px;font-size:13px}.table-search input{font-size:14px}.table-card td,.table-card th{font-size:13px}.nav-link{min-height:36px;font-size:12px}.nav-link>span:nth-child(2){min-width:0;overflow:hidden;text-overflow:ellipsis;flex:1}.nav-link .nav-symbol,.nav-link .nav-code{flex-shrink:0}.nav-code{font-size:11px}.page-heading p{font-size:13px}.metric-delta{font-size:11px}.metric-top{font-size:12px}.tab{min-height:42px;font-size:13px}button:disabled{opacity:.5}.wf-order button{min-height:40px}.wf-order>p{overflow-wrap:anywhere}
    @media(max-width:760px){.wf-banner{align-items:flex-start;flex-direction:column;padding:14px}.wf-banner .wf-buttons{width:100%}.wf-banner .btn{flex:1}.wf-line{align-items:flex-start}.wf-kpis strong{font-size:20px}.wf-block p{font-size:14px}.drawer:has(.wf-block),.drawer:has(.wf-field){padding-bottom:90px}.wf-field select{font-size:14px}.nav-link{font-size:13px;min-height:40px}.page-heading p{font-size:12px}.table-card td,.table-card th{font-size:12px}.metric-delta{font-size:11px}.wf-formula p{overflow-wrap:anywhere}}
  `;document.head.append(style);
  root.addEventListener('storage',event=>{if(event.key===KEY){session=event.newValue?decode(event.newValue)||initial():initial();closeDrawer();render();toast('Phiên mẫu đã được cập nhật từ thẻ khác.');}});
  render();
})(typeof window !== 'undefined' ? window : globalThis);

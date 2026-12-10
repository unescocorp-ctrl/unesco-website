/* 03/12/2026 gói «Văn phòng AI Ánh Mai 2.3» hợp nhất vào BOT TỔNG (phiên b8a89762).
   Chủ DN: «Làm hết đi, 13 mục này ẩn tạm thời, riêng mục 10 tài liệu…» → 27 / 39 mục hiện, 12 mục ẩn tạm (VP23_AN). 06/12/2026: hiện đủ 39 mục + 42 robot, mục/robot chưa có nguồn gắn nhãn «Chưa có nội dung».
   Các màn: #/mo_hinh_ai (mô hình hệ thống), #/nghiep_vu (danh mục nghiệp vụ), #/doi_ngu (đội ngũ robot), #/tai_lieu (tài liệu máy đã lập – QT + KTT).
   Robot chỉ là nhân vật giao diện: rê chuột / chạm chỉ làm robot chào, không gửi lệnh nào. Trạng thái lấy từ số liệu thật
   (/api/v2/van_phong, /api/trang_thai, /api/v2/dot_ds); mục chưa có số thì không ghi số. Cần vp23_du_lieu.js + vp_robot.css. */
'use strict';
// 06/12/2026 chủ DN «Hiển thị đầy đủ các BOT trên BOT TỔNG (kể cả những BOT chưa có nội dung)»:
// không ẩn nữa – các mục / robot dưới đây vẫn hiện, gắn nhãn «Chưa có nội dung», không có nút vào màn.
const VP23_AN = new Set(['07', '08', '09', '16', '23', '25', '26', '28', '29', '36', '38', '39']);   // chưa có nguồn dữ liệu thật
// robot gửi tin / chăm sóc khách qua CRM – BOT TỔNG chưa có kênh này
const VP23_RB_AN = new Set(['CSKH', 'MessageDelivery', 'TicketCoordinator']);
// 06/12/2026 chủ DN «Đồng ý, làm thật» (sắp xếp giao diện theo sơ đồ điều phối và kiểm soát chất lượng) – LỚP PHỦ,
// không sửa vp23_du_lieu.js (tệp sinh tự động): thêm robot BOT kiểm soát (vai 43 «QualityControl» của gói 2.4, hình CSS vàng – đỏ
// ở vp_robot.css), mục 40 «Kiểm soát chất lượng», chuyển mục 24/30 sang «Báo cáo & bàn giao», 33/40 sang «Kiểm soát chất lượng».
const VP23_QC = {id: 'QualityControl', name: 'BOT Kiểm soát Ánh Mai', nickname: 'Tinh Anh', department: 'Kiểm soát chất lượng',
  greeting: 'Em giúp anh chị kiểm tra từng bộ sổ và lần theo bằng chứng của sai lệch.',
  gesture: 'Nâng kính kiểm tra, chỉ vào dòng cần soát xét rồi vẫy tay chào', expression: 'Mắt tập trung, nghiêng đầu khi thiếu căn cứ; chờ người soát xét',
  capabilityNote: 'Kiểm soát từng khách, sổ, kỳ: tiến độ, đúng hạn, chất lượng, tuân thủ. Kết quả có bằng chứng, cần người soát xét – không tự sửa sổ.',
  accessoryDescription: 'Áo giáp vàng ánh kim, huy hiệu đỏ và sổ kiểm soát', family: 'gold', accessory: 'ledger', variant: 3, man: ['40', '33', '20']};
if (!VP23_ROBOT.some(r => r.id === VP23_QC.id)) VP23_ROBOT.push(VP23_QC);
if (!VP23_MUC.some(m => m.id === '40')) VP23_MUC.push({id: '40', ten: 'Kiểm soát chất lượng', nhom: 'Kiểm soát chất lượng',
  muc_dich: 'Kiểm soát dữ liệu từng khách, sổ và kỳ: tiến độ, đúng hạn, chất lượng, tuân thủ; xem bằng chứng sai lệch.',
  nguoi: 'Quản trị, Kế toán trưởng; kế toán viên xem sổ của mình', hanh_dong: 'Mở kiểm soát', robot: ['QualityControl', 'Commander']});
const VP23_NHOM_QT = {'24': 'Báo cáo & bàn giao', '30': 'Báo cáo & bàn giao', '33': 'Kiểm soát chất lượng', '40': 'Kiểm soát chất lượng'};
VP23_MUC.forEach(m => { if (VP23_NHOM_QT[m.id]) m.nhom = VP23_NHOM_QT[m.id]; });
VP23_MUC.sort((a, b) => a.id.localeCompare(b.id));
const VP23_RB = new Map(VP23_ROBOT.map(r => [r.id, r]));
// nhóm theo thứ tự quy trình; việc ngoài kế toán để cuối
const VP23_NHOM = ['Vào văn phòng', 'Điều hành', 'Khách hàng', 'Kế toán', 'Soát xét & thuế', 'Kiểm soát chất lượng', 'Báo cáo & bàn giao', 'Tri thức', 'Quản trị',
  'Kinh doanh', 'Chăm sóc khách', 'Sáng tạo', 'Sản phẩm'];
// Đội ngũ AI xếp theo dây chuyền ① → ⑦ (sơ đồ chủ DN); robot không thuộc bước nào để cuối màn
const VP23_BUOC = [
  {so: '1', ten: 'Khách hàng & tiếp nhận', rb: ['Customer360', 'AccountingIntake', 'TroLyHoaDon'], man: 'khach_hang'},
  {so: '2', ten: 'Điều phối', rb: ['Commander', 'TrolyCongty'], man: 'tao_dot'},
  {so: '3', ten: 'Nghiệp vụ BOT', rb: ['BankReconcile', 'BookRead', 'BookPosting', 'Payroll', 'AssetAllocation', 'Costing'], man: 'nghiep_vu'},
  {so: '4', ten: 'Soát xét & thuế', rb: ['AccountingReview', 'MonthClose', 'TaxAdvisor', 'PostAudit'], man: 'bao_cao'},
  {so: '5', ten: 'Kiểm soát chất lượng', rb: ['QualityControl'], man: 'chat_luong', qc: true},
  {so: '6', ten: 'Người duyệt', rb: [], nguoi: true},
  {so: '7', ten: 'Báo cáo & bàn giao', rb: ['ReportAgent', 'OfficeWorker', 'PptMaker'], man: 'bao_cao'},
  {so: '·', ten: 'Dùng chung – Tri thức', rb: ['Librarian', 'DeepResearcher'], man: 'quy_trinh', chung: true}
];
const VP23_NGOAI = 'Ngoài quy trình kế toán';
const vp23BuocCua = id => VP23_BUOC.find(b => b.rb.includes(id));
const VP23_MT = {that: ['Đang chạy thật', 'tgreen'], mot_phan: ['Có một phần', 'tgold'], xii: ['Làm trong UNESCO XII', 'tblue'], moi: ['Mới', 'tgreen'], chua: ['Chưa có nội dung', 'tslate']};
const VP23_CHUA = {mt: 'chua', ghi: 'Chưa có nguồn dữ liệu thật trên BOT TỔNG – mục giữ chỗ, chưa có màn để vào.'};
const vp23Di = m => VP23_AN.has(m.id) ? VP23_CHUA : (VP23_DI[m.id] || {mt: 'mot_phan', ghi: ''});
// robot chưa có nội dung: robot CRM, hoặc mọi mục của robot (trừ 31 Đội ngũ) đều chưa có nguồn
const vp23RbChua = r => VP23_RB_AN.has(r.id) || !r.man.some(s => s !== '31' && !VP23_AN.has(s));
// robot của gói ↔ nhân viên AI đang chạy trên BOT TỔNG (bot_van_phong.DOI_AI) – để lấy trạng thái thật
const VP23_AI = {Commander: 'mai', TrolyCongty: 'mai', TroLyHoaDon: 'an', AccountingIntake: 'an', BookPosting: 'an', BankReconcile: 'ngan',
  Payroll: 'phuc', AssetAllocation: 'khang', Costing: 'khang', MonthClose: 'tin', ReportAgent: 'tin'};
const vp23Ai = ma => ((typeof VP !== 'undefined' && VP.d && VP.d.doi_ai) || []).find(a => a.ma === ma);
function vp23ViecTon(re) { const v = ((VP.d && VP.d.viec_nang) || []).filter(x => re.test(x.ten)); return v.length ? v.reduce((s, x) => s + x.so, 0) : null; }
function vp23ChoNguoi(re) { return ((VP.d && VP.d.cho_nguoi) || []).filter(x => re.test(x.viec || '')).length; }
const vp23Dot = () => (DOT || []).find(d => d.trang_thai === 'DANG_CHAY');

// mục → màn thật trên BOT TỔNG. so(): dòng số liệu thật (null = không ghi số)
const VP23_DI = {
  '01': {mt:'that', ghi:'Đăng nhập bằng tài khoản BOT TỔNG; đổi mật khẩu, đăng xuất ở biểu tượng người dùng góc phải.', nut:'Tài khoản của tôi', avatar:true,
         so: () => TOI ? `${TOI.ten} · ${TOI.ten_vai_tro}` : null},
  '02': {mt:'that', man:'tong_quan', ghi:'Đợt việc, ô cần người, đèn các bot trên máy chủ.',
         so: () => VP.d ? `${so(VP.d.tong.so_cty)} công ty · ${so(VP.d.so_cho_nguoi)} ô chờ người` : null},
  '03': {mt:'that', man:'van_phong', ghi:'Bản 2D: sàn văn phòng, bàn từng kế toán, Đội AI. Bản 3D của gói cần thư viện three.js – chưa đưa vào.',
         so: () => VP.d ? `${so(VP.d.ban.length)} bàn kế toán · ${so(VP.d.tong.cao)} việc mức cao` : null},
  '04': {mt:'that', man:'tao_dot', ghi:'Chọn sổ, kỳ, việc rồi giao cho BOT chạy; kế toán viên chỉ xem.',
         so: () => { const d = vp23Dot(); return d ? `Đang chạy đợt ${d.dot}` : (DOT && DOT.length ? `Đợt gần nhất ${DOT[0].dot}` : null); }},
  '05': {mt:'that', man:'khach_hang', ghi:'Thông tin khách theo sổ được giao: MST, địa chỉ, nhân viên theo năm.'},
  '06': {mt:'mot_phan', man:'ho_so_khach', chi_qt:true, man_khac:'khach_hang', ghi:'Hồ sơ đọc từ máy chủ: ĐKKD, HĐLĐ, lương, TNCN, BHXH, tờ khai. Chưa có hợp đồng dịch vụ, hội thoại.'},
  '10': {mt:'mot_phan', man:'ho_so_khach', chi_qt:true, ghi:'BOT đọc thư mục KHACH HANG\\<kế toán>\\<MST>\\<năm>\\T<tháng>: hoá đơn, sổ phụ, bảng lương. Chưa có hộp nhận tệp riêng.'},
  '11': {mt:'xii', ghi:'Đọc PDF / ảnh sổ phụ, hoá đơn: màn «AI hỗ trợ tự động xử lý» → Sổ phụ NH, Hoá đơn trong UNESCO XII.'},
  '12': {mt:'that', man:'tao_dot', ghi:'Tải hoá đơn Huvisoft, đối chiếu 3 nguồn (Huvisoft – XII – thư mục khách), ô «Đủ hoá đơn».',
         so: () => { const n = vp23ChoNguoi(/hoá đơn|hóa đơn/i); return VP.d ? `${so(n)} ô hoá đơn chờ người` : null; }},
  '13': {mt:'that', man:'so_phu', ghi:'Duyệt dòng sổ phụ trên sổ thật trước khi lập chứng từ.'},
  '14': {mt:'that', man:'hang_doi', ghi:'Bước «Hạch toán hoá đơn» của đợt: chỉ ghi hoá đơn đủ ngưỡng tin cậy, qua chốt của XII.',
         so: () => { const a = vp23Ai('an'); return a ? (a.dang_lam || `${so(a.so_viec)} việc máy làm được`) : null; }},
  '15': {mt:'mot_phan', man:'bao_cao', ghi:'Báo cáo điều hành từ báo cáo tổng; xem sổ chi tiết, số dư trong UNESCO XII.'},
  '17': {mt:'that', man:'tao_dot', ghi:'Bước «Trích lương, bảo hiểm» của đợt; bảng lương lấy từ thư mục khách.',
         so: () => { const a = vp23Ai('phuc'); return a ? (a.dang_lam || `${so(a.so_viec)} việc máy làm được`) : null; }},
  '18': {mt:'that', man:'tao_dot', ghi:'Bước «Khấu hao, phân bổ» của đợt.',
         so: () => { const a = vp23Ai('khang'); return a ? (a.dang_lam || `${so(a.so_viec)} việc máy làm được`) : null; }},
  '19': {mt:'that', man:'tao_dot', ghi:'Bước «Giá xuất kho, giá thành» của đợt; thiếu nhập thành phẩm thì báo người.'},
  '20': {mt:'that', man:'bao_cao', ghi:'Báo cáo tổng công việc theo kế toán: việc mức cao, trung bình, thấp.',
         so: () => VP.d ? `${so(VP.d.tong.cao)} việc mức cao` : null},
  '21': {mt:'that', man:'tao_dot', ghi:'Bước «Kết chuyển», «Khoá sổ»; tháng do người kết chuyển thì máy để nguyên.',
         so: () => { const a = vp23Ai('tin'); return a ? (a.dang_lam || `${so(a.so_viec)} việc máy làm được`) : null; }},
  '22': {mt:'xii', ghi:'Lập tờ khai, mẫu 01/PLI, quyết toán trong UNESCO XII; nộp trên cổng thuế / BHXH là việc của người.'},
  '24': {mt:'that', man:'bao_cao', ghi:'Báo cáo điều hành, báo cáo từng sổ sau đợt, báo cáo theo nhân viên.'},
  '27': {mt:'mot_phan', man:'quy_trinh', ghi:'Quy trình kế toán 10 việc và kho quy tắc kiểm tra; chưa có tra cứu văn bản luật.'},
  '30': {mt:'moi', man:'tai_lieu', chi_qt:true, ghi:'Tệp Excel / PDF / Word máy đã lập: báo cáo công việc, KPI, danh sách nhân viên, đối chiếu BHXH, kênh khách hàng.'},
  '31': {mt:'moi', man:'doi_ngu', ghi:'Robot từng vai, việc đang giữ và trạng thái thật.'},
  '32': {mt:'that', man:'lich', ghi:'Lịch chạy BOT (lượt đêm 22:30) và hàng đợi công việc.',
         so: () => { const d = vp23Dot(); return d ? `Đang chạy đợt ${d.dot}` : 'Không có đợt đang chạy'; }},
  '33': {mt:'that', man:'hang_doi', q: () => VP.d && VP.d.tien_do_dot.dot ? {dot: VP.d.tien_do_dot.dot, xem: 'can_nguoi'} : null, ghi:'Ô «Cần người»: đăng nhập, tải tay, xác nhận ghi sổ thật.',
         so: () => VP.d ? `${so(VP.d.so_cho_nguoi)} ô chờ người` : null},
  '34': {mt:'that', man:'tram', ghi:'Đèn ERP, XII máy chủ, trạm chuỗi tháng và các bot trên máy chủ.',
         so: () => VP.d ? `ERP ${VP.d.he_thong.erp.ok ? 'chạy' : 'chưa chạy'} · XII ${VP.d.he_thong.xii.ok ? 'nối được' : 'chưa nối'}` : null},
  '35': {mt:'that', man:'vai_tro', ghi:'Vai trò: quản trị, kế toán trưởng, kế toán viên, kế toán chỉ xem.'},
  '37': {mt:'that', man:'nhat_ky', ghi:'Nhật ký thao tác: ai bấm gì, lúc nào, trên sổ nào.'},
  '40': {mt:'moi', man:'chat_luong', ghi:'BOT Kiểm soát chấm từng sổ – tháng: tiến độ, đúng hạn, chất lượng (tuân thủ: Đợt 3). Ba nguồn ERP · BOT TỔNG · XII; kế toán viên chỉ thấy sổ của mình.',
         so: () => vp23KsTong() ? `Kỳ ${ky(KS_TOM.ky)}: điểm TB tạm ${vp23Diem(vp23KsTong().diem_tb)} · ${so(vp23KsTong().do)} sổ đỏ · ${so(vp23KsTong().can_nguoi_qua_48h)} ô Cần người > 48 giờ` : null}
};
const vp23Diem = v => v == null ? '–' : Number(v).toLocaleString('vi-VN', {maximumFractionDigits: 1});
const vp23KsTong = () => (typeof KS_TOM !== 'undefined' && KS_TOM && KS_TOM.tong) || null;
const vp23Hien = m => !(VP23_DI[m.id] && VP23_DI[m.id].chi_qt && !VP23_DI[m.id].man_khac && !hsDuocXem());

/* ---------- robot (chuyển từ RobotAvatar.vue sang JavaScript thuần) ---------- */
const vp23Giam = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
function vp23Pose(s) {
  if (['failed', 'blocked', 'waiting_connection', 'offline', 'help'].includes(s)) return 'help';
  if (s === 'review_required') return 'review';
  if (s === 'running') return 'work';
  if (['queued', 'waiting_dependency'].includes(s)) return 'think';
  if (s === 'succeeded') return 'happy';
  return 'idle';
}
function vp23Robot(id, co = 'medium', tt = 'idle', chon = false) {
  const p = VP23_RB.get(id) || {family: 'leaf', accessory: 'ledger', variant: 0, name: 'AI Ánh Mai'}, pose = vp23Pose(tt), mo = !vp23Giam();
  return `<span class="am-avatar" aria-hidden="true" data-agent-id="${esc(id)}" data-name="${esc(p.name)}" data-size="${co}" data-status="${tt}" data-pose="${pose}" data-greeting="false" data-engaged="false" data-selected="${chon}" data-interactive="true" data-motion="${mo ? 'on' : 'off'}" data-suspended="false">
    <span class="am-robot-wrap" data-family="${p.family}" data-accessory="${p.accessory}" data-variant="${p.variant}" data-pose="${pose}" data-active="${mo && (chon || tt === 'running')}">
      <span class="am-platform"></span><span class="am-ground-glow"></span>
      <span class="am-robot">
        <span class="am-leg am-leg-left"><span></span></span><span class="am-leg am-leg-right"><span></span></span>
        <span class="am-arm am-arm-left"><span></span></span><span class="am-arm am-arm-right"><span></span></span>
        <span class="am-body"><span class="am-collar"></span><span class="am-chest"><span></span></span><span class="am-belt"></span></span>
        <span class="am-head"><span class="am-antenna"><span></span></span><span class="am-ear am-ear-left"></span><span class="am-ear am-ear-right"></span>
          <span class="am-face"><span class="am-eyes"><i class="am-eye am-eye-left"></i><i class="am-eye am-eye-right"></i></span><i class="am-cheek am-cheek-left"></i><i class="am-cheek am-cheek-right"></i><span class="am-mouth"></span><span class="am-think-dots"><i></i><i></i><i></i></span></span>
          <span class="am-head-shine"></span></span>
        <span class="am-accessory"><i class="am-accessory-a"></i><i class="am-accessory-b"></i><i class="am-accessory-c"></i></span>
        <span class="am-emote"><i></i><i></i><i></i></span>
      </span></span></span>`;
}
// rê chuột / focus / chạm: robot nhìn theo, chào 1 nhịp (≥ 2 giây mới chào lại); không gọi API nào
(function vp23TuongTac() {
  const DICH = '[data-robot-interactive]', lan = new WeakMap();
  let nhin = null, khungNhin = 0;
  const dungNhin = t => { if (!t || (nhin && nhin.t === t)) { cancelAnimationFrame(khungNhin); khungNhin = 0; nhin = null; } };
  const av = t => t ? [...t.querySelectorAll('.am-avatar')] : [];
  const chao = t => { if (!t || document.hidden) return; const n = performance.now(); if (n - (lan.get(t) || -1e9) < 2000) return; lan.set(t, n);
    av(t).forEach(a => { a.dataset.greeting = 'true'; clearTimeout(a._h); a._h = setTimeout(() => { a.dataset.greeting = 'false'; }, 1050); }); };
  const bat = (t, on) => { if (!t) return; if (!on) dungNhin(t); t.classList.toggle('vp23-chao', on); av(t).forEach(a => { a.dataset.engaged = on ? 'true' : 'false'; if (!on) { a.style.removeProperty('--look-x'); a.style.removeProperty('--look-y'); } }); };
  document.addEventListener('pointerover', e => { const t = e.target.closest && e.target.closest(DICH); if (!t || t.contains(e.relatedTarget)) return; if (e.pointerType === 'mouse') { bat(t, true); chao(t); } });
  document.addEventListener('pointerout', e => { const t = e.target.closest && e.target.closest(DICH); if (!t || t.contains(e.relatedTarget)) return; bat(t, false); });
  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || document.hidden || vp23Giam()) return;
    const t = e.target.closest && e.target.closest(DICH); if (!t) return;
    nhin = {t, x:e.clientX, y:e.clientY};
    if (khungNhin) return;
    khungNhin = requestAnimationFrame(() => {
      khungNhin = 0; const p = nhin; nhin = null;
      if (!p || !p.t.isConnected || document.hidden || vp23Giam()) return;
      const ds = av(p.t).map(a => ({a, r:a.getBoundingClientRect()}));
      ds.forEach(({a,r}) => { a.style.setProperty('--look-x', Math.max(-3, Math.min(3, (p.x-r.left-r.width/2)/25))+'px'); a.style.setProperty('--look-y', Math.max(-2, Math.min(2, (p.y-r.top-r.height/2)/35))+'px'); });
    });
  }, {passive:true});
  document.addEventListener('focusin', e => { const t = e.target.closest && e.target.closest(DICH); if (t) { bat(t, true); chao(t); } });
  document.addEventListener('focusout', e => { const t = e.target.closest && e.target.closest(DICH); if (t && !t.contains(e.relatedTarget)) bat(t, false); });
  document.addEventListener('pointerdown', e => { const t = e.target.closest && e.target.closest(DICH); if (t && e.pointerType !== 'mouse') { chao(t); bat(t, true); setTimeout(() => bat(t, false), 1600); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { dungNhin(); $$('.am-avatar[data-greeting="true"]').forEach(a => { clearTimeout(a._h); a.dataset.greeting = 'false'; }); } });
})();

/* ---------- đầu trang AI (khung chung cho 3 màn) ---------- */
// Chỉ dừng chuyển động trang trí ngoài vùng nhìn; trạng thái BOT và dữ liệu không đổi.
let VP23_QUAN_SAT_CHUYEN_DONG = null;
function vp23DungTheoDoiChuyenDong() {
  if (VP23_QUAN_SAT_CHUYEN_DONG) VP23_QUAN_SAT_CHUYEN_DONG.disconnect();
  VP23_QUAN_SAT_CHUYEN_DONG = null;
}
function vp23TheoDoiChuyenDong() {
  vp23DungTheoDoiChuyenDong();
  document.documentElement.classList.toggle('vp23-tab-an', document.hidden);
  if (typeof IntersectionObserver !== 'function') return;
  const observer = new IntersectionObserver(ds => {
    if (VP23_QUAN_SAT_CHUYEN_DONG !== observer) return;
    ds.forEach(e => { if (e.target.isConnected) e.target.dataset.vp23Visible = e.isIntersecting ? 'true' : 'false'; });
  }, {rootMargin:'100px'});
  VP23_QUAN_SAT_CHUYEN_DONG = observer;
  $$('#screen .am-avatar').forEach(a => { a.dataset.vp23Visible = 'false'; observer.observe(a); });
}
document.addEventListener('visibilitychange', () => document.documentElement.classList.toggle('vp23-tab-an', document.hidden));

function vp23Dau(idRobot, tieuDe, loi, them) {
  const p = VP23_RB.get(idRobot) || {};
  return `<section class="vp23-dau" data-robot-interactive>${vp23Robot(idRobot, 'large', 'idle')}
    <div class="vp23-dau-chu"><small>VĂN PHÒNG AI ÁNH MAI</small><h1>${esc(tieuDe)}</h1><p>${esc(loi)}</p>
      <p class="vp23-bong">«${esc(p.greeting || '')}» <span>— ${esc(p.nickname || '')}, ${esc(p.name || '')}</span></p>${them || ''}</div></section>`;
}
async function vp23Tai() { await Promise.allSettled([vpTai(), ksTomTai()]); /* không có số: thẻ không ghi số */ }

/* ---------- màn Nghiệp vụ AI ---------- */
let VP23_LOC = '';
async function vp23NghiepVu() {
  await vp23Tai();
  const hien = VP23_MUC.filter(vp23Hien), an = VP23_MUC.filter(m => VP23_AN.has(m.id));
  const the = m => {
    const di = vp23Di(m), mt = VP23_MT[di.mt];
    const man = di.chi_qt && !hsDuocXem() ? di.man_khac : di.man, q = di.q ? di.q() : null;
    let sl = null; try { sl = di.so ? di.so() : null; } catch (e) { sl = null; }
    const rb = m.robot.filter(r => VP23_RB.has(r)).slice(0, 3);
    const nut = di.avatar ? `<button class="btn" type="button" data-vp23-toi>${esc(di.nut)}</button>`
      : man ? `<button class="btn gold" type="button" data-go="${man}" ${q ? `data-q='${esc(JSON.stringify(q))}'` : ''}>${esc(m.hanh_dong)} ${ic('chevron')}</button>`
      : `<span class="subtle" style="font-size:12.5px">${di.mt === 'xii' ? 'Mở UNESCO XII trên máy' : di.mt === 'chua' ? 'Chưa có nội dung' : 'Chưa có màn'}</span>`;
    return `<article class="vp23-the" data-robot-interactive data-nhom="${esc(m.nhom)}" data-tim="${esc((m.ten + ' ' + m.muc_dich + ' ' + di.ghi).toLowerCase())}">
      <div class="vp23-the-rb">${rb.map((r, i) => vp23Robot(r, i ? 'tiny' : 'small')).join('')}</div>
      <div class="vp23-the-nd"><div class="vp23-the-dau"><span class="vp23-so">${m.id}</span><h3>${esc(m.ten)}</h3><span class="pill ${mt[1]}">${mt[0]}</span></div>
        <p>${esc(m.muc_dich)}</p><p class="vp23-ghi">${esc(di.ghi)}</p>
        ${sl ? `<p class="vp23-sl">${esc(sl)}</p>` : ''}
        <div class="vp23-the-cuoi">${nut}<span class="vp23-loi">${esc((VP23_RB.get(rb[0]) || {}).greeting || '')}</span></div></div></article>`;
  };
  const nhom = VP23_NHOM.filter(n => hien.some(m => m.nhom === n));
  const chip = `<div class="chips vp23-loc" role="group" aria-label="Lọc nhóm"><button type="button" data-vp23-loc="" aria-pressed="${!VP23_LOC}">Tất cả · ${hien.length}</button>${nhom.map(n => `<button type="button" data-vp23-loc="${esc(n)}" aria-pressed="${VP23_LOC === n}">${esc(n)} · ${hien.filter(m => m.nhom === n).length}</button>`).join('')}</div>`;
  const dem = k => hien.filter(m => vp23Di(m).mt === k).length;
  return vp23Dau('Commander', 'Nghiệp vụ AI', `${hien.length} mục: ${dem('that') + dem('moi')} chạy thật trên BOT TỔNG, ${dem('mot_phan')} có một phần, ${dem('xii')} làm trong UNESCO XII, ${dem('chua')} chưa có nội dung. Bấm thẻ để vào đúng màn.`) +
    `<div class="vp23-cong">${chip}<input id="vp23Tim" class="input" type="search" placeholder="Tìm nghiệp vụ…" autocomplete="off" style="max-width:320px;width:100%"></div>
    ${nhom.map(n => `<section class="vp23-khoi" data-khoi="${esc(n)}" ${VP23_LOC && VP23_LOC !== n ? 'hidden' : ''}><h2 class="vp23-h">${esc(n)}</h2><div class="vp23-luoi">${hien.filter(m => m.nhom === n).map(the).join('')}</div></section>`).join('')}
    ${hsDuocXem() && an.length ? `<p class="note-box" style="margin-top:14px">${ic('eye')} ${an.length} mục gắn nhãn «Chưa có nội dung» vì chưa có nguồn dữ liệu thật: ${an.map(m => esc(m.ten)).join(' · ')}. Có nguồn thì bỏ mã mục khỏi <span class="mono">giao_dien\\vp23.js › VP23_AN</span> và thêm vào VP23_DI.</p>` : ''}`;
}

/* ---------- màn Đội ngũ AI ---------- */
let VP23_PB = '';
// BOT kiểm soát: trạng thái từ kết quả chấm KSCL (máy chủ đã lọc theo người xem); tác vụ KSCL_DO chấm lại 15 phút một lần
function vp23TrangThaiQc() {
  const t = vp23KsTong();
  if (!t) return {tt: 'help', noi: 'Chưa đọc được kết quả chấm – kiểm tác vụ Windows KSCL_DO trên máy chủ'};
  const k = ky(KS_TOM.ky), luc_ = KS_TOM.lap_luc ? ` · chấm lúc ${luc(KS_TOM.lap_luc)}` : '';
  if (t.do) return {tt: 'review_required', noi: `Kỳ ${k}: ${so(t.do)} sổ đỏ cần soát xét · ${so(t.can_nguoi_qua_48h || 0)} ô Cần người quá 48 giờ${luc_}`};
  if (t.dang_lam) return {tt: 'queued', noi: `Kỳ ${k}: đang theo dõi ${so(t.dang_lam)} sổ chưa đến hạn · ${so(t.xanh)} sổ xanh${luc_}`};
  return {tt: 'succeeded', noi: `Kỳ ${k}: ${so(t.so_so)} sổ đạt, điểm TB tạm ${vp23Diem(t.diem_tb)}${luc_}`};
}
function vp23TrangThai(r) {
  if (r.id === 'QualityControl') return vp23TrangThaiQc();
  if (vp23RbChua(r)) return {tt: 'idle', noi: 'Chưa có nội dung – chưa có nguồn dữ liệu thật trên BOT TỔNG'};
  const ma = VP23_AI[r.id], a = ma && vp23Ai(ma);
  if (!a) return {tt: 'idle', noi: 'Chưa có việc tự động – hỗ trợ trên màn nghiệp vụ'};
  if (a.dang_lam) return {tt: 'running', noi: a.dang_lam};
  const cho = ((VP.d && VP.d.cho_nguoi) || []).filter(x => (a.buoc_ten || []).includes(x.viec)).length;
  if (cho) return {tt: 'help', noi: `${so(cho)} ô chờ người ở việc ${(a.buoc_ten || []).join(', ')}`};
  return {tt: 'idle', noi: `Chờ đợt việc · ${so(a.so_viec)} việc máy làm được (${a.ten})`};
}
// Bản web chỉ dùng sơ đồ và robot 2D; giữ các hàm cũ để dọn cảnh nếu còn tham chiếu.
// Không đọc lựa chọn 3D đã lưu, không nhập thư viện WebGL.
let VP23_3D = null, VP23_DS = [];
function vp23Bat3D() { return false; }
function vp23Huy3D() { if (VP23_3D) { try { VP23_3D.huy(); } catch (e) {} VP23_3D = null; } }
window.addEventListener('hashchange', vp23Huy3D);
async function vp23Dung3D() {
  vp23Huy3D();
  const el = $('#vp23_3d');
  if (el) { el.replaceChildren(); el.hidden = true; }
}
// 06/12/2026 chủ DN «Thêm vào màn hình quy trình này» (ảnh «Sơ đồ điều phối và kiểm soát chất lượng»):
// sơ đồ 8 thẻ + Trung tâm cần xử lý vẽ trên khung 1000×720 (thẻ HTML đặt theo %, mũi tên SVG cùng hệ toạ độ, chữ theo cqw).
// Mũi tên chỉ sáng theo sự kiện thật: đợt đang chạy, robot đang làm, sổ đỏ KSCL, ô cần người. Màn hẹp giữ đủ 8 khối theo luồng dọc và các nhánh trả xử lý, bằng chứng.
function vp23DiMuc(id) {
  const m = VP23_MUC.find(x => x.id === id); if (!m || VP23_AN.has(id)) return '';
  const di = VP23_DI[id] || {}, man = di.chi_qt && !hsDuocXem() ? di.man_khac : di.man, q = di.q ? di.q() : null;
  return man ? `data-go="${man}" ${q ? `data-q='${esc(JSON.stringify(q))}'` : ''} role="link" tabindex="0"` : '';
}
// trạng thái robot trên sơ đồ (review_required của BOT kiểm soát → tư thế soát xét)
const vp23TtRb = id => VP23_RB.has(id) ? vp23TrangThai(VP23_RB.get(id)).tt : 'idle';
function vp23SoDo(o) {
  const {dot, k, dg, soBuoc, chay} = o;
  const choHs = vp23ChoNguoi(/hồ sơ|tải|hoá đơn|hóa đơn|chứng từ|sổ phụ/i);
  const nCan = dg && dg.o_can_nguoi != null ? dg.o_can_nguoi : (VP.d ? VP.d.so_cho_nguoi : null);
  const S = {
    ab: !!dot, bc: !!dot, cd: !!dot || chay('3'), de: chay('4'), ef: chay('4') || chay('5'), fg: !!(k && k.xanh), gh: false,
    fhub: !!(k && k.do), hubc: !!(k && k.do), huba: choHs > 0, cf: !!dot, hf: false
  };
  const pt = (x, y, w, h) => `left:${x / 10}%;top:${y / 8}%;width:${w / 10}%;height:${h / 8}%`;
  const dong = (ma, ten, phu, id) => `<li ${vp23DiMuc(id || ma.replace(/[^0-9].*$/, '').slice(0, 2))}><span class="vp23-sd-ma">${esc(ma)}</span><span><b>${esc(ten)}</b><small>${esc(phu)}</small></span></li>`;
  const dai = cfg => { const ds = (cfg.rbs || []).filter(id => VP23_RB.has(id)); return ds.length ? `<div class="vp23-sd-rbs">${ds.map(id => { const r = VP23_RB.get(id), tt = vp23TtRb(id); return `<button type="button" class="vp23-sd-rbi" data-vp23-rbgo="${esc(id)}" title="${esc(r.name)} · ${esc(r.department || '')}" data-robot-interactive>${vp23Robot(id, 'small', tt)}<span class="vp23-sd-rbn">${esc(r.nickname || r.name)}</span></button>`; }).join('')}</div>` : ''; };
  const the = (cfg) => `<div class="vp23-sd-the ${cfg.cls || ''}" data-flow-step="${cfg.step}" data-flow-label="BƯỚC ${['1', '2A', '2B', '3', '4', '5', '6', '7'][cfg.step - 1]}" data-flow-active="${!![S.ab, S.bc, S.cd, S.de, S.ef, S.fg, S.gh, false][cfg.step - 1]}" ${cfg.rb ? 'data-robot-interactive' : ''} style="${pt(...cfg.o)}" ${cfg.go ? `data-go="${cfg.go}" ${cfg.q ? `data-q='${esc(JSON.stringify(cfg.q))}'` : ''} role="link" tabindex="0"` : ''}>
      <div class="vp23-sd-nhan">${cfg.nguoi ? '<img src="giao_dien/giam-doc.webp" class="vp23-sd-director" alt="Giám đốc – người có quyền phê duyệt" width="1254" height="1254" loading="lazy" decoding="async">' : cfg.rb ? `<span class="vp23-sd-bot" role="img" aria-label="BOT"></span>` : `<span class="vp23-sd-ic">${ic(cfg.ic)}</span>`}<span class="vp23-sd-ten">${esc(cfg.nhan)}</span></div><h3>${esc(cfg.ten)}</h3>
      ${cfg.mo ? `<p class="vp23-sd-mo">${esc(cfg.mo)}</p>` : ''}${cfg.dong ? `<ul>${cfg.dong}</ul>` : ''}${dai(cfg)}
      ${cfg.cuon ? `<div class="vp23-sd-cuoi"><span class="vp23-sd-so">${esc(cfg.so || '')}</span><button type="button" data-vp23-cuon="${esc(cfg.cuon)}">Robot của bước <span aria-hidden="true">↓</span></button></div>`
        : cfg.so ? `<p class="vp23-sd-so">${esc(cfg.so)}</p>` : ''}${cfg.step === 6 ? '<p class="vp23-sd-mobile-decision">Đủ điều kiện → chuyển người có quyền duyệt. Có sai lệch → Trung tâm cần xử lý bên dưới.</p>' : ''}</div>`;
  const tenKy = k && typeof KS_TOM !== 'undefined' && KS_TOM.ky ? `Kỳ ${ky(KS_TOM.ky)}` : '';
  // mũi tên: đường liền = giao việc, đường gạch = trả xử lý, chấm = gửi bằng chứng; «sang» = có sự kiện thật
  const mt = (d, ma, kieu, nhan) => `<path d="${d}" class="vp23-sd-mt ${kieu} ${S[ma] ? 'sang' : ''}" marker-end="url(#vp23SdDau${S[ma] ? 'S' : ''})"/>${nhan || ''}`;
  const chu = (x, y, t, ma, giua) => `<text x="${x}" y="${y}" class="vp23-sd-chu ${S[ma] ? 'sang' : ''}" ${giua ? `text-anchor="${giua === true ? 'middle' : giua}"` : ''}>${t}</text>`;
  const dat = (x, y, ma) => `<g class="vp23-sd-dat ${S[ma] ? 'sang' : ''}"><circle cx="${x}" cy="${y}" r="8"/><path d="M${x - 3.5} ${y} l2.5 2.6 l4.6 -5"/></g>`;
  const svg = `<svg class="vp23-sd-svg" viewBox="0 0 1000 800" aria-hidden="true" focusable="false">
    <defs><marker id="vp23SdDau" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 9 5 1 9" fill="none" stroke="#9fb5a8" stroke-width="1.8"/></marker>
      <marker id="vp23SdDauS" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 9 5 1 9" fill="none" stroke="#2f7d32" stroke-width="1.8"/></marker></defs>
    ${mt('M232 156 H284', 'ab', 'lien')}${mt('M472 156 H524', 'bc', 'lien')}${mt('M712 156 H764', 'cd', 'lien')}
    ${mt('M874 300 V436', 'de', 'lien', chu(888, 375, 'Kết quả', 'de'))}
    ${mt('M768 582 H716', 'ef', 'lien')}
    ${mt('M528 582 H476', 'fg', 'lien')}${dat(500, 582, 'fg')}
    ${mt('M288 582 H236', 'gh', 'lien')}${dat(262, 582, 'gh')}
    ${mt('M690 234 V502', 'cf', 'cham', chu(700, 330, 'Nghĩa vụ, hạn', 'cf') + chu(700, 347, 'và lần chạy', 'cf'))}
    ${mt('M600 500 V371 H556', 'fhub', 'gach')}
    ${mt('M430 346 V318 H580 V238', 'hubc', 'gach', chu(570, 308, 'Sai kết quả → 32 giao lại' + (k && k.do ? ` · ${so(k.do)} sổ đỏ` : ''), 'hubc', 'end'))}
    ${mt('M310 371 H110 V304', 'huba', 'gach', chu(124, 393, 'Thiếu hồ sơ → 06 / 10' + (choHs ? ` · ${so(choHs)} ô` : ''), 'huba'))}
    ${mt('M110 724 V764 H640 V676', 'hf', 'cham', `<rect x="262" y="751" width="256" height="24" fill="#fbfdfb"/>` + chu(390, 768, 'Biên nhận / phản hồi sau bàn giao', 'hf', true))}
  </svg>`;
  const qHub = dg && dg.o_can_nguoi ? {dot: dg.dot, xem: 'can_nguoi'} : (VP.d && VP.d.tien_do_dot && VP.d.tien_do_dot.dot ? {dot: VP.d.tien_do_dot.dot, xem: 'can_nguoi'} : null);
  const hub = `<div class="vp23-sd-hub ${nCan ? 'co' : ''}" style="${pt(310, 346, 246, 50)}" data-go="hang_doi" ${qHub ? `data-q='${esc(JSON.stringify(qHub))}'` : ''} role="link" tabindex="0">
      <span class="vp23-sd-hub-so">33</span><b>Trung tâm cần xử lý</b>${nCan != null ? `<em>${so(nCan)} ô</em>` : ''}</div>`;
  const ks = k ? `${so(k.do)} sổ đỏ · ${so(k.xanh)} xanh · TB ${vp23Diem(k.diem_tb)}` : 'Chưa có kết quả chấm';
  const khung = `<div class="vp23-sd-khung">${svg}
    ${the({step: 1, o: [20, 16, 212, 284], ic: 'folder', rb: 'Customer360', rbs: (VP23_BUOC[0].rb), nhan: '05 · 06 / KHÁCH HÀNG', ten: 'Khách · sổ · kỳ', cuon: 'Khách hàng & tiếp nhận', so: soBuoc['1'],
      dong: dong('05', 'Chọn khách, sổ và kỳ', 'Xác nhận mã khách và đơn vị.') + dong('06', 'Kiểm phạm vi hợp đồng', 'Dịch vụ, nghĩa vụ và hạn giao.') +
            dong('06/10', 'Đối chiếu chứng từ nhận', 'Ghi danh sách hồ sơ còn thiếu.', '10') + dong('→04', 'Chuyển phạm vi đã xác nhận', 'Gắn bộ sổ, kỳ và danh sách việc.', '04')})}
    ${the({step: 2, o: [288, 80, 184, 154], ic: 'dashboard', rb: 'Commander', rbs: ['Commander'], nhan: '04 / ĐIỀU HÀNH', ten: 'BOT TỔNG', mo: 'Lập kế hoạch, chọn năng lực từ 31 Đội ngũ AI.', so: soBuoc['2'], go: 'tao_dot', cls: 'tong' + (S.ab ? ' sang' : '')})}
    ${the({step: 3, o: [528, 80, 184, 154], ic: 'calendar', rb: 'TrolyCongty', rbs: ['TrolyCongty'], nhan: '32 / PHÂN CÔNG', ten: 'Công việc & lịch', mo: 'Giao BOT, chủ việc, thời hạn và quan hệ phụ thuộc.', go: 'lich', cls: S.bc ? 'sang' : ''})}
    ${the({step: 4, o: [768, 16, 212, 284], ic: 'layers', rb: 'BookPosting', rbs: (VP23_BUOC[2].rb), nhan: '10–15 · 17–19 / KẾ TOÁN', ten: 'BOT nghiệp vụ', cuon: 'Nghiệp vụ BOT', so: soBuoc['3'], cls: S.cd ? 'sang' : '',
      dong: dong('10/11', 'Tiếp nhận chứng từ', 'Đọc XML, Excel, OCR khi cần.', '10') + dong('12/13', 'Kiểm hoá đơn, đối chiếu NH', 'Ghép giao dịch, kiểm dòng trùng.', '12') +
            dong('17–19', 'Xử lý nhánh được giao', 'Lương, tài sản, kho, giá thành.', '17') + dong('14→15', 'Đề xuất bút toán → ghi sổ', 'Ghi đúng quyền và bản đã duyệt.', '14')})}
    ${the({step: 5, o: [768, 440, 212, 284], ic: 'review', rb: 'AccountingReview', rbs: (VP23_BUOC[3].rb), nhan: '20 · 21 · 22 / UNESCO XII', ten: 'Soát xét & thuế', cuon: 'Soát xét & thuế', so: soBuoc['4'], cls: S.de ? 'sang' : '',
      dong: dong('20', 'Rà soát số liệu', 'Khớp chứng từ, công nợ, sổ cái.') + dong('21', 'Kiểm điều kiện cuối kỳ', 'Rà kết chuyển và quyền khoá sổ.') +
            dong('22', 'Chuẩn bị hồ sơ khai thuế', 'So chỉ tiêu tờ khai với sổ.') + dong('→QC', 'Chuyển hồ sơ kiểm soát', 'Gắn căn cứ, kỳ và phiên bản.', '40')})}
    ${the({step: 6, o: [528, 500, 184, 172], ic: 'shield', rb: 'QualityControl', rbs: ['QualityControl'], nhan: '40 / KIỂM SOÁT', ten: 'BOT kiểm soát chất lượng', mo: 'Khớp ba nguồn, hạn thực hiện, quy tắc và bằng chứng.', so: ks, go: 'chat_luong', cls: 'qc' + (S.fhub ? ' do' : '')})}
    ${the({step: 7, o: [288, 482, 184, 200], nguoi: true, nhan: 'GIÁM ĐỐC · NGƯỜI DUYỆT', ten: 'Người có quyền duyệt', mo: 'Giám đốc / người được phân quyền (Quản trị, Kế toán trưởng) xác nhận hồ sơ và đúng phiên bản.', cls: 'nguoi'})}
    ${the({step: 8, o: [20, 440, 212, 284], ic: 'invoice', rb: 'ReportAgent', rbs: (VP23_BUOC[6].rb), nhan: '24 · 30 / BÀN GIAO', ten: 'Báo cáo & bàn giao', cuon: 'Báo cáo & bàn giao', so: soBuoc['7'],
      dong: dong('30', 'Tạo tệp theo phạm vi dịch vụ', 'Báo cáo PDF, Excel và phụ lục.') + dong('24', 'Bàn giao bản đã duyệt', 'Đúng người nhận và phiên bản.') +
            dong('24', 'Lưu xác nhận, phản hồi', 'Ghi mã bàn giao và thời điểm.') + dong('→QC', 'Gửi bằng chứng bàn giao', 'Kèm biên nhận nộp nếu áp dụng.', '40')})}
    ${hub}
    <aside class="vp23-sd-mobile-branches" aria-label="Nhánh trả xử lý và gửi bằng chứng">
      <h4>Nhánh trả xử lý & bằng chứng</h4>
      <ul>
        <li class="${S.fhub ? 'co-su-kien' : ''}"><b>Kiểm soát phát hiện sai lệch → Trung tâm cần xử lý</b><span>Ghi nhận vấn đề, người phụ trách và hồ sơ cần kiểm tra.</span></li>
        <li class="${S.hubc ? 'co-su-kien' : ''}"><b>Sai kết quả → Công việc & lịch (32)</b><span>Giao lại việc, xử lý và chuyển kết quả về kiểm soát${k && k.do ? ` · ${so(k.do)} sổ đỏ` : ''}.</span></li>
        <li class="${S.huba ? 'co-su-kien' : ''}"><b>Thiếu hồ sơ → Khách · sổ · kỳ (06 / 10)</b><span>Bổ sung chứng từ rồi tiếp tục xử lý${choHs ? ` · ${so(choHs)} ô cần hồ sơ` : ''}.</span></li>
        <li class="${S.cf ? 'co-su-kien' : ''}"><b>Công việc & lịch → Kiểm soát chất lượng</b><span>Gửi nghĩa vụ, hạn thực hiện và lần chạy làm căn cứ kiểm tra.</span></li>
        <li><b>Báo cáo & bàn giao → Kiểm soát chất lượng</b><span>Gửi biên nhận và phản hồi sau bàn giao để đối chiếu.</span></li>
      </ul>
    </aside>
  </div>`;
  const chung = [['TrolyCongty', '01 · 34 · 35 Truy cập', 'Đăng nhập, kết nối và phân quyền.', '34'], ['Librarian', '27 Tri thức & nghiên cứu', 'Quy tắc đã được duyệt theo kỳ.', '27'], ['PostAudit', '37 → 02 · 03 Theo dõi', 'Nhật ký → Tổng quan và Văn phòng AI.', '37']];
  return `<section class="vp23-sd" aria-label="Sơ đồ điều phối và kiểm soát chất lượng">
    <div class="vp23-sd-dau"><span><i></i>LUỒNG XỬ LÝ · Sơ đồ điều phối và kiểm soát chất lượng</span><small>${[tenKy, dot ? `Đợt ${esc(dot.dot)} đang chạy` : 'Không có đợt đang chạy'].filter(Boolean).join(' · ')}</small></div>
    <p class="vp23-sd-mobile-intro">Đủ 7 bước · Bước 2 gồm lập kế hoạch và phân công. Đọc từ trên xuống. Các nhánh trả xử lý và gửi bằng chứng nằm cuối quy trình.</p>
    <div class="vp23-sd-rong">${khung}
      <div class="vp23-sd-chu-giai"><span><i class="lien"></i>Giao việc / chuyển kết quả</span><span><i class="lien"></i><b>✓</b>Đủ điều kiện chuyển tiếp</span><span><i class="gach"></i>Trả xử lý</span><span><i class="cham"></i>Gửi bằng chứng</span><span><i class="lien sang"></i>Đang có sự kiện thật</span></div></div>
    <div class="vp23-sd-hep">${o.hep}</div>
    <div class="vp23-sd-chung">${chung.map(([r, t, p, id]) => `<div ${vp23DiMuc(id)} data-robot-interactive><span class="vp23-sd-bot" role="img" aria-label="BOT"></span><span><b>${esc(t)}</b><small>${esc(p)}</small></span></div>`).join('')}</div>
    <p class="vp23-sd-ghi">Khi vận hành, chỉ đánh sáng mũi tên theo sự kiện của đúng khách, sổ, kỳ, mã việc và lần chạy. Bấm thẻ để vào màn; «Robot của bước ↓» cuộn xuống khối robot.</p>
  </section>`;
}
async function vp23DoiNgu(tuyChon = {}) {
  const moHinh = tuyChon.moHinh === true;
  vp23Huy3D();
  await vp23Tai();
  const hienId = new Set(VP23_MUC.filter(vp23Hien).map(m => m.id));
  const ds = VP23_ROBOT.slice();
  VP23_DS = ds;
  const lam = ds.filter(r => vp23TrangThai(r).tt === 'running').length, noi = ds.filter(r => VP23_AI[r.id] || r.id === 'QualityControl').length, chua = ds.filter(r => r.id !== 'QualityControl' && vp23RbChua(r)).length;
  const nutMuc = r => r.man.filter(s => s !== '31' && hienId.has(s)).map(s => VP23_MUC.find(m => m.id === s)).filter(Boolean)
    .map(m => { const di = VP23_AN.has(m.id) ? {} : (VP23_DI[m.id] || {}), man = di.chi_qt && !hsDuocXem() ? di.man_khac : di.man, q = di.q ? di.q() : null;
      return man ? `<button type="button" data-go="${man}" ${q ? `data-q='${esc(JSON.stringify(q))}'` : ''}>${esc(m.ten)}</button>` : `<span>${esc(m.ten)}</span>`; }).join('');
  const the = (r, pb) => {
    const t = vp23TrangThai(r);
    const nhan = r.id !== 'QualityControl' && vp23RbChua(r) ? ` <span class="pill tslate">${VP23_MT.chua[0]}</span>` : '';
    return `<article class="vp23-rb" data-robot-interactive data-id="${esc(r.id)}" data-pb="${esc(pb)}" tabindex="0" aria-label="${esc(r.name)} – ${esc(r.nickname)}">
      ${vp23Robot(r.id, 'medium', t.tt)}
      <div class="vp23-rb-nd"><h3>${esc(r.nickname)}</h3><b>${esc(r.name)}</b>${nhan}<small>${esc(r.department)}</small>
        <p class="vp23-tt ${t.tt}"><i></i>${esc(t.noi)}</p><p>${esc(r.capabilityNote)}</p>
        <span class="vp23-loi">«${esc(r.greeting)}»</span>
        <div class="vp23-muc">${nutMuc(r)}</div></div></article>`;
  };
  // thẻ «người gác cổng» của BOT kiểm soát: rộng cả hàng, số thật từ kết quả chấm KSCL
  const theQc = (r, pb) => {
    const t = vp23TrangThai(r), k = vp23KsTong(), dg = typeof dotGanNhat === 'function' ? dotGanNhat() : null;
    const so_ = k ? `${so(k.so_so)} sổ · điểm TB tạm ${vp23Diem(k.diem_tb)} · xanh ${so(k.xanh)} · vàng ${so(k.vang)} · <span class="vp23-gac-do">đỏ ${so(k.do)}</span> · đang làm ${so(k.dang_lam)}` : 'Chưa có kết quả chấm.';
    return `<article class="vp23-rb vp23-gac" data-robot-interactive data-id="${esc(r.id)}" data-pb="${esc(pb)}" tabindex="0" aria-label="${esc(r.name)} – ${esc(r.nickname)}">
      ${vp23Robot(r.id, 'large', t.tt)}
      <div class="vp23-rb-nd"><small class="vp23-gac-nho">NGƯỜI GÁC CỔNG CHẤT LƯỢNG · BƯỚC ⑤</small><h3>${esc(r.nickname)} · ${esc(r.name)}</h3>
        <span class="vp23-loi">«${esc(r.greeting)}»</span>
        <p class="vp23-tt ${t.tt}"><i></i>${esc(t.noi)}</p><p>${so_}</p>
        <p class="vp23-gac-ghi">${esc(r.capabilityNote)} Hạn nội bộ ngày 12 (sổ) / 15 (tờ khai), hạn dịch vụ ngày 15.</p>
        <div class="vp23-gac-nut"><button type="button" class="btn" data-go="chat_luong">Mở Kiểm soát chất lượng ${ic('chevron')}</button>
          ${k && k.do ? `<button type="button" class="btn" data-go="chat_luong" data-q='${esc(JSON.stringify({tab: 'so', mau: 'DO'}))}'>${so(k.do)} sổ đỏ</button>` : ''}
          ${k && k.can_nguoi_qua_48h ? `<button type="button" class="btn" data-go="chat_luong" data-q='${esc(JSON.stringify({tab: 'ke_toan'}))}'>${so(k.can_nguoi_qua_48h)} ô Cần người &gt; 48 giờ</button>` : ''}
          ${dg && dg.o_can_nguoi ? `<button type="button" class="btn" data-go="hang_doi" data-q='${esc(JSON.stringify({dot: dg.dot, xem: 'can_nguoi'}))}'>Trung tâm cần xử lý · ${so(dg.o_can_nguoi)}</button>` : ''}</div></div></article>`;
  };
  // dải quy trình ① → ⑦: mũi tên chỉ sáng khi bước đó có việc thật (robot đang làm / đợt đang chạy / sổ đỏ trả về)
  const dot = vp23Dot(), k = vp23KsTong(), dg = typeof dotGanNhat === 'function' ? dotGanNhat() : null;
  const soBuoc = {
    '1': VP.d ? `${so(VP.d.tong.so_cty)} công ty` : '',
    '2': dot ? `Đang chạy đợt ${dot.dot}` : (DOT && DOT.length ? `Đợt gần nhất ${DOT[0].dot}` : 'Chưa có đợt'),
    '3': VP.d ? `${so(VP.d.so_cho_nguoi)} ô chờ người` : '',
    '4': VP.d ? `${so(VP.d.tong.cao)} việc mức cao · UNESCO XII` : 'Làm trong UNESCO XII',
    '5': k ? `${so(k.do)} sổ đỏ · TB ${vp23Diem(k.diem_tb)}` : 'Chưa có kết quả chấm',
    '6': 'Quản trị · Kế toán trưởng – xác nhận ghi sổ thật',
    '7': 'Báo cáo tổng 05:30 hằng ngày'
  };
  const sang = b => b.so === '2' ? !!dot : b.so === '5' ? !!(k && k.do) : b.rb.some(id => VP23_RB.has(id) && vp23TrangThai(VP23_RB.get(id)).tt === 'running');
  const dai = b => b.rb.includes('BookPosting') ? 'BookPosting' : b.rb.includes('AccountingReview') ? 'AccountingReview' : b.rb[0];   // robot đại diện của bước
  const day = VP23_BUOC.filter(b => !b.chung).map(b => `<button type="button" class="vp23-buoc ${sang(b) ? 'sang' : ''} ${b.qc ? 'qc' : ''} ${b.nguoi ? 'nguoi' : ''}" ${b.nguoi ? 'disabled' : `data-vp23-cuon="${esc(b.ten)}"`}>
      ${b.rb.length ? vp23Robot(dai(b), 'small', vp23TrangThai(VP23_RB.get(dai(b))).tt) : `<span class="vp23-buoc-nguoi">${ic('user')}</span>`}
      <b>${'①②③④⑤⑥⑦'[+b.so - 1]} ${esc(b.ten)}</b><small>${esc(soBuoc[b.so] || '')}</small></button>`).join('');
  const tra = `<div class="vp23-tra"><span>↩ Thiếu hồ sơ → ① Khách hàng (hồ sơ, hộp thư chứng từ)</span>
      <span class="${k && k.do ? 'sang' : ''}">↩ Sai kết quả → ② Điều phối giao lại${k && k.do ? ` · ${so(k.do)} sổ đỏ` : ''}</span>
      <span>↩ Phản hồi sau bàn giao → ⑤ BOT kiểm soát</span>
      ${dg && dg.o_can_nguoi ? `<button type="button" class="btn" data-go="hang_doi" data-q='${esc(JSON.stringify({dot: dg.dot, xem: 'can_nguoi'}))}'>${ic('alert')} Trung tâm cần xử lý · ${so(dg.o_can_nguoi)} ô</button>` : ''}</div>`;
  const soDo = vp23SoDo({dot, k, dg, soBuoc, chay: s => { const b = VP23_BUOC.find(x => x.so === s); return !!b && b.rb.some(id => VP23_RB.has(id) && vp23TrangThai(VP23_RB.get(id)).tt === 'running'); },
      hep: `<nav class="vp23-day" aria-label="Dây chuyền quy trình">${day}</nav>${tra}`});
  if (tuyChon.soDoOnly === true) return soDo;
  const trongBuoc = new Set(VP23_BUOC.flatMap(b => b.rb)), ngoai = ds.filter(r => !trongBuoc.has(r.id));
  const khoi = VP23_BUOC.filter(b => b.rb.length).map(b => {
    const rbs = b.rb.map(id => VP23_RB.get(id)).filter(Boolean);
    return `<section class="vp23-bk" data-pb="${esc(b.ten)}" data-vp23-khoi-pb="${esc(b.ten)}"><h2 class="vp23-h vp23-bk-h"><span class="vp23-bk-so ${b.qc ? 'qc' : ''}">${esc(b.so)}</span>${esc(b.ten)} · ${rbs.length}
        ${b.man ? `<button type="button" class="vp23-bk-di" data-go="${b.man}">Vào màn ${ic('chevron')}</button>` : ''}</h2>
      <div class="vp23-doi">${rbs.map(r => b.qc ? theQc(r, b.ten) : the(r, b.ten)).join('')}</div></section>`;
  }).join('') + (ngoai.length ? `<section class="vp23-bk" data-pb="${VP23_NGOAI}"><h2 class="vp23-h vp23-bk-h"><span class="vp23-bk-so ngoai">…</span>${VP23_NGOAI} · ${ngoai.length}</h2>
      <p class="subtle" style="margin:-4px 0 8px;font-size:12.5px">Kinh doanh, chăm sóc khách, sáng tạo, sản phẩm: phần lớn chưa có nguồn dữ liệu thật trên BOT TỔNG – vẫn hiện để đủ đội ngũ.</p>
      <div class="vp23-doi">${ngoai.map(r => the(r, VP23_NGOAI)).join('')}</div></section>` : '');
  const chip = [...VP23_BUOC.filter(b => b.rb.length).map(b => [b.ten, b.rb.length]), ...(ngoai.length ? [[VP23_NGOAI, ngoai.length]] : [])];
  // 06/12/2026 chủ DN «đổi bằng hình đính kèm»: đầu màn là ảnh banner Đội ngũ AI UNESCO XII – Ánh Mai (vp_robot.css .vp23-banner); số thật để dòng dưới.
  // Dùng chung dữ liệu, sơ đồ và thẻ robot để hai màn luôn giữ cùng quy trình.
  const dau = moHinh
    ? `<div class="page-head vp23-model-head"><div><h1>MÔ HÌNH HỆ THỐNG AI</h1><p>Luồng điều phối, xử lý nghiệp vụ, kiểm soát và phê duyệt.</p></div><div class="head-actions"><button type="button" class="btn" data-go="doi_ngu">${ic('users')} Xem Đội ngũ AI</button></div></div>
       <p class="vp23-banner-loi vp23-model-intro">Theo dõi đầy đủ quy trình ① → ⑦, các nhánh trả xử lý và bằng chứng. Bấm robot hoặc «Robot của bước» để xem chi tiết bên dưới.</p>`
    : `<div class="vp23-banner" role="img" aria-label="Đội ngũ AI UNESCO XII – Hỗ trợ vận hành toàn diện Công ty dịch vụ kế toán Ánh Mai"></div>
       <p class="vp23-banner-loi">Đủ ${ds.length} robot xếp theo dây chuyền quy trình ① → ⑦; ${noi} robot nối thẳng với việc tự động của BOT TỔNG${lam ? `, ${lam} đang làm` : ''}, ${chua} robot chưa có nội dung để cuối màn.</p>`;
  return (tuyChon.embedded ? '' : dau) + soDo +
    `<div class="vp23-cong"><div class="chips vp23-loc" role="group" aria-label="Lọc theo bước"><button type="button" data-vp23-pb="" aria-pressed="${!VP23_PB}">Tất cả · ${ds.length}</button>${chip.map(([p, n]) => `<button type="button" data-vp23-pb="${esc(p)}" aria-pressed="${VP23_PB === p}">${esc(p)} · ${n}</button>`).join('')}</div></div>
    ${khoi}
    <p class="vp-note" style="margin-top:12px">Rê chuột hoặc chạm vào robot để robot chào; thao tác này không giao việc, không gửi lệnh. ⑥ Người duyệt là người (Quản trị, Kế toán trưởng), không có robot. Robot gắn nhãn «Chưa có nội dung» là robot giữ chỗ: chưa có nguồn dữ liệu thật trên BOT TỔNG.</p>`;
}

/* ---------- màn Tài liệu văn phòng (mục 30) ---------- */
let VP23_TL = null;
async function vp23TaiLieu() {
  const dau = vp23Dau('OfficeWorker', 'Tài liệu văn phòng', 'Tệp Excel, PDF, Word máy đã lập cho văn phòng. Chỉ đọc: tải về xem, không sửa tệp trên máy.');
  if (!hsDuocXem()) return dau + `<div class="note-box warn">${ic('shield')} Tài liệu có số CCCD, MST cá nhân, số BHXH, lương – chỉ Quản trị và Kế toán trưởng được xem.</div>`;
  try { VP23_TL = await api('/api/v2/tai_lieu'); } catch (e) { return dau + `<div class="note-box warn">${ic('alert')} Chưa đọc được danh sách: ${esc(e.message)}</div>`; }
  const d = VP23_TL, nhom = [...new Set(d.ds.map(x => x.nhom))];
  const hang = x => `<tr class="vp23-tl" data-tim="${esc((x.ten + ' ' + x.thu_muc + ' ' + x.nhom).toLowerCase())}"><td><b style="word-break:break-word">${esc(x.ten)}</b><div class="subtle mono" style="font-size:11px">${esc(x.thu_muc || '(thư mục gốc)')}</div></td>
      <td>${esc(x.loai)}</td><td style="white-space:nowrap">${esc(luc(x.luc))}</td><td style="text-align:right;white-space:nowrap">${x.kb >= 1024 ? (x.kb / 1024).toLocaleString('vi-VN', {maximumFractionDigits:1}) + ' MB' : so(x.kb) + ' KB'}</td>
      <td>${x.tai_duoc ? `<a class="btn" href="/api/v2/tai_lieu/tai?ma=${encodeURIComponent(x.ma)}" download>${ic('download')} Tải</a>` : `<span class="subtle" title="Mở trên máy chủ">Lớn hơn ${d.toi_da_mb} MB</span>`}</td></tr>`;
  return dau + `<div class="vp23-cong"><input id="vp23TimTL" class="input" type="search" placeholder="Tìm tên tệp, thư mục…" autocomplete="off" style="max-width:360px;width:100%"><span class="subtle" style="font-size:12.5px">${so(d.ds.length)} tệp sửa trong ${d.so_ngay} ngày gần nhất · mỗi lần tải được ghi nhật ký</span></div>
    ${nhom.map(n => `<section class="vp23-khoi"><h2 class="vp23-h">${esc(n)} <small>· ${esc((d.nguon.find(g => g.nhom === n) || {}).goc || '')}</small></h2>${qlBang(['Tệp', 'Loại', 'Sửa lúc', 'Cỡ', ''], d.ds.filter(x => x.nhom === n).map(hang), 'Không có tệp.')}</section>`).join('') || '<p class="note-box">Chưa có tệp nào trong các thư mục nguồn.</p>'}`;
}

/* ---------- gắn sự kiện sau khi vẽ ---------- */
function vp23SauVe(man) {
  if (man === 'nghiep_vu') {
    $$('[data-vp23-loc]').forEach(b => b.onclick = () => { VP23_LOC = b.dataset.vp23Loc; $$('[data-vp23-loc]').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.vp23-khoi').forEach(k => k.hidden = !!VP23_LOC && k.dataset.khoi !== VP23_LOC); });
    $$('[data-vp23-toi]').forEach(b => b.onclick = () => $('#avatar').click());
    const t = $('#vp23Tim'); if (t) t.oninput = () => { const s = t.value.trim().toLowerCase(); $$('.vp23-the').forEach(x => x.hidden = !!s && !x.dataset.tim.includes(s)); };
  }
  if (man === 'doi_ngu' || man === 'mo_hinh_ai') {
    // 06/12/2026: lọc theo bước quy trình (ẩn cả khối của bước), bấm ô trên dải quy trình thì cuộn tới khối robot của bước
    const loc = () => { $$('[data-vp23-pb]').forEach(x => x.setAttribute('aria-pressed', x.dataset.vp23Pb === VP23_PB)); $$('.vp23-bk').forEach(x => x.hidden = !!VP23_PB && x.dataset.pb !== VP23_PB); };
    $$('[data-vp23-pb]').forEach(b => b.onclick = () => { VP23_PB = b.dataset.vp23Pb; loc(); });
    loc();
    const cuonToi = (el, block = 'start') => {
      const nhom = el.matches('.vp23-bk') ? el : el.closest('.vp23-bk');
      if (nhom && nhom.hidden) { VP23_PB = ''; loc(); }
      el.scrollIntoView({behavior: vp23Giam() ? 'auto' : 'smooth', block});
      const dich = el.matches('.vp23-bk') ? el.querySelector('h2') || el : el;
      if (!dich.hasAttribute('tabindex')) dich.setAttribute('tabindex', '-1');
      dich.focus({preventScroll: true});
    };
    $$('[data-vp23-cuon]').forEach(b => b.onclick = e => {
      e.stopPropagation();
      const buoc = VP23_BUOC.find(x => x.ten === b.dataset.vp23Cuon);
      if (!buoc) return;
      const k = $$('.vp23-bk').find(x => x.dataset.pb === buoc.ten);
      if (!k) { go('doi_ngu', {buoc: buoc.so}); return; }
      cuonToi(k);
    });
    // Sơ đồ riêng không dựng toàn bộ thẻ robot; mở đúng chi tiết ở màn Đội ngũ AI.
    $$('.vp23-sd [data-vp23-rbgo]').forEach(x => x.onclick = e => {
      e.stopPropagation();
      const id = x.dataset.vp23Rbgo;
      if (!VP23_RB.has(id)) return;
      const c = document.querySelector('.vp23-rb[data-id="' + CSS.escape(id) + '"]');
      if (!c) { go('doi_ngu', {robot: id}); return; }
      cuonToi(c, 'center');
    });
    // sơ đồ điều phối: thẻ / dòng là role=link → Enter hoặc phím cách cũng mở màn
    $$('.vp23-sd [role="link"][data-go]').forEach(x => x.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === x) { e.preventDefault(); x.click(); } });
    if (man === 'doi_ngu') {
      const q = ROUTE.q || {}, buoc = VP23_BUOC.find(x => x.so === q.buoc || x.ten === q.buoc);
      const robot = VP23_RB.has(q.robot) ? document.querySelector('.vp23-rb[data-id="' + CSS.escape(q.robot) + '"]') : null;
      const dich = robot || (buoc && $$('.vp23-bk').find(x => x.dataset.pb === buoc.ten));
      if (dich) { VP23_PB = ''; loc(); cuonToi(dich, robot ? 'center' : 'start'); }
    }
    vp23Huy3D();
    if (man === 'mo_hinh_ai') vp23TheoDoiChuyenDong();
  }
  if (man === 'tai_lieu') {
    const t = $('#vp23TimTL'); if (t) t.oninput = () => { const s = t.value.trim().toLowerCase(); $$('.vp23-tl').forEach(x => x.hidden = !!s && !x.dataset.tim.includes(s)); };
  }
}

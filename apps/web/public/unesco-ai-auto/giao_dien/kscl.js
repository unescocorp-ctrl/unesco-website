/* 06/12/2026 KSCL Đợt 2 – màn «Kiểm soát chất lượng» (#/chat_luong), bố cục theo mẫu BOT Kiểm soát gói Văn phòng AI 2.4
   (đầu trang vàng ánh kim – đỏ, thẻ số, thanh tiến độ đợt 3 màu, bảng theo sổ / kế toán / BOT, lịch hạn 3 hạn, tuân thủ).
   Số liệu: GET /api/v2/chat_luong (bot_chat_luong.py) – máy chủ đã lọc theo người xem (kế toán chỉ thấy sổ + điểm của mình).
   Chỉ đọc. Dùng hàm chung của app.js: api, esc, so, ky, luc, ngay, ic, pill, modal, toast, xiiLink, ve. */
'use strict';
const KS = {ky:'', tab:'so', mau:'', nv:'', tim:'', d:null};
const KS_MAU = {XANH:['Xanh','tgreen'], VANG:['Vàng','tgold'], DO:['Đỏ','tred'], DANG_LAM:['Đang làm','tblue'], '':['Chưa chấm','tslate']};
const KS_TT = {HOAN_THANH:'Hoàn thành (khoá / kết chuyển đủ)', DU_VIEC:'Đủ việc', CON_VIEC:'Còn việc', CHUA_DU_CAN_CU:'Chưa đủ căn cứ'};
const KS_HAN = {DUNG_HAN:['Đúng hạn','tgreen'], TRE_NOI_BO:['Trễ hạn nội bộ','tgold'], TRE_PHAP_LY:['Trễ hạn pháp lý','tred'], DANG_TRE_NOI_BO:['Đang trễ hạn nội bộ','tgold'],
  DANG_TRE_PHAP_LY:['Đang trễ hạn pháp lý','tred'], CHUA_DEN_HAN:['Chưa đến hạn','tblue'], KHONG_PHAT_SINH:['Không phát sinh','tslate'], CHUA_RO_NGAY_XONG:['Chưa rõ ngày xong','tslate']};
const KS_TN = {MAY:'Máy (BOT)', KHACH:'Chờ khách', THIET_LAP:'Thiết lập sổ', KE_TOAN:'Kế toán'};
const ksPill = (m, k) => { const x = m[k] || [k || '–', 'tslate']; return `<span class="pill ${x[1]}">${esc(x[0])}</span>`; };
const ksDiem = v => v == null ? '–' : Number(v).toLocaleString('vi-VN', {maximumFractionDigits:1});

(function ksCss() {
  if (document.getElementById('ksclCss')) return;
  const s = document.createElement('style'); s.id = 'ksclCss';
  s.textContent = `.ks-head{border-radius:14px;padding:16px 18px;margin:0 0 14px;color:#fff8e6;background:linear-gradient(120deg,#7a1414 0%,#a3201b 45%,#c8961e 100%);box-shadow:0 4px 14px #7a141433;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.ks-head h1{margin:0;font-size:22px;letter-spacing:.5px;color:#fff3c4}.ks-head p{margin:3px 0 0;color:#ffe9b0;font-size:13px}.ks-head .ks-logo{width:46px;height:46px;border-radius:10px;background:#fff8e6 url(giao_dien/unesco_logo.png) center/80% no-repeat;flex:none}
.ks-head .ks-ctl{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.ks-head select,.ks-head input{border-radius:7px;border:1px solid #e9c46a;padding:5px 8px}.ks-head .btn{color:#7a1414;background:#fff8e6;border-color:#e9c46a}.ks-head label{color:#fff3c4}
.ks-cards{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;margin:0 0 14px}@media(max-width:900px){.ks-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
.ks-card{border:1px solid #e9c46a;border-radius:11px;background:linear-gradient(180deg,#fffaf0,#fff);padding:10px 12px;text-align:left;cursor:pointer}.ks-card b{display:block;font-size:24px;color:#7a1414}.ks-card small{color:#7b6a4a}
.ks-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.ks-tabs button{border:1px solid #e0c27a;background:#fff8e6;border-radius:8px;padding:6px 12px;font-weight:600;color:#7a1414;cursor:pointer}.ks-tabs button[aria-pressed=true]{background:#a3201b;color:#fff3c4;border-color:#a3201b}
.ks-bar{display:flex;height:12px;border-radius:6px;overflow:hidden;background:#eee}.ks-bar i{display:block;height:100%}.ks-bar .x{background:#2f8a57}.ks-bar .k{background:#d9822b}.ks-bar .c{background:#c9ced6}
.ks-leg{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:#555;margin-top:4px}.ks-leg span:before{content:'';display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:-1px;background:var(--c)}
.ks-box{border:1px solid #ecd9a8;border-radius:12px;background:#fff;padding:12px 14px;margin:0 0 14px}.ks-box h2{font-size:16px;margin:0 0 8px;color:#7a1414}
.ks-num{text-align:right;font-variant-numeric:tabular-nums}.ks-row{cursor:pointer}.ks-row:hover{background:#fff8e6}.ks-note{font-size:12px;color:#6b5d45}
.ksd{border:1px solid #e3c878;border-radius:14px;background:linear-gradient(180deg,#fffdf6,#fbf1d6);padding:14px 16px 12px;margin:0 0 14px;overflow-x:auto}
.ksd-in{min-width:1040px}
.ksd h2{margin:0;font-size:24px;letter-spacing:.4px;color:#3a2a08}.ksd .ksd-sub{color:#6b5a30;font-size:13px;margin:2px 0 10px}
.ksd-muctieu{display:flex;justify-content:space-between;gap:10px;background:#f6ebc9;border-radius:8px;padding:7px 12px;font-weight:700;font-size:12px;color:#3a2a08;margin:0 0 10px}
.ksd-pha{display:grid;grid-template-columns:3fr 2fr 3fr;gap:12px;margin:0 0 6px}.ksd-pha span{display:flex;justify-content:space-between;background:linear-gradient(90deg,#f4e3ab,#fbf3d8);border:1px solid #e3c878;border-radius:8px;padding:5px 12px;font-weight:800;font-size:12px;color:#3a2a08}.ksd-pha small{font-weight:500;color:#6b5a30}
.ksd-hang{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:22px;position:relative}
.ksd-b{position:relative;background:#fff;border:1px solid #e3c878;border-radius:10px;padding:8px 9px 9px;box-shadow:0 2px 6px #b8860b26}.ksd-b.chot{border:2px solid #c8961e;background:#fffaf0}
.ksd-b .so{display:inline-flex;width:30px;height:30px;border-radius:50%;align-items:center;justify-content:center;background:linear-gradient(135deg,#f6d46a,#c8961e);font-weight:800;color:#3a2a08;font-size:14px}
.ksd-b .ch{float:right;font-size:10px;font-weight:800;color:#8a6a10;margin-top:6px}.ksd-b h3{margin:6px 0 4px;font-size:14px;line-height:1.15;color:#2b2008}.ksd-b p{margin:0;font-size:11px;line-height:1.35;color:#5a4a28;min-height:46px}
.ksd-b em{display:block;margin-top:6px;font-style:normal;font-size:10.5px;text-align:center;background:#f6ebc9;border-radius:5px;padding:3px 2px;color:#3a2a08}
.ksd-b:not(:last-child):after{content:'➜';position:absolute;right:-19px;top:52px;color:#c8961e;font-size:17px}
.ksd-kn{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:22px;margin:4px 0 0;font-size:10.5px;font-weight:800;color:#8a6a10;text-align:center}
.ksd-vong{border:1.5px dashed #c8961e;border-top:none;border-radius:0 0 10px 10px;height:12px;margin:0 10% 0 24%}
.ksd-go{border:1px solid #e3c878;border-radius:12px;background:linear-gradient(180deg,#fbf0cf,#f3dfa0);padding:10px 14px;margin:6px 8% 8px}
.ksd-go h3{margin:0 0 6px;text-align:center;font-size:15px;color:#3a2a08}.ksd-go div{display:grid;grid-template-columns:repeat(4,1fr);text-align:center;font-size:12px;color:#5a4a28}.ksd-go b{display:block;color:#2b2008;font-size:13px}.ksd-go div>span{border-left:1px solid #e3c878}.ksd-go div>span:first-child{border:none}
.ksd-xong{text-align:center;font-weight:800;color:#3a2a08;background:linear-gradient(180deg,#f3d77a,#c8961e 60%,#e9c75c);border-radius:10px;padding:9px;margin:0 0 8px;font-size:15px}
.ksd-tc{font-size:12px;color:#5a4a28}.ksd-tc b{color:#3a2a08}`;
  document.head.appendChild(s);
})();

async function ksclMan() {
  // 06/12/2026: vào thẳng từ Đội ngũ AI / Nghiệp vụ AI (#/chat_luong?tab=so&mau=DO) – áp một lần cho mỗi địa chỉ
  if ((ROUTE.q.tab || ROUTE.q.mau) && KS.qDa !== location.hash) { KS.qDa = location.hash; KS.tab = ROUTE.q.tab || KS.tab; KS.mau = ROUTE.q.mau || ''; }
  let d;
  try { d = await api('/api/v2/chat_luong?' + new URLSearchParams(KS.ky ? {ky:KS.ky} : {})); }
  catch (e) { return `<div class="page-head"><h1>Kiểm soát chất lượng</h1></div><p class="note-box warn">${esc(e.message)}</p>`; }
  if (d.chua_co) return `<div class="page-head"><h1>Kiểm soát chất lượng</h1></div><p class="note-box">${esc(d.noi)}</p>`;
  KS.d = d; KS.ky = d.ky;
  const t = d.tong, mc = d.moc_chot || {};
  const the = (tab, mau, gt, ten, phu) => `<button class="ks-card" data-ks-tab="${tab}" data-ks-mau="${mau}"><small>${esc(ten)}</small><b>${gt}</b><small>${esc(phu)}</small></button>`;
  const tre = (d.lich_han || []).filter(m => m.muc === 'QUA_HAN' && m.so_con_lai).length, sap = (d.lich_han || []).filter(m => m.muc === 'SAP_HAN' && m.so_con_lai).length;
  const rb = typeof vp23Robot === 'function' ? `<span class="ks-rb" data-robot-interactive>${vp23Robot('QualityControl', 'small', d.tong && d.tong.do ? 'review_required' : 'idle')}</span>` : '<span class="ks-logo" aria-hidden="true"></span>';
  return `<div class="ks-head">${rb}<div><h1>BOT KIỂM SOÁT UNESCO</h1>
      <p>Điều phối cùng BOT TỔNG · tiến độ – đúng hạn – chất lượng – tuân thủ · ${d.xem_het ? 'toàn bộ sổ' : 'sổ của tôi'}</p></div>
      <div class="ks-ctl"><label>Kỳ <select id="ksKy">${(d.cac_ky || []).map(k => `<option value="${k}" ${k === d.ky ? 'selected' : ''}>${ky(k)}</option>`).join('')}</select></label>
      <button class="btn" id="ksLai">${ic('refresh')} Làm mới</button></div></div>
    ${ksSoDo(d)}
    <p class="ks-note">Mốc chốt: quét sổ ${esc(luc(mc.quet_so))} · báo cáo tổng ${esc(luc(mc.bao_cao_tong_luc))} (đến T${esc(mc.bao_cao_tong_den_thang)}) · BOT TỔNG ${esc(luc(mc.bot_tong))}.
      Điểm là <b>tạm</b>: phần tuân thủ pháp luật (20) đã kiểm${d.tuan_thu ? ` (${so(t.tt_sai_lech || 0)} sổ sai lệch, ${so(t.tt_can_soat || 0)} sổ cần soát)` : ''} nhưng mới ở mức <b>đề xuất</b> – chưa cộng vào điểm đến khi quy tắc được duyệt. Tháng chưa xong mà chưa đến hạn nội bộ hiện «Đang làm», chưa tô đỏ.</p>
    <div class="ks-cards">
      ${the('so', '', so(t.so_so), d.xem_het ? 'Sổ đang chấm' : 'Sổ của tôi', `ngoài phạm vi ${so(t.ngoai_pham_vi || 0)}`)}
      ${the('so', '', ksDiem(t.diem_tb), 'Điểm trung bình tạm', `xanh ${so(t.xanh)} · vàng ${so(t.vang)}`)}
      ${the('so', 'DO', so(t.do), 'Sổ đỏ', 'điểm < 70 hoặc trễ')}
      ${the('so', 'DANG_LAM', so(t.dang_lam), 'Đang làm', 'chưa xong, chưa đến hạn')}
      ${the('han', '', so(tre + sap), 'Hạn sắp tới / quá hạn', `quá hạn ${tre} · ≤ 5 ngày ${sap} mốc`)}
      ${the('ke_toan', '', so(t.can_nguoi_qua_48h), 'Cần người quá 48 giờ', 'phần kế toán, ô BOT')}
    </div>
    ${ksDot(d.dot_gan_nhat)}
    <div class="ks-tabs" role="group" aria-label="Xem theo">${[['so', 'Theo sổ'], ['ke_toan', 'Theo kế toán'], ['bot', 'Theo BOT / bước'], ['han', 'Lịch hạn'], ['tuan_thu', 'Tuân thủ pháp luật'], ['hau_kiem', 'Hậu kiểm & độ đúng BOT'], ['cach', 'Cách tính']]
      .map(([k, v]) => `<button data-ks-tab="${k}" aria-pressed="${KS.tab === k}">${v}</button>`).join('')}</div>
    <div id="ksTab">${ksTab()}</div>`;
}

/* 09/12/2026 chủ DN: sơ đồ «Quy trình kiểm soát BOT» (8 bước · 2 chốt · 1 vòng xử lý vướng mắc) đặt đầu màn Kiểm soát chất lượng */
function ksSoDo(d) {
  const B = [
    ['01', 'CHỐT DỮ LIỆU', 'Đúng khách • sổ • kỳ<br>Chốt mốc từng nguồn', 'Đầu vào rõ ràng'],
    ['02', 'KIỂM TRA ĐIỀU KIỆN', 'Đủ đầu vào / phụ thuộc<br>Đúng cấu hình', 'Đạt → đi tiếp', 'CHỐT 1'],
    ['03', 'DUYỆT QUYỀN & LỆNH', 'Đúng quyền • đúng lệnh<br>Nhạy cảm → người duyệt', 'Đủ quyền / đã duyệt'],
    ['04', 'GIAO VIỆC CHO BOT', 'Ưu tiên • phụ thuộc<br>Một chủ lệnh ghi', 'Chống chạy / ghi trùng'],
    ['05', 'BOT THỰC THI', 'Chạy lệnh được giao<br>Lưu nhật ký thực thi', 'Kết / lỗi → xử lý'],
    ['06', 'HẬU KIỂM ĐỘC LẬP', 'Đối chiếu đầu ra<br>Xác thực kết quả lưu', 'Đạt → xác nhận', 'CHỐT 2'],
    ['07', 'XÁC NHẬN XONG THẬT', 'Hậu kiểm đã đạt<br>Có biên nhận, bằng chứng', 'Hoàn tất từng ô'],
    ['08', 'BÁO CÁO BOT TỔNG', 'Cập nhật đúng người<br>Theo dõi phần còn lại', 'Đủ kết quả cuối mới đóng']];
  const x = d && d.dot_gan_nhat && !d.dot_gan_nhat.loi ? d.dot_gan_nhat : null, t = (d && d.tong) || {};
  const tc = x ? `${so(t.so_so)} sổ • ${so(x.tong_can_lam)} ô BOT: ${so(x.xong_that)} xong / ${so(x.ket)} kẹt / ${so(x.chua_chay)} chưa chạy • ${so(t.can_nguoi_qua_48h || 0)} cần người &gt; 48 giờ là chỉ số riêng`
    : `${so(t.so_so || 0)} sổ đang chấm • ${so(t.can_nguoi_qua_48h || 0)} cần người &gt; 48 giờ là chỉ số riêng`;
  return `<section class="ksd" aria-label="Quy trình kiểm soát BOT"><div class="ksd-in">
    <h2>QUY TRÌNH KIỂM SOÁT BOT</h2><div class="ksd-sub">8 bước liên tục • 2 chốt kiểm tra • 1 vòng xử lý vướng mắc · đọc luồng chính từ trái sang phải →</div>
    <div class="ksd-muctieu"><span>BOT TỔNG GIAO MỤC TIÊU</span><span>BOT KIỂM SOÁT GIÁM SÁT XUYÊN SUỐT</span><span>NGƯỜI CÓ QUYỀN DUYỆT KHI CẦN</span></div>
    <div class="ksd-pha"><span>A / CHUẨN BỊ <small>01 → 03</small></span><span>B / THỰC THI <small>04 → 05</small></span><span>C / XÁC NHẬN <small>06 → 08</small></span></div>
    <div class="ksd-hang">${B.map(b => `<div class="ksd-b ${b[4] ? 'chot' : ''}"><span class="so">${b[0]}</span>${b[4] ? `<span class="ch">${b[4]}</span>` : ''}<h3>${b[1]}</h3><p>${b[2]}</p><em>${b[3]}</em></div>`).join('')}</div>
    <div class="ksd-kn"><span></span><span>CHƯA ĐẠT ↓</span><span></span><span></span><span>KẸT / LỖI ↓</span><span>CHƯA ĐẠT ↓</span><span></span><span></span></div>
    <div class="ksd-vong"></div>
    <div class="ksd-go"><h3>GỠ VƯỚNG · RÕ NGƯỜI NHẬN · CÓ HẠN XỬ LÝ</h3><div><span><b>KHÁCH HÀNG</b>Bổ sung chứng từ</span><span><b>KẾ TOÁN</b>Xác nhận nghiệp vụ</span><span><b>THIẾT LẬP SỔ</b>Sửa cấu hình / dữ liệu</span><span><b>KỸ THUẬT / BOT</b>Sửa lỗi • thử lại có giới hạn</span></div></div>
    <p class="ks-note" style="text-align:center;margin:0 0 8px">Gỡ vướng xong → kiểm tra lại bước 02 → chỉ chạy tiếp khi đủ điều kiện</p>
    <div class="ksd-xong">XONG THẬT = THỰC THI THÀNH CÔNG + HẬU KIỂM ĐẠT + CÓ BẰNG CHỨNG</div>
    <div class="ksd-tc"><b>THAM CHIẾU</b> &nbsp; ${tc}<br>Chưa xong và chưa đến hạn → Đang làm. Tuân thủ 20 điểm: chỉ cộng sau khi quy tắc được duyệt.</div>
  </div></section>`;
}
function ksDot(x) {
  if (!x || x.loi) return '';
  const w = n => x.tong_can_lam ? (100 * n / x.tong_can_lam).toFixed(1) : 0;
  const bt = (x.theo_buoc || []).map(b => `<tr><td>${esc(b.ten)}</td><td class="ks-num">${so(b.tong_can_lam)}</td><td class="ks-num">${so(b.da_chay_qua)}</td><td class="ks-num">${so(b.xong_that)}</td><td class="ks-num">${so(b.ket)}</td>
      <td style="min-width:140px"><div class="ks-bar"><i class="x" style="width:${b.tong_can_lam ? 100 * b.xong_that / b.tong_can_lam : 0}%"></i><i class="k" style="width:${b.tong_can_lam ? 100 * b.ket / b.tong_can_lam : 0}%"></i></div></td></tr>`).join('');
  const tn = Object.entries(x.ket_theo_trach_nhiem || {}).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${KS_TN[k] || k} ${v}`).join(' · ');
  return `<section class="ks-box"><h2>Đợt ${esc(x.dot)} ${x.dang_chay ? '<span class="pill tblue">Đang chạy</span>' : '<span class="pill tslate">Đã kết thúc</span>'}</h2>
    <div class="ks-bar" aria-label="Xong thật ${x.xong_that}, kẹt ${x.ket}, chưa chạy ${x.chua_chay} trên ${x.tong_can_lam} ô"><i class="x" style="width:${w(x.xong_that)}%"></i><i class="k" style="width:${w(x.ket)}%"></i><i class="c" style="width:${w(x.chua_chay)}%"></i></div>
    <div class="ks-leg"><span style="--c:#2f8a57">Xong thật ${so(x.xong_that)} (${x.pt_xong_that ?? '–'}%)</span><span style="--c:#d9822b">Kẹt ${so(x.ket)} (${x.pt_ket ?? '–'}%)</span>
      <span style="--c:#c9ced6">${x.da_ket_thuc ? 'Không chạy tới' : 'Chưa chạy'} ${so(x.chua_chay)}</span><span style="--c:transparent">Máy đã chạy qua ${so(x.da_chay_qua)} / ${so(x.tong_can_lam)} ô (${x.pt_da_chay_qua ?? '–'}%)</span></div>
    <p class="ks-note" style="margin:6px 0 0">${x.gio_xong_uoc ? 'Giờ xong ước: ' + esc(luc(x.gio_xong_uoc)) + '. ' : ''}${esc(x.ghi_chu_gio_xong || '')}${tn ? ' Kẹt theo trách nhiệm: ' + esc(tn) + '.' : ''}</p>
    <details style="margin-top:6px"><summary>Theo từng bước</summary><div class="table-wrap"><table class="data-table"><thead><tr><th>Bước</th><th class="ks-num">Cần</th><th class="ks-num">Chạy qua</th><th class="ks-num">Xong thật</th><th class="ks-num">Kẹt</th><th></th></tr></thead><tbody>${bt}</tbody></table></div></details></section>`;
}

function ksLocSo() {
  const q = KS.tim.trim().toLowerCase();
  return (KS.d.so_thang || []).filter(s => (!KS.mau || s.mau === KS.mau) && (!KS.nv || (s.nhan_vien || s.ten_nhan_vien) === KS.nv)
    && (!q || (s.so + ' ' + (s.cong_ty || '') + ' ' + (s.ten_nhan_vien || '')).toLowerCase().includes(q)));
}

function ksTab() {
  const d = KS.d;
  if (KS.tab === 'so') {
    const nvs = [...new Map((d.so_thang || []).map(s => [s.nhan_vien || s.ten_nhan_vien, s.ten_nhan_vien || s.nhan_vien])).entries()].filter(x => x[0]).sort((a, b) => String(a[1]).localeCompare(String(b[1])));
    const ds = ksLocSo();
    return `<div class="actions" style="justify-content:flex-start;flex-wrap:wrap;gap:8px;margin:0 0 8px">
        <input id="ksTim" placeholder="Tìm sổ, công ty, kế toán" value="${esc(KS.tim)}" style="min-width:220px">
        <select id="ksMau"><option value="">Mọi màu</option>${Object.entries(KS_MAU).filter(x => x[0]).map(([k, v]) => `<option value="${k}" ${KS.mau === k ? 'selected' : ''}>${v[0]}</option>`).join('')}</select>
        ${d.xem_het ? `<select id="ksNv"><option value="">Mọi kế toán</option>${nvs.map(([k, v]) => `<option value="${esc(k)}" ${KS.nv === k ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>` : ''}
        <span class="subtle">${so(ds.length)} sổ – tháng · bấm một dòng để xem chi tiết</span></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Sổ</th><th>Kế toán</th><th class="ks-num">Điểm tạm</th><th>Màu</th><th class="ks-num">Tiến độ /30</th><th class="ks-num">Hạn /20</th><th class="ks-num">Chất lượng /30</th><th>Tình trạng</th><th>Hạn</th><th>Việc còn</th></tr></thead><tbody>
      ${ds.slice(0, 400).map(s => { const p = s.phan || {}; return `<tr class="ks-row" data-ks-so="${esc(s.so)}"><td><b class="mono">${esc(s.so)}</b><div class="subtle" style="font-size:12px">${esc(s.cong_ty || '')}</div></td>
        <td>${esc(s.ten_nhan_vien || '')}</td><td class="ks-num"><b>${ksDiem(s.diem)}</b></td><td>${ksPill(KS_MAU, s.mau || '')}</td><td class="ks-num">${ksDiem(p.tien_do)}</td><td class="ks-num">${ksDiem(p.dung_han)}</td><td class="ks-num">${ksDiem(p.chat_luong)}</td>
        <td>${esc(KS_TT[s.trang_thai] || s.trang_thai || '')}</td><td>${s.tt_han ? ksPill(KS_HAN, s.tt_han) : ''}</td><td style="font-size:12px">${esc((s.viec_con || []).map(v => v.viec).join(', '))}</td></tr>`; }).join('') || '<tr><td colspan="10" class="subtle">Không có sổ.</td></tr>'}
      </tbody></table></div>${ds.length > 400 ? `<p class="subtle">Hiện 400 / ${so(ds.length)} dòng – lọc thêm để xem hết.</p>` : ''}`;
  }
  if (KS.tab === 'ke_toan') {
    const kt = d.theo_ke_toan || [], q = d.can_nguoi_qua_48h || [];
    return `<div class="table-wrap"><table class="data-table"><thead><tr><th>Kế toán</th><th class="ks-num">Sổ</th><th class="ks-num">Điểm TB</th><th>Màu</th><th class="ks-num">Xanh / vàng / đỏ / đang làm</th><th class="ks-num">Sổ hoàn tất</th>
        <th class="ks-num">Việc còn (phần kế toán)</th><th class="ks-num">Việc kẹt do máy / khách / thiết lập</th><th class="ks-num">Lỗi chất lượng</th><th class="ks-num">Đúng hạn / trễ</th><th class="ks-num">Xử lý Cần người (trung vị giờ)</th><th class="ks-num">Cần người > 48 giờ</th></tr></thead><tbody>
      ${kt.map(z => `<tr class="ks-row" data-ks-nv="${esc(z.nhan_vien || z.ten)}"><td><b>${esc(z.ten)}</b> <span class="subtle mono">${esc(z.nhan_vien || '')}</span></td><td class="ks-num">${so(z.so_so)}</td><td class="ks-num"><b>${ksDiem(z.diem_tb)}</b></td><td>${ksPill(KS_MAU, z.mau || '')}</td>
        <td class="ks-num">${so(z.xanh)} / ${so(z.vang)} / ${so(z.do)} / ${so(z.dang_lam)}</td><td class="ks-num">${so(z.hoan_tat)}</td><td class="ks-num">${so(z.viec_con_kt)}</td><td class="ks-num">${so(z.viec_con_do_may)}</td><td class="ks-num">${so(z.loi_chat_luong)}</td>
        <td class="ks-num">${so(z.dung_han)} / ${so(z.tre + z.dang_tre)}</td><td class="ks-num">${z.gio_xu_ly_trung_vi == null ? '–' : ksDiem(z.gio_xu_ly_trung_vi) + ` (${so(z.so_lan_xu_ly)} lần)`}</td><td class="ks-num">${so(z.can_nguoi_qua_48h)}</td></tr>`).join('') || '<tr><td colspan="12" class="subtle">Không có.</td></tr>'}
      </tbody></table></div>
      <p class="ks-note">Điểm kế toán = trung bình điểm tạm sổ – tháng phụ trách; KHÔNG trừ việc mà ô BOT đang kẹt do Máy / Khách / Thiết lập sổ hoặc máy chưa chạy. Bấm một dòng để lọc sổ của kế toán đó.
        Thời gian xử lý Cần người tính theo giờ lịch (chưa trừ đêm / ngày nghỉ), chỉ có ở sổ BOT đang chạy.</p>
      <details style="margin-top:8px"><summary><b>Ô Cần người (phần kế toán) quá 48 giờ</b> (${so(q.length)})</summary><div class="table-wrap"><table class="data-table"><thead><tr><th>Sổ</th><th>Bước</th><th>Kỳ</th><th>Kẹt từ</th><th class="ks-num">Giờ</th><th></th></tr></thead><tbody>
        ${q.slice(0, 300).map(x => `<tr><td class="mono">${esc(x.so)}</td><td>${esc((typeof VIEC === 'object' && VIEC[x.buoc]) || x.buoc)}</td><td>${ky(x.ky)}</td><td>${esc(luc(x.bat_dau))}</td><td class="ks-num">${ksDiem(x.gio)}</td>
          <td><a class="btn small primary" href="${xiiLink({so:x.so, ky:x.ky, ma_viec:x.buoc})}">Mở XII</a> <button class="btn small" data-go="tien_do">Theo dõi tiến độ</button></td></tr>`).join('')}</tbody></table></div></details>`;
  }
  if (KS.tab === 'bot') {
    const b = d.theo_buoc || [];
    const tn = o => Object.entries(o || {}).sort((a, c) => c[1] - a[1]).map(([k, v]) => `${KS_TN[k] || k} ${v}`).join(', ') || '–';
    return `<div class="table-wrap"><table class="data-table"><thead><tr><th>Bước BOT</th><th class="ks-num">Ô</th><th class="ks-num">Lần chạy</th><th class="ks-num">Tự xong lần đầu</th><th class="ks-num">Xong cuối</th>
        <th class="ks-num">Chạy lại vô ích</th><th class="ks-num">Thời lượng trung vị / P90 (giây)</th><th>Còn kẹt theo trách nhiệm</th></tr></thead><tbody>
      ${b.map(x => `<tr><td><b>${esc(x.ten)}</b></td><td class="ks-num">${so(x.so_o)}</td><td class="ks-num">${so(x.so_lan_chay)}</td><td class="ks-num">${x.pt_tu_xong_lan_dau ?? '–'}%</td><td class="ks-num">${x.pt_xong_cuoi ?? '–'}%</td>
        <td class="ks-num">${so(x.chay_lai_vo_ich)} (${x.pt_chay_lai_vo_ich ?? '–'}%)</td><td class="ks-num">${x.giay_trung_vi == null ? '–' : so(Math.round(x.giay_trung_vi))} / ${x.giay_p90 == null ? '–' : so(Math.round(x.giay_p90))}</td><td style="font-size:12px">${esc(tn(x.ket_theo_trach_nhiem))}</td></tr>`).join('') || '<tr><td colspan="8" class="subtle">Kỳ này BOT chưa chạy.</td></tr>'}
      </tbody></table></div>
      <p class="ks-note">Chất lượng dịch vụ của chính các BOT trong kỳ ${ky(d.ky)} (sổ thử nghiệm). «Chạy lại vô ích» = lần chạy sau ra đúng trạng thái và lý do như lần trước. Độ đúng sau hậu kiểm và độ đúng theo nhật ký chứng từ XII: thẻ «Hậu kiểm & độ đúng BOT».</p>`;
  }
  if (KS.tab === 'han') {
    const l = d.lich_han || [];
    const MUC = {QUA_HAN:['Quá hạn','tred'], SAP_HAN:['≤ 5 ngày','tgold'], CON_XA:['Còn xa','tslate']};
    return `<div class="table-wrap"><table class="data-table"><thead><tr><th>Ngày</th><th></th><th>Hạn</th><th>Kỳ</th><th class="ks-num">Sổ còn phải làm</th>${d.xem_het ? '<th class="ks-num">Tổng sổ</th><th class="ks-num">Chưa rõ tình trạng</th>' : ''}<th>Sổ</th></tr></thead><tbody>
      ${l.map(m => `<tr><td>${ngay(m.ngay)}<div class="subtle" style="font-size:12px">${m.con_ngay < 0 ? 'quá ' + (-m.con_ngay) + ' ngày' : 'còn ' + m.con_ngay + ' ngày'}</div></td><td>${ksPill(MUC, m.muc)}</td><td>${esc(m.loai)}</td><td>${ky(m.ky)}</td>
        <td class="ks-num"><b>${so(m.so_con_lai)}</b></td>${d.xem_het ? `<td class="ks-num">${so(m.tong_so)}</td><td class="ks-num">${so(m.chua_ro)}</td>` : ''}
        <td style="font-size:12px"><details><summary>${so(m.con_lai.length)} sổ</summary><span class="mono">${esc(m.con_lai.join(', '))}</span></details></td></tr>`).join('') || '<tr><td colspan="8" class="subtle">Không có hạn trong khoảng −15 … +30 ngày.</td></tr>'}
      </tbody></table></div>
      <p class="ks-note">Ba hạn độc lập: nội bộ (sổ xong ngày 12, tờ khai ngày 15), cam kết dịch vụ (ngày 15, một mức chung), pháp lý (tờ khai GTGT ngày 20 / quý, BHXH cuối tháng kế tiếp, tạm nộp TNDN, quyết toán năm), lùi theo ngày nghỉ như XII.
        «Chưa rõ tình trạng»: chưa có nguồn ghi đã nộp (sổ theo dõi tờ khai XII đang trống) – không coi là đã nộp. Sổ chưa xác định kỳ kê khai tạm tính theo tháng.</p>`;
  }
  if (KS.tab === 'tuan_thu') return ksTuanThu(d);
  if (KS.tab === 'hau_kiem') return ksHauKiem();
  return `<div class="ks-box"><h2>Cách tính điểm</h2><pre style="white-space:pre-wrap;font-family:inherit;margin:0">${esc(d.cach_tinh || '')}</pre></div>
    <div class="ks-box"><h2>Sổ ngoài phạm vi chấm (${so((d.ngoai_pham_vi || []).length)})</h2>${(d.ngoai_pham_vi || []).map(x => `<div><b class="mono">${esc(x.so)}</b> – ${esc(x.ly_do)}</div>`).join('') || '<p class="subtle">Không có.</p>'}</div>`;
}

/* 06/12/2026 KSCL Đợt 3 – thẻ «Tuân thủ pháp luật»: ma trận 9 phép kiểm × trạng thái, ảnh hưởng tiền, danh sách sổ có phát hiện,
   quy tắc có ngày hiệu lực (bản nháp → chỉ «đề xuất»). Số liệu: d.tuan_thu (bot_chat_luong._tuan_thu, đã lọc theo người xem). */
const KS_TTT = {KHOP:['Khớp','tgreen'], SAI_LECH:['Sai lệch','tred'], CAN_SOAT:['Cần soát','tgold'], CHUA_DU_CAN_CU:['Chưa đủ căn cứ','tslate'],
  CHUA_DEN_HAN:['Chưa đến hạn','tblue'], KHONG_AP_DUNG:['Không phát sinh','tslate'], CHUA_CHAY:['Chưa chạy','tslate']};
const KS_DUYET = {ACTIVE:['Đã duyệt','tgreen'], REVIEWED:['Đã soát','tblue'], DRAFT:['Bản nháp','tslate']};
const KS_AH = {thue_gtgt_de_nghi_giam:'GTGT đề nghị giảm khấu trừ', thue_gtgt_can_soat:'GTGT cần soát', chi_phi_khong_duoc_tru:'Chi phí có thể không được trừ TNDN',
  tncn_uoc_thieu:'TNCN ước thiếu', bh_cham_nop:'BH tháng trước chưa nộp'};
const ksTien = v => Number(v || 0).toLocaleString('vi-VN') + ' đ';
function ksTtDong(c) {
  const bo = new Set(['so', 'ly_do']);
  const ten = {so_hd:'Số HĐ', ky_hieu:'Ký hiệu', ngay:'Ngày', mst:'MST', nguoi_ban:'Người bán', tong_gom_thue:'Tổng gồm thuế', thue_133:'Thuế 133', tk_co:'TK Có', chung_tu:'Chứng từ',
    chi_phi:'Chi phí', nhan_vien:'Nhân viên', ma:'Mã', thu_nhap:'Thu nhập', luong_dong_bh:'Lương đóng BH', bh_nld:'BH NLĐ', bh_dn:'BH DN', thue:'Thuế', thue_theo_bieu:'Thuế theo biểu',
    thieu:'Thiếu', tai_khoan:'TK', du_cuoi_ky:'Dư cuối kỳ', trich_trong_ky:'Trích trong kỳ', da_nop_trong_ky:'Nộp trong kỳ', da_nop_tu_dau_nam:'Nộp từ đầu năm', ton_cac_thang_truoc:'Tồn tháng trước',
    mau:'Mẫu', ky:'Kỳ', han:'Hạn', nop:'Nộp lúc', tt:'Trạng thái'};
  return Object.entries(c).filter(([k, v]) => !bo.has(k) && k !== 'ma_ct' && v !== null && v !== '').map(([k, v]) => `${esc(ten[k] || k)}: <b>${esc(typeof v === 'number' ? v.toLocaleString('vi-VN') : String(v))}</b>`).join(' · ')
    + (c.ly_do ? `<div class="subtle">${esc(c.ly_do)}</div>` : '');
}
function ksTtPhep(x, maSo) {
  return `<li style="margin:0 0 6px">${ksPill(KS_TTT, x.trang_thai)} <b>${esc(x.ten)}</b> <span class="subtle">(${esc(x.linh_vuc)})</span>
      ${x.muc_ket_luan === 'DE_XUAT' && ['SAI_LECH', 'CAN_SOAT'].includes(x.trang_thai) ? '<span class="pill tslate">đề xuất</span>' : ''}
      ${x.so_lieu ? `<div style="font-size:12px">${esc(x.so_lieu)}</div>` : ''}${x.ly_do ? `<div class="subtle" style="font-size:12px">${esc(x.ly_do)}</div>` : ''}
      <div class="subtle" style="font-size:12px">Quy tắc: ${(x.quy_tac || []).map(q => `<span class="mono">${esc(q.ma)}</span> (${esc(q.can_cu || '')}; hiệu lực ${esc(q.hieu_luc || '')}) ${ksPill(KS_DUYET, q.duyet)}`).join('; ') || '–'}</div>
      ${(x.chi_tiet || []).length ? `<details><summary>${so(x.so_dong)} dòng${x.so_dong > (x.chi_tiet || []).length ? ` (hiện ${(x.chi_tiet || []).length})` : ''}</summary><ol style="margin:4px 0 0 18px;font-size:12px">${x.chi_tiet.map(c => `<li>${ksTtDong(c)}${c.ma_ct && maSo ? ` <a class="btn small" href="${xiiLink({so:maSo, ky:KS.d.ky, ma_viec:''})}">Mở XII</a>` : ''}</li>`).join('')}</ol></details>` : ''}</li>`;
}
function ksTuanThu(d) {
  const t = d.tuan_thu;
  if (!t) return `<p class="note-box">Chưa có kết quả bộ kiểm tuân thủ kỳ ${ky(d.ky)} (kscl.tuan_thu chạy mỗi 6 giờ trong tác vụ KSCL_DO).</p>`;
  KS.ttPhep = KS.ttPhep || ''; KS.ttTT = KS.ttTT ?? 'CO';
  const ma = (t.phep || []).map(p => `<tr class="ks-row" data-ks-tt-phep="${esc(p.ma)}" ${KS.ttPhep === p.ma ? 'style="background:#fff3c4"' : ''}><td><b>${esc(p.ten)}</b><div class="subtle" style="font-size:12px">${esc(p.linh_vuc)} · ${esc(p.ma)}</div></td>
      ${['SAI_LECH', 'CAN_SOAT', 'KHOP', 'CHUA_DU_CAN_CU', 'CHUA_DEN_HAN', 'KHONG_AP_DUNG', 'CHUA_CHAY'].map(k => `<td class="ks-num">${p[k] ? (k === 'SAI_LECH' ? `<b style="color:#a3201b">${so(p[k])}</b>` : k === 'CAN_SOAT' ? `<b style="color:#9a6a00">${so(p[k])}</b>` : so(p[k])) : '<span class="subtle">·</span>'}</td>`).join('')}</tr>`).join('');
  const ah = Object.entries(t.anh_huong || {}).filter(([, v]) => v).map(([k, v]) => `<div class="ks-card" style="cursor:default"><small>${esc(KS_AH[k] || k)}</small><b style="font-size:18px">${ksTien(v)}</b></div>`).join('');
  const loc = s => s.phep.filter(x => (!KS.ttPhep || x.ma === KS.ttPhep) && (KS.ttTT === '' || (KS.ttTT === 'CO' ? ['SAI_LECH', 'CAN_SOAT'].includes(x.trang_thai) : x.trang_thai === KS.ttTT)));
  const ds = (t.so || []).map(s => ({s, p:loc(s)})).filter(z => z.p.length).sort((a, b) => (b.s.sai_lech - a.s.sai_lech) || (b.s.can_soat - a.s.can_soat) || a.s.so.localeCompare(b.s.so));
  const qt = (t.quy_tac || {}).dung || [];
  return `<p class="note-box">${t.tinh_diem ? '' : '<b>Kết quả ở mức ĐỀ XUẤT</b> – chưa cộng / trừ vào điểm: các quy tắc có ngày hiệu lực đang là <b>bản nháp</b>, chưa chuyên viên duyệt. '}
      Chỉ đọc sổ XII trên máy chủ lúc ${esc(luc(t.lap_luc))} (${esc(t.giay)} giây). «Cần soát» là dấu hiệu, cần người xem hồ sơ; «Chưa đủ căn cứ» không bao giờ tự thành «Khớp».</p>
    ${ah ? `<div class="ks-cards">${ah}</div>` : ''}
    <section class="ks-box"><h2>Ma trận phép kiểm × trạng thái (số sổ)</h2><div class="table-wrap"><table class="data-table"><thead><tr><th>Phép kiểm</th><th class="ks-num">Sai lệch</th><th class="ks-num">Cần soát</th><th class="ks-num">Khớp</th>
      <th class="ks-num">Chưa đủ căn cứ</th><th class="ks-num">Chưa đến hạn</th><th class="ks-num">Không phát sinh</th><th class="ks-num">Chưa chạy</th></tr></thead><tbody>${ma}</tbody></table></div>
      <p class="ks-note">Bấm một dòng để lọc danh sách sổ theo phép kiểm đó${KS.ttPhep ? ` – đang lọc <b>${esc(KS.ttPhep)}</b> <button class="btn small" data-ks-tt-phep="">Bỏ lọc</button>` : ''}.</p></section>
    <section class="ks-box"><h2>Sổ có phát hiện</h2>
      <div class="actions" style="justify-content:flex-start;gap:8px;margin:0 0 8px"><select id="ksTtTT">${[['CO', 'Sai lệch + Cần soát'], ['SAI_LECH', 'Chỉ sai lệch'], ['CAN_SOAT', 'Chỉ cần soát'], ['CHUA_DU_CAN_CU', 'Chưa đủ căn cứ'], ['', 'Mọi trạng thái']]
        .map(([k, v]) => `<option value="${k}" ${KS.ttTT === k ? 'selected' : ''}>${v}</option>`).join('')}</select><span class="subtle">${so(ds.length)} sổ</span></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Sổ</th><th>Kế toán</th><th class="ks-num">Sai lệch</th><th class="ks-num">Cần soát</th><th class="ks-num">Điểm tuân thủ dự kiến /20</th><th>Phát hiện</th></tr></thead><tbody>
      ${ds.slice(0, 300).map(({s, p}) => `<tr class="ks-row" data-ks-so="${esc(s.so)}"><td class="mono"><b>${esc(s.so)}</b></td><td>${esc(s.ten_nhan_vien || '')}</td><td class="ks-num">${so(s.sai_lech)}</td><td class="ks-num">${so(s.can_soat)}</td>
        <td class="ks-num">${ksDiem(s.diem_de_xuat)}</td><td style="font-size:12px">${p.map(x => `${ksPill(KS_TTT, x.trang_thai)} ${esc(x.ten)}${x.so_lieu ? ' – ' + esc(x.so_lieu) : ''}`).join('<br>')}</td></tr>`).join('') || '<tr><td colspan="6" class="subtle">Không có.</td></tr>'}
      </tbody></table></div></section>
    <details class="ks-box"><summary><b>Căn cứ có phiên bản – quy tắc đang dùng (${so(qt.length)})</b></summary>
      <p class="ks-note">Tệp quy tắc gói Văn phòng AI 2.4: ${(t.quy_tac || {}).so_quy_tac || '–'} quy tắc, mã băm ${(t.quy_tac || {}).khop_goi_2_4 ? 'khớp' : '<b>KHÔNG khớp</b>'} bản gói. Duyệt / kích hoạt do chuyên viên làm – người lập không tự duyệt.</p>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Mã</th><th>Lĩnh vực</th><th>Căn cứ</th><th>Hiệu lực</th><th>Nội dung kiểm</th><th>Duyệt</th></tr></thead><tbody>
      ${qt.map(q => `<tr><td class="mono">${esc(q.ma)}${q.noi_bo ? ' <span class="pill tslate">nội bộ</span>' : ''}</td><td>${esc(q.linh_vuc || '')}</td><td style="font-size:12px">${esc(q.can_cu || '')}</td><td>${esc(q.hieu_luc_tu || '')} → ${esc(q.hieu_luc_den || '…')}</td>
        <td style="font-size:12px">${esc(q.mo_ta || '')}</td><td>${ksPill(KS_DUYET, q.duyet)}</td></tr>`).join('')}</tbody></table></div></details>
    <details class="ks-box"><summary><b>Cách kiểm</b></summary><pre style="white-space:pre-wrap;font-family:inherit;margin:0;font-size:12px">${esc(t.cach_tinh || '')}</pre></details>`;
}

/* 06/12/2026 KSCL Đợt 4 – thẻ «Hậu kiểm & độ đúng BOT»: mẫu hậu kiểm tháng (100 % sổ đỏ + 10 % còn lại theo doanh thu),
   người soát ghi 5 mục + đúng / sai từng hoá đơn mẫu (POST /api/v2/chat_luong/hau_kiem – không tự soát sổ mình),
   độ đúng BOT theo nhật ký chứng từ XII. Số liệu: GET /api/v2/chat_luong/hau_kiem (máy chủ đã lọc theo người xem). */
const KS_HK_KQ = {DAT:['Đạt','tgreen'], KHONG_DAT:['Không đạt','tred'], KHONG_AP_DUNG:['Không áp dụng','tslate'], '':['Chưa chấm','tslate']};
const ksPt = v => v == null ? '–' : ksDiem(v) + '%';
function ksHkTai() {
  if (KS.hkDang) return; KS.hkDang = true;
  api('/api/v2/chat_luong/hau_kiem?' + new URLSearchParams({ky:KS.ky}))
    .then(d => { KS.hk = d; }).catch(e => { KS.hk = {loi:e.message}; })
    .finally(() => { KS.hkDang = false; KS.hkKy = KS.ky; if (KS.tab === 'hau_kiem') ksVeTab(); });
}
function ksHauKiem() {
  if (!KS.hk || KS.hkKy !== KS.ky) { ksHkTai(); return '<p class="subtle">Đang tải mẫu hậu kiểm…</p>'; }
  const h = KS.hk;
  if (h.loi) return `<p class="note-box warn">${esc(h.loi)}</p>`;
  const bot = ksBotDung(h.do_dung_bot);
  if (h.chua_co) return `<p class="note-box">${esc(h.noi)}${(h.cac_ky || []).length ? ' Kỳ đã có mẫu: ' + h.cac_ky.map(ky).join(', ') + '.' : ''}</p>${bot}`;
  const t = h.tong || {}, b = h.hd_bot || {}, n = h.hd_nguoi || {};
  const tinh = m => { const r = m.ket_qua || {}, mu = Object.values(r.muc || {});
    return r.xong ? '<span class="pill tgreen">Đã soát xong</span>' : mu.length ? '<span class="pill tgold">Đang soát</span>' : '<span class="pill tslate">Chưa soát</span>'; };
  const dem = (m, k) => Object.values((m.ket_qua || {}).muc || {}).filter(x => x.ket_qua === k).length;
  const hdSai = m => Object.values((m.ket_qua || {}).hoa_don || {}).filter(v => v === 'SAI').length;
  return `<p class="note-box">Mẫu kỳ ${ky(h.ky)} lập ${esc(luc(h.lap_luc))}: <b>${so(t.so_do)}</b> sổ đỏ (100 %) + <b>${so(t.so_ngau_nhien)}</b> / ${so(t.so_con_lai)} sổ còn lại (10 %, ngẫu nhiên theo doanh thu, cố định theo kỳ).
      ${h.xem_het ? 'Người soát không được soát sổ mình phụ trách (tách lập – soát).' : 'Bạn chỉ xem kết quả hậu kiểm sổ mình phụ trách.'} Hậu kiểm là thước đo độc lập của độ đúng – BOT và người.</p>
    <div class="ks-cards">
      <div class="ks-card" style="cursor:default"><small>Sổ trong mẫu</small><b>${so(t.so_mau)}</b><small>đỏ ${so(t.so_do)} · ngẫu nhiên ${so(t.so_ngau_nhien)}</small></div>
      <div class="ks-card" style="cursor:default"><small>Đã soát xong</small><b>${so(t.so_xong || 0)}</b><small>/ ${so(t.so_mau)} sổ</small></div>
      <div class="ks-card" style="cursor:default"><small>HĐ BOT ghi – đúng khi hậu kiểm</small><b>${ksPt(b.ty_le_dung)}</b><small>${so(b.hd_soat || 0)} HĐ đã soát, sai ${so(b.hd_sai || 0)}</small></div>
      <div class="ks-card" style="cursor:default"><small>HĐ người ghi – đúng khi hậu kiểm</small><b>${ksPt(n.ty_le_dung)}</b><small>${so(n.hd_soat || 0)} HĐ đã soát, sai ${so(n.hd_sai || 0)}</small></div>
      <div class="ks-card" style="cursor:default"><small>BOT: chứng từ không bị người sửa</small><b>${ksPt(((h.do_dung_bot || {}).tong || {}).do_dung)}</b><small>theo nhật ký XII</small></div>
      <div class="ks-card" style="cursor:default"><small>Mục soát không đạt</small><b>${so(h.mau.reduce((a, m) => a + dem(m, 'KHONG_DAT'), 0))}</b><small>trên ${so(h.mau.length * 5)} mục</small></div>
    </div>
    <section class="ks-box"><h2>Sổ trong mẫu</h2><div class="table-wrap"><table class="data-table"><thead><tr><th>Sổ</th><th>Kế toán</th><th>Chọn vì</th><th>Màu</th><th class="ks-num">Doanh thu tháng</th>
      <th class="ks-num">HĐ mẫu (BOT ghi)</th><th>Tình trạng soát</th><th class="ks-num">Đạt / không đạt</th><th class="ks-num">HĐ sai</th><th>Người soát</th><th></th></tr></thead><tbody>
      ${h.mau.map(m => { const hd = ((m.chung_cu || {}).HD || {}).hoa_don || []; const r = m.ket_qua || {};
        return `<tr><td class="mono"><b>${esc(m.so)}</b><div class="subtle" style="font-size:12px">${esc(m.cong_ty || '')}</div></td><td>${esc(m.ten_nhan_vien || '')}</td>
        <td>${m.ly_do === 'DO' ? '<span class="pill tred">Sổ đỏ</span>' : '<span class="pill tblue">Ngẫu nhiên</span>'}</td><td>${ksPill(KS_MAU, m.mau_diem || '')}</td><td class="ks-num">${so(m.doanh_thu)}</td>
        <td class="ks-num">${so(hd.length)} (${so(hd.filter(x => x.bot_ghi).length)})</td><td>${tinh(m)}</td><td class="ks-num">${so(dem(m, 'DAT'))} / ${so(dem(m, 'KHONG_DAT'))}</td><td class="ks-num">${so(hdSai(m))}</td>
        <td style="font-size:12px">${esc(r.nguoi_soat || '')}${r.luc ? '<br>' + esc(luc(r.luc)) : ''}</td>
        <td><button class="btn small ${m.duoc_soat ? 'primary' : ''}" data-ks-hk="${esc(m.so)}">${m.duoc_soat ? 'Soát' : 'Xem'}</button></td></tr>`; }).join('') || '<tr><td colspan="11" class="subtle">Không có sổ.</td></tr>'}
      </tbody></table></div></section>
    <section class="ks-box"><h2>Theo kế toán phụ trách</h2><div class="table-wrap"><table class="data-table"><thead><tr><th>Kế toán</th><th class="ks-num">Sổ mẫu</th><th class="ks-num">Đã soát</th>
      <th class="ks-num">Mục đạt</th><th class="ks-num">Số lỗi</th><th class="ks-num">HĐ đúng</th></tr></thead><tbody>
      ${(h.theo_ke_toan || []).map(z => `<tr><td><b>${esc(z.ten || z.nhan_vien)}</b></td><td class="ks-num">${so(z.so_mau)}</td><td class="ks-num">${so(z.so_xong)}</td><td class="ks-num">${ksPt(z.ty_le_muc_dat)}</td>
        <td class="ks-num">${so(z.so_loi)}</td><td class="ks-num">${ksPt(z.ty_le_dung_hd)} <span class="subtle">(${so(z.hd_soat)} HĐ)</span></td></tr>`).join('')}</tbody></table></div></section>
    ${bot}
    <details class="ks-box"><summary><b>Cách chọn mẫu và danh mục soát</b></summary><pre style="white-space:pre-wrap;font-family:inherit;margin:0;font-size:12px">${esc(h.cach_chon || '')}</pre></details>`;
}
function ksBotDung(x) {
  if (!x) return '<p class="note-box">Chưa đo độ đúng BOT (kscl.do_dung_bot).</p>';
  const t = x.tong;
  return `<section class="ks-box"><h2>Độ đúng BOT theo nhật ký chứng từ XII</h2>
    ${t ? `<p>Tài khoản BOT <span class="mono">${esc((x.tai_khoan_bot || []).join(', '))}</span> đã ghi <b>${so(t.bot_ghi)}</b> chứng từ trên ${so(t.so_so)} sổ; người sửa / xoá lại <b>${so(t.nguoi_cham)}</b> → độ đúng <b>${ksPt(t.do_dung)}</b>. Đo lúc ${esc(luc(x.lap_luc))}.</p>
    <div class="table-wrap"><table class="data-table" style="max-width:520px"><thead><tr><th>Tháng</th><th class="ks-num">BOT ghi</th><th class="ks-num">Người sửa / xoá</th><th class="ks-num">Độ đúng</th></tr></thead><tbody>
      ${(x.theo_thang || []).map(r => `<tr><td>T${String(r.thang).padStart(2, '0')}</td><td class="ks-num">${so(r.bot_ghi)}</td><td class="ks-num">${so(r.nguoi_cham)}</td><td class="ks-num">${ksPt(r.do_dung)}</td></tr>`).join('')}</tbody></table></div>` : ''}
    <details style="margin-top:6px"><summary>Theo sổ (${so((x.so || []).length)})</summary><div class="table-wrap"><table class="data-table"><thead><tr><th>Sổ</th><th>Kế toán</th><th class="ks-num">BOT ghi</th><th class="ks-num">Người sửa / xoá</th><th class="ks-num">Độ đúng</th><th>Ví dụ</th></tr></thead><tbody>
      ${(x.so || []).map(z => `<tr><td class="mono">${esc(z.so)}</td><td>${esc(z.ten_nhan_vien || '')}</td><td class="ks-num">${so(z.bot_ghi)}</td><td class="ks-num">${so(z.nguoi_cham)}</td><td class="ks-num">${ksPt(z.do_dung)}</td>
        <td style="font-size:12px">${(z.vi_du || []).map(v => `${esc(v.viec)} CT ${esc(v.so_ct)} (${esc(v.ngay)}) – ${esc(v.nguoi)} ${esc(luc(v.luc))}`).join('<br>')}</td></tr>`).join('')}</tbody></table></div></details>
    <p class="ks-note">${esc(x.cach_tinh || '')}</p></section>`;
}
function ksHkSoat(maSo) {
  const m = ((KS.hk || {}).mau || []).find(x => x.so === maSo); if (!m) return;
  const c = m.chung_cu || {}, r = m.ket_qua || {}, mu = r.muc || {}, dis = m.duoc_soat ? '' : 'disabled';
  const phep = ds => (ds || []).map(p => `${ksPill(KS_TTT, p.trang_thai)} <span class="mono">${esc(p.ma)}</span>${p.so_lieu ? ' – ' + esc(p.so_lieu) : ''}`).join('<br>');
  const cc = {
    HD: `${so((c.HD || {}).hoa_don ? c.HD.hoa_don.length : 0)} hoá đơn mẫu bên dưới; ${so((c.HD || {}).chua_co_ct || 0)} chưa có chứng từ.`,
    SP: c.SP ? (c.SP.co_so_phu ? `Sổ phụ: vào ${ksTien(c.SP.sp_vao)}, ra ${ksTien(c.SP.sp_ra)} (${so(c.SP.sp_dong)} dòng, ${so(c.SP.sp_chua_ct)} chưa có chứng từ) · TK 112: Nợ ${ksTien(c.SP.no_112)}, Có ${ksTien(c.SP.co_112)} · lệch vào ${ksTien(c.SP.lech_vao)}, lệch ra ${ksTien(c.SP.lech_ra)}`
      : `Sổ chưa có bảng sổ phụ XII · TK 112: Nợ ${ksTien(c.SP.no_112)}, Có ${ksTien(c.SP.co_112)}`) : '',
    LG: phep((c.LG || {}).phep), TK: phep((c.TK || {}).phep) + (c.TK && c.TK.han_phap_ly ? `<br>Hạn pháp lý ${ngay(c.TK.han_phap_ly)} · kỳ kê khai ${esc(c.TK.ky_ke_khai || '')}` : ''),
    KC: c.KC ? `${esc(KS_TT[c.KC.trang_thai] || c.KC.trang_thai || '')}${(c.KC.viec_con || []).length ? ' · việc còn: ' + esc(c.KC.viec_con.join(', ')) : ''}` : ''};
  const muc = (KS.hk.muc || []).map(x => { const v = mu[x.ma] || {};
    return `<tr><td><b>${esc(x.ten)}</b><div style="font-size:12px" class="subtle">Máy chuẩn bị: ${cc[x.ma] || '–'}</div>${v.nguoi ? `<div class="subtle" style="font-size:11px">${esc(v.nguoi)} · ${esc(luc(v.luc))}</div>` : ''}</td>
      <td><select data-hk-kq="${x.ma}" ${dis}>${Object.entries(KS_HK_KQ).map(([k, t]) => `<option value="${k}" ${(v.ket_qua || '') === k ? 'selected' : ''}>${t[0]}</option>`).join('')}</select></td>
      <td><input type="number" min="0" max="999" style="width:64px" data-hk-loi="${x.ma}" value="${esc(v.so_loi ?? '')}" ${dis}></td>
      <td><textarea rows="2" style="width:100%;min-width:200px" data-hk-gc="${x.ma}" ${dis}>${esc(v.ghi_chu || '')}</textarea></td></tr>`; }).join('');
  const hd = ((c.HD || {}).hoa_don || []).map(x => { const v = (r.hoa_don || {})[String(x.ma_so)] || '';
    return `<tr><td>${esc(x.mua_ban)}</td><td class="mono">${esc(x.ky_hieu)} ${esc(x.so_hd)}</td><td>${ngay(x.ngay)}</td><td style="font-size:12px">${esc(x.ten)}<div class="subtle mono">${esc(x.mst)}</div></td><td class="ks-num">${so(x.tien)}</td>
      <td class="mono">${esc(x.so_ct || '–')}</td><td class="mono">${esc(x.tk_no)} / ${esc(x.tk_co)}</td><td>${x.bot_ghi ? '<span class="pill tblue">BOT</span>' : esc(x.ai_ghi || '–')}</td>
      <td><select data-hk-hd="${x.ma_so}" ${dis}><option value="" ${v === '' ? 'selected' : ''}>–</option><option value="DUNG" ${v === 'DUNG' ? 'selected' : ''}>Đúng</option><option value="SAI" ${v === 'SAI' ? 'selected' : ''}>Sai</option></select></td></tr>`; }).join('');
  modal(`Hậu kiểm ${m.so} · ${ky(KS.hk.ky)}`, `<p><b>${esc(m.cong_ty || '')}</b> · kế toán ${esc(m.ten_nhan_vien || '')} · ${m.ly_do === 'DO' ? 'sổ đỏ' : 'chọn ngẫu nhiên'} · ${r.xong ? '<span class="pill tgreen">Đã soát xong</span>' : ''}</p>
    ${m.duoc_soat ? '' : '<p class="note-box">Chỉ xem – bạn là kế toán phụ trách sổ này hoặc không có quyền soát.</p>'}
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Mục soát</th><th>Kết quả</th><th>Số lỗi</th><th>Ghi chú</th></tr></thead><tbody>${muc}</tbody></table></div>
    <h3 style="margin:10px 0 4px">Hoá đơn mẫu – đối chiếu với chứng từ</h3>
    <div class="table-wrap"><table class="data-table"><thead><tr><th></th><th>Ký hiệu · số</th><th>Ngày</th><th>Người bán / mua</th><th class="ks-num">Tiền</th><th>Chứng từ</th><th>TK Nợ / Có</th><th>Ai ghi</th><th>Kết quả</th></tr></thead><tbody>${hd || '<tr><td colspan="9" class="subtle">Tháng này không có hoá đơn.</td></tr>'}</tbody></table></div>
    <div class="actions"><a class="btn" href="${xiiLink({so:m.so, ky:KS.hk.ky, ma_viec:''})}">Mở thẳng XII</a>
      ${m.duoc_soat ? `<button class="btn" data-ks-hk-luu="${esc(m.so)}" data-xong="">Lưu</button><button class="btn primary" data-ks-hk-luu="${esc(m.so)}" data-xong="1">Lưu & soát xong</button>` : ''}</div>`);
}
async function ksHkLuu(maSo, xong) {
  const muc = {}, hoa_don = {};
  document.querySelectorAll('[data-hk-kq]').forEach(e => { const k = e.dataset.hkKq;
    muc[k] = {ket_qua:e.value, so_loi:(document.querySelector(`[data-hk-loi="${k}"]`) || {}).value || 0, ghi_chu:(document.querySelector(`[data-hk-gc="${k}"]`) || {}).value || ''}; });
  document.querySelectorAll('[data-hk-hd]').forEach(e => { hoa_don[e.dataset.hkHd] = e.value; });
  const body = {ky:KS.hk.ky, so:maSo, muc, hoa_don}; if (xong) body.xong = true;
  try { const r = await api('/api/v2/chat_luong/hau_kiem', body); toast(r.noi || 'Đã lưu'); close(); KS.hk = null; ksVeTab(); }
  catch (e) { toast(e.message); }
}

function ksChiTiet(ma) {
  const s = (KS.d.so_thang || []).find(x => x.so === ma); if (!s) return;
  const p = s.phan || {};
  const dong = (ten, gt, max) => `<tr><td>${ten}</td><td class="ks-num"><b>${gt == null ? 'chưa chấm' : ksDiem(gt)}</b></td><td class="ks-num">/ ${max}</td></tr>`;
  const viec = (s.viec_con || []).map(v => `<li><b>${esc(v.viec)}</b> ${v.trach_nhiem && v.trach_nhiem !== 'KE_TOAN' ? `<span class="pill tblue">${esc(KS_TN[v.trach_nhiem] || v.trach_nhiem)} – không trừ kế toán</span>` : ''}
      ${v.so_lieu ? `<div class="subtle" style="font-size:12px">${esc(v.so_lieu)}</div>` : ''}${v.cach ? `<div style="font-size:12px">Cách xử lý: ${esc(v.cach)}</div>` : ''}</li>`).join('');
  const cl = (s.chat_luong || []).map(f => `<li><span class="pill ${f.muc === 'CAO' ? 'tred' : f.muc === 'TB' ? 'tgold' : 'tslate'}">${esc(f.muc)}</span> <b>${esc(f.viec)}</b> <span class="subtle">(${esc(f.pham_vi)})</span>
      ${f.so_lieu ? `<div class="subtle" style="font-size:12px">${esc(f.so_lieu)}</div>` : ''}${f.cach ? `<div style="font-size:12px">Cách xử lý: ${esc(f.cach)}</div>` : ''}</li>`).join('');
  const b = s.bot || {};
  modal(`${s.so} · ${ky(s.ky)}`, `<p><b>${esc(s.cong_ty || '')}</b> · ${esc(s.ten_nhan_vien || '')} · ${ksPill(KS_MAU, s.mau || '')} điểm tạm <b>${ksDiem(s.diem)}</b>${s.diem_ke_toan != null && s.diem_ke_toan !== s.diem ? ` (điểm tính cho kế toán ${ksDiem(s.diem_ke_toan)})` : ''}</p>
    <table class="data-table" style="max-width:420px"><tbody>${dong('Tiến độ', p.tien_do, 30)}${dong('Đúng hạn', p.dung_han, 20)}${dong('Chất lượng nghiệp vụ', p.chat_luong, 30)}${dong('Tuân thủ pháp luật', p.tuan_thu, 20)}</tbody></table>
    <p>Tình trạng: <b>${esc(KS_TT[s.trang_thai] || s.trang_thai || '')}</b>${s.ngay_xong_uoc ? ` · xong khoảng ${ngay(s.ngay_xong_uoc)}` : ''} · ${s.tt_han ? ksPill(KS_HAN, s.tt_han) : ''}
      <br>Hạn nội bộ ${ngay(s.han_noi_bo)} · hạn pháp lý ${ngay(s.han_phap_ly)} · kỳ kê khai ${esc(s.ky_ke_khai || '')}</p>
    ${b.tong_can_lam ? `<p>Ô BOT kỳ này: cần ${so(b.tong_can_lam)} · xong thật ${so(b.xong_that)} · kẹt ${so(b.ket)} · chưa chạy ${so(b.chua_chay)}</p>` : ''}
    <h3 style="margin:10px 0 4px">Việc còn (${so((s.viec_con || []).length)})</h3>${viec ? `<ul style="margin:0 0 0 18px">${viec}</ul>` : '<p class="subtle">Không còn.</p>'}
    <h3 style="margin:10px 0 4px">Lỗi chất lượng còn mở (${so((s.chat_luong || []).length)})</h3>${cl ? `<ul style="margin:0 0 0 18px">${cl}</ul>` : '<p class="subtle">Không có.</p>'}
    ${(() => { const tt = ((KS.d.tuan_thu || {}).so || []).find(x => x.so === s.so); if (!tt) return '';
      const ph = tt.phep.filter(x => !['KHOP', 'KHONG_AP_DUNG'].includes(x.trang_thai));
      return `<h3 style="margin:10px 0 4px">Tuân thủ pháp luật – ${KS.d.tuan_thu.tinh_diem ? '' : 'đề xuất, '}điểm dự kiến ${ksDiem(tt.diem_de_xuat)} / 20</h3>
        ${ph.length ? `<ul style="margin:0 0 0 18px">${ph.map(x => ksTtPhep(x, s.so)).join('')}</ul>` : '<p class="subtle">Các phép kiểm đều khớp hoặc không phát sinh.</p>'}`; })()}
    ${(s.phap_ly_de_xuat || []).length ? `<h3 style="margin:10px 0 4px">Pháp lý – đề xuất (chưa chấm)</h3><ul style="margin:0 0 0 18px">${s.phap_ly_de_xuat.map(x => `<li>${esc(x.viec)} <span class="subtle" style="font-size:12px">${esc(x.so_lieu || '')}</span></li>`).join('')}</ul>` : ''}
    ${(s.ghi_chu || []).length ? `<p class="ks-note">${esc(s.ghi_chu.join(' '))}</p>` : ''}
    <div class="actions"><a class="btn primary" href="${xiiLink({so:s.so, ky:s.ky, ma_viec:''})}">Mở thẳng XII</a><button class="btn" data-go="tien_do">Theo dõi tiến độ</button></div>`);
}

function ksclSauVe() {
  const k = document.getElementById('ksKy'); if (k) k.onchange = () => { KS.ky = k.value; ve(); };
  const l = document.getElementById('ksLai'); if (l) l.onclick = () => ve();
  ksGanTab();
}
function ksGanTab() {
  const t = document.getElementById('ksTim'); if (t) t.oninput = () => { KS.tim = t.value; const p = t.selectionStart; ksVeTab(); const n = document.getElementById('ksTim'); if (n) { n.focus(); n.setSelectionRange(p, p); } };
  const m = document.getElementById('ksMau'); if (m) m.onchange = () => { KS.mau = m.value; ksVeTab(); };
  const n = document.getElementById('ksNv'); if (n) n.onchange = () => { KS.nv = n.value; ksVeTab(); };
  const tt = document.getElementById('ksTtTT'); if (tt) tt.onchange = () => { KS.ttTT = tt.value; ksVeTab(); };
}
function ksVeTab() {
  const el = document.getElementById('ksTab'); if (!el) return;
  el.innerHTML = ksTab(); ksGanTab();
  document.querySelectorAll('.ks-tabs [data-ks-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ksTab === KS.tab)));
}
document.addEventListener('click', e => {
  if (typeof ROUTE === 'undefined' || ROUTE.man !== 'chat_luong' || !KS.d) return;
  const tab = e.target.closest('[data-ks-tab]');
  if (tab) { KS.tab = tab.dataset.ksTab; if (tab.dataset.ksMau !== undefined) KS.mau = tab.dataset.ksMau; ksVeTab(); return; }
  const hl = e.target.closest('[data-ks-hk-luu]'); if (hl) { ksHkLuu(hl.dataset.ksHkLuu, !!hl.dataset.xong); return; }
  const hk = e.target.closest('[data-ks-hk]'); if (hk) { ksHkSoat(hk.dataset.ksHk); return; }
  const tp = e.target.closest('[data-ks-tt-phep]'); if (tp) { KS.ttPhep = KS.ttPhep === tp.dataset.ksTtPhep ? '' : tp.dataset.ksTtPhep; ksVeTab(); return; }
  const r = e.target.closest('[data-ks-so]'); if (r) { ksChiTiet(r.dataset.ksSo); return; }
  const nv = e.target.closest('[data-ks-nv]'); if (nv) { KS.nv = nv.dataset.ksNv; KS.tab = 'so'; KS.mau = ''; ksVeTab(); }
});

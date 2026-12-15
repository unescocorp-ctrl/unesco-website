/* BOT TỔNG – giao diện Ánh Mai (29/11/2026).
   Luồng: Tổng quan → Hàng đợi → Duyệt đối chiếu sổ phụ → Nhật ký (+ Trạm và kết nối giữ đèn, nút cũ).
   API cũ: /api/trang_thai, /api/bao_cao, /api/bam, /api/dot, /api/dang_nhap. API mới: /api/v2/*. */
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const G = {
  dashboard:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  queue:'<rect x="3" y="3.5" width="18" height="12" rx="2"/><path d="M8 8h8M6 18h12M9 21h6"/>',
  review:'<path d="M9 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9"/><rect x="9" y="2" width="7" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v3M8 10h6M8 14h3m3 2 2.2 2.3L21 13"/>',
  layers:'<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  chart:'<path d="M4 3v17h17M8 16v-5m5 5V6m5 10V9"/>',
  activity:'<path d="M2 12h4l3-8 5 16 3-9 2 1h3"/>',
  history:'<path d="M3.5 11a8.5 8.5 0 1 1 2.1 6.7M3 6v5h5M12 7.5V12l3 2"/>',
  shield:'<path d="m12 2 8 3v6c0 5-3.3 8.8-8 11-4.7-2.2-8-6-8-11V5z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  octagon:'<path d="m8 3 8 0 5 5v8l-5 5H8l-5-5V8z"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
  bank:'<path d="m3 8 9-5 9 5-1 1H4zM3 21h18M5 18h14M7 11v6m5-6v6m5-6v6"/>',
  invoice:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 7h6m-6 4h6m-6 4h4"/>',
  play:'<path d="m8 4 12 8-12 8z"/>', check:'<path d="m4 12 5 5L20 6"/>', plus:'<path d="M12 5v14M5 12h14"/>', refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>', eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>', chevron:'<path d="m9 18 6-6-6-6"/>', alert:'<path d="m12 3 10 18H2zM12 8v6m0 3v.1"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>', building:'<path d="M3 21h18M6 21V4l11-1v18m0-13h3v13M9 8h1m3 0h1m-5 4h1m3 0h1m-5 4h1m3 0h1"/>',
  palette:'<path d="M12 3a9 9 0 1 0 0 18h1a2.1 2.1 0 0 0 1.4-3.7 1.7 1.7 0 0 1 1.1-3h1.6A4 4 0 0 0 21 10c-.5-4-4.2-7-9-7Z"/><circle cx="7.6" cy="11" r="1"/><circle cx="11" cy="7.6" r="1"/><circle cx="15.7" cy="8.5" r="1"/>',
  folder:'<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/><path d="M8 13h8M8 16.5h5"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 21h16"/>', server:'<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/>',
  // 06/12/2026 sắp xếp giao diện: biểu tượng riêng để menu không trùng hình
  users:'<rect x="6" y="3" width="12" height="9" rx="3"/><path d="M12 1v2M9.5 7.5h.01M14.5 7.5h.01M8 21v-4a4 4 0 0 1 8 0v4M4 21v-2.5A3 3 0 0 1 6 16M20 21v-2.5a3 3 0 0 0-2-2.5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/>',
  book:'<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20M8 7h8M8 10.5h6"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${G[n] || ''}</svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tien = v => (v == null || v === '') ? '–' : Number(v).toLocaleString('vi-VN') + ' ₫';
const so = v => (v == null) ? '–' : Number(v).toLocaleString('vi-VN');
const ngay = s => { if (!s) return ''; const d = String(s).slice(0, 10).split('-'); return d.length === 3 ? `${d[2]}/${d[1]}/${d[0]}` : s; };
const ky = s => s ? s.slice(5, 7) + '/' + s.slice(0, 4) : '';
const luc = s => s ? String(s).replace('T', ' ').slice(0, 16) : '';

/* ---------------- Sáu bộ màu ánh kim ---------------- */
// 01/12/2026 chủ DN: thêm «Ánh Mai AI» theo màu logo, nền sáng – mặc định khi chưa chọn màu
const THEMES = [['anhmai','Ánh Mai AI'],['emerald','Xanh lá'],['blue','Xanh lam'],['teal','Xanh ngọc'],['gold','Vàng kim'],['violet','Tím thạch anh'],['copper','Đồng ánh kim']];
const THEME_KEY = 'anhmai.bot.theme';
let themeNow = 'anhmai';
function themeRead() { try { const v = localStorage.getItem(THEME_KEY); return THEMES.some(t => t[0] === v) ? v : 'anhmai'; } catch (e) { return themeNow; } }
function themeApply(k, luu) {
  if (!THEMES.some(t => t[0] === k)) k = 'anhmai';
  themeNow = k; document.documentElement.dataset.theme = k;
  const m = getComputedStyle(document.documentElement).getPropertyValue('--sidebar').trim();
  const meta = document.querySelector('meta[name=theme-color]'); if (meta && m) meta.content = m;
  if (luu) { try { localStorage.setItem(THEME_KEY, k); } catch (e) { toast('Trình duyệt chặn lưu – màu chỉ dùng trong phiên này.'); } }
  const t = THEMES.find(x => x[0] === k);
  $('#themePicker').innerHTML = `${ic('palette')}<span class="theme-dot" aria-hidden="true"></span><span>Màu giao diện: ${t[1]}</span>`;
}
function themeDialog() {
  const cards = THEMES.map(([k, ten]) => `<label class="theme-card" data-theme="${k}"><span class="theme-sample"><span class="metal-type">QUY TRÌNH</span></span><span class="theme-name">${ten}</span><input type="radio" name="theme" value="${k}" ${k === themeNow ? 'checked' : ''}></label>`).join('');
  modal('Màu giao diện', `<form class="themepicker-form" id="fTheme"><fieldset class="theme-grid"><legend class="subtle" style="margin-bottom:8px">Chọn bộ màu ánh kim. Trạng thái nghiệp vụ giữ màu riêng: đang chạy lam, đã đối chiếu lục, chờ duyệt vàng, dừng khẩn đỏ.</legend>${cards}</fieldset>
    <div class="actions"><button type="button" class="btn" id="thHuy">Hủy</button><button type="submit" class="btn gold">Áp dụng</button></div></form>`);
  const f = $('#fTheme');
  f.onsubmit = e => { e.preventDefault(); const v = (f.querySelector('input:checked') || {}).value; themeApply(v, true); close(); toast('Đã áp dụng màu ' + THEMES.find(t => t[0] === v)[1] + '.'); };
  $('#thHuy').onclick = () => close();
  (f.querySelector('input:checked') || f.querySelector('input')).focus();
}

/* ---------------- Gọi API ---------------- */
let TOI = null, TT = null, DOT = [], HOSO = [], CONGTY = [], VIEC = {};
async function api(url, body, giay = 90) {
  const o = body ? {method:'POST', headers:{'Content-Type':'application/json','X-Bot':'1'}, body:JSON.stringify(body), credentials:'same-origin'} : {credentials:'same-origin'};
  // 29/11/2026: máy chủ treo / mất mạng thì báo lỗi sau «giay» giây thay vì kẹt «Đang tải…»
  const ac = new AbortController(); o.signal = ac.signal; const hen = setTimeout(() => ac.abort(), giay * 1000);
  let r;
  try { r = await fetch(url, o); }
  catch (e) { throw new Error(e.name === 'AbortError' ? 'Máy chủ không trả lời sau ' + giay + ' giây – thử lại.' : 'Không kết nối được BOT TỔNG – kiểm tra mạng.'); }
  finally { clearTimeout(hen); }
  if (r.status === 401) { hienDangNhap(); throw new Error('Chưa đăng nhập'); }
  const ct = r.headers.get('Content-Type') || '';
  const d = ct.includes('json') ? await r.json() : await r.text();
  if (!r.ok) { const e = new Error((d && (d.loi || d.noi)) || ('Lỗi ' + r.status)); e.status = r.status; e.data = d; throw e; }
  return d;
}
function toast(t) { const b = $('#toast'); b.textContent = t; b.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => b.classList.remove('show'), 5000); }
function modal(tieu_de, html) { $('#dialogTitle').textContent = tieu_de; $('#dialogBody').innerHTML = html; const d = $('#dialog'); if (!d.open) d.showModal(); }
function close() { const d = $('#dialog'); if (d.open) d.close(); }
$('#dialogClose').onclick = close;
$('#dialog').addEventListener('close', () => {   // bỏ mã đợt / hồ sơ khỏi địa chỉ để làm mới không mở lại hộp
  if (ROUTE.q.dot || ROUTE.q.ma) { const q = Object.assign({}, ROUTE.q); delete q.dot; delete q.ma; delete q.xem; ROUTE.q = q;
    const s = new URLSearchParams(q).toString(); history.replaceState(null, '', '#/' + ROUTE.man + (s ? '?' + s : '')); }
});

/* ---------------- Đăng nhập ---------------- */
function hienDangNhap() {
  const daHien = !$('#dangNhap').hidden;
  close();                                   // 29/11: hộp đang mở không che màn đăng nhập khi hết phiên
  $('#khung').hidden = true; $('#dangNhap').hidden = false;
  if (!daHien) $('#dnMa').focus();           // không giật con trỏ khi người đang gõ (vòng hỏi 20 giây)
}
// 29/11/2026: khoá nút trong lúc gửi - bấm hai lần không gửi hai lệnh
async function mot(btn, fn) {
  if (btn && btn.disabled) return;
  if (btn) btn.disabled = true;
  try { return await fn(); } finally { if (btn && btn.isConnected) btn.disabled = false; }
}
$('#fDangNhap').onsubmit = async e => {
  e.preventDefault(); $('#dnLoi').textContent = '';
  let r;
  try { r = await fetch('/api/dang_nhap', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({dn:$('#dnTen').value.trim(), ma:$('#dnMa').value})}); }
  catch (_) { $('#dnLoi').textContent = 'Không kết nối được BOT TỔNG – kiểm tra mạng rồi thử lại.'; return; }
  if (r.status === 429) { const d = await r.json().catch(() => ({})); $('#dnLoi').textContent = d.loi || 'Sai quá nhiều lần – thử lại sau.'; return; }
  if (r.ok) {
    const d = await r.json().catch(() => ({}));
    const cu = $('#dnMa').value; $('#dnMa').value = '';
    if (d.phai_doi) { moKhungMa('fDoiMa'); $('#dmTen').value = $('#dnTen').value.trim(); $('#dmCu').value = cu; $('#dmLoi').textContent = 'Bạn đang dùng mật khẩu tạm do quản trị đặt – đổi mật khẩu mới trước khi làm việc.'; $('#dmMoi').focus(); return; }
    khoiDong();
  } else $('#dnLoi').textContent = 'Sai tên đăng nhập hoặc mã vào.';
};
/* 29/11/2026 chủ DN: nút đổi / quên mật khẩu đăng nhập */
function moKhungMa(id) { ['fDangNhap', 'fDoiMa', 'fQuenMa'].forEach(k => $('#' + k).hidden = k !== id); $('#dmLoi').textContent = ''; $('#qmLoi').textContent = ''; }
$('#moDoiMa').onclick = () => { moKhungMa('fDoiMa'); $('#dmTen').value = $('#dnTen').value.trim(); $('#dmCu').focus(); };
$('#moQuenMa').onclick = () => { moKhungMa('fQuenMa'); $('#qmTen').value = $('#dnTen').value.trim(); $('#qmTen').focus(); };
document.querySelectorAll('[data-ve-dn]').forEach(b => b.onclick = () => moKhungMa('fDangNhap'));
async function guiMa(url, body) {
  let r;
  try { r = await fetch(url, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)}); }
  catch (_) { return {ok:false, noi:'Không kết nối được BOT TỔNG – kiểm tra mạng rồi thử lại.'}; }
  const d = await r.json().catch(() => ({})); return {ok: r.ok && d.ok, noi: d.noi || d.loi || ('Lỗi ' + r.status)};
}
$('#fDoiMa').onsubmit = async e => {
  e.preventDefault();
  if ($('#dmMoi').value !== $('#dmMoi2').value) { $('#dmLoi').textContent = 'Hai lần nhập mật khẩu mới không khớp.'; return; }
  const r = await guiMa('/api/doi_ma', {dn:$('#dmTen').value.trim(), ma_cu:$('#dmCu').value, ma_moi:$('#dmMoi').value});
  $('#dmLoi').textContent = r.noi;
  if (r.ok) { ['dmCu', 'dmMoi', 'dmMoi2'].forEach(k => $('#' + k).value = ''); $('#dnTen').value = $('#dmTen').value.trim(); setTimeout(() => { moKhungMa('fDangNhap'); $('#dnLoi').textContent = r.noi; hienDangNhap(); }, 1200); }
};
$('#fQuenMa').onsubmit = async e => {
  e.preventDefault();
  const r = await guiMa('/api/quen_ma', {dn:$('#qmTen').value.trim(), ghi_chu:$('#qmGhi').value.trim()});
  $('#qmLoi').textContent = r.noi;
};
/* quản trị: danh sách tài khoản, yêu cầu quên mật khẩu, đặt mật khẩu tạm */
async function hopTaiKhoan() {
  let d; try { d = await api('/api/v2/tai_khoan'); } catch (e) { toast(e.message); return; }
  modal('Tài khoản & mật khẩu', `<div class="table-wrap"><table class="data-table"><thead><tr><th>Tên đăng nhập</th><th>Họ tên</th><th>Vai trò</th><th>Trạng thái</th><th></th></tr></thead><tbody>
    ${d.tai_khoan.map(t => `<tr><td class="mono">${esc(t.dn)}</td><td>${esc(t.ten)}</td><td>${esc(t.vai_tro)}</td>
      <td>${t.yeu_cau.length ? `<span class="pill tgold">Báo quên mật khẩu ${esc(t.yeu_cau[t.yeu_cau.length - 1].replace('T', ' '))}</span>` : t.phai_doi ? '<span class="pill tslate">Đang dùng mật khẩu tạm</span>' : esc(t.doi_ma_luc ? 'đổi ' + t.doi_ma_luc.replace('T', ' ') : '')}</td>
      <td><button class="btn" data-dat-lai="${esc(t.dn)}">Đặt mật khẩu tạm</button></td></tr>`).join('')}
    </tbody></table></div><p id="tkKq" class="note-box" hidden></p>
    <p class="subtle">Mật khẩu tạm chỉ hiện một lần; báo trực tiếp cho người dùng. Người dùng phải đổi mật khẩu khi vào lần đầu.</p>`);
  document.querySelectorAll('[data-dat-lai]').forEach(b => b.onclick = async () => {
    if (!confirm('Đặt mật khẩu tạm mới cho ' + b.dataset.datLai + '? Mật khẩu hiện tại của người này sẽ không dùng được nữa.')) return;
    try { const r = await api('/api/v2/tai_khoan/dat_lai', {dn:b.dataset.datLai}); const k = $('#tkKq'); k.hidden = false; k.innerHTML = `${esc(r.noi)}<br><b class="mono" style="font-size:18px">${esc(r.ma_tam)}</b>`; } catch (e) { toast(e.message); }
  });
}

/* ---------------- Điều hướng ---------------- */
// 06/12/2026 chủ DN «Đồng ý, làm thật»: menu xếp theo sơ đồ điều phối và kiểm soát chất lượng
// (Khách hàng → Điều phối → Nghiệp vụ BOT → Kiểm soát & duyệt → Báo cáo & bàn giao; phần dùng chung để cuối). Không đổi địa chỉ màn nào.
// «Trung tâm cần xử lý» (mục 33) = #/hang_doi?dot=<đợt gần nhất>&xem=can_nguoi – lối vào riêng, không phải màn mới.
// Bố cục cũ (3 nhóm Điều hành / Theo dõi / Quản lý) ở _RAC\_bak_sap_xep_giao_dien_20261206\app.js.
// 01/12/2026 chủ DN: ẩn «Hồ sơ đối chiếu (UAT mẫu)» khỏi menu (màn #/duyet vẫn còn cho nghiệm thu, không hiện lối vào)
// 03/12/2026: Quản lý hồ sơ, Tài liệu văn phòng chỉ Quản trị + KTT thấy lối vào; Thông tin khách hàng mọi người thấy, máy chủ lọc theo sổ
const MAN = [
  ['', [['mo_hinh_ai','Mô hình hệ thống AI','layers'],['doi_ngu','Đội ngũ AI','users'],['van_phong','Văn phòng AI','building'],['nghiep_vu','Nghiệp vụ AI','layers'],['chat_luong','Kiểm soát chất lượng','shield']]],
  ['Điều phối', [['tong_quan','Tổng quan','dashboard'],['tao_dot','Tạo đợt công việc','plus'],['lich','Lịch chạy BOT','calendar'],['hang_doi','Hàng đợi công việc','queue'],['tien_do','Theo dõi tiến độ','activity'],['quy_trinh','Quy trình kế toán','book'],['nhat_ky','Nhật ký thao tác','history']]],
  ['Khách hàng', [['khach_hang','Thông tin khách hàng','user'],['ho_so_khach','Quản lý hồ sơ','folder'],['tai_lieu','Tài liệu văn phòng','invoice']]],
  ['Báo cáo và bàn giao', [['bao_cao','Báo cáo điều hành','chart'],['ambctc','Kiểm sổ – BCTC (AM-BCTC)','book']]],
  ['', [['can_xu_ly','Trung tâm cần xử lý','alert'],['tram','Trạm và kết nối','server'],['vai_tro','Vai trò và quyền','key']]]
];
// tổng KSCL cho số trên menu + robot BOT kiểm soát (GET /api/v2/chat_luong?tom_tat=1, máy chủ đã lọc theo người xem); 5 phút đọc lại một lần
let KS_TOM = null, KS_TOM_LUC = 0;
async function ksTomTai(ep) {
  if (!ep && Date.now() - KS_TOM_LUC < 300000) return KS_TOM;
  KS_TOM_LUC = Date.now();
  try { const d = await api('/api/v2/chat_luong?tom_tat=1'); KS_TOM = d && d.tong ? d : null; } catch (e) { KS_TOM = null; }
  return KS_TOM;
}
const dotGanNhat = () => (DOT || []).find(d => d.trang_thai === 'DANG_CHAY') || (DOT || [])[0] || null;
let ROUTE = {man:'van_phong', q:{}};
function docHash() { const h = location.hash.replace(/^#\/?/, ''); const [m, qs] = h.split('?'); const q = {}; new URLSearchParams(qs || '').forEach((v, k) => q[k] = v); ROUTE = {man: m || 'van_phong', q}; }
function go(man, q) { const s = new URLSearchParams(q || {}).toString(); location.hash = '#/' + man + (s ? '?' + s : ''); }
window.addEventListener('hashchange', () => { docHash(); ve(); });
function veNav() {
  const choDuyet = HOSO.filter(h => ['CHO_DUYET','KIEM_TRA_LAI'].includes(h.trang_thai)).length;
  // 06/12/2026: số trên menu chỉ khi có số thật – ô Cần người của đợt gần nhất, sổ đỏ KSCL (đã lọc theo người xem), chấm khi có đợt đang chạy
  const dg = dotGanNhat(), cn = dg && dg.o_can_nguoi, dangChay = (DOT || []).some(d => d.trang_thai === 'DANG_CHAY');
  const doKs = KS_TOM && KS_TOM.tong ? KS_TOM.tong.do : 0;
  const laCxl = ROUTE.man === 'hang_doi' && ROUTE.q.xem === 'can_nguoi';
  const nav = $('#nav');
  const html = MAN.map(([nhom, ds]) => [nhom, ds.filter(([k]) => !(window.demoAn && demoAn(k)))]).filter(([, ds]) => ds.length).map(([nhom, ds]) => (nhom ? `<div class="nav-group">${nhom}</div>` : `<div class="nav-gap"></div>`) + ds.filter(([k]) => !['ho_so_khach', 'tai_lieu'].includes(k) || hsDuocXem()).map(([k, ten, g]) => {
    const di = k === 'can_xu_ly' ? 'hang_doi' : k, q = k === 'can_xu_ly' && dg ? ` data-q='${esc(JSON.stringify({dot: dg.dot, xem: 'can_nguoi'}))}'` : '';
    const on = k === 'can_xu_ly' ? laCxl : ROUTE.man === k && !(k === 'hang_doi' && laCxl);
    const badge = k === 'duyet' && choDuyet ? `<span class="nav-badge">${choDuyet}</span>`
      : k === 'can_xu_ly' && cn ? `<span class="nav-badge" title="Ô Cần người của đợt ${esc(dg.dot)}">${so(cn)}</span>`
      : k === 'chat_luong' && doKs ? `<span class="nav-badge do" title="Sổ đỏ kỳ ${esc(KS_TOM.ky)}">${so(doKs)}</span>`
      : k === 'tien_do' && dangChay ? '<span class="nav-cham" title="Có đợt đang chạy"></span>' : '';
    return `<button class="nav-item ${on ? 'active' : ''}" data-go="${di}"${q} ${on ? 'aria-current="page"' : ''}>${ic(g)}<span>${ten}</span>${badge}</button>`;
  }).join('')).join('') + (window.demoNavHtml ? demoNavHtml() : '');   // 15/12/2026 demo web: ẩn menu nâng cao (demo_cau_hinh.js)
  // Badge, quyền và màn không đổi: giữ DOM/focus, tránh đánh thức thanh menu di động.
  if (nav._unescoHtml !== html) { nav.innerHTML = html; nav._unescoHtml = html; }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go]'); if (!b) return;
  e.preventDefault(); const q = b.dataset.q ? JSON.parse(b.dataset.q) : {}; go(b.dataset.go, q); mobileNav(false);
});
function mobileNav(m) { $('#rail').classList.toggle('open', m); $('#shade').classList.toggle('open', m); }
$('#hamburger').innerHTML = ic('menu'); $('#hamburger').onclick = () => mobileNav(true); $('#shade').onclick = () => mobileNav(false);
document.addEventListener('keydown', e => { if (e.key === 'Escape') mobileNav(false); });

/* ---------------- Trạng thái chung ---------------- */
const TTD = { // trạng thái nghiệp vụ: màu cố định, có nhãn chữ
  DANG_CHAY:['Đang chạy','tblue'], XONG:['Đã kết thúc','tslate'], KE_HOACH:['Đã lập kế hoạch','tgreen'], DUNG:['Đã dừng','tred'],
  CHO_DUYET:['Chờ duyệt','tgold'], KIEM_TRA_LAI:['Phải kiểm tra lại','tgold'], CAN_BO_SUNG:['Cần bổ sung','tslate'], DA_DUYET:['Đã đối chiếu','tgreen'],
  DU_HD:['Đủ hoá đơn','tgreen'],   // 02/12/2026: hoá đơn đã đủ so với Huvisoft; việc còn lại (lệch bảng kê…) không phải thiếu tải
  CHUA_LAM:['Chưa làm','tslate'], TAM_TINH:['Tạm tính','tgold'], CAN_NGUOI:['Cần người','tgold'], LOI:['Lỗi','tred'], BO_QUA:['Máy tạm bỏ qua – chờ người','tgold'], BO_QUA_NGUOI:['Người đã xác nhận','tslate'], CHO_SO_RANH:['Chờ sổ rảnh','tblue'], CHO_BUOC_TRUOC:['Chờ bước trước – máy tự chạy lại','tblue'],
  OK:['Thành công','tgreen'], TU_CHOI:['Từ chối','tred'], CAN_KIEM_TRA_LAI:['Phải kiểm tra lại','tgold'], DA_DUYET_TRUOC:['Đã duyệt trước','tslate'], XUNG_DOT:['Xung đột phiên bản','tred'], KHONG_CO:['Không có','tred'], CHO_KET_NOI:['Chờ kết nối','tred']
};
const pill = k => { const x = TTD[k] || [k, 'tslate']; return `<span class="pill ${x[1]}">${esc(x[0])}</span>`; };
const ttDot = d => d.trang_thai === 'DANG_CHAY' ? 'DANG_CHAY' : ['DUNG', 'DA_DUNG', 'LOI'].includes(d.trang_thai) ? 'DUNG' : d.chi_xem ? 'KE_HOACH' : 'XONG';
// 03/12/2026: mốc tháng của báo cáo tổng (chủ DN chuyển T10 → T11) lấy từ dữ liệu, không ghi cứng
const vpMoc = x => (x && (x.thang_moc || (x.thang && x.thang.length))) || (typeof VP !== 'undefined' && VP.d && (VP.d.thang_moc || (VP.d.thang && VP.d.thang.length))) || 10;
const coQuyen = q => TOI && TOI.quyen.includes(q);

async function taiChung() {
  const [tt, dot, hs] = await Promise.allSettled([api('/api/trang_thai'), api('/api/v2/dot_ds'), api('/api/v2/ho_so')]);
  if (tt.status === 'fulfilled') { TT = tt.value; VIEC = TT.viec || VIEC; }
  if (dot.status === 'fulfilled') DOT = dot.value;
  HOSO = hs.status === 'fulfilled' ? hs.value : [];
  CHO_KN = hs.status === 'rejected' ? (hs.reason.message || 'Chờ kết nối') : '';
  $('#capNhat').textContent = TT ? 'Cập nhật ' + TT.luc : '';
  const den = (TT && TT.den) || [], hong = den.filter(x => x.muc === 'HONG').length, vang = den.filter(x => x.muc === 'VANG').length;
  $('#envDot').style.background = hong ? '#a03d34' : vang ? '#b38126' : '#3D8150';
  $('#envTen').textContent = hong ? hong + ' bot hỏng' : vang ? 'Chạy · ' + vang + ' cần chú ý' : 'Máy chủ chạy tốt';
  const chay = DOT.find(d => d.trang_thai === 'DANG_CHAY');
  $('#nutKhan').innerHTML = `${ic('octagon')} Dừng khẩn${chay ? ' · đợt đang chạy' : ''}`;
  $('#nutKhan').disabled = !coQuyen('dot.dung');
  // 06/12/2026: số sổ đỏ trên menu – đọc nền, không chặn vẽ màn; có số mới thì vẽ lại menu
  if (TOI && Date.now() - KS_TOM_LUC >= 300000) ksTomTai().then(() => { try { veNav(); } catch (e) {} });
}
let CHO_KN = '';
$('#nutKhan').onclick = () => {
  const chay = DOT.find(d => d.trang_thai === 'DANG_CHAY');
  modal('Dừng khẩn', `<div class="emergency-note">${ic('alert')}<div>${chay ? `Đợt <b>${esc(chay.dot)}</b> đang chạy: ${so(chay.o_du_kien)} ô, đã xong ${so(chay.o_xong)}, còn ${so(chay.o_du_kien - chay.o_xong)} ô sẽ dừng. Ô đang làm được làm xong và ghi kết quả; không phát lệnh mới.` : 'Không có đợt nào đang chạy. Lệnh dừng sẽ bị máy chủ từ chối.'}</div></div>
    <label class="field">Lý do dừng <input id="lyDoDung" placeholder="Bắt buộc ghi lý do"></label>
    <div class="actions"><button class="btn" id="kHuy">Hủy</button><button class="btn danger" id="kDung">Dừng đợt</button></div>`);
  $('#kHuy').onclick = close;
  $('#kDung').onclick = async () => {
    if (!$('#lyDoDung').value.trim()) { toast('Ghi lý do dừng.'); return; }
    try { const r = await api('/api/bam', {nut:'dung_dot', ly_do:$('#lyDoDung').value.trim()}); toast(r.noi); } catch (e) { toast(e.message); }
    close(); await taiChung(); ve();
  };
};

/* ---------------- Màn: Tổng quan ---------------- */
function scrTongQuan() {
  const d = DOT[0];
  // 01/12/2026: bỏ hồ sơ đối chiếu UAT khỏi Tổng quan; ô chờ người lấy từ số liệu Văn phòng AI (tải nền nếu chưa có)
  const vpd = VP.d; if (!vpd) vpTai().then(() => { if (ROUTE.man === 'tong_quan') ve(); }).catch(() => {});
  const kyNay = TT && TT.dot ? TT.dot.den_ky : '';
  const dotKy = DOT.filter(x => x.den_ky && x.den_ky === (d && d.den_ky)).length;
  const choDuyet = HOSO.filter(h => ['CHO_DUYET','KIEM_TRA_LAI'].includes(h.trang_thai));
  const hero = d ? `<section class="hero"><div class="hero-left"><button class="hero-open" data-dot="${esc(d.dot)}">
      <div class="hero-label">${ic('activity')} Đợt gần nhất <span class="mode">${d.chi_xem ? 'Chỉ xem' : 'Chạy thật'}</span> ${pill(ttDot(d))}</div>
      <h2>${esc((d.viec || []).join(' → ') || 'Đợt việc')}</h2>
      <div class="hero-meta"><span class="num">${esc(d.dot)}</span>·<span>Kế toán: ${esc((d.nhan_vien || []).join(', ') || 'tất cả')}</span>·<span>Kỳ ${ky(d.tu_ky)}${d.den_ky !== d.tu_ky ? ' → ' + ky(d.den_ky) : ''}</span>·<span>${so(d.so_luong_so)} sổ</span></div>
      <div class="hero-progress"><div class="hero-progress-line"><span>Ô việc đã xử lý</span><b>${so(d.o_xong)}/${so(d.o_du_kien)}</b></div><div class="track"><i style="width:${d.o_du_kien ? Math.round(100 * d.o_xong / d.o_du_kien) : 0}%"></i></div></div>
    </button></div><div class="hero-art" aria-hidden="true"></div></section>` : `<section class="hero"><div class="hero-left"><h2>Chưa có đợt việc</h2><p class="subtle">Tạo đợt ở Hàng đợi công việc.</p></div></section>`;
  const the = (go_, q, g, mau, ten, gt, dv, phu) => `<button class="metric" data-go="${go_}" data-q='${esc(JSON.stringify(q))}'><div class="metric-top"><span class="tile-icon ${mau}">${ic(g)}</span>${ten}</div><div class="metric-down"><b>${gt}</b><small>${dv}</small></div><small class="u">${phu}</small></button>`;
  return `<div class="page-head"><div><h1>BOT điều hành kế toán</h1><p>Giám sát đợt chạy, kiểm tra ngoại lệ và điều phối công việc trên dữ liệu thật.</p></div>
    <div class="head-actions"><button class="btn gold" id="taoDot">${ic('plus')} Tạo đợt công việc</button></div></div>
    ${huviCanNguoi(HUVI) ? `<div class="note-box warn" style="margin:0 0 12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">${ic('alert')} <span><b>Huvisoft cần đăng nhập</b> – máy không tự đăng nhập lại được nên chưa tải được hoá đơn.</span> <button class="btn small primary" data-huvi-mo>Nhập đăng nhập Huvisoft</button></div>` : ''}
    ${hero}
    <div class="cards">
      ${the('hang_doi', d ? {den_ky:d.den_ky} : {}, 'queue', 'tblue', 'Đợt trong kỳ', so(dotKy), 'đợt', d ? 'kỳ ' + ky(d.den_ky) : '')}
      ${the('hang_doi', d ? {dot:d.dot} : {}, 'layers', 'tgreen', 'Ô việc đợt gần nhất', d ? so(d.o_du_kien) : '–', 'ô việc', d ? `đã xử lý ${so(d.o_xong)} · bút toán ghi ${d.but_toan_ghi == null ? '–' : so(d.but_toan_ghi)}` : '')}
      ${the('hang_doi', d ? {dot:d.dot, xem:'bo_qua'} : {}, 'alert', 'tslate', 'Sổ bị bỏ qua', d ? so(d.so_bo_qua) : '–', 'sổ', 'đợt gần nhất, có lý do')}
      ${the('hang_doi', d ? {dot:d.dot, xem:'can_nguoi'} : {}, 'review', 'tgold', 'Ô chờ người', vpd ? so(vpd.so_cho_nguoi) : '…', 'ô', 'đợt gần nhất – cần kế toán xử lý')}
    </div>
    <div class="board">
      <section class="panel"><div class="panel-head"><div class="panel-title">${ic('queue')}<h2>Hàng đợi công việc</h2></div><button class="btn-link" data-go="hang_doi">Xem tất cả ${ic('chevron')}</button></div>
        <div class="table-wrap"><table class="data-table home-table"><thead><tr><th>Đợt</th><th>Trạng thái</th><th>Tiến độ</th></tr></thead><tbody>
        ${DOT.slice(0, 6).map(x => `<tr data-dot="${esc(x.dot)}"><td><div class="job-title"><span class="job-icon tblue">${ic('queue')}</span><div class="job-copy"><b>${esc((x.viec || []).join(', ') || x.tom_tat)}</b><small>${esc(x.dot)} · ${esc((x.nhan_vien || []).join(', ') || 'tất cả kế toán')}</small></div></div></td><td>${pill(ttDot(x))}</td><td class="money">${so(x.o_xong)}/${so(x.o_du_kien)}</td></tr>`).join('') || '<tr><td colspan="3" class="empty">Chưa có đợt.</td></tr>'}
        </tbody></table></div></section>
      <section class="panel"><div class="panel-head"><div class="panel-title">${ic('review')}<h2>Chờ kế toán xử lý</h2> <span class="count-badge">${vpd ? so(vpd.so_cho_nguoi) : '…'}</span></div>${d ? `<button class="btn-link" data-go="hang_doi" data-q='${esc(JSON.stringify({dot:d.dot, xem:'can_nguoi'}))}'>Mở đợt ${ic('chevron')}</button>` : ''}</div>
        ${vpd ? (vpd.cho_nguoi.slice(0, 6).map((h, i) => `<button class="review-item" data-tq-cho="${i}"><span class="tile-icon tgold">${ic('alert')}</span><span class="review-copy"><b>${esc(h.viec)} · ${esc(h.so)} · ${ky(h.ky)}</b><small>${esc(h.ly_do || (h.viec_can_lam || []).join('; ') || 'Cần người xử lý')}</small></span>${pill(h.trang_thai)}${ic('chevron')}</button>`).join('') || '<p class="empty">Không có ô nào chờ người.</p>') : '<p class="empty">Đang tải…</p>'}
      </section>
    </div>`;
}

/* ---------------- Màn: Hàng đợi ---------------- */
function scrHangDoi() {
  const q = ROUTE.q;
  let ds = DOT;
  if (q.den_ky) ds = ds.filter(x => x.den_ky === q.den_ky);
  if (q.tt) ds = ds.filter(x => ttDot(x) === q.tt);
  const chip = (k, ten) => `<button aria-pressed="${(q.tt || '') === k}" data-go="hang_doi" data-q='${esc(JSON.stringify(Object.assign({}, q, {tt:k})))}'>${ten}</button>`;
  setTimeout(() => { if (q.dot) moDot(q.dot, q.xem); }, 0);
  return `<div class="page-head"><div><h1>Hàng đợi công việc</h1><p>Mỗi việc chạy cho mọi sổ trong phạm vi rồi mới sang việc sau. Ô chưa làm được ghi lại và chạy ở vòng sau.</p></div>
    <div class="head-actions"><button class="btn gold" id="taoDot">${ic('plus')} Tạo đợt công việc</button></div></div>
    <section class="panel"><div class="toolbar-row"><div class="chips">${chip('', 'Tất cả')}${chip('DANG_CHAY', 'Đang chạy')}${chip('KE_HOACH', 'Đã lập kế hoạch')}${chip('XONG', 'Đã kết thúc')}${chip('DUNG', 'Đã dừng')}</div>
      ${q.den_ky ? `<span class="scope-pill">Kỳ ${ky(q.den_ky)} <button class="btn-link" data-go="hang_doi">bỏ lọc</button></span>` : ''}</div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Mã đợt</th><th>Nghiệp vụ</th><th>Kế toán</th><th>Kỳ</th><th>Chế độ</th><th>Trạng thái</th><th class="money">Ô dự kiến</th><th class="money">Đã xử lý</th><th class="money">Sổ bỏ qua</th></tr></thead><tbody>
    ${ds.map(x => `<tr data-dot="${esc(x.dot)}" style="cursor:pointer"><td class="mono">${esc(x.dot)}</td><td>${esc((x.viec || []).join(', '))}</td><td>${esc((x.nhan_vien || []).join(', ') || 'tất cả')}</td><td>${ky(x.tu_ky)}${x.den_ky !== x.tu_ky ? '–' + ky(x.den_ky) : ''}</td><td>${x.chi_xem ? 'Chỉ xem' : '<b style="color:#a03d34">Chạy thật</b>'}</td><td>${pill(ttDot(x))}</td><td class="money">${so(x.o_du_kien)}</td><td class="money">${so(x.o_xong)}</td><td class="money">${so(x.so_bo_qua)}</td></tr>`).join('') || '<tr><td colspan="9" class="empty">Không có đợt khớp bộ lọc.</td></tr>'}
    </tbody></table></div></section>`;
}
document.addEventListener('click', e => { const r = e.target.closest('[data-dot]'); if (r && !e.target.closest('[data-go]')) moDot(r.dataset.dot); });

async function moDot(ma, xem) {
  let d; try { d = await api('/api/v2/dot?dot=' + encodeURIComponent(ma)); } catch (e) { toast(e.message); return; }
  const nhom = {}; (d.o || []).forEach(o => { const k = o.viec; nhom[k] = nhom[k] || {}; nhom[k][o.trang_thai] = (nhom[k][o.trang_thai] || 0) + 1; });
  const tt = ttDot(d);
  modal('Đợt ' + d.dot, `<div class="hero-meta" style="margin-bottom:6px">${pill(tt)} <span>${d.chi_xem ? 'Chỉ xem' : 'Chạy thật'}</span>·<span>${esc((d.nhan_vien || []).join(', ') || 'tất cả kế toán')}</span>·<span>Kỳ ${ky(d.tu_ky)}${d.den_ky !== d.tu_ky ? ' → ' + ky(d.den_ky) : ''}</span></div>
    <p>${esc(d.tom_tat)}</p>
    <div class="kpis"><div><small>Ô dự kiến</small><b>${so(d.o_du_kien)}</b></div><div><small>Đã xử lý</small><b>${so(d.o_xong)}/${so(d.o_du_kien)}</b></div><div><small>Sổ bị bỏ qua</small><b>${so(d.so_bo_qua)}</b></div><div><small>Bút toán ghi sổ</small><b>${d.but_toan_ghi == null ? '–' : so(d.but_toan_ghi)}</b></div></div>
    ${d.chi_xem ? '<p class="note-box">Đợt <b>chỉ xem</b>: bot chỉ lập kế hoạch, không ghi sổ – số bút toán ghi bằng 0, ô đã xử lý luôn 0.</p>' : ''}
    <h3 class="section-title" style="font-size:16px;margin:14px 0 6px">Kết quả theo bước</h3>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Bước</th>${Object.keys(TTD).filter(k => Object.values(nhom).some(n => n[k])).map(k => `<th>${pill(k)}</th>`).join('')}</tr></thead><tbody>
      ${Object.entries(nhom).map(([v, n]) => `<tr><td><b>${esc(v)}</b></td>${Object.keys(TTD).filter(k => Object.values(nhom).some(m => m[k])).map(k => CN_TT.includes(k) && n[k]
        ? `<td class="money"><button class="btn-link" data-cn-viec="${esc(v)}" data-cn-tt="${k}" title="Mở danh sách yêu cầu để xử lý">${so(n[k])} ${ic('chevron')}</button></td>`
        : `<td class="money">${so(n[k] || 0)}</td>`).join('')}</tr>`).join('')}
    </tbody></table></div>
    ${dsCanNguoiHtml(d)}
    <h3 class="section-title" id="boQuaH" style="font-size:16px;margin:14px 0 6px">Sổ bị bỏ qua (${so((d.bo_qua || []).length)})</h3>
    <div class="table-wrap" style="max-height:200px"><table class="data-table"><tbody>${(d.bo_qua || []).map(b => `<tr><td class="mono">${esc(b.so)}</td><td>${esc(b.ly_do)}</td></tr>`).join('') || '<tr><td class="empty">Không có.</td></tr>'}</tbody></table></div>
    <details style="margin-top:12px"><summary class="btn-link">Xem báo cáo đợt đầy đủ</summary><pre class="bc">${esc(d.bao_cao)}</pre></details>
    <div class="actions">
      <button class="btn" id="dXuat">${ic('download')} Xuất CSV</button>
      ${tt === 'DANG_CHAY' ? `<button class="btn danger" id="dDung" ${coQuyen('dot.dung') ? '' : 'disabled title="Không đủ quyền"'}>Tạm dừng đợt</button>` : `<button class="btn primary" id="dTiep">${ic('play')} ${d.o_du_kien > d.o_xong ? 'Tiếp tục / thử lại ô chưa xong' : 'Chạy lại cùng phạm vi'}</button>`}
    </div>`);
  if (xem === 'bo_qua') setTimeout(() => $('#boQuaH') && $('#boQuaH').scrollIntoView(), 50);
  ganCanNguoi(d, xem);
  $('#dXuat').onclick = () => xuatCsv('dot_' + d.dot, ['Kế toán','Bước','Sổ','Kỳ','Trạng thái','Lần','Lý do'], (d.o || []).map(o => [o.nhan_vien, o.viec, o.so, o.ky, (TTD[o.trang_thai] || [o.trang_thai])[0], o.lan, o.ly_do]));
  if ($('#dDung')) $('#dDung').onclick = () => { close(); $('#nutKhan').click(); };
  // 29/11/2026: «Tiếp tục» giữ ĐÚNG phạm vi đợt cũ - chỉ các ô (sổ × việc) chưa xong của đợt này, cùng kỳ; trước đây mở hộp 3 bước
  // với kế toán đầu tiên + mọi sổ nên phạm vi bị nới rộng.
  if ($('#dTiep')) $('#dTiep').onclick = () => mot($('#dTiep'), async () => {
    const ten2ma = {}; Object.entries(VIEC).forEach(([k, v]) => ten2ma[v] = k);
    const XONG_TT = ['XONG', 'TAM_TINH', 'DA_KHOA', 'BO_QUA_NGUOI', 'DU_HD'];
    const conLai = (d.o || []).filter(o => o.ky && ten2ma[o.viec] && (d.o_du_kien <= d.o_xong || !XONG_TT.includes(o.trang_thai)));
    if (!conLai.length) { toast('Không còn ô nào để chạy trong đợt này.'); return; }
    const chon_o = {}; conLai.forEach(o => { const a = chon_o[o.so] = chon_o[o.so] || []; if (!a.includes(ten2ma[o.viec])) a.push(ten2ma[o.viec]); });
    const kys = conLai.map(o => o.ky).sort(), tu = kys[0], den = kys[kys.length - 1];
    const that = coQuyen('dot.chay_that');
    const nSo = Object.keys(chon_o).length;
    if (!confirm(`${that ? 'CHẠY THẬT (ghi sổ thật qua Host UNESCO XII)' : 'CHỈ XEM'}: ${conLai.length} ô chưa xong của đợt ${d.dot}\n${nSo} sổ: ${Object.keys(chon_o).slice(0, 8).join(', ')}${nSo > 8 ? ', …' : ''}\nKỳ ${ky(tu)}${den !== tu ? ' → ' + ky(den) : ''}.\nTiếp tục?`)) return;
    try { const r = await api('/api/dot', {chon_o, tu_ky:tu, den_ky:den, chi_xem:that ? '0' : '1', vong:3}); toast(r.noi); if (r.ok) { close(); await taiChung(); go('hang_doi'); } }
    catch (e) { toast(e.message); }
  });
}

/* 29/11/2026 chủ DN: «vướng cần người thì click thẳng vào yêu cầu để xử lý; chỉ dừng lại bỏ qua khi có xác nhận của người».
   Ô chờ người (Cần người / Lỗi / Máy tạm bỏ qua / Chờ sổ rảnh) → danh sách yêu cầu → bấm một yêu cầu → việc cần làm + nút xử lý.
   Bỏ qua chỉ khi người bấm và ghi lý do (máy chủ ghi theo_viec/xac_nhan, bot đọc). */
const CN_TT = ['CAN_NGUOI', 'LOI', 'BO_QUA', 'CHO_SO_RANH', 'BO_QUA_NGUOI'];
const XN_HD = [['khong_phat_sinh', 'Tháng không phát sinh hoá đơn (cả mua vào và bán ra)'], ['khong_phat_sinh_mua', 'Chiều mua vào không phát sinh'],
  ['khong_phat_sinh_ban', 'Chiều bán ra không phát sinh'], ['bang_ke_du', 'Bảng kê thuế đã đủ (đối chiếu theo bảng kê)']];
let CN_DOT = null;
/* Huvisoft: đúng kỳ và chiều (như XII TaiHddtNhung.HuviUrl) – không đưa MST lên địa chỉ */
function huviUrl(k, ban) {
  const [y, m] = k.split('-').map(Number); const cuoi = new Date(y, m, 0).getDate();
  return 'https://app.huvisoft.com/hoa-don-dien-tu?column=tdlap&direction=descending&fromDate=' + k + '-01&includeBlankNotes=false&sellBuyType=' + (ban ? 'ban' : 'mua') + '&toDate=' + k + '-' + String(cuoi).padStart(2, '0');
}
function dsCanNguoiHtml(d) {
  const ds = d.can_nguoi || [];
  if (!ds.length) return '';
  const cho = ds.filter(o => o.trang_thai !== 'BO_QUA_NGUOI').length;
  // 03/12/2026 đặc tả chung: ô người đã cho bỏ qua ẩn mặc định; bấm dòng đếm để hiện / ẩn (vẫn huỷ bỏ qua được)
  return `<h3 class="section-title" id="canNguoiH" style="font-size:16px;margin:14px 0 6px">Cần người xử lý (${so(cho)})${ds.length > cho ? ` · <button class="btn-link" id="cnHienBQ">${so(ds.length - cho)} ô người đã cho bỏ qua (${window.CN_HIEN_BQ ? 'ẩn đi' : 'xem'})</button>` : ''}
      <span id="cnLoc" class="subtle" style="font-weight:400;font-size:13px"></span></h3>
    <p class="subtle" style="margin:0 0 6px">Bấm vào một yêu cầu để xem việc cần làm và xử lý. Bot chỉ bỏ qua một ô khi có người xác nhận.</p>
    <div class="table-wrap" style="max-height:320px"><table class="data-table"><thead><tr><th>Sổ</th><th>Kỳ</th><th>Bước</th><th>Trạng thái</th><th>Yêu cầu</th></tr></thead><tbody id="cnBang">
    ${ds.map((o, i) => `<tr data-cn="${i}" data-cn-viec2="${esc(o.viec)}" data-cn-tt2="${esc(o.trang_thai)}"${o.trang_thai === 'BO_QUA_NGUOI' ? ' data-cn-bq="1"' + (window.CN_HIEN_BQ ? '' : ' hidden') : ''} style="cursor:pointer"><td class="mono">${esc(o.so)}</td><td>${ky(o.ky)}</td><td>${esc(o.viec)}</td><td>${pill(o.trang_thai)}</td>
      <td>${(h => h ? `<b>${esc(h.thieu)}</b><br><span class="subtle">Làm ở: ${esc(h.man)}</span>` : esc(String(o.ly_do || '').slice(0, 140)) + (String(o.ly_do || '').length > 140 ? '…' : ''))(huongDan(o))} ${ic('chevron')}</td></tr>`).join('')}
    </tbody></table></div>`;
}
function ganCanNguoi(d, xem) {
  CN_DOT = d;
  const bang = $('#cnBang'); if (!bang) return;
  const loc = (viec, tt) => {
    bang.querySelectorAll('tr').forEach(tr => { tr.hidden = !!((viec && tr.dataset.cnViec2 !== viec) || (tt && tr.dataset.cnTt2 !== tt) ||
      (tr.dataset.cnBq && !window.CN_HIEN_BQ && tt !== 'BO_QUA_NGUOI')); });
    $('#cnLoc').innerHTML = viec || tt ? ` – đang lọc: ${esc(viec || '')} ${tt ? pill(tt) : ''} <button class="btn-link" id="cnBoLoc">bỏ lọc</button>` : '';
    if ($('#cnBoLoc')) $('#cnBoLoc').onclick = () => loc('', '');
    $('#canNguoiH').scrollIntoView({block:'start'});
    const hien = [...bang.querySelectorAll('tr')].filter(tr => !tr.hidden);
    if (hien.length === 1) moO(d.can_nguoi[+hien[0].dataset.cn]);      // một yêu cầu: mở thẳng
  };
  document.querySelectorAll('[data-cn-viec]').forEach(b => b.onclick = () => loc(b.dataset.cnViec, b.dataset.cnTt));
  if ($('#cnHienBQ')) $('#cnHienBQ').onclick = () => { window.CN_HIEN_BQ = !window.CN_HIEN_BQ;
    bang.querySelectorAll('tr[data-cn-bq]').forEach(tr => tr.hidden = !window.CN_HIEN_BQ);
    $('#cnHienBQ').textContent = $('#cnHienBQ').textContent.replace(/\((xem|ẩn đi)\)$/, window.CN_HIEN_BQ ? '(ẩn đi)' : '(xem)'); };
  bang.querySelectorAll('tr[data-cn]').forEach(tr => tr.onclick = () => moO(d.can_nguoi[+tr.dataset.cn]));
  if (xem === 'can_nguoi') setTimeout(() => $('#canNguoiH') && $('#canNguoiH').scrollIntoView(), 50);
}
// 01/12/2026: việc của BOT → màn kế toán làm tay trên UNESCO XII (hiện trong hộp chi tiết ô cần người)
const XII_MAN = {tai_hd:'Hoá đơn điện tử (AI hoá đơn) → tải / nhập hoá đơn tháng', phan_tich:'AI hoá đơn → phân tích, xác nhận mã hàng / tài khoản',
  ghi_trong_nguong:'AI hoá đơn → lập chứng từ cho hoá đơn chờ duyệt', so_phu:'Sổ phụ ngân hàng → nhập / đối chiếu sổ phụ',
  phan_bo:'Tài sản cố định → Khấu hao; Công cụ dụng cụ → Phân bổ', trich_luong:'Nhân sự – Tiền lương → Chấm công / Bảng lương → Trích lương',
  tong_hop:'Nghiệp vụ cuối tháng → Tổng hợp số liệu', gia_thanh:'Giá thành → Tính giá xuất kho / giá thành',
  ket_chuyen:'Nghiệp vụ cuối tháng → Kết chuyển', bao_cao:'Báo cáo → báo cáo tháng', to_khai:'AI – Thuế HTKK → tờ khai (XML)', khoa_so:'Hệ thống → Khoá sổ tháng (quản trị)'};
/* 01/12/2026 chủ DN: Huvisoft của BOT – máy chỉ bấm «Đăng nhập» lại khi phiên hết hạn (Chrome BOT đã lưu mật khẩu);
   máy không làm được thì hiện ô ngay trên BOT để người nhập. Mật khẩu gửi thẳng sang trang Huvisoft, BOT không lưu. */
let HUVI = null;
async function huviTai(kiem) {
  try { HUVI = await api('/api/v2/huvi/trang_thai' + (kiem ? '?kiem=1' : ''), null, kiem ? 120 : 20); }
  catch (e) { HUVI = {tt:'loi', loi:e.message}; }
  return HUVI;
}
const HUVI_TT = {da_dang_nhap:['Đang đăng nhập', 'ok'], can_dang_nhap:['Phiên đã hết hạn', 'warn'], can_nguoi:['Cần người đăng nhập', 'warn'],
  chua_kiem:['Chưa kiểm', ''], dang_tai:['Đang tải trang', ''], loi:['Lỗi', 'warn']};
const huviCanNguoi = h => !!h && ['can_nguoi', 'can_dang_nhap'].includes(h.tt);
function huviKhoi(h) {
  h = h || HUVI || {tt:'chua_kiem'};
  const [ten, mau] = HUVI_TT[h.tt] || [h.tt, ''];
  const dong = `<p style="margin:2px 0 6px"><b>Huvisoft của BOT:</b> <span style="font-weight:700;color:${mau === 'ok' ? '#1f6b4a' : mau === 'warn' ? '#b45309' : 'inherit'}">${esc(ten)}</span>${h.luc ? ` <span class="subtle">· kiểm lúc ${esc(String(h.luc).replace('T', ' '))}</span>` : ''}${h.ly_do || h.loi ? `<br><span class="subtle">${esc(h.ly_do || h.loi)}</span>` : ''}</p>`;
  const form = huviCanNguoi(h) && h.duoc_nhap !== false ? `<p class="subtle" style="margin:0 0 6px">Máy không tự đăng nhập được. Nhập tài khoản Huvisoft – BOT chuyển thẳng vào trang Huvisoft trên máy chủ, không lưu. Tên đăng nhập gõ đúng hoa / thường như trên Huvisoft (điện thoại hay tự viết hoa chữ đầu).</p>
    <div class="actions" style="justify-content:flex-start;flex-wrap:wrap;align-items:center">
      <input id="hvTen" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Tên đăng nhập Huvisoft" style="min-width:180px">
      <input id="hvMk" type="password" autocomplete="new-password" placeholder="Mật khẩu Huvisoft" style="min-width:180px">
      <button type="button" class="btn primary" id="hvGui">Đăng nhập Huvisoft</button></div>` : '';
  return `<div class="note-box${huviCanNguoi(h) ? ' warn' : ''}" style="margin:8px 0" id="hvKhoi">${dong}${form}
    <div class="actions" style="justify-content:flex-start;margin-top:4px"><button type="button" class="btn small" id="hvKiem">Kiểm lại phiên Huvisoft</button></div></div>`;
}
function huviGan() {
  const veLai = () => { const k = $('#hvKhoi'); if (k) { k.outerHTML = huviKhoi(); huviGan(); } };
  const kiem = $('#hvKiem');
  if (kiem) kiem.onclick = async () => { kiem.disabled = true; kiem.textContent = 'Đang kiểm…'; await huviTai(true); veLai(); };
  const gui = $('#hvGui');
  if (gui) gui.onclick = async () => {
    const ten = $('#hvTen').value.trim(), mk = $('#hvMk').value;
    if (!ten || !mk) { toast('Nhập đủ tên đăng nhập và mật khẩu Huvisoft.'); return; }
    gui.disabled = true; gui.textContent = 'Đang đăng nhập…';
    try { const r = await api('/api/v2/huvi/dang_nhap', {ten, mk}, 90); toast(r.noi); }
    catch (e) { toast(e.message); }
    $('#hvMk') && ($('#hvMk').value = '');
    await huviTai(false); veLai();
  };
}
document.addEventListener('click', e => { if (e.target.closest('[data-huvi-mo]')) { modal('Đăng nhập Huvisoft cho BOT', huviKhoi()); huviGan(); } });

// 01/12/2026 chủ DN: ô Tải HĐ «Cần người» phải nói ĐÚNG lý do Huvisoft lên đầu (trước đây hiện hướng dẫn tải tay chung chung,
// trông như máy không chạy). Nhận dạng câu do huvi_tai.py / theo_viec.ps1 ghi vào ly_do; không nhận ra → null (giữ giao diện cũ).
function hdLyDoChinh(o) {
  const t = String(o.ly_do || '');
  const lam = (tieu_de, viec, tai_tay) => ({tieu_de, viec, tai_tay});
  if (o.trang_thai === 'DU_HD')
    return Object.assign(lam('Hoá đơn tháng này đã ĐỦ – không cần tải thêm',
      'Máy đã đối chiếu Huvisoft (đồng bộ đủ tháng) với sổ XII: không thiếu hoá đơn nào. Nếu bên dưới còn «Việc cần người làm» thì đó là việc đối chiếu chứng từ / bảng kê trong sổ, kế toán làm khi hạch toán; làm xong bấm «Chạy lại ô này» để ô thành Xong.', false), {ok:true});
  if (/Phiên cổng thuế của tài khoản HĐĐT/i.test(t))
    return lam('Phiên cổng thuế của công ty này trên Huvisoft đã hết hạn',
      'Mở Huvisoft → «Tài khoản HĐĐT» → tìm MST của công ty → đăng nhập lại tài khoản cổng thuế (mật khẩu cổng thuế + mã xác nhận). Xong bấm «Chạy lại ô này» – máy tự tải, KHÔNG cần tải tay.', false);
  if (/chưa có trong «Tài khoản HĐĐT»/i.test(t))
    return lam('MST của công ty chưa có trên Huvisoft',
      'Mở Huvisoft → «Tài khoản HĐĐT» → thêm tài khoản cho MST này (đăng nhập cổng thuế của công ty). Xong bấm «Chạy lại ô này». Chưa thêm được thì tải tay ở phần dưới.', true);
  if (/Huvisoft cần đăng nhập/i.test(t))
    return lam('Tài khoản Huvisoft của BOT cần đăng nhập lại', 'Đăng nhập ở khung «Huvisoft của BOT» bên dưới rồi bấm «Chạy lại ô này».', false);
  if (/chỉ có \d+ hoá đơn điều chỉnh không tiền/i.test(t))
    return lam('Tháng này chiều đó chỉ có hoá đơn điều chỉnh thông tin (không tiền)',
      'Không có gì để nhập / hạch toán. Đúng vậy thì mở «Cách khác» bên dưới, bấm «Chiều … không phát sinh» (ghi lý do), rồi chạy lại ô.', false);
  if (/chưa có tên hàng của \d+\/\d+ HĐ/i.test(t))
    return lam('Đã nhập các hoá đơn đủ – còn vài hoá đơn Huvisoft chưa có tên hàng',
      'Các hoá đơn đủ tên hàng đã đưa vào XII. Hoá đơn còn thiếu ghi trong lý do (ký hiệu + số) – chạy lại ô sau ít phút, hoặc trên Huvisoft mở hoá đơn đó bấm tải XML / «Tải Excel chi tiết» rồi chạy lại.', false);
  if (/chưa có đủ chi tiết mặt hàng/i.test(t))
    return lam('Huvisoft chưa lấy được tên hàng từ cổng thuế',
      'Cổng thuế có thể đang chặn tạm – chạy lại ô sau ít phút. Vẫn vậy thì trên Huvisoft bấm «Tải Excel chi tiết» rồi «Đưa tệp lên».', false);
  if (/chưa đồng bộ xong/i.test(t))
    return lam('Huvisoft chưa đồng bộ xong tháng này', 'Chờ Huvisoft đồng bộ (vài phút) rồi bấm «Chạy lại ô này».', false);
  if (/Huvisoft đã tải/i.test(t))
    return lam('Huvisoft đã tải đủ hoá đơn – vướng ở bước kiểm của cổng hoá đơn XII',
      'Không cần tải lại. Làm theo «Việc cần người làm» bên dưới (thường là chứng từ trên bảng kê lệch với hoá đơn điện tử: sai khách hàng, sai số, dòng không có số hoá đơn…), rồi chạy lại ô.', false);
  return null;
}

/* 05/12/2026 chủ DN: «Sửa lại trên Bot Tong nếu thiếu gì, sai gì cần để rõ nội dung như báo cáo để cần người kế toán không hiểu để làm».
   Bộ hướng dẫn dùng chung cho màn ô cần người và báo cáo PDF (bao_cao_pdf_so_loi.ps1 đọc khối JSON giữa hai dấu HD_BAT_DAU / HD_KET_THUC).
   Mỗi mục: mau = biểu thức nhận dạng câu máy ghi (không phân biệt hoa / thường), thieu = thiếu / sai gì, lam = các bước, man = làm ở đâu.
   {1} = nhóm bắt thứ nhất của mau, {mst} = MST trong câu. Mục nhom "hd" là nguyên nhân cổng hoá đơn, ghép sau mục "cho_hd". Thứ tự = ưu tiên. */
const HUONG_DAN = /*HD_BAT_DAU*/[
 {"id":"cho_hd","mau":"^Chưa làm bước '[^']+': Hoá đơn tháng","thieu":"Bước này chưa chạy vì hoá đơn tháng chưa đủ","lam":["Xử lý ô «Tải hoá đơn» của sổ này trước (nguyên nhân ghi ngay dưới). Ô Tải hoá đơn xong thì các bước sau máy tự chạy tiếp ở lượt sau, không cần làm từng bước."],"man":"BOT TỔNG → ô «Tải hoá đơn» của sổ, cùng tháng"},
 {"id":"hd_mst","nhom":"hd","mau":"chưa có trong «Tài khoản HĐĐT»","thieu":"Huvisoft chưa có tài khoản hoá đơn điện tử của công ty (MST {mst}) nên máy không tải được hoá đơn","lam":["Đăng nhập Huvisoft → menu «Tài khoản HĐĐT» → «Thêm tài khoản» → nhập MST {mst} và tài khoản tra cứu hoá đơn trên cổng thuế của công ty (kế toán phụ trách sổ giữ tài khoản này).","Chờ Huvisoft đồng bộ xong hoá đơn tháng (vài phút).","Trên BOT TỔNG mở ô «Tải hoá đơn» của sổ → bấm «Chạy lại ô này»."],"man":"Huvisoft → Tài khoản HĐĐT"},
 {"id":"hd_ten_hang","nhom":"hd","mau":"chưa có tên hàng của","thieu":"Vài hoá đơn Huvisoft chưa lấy được tên hàng (số hoá đơn ghi trong chi tiết)","lam":["Chạy lại ô sau ít phút.","Vẫn thiếu: trên Huvisoft mở đúng hoá đơn đó → tải XML / «Tải Excel chi tiết» → đưa tệp lên ở ô Tải hoá đơn."],"man":"Huvisoft → Hoá đơn điện tử"},
 {"id":"hd_bk_khong_hddt","nhom":"hd","mau":"có trên bảng kê thuế.*không có (hoá đơn điện tử|HĐĐT)","thieu":"Sổ có hoá đơn trên bảng kê thuế (kế toán đã nhập) nhưng không tìm thấy hoá đơn điện tử khớp – thường do gõ sai số / ký hiệu / ngày / MST","lam":["Xem danh sách «Bảng kê không có HĐ điện tử» trong chi tiết bên dưới (chiều, ký hiệu/số, ngày, MST).","Mở UNESCO XII → sổ, tháng → Danh sách chứng từ, tìm chứng từ có số hoá đơn đó; so với hoá đơn trên Huvisoft / cổng thuế: sửa số hoá đơn, ký hiệu, ngày hoặc MST cho khớp.","Nếu đó là hoá đơn chưa tải về: chạy lại ô «Tải hoá đơn».","Nếu là chứng từ không có hoá đơn điện tử (hoá đơn giấy, vé, biên lai…): ở ô «Tải hoá đơn» bấm «Bảng kê thuế đã đủ» và ghi căn cứ.","Bấm «Chạy lại ô này»."],"man":"UNESCO XII → Danh sách chứng từ / Bảng kê thuế GTGT"},
 {"id":"hd_trong","nhom":"hd","mau":"Tháng chưa có (hoá đơn điện tử|HĐĐT) nào","thieu":"Tháng chưa có hoá đơn nào trong sổ (không có hoá đơn điện tử, bảng kê thuế cũng trống)","lam":["Công ty có hoá đơn tháng này: xem ô «Tải hoá đơn» (thường là Huvisoft chưa có tài khoản của công ty – làm theo hướng dẫn ở ô đó).","Công ty thật sự không phát sinh hoá đơn: ở ô «Tải hoá đơn» → «Cách khác» → bấm «Tháng không phát sinh hoá đơn», ghi căn cứ (ví dụ: đã tra cổng thuế cả tháng, 0 hoá đơn)."],"man":"BOT TỔNG → ô «Tải hoá đơn»"},
 {"id":"hd_chieu_trong","nhom":"hd","mau":"Chiều (mua vào|bán ra) trống","thieu":"Chiều {1} của tháng hoàn toàn trống (không hoá đơn điện tử, không bảng kê)","lam":["Có hoá đơn {1}: tải ở ô «Tải hoá đơn».","Thật sự không phát sinh: ở ô «Tải hoá đơn» → «Cách khác» → bấm «Chiều {1} không phát sinh», ghi căn cứ."],"man":"BOT TỔNG → ô «Tải hoá đơn»"},
 {"id":"hd_chieu_chua_tai","nhom":"hd","mau":"Chiều (mua vào|bán ra) chưa tải (hoá đơn điện tử|HĐĐT)","thieu":"Sổ đã nhập hoá đơn {1} vào bảng kê nhưng chưa tải hoá đơn điện tử chiều {1} để đối chiếu","lam":["Tải hoá đơn điện tử chiều {1} (ô «Tải hoá đơn», máy tự tải qua Huvisoft) – máy tự đối chiếu với bảng kê.","Sổ nhập tay từ XI và bảng kê đã đủ: ở ô «Tải hoá đơn» bấm «Bảng kê thuế đã đủ», ghi căn cứ."],"man":"BOT TỔNG → ô «Tải hoá đơn»"},
 {"id":"hd_cho_nguoi","mau":"còn (\\d+) hoá đơn chờ người","thieu":"Còn {1} hoá đơn máy chưa tự hạch toán được (thiếu mã hàng, tài khoản, kho hoặc vượt ngưỡng tự ghi)","lam":["Mở UNESCO XII → sổ, tháng → «AI hoá đơn» → lọc hoá đơn «Chờ duyệt / Cần người».","Từng hoá đơn: kiểm mã hàng, tài khoản, kho máy gợi ý; sửa nếu sai rồi bấm Duyệt để lập chứng từ.","Hoá đơn không cần hạch toán (trùng, đã huỷ, điều chỉnh 0 đ): đánh dấu Bỏ qua, ghi lý do.","Xong bấm «Chạy lại ô này»."],"man":"UNESCO XII → AI hoá đơn"},
 {"id":"ma_kho","mau":"AI_MaKho","thieu":"Sổ có nhiều kho nhưng chưa chọn kho mặc định cho hàng máy nhập","lam":["UNESCO XII → AI hoá đơn → «Quy tắc hạch toán» → tham số AI_MaKho: nhập mã (hoặc tên) kho nhận hàng mua vào.","Bấm «Chạy lại ô này»."],"man":"UNESCO XII → AI hoá đơn → Quy tắc hạch toán"},
 {"id":"cach_tinh_gia","mau":"chưa chọn cách tính giá xuất kho","thieu":"Sổ chưa chọn cách tính giá xuất kho cho máy (bình quân di động hay bình quân cuối kỳ)","lam":["Xem sổ đăng ký với thuế / năm trước dùng cách nào (hỏi kế toán trưởng nếu chưa rõ).","Chọn ở cửa sổ «Trạm ERP → Cài chuỗi tự động» của sổ.","Bấm «Chạy lại ô này»."],"man":"UNESCO XII → Trạm ERP → Cài chuỗi tự động"},
 {"id":"ton_am","mau":"âm cuối tháng|âm tồn cuối ngày|còn âm đến cuối tháng","thieu":"Kho bị âm: có mã hàng xuất nhiều hơn tồn đầu + nhập trong tháng (chi tiết từng mã bên dưới)","lam":["Đọc chi tiết từng mã: mã, tên, kho, thiếu bao nhiêu, phiếu xuất làm âm.","Tìm nguyên nhân: (1) thiếu hoá đơn mua vào / phiếu nhập → tải, hạch toán hoá đơn mua; (2) xuất nhầm mã hoặc nhầm kho → sửa phiếu xuất; (3) thành phẩm chưa nhập kho → lập phiếu nhập thành phẩm; (4) tồn đầu năm thiếu → kiểm số dư đầu kỳ.","Máy KHÔNG tự lập phiếu nhập tạm, không tự đổi định mức – kế toán sửa chứng từ.","Sửa xong bấm «Chạy lại ô này»."],"man":"UNESCO XII → Bảng nhập xuất tồn; Danh sách chứng từ (phiếu xuất / nhập)"},
 {"id":"kctp","mau":"chưa có phiếu kết chuyển thành phẩm","thieu":"Tháng có chi phí sản xuất (Nợ 154) nhưng chưa nhập kho thành phẩm (chưa có phiếu KCTP)","lam":["Trên máy kế toán: UNESCO XII → «AI TỰ ĐỘNG» → «Thực hiện tự động» – máy tự lập phiếu nhập thành phẩm (ngành nhựa theo điện, ngành khác theo bảng nhập xuất tồn).","Hoặc nhập sản lượng thành phẩm trên màn hình «Giá thành».","Máy báo thiếu định mức / thiếu NVL / thiếu chi phí: vào đúng màn hình đó sửa (Định mức, Kho, Chi phí) rồi làm lại.","Bấm «Chạy lại ô này»."],"man":"UNESCO XII → AI TỰ ĐỘNG / Giá thành"},
 {"id":"gia_tam","mau":"giá tạm","thieu":"Có thành phẩm bán ra nhưng tháng này chưa nhập kho thành phẩm đó – giá vốn đang là giá tạm","lam":["Lập nhập thành phẩm cho các mã ghi trong chi tiết (AI TỰ ĐỘNG → Thực hiện tự động, hoặc màn Giá thành).","Bấm «Chạy lại ô này»."],"man":"UNESCO XII → AI TỰ ĐỘNG / Giá thành"},
 {"id":"kc_thieu","mau":"chưa đủ số liệu","thieu":"Chưa kết chuyển lãi lỗ vì tháng còn thiếu số liệu (kết chuyển trên kỳ thiếu sẽ sai lãi lỗ)","lam":["Đọc phần sau dấu «:» trong chi tiết – đó là việc còn thiếu (ví dụ: còn N hoá đơn chưa hạch toán).","Làm xong việc đó (thường ở ô «Hạch toán hoá đơn»).","Tháng thật sự không phát sinh việc đó: xác nhận «không phát sinh» ở lệnh «Kết chuyển tự động» của robot.","Bấm «Chạy lại ô này»."],"man":"BOT TỔNG → ô còn thiếu; UNESCO XII → Kết chuyển"},
 {"id":"ky_ke_khai","mau":"chưa chọn kỳ kê khai","thieu":"Sổ chưa khai báo công ty kê khai thuế GTGT theo tháng hay theo quý","lam":["Xem tờ khai đã nộp kỳ trước / thông báo của thuế: công ty khai tháng hay quý.","UNESCO XII → «Báo cáo & thuế» → «Kỳ kê khai» → chọn Tháng hoặc Quý.","Bấm «Chạy lại ô này» (ô Tờ khai và ô Báo cáo)."],"man":"UNESCO XII → Báo cáo & thuế → Kỳ kê khai"},
 {"id":"bctc","mau":"Báo cáo tài chính TT","thieu":"Báo cáo tài chính TT99 lập trên màn hình riêng, máy không tự nộp","lam":["UNESCO XII → «Báo cáo tài chính TT99» → lập, kiểm số liệu.","Ký, nộp do người làm."],"man":"UNESCO XII → Báo cáo tài chính TT99"},
 {"id":"luong_chua","mau":"chưa có bảng lương","thieu":"Tháng chưa có bảng lương và chưa có bút toán lương (Có 334)","lam":["Lấy bảng chấm công / bảng lương tháng của khách (Excel).","Cách 1: thả tệp Excel vào thư mục bang_luong ghi trong chi tiết – máy tự trích lương, bảo hiểm.","Cách 2: làm «Chấm công – Trích lương» trên UNESCO XII.","Tháng không có lao động / không trả lương: bấm «Bỏ qua ô này», ghi lý do.","Bấm «Chạy lại ô này»."],"man":"UNESCO XII → Nhân sự – Tiền lương"},
 {"id":"luong_khac","mau":"khác ngoài bảng lương","thieu":"Tháng đã có bút toán lương do người nhập, khác bảng lương của máy – máy không tự chọn","lam":["So bút toán lương đang có (Có 334) với bảng lương AI.","Giữ bản người nhập: bấm «Bỏ qua ô này», ghi lý do.","Dùng bản của máy: đề xuất xoá chứng từ lương cũ (Administrator duyệt) rồi «Chạy lại ô này»."],"man":"UNESCO XII → Danh sách chứng từ (lương)"},
 {"id":"doi_tuong_gt","mau":"cần đối tượng giá thành","thieu":"Khấu hao / phân bổ vào tài khoản 154x nhưng thẻ tài sản / công cụ chưa có đối tượng giá thành","lam":["Mở thẻ tài sản / công cụ theo mã chứng từ trong chi tiết (KHTS…, PBCP…).","Chọn đối tượng giá thành (sản phẩm / công trình) cho tài khoản 154x, hoặc đổi tài khoản chi phí sang 627 / 642 nếu không tính giá thành theo đối tượng.","Bấm «Chạy lại ô này» (phần đã lập không lập lại)."],"man":"UNESCO XII → Tài sản cố định / Công cụ dụng cụ"},
 {"id":"so_phu_duyet","mau":"dòng sổ phụ chờ duyệt","thieu":"Sổ phụ ngân hàng đã nhập, còn dòng chờ kế toán duyệt","lam":["UNESCO XII → Sổ phụ ngân hàng → duyệt từng dòng (chọn tài khoản đối ứng, khách hàng).","Muốn máy tự ghi các dòng chắc chắn: bật tự ghi sổ phụ trong «Quy tắc hạch toán».","Bấm «Chạy lại ô này»."],"man":"UNESCO XII → Sổ phụ ngân hàng"},
 {"id":"sao_ke","mau":"chưa có sao kê","thieu":"Tháng chưa có sao kê ngân hàng","lam":["Có giao dịch ngân hàng: lấy sao kê (Excel / PDF / ảnh) thả vào thư mục so_phu ghi trong chi tiết.","Không có tài khoản / không giao dịch: để nguyên (máy bỏ qua)."],"man":"Thư mục so_phu của sổ"},
 {"id":"buoc_truoc","mau":"bước trước chưa xong","thieu":"Bước này chờ các bước trước (ghi trong chi tiết) xong","lam":["Làm các ô được nêu trong chi tiết trước; xong chúng thì bước này tự chạy ở lượt sau."],"man":"BOT TỔNG → các ô được nêu"}
]/*HD_KET_THUC*/;
function hdThay(s, m, t) { const mst = (String(t).match(/MST (\d{10}(?:-\d{3})?)/) || [])[1] || '';
  return String(s).replace(/\{1\}/g, (m && m[1]) || '').replace(/\{mst\}/g, mst); }
function huongDan(o) {
  const t = String(o.ly_do || ''); if (!t) return null;
  const tim = ds => { for (const h of ds) { const m = t.match(new RegExp(h.mau, 'i')); if (m) return {h, m}; } return null; };
  const goc = tim(HUONG_DAN.filter(h => h.id === 'cho_hd'));
  const r = tim(HUONG_DAN.filter(h => h.id !== 'cho_hd'));
  if (!goc && !r) return null;
  const ra = x => x ? {thieu: hdThay(x.h.thieu, x.m, t), lam: x.h.lam.map(s => hdThay(s, x.m, t)), man: x.h.man} : null;
  if (goc) { const g = ra(goc), c = r && r.h.nhom === 'hd' ? ra(r) : null;
    return c ? {thieu: g.thieu + ': ' + c.thieu, lam: g.lam.concat(c.lam), man: c.man} : g; }
  return ra(r);
}

/* 05/12/2026: mở thẳng UNESCO XII của máy đang xem (giao thức unescoxii:, cài bằng /tai/cai_mo_xii.cmd). XII nhận /so /ky /viec như nút
   «Mở trong UNESCO XII» của ERP: chọn sẵn sổ ở màn đăng nhập, sau khi người đăng nhập mở «Thực hiện nghiệp vụ định kỳ» đúng tháng, chọn sẵn việc. */
function xiiLink(o) { return 'unescoxii:mo?' + new URLSearchParams({so:o.so, ky:o.ky, viec:o.ma_viec || ''}).toString(); }
async function daLam(o, ghi_chu) {
  try { const r = await api('/api/v2/tien_do/da_lam', {so:o.so, ma_viec:o.ma_viec, ky:o.ky, ghi_chu:ghi_chu || ''}); toast(r.noi); return true; }
  catch (e) { toast(e.message); return false; }
}

function moO(o) {
  const d = CN_DOT, laHd = o.ma_viec === 'tai_hd', xn = o.xac_nhan;
  const chinh = (laHd ? hdLyDoChinh(o) : null) || (() => { const h = huongDan(o); return h ? {tieu_de: h.thieu, viec: '', buoc: h.lam, man: h.man, tai_tay: true} : null; })();
  const anTaiTay = chinh && !chinh.tai_tay;   // lý do không phải «phải tải tay» → gấp phần tải tay lại
  // 05/12/2026 chủ DN: «hướng dẫn thật ngắn gọn, tạo nút hiển thị chi tiết ẩn đi để kế toán cần chi tiết thì click vào»;
  // «click mở thẳng XII xử lý» (giao thức unescoxii: – CAI_MO_XII.cmd); «hoàn thành thì xếp vào lịch chạy» (bot_tien_do.py).
  const vCan = anTaiTay ? o.viec_can_lam.filter(x => !/^(Tải tay từ Huvisoft|Tải hoá đơn (bán ra|mua vào)[^.]*từ cổng thuế)/i.test(String(x))) : o.viec_can_lam;
  const ngan = chinh ? chinh.tieu_de : String(o.ly_do || '(không có lý do)').split(/(?<=[.:;])\s/)[0].slice(0, 180);
  modal(`${o.so} · ${o.viec} · ${ky(o.ky)}`, `<div class="hero-meta" style="margin-bottom:6px">${pill(o.trang_thai)} <span>Kế toán: ${esc(o.nhan_vien || '–')}</span>·<span>lần chạy ${so(o.lan || 0)}</span>${o.luc ? `·<span>${esc(o.luc.replace('T', ' '))}</span>` : ''}</div>
    <div class="note-box${chinh && chinh.ok ? '' : ' warn'}" style="margin:8px 0"><div style="font-size:16px;font-weight:700;margin-bottom:4px">${chinh && chinh.ok ? '✔' : ic('alert')} ${esc(ngan)}</div>
      <div><b>Làm ở:</b> ${esc((chinh && chinh.man) || ('UNESCO XII → ' + (XII_MAN[o.ma_viec] || o.viec)))} · sổ <b class="mono">${esc(o.so)}</b> · tháng <b>${ky(o.ky)}</b></div>
      <div class="actions" style="justify-content:flex-start;flex-wrap:wrap;margin-top:6px">
        <a class="btn primary" href="${xiiLink(o)}" title="Mở UNESCO XII của máy này: chọn sẵn sổ, sau khi đăng nhập mở đúng tháng / việc">${ic('play')} Mở thẳng XII</a>
        <button type="button" class="btn" id="oChepSo">Chép tên sổ</button>
        <button type="button" class="btn" id="oDaLam" title="Làm xong trên XII thì bấm: máy tự chạy lại ô này, đúng thì Hoàn thành, còn lỗi thì về «Chưa hoàn thành»">${ic('check')} Đã làm xong – xếp lịch chạy</button>
        ${xn ? '' : `<button type="button" class="btn xac-nhan" id="oXacNhan" title="Kế toán đã kiểm tra, số liệu đúng: ô thôi hiện «Cần người», máy không làm lại ô này (huỷ được). Ghi vào bảng xác nhận chung của sổ.">${ic('check')} Xác nhận</button>`}
      </div>
      <div class="subtle" style="font-size:12px;margin-top:4px">Nút «Mở thẳng XII» chưa mở được? Cài một lần cho máy này: <a href="/tai/cai_mo_xii.cmd">tải CAI_MO_XII.cmd</a> rồi bấm đúp.</div>
    </div>
    <details style="margin:6px 0"><summary style="cursor:pointer;font-weight:600">Xem chi tiết (từng bước, máy ghi gì${vCan.length ? ', ' + vCan.length + ' việc cần người' : ''})</summary>
      ${chinh && chinh.buoc ? `<div style="margin-top:6px"><b>Các bước:</b></div><ol style="margin:2px 0 4px 18px">${chinh.buoc.map(x => `<li style="margin:3px 0">${esc(x)}</li>`).join('')}</ol>` : (chinh && chinh.viec ? `<p>${esc(chinh.viec)}</p>` : '')}
      <h3 class="section-title" style="font-size:15px;margin:8px 0 4px">Máy ghi</h3><p class="subtle">${esc(o.ly_do || '(không có lý do)')}</p>
      ${vCan.length ? `<h3 class="section-title" style="font-size:15px;margin:10px 0 4px">Việc cần người làm</h3><ol style="margin:0 0 8px 18px">${vCan.map(x => `<li style="margin:3px 0">${esc(x)}</li>`).join('')}</ol>` : ''}
    </details>
    ${o.tep_da_xac_nhan.length ? `<p class="note-box">Đã có xác nhận: ${o.tep_da_xac_nhan.map(esc).join('; ')} – bấm «Chạy lại ô này» để cổng hoá đơn kiểm lại.</p>` : ''}
    ${xn && xn.loai === 'xac_nhan_dung' ? `<p class="note-box">✔ ${esc(xn.ten || xn.nguoi)} đã XÁC NHẬN ĐÚNG lúc ${esc(String(xn.luc).replace('T', ' '))}: ${esc(xn.ly_do)}</p>` : ''}
    ${xn && xn.loai !== 'xac_nhan_dung' ? `<p class="note-box warn">${ic('alert')} ${esc(xn.ten || xn.nguoi)} đã xác nhận BỎ QUA lúc ${esc(String(xn.luc).replace('T', ' '))}: ${esc(xn.ly_do)}</p>` : ''}
    <label class="field">Lý do / căn cứ xác nhận <input id="oLyDo" placeholder="Bắt buộc khi xác nhận hoặc bỏ qua (ví dụ: đã tra cổng thuế cả tháng, 0 hoá đơn)"></label>
    ${laHd ? huviKhoi() : ''}
    ${laHd ? `${anTaiTay ? `<details style="margin:10px 0 4px"><summary style="cursor:pointer;font-weight:600">Cách khác: tải tay hoá đơn / kế toán xác nhận (chỉ khi cách trên không được)</summary>` : ''}<h3 class="section-title" style="font-size:15px;margin:10px 0 4px">Tải tay hoá đơn tháng ${ky(o.ky)} (máy không đăng nhập được)</h3>
      <p id="oCty" style="font-size:16px;font-weight:700;color:#1f6b4a;margin:2px 0 6px">Đang đọc tên công ty + MST…</p>
      <p class="subtle" style="margin:0 0 6px">Mặc định Huvisoft: chọn đúng MST ở «Tài khoản HĐĐT» (bấm «Chép MST» rồi dán vào ô Tìm kiếm), tải «Excel chi tiết» mua vào và bán ra, rồi «Đưa tệp lên». Máy nhập thẳng vào cổng AI Hoá đơn khi chạy lại ô.</p>
      <div class="actions" style="justify-content:flex-start;flex-wrap:wrap">
        <button class="btn" id="oChepMst">Chép MST</button>
        <a class="btn" target="_blank" rel="noopener" href="${huviUrl(o.ky, false)}">Mở Huvisoft – mua vào</a>
        <a class="btn" target="_blank" rel="noopener" href="${huviUrl(o.ky, true)}">Mở Huvisoft – bán ra</a>
        <a class="btn" target="_blank" rel="noopener" href="https://hoadondientu.gdt.gov.vn/">Mở cổng thuế (tuỳ chọn)</a>
      </div>
      <div class="actions" style="justify-content:flex-start;flex-wrap:wrap;align-items:center">
        <input type="file" id="oTep" multiple accept=".xlsx,.xls,.xml,.zip" style="max-width:100%">
        <select id="oChieu" title="Chỉ cần cho Excel không phải mẫu Huvisoft"><option value="">Chiều (tệp Excel cổng thuế)</option><option value="mua">Mua vào</option><option value="ban">Bán ra</option></select>
        <button class="btn primary" id="oDuaTep">${ic('download')} Đưa tệp lên</button>
      </div>
      <h3 class="section-title" style="font-size:15px;margin:10px 0 4px">Kế toán xác nhận hoá đơn tháng ${ky(o.ky)}</h3>
      <p class="subtle" style="margin:0 0 6px">Ghi tệp xác nhận vào thư mục hoá đơn của tháng; cổng hoá đơn UNESCO XII vẫn tự kiểm lại điều kiện khi chạy lại bước.</p>
      <div class="actions" style="justify-content:flex-start;flex-wrap:wrap">${XN_HD.map(([k, t]) => `<button class="btn" data-xn="${k}">${esc(t)}</button>`).join('')}</div>${anTaiTay ? '</details>' : ''}` : ''}
    <div class="actions" style="flex-wrap:wrap">
      <button class="btn" id="oVe">← Danh sách yêu cầu</button>
      ${xn ? `<button class="btn" id="oHuyBo">${xn.loai === 'xac_nhan_dung' ? 'Huỷ xác nhận' : 'Huỷ bỏ qua'} (cho bot làm lại)</button>` : `<button class="btn" id="oKps" title="Tháng này việc này không phát sinh – ghi vào bảng xác nhận chung của sổ (XII, ERP, báo cáo cùng thấy)">Không phát sinh</button> <button class="btn danger" id="oBoQua" title="Người đã xử lý / không để máy làm – ghi «đã xác nhận xong» vào bảng chung của sổ">Bỏ qua ô này (người xác nhận)</button>`}
      <button class="btn primary" id="oChay" ${coQuyen('dot.chay_that') ? '' : 'disabled title="Vai trò chỉ được chạy chỉ xem"'}>${ic('play')} Chạy lại ô này</button>
    </div>`);
  const cs = $('#oChepSo');   // trang chạy http trong mạng nội bộ: navigator.clipboard có thể không dùng được → chép bằng ô ẩn
  if (cs) cs.onclick = () => { const ta = document.createElement('textarea'); ta.value = o.so; document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); toast(ok ? 'Đã chép tên sổ ' + o.so + ' – dán vào ô tìm sổ của XII.' : 'Tên sổ: ' + o.so); };
  const ve_ = () => d ? moDot(d.dot, 'can_nguoi') : (close(), ve());     // mở từ trang Tạo đợt: đóng hộp, vẽ lại trang
  $('#oDaLam').onclick = () => mot($('#oDaLam'), async () => { if (await daLam(o, $('#oLyDo') ? $('#oLyDo').value.trim() : '')) ve_(); });
  const lam = async (hanh_dong, can_ly_do, them) => {
    const ly_do = $('#oLyDo').value.trim();
    if (can_ly_do && ly_do.length < 3) { toast('Ghi lý do / căn cứ trước khi xác nhận.'); $('#oLyDo').focus(); return false; }
    try { const r = await api('/api/v2/o/hanh_dong', Object.assign({so:o.so, ma_viec:o.ma_viec, ky:o.ky, hanh_dong, ly_do}, them || {})); toast(r.noi); return true; } catch (e) { toast(e.message); return false; }
  };
  // 06/12/2026 chủ DN: «Xác nhận» – kế toán kiểm tra xác nhận đúng xong thì không hiển thị trạng thái Cần người (lý do không bắt buộc)
  if ($('#oXacNhan')) $('#oXacNhan').onclick = () => mot($('#oXacNhan'), async () => {
    if (!confirm(`Xác nhận «${o.viec}» của ${o.so} tháng ${ky(o.ky)} ĐÃ KIỂM TRA, ĐÚNG?\nÔ thôi hiện «Cần người», máy không làm lại ô này (huỷ được).`)) return;
    if (await lam('xac_nhan_dung', false)) { await taiChung(); ve_(); }
  });
  // 05/12/2026: «Không phát sinh» = bỏ qua + ghi KPS vào HDDT_CV_XacNhan của sổ (XII, ERP, báo cáo cùng ẩn)
  if ($('#oKps')) $('#oKps').onclick = async () => {
    if (!confirm(`«${o.viec}» của ${o.so} tháng ${ky(o.ky)} KHÔNG PHÁT SINH? Máy ghi vào bảng xác nhận chung của sổ và không làm ô này nữa.`)) return;
    if (await lam('bo_qua', true, {khong_phat_sinh: '1'})) ve_();
  };
  $('#oVe').onclick = ve_;
  if (laHd) {
    huviGan();
    if (!HUVI || HUVI.tt !== 'da_dang_nhap') huviTai(true).then(() => { const k = $('#hvKhoi'); if (k && !($('#hvTen') && $('#hvTen').value)) { k.outerHTML = huviKhoi(); huviGan(); } });
    let mst = '';
    api('/api/v2/o/cong_ty?so=' + encodeURIComponent(o.so)).then(c => {
      mst = c.mst || '';
      $('#oCty') && ($('#oCty').textContent = (c.ten || o.so) + ' – MST ' + (mst || '(chưa đọc được)'));
    }).catch(e => { $('#oCty') && ($('#oCty').textContent = o.so + ' – chưa đọc được MST (' + e.message + ')'); });
    $('#oChepMst').onclick = async () => {
      if (!mst) { toast('Chưa có MST.'); return; }
      try { await navigator.clipboard.writeText(mst); toast('Đã chép MST ' + mst + ' – dán vào ô Tìm kiếm «Tài khoản HĐĐT».'); }
      catch (e) { prompt('Chép MST này:', mst); }
    };
    $('#oDuaTep').onclick = async () => {
      const files = [...($('#oTep').files || [])];
      if (!files.length) { toast('Chọn tệp «Excel chi tiết» / XML / ZIP trước.'); return; }
      let ok = 0, daCo = 0; const loi = [];
      for (const f of files) {
        const q = new URLSearchParams({so:o.so, ky:o.ky, ten:f.name, chieu:$('#oChieu').value});
        try {
          const r = await fetch('/api/v2/o/tep?' + q, {method:'POST', headers:{'X-Bot':'1', 'Content-Type':'application/octet-stream'}, body:f, credentials:'same-origin'});
          const d = await r.json().catch(() => ({}));
          if (r.ok && d.da_co) daCo++; else if (r.ok) ok++; else loi.push(f.name + ': ' + (d.loi || r.status));
        } catch (e) { loi.push(f.name + ': ' + e.message); }
      }
      toast(`Đã nhận ${ok}/${files.length} tệp` + (daCo ? ` – ${daCo} tệp đã có sẵn, không lưu thêm` : '') + (loi.length ? ' – ' + loi.join('; ') : ''));
      if (loi.length) alert('Không nhận:\n' + loi.join('\n'));
      if (ok && confirm(`Đã đưa ${ok} tệp lên. Chạy lại ô «${o.viec}» ${o.so} tháng ${ky(o.ky)} ngay (CHẠY THẬT) để máy nhập vào cổng AI Hoá đơn?`)) { $('#oChay').dataset.daHoi = '1'; $('#oChay').click(); }
    };
  }
  document.querySelectorAll('[data-xn]').forEach(b => b.onclick = async () => {
    if (!confirm(`Xác nhận: ${b.textContent} – ${o.so} tháng ${ky(o.ky)}?`)) return;
    if (await lam(b.dataset.xn, true)) ve_();
  });
  if ($('#oBoQua')) $('#oBoQua').onclick = async () => {
    if (!confirm(`Bot sẽ KHÔNG làm «${o.viec}» của ${o.so} tháng ${ky(o.ky)} cho tới khi huỷ. Xác nhận bỏ qua?`)) return;
    if (await lam('bo_qua', true)) ve_();
  };
  if ($('#oHuyBo')) $('#oHuyBo').onclick = async () => { if (await lam('huy_bo_qua', false)) ve_(); };
  $('#oChay').onclick = () => mot($('#oChay'), async () => {
    const b = $('#oChay'), daHoi = b.dataset.daHoi === '1'; delete b.dataset.daHoi;
    if (!daHoi && !confirm(`CHẠY THẬT «${o.viec}» của ${o.so} tháng ${ky(o.ky)}: ghi sổ thật qua Host UNESCO XII. Tiếp tục?`)) return;
    try {
      // chon_o = chọn đích danh ô -> ô đã lỗi 2 lần cũng được thử lại một lượt (theo_viec.ps1)
      const r = await api('/api/dot', {chon_o:{[o.so]:[o.ma_viec]}, tu_ky:o.ky, den_ky:o.ky, chi_xem:'0', vong:1});
      toast(r.noi); if (r.ok) { close(); await taiChung(); ve(); }
    } catch (e) { toast(e.message); }
  });
}

/* ---------------- 29/11/2026 Trang «Tạo đợt công việc» kiểu Windows Explorer ----------------
   Kỳ chọn nhanh (ngày quy về tháng chứa ngày) · cây Kế toán → Công ty · bảng Công ty × Việc có tình trạng · thanh dưới đếm ô.
   Mỗi sổ một bộ việc riêng → /api/dot {chon_o:{sổ:[việc]}} → theo_viec.ps1 -ChonO. Bấm dấu «!» ở ô Cần người / Lỗi mở hộp xử lý. */
const TD_MUC = ['LOI', 'CAN_NGUOI', 'BO_QUA', 'CHO_SO_RANH', 'CHO_BUOC_TRUOC', 'CHUA_LAM', 'TAM_TINH', 'BO_QUA_NGUOI', 'DU_HD', 'XONG', 'KPS', 'DA_KHOA'];
const TD_TEN = {DU_HD:'Đủ HĐ', XONG:'Xong', DA_KHOA:'Đã khoá', TAM_TINH:'Tạm tính', CAN_NGUOI:'Cần người', LOI:'Lỗi', BO_QUA:'Tạm bỏ qua', BO_QUA_NGUOI:'Người bỏ qua', CHO_SO_RANH:'Chờ sổ', CHO_BUOC_TRUOC:'Chờ bước trước', CHUA_LAM:'Chưa làm', KPS:'Không PS'};
// 05/12/2026 chủ DN duyệt: công ty không phát sinh / tạm ngừng không hiện những lần sau – chỉ hiện khi phát sinh lại hoặc người bật chip «Đang ẩn»
const TD_AN_TEN = {NGUNG:'Ngừng', TAM_NGUNG:'Tạm ngừng', KPS:'Đã xác nhận KPS', MAY_KPS:'Máy: không phát sinh'};
const TD_NGAN = {tai_hd:'Tải HĐ', phan_tich:'Phân tích', ghi_trong_nguong:'Hạch toán', so_phu:'Sổ phụ', phan_bo:'KH, PB', trich_luong:'Lương', tong_hop:'Tổng hợp', gia_thanh:'Giá thành', ket_chuyen:'K.chuyển', bao_cao:'Báo cáo', to_khai:'Tờ khai', khoa_so:'Khoá sổ'};
const TD_XONG = ['XONG', 'DA_KHOA', 'TAM_TINH', 'DU_HD', 'KPS'], TD_CAN = ['CAN_NGUOI', 'LOI', 'BO_QUA', 'CHO_SO_RANH'];
const TD = {preset:'thang_truoc', ngay:'', tu:'', den:'', nut:'*', mo:{}, chon:{}, cot:new Set(['tai_hd']), loc:'', tim:'', vong:3, cay:null, khoa:'', hienAn:false};
const kyCua = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
function tdKy() {
  const n = new Date(), y = n.getFullYear(), m = n.getMonth();
  const ky_ = (yy, mm) => kyCua(new Date(yy, mm, 1));
  const q0 = Math.floor(m / 3) * 3;
  switch (TD.preset) {
    case 'ngay': { const d = TD.ngay ? new Date(TD.ngay + 'T00:00') : n; return [kyCua(d), kyCua(d)]; }
    case 'thang_nay': return [ky_(y, m), ky_(y, m)];
    case 'thang_truoc': return [ky_(y, m - 1), ky_(y, m - 1)];
    case 'quy_nay': return [ky_(y, q0), ky_(y, m)];
    case 'quy_truoc': return [ky_(y, q0 - 3), ky_(y, q0 - 1)];
    case 'nam_nay': return [ky_(y, 0), ky_(y, Math.max(0, m - 1))];
    default: return [TD.tu || ky_(y, m - 1), TD.den || TD.tu || ky_(y, m - 1)];
  }
}
const tdXau = a => a.reduce((w, t) => TD_MUC.indexOf(t) < TD_MUC.indexOf(w) ? t : w, 'DA_KHOA');
const tdHien = s => TD.hienAn || !s.an || TD.nut === 'so:' + s.so;
function tdDsSo(caAn) { const c = TD.cay; return c ? c.nhan_vien.flatMap(n => n.so.filter(s => caAn || tdHien(s)).map(s => Object.assign({dn:n.dn}, s))) : []; }
const tdAnHet = () => { const c = TD.cay; return c ? c.nhan_vien.reduce((a, n) => a + n.so.filter(s => s.an).length, 0) : 0; };
function tdNhanAn(s) {
  return (s.an ? ` <small class="vp-chip" title="${esc(s.an_noi || '')}">${esc(TD_AN_TEN[s.an] || s.an)}</small>` : '')
    + (s.phat_sinh_lai ? ' <small class="vp-chip err" title="Công ty tạm ngừng nhưng tháng này có hoá đơn / chứng từ / tệp khách">Phát sinh lại</small>' : '')
    + (s.goi_y ? ' <small class="vp-chip" title="Sổ không chứng từ, không hoá đơn 2 tháng liền nhưng máy chưa kiểm được hoá đơn – mở công ty để xác nhận">Có thể không PS?</small>' : '');
}
function tdHang() {
  let ds = tdDsSo();
  if (TD.nut.startsWith('nv:')) ds = ds.filter(s => s.dn === TD.nut.slice(3));
  if (TD.nut.startsWith('so:')) ds = ds.filter(s => s.so === TD.nut.slice(3));
  const t = TD.tim.trim().toLowerCase();
  if (t) ds = ds.filter(s => (s.so + ' ' + s.ten + ' ' + s.mst).toLowerCase().includes(t));
  if (TD.loc) ds = ds.filter(s => Object.values(s.o).some(a => a.some(x => TD.loc === 'CAN' ? TD_CAN.includes(x) : TD.loc === 'XONG' ? TD_XONG.includes(x) : x === TD.loc)));
  return ds;
}
function tdTick(tt) { return tt === 2 ? '☑' : tt === 1 ? '◩' : '☐'; }
// 01/12/2026 chủ DN: công ty đã xong việc của kỳ (Tải HĐ: đã tải + đối chiếu đủ) thì khi tích kế toán / cột / công ty KHÔNG tích vào
// đợt nữa – chỉ tích công ty còn việc. (theo_viec.ps1 vốn bỏ qua ô đã xong; nay màn chọn cũng không tính, không hiện ✓ trên ô đã xong.)
const tdViecXong = (s, v) => !(s.o[v] || []).some(x => !TD_XONG.includes(x));          // việc v đã xong ở MỌI tháng của kỳ
function tdViecCon(s) { if (!TD.cot.size) TD.cot.add('tai_hd'); return new Set([...TD.cot].filter(v => !tdViecXong(s, v))); }
function tdTrangThaiNhom(ds) {
  const co = ds.filter(s => !s.khong_cham && !s.an && tdViecCon(s).size);      // chỉ tính công ty còn việc; công ty ẩn (không phát sinh) không tích theo nhóm
  const n = co.filter(s => TD.chon[s.so] && TD.chon[s.so].size).length;
  return n === 0 ? 0 : n === co.length ? 2 : 1;
}
function tdChonSo(s, bat) {
  if (s.khong_cham) return;
  if (!bat) { delete TD.chon[s.so]; return; }
  const con = tdViecCon(s);
  if (con.size) TD.chon[s.so] = con; else delete TD.chon[s.so];
}
// lưới vừa nạp lại: ô nào đã xong thì tự bỏ tích (đợt trước vừa làm xong, hoặc đổi kỳ)
function tdBoTichXong() {
  tdDsSo().forEach(s => { const sel = TD.chon[s.so]; if (!sel) return; [...sel].forEach(v => { if (tdViecXong(s, v)) sel.delete(v); }); if (!sel.size) delete TD.chon[s.so]; });
}
function tdO(s, v, cls, nhan, chon, ky_) {
  const can = TD_CAN.includes(cls), du = cls === 'DU_HD';   // «Đủ HĐ»: màu như Xong, bấm vào xem ghi chú (việc đối chiếu còn lại)
  return `<span class="td-o ${du ? 'XONG' : cls} ${chon ? 'chon' : ''}" data-td-o="${esc(s.so)}|${v}" title="${du ? 'Đủ hoá đơn so với Huvisoft – bấm để xem ghi chú' : esc(TD_TEN[cls] || cls)}${chon ? ' – đã chọn' : ''}">${chon ? '✓ ' : ''}${esc(nhan)}${can ? `<button type="button" class="xl btn-link" style="min-height:0;padding:0 2px" data-td-xl="${esc(s.so)}|${v}|${ky_}" title="Mở yêu cầu để xử lý">!</button>` : du ? `<button type="button" class="btn-link" style="min-height:0;padding:0 2px;color:inherit;opacity:.7" data-td-xl="${esc(s.so)}|${v}|${ky_}" title="Xem ghi chú">ⓘ</button>` : ''}</span>`;
}
function tdVe() {
  const c = TD.cay, [tu, den] = tdKy();
  const chip = (k, t) => `<button class="chip" aria-pressed="${TD.preset === k}" data-td-ky="${k}">${t}</button>`;
  const kyBar = `<div class="td-ky">${ic('calendar')}${chip('ngay', 'Ngày')}${TD.preset === 'ngay' ? `<input type="date" id="tdNgay" value="${esc(TD.ngay || (n => n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0') + '-' + String(n.getDate()).padStart(2, '0'))(new Date()))}" style="min-height:34px;border:1px solid var(--line);border-radius:8px;padding:3px 6px">` : ''}${chip('thang_nay', 'Tháng này')}${chip('thang_truoc', 'Tháng trước')}${chip('quy_nay', 'Quý này')}${chip('quy_truoc', 'Quý trước')}${chip('nam_nay', 'Năm nay')}${chip('tuy_chon', 'Tuỳ chọn')}
    ${TD.preset === 'tuy_chon' ? `<select id="tdTu">${kyOptions(tu)}</select> → <select id="tdDen">${kyOptions(den)}</select>` : ''}
    <span class="subtle" style="margin-left:auto">Kỳ: <b>${ky(tu)}${den !== tu ? ' → ' + ky(den) : ''}</b>${TD.preset === 'ngay' ? ' (bot chạy theo tháng chứa ngày đã chọn)' : ''}</span></div>`;
  if (!c) return `<div class="page-head"><div><h1>Tạo đợt công việc</h1></div></div>${kyBar}<p class="empty">Đang tải danh sách kế toán, công ty…</p>`;
  const tatCa = tdDsSo();
  const cay = [`<div class="td-nut ${TD.nut === '*' ? 'sel' : ''}" data-td-nut="*"><span class="tick" data-td-tick="*">${tdTick(tdTrangThaiNhom(tatCa))}</span>Tất cả kế toán<span class="dem">${so(tatCa.length)}</span></div>`];
  c.nhan_vien.forEach(n => {
    const hien = n.so.filter(tdHien), an = n.so.length - n.so.filter(s => !s.an).length;
    const can = hien.reduce((a, s) => a + (s.ngung || s.an ? 0 : Object.values(s.o).flat().filter(x => TD_CAN.includes(x)).length), 0);
    cay.push(`<div class="td-nut ${TD.nut === 'nv:' + n.dn ? 'sel' : ''}" data-td-nut="nv:${esc(n.dn)}" style="padding-left:14px"><span class="mo" data-td-mo="${esc(n.dn)}">${TD.mo[n.dn] ? '▾' : '▸'}</span><span class="tick" data-td-tick="nv:${esc(n.dn)}">${tdTick(tdTrangThaiNhom(hien))}</span>${esc(n.ten)}<span class="dem">${so(n.so.length - an)}${an ? ` <span class="subtle" title="Công ty không phát sinh / tạm ngừng đang ẩn – bật chip «Đang ẩn» để xem">+${so(an)} ẩn</span>` : ''}${can ? ` · <span class="canh">${so(can)} cần</span>` : ''}</span></div>`);
    if (TD.mo[n.dn]) hien.forEach(s => cay.push(`<div class="td-nut ${TD.nut === 'so:' + s.so ? 'sel' : ''} ${s.khong_cham || s.an ? 'kc' : ''}" data-td-nut="so:${esc(s.so)}" style="padding-left:40px" title="${esc(s.ten || s.so)}${s.mst ? ' – MST ' + esc(s.mst) : ''}${s.an ? ' – đang ẩn: ' + esc(s.an_noi || TD_AN_TEN[s.an] || '') : s.ngung ? ' – ' + esc(s.ngung.ten_loai || 'ngừng') + ', máy không kiểm' : s.khong_cham ? ' – sổ không chạm' : ''}"><span class="tick" data-td-tick="so:${esc(s.so)}">${s.khong_cham ? '⊘' : !tdViecCon(s).size && !(TD.chon[s.so] && TD.chon[s.so].size) ? '<span style="color:#3D8150" title="Đã xong việc đang chọn của kỳ – không tích vào đợt">✔</span>' : tdTick(TD.chon[s.so] && TD.chon[s.so].size ? 2 : 0)}</span>${esc(s.so)}${s.ngung && !s.an ? ' <small class="subtle">(' + esc(s.ngung.ten_loai || 'ngừng') + ')</small>' : ''}${tdNhanAn(s)}</div>`));
  });
  const hang = tdHang(), viec = c.viec, mot = TD.nut.startsWith('so:') && hang.length === 1;
  let bang;
  if (mot) {
    const s = hang[0], sel = TD.chon[s.so] || new Set();
    // 30/11/2026 chủ DN: khách giải thể – nút đánh dấu để máy không kiểm data nữa
    const ng = s.ngung, nutNg = c.duoc_danh_dau
      ? (ng ? `<button class="btn small" data-td-ngung="${esc(s.so)}|0">Bỏ đánh dấu – kiểm lại</button>` : `<button class="btn small" data-td-ngung="${esc(s.so)}|1">${ic('alert')} Đánh dấu giải thể / ngừng</button>`) : '';
    const bangNg = ng ? `<p class="note-box warn">${ic('alert')} Công ty đã đánh dấu <b>${esc(ng.ten_loai || 'ngừng')}</b>${ng.tu_ky ? ' từ ' + esc(ky(ng.tu_ky)) : ''} – máy KHÔNG chạy đợt, không quét, không báo cần người cho mọi sổ của công ty này. Lý do: ${esc(ng.ly_do || '')} · ${esc(ng.nguoi || '')} ${esc(String(ng.luc || '').replace('T', ' '))} ${nutNg}</p>`
      : (nutNg ? `<p class="subtle" style="margin:4px 0 8px">Khách đã giải thể / ngừng dịch vụ? ${nutNg}</p>` : '');
    const kAn = c.thang.filter((k, i) => ['MAY_KPS', 'KPS', 'TAM_NGUNG'].includes((s.an_thang || [])[i])).map(ky).join(', ');
    const bangAn = s.an === 'MAY_KPS' ? `<p class="note-box">${ic('alert')} <b>Máy thấy không phát sinh</b> (${esc(s.an_noi || '')}) – công ty đang ẩn khỏi danh sách, đêm máy chỉ kiểm hoá đơn; có hoá đơn / chứng từ / tệp khách là tự hiện lại.
        <button class="btn small" data-td-kps="${esc(s.so)}">Xác nhận không phát sinh</button> <button class="btn small" data-td-hienlai="${esc(s.so)}">Không phải – hiện lại</button></p>`
      : s.an === 'KPS' ? `<p class="note-box">${ic('alert')} <b>Đã xác nhận không phát sinh</b> ${esc(kAn)} – công ty đang ẩn. Huỷ xác nhận ở Văn phòng AI › bàn kế toán › «Xác nhận…».</p>`
      : s.an === 'TAM_NGUNG' ? `<p class="note-box">${ic('alert')} <b>Tạm ngừng kinh doanh</b>, chưa thấy phát sinh lại – công ty đang ẩn, đêm máy chỉ kiểm hoá đơn.</p>`
      : s.phat_sinh_lai ? `<p class="note-box warn">${ic('alert')} Công ty đánh dấu <b>tạm ngừng</b> nhưng kỳ này <b>có phát sinh</b> (hoá đơn / chứng từ / tệp khách) – máy làm lại như thường. Nếu đã hoạt động lại, bỏ đánh dấu tạm ngừng.</p>`
      : s.goi_y ? `<p class="note-box">${ic('alert')} Sổ không chứng từ, không hoá đơn 2 tháng liền nhưng máy chưa kiểm được hoá đơn (Huvisoft chưa đồng bộ / chưa có tài khoản). Nếu đúng là không phát sinh: <button class="btn small" data-td-kps="${esc(s.so)}">Xác nhận không phát sinh</button></p>` : '';
    bang = bangNg + bangAn + `<table><thead><tr><th class="l">${esc(s.so)}${s.mst ? ' · MST ' + esc(s.mst) : ''}</th>${c.thang.map(k => `<th>${ky(k)}</th>`).join('')}</tr></thead><tbody>
      ${viec.map(([v, t]) => `<tr><td class="l"><label style="cursor:pointer"><input type="checkbox" data-td-mot="${esc(s.so)}|${v}" ${sel.has(v) ? 'checked' : ''} ${s.khong_cham ? 'disabled' : ''}> ${esc(t)}</label></td>${c.thang.map((k, i) => `<td>${tdO(s, v, s.o[v][i], TD_TEN[s.o[v][i]] || s.o[v][i], false, k)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  } else {
    const dauCot = v => { const co = hang.filter(s => !s.khong_cham && !tdViecXong(s, v)); const n = co.filter(s => TD.chon[s.so] && TD.chon[s.so].has(v)).length; return n && n === co.length ? '☑' : n ? '◩' : '☐'; };
    bang = `<table><thead><tr><th class="l">Công ty / sổ (${so(hang.length)})</th>${viec.map(([v, t]) => `<th title="${esc(t)} – bấm để chọn / bỏ cho mọi công ty đang hiện"><button type="button" class="btn-link" style="min-height:0;padding:0" data-td-cot="${v}">${dauCot(v)} ${esc(TD_NGAN[v] || t)}</button></th>`).join('')}</tr></thead><tbody>
      ${hang.slice(0, 400).map(s => { const sel = TD.chon[s.so]; return `<tr><td class="l" title="${esc(s.ten || s.so)}${s.mst ? ' – MST ' + esc(s.mst) : ''}"><span data-td-tick="so:${esc(s.so)}" style="cursor:pointer" ${!s.khong_cham && !tdViecCon(s).size ? 'title="Đã xong việc đang chọn của kỳ – không tích vào đợt"' : ''}>${s.khong_cham ? '⊘' : !tdViecCon(s).size && !(sel && sel.size) ? '<span style="color:#3D8150">✔</span>' : tdTick(sel && sel.size ? 2 : 0)}</span> <b>${esc(s.so)}</b>${tdNhanAn(s)}${s.ten ? `<br><small class="subtle">${esc(s.ten.slice(0, 38))}</small>` : ''}</td>
        ${viec.map(([v]) => { const a = s.o[v], w = tdXau(a), i = a.indexOf(w); return `<td>${tdO(s, v, w, (TD_TEN[w] || w) + (a.length > 1 ? ' ' + a.filter(x => TD_XONG.includes(x)).length + '/' + a.length : ''), sel && sel.has(v), c.thang[Math.max(0, i)])}</td>`; }).join('')}</tr>`; }).join('') || `<tr><td colspan="${viec.length + 1}" class="empty">Không có công ty khớp bộ lọc.</td></tr>`}
      </tbody></table>${hang.length > 400 ? '<p class="subtle">Hiện 400 công ty đầu – lọc thêm để xem hết.</p>' : ''}`;
  }
  const ds = tdDsSo(), m = c.thang.length; let o = 0, xong = 0, can = 0, soChon = 0; const nvChon = new Set();
  ds.forEach(s => { const sel = TD.chon[s.so]; if (!sel || !sel.size) return; soChon++; nvChon.add(s.dn); sel.forEach(v => { o += m; (s.o[v] || []).forEach(x => { if (TD_XONG.includes(x)) xong++; else if (TD_CAN.includes(x)) can++; }); }); });
  const loc = (k, t) => `<button class="chip" aria-pressed="${TD.loc === k}" data-td-loc="${k}">${t}</button>`;
  return `<div class="page-head"><div><h1>Tạo đợt công việc</h1><p>Chọn kỳ → tích kế toán / công ty ở cây bên trái → tích việc ở bảng (mỗi công ty một bộ việc riêng được) → Chỉ xem / Chạy thật.</p></div>
      <div class="head-actions"><button class="btn" id="tdLamMoi">${ic('refresh')} Làm mới</button></div></div>
    ${kyBar}
    <div class="td-loc"><input id="tdTim" value="${esc(TD.tim)}" placeholder="Tìm công ty, MST, sổ…"><span class="td-ky" style="margin:0">${loc('', 'Tất cả')}${loc('CAN', 'Cần người / lỗi')}${loc('CHUA_LAM', 'Chưa làm')}${loc('XONG', 'Xong')}${tdAnHet() ? `<button class="chip" aria-pressed="${TD.hienAn}" data-td-hienan="1" title="Công ty không phát sinh / tạm ngừng / đã xác nhận KPS – mặc định không hiện, không tích theo nhóm">Đang ẩn (${so(tdAnHet())})</button>` : ''}</span>
      ${c.co_ten ? '' : '<span class="subtle">Đang đọc tên công ty trên máy chủ…</span>'}${c.an_dang_doc ? '<span class="subtle">Đang đọc tình trạng phát sinh trên máy chủ…</span>' : ''}</div>
    <div class="td-wrap"><div class="td-cay">${cay.join('')}</div><div class="td-bang">${bang}</div></div>
    <div class="td-chan"><span>Đã chọn: <b>${so(nvChon.size)} kế toán · ${so(soChon)} sổ · ${so(o)} ô</b> <span class="subtle">(${so(can)} ô đang cần người${xong ? ` · ${so(xong)} ô đã xong sẽ bỏ qua` : ''} · công ty đã xong không tích vào đợt)</span></span>
      <span class="actions"><button class="btn small" id="tdBoChon">Bỏ chọn</button><label class="subtle">Vòng <select id="tdVong">${[1, 2, 3, 4, 5].map(n => `<option ${n == TD.vong ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <button class="btn" id="tdXem">${ic('eye')} Chỉ xem</button><button class="btn gold" id="tdThat" ${coQuyen('dot.chay_that') ? '' : 'disabled title="Vai trò chỉ được chạy chỉ xem"'}>${ic('play')} Chạy thật</button></span></div>`;
}
function tdHopNgung(so_, bat) {
  const x = tdDsSo().find(z => z.so === so_) || {}, goc = so_.replace(/_20\d\d$/, ''), loai = (TD.cay && TD.cay.loai_ngung) || {GIAI_THE:'Giải thể'};
  const gui = async body => { try { await api('/api/v2/cong_ty/ngung', body); close(); toast(bat ? 'Đã đánh dấu – máy thôi kiểm công ty ' + goc : 'Đã bỏ đánh dấu – máy kiểm lại ' + goc); TD.chon && delete TD.chon[so_]; await tdLai(true); } catch (er) { const k = $('#ngKq'); if (k) { k.hidden = false; k.textContent = er.message; } else toast(er.message); } };
  if (!bat) {
    modal('Bỏ đánh dấu ' + goc, `<p>Máy sẽ <b>kiểm lại</b> mọi sổ của công ty <b>${esc(x.ten || goc)}</b>: đưa vào đợt, quét sổ, báo việc cần người.</p><p id="ngKq" class="note-box warn" hidden></p>
      <div class="actions"><button class="btn" id="ngHuy">Thôi</button><button class="btn gold" id="ngOk">Bỏ đánh dấu</button></div>`);
    $('#ngHuy').onclick = close; $('#ngOk').onclick = () => gui({so:so_, ngung:0}); return;
  }
  modal('Đánh dấu công ty ngừng theo dõi', `<p><b>${esc(x.ten || goc)}</b>${x.mst ? ' · MST ' + esc(x.mst) : ''} – áp cho <b>mọi sổ ${esc(goc)}_năm</b>.</p>
    <p class="subtle">Máy sẽ không chạy đợt, không quét kiểm tra, không báo cần người cho công ty này. Sổ <b>không bị xoá hay sửa</b>; bỏ đánh dấu là kiểm lại như cũ.</p>
    <label>Tình trạng <select id="ngLoai">${Object.entries(loai).map(([k, t]) => `<option value="${k}">${esc(t)}</option>`).join('')}</select></label>
    <label style="display:block;margin-top:6px">Từ kỳ (không bắt buộc) <input type="month" id="ngKy" style="min-height:34px"></label>
    <label style="display:block;margin-top:6px">Lý do / căn cứ (bắt buộc)<br><input id="ngLy" style="width:100%;min-height:34px" maxlength="300" placeholder="VD: QĐ giải thể số…, MST đóng ngày…"></label>
    <p id="ngKq" class="note-box warn" hidden></p>
    <div class="actions" style="margin-top:8px"><button class="btn" id="ngHuy">Thôi</button><button class="btn gold" id="ngOk">Đánh dấu</button></div>`);
  $('#ngHuy').onclick = close;
  $('#ngOk').onclick = () => gui({so:so_, ngung:1, loai:$('#ngLoai').value, tu_ky:$('#ngKy').value, ly_do:$('#ngLy').value});
}
// 05/12/2026: xác nhận «Không phát sinh» cả tháng ngay trên màn Tạo đợt (ghi HDDT_CV_XacNhan của sổ, dùng chung nút bàn kế toán)
function tdHopKps(so_) {
  const x = tdDsSo(true).find(z => z.so === so_) || {}, c = TD.cay;
  const ks = c.thang.filter((k, i) => !['KPS', 'NGUNG'].includes((x.an_thang || [])[i]));
  modal('Xác nhận không phát sinh · ' + so_, `<p><b>${esc(x.ten || so_)}</b>${x.mst ? ' · MST ' + esc(x.mst) : ''}</p>
    <p class="subtle">Ghi «Không phát sinh cả tháng» vào bảng xác nhận chung của sổ: XII, ERP, BOT TỔNG, báo cáo công việc cùng bỏ tháng này; huỷ được ở Văn phòng AI › bàn kế toán.</p>
    <div id="tkThang" style="display:flex;flex-wrap:wrap;gap:4px 12px;margin:6px 0">${ks.map(k => `<label><input type="checkbox" value="${+k.slice(5)}" checked> ${esc(ky(k))}</label>`).join('') || '<span class="subtle">Kỳ này đã xác nhận hết.</span>'}</div>
    <label class="field">Lý do / căn cứ <input id="tkLy" maxlength="500" placeholder="Bắt buộc – ví dụ: khách báo không hoạt động, 0 hoá đơn, 0 sổ phụ"></label>
    <div class="actions"><button class="btn" id="tkHuy">Thôi</button><button class="btn gold" id="tkOk" ${ks.length ? '' : 'disabled'}>Ghi xác nhận</button></div>`);
  $('#tkHuy').onclick = close;
  $('#tkOk').onclick = async ev => {
    const thang = [...$$('#tkThang input:checked')].map(i => +i.value), ly_do = $('#tkLy').value.trim();
    if (!thang.length) { toast('Chọn ít nhất một tháng.'); return; }
    if (ly_do.length < 3) { toast('Ghi lý do / căn cứ trước khi xác nhận.'); $('#tkLy').focus(); return; }
    ev.currentTarget.disabled = true;
    try { const r = await api('/api/v2/van_phong/kps', {so:so_, thang, ly_do}); toast(r.noi); close(); await tdLai(true); }
    catch (er) { toast(er.message); ev.currentTarget.disabled = false; }
  };
}
async function tdNap(ep) {
  const [tu, den] = tdKy(), k = tu + '|' + den;
  if (!ep && TD.cay && TD.khoa === k) return;
  try { TD.cay = await api('/api/v2/cay?' + new URLSearchParams({tu_ky:tu, den_ky:den})); TD.khoa = k; tdBoTichXong(); } catch (e) { toast(e.message); }
  // 05/12/2026: lần đầu máy chủ chưa đọc xong tình trạng phát sinh -> 15 giây sau nạp lại một lần
  if (TD.cay && TD.cay.an_dang_doc && !TD.choAn) { TD.choAn = true; setTimeout(() => { TD.choAn = false; if (ROUTE.man === 'tao_dot') tdLai(true); }, 15000); }
}
// 01/12/2026: lưới giữ số CŨ sau khi đợt chạy xong (ô đã Xong vẫn hiện «Cần người») vì chỉ nạp lại khi đổi kỳ.
// Nay: mỗi lần vào màn / đóng hộp ô đều nạp lại; đợt đang chạy thì 20 giây nạp một lần (khoiDong); giữ vị trí cuộn khi vẽ lại.
async function scrTaoDot() { await tdNap(true); setTimeout(tdGan, 0); return tdVe(); }
async function tdLai(ep) {
  if (ep !== undefined) await tdNap(ep);
  const cuon = ['.td-bang', '.td-cay'].map(q => { const e = $(q); return e ? e.scrollTop : 0; });
  $('#screen').innerHTML = tdVe();
  ['.td-bang', '.td-cay'].forEach((q, i) => { const e = $(q); if (e) e.scrollTop = cuon[i]; });
  tdGan();
}
function tdGan() {
  const sc = $('#screen'); if (!sc || ROUTE.man !== 'tao_dot') return;
  sc.onclick = async e => {
    if (ROUTE.man !== 'tao_dot') return;
    const t = e.target;
    const k = t.closest('[data-td-ky]'); if (k) { TD.preset = k.dataset.tdKy; return tdLai(false); }
    const lo = t.closest('[data-td-loc]'); if (lo) { TD.loc = lo.dataset.tdLoc; return tdLai(); }
    if (t.closest('[data-td-hienan]')) { TD.hienAn = !TD.hienAn; return tdLai(); }
    const hl = t.closest('[data-td-hienlai]');
    if (hl) {
      e.stopPropagation(); const s_ = hl.dataset.tdHienlai, x = tdDsSo(true).find(z => z.so === s_); if (!x) return;
      const ks = TD.cay.thang.filter((k, i) => (x.an_thang || [])[i] === 'MAY_KPS');
      try { let r; for (const k of ks) r = await api('/api/v2/cong_ty/hien_lai', {so:s_, ky:k, bat:1}); toast(r ? r.noi : 'Không có tháng nào để hiện lại'); await tdLai(true); } catch (er) { toast(er.message); }
      return;
    }
    const kb = t.closest('[data-td-kps]');
    if (kb) { e.stopPropagation(); return tdHopKps(kb.dataset.tdKps); }
    const ngb = t.closest('[data-td-ngung]'); if (ngb) { e.stopPropagation(); const [s, b] = ngb.dataset.tdNgung.split('|'); return tdHopNgung(s, b === '1'); }
    const xl = t.closest('[data-td-xl]'); if (xl) { e.stopPropagation(); const [s, v, k_] = xl.dataset.tdXl.split('|'); try { CN_DOT = null; moO(await api('/api/v2/o/chi_tiet?' + new URLSearchParams({so:s, ma_viec:v, ky:k_}))); } catch (er) { toast(er.message); } return; }
    const mo = t.closest('[data-td-mo]'); if (mo) { TD.mo[mo.dataset.tdMo] = !TD.mo[mo.dataset.tdMo]; return tdLai(); }
    const tk = t.closest('[data-td-tick]');
    if (tk) {
      const id = tk.dataset.tdTick, ds = id === '*' ? tdDsSo() : id.startsWith('nv:') ? tdDsSo().filter(s => s.dn === id.slice(3)) : tdDsSo().filter(s => s.so === id.slice(3));
      const bat = tdTrangThaiNhom(ds) !== 2; ds.forEach(s => { if (!s.an || id.startsWith('so:') || !bat) tdChonSo(s, bat); });   // tích nhóm không kéo công ty ẩn
      if (bat) {
        const co = ds.filter(s => !s.khong_cham && (!s.an || id.startsWith('so:'))), duoc = co.filter(s => TD.chon[s.so] && TD.chon[s.so].size).length, ten = [...TD.cot].map(v => TD_NGAN[v] || v).join(', ');
        if (!duoc) toast(`«${ten}» kỳ này đã xong ở ${co.length > 1 ? 'mọi công ty này' : 'công ty này'} – không có gì để chạy lại.`);
        else if (duoc < co.length) toast(`Đã tích ${duoc} công ty còn việc; ${co.length - duoc} công ty đã xong «${ten}» không tích.`);
      }
      return tdLai();
    }
    const nut = t.closest('[data-td-nut]'); if (nut) { TD.nut = nut.dataset.tdNut; if (TD.nut.startsWith('nv:')) TD.mo[TD.nut.slice(3)] = true; return tdLai(); }
    const cot = t.closest('[data-td-cot]');
    if (cot) {
      const v = cot.dataset.tdCot, hang = tdHang().filter(s => !s.khong_cham && !s.an && !tdViecXong(s, v));   // chỉ công ty chưa xong việc này, không kéo công ty ẩn
      if (!hang.length) { toast(`«${TD_NGAN[v] || v}» kỳ này đã xong ở mọi công ty đang hiện – không có gì để chạy lại.`); return; }
      const het = hang.every(s => TD.chon[s.so] && TD.chon[s.so].has(v));
      hang.forEach(s => { if (het) { TD.chon[s.so] && TD.chon[s.so].delete(v); if (TD.chon[s.so] && !TD.chon[s.so].size) delete TD.chon[s.so]; } else (TD.chon[s.so] = TD.chon[s.so] || new Set()).add(v); });
      if (het) TD.cot.delete(v); else TD.cot.add(v);
      return tdLai();
    }
    const o = t.closest('[data-td-o]');
    if (o) {
      // 01/12/2026 chủ DN «cần người click vô ... hiển thị chi tiết»: bấm vào ô Cần người / Lỗi = mở chi tiết (trước chỉ nút «!» nhỏ);
      // muốn chọn ô đó vào đợt thì tích ở đầu dòng / đầu cột hoặc tích việc khi mở một công ty.
      const xlb = o.querySelector('[data-td-xl]');
      if (xlb) { const [s_, v_, k_] = xlb.dataset.tdXl.split('|'); try { CN_DOT = null; moO(await api('/api/v2/o/chi_tiet?' + new URLSearchParams({so:s_, ma_viec:v_, ky:k_}))); } catch (er) { toast(er.message); } return; }
      const [s, v] = o.dataset.tdO.split('|'), x = tdDsSo().find(z => z.so === s);
      if (!x || x.khong_cham) { toast('Sổ nằm trong danh sách không chạm.'); return; }
      if (tdViecXong(x, v) && !(TD.chon[s] && TD.chon[s].has(v))) { toast(`«${TD_NGAN[v] || v}» của ${s} kỳ này đã xong – máy không chạy lại ô đã xong.`); return; }
      const sel = TD.chon[s] = TD.chon[s] || new Set(); if (sel.has(v)) sel.delete(v); else sel.add(v); if (!sel.size) delete TD.chon[s];
      return tdLai();
    }
  };
  sc.onchange = e => {
    if (ROUTE.man !== 'tao_dot') return;
    const t = e.target;
    if (t.id === 'tdNgay') { TD.ngay = t.value; tdLai(false); }
    if (t.id === 'tdTu' || t.id === 'tdDen') { TD.tu = $('#tdTu').value; TD.den = $('#tdDen').value; if (TD.tu > TD.den) TD.den = TD.tu; tdLai(false); }
    if (t.id === 'tdVong') TD.vong = t.value;
    if (t.dataset.tdMot) {
      const [s, v] = t.dataset.tdMot.split('|'), x = tdDsSo().find(z => z.so === s);
      if (t.checked && x && tdViecXong(x, v)) { t.checked = false; toast(`«${TD_NGAN[v] || v}» của ${s} kỳ này đã xong – máy không chạy lại ô đã xong.`); return; }
      const sel = TD.chon[s] = TD.chon[s] || new Set(); if (t.checked) sel.add(v); else sel.delete(v); if (!sel.size) delete TD.chon[s]; tdLai();
    }
  };
  const tim = $('#tdTim'); if (tim) tim.oninput = () => { TD.tim = tim.value; clearTimeout(tdGan.h); tdGan.h = setTimeout(() => { const p = tim.selectionStart; tdLai().then(() => { const x = $('#tdTim'); x.focus(); x.setSelectionRange(p, p); }); }, 300); };
  if ($('#tdLamMoi')) $('#tdLamMoi').onclick = () => tdLai(true);
  if ($('#tdBoChon')) $('#tdBoChon').onclick = () => { TD.chon = {}; tdLai(); };
  const chay = async chiXem => {
    const [tu, den] = tdKy(), chon_o = {};
    Object.entries(TD.chon).forEach(([s, sel]) => { if (sel.size) chon_o[s] = [...sel]; });
    const n = Object.keys(chon_o).length;
    if (!n) { toast('Chưa chọn công ty / việc nào.'); return; }
    if (!chiXem && !confirm(`CHẠY THẬT ${n} sổ, kỳ ${ky(tu)}${den !== tu ? ' → ' + ky(den) : ''}: ghi sổ thật qua Host UNESCO XII (sao lưu trước lần ghi đầu mỗi ngày). Tiếp tục?`)) return;
    try { const r = await api('/api/dot', {chon_o, tu_ky:tu, den_ky:den, chi_xem:chiXem ? '1' : '0', vong:TD.vong}); toast(r.noi); if (r.ok) { await taiChung(); go('hang_doi'); } } catch (e) { toast(e.message); }
  };
  if ($('#tdXem')) $('#tdXem').onclick = () => mot($('#tdXem'), () => chay(true));
  if ($('#tdThat')) $('#tdThat').onclick = () => mot($('#tdThat'), () => chay(false));
}

/* Tạo đợt: Phạm vi → Nghiệp vụ → Xác nhận (gọi đúng /api/dot cũ) */
function kyOptions(chon) { const y = new Date().getFullYear(); let h = ''; for (let n = y - 1; n <= y + 1; n++) for (let m = 1; m <= 12; m++) { const v = n + '-' + String(m).padStart(2, '0'); h += `<option value="${v}" ${v === chon ? 'selected' : ''}>Tháng ${m}/${n}</option>`; } return h; }
function wizard(mac_dinh) {
  const d0 = new Date(); d0.setDate(15); d0.setMonth(d0.getMonth() - 1);
  const kyTruoc = d0.getFullYear() + '-' + String(d0.getMonth() + 1).padStart(2, '0');
  const W = Object.assign({buoc:1, nhan_vien:'', so:'', tu_ky:kyTruoc, den_ky:kyTruoc, vong:3, viec:[], chi_xem:true}, mac_dinh || {});
  if (!coQuyen('dot.chay_that')) W.chi_xem = true;
  const nvs = (TT && TT.nhan_vien) || [];
  const ve_ = async () => {
    const st = ['Phạm vi','Nghiệp vụ','Xác nhận'].map((t, i) => `<span class="${W.buoc === i + 1 ? 'on' : W.buoc > i + 1 ? 'da' : ''}">${i + 1}. ${t}</span>`).join('');
    let body = '';
    if (W.buoc === 1) body = `<div class="form-grid">
        <label class="field" style="grid-column:1/-1">Kế toán <select id="wNv"><option value="">Tất cả kế toán (lần lượt từng người)</option>${nvs.map(x => `<option value="${esc(x.dn)}" ${x.dn === W.nhan_vien ? 'selected' : ''}>${esc(x.ten)} (${esc(x.dn)}) – ${x.so_luong} sổ</option>`).join('')}</select></label>
        <label class="field" style="grid-column:1/-1">Công ty / sổ <input id="wSo" value="${esc(W.so)}" placeholder="Để trống = mọi sổ của kế toán; nhiều sổ cách nhau dấu phẩy"></label>
        <label class="field">Từ kỳ <select id="wTu">${kyOptions(W.tu_ky)}</select></label>
        <label class="field">Đến kỳ <select id="wDen">${kyOptions(W.den_ky)}</select></label>
        <label class="field">Số vòng <select id="wVong">${[1,2,3,4,5].map(n => `<option ${n == W.vong ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>`;
    if (W.buoc === 2) body = `<div class="actions" style="justify-content:flex-start;margin:0 0 10px"><button type="button" class="btn small" id="wChuoi">Cả chuỗi tháng (1–10)</button><button type="button" class="btn small" id="wBo">Bỏ chọn</button></div>
        <div class="vlist">${Object.entries(VIEC).map(([k, v], i) => `<label><input type="checkbox" value="${k}" ${W.viec.includes(k) ? 'checked' : ''}><span class="n">${i + 1}</span>${esc(v)}</label>`).join('')}</div>
        <p class="subtle" style="margin-top:8px">Bot luôn chạy theo đúng thứ tự 1 → 11 dù chọn theo thứ tự nào.</p>`;
    if (W.buoc === 3) {
      let p = null; try { p = await api('/api/v2/xem_truoc?' + new URLSearchParams({nhan_vien:W.nhan_vien, so:W.so, viec:W.viec.join(','), tu_ky:W.tu_ky, den_ky:W.den_ky})); } catch (e) { p = {so_vao:[], so_loai:[], o_toi_da:0, ghi_chu:e.message}; }
      body = `<div class="kpis"><div><small>Sổ đưa vào</small><b>${so(p.so_vao.length)}</b></div><div><small>Sổ loại</small><b>${so(p.so_loai.length)}</b></div><div><small>Nghiệp vụ × tháng</small><b>${W.viec.length} × ${p.so_thang || 1}</b></div><div><small>Ô việc tối đa</small><b>${so(p.o_toi_da)}</b></div></div>
        <p class="subtle">${esc(p.ghi_chu || '')}</p>
        <p style="margin:8px 0"><b>Nghiệp vụ:</b> ${W.viec.map(k => esc(VIEC[k])).join(' → ')}</p>
        ${p.so_loai.length ? `<div class="table-wrap" style="max-height:150px;margin-bottom:10px"><table class="data-table"><thead><tr><th>Sổ loại</th><th>Lý do</th></tr></thead><tbody>${p.so_loai.map(x => `<tr><td class="mono">${esc(x.so)}</td><td>${esc(x.ly_do)}</td></tr>`).join('')}</tbody></table></div>` : ''}
        <details><summary class="btn-link">Danh sách ${so(p.so_vao.length)} sổ đưa vào</summary><p class="subtle mono" style="font-size:12px">${p.so_vao.map(x => esc(x.so)).join(', ')}</p></details>
        <div class="mode" style="margin-top:12px"><label><input type="radio" name="wMode" value="1" ${W.chi_xem ? 'checked' : ''}><b>CHỈ XEM (chạy thử)</b><small>Lập kế hoạch, không ghi sổ. Kết thúc ghi «Đã lập kế hoạch», 0 bút toán.</small></label>
        <label class="that"><input type="radio" name="wMode" value="0" ${W.chi_xem ? '' : 'checked'} ${coQuyen('dot.chay_that') ? '' : 'disabled'}><b>CHẠY THẬT</b><small>${coQuyen('dot.chay_that') ? 'Ghi sổ thật qua Host ghi UNESCO XII (sao lưu trước lần ghi đầu mỗi ngày).' : 'Vai trò của bạn chỉ được chạy thử.'}</small></label></div>`;
    }
    modal('Tạo đợt công việc', `<div class="steps">${st}</div>${body}<div class="actions">${W.buoc > 1 ? '<button class="btn" id="wLui">Quay lại</button>' : '<button class="btn" id="wHuy">Hủy</button>'}${W.buoc < 3 ? '<button class="btn primary solid" id="wTiep">Tiếp</button>' : '<button class="btn gold" id="wChay">Bắt đầu đợt</button>'}</div>`);
    const luu = () => {
      if (W.buoc === 1) { W.nhan_vien = $('#wNv').value; W.so = $('#wSo').value.trim(); W.tu_ky = $('#wTu').value; W.den_ky = $('#wDen').value; W.vong = $('#wVong').value; }
      if (W.buoc === 2) W.viec = $$('.vlist input:checked').map(i => i.value);
      if (W.buoc === 3) W.chi_xem = ($('input[name=wMode]:checked') || {}).value !== '0';
    };
    if ($('#wHuy')) $('#wHuy').onclick = close;
    if ($('#wLui')) $('#wLui').onclick = () => { luu(); W.buoc--; ve_(); };
    if ($('#wChuoi')) $('#wChuoi').onclick = () => $$('.vlist input').forEach((i, n) => i.checked = n < 10);
    if ($('#wBo')) $('#wBo').onclick = () => $$('.vlist input').forEach(i => i.checked = false);
    if ($('#wTiep')) $('#wTiep').onclick = () => {
      luu();
      if (W.buoc === 1 && W.tu_ky > W.den_ky) { toast('Từ kỳ phải trước Đến kỳ.'); return; }
      if (W.buoc === 2 && !W.viec.length) { toast('Chọn ít nhất một nghiệp vụ.'); return; }
      W.buoc++; ve_();
    };
    if ($('#wChay')) $('#wChay').onclick = () => mot($('#wChay'), async () => {
      luu();
      if (!W.chi_xem && !confirm('CHẠY THẬT: bot sẽ ghi vào sổ thật trên máy chủ (' + W.viec.map(k => VIEC[k]).join(' → ') + '). Tiếp tục?')) return;
      try { const r = await api('/api/dot', {viec:W.viec.join(','), tu_ky:W.tu_ky, den_ky:W.den_ky, so:W.so, nhan_vien:W.nhan_vien, chi_xem:W.chi_xem ? '1' : '0', vong:String(W.vong)}); toast(r.noi); close(); setTimeout(async () => { await taiChung(); go('hang_doi'); ve(); }, 1500); }
      catch (e) { toast(e.message); }
    });
  };
  ve_();
}
document.addEventListener('click', e => { if (e.target.closest('#taoDot')) go('tao_dot'); });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-tq-cho]'); if (b && VP.d) { const o = VP.d.cho_nguoi[+b.dataset.tqCho]; if (o) { CN_DOT = null; moO(o); } } });   // 29/11: trang Tạo đợt kiểu Explorer (hộp 3 bước cũ vẫn dùng cho «Tiếp tục / thử lại»)

/* ---------------- Màn: Hồ sơ đối chiếu sổ phụ ---------------- */
function scrDuyet() {
  const q = ROUTE.q;
  let ds = HOSO;
  if (q.cong_ty) ds = ds.filter(h => h.cong_ty === q.cong_ty);
  if (q.ky) ds = ds.filter(h => h.ky === q.ky);
  if (q.trang_thai) ds = ds.filter(h => q.trang_thai === 'CHO_DUYET' ? ['CHO_DUYET','KIEM_TRA_LAI'].includes(h.trang_thai) : h.trang_thai === q.trang_thai);
  const congTy = [...new Map(HOSO.map(h => [h.cong_ty, h.ten_cong_ty])).entries()];
  const kys = [...new Set(HOSO.map(h => h.ky))];
  const chip = (k, ten) => `<button aria-pressed="${(q.trang_thai || '') === k}" data-go="duyet" data-q='${esc(JSON.stringify(Object.assign({}, q, {trang_thai:k, ma:''})))}'>${ten}</button>`;
  setTimeout(() => { if (q.ma) moHoSo(q.ma); }, 0);
  return `<div class="page-head"><div><h1>Đối chiếu sổ phụ</h1><p>Giao dịch ngân hàng BOT chưa tự khớp chắc chắn. Mở nguồn và đề xuất cạnh nhau, chọn hoá đơn, duyệt hoặc trả bổ sung. <span class="scope-pill">Dữ liệu UAT</span></p></div></div>
    ${CHO_KN ? `<div class="note-box warn">${ic('alert')} <b>Chờ kết nối</b>: ${esc(CHO_KN)}</div>` : ''}
    <section class="panel"><div class="toolbar-row">
      <label class="field">Công ty <select id="lCt"><option value="">Tất cả công ty được giao</option>${congTy.map(([k, v]) => `<option value="${esc(k)}" ${k === q.cong_ty ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></label>
      <label class="field">Kỳ <select id="lKy"><option value="">Tất cả kỳ</option>${kys.map(k => `<option value="${k}" ${k === q.ky ? 'selected' : ''}>${ky(k)}</option>`).join('')}</select></label>
      <div class="chips">${chip('', 'Tất cả')}${chip('CHO_DUYET', 'Chờ duyệt')}${chip('CAN_BO_SUNG', 'Cần bổ sung')}${chip('DA_DUYET', 'Đã đối chiếu')}</div></div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Hồ sơ</th><th>Công ty</th><th>Kỳ</th><th>Giao dịch</th><th>Nội dung</th><th class="money">Tiền vào</th><th>Đề xuất</th><th>Phụ trách</th><th>Trạng thái</th></tr></thead><tbody>
    ${ds.map(h => `<tr data-hs="${esc(h.ma)}" style="cursor:pointer"><td class="mono"><b>${esc(h.ma)}</b></td><td>${esc(h.ten_cong_ty)}</td><td>${ky(h.ky)}</td><td class="mono">${esc(h.so_ct)}<br><small class="subtle">${ngay(h.ngay)}</small></td><td>${esc(h.noi_dung)}</td><td class="money">${tien(h.tien_vao)}</td><td class="mono">HĐ ${esc(h.de_xuat_hd)}</td><td>${esc(h.phu_trach)}</td><td>${pill(h.trang_thai)}</td></tr>`).join('') || '<tr><td colspan="9" class="empty">Không có hồ sơ trong phạm vi.</td></tr>'}
    </tbody></table></div></section>`;
}
document.addEventListener('change', e => {
  if (e.target.id === 'lCt' || e.target.id === 'lKy') go('duyet', Object.assign({}, ROUTE.q, {cong_ty:$('#lCt').value, ky:$('#lKy').value, ma:''}));
});
document.addEventListener('click', e => { const r = e.target.closest('[data-hs]'); if (r) moHoSo(r.dataset.hs); });

async function moHoSo(ma) {
  let d; try { d = await api('/api/v2/ho_so_ct?ma=' + encodeURIComponent(ma)); } catch (e) { toast(e.message); return; }
  const g = d.giao_dich || {}, hds = d.hoa_don || [], pb = d.phan_bo || [];
  const chua = (g.tien_vao || 0) - (g.da_phan_bo || 0);
  const ktv = !coQuyen('ho_so.duyet');
  const chon = d.de_xuat_hd;
  const tinh = soHd => { const h = hds.find(x => x.so_hd === soHd); if (!h) return null; const con = h.phai_thu - h.da_thu; const pbo = d.trang_thai === 'DA_DUYET' ? 0 : Math.min(chua, con); return {h, con, pbo, sau:con - pbo, chua_sau:chua - pbo}; };
  const veTinh = soHd => { const t = tinh(soHd); $('#hsSum').innerHTML = t ? `<span>Tiền vào giao dịch</span><b class="money">${tien(g.tien_vao)}</b><span>Đã phân bổ trước</span><b class="money">${tien(g.da_phan_bo)}</b><span>Phải thu còn của HĐ ${esc(soHd)}</span><b class="money">${tien(t.con)}</b><span class="tot">Sẽ phân bổ khi duyệt</span><b class="tot money">${tien(t.pbo)}</b><span>Còn phải thu sau duyệt</span><b class="money">${tien(t.sau)}</b><span>Tiền chưa phân bổ còn lại</span><b class="money">${tien(t.chua_sau)}</b>` : '<span>Chọn hoá đơn để xem phân bổ.</span><b></b>'; };
  const tk = (d.doi_chieu_tk || []).map(t => `<tr><td class="mono">${esc(t.ngan_hang)} ${esc(t.so_tk)}</td><td>${esc(t.loai_tien)}</td><td class="money">${tien(t.du_dau)}</td><td class="money">${tien(t.tien_vao)}</td><td class="money">${tien(t.tien_ra)}</td><td class="money">${tien(t.du_cuoi_tinh)}</td><td class="money">${tien(t.du_cuoi)}</td><td>${t.khop ? pill('DA_DUYET').replace('Đã đối chiếu', 'Khớp') : '<span class="pill tred">Lệch</span>'}${t.dong_trung ? ` <span class="pill tred">${t.dong_trung} dòng nhập lại</span>` : ''}${t.dong_ngoai_ky ? ` <span class="pill tred">${t.dong_ngoai_ky} dòng ngày ngoài kỳ</span><br><small class="subtle">${(t.ngoai_ky || []).map(x => esc(x.so_ct) + ' ngày ' + esc(ngay(x.ngay)) + ' ' + tien(x.tien_vao || x.tien_ra)).join('; ')}</small>` : ''}</td></tr>`).join('');
  modal('Hồ sơ ' + d.ma + ' · ' + d.ten_cong_ty, `<div class="hero-meta" style="margin-bottom:10px">${pill(d.trang_thai)}<span>Kỳ ${ky(d.ky)}</span>·<span>Phụ trách: ${esc(d.phu_trach)}</span>·<span>Phiên bản ${d.phien_ban}</span>${d.chung_tu_gan ? `·<span>Chứng từ gắn: <b>${esc(d.chung_tu_gan)}</b></span>` : ''}</div>
    <div class="split">
      <section class="panel"><div class="panel-head"><div class="panel-title">${ic('bank')}<h3>Nguồn: giao dịch sổ phụ</h3></div></div>
        <dl class="kv"><dt>Giao dịch</dt><dd class="mono">${esc(g.so_ct)}</dd><dt>Ngày</dt><dd>${ngay(g.ngay)}</dd><dt>Tài khoản</dt><dd>${esc(g.ngan_hang)} ${esc(g.so_tk)} · ${esc(g.loai_tien)}</dd>
        <dt>Đối tượng</dt><dd>${esc(g.doi_tuong)}</dd><dt>Nội dung</dt><dd class="mono">${esc(g.noi_dung)}</dd><dt>Tiền vào</dt><dd class="money">${tien(g.tien_vao)}</dd>
        <dt>Tệp nguồn</dt><dd>${esc(g.tep)} · dòng ${esc(g.dong)}</dd><dt>TK đối ứng</dt><dd class="mono">${esc(g.tk_doi_ung)}</dd></dl></section>
      <section class="panel"><div class="panel-head"><div class="panel-title">${ic('invoice')}<h3>Đề xuất của BOT</h3></div><span class="pill tblue">Tin cậy ${esc(g.tin_cay)}%</span></div>
        <dl class="kv"><dt>Căn cứ</dt><dd>${esc(d.can_cu)}</dd><dt>Gợi ý</dt><dd>${esc(g.goi_y)}</dd></dl>
        <div class="subtle" style="padding:0 18px">Phương án khớp:</div>
        ${hds.map(h => `<label class="inv"><input type="radio" name="hsHd" value="${esc(h.so_hd)}" ${h.so_hd === chon ? 'checked' : ''} ${d.trang_thai === 'DA_DUYET' ? 'disabled' : ''}><span><b class="mono">HĐ ${esc(h.so_hd)}</b> · ${ngay(h.ngay)} · ${esc(h.khach)}<br><small class="subtle">Phải thu ${tien(h.phai_thu)} · đã thu ${tien(h.da_thu)} · ${h.khop_noi_dung ? '<b style="color:#136340">khớp nội dung</b>' : '<b style="color:#805a12">không có trong nội dung</b>'}</small></span></label>`).join('')}
        <div class="sum" id="hsSum"></div></section>
    </div>
    <section class="panel" style="margin-top:14px"><div class="panel-head"><div class="panel-title">${ic('check')}<h3>Kiểm tra tài khoản ${ky(d.ky)}: dư đầu + tiền vào − tiền ra = dư cuối</h3></div></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Tài khoản</th><th>Loại tiền</th><th class="money">Dư đầu</th><th class="money">Tiền vào</th><th class="money">Tiền ra</th><th class="money">Dư cuối tính</th><th class="money">Dư cuối sao kê</th><th>Kết quả</th></tr></thead><tbody>${tk}</tbody></table></div></section>
    ${pb.length ? `<section class="panel" style="margin-top:14px"><div class="panel-head"><h3>Đã phân bổ</h3></div><div class="table-wrap"><table class="data-table"><tbody>${pb.map(p => `<tr><td class="mono">HĐ ${esc(p.so_hd)}</td><td class="money">${tien(p.so_tien)}</td><td>${esc(p.nguoi)}</td><td>${luc(p.luc)}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
    <section class="panel" style="margin-top:14px"><div class="panel-head"><h3>Quyết định trước và lịch sử</h3><button class="btn-link" data-go="nhat_ky" data-q='${esc(JSON.stringify({ma:d.ma}))}'>Mở nhật ký ${ic('chevron')}</button></div>
      <div class="hist">${(d.lich_su || []).map(x => `<div>${luc(x.luc)} · <b>${esc(x.nguoi)}</b> (${esc(vaiTro(x.vai_tro))}) · ${esc(suKien(x.su_kien))} ${pill(x.ket_qua)}${x.ly_do ? ' · ' + esc(x.ly_do) : ''}</div>`).join('') || '<div class="subtle">Chưa có thao tác.</div>'}</div></section>
    <div class="field" style="margin-top:12px"><label for="hsLyDo">Lý do / ghi chú (bắt buộc khi yêu cầu bổ sung)</label><input id="hsLyDo" maxlength="380"></div>
    <div class="field" style="margin-top:8px"><label for="hsCt">Gắn chứng từ (mã chứng từ / tệp)</label><input id="hsCt" maxlength="180" placeholder="VD: UNC-0428.pdf"></div>
    <div class="actions">
      <button class="btn" id="hsGan" ${d.trang_thai === 'DA_DUYET' ? 'disabled' : ''}>Gắn chứng từ</button>
      ${d.trang_thai === 'CAN_BO_SUNG' ? '<button class="btn primary" id="hsGui">Gửi duyệt lại</button>' : ''}
      <button class="btn" id="hsBoSung" ${ktv || !['CHO_DUYET','KIEM_TRA_LAI'].includes(d.trang_thai) ? 'disabled' : ''} title="${ktv ? 'Chỉ kế toán trưởng' : ''}">Yêu cầu bổ sung</button>
      <button class="btn gold" id="hsDuyet" ${ktv || !['CHO_DUYET','KIEM_TRA_LAI'].includes(d.trang_thai) ? 'disabled' : ''} title="${ktv ? 'Chỉ kế toán trưởng duyệt' : ''}">${ic('check')} Duyệt</button>
    </div>`);
  veTinh(($('input[name=hsHd]:checked') || {}).value);
  const lam = async (hanh_dong, them) => {
    try {
      const r = await api('/api/v2/ho_so/hanh_dong', Object.assign({ma_ho_so:d.ma, hanh_dong, phien_ban:d.phien_ban}, them || {}));
      toast((TTD[r.ket_qua] || [r.ket_qua])[0] + ': ' + r.thong_bao);
    } catch (e) { toast(e.message); }
    await taiChung(); veNav(); if (ROUTE.man === 'duyet' || ROUTE.man === 'tong_quan') $('#screen').innerHTML = ROUTE.man === 'duyet' ? scrDuyet() : scrTongQuan();
    moHoSo(d.ma);
  };
  $$('input[name=hsHd]').forEach(i => i.onchange = () => { veTinh(i.value); if (i.value !== d.de_xuat_hd) lam('chon_hd', {so_hd:i.value}); });
  $('#hsGan').onclick = () => { const v = $('#hsCt').value.trim(); if (!v) { toast('Ghi mã chứng từ.'); return; } lam('gan_ct', {chung_tu:v}); };
  if ($('#hsGui')) $('#hsGui').onclick = () => lam('gui_lai', {ly_do:$('#hsLyDo').value.trim()});
  $('#hsBoSung').onclick = () => { const v = $('#hsLyDo').value.trim(); if (!v) { toast('Yêu cầu bổ sung phải có lý do.'); $('#hsLyDo').focus(); return; } lam('bo_sung', {ly_do:v}); };
  $('#hsDuyet').onclick = () => lam('duyet', {so_hd:($('input[name=hsHd]:checked') || {}).value, ly_do:$('#hsLyDo').value.trim()});
}
const vaiTro = v => ({AM_KE_TOAN_VIEN:'Kế toán viên', AM_KE_TOAN_TRUONG:'Kế toán trưởng', AM_GIAM_DOC:'Quản trị viên', BOT:'BOT'}[v] || v || '');
const suKien = s => ({'so_phu.duyet':'Duyệt sổ phụ','so_phu.bo_sung':'Yêu cầu bổ sung','so_phu.gan_ct':'Gắn chứng từ','so_phu.gui_lai':'Gửi duyệt lại','ho_so.duyet':'Duyệt','ho_so.bo_sung':'Yêu cầu bổ sung','ho_so.gan_ct':'Gắn chứng từ','ho_so.gui_lai':'Gửi duyệt lại','ho_so.chon_hd':'Chọn hoá đơn','ho_so.mo':'Mở hồ sơ','dot.bat_dau':'Bắt đầu đợt','tin.dot':'Tin đợt','tin.nut':'Tin nút'}[s] || (s || '').replace('nut.', 'Nút: '));

/* ---------------- Màn: Duyệt sổ phụ trên sổ thật (HDDT_SP_Dong) ---------------- */
let SP = {tong:null, nguon:''};
const TT_SP = {CHO_XAC_NHAN:['Chờ xác nhận','tgold'], CAN_XEM_LAI:['Cần xem lại','tslate'], THIEU_MA:['Thiếu mã','tred'], SAN_SANG:['Sẵn sàng (đã duyệt)','tgreen'], DA_HACH_TOAN:['Đã hạch toán','tgreen']};
const pillSp = k => { const x = TT_SP[k] || TTD[k] || [k, 'tslate']; return `<span class="pill ${x[1]}">${esc(x[0])}</span>`; };
async function scrSoPhu() {
  const q = ROUTE.q, nguon = q.nguon === 'thu' ? 'thu' : 'that';
  if (!SP.tong || SP.nguon !== nguon + (q.ky || '')) {
    if (ROUTE.man === 'so_phu') $('#screen').innerHTML = `<div class="page-head"><div><h1>Duyệt sổ phụ</h1><p>Đang quét các sổ trên ${nguon === 'that' ? 'máy chủ' : 'bản sao thử'} (10–20 giây lần đầu)…</p></div></div>`;
    try { SP.tong = await api('/api/v2/sp/tong?' + new URLSearchParams({nguon, ky:q.ky || ''})); SP.nguon = nguon + (q.ky || ''); }
    catch (e) { return `<div class="page-head"><div><h1>Duyệt sổ phụ</h1></div></div><div class="note-box warn">${ic('alert')} <b>Chờ kết nối</b>: ${esc(e.message)}. Hành động tiếp: kiểm máy chủ rồi tải lại.</div>`; }
  }
  const ds = SP.tong.so || [];
  const so = q.so || '';
  let bang = '<p class="empty">Chọn một sổ ở danh sách bên trái.</p>';
  if (so) {
    try {
      const rows = await api('/api/v2/sp/dong?' + new URLSearchParams({nguon, so, ky:q.ky || '', trang_thai:q.tt || ''}));
      bang = `<div class="table-wrap"><table class="data-table"><thead><tr><th>Dòng</th><th>Ngày</th><th>Nội dung</th><th class="money">Tiền vào</th><th class="money">Tiền ra</th><th>Nhóm</th><th>TK đối ứng</th><th>KH / NCC</th><th>Tin cậy</th><th>Trạng thái</th></tr></thead><tbody>
        ${rows.map(r => `<tr data-sp="${r.ma_so}" data-phien="${r.phien}" style="cursor:pointer"><td class="mono">${r.ma_so}</td><td style="white-space:nowrap">${ngay(r.ngay)}</td><td>${esc(r.noi_dung)}<br><small class="subtle">${esc(r.goi_y || '')}</small></td><td class="money">${r.tien_vao ? tien(r.tien_vao) : ''}</td><td class="money">${r.tien_ra ? tien(r.tien_ra) : ''}</td><td>${esc(r.nhom)}</td><td class="mono">${esc(r.tk)}</td><td>${esc(r.ma_kh || '')}${r.ten_kh ? '<br><small class="subtle">' + esc(r.ten_kh) + '</small>' : ''}</td><td>${esc(r.tin_cay)}</td><td>${pillSp(r.trang_thai)}</td></tr>`).join('') || '<tr><td colspan="10" class="empty">Không còn dòng chờ.</td></tr>'}
        </tbody></table></div>`;
    } catch (e) { bang = `<div class="note-box warn">${esc(e.message)}</div>`; }
  }
  const tab = (k, ten) => `<button aria-pressed="${nguon === k}" data-go="so_phu" data-q='${esc(JSON.stringify({nguon:k}))}'>${ten}</button>`;
  const chipTT = (k, ten) => `<button aria-pressed="${(q.tt || '') === k}" data-go="so_phu" data-q='${esc(JSON.stringify(Object.assign({}, q, {tt:k})))}'>${ten}</button>`;
  return `<div class="page-head"><div><h1>Duyệt sổ phụ</h1><p>Dòng sao kê BOT chưa tự ghi được. <b>Duyệt</b> làm đúng nút «Xác nhận» của UNESCO XII: dòng chuyển «Sẵn sàng», bước Sổ phụ ngân hàng của BOT (Host ghi XII) hoặc kế toán trên XII lập chứng từ. Sửa nhóm / TK / mã KH thì làm trên màn Sổ phụ của XII.</p></div></div>
    <div class="chips" style="margin-bottom:12px">${tab('that', 'Sổ thật')}${tab('thu', 'Bản sao thử')}<button data-go="duyet">Hồ sơ mẫu (UAT)</button></div>
    ${nguon === 'that' ? '<div class="note-box warn" style="margin-bottom:12px">' + ic('alert') + ' Đang làm trên <b>sổ thật</b>. Mỗi sổ được sao lưu (COPY_ONLY) trước lần ghi đầu trong ngày.</div>' : ''}
    <div class="board sp">
      <section class="panel"><div class="panel-head"><h2>Sổ còn dòng chờ</h2><span class="count-badge">${ds.length}</span></div>
        ${ds.map(x => `<button class="review-item" data-go="so_phu" data-q='${esc(JSON.stringify({nguon, so:x.so, ky:q.ky || ''}))}' ${x.so === so ? 'style="background:var(--theme-soft)"' : ''}><span class="review-copy"><b class="mono">${esc(x.so)}</b><small>${esc(x.ten_ke_toan || x.ke_toan || '')} · chờ ${x.CHO_XAC_NHAN} · xem lại ${x.CAN_XEM_LAI} · thiếu mã ${x.THIEU_MA}</small></span>${ic('chevron')}</button>`).join('') || '<p class="empty">Không sổ nào còn dòng chờ trong phạm vi của bạn.</p>'}
      </section>
      <section class="panel"><div class="toolbar-row"><b class="mono">${esc(so || '—')}</b><div class="chips">${chipTT('', 'Chờ + xem lại + thiếu mã')}${chipTT('CHO_XAC_NHAN', 'Chờ xác nhận')}${chipTT('CAN_XEM_LAI', 'Cần xem lại')}${chipTT('THIEU_MA', 'Thiếu mã')}${chipTT('SAN_SANG', 'Đã duyệt (sẵn sàng)')}</div></div>${bang}</section>
    </div>`;
}
document.addEventListener('click', e => { const r = e.target.closest('[data-sp]'); if (r) moDongSp(+r.dataset.sp); });
async function moDongSp(ma_so) {
  const q = ROUTE.q, nguon = q.nguon === 'thu' ? 'thu' : 'that', so = q.so;
  let d; try { d = await api('/api/v2/sp/ct?' + new URLSearchParams({nguon, so, ma_so})); } catch (e) { toast(e.message); return; }
  const ktv = !coQuyen('ho_so.duyet'), mo = ['CHO_XAC_NHAN','CAN_XEM_LAI','THIEU_MA'].includes(d.TrangThai);
  const tk = (d.doi_chieu_tk || []).map(t => `<tr><td class="mono">${esc(t.ngan_hang)} ${esc(t.so_tk)}</td><td class="money">${tien(t.du_dau)}</td><td class="money">${tien(t.tien_vao)}</td><td class="money">${tien(t.tien_ra)}</td><td class="money">${tien(t.du_cuoi_tinh)}</td><td class="money">${tien(t.du_cuoi)}</td><td>${t.khop === 1 ? '<span class="pill tgreen">Khớp</span>' : t.khop === 0 ? '<span class="pill tred">Lệch</span>' : '<span class="pill tslate">Chưa kiểm được</span>'}${t.dong_trung ? ` <span class="pill tred">${t.dong_trung} dòng nhập lại</span>` : ''}${t.ghi_chu ? '<br><small class="subtle">' + esc(t.ghi_chu) + '</small>' : ''}</td></tr>`).join('');
  modal(`${nguon === 'that' ? 'Sổ thật' : 'Bản sao thử'} · ${so} · dòng ${d.MaSo}`, `<div class="hero-meta" style="margin-bottom:10px">${pillSp(d.TrangThai)}<span>Tin cậy ${esc(d.TinCay)}%</span>·<span>Nguồn ghép ${esc(d.NguonGhep || '')}</span>${d.NguoiDuyet ? `·<span>Người duyệt ${esc(d.NguoiDuyet)} ${luc(d.LucDuyet)}</span>` : ''}</div>
    <div class="split">
      <section class="panel"><div class="panel-head"><div class="panel-title">${ic('bank')}<h3>Nguồn: dòng sao kê</h3></div></div>
        <dl class="kv"><dt>Ngày</dt><dd>${ngay(d.NgayGD)}</dd><dt>Ngân hàng</dt><dd>${esc(d.NganHang)} ${esc(d.SoTKNH || '')}</dd><dt>Số CT NH</dt><dd class="mono">${esc(d.SoCTNH || '')}</dd>
        <dt>Nội dung</dt><dd class="mono">${esc(d.NoiDungViet || d.NoiDung)}</dd><dt>Tiền vào</dt><dd class="money">${tien(d.TienVao)}</dd><dt>Tiền ra</dt><dd class="money">${tien(d.TienRa)}</dd>
        <dt>Đối ứng</dt><dd>${esc(d.DoiUngTen || '')} ${esc(d.DoiUngSTK || '')}</dd><dt>Tệp nguồn</dt><dd>${esc(d.TepNguon || '')} · dòng ${esc(d.DongNguon || '')}</dd></dl></section>
      <section class="panel"><div class="panel-head"><div class="panel-title">${ic('invoice')}<h3>Đề xuất của BOT</h3></div></div>
        <dl class="kv"><dt>Nhóm</dt><dd>${esc(d.Nhom)}</dd><dt>TK đối ứng</dt><dd class="mono">${esc(d.TKDoiUng)} ${d.ten_tk ? '– ' + esc(d.ten_tk) : '<b style="color:#a03d34">không có trong bộ sổ</b>'} ${d.tk_la ? '' : '<b style="color:#805a12">(chưa phải TK lá)</b>'}</dd>
        <dt>KH / NCC</dt><dd>${esc(d.MaKH || '—')} ${d.ten_kh ? '– ' + esc(d.ten_kh) : ''}</dd><dt>Nhân viên</dt><dd>${d.MaNV ? esc(d.MaNV) + ' ' + esc(d.TenNV || '') : '—'}</dd>
        <dt>HĐ ghép</dt><dd class="mono">${esc(d.MaCTHD || '—')}</dd><dt>Gợi ý / lý do</dt><dd>${esc(d.GoiY || '')}</dd>${d.CanhBao ? `<dt>Cảnh báo</dt><dd>${esc(d.CanhBao)}</dd>` : ''}</dl></section>
    </div>
    <section class="panel" style="margin-top:14px"><div class="panel-head"><h3>Tài khoản ngân hàng tháng ${ky(String(d.NgayGD).slice(0, 7))}: dư đầu + vào − ra = dư cuối</h3></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Tài khoản</th><th class="money">Dư đầu</th><th class="money">Vào</th><th class="money">Ra</th><th class="money">Dư cuối tính</th><th class="money">Dư cuối sao kê</th><th>Kết quả</th></tr></thead><tbody>${tk}</tbody></table></div></section>
    <section class="panel" style="margin-top:14px"><div class="panel-head"><h3>Lịch sử trên BOT TỔNG</h3></div><div class="hist">${(d.lich_su || []).map(x => `<div>${luc(x.luc)} · <b>${esc(x.nguoi)}</b> (${esc(vaiTro(x.vai_tro))}) · ${esc(suKien(x.su_kien))} ${pill(x.ket_qua)}${x.ly_do ? ' · ' + esc(x.ly_do) : ''}</div>`).join('') || '<div class="subtle">Chưa có thao tác.</div>'}</div></section>
    <div class="field" style="margin-top:12px"><label for="spLy">Lý do / ghi chú (bắt buộc khi yêu cầu bổ sung)</label><input id="spLy" maxlength="300"></div>
    <div class="field" style="margin-top:8px"><label for="spCt">Gắn chứng từ</label><input id="spCt" maxlength="120" placeholder="VD: UNC-0428.pdf"></div>
    <div class="actions">
      <button class="btn" id="spGan" ${d.TrangThai === 'DA_HACH_TOAN' ? 'disabled' : ''}>Gắn chứng từ</button>
      ${d.TrangThai === 'CAN_XEM_LAI' && String(d.GoiY || '').includes('Yêu cầu bổ sung (') ? '<button class="btn primary" id="spGui">Gửi duyệt lại</button>' : ''}
      <button class="btn" id="spBs" ${ktv || !mo ? 'disabled' : ''} title="${ktv ? 'Chỉ kế toán trưởng' : ''}">Yêu cầu bổ sung</button>
      <button class="btn gold" id="spDuyet" ${ktv || !mo ? 'disabled' : ''} title="${ktv ? 'Chỉ kế toán trưởng duyệt' : ''}">${ic('check')} Duyệt</button>
    </div>`);
  const lam = async (hanh_dong, them) => {
    if (hanh_dong === 'duyet' && nguon === 'that' && !confirm(`Ghi vào SỔ THẬT ${so} trên máy chủ: dòng ${d.MaSo} chuyển «Sẵn sàng» (TK ${d.TKDoiUng}${d.MaKH ? ', KH ' + d.MaKH : ''}). Tiếp tục?`)) return;
    try { const r = await api('/api/v2/sp/hanh_dong', Object.assign({nguon, so, ma_so:d.MaSo, hanh_dong, phien:d.phien}, them || {})); toast((TTD[r.ket_qua] || [r.ket_qua])[0] + ': ' + r.thong_bao); }
    catch (e) { toast(e.message); }
    moDongSp(d.MaSo);                                   // tải lại ngay dòng vừa làm
    if (ROUTE.man === 'so_phu') $('#screen').innerHTML = await scrSoPhu();   // bảng của sổ đang mở (số đếm các sổ giữ bản cũ tới lần quét sau)
  };
  $('#spGan').onclick = () => { const v = $('#spCt').value.trim(); if (!v) { toast('Ghi mã chứng từ.'); return; } lam('gan_ct', {chung_tu:v}); };
  if ($('#spGui')) $('#spGui').onclick = () => lam('gui_lai', {ly_do:$('#spLy').value.trim()});
  $('#spBs').onclick = () => { const v = $('#spLy').value.trim(); if (!v) { toast('Yêu cầu bổ sung phải có lý do.'); $('#spLy').focus(); return; } lam('bo_sung', {ly_do:v}); };
  $('#spDuyet').onclick = () => lam('duyet', {ly_do:$('#spLy').value.trim()});
}

/* ---------------- Màn: Nhật ký ---------------- */
let NK = [];
async function scrNhatKy() {
  const q = ROUTE.q;
  try { NK = await api('/api/v2/nhat_ky?' + new URLSearchParams({cong_ty:q.cong_ty || '', ky:q.ky || '', ma:q.ma || ''})); } catch (e) { NK = []; toast(e.message); }
  const ds = q.nguon ? NK.filter(x => x.nguon === q.nguon) : NK;
  const nguon = [...new Set(NK.map(x => x.nguon))];
  const congTy = [...new Map(HOSO.map(h => [h.cong_ty, h.ten_cong_ty])).entries()];
  return `<div class="page-head"><div><h1>Nhật ký thao tác</h1><p>Truy từ đợt / hồ sơ đến sự kiện: người, vai trò, thời điểm, lý do, chứng từ, trước / sau, kết quả.</p></div>
    <div class="head-actions"><button class="btn" id="nkXuat">${ic('download')} Xuất CSV</button></div></div>
    <section class="panel"><form class="toolbar-row" id="fNk">
      <label class="field">Mã đợt / hồ sơ / chứng từ <input id="nkMa" value="${esc(q.ma || '')}" placeholder="VD: RV-0428 hoặc 20261129_070854"></label>
      <label class="field">Công ty <select id="nkCt"><option value="">Tất cả</option>${congTy.map(([k, v]) => `<option value="${esc(k)}" ${k === q.cong_ty ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></label>
      <label class="field">Kỳ <select id="nkKy"><option value="">Tất cả</option>${[...new Set(HOSO.map(h => h.ky))].map(k => `<option value="${k}" ${k === q.ky ? 'selected' : ''}>${ky(k)}</option>`).join('')}</select></label>
      <label class="field">Nguồn <select id="nkNguon"><option value="">Tất cả</option>${nguon.map(n => `<option ${n === q.nguon ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
      <button class="btn primary" type="submit">Lọc</button></form>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Thời điểm</th><th>Người</th><th>Vai trò</th><th>Sự kiện</th><th>Công ty · kỳ</th><th>Đợt / hồ sơ</th><th>Chứng từ</th><th>Lý do / nội dung</th><th>Kết quả</th></tr></thead><tbody>
    ${ds.slice(0, 400).map((x, i) => `<tr><td style="white-space:nowrap">${luc(x.luc)}</td><td>${esc(x.nguoi)}</td><td>${esc(vaiTro(x.vai_tro))}</td><td>${esc(suKien(x.su_kien))}<br><small class="subtle">${esc(x.nguon)}</small></td><td>${esc(x.cong_ty || '')}${x.ky ? ' · ' + ky(x.ky) : ''}</td>
      <td class="mono">${x.ma_ho_so ? `<button class="btn-link" data-go="duyet" data-q='${esc(JSON.stringify({ma:x.ma_ho_so}))}'>${esc(x.ma_ho_so)}</button>` : ''}${x.ma_dot ? `<button class="btn-link" data-go="hang_doi" data-q='${esc(JSON.stringify({dot:x.ma_dot}))}'>${esc(x.ma_dot)}</button>` : ''}</td>
      <td class="mono">${esc(x.ma_chung_tu || '')}</td><td>${esc(x.ly_do || '')}${x.truoc || x.sau ? `<details><summary class="btn-link">Trước / sau</summary><div class="diff">Trước: ${esc(x.truoc || '–')}\nSau: ${esc(x.sau || '–')}</div></details>` : ''}</td><td>${pill(x.ket_qua || 'OK')}</td></tr>`).join('') || '<tr><td colspan="9" class="empty">Không có sự kiện.</td></tr>'}
    </tbody></table></div><div class="home-foot">${so(ds.length)} sự kiện${ds.length > 400 ? ' (hiện 400 mới nhất; xuất CSV để lấy đủ)' : ''}</div></section>`;
}
document.addEventListener('submit', e => {
  if (e.target.id !== 'fNk') return; e.preventDefault();
  go('nhat_ky', {ma:$('#nkMa').value.trim(), cong_ty:$('#nkCt').value, ky:$('#nkKy').value, nguon:$('#nkNguon').value});
});
document.addEventListener('click', e => {
  if (!e.target.closest('#nkXuat')) return;
  const ds = ROUTE.q.nguon ? NK.filter(x => x.nguon === ROUTE.q.nguon) : NK;
  xuatCsv('nhat_ky', ['Thời điểm','Người','Vai trò','Sự kiện','Nguồn','Công ty','Kỳ','Hồ sơ','Đợt','Chứng từ','Lý do','Trước','Sau','Kết quả'],
    ds.map(x => [luc(x.luc), x.nguoi, vaiTro(x.vai_tro), suKien(x.su_kien), x.nguon, x.cong_ty, x.ky, x.ma_ho_so, x.ma_dot, x.ma_chung_tu, x.ly_do, x.truoc, x.sau, (TTD[x.ket_qua] || [x.ket_qua])[0]]));
});
function xuatCsv(ten, dau, dong) {
  const c = v => { const s = String(v ?? ''); return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const txt = '﻿' + [dau, ...dong].map(r => r.map(c).join(',')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], {type:'text/csv;charset=utf-8'}));
  a.download = ten + '_' + new Date().toISOString().slice(0, 10) + '.csv'; document.body.appendChild(a); a.click(); a.remove();
  toast('Đã xuất ' + dong.length + ' dòng CSV (UTF-8, mở bằng Excel).');
}

/* ---------------- Màn: Trạm và kết nối (đèn + nút cũ) ---------------- */
function scrTram() {
  const den = (TT && TT.den) || []; let nhom = '', h = '';
  den.forEach(x => { if (x.nhom !== nhom) { nhom = x.nhom; h += `<tr><th colspan="3">${esc(nhom)}</th></tr>`; } h += `<tr><td>${esc(x.ten)}</td><td>${pill({TOT:'OK', VANG:'CHO_DUYET', HONG:'LOI', XAM:'BO_QUA'}[x.muc]).replace('Thành công', 'Tốt').replace('Chờ duyệt', 'Cần chú ý')}</td><td class="subtle">${esc(x.noi)}</td></tr>`; });
  const nut = [['chay_bot_dieu_hanh','Chạy ngay BOT điều hành'],['bat_erp','Bật ERP nền'],['bat_cau_noi','Bật cầu nối sổ sách'],['bat_host','Bật Host ghi XII'],['khoi_dong_lai_host','Khởi động lại Host'],['mo_tram','Mở đăng nhập TRẠM ERP trên máy']];
  return `<div class="page-head"><div><h1>Trạm và kết nối</h1><p>ERP Ánh Mai, cổng di động, cầu nối sổ, Host ghi UNESCO XII, trạm UNESCO XII, BOT điều hành. Thao tác theo quyền quản trị.</p></div></div>
    <div class="board"><section class="panel"><div class="table-wrap"><table class="data-table"><tbody>${h}</tbody></table></div></section>
    <section class="panel"><div class="panel-head"><h2>Thao tác</h2></div><div style="padding:14px 18px;display:grid;gap:8px">${nut.map(([k, t]) => `<button class="btn" data-nut="${k}" ${coQuyen('he_thong.nut') ? '' : 'disabled title="Chỉ quản trị viên"'}>${esc(t)}</button>`).join('')}
    <p class="subtle">Trạm UNESCO XII cần người ở máy gõ mật khẩu – bot không gõ hộ. Giao diện cũ vẫn mở ở <a href="/cu">/cu</a>.</p></div></section></div>`;
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-nut]'); if (!b) return;
  b.disabled = true; try { const r = await api('/api/bam', {nut:b.dataset.nut}); toast(r.noi); } catch (x) { toast(x.message); } b.disabled = false; await taiChung(); if (ROUTE.man === 'tram') ve();
});

function scrSau(ten) {
  return `<div class="page-head"><div><h1>${esc(ten)}</h1><p>Chưa tích hợp ở vòng này (luồng đầu: Tổng quan → Hàng đợi → Duyệt đối chiếu → Nhật ký).</p></div></div>
    <div class="note-box warn">Trạng thái: <b>Chưa đủ đầu vào</b>. Xem mẫu thiết kế trong gói ANH_MAI_BOT_6_MAU_ANH_KIM. Hành động tiếp: tích hợp ở vòng sau.</div>`;
}

/* ---------------- 01/12/2026 4 màn «Quản lý» (trước là «Vòng sau») – CHỈ ĐỌC, API ở bot_vong_sau.py ---------------- */
const QL = {ky: ''};
function qlLoi(ten, e) { return `<div class="page-head"><div><h1>${esc(ten)}</h1></div></div><div class="note-box warn">${ic('alert')} Chưa đọc được số liệu: ${esc(e.message)}</div>`; }
const qlBang = (dau, hang, rong) => `<div class="table-wrap"><table class="data-table"><thead><tr>${dau.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${hang.join('') || `<tr><td colspan="${dau.length}" class="empty">${rong || 'Không có.'}</td></tr>`}</tbody></table></div>`;
const qlThanh = (xong, tam, can, cho, chua) => { const t = Math.max(1, xong + tam + can + cho + chua), w = n => (100 * n / t).toFixed(1) + '%';
  return `<span style="display:flex;height:10px;border-radius:6px;overflow:hidden;background:#eef1f1;min-width:120px" title="Xong ${xong} · tạm tính ${tam} · cần người ${can} · chờ ${cho} · chưa làm ${chua}"><i style="width:${w(xong)};background:#3D8150"></i><i style="width:${w(tam)};background:#7fb08c"></i><i style="width:${w(can)};background:#b38126"></i><i style="width:${w(cho)};background:#4a74c9"></i></span>`; };

async function scrQuyTrinh() {
  let d; try { d = await api('/api/v2/quy_trinh?' + new URLSearchParams({ky: QL.ky})); } catch (e) { return qlLoi('Quy trình kế toán', e); }
  QL.ky = d.ky;
  const hang = d.buoc.map(b => `<tr><td class="num">${b.stt}</td><td><b>${esc(b.ten)}</b>${b.noi_thang ? ' <span class="pill tblue" title="Phải xong tháng trước mới làm tháng này">nối tháng</span>' : ''}<div class="subtle" style="font-size:12.5px;max-width:520px">${esc(b.mo_ta)}</div></td>
    <td>${esc(b.ai || '–')}</td><td>${qlThanh(b.xong, b.tam, b.can, b.cho, b.chua)}<small class="subtle">xong ${so(b.xong)}/${so(d.so_so)}</small></td>
    <td class="num">${b.can ? `<button class="btn-link" data-go="tao_dot" title="${esc(b.so_can.join(', '))}">${so(b.can)}</button>` : '0'}</td><td class="num">${so(b.chua)}</td></tr>`);
  return `<div class="page-head"><div><h1>Quy trình kế toán</h1><p>Thứ tự chuẩn BOT làm mỗi tháng: xong một việc cho mọi sổ rồi mới sang việc sau. Ô cần người dừng lại chờ kế toán; vòng sau máy chạy lại.</p></div>
      <div class="head-actions"><label class="subtle">Kỳ <select id="qlKy">${kyOptions(d.ky)}</select></label></div></div>
    <p class="subtle">${so(d.so_so)} sổ năm ${d.ky.slice(0, 4)} trong phạm vi của ${d.xem_het ? 'mọi kế toán' : 'anh/chị'}${d.khach_ngung ? ` · bỏ ${so(d.khach_ngung)} công ty đã giải thể / ngừng` : ''}${d.khong_cham.length ? ` · sổ không chạm (máy không ghi): ${esc(d.khong_cham.join(', '))}` : ''}.</p>
    ${qlBang(['#', 'Việc', 'Nhân viên AI', 'Tình trạng kỳ ' + ky(d.ky), 'Cần người', 'Chưa làm'], hang)}
    <p class="subtle" style="margin-top:8px"><i style="display:inline-block;width:10px;height:10px;background:#3D8150;border-radius:2px"></i> xong · <i style="display:inline-block;width:10px;height:10px;background:#7fb08c;border-radius:2px"></i> tạm tính · <i style="display:inline-block;width:10px;height:10px;background:#b38126;border-radius:2px"></i> cần người / lỗi · <i style="display:inline-block;width:10px;height:10px;background:#4a74c9;border-radius:2px"></i> chờ sổ rảnh · xám = chưa làm. Số lấy từ trạng thái các đợt BOT TỔNG (việc kế toán làm tay trên XII ngoài đợt chưa tính).</p>`;
}

async function scrLich() {
  let d; try { d = await api('/api/v2/lich'); } catch (e) { return qlLoi('Lịch chạy BOT', e); }
  const hang = d.tac_vu.map(x => `<tr><td><b>${esc(x.ten)}</b><div class="mono subtle" style="font-size:11px;max-width:420px;overflow-wrap:anywhere">${esc(x.lenh)}</div></td>
    <td>${x.bat ? (x.trang_thai === 'Running' ? '<span class="pill tblue">Đang chạy</span>' : '<span class="pill tgreen">Bật</span>') : '<span class="pill tslate">Tắt</span>'}</td>
    <td>${esc(x.hen || '–')}</td><td>${x.bat && x.lan_sau ? esc(luc(x.lan_sau)) : '–'}</td><td>${esc(luc(x.lan_truoc) || '–')}</td>
    <td>${x.loi && x.bat ? `<span class="pill tred">${esc(x.ket_qua_noi)}</span>` : esc(x.ket_qua_noi)}</td></tr>`);
  const loi = d.tac_vu.filter(x => x.bat && x.loi);
  const dot = d.dot || {};
  return `<div class="page-head"><div><h1>Lịch chạy BOT</h1><p>Các tác vụ hẹn giờ trên máy chủ (BOT, ERP, UNESCO XII, sao lưu). Đọc lúc ${esc(luc(d.luc))}.</p></div></div>
    ${d.loi ? `<div class="note-box warn">${esc(d.loi)}</div>` : ''}
    ${loi.length ? `<div class="note-box warn" style="margin-bottom:10px">${ic('alert')} ${loi.length} tác vụ đang bật báo lỗi lần chạy trước: <b>${loi.map(x => esc(x.ten)).join(', ')}</b>.</div>` : ''}
    <div class="note-box" style="margin-bottom:10px">Đợt BOT TỔNG gần nhất: <b>${esc(dot.dot || '–')}</b> ${dot.trang_thai ? pill(dot.trang_thai === 'DANG_CHAY' ? 'DANG_CHAY' : 'XONG') : ''} ${esc(dot.tom_tat || '')}</div>
    ${qlBang(['Tác vụ', 'Trạng thái', 'Hẹn giờ', 'Lần chạy tới', 'Lần chạy trước', 'Kết quả'], hang, 'Không có tác vụ.')}
    <p class="subtle" style="margin-top:8px">${esc(d.ghi_chu)}</p>`;
}

async function scrBaoCaoDH() {
  let d; try { d = await api('/api/v2/bao_cao_dh'); } catch (e) { return qlLoi('Báo cáo điều hành', e); }
  const t = d.tong, tongO = Math.max(1, t.so_cty * 10);
  const ban = [...d.ban].sort((a, b) => a.tien_do - b.tien_do).map(b => `<tr><td><b>${esc(b.ten)}</b></td><td class="num">${so(b.so_cty)}</td><td class="num">${so(b.du_t10)}</td>
    <td>${qlThanh(b.so_cty * 10 - b.o_con, 0, 0, 0, b.o_con)}<small class="subtle">${b.tien_do}%</small></td><td class="num">${so(b.o_con)}</td><td class="num">${b.cao ? `<span class="pill tred">${so(b.cao)}</span>` : '0'}</td>
    <td class="num">${so(b.may)}</td><td class="num">${so(b.nguoi)}</td></tr>`);
  const th = d.thang.map(x => `<tr><td>${esc(x.thang)}</td><td class="num">${so(x.co_so)}</td><td class="num">${so(x.du)}</td><td class="num">${so(x.con)}</td><td>${qlThanh(x.du, 0, 0, 0, x.con)}</td></tr>`);
  const dot = d.dot.map(x => `<tr><td class="mono">${esc(x.dot)}</td><td>${x.chi_xem ? 'Chỉ xem' : '<b>Chạy thật</b>'}</td><td>${esc((x.viec || []).join(' → '))}</td><td>${ky(x.tu_ky)}${x.den_ky !== x.tu_ky ? '→' + ky(x.den_ky) : ''}</td>
    <td class="num">${so(x.so_luong_so)}</td><td class="num">${so(x.o_xong)}/${so(x.o_du_kien)}</td><td>${esc((x.nhan_vien || []).join(', ') || 'tất cả')}</td></tr>`);
  const tep = d.tep.map(x => `<li><span class="mono">${esc(x.ten)}</span> · ${esc(luc(x.luc))} · ${so(x.kb)} KB<div class="mono subtle" style="font-size:11px;overflow-wrap:anywhere">${esc(x.duong)}</div></li>`).join('');
  return `<div class="page-head"><div><h1>Báo cáo điều hành</h1><p>Báo cáo tổng lúc <b>${esc(luc(d.bao_cao.luc))}</b> (quét toàn bộ sổ trên máy chủ) + các đợt BOT gần đây. Chỉ đọc.</p></div></div>
    <div class="vp-sum" style="margin-bottom:12px">
      <div class="b"><small>Công ty theo dõi</small><b class="num">${so(t.so_cty)}</b><i>${so(t.du_t10)} đủ việc T${vpMoc(d)}${d.khach_ngung ? ' · ' + so(d.khach_ngung) + ' đã ngừng' : ''}</i></div>
      <div class="g"><small>Tiến độ ô tháng T1–T${vpMoc(d)}</small><b class="num">${Math.round(100 * (tongO - t.o_con) / tongO)}%</b><i>còn ${so(t.o_con)} ô</i></div>
      <div class="r"><small>Việc mức cao</small><b class="num">${so(t.cao)}</b><i>cần xử lý trước</i></div>
      <div class="y"><small>Máy / người</small><b class="num">${so(t.may)} / ${so(t.nguoi)}</b><i>ô máy làm được / người phải làm</i></div></div>
    <h2 class="section-title">Theo kế toán <small class="subtle">(thấp nhất trên cùng)</small></h2>
    ${qlBang(['Kế toán', 'Công ty', 'Đủ T' + vpMoc(d), 'Tiến độ', 'Ô còn việc', 'Mức cao', 'Máy làm được', 'Người làm'], ban, 'Chưa có báo cáo tổng.')}
    <h2 class="section-title" style="margin-top:14px">Theo tháng</h2>
    ${qlBang(['Tháng', 'Sổ có số liệu', 'Đủ việc', 'Còn việc', ''], th)}
    <h2 class="section-title" style="margin-top:14px">Việc tồn nhiều nhất tháng ${vpMoc(d)}</h2>
    <p>${d.viec_nang.map(v => `${esc(v.ten)}: <b>${so(v.so)}</b>`).join(' · ') || '–'}</p>
    <h2 class="section-title" style="margin-top:14px">Các đợt BOT gần đây</h2>
    ${qlBang(['Đợt', 'Chế độ', 'Việc', 'Kỳ', 'Sổ', 'Ô xong', 'Kế toán'], dot, 'Chưa có đợt.')}
    <h2 class="section-title" style="margin-top:14px">Tệp báo cáo</h2>
    ${d.xem_het ? `<ul style="margin:0 0 6px 18px">${tep || '<li>Chưa có.</li>'}</ul>` : ''}
    <p class="subtle">Mỗi kế toán có tệp việc riêng ở thư mục chia sẻ ${esc(d.chia_se)}. Khách đã đánh dấu giải thể / ngừng không tính.</p>`;
}

async function scrVaiTro() {
  let d; try { d = await api('/api/v2/vai_tro'); } catch (e) { return qlLoi('Vai trò và quyền', e); }
  const hang = d.quyen.map(q => `<tr><td>${esc(q.ten)}<div class="mono subtle" style="font-size:11px">${esc(q.ma)}</div></td>${d.vai_tro.map(v => `<td style="text-align:center">${v.quyen.includes(q.ma) ? '<b style="color:#3D8150">✓</b>' : '<span class="subtle">–</span>'}</td>`).join('')}</tr>`);
  return `<div class="page-head"><div><h1>Vai trò và quyền</h1><p>Anh/chị đang là <b>${esc(d.toi.ten_vai_tro)}</b>. Máy chủ BOT kiểm lại quyền ở mọi thao tác, kể cả khi gọi thẳng.</p></div>
      ${d.quan_tri ? `<div class="head-actions"><button class="btn" id="qlTaiKhoan">${ic('shield')} Tài khoản &amp; mật khẩu</button></div>` : ''}</div>
    ${qlBang(['Quyền', ...d.vai_tro.map(v => `${esc(v.ten)}<div class="subtle" style="font-weight:400">${so(v.so_tk)} tài khoản</div>`)], hang)}
    <p class="subtle" style="margin-top:8px">${esc(d.ghi_chu)}</p>`;
}
document.addEventListener('change', e => { if (e.target && e.target.id === 'qlKy') { QL.ky = e.target.value; ve(); } });

/* ---------------- Màn: Quản lý hồ sơ (03/12/2026 chủ DN «Cạnh BOT TỔNG») ----------------
   Chỉ đọc /api/v2/ho_so_khach (kho hồ sơ khách).
   Có CCCD / MST cá nhân / BHXH → chỉ Quản trị + Kế toán trưởng; máy chủ BOT kiểm lại quyền. Năm theo nội dung tài liệu. */
const hsDuocXem = () => !!(TOI && ['AM_GIAM_DOC', 'AM_KE_TOAN_TRUONG'].includes(TOI.vai_tro));
const HS_LOAI = [['DKKD', 'ĐKKD'], ['HDLD', 'HĐLĐ'], ['LUONG', 'Lương'], ['TNCN', 'TNCN'], ['BHXH', 'BHXH']];
const HS_TRUONG = {ma_so_doanh_nghiep:'Mã số doanh nghiệp', ten_cong_ty:'Tên trên ĐKKD', ten_tren_to_khai:'Tên trên tờ khai thuế', dia_chi_tru_so:'Trụ sở (ĐKKD)',
  dia_chi_tren_to_khai:'Địa chỉ trên tờ khai', nguoi_dai_dien:'Người đại diện / chủ sở hữu', von_dieu_le:'Vốn điều lệ', dang_ky_lan_dau:'Đăng ký lần đầu',
  dang_ky_thay_doi:'Đăng ký thay đổi', ma_dia_diem_kinh_doanh:'Mã địa điểm kinh doanh', co_quan_thue_tren_to_khai:'Cơ quan thuế', dien_thoai_tren_to_khai:'Điện thoại',
  email_tren_to_khai:'Thư điện tử', ma_don_vi_bhxh:'Mã đơn vị BHXH', ten_don_vi_bhxh:'Tên đơn vị BHXH', co_quan_bhxh:'Cơ quan BHXH'};
const hsLoai = s => String(s || '').split('|').filter(Boolean).map(k => (HS_LOAI.find(x => x[0] === k) || [k, k])[1]).join(', ');
async function scrHoSo() {
  if (!hsDuocXem()) return `<div class="page-head"><div><h1>Quản lý hồ sơ</h1></div></div><div class="note-box warn">${ic('shield')} Hồ sơ khách có số CCCD, MST cá nhân, số BHXH, lương – chỉ Quản trị và Kế toán trưởng được xem.</div>`;
  if (ROUTE.q.so) return scrHoSoSo(ROUTE.q.so);
  let d; try { d = await api('/api/v2/ho_so_khach'); } catch (e) { return qlLoi('Quản lý hồ sơ', e); }
  const hang = d.ds.map(x => `<tr class="hs-row" data-go="ho_so_khach" data-q='${esc(JSON.stringify({so:x.so}))}' data-tim="${esc((x.so + ' ' + x.mst + ' ' + x.ten + ' ' + x.thu_muc).toLowerCase())}" style="cursor:pointer">
      <td><b>${esc(x.ten || x.so)}</b><div class="mono subtle" style="font-size:11px">${esc(x.so)} · ${esc(x.mst)}</div></td>
      <td class="subtle" style="font-size:12px">${esc(x.thu_muc)}</td><td style="text-align:right">${so(x.da_doc)}</td>
      ${HS_LOAI.map(([k]) => `<td style="font-size:12px">${x.loai[k].so_tep ? `<b>${so(x.loai[k].so_tep)}</b><div class="subtle">${esc(x.loai[k].nam)}</div>` : '<span class="subtle">–</span>'}</td>`).join('')}
      <td style="font-size:12px"><b>${so(x.to_khai)}</b><div class="subtle">${esc(x.to_khai_nam)}</div></td>
      <td style="text-align:right"><b>${so(x.nguoi)}</b>${x.chi_ten ? `<div class="subtle" style="font-size:11px">+${so(x.chi_ten)} chỉ tên</div>` : ''}</td>
      <td style="text-align:right">${x.anh_quet ? so(x.anh_quet) : '<span class="subtle">–</span>'}</td></tr>`);
  const tong = k => d.ds.reduce((s, x) => s + (x[k] || 0), 0);
  return `<div class="page-head"><div><h1>Quản lý hồ sơ</h1><p>Hồ sơ khách đọc từ <span class="mono">${esc(d.nguon)}</span> lúc ${esc(luc(d.tao_luc))}. Chỉ đọc, không ghi sổ / ERP.</p></div></div>
    <div class="note-box" style="margin-bottom:12px">${ic('alert')} Đợt đầu: ${so(d.ds.length)} sổ thử nghiệm của các kế toán. Năm lấy theo nội dung tài liệu (kỳ tờ khai, tiêu đề bảng lương, ngày lập), không theo tên thư mục.
      «Người» = có MST cá nhân / CCCD / số BHXH trong tài liệu; người chỉ có tên để riêng, trùng tên không gộp. <b>Không có tài liệu không có nghĩa là không có nhân viên.</b></div>
    <div class="kpis" style="display:flex;gap:18px;flex-wrap:wrap;margin-bottom:12px"><div><b style="font-size:22px">${so(d.ds.length)}</b> sổ</div><div><b style="font-size:22px">${so(tong('da_doc'))}</b> tệp đã đọc</div>
      <div><b style="font-size:22px">${so(tong('to_khai'))}</b> tờ khai thuế</div><div><b style="font-size:22px">${so(tong('nguoi'))}</b> người có định danh</div><div><b style="font-size:22px">${so(tong('anh_quet'))}</b> PDF ảnh quét chưa đọc</div></div>
    <input id="hsTim" class="input" type="search" placeholder="Tìm sổ, MST, tên, thư mục…" style="width:100%;max-width:420px;margin-bottom:10px" autocomplete="off">
    ${qlBang(['Khách', 'Thư mục trên máy chủ', 'Tệp đọc', ...HS_LOAI.map(x => x[1]), 'Tờ khai', 'Người', 'Ảnh quét'], hang, 'Kho chưa có sổ.')}`;
}
async function scrHoSoSo(maSo) {
  let d; try { d = await api('/api/v2/ho_so_khach/so?' + new URLSearchParams({so: maSo})); } catch (e) { return qlLoi('Hồ sơ ' + maSo, e); }
  const ft = d.facts.map(f => `<tr><td>${esc(HS_TRUONG[f.truong] || f.truong)}</td><td><b>${esc(f.gia_tri)}</b></td><td>${esc(f.nam || '')}</td><td class="subtle mono" style="font-size:11px;word-break:break-all">${esc(f.nguon)}</td></tr>`);
  const tn = d.theo_nam.map(r => `<tr><td>${r.nam == null ? '<span class="subtle">không rõ năm</span>' : r.nam}</td><td style="text-align:right"><b>${so(r.co_dinh_danh)}</b></td><td style="text-align:right">${so(r.chi_ten)}</td><td style="text-align:right">${so(r.so_tai_lieu)}</td><td style="font-size:12px">${esc(r.loai)}</td></tr>`);
  const ng = d.nguoi.map(p => `<tr class="hs-row" data-tim="${esc((p.ten + ' ' + p.mst.join(' ') + ' ' + p.cccd.join(' ') + ' ' + p.bhxh.join(' ') + ' ' + p.chuc_vu).toLowerCase())}">
      <td><b>${esc(p.ten)}</b>${p.ten_khac.length ? `<div class="subtle" style="font-size:11px">còn ghi: ${esc(p.ten_khac.join('; '))}</div>` : ''}${p.dinh_danh ? '' : '<div class="subtle" style="font-size:11px">chỉ có tên – cần đối chiếu</div>'}</td>
      <td class="mono" style="font-size:12px">${esc(p.mst.join(', '))}</td><td class="mono" style="font-size:12px">${esc(p.cccd.join(', '))}</td><td class="mono" style="font-size:12px">${esc(p.bhxh.join(', '))}</td>
      <td>${esc(p.chuc_vu)}</td><td>${esc(p.nam)}</td><td style="font-size:12px">${esc(p.loai.join(', '))}</td><td style="text-align:right">${so(p.so_tai_lieu)}</td></tr>`);
  const tk = d.to_khai.slice(0, 250).map(t => `<tr><td>${esc(t.ten)}</td><td>${esc(t.ky)}</td><td>${t.loai === 'B' ? 'Bổ sung ' + esc(t.lan) : 'Chính thức'}</td><td>${esc(ngay(t.ngay_lap))}</td><td class="subtle mono" style="font-size:11px;word-break:break-all">${esc(t.duong_dan)}</td></tr>`);
  const tl = d.tai_lieu.slice(0, 300).map(t => `<tr><td>${t.trang_thai === 'ANH_QUET_CHUA_OCR' ? '<span class="subtle">ảnh quét – chưa đọc</span>' : esc(hsLoai(t.loai))}</td>
      <td>${esc(t.ky || t.nam || '')}${t.nam && t.nam_thu_muc && Math.abs(t.nam - t.nam_thu_muc) > 1 ? `<div class="subtle" style="font-size:11px">thư mục ghi ${t.nam_thu_muc}</div>` : ''}</td>
      <td style="text-align:right">${t.so_nguoi ? so(t.so_nguoi) : ''}</td><td class="subtle mono" style="font-size:11px;word-break:break-all">${esc(t.duong_dan)}</td></tr>`);
  const khac = d.dn_khac.length ? `<div class="note-box warn" style="margin:10px 0">${ic('alert')} Trong thư mục có tài liệu nhân sự của doanh nghiệp khác (không tính cho khách này): ${d.dn_khac.map(x => `MST <b class="mono">${esc(x.mst)}</b> ${so(x.so_dong)} dòng`).join(' · ')}</div>` : '';
  return `<div class="page-head"><div><button class="btn" data-go="ho_so_khach">← Danh sách</button><h1 style="margin-top:8px">${esc(d.ten || d.so)}</h1>
      <p><span class="mono">${esc(d.so)} · MST ${esc(d.mst)}</span> · thư mục <span class="mono">${esc(d.thu_muc)}</span> · đã đọc ${so(d.da_doc)} / ${so(d.tep_chon)} tệp</p></div></div>${khac}
    <h2 class="section-title">Thông tin doanh nghiệp theo tài liệu</h2>${qlBang(['Mục', 'Giá trị', 'Năm', 'Tài liệu'], ft, 'Chưa đọc được ĐKKD / tờ khai (có thể là ảnh quét).')}
    <h2 class="section-title" style="margin-top:14px">Nhân sự theo năm (năm lấy từ nội dung tài liệu)</h2>${qlBang(['Năm', 'Người có định danh', 'Chỉ có tên', 'Tài liệu', 'Loại tài liệu'], tn, 'Không thấy tài liệu nhân sự.')}
    <h2 class="section-title" style="margin-top:14px">Người lao động (${so(d.nguoi.filter(p => p.dinh_danh).length)} có định danh · ${so(d.nguoi.filter(p => !p.dinh_danh).length)} chỉ có tên)</h2>
    <input id="hsTim" class="input" type="search" placeholder="Tìm tên, CCCD, MST, BHXH…" style="width:100%;max-width:420px;margin-bottom:10px" autocomplete="off">
    ${qlBang(['Họ tên', 'MST cá nhân', 'CCCD / CMND', 'Số BHXH', 'Chức vụ', 'Năm có tên', 'Thấy trong', 'Tài liệu'], ng)}
    <h2 class="section-title" style="margin-top:14px">Tờ khai thuế điện tử (${so(d.to_khai.length)})</h2>${qlBang(['Tờ khai', 'Kỳ', 'Loại', 'Ngày lập', 'Tệp'], tk)}
    <h2 class="section-title" style="margin-top:14px">Tài liệu hồ sơ (${so(d.tai_lieu.length)})</h2>${qlBang(['Loại', 'Kỳ / năm', 'Người', 'Tệp'], tl)}
    <p class="subtle" style="margin-top:8px">Mỗi lần mở trang này được ghi vào nhật ký người xem.</p>`;
}
/* ---------------- Màn: Thông tin khách hàng (03/12/2026 chủ DN «kênh thông tin khách hàng») ----------------
   Chỉ đọc /api/v2/khach_hang (kho thông tin khách hàng).
   Quản trị + KTT: mọi khách, đủ số giấy tờ; người khác: khách thuộc sổ của mình, số giấy tờ che. Không có mật khẩu trong kho. */
const KH_NAM = [2026, 2025, 2024];
const khDc = s => s === 'ĐỦ' ? `<span style="color:#3D8150;font-weight:600">ĐỦ</span>` : s === 'THIẾU' ? `<span style="color:#b3261e;font-weight:600">THIẾU</span>` : `<span class="subtle" style="font-size:12px">${esc(s || '–')}</span>`;
async function scrKhach() {
  if (ROUTE.q.ma) return scrKhachCt(ROUTE.q.ma);
  let d; try { d = await api('/api/v2/khach_hang'); } catch (e) { return qlLoi('Thông tin khách hàng', e); }
  const o = (x, y, k) => (x.nam[y] || {})[k];
  const hang = d.ds.map(x => `<tr class="hs-row" data-go="khach_hang" data-q='${esc(JSON.stringify({ma:x.ma}))}' data-tim="${esc((x.ma + ' ' + x.mst + ' ' + x.ten + ' ' + x.ke_toan).toLowerCase())}" style="cursor:pointer">
      <td><b>${esc(x.ten || x.ma)}</b>${x.ngung ? ' <span class="subtle">(ngừng)</span>' : ''}<div class="mono subtle" style="font-size:11px">${esc(x.mst)} · ${esc(x.so_2026 || x.so_2025)}</div></td>
      <td style="font-size:12px">${esc(x.ke_toan)}</td>
      ${KH_NAM.map(y => `<td style="text-align:right">${o(x, y, 'tong') ? `<b>${so(o(x, y, 'tong'))}</b><div class="subtle" style="font-size:11px">sổ ${so(o(x, y, 'xii') || 0)} · BHXH ${so(o(x, y, 'hs_bhxh') || 0)}</div>` : '<span class="subtle">–</span>'}</td>`).join('')}
      <td>${khDc(x.doi_chieu)}</td><td style="text-align:right">${x.xii_dien ? so(x.xii_dien) : '<span class="subtle">–</span>'}</td>
      <td style="text-align:right">${x.can_bo_sung ? `<b>${so(x.can_bo_sung)}</b>` : '<span class="subtle">–</span>'}</td><td style="text-align:right">${so(x.tai_lieu)}</td></tr>`);
  const dem = k => d.ds.filter(x => x.doi_chieu === k).length;
  return `<div class="page-head"><div><h1>Thông tin khách hàng</h1><p>Tổng hợp từ sổ XII 2026 (máy chủ), sổ XII 2025, hồ sơ lưu trữ trên máy chủ và tệp khách gửi · lập ${esc(luc(d.lap_luc))}. Chỉ đọc.</p></div></div>
    <div class="kpis" style="display:flex;gap:18px;flex-wrap:wrap;margin-bottom:12px"><div><b style="font-size:22px">${so(d.ds.length)}</b> khách</div>
      <div><b style="font-size:22px;color:#3D8150">${so(dem('ĐỦ'))}</b> đủ NV theo BHXH</div><div><b style="font-size:22px;color:#b3261e">${so(dem('THIẾU'))}</b> thiếu</div>
      <div><b style="font-size:22px">${so(d.ds.reduce((s, x) => s + (x.xii_dien || 0), 0))}</b> ô đã điền vào XII</div><div><b style="font-size:22px">${so(d.ds.reduce((s, x) => s + (x.can_bo_sung || 0), 0))}</b> NV cần khách bổ sung</div></div>
    <div class="note-box" style="margin-bottom:12px">${ic('alert')} Số người mỗi năm = gộp sổ XII + hồ sơ (BHXH, bảng lương, HĐLĐ, TNCN) + bảng lương khách gửi theo CCCD / MST / mã BHXH hoặc họ tên + ngày sinh. Năm 2024 chỉ có hồ sơ (không có sổ XII 2024). <b>Không có tài liệu không có nghĩa là không có nhân viên.</b></div>
    <input id="hsTim" class="input" type="search" placeholder="Tìm tên, MST, sổ, kế toán…" style="width:100%;max-width:420px;margin-bottom:10px" autocomplete="off">
    ${qlBang(['Khách', 'Kế toán', ...KH_NAM.map(y => 'NV ' + y), 'DSNV ↔ BHXH', 'Ô đã điền XII', 'NV cần bổ sung', 'Tài liệu'], hang, 'Không có khách nào thuộc sổ của bạn.')}`;
}
async function scrKhachCt(ma) {
  let d; try { d = await api('/api/v2/khach_hang/ct?' + new URLSearchParams({ma})); } catch (e) { return qlLoi('Khách ' + ma, e); }
  const k = d.kh, dc = d.doi_chieu;
  const tt = [['Tên công ty', k.ten], ['MST', k.mst], ['Địa chỉ', k.dia_chi], ['Điện thoại', k.tel], ['Thư điện tử', k.email], ['Người ký', k.nguoi_ky], ['Ngành nghề', k.nganh],
    ['Cơ quan thuế', k.cq_thue], ['Kế toán phụ trách', k.ke_toan], ['Sổ 2026', k.so_2026], ['Sổ 2025', k.so_2025 ? k.so_2025 : ''], ['Thư mục hồ sơ', k.thu_muc_ho_so],
    ['Danh sách công ty của kế toán', k.ds_cty && k.ds_cty.ke_toan_ds ? `${k.ds_cty.ke_toan_ds} – «${k.ds_cty.ten_ds}»` : '']]
    .concat(Object.entries(k.facts || {}).map(([f, v]) => [HS_TRUONG[f] || f, v])).filter(x => x[1]);
  const tl = Object.entries(k.tai_lieu || {}).map(([kk, n]) => { const [l, y] = kk.split('|'); return [l, y, n]; });
  const loaiTl = [...new Set(tl.map(x => x[0]))].map(l => `<tr><td>${esc(hsLoai(l) || l)}</td><td>${tl.filter(x => x[0] === l).map(x => `${x[1] === '0' ? 'không rõ năm' : x[1]}: <b>${x[2]}</b>`).join(' · ')}</td></tr>`);
  const nam = KH_NAM.map(y => { const n = (k.nam || {})[y]; return n ? `<tr><td>${y}</td><td style="text-align:right"><b>${so(n.tong)}</b></td><td style="text-align:right">${so(n.xii || 0)}</td><td style="text-align:right">${so(n.luong || 0)}</td><td style="text-align:right">${so(n.bh || 0)}</td><td style="text-align:right">${so(n.hs_bhxh || 0)}</td><td style="text-align:right">${so(n.blk || 0)}</td><td style="text-align:right">${so(n.ten || 0)}</td></tr>` : ''; }).filter(Boolean);
  const nv = d.nv.map(r => `<tr class="hs-row" data-tim="${esc((r['Họ tên'] + ' ' + r['Mã NV (XII)'] + ' ' + r['Năm']).toLowerCase())}"><td>${r['Năm']}</td><td><b>${esc(r['Họ tên'])}</b>${r['Cách khớp'] === 'theo tên – cần xem' ? '<div class="subtle" style="font-size:11px">khớp theo tên – cần xem</div>' : ''}</td>
      <td class="mono">${esc(r['Mã NV (XII)'])}</td><td>${esc(r['Ngày sinh'])}</td><td class="mono" style="font-size:12px">${esc(r['CCCD'])}</td><td class="mono" style="font-size:12px">${esc(r['Mã số BHXH'])}</td>
      <td style="font-size:12px">${esc(r['Tháng có lương (sổ)'])}</td><td style="font-size:12px">${esc(r['Tháng trích BHXH (sổ)'])}</td><td style="font-size:12px">${esc(r['Trong hồ sơ BHXH (kỳ)'])}</td>
      <td style="font-size:12px">${esc(r['Bảng lương khách gửi (tháng)'])}</td><td style="font-size:12px">${esc(r['Nghỉ việc (sổ)'])}</td></tr>`);
  const ng = d.ngoai.map(r => `<tr><td><b>${esc(r['Họ tên (hồ sơ BHXH)'])}</b></td><td>${esc(r['Ngày sinh'])}</td><td class="mono">${esc(r['CCCD'])}</td><td class="mono">${esc(r['Mã số BHXH'])}</td><td style="font-size:12px">${esc(r['Kỳ hồ sơ'])}</td></tr>`);
  const xi = d.xii.map(r => `<tr><td class="mono">${esc(r.sh)}</td><td><b>${esc(r.ten)}</b></td><td style="font-size:12px">${esc(r.o)}</td><td style="font-size:12px">${esc(r.luc)}</td></tr>`);
  const cb = d.can.map(r => `<tr><td class="mono">${esc(r.sh || '')}</td><td><b>${esc(r.ten)}</b></td><td style="font-size:12px">${esc(r.can)}</td></tr>`);
  return `<div class="page-head"><div><button class="btn" data-go="khach_hang">← Danh sách</button><h1 style="margin-top:8px">${esc(k.ten || k.ma)}</h1>
      <p><span class="mono">MST ${esc(k.mst)}</span> · kế toán ${esc(k.ke_toan || '–')}${k.ngung ? ' · <b>khách ngừng / giải thể</b>' : ''} · lập ${esc(luc(d.lap_luc))}</p></div></div>
    <h2 class="section-title">Thông tin khách hàng</h2>${qlBang(['Mục', 'Giá trị'], tt.map(([a, b]) => `<tr><td>${esc(a)}</td><td><b>${esc(b)}</b></td></tr>`))}
    <h2 class="section-title" style="margin-top:14px">Đối chiếu danh sách nhân viên 2026 ↔ hồ sơ BHXH: ${dc ? khDc(dc['Kết luận']) : '<span class="subtle">–</span>'}</h2>
    ${dc ? `<p>NV trong danh sách: <b>${so(dc['NV trong DSNV 2026'])}</b> · trích BHXH trong sổ: <b>${so(dc['NV trích BHXH trong sổ'])}</b> · người trong hồ sơ BHXH ${esc(dc['Hồ sơ BHXH dùng (năm)'])}: <b>${so(dc['Người trong hồ sơ BHXH'])}</b> ·
      có BHXH, thiếu trong DSNV: <b>${so(dc['Có BHXH, thiếu trong DSNV'])}</b> · trích BH nhưng chưa thấy hồ sơ: <b>${so(dc['Trích BH trong sổ, chưa thấy hồ sơ BHXH'])}</b></p>` : ''}
    ${ng.length ? qlBang(['Có trong hồ sơ BHXH, chưa có trong DSNV', 'Ngày sinh', 'CCCD', 'Mã BHXH', 'Kỳ'], ng) : ''}
    <h2 class="section-title" style="margin-top:14px">Nhân viên theo năm</h2>${qlBang(['Năm', 'Tổng người', 'Trong sổ XII', 'Có lương', 'Trích BHXH', 'Hồ sơ BHXH', 'Bảng lương khách gửi', 'Chỉ khớp tên'], nam, 'Chưa có dữ liệu nhân viên.')}
    <h2 class="section-title" style="margin-top:14px">Đã điền vào XII từ hồ sơ (${so(d.xii.length)} người)</h2>${qlBang(['Mã NV', 'Họ tên', 'Ô đã điền', 'Lúc'], xi, 'Chưa điền ô nào.')}
    <h2 class="section-title" style="margin-top:14px">Nhân viên cần khách bổ sung (${so(d.can.length)})</h2>${qlBang(['Mã NV', 'Họ tên', 'Cần bổ sung'], cb, 'Không còn ai thiếu.')}
    <h2 class="section-title" style="margin-top:14px">Hồ sơ lưu trữ đã đọc</h2>${qlBang(['Loại', 'Số tệp theo năm nội dung'], loaiTl, 'Chưa đọc hồ sơ của khách này.')}
    <h2 class="section-title" style="margin-top:14px">Danh sách nhân viên các năm (${so(d.nv.length)})</h2>
    <input id="hsTim" class="input" type="search" placeholder="Tìm tên, mã NV, năm…" style="width:100%;max-width:420px;margin-bottom:10px" autocomplete="off">
    ${qlBang(['Năm', 'Họ tên', 'Mã NV', 'Ngày sinh', 'CCCD', 'Mã BHXH', 'Lương (sổ)', 'Trích BH (sổ)', 'Hồ sơ BHXH', 'Lương khách gửi', 'Nghỉ việc'], nv)}
    <p class="subtle" style="margin-top:8px">${d.du_so ? 'Bạn xem đủ số giấy tờ (Quản trị / KTT).' : 'Số giấy tờ che còn 4 số cuối.'} Mỗi lần mở trang này được ghi vào nhật ký người xem.</p>`;
}
document.addEventListener('input', e => {
  if (!e.target || e.target.id !== 'hsTim') return;
  const t = e.target.value.trim().toLowerCase();
  $$('.hs-row').forEach(r => { r.hidden = !!t && !String(r.dataset.tim || '').includes(t); });
});
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#qlTaiKhoan')) hopTaiKhoan(); });

/* ---------------- Màn: Văn phòng AI (01/12/2026 chủ DN «Làm thật đi») ----------------
   Chỉ đọc: /api/v2/van_phong (báo cáo tổng mới nhất + đợt BOT + ô cần người + đèn ERP / XII) và /api/v2/van_phong/ban.
   Tên + tiến độ mọi kế toán hiện cho mọi người (chủ DN chọn); chi tiết bàn chỉ chính kế toán đó / KTT / quản trị. */
const VP = {d:null, luc:0, ban:'', ct:{}, chat:[]};
const vpTen = s => String(s || '').toLocaleLowerCase('vi').replace(/(^|\s)\S/g, c => c.toLocaleUpperCase('vi'));
const vpNgan = s => vpTen(s).split(' ').filter(Boolean).slice(-2).join(' ');
function vpHan() {   // hạn tờ khai GTGT tháng: ngày 20 tháng sau
  const n = new Date(), h = new Date(n.getFullYear(), n.getMonth(), 20, 23, 59);
  const t = n <= h ? h : new Date(n.getFullYear(), n.getMonth() + 1, 20, 23, 59);
  const thangKhai = t.getMonth() === 0 ? 12 : t.getMonth();
  return {ngay: Math.max(0, Math.ceil((t - n) / 864e5)), nhan: `tờ khai GTGT tháng ${thangKhai} · hạn ${String(t.getDate()).padStart(2, '0')}/${String(t.getMonth() + 1).padStart(2, '0')}`};
}
function vpVong(p) {
  const C = 2 * Math.PI * 19, mau = p >= 80 ? '#00A859' : p >= 60 ? '#1B59F3' : '#E2B33A';
  return `<svg class="vp-ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="none" stroke="#E7EDF8" stroke-width="5"/><circle cx="24" cy="24" r="19" fill="none" stroke="${mau}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(C * p / 100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 24 24)"/><text x="24" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#14224A">${p}%</text></svg>`;
}
function vpMat(a) {
  return `<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="25" fill="#EEF3FE"/><path d="M8 50c2-9 9-13 18-13s16 4 18 13z" fill="${a.ao}"/>
    ${a.dai ? `<path d="M13 31c-2-14 4-22 13-22s15 8 13 22l-4 4V22H17v13z" fill="${a.toc}"/>` : ''}
    <ellipse cx="26" cy="25" rx="10" ry="11.5" fill="${a.da}"/><path d="M15.5 23c0-8 4.5-12 10.5-12s10.5 4 10.5 12c-3-4-7-5.5-10.5-5.5S18.5 19 15.5 23z" fill="${a.toc}"/>
    <circle cx="22" cy="26" r="1.5" fill="#14224A"/><circle cx="30" cy="26" r="1.5" fill="#14224A"/><path d="M22.5 31c2 1.8 5 1.8 7 0" stroke="#B5523F" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <circle cx="41" cy="11" r="6.5" fill="#fff" stroke="#DCE6F5"/><path d="M38 11h6M41 8v6" stroke="${a.ao}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
}
// 03/12/2026 chủ DN: «Đổi tên thành viên đội AI là tên tiếng Việt của các AI XII» – tên ở bot_van_phong.py (DOI_AI), nhãn dưới hình là việc đang giữ
const VS_MAN = {mai:'Điều phối', an:'Hạch toán', ngan:'Đối chiếu', phuc:'Trích lương', khang:'Kho, khấu hao', tin:'Kết chuyển'};
// bàn kế toán nhìn từ trên: mặt bàn gỗ + vạch xanh logo, màn hình, người ngồi (tóc / áo đổi theo chỉ số cho khỏi giống nhau)
function vsBanVe(i) {
  const toc = ['#2B2340','#3A2433','#1E1A2E','#3A2A1E','#24202E'][i % 5], ao = ['#FFFFFF','#F4F8FF','#FFFFFF','#F2FBF6'][i % 4];
  return `<svg class="vs-desk-svg" viewBox="0 0 120 78" aria-hidden="true">
    <ellipse cx="60" cy="74" rx="52" ry="4" fill="#000" opacity=".06"/>
    <circle cx="60" cy="14" r="9" fill="${toc}"/><path d="M45 34c1-9 7-13 15-13s14 4 15 13z" fill="${ao}" stroke="#DCE6F5"/>
    <rect x="40" y="22" width="40" height="22" rx="3" fill="#14224A"/><rect x="43" y="25" width="34" height="16" rx="1.5" fill="#2F6BE8"/><path d="M43 37l9-6 7 4 8-7 10 6v7H43z" fill="#7FB2FF" opacity=".55"/>
    <rect x="6" y="42" width="108" height="30" rx="5" fill="#E9D3AE"/><rect x="6" y="42" width="108" height="7" rx="3" fill="#F5E6C8"/>
    <path d="M70 70c14-2 28-8 40-18v14q0 4-4 4z" fill="#00A859"/><rect x="88" y="30" width="7" height="13" rx="1" fill="#1B59F3"/><rect x="96" y="31" width="7" height="12" rx="1" fill="#1550D0"/>
    <circle cx="20" cy="36" r="7" fill="#3E9B5B"/><circle cx="16" cy="32" r="5" fill="#57B572"/><rect x="16" y="38" width="8" height="6" rx="1" fill="#C9A77A"/></svg>`;
}
// người trong phòng kính (sếp điều hành, lễ tân, soát xét, bàn giao)
function vsNguoi(k) {
  const m = {sep:['#1E1A2E','#14224A'], le_tan:['#2B2340','#00A859'], soat:['#3A2A1E','#1B59F3'], giao:['#3A2433','#E2B33A']}[k] || ['#222','#555'];
  return `<svg class="vs-ng" viewBox="0 0 70 48" aria-hidden="true"><rect x="4" y="30" width="62" height="14" rx="3" fill="#E9D3AE"/><rect x="22" y="18" width="26" height="14" rx="2" fill="#14224A"/><rect x="24" y="20" width="22" height="10" rx="1" fill="#2F6BE8"/>
    <circle cx="35" cy="8" r="6" fill="${m[0]}"/><path d="M26 22c0-6 4-9 9-9s9 3 9 9z" fill="${m[1]}"/><circle cx="58" cy="24" r="6" fill="#57B572"/><rect x="55" y="28" width="6" height="4" fill="#C9A77A"/></svg>`;
}
async function vpTai(ep) {
  if (!ep && VP.d && Date.now() - VP.luc < 60000) return VP.d;
  VP.d = await api('/api/v2/van_phong'); VP.luc = Date.now(); VP.ct = {};
  return VP.d;
}
// bản demo: robot của từng bước quy trình đứng trong đúng phòng của sơ đồ (nguồn: VP23_BUOC ở vp23.js)
const VS_PHONG_RB = {sep: ['Commander', 'TrolyCongty'], le_tan: ['Customer360', 'AccountingIntake', 'TroLyHoaDon'], soat: ['AccountingReview', 'MonthClose', 'TaxAdvisor', 'PostAudit', 'QualityControl'], giao: ['ReportAgent', 'OfficeWorker', 'PptMaker']};
function vsRobot(ng) {
  if (typeof vp23Robot !== 'function' || typeof VP23_RB === 'undefined') return '';
  const ds = (VS_PHONG_RB[ng] || []).filter(id => VP23_RB.has(id));
  return ds.length ? `<span class="vs-rbs">${ds.map(id => { const r = VP23_RB.get(id); return `<span class="vs-rbi" title="${esc(r.name)}">${vp23Robot(id, 'small', 'idle')}<b>${esc(r.nickname || r.name)}</b></span>`; }).join('')}</span>` : '';
}async function scrVanPhong() {
  let d; try { d = await vpTai(); } catch (e) { return `<div class="note-box warn">${ic('alert')} Chưa đọc được số liệu văn phòng: ${esc(e.message)}</div>`; }
  const t = d.tong, han = vpHan(), den = (TT && TT.den) || [];
  const hong = den.filter(x => x.muc === 'HONG').length, vang = den.filter(x => x.muc === 'VANG').length;
  const tongO = Math.max(1, t.so_cty * 10), td = Math.round(100 * (tongO - t.o_con) / tongO);
  if (!VP.ban && d.ban.length) { const toi = d.ban.find(b => b.dn && b.dn === (TOI && TOI.nguoi)); VP.ban = (toi || [...d.ban].sort((a, b) => a.tien_do - b.tien_do)[0]).ten; }
  const pill_ = (ok, ten, noi, muc) => `<span class="vp-pill" title="${esc(noi)}"><i class="vp-dot ${muc || (ok ? '' : 'do')}"></i>${esc(ten)}</span>`;
  const ban = d.ban.map(b => {
    const toi = b.dn && TOI && b.dn === TOI.nguoi, tongB = Math.max(1, b.may + b.nguoi);
    return `<button class="vp-desk ${toi ? 'toi' : ''}" type="button" data-vp-ban="${esc(b.ten)}" aria-pressed="${b.ten === VP.ban}">
      <span class="vp-desk-top">${vpVong(b.tien_do)}<span style="min-width:0"><b>${esc(vpTen(b.ten))}${toi ? ' · bàn của tôi' : ''}</b><span class="meta">${so(b.so_cty)} công ty · đủ việc T${vpMoc()}: ${so(b.du_t10)}</span></span></span>
      <span class="vp-chips">${b.cao ? `<span class="vp-chip err">${so(b.cao)} việc mức cao</span>` : ''}${b.o_con ? `<span class="vp-chip due">${so(b.o_con)} ô tháng còn việc</span>` : '<span class="vp-chip ok">Đủ việc</span>'}</span>
      <span class="vp-bar" title="Máy làm được ${b.may} · người phải làm ${b.nguoi}"><i style="width:${100 * b.may / tongB}%;background:#00A1F0"></i><i style="width:${100 * b.nguoi / tongB}%;background:#E2B33A"></i></span>
      <span class="meta">Máy làm được <b style="display:inline;color:#1546C0">${so(b.may)}</b> · người làm <b style="display:inline;color:#7A5A06">${so(b.nguoi)}</b></span>
    </button>`; }).join('');
  const maxNang = Math.max(1, ...d.viec_nang.map(v => v.so));
  const nang = d.viec_nang.map(v => `<div style="display:grid;grid-template-columns:minmax(110px,170px) 1fr 40px;gap:8px;align-items:center;font-size:13px"><span>${esc(v.ten)}</span><span class="vp-bar" style="height:10px"><i style="width:${100 * v.so / maxNang}%;background:linear-gradient(90deg,#00A859,#1B59F3)"></i></span><b class="num" style="text-align:right">${so(v.so)}</b></div>`).join('');
  const doi = d.doi_ai.map(a => `<div class="vp-agent">${vpMat(a)}<div style="min-width:0"><b>${esc(a.ten)}</b><div class="vai" title="${esc(a.buoc_ten.join(', '))}">${esc(a.vai)}</div>
      <div class="lam ${a.dang_lam ? '' : 'nghi'}">${a.dang_lam ? '<i class="vp-pulse"></i>' + esc(a.dang_lam) : `Chờ đợt việc · ${so(a.so_viec)} việc máy làm được`}</div></div></div>`).join('');
  const cho = d.cho_nguoi.map((x, i) => `<button type="button" data-vp-cho="${i}"><b>${esc(x.viec)} · ${esc(x.so)} · ${ky(x.ky)}</b><span>${esc(x.ly_do || (x.viec_can_lam || []).join('; ') || 'Cần người xử lý')}</span></button>`).join('')
    || '<p class="vp-note">Không có ô nào chờ người ở đợt gần nhất.</p>';
  const feed = d.su_kien.map(x => `<div><time>${esc(luc(x.luc).slice(5).replace('-', '/'))}</time><span style="min-width:0">${esc(x.noi)}</span></div>`).join('') || '<p class="vp-note">Chưa có tin.</p>';
  if (!VP.chat.length) VP.chat.push(['ai', vpChao(d)]);
  // 01/12/2026 chủ DN: «thiết kế lại giao diện theo phong cách như hình» – sàn văn phòng nhìn từ trên: các phòng kính, bàn kế toán, buồng Đội AI
  const canNguoi = d.cho_nguoi.length, hdCho = d.cho_nguoi.filter(x => /hoá đơn|hóa đơn/i.test(x.viec)).length;
  const chuyen = { dh: d.dot_dang_chay ? 'Đang chạy đợt' : 'Chờ đợt việc', tn: hdCho ? hdCho + ' ô hoá đơn chờ tải' : 'Nhận tệp hoá đơn, sổ phụ', sx: canNguoi ? canNguoi + ' ô chờ người duyệt' : 'Không có ô chờ', bg: 'Báo cáo & tệp cho kế toán' };
  // 03/12/2026 chủ DN gửi ảnh mẫu «Thiết kế lại giao diện BOT TỔNG đúng hình này»: khung vàng ngọc trai, biển xanh viền vàng, bàn kế toán 3 cột,
  // Đội AI 6 robot. Nhân vật = hình cắt từ chính ảnh mẫu (vp_ban / vp_phong / vp_ai.webp); tên, %, số việc mức cao là số thật đè lên trên.
  const phongI = {sep:0, le_tan:1, soat:2, giao:3};
  const phong = (k, ten, go_, q, nd, ng) => `<button type="button" class="vs-room vs-${k}" data-go="${go_}" ${q ? `data-q='${esc(JSON.stringify(q))}'` : ''}><span class="vs-sign">${ten}</span><i class="vs-rimg" style="--i:${phongI[ng] || 0}" aria-hidden="true"></i><span class="vs-room-nd">${nd}</span>${vsRobot(ng)}</button>`;
  const boDau = x => String(x || '').toLocaleLowerCase('vi').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  const hinhBan = {'minh an':0, 'thu binh':1, 'ngoc chau':2};
  const xep = d.ban.map((b, i) => { const k = hinhBan[boDau(vpNgan(b.ten))]; return {b, h: k === undefined ? -1 : k, i}; });
  const daDung = new Set(xep.filter(x => x.h >= 0).map(x => x.h)); let conLai = [...Array(10).keys()].filter(n => !daDung.has(n));
  xep.forEach(x => { if (x.h < 0) x.h = conLai.length ? conLai.shift() : x.i % 10; });
  xep.sort((a, b) => a.h - b.h || a.i - b.i);
  const ban2 = xep.map(({b, h}) => {
    const toi = b.dn && TOI && b.dn === TOI.nguoi;
    return `<button class="vs-desk ${toi ? 'toi' : ''}" type="button" data-vp-ban="${esc(b.ten)}" aria-pressed="${b.ten === VP.ban}" title="${esc(vpTen(b.ten))}: ${b.so_cty} công ty · còn ${b.o_con} ô tháng · ${b.cao} việc mức cao · máy làm được ${b.may}, người ${b.nguoi}">
      <i class="vs-dimg" style="--c:${h % 5};--r:${Math.floor(h / 5)}" aria-hidden="true"></i><span class="vs-plate">${esc(vpNgan(b.ten))} • ${b.tien_do}%</span>${b.cao ? `<span class="vs-flag">${so(b.cao)}</span>` : ''}</button>`; }).join('');
  const aiI = {mai:0, an:1, ngan:2, phuc:3, khang:4, tin:5};
  const cub = d.doi_ai.map((a, i) => `<div class="vs-cub ${a.dang_lam ? 'lam' : ''}" title="${esc(a.vai)} – ${esc(a.dang_lam || 'chờ đợt việc · ' + a.so_viec + ' việc máy làm được')}"><span class="vs-cub-ten">${esc(a.ten)}</span>
      <i class="vs-aimg" style="--i:${aiI[a.ma] === undefined ? i % 6 : aiI[a.ma]}" aria-hidden="true"></i><span class="vs-mon">${a.dang_lam ? '<i class="vp-pulse"></i>' : ''}${esc(VS_MAN[a.ma] || a.vai)}</span></div>`).join('');
  const hanNgay = (han.nhan.match(/hạn (\d\d\/\d\d)/) || [])[1] || '';
  return `<div class="vp">
    <section class="vs" aria-label="Văn phòng AI Ánh Mai">
      <div class="vs-wall">
        <div class="vs-brand"><img src="giao_dien/logo.png" alt="" width="58" height="58"><div><h1>VĂN PHÒNG AI ÁNH MAI</h1><i class="vs-swoosh"></i>
          <p>Chào ${esc(d.toi.ten)} · ${esc(d.toi.vai_tro)} · số bàn theo báo cáo tổng ${esc(luc(d.bao_cao.luc))}</p></div></div>
        <div class="vs-led" role="group" aria-label="Bảng số liệu">
          <div><b class="num" style="color:#1B59F3">${so(t.so_cty)}</b><small>Công ty${d.khach_ngung ? ' · ' + so(d.khach_ngung) + ' ngừng' : ''}</small></div>
          <div><b class="num" style="color:#00A859">${td}%</b><small>Tiến độ T1–T${vpMoc()}</small></div>
          <div><b class="num" style="color:#E5484D">${so(t.cao)}</b><small>Việc mức cao</small></div>
          <div><b class="num" style="color:#B8860B">${so(d.so_cho_nguoi)}</b><small>Ô chờ người</small></div>
        </div>
        <div class="vs-side"><div class="vs-han" title="Còn ${han.ngay} ngày đến ${esc(han.nhan)}">${ic('calendar')}<span>Hạn kê khai GTGT • <b class="num">${esc(hanNgay)}</b></span><small>còn ${han.ngay} ngày</small></div>
          <div class="vp-den">${pill_(d.he_thong.erp.ok, 'ERP', d.he_thong.erp.noi)}${pill_(d.he_thong.xii.ok, 'XII máy chủ', d.he_thong.xii.noi)}${pill_(!hong, hong ? 'BOT · ' + hong + ' hỏng' : vang ? 'BOT · ' + vang + ' chú ý' : 'BOT tốt', 'Đèn các bot trên máy chủ – xem Trạm và kết nối', hong ? 'do' : vang ? 'vang' : '')}</div></div>
      </div>
      <div class="vs-floor">
        ${phong('dh', 'ĐIỀU HÀNH', 'bao_cao', null, chuyen.dh, 'sep')}
        ${phong('tn', 'TIẾP NHẬN', 'tao_dot', null, chuyen.tn, 'le_tan')}
        <div class="vs-hall">${ban2 || '<p class="vp-note">Chưa có báo cáo tổng.</p>'}<p class="vs-cap"><span>Bấm bàn để xem công ty và công việc</span></p></div>
        <div class="vs-ai"><span class="vs-sign">ĐỘI AI</span><div class="vs-cubs">${cub}</div><button type="button" class="vs-go" data-go="tao_dot">${ic('plus')} Giao việc cho Đội AI</button></div>
        ${phong('sx', 'SOÁT XÉT', 'hang_doi', d.tien_do_dot.dot ? {dot:d.tien_do_dot.dot, xem:'can_nguoi'} : null, chuyen.sx, 'soat')}
        ${phong('bg', 'BÀN GIAO', 'bao_cao', null, chuyen.bg, 'giao')}
      </div>
      <div class="vp-legend vs-legend"><span>Tên bàn • % tiến độ ô tháng T1–T${vpMoc()}</span><span><i style="background:#E5484D;border-radius:999px"></i>số việc mức cao</span><span><i class="vp-pulse" style="display:inline-block"></i>AI đang làm</span></div>
    </section>
    <div class="vp-main">
      <div class="vp-col">
        <section class="vp-box vp-detail" id="vpBan" aria-live="polite"><p class="vp-note">Đang tải bàn…</p></section>
        <section class="vp-box"><div class="vp-h"><h2>Việc tồn nhiều nhất tháng ${vpMoc()} <small>· số công ty</small></h2></div><div style="display:flex;flex-direction:column;gap:8px">${nang || '<p class="vp-note">Không có.</p>'}</div></section>
      </div>
      <div class="vp-col">
        <section class="vp-box"><div class="vp-h"><h2>Chờ người xử lý <small>· ${so(d.so_cho_nguoi)} ô</small></h2>${d.tien_do_dot.dot ? `<button class="btn-link" data-go="hang_doi" data-q='${esc(JSON.stringify({dot:d.tien_do_dot.dot, xem:'can_nguoi'}))}'>Mở đợt ${ic('chevron')}</button>` : ''}</div>
          <div class="vp-cho">${cho}</div><p class="vp-note">Đăng nhập, mã xác nhận, tải tay và xác nhận ghi sổ thật là việc của người – máy không làm thay.</p></section>
        <section class="vp-box"><div class="vp-h"><h2>Hỏi Trợ lý AI</h2><small>trả lời từ số liệu trên trang</small></div>
          <div class="vp-chat" id="vpChat"></div>
          <div class="vp-sugg" id="vpGoiY"><button type="button">Bàn nào chậm nhất?</button><button type="button">Việc gì tồn nhiều nhất?</button><button type="button">Máy đang làm gì?</button><button type="button">Ô nào chờ người?</button></div>
          <form class="vp-ask" id="vpHoi"><input id="vpCau" autocomplete="off" maxlength="200" placeholder="Hỏi về một kế toán, việc tồn, hạn thuế…" aria-label="Câu hỏi cho Trợ lý AI"><button class="btn primary" type="submit">Gửi</button></form></section>
        <section class="vp-box"><div class="vp-h"><h2>Dòng sự kiện</h2><small>tin của BOT</small></div><div class="vp-feed">${feed}</div></section>
      </div>
    </div></div>`;
}
function vpChao(d) {
  const cham = [...d.ban].sort((a, b) => a.tien_do - b.tien_do)[0], h = vpHan();
  return `Chào ${d.toi.ten}. Còn ${h.ngay} ngày đến ${h.nhan}.` + (cham ? ` Bàn ${vpNgan(cham.ten)} đang thấp nhất (${cham.tien_do}%, ${cham.cao} việc mức cao).` : '') + (d.so_cho_nguoi ? ` Có ${d.so_cho_nguoi} ô chờ người xử lý.` : '');
}
function vpTraLoi(q) {
  const d = VP.d; if (!d) return 'Chưa có số liệu.';
  const s = q.toLocaleLowerCase('vi'), bo = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const ban = d.ban.find(b => vpTen(b.ten).split(' ').slice(-1)[0].length > 1 && bo(s).includes(bo(vpNgan(b.ten).toLocaleLowerCase('vi')))) ||
              d.ban.find(b => bo(s).split(/\s+/).includes(bo(vpTen(b.ten).split(' ').slice(-1)[0].toLocaleLowerCase('vi'))));
  if (ban) return `Bàn ${vpTen(ban.ten)}: ${ban.so_cty} công ty, đủ việc T${vpMoc()} ${ban.du_t10}, còn ${ban.o_con} ô tháng còn việc (tiến độ ${ban.tien_do}%). Việc mức cao ${ban.cao}, trung bình ${ban.tb}, thấp ${ban.thap}. Máy làm được ${ban.may} ô, người phải làm ${ban.nguoi} ô.`;
  if (/chậm|thấp|kém|ít nhất|tệ/.test(s)) { const x = [...d.ban].sort((a, b) => a.tien_do - b.tien_do).slice(0, 3); return 'Ba bàn tiến độ thấp nhất:\n' + x.map(b => `• ${vpTen(b.ten)}: ${b.tien_do}% – còn ${b.o_con} ô, ${b.cao} việc mức cao`).join('\n'); }
  if (/cao|gấp|ưu tiên|nhiều việc/.test(s)) { const x = [...d.ban].sort((a, b) => b.cao - a.cao).slice(0, 3); return 'Nhiều việc mức cao nhất:\n' + x.map(b => `• ${vpTen(b.ten)}: ${b.cao} việc mức cao`).join('\n'); }
  if (/tồn|việc gì|thiếu|lỗi/.test(s)) return 'Việc tồn nhiều nhất tháng ' + vpMoc() + ' (số công ty):\n' + d.viec_nang.map(v => `• ${v.ten}: ${v.so}`).join('\n');
  if (/máy|bot|đang làm|(^|\s)ai(\s|$)/.test(s)) return (d.dot_dang_chay ? `Đang chạy đợt ${d.tien_do_dot.dot}: ${d.tien_do_dot.tom_tat || ''}` : `Chưa có đợt nào đang chạy. Đợt gần nhất ${d.tien_do_dot.dot || '–'}: ${d.tien_do_dot.tom_tat || ''}`) +
    '\nViệc máy làm được theo nhân viên AI:\n' + d.doi_ai.filter(a => a.buoc.length).map(a => `• ${a.ten} (${a.vai}): ${a.so_viec}`).join('\n');
  if (/chờ|người|duyệt|cần/.test(s)) return d.so_cho_nguoi ? `Có ${d.so_cho_nguoi} ô chờ người ở đợt ${d.tien_do_dot.dot}. Ví dụ:\n` + d.cho_nguoi.slice(0, 3).map(x => `• ${x.so} ${ky(x.ky)} – ${x.viec}`).join('\n') + '\nBấm vào ô trong khung «Chờ người xử lý» để làm.' : 'Không có ô nào chờ người.';
  if (/hạn|thuế|nộp|tờ khai/.test(s)) { const h = vpHan(); return `Còn ${h.ngay} ngày đến ${h.nhan}.`; }
  if (/tổng|chung|toàn bộ|tình hình/.test(s)) { const t = d.tong; return `${t.so_cty} công ty, ${t.du_t10} đủ việc T${vpMoc()}, còn ${t.o_con} ô tháng còn việc, ${t.cao} việc mức cao. Máy làm được ${t.may} ô, người ${t.nguoi} ô.`; }
  return 'Trợ lý AI trả lời được: tình hình chung, bàn chậm nhất, việc mức cao, việc tồn nhiều nhất, máy đang làm gì, ô chờ người, hạn thuế, hoặc gõ tên một kế toán (ví dụ «Minh An»).';
}
function vpVeChat() { const c = $('#vpChat'); if (!c) return; c.innerHTML = VP.chat.map(([ai, t]) => `<div class="vp-msg ${ai === 'ai' ? 'ai' : 'toi'}">${esc(t)}</div>`).join(''); c.scrollTop = c.scrollHeight; }
function vpHoi(q) { q = String(q || '').trim(); if (!q) return; VP.chat.push(['toi', q], ['ai', vpTraLoi(q)]); if (VP.chat.length > 40) VP.chat.splice(1, VP.chat.length - 40); vpVeChat(); }
async function vpVeBan() {
  const k = $('#vpBan'); if (!k || !VP.ban) return;
  const b = (VP.d.ban || []).find(x => x.ten === VP.ban);
  let ct = VP.ct[VP.ban];
  if (!ct) { k.innerHTML = `<p class="vp-note">Đang tải bàn ${esc(vpTen(VP.ban))}…</p>`;
    try { ct = await api('/api/v2/van_phong/ban?' + new URLSearchParams({ten:VP.ban})); } catch (e) { ct = {loi: e.status === 403 ? 'Chỉ kế toán phụ trách, kế toán trưởng và quản trị xem được danh sách việc của bàn này.' : e.message}; }
    VP.ct[VP.ban] = ct; if (!$('#vpBan') || VP.ban !== (b && b.ten)) return; }
  const dau = `<div class="vp-h"><h2>Bàn ${esc(vpTen(VP.ban))} <small>· ${b ? `${so(b.so_cty)} công ty · tiến độ ${b.tien_do}% · ${so(b.cty_con_viec)} công ty còn việc` : ''}</small></h2>${coQuyen('dot.chi_xem') ? `<button class="btn-link" data-go="tao_dot">${ic('plus')} Tạo đợt cho bàn này</button>` : ''}</div>`;
  if (ct.loi) { k.innerHTML = dau + `<p class="vp-note">${esc(ct.loi)}</p>`; return; }
  // 04/12/2026 chủ DN «Có, thêm nút»: xác nhận «Không phát sinh» cả tháng ngay trên bàn (ghi HDDT_CV_XacNhan của sổ, XII / ERP / báo cáo cùng đọc)
  const ghiDuoc = coQuyen('dot.chi_xem');
  k.innerHTML = dau + `<div class="vp-tw"><table><thead><tr><th>Công ty</th><th>Tháng còn việc</th><th>Việc chính</th><th>Mức cao</th><th>Máy làm được</th>${ghiDuoc ? '<th>Xác nhận</th>' : ''}</tr></thead><tbody>
    ${ct.cong_ty.map((c, i) => `<tr><td><b>${esc(c.ten_cty)}</b><div class="mono" style="font-size:11.5px;color:#5B6A8C">${esc(c.so)}</div></td><td>${esc(c.thang.join(', ')) || '–'}${(c.kps || []).length ? `<div style="font-size:11.5px;color:#1f6b4a">KPS: ${c.kps.map(t => 'T' + t).join(', ')}</div>` : ''}</td><td>${c.viec.map(v => `${esc(v.ten)}${v.so > 1 ? ' ×' + v.so : ''}`).join('<br>') || '–'}</td><td>${c.cao ? `<span class="vp-chip err">${c.cao}</span>` : '–'}</td><td>${c.may ? `<span class="vp-chip ai">${c.may} việc</span>` : '–'}</td>${ghiDuoc ? `<td><button type="button" class="btn small" data-vp-kps="${i}">Xác nhận…</button>${(c.xn || []).length ? `<div style="font-size:11.5px;color:#1f6b4a;margin-top:3px">${c.xn.length} đã xác nhận</div>` : ''}</td>` : ''}</tr>`).join('') || `<tr><td colspan="${ghiDuoc ? 6 : 5}">Không còn việc.</td></tr>`}
    </tbody></table></div><p class="vp-note">Theo báo cáo tổng lúc ${esc(luc(ct.bao_cao_luc))}${ct.an_theo_xac_nhan ? `, đã bỏ ${so(ct.an_theo_xac_nhan)} việc người xác nhận sau giờ đó` : ''}${ct.an_khong_phat_sinh ? `, bỏ ${so(ct.an_khong_phat_sinh)} việc của tháng không phát sinh / tạm ngừng` : ''}. Khách đã đánh dấu giải thể / ngừng không hiện.${ct.xn_loi ? ' ' + esc(ct.xn_loi) : ''}</p>`;
  $$('[data-vp-kps]').forEach(n => n.onclick = () => vpKps(ct.cong_ty[+n.dataset.vpKps]));
}
// 04/12/2026 chủ DN «trên bàn này cho lựa chọn thêm công việc còn đang cảnh báo – xác nhận»:
// chọn từng việc (Đã xong / Không phát sinh), hoặc cả tháng không phát sinh; huỷ xác nhận đã có. Ghi HDDT_CV_XacNhan của sổ.
const VP_MA_TEN = {CA_THANG:'Cả tháng', TAI_HD:'Tải hoá đơn', HT_HD:'Hạch toán hoá đơn', SO_PHU:'Sổ phụ ngân hàng', GIA_XUAT:'Giá vốn / giá xuất', GIA_THANH:'Giá thành',
  KHAU_HAO:'Khấu hao', LUONG:'Trích lương', CT_LUONG:'Kiểm tra lương / BH / TNCN', KT_GTGT:'Khấu trừ GTGT', KC_LAI_LO:'Kết chuyển lãi lỗ', KHOA_SO:'Khoá sổ'};
function vpKps(c) {
  if (!c) return;
  const ds = c.ds || [], xn = c.xn || [], ten = Object.assign({}, VP_MA_TEN);
  ds.forEach(g => { if (g.ma !== 'CA_THANG') ten[g.ma] = g.ten.join(' / '); });
  const nhan = t => t ? 'T' + t : 'Cả năm';
  const con = new Set(ds.filter(g => g.t).map(g => g.t)), kps = new Set(c.kps || []);
  const moc = Math.max(vpMoc(), ...con, ...kps);
  const o = [];
  for (let t = 1; t <= Math.min(12, moc); t++) o.push(`<label style="display:inline-flex;gap:4px;align-items:center;min-width:92px;margin:3px 0"><input type="checkbox" value="${t}">T${t}${kps.has(t) ? ' <small style="color:#1f6b4a">(đã KPS)</small>' : con.has(t) ? '' : ' <small class="subtle">(không còn việc)</small>'}</label>`);
  const dong = 'display:flex;gap:8px;align-items:flex-start;padding:5px 2px;border-bottom:1px solid #EEF1F6';
  const viecHtml = ds.map((g, i) => `<label style="${dong}"><input type="checkbox" data-kv="${i}" style="margin-top:3px">
      <span><b>${nhan(g.t)}</b> · ${esc(g.ten.join(' / '))}${g.cao ? ' <span class="vp-chip err">cao</span>' : ''}${g.ma === 'CA_THANG' ? ' <small class="subtle">(xác nhận = cả tháng)</small>' : ''}${g.t ? '' : ' <small class="subtle">(xác nhận = luôn luôn)</small>'}
      ${g.sl ? `<div class="subtle" style="font-size:12px">${esc(g.sl)}</div>` : ''}</span></label>`).join('');
  const xnHtml = xn.map((x, i) => `<label style="${dong}"><input type="checkbox" data-kx="${i}" style="margin-top:3px">
      <span><b>${nhan(x.t)}</b> · ${esc(ten[x.ma] || x.ma)} · <b style="color:#1f6b4a">${x.tt === 'KPS' ? 'Không phát sinh' : 'Đã xong'}</b>
      <div class="subtle" style="font-size:12px">${esc(x.nguoi || '')} (${esc(x.nguon || '')}) ${esc(String(x.luc || '').replace('T', ' '))}${x.ly_do ? ' – ' + esc(x.ly_do) : ''}</div></span></label>`).join('');
  modal(`${c.ten_cty} · Xác nhận việc`, `<p class="subtle" style="margin:0 0 6px">Sổ <b class="mono">${esc(c.so)}</b>. Việc được xác nhận thôi hiện trên UNESCO XII, ERP, BOT TỔNG và báo cáo công việc (ghi vào bảng xác nhận chung của sổ, có người, giờ, lý do; huỷ được).</p>
    <h3 class="section-title" style="font-size:15px;margin:8px 0 4px">Việc đang cảnh báo <small class="subtle">· ${so(ds.length)} việc</small></h3>
    ${ds.length ? `<div id="kpsViec" style="max-height:260px;overflow:auto;border:1px solid #E3E8F0;border-radius:8px;padding:2px 8px">${viecHtml}</div>
    <div class="actions" style="justify-content:flex-start;margin:4px 0 6px;flex-wrap:wrap;align-items:center">
      <button type="button" class="btn small" id="kpsVHet">Chọn tất cả</button><button type="button" class="btn small" id="kpsVBo">Bỏ chọn</button>
      <span style="margin-left:8px">Xác nhận là:</span>
      <label><input type="radio" name="kpsTT" value="XONG" checked> Đã xong / đã xử lý</label>
      <label><input type="radio" name="kpsTT" value="KPS"> Không phát sinh</label></div>` : '<p class="subtle">Không còn việc cảnh báo.</p>'}
    <h3 class="section-title" style="font-size:15px;margin:10px 0 4px">Hoặc: cả tháng không phát sinh</h3>
    <div id="kpsThang" style="display:flex;flex-wrap:wrap;gap:2px 8px;margin:4px 0">${o.join('')}</div>
    <label class="field">Lý do / căn cứ <input id="kpsLyDo" maxlength="500" placeholder="Bắt buộc khi ghi – ví dụ: đã kiểm, công ty tạm ngừng, không hoá đơn, không lương"></label>
    ${xn.length ? `<h3 class="section-title" style="font-size:15px;margin:10px 0 4px">Đã xác nhận <small class="subtle">· tick để huỷ</small></h3>
    <div id="kpsDaXn" style="max-height:200px;overflow:auto;border:1px solid #E3E8F0;border-radius:8px;padding:2px 8px">${xnHtml}</div>` : ''}
    <div class="actions" style="flex-wrap:wrap">
      <button type="button" class="btn" id="kpsDong">Đóng</button>
      ${xn.length ? '<button type="button" class="btn" id="kpsHuy">Huỷ xác nhận đã chọn</button>' : ''}
      <button type="button" class="btn primary" id="kpsGhi">Ghi xác nhận</button>
    </div>`);
  const vh = $('#kpsVHet'), vb = $('#kpsVBo');
  if (vh) vh.onclick = () => $$('#kpsViec input').forEach(x => x.checked = true);
  if (vb) vb.onclick = () => $$('#kpsViec input').forEach(x => x.checked = false);
  $('#kpsDong').onclick = close;
  const gui = async (than, nut) => {
    nut.disabled = true;
    try { const r = await api('/api/v2/van_phong/kps', Object.assign({so:c.so}, than)); toast(r.noi); close(); delete VP.ct[VP.ban]; vpVeBan(); }
    catch (e) { toast(e.message); nut.disabled = false; }
  };
  $('#kpsGhi').onclick = e => {
    const thang = [...$$('#kpsThang input:checked')].map(x => +x.value);
    const viec = [...$$('#kpsViec input:checked')].map(x => ds[+x.dataset.kv]).map(g => ({t:g.t, ma:g.ma}));
    const ly_do = $('#kpsLyDo').value.trim(), tt = (document.querySelector('input[name="kpsTT"]:checked') || {}).value || 'XONG';
    if (!thang.length && !viec.length) { toast('Chọn ít nhất một việc hoặc một tháng.'); return; }
    if (ly_do.length < 3) { toast('Ghi lý do / căn cứ trước khi xác nhận.'); $('#kpsLyDo').focus(); return; }
    gui({thang, viec, trang_thai:tt, ly_do}, e.currentTarget);
  };
  const h = $('#kpsHuy');
  if (h) h.onclick = e => {
    const viec = [...$$('#kpsDaXn input:checked')].map(x => xn[+x.dataset.kx]).map(x => ({t:x.t, ma:x.ma}));
    if (!viec.length) { toast('Tick các xác nhận cần huỷ.'); return; }
    gui({viec, huy:true, ly_do:$('#kpsLyDo').value.trim()}, e.currentTarget);
  };
}
function vpSauVe() {
  vpVeChat(); vpVeBan();
  $$('[data-vp-ban]').forEach(b => b.onclick = () => { VP.ban = b.dataset.vpBan; $$('[data-vp-ban]').forEach(x => x.setAttribute('aria-pressed', x === b)); vpVeBan(); if (innerWidth < 1100) $('#vpBan').scrollIntoView({behavior:'smooth', block:'start'}); });
  $$('[data-vp-cho]').forEach(b => b.onclick = () => { const o = VP.d.cho_nguoi[+b.dataset.vpCho]; if (o) { CN_DOT = null; moO(o); } });
  const f = $('#vpHoi'); if (f) f.onsubmit = e => { e.preventDefault(); vpHoi($('#vpCau').value); $('#vpCau').value = ''; };
  const g = $('#vpGoiY'); if (g) g.onclick = e => { const b = e.target.closest('button'); if (b) vpHoi(b.textContent); };
}
async function vpLamMoi() {
  if (document.activeElement && document.activeElement.id === 'vpCau') return;   // không làm mất câu đang gõ
  if (Date.now() - VP.luc < 60000) return;
  try { await vpTai(true); } catch (e) { return; }
  if (ROUTE.man === 'van_phong') ve();
}

/* ---------------- Vẽ ---------------- */
let VE_LUOT = 0;   // 29/11/2026: mỗi lần vẽ một số lượt; trang chậm (Sổ phụ, Nhật ký) trả về muộn không đè lên trang người đã chuyển sang
/* ---------------- 05/12/2026 chủ DN: màn «Theo dõi tiến độ công việc» ----------------
   Cần làm → kế toán mở thẳng XII làm → «Đã làm xong» → máy xếp lịch chạy lại ô (bot_tien_do.py, mỗi 2 phút khi rảnh)
   → Hoàn thành; còn lỗi → «Chưa hoàn thành – làm lại». Hướng dẫn trên thẻ chỉ một dòng; chi tiết trong hộp xử lý (nút «Chi tiết»). */
const TDO = {tu:'', den:'', nv:'', d:null};
function tdoNgan(o) {
  const hd = o.ma_viec === 'tai_hd' ? hdLyDoChinh(o) : null;
  if (hd) return hd.tieu_de;
  const h = huongDan(o); if (h) return h.thieu;
  return String(o.ly_do || '').split(/(?<=[.:;])\s/)[0].slice(0, 140) || 'Máy dừng – mở chi tiết để xem.';
}
function tdoThe(x, cot) {
  const o = x.o || x, k = esc([x.so, x.ma_viec, x.ky].join('|'));
  const dau = `<div style="font-weight:700" class="mono">${esc(x.so)}</div><div><b>${esc(x.viec || o.viec || '')}</b> · ${ky(x.ky)}</div>`;
  const nut = (laMo, laLam, laHuy) => `<div class="actions" style="justify-content:flex-start;flex-wrap:wrap;gap:4px;margin-top:6px">
      ${laMo ? `<a class="btn small primary" href="${xiiLink(x)}" title="Mở UNESCO XII đúng sổ, tháng, việc">Mở XII</a>` : ''}
      ${laLam ? `<button class="btn small" data-tdo-lam="${k}">${cot === 'chua_xong' ? 'Làm lại xong' : 'Đã làm xong'}</button>` : ''}
      ${x.o || cot === 'can_lam' ? `<button class="btn small" data-tdo-ct="${k}">Chi tiết</button>` : ''}
      ${laHuy ? `<button class="btn small" data-tdo-huy="${k}">Huỷ</button>` : ''}</div>`;
  let than = '';
  if (cot === 'can_lam') than = `<div class="subtle" style="margin-top:4px">${esc(tdoNgan(o))}</div>${nut(true, true, false)}`;
  else if (cot === 'cho_may') than = `<div class="subtle" style="margin-top:4px">${esc(x.tt_ten)} · ${esc(x.ten || x.nguoi)} ${esc(String(x.luc_da_lam || '').slice(5, 16).replace('T', ' '))}${x.lan_lam > 1 ? ' · lần ' + x.lan_lam : ''}</div>
      ${x.ngoai_pham_vi ? `<div class="note-box warn" style="margin-top:4px;font-size:12px">${esc(x.ngoai_pham_vi)}</div>` : ''}${nut(false, false, x.tt === 'CHO_CHAY')}`;
  else if (cot === 'chua_xong') than = `<div class="subtle" style="margin-top:4px">Máy chạy lại ${esc(String(x.luc_xong || '').slice(5, 16).replace('T', ' '))}: ${esc(tdoNgan({ly_do: x.ly_do_moi, ma_viec: x.ma_viec}))}</div>${nut(true, true, false)}`;
  else than = `<div class="subtle" style="margin-top:4px">✔ ${esc(String(x.luc_xong || '').slice(5, 16).replace('T', ' '))} · ${esc(x.ten || x.nguoi || '')}</div>`;
  return `<div class="card" style="padding:10px;margin:0 0 8px">${dau}${than}</div>`;
}
async function scrTienDo() {
  if (!TDO.tu) { const n = new Date(); const t = kyCua(new Date(n.getFullYear(), n.getMonth() - 1, 1)); TDO.tu = t; TDO.den = t; }
  let d;
  try { d = await api('/api/v2/tien_do?' + new URLSearchParams({tu_ky:TDO.tu, den_ky:TDO.den, nhan_vien:TDO.nv})); }
  catch (e) { return `<div class="page-head"><h1>Theo dõi tiến độ</h1></div><p class="note-box warn">${esc(e.message)}</p>`; }
  TDO.d = d;
  const COT = [['can_lam', 'Cần làm', 'Máy dừng, chờ kế toán'], ['cho_may', 'Đã làm – chờ máy chạy lại', 'Tự chạy lại mỗi 2 phút khi rảnh'],
    ['chua_xong', 'Chưa hoàn thành – làm lại', 'Máy chạy lại vẫn còn lỗi'], ['hoan_thanh', 'Hoàn thành', '7 ngày gần nhất']];
  const l = d.lich || {};
  return `<div class="page-head"><div><h1>Theo dõi tiến độ công việc</h1>
      <p>Cần làm → <b>Mở XII</b> làm → <b>Đã làm xong</b> → máy tự chạy lại ô → <b>Hoàn thành</b>, còn lỗi thì sang <b>Chưa hoàn thành</b> để làm lại.</p></div></div>
    <div class="actions" style="justify-content:flex-start;flex-wrap:wrap;align-items:center;gap:8px">
      <label>Từ <input type="month" id="tdoTu" value="${esc(TDO.tu)}"></label><label>đến <input type="month" id="tdoDen" value="${esc(TDO.den)}"></label>
      ${d.xem_het ? `<select id="tdoNv"><option value="">Tất cả kế toán</option>${d.nhan_vien.map(([k, t]) => `<option value="${esc(k)}" ${k === TDO.nv ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>` : ''}
      <button class="btn" id="tdoLai">${ic('refresh')} Làm mới</button>
      <span class="subtle">Lịch chạy lại: ${l.dot_dang_chay ? 'đang có đợt chạy – ô chờ sẽ chạy khi xong' : 'rảnh'}${l.luc ? ' · lượt gần nhất ' + esc(l.luc.slice(11, 16)) : ''}${l.loi ? ' · ' + esc(l.loi) : ''}</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,minmax(240px,1fr));gap:12px;overflow-x:auto;margin-top:10px">
      ${COT.map(([k, t, p]) => `<section><h3 class="section-title" style="font-size:15px;margin:0">${esc(t)} <span class="pill">${so(d.cot[k].length)}</span></h3>
        <p class="subtle" style="margin:0 0 6px;font-size:12px">${esc(p)}</p>${d.cot[k].slice(0, 200).map(x => tdoThe(x, k)).join('') || '<p class="subtle">Không có.</p>'}</section>`).join('')}
    </div>
    ${await tdoSauDot()}
    <p class="subtle" style="margin-top:8px">Nút «Mở XII» cần cài một lần trên máy kế toán: <a href="/tai/cai_mo_xii.cmd">tải CAI_MO_XII.cmd</a>, bấm đúp.</p>`;
}
/* 05/12/2026 4-D/4-E: phân loại ô còn lại sau đợt (phan_loai_o.py) – máy tự chạy lại / thiết lập sổ một lần / chờ khách / chờ kế toán / xung đột */
async function tdoSauDot() {
  let s;
  try { s = await api('/api/v2/sau_dot'); } catch (e) { return ''; }
  const NH = ['MAY', 'THIET_LAP', 'KHACH', 'KE_TOAN', 'XUNG_DOT'], ten = s.ten_nhom || {}, dem = s.dem || {};
  const nguoi = NH.slice(1).reduce((a, k) => a + (dem[k] || 0), 0);
  const pa = (s.phuong_an || []).filter(t => t.nhom !== 'KHONG_AP_DUNG');
  const tl = Object.entries(s.thiet_lap_so || {}).sort((a, b) => a[0].localeCompare(b[0]));
  return `<section class="card" style="margin-top:14px;padding:12px">
      <h3 class="section-title" style="margin:0">Phân tích sau đợt <span class="mono subtle">${esc(s.dot || '')}</span> <span class="subtle" style="font-size:12px">${esc(String(s.luc || '').slice(5, 16).replace('T', ' '))}</span></h3>
      <p class="subtle" style="margin:4px 0 8px">Người thật sự cần làm <b>${so(nguoi)}</b> ô; máy tự chạy lại <b>${so(dem.MAY || 0)}</b> ô (không cần ai bấm).</p>
      <div class="actions" style="justify-content:flex-start;flex-wrap:wrap;gap:6px">${NH.map(k => `<span class="pill">${esc(ten[k] || k)}: ${so(dem[k] || 0)}</span>`).join('')}</div>
      <details open style="margin-top:8px"><summary><b>Phương án khắc phục</b> (nhiều ô trước)</summary>
        ${pa.map(t => `<div style="margin:6px 0"><span class="pill">${esc(ten[t.nhom] || t.nhom)}</span> <b>${so(t.so_o)} ô / ${so(t.so.length)} sổ</b> – ${esc(t.phuong_an)}
          <div class="subtle mono" style="font-size:12px">${esc(t.so.slice(0, 30).join(', '))}${t.so.length > 30 ? ' …' : ''}</div></div>`).join('') || '<p class="subtle">Không còn ô nào.</p>'}
      </details>
      <details style="margin-top:8px"><summary><b>Thiết lập sổ một lần</b> (${so(tl.length)} sổ) – làm một lần, máy tự chạy các tháng sau</summary>
        ${tl.map(([sv, v]) => `<div style="margin:6px 0"><b class="mono">${esc(sv)}</b> <span class="subtle">${esc(v.nhan_vien || '')}</span>
          <ul style="margin:2px 0 0 18px">${(v.viec || []).map(w => `<li>${esc(w.phuong_an)} <span class="subtle">(${esc((w.o || []).join(', '))})</span></li>`).join('')}</ul></div>`).join('') || '<p class="subtle">Không có.</p>'}
      </details></section>`;
}
document.addEventListener('click', async e => {
  if (ROUTE.man !== 'tien_do' || !TDO.d) return;
  const tim = k => { for (const c of Object.values(TDO.d.cot)) for (const x of c) if ([x.so, x.ma_viec, x.ky].join('|') === k) return x; return null; };
  const t = e.target;
  if (t.id === 'tdoLai') { TDO.tu = $('#tdoTu').value || TDO.tu; TDO.den = $('#tdoDen').value || TDO.den; TDO.nv = $('#tdoNv') ? $('#tdoNv').value : ''; return ve(); }
  const lam = t.closest('[data-tdo-lam]'), ct = t.closest('[data-tdo-ct]'), huy = t.closest('[data-tdo-huy]');
  if (lam) { const x = tim(lam.dataset.tdoLam); if (x && await daLam(x, '')) ve(); return; }
  if (ct) { const x = tim(ct.dataset.tdoCt); if (x) { CN_DOT = null; moO(x.o || x); } return; }
  if (huy) { const x = tim(huy.dataset.tdoHuy); if (!x) return;
    try { const r = await api('/api/v2/tien_do/huy', {so:x.so, ma_viec:x.ma_viec, ky:x.ky}); toast(r.noi); ve(); } catch (er) { toast(er.message); } }
});

async function ve() {
  if (window.demoChan && demoChan()) return;   // 15/12/2026 demo web: màn tạm ẩn → Văn phòng AI (demo_cau_hinh.js)
  const luot = ++VE_LUOT, man = ROUTE.man;
  if (typeof vp23DungTheoDoiChuyenDong === 'function') vp23DungTheoDoiChuyenDong();
  veNav();
  const ten = MAN.flatMap(x => x[1]).find(x => x[0] === ROUTE.man);
  $('#crumb').textContent = ten ? ten[1] : 'Tổng quan';
  document.title = (ten ? ten[1] : 'Tổng quan') + ' · UNESCO AI AUTO';
  let h;
  if (ROUTE.man === 'van_phong') h = await scrVanPhong();
  else if (ROUTE.man === 'tong_quan') h = scrTongQuan();
  else if (ROUTE.man === 'hang_doi') h = scrHangDoi();
  else if (ROUTE.man === 'duyet') h = scrDuyet();
  else if (ROUTE.man === 'so_phu') h = await scrSoPhu();
  else if (ROUTE.man === 'nhat_ky') h = await scrNhatKy();
  else if (ROUTE.man === 'tram') h = scrTram();
  else if (ROUTE.man === 'tao_dot') h = await scrTaoDot();
  else if (ROUTE.man === 'tien_do') h = await scrTienDo();
  else if (ROUTE.man === 'quy_trinh') h = await scrQuyTrinh();
  else if (ROUTE.man === 'lich') h = await scrLich();
  else if (ROUTE.man === 'bao_cao') h = await scrBaoCaoDH();
  else if (ROUTE.man === 'vai_tro') h = await scrVaiTro();
  else if (ROUTE.man === 'ho_so_khach') h = await scrHoSo();
  else if (ROUTE.man === 'khach_hang') h = await scrKhach();
  else if (ROUTE.man === 'nghiep_vu') h = await vp23NghiepVu();     // vp23.js
  else if (ROUTE.man === 'mo_hinh_ai') h = aiModelsPage();
  else if (ROUTE.man === 'doi_ngu') h = await vp23DoiNgu();
  else if (ROUTE.man === 'tai_lieu') h = await vp23TaiLieu();
  else if (ROUTE.man === 'chat_luong' && typeof ksclMan === 'function') h = await ksclMan();   // kscl.js – 06/12/2026 KSCL Đợt 2
  else if (ROUTE.man === 'ambctc' && typeof ambctcMan === 'function') h = await ambctcMan();   // ambctc.js – 08/12/2026 AM-BCTC
  else h = scrSau(ten ? ten[1] : ROUTE.man);
  if (luot !== VE_LUOT || man !== ROUTE.man) return;
  $('#screen').innerHTML = h;
  if (man === 'van_phong') vpSauVe();
  if (['nghiep_vu', 'doi_ngu', 'tai_lieu'].includes(man)) vp23SauVe(man);
  if (man === 'mo_hinh_ai') aiModelsAfterRender();
  if (man === 'chat_luong' && typeof ksclSauVe === 'function') ksclSauVe();
  if (man === 'ambctc' && typeof ambctcSauVe === 'function') ambctcSauVe();
  if (typeof vp23TheoDoiChuyenDong === 'function') vp23TheoDoiChuyenDong();
}
// Chỉ làm mới khi trang đang hiển thị; một lượt chậm không chồng lên lượt kế tiếp.
async function lamMoiDinhKy() {
  if (!TOI || document.hidden || $('#khung').hidden || $('#dialog').open || khoiDong.dangTai) return;
  const nguoi = TOI;
  khoiDong.dangTai = true;
  try {
    await taiChung();
    if (TOI !== nguoi || document.hidden || $('#dialog').open) return;
    if (['tong_quan','hang_doi','tram'].includes(ROUTE.man)) await ve();
    else if (ROUTE.man === 'van_phong') await vpLamMoi();
    else if (ROUTE.man === 'tao_dot') {
      const dc = (DOT || []).some(d => d.trang_thai === 'DANG_CHAY');
      if ((dc || khoiDong.dc) && document.activeElement !== $('#tdTim')) await tdLai(true);
      khoiDong.dc = dc; veNav();
    } else veNav();
  } finally { khoiDong.dangTai = false; khoiDong.lanTai = Date.now(); }
}
function henLamMoiDinhKy() {
  clearInterval(khoiDong.t); khoiDong.t = null;
  if (!TOI || document.hidden || $('#khung').hidden) return;
  const tai = () => { lamMoiDinhKy().catch(() => {}); };
  if (Date.now() - (khoiDong.lanTai || 0) >= 20000) tai();
  khoiDong.t = setInterval(tai, 20000);
}
document.addEventListener('visibilitychange', henLamMoiDinhKy);
async function khoiDong() {
  themeApply(themeRead(), false);
  try { TOI = await api('/api/v2/toi'); } catch (e) { hienDangNhap(); return; }
  $('#dangNhap').hidden = true; $('#khung').hidden = false;
  $('#avatar').textContent = (TOI.ten || 'KT').split(' ').filter(Boolean).slice(-2).map(s => s[0]).join('').toUpperCase();
  $('#avatar').title = TOI.ten + ' · ' + TOI.ten_vai_tro;
  $('#avatar').onclick = () => modal('Người dùng', `<p><b>${esc(TOI.ten)}</b> (${esc(TOI.nguoi)})</p><p>Vai trò: ${esc(TOI.ten_vai_tro)} – ánh xạ vai trò ERP <span class="mono">${esc(TOI.vai_tro)}</span></p><p class="subtle">Quyền: ${TOI.quyen.map(esc).join(', ')}</p><p class="subtle">Công ty: ${TOI.cong_ty.map(esc).join(', ')}</p>
    <div class="actions"><button class="btn" id="doiMaToi">Đổi mật khẩu</button>${coQuyen('he_thong.nut') ? '<button class="btn" id="taiKhoanQt">Tài khoản &amp; mật khẩu</button>' : ''}<button class="btn" id="doiNguoi">Đăng nhập tài khoản khác</button><button class="btn danger" id="dangXuat">Đăng xuất</button></div>`) || ($('#doiNguoi').onclick = () => { close(); hienDangNhap(); },
    // 01/12/2026 chủ DN «tạo đăng nhập thay đổi thoát»: thoát hẳn – huỷ phiên trên máy chủ, về màn đăng nhập
    $('#dangXuat').onclick = async () => { try { await fetch('/api/dang_xuat', {method:'POST', credentials:'same-origin'}); } catch (e) {} close(); TOI = null; clearInterval(khoiDong.t); $('#khung').hidden = true; hienDangNhap(); },
    $('#doiMaToi').onclick = () => { close(); hienDangNhap(); moKhungMa('fDoiMa'); $('#dmTen').value = TOI.nguoi === 'chu_dn' ? '' : TOI.nguoi; $('#dmCu').focus(); },
    $('#taiKhoanQt') && ($('#taiKhoanQt').onclick = hopTaiKhoan));
  docHash(); await taiChung(); await ve();
  if (!TOI.chi_xem && !['AM_KE_TOAN_XEM', 'AM_KE_TOAN_VIEN'].includes(TOI.vai_tro)) huviTai(false).then(() => { if (ROUTE.man === 'tong_quan' && !$('#dialog').open) ve(); });
  khoiDong.lanTai = Date.now(); henLamMoiDinhKy();
}
$('#themePicker').onclick = themeDialog;
themeApply(themeRead(), false);
khoiDong();

/* 06/12/2026 chủ DN «máy tôi vẫn ra menu cũ»: trang chỉ tải mã một lần, thẻ mở từ trước khi sửa giao diện vẫn chạy bản cũ.
   5 phút đọc lại các tệp giao diện (máy chủ trả no-store); khác lúc mở trang thì tự tải lại khi không mở hộp / không gõ,
   còn đang thao tác thì hiện dải «Có bản giao diện mới» để người bấm. Phiên đăng nhập giữ nguyên (cookie). */
const BAN_TEP = ['app.js', 'vp23.js', 'kscl.js', 'ambctc.js','app.css', 'vp_robot.css', 'app.html'];
async function banGiaoDien() {
  try {
    if (true) return null; // bản demo: không tự tải lại
    const ds = await Promise.all(BAN_TEP.map(t => fetch(t === 'app.html' ? '/' : 'giao_dien/' + t, {cache: 'no-store', credentials: 'same-origin'})
      .then(r => r.ok ? r.text() : '').catch(() => '')));
    if (ds.some(x => !x)) return null;
    let h = 0; for (const x of ds) for (let i = 0; i < x.length; i++) h = (h * 31 + x.charCodeAt(i)) | 0;
    return ds.map(x => x.length).join('.') + ':' + h;
  } catch (e) { return null; }
}
(async () => {
  const goc = await banGiaoDien(); if (!goc) return;
  setInterval(async () => {
    if (document.hidden) return;
    const moi = await banGiaoDien(); if (!moi || moi === goc) return;
    const ban = document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (!$('#dialog').open && !ban) { location.reload(); return; }
    if ($('#banMoi')) return;
    const d = document.createElement('div'); d.id = 'banMoi';
    d.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;background:#0A7F42;color:#fff;padding:10px 16px;border-radius:12px;box-shadow:0 6px 20px #0004;font-weight:700;display:flex;gap:10px;align-items:center';
    d.innerHTML = 'BOT TỔNG có bản giao diện mới <button class="btn" style="background:#fff;color:#0A7F42;font-weight:800">Tải lại</button>';
    d.querySelector('button').onclick = () => location.reload(); document.body.appendChild(d);
  }, 300000);
})();

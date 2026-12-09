/* 08/12/2026 chủ DN «Em làm đi» – màn «Kiểm sổ – BCTC (AM-BCTC)» (#/ambctc). CHỈ ĐỌC kết quả lần chạy gần nhất mỗi sổ
   (GET /api/v2/ambctc, /api/v2/ambctc/so – bot_ambctc.py; máy chủ đã lọc theo người xem). Chạy kiểm: trong UNESCO XII
   «Dữ liệu → Kiểm sổ – BCTC (AM-BCTC)...» (GD345). Dùng hàm chung của app.js: api, esc, so, ngay, ic, modal, toast, ve. */
'use strict';
const AB = {loc: '', tim: ''};
const AB_MUC = {'CHẶN': 'tred', 'CẢNH BÁO': 'tgold', 'GHI CHÚ': 'tblue'};
const AB_KL = {'Đủ điều kiện trình duyệt': 'tgreen', 'Cần xử lý trước khi trình': 'tred', 'Chưa đủ hồ sơ để kết luận': 'tgold'};
const abPill = (m, k) => `<span class="pill ${m[k] || 'tslate'}">${esc(k || '–')}</span>`;
const abTien = v => (v == null || v === '') ? '' : (typeof v === 'number' ? Math.round(v).toLocaleString('vi-VN') : esc(v));

async function ambctcMan() {
  let d;
  try { d = await api('/api/v2/ambctc'); }
  catch (e) { return `<div class="page-head"><h1>Kiểm sổ – BCTC (AM-BCTC)</h1></div><p class="note-box warn">${esc(e.message)}</p>`; }
  const t = d.tong || {};
  const tim = AB.tim.trim().toLowerCase();
  const ds = (d.so || []).filter(x => (!AB.loc || (AB.loc === 'chan' ? x.chan : !x.chan)) &&
    (!tim || [x.so, x.ten, x.mst].some(v => String(v || '').toLowerCase().includes(tim))));
  const kl = x => Object.entries(x.ket_luan || {}).map(([k, v]) => `<div class="subtle" style="white-space:nowrap">${esc(k)}: ${abPill(AB_KL, v)}</div>`).join('');
  const hang = ds.map(x => `<tr class="ks-row" data-ab-so="${esc(x.so)}">
      <td><b>${esc(x.ten || x.so)}</b><div class="subtle mono">${esc(x.so)} · MST ${esc(x.mst || '')} · ${esc(x.che_do || '')}</div></td>
      <td>${x.che_do_chay === 'Q' ? 'Q – quyết toán năm' : 'R – rà soát đến ' + esc(ngay(x.den))}<div class="subtle">chạy ${esc(x.luc_tep)}</div></td>
      <td class="ks-num">${x.chan ? `<span class="pill tred">${so(x.chan)}</span>` : '0'}</td>
      <td class="ks-num">${so(x.canh_bao)}</td><td class="ks-num">${so(x.ghi_chu)}</td>
      <td>${kl(x)}</td></tr>`).join('');
  return `<div class="page-head"><h1>Kiểm sổ – BCTC (AM-BCTC)</h1>
      <p class="subtle">${esc(d.bo)} · kiểm sổ trước quyết toán, lập và kiểm tra chéo BCTC · ${d.xem_het ? 'toàn bộ sổ' : 'sổ của tôi'} · chỉ đọc</p></div>
    <p class="note-box">${esc(d.noi)} Điểm CHẶN phải sửa trên XII rồi chạy lại; CẢNH BÁO cần giải trình hoặc sửa.</p>
    <div class="ks-cards" style="grid-template-columns:repeat(4,minmax(0,1fr))">
      <button class="ks-card" data-ab-loc=""><small>Sổ đã chạy</small><b>${so(t.so_so)}</b><small>lần gần nhất mỗi sổ</small></button>
      <button class="ks-card" data-ab-loc="chan"><small>Sổ còn điểm CHẶN</small><b>${so(t.so_co_chan)}</b><small>cần xử lý trước khi trình</small></button>
      <button class="ks-card" data-ab-loc="chan"><small>Tổng điểm CHẶN</small><b>${so(t.chan)}</b><small>sai lệch / thiếu</small></button>
      <button class="ks-card" data-ab-loc="khong"><small>Tổng CẢNH BÁO</small><b>${so(t.canh_bao)}</b><small>bấm: sổ không còn CHẶN</small></button>
    </div>
    <div class="ks-box"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px">
      <input id="abTim" placeholder="Tìm sổ, tên công ty, MST" value="${esc(AB.tim)}" style="min-width:260px">
      ${AB.loc ? `<button class="btn" data-ab-loc="">Bỏ lọc</button>` : ''}<span class="subtle">${so(ds.length)} sổ</span></div>
      ${ds.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Sổ</th><th>Lần chạy</th><th class="ks-num">CHẶN</th><th class="ks-num">CẢNH BÁO</th><th class="ks-num">GHI CHÚ</th><th>Kết luận</th></tr></thead>
        <tbody>${hang}</tbody></table></div>` : `<p class="subtle">Chưa có sổ nào${AB.loc || tim ? ' khớp bộ lọc' : ' đã chạy AM-BCTC'}.</p>`}</div>`;
}

async function abChiTiet(soXii) {
  let d;
  try { d = await api('/api/v2/ambctc/so?' + new URLSearchParams({so: soXii})); } catch (e) { toast(e.message); return; }
  const ph = d.phat_hien || [];
  const nhom = ['CHẶN', 'CẢNH BÁO', 'GHI CHÚ'].map(m => {
    const r = ph.filter(x => x.muc === m);
    if (!r.length) return '';
    return `<h3 style="margin:12px 0 6px">${abPill(AB_MUC, m)} ${so(r.length)} điểm</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Mã</th><th>Kỳ</th><th>Đối tượng / chứng từ</th><th class="ks-num">Số theo sổ</th><th class="ks-num">Số đối chiếu</th><th>Việc cần làm</th></tr></thead><tbody>${
      r.map(x => `<tr><td class="mono">${esc(x.ma_qt)}<div class="subtle">${esc(x.ma)}</div></td><td>${esc(x.ky)}</td><td>${esc(x.doi_tuong)}${x.bang_chung ? `<div class="subtle">${esc(String(x.bang_chung).slice(0, 300))}</div>` : ''}</td>
        <td class="ks-num">${abTien(x.so_so)}</td><td class="ks-num">${abTien(x.so_dc)}</td><td>${esc(x.viec)}</td></tr>`).join('')}</tbody></table></div>`;
  }).join('');
  const pk = d.phep_kiem || [];
  modal(`AM-BCTC – ${d.ten || d.so}`, `<p class="subtle mono">${esc(d.so)} · MST ${esc(d.mst || '')} · ${esc(d.che_do || '')} · ${d.che_do_chay === 'Q' ? 'quyết toán năm' : 'rà soát đến ' + esc(ngay(d.den))} · chạy ${esc(d.luc_tep)}${d.giay ? ` (${esc(d.giay)} giây)` : ''}</p>
    <div class="ks-box"><h2>Kết luận</h2>${Object.entries(d.ket_luan || {}).map(([k, v]) => `<div>${esc(k)}: ${abPill(AB_KL, v)}</div>`).join('')}</div>
    <div class="ks-box"><h2>Ba câu kết</h2>${(d.ba_cau || []).map(c => `<p>${esc(c)}</p>`).join('')}</div>
    ${(d.uu_tien || []).length ? `<div class="ks-box"><h2>Ba việc ưu tiên</h2><ol>${d.uu_tien.map(u => `<li>${esc(u)}</li>`).join('')}</ol></div>` : ''}
    <div class="ks-box"><h2>Phát hiện (${so(ph.length)})${d.da_xac_nhan ? ` · ${so(d.da_xac_nhan)} điểm đã xác nhận không báo lại` : ''}</h2>${nhom || '<p class="subtle">Không có phát hiện.</p>'}</div>
    <details class="ks-box"><summary><b>Các phép kiểm đã chạy (${so(pk.length)})</b></summary><div class="table-wrap"><table class="data-table"><thead><tr><th>Mã</th><th>Phép kiểm</th><th>Trạng thái</th><th>Ghi chú</th></tr></thead><tbody>${
      pk.map(p => `<tr><td class="mono">${esc(p.ma)}</td><td>${esc(p.ten)}</td><td>${esc(p.trang_thai)}</td><td class="subtle">${esc(p.ghi_chu)}</td></tr>`).join('')}</tbody></table></div></details>
    <p class="subtle">Tệp Excel đầy đủ (15 cột, truy nguồn chỉ tiêu, kiểm tra chéo): <span class="mono">${esc(d.excel_day_du || '')}</span><br>Thư mục: <span class="mono">${esc(d.thu_muc || '')}</span></p>`);
}

function ambctcSauVe() {
  document.querySelectorAll('[data-ab-loc]').forEach(b => b.onclick = () => { AB.loc = b.dataset.abLoc; ve(); });
  document.querySelectorAll('[data-ab-so]').forEach(r => r.onclick = () => abChiTiet(r.dataset.abSo));
  const t = document.getElementById('abTim');
  if (t) t.onchange = () => { AB.tim = t.value; ve(); };
}

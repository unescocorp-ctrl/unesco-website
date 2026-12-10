/* Lớp «máy chủ giả» của bản demo: ghi đè fetch để mọi /api/... trả dữ liệu mẫu (demo_du_lieu.js). Không gọi ra ngoài. */
'use strict';
(function () {
  const CH = window.DEMO_CAU_HINH || {}, D = window.DEMO;
  const fetchGoc = window.fetch.bind(window);
  const pad = n => String(n).padStart(2, '0');
  const hom = new Date(), nam = hom.getFullYear();
  // Kỳ "gần nhất" = tháng trước
  const kyT = (off) => { const d = new Date(hom.getFullYear(), hom.getMonth() + off, 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1); };
  const KY = kyT(-1);
  const luc = (phutTruoc) => { const d = new Date(hom.getTime() - phutTruoc * 60000); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const maDot = (phutTruoc, tienTo) => { const d = new Date(hom.getTime() - phutTruoc * 60000); return (tienTo || '') + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '_' + pad(d.getHours()) + pad(d.getMinutes()) + '57'; };
  // bộ sinh số ngẫu nhiên cố định để mỗi lần mở ra cùng một số
  let hat = 20260101; const rnd = () => { hat = (hat * 1664525 + 1013904223) % 4294967296; return hat / 4294967296; };
  const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const chon = (ds) => ds[ri(0, ds.length - 1)];

  const VIEC = {tai_hd: 'Tải hoá đơn', phan_tich: 'Phân tích hoá đơn', ghi_trong_nguong: 'Hạch toán hoá đơn', so_phu: 'Sổ phụ ngân hàng', phan_bo: 'Khấu hao, phân bổ',
    trich_luong: 'Trích lương, bảo hiểm', tong_hop: 'Tổng hợp', gia_thanh: 'Giá xuất kho, giá thành', ket_chuyen: 'Kết chuyển', bao_cao: 'Báo cáo', to_khai: 'Tờ khai (XML HTKK)', khoa_so: 'Khoá sổ'};
  const CONG_VIEC = Object.keys(VIEC);

  // ---------------------------------------------------------------- trạng thái ô (sinh một lần, thay đổi trong bộ nhớ)
  const TT_O = ['XONG', 'XONG', 'XONG', 'XONG', 'XONG', 'XONG', 'TAM_TINH', 'CAN_NGUOI', 'BO_QUA', 'CHO_BUOC_TRUOC', 'CHUA_LAM', 'LOI'];
  const LY_DO = {
    CAN_NGUOI: ['Còn 6 hoá đơn máy chưa tự hạch toán được (thiếu mã hàng, tài khoản, kho hoặc vượt ngưỡng tự ghi)', 'Kho bị âm: có mã hàng xuất nhiều hơn tồn đầu + nhập trong tháng',
      'Sổ chưa chọn cách tính giá xuất kho cho máy (bình quân di động hay bình quân cuối kỳ)', 'Tháng đã có bút toán lương do người nhập, khác bảng lương của máy – máy không tự chọn'],
    BO_QUA: ['Tháng chưa có sao kê ngân hàng', 'Tháng chưa có bảng lương và chưa có bút toán lương (Có 334)', 'Sổ kê khai GTGT theo quý – không lập tờ khai ở tháng này'],
    CHO_BUOC_TRUOC: ['Chưa làm bước «Giá xuất kho, giá thành»: cần người xử lý trước'],
    LOI: ['Cổng thuế không trả lời, máy sẽ thử lại ở vòng sau']
  };
  const O = {};   // O[so][viec] = {trang_thai, ly_do, lan, luc}
  D.CT.forEach(c => { O[c[0]] = {}; CONG_VIEC.forEach(v => { if (v === 'khoa_so') return; const tt = chon(TT_O); O[c[0]][v] = {trang_thai: tt, ly_do: (LY_DO[tt] || [''])[ri(0, (LY_DO[tt] || ['']).length - 1)], lan: ri(1, 4), luc: luc(ri(5, 900))}; }); });
  const tenKt = dn => (D.KT.find(k => k.dn === dn) || {}).ten || dn;
  const soDsCua = dn => D.CT.filter(c => !dn || c[4] === dn);

  // ---------------------------------------------------------------- đợt
  function dotMau(ma, nv, viec, phutBatDau, tt, soSo, oDK, oXong) {
    return {dot: ma, trang_thai: tt, chi_xem: false, nhan_vien: nv, viec, tu_ky: KY, den_ky: KY, so_luong_so: soSo, o_du_kien: oDK, o_xong: oXong,
      so_bo_qua: ri(0, 2), but_toan_ghi: ri(30, 400), o_can_nguoi: ri(6, 18), tom_tat: 'Chạy ' + viec.join(', ') + ' cho ' + soSo + ' sổ kỳ ' + KY, luc_bat_dau: luc(phutBatDau), luc_ket_thuc: tt === 'DANG_CHAY' ? '' : luc(phutBatDau - 90)};
  }
  const nvAll = D.KT.map(k => k.dn);
  const DOT = [
    dotMau(maDot(25, ''), nvAll, ['tai_hd', 'phan_tich', 'ghi_trong_nguong'], 25, 'DANG_CHAY', D.CT.length, 30, 17),
    dotMau(maDot(60 * 14, 'dem_'), nvAll, CONG_VIEC.slice(0, 11), 60 * 14, 'XONG', D.CT.length, 110, 74),
    dotMau(maDot(60 * 38, ''), ['kt_an'], ['so_phu', 'phan_bo'], 60 * 38, 'XONG', 3, 6, 6),
    dotMau(maDot(60 * 60, ''), ['kt_binh'], ['tai_hd', 'tong_hop'], 60 * 60, 'XONG', 3, 6, 5),
    Object.assign(dotMau(maDot(60 * 90, ''), nvAll, ['bao_cao'], 60 * 90, 'XONG', D.CT.length, 10, 10), {chi_xem: true})
  ];

  function oCuaDot() {
    const kq = [];
    D.CT.forEach(c => CONG_VIEC.forEach(v => { const x = (O[c[0]] || {})[v]; if (x) kq.push({so: c[0], viec: v, ky: KY, trang_thai: x.trang_thai, ly_do: x.ly_do, lan: x.lan, nhan_vien: c[4]}); }));
    return kq;
  }

  // ---------------------------------------------------------------- người dùng
  const TOI = {nguoi: 'khach_demo', ten: 'Khách xem thử', vai_tro: 'AM_GIAM_DOC', ten_vai_tro: 'Quản trị (bản demo)', chi_xem: false,
    quyen: ['ho_so.xem', 'ho_so.xem_tat_ca', 'ho_so.chuan_bi', 'ho_so.duyet', 'dot.chi_xem', 'dot.chay_that', 'dot.dung', 'nhat_ky.xem'], cong_ty: ['*']};

  // ---------------------------------------------------------------- bộ trả lời theo đường dẫn
  const DANG_KY = [];   // [mẫu, hàm(qs, body, method)] – các màn thêm ở demo_man_*.js
  const G = window.DEMO_API = {
    dang_ky(mau, fn) { DANG_KY.push([mau, fn]); },
    KY, KY_T: kyT, luc, maDot, ri, chon, rnd, VIEC, CONG_VIEC, O, DOT, TOI, tenKt, soDsCua, oCuaDot, LY_DO
  };

  G.dang_ky('/api/v2/toi', () => TOI);
  G.dang_ky('/api/v2/dot_ds', () => DOT);
  G.dang_ky('/api/v2/ho_so', () => []);
  G.dang_ky('/api/trang_thai', () => ({luc: luc(0), viec: VIEC, den: G.DEN || [], tin: [], nguoi: TOI.nguoi, dot: DOT[0], nhan_vien: D.KT.map(k => ({dn: k.dn, ten: k.ten, so_luong: soDsCua(k.dn).length}))}));
  G.dang_ky('/api/v2/dot', qs => window.DEMO_D ? window.DEMO_D.dot(qs) : null);
  G.dang_ky('/api/v2/huvi/trang_thai', () => ({tt: 'da_dang_nhap', luc: luc(0), noi: 'Đang đăng nhập Huvisoft (bản demo)'}));
  G.dang_ky('/api/v2/chat_luong', (qs) => qs.tom_tat ? null : null);

  // thao tác ghi: không làm gì thật, trả thông báo
  const GHI_DEMO = {ok: true, noi: 'Bản demo: thao tác chỉ mô phỏng, không ghi vào sổ nào.'};

  async function tra(url, opt) {
    const u = new URL(url, location.href), p = u.pathname.replace(/^.*?(\/api\/)/, '/api/');
    const qs = {}; u.searchParams.forEach((v, k) => qs[k] = v);
    const method = (opt && opt.method) || 'GET';
    let body = null; if (opt && opt.body && typeof opt.body === 'string') { try { body = JSON.parse(opt.body); } catch (e) { body = null; } }
    if (p === '/api/dang_xuat') return gui(200, {ok: true});
    if (['/api/dang_nhap', '/api/doi_ma', '/api/quen_ma'].includes(p)) return gui(200, {ok: true, noi: 'Bản demo: không cần đăng nhập.'});
    if (p === '/api/v2/tro_ly' || p === '/api/v2/tro_ly/trang_thai') return gui(200, {bat: false, san_sang: false, noi: 'Trợ lý tắt trong bản demo.'});
    for (const [mau, fn] of DANG_KY) {
      if (mau === p || (mau instanceof RegExp && mau.test(p))) {
        const r = fn(qs, body, method);
        if (r !== null && r !== undefined) return gui(200, r);
      }
    }
    if (method === 'POST') return gui(200, GHI_DEMO);
    return gui(404, {loi: 'Bản demo chưa có dữ liệu mẫu cho đường dẫn này: ' + p});
  }
  function gui(ma, d) {
    const txt = typeof d === 'string';
    return new Response(txt ? d : JSON.stringify(d), {status: ma, headers: {'Content-Type': txt ? 'text/plain; charset=utf-8' : 'application/json'}});
  }

  // ---------------------------------------------------------------- màn chào + thu liên hệ (chặn mọi /api cho tới khi vào)
  // Các script defer chạy đúng thứ tự trước DOMContentLoaded; không chờ ảnh và tài nguyên phụ.
  // Không dùng readyState !== loading: script defer đang chạy có trạng thái interactive.
  const sanSang = document.readyState === 'complete' ? Promise.resolve() : new Promise(r => document.addEventListener('DOMContentLoaded', r, {once: true}));
  let vaoXong; const vao = new Promise(r => vaoXong = r);
  let daVao = false;
  daVao = true;   // 09/12: bỏ màn chào – khách đã nằm trên web liên hệ, vào thẳng bản xem thử
  if (daVao) vaoXong();
  function manChao() {
    const el = document.createElement('div'); el.id = 'demoChao';
    el.innerHTML = `<style>
#demoChao{position:fixed;inset:0;z-index:9999;background:linear-gradient(160deg,#e9f5e1,#f7fbf3);display:grid;place-items:center;padding:16px;overflow:auto;font-family:system-ui,Segoe UI,Arial,sans-serif;color:#17321f}
#demoChao .hop{max-width:560px;width:100%;background:#fff;border:1px solid #cfe4c9;border-radius:16px;padding:22px 24px;box-shadow:0 10px 40px rgba(30,80,40,.12)}
#demoChao h1{font-size:22px;margin:0 0 4px;color:#1f6b34}#demoChao p{margin:6px 0;font-size:14px;line-height:1.5}
#demoChao .dai{background:#fff4d6;border:1px solid #e6c767;border-radius:10px;padding:8px 12px;font-size:13px;margin:10px 0}
#demoChao label{display:block;font-size:13px;font-weight:600;margin:10px 0 3px}#demoChao input,#demoChao select,#demoChao textarea{width:100%;box-sizing:border-box;border:1px solid #b9d3b2;border-radius:8px;padding:9px 10px;font:inherit;font-size:14px}
#demoChao .hang{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:520px){#demoChao .hang{grid-template-columns:1fr}}
#demoChao .dongy{display:flex;gap:8px;align-items:flex-start;font-size:13px;margin:12px 0}#demoChao .dongy input{width:auto;margin-top:3px}
#demoChao button{border:0;border-radius:10px;padding:11px 18px;font-size:15px;font-weight:700;cursor:pointer}
#demoChao .chinh{background:#1f7a3a;color:#fff}#demoChao .phu{background:#eef3ec;color:#1f4d2b;margin-left:8px}
#demoChao .nho{font-size:12px;color:#5a6d5e}</style>
<div class="hop"><h1>BOT TỔNG – bản xem thử</h1>
<p>Giao diện điều hành kế toán tự động của <b>Ánh Mai</b>. Mọi công ty, mã số thuế, con số trong bản này đều là <b>dữ liệu giả</b> để trình diễn.</p>
<div class="dai">Mọi thao tác chỉ mô phỏng, không ghi vào sổ nào; tải lại trang là về trạng thái ban đầu.</div>
<form id="demoLienHe"><p><b>Để lại thông tin liên hệ</b> <span class="nho">(không bắt buộc – để chúng tôi tư vấn thêm)</span></p>
<div class="hang"><div><label for="dlTen">Họ và tên</label><input id="dlTen" autocomplete="name"></div><div><label for="dlCty">Công ty</label><input id="dlCty" autocomplete="organization"></div></div>
<div class="hang"><div><label for="dlDt">Điện thoại</label><input id="dlDt" inputmode="tel" autocomplete="tel"></div><div><label for="dlMail">Thư điện tử</label><input id="dlMail" type="email" autocomplete="email"></div></div>
<label for="dlNc">Anh/chị quan tâm điều gì?</label><textarea id="dlNc" rows="2" placeholder="Ví dụ: tự động hạch toán hoá đơn, kiểm soát chất lượng sổ…"></textarea>
<label class="dongy"><input type="checkbox" id="dlDy"><span>Tôi đồng ý để Ánh Mai lưu thông tin trên và liên hệ lại. Có thể rút lại bất kỳ lúc nào.</span></label>
<p class="nho" id="dlTb"></p>
<button class="chinh" type="submit">Gửi và vào xem thử</button><button class="phu" type="button" id="dlBo">Vào xem ngay, không để lại thông tin</button></form></div>`;
    document.body.appendChild(el);
    const dong = () => { el.remove(); try { sessionStorage.setItem('demo_da_vao', '1'); } catch (e) {} vaoXong(); };
    el.querySelector('#dlBo').onclick = dong;
    el.querySelector('#demoLienHe').onsubmit = async ev => {
      ev.preventDefault();
      const v = id => el.querySelector(id).value.trim();
      const goi = {ten: v('#dlTen'), cong_ty: v('#dlCty'), dien_thoai: v('#dlDt'), email: v('#dlMail'), nhu_cau: v('#dlNc'), dong_y: el.querySelector('#dlDy').checked, luc: new Date().toISOString(), trang: location.hostname};
      if (!goi.ten && !goi.dien_thoai && !goi.email) { dong(); return; }
      if (!goi.dong_y) { el.querySelector('#dlTb').textContent = 'Vui lòng tích đồng ý để chúng tôi lưu thông tin, hoặc chọn «Vào xem ngay».'; return; }
      try { const ds = JSON.parse(localStorage.getItem('demo_lien_he') || '[]'); ds.push(goi); localStorage.setItem('demo_lien_he', JSON.stringify(ds.slice(-20))); } catch (e) {}
      if (CH.LIEN_HE_URL) { try { await fetchGoc(CH.LIEN_HE_URL, {method: 'POST', mode: 'no-cors', headers: {'Content-Type': 'text/plain'}, body: JSON.stringify(goi)}); } catch (e) {} }
      dong();
    };
  }
  if (!daVao) { if (document.body) manChao(); else document.addEventListener('DOMContentLoaded', manChao); }

  // dải «BẢN DEMO»
  function dai() {
    const s = document.createElement('div');
    s.id = 'demoDai'; s.textContent = 'BẢN DEMO – DỮ LIỆU GIẢ · mọi thao tác chỉ mô phỏng';
    s.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:9000;background:#7a5a00;color:#fff3c4;font:600 12px system-ui,Segoe UI,Arial;text-align:center;padding:4px 8px;letter-spacing:.3px;pointer-events:none';
    document.body.appendChild(s); document.body.style.paddingBottom = '26px';
    const st = document.createElement('style');
    st.textContent = '#doiMaToi,#doiNguoi,#dangXuat,#taiKhoanQt,#dangNhap{display:none!important}#tlNut,#tlKhung{display:none!important}';
    document.head.appendChild(st);
  }
  if (document.body) dai(); else document.addEventListener('DOMContentLoaded', dai);

  window.fetch = async function (url, opt) {
    const s = typeof url === 'string' ? url : (url && url.url) || '';
    if (/\/api\//.test(s)) { await vao; await sanSang; return tra(s, opt); }
    return fetchGoc(url, opt);
  };
})();

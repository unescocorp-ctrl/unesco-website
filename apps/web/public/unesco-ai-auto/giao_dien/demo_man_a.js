/* demo_man_a – Văn phòng AI, Tổng quan (phần ô chờ người), Theo dõi tiến độ, Lịch, Báo cáo điều hành, Quy trình, Vai trò. Dữ liệu bịa hoàn toàn. */
'use strict';
(function () {
  const G = window.DEMO_API, D = window.DEMO;
  if (!G || !D) return;
  const pad = n => String(n).padStart(2, '0');
  const NAM = G.KY.slice(0, 4), MOC = +G.KY.slice(5, 7);          // mốc tháng = kỳ gần nhất (tháng trước)
  const ky_ = t => NAM + '-' + pad(t);
  const iso = ph => G.luc(ph).replace(' ', 'T');

  // ---------------------------------------------------------------- danh mục việc (mã Văn phòng ↔ mã BOT)
  const MA_TEN = {TAI_HD: 'Tải hoá đơn', HT_HD: 'Hạch toán hoá đơn', SO_PHU: 'Sổ phụ ngân hàng', GIA_XUAT: 'Giá vốn / giá xuất', GIA_THANH: 'Giá thành', KHAU_HAO: 'Khấu hao, phân bổ',
    LUONG: 'Trích lương', CT_LUONG: 'Kiểm tra lương / BH / TNCN', KT_GTGT: 'Khấu trừ GTGT', KC_LAI_LO: 'Kết chuyển lãi lỗ'};
  const MA_VIEC = {TAI_HD: 'tai_hd', HT_HD: 'ghi_trong_nguong', SO_PHU: 'so_phu', GIA_XUAT: 'gia_thanh', GIA_THANH: 'gia_thanh', KHAU_HAO: 'phan_bo', LUONG: 'trich_luong', CT_LUONG: 'trich_luong', KT_GTGT: 'tong_hop', KC_LAI_LO: 'ket_chuyen'};
  const SL = {TAI_HD: 'Hoá đơn tháng chưa tải đủ', HT_HD: '6 hoá đơn chờ duyệt / chờ mã hàng', SO_PHU: 'Chưa có sao kê ngân hàng tháng này', GIA_XUAT: 'Có mã hàng âm kho cuối tháng',
    GIA_THANH: 'Chưa tính giá thành tháng', KHAU_HAO: 'Chưa lập bút toán khấu hao / phân bổ', LUONG: 'Chưa có bảng lương tháng', CT_LUONG: 'Bảng lương lệch bút toán Có 334',
    KT_GTGT: 'Chưa lập bút toán khấu trừ GTGT', KC_LAI_LO: 'Chưa kết chuyển lãi lỗ tháng'};

  // [tháng:mã:cờ] cờ c = mức cao, m = máy làm được
  const BANG = {
    SAO_MAI_2026: ['10:SO_PHU:m'],
    XANH_VIET_2026: ['10:GIA_XUAT:cm', '11:GIA_XUAT:m', '11:GIA_THANH:m', '11:KC_LAI_LO:', '11:HT_HD:m'],
    HOA_BINH_2026: [],
    TAN_PHAT_2026: ['10:TAI_HD:c', '10:HT_HD:cm', '11:HT_HD:m', '11:LUONG:', '11:KHAU_HAO:m', '11:CT_LUONG:'],
    LONG_AN_2026: ['11:SO_PHU:m', '11:KT_GTGT:m'],
    MINH_KHANG_2026: ['11:TAI_HD:m', '11:HT_HD:cm', '11:LUONG:', '11:KC_LAI_LO:m'],
    THIEN_AN_2026: ['10:HT_HD:c', '10:GIA_XUAT:c', '11:GIA_XUAT:c', '11:GIA_THANH:m', '11:KHAU_HAO:m', '11:LUONG:', '11:KC_LAI_LO:m', '11:KT_GTGT:m'],
    PHUONG_NAM_2026: ['10:SO_PHU:m', '11:SO_PHU:m', '11:HT_HD:c', '11:LUONG:m', '11:CT_LUONG:'],
    AN_KHANG_2026: ['10:TAI_HD:c', '11:TAI_HD:c', '11:HT_HD:m', '11:GIA_XUAT:m', '11:KHAU_HAO:m', '11:KC_LAI_LO:m'],
    DONG_HUNG_2026: ['11:HT_HD:m', '11:SO_PHU:m', '11:LUONG:m', '11:KT_GTGT:'],
    BINH_MINH_2026: ['11:TAI_HD:m', '11:HT_HD:m', '11:KHAU_HAO:m'],
    KIM_LONG_2026: ['11:SO_PHU:m'],
    VIET_THANG_2026: ['10:GIA_THANH:c', '11:GIA_THANH:cm', '11:LUONG:', '11:KC_LAI_LO:m'],
    HAI_DANG_2026: ['11:HT_HD:m', '11:TAI_HD:c'],
    TRUONG_SINH_2026: [],
    NGOC_LAN_2026: ['11:HT_HD:cm', '11:GIA_XUAT:m', '11:CT_LUONG:'],
    PHU_GIA_2026: ['10:GIA_XUAT:c', '11:GIA_XUAT:cm', '11:GIA_THANH:m', '11:KHAU_HAO:m', '11:LUONG:'],
    THANH_CONG_2026: ['11:SO_PHU:m', '11:KT_GTGT:m'],
    AN_BINH_2026: ['11:LUONG:m'],
    HOA_SEN_2026: ['11:HT_HD:m', '11:KHAU_HAO:m', '11:KC_LAI_LO:m'],
    DAI_PHAT_2026: ['10:HT_HD:c', '11:HT_HD:cm', '11:TAI_HD:m', '11:LUONG:'],
    MINH_ANH_2026: ['11:KT_GTGT:m', '11:SO_PHU:m']
  };
  const CTY = {};
  D.CT.forEach(c => {
    CTY[c[0]] = {kps: [], kho: {}, xn: [], ds: (BANG[c[0]] || []).map(s => { const p = s.split(':'); const t = Math.min(+p[0], MOC), ma = p[1];
      return {t, ma, ten: [MA_TEN[ma]], cao: p[2].includes('c'), sl: SL[ma], m: p[2].includes('m')}; })};
  });
  const maCty = so => D.CT.find(c => c[0] === so) || [so, so, '', '', ''];
  const DA_LAM = new Set();       // ô kế toán đã bấm «Đã làm xong»
  const CHO_MAY = [];             // ô chờ máy chạy lại

  // ---------------------------------------------------------------- tính số theo bàn / công ty
  function ctyTinh(so) {
    const s = CTY[so], c = maCty(so);
    const nhom = {}; s.ds.forEach(g => { nhom[g.ten[0]] = (nhom[g.ten[0]] || 0) + 1; });
    const thang = [...new Set(s.ds.map(g => g.t))].sort((a, b) => a - b);
    return {so, ten_cty: c[1], thang: thang.map(t => 'T' + t), kps: s.kps.slice(), xn: s.xn.map(x => { const r = Object.assign({}, x); delete r._i; return r; }),
      ds: s.ds.map(g => ({t: g.t, ma: g.ma, ten: g.ten, cao: g.cao, sl: g.sl})), viec: Object.keys(nhom).map(ten => ({ten, so: nhom[ten]})),
      cao: s.ds.filter(g => g.cao).length, may: s.ds.filter(g => g.m).length, o_con: s.ds.length, nguoi: s.ds.filter(g => !g.m).length};
  }
  function banTinh(kt) {
    const ds = D.CT.filter(c => c[4] === kt.dn).map(c => ctyTinh(c[0]));
    const o_con = ds.reduce((a, c) => a + c.o_con, 0), cao = ds.reduce((a, c) => a + c.cao, 0), may = ds.reduce((a, c) => a + c.may, 0);
    const tongO = Math.max(1, ds.length * 10), con = Math.max(0, o_con - cao), thap = Math.floor(con / 3);
    return {ten: kt.ten, dn: kt.dn, so_cty: ds.length, du_t10: ds.filter(c => !CTY[c.so].ds.some(g => g.t === MOC)).length, o_con, cao, tb: con - thap, thap, may, nguoi: o_con - may,
      tien_do: Math.max(0, Math.min(100, Math.round(100 * (tongO - o_con) / tongO))), cty_con_viec: ds.filter(c => c.o_con > 0).length};
  }
  function tongTinh() {
    const ban = D.KT.map(banTinh), r = {so_cty: D.CT.length, du_t10: 0, o_con: 0, cao: 0, may: 0, nguoi: 0};
    ban.forEach(b => { r.du_t10 += b.du_t10; r.o_con += b.o_con; r.cao += b.cao; r.may += b.may; r.nguoi += b.nguoi; });
    return {ban, tong: r};
  }
  function viecNang() {
    const dem = {}; D.CT.forEach(c => { const ten = new Set(CTY[c[0]].ds.filter(g => g.t === MOC).map(g => g.ten[0])); ten.forEach(t => { dem[t] = (dem[t] || 0) + 1; }); });
    return Object.keys(dem).map(ten => ({ten, so: dem[ten]})).sort((a, b) => b.so - a.so).slice(0, 6);
  }

  // ---------------------------------------------------------------- ô chờ người (từ các việc người phải làm)
  const LY = {
    tai_hd: (c, i) => i % 2 ? 'Phiên cổng thuế của tài khoản HĐĐT (MST ' + c[2] + ') đã hết hạn – Huvisoft không tải được hoá đơn tháng này.' : 'MST ' + c[2] + ' chưa có trong «Tài khoản HĐĐT» của Huvisoft nên máy không tải được hoá đơn.',
    ghi_trong_nguong: () => 'Còn 6 hoá đơn chờ người duyệt (thiếu mã hàng, tài khoản hoặc vượt ngưỡng tự ghi).',
    gia_thanh: (c, i) => i % 2 ? 'Kho còn âm cuối tháng: 3 mã hàng xuất nhiều hơn tồn đầu + nhập trong tháng.' : 'Sổ chưa chọn cách tính giá xuất kho cho máy (bình quân di động hay bình quân cuối kỳ).',
    trich_luong: () => 'Tháng chưa có bảng lương và chưa có bút toán lương (Có 334).',
    tong_hop: () => 'Bước trước chưa xong: cần xử lý ô «Hạch toán hoá đơn» trước.',
    so_phu: () => 'Tháng chưa có sao kê ngân hàng.'
  };
  const CAN_LAM = {
    tai_hd: ['Đăng nhập lại tài khoản cổng thuế của công ty trên Huvisoft', 'Bấm «Chạy lại ô này»'],
    ghi_trong_nguong: ['Mở «AI hoá đơn», lọc hoá đơn chờ duyệt', 'Kiểm mã hàng, tài khoản, kho máy gợi ý rồi bấm Duyệt'],
    gia_thanh: ['Đọc danh sách mã âm kho trong chi tiết', 'Sửa phiếu xuất / bổ sung hoá đơn mua rồi chạy lại'],
    trich_luong: ['Lấy bảng lương tháng của khách', 'Thả tệp vào thư mục bang_luong hoặc trích lương trên XII'],
    tong_hop: ['Làm các ô được nêu trong chi tiết trước'], so_phu: ['Lấy sao kê ngân hàng tháng này và thả vào thư mục so_phu']
  };
  function choNguoi() {
    const kq = [], thay = new Set();
    D.CT.forEach(c => CTY[c[0]].ds.filter(g => !g.m).forEach(g => {
      const mv = MA_VIEC[g.ma], ky = ky_(g.t), k = [c[0], mv, ky].join('|');
      if (thay.has(k) || DA_LAM.has(k)) return; thay.add(k);
      const i = kq.length;
      kq.push({so: c[0], ten_cty: c[1], ma_viec: mv, viec: G.VIEC[mv], ky, trang_thai: 'CAN_NGUOI', ly_do: (LY[mv] || (() => 'Cần người xử lý'))(c, i), viec_can_lam: CAN_LAM[mv] || [],
        tep_da_xac_nhan: [], xac_nhan: null, nhan_vien: G.tenKt(c[4]), lan: 1 + (i % 3), luc: iso(35 + i * 47), cao: g.cao});
    }));
    return kq.sort((a, b) => (b.cao ? 1 : 0) - (a.cao ? 1 : 0));
  }

  // ---------------------------------------------------------------- Văn phòng AI
  const AI = [
    {ma: 'mai', ten: 'Mai', vai: 'Điều phối, tải hoá đơn', ao: '#2F6BE8', da: '#F3CFAE', toc: '#2B2340', dai: true, buoc: ['tai_hd', 'phan_tich'], dang: 'Đang tải hoá đơn – sổ LONG_AN_2026'},
    {ma: 'an', ten: 'An', vai: 'Hạch toán hoá đơn, sổ phụ', ao: '#00A859', da: '#F0C8A4', toc: '#3A2433', dai: false, buoc: ['ghi_trong_nguong', 'so_phu'], dang: 'Đang hạch toán hoá đơn – sổ TAN_PHAT_2026'},
    {ma: 'ngan', ten: 'Ngân', vai: 'Đối chiếu, tổng hợp, báo cáo', ao: '#E2B33A', da: '#F5D5B8', toc: '#1E1A2E', dai: true, buoc: ['tong_hop', 'bao_cao'], dang: ''},
    {ma: 'phuc', ten: 'Phúc', vai: 'Trích lương, bảo hiểm, tờ khai', ao: '#8A5CF6', da: '#E8BE98', toc: '#3A2A1E', dai: false, buoc: ['trich_luong', 'to_khai'], dang: ''},
    {ma: 'khang', ten: 'Khang', vai: 'Kho, khấu hao, giá thành', ao: '#E5484D', da: '#EDC39C', toc: '#24202E', dai: false, buoc: ['phan_bo', 'gia_thanh'], dang: ''},
    {ma: 'tin', ten: 'Tín', vai: 'Kết chuyển, khoá sổ', ao: '#14224A', da: '#F2CDAA', toc: '#2B2340', dai: true, buoc: ['ket_chuyen', 'khoa_so'], dang: ''}
  ];
  function doiAi() {
    return AI.map(a => ({ma: a.ma, ten: a.ten, vai: a.vai, ao: a.ao, da: a.da, toc: a.toc, dai: a.dai, buoc: a.buoc, buoc_ten: a.buoc.map(b => G.VIEC[b]), dang_lam: a.dang,
      so_viec: D.CT.reduce((n, c) => n + CTY[c[0]].ds.filter(g => g.m && a.buoc.includes(MA_VIEC[g.ma])).length, 0)}));
  }
  const SU_KIEN = [
    [4, 'Mai đang tải hoá đơn tháng ' + MOC + ' cho 6 công ty, đã xong 4.'], [11, 'An hạch toán xong 18 hoá đơn của CÔNG TY TNHH XÂY DỰNG TÂN PHÁT.'],
    [26, 'Đợt chạy mới bắt đầu: tải hoá đơn, phân tích, hạch toán – 10 sổ.'], [52, 'Huvisoft: phiên cổng thuế của một công ty hết hạn, chuyển sang chờ người.'],
    [95, 'Khang tính xong giá xuất kho cho CÔNG TY CP SẢN XUẤT NHỰA XANH VIỆT.'], [140, 'Phúc trích lương, bảo hiểm tháng ' + MOC + ' cho 4 công ty.'],
    [310, 'Kế toán Trần Thu Bình xác nhận «Không phát sinh» tháng ' + (MOC - 1) + ' của một công ty.'], [660, 'Đợt đêm kết thúc: 74/110 ô xong, 14 ô chờ người.'],
    [730, 'Sao lưu sổ kế toán đêm hoàn tất.'], [1200, 'Tín kết chuyển lãi lỗ tháng ' + (MOC - 1) + ' cho 3 công ty.']
  ].map(x => ({luc: G.luc(x[0]), noi: x[1]}));

  G.dang_ky('/api/v2/van_phong', () => {
    const t = tongTinh(), cho = choNguoi(), d0 = G.DOT[0];
    return {toi: {ten: G.TOI.ten, vai_tro: G.TOI.ten_vai_tro, nguoi: G.TOI.nguoi}, tong: t.tong, ban: t.ban, thang_moc: MOC, viec_nang: viecNang(), doi_ai: doiAi(), cho_nguoi: cho, so_cho_nguoi: cho.length,
      su_kien: SU_KIEN, tien_do_dot: {dot: d0.dot, trang_thai: d0.trang_thai, tom_tat: d0.tom_tat, o_xong: d0.o_xong, o_du_kien: d0.o_du_kien, tu_ky: d0.tu_ky, den_ky: d0.den_ky, viec: d0.viec},
      dot_dang_chay: G.DOT.some(x => x.trang_thai === 'DANG_CHAY'),
      he_thong: {erp: {ok: true, noi: 'ERP Ánh Mai đang chạy (bản demo)'}, xii: {ok: true, noi: 'Máy chủ ghi sổ XII nối được (bản demo)'}},
      bao_cao: {luc: G.luc(95)}, khach_ngung: 2};
  });
  G.dang_ky('/api/v2/van_phong/ban', qs => {
    const ten = String(qs.ten || '').toLowerCase(), kt = D.KT.find(k => k.ten.toLowerCase() === ten || k.dn === ten);
    if (!kt) return {loi: 'Không tìm thấy bàn này.'};
    return {ten: kt.ten, bao_cao_luc: G.luc(95), an_theo_xac_nhan: 0, an_khong_phat_sinh: 0, xn_loi: '', cong_ty: D.CT.filter(c => c[4] === kt.dn).map(c => ctyTinh(c[0]))};
  });
  G.dang_ky('/api/v2/van_phong/kps', (qs, b, method) => {
    if (method !== 'POST' || !b || !CTY[b.so]) return null;
    const s = CTY[b.so], ghi = [], nguoi = {nguoi: G.TOI.nguoi, nguon: 'BOT TỔNG', luc: iso(0), ly_do: b.ly_do || ''};
    if (b.huy) {
      (b.viec || []).forEach(v => { const i = s.xn.findIndex(x => x.t === v.t && x.ma === v.ma); if (i < 0) return;
        const x = s.xn.splice(i, 1)[0]; ghi.push(x);
        if (x.ma === 'CA_THANG') { s.kps = s.kps.filter(t => t !== x.t); (s.kho[x.t] || []).forEach(g => s.ds.push(g)); delete s.kho[x.t]; } else if (x._i) s.ds.push(x._i); });
      return {ok: true, noi: 'Bản demo: đã huỷ ' + ghi.length + ' xác nhận (chỉ mô phỏng).'};
    }
    const tt = b.trang_thai === 'KPS' ? 'KPS' : 'XONG';
    (b.thang || []).forEach(t => { if (s.kps.includes(t)) return; s.kps.push(t); s.kho[t] = s.ds.filter(g => g.t === t); s.ds = s.ds.filter(g => g.t !== t);
      s.xn.push(Object.assign({t, ma: 'CA_THANG', tt: 'KPS'}, nguoi)); ghi.push(t); });
    (b.viec || []).forEach(v => { const i = s.ds.findIndex(g => g.t === v.t && g.ma === v.ma); if (i < 0) return; const g = s.ds.splice(i, 1)[0];
      s.xn.push(Object.assign({t: g.t, ma: g.ma, tt, _i: g}, nguoi)); ghi.push(g); });
    return {ok: true, noi: 'Bản demo: đã ghi ' + ghi.length + ' xác nhận cho ' + maCty(b.so)[1] + ' (chỉ mô phỏng, tải lại trang là về ban đầu).'};
  });

  // ---------------------------------------------------------------- Theo dõi tiến độ
  const tenMa = {tai_hd: 'Tải hoá đơn'};
  const HOAN_THANH = [
    ['SAO_MAI_2026', 'so_phu', 1250, 'kt_an'], ['HOA_BINH_2026', 'ghi_trong_nguong', 2300, 'kt_an'], ['LONG_AN_2026', 'tai_hd', 3100, 'kt_binh'],
    ['DONG_HUNG_2026', 'trich_luong', 4200, 'kt_chau'], ['PHUONG_NAM_2026', 'phan_bo', 6000, 'kt_chau']
  ];
  const CHUA_XONG = [['MINH_KHANG_2026', 'ghi_trong_nguong', 2, 'kt_binh', 'Còn 2 hoá đơn chờ người duyệt (thiếu mã hàng).'], ['XANH_VIET_2026', 'gia_thanh', 4, 'kt_an', 'Kho còn âm cuối tháng: 1 mã hàng xuất nhiều hơn tồn.']];
  G.dang_ky('/api/v2/tien_do', qs => {
    const tu = qs.tu_ky || G.KY, den = qs.den_ky || G.KY, nv = qs.nhan_vien || '';
    const trongKy = k => k >= tu && k <= den, theoNv = dn => !nv || nv === dn;
    const dnCua = so => maCty(so)[4];
    const the = (so, mv, ky, extra) => Object.assign({so, ma_viec: mv, ky, viec: G.VIEC[mv], nhan_vien: G.tenKt(dnCua(so))}, extra || {});
    const can_lam = choNguoi().filter(x => trongKy(x.ky) && theoNv(dnCua(x.so))).map(x => Object.assign({}, x, {o: x}));
    const cho_may = CHO_MAY.filter(x => trongKy(x.ky) && theoNv(dnCua(x.so)));
    const chua_xong = CHUA_XONG.filter(x => theoNv(x[3])).map(x => the(x[0], x[1], G.KY, {luc_xong: iso(x[2] * 60), ly_do_moi: x[4], ten: G.tenKt(x[3])}));
    const hoan_thanh = HOAN_THANH.filter(x => theoNv(x[3])).map(x => the(x[0], x[1], G.KY, {luc_xong: iso(x[2]), ten: G.tenKt(x[3]), nguoi: x[3]}));
    return {cot: {can_lam, cho_may, chua_xong, hoan_thanh}, xem_het: true, nhan_vien: D.KT.map(k => [k.dn, k.ten]),
      lich: {dot_dang_chay: G.DOT.some(x => x.trang_thai === 'DANG_CHAY'), luc: G.luc(2), loi: ''}};
  });
  G.dang_ky('/api/v2/tien_do/da_lam', (qs, b, method) => {
    if (method !== 'POST' || !b) return null;
    const k = [b.so, b.ma_viec, b.ky].join('|'); DA_LAM.add(k);
    CHO_MAY.push({so: b.so, ma_viec: b.ma_viec, ky: b.ky, viec: G.VIEC[b.ma_viec], tt: 'CHO_CHAY', tt_ten: 'Chờ máy chạy lại', ten: G.TOI.ten, nguoi: G.TOI.nguoi, luc_da_lam: iso(0), lan_lam: 1, ngoai_pham_vi: ''});
    return {ok: true, noi: 'Bản demo: đã xếp lịch chạy lại ô này (chỉ mô phỏng).'};
  });
  G.dang_ky('/api/v2/tien_do/huy', (qs, b, method) => {
    if (method !== 'POST' || !b) return null;
    const i = CHO_MAY.findIndex(x => x.so === b.so && x.ma_viec === b.ma_viec && x.ky === b.ky); if (i >= 0) CHO_MAY.splice(i, 1);
    DA_LAM.delete([b.so, b.ma_viec, b.ky].join('|'));
    return {ok: true, noi: 'Bản demo: đã huỷ lịch chạy lại.'};
  });
  G.dang_ky('/api/v2/sau_dot', () => {
    const cho = choNguoi(), soCty = [...new Set(cho.map(x => x.so))];
    return {dot: G.DOT[1].dot, luc: iso(60 * 14 - 90), ten_nhom: {MAY: 'Máy tự chạy lại', THIET_LAP: 'Thiết lập sổ một lần', KHACH: 'Chờ khách', KE_TOAN: 'Chờ kế toán', XUNG_DOT: 'Xung đột'},
      dem: {MAY: 22, THIET_LAP: 3, KHACH: 4, KE_TOAN: Math.max(0, cho.length - 7), XUNG_DOT: 0},
      phuong_an: [
        {nhom: 'KE_TOAN', so_o: Math.max(0, cho.length - 7), so: soCty, phuong_an: 'Kế toán xử lý ô cần người: duyệt hoá đơn chờ, sửa phiếu kho âm, nhập bảng lương.'},
        {nhom: 'KHACH', so_o: 4, so: ['AN_KHANG_2026', 'TAN_PHAT_2026'], phuong_an: 'Chờ khách gửi sao kê ngân hàng và bảng lương tháng.'},
        {nhom: 'THIEN_LAP', so_o: 3, so: ['XANH_VIET_2026', 'THIEN_AN_2026'], phuong_an: 'Chọn cách tính giá xuất kho một lần cho sổ.'},
        {nhom: 'MAY', so_o: 22, so: ['LONG_AN_2026', 'DONG_HUNG_2026', 'SAO_MAI_2026'], phuong_an: 'Máy tự chạy lại ở vòng sau, không cần ai bấm.'}
      ].filter(x => x.nhom !== 'THIEN_LAP'),
      thiet_lap_so: {XANH_VIET_2026: {nhan_vien: G.tenKt('kt_an'), viec: [{phuong_an: 'Chọn cách tính giá xuất kho (bình quân di động hay cuối kỳ)', o: ['gia_thanh ' + G.KY]}]},
        THIEN_AN_2026: {nhan_vien: G.tenKt('kt_chau'), viec: [{phuong_an: 'Chọn kho mặc định cho hàng máy nhập', o: ['ghi_trong_nguong ' + G.KY]}]}}};
  });

  // ---------------------------------------------------------------- Lịch chạy BOT
  G.dang_ky('/api/v2/lich', () => {
    const t = (ten, lenh, bat, tt, hen, sau, truoc, loi, kq) => ({ten, lenh, bat, trang_thai: tt, hen, lan_sau: sau, lan_truoc: truoc, loi: !!loi, ket_qua_noi: kq});
    return {luc: G.luc(1), loi: '', dot: {dot: G.DOT[0].dot, trang_thai: G.DOT[0].trang_thai, tom_tat: G.DOT[0].tom_tat},
      tac_vu: [
        t('BOT TỔNG chạy đêm', 'bot_tong --che_do dem --viec tai_hd,phan_tich,ghi_trong_nguong,so_phu,phan_bo,trich_luong', true, 'Ready', 'Hằng ngày 22:30', iso(-60 * 13), iso(60 * 14), false, 'Xong: 74/110 ô, 14 ô chờ người'),
        t('BOT TỔNG chạy ngày', 'bot_tong --che_do ngay --viec tai_hd,phan_tich,ghi_trong_nguong', true, 'Running', 'Hằng ngày 08:00', iso(-60 * 23), iso(25), false, 'Đang chạy: 17/30 ô'),
        t('Tải hoá đơn Huvisoft', 'huvi_tai --tat_ca', true, 'Ready', 'Mỗi 2 giờ', iso(-85), iso(35), false, 'Đã tải 126 hoá đơn mới'),
        t('Chạy lại ô đã làm xong', 'bot_tien_do --chay_lai', true, 'Ready', 'Mỗi 2 phút khi rảnh', iso(-2), iso(0), false, 'Rảnh – không có ô chờ'),
        t('Báo cáo tổng công việc', 'bao_cao_tong --toan_bo', true, 'Ready', 'Hằng ngày 06:30', iso(-60 * 21), iso(95), false, 'Quét 10 sổ trong 4 phút'),
        t('Sao lưu sổ kế toán đêm', 'sao_luu --giu_dem 10', true, 'Ready', 'Hằng ngày 01:30', iso(-60 * 16), iso(60 * 7), false, 'Đã sao lưu 10 sổ'),
        t('Máy chủ ghi sổ XII', 'host_xii --nen', true, 'Running', 'Khi khởi động máy', '', iso(60 * 30), false, 'Đang chạy'),
        t('ERP nền', 'erp --nen', true, 'Running', 'Khi khởi động máy', '', iso(60 * 30), false, 'Đang chạy'),
        t('Cầu nối sổ sách', 'cau_noi --nen', true, 'Ready', 'Mỗi 10 phút', iso(-4), iso(6), true, 'Lần trước báo lỗi: hết thời gian chờ kết nối sổ'),
        t('Dọn tệp tạm', 'don_tep_tam --cu_hon 7', false, 'Disabled', 'Chủ nhật 03:00', '', iso(60 * 24 * 9), false, 'Đã tắt')
      ],
      ghi_chu: 'Bản demo: lịch mẫu, không điều khiển máy nào thật.'};
  });

  // ---------------------------------------------------------------- Báo cáo điều hành
  G.dang_ky('/api/v2/bao_cao_dh', () => {
    const t = tongTinh(), thang = [];
    for (let m = 1; m <= MOC; m++) {
      const con = D.CT.filter(c => CTY[c[0]].ds.some(g => g.t === m)).length, co = m === 1 ? 9 : D.CT.length;
      thang.push({thang: 'T' + m, co_so: co, du: co - con, con});
    }
    return {thang_moc: MOC, bao_cao: {luc: G.luc(95)}, khach_ngung: 2, xem_het: true, chia_se: 'Báo cáo kế toán (thư mục chia sẻ)',
      tong: t.tong, ban: t.ban.map(b => ({ten: b.ten, so_cty: b.so_cty, du_t10: b.du_t10, tien_do: b.tien_do, o_con: b.o_con, cao: b.cao, may: b.may, nguoi: b.nguoi})),
      thang, viec_nang: viecNang(), dot: G.DOT.map(x => ({dot: x.dot, chi_xem: x.chi_xem, viec: x.viec.map(v => G.VIEC[v] || v), tu_ky: x.tu_ky, den_ky: x.den_ky, so_luong_so: x.so_luong_so, o_xong: x.o_xong, o_du_kien: x.o_du_kien,
        nhan_vien: x.nhan_vien.map(G.tenKt)})),
      tep: [{ten: 'bao_cao_tong_cong_viec.xlsx', luc: G.luc(95), kb: 148, duong: 'Báo cáo/Tổng hợp/bao_cao_tong_cong_viec.xlsx'},
        {ten: 'viec_ton_theo_ke_toan.xlsx', luc: G.luc(95), kb: 96, duong: 'Báo cáo/Tổng hợp/viec_ton_theo_ke_toan.xlsx'},
        {ten: 'tien_do_dot_dem.pdf', luc: G.luc(60 * 13), kb: 212, duong: 'Báo cáo/Đợt chạy/tien_do_dot_dem.pdf'}]};
  });

  // ---------------------------------------------------------------- Quy trình kế toán
  const QT = [
    ['tai_hd', 'Hoá đơn đầu vào, đầu ra tải từ cổng thuế qua Huvisoft, đối chiếu với bảng kê.', false, 'Mai'],
    ['phan_tich', 'Máy đọc hoá đơn, gợi ý mã hàng, tài khoản, kho.', false, 'Mai'],
    ['ghi_trong_nguong', 'Hoá đơn đủ điều kiện thì tự lập chứng từ; còn lại chờ người duyệt.', false, 'An'],
    ['so_phu', 'Nhập sao kê ngân hàng, ghép với hoá đơn, tự ghi dòng chắc chắn.', false, 'An'],
    ['phan_bo', 'Lập bút toán khấu hao tài sản, phân bổ công cụ dụng cụ.', false, 'Khang'],
    ['trich_luong', 'Trích lương, bảo hiểm, thuế TNCN theo bảng lương tháng.', false, 'Phúc'],
    ['tong_hop', 'Tổng hợp số liệu cuối tháng, khấu trừ GTGT.', false, 'Ngân'],
    ['gia_thanh', 'Tính giá xuất kho, giá thành, nhập kho thành phẩm.', true, 'Khang'],
    ['ket_chuyen', 'Kết chuyển lãi lỗ tháng.', true, 'Tín'],
    ['bao_cao', 'Lập báo cáo tháng gửi kế toán, khách.', false, 'Ngân'],
    ['to_khai', 'Lập tờ khai GTGT (XML HTKK) cho công ty khai tháng.', false, 'Phúc'],
    ['khoa_so', 'Khoá sổ tháng sau khi mọi việc xong (quản trị).', true, 'Tín']
  ];
  G.dang_ky('/api/v2/quy_trinh', qs => {
    const kyChon = /^\d{4}-\d{2}$/.test(qs.ky || '') ? qs.ky : G.KY;
    const so_sang = kyChon < G.KY ? -1 : kyChon > G.KY ? 1 : 0;
    const buoc = QT.map((q, i) => {
      const r = {stt: i + 1, ten: G.VIEC[q[0]], noi_thang: q[2], mo_ta: q[1], ai: q[3], xong: 0, tam: 0, can: 0, cho: 0, chua: 0, so_can: []};
      D.CT.forEach(c => {
        const o = (G.O[c[0]] || {})[q[0]]; let tt = o ? o.trang_thai : 'CHUA_LAM';
        if (so_sang < 0) tt = (i + c[1].length) % 23 === 0 ? 'CAN_NGUOI' : 'XONG'; else if (so_sang > 0) tt = 'CHUA_LAM';
        if (tt === 'XONG' || tt === 'BO_QUA') r.xong++; else if (tt === 'TAM_TINH') r.tam++;
        else if (tt === 'CAN_NGUOI' || tt === 'LOI') { r.can++; r.so_can.push(c[0]); } else if (tt === 'CHO_BUOC_TRUOC' || tt === 'CHO_SO_RANH') r.cho++; else r.chua++;
      });
      return r;
    });
    return {ky: kyChon, so_so: D.CT.length, xem_het: true, khach_ngung: 2, khong_cham: [], buoc};
  });

  // ---------------------------------------------------------------- Vai trò và quyền
  const QUYEN = [['ho_so.xem', 'Xem hồ sơ của mình'], ['ho_so.xem_tat_ca', 'Xem hồ sơ mọi kế toán'], ['ho_so.chuan_bi', 'Chuẩn bị hồ sơ đối chiếu'], ['ho_so.duyet', 'Duyệt hồ sơ'],
    ['dot.chi_xem', 'Tạo đợt chạy chỉ xem'], ['dot.chay_that', 'Chạy thật (ghi sổ)'], ['dot.dung', 'Dừng khẩn đợt đang chạy'], ['nhat_ky.xem', 'Xem nhật ký'], ['he_thong.nut', 'Thao tác hệ thống (Trạm)']];
  G.dang_ky('/api/v2/vai_tro', () => ({
    toi: {ten: G.TOI.ten, ten_vai_tro: G.TOI.ten_vai_tro, vai_tro: G.TOI.vai_tro}, quan_tri: true,
    quyen: QUYEN.map(q => ({ma: q[0], ten: q[1]})),
    vai_tro: [
      {ma: 'AM_GIAM_DOC', ten: 'Quản trị', so_tk: 1, quyen: QUYEN.map(q => q[0])},
      {ma: 'AM_KE_TOAN_TRUONG', ten: 'Kế toán trưởng', so_tk: 1, quyen: ['ho_so.xem', 'ho_so.xem_tat_ca', 'ho_so.chuan_bi', 'ho_so.duyet', 'dot.chi_xem', 'dot.chay_that', 'nhat_ky.xem']},
      {ma: 'AM_KE_TOAN', ten: 'Kế toán', so_tk: 3, quyen: ['ho_so.xem', 'ho_so.chuan_bi', 'dot.chi_xem', 'nhat_ky.xem']},
      {ma: 'AM_KIEM_SOAT', ten: 'Kiểm soát nội bộ', so_tk: 1, quyen: ['ho_so.xem', 'ho_so.xem_tat_ca', 'ho_so.duyet', 'nhat_ky.xem']}
    ],
    ghi_chu: 'Bản demo: bảng quyền mẫu; chọn vai trò nào cũng không đổi gì.'
  }));

  // ---------------------------------------------------------------- đèn Trạm (demo_api.js hiện trả den: [] cho /api/trang_thai – xem báo cáo; dữ liệu để sẵn ở đây)
  G.DEN = [
    {nhom: 'ERP Ánh Mai', ten: 'ERP nền', muc: 'TOT', noi: 'Đang chạy, trả lời trong 0,2 giây'},
    {nhom: 'ERP Ánh Mai', ten: 'Cổng di động', muc: 'TOT', noi: 'Sẵn sàng'},
    {nhom: 'Sổ kế toán', ten: 'Cầu nối sổ sách', muc: 'VANG', noi: 'Lần trước báo lỗi hết thời gian chờ, đã tự thử lại'},
    {nhom: 'Sổ kế toán', ten: 'Máy chủ ghi sổ XII', muc: 'TOT', noi: 'Nối được, 10 sổ mở'},
    {nhom: 'Sổ kế toán', ten: 'Trạm UNESCO XII', muc: 'XAM', noi: 'Chờ người đăng nhập trên máy'},
    {nhom: 'BOT', ten: 'BOT điều hành', muc: 'TOT', noi: 'Đang chạy đợt ' + G.DOT[0].dot},
    {nhom: 'BOT', ten: 'Huvisoft của BOT', muc: 'TOT', noi: 'Đang đăng nhập'}
  ];
})();

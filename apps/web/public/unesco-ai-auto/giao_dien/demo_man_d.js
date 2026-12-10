/* demo_man_d: Tạo đợt công việc (cây + lưới ô), hộp chi tiết ô «Cần người», chi tiết đợt (o[], can_nguoi[], bo_qua[]),
   POST /api/dot (đợt mô phỏng tự chạy rồi kết thúc), Theo dõi tiến độ, Phân tích sau đợt. Dữ liệu bịa hoàn toàn, mọi thao tác chỉ ở bộ nhớ. */
'use strict';
(function () {
  const G = window.DEMO_API, D = window.DEMO;
  if (!G || !D) return;
  const KY = G.KY, O = G.O, DOT = G.DOT, VIEC = G.VIEC, CONG_VIEC = G.CONG_VIEC;
  const VIEC_DS = CONG_VIEC.filter(v => v !== 'khoa_so');          // 11 việc có ô
  const XONG_TT = ['XONG', 'TAM_TINH', 'DA_KHOA', 'DU_HD', 'KPS', 'BO_QUA_NGUOI'];
  const CN_TT = ['CAN_NGUOI', 'LOI', 'BO_QUA', 'CHO_SO_RANH', 'BO_QUA_NGUOI'];
  const pad = n => String(n).padStart(2, '0');
  const H = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; };
  const ctCua = so => D.CT.find(c => c[0] === so) || [so, so, '', '', ''];
  const kyList = (tu, den) => {
    tu = tu || KY; den = den || tu; if (den < tu) den = tu;
    let [y, m] = tu.split('-').map(Number); const kq = [];
    while (kq.length < 12) { const k = y + '-' + pad(m); if (k > den) break; kq.push(k); m++; if (m > 12) { m = 1; y++; } }
    return kq.length ? kq : [tu];
  };

  // ------------------------------------------------------------ lý do máy ghi (khớp bộ nhận dạng HUONG_DAN / hdLyDoChinh của giao diện)
  const CAT = {
    tai_hd: {
      CAN_NGUOI: [f => `Phiên cổng thuế của tài khoản HĐĐT đã hết hạn – MST ${f.mst}: Huvisoft chưa tải được hoá đơn tháng`,
        f => `MST ${f.mst} chưa có trong «Tài khoản HĐĐT» của Huvisoft – chưa tải được hoá đơn tháng`,
        f => `Huvisoft đã tải ${f.a} hoá đơn nhưng có ${f.b} dòng trên bảng kê thuế không có hoá đơn điện tử khớp – cổng hoá đơn chưa cho qua`,
        f => `Huvisoft chưa có tên hàng của ${f.b}/${f.a} HĐ – các hoá đơn đủ tên hàng đã nhập`,
        f => 'Huvisoft chưa đồng bộ xong tháng này – chờ vài phút rồi chạy lại'],
      LOI: [f => 'Huvisoft cần đăng nhập – máy không tự đăng nhập lại được nên chưa tải được hoá đơn'],
      BO_QUA: [f => 'Tháng chưa có hoá đơn điện tử nào trong sổ (bảng kê thuế cũng trống)']
    },
    phan_tich: {CAN_NGUOI: [f => `Còn ${f.b + 2} hoá đơn chờ người: thiếu mã hàng hoặc tài khoản, máy không tự đoán`]},
    ghi_trong_nguong: {CAN_NGUOI: [f => `Còn ${f.b + 3} hoá đơn chờ người: thiếu mã hàng, tài khoản, kho hoặc vượt ngưỡng tự ghi`,
      f => 'Sổ có nhiều kho nhưng chưa chọn kho mặc định: thiếu tham số AI_MaKho']},
    so_phu: {CAN_NGUOI: [f => `Còn ${f.a} dòng sổ phụ chờ duyệt: chưa chọn tài khoản đối ứng`], BO_QUA: [f => 'Tháng chưa có sao kê ngân hàng']},
    phan_bo: {CAN_NGUOI: [f => 'Phân bổ vào tài khoản 154 cần đối tượng giá thành – thẻ công cụ PBCP' + pad(f.b) + ' chưa chọn']},
    trich_luong: {CAN_NGUOI: [f => 'Tháng đã có bút toán lương khác ngoài bảng lương của máy – máy không tự chọn'], BO_QUA: [f => 'Tháng chưa có bảng lương và chưa có bút toán lương (Có 334)']},
    tong_hop: {CAN_NGUOI: [f => 'Bước trước chưa xong: còn hoá đơn chờ người ở bước hạch toán']},
    gia_thanh: {CAN_NGUOI: [f => 'Kho âm cuối tháng: ' + f.b + ' mã hàng âm tồn cuối ngày (xuất nhiều hơn tồn đầu + nhập)',
      f => 'Sổ chưa chọn cách tính giá xuất kho cho máy (bình quân di động hay bình quân cuối kỳ)',
      f => 'Tháng có chi phí sản xuất (Nợ 154) nhưng chưa có phiếu kết chuyển thành phẩm']},
    ket_chuyen: {CAN_NGUOI: [f => `Chưa đủ số liệu để kết chuyển lãi lỗ: còn ${f.b + 1} hoá đơn chưa hạch toán`]},
    bao_cao: {CAN_NGUOI: [f => 'Báo cáo tài chính TT99 lập trên màn hình riêng, máy không tự nộp'], BO_QUA: [f => 'Sổ kê khai GTGT theo quý – không lập báo cáo thuế ở tháng này']},
    to_khai: {CAN_NGUOI: [f => 'Sổ chưa chọn kỳ kê khai thuế GTGT (tháng hay quý)'], BO_QUA: [f => 'Sổ kê khai GTGT theo quý – không lập tờ khai ở tháng này']}
  };
  const CHUNG = {
    CAN_NGUOI: ['Còn hoá đơn chờ người: máy dừng ở bước này, cần kế toán xem lại'],
    LOI: ['Cổng thuế không trả lời, máy sẽ thử lại ở vòng sau'],
    BO_QUA: ['Tháng chưa có sao kê ngân hàng'],
    CHO_BUOC_TRUOC: ['Bước trước chưa xong: cần người xử lý trước'],
    TAM_TINH: ['Tạm tính theo giá bình quân tháng trước, chờ chốt giá'],
    CHUA_LAM: [''], XONG: [''], BO_QUA_NGUOI: [''], DU_HD: [''], CHO_SO_RANH: ['Sổ đang được kế toán mở, máy chờ sổ rảnh'], DA_KHOA: ['']
  };
  function lyDo(so, viec, tt, ky) {
    const h = H(so + '|' + viec + '|' + tt + '|' + (ky || KY));
    const f = {mst: ctCua(so)[2], a: 8 + h % 33, b: 1 + (h >> 5) % 5};
    const ds = (CAT[viec] && CAT[viec][tt]) || null;
    if (ds) return ds[h % ds.length](f);
    const c = CHUNG[tt] || ['']; return c[h % c.length];
  }

  // ------------------------------------------------------------ trạng thái ô theo (sổ, việc, kỳ)
  const MOV = {};   // các tháng khác KY (sinh theo hạt băm, sửa được)
  function ST(so, viec, ky) {
    if (ky === KY) { const x = (O[so] || {})[viec]; if (x) return x; return (MOV[so + '|' + viec + '|' + ky] = MOV[so + '|' + viec + '|' + ky] || {trang_thai: 'CHUA_LAM', ly_do: '', lan: 0, luc: ''}); }
    const key = so + '|' + viec + '|' + ky;
    if (MOV[key]) return MOV[key];
    const h = H(key) % 100; let tt;
    if (ky < KY) tt = h < 86 ? 'XONG' : h < 90 ? 'TAM_TINH' : h < 96 ? 'CAN_NGUOI' : h < 99 ? 'BO_QUA' : 'LOI'; else tt = 'CHUA_LAM';
    return (MOV[key] = {trang_thai: tt, ly_do: lyDo(so, viec, tt, ky), lan: tt === 'CHUA_LAM' ? 0 : 1 + h % 3, luc: tt === 'CHUA_LAM' ? '' : G.luc(60 * (1 + h % 400))});
  }
  // làm lý do của ô gốc (demo_api sinh ngẫu nhiên, lệch việc) khớp từng bước để hướng dẫn hiển thị đúng
  D.CT.forEach(c => VIEC_DS.forEach(v => { const x = (O[c[0]] || {})[v]; if (x) x.ly_do = lyDo(c[0], v, x.trang_thai, KY); }));

  // ------------------------------------------------------------ xác nhận của người, tệp xác nhận
  const XN = {};    // so|viec|ky -> {loai, ten, nguoi, luc, ly_do, truoc}
  const TEP = {};   // so|viec|ky -> [chuỗi]
  const kk = (so, v, k) => so + '|' + v + '|' + k;

  function viecCanLam(ma, tt, ly) {
    if (!['CAN_NGUOI', 'LOI', 'BO_QUA'].includes(tt)) return [];
    const L = {
      tai_hd: ['Tải tay từ Huvisoft: hoá đơn mua vào và bán ra của tháng', 'Đối chiếu bảng kê thuế GTGT với hoá đơn điện tử', 'Nếu cổng thuế không có hoá đơn nào: xác nhận tháng không phát sinh'],
      phan_tich: ['Mở AI hoá đơn → lọc hoá đơn chờ duyệt', 'Chọn mã hàng, tài khoản cho từng hoá đơn rồi bấm Duyệt'],
      ghi_trong_nguong: ['Mở AI hoá đơn → kiểm mã hàng, tài khoản, kho máy gợi ý', 'Hoá đơn trùng, đã huỷ: đánh dấu Bỏ qua và ghi lý do'],
      so_phu: ['Duyệt từng dòng sổ phụ: chọn tài khoản đối ứng, khách hàng', 'Dòng không rõ nội dung: hỏi khách rồi duyệt'],
      phan_bo: ['Mở thẻ công cụ / tài sản theo mã trong lý do', 'Chọn đối tượng giá thành hoặc đổi tài khoản chi phí sang 627 / 642'],
      trich_luong: ['Lấy bảng chấm công / bảng lương tháng của khách', 'Thả tệp Excel vào thư mục bảng lương của sổ hoặc làm Trích lương trên XII'],
      tong_hop: ['Làm các ô ở bước trước (hạch toán hoá đơn) rồi chạy lại'],
      gia_thanh: ['Đọc từng mã hàng âm: tìm hoá đơn mua thiếu hoặc phiếu xuất nhầm', 'Chọn cách tính giá xuất kho ở Trạm ERP → Cài chuỗi tự động', 'Lập phiếu nhập thành phẩm nếu thiếu'],
      ket_chuyen: ['Xử lý hoá đơn còn lại ở ô Hạch toán hoá đơn', 'Tháng không phát sinh: xác nhận không phát sinh'],
      bao_cao: ['Lập báo cáo tài chính TT99 trên màn hình riêng', 'Kiểm số liệu, ký và nộp do người làm'],
      to_khai: ['Chọn kỳ kê khai Tháng hoặc Quý ở Báo cáo & thuế → Kỳ kê khai', 'Chạy lại ô Tờ khai']
    };
    const ds = (L[ma] || ['Mở UNESCO XII làm việc ghi trong lý do']).slice();
    return ds;
  }
  function oFull(so, ma, ky) {
    const c = ctCua(so), s = ST(so, ma, ky), x = XN[kk(so, ma, ky)] || null;
    return {so, viec: VIEC[ma] || ma, ma_viec: ma, ky, trang_thai: s.trang_thai, ly_do: s.ly_do || '', lan: s.lan || 0, luc: s.luc || '', nhan_vien: G.tenKt(c[4]), dn: c[4],
      viec_can_lam: viecCanLam(ma, s.trang_thai === 'BO_QUA_NGUOI' && x && x.truoc ? x.truoc : s.trang_thai, s.ly_do),
      tep_da_xac_nhan: (TEP[kk(so, ma, ky)] || []).slice(), xac_nhan: x ? {loai: x.loai, ten: x.ten, nguoi: x.nguoi, luc: x.luc, ly_do: x.ly_do} : null};
  }
  const oLite = (so, ma, ky) => { const s = ST(so, ma, ky), c = ctCua(so); return {so, viec: VIEC[ma] || ma, ma_viec: ma, ky, trang_thai: s.trang_thai, ly_do: s.ly_do || '', lan: s.lan || 0, luc: s.luc || '', nhan_vien: G.tenKt(c[4])}; };

  // ------------------------------------------------------------ phạm vi và số liệu đợt
  const SC = {};    // mã đợt -> [[so, viec, ky]]
  const REC = {};   // đợt do người dùng lập: tiến độ mô phỏng
  function phamVi(d) {
    if (SC[d.dot]) return SC[d.dot];
    const ks = kyList(d.tu_ky, d.den_ky), nv = d.nhan_vien || [], cells = [];
    (d.viec || []).forEach(v => { if (!VIEC_DS.includes(v)) return; G.soDsCua().filter(c => !nv.length || nv.includes(c[4])).forEach(c => ks.forEach(k => cells.push([c[0], v, k]))); });
    return (SC[d.dot] = cells);
  }
  function thongKe(d) {
    const cells = phamVi(d), nvSet = [];
    cells.forEach(c => { const dn = ctCua(c[0])[4]; if (!nvSet.includes(dn)) nvSet.push(dn); });
    let cn = 0; const boQua = {};
    cells.forEach(c => { const s = ST(c[0], c[1], c[2]); if (['CAN_NGUOI', 'LOI'].includes(s.trang_thai)) cn++; if (s.trang_thai === 'BO_QUA' && !boQua[c[0]]) boQua[c[0]] = s.ly_do; });
    d.o_can_nguoi = cn; d.so_bo_qua = Object.keys(boQua).length; d.o_du_kien = cells.length; d.so_luong_so = new Set(cells.map(c => c[0])).size;
    if (d.chi_xem) { d.o_xong = 0; d.but_toan_ghi = 0; }
    else if (d.trang_thai !== 'DANG_CHAY') d.o_xong = cells.filter(c => XONG_TT.includes(ST(c[0], c[1], c[2]).trang_thai)).length;
    return {cells, boQua};
  }
  function baoCao(d, cells, boQua) {
    const dem = {}; cells.forEach(c => { const t = ST(c[0], c[1], c[2]).trang_thai; dem[t] = (dem[t] || 0) + 1; });
    return ['BÁO CÁO ĐỢT ' + d.dot + (d.chi_xem ? ' (CHỈ XEM)' : ' (CHẠY THẬT)'), 'Kỳ: ' + d.tu_ky + (d.den_ky !== d.tu_ky ? ' → ' + d.den_ky : ''), 'Kế toán: ' + ((d.nhan_vien || []).map(G.tenKt).join(', ') || 'tất cả'),
      'Bước: ' + (d.viec || []).map(v => VIEC[v] || v).join(' → '), 'Bắt đầu: ' + d.luc_bat_dau + (d.luc_ket_thuc ? ' · Kết thúc: ' + d.luc_ket_thuc : ' · đang chạy'), '',
      'Ô dự kiến: ' + cells.length + ' · đã xử lý: ' + d.o_xong, ...Object.entries(dem).map(([k, n]) => '  ' + k + ': ' + n), '',
      'Sổ bị bỏ qua: ' + Object.keys(boQua).length, ...Object.entries(boQua).map(([s, l]) => '  ' + s + ' – ' + l), '', '(Bản demo: dữ liệu giả, không ghi vào sổ nào.)'].join('\n');
  }
  function chiTietDot(qs) {
    const d = DOT.find(x => x.dot === qs.dot) || DOT[0];
    const {cells, boQua} = thongKe(d);
    const o = cells.slice(0, 600).map(c => oLite(c[0], c[1], c[2]));
    const cnList = cells.filter(c => CN_TT.includes(ST(c[0], c[1], c[2]).trang_thai)).map(c => oFull(c[0], c[1], c[2]));
    return Object.assign({}, d, {o, can_nguoi: cnList, bo_qua: Object.entries(boQua).map(([so, ly_do]) => ({so, ly_do})), bao_cao: baoCao(d, cells, boQua)});
  }
  DOT.forEach(d => { try { thongKe(d); } catch (e) {} });

  // ------------------------------------------------------------ đợt mô phỏng tự chạy
  function xuLyO(c, ma) {
    const s = ST(c[0], c[1], c[2]);
    if (XONG_TT.includes(s.trang_thai)) return;
    const h = H(c[0] + c[1] + c[2] + ma) % 100; let tt;
    if (h < 66) tt = 'XONG'; else if (h < 84) tt = 'CAN_NGUOI'; else if (h < 90) tt = 'LOI'; else if (h < 95) tt = 'BO_QUA'; else tt = 'CHO_BUOC_TRUOC';
    s.trang_thai = tt; s.lan = (s.lan || 0) + 1; s.luc = G.luc(0); s.ly_do = lyDo(c[0], c[1], tt, c[2]);
  }
  let nhipMoPhong = null;
  const conDotChay = () => Object.keys(REC).some(ma => !REC[ma].xong && DOT.some(d => d.dot === ma && d.trang_thai === 'DANG_CHAY'));
  function dungNhipMoPhong() { clearInterval(nhipMoPhong); nhipMoPhong = null; }
  function capNhatMoPhong() {
    if (document.hidden) { dungNhipMoPhong(); return; }
    Object.keys(REC).forEach(ma => {
      const r = REC[ma], d = DOT.find(x => x.dot === ma), cells = SC[ma]; if (!d || r.xong) return;
      if (d.trang_thai === 'DUNG') { r.xong = true; return; }
      const n = Math.min(cells.length, Math.floor((Date.now() - r.t0) / 1200));
      while (r.p < n) { xuLyO(cells[r.p], ma); r.p++; }
      d.o_xong = cells.slice(0, r.p).filter(c => XONG_TT.includes(ST(c[0], c[1], c[2]).trang_thai)).length;
      if (r.p >= cells.length) { r.xong = true; d.trang_thai = 'XONG'; d.luc_ket_thuc = G.luc(0); d.but_toan_ghi = 20 + H(ma) % 180; d.tom_tat = 'Đã chạy xong ' + cells.length + ' ô'; thongKe(d); }
    });
    if (!conDotChay()) dungNhipMoPhong();
  }
  function henMoPhong() {
    if (document.hidden || !conDotChay()) { dungNhipMoPhong(); return; }
    // Dùng thời gian đã trôi qua: đợt vẫn có tiến độ đúng khi quay lại tab.
    capNhatMoPhong();
    if (conDotChay() && nhipMoPhong === null) nhipMoPhong = setInterval(capNhatMoPhong, 1000);
  }
  document.addEventListener('visibilitychange', henMoPhong);
  function lapDot(b) {
    b = b || {};
    let chon = b.chon_o;
    if (!chon) {
      chon = {}; const vs = String(b.viec || '').split(',').filter(Boolean);
      const ds = b.so ? String(b.so).split(',').map(s => s.trim()).filter(Boolean) : G.soDsCua(b.nhan_vien).map(c => c[0]);
      ds.forEach(s => chon[s] = vs.slice());
    }
    const ks = kyList(b.tu_ky, b.den_ky), chiXem = String(b.chi_xem) !== '0', cells = [];
    CONG_VIEC.forEach(v => Object.keys(chon).forEach(so => { if (!G.O[so] || !(chon[so] || []).includes(v) || !VIEC_DS.includes(v)) return;
      ks.forEach(k => { if (chiXem || !XONG_TT.includes(ST(so, v, k).trang_thai)) cells.push([so, v, k]); }); }));
    if (!cells.length) return {ok: false, noi: 'Không có ô nào cần chạy: các ô đã chọn đều đã xong.'};
    let ma = G.maDot(0, ''), n = 1; const goc = ma; while (DOT.some(x => x.dot === ma)) ma = goc + '_' + (n++);
    const nv = [], vi = []; cells.forEach(c => { const dn = ctCua(c[0])[4]; if (!nv.includes(dn)) nv.push(dn); if (!vi.includes(c[1])) vi.push(c[1]); });
    const d = {dot: ma, trang_thai: chiXem ? 'XONG' : 'DANG_CHAY', chi_xem: chiXem, nhan_vien: nv, viec: vi, tu_ky: ks[0], den_ky: ks[ks.length - 1], so_luong_so: Object.keys(chon).length, o_du_kien: cells.length, o_xong: 0,
      so_bo_qua: 0, but_toan_ghi: 0, o_can_nguoi: 0, tom_tat: (chiXem ? 'Lập kế hoạch ' : 'Chạy ') + vi.map(v => VIEC[v]).join(', ') + ' cho ' + Object.keys(chon).length + ' sổ kỳ ' + ks[0],
      luc_bat_dau: G.luc(0), luc_ket_thuc: chiXem ? G.luc(0) : ''};
    SC[ma] = cells; DOT.unshift(d);
    if (!chiXem) { REC[ma] = {p: 0, t0: Date.now(), xong: false}; henMoPhong(); } else thongKe(d);
    return {ok: true, dot: ma, noi: 'Bản demo: đã lập đợt ' + ma + ' (' + cells.length + ' ô, ' + (chiXem ? 'chỉ xem' : 'chạy thật mô phỏng') + '). Không ghi vào sổ nào.'};
  }

  // ------------------------------------------------------------ cây nhân viên → sổ → ô
  const NG = {};      // sổ -> {ten_loai, tu_ky, ly_do, nguoi, luc, loai}
  const AN_MAY = {DONG_HUNG_2026: true};
  const KPSX = {};    // sổ -> [tháng số]
  const LOAI_NGUNG = {GIAI_THE: 'Giải thể', NGUNG_DICH_VU: 'Ngừng dịch vụ', TAM_NGUNG: 'Tạm ngừng kinh doanh'};
  function cay(qs) {
    const ks = kyList(qs.tu_ky, qs.den_ky);
    const nhan_vien = D.KT.map(k => ({dn: k.dn, ten: k.ten, so: G.soDsCua(k.dn).map(c => {
      const so = c[0], o = {}; VIEC_DS.forEach(v => { o[v] = ks.map(k2 => ST(so, v, k2).trang_thai); });
      const kps = KPSX[so] || [], phuKps = ks.every(k2 => kps.includes(+k2.slice(5)));
      const an = phuKps ? 'KPS' : AN_MAY[so] ? 'MAY_KPS' : (NG[so] && NG[so].loai === 'TAM_NGUNG') ? 'TAM_NGUNG' : '';
      return {so, ten: c[1], mst: c[2], loai_hinh: c[3], o, khong_cham: false, an, an_noi: an === 'MAY_KPS' ? 'Không chứng từ, không hoá đơn 2 tháng liền; đêm máy chỉ kiểm hoá đơn' : an === 'KPS' ? 'Kế toán đã xác nhận không phát sinh' : an === 'TAM_NGUNG' ? 'Đánh dấu tạm ngừng kinh doanh' : '',
        an_thang: ks.map(k2 => kps.includes(+k2.slice(5)) ? 'KPS' : an === 'MAY_KPS' ? 'MAY_KPS' : an === 'TAM_NGUNG' ? 'TAM_NGUNG' : ''),
        ngung: NG[so] && NG[so].loai !== 'TAM_NGUNG' ? NG[so] : null, phat_sinh_lai: false, goi_y: so === 'MINH_KHANG_2026' && !an};
    })}));
    return {thang: ks, viec: VIEC_DS.map(v => [v, VIEC[v]]), nhan_vien, co_ten: true, an_dang_doc: false, duoc_danh_dau: true, loai_ngung: LOAI_NGUNG};
  }
  // ------------------------------------------------------------ hành động trên ô
  function hanhDong(b) {
    const {so, ma_viec: ma, ky, hanh_dong: hd} = b, ly = (b.ly_do || '').trim(), key = kk(so, ma, ky), s = ST(so, ma, ky), nguoi = G.TOI.ten;
    const ghi = (loai, noi) => { XN[key] = {loai, ten: nguoi, nguoi: G.TOI.nguoi, luc: G.luc(0), ly_do: ly || '(không ghi lý do)', truoc: XN[key] && XN[key].truoc || s.trang_thai}; s.trang_thai = 'BO_QUA_NGUOI'; s.luc = G.luc(0); return {ok: true, noi}; };
    if (hd === 'xac_nhan_dung') return ghi('xac_nhan_dung', 'Đã ghi xác nhận ĐÚNG – ô thôi hiện «Cần người» (bản demo, chỉ mô phỏng).');
    if (hd === 'bo_qua') return ghi(b.khong_phat_sinh === '1' ? 'khong_phat_sinh' : 'bo_qua', b.khong_phat_sinh === '1' ? 'Đã ghi «Không phát sinh» vào bảng xác nhận chung của sổ (mô phỏng).' : 'Đã ghi bỏ qua ô này – bot không làm cho tới khi huỷ (mô phỏng).');
    if (hd === 'huy_bo_qua') { const x = XN[key]; if (x) { s.trang_thai = x.truoc && x.truoc !== 'BO_QUA_NGUOI' ? x.truoc : 'CAN_NGUOI'; delete XN[key]; } return {ok: true, noi: 'Đã huỷ – bot sẽ làm lại ô này ở vòng sau (mô phỏng).'}; }
    const XNHD = {khong_phat_sinh: 'Tháng không phát sinh hoá đơn', khong_phat_sinh_mua: 'Chiều mua vào không phát sinh', khong_phat_sinh_ban: 'Chiều bán ra không phát sinh', bang_ke_du: 'Bảng kê thuế đã đủ'};
    if (XNHD[hd]) { (TEP[key] = TEP[key] || []).push(XNHD[hd] + (ly ? ' – ' + ly : '')); return {ok: true, noi: 'Đã ghi xác nhận «' + XNHD[hd] + '». Bấm «Chạy lại ô này» để cổng hoá đơn kiểm lại (mô phỏng).'}; }
    return {ok: true, noi: 'Bản demo: thao tác chỉ mô phỏng.'};
  }

  // ------------------------------------------------------------ theo dõi tiến độ
  const TIENDO = {};   // so|viec|ky -> {tt: CHO_CHAY|CHUA_XONG|XONG, ...}
  (function seed() {
    const cn = [], xg = [];
    D.CT.forEach(c => VIEC_DS.forEach(v => { const s = ST(c[0], v, KY); if (s.trang_thai === 'XONG') xg.push([c[0], v]); else if (s.trang_thai === 'CAN_NGUOI') cn.push([c[0], v]); else if (s.trang_thai === 'LOI') cn.push([c[0], v]); }));
    xg.slice(0, 3).forEach((c, i) => { TIENDO[kk(c[0], c[1], KY)] = {tt: 'XONG', luc_da_lam: G.luc(60 * (3 + i)), luc_xong: G.luc(60 * (2 + i)), ten: G.tenKt(ctCua(c[0])[4]), lan_lam: 1}; });
    if (cn[0]) TIENDO[kk(cn[0][0], cn[0][1], KY)] = {tt: 'CHUA_XONG', luc_da_lam: G.luc(50), luc_xong: G.luc(40), ten: G.tenKt(ctCua(cn[0][0])[4]), lan_lam: 2, ly_do_moi: ST(cn[0][0], cn[0][1], KY).ly_do};
    if (cn[1]) TIENDO[kk(cn[1][0], cn[1][1], KY)] = {tt: 'CHO_CHAY', luc_da_lam: G.luc(3), ten: G.tenKt(ctCua(cn[1][0])[4]), lan_lam: 1, t: Date.now()};
  })();
  function giaiQuyetTienDo() {
    Object.keys(TIENDO).forEach(k => { const x = TIENDO[k]; if (x.tt !== 'CHO_CHAY' || Date.now() - (x.t || 0) < 20000) return;
      const [so, ma, ky] = k.split('|'), s = ST(so, ma, ky);
      if (H(k + x.luc_da_lam) % 100 < 70) { x.tt = 'XONG'; x.luc_xong = G.luc(0); s.trang_thai = 'XONG'; s.ly_do = ''; s.lan = (s.lan || 0) + 1; s.luc = G.luc(0); delete XN[k]; }
      else { x.tt = 'CHUA_XONG'; x.luc_xong = G.luc(0); x.ly_do_moi = s.ly_do || lyDo(so, ma, 'CAN_NGUOI', ky); s.lan = (s.lan || 0) + 1; }
    });
  }
  function tienDo(qs) {
    giaiQuyetTienDo();
    const ks = kyList(qs.tu_ky, qs.den_ky), nv = qs.nhan_vien || '';
    const cot = {can_lam: [], cho_may: [], chua_xong: [], hoan_thanh: []};
    D.CT.filter(c => !nv || c[4] === nv).forEach(c => VIEC_DS.forEach(v => ks.forEach(ky => {
      const key = kk(c[0], v, ky), td = TIENDO[key], s = ST(c[0], v, ky);
      if (td) {
        const o = oFull(c[0], v, ky), x = Object.assign({}, td, {so: c[0], viec: VIEC[v], ma_viec: v, ky, ly_do: o.ly_do, trang_thai: o.trang_thai, o});
        if (td.tt === 'CHO_CHAY') x.tt_ten = 'Chờ máy chạy lại';
        (td.tt === 'CHO_CHAY' ? cot.cho_may : td.tt === 'CHUA_XONG' ? cot.chua_xong : cot.hoan_thanh).push(x);
      } else if (['CAN_NGUOI', 'LOI'].includes(s.trang_thai)) cot.can_lam.push(oFull(c[0], v, ky));
    })));
    return {xem_het: true, nhan_vien: D.KT.map(k => [k.dn, k.ten]), cot, lich: {dot_dang_chay: DOT.some(d => d.trang_thai === 'DANG_CHAY'), luc: G.luc(1).replace(' ', 'T') + ':00'}};
  }
  // ------------------------------------------------------------ phân tích sau đợt
  function sauDot() {
    const NH = {MAY: 0, THIET_LAP: 0, KHACH: 0, KE_TOAN: 0, XUNG_DOT: 0}, pa = {}, tl = {};
    const PAN = {MAY: 'Máy tự chạy lại ở vòng sau – không cần ai bấm', THIET_LAP: 'Thiết lập sổ một lần (kỳ kê khai, cách tính giá xuất kho); máy tự chạy các tháng sau',
      KHACH: 'Chờ khách: đăng nhập lại cổng thuế / gửi sao kê / bảng lương', KE_TOAN: 'Kế toán xử lý hoá đơn chờ duyệt, kho âm trên UNESCO XII', XUNG_DOT: 'Xung đột phiên bản: mở lại ô rồi chạy lại'};
    D.CT.forEach(c => VIEC_DS.forEach(v => { const s = ST(c[0], v, KY); if (!['CAN_NGUOI', 'LOI', 'BO_QUA', 'CHO_BUOC_TRUOC'].includes(s.trang_thai)) return;
      const ly = s.ly_do || ''; let n;
      if (['LOI', 'CHO_BUOC_TRUOC'].includes(s.trang_thai)) n = 'MAY';
      else if (/chưa chọn kỳ kê khai|chưa chọn cách tính giá/.test(ly)) n = 'THIET_LAP';
      else if (/Phiên cổng thuế|chưa có trong «Tài khoản|sao kê|bảng lương|Huvisoft/.test(ly)) n = 'KHACH';
      else n = 'KE_TOAN';
      NH[n]++; (pa[n] = pa[n] || {so_o: 0, so: []}).so_o++; if (!pa[n].so.includes(c[0])) pa[n].so.push(c[0]);
      if (n === 'THIET_LAP') { const t = tl[c[0]] = tl[c[0]] || {nhan_vien: G.tenKt(c[4]), viec: []}; t.viec.push({phuong_an: /kỳ kê khai/.test(ly) ? 'Chọn kỳ kê khai Tháng / Quý ở Báo cáo & thuế → Kỳ kê khai' : 'Chọn cách tính giá xuất kho ở Trạm ERP → Cài chuỗi tự động', o: [VIEC[v] + ' ' + KY]}); }
    }));
    const dot = DOT.find(d => !d.chi_xem) || DOT[0] || {};
    return {dot: dot.dot || '', luc: G.luc(5).replace(' ', 'T'), ten_nhom: {MAY: 'Máy tự chạy lại', THIET_LAP: 'Thiết lập sổ một lần', KHACH: 'Chờ khách', KE_TOAN: 'Chờ kế toán', XUNG_DOT: 'Xung đột', KHONG_AP_DUNG: 'Không áp dụng'},
      dem: NH, phuong_an: Object.keys(pa).map(n => ({nhom: n, so_o: pa[n].so_o, so: pa[n].so, phuong_an: PAN[n]})).sort((a, b) => b.so_o - a.so_o), thiet_lap_so: tl};
  }

  // ------------------------------------------------------------ đăng ký đường
  G.dang_ky('/api/v2/dot', qs => chiTietDot(qs));
  G.dang_ky('/api/v2/cay', qs => cay(qs));
  G.dang_ky('/api/v2/xem_truoc', qs => {
    const ks = kyList(qs.tu_ky, qs.den_ky), ds = qs.so ? String(qs.so).split(',').map(s => s.trim()).filter(Boolean) : G.soDsCua(qs.nhan_vien).map(c => c[0]);
    const vao = [], loai = []; ds.forEach(s => { if (!O[s]) loai.push({so: s, ly_do: 'Không có sổ này trong phạm vi'}); else if (NG[s] && NG[s].loai !== 'TAM_NGUNG') loai.push({so: s, ly_do: 'Công ty đã đánh dấu ' + NG[s].ten_loai + ' – máy không kiểm'}); else vao.push({so: s}); });
    const nv = String(qs.viec || '').split(',').filter(Boolean).length;
    return {so_vao: vao, so_loai: loai, so_thang: ks.length, o_toi_da: vao.length * nv * ks.length, ghi_chu: 'Bản demo: phạm vi tính trên 10 công ty giả.'};
  });
  G.dang_ky('/api/dot', (qs, body, method) => method === 'POST' ? lapDot(body) : null);
  G.dang_ky('/api/bam', (qs, body, method) => {
    if (method !== 'POST' || !body) return null;
    if (body.nut === 'dung_dot') {
      const d = DOT.find(x => x.trang_thai === 'DANG_CHAY');
      if (!d) return {ok: false, noi: 'Không có đợt nào đang chạy.'};
      d.trang_thai = 'DUNG'; d.luc_ket_thuc = G.luc(0); if (REC[d.dot]) REC[d.dot].xong = true; henMoPhong(); return {ok: true, noi: 'Đã phát lệnh dừng đợt ' + d.dot + ' (mô phỏng). Ô đang làm được làm xong, không phát lệnh mới.'};
    }
    return {ok: true, noi: 'Bản demo: đã nhận lệnh «' + (body.nut || '') + '», chỉ mô phỏng.'};
  });
  G.dang_ky('/api/v2/cong_ty/ngung', (qs, body) => {
    if (!body || !body.so) return null;
    if (+body.ngung) { if (!String(body.ly_do || '').trim()) return {ok: false, noi: 'Cần ghi lý do / căn cứ.'};
      NG[body.so] = {loai: body.loai || 'GIAI_THE', ten_loai: LOAI_NGUNG[body.loai] || 'Giải thể', tu_ky: body.tu_ky || '', ly_do: body.ly_do, nguoi: G.TOI.ten, luc: G.luc(0)}; }
    else delete NG[body.so];
    return {ok: true, noi: 'Bản demo: đã ' + (+body.ngung ? 'đánh dấu' : 'bỏ đánh dấu') + ' công ty (mô phỏng).'};
  });
  G.dang_ky('/api/v2/cong_ty/hien_lai', (qs, body) => { if (!body || !body.so) return null; AN_MAY[body.so] = false; return {ok: true, noi: 'Đã hiện lại công ty ' + body.so + ' trong danh sách (mô phỏng).'}; });
  G.dang_ky('/api/v2/van_phong/kps', (qs, body, method) => {
    if (method !== 'POST' || !body || !body.so || !Array.isArray(body.thang)) return null;
    const a = KPSX[body.so] = KPSX[body.so] || []; body.thang.forEach(m => { if (!a.includes(+m)) a.push(+m); });
    return {ok: true, noi: 'Đã ghi «Không phát sinh» tháng ' + body.thang.join(', ') + ' cho ' + body.so + ' (mô phỏng, không ghi vào sổ nào).'};
  });
  G.dang_ky('/api/v2/o/chi_tiet', qs => qs.so && qs.ma_viec ? oFull(qs.so, qs.ma_viec, qs.ky || KY) : null);
  G.dang_ky('/api/v2/o/cong_ty', qs => { const c = ctCua(qs.so); return {so: c[0], ten: c[1], mst: c[2], loai_hinh: c[3], nhan_vien: G.tenKt(c[4])}; });
  G.dang_ky('/api/v2/o/hanh_dong', (qs, body, method) => method === 'POST' && body && body.so ? hanhDong(body) : null);
  G.dang_ky('/api/v2/o/tep', (qs, body, method) => method === 'POST' ? {ok: true, da_co: false, noi: 'Bản demo: đã nhận tệp ' + (qs.ten || '') + ' (không lưu).'} : null);
  G.dang_ky('/api/v2/huvi/dang_nhap', (qs, body, method) => method === 'POST' ? {ok: true, noi: 'Bản demo: đã đăng nhập Huvisoft (mô phỏng, không lưu mật khẩu).'} : null);
  G.dang_ky('/api/v2/tien_do', qs => tienDo(qs));
  G.dang_ky('/api/v2/tien_do/da_lam', (qs, body) => {
    if (!body || !body.so) return null; const key = kk(body.so, body.ma_viec, body.ky), c = ctCua(body.so);
    TIENDO[key] = {tt: 'CHO_CHAY', luc_da_lam: G.luc(0), ten: G.TOI.ten, lan_lam: ((TIENDO[key] || {}).lan_lam || 0) + 1, t: Date.now()};
    return {ok: true, noi: 'Đã xếp lịch: máy chạy lại ô ' + body.so + ' trong ít phút (mô phỏng).'};
  });
  G.dang_ky('/api/v2/tien_do/huy', (qs, body) => { if (!body || !body.so) return null; delete TIENDO[kk(body.so, body.ma_viec, body.ky)]; return {ok: true, noi: 'Đã huỷ lịch chạy lại – ô về «Cần làm» (mô phỏng).'}; });
  G.dang_ky('/api/v2/sau_dot', () => sauDot());
  // đề xuất chung: demo_api.js có thể gọi window.DEMO_D.dot(qs) nếu muốn thay handler /api/v2/dot của nó
  window.DEMO_D = {dot: chiTietDot, cay, oFull, ST, lapDot};
})();

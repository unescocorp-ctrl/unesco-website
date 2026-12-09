/* Dữ liệu giả cho: Thông tin khách hàng, Quản lý hồ sơ, Tài liệu văn phòng, Duyệt sổ phụ, Nhật ký thao tác, Tài khoản.
   Bịa hoàn toàn – không lấy từ sổ, người, công ty nào có thật. */
'use strict';
(function () {
  const G = window.DEMO_API, D = window.DEMO;
  if (!G || !D) return;
  const {KY, luc, tenKt} = G;
  const pad = n => String(n).padStart(2, '0');

  // bộ sinh số ngẫu nhiên riêng (cố định, không làm lệch dãy số dùng chung của demo_api)
  let hat = 777001;
  const r = () => { hat = (hat * 1664525 + 1013904223) % 4294967296; return hat / 4294967296; };
  const ri = (a, b) => a + Math.floor(r() * (b - a + 1));
  const ch = ds => ds[ri(0, ds.length - 1)];
  const dig = n => { let s = ''; for (let i = 0; i < n; i++) s += ri(0, 9); return s; };
  const lam = (v, b) => Math.round(v / b) * b;

  // ------------------------------------------------------------------ mô hình người / công ty giả
  const HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Vũ', 'Đặng', 'Bùi', 'Đỗ', 'Ngô', 'Dương', 'Lý'];
  const DEM = ['Văn', 'Thị', 'Minh', 'Thu', 'Ngọc', 'Quốc', 'Hữu', 'Thanh', 'Gia', 'Kim', 'Đức', 'Bảo'];
  const TEN = ['An', 'Bình', 'Cường', 'Dung', 'Giang', 'Hà', 'Hạnh', 'Hiếu', 'Khoa', 'Lan', 'Linh', 'Long', 'Mai', 'Nam', 'Phúc', 'Quân', 'Sơn', 'Tâm', 'Thảo', 'Trang', 'Tuấn', 'Vân', 'Yến', 'Hải'];
  const CHUC = ['Nhân viên kinh doanh', 'Kế toán', 'Thủ kho', 'Nhân viên hành chính', 'Công nhân', 'Lái xe', 'Giám sát', 'Phụ trách bán hàng', 'Kỹ thuật viên', 'Phục vụ'];
  const tenNguoi = () => ch(HO) + ' ' + ch(DEM) + ' ' + ch(TEN);
  const SO_NV = [9, 16, 8, 22, 10, 24, 14, 12, 11, 15];
  const NGUOI_KY = ['Trần Quốc Hải', 'Lê Thị Mai Lan', 'Phạm Văn Long', 'Vũ Minh Tâm', 'Đặng Thu Hà', 'Nguyễn Gia Bảo', 'Bùi Hữu Phúc', 'Hoàng Kim Yến', 'Đỗ Thanh Sơn', 'Ngô Ngọc Trang'];
  const CQ_THUE = ['Thuế cơ sở 1 – Thành phố Mẫu', 'Thuế cơ sở 2 – Thành phố Mẫu', 'Thuế cơ sở 3 – Thành phố Mẫu'];
  const NGANH = ['Bán buôn tổng hợp', 'Sản xuất sản phẩm từ plastic', 'Vận tải hàng hoá bằng ô tô', 'Xây dựng công trình dân dụng', 'Bán buôn nông sản', 'Nhà hàng và dịch vụ ăn uống', 'Gia công cơ khí', 'Lập trình phần mềm', 'Bán buôn dược phẩm', 'Chế biến thực phẩm'];
  const NH = ['Ngân hàng Mẫu A', 'Ngân hàng Mẫu B', 'Ngân hàng Thử C'];

  const CTY = D.CT.map((c, i) => {
    const n = SO_NV[i % SO_NV.length];
    const nguoi = [];
    for (let k = 0; k < n; k++) {
      const co = r() > 0.12;                         // có hồ sơ BHXH
      nguoi.push({
        ten: tenNguoi(), ma: 'NV' + pad(k + 1).padStart(3, '0'), ns: pad(ri(1, 28)) + '/' + pad(ri(1, 12)) + '/' + ri(1976, 2002),
        cccd: '0' + dig(11), mst: '8' + dig(9), bhxh: dig(10), chuc: k === 0 ? 'Giám đốc' : k === 1 ? 'Kế toán' : ch(CHUC),
        co_hs: co, chi_ten: !co && r() > 0.5, nghi: r() > 0.93
      });
    }
    const thieu = i === 2 || i === 4 || i === 7;     // 3 khách đối chiếu THIẾU
    const ngoai = thieu ? [{ten: tenNguoi(), ns: '04/09/1990', cccd: '0' + dig(11), bhxh: dig(10)}, {ten: tenNguoi(), ns: '17/02/1995', cccd: '0' + dig(11), bhxh: dig(10)}] : [];
    return {
      i, ma: c[0], ten: c[1], mst: c[2], loai: c[3], dn: c[4], kt: tenKt(c[4]), so26: c[0], so25: c[0].replace('_2026', '_2025'),
      thu_muc: c[4] + '/' + c[2] + '_' + c[0].replace('_2026', ''), nguoi, thieu, ngoai, ngung: i === 9,
      dia_chi: 'Số ' + ri(2, 98) + ' đường Mẫu ' + 'ABCDEFGH'[i % 8] + ', phường Thử Nghiệm ' + (i % 5 + 1) + ', Thành phố Mẫu',
      tel: '0900 000 ' + pad(10 + i).padStart(3, '0'), email: 'ketoan' + (i + 1) + '@congty-mau.example', nguoi_ky: NGUOI_KY[i], nganh: NGANH[i], cq: CQ_THUE[i % 3]
    };
  });
  const cty = ma => CTY.find(x => x.ma === ma);
  const bhNguoi = x => x.nguoi.filter(p => p.co_hs);

  // ------------------------------------------------------------------ Thông tin khách hàng
  const namOf = (x, y) => {
    const n = x.nguoi.length;
    if (y === 2026) return {tong: n, xii: n, luong: n - (x.nguoi.filter(p => p.nghi).length), bh: bhNguoi(x).length, hs_bhxh: bhNguoi(x).length + x.ngoai.length, blk: Math.max(0, n - 2), ten: x.nguoi.filter(p => p.chi_ten).length};
    if (y === 2025) return {tong: Math.max(1, n - 1), xii: Math.max(1, n - 1), luong: Math.max(1, n - 1), bh: Math.max(0, bhNguoi(x).length - 1), hs_bhxh: Math.max(0, bhNguoi(x).length - 1), blk: 0, ten: 0};
    return {tong: Math.max(1, n - 3), xii: 0, luong: 0, bh: 0, hs_bhxh: Math.max(1, bhNguoi(x).length - 2), blk: 0, ten: 0};
  };
  const nCanBs = x => x.nguoi.filter(p => p.chi_ten).length;
  const nXiiDien = x => x.nguoi.filter(p => p.co_hs).length * 2;
  const ketLuan = x => x.thieu ? 'THIẾU' : (x.i === 9 ? 'Chưa có hồ sơ' : 'ĐỦ');
  const nTaiLieu = x => 8 + x.i * 2 + x.nguoi.length;

  G.dang_ky('/api/v2/khach_hang', () => ({
    lap_luc: luc(35),
    ds: CTY.map(x => ({ma: x.ma, ten: x.ten, mst: x.mst, so_2026: x.so26, so_2025: x.so25, ke_toan: x.kt, ngung: x.ngung,
      nam: {2026: namOf(x, 2026), 2025: namOf(x, 2025), 2024: namOf(x, 2024)}, doi_chieu: ketLuan(x), xii_dien: nXiiDien(x), can_bo_sung: nCanBs(x), tai_lieu: nTaiLieu(x)}))
  }));

  G.dang_ky('/api/v2/khach_hang/ct', qs => {
    const x = cty(qs.ma); if (!x) return null;
    const nam = {2026: namOf(x, 2026), 2025: namOf(x, 2025), 2024: namOf(x, 2024)};
    const bh = bhNguoi(x);
    const tl = {}; ['DKKD|2022', 'HDLD|2025', 'HDLD|2026', 'LUONG|2025', 'LUONG|2026', 'TNCN|2025', 'BHXH|2024', 'BHXH|2025', 'BHXH|2026'].forEach((k, j) => { tl[k] = 1 + ((x.i + j) % 4); });
    const dc = {'Kết luận': ketLuan(x), 'NV trong DSNV 2026': x.nguoi.length, 'NV trích BHXH trong sổ': bh.length, 'Hồ sơ BHXH dùng (năm)': '2026',
      'Người trong hồ sơ BHXH': bh.length + x.ngoai.length, 'Có BHXH, thiếu trong DSNV': x.ngoai.length, 'Trích BH trong sổ, chưa thấy hồ sơ BHXH': x.thieu ? 1 : 0};
    const nv = [];
    x.nguoi.forEach(p => nv.push({'Năm': 2026, 'Họ tên': p.ten, 'Mã NV (XII)': p.ma, 'Ngày sinh': p.ns, 'CCCD': p.cccd, 'Mã số BHXH': p.co_hs ? p.bhxh : '',
      'Tháng có lương (sổ)': p.nghi ? '01–08' : '01–11', 'Tháng trích BHXH (sổ)': p.co_hs ? (p.nghi ? '01–08' : '01–11') : '', 'Trong hồ sơ BHXH (kỳ)': p.co_hs ? '2026-11' : '',
      'Bảng lương khách gửi (tháng)': p.chi_ten ? '' : '10, 11', 'Nghỉ việc (sổ)': p.nghi ? '31/08/2026' : '', 'Cách khớp': p.co_hs ? 'theo CCCD' : (p.chi_ten ? 'theo tên – cần xem' : 'theo ngày sinh')}));
    x.nguoi.slice(0, Math.max(2, x.nguoi.length - 2)).forEach(p => nv.push({'Năm': 2025, 'Họ tên': p.ten, 'Mã NV (XII)': p.ma, 'Ngày sinh': p.ns, 'CCCD': p.cccd, 'Mã số BHXH': p.co_hs ? p.bhxh : '',
      'Tháng có lương (sổ)': '01–12', 'Tháng trích BHXH (sổ)': p.co_hs ? '01–12' : '', 'Trong hồ sơ BHXH (kỳ)': p.co_hs ? '2025-12' : '', 'Bảng lương khách gửi (tháng)': '', 'Nghỉ việc (sổ)': '', 'Cách khớp': 'theo CCCD'}));
    return {
      lap_luc: luc(35), du_so: true,
      kh: {ma: x.ma, ten: x.ten, mst: x.mst, dia_chi: x.dia_chi, tel: x.tel, email: x.email, nguoi_ky: x.nguoi_ky, nganh: x.nganh, cq_thue: x.cq, ke_toan: x.kt,
        so_2026: x.so26, so_2025: x.so25, thu_muc_ho_so: x.thu_muc, ngung: x.ngung, ds_cty: {ke_toan_ds: x.kt, ten_ds: 'Danh sách khách ' + x.kt},
        facts: {von_dieu_le: lam(ri(1000, 20000) * 1e6, 1e8).toLocaleString('vi-VN') + ' đồng', dang_ky_lan_dau: pad(ri(1, 28)) + '/' + pad(ri(1, 12)) + '/' + ri(2012, 2022), ma_don_vi_bhxh: 'DV' + dig(6)},
        tai_lieu: tl, nam},
      doi_chieu: dc,
      ngoai: x.ngoai.map(p => ({'Họ tên (hồ sơ BHXH)': p.ten, 'Ngày sinh': p.ns, 'CCCD': p.cccd, 'Mã số BHXH': p.bhxh, 'Kỳ hồ sơ': '2026-11'})),
      xii: x.nguoi.filter(p => p.co_hs).slice(0, 8).map(p => ({sh: p.ma, ten: p.ten, o: 'CCCD, mã số BHXH, ngày sinh', luc: luc(ri(200, 3000))})),
      can: x.nguoi.filter(p => p.chi_ten).map(p => ({sh: p.ma, ten: p.ten, can: 'CCCD, ngày sinh, mã số BHXH'})),
      nv
    };
  });

  // ------------------------------------------------------------------ Quản lý hồ sơ
  const LOAI = ['DKKD', 'HDLD', 'LUONG', 'TNCN', 'BHXH'];
  const hsLoaiOf = x => {
    const o = {};
    LOAI.forEach((k, j) => {
      const n = k === 'DKKD' ? 1 + (x.i % 2) : (x.i * 3 + j * 2) % 6;
      o[k] = {so_tep: n, nam: n ? (k === 'DKKD' ? '2022' : '2024–2026') : ''};
    });
    return o;
  };
  G.dang_ky('/api/v2/ho_so_khach', () => ({
    nguon: 'kho hồ sơ mẫu của bản demo', tao_luc: luc(50),
    ds: CTY.slice(0, 8).map(x => ({so: x.so26, mst: x.mst, ten: x.ten, thu_muc: x.thu_muc, da_doc: nTaiLieu(x) - (x.i % 3), loai: hsLoaiOf(x),
      to_khai: 14 + x.i * 2, to_khai_nam: '2025–2026', nguoi: bhNguoi(x).length, chi_ten: nCanBs(x), anh_quet: x.i % 3}))
  }));

  G.dang_ky('/api/v2/ho_so_khach/so', qs => {
    const x = cty(qs.so); if (!x) return null;
    const bh = bhNguoi(x), nguon = x.thu_muc + '/';
    const facts = [
      {truong: 'ma_so_doanh_nghiep', gia_tri: x.mst, nam: 2022, nguon: nguon + 'DKKD_2022.pdf'},
      {truong: 'ten_cong_ty', gia_tri: x.ten, nam: 2022, nguon: nguon + 'DKKD_2022.pdf'},
      {truong: 'dia_chi_tru_so', gia_tri: x.dia_chi, nam: 2022, nguon: nguon + 'DKKD_2022.pdf'},
      {truong: 'nguoi_dai_dien', gia_tri: x.nguoi_ky, nam: 2022, nguon: nguon + 'DKKD_2022.pdf'},
      {truong: 'von_dieu_le', gia_tri: lam(ri(1000, 20000) * 1e6, 1e8).toLocaleString('vi-VN') + ' đồng', nam: 2022, nguon: nguon + 'DKKD_2022.pdf'},
      {truong: 'co_quan_thue_tren_to_khai', gia_tri: x.cq, nam: 2026, nguon: nguon + 'ToKhai_GTGT_2026_10.xml'},
      {truong: 'ma_don_vi_bhxh', gia_tri: 'DV' + dig(6), nam: 2026, nguon: nguon + 'BHXH_2026_11.xlsx'},
      {truong: 'co_quan_bhxh', gia_tri: 'Bảo hiểm xã hội khu vực Mẫu', nam: 2026, nguon: nguon + 'BHXH_2026_11.xlsx'}
    ];
    const theo_nam = [2026, 2025, 2024].map((y, j) => ({nam: y, co_dinh_danh: Math.max(0, bh.length - j * 2), chi_ten: j === 0 ? nCanBs(x) : 0, so_tai_lieu: 6 - j * 2 + (x.i % 3), loai: j === 0 ? 'LUONG|BHXH|HDLD' : 'LUONG|BHXH'}));
    theo_nam.push({nam: null, co_dinh_danh: 0, chi_ten: 1, so_tai_lieu: 1, loai: 'LUONG'});
    const nguoi = x.nguoi.map(p => ({ten: p.ten, ten_khac: [], dinh_danh: p.co_hs, mst: p.co_hs ? [p.mst] : [], cccd: p.co_hs ? [p.cccd] : [], bhxh: p.co_hs ? [p.bhxh] : [],
      chuc_vu: p.chuc, nam: p.co_hs ? '2025, 2026' : '2026', loai: p.co_hs ? ['BHXH', 'LUONG', 'HDLD'] : ['LUONG'], so_tai_lieu: p.co_hs ? 5 : 1}));
    const to_khai = [];
    for (let m = 1; m <= 10; m++) to_khai.push({ten: 'Tờ khai thuế GTGT (01/GTGT)', ky: '2026-' + pad(m), loai: 'C', lan: 0, ngay_lap: '2026-' + pad(m + 1) + '-' + pad(ri(5, 19)), duong_dan: nguon + 'ToKhai_GTGT_2026_' + pad(m) + '.xml'});
    to_khai.push({ten: 'Tờ khai thuế GTGT (01/GTGT)', ky: '2026-08', loai: 'B', lan: 1, ngay_lap: '2026-10-02', duong_dan: nguon + 'ToKhai_GTGT_2026_08_BS1.xml'});
    to_khai.push({ten: 'Báo cáo tài chính năm', ky: '2025', loai: 'C', lan: 0, ngay_lap: '2026-03-20', duong_dan: nguon + 'BCTC_2025.xml'});
    const tai_lieu = [
      {loai: 'DKKD', trang_thai: 'DA_DOC', ky: '', nam: 2022, nam_thu_muc: 2022, so_nguoi: 0, duong_dan: nguon + 'DKKD_2022.pdf'},
      {loai: 'HDLD', trang_thai: 'DA_DOC', ky: '', nam: 2026, nam_thu_muc: 2026, so_nguoi: 3, duong_dan: nguon + 'HDLD_2026_dot1.pdf'},
      {loai: 'LUONG', trang_thai: 'DA_DOC', ky: '2026-10', nam: 2026, nam_thu_muc: 2026, so_nguoi: x.nguoi.length, duong_dan: nguon + 'BangLuong_2026_10.xlsx'},
      {loai: 'LUONG', trang_thai: 'DA_DOC', ky: '2026-11', nam: 2026, nam_thu_muc: 2026, so_nguoi: x.nguoi.length, duong_dan: nguon + 'BangLuong_2026_11.xlsx'},
      {loai: 'LUONG|TNCN', trang_thai: 'DA_DOC', ky: '2025', nam: 2025, nam_thu_muc: 2025, so_nguoi: x.nguoi.length - 1, duong_dan: nguon + 'QuyetToan_TNCN_2025.xlsx'},
      {loai: 'BHXH', trang_thai: 'DA_DOC', ky: '2026-11', nam: 2026, nam_thu_muc: 2026, so_nguoi: bh.length, duong_dan: nguon + 'BHXH_2026_11.xlsx'},
      {loai: 'BHXH', trang_thai: 'DA_DOC', ky: '2025-12', nam: 2025, nam_thu_muc: 2025, so_nguoi: Math.max(0, bh.length - 1), duong_dan: nguon + 'BHXH_2025_12.xlsx'},
      {loai: 'HDLD', trang_thai: 'DA_DOC', ky: '', nam: 2024, nam_thu_muc: 2022, so_nguoi: 2, duong_dan: nguon + 'HDLD_cu.pdf'}
    ];
    if (x.i % 3 !== 0) tai_lieu.push({loai: '', trang_thai: 'ANH_QUET_CHUA_OCR', ky: '', nam: null, nam_thu_muc: 2025, so_nguoi: 0, duong_dan: nguon + 'Scan_0012.pdf'});
    return {so: x.so26, ten: x.ten, mst: x.mst, thu_muc: x.thu_muc, da_doc: nTaiLieu(x) - (x.i % 3), tep_chon: nTaiLieu(x), facts, theo_nam, nguoi, to_khai, tai_lieu,
      dn_khac: x.i === 3 ? [{mst: '0109999999', so_dong: 4}] : []};
  });

  // ------------------------------------------------------------------ Tài liệu văn phòng
  const NHOM = [{nhom: 'Báo cáo tổng hợp', goc: 'thư mục báo cáo tự động (mẫu)'}, {nhom: 'Bảng kê và tờ khai', goc: 'thư mục tờ khai (mẫu)'}, {nhom: 'Hồ sơ nhân sự', goc: 'thư mục nhân sự (mẫu)'}];
  const TL = [
    ['BaoCao_TienDo_KeToan_', 'xlsx', 0, 'Excel', 340], ['TongHop_CongViec_Thang_', 'xlsx', 0, 'Excel', 1210], ['KiemSo_BCTC_Quy3_', 'pdf', 0, 'PDF', 2860],
    ['BangKe_HoaDon_Mua_', 'xlsx', 1, 'Excel', 780], ['BangKe_HoaDon_Ban_', 'xlsx', 1, 'Excel', 640], ['ToKhai_GTGT_', 'xml', 1, 'XML', 48], ['DoiChieu_SoPhu_NganHang_', 'xlsx', 1, 'Excel', 920],
    ['DanhSach_NhanVien_', 'xlsx', 2, 'Excel', 210], ['DoiChieu_BHXH_', 'xlsx', 2, 'Excel', 380], ['ThuYeuCau_BoSung_HoSo_', 'docx', 2, 'Word', 36]
  ];
  const DS_TL = TL.map((t, j) => {
    const x = CTY[j % CTY.length];
    return {ma: 'TL' + pad(j + 1), ten: t[0] + x.ma.replace('_2026', '') + '.' + t[1], thu_muc: NHOM[t[2]].nhom === 'Hồ sơ nhân sự' ? 'nhan_su/' + x.dn : 'bao_cao/' + KY, nhom: NHOM[t[2]].nhom, loai: t[3],
      luc: luc(60 + j * 410), kb: t[4] * (j === 2 ? 5 : 1), tai_duoc: j !== 2};
  });
  G.dang_ky('/api/v2/tai_lieu', () => ({ds: DS_TL, nguon: NHOM, so_ngay: 14, toi_da_mb: 25}));
  G.dang_ky('/api/v2/tai_lieu/tai', () => 'Tệp mẫu của bản demo – không có nội dung thật.');

  // liên kết «Tải» là thẻ <a download> nên không đi qua fetch: tạo tệp mẫu ngay trên trình duyệt
  document.addEventListener('click', e => {
    const a = e.target && e.target.closest && e.target.closest('a[href*="/api/v2/tai_lieu/tai"]');
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    let ma = ''; try { ma = new URL(a.href, location.href).searchParams.get('ma'); } catch (er) {}
    const f = DS_TL.find(x => x.ma === ma) || {ten: 'tep_mau.txt'};
    const noi = '﻿Đây là tệp mẫu của bản demo (' + f.ten + ').\nMọi số liệu trong bản demo đều là dữ liệu giả.\n';
    const b = document.createElement('a'); b.href = URL.createObjectURL(new Blob([noi], {type: 'text/plain;charset=utf-8'}));
    b.download = f.ten + '.txt'; document.body.appendChild(b); b.click(); b.remove();
  }, true);

  // ------------------------------------------------------------------ Duyệt sổ phụ (nguon: 'that' | 'thu')
  const KH_MAU = [['KH001', 'CÔNG TY TNHH BẾP VIỆT MẪU'], ['KH002', 'CÔNG TY CP THIẾT BỊ HOÀNG MINH'], ['KH003', 'CÔNG TY TNHH TIN HỌC PHÚC LỘC'], ['KH004', 'CÔNG TY TNHH VẬT LIỆU BÌNH AN'], ['KH005', 'CỬA HÀNG TỔNG HỢP THANH VÂN'], ['NCC01', 'CÔNG TY TNHH BAO BÌ ĐẠI NAM'], ['NCC02', 'CÔNG TY CP ĐIỆN LỰC MẪU']];
  const NHOM_SP = [
    ['Thu tiền khách hàng', '131', 'THANH TOAN HD {n} CTY {k}', 'Khớp số tiền với hoá đơn bán còn nợ'],
    ['Trả nhà cung cấp', '331', 'CK TRA TIEN HANG THEO HD {n}', 'Khớp nội dung với hoá đơn mua'],
    ['Phí ngân hàng', '6427', 'PHI QUAN LY TAI KHOAN THANG ' + KY.slice(5), 'Dòng phí lặp hàng tháng'],
    ['Nộp thuế', '3331', 'NOP THUE GTGT KY ' + KY.slice(5) + '/' + KY.slice(0, 4), 'Khớp tờ khai GTGT'],
    ['Lương', '334', 'CHI LUONG THANG ' + pad(+KY.slice(5) === 1 ? 12 : +KY.slice(5) - 1), 'Khớp bảng lương'],
    ['Lãi tiền gửi', '515', 'LAI TIEN GUI KY HAN', 'Lãi nhập tài khoản']
  ];
  const SP = {that: new Map(), thu: new Map()};
  let maSoSp = 4100;
  const SO_THAT = CTY.slice(0, 7), SO_THU = [CTY[0], CTY[3], CTY[8]];
  function sinhDong(x) {
    const nh = ch(NHOM_SP), kh = ch(KH_MAU), n = ri(100, 480);
    const vao = nh[0] === 'Thu tiền khách hàng' || nh[0] === 'Lãi tiền gửi';
    const tien = lam(ri(2, nh[0] === 'Phí ngân hàng' ? 3 : 300) * (nh[0] === 'Phí ngân hàng' ? 55000 : 1e6) + ri(0, 9) * 10000, 1000);
    let tt = ch(['CHO_XAC_NHAN', 'CHO_XAC_NHAN', 'CHO_XAC_NHAN', 'CAN_XEM_LAI', 'THIEU_MA', 'SAN_SANG', 'CHO_XAC_NHAN']);
    const thieuMa = tt === 'THIEU_MA';
    const noteTC = ['85', '92', '78', '64', '55'];
    return {ma_so: ++maSoSp, phien: 1, ngay: KY + '-' + pad(ri(1, 27)), noi_dung: nh[2].replace('{n}', '00' + n).replace('{k}', kh[1].split(' ').slice(-2).join(' ')),
      goi_y: nh[3], tien_vao: vao ? tien : 0, tien_ra: vao ? 0 : tien, nhom: nh[0], tk: nh[1], ma_kh: thieuMa ? '' : (nh[1] === '131' || nh[1] === '331' ? kh[0] : ''), ten_kh: thieuMa ? '' : (nh[1] === '131' || nh[1] === '331' ? kh[1] : ''),
      tin_cay: tt === 'CAN_XEM_LAI' ? '55' : ch(noteTC), trang_thai: tt, ngan_hang: ch(NH), so_tk: '0' + dig(11), ma_cthd: nh[1] === '131' || nh[1] === '331' ? 'HD-00' + n : '',
      nguoi_duyet: tt === 'SAN_SANG' ? tenKt(x.dn) : '', luc_duyet: tt === 'SAN_SANG' ? luc(ri(60, 900)) : '', lich_su: tt === 'SAN_SANG' ? [{luc: luc(ri(60, 900)), nguoi: tenKt(x.dn), vai_tro: 'AM_KE_TOAN_TRUONG', su_kien: 'so_phu.duyet', ket_qua: 'OK', ly_do: ''}] : []};
  }
  [['that', SO_THAT], ['thu', SO_THU]].forEach(([ng, ds]) => ds.forEach(x => {
    const rows = []; const n = ri(6, 11);
    for (let k = 0; k < n; k++) rows.push(sinhDong(x));
    // bảo đảm mỗi sổ có đủ vài trạng thái
    rows[0].trang_thai = 'CHO_XAC_NHAN'; rows[1].trang_thai = 'CAN_XEM_LAI'; rows[1].tin_cay = '55'; rows[2].trang_thai = 'THIEU_MA'; rows[2].ma_kh = ''; rows[2].ten_kh = '';
    SP[ng].set(x.ma, rows);
  }));
  const demTT = (rows, t) => rows.filter(z => z.trang_thai === t).length;

  G.dang_ky('/api/v2/sp/tong', qs => {
    const ng = qs.nguon === 'thu' ? 'thu' : 'that';
    return {so: (ng === 'thu' ? SO_THU : SO_THAT).map(x => { const rows = SP[ng].get(x.ma); return {so: x.ma, ke_toan: x.dn, ten_ke_toan: x.kt, CHO_XAC_NHAN: demTT(rows, 'CHO_XAC_NHAN'), CAN_XEM_LAI: demTT(rows, 'CAN_XEM_LAI'), THIEU_MA: demTT(rows, 'THIEU_MA')}; })
      .filter(x => x.CHO_XAC_NHAN + x.CAN_XEM_LAI + x.THIEU_MA > 0)};
  });
  G.dang_ky('/api/v2/sp/dong', qs => {
    const ng = qs.nguon === 'thu' ? 'thu' : 'that', rows = SP[ng].get(qs.so) || [];
    const loc = qs.trang_thai ? rows.filter(z => z.trang_thai === qs.trang_thai) : rows.filter(z => ['CHO_XAC_NHAN', 'CAN_XEM_LAI', 'THIEU_MA'].includes(z.trang_thai));
    return loc.map(z => ({ma_so: z.ma_so, phien: z.phien, ngay: z.ngay, noi_dung: z.noi_dung, goi_y: z.goi_y, tien_vao: z.tien_vao, tien_ra: z.tien_ra, nhom: z.nhom, tk: z.tk, ma_kh: z.ma_kh, ten_kh: z.ten_kh, tin_cay: z.tin_cay, trang_thai: z.trang_thai}));
  });
  const TEN_TK = {'131': 'Phải thu của khách hàng', '331': 'Phải trả cho người bán', '6427': 'Chi phí dịch vụ mua ngoài khác', '3331': 'Thuế GTGT phải nộp', '334': 'Phải trả người lao động', '515': 'Doanh thu hoạt động tài chính'};
  G.dang_ky('/api/v2/sp/ct', qs => {
    const ng = qs.nguon === 'thu' ? 'thu' : 'that', z = (SP[ng].get(qs.so) || []).find(v => v.ma_so === +qs.ma_so);
    if (!z) return null;
    const dd = lam(ri(200, 900) * 1e6, 1e6), vao = lam(ri(100, 700) * 1e6, 1e6), ra = lam(ri(100, 700) * 1e6, 1e6);
    return {MaSo: z.ma_so, phien: z.phien, TrangThai: z.trang_thai, TinCay: z.tin_cay, NguonGhep: 'Sao kê ngân hàng (tệp Excel mẫu)', NguoiDuyet: z.nguoi_duyet, LucDuyet: z.luc_duyet,
      NgayGD: z.ngay, NganHang: z.ngan_hang, SoTKNH: z.so_tk, SoCTNH: 'FT' + dig(10), NoiDung: z.noi_dung, NoiDungViet: z.noi_dung, TienVao: z.tien_vao, TienRa: z.tien_ra,
      DoiUngTen: z.ten_kh, DoiUngSTK: z.ten_kh ? '0' + dig(11) : '', TepNguon: 'SaoKe_' + KY.replace('-', '') + '.xlsx', DongNguon: z.ma_so - 4090,
      Nhom: z.nhom, TKDoiUng: z.tk, ten_tk: TEN_TK[z.tk] || '', tk_la: z.tk !== '3331' ? 1 : 0, MaKH: z.ma_kh, ten_kh: z.ten_kh, MaNV: '', TenNV: '', MaCTHD: z.ma_cthd, GoiY: z.goi_y,
      CanhBao: z.trang_thai === 'THIEU_MA' ? 'Chưa xác định được khách hàng / nhà cung cấp cho dòng này' : '',
      doi_chieu_tk: [{ngan_hang: z.ngan_hang, so_tk: z.so_tk, du_dau: dd, tien_vao: vao, tien_ra: ra, du_cuoi_tinh: dd + vao - ra, du_cuoi: z.trang_thai === 'CAN_XEM_LAI' ? dd + vao - ra + 1500000 : dd + vao - ra,
        khop: z.trang_thai === 'CAN_XEM_LAI' ? 0 : 1, dong_trung: 0, ghi_chu: z.trang_thai === 'CAN_XEM_LAI' ? 'Lệch 1.500.000 ₫ – cần xem lại dòng sao kê' : ''}],
      lich_su: z.lich_su};
  });

  // ------------------------------------------------------------------ Nhật ký thao tác (có thêm sự kiện mới khi bấm duyệt sổ phụ)
  const NGUOI = D.KT.map(k => [k.ten, 'AM_KE_TOAN_VIEN']).concat([['Khách xem thử', 'AM_GIAM_DOC'], ['BOT', 'BOT'], ['BOT', 'BOT']]);
  const NK = [];
  const KY2 = G.KY_T(-2);
  const SU_KIEN = [
    ['so_phu.duyet', 'so_phu', 'Duyệt dòng sao kê sang «Sẵn sàng»'], ['so_phu.bo_sung', 'so_phu', 'Thiếu mã khách hàng, nhờ bổ sung'], ['so_phu.gan_ct', 'so_phu', 'Gắn uỷ nhiệm chi'],
    ['ho_so.duyet', 'ho_so', 'Duyệt phương án khớp hoá đơn'], ['ho_so.chon_hd', 'ho_so', 'Chọn lại hoá đơn khớp'], ['dot.bat_dau', 'dot', 'Bắt đầu đợt chạy'], ['tin.dot', 'dot', 'BOT báo kết thúc đợt'],
    ['tin.nut', 'nut', 'Bấm chạy lại bước giá thành'], ['nut.mo_so', 'nut', 'Mở sổ để kiểm tra']
  ];
  for (let i = 0; i < 64; i++) {
    const s = ch(SU_KIEN), x = ch(CTY), nguoi = s[1] === 'dot' ? ['BOT', 'BOT'] : ch(NGUOI), ky = i % 5 === 4 ? KY2 : KY;
    const dot = s[1] === 'dot' || s[1] === 'nut' ? G.DOT[i % 4].dot : '';
    const bo = s[0].endsWith('bo_sung'), tc = i % 17 === 6;
    NK.push({luc: luc(20 + i * 97), nguoi: nguoi[0], vai_tro: s[0].startsWith('so_phu.duyet') || s[0].startsWith('ho_so.duyet') ? 'AM_KE_TOAN_TRUONG' : nguoi[1], su_kien: s[0], nguon: s[1], cong_ty: x.ma, ky,
      ma_ho_so: s[1] === 'ho_so' ? 'RV-0' + (420 + (i % 12)) : '', ma_dot: dot, ma_chung_tu: s[1] === 'so_phu' || s[1] === 'ho_so' ? ch(['UNC-0428', 'UNC-0431', 'PT-0192', 'PC-0307', '']) : '',
      ly_do: bo ? 'Thiếu mã khách hàng, nhờ kế toán bổ sung' : s[2], truoc: s[0].endsWith('duyet') ? 'CHO_XAC_NHAN' : '', sau: s[0].endsWith('duyet') ? 'SAN_SANG' : '', ket_qua: tc ? 'TU_CHOI' : 'OK'});
  }
  G.dang_ky('/api/v2/nhat_ky', qs => NK.filter(e => (!qs.cong_ty || e.cong_ty === qs.cong_ty) && (!qs.ky || e.ky === qs.ky)
    && (!qs.ma || [e.ma_ho_so, e.ma_dot, e.ma_chung_tu].some(v => v && v.includes(qs.ma)))));

  // ------------------------------------------------------------------ thao tác duyệt sổ phụ (mô phỏng trong bộ nhớ)
  G.dang_ky('/api/v2/sp/hanh_dong', (qs, body) => {
    if (!body) return null;
    const ng = body.nguon === 'thu' ? 'thu' : 'that', z = (SP[ng].get(body.so) || []).find(v => v.ma_so === +body.ma_so);
    if (!z) return {ket_qua: 'KHONG_CO', thong_bao: 'Không thấy dòng này (bản demo).'};
    const ghi = (su_kien, ly_do, truoc, sau, ket_qua) => {
      const e = {luc: luc(0), nguoi: G.TOI.ten, vai_tro: G.TOI.vai_tro, su_kien, ket_qua: ket_qua || 'OK', ly_do: ly_do || ''};
      z.lich_su.unshift(e);
      NK.unshift(Object.assign({nguon: 'so_phu', cong_ty: body.so, ky: KY, ma_ho_so: '', ma_dot: '', ma_chung_tu: body.chung_tu || '', truoc: truoc || '', sau: sau || ''}, e));
    };
    const cu = z.trang_thai;
    if (body.hanh_dong === 'duyet') {
      if (!['CHO_XAC_NHAN', 'CAN_XEM_LAI', 'THIEU_MA'].includes(cu)) return {ket_qua: 'DA_DUYET_TRUOC', thong_bao: 'Dòng đã được duyệt trước đó.'};
      z.trang_thai = 'SAN_SANG'; z.nguoi_duyet = G.TOI.ten; z.luc_duyet = luc(0); z.phien++; ghi('so_phu.duyet', body.ly_do, cu, 'SAN_SANG');
      return {ket_qua: 'OK', thong_bao: 'Đã duyệt dòng ' + z.ma_so + ' (mô phỏng, không ghi sổ nào).'};
    }
    if (body.hanh_dong === 'bo_sung') {
      z.trang_thai = 'CAN_XEM_LAI'; z.goi_y = 'Yêu cầu bổ sung (' + (body.ly_do || '') + ')'; z.phien++; ghi('so_phu.bo_sung', body.ly_do, cu, 'CAN_XEM_LAI');
      return {ket_qua: 'OK', thong_bao: 'Đã gửi yêu cầu bổ sung (mô phỏng).'};
    }
    if (body.hanh_dong === 'gan_ct') { z.ma_cthd = body.chung_tu || z.ma_cthd; z.phien++; ghi('so_phu.gan_ct', body.chung_tu); return {ket_qua: 'OK', thong_bao: 'Đã gắn chứng từ ' + (body.chung_tu || '') + ' (mô phỏng).'}; }
    if (body.hanh_dong === 'gui_lai') { z.trang_thai = 'CHO_XAC_NHAN'; z.goi_y = 'Đã bổ sung, chờ duyệt lại'; z.phien++; ghi('so_phu.gui_lai', body.ly_do, cu, 'CHO_XAC_NHAN'); return {ket_qua: 'OK', thong_bao: 'Đã gửi duyệt lại (mô phỏng).'}; }
    return {ket_qua: 'OK', thong_bao: 'Đã ghi nhận (mô phỏng).'};
  });

  // ------------------------------------------------------------------ Tài khoản (không có mật khẩu)
  G.dang_ky('/api/v2/tai_khoan', () => ({tai_khoan: [{dn: 'khach_demo', ten: 'Khách xem thử', vai_tro: 'Quản trị viên', yeu_cau: [], phai_doi: false, doi_ma_luc: ''}]
    .concat(D.KT.map((k, i) => ({dn: k.dn, ten: k.ten, vai_tro: i === 1 ? 'Kế toán trưởng' : 'Kế toán viên', yeu_cau: i === 2 ? [luc(1500).replace(' ', 'T') + ':00'] : [], phai_doi: i === 0, doi_ma_luc: i === 1 ? luc(60 * 24 * 12).replace(' ', 'T') + ':00' : ''})))}));
  G.dang_ky('/api/v2/tai_khoan/dat_lai', () => ({ok: true, noi: 'Bản demo: không đặt mật khẩu thật. Giá trị dưới đây chỉ là chữ mẫu.', ma_tam: 'MAU-KHONG-DUNG-DUOC'}));
})();

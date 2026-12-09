/* Dữ liệu giả cho màn «Kiểm soát chất lượng» (/api/v2/chat_luong, /hau_kiem) và «Kiểm sổ – BCTC» (/api/v2/ambctc, /ambctc/so).
   Bịa hoàn toàn, nhất quán với DEMO.CT / DEMO.KT. Mọi thao tác ghi chỉ lưu trong bộ nhớ trang. */
'use strict';
(function () {
  const A = window.DEMO_API, D = window.DEMO;
  if (!A || !D) return;
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const hom = new Date(), hom0 = new Date(hom.getFullYear(), hom.getMonth(), hom.getDate());
  const soNgay = d => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - hom0) / 86400000);
  const hs = s => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const nn = (s, a, b) => a + hs(s) % (b - a + 1);
  const lam = (v, d) => { const m = Math.pow(10, d || 0); return Math.round(v * m) / m; };
  const ngh = v => Math.round(v / 1000) * 1000;
  const kyTach = ky => { const p = String(ky).split('-'); return [Number(p[0]), Number(p[1])]; };
  const tenKt = A.tenKt;
  const CT = D.CT;

  // ------------------------------------------------------------------ kịch bản từng sổ (theo thứ tự DEMO.CT)
  // t/d/c = điểm tiến độ (30), đúng hạn (20), chất lượng (30); tt = tình trạng; viec/cl = mã trong danh mục; tp = phép tuân thủ lệch
  const SPEC = {
    SAO_MAI_2026:    {t: 29, d: 19, c: 28, tt: 'HOAN_THANH', quy: false, viec: [], cl: [], tp: {}},
    XANH_VIET_2026:  {t: 24, d: 16, c: 22, tt: 'CON_VIEC', quy: false, viec: ['V4', 'V9'], cl: ['C3', 'C6'], tp: {TT03: 'CAN_SOAT'}},
    HOA_BINH_2026:   {t: 27, d: 18, c: 24, tt: 'DU_VIEC', quy: false, viec: [], cl: ['C6'], tp: {TT08: 'CHUA_DEN_HAN'}},
    TAN_PHAT_2026:   {t: 15, d: 8, c: 17, tt: 'CON_VIEC', quy: false, viec: ['V1', 'V2', 'V3', 'V6'], cl: ['C1', 'C4', 'C7', 'C2'], tp: {TT01: 'SAI_LECH', TT03: 'SAI_LECH', TT05: 'CAN_SOAT', TT06: 'CAN_SOAT'}},
    LONG_AN_2026:    {t: 26, d: 15, c: 20, tt: 'CON_VIEC', quy: true, viec: ['V5'], cl: ['C3'], tp: {TT04: 'CAN_SOAT', TT08: 'CHUA_DEN_HAN'}},
    MINH_KHANG_2026: {t: 28, d: 19, c: 26, tt: 'HOAN_THANH', quy: false, viec: [], cl: [], tp: {TT08: 'CHUA_DEN_HAN'}},
    THIEN_AN_2026:   {t: 18, d: 10, c: 19, tt: 'CON_VIEC', quy: true, viec: ['V1', 'V8', 'V4'], cl: ['C2', 'C5', 'C1'], tp: {TT02: 'SAI_LECH', TT07: 'CAN_SOAT', TT03: 'CAN_SOAT'}},
    PHUONG_NAM_2026: {t: 20, d: 20, c: 24, tt: 'CHUA_DU_CAN_CU', quy: false, dangLam: true, viec: ['V3', 'V6'], cl: [], tp: {TT05: 'CHUA_DU_CAN_CU', TT06: 'CHUA_DU_CAN_CU', TT08: 'CHUA_DEN_HAN'}},
    AN_KHANG_2026:   {t: 27, d: 17, c: 25, tt: 'DU_VIEC', quy: true, viec: ['V7'], cl: ['C6'], tp: {TT09: 'KHONG_AP_DUNG'}},
    DONG_HUNG_2026:  {t: 23, d: 16, c: 19, tt: 'CON_VIEC', quy: true, viec: ['V1', 'V9'], cl: ['C2'], tp: {TT04: 'CAN_SOAT'}},
    BINH_MINH_2026:  {t: 25, d: 17, c: 23, tt: 'CON_VIEC', quy: false, viec: ['V9'], cl: ['C6'], tp: {TT08: 'CHUA_DEN_HAN'}},
    KIM_LONG_2026:   {t: 29, d: 20, c: 28, tt: 'HOAN_THANH', quy: false, viec: [], cl: [], tp: {}},
    VIET_THANG_2026:  {t: 19, d: 11, c: 18, tt: 'CON_VIEC', quy: false, viec: ['V2', 'V4', 'V6'], cl: ['C4', 'C5'], tp: {TT02: 'SAI_LECH', TT05: 'CAN_SOAT'}},
    HAI_DANG_2026:   {t: 26, d: 18, c: 24, tt: 'DU_VIEC', quy: true, viec: [], cl: ['C3'], tp: {TT08: 'CHUA_DEN_HAN'}},
    TRUONG_SINH_2026:{t: 28, d: 19, c: 27, tt: 'HOAN_THANH', quy: true, viec: [], cl: [], tp: {}},
    NGOC_LAN_2026:   {t: 22, d: 14, c: 21, tt: 'CON_VIEC', quy: false, viec: ['V1', 'V5'], cl: ['C1', 'C2'], tp: {TT01: 'CAN_SOAT'}},
    PHU_GIA_2026:    {t: 16, d: 9, c: 17, tt: 'CON_VIEC', quy: false, viec: ['V2', 'V4', 'V9'], cl: ['C7', 'C5'], tp: {TT01: 'SAI_LECH', TT03: 'CAN_SOAT'}},
    THANH_CONG_2026: {t: 27, d: 18, c: 25, tt: 'DU_VIEC', quy: false, viec: [], cl: ['C6'], tp: {}},
    AN_BINH_2026:    {t: 24, d: 16, c: 22, tt: 'CHUA_DU_CAN_CU', quy: true, dangLam: true, viec: ['V5'], cl: [], tp: {TT06: 'CHUA_DU_CAN_CU'}},
    HOA_SEN_2026:    {t: 25, d: 17, c: 23, tt: 'CON_VIEC', quy: false, viec: ['V1', 'V9'], cl: ['C2'], tp: {TT09: 'KHONG_AP_DUNG'}},
    DAI_PHAT_2026:   {t: 17, d: 10, c: 18, tt: 'CON_VIEC', quy: false, viec: ['V1', 'V3', 'V5'], cl: ['C1', 'C4'], tp: {TT01: 'SAI_LECH', TT04: 'CAN_SOAT'}},
    MINH_ANH_2026:   {t: 28, d: 19, c: 26, tt: 'DU_VIEC', quy: true, viec: [], cl: [], tp: {TT08: 'CHUA_DEN_HAN'}}
  };
  const VIEC_CAT = {
    V1: ['Hoá đơn máy chưa tự hạch toán', 'KE_TOAN', 'ghi_trong_nguong', '6 hoá đơn thiếu mã hàng, tài khoản hoặc vượt ngưỡng tự ghi', 'Mở XII, chọn mã hàng và tài khoản cho từng hoá đơn rồi ghi chứng từ'],
    V2: ['Kho âm', 'KE_TOAN', 'gia_thanh', '3 mã hàng xuất nhiều hơn tồn đầu + nhập trong tháng', 'Kiểm phiếu nhập còn thiếu hoặc đổi mã xuất sai, sau đó tính lại giá xuất kho'],
    V3: ['Chờ sao kê ngân hàng', 'KHACH', 'so_phu', 'Tháng chưa có sao kê của tài khoản chính', 'Nhắc khách gửi sao kê; máy sẽ tự đọc khi có tệp'],
    V4: ['Chưa chọn cách tính giá xuất kho', 'THIET_LAP', 'gia_thanh', 'Sổ chưa khai bình quân di động hay cuối kỳ', 'Chọn cách tính giá trong thiết lập sổ rồi chạy lại bước giá xuất kho'],
    V5: ['Chờ bảng lương', 'KHACH', 'trich_luong', 'Chưa có bảng lương tháng, chưa có bút toán Có 334', 'Nhắc khách gửi bảng lương hoặc xác nhận tháng không phát sinh lương'],
    V6: ['Chưa kết chuyển, khoá sổ', 'KE_TOAN', 'ket_chuyen', 'Còn 2 việc trước kết chuyển chưa xong', 'Xử lý các việc còn lại rồi bấm kết chuyển'],
    V7: ['Cổng thuế không trả lời', 'MAY', 'to_khai', 'Lần gọi cuối quá thời gian chờ', 'Máy tự thử lại ở vòng sau, không cần xử lý'],
    V8: ['Chưa lập tờ khai GTGT', 'KE_TOAN', 'to_khai', 'Tờ khai tháng chưa xuất XML', 'Kiểm số liệu rồi xuất tờ khai trên XII'],
    V9: ['Khấu hao, phân bổ chưa trích', 'KE_TOAN', 'phan_bo', '4 tài sản / công cụ chưa trích kỳ này', 'Chạy khấu hao và phân bổ chi phí trả trước']
  };
  const CL_CAT = {
    C1: ['Hạch toán hoá đơn', 'CAO', 'Hạch toán hoá đơn', '5 hoá đơn ghi vào TK 156 nhưng nội dung là chi phí quản lý', 'Đổi tài khoản sang 642 và ghi lại chứng từ'],
    C2: ['Chi phí thiếu chứng từ hợp lệ', 'TB', 'Hạch toán hoá đơn', '3 khoản chi trên 5 triệu chưa có chứng từ thanh toán không dùng tiền mặt', 'Bổ sung chứng từ ngân hàng hoặc chuyển sang chi phí không được trừ'],
    C3: ['Số dư 131 mang dấu âm', 'TB', 'Công nợ', '2 khách hàng dư Có sau khi bù trừ', 'Kiểm thu tiền thừa hoặc ghi nhận nhầm khách, điều chỉnh bút toán'],
    C4: ['Lệch sổ phụ ↔ TK 112', 'CAO', 'Sổ phụ ngân hàng', 'Lệch chiều vào 14.350.000 đ, 4 dòng sổ phụ chưa có chứng từ', 'Lập chứng từ cho các dòng còn thiếu hoặc xoá chứng từ trùng'],
    C5: ['Lương hạch toán khác bảng lương', 'TB', 'Lương, bảo hiểm', 'Chênh 3.200.000 đ giữa bút toán Có 334 và bảng lương', 'Đối chiếu bảng lương rồi sửa bút toán do người nhập'],
    C6: ['Nghi ngờ chứng từ trùng', 'THAP', 'Hạch toán hoá đơn', '1 cặp hoá đơn trùng số, ký hiệu, ngày', 'Mở hai chứng từ, xoá một bản nếu xác nhận trùng'],
    C7: ['Thuế GTGT khấu trừ lệch hoá đơn', 'CAO', 'Hạch toán hoá đơn', 'TK 133 lệch 6.480.000 đ so với tổng thuế trên hoá đơn đầu vào', 'Rà từng hoá đơn đầu vào, sửa dòng thuế ghi sai']
  };
  const NV_NAME = {};
  D.KT.forEach(k => { NV_NAME[k.dn] = k.ten; });

  // ------------------------------------------------------------------ 9 phép kiểm tuân thủ
  const PHEP = [
    ['TT01', 'Thuế GTGT đầu vào khớp hoá đơn', 'GTGT', 'QT.GTGT.01', 'Luật Thuế GTGT, điều khoản khấu trừ thuế đầu vào', 'GTGT'],
    ['TT02', 'Thuế GTGT đầu ra khớp hoá đơn bán ra', 'GTGT', 'QT.GTGT.02', 'Luật Thuế GTGT, điều khoản thuế đầu ra', 'GTGT'],
    ['TT03', 'Chi phí trên 5 triệu có thanh toán không dùng tiền mặt', 'TNDN', 'QT.TNDN.01', 'Quy định chi phí được trừ khi tính thuế TNDN', 'CP'],
    ['TT04', 'Chi phí có hoá đơn, chứng từ hợp lệ', 'TNDN', 'QT.TNDN.02', 'Quy định chi phí được trừ khi tính thuế TNDN', 'CP'],
    ['TT05', 'Thuế TNCN tạm khấu trừ theo biểu', 'TNCN', 'QT.TNCN.01', 'Quy định khấu trừ thuế thu nhập cá nhân', 'TNCN'],
    ['TT06', 'Bảo hiểm xã hội trích – nộp đúng hạn', 'Bảo hiểm', 'QT.BH.01', 'Quy định đóng bảo hiểm xã hội bắt buộc', 'BH'],
    ['TT07', 'Số dư tài khoản thuế phải nộp hợp lý', 'Thuế', 'QT.THUE.01', 'Đối chiếu số trích, số nộp trong kỳ', 'THUE'],
    ['TT08', 'Tờ khai đã nộp đúng hạn', 'Tờ khai', 'QT.TK.01', 'Hạn nộp tờ khai theo kỳ kê khai', 'TK'],
    ['TT09', 'Khấu hao tài sản cố định đúng khung', 'TNDN', 'QT.TNDN.03', 'Khung thời gian khấu hao tài sản cố định', 'KH']
  ];
  const QUY_TAC = PHEP.map((p, i) => ({ma: p[3], linh_vuc: p[2], can_cu: p[4], hieu_luc_tu: '2026-01-01', hieu_luc_den: '', mo_ta: 'Phép kiểm «' + p[1] + '» (bản demo).', trang_thai_goi: 'ACTIVE',
    duyet: i < 3 ? 'REVIEWED' : 'DRAFT', nguon: 'quy_tac_demo.json', noi_bo: i === 6}));
  const AH_KEY = {TT01: ['thue_gtgt_de_nghi_giam', 'thue_gtgt_can_soat'], TT02: ['thue_gtgt_can_soat', 'thue_gtgt_can_soat'], TT03: ['chi_phi_khong_duoc_tru', 'chi_phi_khong_duoc_tru'],
    TT04: ['chi_phi_khong_duoc_tru', 'chi_phi_khong_duoc_tru'], TT05: ['tncn_uoc_thieu', 'tncn_uoc_thieu'], TT06: ['bh_cham_nop', 'bh_cham_nop']};

  function chiTietPhep(so, ma, loai, n) {
    const r = [];
    for (let i = 0; i < n; i++) {
      const k = so + ma + i, tien = ngh(nn(k, 4, 90) * 1000000 / 10);
      if (loai === 'GTGT') r.push({so_hd: String(nn(k, 100, 9999)).padStart(7, '0'), ky_hieu: 'C26TAA', ngay: '2026-' + pad(nn(k + 'm', 10, 11)) + '-' + pad(nn(k, 1, 28)), mst: '0300' + String(nn(k, 100000, 999999)),
        nguoi_ban: 'Nhà cung cấp mẫu ' + (i + 1), tong_gom_thue: tien, thue_133: ngh(tien / 11), tk_co: '331', ma_ct: 7000 + nn(k, 1, 900), ly_do: ma === 'TT01' ? 'Thuế ghi sổ khác thuế trên hoá đơn' : 'Hoá đơn bán ra chưa có doanh thu tương ứng'});
      else if (loai === 'CP') r.push({chung_tu: 'PC' + String(nn(k, 1, 300)).padStart(4, '0'), ngay: '2026-' + pad(nn(k + 'm', 10, 11)) + '-' + pad(nn(k, 1, 28)), nguoi_ban: 'Nhà cung cấp mẫu ' + (i + 1), chi_phi: tien, tk_co: ma === 'TT03' ? '1111' : '331',
        ma_ct: 8000 + nn(k, 1, 900), ly_do: ma === 'TT03' ? 'Chi tiền mặt trên 5 triệu' : 'Chưa có hoá đơn hợp lệ kèm theo'});
      else if (loai === 'TNCN') r.push({nhan_vien: 'Nhân viên mẫu ' + (i + 1), ma: 'NV' + String(nn(k, 1, 40)).padStart(3, '0'), thu_nhap: ngh(tien * 0.8 + 12000000), thue: ngh(tien * 0.02), thue_theo_bieu: ngh(tien * 0.02 + 350000), thieu: 350000});
      else if (loai === 'BH') r.push({nhan_vien: 'Nhân viên mẫu ' + (i + 1), luong_dong_bh: ngh(tien * 0.5 + 9000000), bh_nld: ngh(tien * 0.04 + 700000), bh_dn: ngh(tien * 0.07 + 1300000), ly_do: 'Tháng trước chưa thấy chứng từ nộp'});
      else r.push({tai_khoan: '3331', du_cuoi_ky: tien, trich_trong_ky: ngh(tien * 0.6), da_nop_trong_ky: 0, ton_cac_thang_truoc: ngh(tien * 0.4)});
    }
    return r;
  }

  // ------------------------------------------------------------------ dựng bộ số liệu chấm cho một kỳ
  const cache = {};
  function dung(ky) {
    if (cache[ky]) return cache[ky];
    const [Y, M] = kyTach(ky);
    const nb = new Date(Y, M, 12), cam = new Date(Y, M, 15), pl = new Date(Y, M, 20), bh = new Date(Y, M + 1, 0);
    const qm = Math.ceil(M / 3) * 3, plQuy = new Date(Y, qm, 30);
    const cuoiKy = new Date(Y, M, 0);
    const conNb = soNgay(nb), conPl = soNgay(pl);
    const kyKK = c => SPEC[c[0]].quy ? 'Quý ' + Math.ceil(M / 3) + '/' + Y : 'Tháng ' + M + '/' + Y;

    const so_thang = CT.map((c, idx) => {
      const sp = SPEC[c[0]], xong = sp.tt === 'HOAN_THANH' || sp.tt === 'DU_VIEC';
      const hanPl = sp.quy ? plQuy : pl;
      let tt_han;
      if (xong) tt_han = c[0] === 'HOA_BINH_2026' ? 'TRE_NOI_BO' : 'DUNG_HAN';
      else if (soNgay(hanPl) < 0) tt_han = 'DANG_TRE_PHAP_LY';
      else if (conNb < 0) tt_han = 'DANG_TRE_NOI_BO';
      else tt_han = 'CHUA_DEN_HAN';
      const tong80 = sp.t + sp.d + sp.c, diem = lam(tong80 / 80 * 100, 1);
      const viec_con = sp.viec.map(id => { const v = VIEC_CAT[id]; return {ma: id, viec: v[0], muc: 'TB', so_lieu: v[3], cach: v[4], trach_nhiem: v[1], buoc: v[2]}; });
      const cl = sp.cl.map(id => { const v = CL_CAT[id]; return {ma: id, viec: v[0], muc: v[1], so_lieu: v[3], cach: v[4], pham_vi: v[2]}; });
      const trePl = tt_han === 'DANG_TRE_PHAP_LY';
      let mau = diem >= 85 ? 'XANH' : diem >= 70 ? 'VANG' : 'DO';
      if (sp.dangLam) mau = trePl ? 'DO' : 'DANG_LAM';
      else if (!xong && tt_han.indexOf('DANG_TRE') === 0 && mau === 'XANH') mau = 'VANG';
      const nonKt = viec_con.filter(v => v.trach_nhiem !== 'KE_TOAN').length;
      // tuân thủ
      const phep = PHEP.map(p => {
        const tr = sp.tp[p[0]] || 'KHOP', ahk = AH_KEY[p[0]];
        let so_lieu = '', ly_do = '', ah = {}, ct = [], n = 0;
        if (tr === 'SAI_LECH' || tr === 'CAN_SOAT') {
          n = tr === 'SAI_LECH' ? nn(c[0] + p[0], 2, 4) : nn(c[0] + p[0], 1, 3);
          ct = chiTietPhep(c[0], p[0], p[5], Math.min(n, 3));
          const tien = ngh(nn(c[0] + p[0] + 'a', 3, 60) * 1000000 / 10);
          if (ahk) ah[ahk[tr === 'SAI_LECH' ? 0 : 1]] = tien;
          so_lieu = n + ' dòng ' + (tr === 'SAI_LECH' ? 'sai lệch' : 'cần soát') + (ahk ? ', ảnh hưởng ước tính ' + tien.toLocaleString('vi-VN') + ' đ' : '');
          ly_do = tr === 'SAI_LECH' ? 'Số trên sổ khác số căn cứ' : 'Dấu hiệu cần người xem hồ sơ';
        } else if (tr === 'CHUA_DU_CAN_CU') { ly_do = 'Chưa có bảng lương tháng nên chưa đối chiếu được'; so_lieu = 'Thiếu căn cứ'; }
        else if (tr === 'CHUA_DEN_HAN') { ly_do = 'Chưa đến hạn nộp tờ khai kỳ này'; }
        else if (tr === 'KHONG_AP_DUNG') { ly_do = 'Sổ không có tài sản cố định'; }
        else so_lieu = 'Khớp';
        return {ma: p[0], ten: p[1], linh_vuc: p[2], trang_thai: tr, quy_tac: [{ma: p[3], can_cu: p[4], hieu_luc: '2026-01-01', duyet: QUY_TAC[PHEP.indexOf(p)].duyet}], so_lieu, anh_huong: ah, ly_do, chi_tiet: ct, so_dong: n, muc_ket_luan: 'DE_XUAT'};
      });
      const sl = phep.filter(x => x.trang_thai === 'SAI_LECH').length, cs = phep.filter(x => x.trang_thai === 'CAN_SOAT').length, cdc = phep.filter(x => x.trang_thai === 'CHUA_DU_CAN_CU').length;
      const diemTT = Math.max(0, 20 - 3 * sl - cs);
      return {so: c[0], cong_ty: c[1], ky, nhan_vien: c[4], ten_nhan_vien: tenKt(c[4]), ghi_chu: [], tuan_thu: {diem_de_xuat: diemTT, sai_lech: sl, can_soat: cs, da_tinh_diem: false, co_ket_qua: true},
        trang_thai: sp.tt, khoa_hoac_kc: sp.tt === 'HOAN_THANH', co_chung_tu: true,
        ngay_xong_uoc: xong ? iso(new Date(Y, M, 3 + idx % 5)) : iso(new Date(hom0.getTime() + (2 + idx % 4) * 86400000)),
        han_noi_bo: iso(nb), han_phap_ly: iso(hanPl), ky_ke_khai: kyKK(c), tt_han,
        phan: {tien_do: sp.t, dung_han: sp.d, chat_luong: sp.c, tuan_thu: null}, diem, mau, diem_ke_toan: lam(Math.min(100, diem + 2 * nonKt), 1),
        viec_con, so_viec_con: viec_con.length, so_viec_con_do_may: nonKt, chat_luong: cl, phap_ly_de_xuat: sp.quy && !xong ? [{viec: 'Tờ khai GTGT quý chưa lập', so_lieu: 'Hạn ' + iso(plQuy)}] : [],
        bot: {tong_can_lam: 11, xong_that: xong ? 11 : 11 - viec_con.length - 1, ket: viec_con.length, chua_chay: xong ? 0 : 1},
        _phep: phep, _sl: sl, _cs: cs, _cdc: cdc, _diemTT: diemTT};
    });

    // tổng
    const dem = f => so_thang.filter(f).length;
    const diemTB = lam(so_thang.reduce((a, s) => a + s.diem, 0) / so_thang.length, 1);
    const CNG = [
      {so: 'PHAT_TRIEN_NGUNG_2026', ly_do: 'Khách tạm ngừng dịch vụ (dữ liệu mẫu), không chấm điểm'}
    ];
    const canNguoi = [
      {so: 'TAN_PHAT_2026', buoc: 'ghi_trong_nguong', ky, bat_dau: A.luc(60 * 71), gio: 71},
      {so: 'TAN_PHAT_2026', buoc: 'gia_thanh', ky, bat_dau: A.luc(60 * 58), gio: 58},
      {so: 'THIEN_AN_2026', buoc: 'ghi_trong_nguong', ky, bat_dau: A.luc(60 * 64), gio: 64},
      {so: 'DONG_HUNG_2026', buoc: 'phan_bo', ky, bat_dau: A.luc(60 * 52), gio: 52},
      {so: 'XANH_VIET_2026', buoc: 'gia_thanh', ky, bat_dau: A.luc(60 * 50), gio: 50}
    ];
    const tong = {ngoai_pham_vi: CNG.length, so_so: so_thang.length, so_cham: so_thang.length, diem_tb: diemTB,
      xanh: dem(s => s.mau === 'XANH'), vang: dem(s => s.mau === 'VANG'), do: dem(s => s.mau === 'DO'), dang_lam: dem(s => s.mau === 'DANG_LAM'),
      hoan_thanh: dem(s => s.trang_thai === 'HOAN_THANH'), du_viec: dem(s => s.trang_thai === 'DU_VIEC'), con_viec: dem(s => s.trang_thai === 'CON_VIEC' || s.trang_thai === 'CHUA_DU_CAN_CU'),
      dung_han: dem(s => s.tt_han === 'DUNG_HAN'), tre: dem(s => /TRE/.test(s.tt_han)), chua_den_han: dem(s => s.tt_han === 'CHUA_DEN_HAN'),
      can_nguoi_qua_48h: canNguoi.length, tt_sai_lech: dem(s => s._sl > 0), tt_can_soat: dem(s => s._cs > 0)};

    // theo kế toán
    const theo_ke_toan = D.KT.map(k => {
      const ds = so_thang.filter(s => s.nhan_vien === k.dn);
      const dtb = lam(ds.reduce((a, s) => a + (s.diem_ke_toan || s.diem), 0) / (ds.length || 1), 1);
      return {nhan_vien: k.dn, ten: k.ten, so_so: ds.length, diem_tb: dtb, mau: dtb >= 85 ? 'XANH' : dtb >= 70 ? 'VANG' : 'DO',
        xanh: ds.filter(s => s.mau === 'XANH').length, vang: ds.filter(s => s.mau === 'VANG').length, do: ds.filter(s => s.mau === 'DO').length, dang_lam: ds.filter(s => s.mau === 'DANG_LAM').length,
        hoan_tat: ds.filter(s => s.trang_thai === 'HOAN_THANH').length, viec_con_kt: ds.reduce((a, s) => a + s.so_viec_con - s.so_viec_con_do_may, 0), viec_con_do_may: ds.reduce((a, s) => a + s.so_viec_con_do_may, 0),
        loi_chat_luong: ds.reduce((a, s) => a + s.chat_luong.length, 0), dung_han: ds.filter(s => s.tt_han === 'DUNG_HAN').length, tre: ds.filter(s => s.tt_han === 'TRE_NOI_BO' || s.tt_han === 'TRE_PHAP_LY').length,
        dang_tre: ds.filter(s => /^DANG_TRE/.test(s.tt_han)).length, gio_xu_ly_trung_vi: nn(k.dn, 6, 30) / 2, so_lan_xu_ly: nn(k.dn, 5, 25), can_nguoi_qua_48h: canNguoi.filter(x => (CT.find(c => c[0] === x.so) || [])[4] === k.dn).length};
    });

    // theo bước (BOT)
    const BUOC_BANG = [['tai_hd', 10, 10, 0, 0, null, 8], ['phan_tich', 10, 9, 1, 0, 'MAY', 12], ['ghi_trong_nguong', 10, 6, 3, 2, 'KE_TOAN', 25], ['so_phu', 10, 5, 2, 3, 'KHACH', 40],
      ['phan_bo', 10, 7, 1, 2, 'THIET_LAP', 9], ['trich_luong', 10, 6, 2, 2, 'KHACH', 18], ['tong_hop', 10, 8, 0, 2, null, 15], ['gia_thanh', 10, 5, 3, 2, 'KE_TOAN', 55],
      ['ket_chuyen', 10, 5, 1, 4, 'KE_TOAN', 7], ['bao_cao', 10, 4, 0, 6, null, 30], ['to_khai', 10, 4, 1, 5, 'MAY', 22]];
    const theo_buoc = BUOC_BANG.map(b => {
      const lan = b[1] + b[3] + 4 + nn(b[0], 0, 6), vo_ich = nn(b[0], 0, 4);
      return {buoc: b[0], ten: A.VIEC[b[0]], so_o: b[1], so_lan_chay: lan, tu_xong_lan_dau: b[2] - b[3], xong_cuoi: b[2], chay_lai_vo_ich: vo_ich, ket_theo_trach_nhiem: b[5] ? {[b[5]]: b[3] || 1} : {},
        lan_max: 2 + nn(b[0], 0, 3), giay_trung_vi: b[6], giay_p90: b[6] * 3 + 4, pt_tu_xong_lan_dau: lam((b[2] - b[3]) / b[1] * 100, 1), pt_xong_cuoi: lam(b[2] / b[1] * 100, 1), pt_chay_lai_vo_ich: lam(vo_ich / lan * 100, 1)};
    });

    // đợt gần nhất (đợt đang chạy 30 ô)
    const dg = A.DOT[0];
    const DB = [['tai_hd', 10, 0, null], ['phan_tich', 6, 1, 'MAY'], ['ghi_trong_nguong', 1, 2, 'KE_TOAN']];
    const dbuoc = DB.map(b => { const ch = b[1] + b[2]; return {buoc: b[0], ten: A.VIEC[b[0]], tong_can_lam: 10, da_chay_qua: ch, xong_that: b[1], ket: b[2], chua_chay: 10 - ch, pt_da_chay_qua: ch * 10, pt_xong_that: b[1] * 10, pt_ket: b[2] * 10,
      dem: {XONG: b[1], KHONG_AP_DUNG: 0, KET: b[2], CHUA_CHAY: 10 - ch}}; });
    const dX = dbuoc.reduce((a, b) => a + b.xong_that, 0), dK = dbuoc.reduce((a, b) => a + b.ket, 0), dC = dbuoc.reduce((a, b) => a + b.chua_chay, 0);
    const dot_gan_nhat = {dot: dg.dot, dang_chay: true, ky: [ky], so_luong_so: CT.length, bat_dau: dg.luc_bat_dau, lan_cuoi: A.luc(3), tong_can_lam: 30, da_chay_qua: dX + dK, xong_that: dX, ket: dK, chua_chay: dC,
      pt_da_chay_qua: lam((dX + dK) / 30 * 100, 1), pt_xong_that: lam(dX / 30 * 100, 1), pt_ket: lam(dK / 30 * 100, 1), dem: {XONG: dX, KHONG_AP_DUNG: 0, KET: dK, CHUA_CHAY: dC},
      theo_buoc: dbuoc, ket_theo_trach_nhiem: {MAY: 1, KE_TOAN: 2}, khong_chay_toi: {KET: 0, KHONG_AP_DUNG: 0, CHUA_CHAY: 0}, da_ket_thuc: false, ket_chi_tiet: [],
      gio_xong_uoc: A.luc(-95), ghi_chu_gio_xong: 'Ước theo tốc độ 20 ô mỗi giờ của đợt này; các ô kẹt do người xử lý không tính vào giờ xong.'};

    // lịch hạn
    const dsChua = so_thang.filter(s => s.trang_thai !== 'HOAN_THANH' && s.trang_thai !== 'DU_VIEC').map(s => s.so);
    const thang = so_thang.filter(s => !SPEC[s.so].quy);
    const mocDef = [
      [nb, 'NOI_BO', 'Hạn nội bộ: sổ xong', ky, dsChua, CT.length],
      [cam, 'CAM_KET', 'Cam kết dịch vụ: bàn giao khách', ky, dsChua, CT.length],
      [pl, 'PHAP_LY', 'Pháp lý: tờ khai GTGT tháng', ky, thang.filter(s => s.trang_thai !== 'HOAN_THANH').map(s => s.so), thang.length],
      [bh, 'PHAP_LY', 'Pháp lý: nộp BHXH tháng này', ky, ['TAN_PHAT_2026', 'THIEN_AN_2026', 'DONG_HUNG_2026'], CT.length],
      [cuoiKy, 'PHAP_LY', 'Pháp lý: nộp BHXH tháng trước', ky, ['THIEN_AN_2026'], CT.length],
      [plQuy, 'PHAP_LY', 'Pháp lý: tờ khai GTGT quý', 'Quý ' + Math.ceil(M / 3) + '/' + Y, so_thang.filter(s => SPEC[s.so].quy).map(s => s.so), so_thang.filter(s => SPEC[s.so].quy).length]
    ];
    const lich_han = mocDef.map(m => { const cn = soNgay(m[0]); return {ngay: iso(m[0]), nhom: m[1], loai: m[2], ky: m[3], tong_so: m[5], con_lai: m[4], chua_ro: m[1] === 'PHAP_LY' ? m[5] : 0, con_ngay: cn,
      muc: cn < 0 ? 'QUA_HAN' : cn <= 5 ? 'SAP_HAN' : 'CON_XA', so_con_lai: m[4].length}; })
      .filter(m => m.con_ngay >= -15 && m.con_ngay <= 30).sort((a, b) => a.con_ngay - b.con_ngay);

    // tuân thủ
    const phepTong = PHEP.map(p => { const r = {ma: p[0], ten: p[1], linh_vuc: p[2], KHOP: 0, SAI_LECH: 0, CAN_SOAT: 0, CHUA_DU_CAN_CU: 0, CHUA_DEN_HAN: 0, KHONG_AP_DUNG: 0, CHUA_CHAY: 0};
      so_thang.forEach(s => { r[s._phep.find(x => x.ma === p[0]).trang_thai]++; }); return r; });
    const ahTong = {tncn_uoc_thieu: 0, bh_cham_nop: 0, thue_gtgt_de_nghi_giam: 0, thue_gtgt_can_soat: 0, chi_phi_khong_duoc_tru: 0};
    so_thang.forEach(s => s._phep.forEach(p => Object.keys(p.anh_huong).forEach(k => { ahTong[k] += p.anh_huong[k]; })));
    const ttSo = so_thang.map(s => ({so: s.so, nhan_vien: s.nhan_vien, ten_nhan_vien: s.ten_nhan_vien, phep: s._phep, sai_lech: s._sl, can_soat: s._cs, chua_du_can_cu: s._cdc, diem_de_xuat: s._diemTT}));
    const tuan_thu = {lap_luc: A.luc(95), giay: 14, tinh_diem: false, tru_de_xuat: {SAI_LECH: 3, CAN_SOAT: 1},
      quy_tac: {tep: 'quy_tac_demo.json', sha256: 'demo' + '0'.repeat(60), khop_goi_2_4: true, so_quy_tac: QUY_TAC.length, dung: QUY_TAC},
      phep: phepTong, anh_huong: ahTong, so: ttSo,
      cach_tinh: 'Mỗi sổ chạy 9 phép kiểm. Sai lệch trừ 3 điểm, cần soát trừ 1 điểm trên thang 20; chưa đủ căn cứ không bao giờ tính là khớp. Hiện chỉ ở mức đề xuất vì quy tắc còn là bản nháp (dữ liệu demo).'};

    const out = {ky, lap_luc: A.luc(12), hom_nay: iso(hom0),
      moc_chot: {quet_so: A.luc(40), bao_cao_tong: 'bao_cao_tong_demo', bao_cao_tong_luc: A.luc(300), bao_cao_tong_den_thang: M, bot_tong: A.luc(4)},
      trong_so: {tien_do: 30, dung_han: 20, chat_luong: 30, tuan_thu: 20}, tong,
      so_thang: so_thang.map(s => { const c = Object.assign({}, s); delete c._phep; delete c._sl; delete c._cs; delete c._cdc; delete c._diemTT; return c; }),
      theo_ke_toan, ngoai_pham_vi: CNG, can_nguoi_qua_48h: canNguoi,
      cach_tinh: 'Điểm tạm (thang 100) = (Tiến độ /30 + Đúng hạn /20 + Chất lượng nghiệp vụ /30) quy về 100.\nTiến độ: tỷ lệ bước BOT xong thật trong tháng.\nĐúng hạn: hạn nội bộ (sổ xong ngày 12, tờ khai ngày 15) và hạn pháp lý.\nChất lượng: trừ theo lỗi nghiệp vụ còn mở (cao, trung bình, thấp).\nTuân thủ pháp luật (20) hiện ở mức đề xuất, chưa cộng vào điểm.\nMàu: xanh từ 85, vàng 70 đến dưới 85, đỏ dưới 70 hoặc trễ hạn pháp lý; sổ chưa xong mà chưa đến hạn nội bộ hiện «Đang làm». (Bản demo, dữ liệu giả.)',
      theo_buoc, dot_gan_nhat, lich_han, cac_ky: [A.KY, A.KY_T(-2), A.KY_T(-3)], xem_het: true, tuan_thu};
    cache[ky] = out;
    return out;
  }
  const kyHopLe = qs => { const ky = qs && qs.ky; return ky && /^\d{4}-\d{2}$/.test(ky) ? ky : A.KY; };

  A.dang_ky('/api/v2/chat_luong', qs => {
    const d = dung(kyHopLe(qs));
    if (qs.tom_tat) return {ky: d.ky, cac_ky: d.cac_ky, xem_het: true, lap_luc: d.lap_luc, tong: d.tong};
    return d;
  });

  // ------------------------------------------------------------------ hậu kiểm
  const HK_MUC = [{ma: 'HD', ten: 'Hoá đơn mua bán'}, {ma: 'SP', ten: 'Sổ phụ ngân hàng'}, {ma: 'LG', ten: 'Lương, bảo hiểm'}, {ma: 'TK', ten: 'Thuế, tờ khai'}, {ma: 'KC', ten: 'Khoá sổ, kết chuyển'}];
  const HK_MAU_SO = ['TAN_PHAT_2026', 'THIEN_AN_2026', 'MINH_KHANG_2026'];
  const HK_DOI_TAC = ['Công ty TNHH Vật tư Hướng Dương', 'Công ty CP Bao bì Đại Nam', 'Công ty TNHH Dịch vụ Kho vận Bắc Trung', 'Công ty TNHH Thiết bị Văn phòng Nam Việt', 'Công ty TNHH Điện máy Tân Thành', 'Cửa hàng Vật liệu Phú Gia'];
  const HK_KQ = {};   // so -> ket_qua (lưu trong bộ nhớ)
  HK_KQ.MINH_KHANG_2026 = {xong: true, nguoi_soat: tenKt('kt_an'), luc: A.luc(60 * 20), muc: {}, hoa_don: {}};
  HK_MUC.forEach(m => { HK_KQ.MINH_KHANG_2026.muc[m.ma] = {ket_qua: m.ma === 'SP' ? 'KHONG_AP_DUNG' : 'DAT', so_loi: 0, ghi_chu: m.ma === 'SP' ? 'Sổ không có sao kê tháng này.' : '', nguoi: tenKt('kt_an'), luc: A.luc(60 * 20)}; });

  function hdMau(so, ky, nv) {
    const [Y, M] = kyTach(ky), r = [];
    const nHD = so === 'MINH_KHANG_2026' ? 6 : 8;
    for (let i = 0; i < nHD; i++) {
      const k = so + i, mua = i % 3 !== 2, bot = nn(k, 1, 100) <= 65, tien = ngh(nn(k + 't', 2, 180) * 1000000 / 10);
      r.push({ma_so: 1000 + hs(so) % 9000 * 10 + i, mua_ban: mua ? 'Mua vào' : 'Bán ra', ky_hieu: mua ? 'C26TAA' : 'C26TMK', so_hd: String(nn(k, 10, 4000)).padStart(7, '0'),
        ngay: Y + '-' + pad(M) + '-' + pad(nn(k + 'd', 1, 28)), tien, mst: '0300' + String(nn(k + 'm', 100000, 999999)), ten: HK_DOI_TAC[nn(k + 'n', 0, HK_DOI_TAC.length - 1)],
        ma_ct: 5000 + nn(k, 1, 4000), so_ct: (mua ? 'PN' : 'PX') + String(nn(k, 1, 300)).padStart(4, '0'), tk_no: mua ? (i % 2 ? '642' : '156') : '131', tk_co: mua ? '331' : '511',
        ai_ghi: bot ? 'BOT' : tenKt(nv), bot_ghi: bot});
    }
    return r;
  }
  function hauKiem(ky) {
    if (ky !== A.KY) return {chua_co: true, noi: 'Kỳ ' + ky + ' chưa lập mẫu hậu kiểm.', cac_ky: [A.KY], do_dung_bot: dungBot(ky)};
    const pre = HK_KQ.MINH_KHANG_2026;
    if (!Object.keys(pre.hoa_don).length) hdMau('MINH_KHANG_2026', ky, 'kt_binh').forEach((h, i) => { pre.hoa_don[String(h.ma_so)] = i === 3 ? 'SAI' : 'DUNG'; });
    const sd = dung(ky), mau =HK_MAU_SO.map(so => {
      const s = sd.so_thang.find(x => x.so === so), c = CT.find(x => x[0] === so), hd = hdMau(so, ky, c[4]);
      const sp = SPEC[so], phL = ds => ds.map(code => { const p = PHEP.find(z => z[0] === code); const t = (sp.tp[code] || 'KHOP'); return {ma: code, trang_thai: t, so_lieu: p[1] + (t === 'KHOP' ? '' : ' – cần xem lại')}; });
      return {so, ly_do: s.mau === 'DO' ? 'DO' : 'NGAU_NHIEN', diem: s.diem, doanh_thu: ngh(nn(so, 180, 2600) * 1000000 / 10), cong_ty: c[1], nhan_vien: c[4], ten_nhan_vien: tenKt(c[4]), mau_diem: s.mau,
        chung_cu: {HD: {hoa_don: hd, chua_co_ct: so === 'TAN_PHAT_2026' ? 2 : 0},
          SP: {co_so_phu: so !== 'THIEN_AN_2026', sp_vao: nn(so, 800, 2500) * 1000000, sp_ra: nn(so, 700, 2300) * 1000000, sp_dong: nn(so, 40, 160), sp_chua_ct: so === 'TAN_PHAT_2026' ? 4 : 0,
            no_112: nn(so, 800, 2500) * 1000000, co_112: nn(so, 700, 2300) * 1000000, lech_vao: so === 'TAN_PHAT_2026' ? 14350000 : 0, lech_ra: 0},
          LG: {phep: phL(['TT05', 'TT06'])}, TK: {phep: phL(['TT01', 'TT02', 'TT08']), han_phap_ly: s.han_phap_ly, ky_ke_khai: s.ky_ke_khai},
          KC: {trang_thai: s.trang_thai, khoa_hoac_kc: s.khoa_hoac_kc, viec_con: s.viec_con.map(v => v.viec)}},
        ket_qua: HK_KQ[so] || {}, duoc_soat: true};
    });
    let hbS = 0, hbSai = 0, hnS = 0, hnSai = 0;
    mau.forEach(m => { const r = m.ket_qua.hoa_don || {}; m.chung_cu.HD.hoa_don.forEach(h => { const v = r[String(h.ma_so)]; if (!v) return;
      if (h.bot_ghi) { hbS++; if (v === 'SAI') hbSai++; } else { hnS++; if (v === 'SAI') hnSai++; } }); });
    const theo_ke_toan = D.KT.map(k => {
      const ms = mau.filter(m => m.nhan_vien === k.dn); if (!ms.length) return null;
      let dat = 0, kd = 0, loi = 0, hs_ = 0, hd_ = 0;
      ms.forEach(m => { const r = m.ket_qua || {}; Object.values(r.muc || {}).forEach(x => { if (x.ket_qua === 'DAT') dat++; if (x.ket_qua === 'KHONG_DAT') kd++; loi += Number(x.so_loi || 0); });
        Object.values(r.hoa_don || {}).forEach(v => { if (v) { hs_++; if (v === 'DUNG') hd_++; } }); });
      return {nhan_vien: k.dn, ten: k.ten, so_mau: ms.length, so_xong: ms.filter(m => (m.ket_qua || {}).xong).length, ty_le_muc_dat: dat + kd ? lam(dat / (dat + kd) * 100, 1) : null, so_loi: loi, ty_le_dung_hd: hs_ ? lam(hd_ / hs_ * 100, 1) : null, hd_soat: hs_};
    }).filter(Boolean);
    return {ky, lap_luc: A.luc(60 * 30), ty_le: 0.1, muc: HK_MUC,
      tong: {so_do: 2, so_ngau_nhien: 1, so_con_lai: 8, so_mau: 3, so_xong: mau.filter(m => (m.ket_qua || {}).xong).length}, mau, loi: [],
      cach_chon: 'Mỗi tháng chọn 100% sổ đỏ cộng 10% các sổ còn lại, ngẫu nhiên có trọng số theo doanh thu và cố định theo kỳ.\nNgười soát ghi kết quả 5 mục (hoá đơn, sổ phụ, lương, thuế, khoá sổ) và đúng / sai từng hoá đơn mẫu.\nKế toán phụ trách không được soát sổ của mình. (Bản demo, dữ liệu giả.)',
      theo_ke_toan, hd_bot: {hd_soat: hbS, hd_sai: hbSai, ty_le_dung: hbS ? lam((hbS - hbSai) / hbS * 100, 1) : null}, hd_nguoi: {hd_soat: hnS, hd_sai: hnSai, ty_le_dung: hnS ? lam((hnS - hnSai) / hnS * 100, 1) : null},
      cac_ky: [A.KY], xem_het: true, do_dung_bot: dungBot(ky)};
  }
  function dungBot(ky) {
    const [Y, M] = kyTach(ky);
    const so = CT.map(c => { const bg = nn(c[0], 60, 240), ng = nn(c[0] + 'x', 1, Math.max(2, Math.round(bg * 0.12)));
      return {so: c[0], nhan_vien: c[4], ten_nhan_vien: tenKt(c[4]), bot_ghi: bg, nguoi_cham: ng, do_dung: lam((bg - ng) / bg * 100, 1),
        vi_du: [{ma_ct: 5000 + nn(c[0], 1, 900), so_ct: 'PN' + String(nn(c[0], 1, 300)).padStart(4, '0'), ngay: Y + '-' + pad(M) + '-' + pad(nn(c[0], 1, 28)), thang: M, bot_tao: 'bot_demo', nguoi: tenKt(c[4]), luc: A.luc(nn(c[0], 600, 6000)), viec: 'Sửa tài khoản hoá đơn mua', lan: 1}]};
    });
    const bg = so.reduce((a, s) => a + s.bot_ghi, 0), ng = so.reduce((a, s) => a + s.nguoi_cham, 0);
    const theo_thang = [-2, -1, 0].map(o => { const m = new Date(Y, M - 1 + o, 1).getMonth() + 1, b = Math.round(bg * (o === 0 ? 1 : o === -1 ? 0.92 : 0.8)), n = Math.round(ng * (o === 0 ? 1 : o === -1 ? 1.3 : 1.7));
      return {thang: m, bot_ghi: b, nguoi_cham: n, do_dung: lam((b - n) / b * 100, 1)}; });
    return {lap_luc: A.luc(75), tai_khoan_bot: ['bot_demo'], tong: {bot_ghi: bg, so_so: so.length, nguoi_cham: ng, do_dung: lam((bg - ng) / bg * 100, 1)}, theo_thang, so,
      cach_tinh: 'Độ đúng = tỷ lệ chứng từ do BOT ghi mà người không phải sửa hay xoá lại. Số trong bản demo là số giả.'};
  }
  A.dang_ky('/api/v2/chat_luong/hau_kiem', (qs, body, method) => {
    if (body && body.so) {
      const cu = HK_KQ[body.so] || {muc: {}, hoa_don: {}}, now = A.luc(0), nguoi = A.TOI.ten;
      Object.keys(body.muc || {}).forEach(k => { const v = body.muc[k]; cu.muc[k] = {ket_qua: v.ket_qua, so_loi: Number(v.so_loi || 0), ghi_chu: v.ghi_chu || '', nguoi, luc: now}; });
      Object.keys(body.hoa_don || {}).forEach(k => { cu.hoa_don[k] = body.hoa_don[k]; });
      cu.nguoi_soat = nguoi; cu.luc = now; cu.xong = !!body.xong;
      HK_KQ[body.so] = cu;
      return {ok: true, noi: body.xong ? 'Đã lưu và đánh dấu soát xong (bản demo, mất khi tải lại trang).' : 'Đã lưu (bản demo, mất khi tải lại trang).'};
    }
    return hauKiem(kyHopLe(qs));
  });

  // ------------------------------------------------------------------ AM-BCTC
  const AB_SPEC = {
    SAO_MAI_2026:    {cd: 'TT133', q: false, chan: [], canh: ['K1'], ghi: ['G1'], thieu: false},
    XANH_VIET_2026:  {cd: 'TT200', q: true, chan: ['B3'], canh: ['K2', 'K5'], ghi: ['G1', 'G2'], thieu: false},
    HOA_BINH_2026:   {cd: 'TT133', q: false, chan: [], canh: ['K3'], ghi: ['G2'], thieu: false},
    TAN_PHAT_2026:   {cd: 'TT133', q: false, chan: ['B1', 'B2', 'B5'], canh: ['K1', 'K2', 'K4', 'K6'], ghi: ['G1'], thieu: false},
    LONG_AN_2026:    {cd: 'TT133', q: false, chan: [], canh: ['K4', 'K5'], ghi: ['G2'], thieu: false},
    MINH_KHANG_2026: {cd: 'TT133', q: true, chan: [], canh: [], ghi: ['G1', 'G2'], thieu: false},
    THIEN_AN_2026:   {cd: 'TT200', q: true, chan: ['B2', 'B4'], canh: ['K2', 'K3', 'K6'], ghi: ['G1'], thieu: false},
    PHUONG_NAM_2026: {cd: 'TT200', q: false, chan: [], canh: ['K1'], ghi: ['G2'], thieu: true},
    AN_KHANG_2026:   {cd: 'TT133', q: false, chan: [], canh: ['K5'], ghi: ['G1'], thieu: false},
    DONG_HUNG_2026:  {cd: 'TT133', q: false, chan: ['B6'], canh: ['K3', 'K4'], ghi: ['G2'], thieu: false},
    BINH_MINH_2026:  {cd: 'TT133', q: false, chan: [], canh: ['K2'], ghi: ['G1'], thieu: false},
    KIM_LONG_2026:   {cd: 'TT133', q: false, chan: [], canh: [], ghi: ['G1'], thieu: false},
    VIET_THANG_2026:  {cd: 'TT200', q: false, chan: ['B3', 'B5'], canh: ['K1', 'K4'], ghi: ['G2'], thieu: false},
    HAI_DANG_2026:   {cd: 'TT133', q: true, chan: [], canh: ['K5'], ghi: ['G1'], thieu: false},
    TRUONG_SINH_2026:{cd: 'TT200', q: true, chan: [], canh: [], ghi: ['G1', 'G2'], thieu: false},
    NGOC_LAN_2026:   {cd: 'TT133', q: false, chan: ['B2'], canh: ['K3'], ghi: ['G1'], thieu: false},
    PHU_GIA_2026:    {cd: 'TT200', q: false, chan: ['B1', 'B4'], canh: ['K2', 'K6'], ghi: ['G2'], thieu: false},
    THANH_CONG_2026: {cd: 'TT133', q: false, chan: [], canh: ['K4'], ghi: ['G1'], thieu: false},
    AN_BINH_2026:    {cd: 'TT133', q: true, chan: [], canh: ['K1'], ghi: ['G2'], thieu: true},
    HOA_SEN_2026:    {cd: 'TT133', q: false, chan: [], canh: ['K3', 'K5'], ghi: ['G1'], thieu: false},
    DAI_PHAT_2026:   {cd: 'TT200', q: false, chan: ['B2', 'B6'], canh: ['K2', 'K6'], ghi: ['G1'], thieu: false},
    MINH_ANH_2026:   {cd: 'TT133', q: true, chan: [], canh: [], ghi: ['G2'], thieu: false}
  };
  // mã tìm kiếm: [ma_qt, ma, miền, đối tượng, việc cần làm, cơ số, tỷ lệ lệch, bằng chứng]
  const AB_CAT = {
    B1: ['QT-BC-01', 'BCTC.CDKT_KHONG_CAN', 'BCTC', 'Bảng cân đối kế toán: tổng tài sản ≠ tổng nguồn vốn', 'Rà bút toán lệch Nợ/Có trong kỳ, sửa trên XII rồi chạy lại', 4200000000, 0.0021, 'Chênh lệch dồn từ 2 chứng từ nhập tay ngày cuối kỳ'],
    B2: ['QT-GT-02', 'GTGT.DAU_RA_LECH_TO_KHAI', 'Đối chiếu GTGT', 'Thuế GTGT đầu ra trên sổ khác tờ khai kỳ', 'Đối chiếu từng hoá đơn bán ra với tờ khai, lập tờ khai điều chỉnh nếu cần', 380000000, 0.05, 'Thiếu 3 hoá đơn bán ra ngày 28 trong tờ khai'],
    B3: ['QT-TK-03', 'BCTC.HTK_AM', 'BCTC', 'Hàng tồn kho TK 156 dư Có', 'Bổ sung phiếu nhập còn thiếu hoặc sửa mã hàng xuất', 0, 0, 'Mã hàng HH-017 xuất 120 đơn vị, tồn 95'],
    B4: ['QT-TN-04', 'TNDN.CHI_PHI_THIEU_HD', 'Quyết toán TNDN', 'Chi phí không có hoá đơn hợp lệ chưa loại khỏi chi phí được trừ', 'Chuyển sang chi phí không được trừ hoặc bổ sung hoá đơn', 126000000, 0.12, '5 khoản chi, chứng từ PC0047 đến PC0063'],
    B5: ['QT-LU-05', 'TNCN.TONG_KHAU_TRU_LECH', 'Quyết toán TNCN', 'Tổng thuế TNCN khấu trừ trên sổ khác bảng kê tờ khai', 'Đối chiếu bảng lương từng tháng với tờ khai khấu trừ', 94000000, 0.06, 'Lệch tháng 7 và tháng 9'],
    B6: ['QT-BH-06', 'BHXH.PHAI_TRA_LECH', 'BHXH', 'Số phải nộp bảo hiểm trên sổ khác bảng kê', 'Đối chiếu bảng lương và danh sách đóng bảo hiểm, sửa bút toán trích', 215000000, 0.03, 'Lệch quỹ lương đóng bảo hiểm 2 nhân viên']
  };
  const AB_CAT_K = {
    K1: ['QT-TM-11', 'BCTC.QUY_TIEN_MAT_LON', 'BCTC', 'Quỹ tiền mặt TK 111 số dư lớn', 'Giải trình nguồn tiền hoặc gửi vào ngân hàng', 640000000, 0, 'Số dư cuối kỳ vượt mức thông thường của sổ'],
    K2: ['QT-CN-12', 'BCTC.CONG_NO_131_QUA_HAN', 'BCTC', 'Công nợ phải thu 131 quá 12 tháng', 'Lập dự phòng hoặc xác nhận công nợ với khách', 275000000, 0, '3 khách hàng chưa phát sinh thu'],
    K3: ['QT-CP-13', 'BCTC.CHI_PHI_TANG_DOT_BIEN', 'BCTC', 'Chi phí quản lý 642 tăng đột biến so cùng kỳ', 'Giải trình nguyên nhân tăng chi phí', 520000000, 0.38, 'Tăng chủ yếu ở chi phí dịch vụ mua ngoài'],
    K4: ['QT-TU-14', 'BCTC.TAM_UNG_TON_LAU', 'BCTC', 'Tạm ứng TK 141 tồn hơn 6 tháng', 'Thu hồi hoặc hạch toán chi phí', 48000000, 0, '2 khoản tạm ứng từ đầu năm'],
    K5: ['QT-TN-15', 'TNDN.THUE_TNDN_TAM_NOP', 'Quyết toán TNDN', 'Thuế TNDN tạm nộp thấp hơn số ước tính', 'Rà soát tạm nộp quý và tính lại số phải nộp', 180000000, 0.1, 'Thiếu so với doanh thu quý 3'],
    K6: ['QT-BH-16', 'BHXH.NOP_CHAM', 'BHXH', 'Bảo hiểm tháng trước chưa thấy chứng từ nộp', 'Xác nhận đã nộp và ghi sổ chứng từ', 72000000, 0, 'Chưa có chứng từ chi cho cơ quan bảo hiểm']
  };
  const AB_CAT_G = {
    G1: ['QT-GC-21', 'BCTC.DOANH_THU_TANG', 'BCTC', 'Doanh thu tăng so với cùng kỳ năm trước', '', 0, 0, 'Tăng khoảng 12%'],
    G2: ['QT-GC-22', 'GTGT.HD_CUOI_KY', 'Đối chiếu GTGT', 'Có hoá đơn mua vào phát hành ngày cuối kỳ', '', 0, 0, '3 hoá đơn ngày 30 và 31']
  };
  const AB_PK = [['PK01', 'Cân đối bảng cân đối kế toán', 'BCTC'], ['PK02', 'Đối chiếu tồn kho NXT ↔ TK 15x', 'BCTC'], ['PK03', 'Đối chiếu công nợ 131 / 331', 'BCTC'], ['PK04', 'Đối chiếu GTGT sổ ↔ tờ khai', 'Đối chiếu GTGT'],
    ['PK05', 'TNDN: chi phí không được trừ', 'Quyết toán TNDN'], ['PK06', 'TNCN: tổng khấu trừ', 'Quyết toán TNCN'], ['PK07', 'BHXH: trích ↔ nộp', 'BHXH'], ['PK08', 'Kiểm tra chéo BCTC ↔ thuyết minh', 'BCTC']];
  const ABKL_OK = 'Đủ điều kiện trình duyệt', ABKL_XL = 'Cần xử lý trước khi trình', ABKL_TH = 'Chưa đủ hồ sơ để kết luận';
  const AB_MIEN = ['BCTC', 'Quyết toán TNDN', 'Quyết toán TNCN', 'Đối chiếu GTGT', 'BHXH'];

  const abCache = {};
  function abSo(c, idx) {
    if (abCache[c[0]]) return abCache[c[0]];
    const sp = AB_SPEC[c[0]], [Y, M] = kyTach(A.KY);
    const mk = (cat, ma, muc, i) => { const k = cat[ma]; const base = k[5] * (0.6 + nn(c[0] + ma, 0, 80) / 100), lech = k[6] ? base * k[6] : 0, sS = Math.round(base / 1000) * 1000;
      const ky = (i % 2 === 0 || !sp.q) ? A.KY : (Y + '-' + pad(Math.max(1, M - 1)));
      return {muc, ma_qt: k[0], ma: k[1], dom: k[2], ky, doi_tuong: k[3], bang_chung: k[7], so_so: k[5] ? sS : '', so_dc: k[5] ? Math.round((sS - lech) / 1000) * 1000 : '', viec: k[4] || 'Ghi nhận, không cần xử lý'}; };
    const ph = [].concat(sp.chan.map((m, i) => mk(AB_CAT, m, 'CHẶN', i)), sp.canh.map((m, i) => mk(AB_CAT_K, m, 'CẢNH BÁO', i)), sp.ghi.map((m, i) => mk(AB_CAT_G, m, 'GHI CHÚ', i)));
    const kl = {};
    AB_MIEN.forEach(mien => {
      const co = ph.filter(p => p.dom === mien);
      kl[mien] = sp.thieu && (mien === 'Quyết toán TNCN' || mien === 'BHXH') ? ABKL_TH : co.some(p => p.muc === 'CHẶN') ? ABKL_XL : ABKL_OK;
    });
    const r = {so: c[0], ten: c[1], mst: c[2], che_do: sp.cd, che_do_chay: sp.q ? 'Q' : 'R', den: iso(new Date(Y, M, 0)), ngay_chay: iso(new Date(hom0.getTime() - (idx % 3) * 86400000)),
      luc_tep: A.luc(60 * (3 + idx * 4)), chan: sp.chan.length, canh_bao: sp.canh.length, ghi_chu: sp.ghi.length, ket_luan: kl, excel: 'ambctc/' + c[0] + '/BCTC_' + c[0] + '.xlsx', da_xac_nhan: nn(c[0], 0, 6), giay: nn(c[0], 12, 55), _ph: ph};
    abCache[c[0]] = r;
    return r;
  }
  A.dang_ky('/api/v2/ambctc', () => {
    const ds = CT.map((c, i) => { const r = Object.assign({}, abSo(c, i)); delete r._ph; return r; });
    const tong = {so_so: ds.length, chan: ds.reduce((a, s) => a + s.chan, 0), canh_bao: ds.reduce((a, s) => a + s.canh_bao, 0), so_co_chan: ds.filter(s => s.chan > 0).length};
    return {xem_het: true, so: ds, tong, bo: 'Bộ AM-BCTC v1.0 (bản demo)',
      noi: 'Hiển thị kết quả lần chạy gần nhất của mỗi sổ; toàn bộ dữ liệu trong bản này là dữ liệu giả để trình diễn.'};
  });
  A.dang_ky('/api/v2/ambctc/so', qs => {
    const i = CT.findIndex(c => c[0] === qs.so); if (i < 0) return {loi: 'Không tìm thấy sổ ' + qs.so};
    const c = CT[i], s = abSo(c, i);
    const nChan = s.chan, nCb = s.canh_bao;
    const phat_hien = s._ph.map(p => ({muc: p.muc, ma_qt: p.ma_qt, ma: p.ma, ky: p.ky, doi_tuong: p.doi_tuong, bang_chung: p.bang_chung, so_so: p.so_so, so_dc: p.so_dc, viec: p.viec}));
    const klTxt = Object.entries(s.ket_luan).filter(e => e[1] !== ABKL_OK).map(e => e[0]);
    const ba_cau = [
      nChan ? 'Sổ ' + c[1] + ' còn ' + nChan + ' điểm CHẶN nên chưa nên trình duyệt quyết toán.' : 'Sổ ' + c[1] + ' không còn điểm CHẶN, có thể trình duyệt sau khi giải trình các cảnh báo.',
      nCb ? 'Có ' + nCb + ' điểm CẢNH BÁO cần giải trình hoặc sửa, tập trung ở ' + (klTxt[0] || 'BCTC') + '.' : 'Không có điểm CẢNH BÁO.',
      'Sau khi sửa trên XII, chạy lại AM-BCTC để cập nhật kết luận. (Dữ liệu demo.)'];
    const uu_tien = phat_hien.filter(p => p.muc !== 'GHI CHÚ' && p.viec).slice(0, 3).map(p => p.viec);
    const phep_kiem = AB_PK.map(p => { const co = s._ph.some(x => x.dom === p[2] && x.muc !== 'GHI CHÚ'); const bo = AB_SPEC[c[0]].thieu && (p[0] === 'PK06' || p[0] === 'PK07');
      return {ma: p[0], ten: p[1], trang_thai: bo ? 'Bỏ qua' : co ? 'Có phát hiện' : 'Đạt', ghi_chu: bo ? 'Thiếu hồ sơ lương, bảo hiểm' : co ? 'Xem mục Phát hiện' : ''}; });
    const out = Object.assign({}, s); delete out._ph;
    return Object.assign(out, {phat_hien, ba_cau, uu_tien, phep_kiem, excel_day_du: s.excel, thu_muc: 'ambctc/' + c[0]});
  });
})();

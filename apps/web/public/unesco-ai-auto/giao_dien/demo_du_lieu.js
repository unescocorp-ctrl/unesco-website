/* DỮ LIỆU MẪU – bịa hoàn toàn: công ty, MST, người, số tiền đều giả. Không lấy từ sổ thật nào. */
'use strict';
(function () {
  const KT = [
    {dn: 'kt_an', ten: 'Lê Minh An'},
    {dn: 'kt_binh', ten: 'Trần Thu Bình'},
    {dn: 'kt_chau', ten: 'Phạm Ngọc Châu'},
    {dn: 'kt_anh', ten: 'Hoàng Mai Anh'},
    {dn: 'kt_bao', ten: 'Đỗ Quốc Bảo'},
    {dn: 'kt_dung', ten: 'Nguyễn Khánh Dung'},
    {dn: 'kt_dang', ten: 'Vũ Hải Đăng'},
    {dn: 'kt_ha', ten: 'Bùi Thanh Hà'},
    {dn: 'kt_khoa', ten: 'Lý Minh Khoa'}
  ];
  // 10 công ty giả: [mã sổ, tên, MST giả, loại hình, kế toán, quý/tháng]
  const CT = [
    ['SAO_MAI_2026', 'CÔNG TY TNHH THƯƠNG MẠI SAO MAI', '0100000011', 'Thương mại', 'kt_an'],
    ['XANH_VIET_2026', 'CÔNG TY CP SẢN XUẤT NHỰA XANH VIỆT', '0100000022', 'Sản xuất', 'kt_an'],
    ['HOA_BINH_2026', 'CÔNG TY TNHH DỊCH VỤ VẬN TẢI HOÀ BÌNH', '0100000033', 'Dịch vụ vận tải', 'kt_an'],
    ['TAN_PHAT_2026', 'CÔNG TY TNHH XÂY DỰNG TÂN PHÁT', '0100000044', 'Xây dựng', 'kt_binh'],
    ['LONG_AN_2026', 'CÔNG TY TNHH NÔNG SẢN LONG AN XANH', '0100000055', 'Nông sản', 'kt_binh'],
    ['MINH_KHANG_2026', 'CÔNG TY TNHH NHÀ HÀNG MINH KHANG', '0100000066', 'Nhà hàng', 'kt_binh'],
    ['THIEN_AN_2026', 'CÔNG TY TNHH CƠ KHÍ THIÊN AN', '0100000077', 'Cơ khí', 'kt_chau'],
    ['PHUONG_NAM_2026', 'CÔNG TY CP CÔNG NGHỆ PHƯƠNG NAM', '0100000088', 'Công nghệ', 'kt_chau'],
    ['AN_KHANG_2026', 'CÔNG TY TNHH DƯỢC PHẨM AN KHANG', '0100000099', 'Dược phẩm', 'kt_chau'],
    ['DONG_HUNG_2026', 'CÔNG TY TNHH THỰC PHẨM ĐÔNG HƯNG', '0100000100', 'Thực phẩm', 'kt_chau'],
    ['BINH_MINH_2026', 'CÔNG TY TNHH VẬT LIỆU XÂY DỰNG BÌNH MINH', '0100000111', 'Vật liệu xây dựng', 'kt_anh'],
    ['KIM_LONG_2026', 'CÔNG TY CP THƯƠNG MẠI KIM LONG', '0100000122', 'Thương mại', 'kt_anh'],
    ['VIET_THANG_2026', 'CÔNG TY TNHH IN ẤN VIỆT THẮNG', '0100000133', 'In ấn', 'kt_bao'],
    ['HAI_DANG_2026', 'CÔNG TY TNHH THUỶ SẢN HẢI ĐĂNG', '0100000144', 'Thuỷ sản', 'kt_bao'],
    ['TRUONG_SINH_2026', 'CÔNG TY CP DỊCH VỤ DU LỊCH TRƯỜNG SINH', '0100000155', 'Du lịch', 'kt_dung'],
    ['NGOC_LAN_2026', 'CÔNG TY TNHH MỸ PHẨM NGỌC LAN', '0100000166', 'Mỹ phẩm', 'kt_dung'],
    ['PHU_GIA_2026', 'CÔNG TY TNHH BAO BÌ PHÚ GIA', '0100000177', 'Bao bì', 'kt_dang'],
    ['THANH_CONG_2026', 'CÔNG TY CP VẬN TẢI THÀNH CÔNG', '0100000188', 'Vận tải', 'kt_dang'],
    ['AN_BINH_2026', 'CÔNG TY TNHH GIÁO DỤC AN BÌNH', '0100000199', 'Giáo dục', 'kt_ha'],
    ['HOA_SEN_2026', 'CÔNG TY TNHH NỘI THẤT HOA SEN', '0100000200', 'Nội thất', 'kt_ha'],
    ['DAI_PHAT_2026', 'CÔNG TY CP ĐIỆN LẠNH ĐẠI PHÁT', '0100000211', 'Điện lạnh', 'kt_khoa'],
    ['MINH_ANH_2026', 'CÔNG TY TNHH PHẦN MỀM MINH ANH', '0100000222', 'Phần mềm', 'kt_khoa']
  ];
  window.DEMO = {KT, CT};
})();

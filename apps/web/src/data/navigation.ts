/**
 * MENU CHÍNH – theo sơ đồ "Sitemap & Main Navigation" của bộ thiết kế website.
 * Mỗi nhóm có trang chính (href) và danh sách trang con (items) hiện khi rê chuột.
 * icon: tên biểu tượng trong components/Icon.astro.
 */
export type NavLink = { label: string; href: string; icon: string };
/** mega: true → menu xổ xuống dạng nhiều cột, các cột sản phẩm lấy từ data/products.ts; `items` là cột "Tính năng UNESCO AI" và danh sách trên điện thoại. */
export type NavGroup = { label: string; href: string; items?: NavLink[]; mega?: boolean; mobileLabel?: string };

export const mainNav: NavGroup[] = [
  {
    label: 'Mô hình AI Unesco', href: '/unesco-ai-auto/', items: [
      { label: 'Mô hình hệ thống AI', href: '/unesco-ai-auto/#/mo_hinh_ai', icon: 'layers' },
      { label: 'UNESCO Construction AI', href: '/unesco-ai-auto/#/mo_hinh_ai?nganh=xay-dung', icon: 'crane' },
      { label: 'UNESCO PROPERTY AI', href: '/unesco-ai-auto/#/mo_hinh_ai?nganh=unesco-property-ai', icon: 'building' },
      { label: 'Quản lý Nhà hàng – Khách sạn', href: '/unesco-ai-auto/#/mo_hinh_ai?nganh=unesco-hotel-restaurant-ai', icon: 'building' },
      { label: 'BOT TỔNG', href: '/unesco-ai-auto/', icon: 'sparkles' },
    ],
  },
  {
    label: 'Sản phẩm', href: '/san-pham/', mega: true, items: [
      { label: 'Tất cả sản phẩm', href: '/san-pham/', icon: 'layers' },
      { label: 'UNESCO Construction AI', href: '/san-pham/unesco-construction-ai/', icon: 'crane' },
      { label: 'UNESCO HĐĐT · Miễn phí', href: '/san-pham/unesco-hddt/', icon: 'download' },
      { label: 'Tính năng ưu việt', href: '/tinh-nang-uu-viet/', icon: 'star' },
      { label: 'AI Hóa đơn', href: '/ai-ke-toan/ai-hoa-don/', icon: 'receipt' },
      { label: 'AI Sổ phụ', href: '/ai-ke-toan/ai-so-phu-ngan-hang/', icon: 'bank' },
      { label: 'AI Giá thành', href: '/ai-ke-toan/ai-gia-thanh/', icon: 'calculator' },
      { label: 'Hồ sơ Thuế', href: '/ho-so-thue/', icon: 'folder-check' },
      { label: 'Tờ khai & BCTC', href: '/to-khai-bctc/', icon: 'file-xml' },
      { label: 'An toàn & kiểm soát AI', href: '/an-toan-kiem-soat-ai/', icon: 'shield-check' },
      { label: 'Tổng hợp tính năng AI', href: '/tinh-nang-ai/', icon: 'list-checks' },
      { label: 'Tính năng mới 2026', href: '/phan-tich-tinh-nang/', icon: 'sparkles' },
    ],
  },
  {
    label: 'Giải pháp', href: '/giai-phap/', items: [
      { label: 'Giải pháp theo ngành', href: '/giai-phap/', icon: 'lightbulb' },
      { label: 'Kế toán dịch vụ', href: '/giai-phap/ke-toan-dich-vu/', icon: 'users' },
      { label: 'Doanh nghiệp', href: '/giai-phap/doanh-nghiep/', icon: 'building' },
      { label: 'Bán lẻ', href: '/giai-phap/ban-le/', icon: 'store' },
      { label: 'Thương mại điện tử', href: '/giai-phap/thuong-mai-dien-tu/', icon: 'package' },
      { label: 'Sản xuất', href: '/giai-phap/san-xuat/', icon: 'factory' },
      { label: 'Xây dựng', href: '/giai-phap/xay-dung/', icon: 'crane' },
    ],
  },
  { label: 'Bảng giá', href: '/bang-gia/' },
  {
    label: 'Tài nguyên', href: '/huong-dan/', items: [
      { label: 'Trung tâm tải về', href: '/download/', icon: 'download' },
      { label: 'UNESCO HĐĐT · Tải miễn phí', href: '/san-pham/unesco-hddt/', icon: 'file-xml' },
      { label: 'Hướng dẫn / Kiến thức / Video', href: '/huong-dan/', icon: 'book-open' },
      { label: 'UNESCO XII · Hướng dẫn bằng ảnh thật', href: '/unesco-xii-ai/huong-dan/', icon: 'book-open' },
      { label: 'ERP UNESCO kết nối UNESCO XII', href: '/ket-noi-erp-unesco-xii/', icon: 'layers' },
      { label: 'UNESCO XII AI · Dịch vụ kế toán & khách hàng', href: '/unesco-xii-ai/dich-vu-ke-toan/', icon: 'book-open' },
      { label: 'Video hướng dẫn', href: '/video/', icon: 'play-circle' },
      { label: 'UNESCO Security · Video & tài liệu', href: '/san-pham/unesco-security/tai-lieu/', icon: 'shield-check' },
      { label: 'Kiến thức kế toán', href: '/kien-thuc/', icon: 'lightbulb' },
      { label: 'AI trong doanh nghiệp', href: '/kien-thuc/#ai-doanh-nghiep', icon: 'bot' },
      { label: 'Có gì mới', href: '/release-notes/', icon: 'history' },
      { label: 'Bản quyền & pháp lý', href: '/ban-quyen/', icon: 'award' },
    ],
  },
  {
    label: 'Liên hệ', href: '/lien-he/', items: [
      { label: 'Liên hệ & đăng ký demo', href: '/lien-he/', icon: 'phone' },
      { label: 'Hỗ trợ khách hàng', href: '/ho-tro/', icon: 'headset' },
      { label: 'Câu hỏi thường gặp', href: '/faq/', icon: 'info' },
      { label: 'Điều khoản & chính sách', href: '/legal/terms/', icon: 'scale' },
      { label: 'Về UNESCO', href: '/gioi-thieu/', icon: 'star' },
    ],
  },
];

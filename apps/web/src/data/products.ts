/**
 * DANH MỤC SẢN PHẨM VÀ BẢNG GIÁ – MỘT NGUỒN DUY NHẤT
 * ------------------------------------------------------------------
 * Menu "Sản phẩm", trang /san-pham/ và trang /bang-gia/ đều đọc từ tệp này.
 * ĐỔI GIÁ: sửa `price`, `priceNote` của sản phẩm bên dưới (và `offers` trong data/seo.ts cho Google).
 * THÊM SẢN PHẨM: thêm một mục vào `products`, chọn `family` có sẵn; có trang riêng thì điền `href`.
 * Giá theo bảng giá ngày 17/11/2026. MST = mã số thuế (mỗi công ty / bộ sổ một MST).
 */
import hotel from './hotel-release.json';
import { productScreens } from './product-screens';
import { hddtRelease } from './hddt';
export type FamilyId = 'ke-toan' | 'dich-vu-ke-toan' | 'ban-hang' | 'chuyen-nganh';

export const families: { id: FamilyId; label: string; color: string; dark: string; soft: string; icon: string }[] = [
  { id: 'ke-toan', label: 'Phần mềm kế toán', color: '#1E9B4B', dark: '#157A39', soft: '#E8F5EC', icon: 'calculator' },
  { id: 'dich-vu-ke-toan', label: 'Dịch vụ kế toán', color: '#C2410C', dark: '#9A3412', soft: '#FFEDD5', icon: 'users' },
  { id: 'ban-hang', label: 'Bán hàng & CSKH', color: '#1C62C6', dark: '#154D9F', soft: '#E8F0FB', icon: 'chat' },
  { id: 'chuyen-nganh', label: 'Quản lý chuyên ngành', color: '#6B4FBB', dark: '#4E3699', soft: '#EFEAFB', icon: 'shield-check' },
];

export type Product = {
  id: string;
  name: string;
  family: FamilyId;
  /** Nhãn nhỏ trên thẻ, ví dụ "Khuyên dùng", "Tặng kèm UNESCO XII AI", "Sắp ra mắt". */
  badge?: string;
  short: string;      // một dòng, dùng trong menu
  tagline: string;    // mô tả trên thẻ
  points: string[];
  price: string;      // giá hiển thị
  unit?: string;      // "/ MST"
  priceNote?: string;
  /** Ghi chú giá cho công ty, cá nhân làm dịch vụ kế toán. */
  serviceNote?: string;
  featured?: boolean;
  /** Trang giới thiệu riêng (để trống nếu chưa có trang). */
  href?: string;
  download?: string;
  demo?: string;
  comingSoon?: boolean;
  /** Có full thì bấm xem ảnh lớn; video vẫn có nút riêng. Các ảnh khác giữ hành vi video/demo/trang sản phẩm. */
  media?: { img: string; alt: string; video?: string; full?: string; width?: number; height?: number };
};

export const SERVICE_DISCOUNT = 'Trên 10 MST: giảm 30%';

export const products: Product[] = [
  {
    id: 'unesco-xii-ai', name: 'UNESCO XII AI', family: 'ke-toan', badge: 'Khuyên dùng', featured: true,
    short: 'Thế hệ kế toán tiếp theo, tặng kèm 5 sản phẩm',
    tagline: 'Thế hệ phần mềm kế toán tiếp theo của UNESCO, tặng kèm ERP_UNESCO, UNESCO_TAX_Online, UNESCO SalesCRM AI, UNESCO HĐĐT và UNESCO SALE.',
    points: ['Tặng kèm ERP_UNESCO', 'Tặng kèm UNESCO_TAX_Online', 'Tặng kèm UNESCO SalesCRM AI', 'Tặng kèm UNESCO HĐĐT', 'Tặng kèm UNESCO SALE'],
    price: '10.000.000 đ', unit: '/ MST', priceNote: 'Trả phí 1 lần · tặng kèm 5 sản phẩm sử dụng vĩnh viễn', serviceNote: SERVICE_DISCOUNT,
    media: { img: productScreens.xiiAi.thumb, full: productScreens.xiiAi.src, alt: productScreens.xiiAi.alt, width: productScreens.xiiAi.width, height: productScreens.xiiAi.height, video: '/videos/unesco-xii-ai-gioi-thieu.mp4' },
  },
  {
    id: 'unesco-ai', name: 'UNESCO XI + AI', family: 'ke-toan', badge: 'Có AI',
    short: 'Kế toán 9 phân hệ + màn hình AI',
    tagline: 'Kế toán 9 phân hệ cộng màn hình AI: tải hoá đơn, đọc sổ phụ, giá thành, kiểm tra trước khoá sổ.',
    points: ['AI đề xuất, kế toán duyệt', 'Hoá đơn, sổ phụ ngân hàng, giá thành có AI', 'Báo cáo theo Thông tư 133, 99'],
    price: '7.000.000 đ', unit: '/ MST', priceNote: 'Trả phí 1 lần · dùng thử 15 ngày', serviceNote: SERVICE_DISCOUNT,
    href: '/san-pham/unesco-xi-ai/',
    media: { img: productScreens.xiAi.thumb, full: productScreens.xiAi.src, alt: productScreens.xiAi.alt, width: productScreens.xiAi.width, height: productScreens.xiAi.height, video: '/videos/m01-tong-quan.mp4' },
  },
  {
    id: 'unesco-xi', name: 'UNESCO XI', family: 'ke-toan', badge: 'Nền tảng',
    short: 'Lõi kế toán đủ nghiệp vụ',
    tagline: 'Lõi kế toán đủ nghiệp vụ: chứng từ, kho, công nợ, giá thành, lương, sổ sách và báo cáo thuế.',
    points: ['9 phân hệ kế toán', 'Tải hoá đơn điện tử, xuất XML HTKK', 'Kích hoạt AI khi cần, nâng cấp 50%'],
    price: '4.500.000 đ', unit: '/ MST', priceNote: 'Trả phí 1 lần · không phí hàng năm', serviceNote: SERVICE_DISCOUNT,
    href: '/san-pham/unesco-xi/',
    media: { img: productScreens.xi.thumb, full: productScreens.xi.src, alt: productScreens.xi.alt, width: productScreens.xi.width, height: productScreens.xi.height },
  },
  {
    id: 'unesco-hddt', name: 'UNESCO HĐĐT', family: 'ke-toan', badge: 'Miễn phí',
    short: 'Tải XML/PDF về máy · bản Windows độc lập',
    tagline: 'Tải, lưu và tìm hóa đơn trong ứng dụng Windows riêng; tiếp tục phần thiếu và xuất XML cho UNESCO XII.',
    points: ['Đăng nhập và nhập CAPTCHA trong ứng dụng', 'Tìm không dấu, lọc tệp còn thiếu', 'Bản thử nghiệm; cần đối chiếu với dữ liệu thực tế'],
    price: hddtRelease.priceLabel, priceNote: `0 đ · bản thử nghiệm ${hddtRelease.version} · Windows 11 64-bit`,
    href: hddtRelease.pagePath, download: hddtRelease.downloadPath, demo: hddtRelease.pagePath+'demo/',
    media: { img: hddtRelease.imagePath, alt: 'Giao diện UNESCO HĐĐT với dữ liệu hóa đơn minh họa' },
  },
  {
    id: 'erp-unesco', name: 'ERP_UNESCO', family: 'dich-vu-ke-toan', badge: 'Tặng kèm UNESCO XII AI',
    short: 'Quản lý toàn diện công ty dịch vụ kế toán',
    tagline: 'Giải pháp toàn diện quản lý công ty dịch vụ kế toán: khách hàng, hợp đồng, công việc, nhân sự và doanh thu phí.',
    points: ['Hồ sơ khách hàng, hợp đồng dịch vụ, phí theo kỳ', 'Lịch hạn nộp tờ khai, giao việc cho từng kế toán', 'Xem tình trạng sổ của mọi khách trên một màn hình'],
    price: 'Tặng kèm UNESCO XII AI', priceNote: 'Dưới 10 khách hàng: miễn phí · trên 10 khách hàng: 1.000.000 đ cho mỗi 10 khách',
    href: '/san-pham/erp-unesco/',
    media: { img: '/huong-dan/huong-dan-su-dung-erp-unesco/dieu-hanh-ai.webp', alt: 'Màn hình Điều hành AI của ERP_UNESCO', video: '/videos/erp-unesco-huong-dan.mp4' },
  },
  {
    id: 'unesco-tax-online', name: 'UNESCO_TAX_Online', family: 'dich-vu-ke-toan', badge: 'Tặng kèm UNESCO XII AI',
    short: 'Công nợ – Hàng hoá – Hoá đơn điện tử cho khách hàng dịch vụ kế toán',
    tagline: 'Công nợ – Hàng hoá – Hoá đơn điện tử cho khách hàng dịch vụ kế toán: khách tự theo dõi, dữ liệu chuyển thẳng cho kế toán dịch vụ.',
    points: ['Công nợ khách hàng, nhà cung cấp', 'Nhập – xuất – tồn hàng hoá', 'Hoá đơn điện tử; kế toán dịch vụ nhận dữ liệu, không nhập lại'],
    price: 'Tặng kèm UNESCO XII AI', priceNote: '0 đ khi mua UNESCO XII AI',
  },
  {
    id: 'salescrm', name: 'UNESCO SalesCRM AI', family: 'ban-hang', badge: 'Tặng kèm UNESCO XII AI',
    short: 'Hộp thư đa kênh, báo giá, hợp đồng, VietQR',
    tagline: 'Từ tin nhắn đến hợp đồng và tiền về: hộp thư Zalo, Facebook, email; báo giá, hợp đồng, VietQR tự gạch nợ.',
    points: ['Hộp thư đa kênh có AI gợi ý', 'Pipeline, báo giá duyệt nhiều cấp', 'Ticket hỗ trợ có SLA'],
    price: 'Tặng kèm UNESCO XII AI', priceNote: '0 đ khi mua UNESCO XII AI',
    href: '/san-pham/salescrm/', demo: '/salescrm/demo/index.html',
    media: { img: '/screenshots/salescrm/tong-quan.webp', alt: 'Màn hình tổng quan UNESCO SalesCRM AI' },
  },
  {
    id: 'unesco-sale', name: 'UNESCO SALE', family: 'ban-hang', badge: 'Tặng kèm UNESCO XII AI',
    short: 'Bán tại quầy, tồn kho, công nợ, lợi nhuận',
    tagline: 'Bán hàng tại quầy, theo dõi tồn kho, công nợ và lợi nhuận mỗi ngày trên máy tính, máy tính bảng hay điện thoại.',
    points: ['POS: quét mã vạch, thu tiền, bản nháp', 'Tồn kho, thẻ kho theo kỳ', 'Bán một đơn: tồn kho, công nợ, báo cáo cùng cập nhật'],
    price: '3.000.000 đ', unit: '/ MST (khách hàng)', priceNote: 'Giá mua riêng · Tặng kèm khi mua UNESCO XII AI',
    href: '/san-pham/unesco-sale/',
    media: { img: '/screenshots/unesco-sale/ban-hang-pos.webp', alt: 'Giao diện bán hàng tại quầy UNESCO SALE', video: '/videos/unesco-sale-huong-dan.mp4' },
  },
  {
    id: 'unesco-san-xuat-ai', name: 'UNESCO SẢN XUẤT AI', family: 'chuyen-nganh', badge: 'Bản dùng thử 1.0',
    short: 'Đơn hàng, vật tư, sản xuất, QC và giá thành',
    tagline: 'Theo dõi quy trình 11 công đoạn từ yêu cầu khách hàng đến giao nhận và giá thành. Thử trọn một đơn sản xuất trên trình duyệt.',
    points: ['Đối chiếu định mức và vật tư trước khi sản xuất', 'Kiểm soát QC, xử lý lại và giao hàng từng phần', 'Nhật ký thao tác và báo cáo giá thành trên màn hình'],
    price: 'Liên hệ', priceNote: 'Dữ liệu mẫu lưu trên trình duyệt; trợ lý theo quy tắc.',
    href: '/san-pham/unesco-san-xuat-ai/', demo: '/san-pham/unesco-san-xuat-ai/demo/',
    media: { img: '/san-pham/unesco-san-xuat-ai/process-brown.svg', alt: 'Sơ đồ quy trình UNESCO SẢN XUẤT AI với 11 công đoạn' },
  },
  {
    id: 'unesco-security', name: 'UNESCO SECURITY', family: 'chuyen-nganh', badge: 'Demo và tài liệu',
    short: 'Quản lý công ty dịch vụ bảo vệ',
    tagline: 'Kết nối nhân sự, lịch trực, xác minh tại mục tiêu và đối soát công/lương. Xem quy trình với dữ liệu minh họa.',
    points: ['Bố trí ca và nhìn rõ suất còn thiếu', 'Xác nhận tại lần gửi; chỉ huy kiểm tra căn cứ', 'Video tiếng Việt, hướng dẫn PDF và bài giới thiệu'],
    price: 'Liên hệ', priceNote: 'Đánh giá cùng đội vận hành trước khi triển khai',
    href: '/san-pham/unesco-security/',
    media: { img: '/san-pham/unesco-security/assets/video-poster.jpg', alt: 'UNESCO Security: giới thiệu quản lý dịch vụ bảo vệ với dữ liệu minh họa', video: '/san-pham/unesco-security/media/unesco-gioi-thieu-60-giay.mp4' },
  },
  {
    id: 'unesco-property-ai', name: 'UNESCO PROPERTY AI', family: 'chuyen-nganh', badge: 'Đang phát triển',
    short: 'Quản lý căn hộ, nhà trọ và homestay',
    tagline: 'Theo dõi phòng trống, lịch nhận khách và công nợ tại nhiều cơ sở. Thử một ca vận hành với 23 phân hệ trên dữ liệu mẫu.',
    points: ['Kiểm tra trùng lịch và thời gian bàn giao phòng', 'Đối chiếu điện nước, tiền thuê và tiền cọc', 'Giao việc cho nhân viên và kiểm tra kết quả dọn phòng'],
    price: 'Liên hệ', priceNote: 'Bản demo dùng dữ liệu mẫu và trợ lý AI theo kịch bản.',
    href: '/san-pham/unesco-property-ai/', demo: '/san-pham/unesco-property-ai/demo/',
    media: { img: '/san-pham/unesco-property-ai/cover.svg', alt: 'UNESCO PROPERTY AI với ba cơ sở lưu trú minh họa', width: 1280, height: 720 },
  },
  {
    id: 'unesco-hotel-restaurant-ai', name: 'UNESCO HOTEL & RESTAURANT AI',
    family: 'chuyen-nganh', badge: 'Bản thử ' + hotel.version, short: 'Quản lý Nhà hàng – Khách sạn',
    tagline: hotel.summary, points: hotel.features,
    price: 'Liên hệ', priceNote: 'Dùng thử ngay trên trình duyệt với dữ liệu mẫu.',
    href: '/unesco-hotel-ai/', demo: '/unesco-hotel-ai/demo/',
    media: { img: '/unesco-hotel-ai/detail/1350-0.png', alt: 'Tổng quan vận hành nhà hàng và khách sạn', width: 1350, height: 960 },
  },
  {
    id: 'unesco-construction-ai', name: 'UNESCO Construction AI', family: 'chuyen-nganh', badge: 'Đang phát triển',
    short: 'Quản lý xây dựng và hoàn thiện nội, ngoại thất',
    tagline: 'Theo dõi tiến độ, hồ sơ, nghiệm thu và chi phí theo từng công trình. Dùng thử trên một máy Windows 64-bit.',
    points: ['Đối chiếu nhật ký với kế hoạch đã duyệt', 'Cảnh báo công nợ và dự báo lỗ gộp', 'Kiểm tra phiên bản tự động, phê duyệt nghiệp vụ theo vai trò'],
    price: 'Liên hệ', priceNote: 'Bản thử nghiệm sử dụng dữ liệu mẫu',
    href: '/san-pham/unesco-construction-ai/', demo: '/san-pham/unesco-construction-demo.html',
    media: { img: '/san-pham/unesco-construction-main.jpg', alt: 'UNESCO Construction AI với số liệu minh họa tại Nhà phố An Phú', width: 1440, height: 960 },
  },
];

export const familyOf = (id: FamilyId) => families.find((f) => f.id === id)!;
export const productsIn = (id: FamilyId) => products.filter((p) => p.family === id);

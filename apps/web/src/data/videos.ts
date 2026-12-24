/**
 * THƯ VIỆN VIDEO PHẦN MỀM KẾ TOÁN UNESCO AI
 * ------------------------------------------------------------------
 * Nguồn: F:\GIOI THIEU HUONG DAN UNESCO XI
 *   - QUẢNG CÁO\GIỚI THIỆU PHẦN MỀM KẾ TOÁN UNESCO AI.mp4
 *   - HƯỚNG DẪN\HUONG DAN AI\GIOI THIEU\HUONG_DAN_TUNG_MODULE\HUONG DAN CHUNG\M01…M08.mp4
 *   - QUẢNG CÁO\TỜ KHAI HAI QUAN.mp4, HƯỚNG DẪN\HUONG DAN AI\XUẤT MÃ QR.mp4
 * Đã nén lại 720p (H.264 + AAC) để phát ngay trên website: public/videos/<slug>.mp4, ảnh bìa <slug>.webp.
 *
 * THÊM / ĐỔI VIDEO:
 *   Cách 1 (đơn giản): chép tệp .mp4 (nên dưới 50 MB) vào apps/web/public/videos/ rồi thêm một dòng bên dưới.
 *   Cách 2 (YouTube): đăng video lên YouTube, dán mã video vào ô youtube: 'AbCdEf12345'.
 *           Khi có mã YouTube, website phát bằng YouTube thay cho tệp mp4.
 */
import erpVideos from './erp-videos.json';
import monthlyVideos from './xii-monthly-videos.json';
import hddtVideo from './hddt-video.json';

export type Video = {
  captions?: string;
  uploadDate?: string;
  durationSeconds?: number;
  kind?: string;
  articleSlugs?: string[];
  chapters?: { title: string; start: number; text: string }[];
  slug: string;
  title: string;
  topic: VideoTopic;
  duration: string;   // mm:ss
  desc: string;
  src: string;        // tệp mp4 trong public, để trống nếu chỉ dùng YouTube
  poster: string;     // ảnh bìa
  youtube: string;    // mã video YouTube (không bắt buộc)
};

export const videoTopics = ['Tổng quan', 'Hoá đơn & chứng từ', 'Hải quan', 'Ngân hàng & công nợ', 'Báo cáo & thuế', 'Giá thành', 'Trợ lý AI', 'Công cụ miễn phí', 'Bán hàng', 'Dịch vụ kế toán', 'Theo mô hình ngành'] as const;
export type VideoTopic = (typeof videoTopics)[number];

const v = (slug: string, topic: VideoTopic, title: string, duration: string, desc: string, youtube = ''): Video => ({
  slug, topic, title, duration, desc, youtube, src: `/videos/${slug}.mp4`, poster: `/videos/${slug}.webp`,
});

export const videos: Video[] = [
  { ...hddtVideo, slug: 'unesco-hddt-demo', topic: 'Công cụ miễn phí' },
  ...(monthlyVideos as Video[]),
  ...(erpVideos as Video[]),
  v('gioi-thieu-unesco-ai', 'Tổng quan', 'Giới thiệu phần mềm kế toán UNESCO AI', '9:10',
    'Toàn cảnh UNESCO AI: màn hình chính, màn hình AI 8 thẻ, tải hoá đơn, sổ phụ ngân hàng, báo cáo thuế và giá thành.'),
  v('m01-tong-quan', 'Tổng quan', 'Bài 01 · Tổng quan phần mềm và màn hình AI', '3:17',
    'Màn hình chính, 9 phân hệ, thanh menu, lối vào màn hình AI và quy trình xử lý tự động mỗi tháng.'),
  v('m02-tai-hoa-don', 'Hoá đơn & chứng từ', 'Bài 02 · Tải hoá đơn điện tử từ Cơ quan Thuế', '5:03',
    'Đăng nhập, đồng bộ hoá đơn mua vào – bán ra, tải XML/PDF, gộp hoá đơn bán lẻ và Bảng kê định khoản AI.'),
  v('m03-danh-sach-hoa-don', 'Hoá đơn & chứng từ', 'Bài 03 · Danh sách hoá đơn', '3:36',
    'Soi từng hoá đơn: trạng thái, dòng hàng, tài khoản, điểm tin cậy; lập, huỷ, bỏ qua và sửa hàng loạt.'),
  v('m04-tu-dong-xu-ly', 'Hoá đơn & chứng từ', 'Bài 04 · Tự động xử lý: tạo mã và lập chứng từ', '3:20',
    'Đọc bốn ô kiểm soát, tạo mã vật tư – đối tác còn thiếu, xác nhận và xem trước chứng từ hàng loạt.'),
  v('to-khai-hai-quan', 'Hải quan', 'Tờ khai hải quan nhập khẩu (video ngắn)', '1:28',
    'Thẻ Tờ khai HQ: đọc tờ khai từ Excel, ghép mã hàng, nhà cung cấp, chi phí nhập hàng và lập chứng từ giá vốn hàng nhập khẩu.'),
  v('m05-so-phu-ngan-hang', 'Ngân hàng & công nợ', 'Bài 05 · Sổ phụ ngân hàng', '5:33',
    'Nhập sao kê, AI xếp nhóm – tìm đối tác – tài khoản đối ứng, lập phiếu báo có, báo nợ; công nợ kèm mã QR.'),
  v('cong-no-ma-qr', 'Ngân hàng & công nợ', 'Thông báo công nợ kèm mã VietQR (video ngắn)', '0:58',
    'Lập thông báo công nợ cho từng khách hàng, mỗi thông báo có mã VietQR đúng số tiền, đúng nội dung.'),
  v('m06-bao-cao-nhat-ky', 'Báo cáo & thuế', 'Bài 06 · Báo cáo & nhật ký', '3:59',
    'Xuất 01/GTGT sang HTKK, báo cáo tài chính, quyết toán TNDN, biểu mẫu theo Thông tư 133 và kiểm tra trước khoá sổ.'),
  v('m07-gia-thanh', 'Giá thành', 'Bài 07 · Giá thành có AI', '5:56',
    'Định mức NVL, định mức tự động bằng AI, kết chuyển thành phẩm với Cân đối AI, giá thành theo đối tượng.'),
  v('m08-tro-ly-ai', 'Trợ lý AI', 'Bài 08 · Trợ lý AI ngay trên màn hình', '2:43',
    'Việc nên làm tiếp, giải thích từng nút khi rê chuột và hỏi đáp bằng tiếng Việt.'),
  { slug: 'gia-thanh-theo-dien', captions: '/video/gia-thanh-theo-dien.vtt', topic: 'Giá thành', title: 'Giá thành theo điện: nhập và xử lý từng bước', duration: '8:45',
    desc: 'Có lời đọc và phụ đề: hồ sơ định mức, đối chiếu ngành nhựa, AI cân đối cả tháng, xử lý điện chênh lệch và kiểm tra kết quả.',
    youtube: '', src: '/video/gia-thanh-theo-dien.mp4', poster: '/huong-dan/gia-thanh-theo-dien/gtd-01-trinh-tu.webp' },
  { slug: 'cshhl-huong-dan', topic: 'Công cụ miễn phí', title: 'Công cụ Chủ sở hữu hưởng lợi: tra cứu và lập hồ sơ bổ sung', duration: '1:26',
    desc: 'Tra cứu doanh nghiệp chưa kê khai theo Công văn 3164/DNTN-GS, kiểm tra hàng loạt, lập Mẫu số 10, Mẫu số 12. Dùng trực tuyến tại /cshhl/ hoặc tải về tại /tai-ve/.',
    youtube: '', src: '/video/cshhl-huong-dan.mp4', poster: '/video/cshhl-poster.jpg' },
  v('unesco-sale-huong-dan', 'Bán hàng', 'Hướng dẫn sử dụng UNESCO Sale – phần mềm quản lý bán hàng', '1:39',
    '10 bước: Tổng quan, hàng hóa & kho, nhập dữ liệu, bán hàng tại quầy, chứng từ, công nợ, thẻ kho, sổ sách và dùng trên điện thoại. Phụ đề in trên hình.'),
  v('unesco-xii-ai-gioi-thieu', 'Tổng quan', 'Giới thiệu phần mềm kế toán UNESCO XII AI', '2:20',
    'Quay trực tiếp trên phần mềm: màn hình Tổng quan, màn hình chính Sổ sách báo cáo với AI Assistant, AI tự động điều phối kế toán, giá thành có AI, tờ khai hải quan, sổ phụ và nhật ký. Dữ liệu là bộ sổ của chính UNESCO.'),
  v('erp-unesco-huong-dan', 'Dịch vụ kế toán', 'Giới thiệu giao diện ERP UNESCO – quản lý công ty dịch vụ kế toán', '1:15',
    'Giới thiệu 9 màn hình bằng giao diện mô phỏng và dữ liệu mẫu. Video không có lời đọc, chú thích in trên hình; phần AI trong giao diện này chưa kết nối mô hình AI hoặc dữ liệu ERP thật.'),
  // Phim BOT TỔNG theo từng mô hình ngành: quay trên UNESCO XII, công ty và số liệu trình diễn, phụ đề in trên hình.
  v('bot-tong-san-xuat', 'Theo mô hình ngành', 'BOT TỔNG cho doanh nghiệp sản xuất', '15:42',
    'Điều hành mỗi ngày, theo một đơn hàng qua từng công đoạn, kiểm soát người và việc, kiểm soát sổ rồi nối sang kế toán. Quay trên UNESCO XII với công ty và số liệu trình diễn; có lời đọc, phụ đề in trên hình.'),
  v('bot-tong-xay-dung', 'Theo mô hình ngành', 'BOT TỔNG cho doanh nghiệp xây dựng', '8:29',
    'Sơ đồ quy trình xây dựng, đọc số liệu từng công trình, kiểm soát sổ và nối sang kế toán. Quay trên UNESCO XII với công ty và số liệu trình diễn; có lời đọc, phụ đề in trên hình.'),
  v('bot-tong-thuong-mai', 'Theo mô hình ngành', 'BOT TỔNG cho thương mại, cung ứng và bán lẻ', '8:39',
    'Sơ đồ quy trình cung ứng và bán lẻ, số liệu từng khâu mua – kho – bán, kiểm soát sổ và nối sang kế toán. Quay trên UNESCO XII với công ty và số liệu trình diễn; có lời đọc, phụ đề in trên hình.'),
  v('bot-tong-khach-san-nha-hang', 'Theo mô hình ngành', 'BOT TỔNG cho khách sạn và nhà hàng', '7:01',
    'Sơ đồ quy trình khách sạn – nhà hàng, số liệu từng bộ phận, kiểm soát sổ và nối sang kế toán. Quay trên UNESCO XII với công ty và số liệu trình diễn; có lời đọc, phụ đề in trên hình.'),
  v('bot-tong-dich-vu-ke-toan', 'Theo mô hình ngành', 'BOT TỔNG cho công ty dịch vụ kế toán', '3:30',
    'Giao việc cho đội AI, tải và hạch toán hoá đơn, kế toán duyệt sổ phụ, khấu hao, lương, giá xuất kho, kết chuyển, báo cáo và tờ khai. Quay trên phần mềm với công ty và số liệu trình diễn; có lời đọc, phụ đề in trên hình.'),
  v('unesco-property-ai-huong-dan', 'Theo mô hình ngành', 'UNESCO PROPERTY AI: một ca trực căn hộ, nhà trọ và homestay', '3:29',
    'Đi hết một ca trực: phòng trống, giao phòng homestay đúng giờ, thu nợ nhà trọ, chuyển phòng căn hộ, điện nước và bàn giao ca. Quay trên bản thử 2.3.0 với dữ liệu minh họa. Có lời đọc, phụ đề in trên hình.'),
];

export const videoBySlug = (slug: string) => videos.find((x) => x.slug === slug);

/** Mã neo (#) không dấu cho từng nhóm, ví dụ 'Hoá đơn & chứng từ' → 'hoa-don-chung-tu'. */
export const topicSlug = (t: string) =>
  t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

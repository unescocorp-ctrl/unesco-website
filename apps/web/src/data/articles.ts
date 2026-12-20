/**
 * BÀI VIẾT TRONG TRUNG TÂM KIẾN THỨC
 * ------------------------------------------------------------------
 * Mỗi bài là một mục trong mảng `articles`. Trang hiển thị: /kien-thuc/<slug>/
 * (xem pages/kien-thuc/<slug>/index.astro và components/ArticleView.astro).
 *
 * THÊM BÀI MỚI: thêm dữ liệu vào `articles` hoặc erp-articles.json.
 * pages/kien-thuc/[slug].astro và sitemap tự sinh URL; chạy kiểm tra trước khi xuất bản.
 *
 * Các loại khối nội dung (blocks):
 *   h2        tiêu đề mục
 *   lead      câu nổi bật đầu bài (in đậm)
 *   p         đoạn văn
 *   ol        danh sách đánh số
 *   table     bảng: head = tiêu đề cột, rows = các dòng
 *   formula   công thức (một dòng)
 *   contact   đoạn liên hệ, lấy từ data/contact.ts để luôn đúng số điện thoại hiện hành
 *   calc      công cụ tính thử; x = 'dien' (components/ElectricityCalc.astro)
 *   h3        tiêu đề mục con
 *   img       hình: src = tên tệp trong public/huong-dan/<slug>/ (không đuôi .webp), w, h, cap = chú thích
 *   note      khung lưu ý
 *   download  nút tải tệp: href, x = chữ trên nút
 *   video     video tự lưu trên web (public/video/): src .mp4, vtt phụ đề, poster ảnh bìa, cap chú thích
 */
import aiBusinessArticles from './ai-business-articles.json';
import erpArticles from './erp-articles.json';
import customerArticles from './xii-customer-articles.json';
import monthlyArticles from './xii-monthly-articles.json';
import visualArticles from './xii-visual-articles.json';

export type Block =
  | { t: 'link'; href: string; x: string }
  | { t: 'h2'; x: string; id?: string }
  | { t: 'lead'; x: string }
  | { t: 'p'; x: string }
  | { t: 'ol'; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'formula'; x: string }
  | { t: 'contact'; x: string }
  | { t: 'calc'; x: 'dien' }
  | { t: 'h3'; x: string }
  | { t: 'img'; src: string; w: number; h: number; cap: string }
  | { t: 'screen'; src: string; thumb: string; w: number; h: number; cap: string }
  | { t: 'note'; x: string }
  | { t: 'download'; href: string; x: string }
  | { t: 'video'; src: string; vtt: string; poster: string; cap: string };

export type Article = {
  slug: string;
  title: string;
  /** Ngày cập nhật, dạng YYYY-MM-DD. */
  date: string;
  updated?: string;
  description: string;
  topic: string;
  blocks: Block[];
  relatedVideo?: string;
  visualGuide?: boolean;
};

export const articleDate = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;

export const articles: Article[] = [
  ...(aiBusinessArticles as Article[]),
  {
    slug: 'unesco-xii-ai-tu-dong-hoa-quy-trinh-ke-toan',
    title: 'Phần mềm kế toán UNESCO XII AI tự động hóa quy trình từ hóa đơn đến báo cáo',
    date: '2026-12-20',
    topic: 'Kế toán doanh nghiệp',
    description: 'Theo dõi hai hóa đơn cùng số tiền qua các phân hệ của UNESCO XII AI để hiểu cách đối chiếu sao kê, xác định công nợ và kiểm tra trước khi khóa sổ.',
    visualGuide: true,
    blocks: [
      { t: 'lead', x: 'Xưởng nội thất nhận hai hóa đơn mua gỗ, mỗi hóa đơn 12 triệu đồng. Sao kê chỉ có một khoản chuyển đi 12 triệu đồng. Giám đốc hỏi “Mình đã trả tiền lô nào?”' },
      { t: 'p', x: 'Kế toán có thể tính ngay số tiền còn nợ nếu đầu kỳ không có dư và trong tháng chỉ có ba giao dịch trên. Nhưng muốn biết hóa đơn nào đã thanh toán, người làm sổ phải tìm được căn cứ cho lần chuyển tiền ấy.' },
      { t: 'p', x: 'Trong UNESCO XII, trợ lý AI hỗ trợ đọc chứng từ, gợi ý mã hàng, đối tác và cách hạch toán. Giao diện 18 phân hệ đặt các bước liên quan gần nhau để kế toán có thể lần từ một khoản phải trả về hóa đơn mua và giao dịch ngân hàng.' },
      { t: 'h2', id: 'hoa-don', x: 'Hai hóa đơn giống số tiền có bị trùng?' },
      { t: 'p', x: 'Trong ví dụ này, nhà cung cấp giao gỗ hai lần. Kế toán nhập hóa đơn từ XML, ZIP hoặc bảng kê Excel theo định dạng hỗ trợ. Nếu lấy hóa đơn từ cổng thuế, người dùng thực hiện bước đăng nhập và xác nhận cần thiết.' },
      { t: 'p', x: 'AI đối chiếu tên nhà cung cấp, mã số thuế và tên hàng với dữ liệu đã có. Một tên gỗ viết tắt có thể khớp với mã vật tư đã dùng tháng trước. Kế toán soát quy cách, đơn vị tính và phiếu giao hàng trước khi chấp nhận gợi ý.' },
      { t: 'screen', src: '/huong-dan/unesco-xii-ai-tu-dong-hoa-quy-trinh-ke-toan/mua-hang.png', thumb: '/huong-dan/unesco-xii-ai-tu-dong-hoa-quy-trinh-ke-toan/mua-hang.png', w: 1150, h: 140, cap: 'Giao diện Mua hàng trong bản tích hợp UNESCO XII. Kế toán có thể mở hóa đơn mua vào, phiếu nhập kho và công nợ phải trả từ cùng một dải quy trình.' },
      { t: 'p', x: 'Kế toán so sánh ký hiệu, số hóa đơn, ngày giao và tình trạng hủy hoặc thay thế. Hai phiếu giao hàng riêng giúp xác nhận đây là hai lần mua. Sau khi ghi nhận, xưởng có hai khoản phải trả với tổng giá trị 24 triệu đồng.' },
      { t: 'h2', id: 'doi-chieu', x: 'Tìm đúng khoản thanh toán trên sổ phụ' },
      { t: 'p', x: 'Khi đọc sao kê, UNESCO XII có thể gợi ý đối tác và tài khoản đối ứng dựa trên nội dung chuyển tiền cùng các giao dịch đã gắn chứng từ. Nếu phần diễn giải chỉ ghi “thanh toán tiền gỗ”, cả hai hóa đơn đều có thể khớp. Kế toán mở ủy nhiệm chi và thấy số tham chiếu của hóa đơn A.' },
      { t: 'table', head: ['Chứng từ minh họa', 'Phải trả', 'Đã trả', 'Còn nợ'], rows: [
        ['Hóa đơn A', '12 triệu đồng', '12 triệu đồng', '0 đồng'],
        ['Hóa đơn B', '12 triệu đồng', '0 đồng', '12 triệu đồng']
      ] },
      { t: 'note', x: 'Một dòng mang cờ “Cần xác nhận” có thể đã có chứng từ. Hãy kiểm tra trạng thái hạch toán trước khi lập phiếu mới để tránh ghi cùng khoản chi hai lần.' },
      { t: 'link', href: '/kien-thuc/sao-ke-ngan-hang-unesco-xii-ai/', x: 'Xem hướng dẫn đối chiếu sao kê ngân hàng trong UNESCO XII' },
      { t: 'h2', id: 'ca-ky', x: 'Khi nào nên dùng AI_AUTO để rà cả kỳ?' },
      { t: 'p', x: 'Nếu chỉ vừa nhận thêm sao kê, kế toán có thể mở mục “Các bước AI” và chọn sổ phụ trong danh sách 12 việc của tháng. Khi cần kiểm tra nhiều nghiệp vụ trước khi chốt sổ, AI_AUTO sắp xếp công việc thành chín bước xử lý theo kỳ.' },
      { t: 'screen', src: '/huong-dan/unesco-xii-ai-tu-dong-hoa-quy-trinh-ke-toan/dieu-phoi-ca-ky.png', thumb: '/huong-dan/unesco-xii-ai-tu-dong-hoa-quy-trinh-ke-toan/dieu-phoi-ca-ky.png', w: 1346, h: 353, cap: 'Màn hình AI_AUTO cho phép chọn kỳ, rà soát số liệu và kiểm tra các điều kiện trước khi xử lý tự động.' },
      { t: 'ol', items: [
        'Chọn “Việc cũ” nếu đã nhập chứng từ và muốn rà phần còn thiếu. Chọn “Việc mới” khi bắt đầu một kỳ mới.',
        'Chọn khoảng tháng, kiểm tra cách tính giá xuất kho và các tùy chọn ghi sổ. Bấm “Rà soát số liệu” để xem kế hoạch.',
        'Sau khi kiểm tra, chọn “Thực hiện tự động”. Bổ sung tệp còn thiếu, xử lý các dòng cần xác nhận rồi rà lại kết quả.'
      ] },
      { t: 'screen', src: '/huong-dan/unesco-xii-ai-tu-dong-hoa-quy-trinh-ke-toan/so-do-ke-toan.png', thumb: '/huong-dan/unesco-xii-ai-tu-dong-hoa-quy-trinh-ke-toan/so-do-ke-toan.png', w: 2040, h: 1200, cap: 'Sơ đồ chín bước AI_AUTO, chia thành năm nhóm công việc kèm câu hỏi kế toán cần kiểm tra.' },
      { t: 'p', x: 'Với xưởng nội thất, gỗ đã mua có thể vẫn còn trong kho. Muốn tính giá thành một lô bàn, kế toán phải kiểm tra lượng gỗ thực xuất, bảng công, khấu hao máy, sản lượng hoàn thành và phần còn dở dang. Nếu thiếu bảng lương, người phụ trách bổ sung tệp đúng tháng trước khi tính lại các khoản liên quan.' },
      { t: 'h2', id: 'bao-cao', x: 'Trả lời giám đốc bằng chứng từ nào?' },
      { t: 'p', x: 'Kế toán gửi sổ chi tiết phải trả kèm tham chiếu ủy nhiệm chi. Hóa đơn A đã thanh toán đủ, hóa đơn B còn nợ 12 triệu đồng. Khi nhà cung cấp gửi bảng đối chiếu, hai bên có thể kiểm tra theo số hóa đơn.' },
      { t: 'screen', src: '/huong-dan/unesco-xii-ai-tu-dong-hoa-quy-trinh-ke-toan/tong-hop.png', thumb: '/huong-dan/unesco-xii-ai-tu-dong-hoa-quy-trinh-ke-toan/tong-hop.png', w: 1150, h: 140, cap: 'Phân hệ Tổng hợp có lối mở Nhật ký chung, Sổ cái và Bảng cân đối phát sinh để đối chiếu cuối kỳ.' },
      { t: 'p', x: 'Trước khi khóa sổ, kế toán trưởng rà chênh lệch Nợ và Có, tồn kho âm, công nợ thiếu đối tượng và các bút toán kết chuyển. Khi đã kiểm tra đủ, người có quyền chọn “Duyệt xuất báo cáo & sổ”. Việc ký số và nộp hồ sơ do người được ủy quyền thực hiện theo quy trình của doanh nghiệp.' },
      { t: 'p', x: 'Khi xem demo, hãy thử đưa vào hai hóa đơn cùng số tiền và một dòng sao kê. Yêu cầu người trình bày mở từ số dư công nợ về đúng chứng từ thanh toán để xem cách kế toán kiểm chứng gợi ý của AI.' },
      { t: 'link', href: '/kien-thuc/unesco-xii-ai-bot-tong-erp-dich-vu-ke-toan/', x: 'Đọc tiếp cách công ty dịch vụ kế toán điều phối nhiều bộ sổ với BOT TỔNG và ERP' }
    ]
  },
  {
    slug: 'unesco-xii-ai-bot-tong-erp-dich-vu-ke-toan',
    title: 'UNESCO XII AI kết hợp BOT TỔNG và ERP để điều hành công ty dịch vụ kế toán',
    date: '2026-12-20',
    topic: 'Điều hành dịch vụ kế toán',
    description: 'Từ lúc khách hàng gửi thiếu sao kê đến khi duyệt báo cáo, xem cách ERP giao việc, BOT TỔNG điều phối và kế toán xử lý từng bộ sổ trên UNESCO XII.',
    visualGuide: true,
    blocks: [
      { t: 'lead', x: 'Chín giờ sáng, hai khách hàng cùng cần báo cáo trước buổi chiều. Xưởng nội thất còn thiếu sao kê. Một công ty thương mại đã đủ hồ sơ, chỉ chờ người soát xét. Trưởng nhóm nên giao việc gì trước?' },
      { t: 'p', x: 'Nếu cả hai bộ sổ cùng được đánh dấu “chưa xong”, trưởng nhóm khó biết nên nhắc khách gửi tài liệu hay bố trí thêm người kiểm tra. Khi phối hợp UNESCO XII AI, BOT TỔNG và ERP, nhóm có thể theo dõi nguyên nhân, người phụ trách và hạn bàn giao của từng bộ sổ.' },
      { t: 'h2', id: 'van-phong', x: 'Từ văn phòng AI đến từng bộ sổ' },
      { t: 'screen', src: '/huong-dan/unesco-xii-ai-bot-tong-erp-dich-vu-ke-toan/van-phong-ai.png', thumb: '/huong-dan/unesco-xii-ai-bot-tong-erp-dich-vu-ke-toan/van-phong-ai.png', w: 2070, h: 1257, cap: 'Màn hình Văn phòng AI của BOT TỔNG ở chế độ demo. Tên người, số liệu và hạn trên ảnh đều là dữ liệu mô phỏng.' },
      { t: 'p', x: 'Trong Văn phòng AI, người quản lý chọn bàn của một kế toán để xem các công ty và công việc liên quan. Trở lại tình huống đầu ngày, trưởng nhóm có thể chuyển ngay bộ sổ công ty thương mại cho người soát xét, đồng thời giao một người liên hệ xưởng nội thất.' },
      { t: 'table', head: ['Công cụ', 'Công việc trong ví dụ', 'Người chịu trách nhiệm'], rows: [
        ['ERP Ánh Mai', 'Ghép khách hàng với bộ sổ, giao kỳ làm việc và đặt hạn.', 'Trưởng nhóm phân công và theo dõi.'],
        ['BOT TỔNG', 'Kiểm tra điều kiện chạy, báo phần còn thiếu và hỗ trợ kiểm tra lại.', 'Người điều hành xem lý do và quyết định cách xử lý.'],
        ['UNESCO XII AI', 'Đọc chứng từ, đối chiếu ngân hàng, kiểm tra số dư và lập báo cáo.', 'Kế toán phụ trách xác minh nghiệp vụ.']
      ] },
      { t: 'h2', id: 'thieu-sao-ke', x: 'Khách thiếu sao kê, kế toán vẫn làm được gì?' },
      { t: 'p', x: 'Trên ERP, trưởng nhóm ghi rõ kỳ, tài khoản ngân hàng cần bổ sung, người liên hệ và thời điểm cần phản hồi. Việc được chuyển sang “Chờ hồ sơ”. Hạn nội bộ và hạn giao khách vẫn cần được theo dõi riêng.' },
      { t: 'screen', src: '/huong-dan/unesco-xii-ai-bot-tong-erp-dich-vu-ke-toan/dieu-hanh-erp.png', thumb: '/huong-dan/unesco-xii-ai-bot-tong-erp-dich-vu-ke-toan/dieu-hanh-erp.png', w: 1075, h: 308, cap: 'Trích bảng công việc ERP Ánh Mai với dữ liệu mẫu. Cột Nhóm phân biệt việc thiếu dữ liệu với việc chờ quyết định.' },
      { t: 'p', x: 'Trong lúc chờ, kế toán có thể soát hóa đơn chưa hạch toán, kiểm tra mã vật tư và tìm phiếu nhập cho các mặt hàng đang âm kho. Riêng khoản chi mua gỗ 12 triệu đồng, kế toán đề nghị khách gửi thêm ủy nhiệm chi vì có hai hóa đơn cùng giá trị.' },
      { t: 'note', x: '“Anh chị vui lòng gửi sao kê tháng 11 và ủy nhiệm chi khoản 12 triệu đồng mua gỗ trước 11 giờ hôm nay để bên em xác định hóa đơn đã thanh toán.”' },
      { t: 'h2', id: 'chay-lai', x: 'Khi đã nhận tệp, BOT TỔNG chạy lại phần nào?' },
      { t: 'p', x: 'Kế toán kiểm tra đúng tài khoản, đúng kỳ và đủ các trang sao kê. Trong mục “Theo dõi tiến độ”, thao tác “Đã làm xong” đưa bước cần kiểm tra lại vào lịch xử lý nếu bộ sổ thuộc phạm vi đã cho phép. Với sổ ngoài phạm vi này, người có quyền chủ động cho chạy lại.' },
      { t: 'screen', src: '/huong-dan/unesco-xii-ai-bot-tong-erp-dich-vu-ke-toan/so-do-dieu-hanh.png', thumb: '/huong-dan/unesco-xii-ai-bot-tong-erp-dich-vu-ke-toan/so-do-dieu-hanh.png', w: 2040, h: 1200, cap: 'Quy trình xử lý sổ thiếu sao kê. ERP ghi nhận việc cần bổ sung, BOT TỔNG kiểm tra lại và người duyệt xem kết quả trên ERP.' },
      { t: 'p', x: 'Nếu khách yêu cầu làm gấp, người điều hành có thể dùng mục “Làm gấp” và nhập tên doanh nghiệp cùng kỳ cần xử lý. Trước khi chạy, người điều hành xem lại bộ sổ mà BOT nhận diện và kiểm tra trạm có đang bận hay không. Nếu công việc dừng, nhóm xem nguyên nhân để xử lý tiếp.' },
      { t: 'h2', id: 'ban-giao', x: 'Ai quyết định báo cáo đủ điều kiện bàn giao?' },
      { t: 'p', x: 'Khi sao kê đã khớp, người soát xét vẫn cần kiểm tra các khoản còn vướng. Chẳng hạn, nếu vật tư còn âm kho thì việc đối chiếu ngân hàng thành công mới giải quyết được một phần hồ sơ của xưởng.' },
      { t: 'ol', items: [
        'Kế toán phụ trách đối chiếu hóa đơn với chứng từ, sổ tiền gửi với sao kê và số dư chi tiết với sổ cái.',
        'Người soát xét xem kết quả hậu kiểm của BOT, mở tài liệu liên quan và ghi kết luận cho từng khoản chênh lệch.',
        'Người duyệt trên ERP xác nhận kết quả hoặc trả lại kèm lý do, người xử lý và hạn kiểm tra lại.'
      ] },
      { t: 'p', x: 'Cuối ngày, trưởng nhóm có thể trả lời cụ thể cho từng khách. Công ty thương mại đã nhận báo cáo sau khi được duyệt. Xưởng nội thất đã xác định được hóa đơn còn nợ, còn phiếu nhập kho cần bổ sung trước khi chốt giá thành.' },
      { t: 'note', x: 'Tình huống và số liệu trên ảnh dùng để minh họa. Mức tự động hóa phụ thuộc phiên bản, quyền trên từng sổ, liên kết với ERP và cấu hình trạm xử lý. Người có thẩm quyền vẫn quyết định việc duyệt, ký và bàn giao.' },
      { t: 'link', href: '/unesco-xii-ai/dich-vu-ke-toan/', x: 'Xem bộ hướng dẫn phối hợp giữa công ty dịch vụ kế toán và khách hàng' },
      { t: 'link', href: '/kien-thuc/unesco-xii-ai-tu-dong-hoa-quy-trinh-ke-toan/', x: 'Xem cách UNESCO XII AI đối chiếu hai hóa đơn cùng giá trị' }
    ]
  },
  ...(visualArticles as Article[]),
  ...(monthlyArticles as Article[]),
  ...(customerArticles as Article[]),
  ...(erpArticles as Article[]),
  {
    slug: 'huong-dan-su-dung-erp-unesco',
    updated: '2026-11-18',
    title: 'Hướng dẫn sử dụng ERP_UNESCO: quản lý toàn diện công ty dịch vụ kế toán',
    date: '2026-11-17',
    topic: 'Dịch vụ kế toán',
    description: 'Giới thiệu và hướng dẫn từng bước ERP_UNESCO cho công ty dịch vụ kế toán: Điều hành AI, hồ sơ khách hàng 360°, hợp đồng dịch vụ, công việc & kiểm soát chất lượng, công nợ – thu phí, KPI – hoa hồng, kiểm tra lương và báo cáo đối chiếu. Có video 9 bước.',
    blocks: [
      { t: 'lead', x: 'Công ty dịch vụ kế toán mỗi tháng phải nhận chứng từ của nhiều khách, làm sổ và kê khai đúng hạn, phát hành phí, thu tiền, nhắc nợ và tính lương theo số khách phụ trách. ERP_UNESCO nối các việc đó thành một luồng: khách hàng → hợp đồng → công việc → phí → thu tiền → phân bổ, kèm trợ lý AI chỉ ra việc cần làm tiếp.' },
      { t: 'video', src: '/videos/erp-unesco-huong-dan.mp4', vtt: '', poster: '/videos/erp-unesco-huong-dan.webp', cap: 'Video giới thiệu 9 màn hình (1 phút 15 giây), không có lời đọc, chú thích in trên hình. Đây là giao diện mô phỏng với dữ liệu mẫu; phần AI chưa kết nối mô hình hoặc dữ liệu ERP thật.' },
      { t: 'h2', x: '1. Điều hành AI: việc cần làm hôm nay' },
      { t: 'p', x: 'Màn hình đầu tiên cho thấy số đề xuất đang chờ, quy trình liên thông của khách hàng đang theo dõi (khách hàng, hợp đồng, công việc, phí – phải thu, thu tiền, phân bổ) và danh sách việc cần xử lý. Chọn khách hàng và kỳ làm việc ở thanh phía trên; mọi màn hình sau giữ nguyên ngữ cảnh này.' },
      { t: 'img', src: 'dieu-hanh-ai', w: 1600, h: 1000, cap: 'Hình 1. Điều hành AI: đề xuất chờ xem, quy trình liên thông và việc cần xử lý.' },
      { t: 'h2', x: '2. Xem gợi ý của AI trước khi xác nhận' },
      { t: 'ol', items: [
        'Ở danh sách Việc cần bạn xử lý, bấm Xem gợi ý trên dòng cần làm.',
        'Đọc phần Căn cứ từ dữ liệu đang xem và Bản xem trước đề xuất.',
        'Bấm Mở nguồn để đến đúng màn hình liên quan nếu cần kiểm tra thêm.',
        'Tích ô đã xem căn cứ rồi mới bấm Xác nhận. Trong giao diện mô phỏng này, AI chỉ minh họa đề xuất và không ghi dữ liệu ERP thật. Khả năng tự ghi của UNESCO XII phụ thuộc cấu hình và bước xử lý khi triển khai.',
      ] },
      { t: 'h2', x: '3. Hồ sơ khách hàng 360°' },
      { t: 'p', x: 'Mỗi khách hàng có một hồ sơ duy nhất: thông tin pháp lý (mã số thuế được che bớt), người phụ trách, hồ sơ cần bổ sung, tài liệu đã nhận, hợp đồng, công việc và công nợ. Nhân viên mới nhận khách không phải hỏi lại người cũ.' },
      { t: 'img', src: 'khach-hang-360', w: 1600, h: 1000, cap: 'Hình 2. Hồ sơ khách hàng 360°: yêu cầu bổ sung, tài liệu và đi tiếp trong quy trình.' },
      { t: 'h2', x: '4. Hợp đồng dịch vụ' },
      { t: 'p', x: 'Hợp đồng cho biết phí đã phát hành, số công việc liên quan và số còn phải thu. Hai nhánh được tách rõ: nhánh thực hiện dịch vụ (hợp đồng → công việc hoàn thành → phát phí) và nhánh thu tiền (thu tiền → phiếu thu → phân bổ vào khoản phải thu).' },
      { t: 'img', src: 'hop-dong', w: 1600, h: 1000, cap: 'Hình 3. Hợp đồng dịch vụ: phí, công việc và luồng thu tiền.' },
      { t: 'h2', x: '5. Công việc và kiểm soát chất lượng' },
      { t: 'p', x: 'Danh sách công việc trong kỳ có người phụ trách, trạng thái, hạn nội bộ và tình trạng phí. Trước khi sinh việc tháng mới, phần mềm cho xem trước việc nào đã có, việc nào sẽ tạo mới để tránh trùng.' },
      { t: 'img', src: 'cong-viec-qc', w: 1600, h: 1000, cap: 'Hình 4. Công việc & QC: việc trong kỳ và xem trước để tránh trùng.' },
      { t: 'h2', x: '6. Công nợ và thu phí' },
      { t: 'p', x: 'Bốn con số chính: phí đã phát hành, còn phải thu, đã thu và tiền thu chưa phân bổ. Bên dưới là khoản phải thu và phiếu thu; bấm Xem gợi ý phân bổ để AI đề xuất gắn tiền thu vào đúng khoản nợ, người dùng xác nhận.' },
      { t: 'img', src: 'cong-no-thu-phi', w: 1600, h: 1000, cap: 'Hình 5. Công nợ & thu phí: phải thu, phiếu thu và phân bổ.' },
      { t: 'h2', x: '7. KPI, hoa hồng và kiểm tra lương' },
      { t: 'p', x: 'KPI và hoa hồng tính theo chính sách và nguồn tiền thu đã phân bổ; khi nguồn chưa chốt, kết quả để trống thay vì đoán. Màn hình Kiểm tra lương rà điều kiện trước khi tính: chính sách kỳ lương, bảng công đã chốt, nguồn tăng ca.' },
      { t: 'img', src: 'kpi-hoa-hong', w: 1600, h: 1000, cap: 'Hình 6. KPI & hoa hồng: chính sách, nguồn và kết quả theo nhân sự.' },
      { t: 'img', src: 'kiem-tra-luong', w: 1600, h: 1000, cap: 'Hình 7. Kiểm tra lương: đủ điều kiện nguồn mới tính lương kỳ.' },
      { t: 'h2', x: '8. Báo cáo đối chiếu' },
      { t: 'p', x: 'Mỗi con số trên báo cáo (phí đã phát hành, tiền đã thu, đã phân bổ, chưa phân bổ, chênh lệch) đều kèm nguồn và chứng từ để đối chiếu, mở thẳng được tới chứng từ gốc.' },
      { t: 'img', src: 'bao-cao-doi-chieu', w: 1600, h: 1000, cap: 'Hình 8. Báo cáo đối chiếu: mỗi con số đều có chứng từ nguồn.' },
      { t: 'note', x: 'ERP_UNESCO được tặng kèm khi mua UNESCO XII AI cho công ty dưới 10 khách hàng; trên 10 khách hàng: 1.000.000 đ cho mỗi 10 khách. Ảnh và video dùng dữ liệu mẫu minh hoạ.' },
      { t: 'contact', x: 'Cần xem demo ERP_UNESCO trên dữ liệu mẫu? Liên hệ' },
    ],
  },
  {
    slug: 'huong-dan-su-dung-unesco-sale',
    title: 'Hướng dẫn sử dụng UNESCO Sale: bán hàng, kho và công nợ cho hộ kinh doanh',
    date: '2026-11-17',
    topic: 'Quản lý bán hàng',
    description: 'Giới thiệu và hướng dẫn từng bước phần mềm quản lý bán hàng UNESCO Sale: xem Tổng quan, nhập danh mục hàng loạt, bán hàng tại quầy 3 bước, theo dõi tồn kho, thẻ kho và công nợ phải thu – phải trả. Có video 10 bước.',
    blocks: [
      { t: 'lead', x: 'Cuối ngày, chủ cửa hàng cần biết ba điều: hôm nay bán được bao nhiêu, còn bao nhiêu hàng và ai đang nợ ai. UNESCO Sale đưa bán hàng tại quầy, hàng hóa – kho, công nợ và báo cáo về một nơi, dùng ngay trên trình duyệt của máy tính, máy tính bảng hay điện thoại.' },
      { t: 'video', src: '/videos/unesco-sale-huong-dan.mp4', vtt: '', poster: '/videos/unesco-sale-huong-dan.webp', cap: 'Video hướng dẫn 10 bước (1 phút 39 giây), phụ đề tiếng Việt in trên hình.' },
      { t: 'h2', x: '1. Xem Tổng quan kinh doanh' },
      { t: 'p', x: 'Ngay khi đăng nhập, màn hình Tổng quan cho thấy doanh thu thuần, lãi gộp, lợi nhuận trước thuế và tiền thực nhận trong kỳ. Chọn kênh bán (tất cả, bán trực tiếp, gian hàng) và khoảng ngày để lọc. Mục Hiệu quả theo kênh so sánh doanh thu, lợi nhuận từng kênh; mục Cần chú ý nhắc mặt hàng chạm ngưỡng tồn. Bấm In hoặc Xuất báo cáo CSV khi cần gửi số liệu.' },
      { t: 'img', src: 'tong-quan', w: 1600, h: 1000, cap: 'Hình 1. Màn hình Tổng quan: chỉ số trong kỳ, hiệu quả theo kênh và việc cần chú ý.' },
      { t: 'h2', x: '2. Nhập danh mục hàng hóa' },
      { t: 'ol', items: [
        'Vào Nhập dữ liệu, bấm Tải file mẫu.',
        'Điền danh mục: SKU, tên hàng, mã vạch, đơn vị tính, giá bán, ngưỡng tồn – tối đa 500 dòng mỗi lần.',
        'Chọn tệp (hoặc dán nội dung), bấm Kiểm tra & xem trước. Dòng nào lỗi được chỉ rõ để sửa.',
        'Xác nhận nhập. Lần nhập được lưu ở Hàng đợi và lịch sử xử lý để đối chiếu sau.',
      ] },
      { t: 'img', src: 'nhap-du-lieu', w: 1600, h: 1000, cap: 'Hình 2. Nhập danh mục hàng loạt có xem trước và lịch sử từng lần nhập.' },
      { t: 'p', x: 'Có thể thêm từng mặt hàng ở Hàng hóa & kho → Thêm hàng hóa. Màn hình này hiện giá bán, tồn tốt, giữ chỗ, khả dụng, hàng hỏng và giá trị tồn; hàng chạm ngưỡng hoặc hết hàng có nhãn màu. Bấm Thẻ kho trên từng dòng để xem tồn đầu kỳ, nhập – xuất trong kỳ và tồn cuối kỳ.' },
      { t: 'img', src: 'hang-hoa-kho', w: 1600, h: 1000, cap: 'Hình 3. Hàng hóa & kho: tồn khả dụng và nhãn cảnh báo tồn.' },
      { t: 'h2', x: '3. Bán hàng tại quầy (POS)' },
      { t: 'ol', items: [
        'Chọn hàng: gõ tên, SKU hoặc quét mã vạch rồi nhấn Enter, hoặc bấm vào thẻ hàng.',
        'Giỏ hàng: tăng giảm số lượng, sửa đơn giá, chọn gian hàng bán.',
        'Thanh toán: nhập tiền khách trả (bấm Thu đủ tổng đơn để điền nhanh), rồi bấm Hoàn tất bán tại quầy.',
      ] },
      { t: 'img', src: 'ban-hang-pos', w: 1600, h: 1000, cap: 'Hình 4. Bán hàng tại quầy: 01 chọn hàng – 02 giỏ hàng – 03 thanh toán.' },
      { t: 'note', x: 'Khách trả thiếu: chỉ nhập số tiền thực nhận, phần còn lại tự giữ thành khoản phải thu. Không nhập tiền thừa trả lại khách.' },
      { t: 'h2', x: '4. Theo dõi công nợ và tiền' },
      { t: 'p', x: 'Công nợ & tiền liệt kê khoản phải thu khách hàng và phải trả nhà cung cấp, kèm hạn thanh toán và tuổi nợ. Bấm Thu / trả tiền ngay trên dòng; tích Chỉ quá hạn để xem khoản cần xử lý trước; xuất công nợ CSV và khóa kỳ quản trị khi đã chốt số.' },
      { t: 'img', src: 'cong-no', w: 1600, h: 1000, cap: 'Hình 5. Công nợ & tiền: số còn lại, hạn thanh toán, tuổi nợ.' },
      { t: 'h2', x: '5. Báo cáo và sổ sách quản trị' },
      { t: 'p', x: 'Báo cáo & sổ sách có Sổ khoản mục (dư đầu kỳ, phát sinh Nợ/Có, dư cuối kỳ, sổ chi tiết có số dư liên tục) và Công nợ theo kỳ (phải thu AR, phải trả AP). Dòng nào cũng mở được chứng từ gốc; xuất CSV cả kỳ để mở bằng Excel.' },
      { t: 'note', x: 'Đây là sổ quản trị giúp chủ hộ nắm tình hình kinh doanh. Hóa đơn và kế toán trong UNESCO Sale đang ở dạng bản nháp, chưa thay cho sổ kế toán theo mẫu pháp lý hoặc tờ khai thuế.' },
      { t: 'contact', x: 'Cần tư vấn UNESCO Sale cho cửa hàng của bạn? Liên hệ' },
    ],
  },
  {
    slug: 'so-ke-toan-doanh-nghiep-sieu-nho-thong-tu-58',
    title: 'Sổ kế toán doanh nghiệp siêu nhỏ theo Thông tư 58/2026/TT-BTC: mở sổ nào, lập thế nào',
    date: '2026-11-09',
    topic: 'Chế độ kế toán 2026',
    description: 'Thông tư 58/2026/TT-BTC (hiệu lực 01/7/2026, thay Thông tư 132/2018): doanh nghiệp siêu nhỏ mở sổ S1, S2a – S2d, S3a – S3b hay S4a – S4d theo 4 trường hợp tính thuế; bảng tra nhanh và cách lập sổ, BCTC B01, B02-DNSN tự động trên phần mềm kế toán UNESCO AI.',
    blocks: [
      { t: 'lead', x: 'Từ ngày 01/7/2026, doanh nghiệp siêu nhỏ áp dụng chế độ kế toán theo Thông tư 58/2026/TT-BTC thay cho Thông tư 132/2018/TT-BTC. Điểm thay đổi lớn nhất: sổ kế toán phải mở phụ thuộc vào cách doanh nghiệp tính thuế GTGT và thuế TNDN.' },
      { t: 'h2', x: 'Thông tư 58/2026/TT-BTC: những thông tin cần nhớ' },
      { t: 'table', head: ['Nội dung', 'Quy định'], rows: [
        ['Ngày ban hành', '25/5/2026 – Bộ Tài chính'],
        ['Ngày hiệu lực', '01/7/2026'],
        ['Thay thế', 'Thông tư 132/2018/TT-BTC'],
        ['Đối tượng', 'Doanh nghiệp siêu nhỏ; hộ, cá nhân kinh doanh được chọn áp dụng'],
        ['Cách ghi sổ', 'Ghi thẳng sổ chi tiết, không dùng hệ thống tài khoản kế toán'],
        ['Báo cáo tài chính', 'B01-DNSN và B02-DNSN, nộp trong 90 ngày kể từ ngày kết thúc năm tài chính'],
        ['Kế toán trưởng', 'Không bắt buộc bố trí; người được giao làm kế toán ký thay'],
      ] },
      { t: 'note', x: 'Hộ, cá nhân kinh doanh đã chọn áp dụng Thông tư 58 phải áp dụng nhất quán trong cả năm tài chính; muốn đổi thì đổi từ đầu năm tài chính sau.' },
      { t: 'h2', x: 'Bảng tra nhanh: doanh nghiệp siêu nhỏ mở sổ nào?' },
      { t: 'p', x: 'Thông tư chia doanh nghiệp siêu nhỏ thành 4 trường hợp theo phương pháp tính thuế GTGT và thuế TNDN. Mỗi trường hợp có bộ sổ bắt buộc riêng.' },
      { t: 'table', head: ['Trường hợp', 'Thuế GTGT', 'Thuế TNDN', 'Sổ bắt buộc'], rows: [
        ['1', 'Tỷ lệ % trên doanh thu', 'Tỷ lệ % trên doanh thu', 'S1-DNSN'],
        ['2', 'Tỷ lệ % trên doanh thu', 'Theo thu nhập tính thuế', 'S2a, S2b, S2c, S2d-DNSN'],
        ['3', 'Phương pháp khấu trừ', 'Tỷ lệ % trên doanh thu', 'S3a, S3b-DNSN'],
        ['4', 'Phương pháp khấu trừ', 'Theo thu nhập tính thuế', 'S2b, S2c, S2d, S3b-DNSN'],
      ] },
      { t: 'h3', x: 'Tên các sổ' },
      { t: 'ol', items: [
        'S1-DNSN, S2a-DNSN, S3a-DNSN: Sổ doanh thu bán hàng hoá, dịch vụ (mẫu riêng cho từng trường hợp).',
        'S2b-DNSN: Sổ chi tiết doanh thu, chi phí.',
        'S2c-DNSN: Sổ chi tiết vật liệu, dụng cụ, sản phẩm, hàng hoá.',
        'S2d-DNSN: Sổ chi tiết tiền.',
        'S3b-DNSN: Sổ theo dõi nghĩa vụ thuế GTGT.',
      ] },
      { t: 'h3', x: 'Sổ tự chọn S4a – S4d (mở theo nhu cầu quản lý)' },
      { t: 'ol', items: [
        'S4a-DNSN: Sổ chi tiết thanh toán công nợ.',
        'S4b-DNSN: Sổ tài sản cố định.',
        'S4c-DNSN: Sổ theo dõi nghĩa vụ thuế khác.',
        'S4d-DNSN: Sổ theo dõi vốn chủ sở hữu.',
      ] },
      { t: 'p', x: 'Chứng từ đi kèm vẫn là các mẫu quen thuộc: Phiếu thu 01-TT, Phiếu chi 02-TT, Phiếu nhập kho 01-VT, Phiếu xuất kho 02-VT.' },
      { t: 'h2', x: 'Ví dụ: chọn sổ cho một công ty dịch vụ nhỏ' },
      { t: 'p', x: 'Ví dụ minh hoạ, số liệu giả định. Một công ty tư vấn có 3 nhân viên, khai thuế GTGT theo phương pháp khấu trừ và thuế TNDN theo thu nhập tính thuế. Công ty thuộc trường hợp 4: mở S2b để theo dõi doanh thu – chi phí, S2c nếu có vật tư, hàng hoá, S2d cho tiền mặt và tiền gửi, S3b để theo dõi thuế GTGT. Nếu có công nợ với nhiều khách, nên mở thêm S4a.' },
      { t: 'h2', x: 'Những lỗi hay gặp khi chuyển sang Thông tư 58' },
      { t: 'ol', items: [
        'Giữ nguyên bộ sổ theo Thông tư 132 hoặc Thông tư 133 mà không đối chiếu lại trường hợp tính thuế.',
        'Đổi phương pháp tính thuế giữa năm nhưng không mở lại bộ sổ tương ứng.',
        'Số dư đầu kỳ chuyển từ sổ cũ sang không khớp với sổ chi tiết tiền, công nợ, hàng tồn.',
        'Quên đối chiếu sổ với thông báo thuế khi số thuế do hệ thống của cơ quan thuế xác định từ hoá đơn điện tử.',
      ] },
      { t: 'h2', x: 'Lập sổ và BCTC doanh nghiệp siêu nhỏ trên UNESCO AI' },
      { t: 'p', x: 'Trong phần mềm kế toán UNESCO AI, kế toán chọn trường hợp tính thuế của doanh nghiệp; phần mềm lập sổ S1, S2a – S2d, S3a – S3b và sổ tự chọn S4a – S4d từ chứng từ và số dư đã có, cùng BCTC B01-DNSN, B02-DNSN. Sổ ở chế độ chỉ xem, không sửa trực tiếp, nên luôn khớp với chứng từ gốc.' },
      { t: 'p', x: 'Kết quả xuất ra Excel hoặc Excel + XML; kế toán xem trước, so với kỳ trước rồi bấm Đưa vào HTKK. Chức năng mở ở menu Dữ liệu hoặc thẻ Sổ kế toán - báo cáo hộ kinh doanh. Với công ty dịch vụ kế toán giữ nhiều khách siêu nhỏ, mỗi bộ sổ được lập theo đúng mã số thuế của khách.' },
      { t: 'note', x: 'Bài viết tóm tắt để tham khảo, cập nhật ngày 09/11/2026. Khi áp dụng cho trường hợp cụ thể, nên đối chiếu văn bản gốc Thông tư 58/2026/TT-BTC và hướng dẫn của cơ quan thuế quản lý.' },
      { t: 'contact', x: 'Cần xem thử phần mềm lập sổ doanh nghiệp siêu nhỏ trên bộ sổ mẫu, liên hệ' },
    ],
  },
  {
    slug: 'gia-thanh-theo-dien',
    title: 'Hướng dẫn chi tiết: nhập và xử lý giá thành theo điện',
    date: '2026-10-20',
    description: 'Từng màn hình, từng ô cần nhập để tính giá thành sản xuất hàng loạt lấy điện làm căn cứ sản lượng trong UNESCO AI: thiết lập một lần, AI cân đối cả tháng, làm tay trên Kết chuyển thành phẩm, xử lý điện chênh lệch và kiểm tra kết quả. Có 22 hình, tệp PDF và công cụ tính thử.',
    topic: 'Giá thành',
    blocks: [
      { t: 'lead', x: 'Với xưởng ép, thổi nhựa, điện tỷ lệ với lượng hạt nhựa qua máy. UNESCO AI quy số kWh điện sản xuất ra số kg nguyên liệu chính đáng lẽ đã dùng, so với sản lượng thành phẩm theo định mức, rồi đề xuất sản lượng cho khớp điện. Phần mềm không tự ghi sổ: mọi số chỉ vào sổ khi kế toán bấm Ghi trên màn hình Kết chuyển thành phẩm.' },
      { t: 'video', src: '/video/gia-thanh-theo-dien.mp4', vtt: '/video/gia-thanh-theo-dien.vtt', poster: '/huong-dan/gia-thanh-theo-dien/gtd-01-trinh-tu.webp', cap: 'Video hướng dẫn có lời đọc và phụ đề (8 phút 45 giây), quay trên phần mềm thật. Bấm CC để bật hoặc tắt phụ đề.' },
      { t: 'download', href: '/tai-lieu/huong-dan-gia-thanh-theo-dien-chi-tiet.pdf', x: 'Tải bản PDF (17 trang, 22 hình)' },
      { t: 'p', x: 'Hướng dẫn được làm theo video thao tác thực tế trên phần mềm, bộ sổ mẫu tháng 01/2026: hai thành phẩm TÚI PP (mã T) và CUỘN PP (mã C), nguyên liệu chính HẠT NHỰA (mã PP), mã điện D. Tên công ty, mã số thuế và đường dẫn thư mục trong hình đã được che.' },
      { t: 'table', head: ['Phần', 'Nội dung'], rows: [
        ['A', 'Màn hình Trình tự giá thành tháng – làm từ trên xuống'],
        ['B', 'Thiết lập một lần: loại hình sản xuất, hồ sơ định mức, ngành nhựa, định mức có dòng điện'],
        ['C', 'Hằng tháng – cách 1: AI cân đối cả tháng (khuyến nghị)'],
        ['D', 'Hằng tháng – cách 2: làm tay trên Kết chuyển thành phẩm, xử lý điện chênh lệch'],
        ['E', 'Kiểm tra kết quả, báo cáo và lỗi hay gặp'],
      ] },

      { t: 'h2', x: 'A. Màn hình Trình tự giá thành tháng' },
      { t: 'p', x: 'Vào Giá thành. Bên trái là Trình tự giá thành tháng gồm 7 bước (0 – 6), làm lần lượt từ trên xuống; bên phải là Danh mục mở thẳng từng màn hình. Mỗi bước có chấm màu: xanh là xong, lam là máy đã ghi, cam là chờ duyệt, đỏ là còn thiếu. Chọn tháng ở đầu màn hình và bấm Kiểm lại sau mỗi thay đổi.' },
      { t: 'img', src: 'gtd-01-trinh-tu', w: 1920, h: 1020, cap: 'Hình 1. Trình tự giá thành tháng: (1) chọn tháng, (2) Kiểm lại sau mỗi thay đổi, (3) nút Làm bước này của từng bước.' },
      { t: 'table', head: ['Bước', 'Ý nghĩa', 'Làm khi nào'], rows: [
        ['0. Loại hình sản xuất', 'Chọn “Sản xuất hàng loạt, lấy điện làm căn cứ sản lượng”', '1 lần'],
        ['1. Hồ sơ định mức', 'Nguyên liệu chính, mã điện, hệ số NVL / kWh, % điện không dùng cho sản xuất', '1 lần, sửa khi thay đổi'],
        ['2. Định mức nguyên vật liệu', 'Đủ định mức cho mọi mã thành phẩm, có dòng mã điện', 'Khi có mã mới'],
        ['3. Chi phí tháng', 'Số dư 1541 / 1542 / 1543 của tháng; phân bổ theo đối tượng', 'Hằng tháng'],
        ['4. Sản lượng thành phẩm', 'AI cân đối theo điện hoặc làm tay', 'Hằng tháng'],
        ['5. Tính và ghi giá thành', 'Ghi phiếu kết chuyển thành phẩm', 'Hằng tháng'],
        ['6. Kiểm tra kết quả', 'Giá thành so giá bán, kỳ này so kỳ trước, so mục tiêu', 'Hằng tháng'],
      ] },

      { t: 'h2', x: 'B. Thiết lập một lần' },
      { t: 'h3', x: 'B1. Bước 0 – Loại hình sản xuất' },
      { t: 'p', x: 'Bấm Chọn… ở bước 0, chọn “Sản xuất hàng loạt, lấy điện làm căn cứ sản lượng (ví dụ nhựa ép, thổi)”, bấm Đồng ý. Loại hình quyết định bước nào cần làm: sổ không dùng điện chọn dòng thứ hai, sản xuất theo đơn hàng chọn dòng thứ ba.' },
      { t: 'img', src: 'gtd-02-loai-hinh', w: 720, h: 460, cap: 'Hình 2. Chọn loại hình sản xuất lấy điện làm căn cứ sản lượng.' },
      { t: 'h3', x: 'B2. Bước 1 – Hồ sơ định mức giá thành' },
      { t: 'p', x: 'Bấm Làm bước này ở bước 1 (hoặc Danh mục › 1. Hồ sơ định mức giá thành), nhập các ô theo bảng dưới rồi bấm Ghi.' },
      { t: 'img', src: 'gtd-03-ho-so-dinh-muc', w: 830, h: 860, cap: 'Hình 3. Hồ sơ định mức giá thành của bộ sổ. Số trong hình ứng với cột Số ở bảng dưới.' },
      { t: 'table', head: ['Số', 'Ô', 'Nhập gì'], rows: [
        ['1', 'Nguyên liệu chính', 'Số hiệu hạt nhựa (PP). Nhiều loại hạt thì cách nhau dấu chấm phẩy (PP;PE). Gõ số hiệu rồi Enter, hoặc bấm … để chọn.'],
        ['–', 'Mã điện', 'Số hiệu mã điện (D). Mã điện trong danh mục vật tư phải có đơn vị KWH.'],
        ['2', 'Lượng NVL chính / 1 kWh điện', 'Số kg hạt nhựa dùng hết cho 1 kWh điện sản xuất. Ô Lấy hệ số từ: Tự nhập, hoặc để phần mềm tính từ các tháng trước.'],
        ['–', 'Tính từ tháng nào', 'Tháng mốc tính hệ số, ví dụ 01/2026 hoặc “3 kỳ gần nhất”.'],
        ['3', 'Điện không dùng cho SX (%)', 'Văn phòng, kho, chiếu sáng ngoài xưởng, ví dụ 1,5 %.'],
        ['–', 'Điện máy chạy không tải (%)', 'Máy chạy không ra sản phẩm; để 0 nếu không theo dõi.'],
        ['4', 'Khi lệch với điện', '1 – Tự chỉnh khi lệch quá ngưỡng (khuyến nghị): lệch quá ngưỡng thì AI đề xuất và chờ duyệt.'],
        ['–', 'Cho phép lệch NVL (%)', 'Ngưỡng lệch, mặc định 5 %.'],
        ['–', 'Chia CP chung trong phiếu theo', '0 – Theo chi phí NVL (hoặc theo điện / khối lượng).'],
        ['–', 'Hao hụt NVL thông thường (%)', 'Tỷ lệ hao hụt bình thường.'],
        ['5', 'Ngành nhựa', 'Chọn dây chuyền mẫu để đối chiếu định mức điện ngành (mục B3).'],
        ['6', 'Ghi', 'Lưu hồ sơ.'],
      ] },
      { t: 'note', x: 'Phân biệt hai con số. “Lượng NVL chính / 1 kWh” là kg trên kWh. Định mức điện của thành phẩm (mục B4) là kWh trên 1 đơn vị thành phẩm. Ví dụ 1 kg túi tốn 1,053 kWh thì 1 kWh làm ra khoảng 1 ÷ 1,053 ≈ 0,95 kg, hệ số nhập khoảng 0,95 (chưa tính hao hụt). Nhập nhầm hai số này làm sản lượng theo điện lệch.' },
      { t: 'h3', x: 'B3. Ngành nhựa – đối chiếu định mức điện theo 13/VBHN-BCT năm 2026' },
      { t: 'p', x: 'Trong Hồ sơ định mức bấm Ngành nhựa, chọn dây chuyền mẫu của công ty. Công ty làm nhiều loại sản phẩm thì chọn dòng cuối “Nhiều nhóm sản phẩm” và khai tỷ trọng kg. Phần mềm hiện ngay báo cáo đối chiếu SEC (kWh trên 1 kg thành phẩm) từng tháng với định mức ngành.' },
      { t: 'img', src: 'gtd-04-nganh-nhua', w: 720, h: 460, cap: 'Hình 4. Chọn dây chuyền mẫu ngành nhựa.' },
      { t: 'img', src: 'gtd-05-bao-cao-nganh-nhua-dat', w: 1110, h: 785, cap: 'Hình 5. Chọn “Túi nhựa” (0,95 kWh/kg): các tháng đạt – “Số liệu khớp”.' },
      { t: 'img', src: 'gtd-06-bao-cao-nganh-nhua-do', w: 1110, h: 785, cap: 'Hình 6. Cùng số liệu nhưng chọn “Nhựa bao bì” (0,62 kWh/kg): báo đỏ vì vượt trên 30 %. Chọn đúng nhóm sản phẩm thì đối chiếu mới có ý nghĩa.' },
      { t: 'p', x: 'Báo cáo được lưu thành tệp trong thư mục giá thành của bộ sổ (nút Mở thư mục, Mở tệp báo cáo). Đây chỉ là đối chiếu, không sửa sổ.' },
      { t: 'h3', x: 'B4. Bước 2 – Định mức nguyên vật liệu (có dòng điện)' },
      { t: 'p', x: 'Bấm Làm bước này ở bước 2 và chọn cách lập định mức cho các mã còn thiếu.' },
      { t: 'img', src: 'gtd-07-chon-cach-dinh-muc', w: 720, h: 460, cap: 'Hình 7. Bốn cách lập định mức.' },
      { t: 'table', head: ['Cách', 'Dùng khi'], rows: [
        ['Định mức tự động (AI đề xuất, kế toán xem rồi ghi)', 'Đã có lịch sử xuất NVL hoặc có sản phẩm tương tự'],
        ['Định mức NVL theo mã (nhập, sửa tay)', 'Đã biết định mức từng mã'],
        ['Định mức theo tỷ lệ giá bán (khai % giá vốn cho sổ, lô hoặc mã)', 'Công ty mới, chưa có cơ cấu NVL'],
        ['Vật liệu phụ, bao bì', 'Định mức theo số thành phẩm hoặc % theo giá trị NVL chính'],
      ] },
      { t: 'img', src: 'gtd-08-dinh-muc-ty-le-gia-ban', w: 1285, h: 990, cap: 'Hình 8. Định mức theo tỷ lệ giá bán. Lưới dưới là định mức của mã đang chọn: dòng ĐIỆN (D) 1,053 kWh / kg túi; dòng HẠT NHỰA (PP) 1 kg / kg.' },
      { t: 'note', x: 'Mỗi thành phẩm phải có một dòng mã điện trong định mức (số kWh cho 1 đơn vị thành phẩm). Thiếu dòng này, phần mềm không tính được điện theo định mức của phiếu và khung Cân đối AI báo “bỏ qua”.' },

      { t: 'h2', x: 'C. Hằng tháng – cách 1: AI cân đối cả tháng (khuyến nghị)' },
      { t: 'h3', x: 'C1. Chuẩn bị' },
      { t: 'ol', items: [
        'Nhập hoá đơn điện của tháng như phiếu nhập vật tư: mã điện D, số lượng là số kWh trên hoá đơn, tiền là tiền điện.',
        'Bước 3 – Chi phí tháng: kiểm tra số dư 1541 / 1542 / 1543. Sổ bật giá thành theo đối tượng (TT133) thì xem bảng phân bổ (Hình 9).',
      ] },
      { t: 'img', src: 'gtd-09-phan-bo-tt133', w: 1485, h: 990, cap: 'Hình 9. Giá thành theo đối tượng (TT133): tham số tính giá thành và bảng phân bổ chi phí của phiếu NTP01.' },
      { t: 'h3', x: 'C2. Chạy AI cân đối' },
      { t: 'ol', items: [
        'Ở bước 4 bấm Làm bước này, chọn “AI cân đối cả tháng: giữ định mức, đề xuất sản lượng theo điện, chờ duyệt nếu lệch quá ngưỡng”, bấm Đồng ý (Hình 10).',
        'Phần mềm lập báo cáo Máy giá thành (Hình 11): kWh mua vào theo phiếu nhập điện; kWh trên hoá đơn điện tải về; kWh sản xuất (đã trừ văn phòng, không tải); NVL chính tham chiếu theo điện; NVL theo sản lượng gốc × định mức; hệ số và % lệch; bảng từng mã gồm định mức, sản lượng gốc, sản lượng đề xuất và chênh.',
        'Nếu báo cáo có dòng cảnh báo hệ số hoặc tồn điện âm, sửa Hồ sơ định mức trước khi duyệt. Nếu thấy dòng kWh trên hoá đơn tải về khác số, kiểm tra lại phiếu nhập điện.',
        'Lệch trong ngưỡng: máy nạp thẳng sản lượng. Lệch quá ngưỡng: trạng thái chờ duyệt (chấm cam); đóng báo cáo để chọn phương án.',
      ] },
      { t: 'img', src: 'gtd-10-chon-ai-can-doi', w: 720, h: 460, cap: 'Hình 10. Chọn AI cân đối cả tháng.' },
      { t: 'img', src: 'gtd-11-may-gia-thanh-cho-duyet', w: 1110, h: 785, cap: 'Hình 11. Máy giá thành chờ duyệt: kWh mua vào 26.492; kWh sản xuất 26.094,62; NVL theo điện 27.477,63 so với theo sản lượng gốc 25.882 → hệ số 1,0617, lệch 6,17 % (ngưỡng 5 %). Mã T 24.882 → 26.415,98; mã C 1.000 → 1.061,65.' },
      { t: 'formula', x: 'kWh sản xuất = kWh mua vào × (1 − % điện không dùng cho SX − % không tải)   ·   NVL theo điện = kWh sản xuất × Lượng NVL chính / 1 kWh   ·   Hệ số = NVL theo điện ÷ NVL theo sản lượng gốc' },
      { t: 'note', x: 'Dòng “kWh trên hoá đơn điện tải về (CQT): 0 ← KHÁC SỐ” nghĩa là số kWh trên phiếu nhập điện chưa khớp với hoá đơn điện tải về từ cơ quan thuế. Nên kiểm tra phiếu nhập điện trước khi duyệt.' },
      { t: 'h3', x: 'C3. Duyệt chênh lệch sản lượng' },
      { t: 'img', src: 'gtd-12-duyet-chenh-lech', w: 720, h: 460, cap: 'Hình 12. Bốn phương án khi lệch quá ngưỡng.' },
      { t: 'table', head: ['Phương án', 'Kết quả', 'Khi nào chọn'], rows: [
        ['Nhận sản lượng AI đề xuất (mỗi mã × hệ số)', 'Sản lượng theo điện; khi ghi, điện xuất hết vào giá thành', 'Hoá đơn điện và định mức đều đúng'],
        ['Giữ sản lượng gốc, xuất điện theo định mức', 'Phần điện chênh để lại kho, xử lý riêng', 'Sản lượng đếm thực tế đáng tin hơn điện'],
        ['Dừng: quay lại sửa hoá đơn điện hoặc định mức', 'Không đổi gì', 'Thấy số kWh hoặc định mức sai'],
        ['Để sau', 'Giữ trạng thái chờ duyệt', 'Chưa đủ thông tin'],
      ] },
      { t: 'h3', x: 'C4. Nạp vào Kết chuyển thành phẩm và Ghi' },
      { t: 'p', x: 'Chạy lại bước 4: phần mềm hỏi có nạp sản lượng đã duyệt vào màn hình Kết chuyển thành phẩm không. Bước này chưa ghi sổ. Chọn Yes để nạp, kiểm tra lại lưới rồi bấm Ghi.' },
      { t: 'img', src: 'gtd-13-nap-vao-ket-chuyen', w: 540, h: 170, cap: 'Hình 13. Xác nhận nạp sản lượng đã duyệt.' },
      { t: 'img', src: 'gtd-14-ket-chuyen-sau-nap', w: 1375, h: 940, cap: 'Hình 14. Sau khi nạp: (1) sản lượng mới CUỘN PP 1.061,65 và TÚI PP 26.415,98; (3) khung Cân đối AI cập nhật; (2) bấm Ghi.' },

      { t: 'h2', x: 'D. Hằng tháng – cách 2: làm tay trên Kết chuyển thành phẩm' },
      { t: 'p', x: 'Ở bước 4 chọn “Mở màn hình Kết chuyển thành phẩm (làm tay như cũ)”, hoặc vào Danh mục › 4-5. Kết chuyển thành phẩm. Bấm Lấy từ NXT để nạp mã và sản lượng theo xuất bán, đọc khung Cân đối AI, rồi bấm Ghi.' },
      { t: 'img', src: 'gtd-15-ket-chuyen-lam-tay', w: 1375, h: 940, cap: 'Hình 15. Kết chuyển thành phẩm: (1) Lấy từ NXT để nạp mã và sản lượng theo xuất bán; (2) khung Cân đối AI; (3) Ghi.' },
      { t: 'img', src: 'gtd-16-can-doi-ai', w: 620, h: 320, cap: 'Hình 16. Khung Cân đối AI (chỉ đọc, không ghi sổ): (1) sản lượng so với bán, đề xuất GIẢM 4,74 % theo điện; (2) điện theo định mức 27.810,7 so với 26.492 kWh có trong sổ → THIẾU 1.318,7; (3) NVL theo định mức.' },
      { t: 'table', head: ['Nút', 'Dùng để'], rows: [
        ['Chọn TP tăng…', 'Chọn mã tăng sản lượng, xem NVL đủ hay thiếu trước khi áp dụng'],
        ['Chi tiết điện', 'Xem kWh theo định mức của từng mã'],
        ['Xử lý NVL thiếu…', 'Điều chuyển kho, thay NVL, giảm sản lượng theo NVL thiếu nhất'],
        ['Ô kWh thực', 'Nhập kWh thực tế khi muốn so với số khác số trong sổ'],
      ] },
      { t: 'h3', x: 'D1. Điện chênh lệch so với định mức – chọn cách xử lý khi Ghi' },
      { t: 'p', x: 'Khi bấm Ghi mà điện có trong sổ (tồn đầu + nhập − xuất khác) khác điện theo định mức của phiếu, phần mềm hiện hộp chọn cách xử lý. Hệ số k = điện có trong sổ ÷ điện theo định mức.' },
      { t: 'img', src: 'gtd-17-dien-chenh-lech', w: 710, h: 475, cap: 'Hình 17. Ví dụ điện thiếu: có 26.492 kWh, định mức 27.810,75 kWh, chênh −1.318,75 kWh (k = 0,9526).' },
      { t: 'table', head: ['Số', 'Khi điện DƯ (có > định mức)', 'Khi điện THIẾU (như Hình 17)'], rows: [
        ['1', 'Xuất hết vào giá thành, chia theo định mức điện từng mã (× k)', 'Xuất đúng số điện có trong sổ (× k)'],
        ['2', 'Tăng sản lượng thành phẩm theo điện (mã có định mức điện × k), xem lại lưới rồi Ghi', 'Giảm sản lượng thành phẩm theo điện, xem lại lưới rồi Ghi'],
        ['3', 'Phần dư vào chi phí sản xuất chung xưởng (1543), phân bổ theo tiêu thức chung', '–'],
        ['4', 'Phần dư vào chi phí quản lý doanh nghiệp (642)', '–'],
        ['5', 'Xuất theo định mức, để tồn trong kho', 'Xuất theo định mức (tồn điện âm, cần bổ sung hoá đơn)'],
        ['0', 'Không ghi, quay lại cân đối', 'Không ghi, quay lại cân đối'],
      ] },
      { t: 'note', x: 'Phương án 2 chỉ đổi số trên lưới, chưa ghi; bấm Ghi lần nữa. Phương án 3 và 4 lập một chứng từ xuất điện riêng (Nợ 1543 hoặc 642, Có kho điện); khi ghi lại phiếu, chứng từ này tự lập lại, không nhân đôi. Mọi lựa chọn đều được ghi nhật ký.' },

      { t: 'h2', x: 'Tính thử hệ số k trên trang này' },
      { t: 'p', x: 'Nhập số kWh điện có trong sổ và định mức kWh/ĐVT của từng mã để xem điện theo định mức, hệ số k và sản lượng theo điện (phương án 2 ở bảng trên). Số mặc định lấy theo ví dụ Hình 16 – 17. Công cụ chỉ minh hoạ, không lưu và không kết nối với sổ kế toán. Dùng dấu phẩy cho số thập phân, ví dụ 1,053.' },
      { t: 'calc', x: 'dien' },

      { t: 'h2', x: 'E. Kiểm tra kết quả' },
      { t: 'p', x: 'Sau khi Ghi, phần mềm hỏi có mở báo cáo kiểm tra chi tiết (giá thành so giá bán, kỳ này so kỳ trước) không – chọn Yes.' },
      { t: 'img', src: 'gtd-18-hoi-kiem-tra', w: 820, h: 310, cap: 'Hình 18. Tóm tắt sau khi ghi: số mã, tổng giá thành, mã có giá thành bằng 0 hoặc cao hơn giá bán.' },
      { t: 'img', src: 'gtd-19-bao-cao-kiem-tra', w: 720, h: 530, cap: 'Hình 19. Báo cáo kiểm tra giá thành: mở Excel chi tiết, mở trang HTML hoặc đóng.' },
      { t: 'img', src: 'gtd-20-excel-kiem-tra', w: 1100, h: 740, cap: 'Hình 20. Tệp Excel gồm các sheet TongQuan, GiaThanh_GiaBan, KyNay_KyTruoc, TheoThang, MucTieu, CanhBao.' },
      { t: 'img', src: 'gtd-21-chi-tiet-gia-thanh', w: 1440, h: 420, cap: 'Hình 21. Chi tiết giá thành sản phẩm hoàn thành tháng 1/2026: tổng 718.195.914 (NVL 700.053.595, nhân công 8.310.000, sản xuất chung 9.832.319).' },
      { t: 'p', x: 'Xem báo cáo Chi tiết giá thành sản phẩm hoàn thành để đọc số lượng, chi phí nguyên vật liệu, nhân công, sản xuất chung, tổng giá thành và giá thành đơn vị của từng mã. Mở lại báo cáo kiểm tra để xem mã nào có giá thành cao hơn giá bán hoặc lãi mỏng. Cuối cùng quay về Trình tự giá thành và bấm Kiểm lại.' },
      { t: 'img', src: 'gtd-22-trinh-tu-ket-qua', w: 710, h: 610, cap: 'Hình 22. Trình tự sau khi ghi: bước 4 “Máy AI: lệch 6,17 %, đã ghi” kèm tồn điện cuối tháng; bước 6 nêu mã có giá thành cao hơn giá bán.' },
      { t: 'note', x: 'Bước 4 báo “Tồn điện cuối tháng” khác 0 (âm hoặc dương) nghĩa là điện mua vào chưa khớp điện đã xuất cho sản xuất. Xem lại phiếu nhập điện, định mức điện, hệ số NVL / kWh, rồi ghi lại phiếu kết chuyển và chọn phương án xuất hết điện (mục D1).' },

      { t: 'h2', x: 'Lỗi hay gặp và cách xử lý' },
      { t: 'table', head: ['Hiện tượng', 'Nguyên nhân thường gặp', 'Xử lý'], rows: [
        ['Cân đối AI báo “chưa có định mức điện – bỏ qua”', 'Thành phẩm thiếu dòng mã điện trong định mức', 'Thêm dòng mã điện (kWh / 1 đơn vị) ở bước 2'],
        ['NVL theo điện và theo sản lượng lệch lớn bất thường', 'Hệ số NVL / kWh nhập ngược (kWh/kg thay vì kg/kWh) hoặc sai đơn vị', 'Hệ số là kg hạt cho 1 kWh; dùng “Lấy hệ số từ: tính từ các tháng trước” để đối chiếu'],
        ['“kWh trên hoá đơn điện tải về: 0 ← KHÁC SỐ”', 'Phiếu nhập điện chưa khớp hoá đơn tải về, hoặc chưa tải hoá đơn điện', 'Kiểm tra số kWh trên phiếu nhập điện'],
        ['Tồn điện cuối tháng âm', 'Xuất điện theo định mức nhiều hơn điện mua vào', 'Ghi lại phiếu, chọn “xuất đúng số điện có” hoặc giảm sản lượng; bổ sung hoá đơn nếu thiếu'],
        ['Tồn điện cuối tháng dương', 'Định mức điện thấp, hoặc điện dư không vào giá thành', 'Chọn xuất hết, tăng sản lượng, hoặc đưa phần dư vào 1543 / 642'],
        ['Ngành nhựa báo đỏ dù xưởng chạy bình thường', 'Chọn sai nhóm sản phẩm (ví dụ túi chọn nhầm bao bì)', 'Bấm lại Ngành nhựa, chọn đúng dây chuyền mẫu'],
        ['Mã điện không đọc được kWh', 'Đơn vị tính mã điện là KG, hoặc phiếu nhập điện chỉ có tiền', 'Sửa đơn vị thành KWH; nhập số lượng kWh trên phiếu'],
      ] },
      { t: 'h2', x: 'Nguyên tắc chung' },
      { t: 'ol', items: [
        'Làm từ trên xuống theo Trình tự; sau mỗi thay đổi bấm Kiểm lại.',
        'Máy giá thành và Cân đối AI chỉ đọc và đề xuất; số vào sổ khi kế toán bấm Ghi.',
        'Mọi báo cáo được lưu tệp trong thư mục giá thành của bộ sổ để đối chiếu về sau.',
        'Nên chạy thử trên bản sao sổ trước khi áp dụng cho kỳ thật.',
      ] },
      { t: 'contact', x: 'Cần hướng dẫn trực tiếp trên bộ sổ của doanh nghiệp hoặc muốn xem demo giá thành theo điện, liên hệ' },
    ],
  },
  {
    slug: 'ai-tu-dong-hoa-12-buoc',
    title: 'AI tự động hoá theo tháng: 12 bước từ hoá đơn đến tờ khai trong UNESCO AI',
    date: '2026-10-19',
    topic: 'AI kế toán',
    description: 'Lộ trình 12 bước AI Tự động hoá cho từng tháng kế toán trong UNESCO AI: AI làm trước, kế toán kiểm tra và quyết định.',
    blocks: [
      { t: 'lead', x: 'UNESCO AI không thay người kế toán: AI làm trước các việc lặp lại, kế toán kiểm soát và quyết định.' },
      { t: 'h2', x: 'AI có thay thế kế toán không? Không' },
      { t: 'p', x: 'UNESCO AI không được tạo ra để thay người kế toán. AI làm trước những việc lặp đi lặp lại, mất nhiều thời gian và dễ sai sót, để người kế toán có thêm thời gian cho phần quan trọng hơn: kiểm tra, kiểm soát, phân tích và quyết định.' },
      { t: 'p', x: 'Một tháng kế toán gồm hàng chục việc theo đúng thứ tự: hoá đơn điện tử, hạch toán, sổ phụ ngân hàng, lương và bảo hiểm, khấu hao và phân bổ, giá thành, kiểm soát, khoá sổ, thuế, sổ sách và báo cáo. UNESCO AI gom mười hai bước đó trên một khung AI Tự động hoá cho từng tháng: kế toán chọn tháng, đi lần lượt từng bước; ở mỗi bước máy làm phần đọc, tính và lập sẵn, còn kế toán kiểm tra, sửa và quyết định ghi sổ. Tiến độ hiển thị ngay trên màn hình, ví dụ "Đã xong 11/12 bước", nên không ai phải tự nhớ mình đang làm dở ở đâu.' },
      { t: 'h2', x: 'Lộ trình 12 bước của một tháng' },
      { t: 'p', x: 'Màn hình "Các bước AI tự động" liệt kê 12 bước theo đúng thứ tự làm, mỗi bước có dấu "xong" khi đã hoàn thành:' },
      { t: 'ol', items: ['Tải hoá đơn điện tử', 'Hạch toán hoá đơn', 'Sổ phụ ngân hàng', 'Lương và bảo hiểm', 'Khấu hao, phân bổ công cụ', 'Giá thành sản phẩm', 'Kiểm soát công nợ, vật tư', 'Soát rủi ro hoá đơn', 'Bút toán cuối kỳ', 'Việc cần làm', 'Kiểm tra, khoá sổ tháng', 'Tờ khai thuế, báo cáo'] },
      { t: 'p', x: 'Thứ tự đi từ chứng từ đầu vào (bước 1 đến 4), qua khấu hao, giá thành và các bước kiểm soát, rồi mới đến khoá sổ, tờ khai và báo cáo; màn hình nhắc "Bấm từng bước theo thứ tự". Dữ liệu được phân tích theo Thông tư 133 và kế toán luôn sửa được trước khi ghi.' },
      { t: 'p', x: 'Mỗi bước đi qua cùng một khuôn năm giai đoạn, hiển thị thành thanh tiến trình ở đầu màn hình:' },
      { t: 'ol', items: ['Chọn bước', 'AI phân tích và gợi ý xử lý dữ liệu', 'Người dùng kiểm tra và xác nhận', 'Hệ thống tự động thực hiện', 'Xem kết quả và nhật ký'] },
      { t: 'h2', x: 'AI làm trước ở từng khâu, kế toán quyết định' },
      { t: 'p', x: 'Bảng dưới đây cho thấy AI làm trước gì ở từng khâu và phần nào luôn thuộc về người làm kế toán.' },
      {
        t: 'table',
        head: ['Khâu', 'AI làm trước', 'Kế toán quyết định'],
        rows: [
          ['Hoá đơn điện tử', 'Tải, đọc và phân tích dữ liệu; nhận diện hoá đơn mua vào, bán ra; ghép mã khách hàng, nhà cung cấp, hàng hoá; phát hiện những mã còn thiếu', 'Bổ sung hoặc duyệt các mã còn thiếu'],
          ['Hạch toán', 'Đọc nội dung nghiệp vụ; đối chiếu dữ liệu và lịch sử đã được kế toán duyệt; đề xuất tài khoản, mã đối tượng và chứng từ; trường hợp đủ độ tin cậy xử lý nhanh, trường hợp cần xem lại thì cảnh báo', 'Quyết định các trường hợp AI cảnh báo'],
          ['Sổ phụ ngân hàng', 'Đọc từng dòng giao dịch; phân tích nội dung chuyển khoản; nhận diện người trả tiền, người nhận tiền; tìm khách hàng, nhà cung cấp; tìm hoá đơn và công nợ đang mở; đề xuất tài khoản đối ứng; hỗ trợ lập phiếu báo Có, báo Nợ', 'Xem lại và xác nhận thay vì dò từng dòng sao kê bằng tay'],
          ['Bảng lương và bảo hiểm', 'Tiếp nhận và đối chiếu dữ liệu bảng lương; hỗ trợ lập chứng từ lương; đối chiếu các khoản liên quan đến bảo hiểm; hỗ trợ chuẩn bị biểu mẫu, hồ sơ lao động – BHXH theo dữ liệu đã có', 'Kế toán và người phụ trách kiểm tra, xác nhận cuối cùng'],
          ['Khấu hao, chi phí trả trước, công cụ dụng cụ', 'Theo dõi kỳ; tính theo dữ liệu và thiết lập đã khai báo; nhắc việc nào đã làm, việc nào chưa làm, việc nào cần kiểm tra trước khi kết chuyển cuối kỳ', 'Kiểm tra số liệu và ghi chứng từ'],
          ['Giá thành', 'Đề xuất và đối chiếu định mức nguyên vật liệu; kiểm tra nguyên vật liệu sử dụng so với sản lượng; phân bổ chi phí theo sản phẩm hoặc đối tượng tính giá thành; hỗ trợ tính giá thành nhập kho; cân đối nguyên vật liệu, điện, nhân công và các khoản chi phí liên quan', 'Xác nhận sản lượng, kiểm tra định mức, duyệt phiếu kết chuyển và quyết định phương án cuối cùng'],
        ],
      },
      { t: 'p', x: 'Giá thành là phần mà mỗi ngành có một bài toán khác nhau: sản xuất khác xây dựng, thương mại khác gia công, mỗi doanh nghiệp có định mức, nguyên vật liệu và cách phân bổ riêng. Vì vậy AI làm phần tính toán và phân tích trước, còn phương án cuối cùng do kế toán quyết định.' },
      { t: 'h2', x: 'Rà soát và kiểm soát để kế toán không bỏ sót' },
      { t: 'p', x: 'Công việc kế toán không dừng ở nhập liệu: một bộ sổ còn phải được kiểm tra. AI tự động rà soát để tìm mã khách hàng, nhà cung cấp, vật tư có dấu hiệu trùng; phát hiện các trường hợp trả hộ hoặc cần xem lại công nợ; phát hiện tồn kho âm; kiểm tra tài khoản và tài khoản chi tiết có dấu hiệu bất thường; rồi đề xuất hướng xử lý. Dòng nào cần xem lại, AI chỉ ra.' },
      { t: 'p', x: 'Ở bước soát rủi ro hoá đơn, AI cảnh báo hoá đơn mua vào từ 5 triệu đồng trở lên cần kiểm tra điều kiện thanh toán không dùng tiền mặt theo quy định; kiểm tra hoá đơn hủy, hoá đơn thay thế, hoá đơn điều chỉnh; hỗ trợ đối chiếu thông tin người bán có dấu hiệu rủi ro; kiểm tra mã của cơ quan thuế, thời điểm lập, ký và các thông tin liên quan trên hoá đơn. Mục đích không phải để AI kết luận thay kế toán, mà để kế toán không bỏ sót những điểm cần kiểm tra.' },
      { t: 'p', x: 'Sang bước 10, AI gom kết quả từ các lần kiểm tra, phân loại theo mức độ cần chú ý, chỉ ra màn hình cần xử lý, lưu nhật ký công việc và theo dõi việc đã xử lý. Kế toán trả lời từng việc bằng ba lựa chọn "Không phải lỗi", "Đã làm" hoặc "Hẹn kỳ sau"; máy nhớ các việc đã trả lời và kiểm tra lại sau khi kế toán sửa số liệu.' },
      { t: 'h2', x: 'Điểm sẵn sàng khoá sổ cho biết tháng đã đủ điều kiện khoá hay chưa' },
      { t: 'p', x: 'Trước khi khoá sổ, bước 11 chấm tháng trên thang 100 điểm. Máy đếm số lỗi, số cảnh báo và số bước khoá sổ chưa làm trong kỳ, rồi trừ điểm theo công thức cố định:' },
      { t: 'formula', x: 'Điểm = 100 − 15 × số lỗi − 5 × số cảnh báo − 8 × số bước chưa làm' },
      { t: 'p', x: 'Từ 90 điểm trở lên là sẵn sàng; từ 70 đến 89 là còn việc; dưới 70 điểm hoặc còn lỗi là chưa nên khoá sổ. Những mục máy kiểm tra được chia thành ba nhóm:' },
      {
        t: 'table',
        head: ['Nhóm', 'Điểm trừ mỗi mục', 'Ví dụ máy kiểm tra'],
        rows: [
          ['Lỗi, phải xử lý trước khi khoá', '15', 'Tổng Nợ khác tổng Có trong kỳ; chứng từ lệch Nợ/Có; tiền mặt, tiền gửi (111, 112) âm theo ngày; tài khoản dư sai bên cuối kỳ; tồn kho âm cuối kỳ; hoá đơn mua từ 5 triệu trả bằng tiền mặt'],
          ['Cảnh báo, nên xem', '5', 'Tài khoản doanh thu, chi phí, 911 còn số dư chưa kết chuyển; chi phí sản xuất dở dang (154) còn số dư cuối kỳ; tháng có xuất kho thành phẩm nhưng chưa lập phiếu kết chuyển thành phẩm'],
          ['Bước khoá sổ chưa làm', '8', 'Trích khấu hao tài sản cố định; phân bổ chi phí trả trước (242); tính lương, trích bảo hiểm xã hội'],
        ],
      },
      { t: 'p', x: 'Chấm xong, màn hình liệt kê từng mục kèm gợi ý xử lý và các lối đi thẳng: mở tệp Excel chi tiết "Kiểm tra trước khoá sổ", mở màn hình kiểm soát công nợ và vật tư, mở màn hình kết chuyển cuối kỳ và báo cáo, rồi "Chấm lại" sau khi đã sửa. AI cũng nhắc sao lưu dữ liệu trước khi khoá, nhưng không tự ý khoá sổ: kế toán kiểm tra, kế toán xác nhận, và chỉ khi được đồng ý phần mềm mới thực hiện bước tiếp theo. Lưu ý: cảnh báo về hoá đơn trả tiền mặt là cảnh báo của phần mềm để kế toán đối chiếu, không thay cho quy định thuế hiện hành.' },
      { t: 'h2', x: 'Giá thành được dẫn dắt từng bước, làm từ trên xuống' },
      { t: 'p', x: 'Với doanh nghiệp sản xuất, bước 6 cần nhiều dữ liệu từ trước, nên màn hình Giá thành được dựng thành một "trình tự giá thành tháng, làm từ trên xuống". Kế toán chọn tháng, bấm "Kiểm lại" để máy chấm lại trạng thái, rồi đi từng dòng. Mỗi dòng có nút "Làm bước này" và một chấm màu báo tình trạng: xanh là xong, lam là máy đã ghi, cam là chờ duyệt, đỏ là còn thiếu.' },
      { t: 'p', x: 'Trình tự gồm bảy mốc: chọn loại hình sản xuất một lần (hàng loạt theo điện, hàng loạt, theo đơn hàng hoặc gia công); lập hồ sơ định mức một lần; định mức nguyên vật liệu; xem chi phí tháng trên các tài khoản 1541, 1542, 1543; lấy sản lượng thành phẩm từ phiếu kết chuyển; tính và ghi giá thành; cuối cùng kiểm tra kết quả. Nếu thiếu phiếu kết chuyển tháng, dòng sản lượng tự báo thiếu và chỉ ra nơi cần mở, nên kế toán biết mình còn thiếu gì.' },
      { t: 'p', x: 'Bên cạnh đó là danh mục công cụ sắp theo cùng thứ tự: hồ sơ định mức, định mức nguyên vật liệu theo mã, định mức tự động bằng AI, định mức theo tỷ lệ giá bán (kèm phân loại và danh sách lô sản xuất, dở dang đầu kỳ), phân bổ chi phí theo đối tượng, kết chuyển thành phẩm, tính lại giá xuất kho, sổ giá thành, báo cáo kiểm tra và chuẩn hoá dữ liệu giá thành. Trong lộ trình 12 bước, doanh nghiệp thương mại, dịch vụ không sản xuất có thể bỏ qua bước này.' },
      { t: 'h2', x: 'Thuế và báo cáo: chuẩn bị sẵn, người dùng ký và nộp' },
      { t: 'p', x: 'Ở bước 12, UNESCO AI hỗ trợ chuẩn bị và đối chiếu tờ khai thuế giá trị gia tăng, hồ sơ thuế thu nhập cá nhân, báo cáo tài chính, sổ sách kế toán, số liệu giữa tờ khai và sổ kế toán, cùng các chỉ tiêu cần kiểm tra trước khi xuất dữ liệu. Sau khi kế toán xác nhận, phần mềm xuất dữ liệu, báo cáo và các tệp cần thiết theo quy trình.' },
      { t: 'p', x: 'Người dùng là người kiểm tra số liệu tờ khai, ký số, nộp hồ sơ lên cổng thuế theo quy định và lưu tờ khai đã nộp. Đây là phần luôn nằm ở cột "Người dùng cần làm" trên màn hình, và người làm kế toán cũng là người chịu trách nhiệm về số liệu.' },
      { t: 'h2', x: 'Nhìn toàn cảnh nhiều công ty trên cùng một màn hình' },
      { t: 'p', x: 'Với văn phòng dịch vụ kế toán, lộ trình 12 bước là việc lặp lại cho từng khách mỗi tháng, nên phần mềm đặt thêm hai bảng nhỏ ngay trên màn hình chính. Bảng "Quản lý công việc" cho biết hôm nay là ngày nào, bao nhiêu việc quá hạn, bao nhiêu việc trong 7 ngày tới và việc gần nhất (ví dụ đóng BHXH). Bảng "Điều hành các công ty" đếm số bộ sổ đang quản lý, chia theo ba mức đỏ, vàng, xanh, và nêu luôn công ty "cần làm ngay"; một nút mở Bảng điều hành để xem chi tiết. Bảng 12 bước cũng nằm ngay bên phải màn hình chính, với bước đang làm được tô sáng.' },
      { t: 'p', x: 'Phía trên cửa sổ làm việc là một hàng công cụ duy nhất gồm Hoá đơn, Sổ phụ NH, Lương và BHXH, Giá thành, Kết nối BHXH, Công việc, Hải quan, Báo cáo và thuế, Cổng thuế. Nhiều màn hình có khung "AI hỗ trợ tự động xử lý" ghi rõ ba việc máy sẽ làm ở màn hình đó.' },
      {
        t: 'table',
        head: ['Màn hình', 'Những việc có sẵn trên màn hình'],
        rows: [
          ['Sổ phụ ngân hàng', 'Nhập sổ phụ, phân tích, chọn các dòng cùng nội dung, sửa hàng loạt, lập chứng từ để xem trước, ghi tự động, xuất Excel'],
          ['Lương nhân viên', 'Sơ đồ chức năng từ lương, điều chỉnh lương, phụ cấp, chấm công tăng ca, chấm công trích lương, giảm trừ gia cảnh, lương khu công nghiệp, tính thuế TNCN, tra cứu chứng từ'],
          ['Báo cáo và thuế', 'Xuất tờ khai 01/GTGT, bảng kê mua vào, bảng kê bán ra, đối chiếu hoá đơn điện tử; cuối năm có thuế TNDN, TNCN, báo cáo tài chính B01, B02, B03, B09 và xuất tất cả sổ 1 lần'],
          ['Cổng thuế', 'Mở cổng và đăng nhập, tải dữ liệu, lấy bảng đang mở trên cổng, đối chiếu số nộp thuế với sổ sách, xuất Excel'],
        ],
      },
      { t: 'p', x: 'Nhờ vậy một người làm kế toán có thể nhìn công ty nào đang đỏ, mở đúng công ty đó, đi từng bước trong 12 bước và chỉ dừng khi cần quyết định, mà không phải tự nhớ mình đang dở bước nào.' },
      { t: 'h2', x: 'Click, xem, duyệt: kế toán giữ quyền kiểm soát' },
      { t: 'p', x: 'Nguyên tắc quan trọng nhất của UNESCO AI là: AI làm trước, kế toán kiểm tra, kế toán quyết định. Mười hai bước gom trên một khung AI, và người làm kế toán chỉ cần ba thao tác:' },
      {
        t: 'table',
        head: ['Thao tác', 'Ý nghĩa'],
        rows: [
          ['Click', 'AI xử lý dữ liệu, phân tích và đề xuất chứng từ, hạch toán'],
          ['Xem', 'Kế toán kiểm tra sổ sách, báo cáo, cảnh báo và kết quả AI đã thực hiện'],
          ['Duyệt', 'Kế toán xác nhận nghiệp vụ, ghi sổ và hoàn thiện hồ sơ'],
        ],
      },
      { t: 'p', x: 'Dữ liệu không được thay đổi chỉ vì AI cho rằng nó đúng; những nghiệp vụ quan trọng phải đi qua bước kiểm soát của người làm kế toán. Việc ký số, nộp hồ sơ cho cơ quan thuế và chịu trách nhiệm về số liệu vẫn thuộc quyền kiểm soát của người làm kế toán. Việc lặp lại để AI làm; việc cần kinh nghiệm và phán đoán thì kế toán quyết định.' },
      { t: 'p', x: 'Kế toán không biến mất; cách làm kế toán cũ đang thay đổi. Khi máy làm phần nhập liệu, dò tìm, đối chiếu và tính toán, người kế toán có thêm thời gian để kiểm soát số liệu, phân tích, phát hiện rủi ro, tư vấn cho doanh nghiệp và đưa ra quyết định tốt hơn. Vì vậy câu hỏi nên đặt ra không phải là "AI có thay thế kế toán hay không?", mà là: từ hôm nay, còn bao nhiêu công việc lặp lại và nhàm chán mà kế toán vẫn phải tự làm?' },
      { t: 'h2', x: 'Đầu tư một lần, sử dụng lâu dài, không phí hàng năm' },
      { t: 'p', x: 'UNESCO AI tính chi phí đầu tư một lần, sử dụng mãi mãi và không phí hàng năm. Đây là phần mềm kế toán offline với dữ liệu linh hoạt, và kế toán luôn giữ quyền kiểm soát.' },
      { t: 'h2', x: 'Ranh giới rõ ràng và đăng ký demo' },
      { t: 'p', x: 'Nút "AI làm tự động bước này" chỉ làm các việc nằm trong cột "AI sẽ làm tự động", rồi mở màn hình cho phần người dùng cần duyệt. Ký số và nộp tờ khai lên cổng thuế luôn do kế toán thực hiện; điểm sẵn sàng khoá sổ là căn cứ tham khảo để kế toán quyết định có khoá hay không. Lộ trình hiện hiển thị theo Thông tư 133, bước giá thành dành cho doanh nghiệp sản xuất và có thể bỏ qua với doanh nghiệp thương mại, dịch vụ. Các cảnh báo về thuế, như hoá đơn trả tiền mặt, là gợi ý của phần mềm để kế toán đối chiếu với quy định hiện hành, không thay cho tư vấn pháp lý.' },
      { t: 'contact', x: 'Tham khảo và đăng ký demo, liên hệ' },
      { t: 'p', x: 'UNESCO AI: AI có thể nhanh, nhưng số liệu kế toán không được mất kiểm soát.' },
    ],
  },
  {
    slug: 'loi-ich-ke-toan-dich-vu',
    title: 'Lợi ích và điểm khác biệt của UNESCO AI hỗ trợ kế toán dịch vụ',
    date: '2026-10-12',
    topic: 'Kế toán dịch vụ',
    description: 'UNESCO AI cho cá nhân và công ty dịch vụ kế toán: một màn hình cho mọi khách hàng, đưa số vào HTKK, sổ phụ ngân hàng, giá thành, soát rủi ro và giá đầu tư một lần.',
    blocks: [
      { t: 'lead', x: 'UNESCO AI tích hợp AI toàn diện để hỗ trợ tối đa công việc kế toán, đặc biệt cho cá nhân và công ty dịch vụ kế toán.' },
      { t: 'h2', x: 'Giữ nhiều khách mà không sót hạn, không nhầm số' },
      { t: 'p', x: 'Một kế toán dịch vụ thường giữ hàng chục bộ sổ thuộc nhiều loại hình: công ty thương mại, sản xuất nhỏ, doanh nghiệp siêu nhỏ và hộ kinh doanh. Mỗi tháng hoặc mỗi quý, họ lặp lại cùng một vòng việc: thu chứng từ, hạch toán, soát, lập tờ khai và nộp.' },
      { t: 'p', x: 'UNESCO AI được làm cho đúng vòng việc đó. Phần mềm chạy trên máy của văn phòng, đọc nhiều bộ sổ cùng lúc, nhắc việc còn dở và đưa tờ khai vào HTKK theo đúng mã số thuế của từng khách.' },
      { t: 'h2', x: 'Công việc thật của một văn phòng dịch vụ kế toán' },
      { t: 'p', x: 'Nút thắt thường không nằm ở một bước khó. Nó nằm ở số lần lặp: một thao tác năm phút nhân với 25 khách là hơn hai giờ mỗi kỳ.' },
      { t: 'p', x: 'Vì vậy UNESCO AI tập trung vào sáu khâu: đọc tất cả các sổ từ một chỗ, chạy việc hàng loạt qua đêm, đưa số vào HTKK, nhận đúng đối tác trên sổ phụ, lập giá thành cho khách sản xuất và soát rủi ro trước khi nộp.' },
      { t: 'h2', x: 'Một màn hình cho mọi khách hàng' },
      { t: 'p', x: 'Bảng điều hành khách hàng hiển thị mỗi dòng một bộ sổ, kèm đèn đỏ, vàng hoặc xanh. Mỗi dòng cho biết chứng từ đến tháng nào, hoá đơn và sổ phụ chưa hạch toán, tháng đã khoá và hạn gần nhất.' },
      { t: 'p', x: 'Chạy hàng loạt qua đêm giúp kế toán không phải mở từng sổ để tải hoá đơn hoặc soát rủi ro. Sáng hôm sau, bảng tổng hợp cho biết sổ nào cần xử lý trước.' },
      { t: 'p', x: 'Ô Việc cần làm trên màn hình chính tự hiện khi có việc: tờ khai còn 15 ngày đến hạn, hoá đơn thiếu mã, dòng sổ phụ chưa xử lý, mã khách mới chờ duyệt. Kế toán mở sổ là biết việc cần làm, không phải tự nhớ.' },
      { t: 'h2', x: 'Từ sổ đến HTKK, không gõ lại tờ khai' },
      { t: 'p', x: 'Cuối kỳ, nhiều văn phòng vẫn phải chép số từ sổ sang HTKK cho từng khách. UNESCO AI ghi dữ liệu tờ khai vào đúng thư mục của HTKK theo mã số thuế của bộ sổ, và mã cơ quan thuế lấy từ tờ khai gần nhất.' },
      { t: 'p', x: 'Phần mềm hỗ trợ các tờ khai 01/GTGT, 03/TNDN, 05/KK, 05/QTT và BCTC. Số kỳ trước được lấy tự động: chỉ tiêu [22] lấy từ tờ khai kỳ liền trước, nên không phải lục lại tờ khai cũ.' },
      { t: 'p', x: 'Kế toán vẫn mở HTKK để kiểm tra, ký và nộp. Phần mềm không ký và không nộp thay người dùng.' },
      { t: 'h2', x: 'Sổ phụ ngân hàng: đúng đối tác, xử lý hàng trăm dòng trong vài thao tác' },
      { t: 'p', x: 'Sổ phụ thường tốn nhiều giờ nhất của kế toán dịch vụ, vì mỗi dòng phải tìm đúng khách hàng, đúng tài khoản đối ứng và đúng hoá đơn khớp. UNESCO AI bắt đầu bằng việc nhập sổ phụ theo tài khoản ngân hàng và khoảng ngày: chọn một file hoặc cả thư mục nếu khách có nhiều file, rồi chọn ngân hàng của sao kê hoặc để phần mềm tự nhận theo nội dung file.' },
      { t: 'p', x: 'Sau khi phân tích, mỗi dòng có nhóm nghiệp vụ, tài khoản đối ứng, khách hàng và điểm tin cậy. Trạng thái cho biết việc cần làm: sẵn sàng lập chứng từ, thiếu mã khách hàng, cần xem lại, chờ xác nhận, hoặc bỏ qua các khoản như lãi nội bộ. Kế toán chỉ cần tập trung vào những dòng thiếu mã hoặc cần xem lại. Bấm vào một dòng, khung sửa phía dưới cho chọn đúng khách hàng, tài khoản đối ứng và hoá đơn khớp; khi bạn sửa và ghi, AI ghi nhớ để gợi ý chính xác hơn ở lần sau.' },
      { t: 'p', x: 'Với khối lượng lớn, thẻ Tự động xử lý ghi hàng loạt các dòng có độ tin cậy từ 90 trở lên sau khi kế toán xác nhận một lần. Nếu muốn kiểm tra trước, chọn xem trước để duyệt từng dòng. Nếu nhập nhầm file, nút Hoàn hoặc xóa lần import chỉ gỡ các dòng chưa ghi sổ; chứng từ đã lập không bị ảnh hưởng.' },
      { t: 'h2', x: 'Giá thành cho khách sản xuất: định mức là điểm bắt đầu' },
      { t: 'p', x: 'Với khách sản xuất, việc khó nhất thường là kết chuyển chi phí vào thành phẩm đúng định mức. UNESCO AI có màn hình Định mức thành phẩm để kế toán nhập định mức cho từng thành phẩm, rồi dùng khi kết chuyển.' },
      { t: 'p', x: 'Sản lượng thành phẩm đưa vào Kết chuyển thành phẩm theo một trong hai cách: lấy từ số đã xuất bán, hoặc để AI lập phương án. Màn hình Chọn thành phẩm cho phép tăng hoặc giảm sản lượng từng mã, hoặc áp một tỷ lệ cho toàn bộ mã, và đặt lại về số lượng hiện có khi cần. Dù chọn cách nào, số liệu chỉ ghi sổ khi người dùng bấm Ghi.' },
      { t: 'p', x: 'Giá thành được xem theo đối tượng và theo sổ giá thành, kèm dở dang đầu kỳ và tính lại giá xuất kho trong cùng sơ đồ Giá thành.' },
      { t: 'p', x: 'Với khách chưa có định mức, danh mục của module Giá thành đi theo thứ tự bước: hồ sơ định mức, định mức nguyên vật liệu theo mã, định mức tự động bằng AI và định mức theo tỷ lệ giá bán. Ở cách theo tỷ lệ giá bán, AI đề xuất tỷ lệ chi phí trên giá bán từ số liệu thực tế các tháng gần nhất; kế toán kiểm tra, sửa rồi mới lưu. Tỷ lệ này dùng để lập định mức nguyên vật liệu và làm mục tiêu kiểm tra, còn giá thành ghi sổ vẫn là chi phí thực tế. Phần mềm cũng cảnh báo khi giá vốn nằm ngoài khoảng thường gặp để kế toán kiểm tra lại.' },
      { t: 'h2', x: 'Soát rủi ro và điểm sẵn sàng khoá sổ trước khi nộp' },
      { t: 'p', x: 'Lỗi thuế thường không đến từ một con số sai lớn, mà từ nhiều chênh lệch nhỏ giữa hoá đơn, sổ kế toán và tờ khai. UNESCO AI đối chiếu hoá đơn điện tử với sổ kế toán và xuất ra Excel với các trạng thái Lỗi và Cần xem, để nhận ra hoá đơn lệch tiền hoặc chưa lên bảng kê. Trước khi kê khai, phần mềm cảnh báo khi số trên tờ khai lệch với sổ.' },
      { t: 'p', x: 'Khi sổ đã khớp, kế toán còn lại một bước trước khi khoá sổ tháng: rà lại nhóm Dữ liệu để kiểm tra nhập liệu, tính lại giá xuất kho, chứng từ kết chuyển, rồi mới khoá. Nhờ vậy, sổ nào chưa sẵn sàng sẽ lộ ra trước khi nộp, không phải đợi đến lúc cơ quan thuế báo.' },
      { t: 'h2', x: 'Cổng dịch vụ công và hồ sơ kèm từng chứng từ' },
      { t: 'p', x: 'Ngoài sổ sách, kế toán dịch vụ còn phải theo dõi việc nộp thuế và các hồ sơ đi kèm. Tab Cổng dịch vụ công gom các việc này vào một màn hình: mở cổng và đăng nhập, tải dữ liệu, lấy bảng đang mở trên cổng, xuất Excel và đối chiếu nộp thuế. Chọn khoảng ngày và nhóm để lọc danh sách trước khi làm việc.' },
      { t: 'p', x: 'Nút Mở tệp đính kèm cho phép mở hồ sơ gắn kèm ngay trên màn hình, để kế toán đối chiếu hồ sơ với số liệu trên sổ.' },
      { t: 'h2', x: 'Điểm khác biệt: AI đề xuất, kế toán duyệt cuối cùng' },
      { t: 'p', x: 'Nhiều văn phòng hiện dùng nhiều công cụ rời rạc: một cho hoá đơn, một cho ngân hàng, một cho Excel và một cho HTKK. UNESCO AI gom các việc này vào một phần mềm chạy trên máy của văn phòng, để kế toán làm việc trên một màn hình thay vì chuyển qua lại giữa nhiều chương trình.' },
      { t: 'p', x: 'Điểm khác biệt nằm ở vai trò của AI. AI đọc, đề xuất và cảnh báo; kế toán là người duyệt cuối cùng. Chỉ những dòng có độ tin cậy từ 90 trở lên mới được ghi hàng loạt, và chỉ sau khi kế toán xác nhận; dòng độ tin cậy thấp hoặc thiếu mã nằm ở trạng thái cần xem lại, không tự vào sổ.' },
      { t: 'p', x: 'Phần mềm bám sát quy trình kế toán Việt Nam: hoá đơn điện tử, HTKK, mẫu sổ theo Thông tư 133. Giao diện sơ đồ trực quan giúp người mới làm quen nhanh, và trợ lý AI có thể hướng dẫn ngay trên màn hình.' },
      { t: 'h2', x: 'Đầu tư một lần, giá ưu đãi cho cá nhân và công ty dịch vụ kế toán' },
      { t: 'p', x: 'UNESCO AI tính phí một lần, không có phí hàng năm. Mã kích hoạt AI cấp theo mã số thuế của từng bộ sổ và có thời hạn vĩnh viễn khi mua bản quyền. Việc triển khai được miễn phí, và khách đang dùng UNESCO XI nâng cấp chỉ trả 50% giá gói mới. Với văn phòng dịch vụ, đây là khoản đầu tư một lần cho cả vòng việc lặp lại mỗi tháng, không phải khoản thuê bao trả đều đặn.' },
      { t: 'p', x: 'Cá nhân và công ty làm dịch vụ kế toán mua UNESCO AI với giá 7.000.000 đồng cho mỗi MST (MST là mã số thuế, mỗi bộ sổ tính một MST), mua trên 10 MST được giảm 30%. Văn phòng muốn điều hành cả công ty dịch vụ thì chọn UNESCO XII AI, giá 10.000.000 đồng mỗi MST, tặng kèm ERP_UNESCO để quản lý khách hàng, hợp đồng, công việc; UNESCO_TAX_Online cho chính khách hàng của văn phòng; và UNESCO SalesCRM AI. Giá theo bảng giá ngày 17/11/2026; liên hệ để nhận báo giá theo số bộ sổ thực tế.' },
      { t: 'p', x: 'Có một điều kiện cần nói rõ. Mã kích hoạt AI tính theo số trang đọc từ ảnh chụp hoặc PDF dạng ảnh, còn tệp Excel và CSV không bị tính; khi cần đọc thêm, nạp thêm trang và số trang cộng dồn. Phần kế toán vẫn dùng bình thường khi chưa có mã, và có thể dùng thử 15 ngày trước khi mua.' },
      { t: 'h2', x: 'Một ngày làm việc với UNESCO AI' },
      { t: 'p', x: 'Đoạn dưới đây là ví dụ minh họa, số liệu giả định, không phải khách hàng thật. Giả sử một kế toán phụ trách 25 khách. Buổi sáng, kế toán mở phần mềm, đọc danh sách việc cần làm và nhập sổ phụ ngân hàng của những khách có kỳ khai trong tuần. Các dòng có độ tin cậy cao được ghi hàng loạt sau khi xác nhận, còn các dòng thiếu mã khách hàng được gom lại để xử lý riêng.' },
      { t: 'p', x: 'Buổi chiều, kế toán đối chiếu hoá đơn điện tử với sổ, xử lý các dòng ở trạng thái Lỗi và Cần xem, rồi xuất bảng kê. Khi số liệu khớp, kế toán xuất file XML của tờ khai GTGT, mở HTKK để kiểm tra lại trước khi ký và nộp như thường lệ.' },
      { t: 'p', x: 'Kết thúc ngày, kế toán mở lại danh sách chứng từ để đối chiếu nhanh các phiếu do phần mềm lập từ sổ phụ, và lập kế hoạch cho ngày mai từ những việc còn dở.' },
      { t: 'h2', x: 'Những việc chưa làm, nói thẳng với khách' },
      { t: 'p', x: 'UNESCO AI không phải phép màu, và nói rõ giới hạn giúp khách tin những điều phần mềm làm được. Với sổ phụ có nội dung chung chung, ví dụ trả tiền hàng mà không ghi rõ bên nào, hoặc hộ kinh doanh thanh toán qua cá nhân khác tên, AI có thể chưa nhận dạng hết. Những dòng này phải để kế toán kiểm tra và duyệt trước khi ghi.' },
      { t: 'p', x: 'Phần mềm không thay kế toán quyết định hạch toán, không ký và không nộp tờ khai thay người dùng. Với giá thành, sản lượng và định mức, kế toán là người nhập hoặc duyệt; AI đề xuất phương án nhưng không tự ghi sổ khi chưa có lệnh Ghi. Khi gặp bộ sổ có nghiệp vụ ngoài mẫu quen thuộc, nên kiểm tra kết quả đầu kỳ trước khi tin vào báo cáo.' },
      { t: 'h2', x: 'Cách xem thử: demo trên bộ sổ mẫu, không dùng số liệu khách thật' },
      { t: 'p', x: 'Cách an toàn nhất để đánh giá là xem thử trên bộ sổ mẫu, không cần đưa số liệu khách thật vào. Trên website có video hướng dẫn từng module, từ tổng quan, tải hoá đơn điện tử, sổ phụ ngân hàng đến giá thành và trợ lý AI. Ngoài ra, tài liệu hướng dẫn trực quan mô tả 35 chức năng, mỗi chức năng một trang có hình màn hình đánh số, các bước và lưu ý.' },
      { t: 'contact', x: 'Nếu cần tư vấn cài đặt hoặc muốn xem bản demo trực tiếp, liên hệ' },
    ],
  },
];

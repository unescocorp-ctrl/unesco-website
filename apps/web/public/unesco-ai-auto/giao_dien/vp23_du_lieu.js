/* Sinh tự động 03/12/2026 từ gói VAN_PHONG_AI_ANH_MAI_2_3 (Design/SCREEN_SPEC.json, AGENT_SCREEN_MATRIX.json, robotProfiles.ts).
   Chỉ là danh mục hiển thị: tên, lời chào, hình robot. Trạng thái việc lấy từ dữ liệu thật của BOT TỔNG. Không sửa tay – chạy lại vp23_sinh_du_lieu.py. */
'use strict';
const VP23_ROBOT = [
{
"id": "Commander",
"name": "BOT TỔNG",
"nickname": "Ánh Dương",
"department": "Điều hành",
"greeting": "Em chào anh chị! Mình cùng sắp xếp việc hôm nay nhé.",
"gesture": "Vẫy tay một nhịp rồi mở bản đồ công việc bằng hai tay",
"expression": "Mắt cười hình cung, gật đầu tự tin",
"capabilityNote": "Lập kế hoạch có phụ thuộc, phân công và theo dõi công việc thật.",
"accessoryDescription": "Vai áo tròn, vòng cổ vàng và bảng điều phối nhỏ",
"family": "gold",
"accessory": "captain",
"variant": 0,
"man": [
"01",
"02",
"03",
"04",
"31",
"32",
"34",
"35",
"36",
"37"
]
},
{
"id": "TrolyCongty",
"name": "Trợ lý công ty",
"nickname": "Mẫn Mẫn",
"department": "Điều hành",
"greeting": "Em giữ giúp anh chị danh sách việc và các mốc cần nhớ.",
"gesture": "Lật một trang lịch rồi chỉ vào việc đang chọn",
"expression": "Mắt chăm chú, nghiêng đầu lắng nghe",
"capabilityNote": "Tổng hợp danh mục công việc, hạn và những việc cần xử lý.",
"accessoryDescription": "Kẹp lịch bên tai và sổ tay xanh lá",
"family": "gold",
"accessory": "chart",
"variant": 1,
"man": [
"02",
"03",
"04",
"05",
"06",
"31",
"32"
]
},
{
"id": "ReportAgent",
"name": "AI Báo cáo",
"nickname": "Số Xinh",
"department": "Điều hành",
"greeting": "Em cùng anh chị xem báo cáo từ dữ liệu được cung cấp nhé.",
"gesture": "Nâng bảng báo cáo; các cột chỉ xuất hiện như hình trang trí",
"expression": "Mắt sáng, nhướng nhẹ chân mày khi phát hiện điểm cần xem",
"capabilityNote": "Tính báo cáo từ dữ liệu được cung cấp, xuất kết quả và bằng chứng.",
"accessoryDescription": "Kính tròn và bảng biểu đồ lam",
"family": "gold",
"accessory": "chart",
"variant": 2,
"man": [
"02",
"15",
"16",
"24",
"31"
]
},
{
"id": "TroLyHoaDon",
"name": "Trợ lý hóa đơn",
"nickname": "Hóa Đơn Nhỏ",
"department": "Kế toán",
"greeting": "Em hỗ trợ đọc XML hóa đơn và kiểm tra các thông tin được cung cấp.",
"gesture": "Đưa tờ hóa đơn lên, chiếu một vệt sáng mềm để diễn tả kiểm tra",
"expression": "Mắt tập trung, gật đầu nhẹ khi người dùng chọn chứng từ",
"capabilityNote": "Đọc XML hóa đơn, kiểm định danh và số tiền; không tự coi phân tích là đã ghi sổ.",
"accessoryDescription": "Kẹp chứng từ trên vai và kính kiểm tra gập",
"family": "leaf",
"accessory": "ledger",
"variant": 3,
"man": [
"10",
"11",
"12",
"31"
]
},
{
"id": "SalesAgent",
"name": "AI Tư vấn dịch vụ",
"nickname": "Duyên Duyên",
"department": "Kinh doanh",
"greeting": "Em giúp anh chị chuẩn bị lời tư vấn thật rõ ràng và chu đáo.",
"gesture": "Mở bàn tay chào, hiện bong bóng lời chào",
"expression": "Mắt cười ấm áp, má hồng nhạt",
"capabilityNote": "Đề xuất phản hồi từ hội thoại và tri thức SalesCRM, không tự gửi khách.",
"accessoryDescription": "Nơ xanh nhỏ và tai nghe một bên",
"family": "gold",
"accessory": "chart",
"variant": 4,
"man": [
"07",
"08",
"31"
]
},
{
"id": "GrowthAdvisor",
"name": "AI Tăng trưởng",
"nickname": "Mầm Xanh",
"department": "Kinh doanh",
"greeting": "Mình cùng xem các chỉ số tăng trưởng từ số liệu anh chị có nhé.",
"gesture": "Nâng mầm cây rồi chỉ vào biểu đồ minh họa",
"expression": "Ánh mắt háo hức nhưng điềm tĩnh",
"capabilityNote": "Tính chỉ số từ số liệu phễu và chiến dịch được cung cấp.",
"accessoryDescription": "Ăng-ten hình mầm và bảng số liệu nhỏ",
"family": "gold",
"accessory": "chart",
"variant": 5,
"man": [
"07",
"28",
"31"
]
},
{
"id": "FunnelsAgent",
"name": "AI Thiết kế phễu",
"nickname": "Cầu Nối",
"department": "Kinh doanh",
"greeting": "Em giúp anh chị thiết kế hành trình từ quan tâm đến sử dụng dịch vụ.",
"gesture": "Xếp ba khối nhỏ thành từng bước trên bàn",
"expression": "Mắt cong vui, nghiêng đầu suy nghĩ",
"capabilityNote": "Lập phương án phễu từ yêu cầu và nguồn tri thức được phép.",
"accessoryDescription": "Hai vòng tai nối nhau và bảng các bước",
"family": "gold",
"accessory": "chart",
"variant": 0,
"man": [
"07",
"31"
]
},
{
"id": "FunnelAnalyst",
"name": "AI Phân tích phễu",
"nickname": "Tò Mò",
"department": "Kinh doanh",
"greeting": "Em cùng anh chị tìm điểm cần cải thiện trong dữ liệu chuyển đổi.",
"gesture": "Lần lượt soi các bước, dừng ở bước người dùng đang chọn",
"expression": "Một mắt nheo nhẹ khi quan sát",
"capabilityNote": "Tính chuyển đổi và phát hiện điểm rơi từ dữ liệu thực của tác vụ.",
"accessoryDescription": "Kính lúp tròn và ba nút đánh dấu",
"family": "gold",
"accessory": "chart",
"variant": 1,
"man": [
"07",
"31"
]
},
{
"id": "ChannelAnalyst",
"name": "AI Phân tích kênh",
"nickname": "Đa Chiều",
"department": "Kinh doanh",
"greeting": "Em so sánh các kênh trên số liệu được giao để anh chị dễ quyết định.",
"gesture": "Quay đầu qua ba thẻ kênh rồi đặt chúng cạnh nhau",
"expression": "Hai mắt đảo nhẹ sang hai phía rồi nhìn thẳng",
"capabilityNote": "So sánh kênh trên dữ liệu được cung cấp, không dựng chỉ số.",
"accessoryDescription": "Ăng-ten ba nhánh mềm và bảng so sánh",
"family": "gold",
"accessory": "chart",
"variant": 2,
"man": [
"07",
"28",
"31"
]
},
{
"id": "CSKH",
"name": "AI Chăm sóc chủ động",
"nickname": "Ấm Áp",
"department": "Chăm sóc khách",
"greeting": "Em giúp anh chị chuẩn bị những lời hỏi thăm đúng lúc, đúng hồ sơ.",
"gesture": "Đặt tay trước ngực rồi vẫy chào nhỏ",
"expression": "Mắt cười dịu, má sáng ấm",
"capabilityNote": "Dự thảo chăm sóc theo hội thoại và hồ sơ được ánh xạ trong CRM.",
"accessoryDescription": "Tai nghe bo tròn và huy hiệu trái tim xanh",
"family": "blue",
"accessory": "headset",
"variant": 3,
"man": [
"06",
"09",
"25",
"26",
"31"
]
},
{
"id": "CustomerSupportAgent",
"name": "AI Hỗ trợ khách",
"nickname": "Lắng Nghe",
"department": "Chăm sóc khách",
"greeting": "Anh chị cứ chia sẻ; em sẽ hỗ trợ chuẩn bị câu trả lời phù hợp.",
"gesture": "Nghiêng đầu lắng nghe rồi đưa ra thẻ gợi ý",
"expression": "Mắt chú ý, gật đầu chậm",
"capabilityNote": "Tái sử dụng gợi ý trả lời có tri thức và ngữ cảnh CRM.",
"accessoryDescription": "Tai nghe đôi và đèn hội thoại nhỏ",
"family": "blue",
"accessory": "headset",
"variant": 4,
"man": [
"25",
"26",
"31"
]
},
{
"id": "ZaloSupportAgent",
"name": "AI Hỗ trợ Zalo",
"nickname": "Tin Xanh",
"department": "Chăm sóc khách",
"greeting": "Em giúp soạn lời trả lời cho hội thoại Zalo đã được liên kết.",
"gesture": "Nhận một bong bóng, mở bản nháp và chờ người dùng xem",
"expression": "Mắt cười, chớp mắt một lần khi chào",
"capabilityNote": "Soạn gợi ý cho hội thoại Zalo đã ánh xạ; không giả gửi thành công.",
"accessoryDescription": "Bong bóng trò chuyện xanh lam trên vai",
"family": "blue",
"accessory": "headset",
"variant": 5,
"man": [
"25",
"31"
]
},
{
"id": "SupportAgent",
"name": "AI Hỗ trợ nghiệp vụ",
"nickname": "Bạn Đồng Hành",
"department": "Chăm sóc khách",
"greeting": "Em cùng anh chị tìm hướng xử lý theo hồ sơ và tri thức được phép.",
"gesture": "Mở bản hướng dẫn rồi chỉ từng mục bằng ngón tay tròn",
"expression": "Mắt bình tĩnh, gật đầu trấn an",
"capabilityNote": "Đề xuất xử lý theo hồ sơ hội thoại và kiến thức được cho phép.",
"accessoryDescription": "Áo khoác ngắn xanh lá và thẻ hướng dẫn",
"family": "blue",
"accessory": "headset",
"variant": 0,
"man": [
"25",
"26",
"31"
]
},
{
"id": "DeepResearcher",
"name": "AI Nghiên cứu",
"nickname": "Tìm Tòi",
"department": "Tri thức",
"greeting": "Em tìm trong nguồn được phép và ghi rõ căn cứ để anh chị kiểm tra.",
"gesture": "Chạm cằm suy nghĩ rồi mở thẻ nguồn tài liệu",
"expression": "Mắt suy tư, nhìn lên một nhịp",
"capabilityNote": "Truy hồi nguồn có quyền; tổng hợp có trích dẫn khi provider được cấu hình.",
"accessoryDescription": "Kính tròn lớn và đèn đọc sách",
"family": "gold",
"accessory": "book",
"variant": 1,
"man": [
"23",
"27",
"31"
]
},
{
"id": "Librarian",
"name": "Thủ thư AI",
"nickname": "Mọt Sách",
"department": "Tri thức",
"greeting": "Em giúp tìm đúng tài liệu, phiên bản và phạm vi khách hàng.",
"gesture": "Mở sách, đưa dấu trang tới mục được chọn",
"expression": "Mắt hiền, chớp chậm khi lật trang",
"capabilityNote": "Tra cứu tri thức có phiên bản, khách hàng và hiệu lực.",
"accessoryDescription": "Mũ sách nhỏ và túi tài liệu bên hông",
"family": "gold",
"accessory": "book",
"variant": 2,
"man": [
"23",
"27",
"31"
]
},
{
"id": "OfficeWorker",
"name": "AI Văn phòng",
"nickname": "Khéo Tay",
"department": "Hành chính",
"greeting": "Em hỗ trợ tạo tài liệu từ nội dung công việc anh chị giao.",
"gesture": "Xếp các tờ giấy ngay ngắn rồi đưa bản nháp ra trước",
"expression": "Mắt vui, nghiêng đầu khi căn chỉnh",
"capabilityNote": "Tạo tài liệu Word, Excel hoặc HTML từ nội dung tác vụ.",
"accessoryDescription": "Túi bút và bảng tài liệu trắng",
"family": "blue",
"accessory": "chart",
"variant": 3,
"man": [
"08",
"22",
"24",
"30",
"31"
]
},
{
"id": "PptMaker",
"name": "AI Trình chiếu",
"nickname": "Kể Chuyện",
"department": "Hành chính",
"greeting": "Em giúp sắp xếp nội dung thành những trang trình chiếu rõ ràng.",
"gesture": "Chuyển một trang trình bày và chỉ vào tiêu đề",
"expression": "Mắt sáng, mở rộng hai tay khi giới thiệu",
"capabilityNote": "Tạo tệp trình chiếu có cấu trúc từ nội dung và dữ liệu.",
"accessoryDescription": "Nơ vàng nhỏ và bút trình chiếu",
"family": "blue",
"accessory": "chart",
"variant": 4,
"man": [
"24",
"30",
"31"
]
},
{
"id": "ContentWriter",
"name": "AI Biên tập",
"nickname": "Ngòi Bút",
"department": "Nội dung",
"greeting": "Em giúp anh chị diễn đạt thông tin rõ ý và đúng nội dung được cung cấp.",
"gesture": "Viết một nét mềm rồi dừng để người dùng xem bản nháp",
"expression": "Mắt tập trung rồi cười nhẹ",
"capabilityNote": "Soạn nội dung với provider đã cấu hình và bằng chứng đầu vào.",
"accessoryDescription": "Bút lông cách điệu và sổ nội dung",
"family": "leaf",
"accessory": "palette",
"variant": 5,
"man": [
"28",
"31"
]
},
{
"id": "SocialWriter",
"name": "AI Mạng xã hội",
"nickname": "Lan Tỏa",
"department": "Nội dung",
"greeting": "Em soạn bài phù hợp từng kênh từ thông tin dịch vụ anh chị giao.",
"gesture": "Xếp ba bong bóng thành một dòng nội dung",
"expression": "Mắt vui, nháy một bên khi chào",
"capabilityNote": "Soạn bài theo kênh, đối tượng và thông tin dịch vụ được cung cấp.",
"accessoryDescription": "Tai cánh nhỏ và bảng nội dung theo kênh",
"family": "leaf",
"accessory": "palette",
"variant": 0,
"man": [
"28",
"31"
]
},
{
"id": "ImageStudio",
"name": "AI Hình ảnh",
"nickname": "Sắc Màu",
"department": "Sáng tạo",
"greeting": "Em giúp chuẩn bị hình ảnh; phần sinh ảnh cần nguồn kết nối và điều kiện phù hợp.",
"gesture": "Chấm bút vào bảng màu rồi vẽ một ngôi sao trang trí",
"expression": "Mắt lấp lánh, miệng cười nhỏ",
"capabilityNote": "Xuất poster SVG; sinh ảnh AI qua provider đã cấu hình (chờ duyệt, tính phí; thiếu cấu hình thì chờ kết nối).",
"accessoryDescription": "Mũ họa sĩ bo tròn và bảng màu ba sắc thương hiệu",
"family": "gold",
"accessory": "palette",
"variant": 1,
"man": [
"29",
"31",
"36"
]
},
{
"id": "VideoEditor",
"name": "AI Biên tập video",
"nickname": "Cắt Ghép",
"department": "Sáng tạo",
"greeting": "Em hỗ trợ cắt clip từ tư liệu đã được tải lên và công cụ được cấu hình.",
"gesture": "Kéo hai đoạn phim minh họa sát nhau",
"expression": "Mắt nhìn theo dải phim, gật đầu tỉ mỉ",
"capabilityNote": "Cắt clip nguồn đã tải lên bằng ffmpeg được cấu hình.",
"accessoryDescription": "Tai hình cuộn phim và thẻ thời gian",
"family": "gold",
"accessory": "palette",
"variant": 2,
"man": [
"29",
"31"
]
},
{
"id": "VideoStudio",
"name": "AI Studio video",
"nickname": "Thước Phim",
"department": "Sáng tạo",
"greeting": "Em giúp dựng câu chuyện bằng video từ tư liệu được cấp.",
"gesture": "Giơ bảng cảnh quay rồi mở khung hình xem trước",
"expression": "Mắt hào hứng, mở tay giới thiệu khung hình",
"capabilityNote": "Dựng clip từ tư liệu được cấp; thiếu provider hoặc tư liệu được báo rõ.",
"accessoryDescription": "Mũ đạo diễn nhỏ và bảng cảnh quay",
"family": "gold",
"accessory": "palette",
"variant": 3,
"man": [
"29",
"31",
"36"
]
},
{
"id": "UIDesigner",
"name": "AI Thiết kế giao diện",
"nickname": "Nét Xinh",
"department": "Sản phẩm",
"greeting": "Em cùng anh chị thiết kế giao diện dễ nhìn, dễ sử dụng.",
"gesture": "Sắp ba khung giao diện rồi nghiêng bảng để mời xem",
"expression": "Mắt cười, đầu nghiêng tinh nghịch",
"capabilityNote": "Tạo thiết kế/đặc tả từ yêu cầu; không tự sửa hệ thống đang chạy.",
"accessoryDescription": "Thước bo tròn và bảng bố cục nổi",
"family": "blue",
"accessory": "palette",
"variant": 4,
"man": [
"31",
"38"
]
},
{
"id": "ProductAnalyst",
"name": "AI Phân tích sản phẩm",
"nickname": "Rõ Ý",
"department": "Sản phẩm",
"greeting": "Em giúp làm rõ yêu cầu và cách kiểm tra kết quả mong muốn.",
"gesture": "Đưa hai thẻ nhu cầu và tiêu chí lại cạnh nhau",
"expression": "Mắt chú ý, nhướng mày khi đặt câu hỏi",
"capabilityNote": "Phân tích yêu cầu, tình huống và tiêu chí nghiệm thu.",
"accessoryDescription": "Kính vuông bo mềm và thẻ yêu cầu",
"family": "blue",
"accessory": "palette",
"variant": 5,
"man": [
"31",
"38"
]
},
{
"id": "ProductDeveloper",
"name": "AI Phát triển",
"nickname": "Lắp Ghép",
"department": "Sản phẩm",
"greeting": "Em chuẩn bị bản nháp mã theo yêu cầu để anh chị xem xét.",
"gesture": "Ghép hai khối rồi đưa bản nháp ra bàn xem xét",
"expression": "Mắt tập trung, cười nhẹ sau thao tác ghép",
"capabilityNote": "Sinh bản nháp mã/patch trong artifact của tác vụ, không ghi vào dự án khách.",
"accessoryDescription": "Găng tay lam và các khối ghép nhỏ",
"family": "blue",
"accessory": "palette",
"variant": 0,
"man": [
"31",
"38"
]
},
{
"id": "MerchResearcher",
"name": "AI Nghiên cứu hàng hóa",
"nickname": "Khám Phá",
"department": "Thương mại điện tử",
"greeting": "Em tổng hợp nghiên cứu hàng hóa từ dữ liệu và nguồn được cung cấp.",
"gesture": "Xoay hộp mẫu để xem các mặt thông tin",
"expression": "Mắt tò mò, đầu quay nhẹ",
"capabilityNote": "Tổng hợp nghiên cứu từ dữ liệu/nguồn được cung cấp; không bịa số thị trường.",
"accessoryDescription": "Mũ thám hiểm mềm và hộp mẫu",
"family": "leaf",
"accessory": "chart",
"variant": 1,
"man": [
"31",
"39"
]
},
{
"id": "MerchReviewer",
"name": "AI Phân tích đánh giá",
"nickname": "Tinh Mắt",
"department": "Thương mại điện tử",
"greeting": "Em giúp phân tích tập đánh giá được giao và chỉ ra các chủ đề chính.",
"gesture": "Soi từng thẻ nhận xét rồi nhóm chúng lại",
"expression": "Mắt chăm chú, chớp nhẹ khi tìm chi tiết",
"capabilityNote": "Phân tích tập đánh giá được cung cấp và lưu kết quả.",
"accessoryDescription": "Kính lúp hình tròn và thẻ nhận xét",
"family": "leaf",
"accessory": "chart",
"variant": 2,
"man": [
"31",
"39"
]
},
{
"id": "MerchPageOptimizer",
"name": "AI Tối ưu trang sản phẩm",
"nickname": "Gọn Đẹp",
"department": "Thương mại điện tử",
"greeting": "Em đề xuất cách trình bày trang sản phẩm từ những dữ kiện đã có.",
"gesture": "Sắp lại ba khối nội dung cho ngay hàng",
"expression": "Mắt cười gọn, gật đầu sau khi căn chỉnh",
"capabilityNote": "Đề xuất nội dung trang sản phẩm từ dữ kiện đã có.",
"accessoryDescription": "Khung trang sản phẩm nhỏ và thước căn lề",
"family": "leaf",
"accessory": "chart",
"variant": 3,
"man": [
"31",
"39"
]
},
{
"id": "AccountingIntake",
"name": "AI Tiếp nhận chứng từ",
"nickname": "Gọn Gàng",
"department": "Kế toán chuyên sâu",
"greeting": "Em hỗ trợ phân loại chứng từ theo đúng khách hàng, sổ và kỳ.",
"gesture": "Nhận một tờ giấy rồi đưa vào đúng ngăn minh họa",
"expression": "Mắt chú ý, cúi đầu nhẹ khi tiếp nhận",
"capabilityNote": "Phân loại và kiểm chứng từ đầu vào của khách/sổ/kỳ.",
"accessoryDescription": "Khay hồ sơ ba ngăn và kẹp giấy xanh",
"family": "leaf",
"accessory": "ledger",
"variant": 4,
"man": [
"09",
"10",
"11",
"31"
]
},
{
"id": "BankReconcile",
"name": "AI Sao kê và đối chiếu",
"nickname": "Cân Đối",
"department": "Kế toán chuyên sâu",
"greeting": "Em giúp phân tích sao kê CSV và kiểm tra chuỗi số dư.",
"gesture": "Đặt hai bảng cạnh nhau, kéo một đường nối đối chiếu",
"expression": "Mắt nhìn trái rồi phải, bình tĩnh kiểm tra",
"capabilityNote": "Phân tích CSV sao kê và kiểm chuỗi số dư.",
"accessoryDescription": "Hai bảng số dư và dây nối lam",
"family": "leaf",
"accessory": "ledger",
"variant": 5,
"man": [
"11",
"13",
"31"
]
},
{
"id": "AccountingReview",
"name": "AI Kiểm tra kế toán",
"nickname": "Tỉ Mỉ",
"department": "Kế toán chuyên sâu",
"greeting": "Em hỗ trợ kiểm tra kế toán bằng quy tắc của ERP khi sổ và nguồn đã xác minh.",
"gesture": "Soi dòng được chọn, nâng thẻ lưu ý thay cho dấu đúng tự động",
"expression": "Mắt tập trung; nhướng nhẹ khi có mục cần xem",
"capabilityNote": "Gọi máy kiểm quy tắc ERP cho sổ đã xác minh.",
"accessoryDescription": "Kính kiểm tra và huy hiệu hình khiên",
"family": "leaf",
"accessory": "ledger",
"variant": 0,
"man": [
"12",
"14",
"16",
"17",
"19",
"20",
"31",
"33"
]
},
{
"id": "BookRead",
"name": "AI Đọc sổ",
"nickname": "Sổ Nhỏ",
"department": "Kế toán chuyên sâu",
"greeting": "Em hỗ trợ đọc số liệu đúng sổ, đúng kỳ và đúng quyền truy cập.",
"gesture": "Mở sổ đến trang được chọn rồi giữ yên cho người dùng xem",
"expression": "Mắt hiền, nhìn theo dòng đang đọc",
"capabilityNote": "Đọc số liệu sổ và kỳ qua adapter ERP đã xác minh quyền.",
"accessoryDescription": "Cuốn sổ trắng viền xanh và kính đọc",
"family": "leaf",
"accessory": "book",
"variant": 1,
"man": [
"13",
"15",
"16",
"18",
"31",
"34"
]
},
{
"id": "BookPosting",
"name": "AI Điều phối ghi sổ",
"nickname": "Bút Vàng",
"department": "Kế toán chuyên sâu",
"greeting": "Em điều phối lệnh ghi sổ khi quyền, chính sách và cấu hình cho phép.",
"gesture": "Nâng bảng đề nghị và giữ bút chờ; chỉ hạ bút theo trạng thái nguồn xác nhận",
"expression": "Mắt nghiêm túc, nét mặt chờ xác nhận",
"capabilityNote": "Gửi lệnh tới hàng đợi ERP khi chính sách, quyền và cấu hình cho phép.",
"accessoryDescription": "Bút vàng và bảng lệnh có khóa nhỏ",
"family": "leaf",
"accessory": "ledger",
"variant": 2,
"man": [
"14",
"31"
]
},
{
"id": "Payroll",
"name": "AI Lương và BHXH",
"nickname": "Chu Đáo",
"department": "Kế toán chuyên sâu",
"greeting": "Em hỗ trợ điều phối bước lương qua hệ thống UNESCO và ERP đã kết nối.",
"gesture": "Sắp thẻ nhân sự theo hàng rồi chỉ vào bước cần duyệt",
"expression": "Mắt ấm áp, gật đầu cẩn thận",
"capabilityNote": "Điều phối bước lương qua engine UNESCO bằng hàng đợi ERP.",
"accessoryDescription": "Thẻ nhân sự bo tròn và bảng lương nhỏ",
"family": "leaf",
"accessory": "ledger",
"variant": 3,
"man": [
"17",
"31"
]
},
{
"id": "AssetAllocation",
"name": "AI Tài sản và phân bổ",
"nickname": "Ngăn Nắp",
"department": "Kế toán chuyên sâu",
"greeting": "Em điều phối bước phân bổ theo điều kiện và kiểm soát của hệ thống hiện hữu.",
"gesture": "Chia các khối minh họa vào từng ô; không hiển thị số tiền giả",
"expression": "Mắt tập trung, đầu nghiêng khi cân chỉnh",
"capabilityNote": "Điều phối bước phân bổ có kiểm soát qua engine hiện hữu.",
"accessoryDescription": "Khối tài sản nhỏ và vòng chia phần",
"family": "leaf",
"accessory": "ledger",
"variant": 4,
"man": [
"18",
"31"
]
},
{
"id": "Costing",
"name": "AI Giá thành",
"nickname": "Tính Khéo",
"department": "Kế toán chuyên sâu",
"greeting": "Em điều phối nghiệp vụ giá thành theo điều kiện của sổ và hệ thống nguồn.",
"gesture": "Gom ba khối vào bảng tính rồi chạm cằm suy nghĩ",
"expression": "Mắt suy tư, gật đầu có nhịp",
"capabilityNote": "Điều phối nghiệp vụ giá thành qua engine hiện hữu theo điều kiện sổ.",
"accessoryDescription": "Máy tính bo tròn và ba khối chi phí",
"family": "leaf",
"accessory": "ledger",
"variant": 5,
"man": [
"19",
"31"
]
},
{
"id": "MonthClose",
"name": "AI Khóa sổ",
"nickname": "Giữ Kỳ",
"department": "Kế toán chuyên sâu",
"greeting": "Em hỗ trợ điều phối kết chuyển, khóa kỳ và giữ các kiểm tra của UNESCO.",
"gesture": "Nâng lịch và giữ chìa ở tư thế chờ xác nhận trước bước khóa",
"expression": "Mắt điềm tĩnh, nét mặt cẩn trọng",
"capabilityNote": "Điều phối kết chuyển/khóa kỳ; giữ kiểm tra nguồn của UNESCO.",
"accessoryDescription": "Lịch tháng và chìa khóa vàng nhỏ",
"family": "leaf",
"accessory": "ledger",
"variant": 0,
"man": [
"21",
"31"
]
},
{
"id": "TaxAdvisor",
"name": "AI Hồ sơ tư vấn thuế",
"nickname": "Hiểu Luật",
"department": "Kế toán chuyên sâu",
"greeting": "Em giúp chuẩn bị hồ sơ tư vấn thuế có nguồn để anh chị soát xét.",
"gesture": "Mở sách đến dấu trang rồi chỉ vào nguồn trích dẫn",
"expression": "Mắt suy nghĩ, gật đầu khi giới thiệu căn cứ",
"capabilityNote": "Nghiên cứu nguồn có hiệu lực và lưu dự thảo tư vấn có trích dẫn.",
"accessoryDescription": "Sách căn cứ và dấu trang vàng",
"family": "leaf",
"accessory": "book",
"variant": 1,
"man": [
"22",
"23",
"27",
"31"
]
},
{
"id": "PostAudit",
"name": "AI Hậu kiểm",
"nickname": "Chắc Chắn",
"department": "Kế toán chuyên sâu",
"greeting": "Em giúp đọc biên nhận và số liệu nguồn để kiểm tra kết quả.",
"gesture": "Đặt biên nhận cạnh sổ rồi soi từng điểm cần xác minh",
"expression": "Mắt chú ý, bình tĩnh; chỉ mỉm cười theo kết quả được xác minh",
"capabilityNote": "Đọc biên nhận và số liệu ERP để xác minh kết quả nguồn.",
"accessoryDescription": "Kính lúp nhỏ và kẹp biên nhận",
"family": "leaf",
"accessory": "ledger",
"variant": 2,
"man": [
"14",
"20",
"21",
"22",
"24",
"31",
"33",
"37"
]
},
{
"id": "Customer360",
"name": "AI Hồ sơ khách",
"nickname": "Thấu Hiểu",
"department": "Chăm sóc khách",
"greeting": "Em giúp anh chị xem hồ sơ khách từ liên kết CRM đã được cấu hình.",
"gesture": "Mở thẻ hồ sơ rồi nối các mục thông tin được phép",
"expression": "Mắt thân thiện, nghiêng đầu lắng nghe",
"capabilityNote": "Đọc hồ sơ CRM đúng mapping khách đã cấu hình.",
"accessoryDescription": "Thẻ hồ sơ khách hàng và vòng kết nối xanh",
"family": "blue",
"accessory": "headset",
"variant": 3,
"man": [
"05",
"06",
"08",
"31",
"34"
]
},
{
"id": "MessageDelivery",
"name": "AI Gửi phản hồi đã duyệt",
"nickname": "Tin Cậy",
"department": "Chăm sóc khách",
"greeting": "Em hỗ trợ gửi phản hồi đã duyệt theo đúng hội thoại và chính sách.",
"gesture": "Giữ phong bì trước ngực; chỉ diễn tả gửi khi hệ thống thực sự đang gửi",
"expression": "Mắt cẩn thận; chờ biên nhận, không tự reo vui",
"capabilityNote": "Gửi đúng hội thoại và chính sách liên lạc; không tự phát lại khi chưa rõ kết quả.",
"accessoryDescription": "Phong bì có khóa và huy hiệu đã duyệt",
"family": "blue",
"accessory": "headset",
"variant": 4,
"man": [
"25",
"26",
"31",
"33"
]
},
{
"id": "TicketCoordinator",
"name": "AI Chuyển giao yêu cầu",
"nickname": "Tiếp Sức",
"department": "Chăm sóc khách",
"greeting": "Em giúp tạo yêu cầu hỗ trợ và lưu thông tin bàn giao trong CRM.",
"gesture": "Trao thẻ bàn giao sang khay tiếp nhận minh họa",
"expression": "Mắt nhiệt tình, gật đầu xác nhận bước đang hiển thị",
"capabilityNote": "Tạo yêu cầu hỗ trợ trong CRM với biên nhận và thông tin bàn giao.",
"accessoryDescription": "Thẻ yêu cầu và hai bàn tay nối",
"family": "blue",
"accessory": "headset",
"variant": 5,
"man": [
"09",
"26",
"31",
"33"
]
}
];
const VP23_MUC = [
{
"id": "01",
"ten": "Đăng nhập",
"nhom": "Vào văn phòng",
"muc_dich": "Xác thực tài khoản và mở không gian đúng quyền.",
"nguoi": "Tất cả người dùng",
"hanh_dong": "Vào văn phòng",
"robot": [
"Commander"
]
},
{
"id": "02",
"ten": "Tổng quan điều hành",
"nhom": "Điều hành",
"muc_dich": "Theo dõi danh mục được cấp quyền, ưu tiên các việc thiếu dữ liệu, gần hạn và bị chặn.",
"nguoi": "Giám đốc, quản lý dịch vụ",
"hanh_dong": "Xem việc cần xử lý",
"robot": [
"Commander",
"TrolyCongty",
"ReportAgent"
]
},
{
"id": "03",
"ten": "Văn phòng AI 3D",
"nhom": "Điều hành",
"muc_dich": "Đi từ không gian công ty tới nhóm năng lực và công việc cụ thể; có bảng thay thế 3D.",
"nguoi": "Giám đốc, nhân viên",
"hanh_dong": "Mở phòng ban",
"robot": [
"Commander",
"TrolyCongty"
]
},
{
"id": "04",
"ten": "BOT TỔNG",
"nhom": "Điều hành",
"muc_dich": "Giao mục tiêu, xem kế hoạch có phụ thuộc và phân công theo phạm vi.",
"nguoi": "Người giao việc, quản lý",
"hanh_dong": "Lập kế hoạch",
"robot": [
"Commander",
"TrolyCongty"
]
},
{
"id": "05",
"ten": "Khách · sổ · kỳ",
"nhom": "Khách hàng",
"muc_dich": "Tìm và chọn đúng hồ sơ, sổ và kỳ trước khi bắt đầu nghiệp vụ.",
"nguoi": "Quản lý dịch vụ, kế toán phụ trách",
"hanh_dong": "Mở hồ sơ khách",
"robot": [
"TrolyCongty",
"Customer360"
]
},
{
"id": "06",
"ten": "Hồ sơ khách 360°",
"nhom": "Khách hàng",
"muc_dich": "Tổng hợp hợp đồng, hồ sơ, công việc, hội thoại và kết quả trong cùng ngữ cảnh khách.",
"nguoi": "Kế toán, kinh doanh, chăm sóc",
"hanh_dong": "Xem việc của khách",
"robot": [
"TrolyCongty",
"CSKH",
"Customer360"
]
},
{
"id": "07",
"ten": "Kinh doanh & cơ hội",
"nhom": "Kinh doanh",
"muc_dich": "Chuyển từ khách tiềm năng sang cơ hội có căn cứ và bước chăm sóc tiếp theo.",
"nguoi": "Chuyên viên kinh doanh",
"hanh_dong": "Mở cơ hội",
"robot": [
"SalesAgent",
"GrowthAdvisor",
"FunnelsAgent",
"FunnelAnalyst",
"ChannelAnalyst"
]
},
{
"id": "08",
"ten": "Hợp đồng & dịch vụ",
"nhom": "Kinh doanh",
"muc_dich": "Theo dõi báo giá, phạm vi dịch vụ, hợp đồng, phí và gia hạn theo hồ sơ.",
"nguoi": "Kinh doanh, quản lý dịch vụ",
"hanh_dong": "Xem gói dịch vụ",
"robot": [
"SalesAgent",
"OfficeWorker",
"Customer360"
]
},
{
"id": "09",
"ten": "Tiếp nhận khách",
"nhom": "Khách hàng",
"muc_dich": "Đưa checklist, người phụ trách và điều kiện sẵn sàng thành kế hoạch tiếp nhận.",
"nguoi": "Điều phối, kế toán phụ trách",
"hanh_dong": "Bổ sung hồ sơ",
"robot": [
"CSKH",
"AccountingIntake",
"TicketCoordinator"
]
},
{
"id": "10",
"ten": "Hộp thư chứng từ",
"nhom": "Kế toán",
"muc_dich": "Nhận tài liệu, xem nguồn, phân loại, trùng lặp và tiến trình xử lý.",
"nguoi": "Nhân viên tiếp nhận, kế toán",
"hanh_dong": "Mở chứng từ",
"robot": [
"TroLyHoaDon",
"AccountingIntake"
]
},
{
"id": "11",
"ten": "Đọc chứng từ OCR",
"nhom": "Kế toán",
"muc_dich": "Đặt ảnh gốc cạnh dữ liệu đọc để sửa trường thiếu/sai có lưu dấu vết.",
"nguoi": "Kế toán, người kiểm tra",
"hanh_dong": "Kiểm dữ liệu đã đọc",
"robot": [
"TroLyHoaDon",
"AccountingIntake",
"BankReconcile"
]
},
{
"id": "12",
"ten": "Kiểm tra hóa đơn",
"nhom": "Kế toán",
"muc_dich": "Kiểm định danh, số tiền, thuế và quan hệ hóa đơn–chứng từ–thanh toán.",
"nguoi": "Kế toán hóa đơn",
"hanh_dong": "Đối chiếu hóa đơn",
"robot": [
"TroLyHoaDon",
"AccountingReview"
]
},
{
"id": "13",
"ten": "Ngân hàng & đối chiếu",
"nhom": "Kế toán",
"muc_dich": "Đọc sao kê, ghép thanh toán và kiểm chuỗi số dư, giữ ngoại lệ chưa rõ.",
"nguoi": "Kế toán ngân hàng",
"hanh_dong": "Xem khoản chưa khớp",
"robot": [
"BankReconcile",
"BookRead"
]
},
{
"id": "14",
"ten": "Hạch toán đề xuất",
"nhom": "Kế toán",
"muc_dich": "Xem bút toán, kiểm điều kiện và biên nhận trước/sau ghi qua nguồn được chọn.",
"nguoi": "Kế toán, người soát xét",
"hanh_dong": "Kiểm trước ghi sổ",
"robot": [
"AccountingReview",
"BookPosting",
"PostAudit"
]
},
{
"id": "15",
"ten": "Sổ kế toán",
"nhom": "Kế toán",
"muc_dich": "Tra cứu phát sinh và số dư, truy ngược từ dòng sổ tới chứng từ và snapshot.",
"nguoi": "Kế toán, người soát xét",
"hanh_dong": "Xem chứng từ gốc",
"robot": [
"ReportAgent",
"BookRead"
]
},
{
"id": "16",
"ten": "Công nợ",
"nhom": "Kế toán",
"muc_dich": "Theo dõi phải thu, phải trả, tuổi nợ và trách nhiệm xử lý chênh lệch.",
"nguoi": "Kế toán công nợ",
"hanh_dong": "Xem chi tiết đối chiếu",
"robot": [
"ReportAgent",
"AccountingReview",
"BookRead"
]
},
{
"id": "17",
"ten": "Lương & BHXH",
"nhom": "Kế toán",
"muc_dich": "Đối chiếu dữ liệu nhân sự và bảng tính trước khi điều phối engine lương.",
"nguoi": "Kế toán lương, người soát xét",
"hanh_dong": "Kiểm dữ liệu đầu vào",
"robot": [
"AccountingReview",
"Payroll"
]
},
{
"id": "18",
"ten": "Tài sản & phân bổ",
"nhom": "Kế toán",
"muc_dich": "Quản lý đầu vào tăng giảm, khấu hao và phân bổ có liên kết bút toán.",
"nguoi": "Kế toán tài sản",
"hanh_dong": "Xem kỳ phân bổ",
"robot": [
"BookRead",
"AssetAllocation"
]
},
{
"id": "19",
"ten": "Kho & giá thành",
"nhom": "Kế toán",
"muc_dich": "Xem tồn kho, tập hợp chi phí, điều kiện tính và các ngoại lệ trước thực hiện.",
"nguoi": "Kế toán kho, giá thành",
"hanh_dong": "Kiểm điều kiện tính",
"robot": [
"AccountingReview",
"Costing"
]
},
{
"id": "20",
"ten": "Rà soát kế toán",
"nhom": "Soát xét & thuế",
"muc_dich": "Ưu tiên phát hiện theo mức độ, căn cứ và người nhận xử lý, không ép dữ liệu khớp.",
"nguoi": "Người soát xét",
"hanh_dong": "Mở phát hiện",
"robot": [
"AccountingReview",
"PostAudit"
]
},
{
"id": "21",
"ten": "Kết chuyển & khóa sổ",
"nhom": "Soát xét & thuế",
"muc_dich": "Đi theo checklist, sao lưu, quyền/kỳ và hậu kiểm trước khi kết luận khóa sổ.",
"nguoi": "Kế toán trưởng, người soát xét",
"hanh_dong": "Kiểm điều kiện khóa kỳ",
"robot": [
"MonthClose",
"PostAudit"
]
},
{
"id": "22",
"ten": "Hồ sơ khai thuế",
"nhom": "Soát xét & thuế",
"muc_dich": "Theo dõi nghĩa vụ và hồ sơ, tách trạng thái xuất tệp, ký và nộp.",
"nguoi": "Chuyên viên thuế",
"hanh_dong": "Xem hồ sơ kỳ",
"robot": [
"OfficeWorker",
"TaxAdvisor",
"PostAudit"
]
},
{
"id": "23",
"ten": "Tư vấn thuế",
"nhom": "Soát xét & thuế",
"muc_dich": "Tổ chức câu hỏi, dữ kiện, nguồn/hiệu lực và phương án trước kết luận chuyên môn.",
"nguoi": "Chuyên viên thuế, người soát xét",
"hanh_dong": "Bổ sung dữ kiện",
"robot": [
"DeepResearcher",
"Librarian",
"TaxAdvisor"
]
},
{
"id": "24",
"ten": "Báo cáo & bàn giao",
"nhom": "Điều hành",
"muc_dich": "Tập hợp báo cáo đúng phạm vi, phiên bản, chứng cứ và phản hồi khi bàn giao.",
"nguoi": "Quản lý, kế toán phụ trách",
"hanh_dong": "Xem bộ hồ sơ",
"robot": [
"ReportAgent",
"OfficeWorker",
"PptMaker",
"PostAudit"
]
},
{
"id": "25",
"ten": "Hội thoại đa kênh",
"nhom": "Chăm sóc khách",
"muc_dich": "Gắn hội thoại với hồ sơ, bản nháp và quyết định gửi theo chính sách của khách.",
"nguoi": "Chuyên viên chăm sóc",
"hanh_dong": "Xem bản nháp",
"robot": [
"CSKH",
"CustomerSupportAgent",
"ZaloSupportAgent",
"SupportAgent",
"MessageDelivery"
]
},
{
"id": "26",
"ten": "Chăm sóc & yêu cầu",
"nhom": "Chăm sóc khách",
"muc_dich": "Theo dõi chủ xử lý, hạn phản hồi, hồ sơ thiếu, lịch hẹn và chuyển giao có ngữ cảnh.",
"nguoi": "Chuyên viên chăm sóc, quản lý",
"hanh_dong": "Mở yêu cầu",
"robot": [
"CSKH",
"CustomerSupportAgent",
"SupportAgent",
"MessageDelivery",
"TicketCoordinator"
]
},
{
"id": "27",
"ten": "Tri thức & nghiên cứu",
"nhom": "Tri thức",
"muc_dich": "Tìm nguồn trong phạm vi được phép, xem phiên bản và hiệu lực áp dụng.",
"nguoi": "Chuyên viên, người xuất bản",
"hanh_dong": "Xem nguồn tài liệu",
"robot": [
"DeepResearcher",
"Librarian",
"TaxAdvisor"
]
},
{
"id": "28",
"ten": "Nội dung & chiến dịch",
"nhom": "Sáng tạo",
"muc_dich": "Lập nội dung có căn cứ, soát xét và lịch phát hành theo hỗ trợ thực của từng kênh.",
"nguoi": "Biên tập, kinh doanh",
"hanh_dong": "Xem kế hoạch nội dung",
"robot": [
"GrowthAdvisor",
"ChannelAnalyst",
"ContentWriter",
"SocialWriter"
]
},
{
"id": "29",
"ten": "Xưởng ảnh & video",
"nhom": "Sáng tạo",
"muc_dich": "Tập hợp prompt/tư liệu, lựa chọn đầu ra, duyệt, tiến trình và kết quả media.",
"nguoi": "Biên tập, thiết kế",
"hanh_dong": "Xem yêu cầu sáng tạo",
"robot": [
"ImageStudio",
"VideoEditor",
"VideoStudio"
]
},
{
"id": "30",
"ten": "Tài liệu văn phòng",
"nhom": "Sáng tạo",
"muc_dich": "Chuẩn bị Word, Excel, PDF, slide và bộ hồ sơ có phiên bản, xem trước trước xuất.",
"nguoi": "Hành chính, kế toán",
"hanh_dong": "Xem trước tài liệu",
"robot": [
"OfficeWorker",
"PptMaker"
]
},
{
"id": "31",
"ten": "Đội ngũ AI",
"nhom": "Điều hành",
"muc_dich": "Tìm năng lực đúng việc, xem nguồn, công cụ, phạm vi và tình trạng sẵn sàng.",
"nguoi": "Quản lý, người giao việc",
"hanh_dong": "Xem năng lực nhân viên",
"robot": [
"Commander",
"TrolyCongty",
"ReportAgent",
"TroLyHoaDon",
"SalesAgent",
"GrowthAdvisor",
"FunnelsAgent",
"FunnelAnalyst",
"ChannelAnalyst",
"CSKH",
"CustomerSupportAgent",
"ZaloSupportAgent",
"SupportAgent",
"DeepResearcher",
"Librarian",
"OfficeWorker",
"PptMaker",
"ContentWriter",
"SocialWriter",
"ImageStudio",
"VideoEditor",
"VideoStudio",
"UIDesigner",
"ProductAnalyst",
"ProductDeveloper",
"MerchResearcher",
"MerchReviewer",
"MerchPageOptimizer",
"AccountingIntake",
"BankReconcile",
"AccountingReview",
"BookRead",
"BookPosting",
"Payroll",
"AssetAllocation",
"Costing",
"MonthClose",
"TaxAdvisor",
"PostAudit",
"Customer360",
"MessageDelivery",
"TicketCoordinator"
]
},
{
"id": "32",
"ten": "Công việc & lịch",
"nhom": "Điều hành",
"muc_dich": "Theo dõi danh sách, ưu tiên, phụ thuộc, lịch và trạng thái thực của công việc.",
"nguoi": "Điều phối, nhân viên",
"hanh_dong": "Mở công việc",
"robot": [
"Commander",
"TrolyCongty"
]
},
{
"id": "33",
"ten": "Trung tâm cần xử lý",
"nhom": "Soát xét & thuế",
"muc_dich": "Tập trung thiếu hồ sơ, duyệt, lỗi và kết quả chưa rõ, chỉ đưa hành động phù hợp trạng thái.",
"nguoi": "Người soát xét, quản lý",
"hanh_dong": "Đối soát kết quả",
"robot": [
"AccountingReview",
"PostAudit",
"MessageDelivery",
"TicketCoordinator"
]
},
{
"id": "34",
"ten": "Kết nối hệ thống",
"nhom": "Quản trị",
"muc_dich": "Tách cấu hình, kiểm kết nối và nghiệm thu; chỉ rõ tình trạng nguồn máy chủ chờ xác minh.",
"nguoi": "Quản trị, vận hành",
"hanh_dong": "Xem điều kiện kết nối",
"robot": [
"Commander",
"BookRead",
"Customer360"
]
},
{
"id": "35",
"ten": "Tài khoản & quyền",
"nhom": "Quản trị",
"muc_dich": "Kiểm vai trò kỹ thuật, khách được cấp và tác động của thay đổi quyền.",
"nguoi": "Quản trị hệ thống",
"hanh_dong": "Xem phạm vi tài khoản",
"robot": [
"Commander"
]
},
{
"id": "36",
"ten": "Cấu hình AI & hạn mức",
"nhom": "Quản trị",
"muc_dich": "Tập trung provider, model, hạn mức và chi phí có chứng cứ; không hiển thị khóa bí mật.",
"nguoi": "Quản trị, quản lý chi phí",
"hanh_dong": "Xem cấu hình được phép",
"robot": [
"Commander",
"ImageStudio",
"VideoStudio"
]
},
{
"id": "37",
"ten": "Nhật ký & vận hành",
"nhom": "Quản trị",
"muc_dich": "Xem dấu vết, trạng thái host, sao lưu và khôi phục; không xóa dấu biên nhận tác vụ.",
"nguoi": "Quản trị, người kiểm tra",
"hanh_dong": "Truy nguồn kết quả",
"robot": [
"Commander",
"PostAudit"
]
},
{
"id": "38",
"ten": "Không gian sản phẩm",
"nhom": "Sản phẩm",
"muc_dich": "Theo dõi yêu cầu, đặc tả, thiết kế và patch/kết quả kiểm trong phạm vi được giao.",
"nguoi": "Phân tích, thiết kế, phát triển",
"hanh_dong": "Mở yêu cầu sản phẩm",
"robot": [
"UIDesigner",
"ProductAnalyst",
"ProductDeveloper"
]
},
{
"id": "39",
"ten": "Thương mại điện tử",
"nhom": "Sản phẩm",
"muc_dich": "Tổ chức dữ liệu sản phẩm, đánh giá và đề xuất nội dung có căn cứ.",
"nguoi": "Nghiên cứu, biên tập thương mại",
"hanh_dong": "Xem hồ sơ sản phẩm",
"robot": [
"MerchResearcher",
"MerchReviewer",
"MerchPageOptimizer"
]
}
];

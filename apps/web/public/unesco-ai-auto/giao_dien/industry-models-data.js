/* Industry models for the public UNESCO website. */
window.UNESCO_AI_MODELS = [
  {
    "id": "dich-vu-ke-toan",
    "title": "Mô hình AI cho doanh nghiệp dịch vụ kế toán",
    "shortTitle": "Dịch vụ kế toán",
    "eyebrow": "UNESCO AI · Quy trình điều phối và kiểm soát chất lượng",
    "intro": "Kết nối khách hàng, chứng từ, điều phối, xử lý nghiệp vụ và bàn giao trong một quy trình có kiểm soát. Mỗi công việc gắn với đúng khách hàng, sổ, kỳ, người phụ trách và phiên bản hồ sơ; AI hỗ trợ chuẩn bị, rà soát, nhắc việc, còn người có thẩm quyền quyết định kết quả được chấp nhận.",
    "fit": [
      "Công ty dịch vụ kế toán quản lý nhiều khách hàng và kỳ dịch vụ.",
      "Nhóm kế toán cần phân công rõ, theo dõi tiến độ và hồ sơ còn thiếu.",
      "Đơn vị cần truy vết kết quả, căn cứ soát xét và người phê duyệt."
    ],
    "stages": [
      {
        "title": "1. Khách · sổ · kỳ",
        "work": "Chọn khách hàng, bộ sổ và kỳ; kiểm phạm vi hợp đồng; đối chiếu chứng từ đã nhận và chuyển phạm vi được xác nhận cho điều hành.",
        "ai": "Tóm tắt phạm vi dịch vụ, phân loại hồ sơ và nhắc tài liệu còn thiếu hoặc nghi trùng để nhân viên kiểm tra.",
        "output": "Đúng khách, sổ, kỳ và danh sách công việc, hồ sơ cần bổ sung.",
        "owner": "Phụ trách khách hàng, nhân viên tiếp nhận."
      },
      {
        "title": "2A. BOT TỔNG điều hành",
        "work": "Chuyển phạm vi thành danh sách việc, hạn nội bộ, quan hệ phụ thuộc và người nhận; chỉ giao nhiệm vụ khi đầu vào cần thiết đã sẵn sàng.",
        "ai": "Gợi ý phân công theo năng lực và tải công việc, nhắc quá hạn, tổng hợp các việc đang chờ người hoặc hồ sơ.",
        "output": "Kế hoạch có chủ việc, hạn và điều kiện hoàn thành.",
        "owner": "Quản lý nhóm, người điều phối."
      },
      {
        "title": "2B. Công việc & lịch",
        "work": "Giao BOT và người phụ trách, đặt thời hạn, điều kiện đầu vào và quan hệ phụ thuộc; gửi nghĩa vụ, hạn và lần chạy cho bước kiểm soát.",
        "ai": "Gợi ý lịch thực hiện, phát hiện xung đột, nhắc việc chậm và tổng hợp các nhiệm vụ đang chờ xử lý.",
        "output": "Danh sách việc có người nhận, hạn và căn cứ theo dõi.",
        "owner": "Quản lý dịch vụ, người điều phối."
      },
      {
        "title": "3. BOT nghiệp vụ",
        "work": "Thực hiện hạch toán, đối chiếu và lập dự thảo trong phạm vi được giao. Lưu chứng từ nguồn, quy tắc áp dụng, kết quả và điểm chưa thống nhất.",
        "ai": "Đề xuất phân loại, hướng xử lý và nội dung giải thích kèm căn cứ; đánh dấu tình huống chưa đủ thông tin để người phụ trách kiểm tra.",
        "output": "Kết quả dự thảo và bộ bằng chứng đối chiếu.",
        "owner": "Kế toán phụ trách, người thực hiện nghiệp vụ."
      },
      {
        "title": "4. Soát xét & thuế",
        "work": "Rà số liệu với chứng từ, công nợ và sổ cái; kiểm điều kiện cuối kỳ; đối chiếu hồ sơ khai thuế với sổ trước khi chuyển kiểm soát.",
        "ai": "Gợi ý điểm cần soát xét, phát hiện chỉ tiêu không khớp và tổng hợp hồ sơ cùng căn cứ để kế toán kiểm tra.",
        "output": "Hồ sơ soát xét gắn khách, kỳ, phiên bản và bằng chứng đối chiếu.",
        "owner": "Kế toán phụ trách, người soát xét."
      },
      {
        "title": "5. BOT kiểm soát chất lượng",
        "work": "Rà tính đầy đủ, nhất quán giữa chứng từ, sổ và báo cáo theo bộ tiêu chí đã duyệt; kiểm tra đúng phiên bản trước khi chuyển tiếp.",
        "ai": "Khoanh vùng chênh lệch, gom vấn đề theo nguyên nhân, đề xuất thứ tự xử lý. Thiếu hồ sơ chuyển qua Trung tâm cần xử lý về Khách · sổ · kỳ để bổ sung; sai kết quả chuyển về Công việc & lịch để giao lại và kiểm tra lại.",
        "output": "Danh sách kiểm tra, vấn đề tồn đọng hoặc hồ sơ đủ điều kiện trình duyệt.",
        "owner": "Người soát xét, kế toán trưởng."
      },
      {
        "title": "6. Người có quyền duyệt",
        "work": "Giám đốc, kế toán trưởng hoặc người được phân quyền xem kết quả và căn cứ đúng phiên bản; chấp nhận hoặc trả lại kèm lý do.",
        "ai": "Tóm tắt điểm cần chú ý và dẫn tới bằng chứng để người duyệt quyết định; không tự ký hay thay người phê duyệt.",
        "output": "Quyết định có người duyệt, thời điểm và phiên bản rõ ràng.",
        "owner": "Người được phân quyền phê duyệt theo loại công việc."
      },
      {
        "title": "7. Báo cáo & bàn giao",
        "work": "Tập hợp kết quả đã duyệt đúng phạm vi, lưu biên nhận và phản hồi khách hàng. Công việc gửi hoặc nộp hồ sơ chỉ thực hiện theo quyền và bước xác nhận tương ứng.",
        "ai": "Soạn danh mục bàn giao, tổng hợp tiến độ và nhắc phần còn thiếu; hỗ trợ truy lại bản đã giao khi khách phản hồi.",
        "output": "Bộ bàn giao đã duyệt, biên nhận và nhật ký kết thúc.",
        "owner": "Phụ trách dịch vụ, người được giao bàn giao."
      }
    ],
    "controls": [
      "Phân quyền theo khách hàng và nhiệm vụ; chỉ truy cập hồ sơ trong phạm vi được giao.",
      "Mỗi đề xuất gắn chứng từ, sổ, kỳ, nguồn dữ liệu và phiên bản để người kiểm tra truy vết.",
      "Kết quả thay đổi sau khi duyệt phải được kiểm tra và trình duyệt lại theo quy trình.",
      "Trung tâm cần xử lý ghi rõ vấn đề, người nhận, hạn và bằng chứng khắc phục; không chuyển tiếp khi chưa đủ điều kiện."
    ],
    "data": [
      "Hợp đồng, phạm vi dịch vụ và danh mục công việc theo kỳ.",
      "Danh mục khách hàng, sổ và quyền của từng người.",
      "Hóa đơn, dữ liệu ngân hàng, tài liệu và chứng từ nguồn.",
      "Kết quả đối chiếu, bộ tiêu chí kiểm tra và lịch sử phiên bản.",
      "Kế hoạch, nhật ký xử lý, quyết định duyệt và biên nhận bàn giao."
    ],
    "metrics": [
      "Tỷ lệ công việc hoàn thành đúng hạn đã thống nhất.",
      "Số hồ sơ thiếu, việc chờ người và tuổi của vấn đề chưa xử lý.",
      "Tỷ lệ hồ sơ được chấp nhận ở lần soát xét đầu tiên.",
      "Thời gian từ đủ đầu vào đến bàn giao; số kết quả phải điều chỉnh sau duyệt."
    ],
    "scenario": {
      "title": "Ví dụ minh họa: một khoản ngân hàng chưa có căn cứ",
      "before": "Dòng tiền đã nhận nhưng chứng từ liên quan chưa có; công việc bị trao đổi nhiều lần mà chưa rõ người bổ sung.",
      "withAI": "AI gắn khoản cần kiểm tra với đúng khách và kỳ, nêu phần hồ sơ thiếu và nhắc người phụ trách; khi bổ sung, công việc quay lại đối chiếu.",
      "decision": "Kế toán xác nhận căn cứ; người soát xét kiểm tra lại; người có quyền duyệt bản kết quả mới trước khi bàn giao."
    },
    "rollout": [
      "Chọn một nhóm khách hàng và một kỳ; chuẩn hóa phạm vi, danh mục và quyền truy cập.",
      "Thử tiếp nhận, nhắc việc và rà soát trên dữ liệu được kiểm tra; đối chiếu gợi ý AI với kết luận của người phụ trách.",
      "Theo dõi chất lượng cảnh báo, thời gian xử lý và hồ sơ bị trả; hoàn thiện quy tắc trước khi mở rộng."
    ],
    "image": "giao_dien/mo-hinh-ai/dich-vu-ke-toan.png",
    "width": 1583,
    "height": 993,
    "alt": "Sơ đồ AI dịch vụ kế toán gồm bảy bước từ xác nhận phạm vi đến bàn giao, có nhánh bổ sung hồ sơ, kiểm tra lại và người phê duyệt.",
    "caption": "Sơ đồ định hướng áp dụng AI cho doanh nghiệp dịch vụ kế toán."
  },
  {
    "id": "thuong-mai",
    "title": "Quy trình thương mại có AI",
    "shortTitle": "Thương mại",
    "eyebrow": "UNESCO AI · MÔ HÌNH ĐỀ XUẤT",
    "intro": "Mô hình đề xuất kết nối mua, kho, giá bán, giao nhận và thu tiền để theo dõi lãi lỗ theo đơn, mặt hàng, kênh. AI gợi ý; nhân viên kiểm tra và người có quyền phê duyệt. Phạm vi triển khai cần xác nhận riêng.",
    "fit": [
      "Doanh nghiệp bán sỉ cho đại lý và bán lẻ tại quầy, online.",
      "Đơn vị có nhiều bảng giá, chiết khấu theo nhóm khách.",
      "Kinh doanh cần theo dõi lợi nhuận sau ưu đãi, đổi trả và chi phí."
    ],
    "stages": [
      {
        "title": "Mua hàng và nhà cung cấp",
        "work": "Tổng hợp nhu cầu, tồn khả dụng, báo giá; lập đơn mua trình duyệt.",
        "ai": "Gợi ý lượng mua, so sánh giá và điều kiện cung ứng cùng căn cứ.",
        "output": "Đề nghị mua và bảng so sánh nhà cung cấp.",
        "owner": "Mua hàng; người duyệt."
      },
      {
        "title": "Nhập hàng và kiểm tra",
        "work": "Kiểm số lượng, chất lượng và chứng từ; tách hàng chưa đạt để xác minh.",
        "ai": "Rà chênh lệch giữa đơn mua, hàng nhận và chứng từ đi kèm.",
        "output": "Phiếu nhận hàng và danh sách chênh lệch.",
        "owner": "Kho; mua hàng."
      },
      {
        "title": "Quản lý kho hàng",
        "work": "Ghi nhận nhập, xuất, tồn theo mã hàng; phân biệt hàng sẵn bán và hàng giữ chỗ.",
        "ai": "Cảnh báo thiếu hàng, tồn lâu và biến động cần kiểm đếm.",
        "output": "Tồn khả dụng và danh sách cần xử lý.",
        "owner": "Thủ kho; quản lý."
      },
      {
        "title": "Giá bán và khuyến mại",
        "work": "Xây giá theo kênh, nhóm khách, số lượng và thời hạn; kiểm tra biên lợi nhuận.",
        "ai": "Đề xuất giá, ưu đãi và tác động dự kiến để người phụ trách xem xét.",
        "output": "Bảng giá có phiên bản và phê duyệt.",
        "owner": "Kinh doanh; người duyệt giá."
      },
      {
        "title": "Bán hàng và giao nhận",
        "work": "Nhận đơn sỉ, lẻ; bán trực tiếp hoặc chuyển soạn, đóng gói và giao.",
        "ai": "Hỗ trợ tư vấn từ thông tin đã duyệt, tra cứu đơn và nhắc việc giao trễ.",
        "output": "Đơn xác nhận, phiếu giao và phản hồi khách.",
        "owner": "Bán hàng; kho; giao nhận."
      },
      {
        "title": "Đổi trả và kiểm tra",
        "work": "Liên kết yêu cầu với đơn gốc; kiểm hàng và trình phương án xử lý.",
        "ai": "Tổng hợp lý do trả, gợi ý bước xử lý theo chính sách đang áp dụng.",
        "output": "Kết quả kiểm tra và quyết định được duyệt.",
        "owner": "Chăm sóc khách; người duyệt."
      },
      {
        "title": "Thu tiền và đối soát",
        "work": "Đối chiếu đơn với tiền mặt, thẻ, ngân hàng, COD; xác minh khoản thiếu.",
        "ai": "Khoanh vùng giao dịch lệch, thanh toán gộp và khoản chưa xác định được đơn.",
        "output": "Bảng đối soát cùng bằng chứng xác nhận.",
        "owner": "Thu ngân; kế toán."
      },
      {
        "title": "Kế toán và lãi lỗ",
        "work": "Tổng hợp mua, kho, bán, đổi trả và thu tiền cùng kỳ.",
        "ai": "Phân tích biến động doanh thu, giá vốn, chi phí và lợi nhuận theo hàng, kênh.",
        "output": "Báo cáo có nguồn và chỉ tiêu thống nhất.",
        "owner": "Kế toán; kinh doanh."
      }
    ],
    "controls": [
      "Giá và khuyến mại chỉ dùng sau phê duyệt; lưu phiên bản và thời gian hiệu lực.",
      "Hoàn tiền cần người có quyền duyệt; hàng trả chỉ nhập lại khi đạt điều kiện kiểm tra.",
      "Phân quyền xem giá vốn, chiết khấu và hồ sơ khách theo nhiệm vụ; lưu lịch sử sửa.",
      "Giao dịch lệch phải có người xác minh; AI không tự chốt công nợ hoặc ghi nhận thanh toán."
    ],
    "data": [
      "Danh mục hàng: mã, đơn vị tính, biến thể và nhóm hàng.",
      "Nhà cung cấp: báo giá, điều kiện mua và thời gian giao.",
      "Bảng giá, ưu đãi, nhóm khách và lịch sử phê duyệt.",
      "Đơn hàng, nhập xuất kho, giao nhận và hồ sơ đổi trả.",
      "Thu tiền, công nợ, giá vốn và nguyên tắc phân bổ chi phí."
    ],
    "metrics": [
      "Biên lợi nhuận theo đơn và kênh, dùng cùng cách tính.",
      "Tỷ lệ đơn bán sai giá hoặc dùng ưu đãi hết hiệu lực.",
      "Số khoản thu chưa đối soát và thời gian tồn đọng.",
      "Tỷ lệ đổi trả theo mặt hàng và nguyên nhân đã xác minh."
    ],
    "scenario": {
      "title": "Ví dụ minh họa: đơn sỉ có chiết khấu và phí giao",
      "before": "Nhân viên dùng bảng giá cũ, cộng ưu đãi nhưng bỏ sót phí giao; doanh số tăng chưa phản ánh lợi nhuận.",
      "withAI": "AI tổng hợp giá vốn, ưu đãi, phí giao và lịch sử mua; nêu dữ kiện thiếu trước khi gợi ý giá.",
      "decision": "Quản lý duyệt điều kiện bán. Kế toán đối chiếu chi phí, khoản thu và hàng trả để xác nhận kết quả."
    },
    "rollout": [
      "Thử một nhóm hàng và hai luồng sỉ, lẻ trên dữ liệu đã kiểm tra.",
      "Đối chiếu gợi ý giá, đơn hàng và báo cáo lãi lỗ với người phụ trách.",
      "Mở rộng từng kênh sau khi rõ quyền duyệt, nguồn dữ liệu và cách xử lý ngoại lệ."
    ],
    "image": "giao_dien/mo-hinh-ai/thuong-mai.png",
    "width": 1632,
    "height": 964,
    "alt": "Sơ đồ thương mại có AI: mua hàng, nhập kiểm tra, kho, giá và khuyến mãi, bán đa kênh, giao hàng, đổi trả, thu tiền và lãi lỗ.",
    "caption": "Sơ đồ theo mô hình doanh nghiệp, giữ nguyên bản hình được lựa chọn."
  },
  {
    "id": "cung-ung-ban-le",
    "title": "Quy trình chuỗi cung ứng và bán lẻ có AI",
    "shortTitle": "Chuỗi cung ứng & Bán lẻ",
    "eyebrow": "UNESCO AI · MÔ HÌNH ĐỀ XUẤT",
    "intro": "Mô hình đề xuất nối dự báo với mua hàng, kho trung tâm, cửa hàng và kênh online. AI hỗ trợ dự báo, cảnh báo, đề xuất; người phụ trách kiểm tra và phê duyệt. Phạm vi triển khai cần được xác nhận riêng.",
    "fit": [
      "Chuỗi cửa hàng có kho trung tâm và nhu cầu khác nhau theo địa điểm.",
      "Doanh nghiệp phối hợp tồn kho giữa cửa hàng, website và sàn.",
      "Đơn vị cần theo dõi hàng đang giao và hàng trả chờ kiểm tra."
    ],
    "stages": [
      {
        "title": "Dự báo nhu cầu",
        "work": "Tổng hợp lượng bán, tồn kho và sự kiện ảnh hưởng nhu cầu theo hàng, kênh.",
        "ai": "Dự báo cùng giả định; đánh dấu thời kỳ khuyến mại hoặc dữ liệu chưa đủ.",
        "output": "Dự báo có thời điểm cập nhật và căn cứ.",
        "owner": "Kế hoạch; quản lý bán lẻ."
      },
      {
        "title": "Nhà cung cấp và mua hàng",
        "work": "Đối chiếu dự báo, tồn khả dụng, hàng đang về và điều kiện cung ứng.",
        "ai": "Gợi ý lượng mua, so sánh báo giá và đánh dấu nguồn hàng cần xác minh.",
        "output": "Đề nghị mua được kiểm tra và phê duyệt.",
        "owner": "Mua hàng; người duyệt."
      },
      {
        "title": "Nhận hàng và kiểm tra",
        "work": "Đếm hàng nhận, kiểm chất lượng và chứng từ; tách phần thiếu, sai hoặc chưa đạt.",
        "ai": "Đối chiếu đơn mua với hàng nhận, khoanh vùng các dòng chênh lệch.",
        "output": "Phiếu nhận và hồ sơ ngoại lệ cần xử lý.",
        "owner": "Kho; mua hàng."
      },
      {
        "title": "Kho trung tâm",
        "work": "Theo dõi nhập, xuất, tồn; phân biệt hàng sẵn phân bổ, đã giữ chỗ và chờ kiểm tra.",
        "ai": "Cảnh báo thiếu hàng, tồn lâu hoặc số liệu cần kiểm đếm thực tế.",
        "output": "Tồn khả dụng theo mã hàng và vị trí.",
        "owner": "Thủ kho; quản lý kho."
      },
      {
        "title": "Phân bổ cửa hàng và kênh online",
        "work": "Lập phương án cấp hàng theo nhu cầu điểm bán, tồn kho và khả năng nhận.",
        "ai": "Đề xuất phân bổ, nêu điểm thiếu và tồn dư cùng căn cứ.",
        "output": "Phương án được duyệt và lệnh chuyển hàng.",
        "owner": "Điều phối; quản lý cửa hàng."
      },
      {
        "title": "Đơn hàng và giao nhận",
        "work": "Bán trực tiếp hoặc chuyển đơn cần giao sang soạn, đóng gói và bàn giao.",
        "ai": "Nhắc việc chưa xử lý, cảnh báo giao trễ và tổng hợp tình trạng đơn.",
        "output": "Thông tin giao hàng và bằng chứng nhận hàng.",
        "owner": "Cửa hàng; kho; giao nhận."
      },
      {
        "title": "Hàng trả lại và kiểm tra",
        "work": "Nhận hàng trả theo đơn gốc, kiểm tình trạng, phân loại và trình hướng xử lý.",
        "ai": "Rà nguyên nhân, vấn đề lặp lại và gợi ý xử lý.",
        "output": "Kết quả kiểm tra; chỉ hàng đủ điều kiện nhập lại.",
        "owner": "Đổi trả; người duyệt."
      },
      {
        "title": "Thanh toán, đối soát và kế toán",
        "work": "Đối chiếu tiền mặt, thẻ, ngân hàng với đơn bán, chứng từ mua và công nợ.",
        "ai": "Khoanh vùng giao dịch lệch, giải thích biến động từ những chứng từ tìm được.",
        "output": "Bảng đối soát, khoản phải thu và phải trả.",
        "owner": "Thu ngân; kế toán."
      }
    ],
    "controls": [
      "Dự báo không phải đơn mua; mua hàng và phân bổ cần người có quyền duyệt.",
      "Không tính hàng đang giao hoặc chờ kiểm tra thành hàng sẵn bán; xác nhận bàn giao.",
      "Hàng trả chỉ nhập lại sau kiểm tra; đổi, hoàn tiền cần phê duyệt riêng.",
      "Phân quyền theo kho, cửa hàng, nhiệm vụ; giới hạn truy cập thông tin khách."
    ],
    "data": [
      "Lịch sử bán theo mã hàng, cửa hàng, kênh và thời gian.",
      "Tồn kho, hàng giữ chỗ, hàng đang về và đang chuyển.",
      "Nhà cung cấp, thời gian giao và điều kiện đơn mua.",
      "Đơn giao, bằng chứng bàn giao, hàng trả và kết quả kiểm tra.",
      "Thu tiền, chứng từ mua, công nợ và lịch sử đối soát."
    ],
    "metrics": [
      "Sai lệch dự báo so với lượng bán thực tế cùng kỳ.",
      "Số lần hết hàng tại điểm bán và lượng tồn lâu.",
      "Tỷ lệ giao đủ, đúng hẹn theo đơn đã xác nhận.",
      "Thời gian từ nhận hàng trả đến quyết định xử lý."
    ],
    "scenario": {
      "title": "Ví dụ minh họa: cửa hàng thiếu hàng, nơi khác còn tồn",
      "before": "Một cửa hàng cần nhập thêm, nơi khác còn hàng cùng mã; thông tin hàng đang chuyển chưa rõ.",
      "withAI": "AI đối chiếu lượng bán, tồn khả dụng và hàng đang đi đường; gợi ý điều chuyển trước khi mua thêm.",
      "decision": "Điều phối kiểm tra hàng thực tế, khả năng nhận và thời gian chuyển rồi trình duyệt. Hai bên xác nhận bàn giao, tránh tính trùng tồn."
    },
    "rollout": [
      "Chọn một kho, nhóm hàng và vài cửa hàng để thống nhất dữ liệu.",
      "Thử dự báo, phân bổ, giao nhận; so kết quả với kiểm đếm thực tế.",
      "Mở rộng khi đã kiểm được hàng đang chuyển, đổi trả và trách nhiệm bàn giao."
    ],
    "image": "giao_dien/mo-hinh-ai/cung-ung-ban-le.png",
    "width": 1632,
    "height": 964,
    "alt": "Sơ đồ cung ứng và bán lẻ có AI: dự báo nhu cầu, nhà cung cấp, mua hàng, kho trung tâm, cửa hàng và online, giao nhận, đổi trả và đối soát.",
    "caption": "Sơ đồ theo mô hình doanh nghiệp, giữ nguyên bản hình được lựa chọn."
  },
  {
    "id": "xay-dung",
    "title": "Mô hình quản lý xây dựng có AI",
    "shortTitle": "Xây dựng",
    "eyebrow": "UNESCO AI · Mô hình đề xuất",
    "intro": "Mô hình đề xuất kết nối yêu cầu, dự toán, thi công và chi phí theo công trình. AI rà hồ sơ, cảnh báo, gợi ý; con người xác nhận hiện trường và phê duyệt.",
    "fit": [
      "Nhà thầu quản lý nhiều công trình, hạng mục.",
      "Đơn vị cần phối hợp tổ đội, máy, vật tư.",
      "Doanh nghiệp theo dõi thanh toán, chi phí từng dự án."
    ],
    "stages": [
      {
        "title": "1. Yêu cầu, dự toán và dự thầu",
        "work": "Tập hợp yêu cầu, phạm vi, bản vẽ và khối lượng; lập dự toán theo đơn giá có căn cứ.",
        "ai": "Tóm tắt hồ sơ, phát hiện mục thiếu cần làm rõ.",
        "output": "Dự toán nháp, câu hỏi cần làm rõ.",
        "owner": "Bộ phận dự toán, kinh doanh."
      },
      {
        "title": "2. Hợp đồng và kế hoạch",
        "work": "Xác nhận phạm vi, tiến độ, ngân sách, điều kiện thanh toán. Hợp đồng ký và phụ lục tại bước này là nguồn đối chiếu cho kế toán.",
        "ai": "Rà khác biệt với dự toán; gợi ý lịch theo nguồn lực.",
        "output": "Hợp đồng, kế hoạch và ngân sách được duyệt.",
        "owner": "Quản lý dự án, người ký được phân quyền."
      },
      {
        "title": "3. Mua hàng và vật tư công trình",
        "work": "Đối chiếu nhu cầu với tồn theo dự án; mua phần thiếu, kiểm nhận và cấp vật tư đúng hạng mục.",
        "ai": "So sánh báo giá, nhắc giao, cảnh báo hao hụt.",
        "output": "Đơn mua, phiếu nhận và cấp vật tư.",
        "owner": "Mua hàng, thủ kho, phụ trách công trình."
      },
      {
        "title": "4. Nhân lực và máy thi công",
        "work": "Lập lịch tổ đội, máy, thầu phụ theo khối lượng, kỹ năng và khả năng sẵn sàng.",
        "ai": "Gợi ý bố trí, phát hiện lịch trùng, thiếu nguồn lực.",
        "output": "Kế hoạch huy động và lịch làm việc.",
        "owner": "Chỉ huy công trình, điều phối."
      },
      {
        "title": "5. Thi công theo hạng mục",
        "work": "Ghi nhận tiến độ, vật tư, nhân công, ca máy và phát sinh bằng nhật ký được xác nhận.",
        "ai": "Tóm tắt tiến độ, cảnh báo chậm, lệch chi phí.",
        "output": "Nhật ký, khối lượng thực hiện, đề nghị xử lý.",
        "owner": "Tổ trưởng, kỹ thuật, chỉ huy công trình."
      },
      {
        "title": "6. Giám sát và nghiệm thu",
        "work": "Giám sát xuyên suốt thi công, kiểm tra khối lượng từng đợt. Phần chưa đạt cần khắc phục trước khi xác nhận.",
        "ai": "Rà hồ sơ thiếu, nhắc điểm cần kiểm tra.",
        "output": "Biên bản, khối lượng được xác nhận, việc tồn đọng.",
        "owner": "Người phụ trách giám sát và nghiệm thu."
      },
      {
        "title": "7. Thanh toán, bàn giao và bảo hành",
        "work": "Lập hồ sơ thanh toán theo khối lượng nghiệm thu từng đợt, không chờ bàn giao toàn bộ; theo dõi hoàn công, bảo hành.",
        "ai": "Đối chiếu hợp đồng, nhắc hạn và hồ sơ thiếu.",
        "output": "Hồ sơ thanh toán, bàn giao, lịch bảo hành.",
        "owner": "Hồ sơ công trình, kế toán, quản lý dự án."
      },
      {
        "title": "8. Kế toán và giá thành công trình",
        "work": "Tập hợp chứng từ mua, vật tư, nhân công, máy, thầu phụ theo công trình; theo dõi công nợ.",
        "ai": "Giải thích lệch ngân sách, gợi ý khoản cần rà.",
        "output": "Báo cáo chi phí, công nợ, chênh lệch.",
        "owner": "Kế toán, người duyệt báo cáo."
      }
    ],
    "controls": [
      "Khối lượng, đơn giá, phân bổ tính theo quy tắc đã duyệt; đề xuất AI phải có căn cứ.",
      "AI không thay phép đo, kiểm tra hiện trường hoặc xác nhận an toàn công trình.",
      "Thay đổi kế hoạch, nghiệm thu, thanh toán cần người có quyền duyệt.",
      "Giữ phiên bản hợp đồng, bản vẽ, nhật ký; hồ sơ đề nghị thanh toán không đồng nghĩa đã thu tiền."
    ],
    "data": [
      "Mã dự án, hạng mục, hợp đồng ký và phụ lục.",
      "Bản vẽ, khối lượng, đơn giá, ngân sách theo phiên bản.",
      "Báo giá, đơn mua, phiếu nhận và sử dụng vật tư.",
      "Nhật ký, giờ công, ca máy, khối lượng thầu phụ.",
      "Biên bản nghiệm thu, chứng từ và lịch sử thanh toán."
    ],
    "metrics": [
      "Tỷ lệ hạng mục đúng hạn theo kế hoạch duyệt.",
      "Chênh lệch chi phí với ngân sách từng hạng mục.",
      "Số hồ sơ thanh toán bị trả do thiếu chứng từ.",
      "Thời gian từ phát hiện đến xác nhận khắc phục."
    ],
    "scenario": {
      "title": "Ví dụ minh họa: vật tư hoàn thiện giao chậm",
      "before": "Tổ đội chờ hàng nhưng điều phối chưa thấy hạng mục bị ảnh hưởng.",
      "withAI": "Đối chiếu tồn, lịch giao, AI gợi ý mua phần thiếu hoặc đổi thứ tự công việc.",
      "decision": "Quản lý xác nhận tính khả thi, duyệt phương án, cập nhật kế hoạch."
    },
    "rollout": [
      "Chọn một công trình, thống nhất mã hạng mục và người duyệt.",
      "Thử rà vật tư, tiến độ, thanh toán với dữ liệu đã kiểm tra.",
      "Đo cảnh báo đúng, sai và thời gian xử lý trước khi mở rộng."
    ],
    "image": "giao_dien/mo-hinh-ai/xay-dung.png",
    "width": 1632,
    "height": 964,
    "alt": "Sơ đồ xây dựng có AI: dự toán, hợp đồng và kế hoạch, nhân lực, vật tư, thi công, nghiệm thu, thanh toán và giá thành công trình.",
    "caption": "Sơ đồ theo mô hình doanh nghiệp, giữ nguyên bản hình được lựa chọn."
  },
  {
    "id": "san-xuat",
    "title": "Mô hình quản lý sản xuất có AI",
    "shortTitle": "Sản xuất",
    "eyebrow": "UNESCO AI · Mô hình đề xuất",
    "intro": "Sơ đồ đề xuất nối đơn hàng, sản xuất, giao hàng và giá thành. Ví dụ ngành gỗ có thể điều chỉnh định mức, vật tư, tiêu chí chất lượng cho ngành khác. AI hỗ trợ đề xuất; nội dung không khẳng định tính năng đã triển khai.",
    "fit": [
      "Xưởng sản xuất theo đơn hoặc lô sản phẩm.",
      "Doanh nghiệp phối hợp kinh doanh, kho và phân xưởng.",
      "Đơn vị theo dõi hao hụt, tiến độ, giá thành."
    ],
    "stages": [
      {
        "title": "1. Khách hàng, bán hàng và đơn hàng",
        "work": "Xác nhận yêu cầu, quy cách, số lượng, hạn giao; báo giá theo bảng giá và chính sách được duyệt.",
        "ai": "Tóm tắt yêu cầu, tìm đơn tương tự, dự thảo báo giá.",
        "output": "Báo giá, đơn hàng và quy cách xác nhận.",
        "owner": "Kinh doanh, người duyệt giá và đơn."
      },
      {
        "title": "2. Kế hoạch sản xuất",
        "work": "Lập nhu cầu theo định mức; kiểm tra tồn, năng lực công đoạn, lịch nhân sự trước khi chốt kế hoạch.",
        "ai": "Rà thiếu vật tư, lịch quá tải; gợi ý phương án.",
        "output": "Lệnh sản xuất, nhu cầu vật tư, lịch dự kiến.",
        "owner": "Kế hoạch, kỹ thuật, quản đốc."
      },
      {
        "title": "3. Mua hàng và nhà cung cấp",
        "work": "Mua phần thiếu sau đối chiếu tồn. So sánh quy cách, giá, lịch giao; kiểm tra đơn mua, hàng nhận, hóa đơn.",
        "ai": "Trích thông tin thành bản nháp, khoanh vùng khác biệt.",
        "output": "Đề nghị mua, đơn mua, hồ sơ kiểm nhận.",
        "owner": "Mua hàng, kho, kế toán và người duyệt."
      },
      {
        "title": "4. Kho nguyên liệu",
        "work": "Quản lý mã, lô, vị trí, đơn vị tính. Ngành gỗ gồm gỗ nguyên liệu, gỗ tận dụng, vật tư phụ.",
        "ai": "Cảnh báo thiếu, tồn lâu; gợi ý lô để kỹ thuật kiểm tra.",
        "output": "Tồn đã xác nhận, phiếu cấp theo lệnh.",
        "owner": "Thủ kho, kỹ thuật, người nhận vật tư."
      },
      {
        "title": "5. Sản xuất và phân công",
        "work": "Bố trí người theo kỹ năng, ca làm; ghi sản lượng, bán thành phẩm, vật tư dùng, giờ công, phế phẩm.",
        "ai": "Tổng hợp tiến độ, cảnh báo chậm, hao hụt lệch định mức.",
        "output": "Nhật ký công đoạn và yêu cầu xử lý.",
        "owner": "Quản đốc, tổ trưởng, người ghi nhận."
      },
      {
        "title": "6. Kiểm soát chất lượng",
        "work": "Đo kiểm theo tiêu chí sản phẩm. Hàng đạt vào kho thành phẩm; hàng chưa đạt xử lý rồi kiểm tra lại.",
        "ai": "Tổng hợp lỗi, gợi ý điểm kiểm tra, nguyên nhân cần xác minh.",
        "output": "Kết quả kiểm tra, danh sách xử lý lại.",
        "owner": "QC, kỹ thuật và quản đốc."
      },
      {
        "title": "7. Kho thành phẩm và giao hàng",
        "work": "Quản lý lô đạt, vị trí, lượng dành cho từng đơn; chuẩn bị phiếu xuất, lịch giao và xác nhận giao nhận.",
        "ai": "Rà điều kiện giao, nhắc hồ sơ thiếu, lịch cần xử lý.",
        "output": "Phiếu xuất, biên bản giao nhận, việc còn thiếu.",
        "owner": "Thủ kho, điều phối, kinh doanh."
      },
      {
        "title": "8. Hóa đơn, kế toán và giá thành",
        "work": "Đối chiếu đơn hàng, chứng từ mua, vật tư, nhân công, giao nhận; tập hợp chi phí, sản phẩm dở dang, công nợ.",
        "ai": "Giải thích lệch dự toán, tìm khoản cần rà lại.",
        "output": "Báo cáo giá thành, công nợ, chênh lệch.",
        "owner": "Kế toán, người duyệt báo cáo, chứng từ."
      }
    ],
    "controls": [
      "Số lượng, thể tích, thành tiền, phân bổ tính theo công thức được duyệt, không dùng phỏng đoán AI.",
      "Thay vật liệu, định mức, giá và lịch sản xuất phải được người có quyền duyệt.",
      "Kết quả QC dựa trên phép đo, kiểm tra thực tế; AI không tự xác nhận đạt.",
      "Mỗi gợi ý có dữ liệu căn cứ; lưu người sửa, người duyệt và phiên bản."
    ],
    "data": [
      "Đơn hàng, mẫu, quy cách, số lượng, ngày cần giao.",
      "Định mức, công đoạn, đơn vị tính và quy tắc quy đổi.",
      "Mã vật tư, lô, vị trí, nhập–xuất, báo giá mua.",
      "Năng lực máy, kỹ năng, ca làm, sản lượng, giờ công.",
      "Kết quả QC, chứng từ, chi phí và giao nhận."
    ],
    "metrics": [
      "Tỷ lệ đơn giao đúng hạn đã thống nhất.",
      "Hao hụt thực tế so với định mức cùng sản phẩm.",
      "Tỷ lệ lô cần xử lý lại sau kiểm tra.",
      "Chênh lệch giá thành thực tế với dự toán."
    ],
    "scenario": {
      "title": "Ví dụ minh họa: đơn hàng bàn gỗ",
      "before": "Kế hoạch đề nghị mua thêm gỗ, trong khi kho còn gỗ tận dụng chưa phân loại.",
      "withAI": "AI tổng hợp kích thước, số lượng, gợi ý lô cần kiểm tra khả năng sử dụng.",
      "decision": "Kỹ thuật xác nhận quy cách, chất lượng; quản lý duyệt phần tận dụng và lượng mua thiếu."
    },
    "rollout": [
      "Chọn một dòng sản phẩm, chuẩn hóa định mức, mã vật tư và công đoạn.",
      "Thử theo dõi một nhóm đơn từ cấp vật tư đến giao nhận.",
      "So sánh cảnh báo với thực tế, sửa dữ liệu trước khi mở rộng."
    ],
    "image": "giao_dien/mo-hinh-ai/san-xuat.png",
    "width": 1631,
    "height": 964,
    "alt": "Sơ đồ sản xuất có AI: đơn hàng, kế hoạch, mua và cấp vật tư, nhân sự, sản xuất, kiểm soát chất lượng, thành phẩm, giao hàng và giá thành.",
    "caption": "Sơ đồ theo mô hình doanh nghiệp, giữ nguyên bản hình được lựa chọn."
  },
  {
    "id": "dich-vu-bao-ve",
    "shortTitle": "Dịch vụ bảo vệ",
    "title": "Quy trình quản lý dịch vụ bảo vệ có AI",
    "eyebrow": "UNESCO SECURITY · ĐIỀU HÀNH NHÂN SỰ VÀ CA TRỰC",
    "intro": "Kết nối hợp đồng, mục tiêu bảo vệ, nhân sự, lịch trực và bằng chứng tại chốt. Theo dõi ca thiếu người, tiếp nhận sự cố và bàn giao rõ trách nhiệm; AI hỗ trợ tổng hợp, gợi ý để chỉ huy kiểm tra và quyết định.",
    "demo": {
      "href": "/san-pham/unesco-security/demo/#dashboard",
      "product": "/san-pham/unesco-security/",
      "duty": "/san-pham/unesco-security/demo/#duty"
    },
    "fit": [
      "Công ty dịch vụ bảo vệ quản lý nhiều khách hàng, mục tiêu và chốt trực.",
      "Đơn vị cần bố trí nhân sự theo năng lực, quản lý ca ngày / đêm và lực lượng thay thế.",
      "Chỉ huy cần đối chiếu việc thực hiện, sự cố và báo cáo nghiệm thu bằng bằng chứng có thời điểm."
    ],
    "stages": [
      {
        "title": "Hợp đồng & mục tiêu bảo vệ",
        "work": "Xác nhận phạm vi dịch vụ, số chốt, thời gian trực, định biên, nhiệm vụ và đầu mối khách hàng. Thiết lập khu vực làm việc cùng quy tắc xác minh được thống nhất.",
        "ai": "Tóm tắt yêu cầu, nhắc thông tin còn thiếu và gợi ý danh sách nhiệm vụ để quản lý xác nhận.",
        "output": "Hồ sơ mục tiêu, định biên và yêu cầu phục vụ đã được phê duyệt.",
        "owner": "Kinh doanh, quản lý vận hành và đại diện khách hàng."
      },
      {
        "title": "Nhân sự, năng lực & đào tạo",
        "work": "Quản lý hồ sơ nhân viên, kỹ năng, đào tạo, lịch sẵn sàng và quyền truy cập theo mục tiêu. Xác nhận điều kiện trước khi bố trí.",
        "ai": "Gợi ý nhân viên phù hợp, nhắc đào tạo hoặc hồ sơ cần bổ sung, nêu căn cứ của từng đề xuất.",
        "output": "Danh sách nhân sự đủ điều kiện và kế hoạch bổ sung, đào tạo.",
        "owner": "Nhân sự, phụ trách đào tạo và chỉ huy."
      },
      {
        "title": "Xếp ca & bố trí thay thế",
        "work": "Lập lịch theo chốt, thời gian và định biên; kiểm ca trùng, lịch nghỉ, tải công việc. Người quản lý duyệt và nhân viên xác nhận nhận lịch; bố trí người thay khi cần.",
        "ai": "Gợi ý xếp ca và nhân sự dự phòng, phát hiện chốt còn thiếu người hoặc lịch xung đột.",
        "output": "Lịch trực đã duyệt, trạng thái nhận lịch và phương án thay thế.",
        "owner": "Điều phối, chỉ huy và nhân viên nhận ca."
      },
      {
        "title": "Đăng nhập & xác minh nhận ca",
        "work": "Nhân viên dùng tài khoản được cấp để nhận đúng ca, đúng chốt. Đối chiếu thời gian, vị trí, độ chính xác GPS và bằng chứng theo quy định của mục tiêu; cho phép chỉ huy kiểm tra trường hợp thiếu dữ liệu.",
        "ai": "Tổng hợp bằng chứng, đánh dấu đến muộn hoặc dữ liệu chưa đủ căn cứ để chỉ huy xác minh.",
        "output": "Phiếu nhận ca có người, thời điểm, chốt và trạng thái xác minh.",
        "owner": "Nhân viên bảo vệ và chỉ huy ca."
      },
      {
        "title": "Trực chốt, tuần tra & báo cáo",
        "work": "Ghi nhận công việc trong ca, điểm tuần tra, nhật ký và sự cố. Theo dõi tín hiệu trong ca được giao; hiển thị lần cập nhật gần nhất, độ chính xác vị trí và trạng thái mất kết nối.",
        "ai": "Tổng hợp nhật ký, nhắc nhiệm vụ và phát hiện dấu hiệu cần kiểm tra theo quy tắc đã cấu hình.",
        "output": "Nhật ký ca, bằng chứng tuần tra và báo cáo hiện trường có thời điểm.",
        "owner": "Nhân viên bảo vệ, tổ trưởng và trực điều hành."
      },
      {
        "title": "Cảnh báo & xác minh sự cố",
        "work": "Khi có dấu hiệu rời khu vực, bỏ lỡ điểm kiểm tra hoặc mất tín hiệu, tạo việc cần xử lý và giao người liên hệ xác minh. Phân biệt GPS yếu, mất mạng, nhiệm vụ được điều động và vi phạm đã được xác nhận.",
        "ai": "Gom cảnh báo trùng, tóm tắt diễn biến và gợi ý mức ưu tiên; không tự kết luận bỏ ca hay tự trừ lương.",
        "output": "Biên bản xác minh, hướng xử lý, người chịu trách nhiệm và bằng chứng đóng sự cố.",
        "owner": "Trực điều hành, chỉ huy và quản lý có thẩm quyền."
      },
      {
        "title": "Bàn giao ca & xác nhận công",
        "work": "Nhân viên kết thúc ca, bàn giao tài sản và việc tồn; người nhận xác nhận. Chỉ huy đối chiếu lịch, nhận ca, nhật ký, nghỉ được duyệt và ngoại lệ trước khi xác nhận công.",
        "ai": "Soạn tóm tắt bàn giao, chỉ ra chứng cứ còn thiếu và chênh lệch cần người kiểm tra.",
        "output": "Biên bản bàn giao và bảng công đã được kiểm tra, phê duyệt.",
        "owner": "Nhân viên giao / nhận ca, chỉ huy và nhân sự."
      },
      {
        "title": "Nghiệm thu, công nợ & hiệu quả",
        "work": "Tổng hợp ca đã xác nhận, chất lượng dịch vụ và sự cố theo hợp đồng. Đối chiếu khối lượng nghiệm thu, chi phí và công nợ trước khi gửi khách hàng.",
        "ai": "Soạn báo cáo, giải thích biến động và gợi ý điểm cần cải thiện; người phụ trách kiểm tra số liệu trước khi duyệt.",
        "output": "Báo cáo dịch vụ, hồ sơ nghiệm thu và chỉ số hiệu quả theo mục tiêu.",
        "owner": "Quản lý vận hành, kế toán và người duyệt nghiệm thu."
      }
    ],
    "controls": [
      "Đăng nhập hoặc thiết bị đang trực tuyến không đủ để kết luận nhân viên đang làm việc; cần đối chiếu ca, chốt, thời điểm và bằng chứng.",
      "Cảnh báo rời vị trí phải xét độ chính xác GPS, thời gian tín hiệu, mất mạng và nhiệm vụ được phép; chỉ huy xác minh trước khi kết luận.",
      "Chỉ thu thập vị trí trong phạm vi ca làm và mục đích đã thông báo; phân quyền người xem, thời hạn lưu và nhật ký truy cập.",
      "Thay đổi lịch, xác nhận công và nghiệm thu phải có người duyệt; chỉnh sửa sau duyệt lưu lý do và lịch sử.",
      "AI hỗ trợ đề xuất. Quyết định xử lý nhân sự, xác nhận công và thanh toán thuộc người có thẩm quyền."
    ],
    "data": [
      "Khách hàng, hợp đồng, mục tiêu, chốt trực, định biên và yêu cầu nhiệm vụ.",
      "Hồ sơ nhân viên, kỹ năng, kết quả đào tạo, lịch sẵn sàng và phân quyền.",
      "Lịch ca, xác nhận nhận lịch, phương án dự phòng và lệnh điều động.",
      "Thời điểm nhận / kết thúc ca, vị trí kèm độ chính xác, nhật ký và bằng chứng theo quy định.",
      "Cảnh báo, biên bản xác minh, bàn giao, công được duyệt và số liệu nghiệm thu."
    ],
    "metrics": [
      "Tỷ lệ ca đã bố trí = số ca đủ người / tổng số ca cần bố trí.",
      "Tỷ lệ nhận ca đúng hạn và tỷ lệ ca có đủ bằng chứng xác minh.",
      "Thời gian phản hồi, xác minh và xử lý sự cố; số cảnh báo sai sau kiểm tra.",
      "Tỷ lệ bàn giao đầy đủ, chênh lệch công cần xử lý và mức đáp ứng hợp đồng.",
      "Doanh thu, chi phí và công nợ theo mục tiêu, dựa trên số liệu đã được duyệt."
    ],
    "scenario": {
      "title": "Ví dụ minh họa: một chốt mất tín hiệu trong ca đêm",
      "before": "Điều hành thấy lần cập nhật gần nhất đã quá hạn; chưa biết nhân viên rời chốt, mất mạng hay đang xử lý nhiệm vụ.",
      "withAI": "Hệ thống đối chiếu ca, tín hiệu trước đó và nhiệm vụ, tạo việc cần xác minh. AI hỗ trợ tóm tắt; điều hành liên hệ nhân viên và kiểm tra bằng chứng.",
      "decision": "Chỉ huy ghi nhận nguyên nhân, điều người thay nếu cần và phê duyệt kết quả. Mất tín hiệu đơn lẻ không tự động trở thành kết luận bỏ ca hoặc khoản trừ lương."
    },
    "rollout": [
      "Chuẩn hóa một mục tiêu: chốt, lịch trực, nhân sự, nhiệm vụ, quyền và quy tắc xác minh.",
      "Thử nhận ca, tuần tra, báo cáo và bàn giao; đối chiếu dữ liệu với xác nhận thực tế của chỉ huy.",
      "Kiểm tra mất mạng, GPS yếu, đổi ca, rời chốt được phép và sự cố; điều chỉnh cảnh báo.",
      "Nghiệm thu báo cáo, chất lượng bằng chứng và quyền truy cập trước khi mở rộng nhiều mục tiêu."
    ]
  }
];

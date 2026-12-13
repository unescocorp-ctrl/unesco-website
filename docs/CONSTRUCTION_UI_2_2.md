# UNESCO Construction AI · Giao diện bấm thử 2.2

13/12/2026 · 20 màn hình chính · 80 tab điều hướng · dữ liệu mẫu trên trình duyệt.

## Mở bản ZIP

Giải nén ZIP, mở `index.html` bằng Chrome hoặc Edge hiện hành. Tệp này đã nhúng tài nguyên và mã chạy, không cần cài Node.js hoặc .NET. Không nhập hồ sơ khách hàng hoặc số liệu kế toán thật.

Chọn M00–M19 ở thanh bên; trên điện thoại dùng nút menu. Nút **Bản vẽ → Xưởng** mở kiểm soát mới. Nhấn một dòng bảng, nút Hồ sơ hoặc nguồn Copilot để xem căn cứ. Bảng nhiều cột có thể cuộn ngang.

## Điểm mới ở 2.2

- M03, M07, M10 và M18 dùng cùng phiên kiểm soát bản vẽ. M00 hiển thị tình trạng lệnh mới, Copilot dẫn đúng nguồn hiện tại; nhật ký M19 cho xem cả hai nhóm phiên.
- TB-01 V3 hiện hành thay V2. Đội trưởng xưởng xác nhận đội đã tiếp nhận; 3/4 thành 4/4 đội. Việc tiếp nhận chưa tự cho phép cắt hoặc phát hành lệnh.
- Đánh giá đủ 8 tấm đã cắt theo V2: nhập số tấm dùng lại, phần làm lại và căn cứ kiểm tra. Ngân sách kịch bản là 2,5 triệu/tấm làm lại. Cần trình, duyệt kỹ thuật và duyệt ngân sách làm lại trước khi phát hành LSX-030 theo V3.
- Sửa đánh giá hủy duyệt kỹ thuật và ngân sách. Lệnh nháp gắn đánh giá cũ phải lập lại. Sau khi phát hành, không sửa trực tiếp đánh giá hay phát hành trùng. LSX-026 giữ V2 trong hồ sơ lịch sử.
- NK-024 gốc V1 cần được đối chiếu tại hiện trường theo V3, ghi kết quả và xác nhận đã kiểm tra. AT-001 cần bằng chứng khắc phục rồi người độc lập kiểm tra đóng sự cố. Cả hai điều kiện phải đủ mới xác nhận nhật ký mẫu.
- Chặn BOT và người lập tự duyệt; chỉ đội trưởng xưởng xác nhận tiếp nhận cho xưởng trong mô phỏng. Nhật ký lưu vai trò, người xử lý mẫu, thời điểm và phiên bản.
- Lưu, tải lại, nhận thay đổi giữa các thẻ; chặn tiếp tục nếu bản lưu hỏng hoặc hồ sơ vừa đổi. Đặt lại có bước xác nhận và chỉ xóa nhóm phiên được chọn. Có xuất JSON riêng phiên kiểm soát.

## Kịch bản kiểm tra

1. M10: **Thử lập lệnh theo V2** bị chặn. Lập nháp V3 rồi phát hành cũng bị chặn vì xưởng chưa nhận V3.
2. M18: chọn **Xác nhận đội xưởng**. Thử BOT để thấy bị chặn, rồi chọn Quốc Bảo · Đội trưởng xưởng. M03/M18 cùng hiển thị 100%.
3. M10: lập đánh giá 4 tấm dùng lại, ghi căn cứ kiểm tra kích thước/vân/liên kết. Phần làm lại 4 × 2,5 = 10 triệu. Trình, chọn quản lý duyệt kỹ thuật và duyệt ngân sách mẫu.
4. Lập lại nháp LSX-030 theo đánh giá hiện hành, chọn quản lý phát hành. LSX-026 vẫn giữ nguồn V2. Nếu sửa đánh giá trước phát hành, các duyệt cũ mất hiệu lực và phải lập lại nháp lệnh.
5. M07: đối chiếu NK-024 theo V3 và đánh dấu đã kiểm tra hiện trường. Thử xác nhận khi AT-001 còn mở để thấy bị chặn.
6. Gửi bằng chứng khắc phục AT-001, thử chọn người lập để thấy bị chặn tự duyệt. Chọn quản lý kiểm tra đóng sự cố; sau đó xác nhận NK-024. Nhật ký có 0 bộ mới, không tự tăng nghiệm thu.
7. M16 vẫn dự báo 1.030 triệu, M15 vẫn còn thu 15 triệu nếu chưa thao tác tài chính. Duyệt ngân sách làm lại không phải chứng từ chi phí và chưa tự ghi vào M16.
8. Tải lại trang, xem nguồn Copilot và Nhật ký kiểm soát. Xuất JSON rồi đặt lại riêng phiên kiểm soát; phiên tài chính cũ được giữ riêng.

## Các luồng 2.1 được giữ lại

M00/M05/M08/M14/M15/M16 tiếp tục dùng chung phiên tài chính: đơn mua đã duyệt chuyển chưa cam kết sang cam kết; ghi chi phí giảm cam kết cùng số tiền để tránh cộng trùng; phụ lục tăng phạm vi trước nghiệm thu; nghiệm thu đủ chữ ký mẫu mới tăng phải thu; khoản thu có mã chuẩn hóa và chống phân bổ trùng.

Số gốc: thực tế 600, cam kết mở 150, chưa cam kết 280, dự báo 1.030, hợp đồng 1.000, lỗ gộp dự báo 30 triệu. Nghiệm thu 100 − giữ lại 5 − thu hồi ứng 20 − đã thu 60 = còn thu 15 triệu. Chọn **Thử luồng liên thông** ở M08/M14/M15/M16 để bấm thử.

Ghi chi phí 50 từ PO-001: thực tế 650, cam kết mở 100, dự báo vẫn 1.030. Duyệt phụ lục 10 m²/10 triệu chưa tự tăng nghiệm thu; ký thêm NT-002 mới làm nghiệm thu 110, giữ lại 5,5, còn thu 24,5. Thu thêm 10 bằng mã mới thì còn 14,5. Người lập/BOT không tự duyệt, quản lý hạn mức 50 triệu/đơn, vượt mức cần Giám đốc.

## Danh mục 20 phân hệ

| Mã | Màn hình | Tương tác liên thông ở bản này |
| --- | --- | --- |
| M00 | Trung tâm điều hành AI | Giá thành, công nợ, kiểm soát lệnh và căn cứ |
| M01 | CRM khách hàng | Khung giao diện và nháp minh họa |
| M02 | Khảo sát công trình | Đối chiếu dung sai mẫu |
| M03 | Thiết kế kiến trúc | Kiểm soát TB-01 V2 → V3 và đánh giá ảnh hưởng |
| M04 | Dự toán AI | Khung BOQ và quy đổi mẫu |
| M05 | Báo giá và hợp đồng | Phụ lục tăng phạm vi có kiểm soát |
| M06 | Quản lý dự án | Lịch và phương án mẫu |
| M07 | Điều hành thi công | Đối chiếu nhật ký V3, bằng chứng khắc phục an toàn |
| M08 | Mua hàng | Nháp, trình, duyệt, đổi phiên bản, ghi chi phí mẫu |
| M09 | Kho vật tư | Khung tồn kho và điều chuyển mẫu |
| M10 | Xưởng nội thất | Đánh giá 8 tấm, duyệt làm lại, phát hành LSX-030 |
| M11 | Nhân sự và tiền lương | Khung đội/ca và cảnh báo trùng mẫu |
| M12 | Nhà thầu phụ | Khung khoán, ứng và giữ lại mẫu |
| M13 | Máy móc và thiết bị | Lịch điều phối và khóa kỹ thuật mẫu |
| M14 | Nghiệm thu | Phạm vi, hồ sơ trình và đủ chữ ký trong mô phỏng |
| M15 | Tài chính và kế toán | Công nợ, khoản thu và chống trùng mã giao dịch |
| M16 | Giá thành công trình | Thực tế + cam kết mở + chưa cam kết |
| M17 | Bàn giao và bảo hành | Danh mục bàn giao và bảo hành mẫu |
| M18 | Quản lý hồ sơ số | Bản hiện hành, đội nhận V3, lịch sử và xuất phiên |
| M19 | Hệ thống và kiểm soát | Mô phỏng quyền, nhật ký tài chính và kiểm soát bản vẽ |

Các tab của bốn màn M03/M07/M10/M18 đã hiển thị nội dung riêng theo luồng. Những phân hệ khác ngoài các luồng nêu trên tiếp tục là thiết kế minh họa; không coi 80 tab là 80 nghiệp vụ máy chủ hoàn chỉnh.

## Lưu và xuất

Phiên tài chính giữ khóa `unesco-construction-workflow-2.1` và schema 21 để bảo toàn thao tác 2.1 khi mở cùng tên miền và trình duyệt. Phiên kiểm soát mới dùng `unesco-construction-design-control-2.2`, schema 22. Hai nhóm có nhật ký và nút đặt lại riêng. Nguồn web, tệp tải về và trình duyệt khác nhau không tự chia sẻ dữ liệu.

Xuất phiên kiểm soát tạo JSON gồm trạng thái, đánh giá, ngân sách mẫu, vai trò và lịch sử; xuất phiên tài chính tạo JSON tài chính. Nút xuất bảng tài chính tạo CSV có BOM tiếng Việt và chặn ô bắt đầu bằng ký tự công thức. Các tệp xuất là số liệu mẫu, chưa phải hồ sơ được ký hoặc lô ghi sổ.

## Phạm vi

Bản này là UI và quy tắc chạy trên trình duyệt, chưa kết nối AI/API, xác thực máy chủ, CAD, ngân hàng, kế toán hoặc chữ ký điện tử. Bộ chọn vai trò dùng thử quy tắc, không xác thực danh tính. Bằng chứng khắc phục và kiểm tra là văn bản mẫu do người thử nhập, chưa có ảnh hoặc hồ sơ thực tế được xác minh. Phát hành lệnh không chạy máy cắt. Xác nhận nhật ký không tự tạo nghiệm thu, công nợ hoặc lịch cam kết mới.

localStorage không phải kho lưu trữ nghiệp vụ; xóa dữ liệu trình duyệt có thể mất phiên. Cập nhật giữa các thẻ không phải cơ chế giao dịch nguyên tử hay đồng bộ nhiều máy. Khi bật ngoại tuyến mẫu, thao tác tạo hiệu lực mới bị chặn; không có hàng đợi đồng bộ máy chủ.

Bản Windows/backend 1.2.0 giữ phạm vi riêng. ZIP này không phải bản nâng cấp Windows.

## Kiểm tra và nguồn

`KIEM_THU.json` ghi kết quả kiểm thử tài chính, kiểm soát bản vẽ và điều hướng 80 tab. Chạy bằng Node.js với jsdom:

```
node scripts/test_construction_workflows.cjs /absolute/path/to/jsdom
node scripts/test_construction_design_control.cjs /absolute/path/to/jsdom
```

Thư mục `source/` giữ cấu trúc tệp runtime; `scripts/` gồm hai bộ kiểm thử. `index.html` là bản mở trực tiếp đã nhúng runtime và tài nguyên, không cần các thư mục nguồn để chạy.

# UNESCO Construction AI · Giao diện liên thông 2.1

13/12/2026 · 20 màn hình chính · dữ liệu mẫu trên trình duyệt.

## Mở bản thử
Giải nén ZIP và mở index.html bằng Chrome hoặc Edge hiện hành. Không cần cài Node.js hay .NET để bấm thử. Không dùng dữ liệu kế toán thật trong bản demo.

Chọn 20 phân hệ từ thanh bên hoặc nút “20 phân hệ”. Trên màn hình nhỏ, mở menu để chọn phân hệ và dùng nút Trợ lý AI để xem cột gợi ý. Bảng nhiều cột có thể cuộn ngang.

## Phần hoàn thiện ở bản 2.1
Các màn M00, M05, M08, M14, M15 và M16 dùng chung một phiên dữ liệu. M19 và tab cuối của các màn này hiển thị nhật ký thao tác trong phiên. Các phân hệ khác tiếp tục dùng bảng và kịch bản minh họa của bộ thiết kế 2.0; 60 tab phụ chưa phải 60 luồng xử lý máy chủ hoàn chỉnh.

- M08: lập đơn mua mẫu, trình, chọn người duyệt, sửa giá trị và bắt buộc duyệt lại. Người lập không tự duyệt; BOT không duyệt; quản lý tối đa 50 triệu, vượt hạn mức chuyển Giám đốc. Chỉ đơn đã duyệt tạo cam kết.
- M16: ghi chi phí từ đơn làm tăng thực tế và giảm cam kết còn mở tương ứng. Dự báo không bị cộng trùng. Đơn đã ghi chi phí không được sửa trực tiếp.
- M05: phụ lục 10 m²/10 triệu chỉ làm tăng hợp đồng và phạm vi sau khi Giám đốc duyệt, chưa tự tăng nghiệm thu hoặc tiền thu.
- M14: chặn trình nghiệm thu vượt phạm vi. NT-002 chỉ được xác nhận sau phụ lục có hiệu lực và bước trình hồ sơ. Nút xác nhận là mô phỏng hồ sơ đã đủ chữ ký hai bên, không tạo chữ ký điện tử.
- M15: phân bổ khoản thu mẫu, chặn thu vượt công nợ và chặn mã giao dịch trùng dù đổi số phiếu. Mã giao dịch được chuẩn hóa chữ hoa và bỏ khoảng trắng đầu/cuối.
- M00 và Copilot: hiển thị số liệu mới của cùng phiên, tách nguồn và phép tính. Hỏi công nợ hoặc chi phí để xem kết quả hiện tại.
- Lưu phiên trên trình duyệt, giữ trạng thái sau tải lại, cập nhật khi cùng nguồn mở ở thẻ khác, xuất JSON cả phiên hoặc CSV bảng hiện tại. CSV có dấu BOM tiếng Việt và chặn ô bắt đầu bằng ký tự công thức. Có xác nhận trước khi đặt lại riêng phiên mẫu.
- Khi bật trạng thái ngoại tuyến mẫu, các thao tác xác nhận hiệu lực mới bị chặn. Đây không phải cơ chế đồng bộ máy chủ.

## Kịch bản nên thử
1. Vào M08, ghi nhận 50 triệu từ PO-001. M16: thực tế 650, cam kết mở 100, chưa cam kết 280, dự báo vẫn 1.030 triệu. M00 cùng hiển thị kết quả này.
2. Lập PO-002 giá trị 30 triệu, trình, thử chọn BOT hoặc người lập để thấy bị chặn. Chọn quản lý để duyệt: chưa cam kết giảm còn 250, cam kết tăng tương ứng; dự báo vẫn 1.030.
3. Sửa PO-002 thành 60 triệu: đơn trở lại nháp. Trình lại, thử quản lý hạn mức 50 rồi chọn Giám đốc. Phê duyệt cũ không còn hiệu lực.
4. Vào M14 trước khi duyệt phụ lục để thử chặn nghiệm thu vượt phạm vi. Vào M05 trình và duyệt PL-001 bằng Giám đốc. Hợp đồng thành 1.010 triệu, nghiệm thu vẫn 100, công nợ vẫn 15.
5. Tại M14 trình và xác nhận ký mẫu NT-002. Nghiệm thu lũy kế 110; giữ lại 5,5; ứng thu hồi 20; tiền đã thu 60; còn thu 24,5 triệu. Tại M15 thu thêm 10 bằng mã mới, còn 14,5. Thử gửi lại mã này: bị chặn.
6. Tải lại trang, mở Nhật ký và Xuất dữ liệu phiên. Đặt lại mẫu khi muốn trở về số gốc. Nháp công việc cũ của bộ thiết kế 2.0 được giữ riêng.

## Phạm vi và giới hạn
Bản này hoàn thiện UI và quy tắc chạy trong trình duyệt. Không kết nối API, không đăng nhập thật, không kiểm quyền máy chủ, không ghi sổ hoặc gửi tiền, không gọi mô hình AI. Bộ chọn vai trò chỉ để kiểm thử quy tắc, không phải hệ thống xác thực. Không coi phiên dữ liệu trong localStorage là kho lưu trữ nghiệp vụ an toàn. Xóa dữ liệu trình duyệt có thể làm mất phiên.

Backend/Windows 1.2.0 giữ nguyên phạm vi riêng, chưa được nâng thành 20 phân hệ vận hành đầy đủ. Không dùng ZIP giao diện này để cập nhật EXE. Cần tiếp tục nối API, kiểm quyền phía máy chủ và nghiệm thu bằng dữ liệu thử trước khi dùng thật.

## Thành phần trong ZIP
- index.html: bản bấm thử một tệp, đã nhúng ảnh, phông chữ, CSS và JS.
- apps/web/public/san-pham/: nguồn HTML và JavaScript dùng trên website.
- scripts/test_construction_workflows.cjs: kiểm thử quy tắc và DOM.
- KIEM_THU.json: kết quả 54 kiểm tra, gồm điều hướng 80 tab.

Kiểm thử quy tắc: node scripts/test_construction_workflows.cjs
Kiểm thử cả DOM: cài jsdom 27.4.0 trong thư mục thử riêng, sau đó truyền đường dẫn tuyệt đối đến gói jsdom làm đối số cho lệnh trên. Kiểm tra DOM không chứng minh bố cục đã được nghiệm thu trên mọi thiết bị thực.

UNESCO — Ảnh xem trước responsive (11/12/2026)

Phạm vi
- image-preview-inputs.json liệt kê nguồn thực sự được <img> hoặc poster trên các trang Astro sử dụng.
- Không sửa ảnh gốc. Liên kết ảnh lớn, tải ảnh và tài liệu vẫn trỏ về đường dẫn cũ.
- OptimizedImage chọn ảnh theo srcset/sizes. Màn hình có mật độ điểm ảnh cao vẫn có thể dùng bản gốc để giữ rõ chữ.
- Video giữ nguồn phát; preload="none". Poster chỉ được gắn khi video cách vùng nhìn tối đa 400px.
- Banner hệ sinh thái đã tối ưu trước đó và phần ứng dụng/demo độc lập không thuộc bộ sinh này.

Tạo lại
1. cd apps/web và chạy npm ci nếu chưa có dependency.
2. Từ thư mục gốc repository:
   node scripts/media/build-image-previews.cjs --write
3. Chạy npm run build trong apps/web.

Khi thêm/bỏ ảnh hoặc trang
1. Build Astro để tạo HTML mới.
2. Từ gốc repository:
   node scripts/media/build-image-previews.cjs --refresh-inputs --write
3. Build lại.
Lệnh refresh đọc các ảnh/poster trong dist, ánh xạ preview về nguồn; không lấy ảnh chỉ xuất hiện ở href tải về.
Chỉ các preview cũ do bộ sinh quản lý, nằm trong public/media/previews, mới bị xóa khi hết sử dụng.

Kiểm soát chất lượng
- WebP quality 92, các mức 480 / 960 / 1280px, không phóng lớn nguồn.
- Chỉ giữ preview nhỏ hơn nguồn ít nhất 8%.
- Hash SHA-256 nguồn được kiểm trước/sau.
- image-preview-report.json ghi bytes gốc, bytes từng biến thể và tổng theo kích thước.
- Các tổng đó là tổng bộ tài nguyên, KHÔNG phải dung lượng tải đầu trang hay điểm tốc độ thực tế.

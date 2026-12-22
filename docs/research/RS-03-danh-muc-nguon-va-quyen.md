# RS-03 Danh mục nguồn và quyền sử dụng (vòng 6–7)

**Bản nháp, 2026-12-21.** Vai Product/BA: không chọn giải pháp kỹ thuật, không sao chép nội dung có bản quyền, không thu thập nội dung cộng đồng. Nền: `test-data/CAT_Test_Pack_02/sources.md` (16 nguồn SRC-01..16, đã tra bởi gói của PO). Tôi chỉ gọi là **đã xác minh** khi tự mở lại nguồn.

## 1. Xác minh lại trong vòng này
| Nguồn | Việc kiểm | Kết quả | Ngày tra | Quyền sử dụng |
|---|---|---|---|---|
| SRC-05 USNO Earth's Seasons 2024 (UT) | mở lại bảng | **Khớp**: 20/3 03:06; 20/6 20:51; 22/9 12:44; 21/12 09:20 | 2026-12-21 | chỉ dùng 4 mốc số để kiểm phép tính nội bộ; chưa xác nhận quyền nạp vào kho |
| SRC-12 GeoNames | mở trang export | **Khớp**: giấy phép CC-BY, cho dùng thương mại, phải ghi công GeoNames; dữ liệu "as is", không bảo đảm chính xác | 2026-12-21 (bản lưu trang 2026-12-20) | được dùng theo CC-BY; chưa tải dữ liệu; ghi công nếu dùng |
| SRC-09 OWASP Forgot Password | mở trang | Nêu: phản hồi giống nhau cho tài khoản có/không; token ngẫu nhiên an toàn, dùng một lần, có hạn; giới hạn tốc độ theo tài khoản hoặc kiểm soát khác; **"không khóa tài khoản vì tấn công quên mật khẩu"** và người dùng phải luôn có đường khôi phục, kể cả qua hỗ trợ | 2026-12-21 (bản lưu 2026-12-20) | chỉ trích ý, không chép |

**Liên hệ F-02 #35 (đầu vào cho PO/Dev, không phải quyết định):** nguồn này ủng hộ hai điều Q3 của PO đã nêu (phản hồi trung tính; yêu cầu bị từ chối không làm hỏng liên kết còn hạn) và gợi ý "luôn có đường khôi phục, có thể qua hỗ trợ" cho ca 3. Việc thêm kênh hỗ trợ hay không vẫn do PO quyết; Dev đánh giá giới hạn theo người yêu cầu.

## 2. Các nguồn còn lại: chưa xác minh lại trong vòng này
SRC-01..04, 06..08, 10, 11, 13..16: giữ nguyên ghi chú giới hạn trong `sources.md`. Trạng thái của tôi: **"đã tra bởi gói PO, chưa xác minh lại"**, không ghi "verified". Điểm cần xác nhận trước khi khóa: quyền trích từng mục; Y tiếng Việt, tên ghép, số kép (SRC-06/07); lịch sử múi giờ Việt Nam trước 1975 (SRC-04); giấy phép Swiss Ephemeris (SRC-02, 16; AGPL/thương mại, không mua, không tích hợp).

## 3. Chuẩn bản ghi nguồn (mọi nguồn mới theo mẫu này)
ID | URL/tên | tác giả/tổ chức | phiên bản, ngày truy cập | quy tắc được trích | bộ môn, phương pháp | độ phù hợp | quyền sử dụng | người xác minh | trạng thái (Nháp / Đã tra / Đã xác minh / Thiếu quyền). Thiếu nguồn hoặc quyền: mục tri thức giữ nháp.
Tách năm loại: (1) tính thiên văn, (2) quy ước trường phái, (3) biểu tượng truyền thống, (4) tâm lý học có bằng chứng, (5) biên tập của CAT. Chiêm tinh, thần số học là công cụ tham khảo tự khám phá: không dự đoán, không chẩn đoán, không đọc cảm xúc người khác (SRC-15).

## 4. Danh mục quyền: nguồn nào dùng được cho gì
- **Số thiên văn, thời gian (JPL, USNO, tzdb):** dùng làm đáp án đối chiếu nội bộ; ghi tham số; không nạp nguyên văn vào kho.
- **Sản phẩm/bài của đơn vị hành nghề (Numerology.com, Astrodienst):** chỉ làm nguồn quy ước; không chép bài luận giải; CAT biên tập lại thành tóm tắt mới, ghi nguồn.
- **GeoNames:** CC-BY, ghi công.
- **Cộng đồng:** không thu thập, không scrape (đóng góp trực tiếp hoãn).
- **Chuyên gia/PO:** cần văn bản cho phép dùng nội dung; chưa có.

## 5. 20 mục nháp của Bộ 02 (K2-01..20)
| Bộ môn | Loại nội dung | Số mục |
|---|---|---|
| An toàn | Chờ rà chuyên môn và địa phương | 1 |
| Chiêm tinh | Dữ kiện tính | 3 |
| Chiêm tinh | Dữ kiện tính độc lập với ý nghĩa biểu tượng | 1 |
| Chiêm tinh | Giới hạn dữ liệu đầu vào | 1 |
| Chiêm tinh | Quy tắc CAT | 1 |
| Chiêm tinh | Quy ước | 2 |
| Chiêm tinh | Ý nghĩa biểu tượng truyền thống | 1 |
| Giới hạn AI | Quy tắc sản phẩm | 1 |
| Quyền | Quy tắc sản phẩm | 1 |
| Thần số học | Chờ chuyên môn | 1 |
| Thần số học | Quy ước CAT chưa đầy đủ | 1 |
| Thần số học | Quy ước chờ chuyên môn | 4 |
| Tâm sự | Lời gợi mở biên tập CAT | 1 |
| Đối chiếu | Quy tắc sản phẩm và giới hạn | 1 |
Tất cả `approval_status = DRAFT`, `reviewer = null`, quyền "chưa xác nhận": **chưa nạp vào kho, chưa dùng làm đáp án cho AI**.

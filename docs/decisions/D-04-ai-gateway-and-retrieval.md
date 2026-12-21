# D-04 Cổng AI, một mô hình chính, truy xuất bằng tìm kiếm văn bản trước

**Trạng thái:** Đã quyết định
**Ngày:** 2026-12-20
**Chốt:** 2026-12-20 bởi vannguyen1206 (phản hồi Design vòng 1)
**Ảnh hưởng:** REQ-35, 39, CON-05, 12, 14, 15, 16; `design/ai-and-calc.md`
**Nghiên cứu:** RS-01 mục 3

## Câu hỏi
Có cần cơ sở dữ liệu vector, đồ thị tri thức, nhiều mô hình ngay từ đầu không; chọn nhà cung cấp theo tiêu chí nào.

## Các phương án
### A. Một mô hình chính qua lớp trừu tượng; tìm kiếm văn bản đầy đủ trong PostgreSQL; chỉ thêm tìm kiếm ngữ nghĩa khi đo được là cần (khuyến nghị)
- Tốt: ít bộ phận, rẻ, kho tri thức pilot nhỏ (vài trăm đoạn đã duyệt) nên tìm kiếm văn bản có bỏ dấu đủ; thêm phần mở rộng vector ngay trong PostgreSQL khi cần, không cần CSDL vector riêng.
- Xấu: truy xuất theo nghĩa kém hơn với câu hỏi diễn đạt xa chữ trong bài; bù bằng bước viết lại câu truy vấn trong cùng lần gọi mô hình.
### B. CSDL vector riêng + định tuyến nhiều mô hình
- Xấu: thêm dịch vụ, thêm chi phí, thêm chỗ giữ dữ liệu cần xóa (CON-04); chưa có bằng chứng cần.
### C. Đồ thị tri thức
- Xấu: nặng, chưa có yêu cầu nào đòi. **Loại ở MVP.**

## Khuyến nghị của AI
Phương án A. Kích hoạt thêm tìm kiếm ngữ nghĩa nếu bộ 50 ca thử không đạt ngưỡng (xem ai-and-calc.md mục 3.3). Chọn mô hình: thử mù theo kế hoạch DT-03; chỉ nhà cung cấp đã đủ điều khoản dữ liệu mới được nhận dữ liệu thật; DeepSeek và Z.ai chỉ thử bằng dữ liệu giả (RS-01 mục 3). Chưa gọi dịch vụ trả phí cho tới khi PO duyệt.

## Quyết định
Chọn phương án A. Một mô hình qua giao diện thay thế được, tìm kiếm văn bản trước, bộ tính tách khỏi AI. Giới hạn: dùng mô hình giả lập cho khung; chưa chọn nhà cung cấp, chưa duyệt khoản benchmark (kể cả 0,26 USD).

## Điều ta chấp nhận
Chất lượng tiếng Việt và chi phí thực tế chưa được đo; con số trong dự toán là kịch bản, không phải cam kết.

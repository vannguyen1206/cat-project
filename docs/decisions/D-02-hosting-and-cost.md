# D-02 Nơi chạy cho người dùng và chi phí hằng tháng

**Trạng thái:** Đã quyết định
**Ngày:** 2026-12-20
**Chốt:** 2026-12-20 bởi vannguyen1206 (phản hồi Design vòng 1)
**Ảnh hưởng:** CON-01, 04, 06, 12, 14; mục "Nơi chạy cho người dùng" của `design.md`
**Nghiên cứu:** RS-01 mục 5

## Câu hỏi
Sản phẩm sống ở đâu, người dùng vào bằng cách nào, bản mới đến tay người dùng ra sao, tốn bao nhiêu mỗi tháng. Đây là lựa chọn khó đảo ngược vì dữ liệu nằm ở đó.

## Các phương án
### A. Giai đoạn dựng và demo: chạy trên máy kỹ sư, 0 USD (luôn áp dụng)
Dữ liệu giả, PostgreSQL chạy bằng Docker trên máy, không dịch vụ trả phí. Đủ cho demo tuần 6.
### B. Pilot: ứng dụng trên một máy chủ nền tảng nhỏ + PostgreSQL có quản lý, vùng Singapore (khuyến nghị cho pilot)
- Tốt: có sao lưu hằng ngày giữ 7 ngày (gói Pro của Supabase theo RS-01), một nơi dữ liệu, bản mới đưa lên bằng một lệnh, việc nền chạy cùng ứng dụng.
- Xấu: khoảng 31–36 USD/tháng cố định (ước lượng, giá máy chủ ứng dụng chưa xác minh); dữ liệu ở nước ngoài nên thuộc diện rà luật (RS-01 mục 4).
### C. Pilot trên máy ảo tự quản (VPS) ở Việt Nam
- Tốt: rẻ hơn, dữ liệu trong nước.
- Xấu: tự lo sao lưu, vá lỗi, mã hóa, giám sát cho dữ liệu nhạy cảm; rủi ro riêng tư cao hơn với đội nhỏ; tốn công vận hành.
### D. Chỉ gói miễn phí cho pilot thật
- Xấu: gói miễn phí của Supabase không có sao lưu và tự tạm dừng sau 1 tuần không hoạt động; không đạt CON-04 và mức tin cậy tối thiểu. **Loại.**

## Khuyến nghị của AI
A cho dựng và demo; B cho pilot, **chỉ sau khi** (1) PO duyệt chi khoảng 31–36 USD/tháng, (2) rà luật dữ liệu xong, (3) danh mục ngoại lệ dữ liệu được PO duyệt. Chi phí AI (tối đa 50 USD/tháng theo CON-14) tính riêng, không nằm trong con số này. Người dùng vào bằng một địa chỉ web trên trình duyệt (CON-01), không cài ứng dụng.

## Quyết định
Chọn phương án A cho dựng và demo cục bộ; giữ B để so sánh khi chuẩn bị pilot. Giới hạn: chưa chọn vùng lưu, nhà cung cấp, mức mất dữ liệu 24 giờ hay duyệt chi; con số 31–36 USD/tháng chỉ là ước lượng cần xác minh. Không mở dịch vụ trên Internet, không dùng dữ liệu thật, không chi tiền.

## Điều ta chấp nhận
Tổng chi cố định pilot khoảng 31–36 USD, chi phí AI (tối đa 50 USD) tính riêng; nếu giá tăng hoặc cần khôi phục theo thời điểm (thêm 100 USD/tháng) thì phải xin duyệt lại.

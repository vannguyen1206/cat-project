# Trả lời của PO vòng 6–7 và cách áp dụng (2026-12-21)

**Nguồn:** `docs/changes/lich-su-review/CAT_Review_06_MVP_Handover.md` (PO gửi 2026-12-21). **Hiệu lực:** chỉ dẫn sửa **bản nháp**. Không phải duyệt đặc tả; không duyệt gộp Q5; không ghi PO duyệt hay chấp nhận rủi ro; chưa duyệt chi; không commit, push.

| Câu | PO trả lời (tóm tắt) | Đã áp dụng ở | Việc còn lại |
|---|---|---|---|
| Q1 | A: che nội dung ngay; khôi phục chữ chưa gửi chỉ khi đăng nhập lại đúng tài khoản trong cùng trang còn mở và còn quyền; cảnh báo mất chữ | F-02 bản 5 | ca kiểm bản mẫu (NOT RUN) |
| Q2 | tham số trải nghiệm dùng cho bản mẫu; phiên 24 giờ/7 ngày là giả định thử; tách hạn xóa tài khoản chưa xác nhận; chưa chốt 10 ký tự, 5 thư, 5 lần sai | F-02 bản 5 | Dev và người rà an toàn đánh giá |
| Q3 | Sửa A; ba ca; #35 mở khi chưa có phương án; không hứa luôn khôi phục | F-02 bản 5 | ca 3 chưa có phương án; chờ Dev (giới hạn theo người yêu cầu) |
| Q4 | giữ P1,3,5,6,10; P4, P7 chỉnh; P9 phân biệt; bốn phần S-24; chưa duyệt lời pháp lý | F-02 bản 5 | cập nhật ux.md khi PO duyệt; người có thẩm quyền xem chữ |
| Q5.1 | không có tìm kiếm Cộng đồng | F-03 bản 3 | |
| Q5.2 | 20 chủ đề, 50 phản hồi, giới hạn ký tự để thử giao diện; chưa trần 200 ghi chú; 2 giây, 30 giây AI, 6 lượt là giả định; lượt đặt lại 00:00 giờ Việt Nam | F-03, F-05 bản 3 | F-06, F-08: sửa theo mục này |
| Q5.3 | A khi người dùng xác nhận lưu bản sửa; hủy không làm mất bài | F-04 bản 3 | |
| Q5.4 | hỗ trợ luôn có; không tự đăng, không đổi người nhận; hạn chế đăng cần rà chuyên môn | F-04 bản 3; F-06 (còn) | F-06 |
| Q5.5 | tự duyệt biên tập, chờ 24 giờ không là xác nhận chuyên môn | F-07 bản 3 | |
| Q5.6 | CH-02 giữ hiện trạng; không điểm giao Mặt Trăng, góc chiếu; bản riêng tới khi xóa | F-08 (còn) | F-08 |
| Q5.7 | tham số F-09..14; khách bấm Báo cáo: đăng nhập, quay lại, không tự gửi; hạn mức đổi từ ngày kế; khóa do vi phạm còn mở | F-09..F-14 (còn) | F-12, F-14 |
| Ngữ cảnh AI | đề xuất người dùng biết và xác nhận khi bắt đầu trò chuyện rằng AI dùng các lượt cần thiết của hội thoại đang diễn ra; **nếu khác REQ-09, REQ-39, REQ-45 phải lập đề xuất thay đổi (CH) và trình riêng** | F-06 (còn), CH riêng | CH-03 đề xuất |

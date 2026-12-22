# CH-03 · Ngữ cảnh khi hỏi tiếp với AI (đề xuất; PO đồng ý nguyên tắc ở Review 08 Q1, **chưa duyệt văn bản này**)

Trạng thái: **Bản nháp đề xuất, bản 2.** PO (Review 08, Q1) đồng ý **hướng**: cho phép hỏi tiếp trong phiên có điều kiện. PO chưa xem văn bản này; không ghi "PO đã duyệt CH-03". Không thay REQ-09/37/39/45 cho tới khi PO xác nhận đúng phiên bản (theo SDD).

## Khoảng trống
Yêu cầu hiện có không nói rõ AI dùng những lượt nào của cuộc trò chuyện khi người dùng hỏi tiếp. F-06 bản 2 tự đặt "6 lượt, cần quyền nhóm Lịch sử trao đổi AI", mâu thuẫn REQ-39 (R-05 F06-N1); quy tắc đó đã gỡ.

## Đề xuất (theo bảng của PO)
| Tình huống | Hành vi |
|---|---|
| Bắt đầu phiên | Thông báo phần hội thoại trong phiên được dùng để trả lời và hỏi tiếp; người dùng **chủ động xác nhận** phạm vi này. Không thành quyền đọc hồ sơ, lá số, ghi chú, Tâm sự hay lịch sử khác. |
| Hỏi tiếp ngay | Dùng phần ngữ cảnh cần thiết, còn hợp lệ của chính phiên đó; hiểu đối tượng, không đoán cảm xúc người khác như sự thật. |
| Mở lại phiên cũ, phiên khác, đăng nhập lại | Xem lại theo quyền đọc hiện tại; muốn dùng lại cho AI thì kiểm quyền và phạm vi hiện có; chưa cấp quyền dùng lịch sử đã lưu thì cho chọn đoạn hoặc xác nhận tiếp tục với ngữ cảnh của phiên đó; không tự tạo quyền theo mục đích mới. |
| Đính kèm nội dung riêng | Xem trước nội dung và phạm vi; kiểm lại lúc gửi; quyền đọc khác quyền dùng làm ngữ cảnh. |
| Thu hồi, xóa, nguồn đổi quyền | Dừng dùng phần mất quyền cho phản hồi mới, kể cả qua tóm tắt, đề xuất hoặc dữ liệu trung gian; câu trả lời cũ theo quy tắc lịch sử/xóa đã duyệt; nếu thiếu thông tin thì nói không đủ và hỏi lại bằng dữ liệu được phép. |
| Không đồng ý hoặc hết lượt | Vẫn đọc kiến thức có sẵn, xem lịch sử còn quyền, lưu phần riêng, tiếp cận hỗ trợ an toàn; nếu chỉ dùng câu hỏi hiện tại thì nói rõ giới hạn. |
Số lượt ngữ cảnh cố định (6) **chưa chốt**; Dev đánh giá độ hữu ích, chi phí, giới hạn kỹ thuật. Cho phép theo phiên **không đổi** hạn mức 10 lượt/ngày và ngân sách 35 + 15 USD.

## So với yêu cầu hiện có (diff)
| Yêu cầu | Khác gì |
|---|---|
| REQ-39 (hiểu tiếng Việt, hỏi tiếp) | cụ thể hóa: ngữ cảnh là hội thoại trong phiên; thêm xác nhận lúc bắt đầu |
| REQ-09/45 (quyền theo mục đích) | giữ; xác nhận theo phiên **không** là quyền nhóm dữ liệu |
| REQ-37 (xem lại lịch sử) | tách "xem lại" và "dùng lại cho AI" |
| REQ-18/23 (xóa, thu hồi nguồn) | thêm: không lọt qua tóm tắt/dữ liệu trung gian |

## Ảnh hưởng đặc tả
F-06 (ĐK 12, 24, 25), F-02 (mục S-24, quyền theo mục đích), F-05 (hỏi tiếp từ ghi chú), F-09 (hỏi tiếp từ Tâm sự), F-13 (xóa không lọt qua tóm tắt), F-14 (không đổi hạn mức/ngân sách). Ca: D8-01, D8-02, KM-T11, B2-06-01, B2-06-07.

## Quyết định chờ PO
Xác nhận đúng phiên bản văn bản này (hoặc sửa). Nếu PO chọn giữ REQ-39 nguyên văn thì F-06 áp nhánh B (không xác nhận theo phiên).

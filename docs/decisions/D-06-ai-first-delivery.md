# D-06 Cách tổ chức AI Agent khi xây dựng

**Trạng thái:** Đã quyết định
**Ngày:** 2026-12-20
**Chốt:** 2026-12-20 bởi vannguyen1206 (phản hồi Design vòng 1)
**Ảnh hưởng:** CON-07; DT-07; `design/delivery.md`

## Câu hỏi
Dùng một Agent hay nhiều Agent song song; ai kiểm tra chéo.

## Các phương án
### A. Mỗi kỹ sư dùng một Agent chính theo từng nhóm công việc; thêm Agent rà soát riêng, ngữ cảnh mới, chỉ ở nhóm rủi ro cao (khuyến nghị)
- Tốt: ít xung đột, chi phí Agent thấp, vẫn có kiểm tra độc lập ở chỗ cần (quyền riêng tư, xóa, lịch hẹn, an toàn AI).
- Xấu: ít song song hơn B.
### B. Nhiều Agent song song theo mô-đun cho mọi nhóm
- Tốt: nhanh hơn trên giấy.
- Xấu: xung đột sửa chung tệp và cấu trúc dữ liệu, tốn công ghép; chưa có số đo năng suất; hệ số 1,5 chưa được xác nhận.

## Khuyến nghị của AI
A. Chỉ mở song song khi hai nhóm không chạm cùng mô-đun hoặc cùng bảng dữ liệu. Đo thật 1–2 tuần đầu rồi cập nhật dự báo.

## Quyết định
Chọn phương án A. Một Agent chính mỗi kỹ sư theo giả định nhân lực. Giới hạn: người hoặc Agent độc lập kiểm tra các nhóm rủi ro và ghi rõ ai kiểm tra gì; đo cả thời gian sửa và nghiệm thu trong hai tuần đầu.

## Điều ta chấp nhận
Hệ số năng suất vẫn là giả định đến khi có số đo.

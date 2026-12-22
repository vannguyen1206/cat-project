# Đối chiếu mã phát hiện và phiên bản (vòng 6–7)

**Bản nháp, 2026-12-21.** Tác giả sửa ≠ người rà đã xác minh lại. Mọi người rà là AI, không phải người.

## 1. Phiên bản R-05 đã rà so với gói hiện tại
R-05 rà các md5 cũ: F-03 040c5a2d, F-05 7ea77109, F-08 7c26ebf0, F-12 bbbc0852, ma trận ebf31292, câu hỏi d02bdedf. Gói hiện tại: F-03 bce534db, F-05 6e424584, F-08 9fc138be, F-12 23d31ef8 (đã đổi nhiều lần sau R-05, nên R-06 và R-07 rà trực tiếp văn bản hiện tại, không dựa vào kết luận R-05). Ma trận và tệp câu hỏi đã viết lại. Không có kết luận cũ nào được chép sang tệp mới.

## 2. Trạng thái theo từng đợt (mã → đọc chi tiết trong báo cáo gốc)
| Nguồn mã | Số mã | Tác giả đã sửa | Người rà xác minh lại (R-07) | Còn mở |
|---|---|---|---|---|
| R-03 F-02 (#35, #44–52) | theo R-03 | #44–52 sửa ở bản 4/5 (bằng chứng bản mẫu cho bản 4) | **chưa** rà lại bản 5 | #35 mở (chờ PO Q3 ca 3 và Dev) |
| R-04 (79 mã F-03..F-08) | 79 | R-05: 48 sửa, 28 một phần, 3 mở (xác minh bởi R-05 trên bản cũ) | F-06..F-08 xác minh lại ở R-06/R-07; F-03..F-05 **chưa** | xem R-05 phần 1 |
| R-05 mã mới F-06, F-08..F-14 (F-07 riêng) | 23 mã còn mở ở lần 1 + các mã đã sửa | đã sửa tại chỗ + mục bổ sung | R-07: 10 đã sửa, 10 một phần, 3 mở (F06-N2, F06-N3, F08-N4) | sau sửa lần cuối chưa rà lại |
| R-05 F-03..F-05 mã mới | theo R-05 | bản 3 (vòng này) | **chưa** | chưa kiểm |
| R-06 F-07 | 12 (5 Nặng, 7 Nhẹ) | bản 4 | R-07: 6 đã sửa, 5 một phần, 1 mở (R6-12); 2 Nặng mới R7-1/R7-2 | R7-1/R7-2 đã sửa ở bản 4 cuối, chưa rà lại |
| R-06 F-06..F-14 | 27 (5 Nặng, 22 Nhẹ) | sửa tại chỗ | R-07: 19 đã sửa, 7 một phần, 1 mở (F-08-R6-2) | F11-N4, F13-N4 sửa xong, chưa rà lại |
| R-07 mới | 2 Nặng + 17 Nhẹ | 2 Nặng F-07 + F11-N4 + F13-N4 đã sửa; 17 Nhẹ **chưa** | — | 17 Nhẹ mở |
| X1–X11, C1–C11 (liên đặc tả, phủ) | 11 + 11 | xử lý qua gán chủ ở F-06/F-09/F-10/F-11 và ma trận mục 5 | chỉ kiểm gián tiếp trong R-07 | không xác nhận đóng hết |

## 3. Kết luận trung thực
- Chưa có phiên bản nào được người rà xác nhận cuối cùng sau lần sửa mới nhất. Cần một đợt rà lần 3 trên md5 hiện tại trước khi trình PO từng tính năng.
- Verdict R-07 (trước lần sửa cuối): F-06, F-08, F-09, F-10, F-12, F-14 ĐƯỢC ở mức đặc tả; F-07, F-11, F-13 CẦN SỬA (đã sửa tiếp, chưa rà lại).
- F-01 bản 3 giữ nguyên là phạm vi nghiệp vụ đã duyệt, chưa Hoàn thành.

## 4. Cập nhật sau R-08 và R-09
R-08 (lần 3): F-07, F-11, F-13 ĐƯỢC; F-02..F-05 CẦN SỬA. R-09 (lần 4): F-02 ĐƯỢC mức đặc tả (#35 chờ PO/Dev); 4 Nặng mới (F-03 ĐK 24, F-04 ĐK 27, F-05 ĐK 22, F-07 ĐK 19) **đã sửa tại chỗ, chưa rà lại**; còn 14 Nhẹ mở. #44, #45, #46, #52 của R-03 sửa một phần hoặc mở. "Đã sửa" chỉ có nghĩa trong chữ đặc tả; chưa chạy ca nào.

R-10 (lần 5) và R-11 (lần 6): F-03, F-04, F-05, F-07 ĐƯỢC ở mức đặc tả, không còn Nghiêm trọng/Nặng; còn Nhẹ (F-03 10, F-04 5, F-05 và F-07 vài mã). F-02 ĐƯỢC (R-09), #35 chờ PO/Dev. Đây là kết luận của AI trên chữ đặc tả, chưa chạy ca nào, không phải duyệt của PO.

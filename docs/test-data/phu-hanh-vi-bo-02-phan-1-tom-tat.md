# Tóm tắt rà thủ công Bộ 02, dòng 1-56 (B2-01-01 đến B2-07-08)

Tệp chi tiết: `phu-hanh-vi-bo-02-phan-1.csv`. Rà theo kết quả kỳ vọng, không theo mã REQ. Điều kiện (ĐK) bổ sung "theo Bộ 02" ở cuối F-02..F-07 là bản sao của chính ca nên không tính là phủ độc lập, trừ khi nó thêm chi tiết.

## Số đếm theo muc_phu
| muc_phu | Số dòng |
|---|---|
| Day_du | 28 |
| Mot_phan | 17 |
| Baseline_F01 | 5 |
| Cho_quyet_dinh | 4 |
| Thieu | 1 |
| Hoan_ngoai_pilot | 1 |
| Tổng | 56 |

Quy ước: Baseline_F01 chỉ dùng khi mọi vế có ĐK F-01 (hoặc ĐK cộng tác); ba dòng F-01 có GAP được xếp Mot_phan hoặc Thieu (B2-01-05, 07, 08).
oracle_can: Khong = đáp án suy trực tiếp từ ĐK; PO = cần quyết định nghiệp vụ; Chuyen_mon = nội dung an toàn, AI, phương pháp; Dev = hành vi kỹ thuật chưa rõ. F-02..F-07 vẫn là bản nháp chưa duyệt.

## GAP quan trọng
1. B2-01-07: không ĐK nào cho đánh dấu hữu ích trên bài Khám phá (REQ-46); F-01 đã duyệt, cần /spec-change.
2. B2-01-05: F-01 không xác định "mở phiên bản cũ" và "không tự thay nguồn trong phiên đã lưu" (CH).
3. B2-07-08: F-07 (S-05 không hiện tên quản trị) mâu thuẫn F-01 ĐK 11 (bắt buộc hiện người duyệt).
4. B2-06-01, B2-06-07: ngữ cảnh hỏi tiếp phụ thuộc CH-03 chưa duyệt; không có tiêu chí đo "hiểu viết tắt".
5. B2-02-04: ca hết hạn mức thư và không còn liên kết chưa có phương án (#35 mở, BLOCKED_DECISION).
6. B2-03-04: nhãn chuyên gia sau tạm ngưng mới là [Đ] ở F-10 mục 10; F-10 ĐK 9 là [B].
7. B2-05-06: nhãn lời gốc chuyên gia và phần AI (REQ-38) không có ĐK đánh số ở F-05 hay F-11.
8. B2-07-02: không ĐK cho AI dùng v1 khi v2 chưa duyệt (D8-08).
9. B2-07-01: F-06 không có ĐK "AI chỉ dùng bài đang công bố"; chỉ có bản sao F-07 ĐK 15.
10. B2-07-06: không ĐK cho "không mở REQ-28" và quyền cụ thể của E1.
11. B2-06-03: tóm tắt chứa dữ liệu thu hồi chỉ có ĐK 12 [B] chờ CH-03.
12. B2-06-06: "thử lại kiểm ngân sách" sau lỗi đã tính phí không có ĐK.
13. B2-05-07, B2-05-08: đích cũ sau xóa N1, sửa/xuất của admin không có ĐK.
14. B2-03-02, B2-03-05: thành viên mở trực tiếp T3/T4; phân trang danh sách chủ đề không có ĐK riêng.
15. B2-02-08: không tái tạo tài khoản từ phiên cũ sau xóa tài khoản.
16. B2-04-08: ngoài pilot (REQ-36 tắt), cần PO xác nhận loại khỏi pilot.

## Mức đọc
Đọc kỹ: F-01 (toàn văn, trừ bảng 11 điểm Nhẹ cuối tệp bị cắt), ĐK của F-02..F-07, F-13 ĐK, F-10 ĐK 1-9 và mục 10. Đọc lướt: ux.md (chỉ bảng màn hình), requirements.md (chỉ REQ-27/36/46/48 bằng grep), Review 08 mục 3.1 và 3.3 (D8-xx), F-08/F-11/F-14 (grep). Chưa đọc `design/ux.md` luồng chi tiết nên mã màn hình chỉ theo bảng S-xx.

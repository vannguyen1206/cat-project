# Tóm tắt rà thủ công phần 2 (dòng 57 đến 112 của business-112.csv)

QA nghiệp vụ độc lập (AI), 2026-12-21. Không sửa đặc tả. Chi tiết từng dòng: `phu-hanh-vi-bo-02-phan-2.csv`.

## Số đếm theo muc_phu (56 dòng, B2-08-01 đến B2-14-08)
| muc_phu | Số dòng |
|---|---:|
| Day_du | 30 |
| Mot_phan | 23 |
| Thieu | 0 |
| Cho_quyet_dinh | 3 |
| Hoan_ngoai_pilot | 0 |
| Baseline_F01 | 0 |

Phần này không có dòng F-01 nên không có Baseline_F01.

## Quy ước đã dùng
- Các ĐK "theo Bộ 02" ở cuối F-08..F-14 chép lại nguyên kết quả kỳ vọng của ca. Tôi ghi nhưng không tính chúng để xếp Day_du. Day_du chỉ khi có ĐK độc lập kiểm từng vế.
- Cho_quyet_dinh: vế chính chưa có đáp án vì quyết định PO hoặc thiết kế chưa chốt.
- Mot_phan: có ĐK cho một số vế, thiếu ĐK cho vế còn lại. Cột ve_chua_phu nêu rõ.

## GAP đáng chú ý
1. B2-12-05: kênh xác minh để người bị khóa xem lý do chưa được F-02 mô tả (reset mật khẩu tài khoản khóa); thư khóa chờ PO.
2. B2-14-04: quy tắc kỳ chi phí cho tác vụ AI chạy qua 0h ngày 1 chưa có trong F-14 (ca ghi "quy tắc đã chốt").
3. B2-12-02: khách có được báo cáo trong pilot không (chờ PO); F-12 không có ĐK luồng khách.
4. B2-13-01: tổng kết B1 và lịch sử tham chiếu C1 sau khi xóa C1: hiển thị và thời hạn giữ bản chuyên gia chờ PO/Dev.
5. B2-13-02: vế "quyền tác giả theo baseline" không xác định được baseline hay ĐK.
6. B2-08-05: sửa giờ sinh tạo C2 riêng và T1 giữ C1 chỉ nằm ở Cách hoạt động; F-08 ĐK 4 chỉ nêu đổi hệ nhà; F-04 không có ĐK về mã kết quả.
7. B2-08-03: vế vị trí (địa tâm) giữ nguyên khi đổi hệ nhà không có ĐK; từ "địa tâm" không có trong F-08.
8. B2-09-08: lối vào ghi tâm sự/lập lá số, trạng thái rỗng, phone và desktop chưa có tiêu chí hay ĐK (T-22 chỉ nhắc).
9. B2-12-07: bước bỏ ẩn nội dung (F-12) không có ĐK nói không đổi trạng thái tri thức hay quyền trích.
10. B2-12-08: không rõ U2 là tác giả hay người báo, nên chưa rõ ai thấy lý do khi mở thông báo cũ.
11. B2-12-01: giới hạn độ dài lý do [10..500] chờ PO và chỉ nằm ở bảng dữ liệu, không ĐK.
12. B2-11-08: "lời chuyên gia nguyên" khi AI giải thích; ĐK REQ-38 của F-11 ghi "chờ viết".
13. B2-09-04: chặn phần mất quyền đối chiếu khi hỏi tiếp; ĐK F-06 14 chỉ nói nhóm AI; hỏi tiếp phụ thuộc CH-03.
14. B2-10-05, B2-11-02: "không ghi doanh thu, thu tiền, giao dịch" chỉ ở phần Không bao gồm, không có ĐK.
15. B2-14-01: một câu gọi mô hình 2 lần vẫn một lượt, ghi 2 khoản chi: không có ĐK.
16. B2-13-07: bằng chứng xóa, thời hạn sao lưu, không ai xem được bản cũ: không có ĐK (F-13 mục 11 chỉ kiểm không sống lại).
17. B2-14-08: ĐK 9 chỉ [B], chưa chốt trang, thiết bị, mạng; "tách AI và trang" không có ĐK.
18. B2-10-08: không hiện đánh giá, lọc nâng cao (REQ-15, 49) không có ĐK (F-09 ĐK 1 có mẫu cho tab ẩn, F-10 không).
19. Nhẹ: B2-09-07, B2-13-04 mục độc lập (J2, N2) còn nguyên: chỉ F-13 ĐK 6 (lá số) có vế "không xóa nhầm".
20. Nhẹ: B2-08-01 Chiêm tinh không đòi họ tên; B2-08-08 tên gốc giữ nguyên và chuẩn hóa: không ĐK.

## Mức đọc
- Đọc kỹ toàn văn F-08..F-14, `ux.md` (bảng màn hình) và các REQ/CON/T liên quan trong `requirements.md`.
- Đọc lướt: F-02..F-07. Chỉ lấy danh sách ĐK đánh số (một số dòng bị cắt ở 650-900 ký tự: F-02 ĐK 14, F-04 ĐK 8, 9, 23, F-06 ĐK 12, F-07 ĐK 3) và grep mục liên quan; không đọc hết phần mô tả. Các dòng chéo dựa vào chúng (B2-09-04, B2-09-07, B2-12-02, B2-12-05, B2-12-07, B2-13-02, B2-13-03, B2-14-01..03) có độ tin thấp hơn.
- Không đọc `F-01` (không có dòng F-01 trong phần này) và không đọc `CH-*.md`, `reviews/`, `traceability.md`.
- Oracle của mọi dòng vẫn là "đề xuất"; cột oracle_can chỉ cho biết ai phải xác nhận đáp án.

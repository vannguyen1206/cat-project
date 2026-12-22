# CH-05 · Gói thay đổi "Knowledge Model tối thiểu" (đề xuất, chờ PO)

**Bản nháp.** Theo Review 08 mục 6. Không tự cấp mã chính thức, ngày hay công; không thêm UI ngoài mức tối thiểu.

## Phân loại: làm rõ so với mới
| Nội dung | Loại | Chỗ ở | Pilot |
|---|---|---|---|
| Quyền sử dụng **theo mục đích** (đọc, AI, trích dẫn, đối chứng) | Làm rõ REQ-16/CON-09 | F-07 ĐK 23 | Có |
| Phân nhóm A/B/C và cổng xác nhận chuyên môn | Làm rõ REQ-16 (xác nhận chuyên môn đã có trong CON/REQ liên quan) | F-07 ĐK 3, 25 | Có |
| Danh sách tác động khi thu hồi/đổi quyền nguồn | Làm rõ REQ-23 | F-07 ĐK 24 | Có |
| Nhiều nguồn cho một bài; một nguồn nhiều bài (Source Evidence) | **Mới (metadata)** | model §2 | Metadata, không UI riêng |
| Quan hệ đơn giản giữa đơn vị tri thức; điều kiện luận giải | **Mới (schema nghiệp vụ/seed)** | model §2 | Seed/metadata, không Rule Builder |
| Nơi lưu bản gốc và xử lý nghiên cứu ngoài CAT; tác động theo luận điểm; sửa/xóa mục gap lỡ ghi dữ liệu cá nhân | Làm rõ REQ-16/23/47 (kiểm soát, không tính năng mới) | F-07 ĐK 28, 29, 33 | Có (trường và hành vi cơ bản) |
| Hàng chờ rà; phân công người rà | Mới ở mức bộ lọc danh sách | UX KM-S06 | Bộ lọc, không giao việc tự động |
| Đơn vị tri thức tách khỏi bài Khám phá | **Mới (mô hình)** | model §2 | Một bài = một đơn vị trong pilot (nếu PO chọn A) |
| Đồ thị tri thức, Rule Builder, đa vai tự động, đồng bộ SharePoint/NotebookLM, tự phát hiện gap, đề cử cộng đồng, nhiều tầng release, dashboard chất lượng | Mới, **hoãn sau pilot** | — | Không |

## Hướng PO theo Review 09 (để soạn; chưa duyệt văn bản)
PO đề nghị **phương án A** (gói tối thiểu) kèm làm rõ: quyết định phạm vi, không phải mua SharePoint; quan hệ/căn cứ ở mức metadata và dữ liệu mẫu; không thêm đồ thị, Rule Builder, luồng tự động, vai đăng nhập mới; pilot có thể một bài = một đơn vị tri thức nhưng không đồng nhất hai khái niệm; lưu trữ theo hướng B của KM Model (xem `design/knowledge-management-model.md` mục 2b). Chưa duyệt văn bản; chờ PO duyệt đúng phiên bản này.

## Chờ PO
A) chấp nhận gói tối thiểu ở trên; B) chỉ giữ phần "làm rõ", hoãn phần "Mới"; C) khác. Giữ REQ-48 hoãn; không đổi F-01.

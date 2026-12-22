# R-25 · Đóng lỗi Nhẹ của R-24, phần tài liệu

**Ngày:** 22/12/2026. **Người lập:** tác tử AI, **cũng là người sửa**. Đây là tự kiểm sau sửa, không phải rà độc lập, không phải duyệt của PO. Dữ liệu giả; mọi ca vẫn NOT RUN trên phần mềm thật. F-01, F-02 và `requirements.md` không đổi.

**Nghĩa trạng thái:** "Đã sửa, chờ rà" = văn bản đã đổi và tự kiểm khớp, chưa có người khác xác nhận. "Thuộc bản mẫu" = tác tử bản mẫu xử lý; ở đây không sửa và không kết luận.

**Cập nhật 22/12/2026 sau R-26 (chữ bên dưới giữ làm lịch sử):** R-26 xác nhận cả mười lỗi Nhẹ đã có sửa thật, gồm phần bản mẫu (3, 4, 5, 6, 10). Mục 3 dòng 5: bản mẫu **đã** mô phỏng điều kiện 8 (ca L23 đạt). Mục 3 dòng 6: màn mất quyền **đã** có "Về Cộng đồng" và "Về Khám phá" (UX01-b-2, LDA-33 đạt). Các tệp ở mục 4 ý 4 đã được R-26 rà. Xem `R-27-dong-loi-r26.md`.

## 1. Mười lỗi Nhẹ
| Mã | Bản trước | Bằng chứng sau | Trạng thái |
|---|---|---|---|
| Nhẹ 1 | F-14 ĐK 26: "một lần từ chối trước chốt" không rõ của yêu cầu nào | F-14 ĐK 26 và LDA-32 gán: Y01–Y04 chốt; Y05 tranh chỗ; Y06 hết hạn; Y07 hết suất rồi bị từ chối trước chốt; lịch hủy vì quá tải là của Y02. Năm kết quả giữ nguyên: 4 giờ và 20 giờ; 3 lượt; 1/7; 2/4; 1 | Đã sửa, chờ rà |
| Nhẹ 2 | CH-07 mục 0 không xếp F-10 ĐK 26; mục 3 ghi UX03 và ma trận "chưa kiểm ở đây" | Mục 0: ĐK 26 vào phần A, B dùng lại. Mục 3: tách hai dòng, có bằng chứng; bản mẫu UX03 ghi "còn lệch một phần" | Đã sửa, chờ rà |
| Nhẹ 3 | Bản mẫu: trần 15:00 cố định cho vụ tiền | Văn bản đã đúng: F-11 ĐK 47, 52 (mốc = hạn hoàn tất của giờ) | Thuộc bản mẫu |
| Nhẹ 4 | Bản mẫu: ngưng khi đối soát mà chưa trả chỗ | Văn bản đã đúng: F-11 ĐK 48; ca DL-L25 | Thuộc bản mẫu |
| Nhẹ 5 | Bản mẫu thiếu hạn 12 giờ làm rõ, gói bị gỡ, chuyên gia tự nghỉ | Văn bản đã có: F-11 ĐK 44; F-02 ĐK 51c, 51d; F-10 ĐK 29; ca DL-L20, L30, LDA-33 | Thuộc bản mẫu |
| Nhẹ 6 | Khoảng trống giữa hai buổi: bản mẫu 15 phút, dữ liệu mẫu 0 | Tài liệu thống nhất mặc định **0**, 15 phút chỉ là biến thể: F-10 ĐK 28, F-11 ĐK 45, CH-07 mục 2.6, DL-L21. Không cần sửa tài liệu | Thuộc bản mẫu |
| Nhẹ 7 | `hanh-trinh` mục 6: "23 cặp màu nhập tay" | Dòng tương phản theo R-17 V4.2: đo trên phần tử hiển thị, thấp nhất 3,63:1 với viền; ghi rõ chỉ là bản mẫu | Đã sửa, chờ rà |
| Nhẹ 8 | F-10, 11, 12, 13: "chưa có bản mẫu cho tính năng này" | Dòng "Mức" của bốn tệp nêu luồng bản mẫu đã có một phần; ca theo mã vẫn NOT RUN | Đã sửa, chờ rà |
| Nhẹ 9 | Phiếu D1: 3A rộng hơn câu mở đầu; 51e ở 3B dù cùng màn với ĐK 17 | Phiếu D1 mục 3 có đoạn "PO lưu ý hai điểm về phạm vi". Danh sách ĐK ở 3A, 3B không đổi | Đã sửa, chờ rà |
| Nhẹ 10 | Kiểm L11 dừng thay vì báo trượt | — | Thuộc bản mẫu (tệp kiểm) |

## 2. Đồng bộ "tám điều kiện" (F-11 ĐK 40)
- Đổi "bảy" thành "tám": F-11 ĐK 27, 40, 43, 47 và bảng trước/sau; F-14 ĐK 26; `dat-lich-trang-thai-va-thong-bao.md` (hai chỗ); `ca-mau-chuyen-gia-p1.md` (hai chỗ); `dich-vu-chuyen-gia-va-thanh-toan.md`; ca DL-L19, DL-L23.
- DL-L23 thêm hai biến thể cho điều kiện 8: (8a) đủ số buổi trong ngày; (8b) hết suất pilot. Không thêm mã ca.
- F-10 ĐK 23 dẫn tới điều kiện 8. Ma trận hành động dòng U3-13 dẫn tám điều kiện và DL-L23.
- Hệ quả cần PO/người rà xem: khi không đạt điều kiện 8, lý do được xếp vào nhóm "hết tải" (F-11 ĐK 54d, F-14 ĐK 26, `dat-lich` mục 4a). Đây là cách xếp do Agent chọn, lớp Đề xuất.
- Chữ "bảy điều kiện" còn lại chỉ ở F-11 ĐK 40 (ghi lịch sử), R-24 và tệp này.

## 3. Mâu thuẫn thấy thêm
| # | Mâu thuẫn | Xử lý |
|---|---|---|
| 1 | R24-05 mới sửa một phần: CH-07 mục 7 thiếu CH-08 trong bảng, ý 5 trái ý 4; CH-DRAFT-A vẫn đề nghị "số trống sau CH-07"; CH-08 nói chưa tệp nào dùng mã | Ba tệp nay cùng một đề nghị: 07 đặt lịch, 08 ghi chú Khám phá, CH-DRAFT-A số kế tiếp. Chưa cấp mã |
| 2 | R24-06 mới sửa một phần: phiếu D1 mục 3B ghi "bản mẫu còn chạy theo đích cũ", mục 4 dẫn `r12`, mục 5 còn lỗi nhãn đã hết | Đã sửa cả ba chỗ |
| 3 | F-03, 04, 05, 06, 08, 09, 14 cũng ghi "chưa có bản mẫu"; F-08 còn tự trái ĐK 5 | Sửa như Nhẹ 8 |
| 4 | Gói bàn giao mục 8 xếp cả F-10 ĐK 22–29, F-11 ĐK 23–54 vào phần A, trái CH-07 mục 0 | Sửa theo CH-07 |
| 5 | Bản mẫu không thấy mô phỏng điều kiện 8 (tìm chữ trong `ux-luong/app.js`, chưa chạy) | Thuộc bản mẫu, **còn mở** |
| 6 | Bản mẫu UX01 nhánh mất quyền có "Về Khám phá" và "Liên hệ hỗ trợ" hoặc chỉ "Về Khám phá"; F-02 ĐK 51e yêu cầu "Về Cộng đồng" và "Về Khám phá" (đọc mã lúc 04:15 UTC) | Thuộc bản mẫu, **còn mở** |

## 4. Còn mở, không đóng ở đây
- Lỗi Nhẹ cũ của F-02 từ R-08, R-09 (R8-3, R8-4, R8-5, R9-1, R9-3, R9-4): không thuộc R-24; sửa sẽ đổi md5 F-02 đang trình D1.
- R20-N2: bốn mốc Mặt Trời A2-035, 036, 038, 039 chưa có dòng gốc. Cần người mở nguồn và lưu nguyên văn; không điền thay.
- R20-09 phần nguồn ngoài; R20-10 phần ảnh chưa người xem: không đổi.
- Các tệp R-24 ghi "chưa đọc" (dịch vụ, ca mẫu, vận hành, quy chuẩn UI, kiểm kê màn, CSV, nháp tri thức, R-17 vòng 1–3): **chưa rà ở đây**; chỉ sửa chữ "bảy" ở hai tệp đầu. Chờ rà độc lập riêng.
- Toàn bộ phần sửa trong R-25 chưa có người khác rà.

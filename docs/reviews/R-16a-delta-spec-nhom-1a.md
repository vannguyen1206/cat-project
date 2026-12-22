# R-16a Delta đặc tả nhóm 1a (F-02, F-03, F-04, F-05, F-09, F-10, F-13) theo Review 10 Phần II mục 4

**Người lập:** tác tử AI BA, 2026-12-21. Phạm vi: chỉ các F nêu trên; không sửa F-01, không đổi quy tắc đã duyệt. Mọi ĐK mới là **[Đ] đề xuất, chưa duyệt, NOT RUN**, nằm ở mục cuối "## Bổ sung Review 10" của từng tệp. Không có giải pháp kỹ thuật; TTL, sao lưu, ngoại lệ pháp lý, thực thi ghi "Dev quyết".

## 1. ĐK mới thêm (số, tệp, mức)
| Tệp | ĐK mới | Mức | Mã ca | Chủ trì |
|---|---|---|---|---|
| F-02 | 49 | S | B2-09-04 | F-02 (quyền Đối chiếu độc lập quyền AI) |
| F-03 | 26, 27 | S | B2-03-02; B2-03-05 | F-03 |
| F-03 | 28 | B | B2-03-04 | F-10 quy tắc; F-03 hiển thị; nhãn là ĐỀ XUẤT chờ PO |
| F-04 | 29 | B | B2-03-04 | F-04 (chuyên gia ngưng không đăng vai chuyên gia) |
| F-05 | 24, 25 | S | B2-05-07; B2-05-08 | F-05 (hậu quả F-13) |
| F-05 | 26 | B | B2-05-06 (B2-11-08) | F-05 nhãn; F-11 bản gốc; chờ REQ-38 |
| F-09 | 22 | S | B2-09-04 | F-09 (nối F-02 ĐK 49, F-06 [B]) |
| F-09 | 23, 24 | S | B2-09-05; B2-09-01 | F-09 |
| F-09 | 25 | B | B2-09-08 | F-09 + UX, tiêu chí "đủ lối vào" chờ PO |
| F-10 | 19, 20, 21 | S | B2-03-04/B2-11-06; B2-10-05; B2-10-08 | F-10 |
| F-13 | 15, 16, 17, 19 | S (17 và 19 có vế [B]) | B2-02-08; B2-13-04/B2-09-07; B2-13-01; B2-13-07 | F-13 |
| F-13 | 18 | B, BLOCKED_DECISION | B2-02-04 | F-13, chờ #35 (không quyết) |
Tổng 20 ĐK mới: F-02 1, F-03 3, F-04 1, F-05 3, F-09 4, F-10 3, F-13 5. Số lớn nhất trước đó (kiểm bằng grep): F-02 48, F-03 25, F-04 28, F-05 23, F-09 21, F-10 18, F-13 14 (mục đánh số 14; ĐK 1–9).

## 2. Mệnh đề đã có ĐK (không nhân bản)
| Mệnh đề (Review 10 mục 4 / CSV) | ĐK có sẵn |
|---|---|
| Khách/thành viên không thấy mục riêng, ẩn; lọc từng phản hồi trước phân trang và số đếm (phản hồi) | F-03 ĐK 1, 3, 4, 13, 14, 17; ĐK 23 (danh sách, không lộ); ĐK 22 (đường dẫn trực tiếp); phần danh sách còn thiếu lọc-trước-trang đã thêm ở ĐK 27 |
| Không có tìm kiếm Cộng đồng trong pilot (B2-03-08) | F-03 ĐK 25 + bước 15 (F-01 ĐK 12, không sửa); không thêm ĐK |
| Số kết quả chuyên gia không lộ chuyên gia chưa công khai; tạm ngưng ngừng công khai ngay | F-10 ĐK 4, 5 |
| Mở mục đã xóa hiện S-28; xóa lần hai | F-13 ĐK 1, 3 và mục 9 |
| Xóa lá số không xóa bản cùng đầu vào | F-13 ĐK 6 |
| Xóa tài khoản: phiên kết thúc, đăng nhập như sai mật khẩu, hủy lịch | F-13 ĐK 5, 5b; F-02 ĐK 8 |
| Admin không mở ghi chú, Tâm sự; không quét | F-05 ĐK 9, 19; F-09 ĐK 6 (phần sửa/xuất/tìm marker thêm ở F-05 ĐK 25) |
| Đối chiếu bị thu hồi thì ngừng ngay; AI: thu hồi nhóm | F-09 ĐK 4; F-06 ĐK 14 (không sửa); độc lập hai quyền thêm ở F-02 ĐK 49 |
| Đổi chính sách không tự mở quyền mục đích khác | F-02 ĐK 39, 46 |
| Tab/chức năng chưa bật không hiện; tài khoản mới không kết quả giả | F-09 ĐK 1, 21; F-10 ĐK 21 (mới) cho đánh giá/lọc |
| U2 mở T3/T4: kết quả | F-03 ĐK 22 (nêu kết quả), tính giống nhau thêm ở ĐK 26 |
| B2-04-08 (thông báo trả lời cộng đồng) | F-04 ĐK 27 [B], ngoài pilot (REQ-36 tắt) |
| B2-02-04 hết thư, hết liên kết | F-02 ĐK 40, 47, 48 [B] (#35 mở) |
| Bật hồ sơ, rò thông tin riêng trong chữ tự do | F-10 ĐK 17, 18 và mục 12 |
| Lịch sử xóa: C2 độc lập "lá số" | F-13 ĐK 6 (N2/J2: F-13 ĐK 16 mới) |
| TTL 30 ngày, ba việc tách riêng (thu hồi / xóa / bản đã gửi ra ngoài), khôi phục thử F13-R1 | F-13 ĐK 7 và mục 11; chi tiết thời hạn sao lưu: Dev quyết |

## 3. Bỏ hoặc cần PO
- **Ngoài pilot (không thêm yêu cầu):** REQ-36 (B2-04-08, F-04 ĐK 27), REQ-43 (đích hỏi tìm hiểu dịch vụ, F-05 bảng đích), REQ-15, REQ-49 (chỉ ghi âm tính ở F-10 ĐK 21), REQ-48 (hoãn; F-03 "Không bao gồm"). Không biến thành yêu cầu mới.
- **Cần PO:** (1) nhãn nguyên văn "Chuyên gia tại thời điểm trả lời" và hiển thị phản hồi cũ sau khi chuyên gia được bật lại (F-03 ĐK 28, F-10 ĐK 19); (2) chuyên gia đang ngưng có được đăng như người dùng thường không (F-04 ĐK 29); (3) #35 và đường xóa cho tài khoản bị khóa (F-13 ĐK 18); (4) tổng kết B1 hiển thị C1 đã xóa ra sao, thời hạn chuyên gia giữ bản (F-13 ĐK 17); danh mục ngoại lệ pháp lý (F-13 mục 12); (5) nội dung REQ-38 và chữ nhãn lời gốc/AI (F-05 ĐK 26); (6) danh mục loại gói pilot: REQ-42 nêu 4 nhóm tham khảo, ca B2-10-05 ghi 3 loại (F-10 ĐK 20); (7) tiêu chí "đủ lối vào" T-22 (F-09 ĐK 25); (8) tham số 20 chủ đề/trang, Q2 (F-03 ĐK 27); (9) CH-03 (hỏi tiếp từ Tâm sự/đối chiếu).
- **Dev quyết:** TTL và thời hạn sao lưu, bằng chứng xóa, cách chặn phiên cũ, cách lọc/đếm trước phân trang, giữ bản chuyên gia đã nhận.

## 4. Mâu thuẫn và vấn đề phát hiện (chưa sửa văn bản cũ)
1. F-03 "Trường hợp đặc biệt" ghi nhãn của chuyên gia bị tạm ngưng "giữ nguyên"; F-10 mục 10 (đề xuất của PO) ghi nhãn "Chuyên gia tại thời điểm trả lời". Hai chỗ chưa khớp; F-03 ĐK 28 dùng bản F-10, chờ PO.
2. F-13 có hai mục đánh số 9 (ĐK 9 [B] và mục 9 ma trận) và mục 10–14 là bổ sung không phải ĐK; CSV đề xuất số 10–12 đã lỗi thời. ĐK mới dùng 15 trở đi.
3. F-09 có mục bổ sung 11–19 xen với ĐK 18; CSV đề xuất ĐK "số 22" khớp số mới; F-09 ĐK 20, 21 là bản mô tả ca (CSV gọi "bản sao"), F-09 ĐK 24 khóa vế liệt kê.
4. B2-13-02 ("quyền tác giả theo baseline") không xác định được baseline/REQ nào: **không thêm ĐK**, cần PO/QA làm rõ ở bước sửa oracle (ghi nợ).
5. REQ-42 (4 nhóm gói) lệch ca B2-10-05 ("3 loại").
6. F-05 ĐK 24 cần PO đọc đúng nghĩa "đích cũ không dùng lại" (đã viết theo hướng quan sát được: đường dẫn/nháp cũ báo không khả dụng, không hiện nội dung khác thay vào).
7. F-06, F-08, F-11 trong thư mục features thay đổi trong lúc chạy do tác tử khác, không thuộc phạm vi này.

# R-16b · Delta đặc tả nhóm 1b (F-06, F-08, F-11, F-12, F-14) theo Review 10

**Người lập:** tác tử AI (vai BA sản phẩm). **Không phải duyệt của PO.** Phạm vi: Review 10 Phần II mục 2 (Nhóm 4), mục 4 và `test-data/bang-112-ca-chi-tiet.csv` cho các ca B2-06, B2-08, B2-11, B2-12, B2-14 còn "Một phần/Thiếu/Chờ quyết định". Chỉ **thêm** mục "Bổ sung Review 10" cuối tệp; không sửa F-01, không sửa ĐK đã có, không đổi quy tắc đã duyệt (35/15/50 USD, 10 lượt/ngày giữ nguyên). Không có giải pháp kỹ thuật. Tất cả ca NOT RUN.

## 1. ĐK mới thêm
| Tệp | ĐK mới | Mức | Nội dung |
|---|---|---|---|
| F-06 | 28 | S | Hỗ trợ an toàn mở kể cả 0 lượt/0 ngân sách/AI lỗi (B2-06-04) |
| F-06 | 29 | S | Hai yêu cầu tranh lượt/ngân sách cuối; yêu cầu thua biết đúng lý do (B2-06-05) |
| F-06 | 30 | S | Retry sau lỗi đã tính phí vẫn kiểm lượt và ngân sách (B2-06-06) |
| F-06 | 31 | S | Kết quả tính gốc không bị AI ghi đè (B2-06-08) |
| F-06 | 32 | B | Lời chuyên gia gốc không bị AI sửa; chờ REQ-38 (B2-06-08, B2-11-08) |
| F-08 | 31 | S | Giờ không tồn tại: hai nhánh test; giờ lặp chọn offset (B2-08-04) |
| F-08 | 32 | S | Đổi hệ nhà không đổi vị trí địa tâm cùng UTC (B2-08-03) |
| F-08 | 33 | S | Sửa dữ liệu sinh tạo bản mới; tham chiếu cũ giữ (B2-08-05) |
| F-08 | 34 | S | Họ tên gốc và chuẩn hóa tách riêng (B2-08-08) |
| F-08 | 35 | S | Chiêm tinh không đòi họ tên; không gọi AI khi nhập; màn trống có lối tiếp (B2-08-01) |
| F-08 | 36 | B | Y/Đ/11/22/33 chờ chuyên môn (B2-08-08) |
| F-11 | 20 | S | Buổi đã diễn ra còn nợ tổng kết khi chuyên gia bị ngưng (B2-11-06) |
| F-11 | 21 | S | Tổng kết không chép dữ liệu đã thu hồi (B2-11-07) |
| F-11 | 22 | S | Không ghi giao dịch; giá lịch đã xác nhận giữ nguyên (B2-11-02) |
| F-12 | 15 | S | Lý do báo cáo, báo trùng, người báo không tự gỡ (B2-12-01) |
| F-12 | 16 | S | Khách chỉ đọc; báo cáo cần tài khoản [Đ cần PO] (B2-12-02) |
| F-12 | 17 | S | Bỏ ẩn không đổi trạng thái tri thức/quyền trích (B2-12-07) |
| F-12 | 18 | S | Tách người báo cáo và tác giả (B2-12-08) |
| F-12 | 19 | B | Người bị khóa đã xác minh: kết quả tối thiểu, yêu cầu xử lý dữ liệu của mình, không email khóa riêng (B2-12-05) |
| F-12 | bảng T1..T7 | - | Một bảng tình huống/điều kiện/biện pháp/hủy bỏ/thời hạn/ai thấy lý do/lối xử lý dữ liệu |
| F-14 | 18 | S | Lượt khác số lần gọi; chi ghi mọi lần có phí; ba tình huống 35 USD chat / 50 USD tổng / hết 10 lượt |
| F-14 | 19 | B | [Đ] Kỳ ngày/tháng giờ Việt Nam, lần gọi qua 0h (B2-14-04); **Dev đánh giá khả năng kiểm soát; PO xác nhận** |

Tổng: F-06 5, F-08 6, F-11 3, F-12 5 (+1 bảng), F-14 2 = 21 ĐK mới.

## 2. Mapping mệnh đề (mục 4 và ca) sang ĐK đã có hoặc mới
| Mệnh đề / ca | ĐK đã có (không nhân bản) | ĐK mới | Ghi chú |
|---|---|---|---|
| AI & an toàn: hỗ trợ mở kể cả 0 lượt/0 ngân sách (B2-06-04) | F-06 ĐK 3, 17(b)(c); CON-15 | F-06 28 | thêm: không thay bằng luận giải, không chi, không chuyển nhật ký |
| Hai yêu cầu tranh lượt cuối (B2-06-05) | F-06 ĐK 2(c), 16(a), 26 | F-06 29 | thêm: yêu cầu thua biết lý do |
| Retry tính phí kiểm hạn mức (B2-06-06) | F-14 mục 10; F-06 ĐK 16(a)(b) | F-06 30 | |
| Lời chuyên gia/kết quả tính gốc không bị AI ghi đè (B2-06-08, B2-11-08) | F-06 ĐK 6 [B], 9, 22 | F-06 31, 32 | 32 chờ REQ-38 |
| Hiểu ngữ cảnh, hỏi tiếp, tóm tắt thu hồi (B2-06-01, 03, 07) | F-06 ĐK 12, 27 [B] | không | chờ CH-03; không thêm |
| Hỏi theo bài, nguồn thu hồi (B2-06-02) | F-06 ĐK 7, 18, 22, 25 | không | đủ |
| Lá số: thiếu giờ không giả định | F-08 ĐK 2, 11, 12; REQ-21; LS-03 | không | đủ, chỉ ánh xạ |
| Giờ không tồn tại: hai nhánh test; giờ lặp chọn offset (B2-08-04) | F-08 ĐK 13 | F-08 31 | ĐK 13 đủ về nguyên tắc; ĐK 31 tách hai nhánh test |
| Đổi hệ nhà không đổi vị trí địa tâm (B2-08-03) | F-08 ĐK 1, 3, 4, 14 | F-08 32 | A2-001 đang cách ly: chỉ kiểm quan hệ |
| Sửa dữ liệu sinh tạo bản mới; bài/phiên cũ giữ (B2-08-05) | F-08 mục 4 (Cách hoạt động), ĐK 4, 17; F-09 ĐK 18; F-04 | F-08 33 | F-04/F-09 do người khác sở hữu, F-08 33 chỉ nêu phần F-08 |
| Họ tên gốc và chuẩn hóa tách (B2-08-08) | F-08 ĐK 7(b), 24 | F-08 34 | |
| Y/Đ/11/22/33 chờ chuyên môn | F-08 mục 27, bảng chỉ số | F-08 36 [B] | |
| Chiêm tinh không họ tên; không gọi AI; màn trống (B2-08-01) | F-08 ĐK 7, 15, 29 | F-08 35 | |
| Hết lượt vẫn tạo lá số (B2-08-06) | F-08 ĐK 15, 29 | không | đủ |
| Lá số chia sẻ không lộ trường sinh (B2-08-07) | F-08 ĐK 8, 19, 24, 30 | không | đủ |
| Chuyên gia ngưng, buổi đã diễn ra còn nợ (B2-11-06) | F-11 ĐK 7, 8; mục 15; REQ-14/26/50d; T-08a/b | F-11 20 | trạng thái lịch giữ "Đã diễn ra", bàn giao "Cần xử lý"; 48 giờ giữ nguyên |
| Giá lịch đã xác nhận giữ nguyên; không giao dịch (B2-11-02) | F-11 ĐK 1, T-04; mục Ranh giới | F-11 22 | |
| Không chép dữ liệu đã thu hồi (B2-11-07) | F-11 ĐK 4, 7; Cách hoạt động 5 | F-11 21 | |
| Lời chuyên gia nguyên khi AI giải thích (B2-11-08) | F-11 Cách hoạt động 9, ĐK 6, mục 16 | F-06 32 [B] | REQ-38 chờ viết |
| Hạn mức/kỳ chi: một phản hồi = một lượt; chi ghi mọi lần (B2-14-01) | F-14 ĐK 17, 15; F-06 ĐK 16 | F-14 18 | CSV ghi "không ĐK" là lỗi thời; ĐK 17 đã có |
| Ba tình huống 35 chat / 50 tổng / 10 lượt (B2-14-02) | F-14 mục 10, ĐK 4, 15 | F-14 18 | |
| Hết ngân sách, cấp thêm lượt (B2-14-03) | F-14 ĐK 4, mục 13; F-06 ĐK 3, 16(c) | không | đủ |
| Kỳ ngày/tháng VN; lần gọi qua 0h (B2-14-04) | F-14 ĐK 8; F-06 ĐK 15 | F-14 19 [B] | đề xuất, Dev + PO |
| Cảnh báo 50/75/90, số liệu, mẫu số (B2-14-05, 06, 07) | F-14 ĐK 3, 5, mục 16 | không | đủ |
| Hiệu năng tách AI và trang (B2-14-08) | F-14 ĐK 9 [B]; CON-10; T-22 | không | quyết định thiết kế Dev, không thêm |
| Báo cáo: lý do, trùng, người báo (B2-12-01) | F-12 ĐK 1, 7(a), bảng kiểm thử | F-12 15 | |
| Khách báo cáo (B2-12-02) | F-12 mục 7, Cách hoạt động 1 | F-12 16 | [Đ cần PO] |
| Khóa: màn kết quả, reset không gỡ khóa (B2-12-05) | F-12 ĐK 12(a..f), ĐK 5, mục 8 | F-12 19 [B] | thêm: yêu cầu xử lý dữ liệu, không email khóa |
| Bỏ ẩn (B2-12-07) | F-12 ĐK 13 ("hết khóa không khôi phục nội dung"), F-07 ĐK 19 | F-12 17 | |
| Người báo và tác giả (B2-12-08) | F-12 ĐK 4, mục 9, F-11 ĐK 10 | F-12 18 | |
| Ba mức xử lý, 24 giờ/7 ngày, khóa không thời hạn | F-12 ĐK 13, 14 (Review 09) | không | **giữ nguyên, không sửa** |
| Bảng tình huống (Nhóm 4) | F-12 ĐK 13, 14 | bảng T1..T7 | một bảng, tham chiếu ĐK 13 thay vì chép |

## 3. Mệnh đề cần PO / Dev
**PO xác nhận:**
1. Khách chỉ đọc, báo cáo cần tài khoản (F-12 mục 7, ĐK 16): còn [Đ].
2. Giới hạn lý do [10..500] ký tự (F-12 ĐK 15) và việc người báo chỉ thấy trạng thái chung (ĐK 18).
3. F-14 ĐK 19: các điểm (1)-(8); riêng (8) lượt gắn ngày giờ Việt Nam lúc gửi.
4. F-06 ĐK 28: gửi bị chặn vì hết lượt vẫn tính là "lần gửi" để kiểm tại chỗ (không lưu, không gọi ngoài).
5. F-08 ĐK 31: chọn nhánh A (mời sửa) hay B (tính phần độc lập) cho giờ không tồn tại.
6. Ma trận hành vi → mức xử lý, bước xem xét khóa không thời hạn (F-12 ĐK 14, chưa đổi).
7. Nội dung REQ-38 (F-06 ĐK 32), quy tắc Y/Đ/11/22/33 và người xác nhận chuyên môn (F-08 ĐK 36).
8. #35 xác minh chủ tài khoản (F-12 ĐK 19) và F-13 cho tài khoản đang bị khóa.
9. Thông báo khi chạm nhóm chat 35 USD và khi chạm tổng 50 USD đều dùng "hết ngân sách chung"; xác nhận có cần phân biệt chữ cho người dùng không (F-14 ĐK 18).

**Dev đánh giá:** khả năng kiểm soát kỳ chi và giữ chỗ khi nhiều lần gọi nền qua 0h (F-14 ĐK 19); cơ chế xác minh chính chủ, chống lạm dụng và dò tài khoản (F-12 ĐK 19); cách phát hiện cục bộ cụm đáng lo khi 0 lượt (F-06 ĐK 28).

## 4. Mâu thuẫn và điểm lệch phát hiện
1. Cột `de_xuat` của CSV đánh số cũ (F-06 số 28, F-08 31, F-11 20, F-12 13, F-14 18/19). F-12 ĐK 13 đã bị Review 09 chiếm, nên ĐK mới của F-12 bắt đầu từ 15; F-14 ĐK 17 đã phủ B2-14-01 nên CSV ("không ĐK nào") lỗi thời.
2. B2-11-06 dùng chung chữ "Cần xử lý" cho hai trường: trạng thái lịch (buổi chưa diễn ra) và trạng thái bàn giao (buổi đã diễn ra còn nợ). F-11 Tóm tắt viết gộp "lịch chuyển Cần xử lý". ĐK 20 phân biệt theo REQ-50d; nên làm rõ chữ ở Tóm tắt khi sửa thân (không sửa trong vòng này).
3. F-06 ĐK 20 (đóng tab giải giữ chỗ lượt) và F-14 ĐK 19 (không giải giữ chỗ trước khi có kết quả) có thể bị đọc là xung đột; ĐK 19 tách giữ chỗ lượt người dùng khỏi giữ chỗ ngân sách của lần gọi đang chạy.
4. F-14 ĐK 4 chỉ nói "hết ngân sách chung" cho mọi trường hợp chạm trần; chạm riêng nhóm chat 35 USD (dự phòng còn) chưa có chữ riêng (xem mục 3 điểm 9).
5. F-12: màn kết quả khóa cần "xác minh tài khoản" trong khi thông báo cho khách phải như đăng nhập sai (ĐK 5); phương thức xác minh phụ thuộc #35, chưa định nghĩa (vòng lặp được ghi ở ĐK 19 [B]).
6. F-06 có **hai ĐK cùng số 24** (phiên vào từ Tâm sự; và B2-06-01 hiểu tiếng Việt viết tắt). Ánh xạ ghi theo mã ca để không nhập nhằng; đánh số lại cần sửa thân, không làm trong vòng này.
7. Fixture A2-001 bị cách ly: các ca F-08 ĐK 32 không dùng số tuyệt đối của A2-001.
8. "Cho_quyet_dinh" của B2-06-01/07 (CH-03) và B2-14-08 giữ nguyên, không thêm ĐK.

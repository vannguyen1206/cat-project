# Kế hoạch Golden Dataset: Chiêm tinh và Thần số học

**Trạng thái:** Bản nháp (kế hoạch). Không có đáp án nào dưới đây được tự điền; mọi giá trị mong đợi phải đến từ nguồn độc lập và người đối chiếu. Không mời ai, không chi tiền, không gọi dịch vụ ngoài trong bước này.
**Nguồn yêu cầu:** PO (phản hồi vòng 4): xây kế hoạch Golden Dataset có nguồn đối chiếu độc lập; không chờ nó để làm tính năng độc lập (F-01 không phụ thuộc).
**Phụ thuộc:** D-03 (Astronomy Engine tự cài, hệ nhà Whole Sign/Equal, dung sai ±1 phút cung), REQ-22 (hai người tính mẫu Thần số học độc lập), CH-02 (LS-01..12), `CAT_Test_Data_01` (house-vectors, LS đầu vào).

## 1. Giới hạn của bộ dữ liệu 01 (vì sao cần Golden)
`house-vectors.json` chỉ kiểm bước chia nhà từ kinh độ giả; `LS.json` có đầu vào và quy tắc, **không có đáp án số**. Chưa có chuẩn cho: vị trí hành tinh, điểm Mọc, MC, điểm giao Mặt Trăng, giờ thiên văn, chuyển múi giờ lịch sử, số chủ đạo và các chỉ số theo tên.

## 2. Nguyên tắc
1. **Độc lập ba tầng:** (a) người/nguồn tạo đáp án khác Agent viết mã (quy tắc delivery nhóm 3); (b) ít nhất **hai nguồn tính độc lập nhau** cho mỗi đáp án; (c) người đối chiếu cuối khác hai nguồn trên khi có chênh.
2. **Đáp án đóng băng:** sau khi chốt, tính mã băm tệp, ghi phiên bản; Agent viết mã không được sửa đáp án để khớp đầu ra. Lệch → phân loại lỗi tài liệu, dữ liệu hay phần mềm (như README bộ 01).
3. **Dữ liệu giả:** ngày giờ, nơi sinh là giả tạo hoặc mốc công khai, không dùng dữ liệu người thật.
4. **Ghi rõ điều chưa chứng minh:** Golden chỉ chứng minh đúng với các ca đã chọn; không thay thế rà soát chuyên môn của người có chuyên môn, bộ 50 ca chất lượng AI hay kiểm thử bảo mật.

## 3. Chiêm tinh
**Nguồn đối chiếu đề xuất (chưa xác minh quyền sử dụng; xem mục 6):**
| Vai | Nguồn | Dùng để | Độc lập với |
|---|---|---|---|
| A | JPL Horizons (kinh độ hoàng đạo biểu kiến theo ngày) và/hoặc DE440 qua thư viện mã mở đọc dữ liệu JPL, tính ngoại tuyến | Vị trí Mặt Trời, Mặt Trăng, hành tinh; điểm giao Mặt Trăng | Astronomy Engine (cùng quy chiếu nhưng khác phần mềm; mức độc lập **một phần**: cùng lớp dữ liệu JPL, ghi rõ) |
| B | Tính tay/bảng tính theo công thức xuất bản (Meeus, *Astronomical Algorithms*) cho thời gian thiên văn, độ nghiêng, điểm Mọc, MC; hai bảng tính do hai người khác nhau | Điểm Mọc, MC, nhà (Whole Sign, Equal) | Mã của CAT |
| C | Phần mềm chiêm tinh có sẵn, chỉ để **đối chiếu so sánh thủ công** bởi người đối chiếu (không lấy mã, không lấy dữ liệu đưa vào sản phẩm) | Kiểm chéo cuối, ghi phiên bản phần mềm | A, B |
| D | IANA tz database (múi giờ lịch sử, giờ mùa hè) | Chuyển giờ địa phương sang UTC; giờ không tồn tại hoặc lặp | Mã CAT |
**Dung sai đề xuất (theo D-03, chờ chuyên gia xác nhận):** hành tinh và điểm Mọc/MC ±1 phút cung; ranh giới cung/nhà xét theo quy tắc "đầu mút thuộc cung/nhà mới" của bộ 01.
**Cấu trúc 40 ca (đề xuất, mục tiêu ban đầu):**
| Nhóm | Số ca | Nội dung |
|---|---|---|
| Thường | 8 | Các thập niên khác nhau, bán cầu Bắc và Nam, vĩ độ trung bình |
| Thời gian | 10 | 00:00, 23:59, ngày nhuận 29/2, đầu/cuối năm, giờ lặp và giờ không tồn tại do đổi giờ mùa hè, múi giờ lịch sử có thay đổi, năm giới hạn của thư viện |
| Địa lý | 8 | Xích đạo, gần cực (điểm Mọc không xác định hoặc kém ổn định), kinh độ gần 180°, địa danh trùng tên (bộ 01 LS-09) |
| Biên cung/nhà | 8 | Hành tinh sát ranh cung (trong 1 phút cung hai phía), điểm Mọc sát ranh cung, dùng thêm H-01..H-12 |
| Thiếu dữ liệu | 6 | Không giờ, khoảng giờ cắt ranh giới (đối chiếu "các khả năng" thay vì một bản đồ giả), không nơi sinh |
Mỗi ca ghi: đầu vào gốc, UTC suy ra, cấu hình (hoàng đạo nhiệt đới, hệ nhà), kết quả mong đợi theo nguồn A, B (và C), chênh, kết luận, người, ngày.

## 4. Thần số học (Pythagoras, theo CH-02)
**Nguồn độc lập:** hai người tính mẫu khác nhau (REQ-22), không trao đổi trước; thêm một bảng tính độc lập do người thứ ba viết chỉ để so (không phải mã sản phẩm). Chênh lệch giữa hai người được người đối chiếu quyết định bằng văn bản, không bằng đầu ra của CAT.
**Quy tắc cần chốt trước khi tạo đáp án (đang là đề xuất, chưa có người duyệt):** coi chữ Y là nguyên âm hay phụ âm (theo vị trí hay theo quy ước cố định); thời điểm giữ 11/22/33 trong từng chỉ số; cách rút gọn ngày sinh (từng thành phần hay cộng tổng); xử lý tên ghép, dấu, Đ/đ, khoảng trắng.
**Cấu trúc 60 ca (đề xuất):**
| Nhóm | Số ca | Nội dung |
|---|---|---|
| Ngày sinh | 15 | Mỗi chỉ số theo ngày; ngày cho ra 11, 22, 33; 29/2; năm 1900, 1999, 2000, 2099 |
| Tên chuẩn hóa | 15 | Dấu, Đ/đ, khoảng trắng đầu/cuối/lặp, ký tự tổ hợp và dựng sẵn (bộ 01 LS-11, 12), tên ghép |
| Tên + chữ Y | 12 | Y đầu, giữa, cuối, đứng cạnh nguyên âm; so hai quy tắc đang đề xuất để quy tắc nào được chọn cũng có đáp án |
| Master number | 10 | 11/22/33 ở từng chỉ số và ca rút gọn tiếp |
| Không hợp lệ | 8 | Ngày không tồn tại (bộ 01 LS-08), tên rỗng, ký tự không hỗ trợ, chỉ có tên |
Đối chiếu **từng bước** (không chỉ kết quả cuối): tên gốc → bản chuẩn hóa → từng chữ → tổng từng nhóm → rút gọn → kết quả; lưu cả bước trung gian.

## 5. Quy trình, vai trò, cổng
| Bước | Việc | Người | Bằng chứng |
|---|---|---|---|
| 1 | Chốt quy tắc (Y, 11/22/33, ngày) và cấu hình Chiêm tinh | PO và/hoặc chuyên gia (chưa có người) | Văn bản quy tắc có phiên bản, gắn D-03 |
| 2 | Soạn đầu vào các ca (không đáp án) | Agent | Tệp đầu vào + mã băm |
| 3 | Tính độc lập hai nguồn, ghi từng bước | Hai người/nguồn khác nhau, khác Agent viết mã | Phiếu rà mục 7 |
| 4 | Đối chiếu, xử lý chênh | Người thứ ba | Phiếu rà, quyết định có chữ ký/ngày |
| 5 | Đóng băng, mã băm, ghi phiên bản | Người đối chiếu | Tệp golden + mã băm |
| 6 | Chạy mã sản phẩm với golden | Agent (sau khi có bộ tính) | Sổ kết quả, lớp "đơn vị" |
**Cổng:** chưa có golden đóng băng → **không** ghi kết quả bộ tính là đạt, không dùng bộ tính cho dữ liệu thật; **không chặn** F-01..F-07 (không dùng bộ tính). Trước tích hợp thư viện: hoàn tất mục 6.

## 6. Giấy phép và dữ liệu (trước tích hợp, theo D-03)
- Astronomy Engine: xác nhận giấy phép ở LICENSE của đúng phiên bản dùng (D-03 đã ghi cần xác nhận lại).
- JPL Horizons và DE440: kiểm điều khoản dùng dữ liệu cho mục đích thương mại và ghi nguồn.
- Thư viện mã mở dùng để đọc DE440 hoặc tính nguồn A: kiểm giấy phép; **chỉ dùng ngoại tuyến để tạo đáp án, không đưa vào sản phẩm** trừ khi được duyệt.
- Phần mềm nguồn C (ví dụ Swiss Ephemeris có giấy phép kép AGPL hoặc trả phí): chỉ so sánh thủ công; **không dùng mã hoặc dữ liệu của nó trong repo** khi chưa duyệt chi (D-03 chưa mua giấy phép).
- IANA tz database: ghi phiên bản (ví dụ `2026x`) trên mỗi ca múi giờ.
Việc kiểm giấy phép là của người có thẩm quyền; Agent chỉ lập danh sách, chưa xác minh.

## 7. Phiếu rà chuyên môn (mẫu)
| Trường | Nội dung |
|---|---|
| Mã ca / loại | Ví dụ `GD-AST-014` (nhóm Thời gian), `GD-NUM-031` |
| Đầu vào giả | Ngày, giờ, nơi sinh, múi giờ (hoặc tên gốc) |
| Cấu hình / quy tắc | Hoàng đạo, hệ nhà; hoặc Pythagoras + quy tắc Y + quy tắc 11/22/33 (phiên bản) |
| Kết quả nguồn 1 / nguồn 2 | Giá trị và bước trung gian, tên và phiên bản công cụ hoặc người tính |
| Chênh | Số và đơn vị; nằm trong dung sai? |
| Quyết định đối chiếu | Giá trị chốt, lý do, người, ngày |
| Mã băm bộ đã đóng băng | |
| Kết quả chạy CAT (sau này) | Đạt/không, phiên bản mã, lớp kiểm thử |
| Phân loại nếu lệch | Lỗi tài liệu / dữ liệu / phần mềm |

## 8. Công và tiến độ (không cộng vào 128 cho đến khi PO duyệt)
Phần "bộ vector kiểm chứng" đã nằm trong nhóm 3 (D-03 B: +3 đã trong 117). Mở rộng thành 40 + 60 ca có nguồn độc lập là việc **của người ngoài Agent** (tính tay, đối chiếu); Agent chỉ soạn đầu vào, khung phiếu, và chạy so sánh. Chưa có người đảm nhiệm; việc này giới hạn việc dùng bộ tính thật, không chặn F-01.

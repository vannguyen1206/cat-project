# CH-06 · Đánh dấu "Hữu ích" trên bài Khám phá (REQ-46) và 5 dòng baseline F-01 (đề xuất, chờ PO)

**Bản nháp.** Theo Review 09 mục 1. F-01 bản 3 đã duyệt; **không sửa F-01** trước khi PO duyệt CH này. Không phải duyệt.

## Vấn đề
REQ-46 và Phụ lục A cho đánh dấu "Hữu ích" nhưng F-01 (đã duyệt) không có điều kiện cho hành vi này trên bài Khám phá (ca B2-01-07, trạng thái Thiếu). Hiện chỉ F-06 (AI), F-03 (phản hồi), F-11 (buổi tư vấn) có.

## Đề xuất hành vi (bản 2, theo Review 10; chưa duyệt)
1. Người **đã đăng nhập** đánh dấu "Hữu ích" cho bài Khám phá **mà họ được phép đọc**; khách thì mời đăng nhập, **không tự lưu**; quay lại đúng đích còn quyền, không tự đánh dấu.
2. Đo theo **bài + phiên bản hiệu lực**. Một tài khoản có tối đa **một** lựa chọn trên mỗi phiên bản; bỏ chọn được; thao tác lặp không cộng trùng. **v2 không kế thừa lượt của v1.**
3. Tổng hợp theo bài ghi rõ đây là **số lượt theo phiên bản**, không giả là số người duy nhất; nếu Phụ lục A yêu cầu người dùng duy nhất thì khử trùng đúng định nghĩa đã duyệt.
4. Đang xem v1, v2 trở thành hiệu lực (hoặc v1 mất quyền) ngay trước khi bấm: **không tự chuyển lựa chọn sang v2**; báo tải lại hoặc "nội dung không khả dụng" tùy quyền.
5. Không hiển thị số công khai; không bình luận, không chia sẻ, không thành mạng xã hội; lượt hữu ích **không là bằng chứng chuyên môn** và không vào kho (REQ-48 hoãn); không dùng thay đánh giá, khiếu nại hay xác nhận dịch vụ hoàn thành (REQ-15 ngoài pilot).
6. Bài bị thu hồi: không phát sinh lượt mới; xóa tài khoản và thu hồi bài theo F-13 và chính sách số liệu; không mặc định sửa ngược mọi báo cáo tổng hợp quá khứ nếu số liệu đã giữ hợp lệ; không lộ định danh trong báo cáo.
7. Liên quan **F-14**: số đo lượt theo (bài + phiên bản) khác F-14 ĐK 4 hiện nay (không mã bài); F-14 ĐK 4 phải sửa kèm nếu CH này duyệt (Dev đánh giá số đo, không thêm chỉ số mới); không thêm chỉ số mới; không đổi F-01 trước khi PO duyệt CH này.

## B2-01-05 (bản cũ) cùng CH này
Đường đọc thông thường mở **phiên bản đang hiệu lực** có quyền. Tham chiếu phiên bản cũ trong lịch sử mở đúng bản **nếu chính bản đó còn quyền tra lịch sử** theo F-07 (ĐK 16, 32, 37); bản bị thu hồi/mất quyền không mở và không tự trỏ sang v2. F-06 trả lời mới không dùng v1 đã thay; phần lịch sử còn hợp lệ được phân biệt với lần truy xuất mới.

## B2-01-08 (khung nhìn) không cần CH
CON-01 (desktop và điện thoại) là yêu cầu sẵn có, **không hoãn responsive**. Đưa ca UX/AC ngang tính năng vào hồ sơ chấp nhận (xem `design/ui/quy-chuan-ui.md`, bản mẫu `prototype/ux-luong`). Chỉ cần CH nếu muốn thêm điều kiện cụ thể vào F-01 đã duyệt.

## Các dòng F-01 trong Bộ 02 (kiểm theo `test-data/bang-112-ca-chi-tiet.csv`)
| Dòng | Phân loại | Xử lý đề xuất |
|---|---|---|
| B2-01-07 | Thiếu | CH này (REQ-46 trên Khám phá) |
| B2-01-05 | Một phần | CH bổ sung: đường dẫn/phiên bản cũ của bài và phiên đã lưu theo (mã, phiên bản); nối F-07 ĐK 16, 32 |
| B2-01-08 | Một phần | ghi nợ: F-01 không có điều kiện khung nhìn điện thoại/desktop (CON-01); xử lý bằng ca UX hoặc CH nhẹ, không chặn pilot |
| B2-01-02, B2-01-03 | Baseline có ghi nợ nhẹ | không sửa F-01; vế còn lại kiểm ở F-03 ĐK 3 và F-02 ĐK 15 |
| B2-01-01, B2-01-04, B2-01-06 | Baseline đủ | giữ nguyên |
Năm dòng "Baseline_F01" là B2-01-01, 02, 03, 04, 06; hai dòng có GAP thật (05, 07) và một dòng ghi nợ (08) nằm ngoài năm dòng đó. Không ép sửa toàn bộ F-01.

## Chờ PO
Gồm B2-01-05 (bản cũ, phiên đã lưu) trong CH này hay tách CH riêng. B2-01-08 (khung nhìn) không cần CH (xem trên).
Chấp nhận hành vi 1–7 làm CH (sau đó mới viết ĐK vào F-01 bản sau), hoặc hoãn REQ-46 khỏi Khám phá trong pilot.

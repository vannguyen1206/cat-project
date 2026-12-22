# Bộ ảnh trình PO · bản mẫu luồng UX, vòng sau R-23

**Trạng thái:** bản nháp, **chưa được PO duyệt**. Một tác tử AI đã mở xem từng ảnh; **chưa có người nào xem**. Dữ liệu giả, không gọi mạng, không phải phần mềm thật.
Thay cho `../trinh-po/` (giữ làm lịch sử, đã lỗi thời). Chụp từ lần chạy kiểm cuối ngày 22/12/2026 (lần 3: 549 đạt, 0 trượt). Lần 3 có 5 ảnh đổi nội dung (03, 04, 15, 16, 28), AI đã mở xem lại đủ 5; 27 ảnh còn lại giống hệt. Lần 2 có 12 ảnh đổi nội dung (03, 04, 05, 06, 11, 12, 23, 24, 28, 29, 30, 32), AI đã mở xem lại đủ 12; 20 ảnh còn lại giống hệt từng điểm ảnh với bản đã xem. Cỡ: `desk` 1280 px, `phone` 390 px, chụp cả trang. Bảng thử nghiệm và nút nổi được bỏ khỏi 32 ảnh; vị trí thật của nút ở `kiem-nut-noi/`.

## Cách mở đúng bản mẫu
1. Mở `prototype/ux-luong/index.html` bằng trình duyệt, không cần mạng.
2. Bấm "Thử nghiệm" ở góc dưới. Bảng này không thuộc sản phẩm.
3. Bấm "Đặt lại dữ liệu mẫu", rồi chọn theo cột "Mở": Luồng · Vai · Nhánh · Bước · Mốc giờ.

Nhãn "ĐỀ XUẤT, chưa có trong pilot" đánh dấu mốc hoặc quy tắc PO chưa chọn. Cột cuối chỉ nhắc điểm liên quan, không phải phiếu quyết định.

| # | Tệp (.png) | Mở | Cần nhìn gì | Điểm còn là ĐỀ XUẤT |
|---|---|---|---|---|
| 01 | 01-desk-UX01-S4-khoi-phuc-dung-tk | UX01 · U1 · S4 · Hết phiên → Đăng nhập lại | Nháp trở lại đúng tài khoản, CAT không tự gửi; điều hướng đánh dấu Cộng đồng |  |
| 02 | 02-phone-UX01-S4-khoi-phuc-dung-tk | như 01 | như 01, cỡ điện thoại |  |
| 03 | 03-desk-UX02-S5-c-nguon-mat-quyen | UX02 · U1 · nhánh nguồn mất quyền · S5 | Câu chung "Nguồn không còn khả dụng", không nêu lý do; câu trả lời và ghi chú còn; ghi đúng cách chia nhà đã tự chọn ở S1 |  |
| 04 | 04-phone-UX02-S5-c-nguon-mat-quyen | như 03 | như 03 |  |
| 05 | 05-desk-UX03-S4-de-nghi-han-tung-gio | UX03 · U1 · Pilot 0 đồng · S4 · 14:30 | Hạn riêng từng giờ: 19:00 đến 15:00, 20:00 đến 16:00; điều kiện đứng trước nút đồng ý; nhãn "Suất pilot miễn phí" và câu "Không ai được yêu cầu bạn chuyển tiền cho suất này" | 12 giờ xem, 4 giờ báo trước |
| 06 | 06-phone-UX03-S4-de-nghi-han-tung-gio | như 05 | Bảng xếp dọc; trang dài |  |
| 07 | 07-desk-UX04-S1-11-03-11-01 | UX04 · U1 · nợ bài · S1 · 11/03 11:01 | Quá hạn, việc theo dõi tự mở | Giao đúng mốc là đúng hạn |
| 08 | 08-phone-UX04-S1-11-03-11-01 | như 07 | như 07 |  |
| 09 | 09-desk-UX05-S3-b-mot-admin | UX05 · A1 · một admin · S3 | Không tự duyệt nguồn ngoài danh mục A | Danh mục A (Q11) |
| 10 | 10-phone-UX05-S3-b-mot-admin | như 09 | như 09 |  |
| 11 | 11-desk-UX06-S3-da-gui | UX06 · U1 · S3 sau khi gửi | Đã gửi khác với chưa được phép; có mã YD-0001 và trạng thái | Mã và trạng thái (#15) |
| 12 | 12-phone-UX06-S3-da-gui | như 11 | như 11 |  |
| 13 | 13-desk-UX07-S2-ba-loi | UX07 · U1 · S2 | Đúng ba lối; trợ giúp an toàn tách riêng, không gửi nội dung | Danh bạ trợ giúp (chưa có) |
| 14 | 14-phone-UX07-S2-ba-loi | như 13 | như 13 |  |
| 15 | 15-desk-UX08-S6-quay-lai | UX08 · U1 · Bình thường · S6 | Một nút Tiếp tục phiên, không lặp; ghi cách chia nhà đã tự chọn ở S2 |  |
| 16 | 16-phone-UX08-S6-quay-lai | như 15 | như 15 |  |
| 17 | 17-desk-HT1-S3-khong-biet-gio | HT1 · U1 · S3 | Lựa chọn khác kiểu với nút chính |  |
| 18 | 18-phone-HT1-S3-khong-biet-gio | như 17 | như 17 |  |
| 19 | 19-desk-HT2-S3-xem-truoc | HT2 · U1 · S3 | Xem trước đúng như người khác thấy; chưa đăng |  |
| 20 | 20-phone-HT2-S3-xem-truoc | như 19 | như 19 |  |
| 21 | 21-desk-HT3-S5-vu-viec-cu | HT3 · U1 · S5 | Báo lại chỉ thêm diễn biến; thay ảnh 32 cũ (có bảng thử trong ảnh) |  |
| 22 | 22-phone-HT3-S5-vu-viec-cu | như 21 | Bản điện thoại, vòng trước chưa xem lại |  |
| 23 | 23-desk-UX03-S4-1510-con-20h | như 05 · 15:10 | Chỉ còn 20:00; hạn giao đổi theo 20:00 (20:45 11/01) |  |
| 24 | 24-phone-UX03-S4-gui-0300 | như 05 · gửi lúc 03:00 | Hạn xem chung 15:00 nên giờ 20:00 cũng ghi 15:00 |  |
| 25 | 25-desk-UX03-S5-paid-giu-cho | UX03 · U1 · Có phí (MÔ PHỎNG) · S5 · 14:30 | Giữ đủ 15 phút tới 14:45 | Toàn bộ bước có phí |
| 26 | 26-desk-UX03-S5-1830-doi-soat | UX03 · U1 · Mua muộn/chưa rõ · S5 · 18:30 | Không tự xác nhận lịch; vụ tiền tách riêng; xin đề nghị mới | Người đối soát (chưa bổ nhiệm) |
| 27 | 27-phone-UX03-S5-ngung-luc-giu-cho | UX03 · U1 · Ngưng lúc giữ chỗ · S5 | Chặn mua, trả chỗ, không lịch |  |
| 28 | 28-phone-UX03-S4-het-suat | UX03 · U1 · Một suất trả bài, U2 chốt trước · S4 | 19:00 trống nhưng hết suất trả bài; 20:00 đã có người giữ và hết suất (nêu đủ lý do); có lối xin giờ khác | Trần 3 đầu ra mỗi ngày |
| 29 | 29-desk-UX03-S6-A1-cho-phan-cong | UX03 · A1 · S6 · ca chính | Hàng việc bấm được; người đối soát: Chờ phân công | Người trực; mốc chuyển cấp vụ tiền bằng hạn hoàn tất của giờ (15:00) |
| 30 | 30-phone-UX03-S6-A1-xung-dot | UX03 · A1 · S6 · xung đột lợi ích | A1 là bên liên quan thì không nhận, không đọc | Người thay (chưa bổ nhiệm); mốc 2 giờ cho phản ánh |
| 31 | 31-phone-UX03-S2-ve-man-soan | UX03 · Khách → đăng nhập | Về màn soạn, chưa gửi |  |
| 32 | 32-desk-UX03-S2-dich-mat-quyen | như 31 · đích mất quyền | "Nội dung không khả dụng", không nêu lý do; không gửi, không giữ chỗ; hai lối quay lại |  |

## Ảnh kiểm nút nổi (`kiem-nut-noi/`, 16 ảnh, không thuộc bộ 32)
Chụp đúng khung nhìn, có nút nổi. Hai màn UX03-S4 và UX04-S1: cuộn cuối ở desk và phone; đầu, giữa, cuối ở zoom 200% (640 × 400) và ngang (844 × 390).
Lần 2 có 6 ảnh UX03-S4 đổi nội dung, đã mở xem lại; 10 ảnh kia giống hệt bản đã xem. AI đã xem cả 16: không ảnh nào có nút đè chữ. Ở màn thấp hơn 500 px nút nằm cuối trang thay vì nổi. Trên điện thoại dọc, khi **đang cuộn giữa trang** nút vẫn nổi và có thể che nội dung tạm thời; cuộn hết thì lộ ra. Các màn khác chỉ kiểm bằng hình học, chưa xem ảnh.

## Ảnh bổ sung cho phiếu D1 (`bo-sung-d1/`, 2 ảnh, không thuộc bộ 32)
Màn mất quyền sau đăng nhập (UX01 · U1 · nhánh b · S3), desk và phone. Chụp lại ở lần 2 vì màn nay là "Nội dung không khả dụng" với hai lối về Cộng đồng, Khám phá. AI đã xem cả 2. Bản trước ở `bo-sung-d1/cu/`, lỗi thời.

## Ảnh bổ sung cho cách chia nhà (`bo-sung-r26/`, 12 ảnh, không thuộc bộ 32)
Sáu màn, mỗi màn desk và phone. AI đã xem cả 12. Căn cứ REQ-22, F-08 ĐK 3, 4, 32: pilot chỉ có Cung nguyên và Nhà bằng nhau, không chọn sẵn.

| Tệp (`desk-`, `phone-`) | Mở | Cần nhìn gì |
|---|---|---|
| UX02-S1-chon-cach-chia-nha | UX02 · U1 · Đủ giờ sinh · S1 | Hai cách, khác biệt, chưa chọn sẵn, nút lập còn khóa |
| UX02-S2-b-doi-cach | UX02 · U1 · Đổi cách chia nhà · S1 chọn rồi xác nhận, S2 đổi | Bản mới có mã riêng, bản cũ giữ nguyên |
| UX03-S1-ho-so-E1 | UX03 · U1 · S1 | Chuyên gia đọc theo cách ghi trên lá số được chia sẻ |
| UX08-S2-chon-cach-chia-nha | UX08 · U1 · Bình thường · S2 | Như UX02-S1 |
| UX08-S5-hai-ban-chua-chon | UX08 · U1 · Đổi cách chia nhà · S5 | Hai bản, chưa bản nào được chọn |
| UX08-S6-so-hai-ban | như trên · S6 · So hai bản | Khác ranh giới nhà, vị trí không đổi |

Với nhánh có giờ sinh, nhảy bước bằng bảng thử nghiệm mà chưa chọn cách chia nhà thì màn báo "Chưa có lá số". Bấm "Đặt lại dữ liệu mẫu" sẽ xóa lựa chọn.

## Không có trong bộ này
Các trạng thái khác của 11 luồng chưa có ảnh ở bản hiện hành. Ảnh `../r12/` chụp bản cũ, không dùng để duyệt.

# Bộ ảnh trình PO · bản mẫu luồng UX, vòng Review 12

**Trạng thái:** bản nháp chờ PO xem. **Chưa được PO duyệt.** Một tác tử AI đã xem từng ảnh, chưa có người nào xem. Dữ liệu giả, không gọi mạng, không phải phần mềm thật.
Nguồn: bản sao từ `../r12/`, chụp ở lần chạy kiểm cuối (`node prototype/tests/ux-luong.cjs`: 358/358 ca đạt).
Cỡ màn: `desk` = 1280 px, `phone` = 390 px. Ảnh chụp cả trang; nút nổi "Thử nghiệm" được ẩn khi chụp (vị trí thật của nút ở ảnh `r12/*-FAB-cuon-cuoi-UX03-S4.png`).

## Cách mở đúng bản mẫu

1. Mở `prototype/ux-luong/index.html` bằng trình duyệt (chạy cục bộ, không cần mạng).
2. Bấm nút "Thử nghiệm" để mở bảng thử nghiệm. Bảng này không thuộc sản phẩm.
3. Chọn theo cột "Mở" bên dưới: **Luồng · Vai · Nhánh · Bước · Mốc giờ**. Bấm "Đặt lại dữ liệu mẫu" trước mỗi lần xem để xóa thao tác trước.

Ý nghĩa nhãn trên màn: không nhãn = có cơ sở trong đặc tả; **YÊU CẦU PO (mục 0)** = theo chỉ đạo "đặt lịch trước, mua gói sau"; **ĐỀ XUẤT, chưa có trong pilot** = mốc hoặc quy tắc PO cần chọn.

## Danh mục

| # | Tệp | Mở | Cần nhìn gì | PO cần quyết |
|---|---|---|---|---|
| 01 | 01-desk-UX01-S4-khoi-phuc-dung-tk | UX01 · U1 · S4 · Trạng thái "Hết phiên" → "Đăng nhập lại" | Nháp được khôi phục, CAT không tự gửi | Có giữ nháp khi hết phiên không (ĐỀ XUẤT) |
| 02 | 02-phone-UX01-S4-het-phien-che | UX01 · U1 · S4 · Hết phiên | Nội dung nháp bị che, hai lựa chọn đăng nhập | |
| 03 | 03-phone-UX01-S4-sai-tai-khoan | như 02 → "Đăng nhập tài khoản khác" | Tài khoản khác không thấy nháp | |
| 04 | 04-desk-UX03-S2-gui-yeu-cau | UX03 · U1 · S2 | Chủ đề, điều muốn nhận, 1–3 giờ ưu tiên, gói tùy chọn; gửi không giữ giờ, không thu tiền | |
| 05 | 05-phone-UX03-S1-bao-van-de-chua-co-ma | UX03 · U1 · S1 (lối vào Hồ sơ) → "Báo vấn đề" | Không có nút Mua; Báo vấn đề có cả khi chưa có mã lịch | Mốc chuẩn bị 4 giờ (ĐỀ XUẤT) |
| 06 | 06-desk-UX03-S3-E1-can-phan-hoi | UX03 · E1 · S3 | Bốn thao tác: nhận / đề xuất khác / hỏi làm rõ / từ chối; chuyên gia chưa thấy hồ sơ riêng | Trần 3 bài/ngày, hạn phản hồi 24 giờ (ĐỀ XUẤT) |
| 07 | 07-phone-UX03-S6-E1-viec-cua-toi | UX03 · E1 · S6 (sau khi khách xác nhận) | Ba khu: Cần phản hồi / Lịch sắp tới / Bài cần giao | |
| 08 | 08-desk-UX03-S4-free-de-nghi | UX03 · U1 · nhánh "Pilot 0 đồng" · S4 | Bảng so sánh yêu cầu ↔ đề nghị, dòng khác được tô; hạn phản hồi 15:00 Thứ Sáu 08/01/2027 | Hạn đề nghị (ĐỀ XUẤT) |
| 09 | 09-phone-UX03-S4-free-de-nghi | như 08, cỡ phone | Bảng so sánh xếp dọc | |
| 10 | 10-desk-UX03-S5-free-xac-nhan | như 08 → "Đồng ý và xác nhận miễn phí" | Một nút gộp, không có giao dịch | |
| 11 | 11-desk-UX03-S5-paid-giu-cho | UX03 · U1 · nhánh "Có phí (MÔ PHỎNG)" · S5 · mốc 14:30 | Giữ chỗ đến 14:45; "Mua gói" chỉ xuất hiện sau đồng thuận | Toàn bộ bước có phí (ĐỀ XUẤT, chưa chọn kênh thu) |
| 12 | 12-phone-UX03-S5-paid-giu-cho | như 11, cỡ phone | | |
| 13 | 13-desk-UX03-S6-U1-lich-cua-toi | UX03 · U1 · S6 (sau 10) | Tách "Đề nghị" và "Lịch đã xác nhận"; nút Đặt lại | |
| 14 | 14-phone-UX03-S1-lienket | UX03 · U1 · S1 · lối vào "Liên kết cũ" | Đề nghị cũ hết hiệu lực, không mở bước mua | |
| 15 | 15-desk-UX03-S3-U1-tu-choi | UX03 · U1 · nhánh "Chuyên gia từ chối" · S3 | Lý do, không tính là hủy lịch, việc còn làm được | |
| 16 | 16-phone-UX03-S4-tranh-gio | UX03 · U1 · nhánh "Hai khách tranh giờ cuối" · S4 → Đồng ý 19:00 | Giờ 19:00 đã có người giữ; chỉ còn giờ thay thế; chưa trả gì | |
| 17 | 17-phone-UX03-S4-doi-vo-hieu | UX03 · U1 · nhánh "Đổi giờ/gói, vô hiệu đề nghị cũ" · S4 | Đề nghị cũ hết hiệu lực sau khi đổi phạm vi | |
| 18 | 18-phone-UX03-S4-ngung | UX03 · U1 · nhánh "Chuyên gia ngưng trước mua" · S4 | Bước mua bị chặn, không tạo lịch | |
| 19 | 19-desk-UX03-S5-muon-doi-soat | UX03 · U1 · nhánh "Mua muộn/chưa rõ kết quả" · S5 | Chờ đối soát DS-0001; chặn mua lần hai; không tạo lịch trùng | Hạn đối soát 18:30 (ĐỀ XUẤT) |
| 20 | 20-desk-UX03-S6-A1-hang-viec | như 19 → vai A1 · S6 | Điều phối thấy chênh lệch thanh toán, không nhận lịch thay chuyên gia | |
| 21 | 21-desk-UX04-S1-11-03-10-59 | UX04 · U1 · nhánh "Nợ bài (đủ lúc 09:00 12/03)" · S1 · mốc 11/03 10:59 | Bảng bốn trục; "Chưa đến hạn · đã gửi 1/2" | Giao tại đúng mốc là đúng hạn (ĐỀ XUẤT) |
| 22 | 22-phone-UX04-S1-11-03-11-00 | như 21 · mốc 11:00 | "Đến hạn", chưa kết luận trễ | |
| 23 | 23-desk-UX04-S1-11-03-11-01 | như 21 · mốc 11:01 | "Quá hạn"; tự mở TD-0001 dù khách chưa bấm | |
| 24 | 24-phone-UX04-S3-gui-hai-lan | UX04 · U1 · S3 · mốc 11:01 → Gửi báo cáo hai lần | Một vụ, hai diễn biến; mốc tiếp nhận theo đồng hồ | Màn Báo vấn đề độc lập M1 (ĐỀ XUẤT) |
| 25 | 25-desk-UX04-S4-A1-hang-viec | UX04 · A1 · nhánh "Gửi nhầm người nhận" · S4 | Vụ gốc, theo dõi trễ, sự cố riêng tư; không xem Tâm sự | Người thay A1 (chưa bổ nhiệm) |
| 26 | 26-desk-UX07-S2-loi-bam-duoc | UX07 · U1 · S2 | Năm thẻ "Bạn vẫn có thể" đều bấm được | |
| 27 | 27-phone-UX07-S2-loi-bam-duoc | như 26, cỡ phone | | |
| 28 | 28-desk-UX08-S6-ok | UX08 · U1 · nhánh "Bình thường" · S6 | Quay lại sau 7 ngày; các việc còn làm được | |
| 29 | 29-phone-UX08-S6-del | UX08 · U1 · nhánh "Đã xóa phiên" · S6 | Phiên đã xóa, lá số còn, ghi chú còn | |
| 30 | 30-desk-HT1-S3-khong-biet-gio | HT1 · U1 · S3 | Không biết giờ sinh: phần tính được / chưa tính được; không đoán giờ | |
| 31 | 31-phone-HT2-S2-canh-bao-nhan-dien | HT2 · U1 · S2 | Cảnh báo câu hỏi có thể nhận diện người thứ ba trước khi đăng | |
| 32 | 32-desk-HT3-S5-vu-viec-cu | HT3 · U1 · S5 | Vụ cũ VV-0007 của lịch LH-0201; báo lại chỉ thêm diễn biến | |

## Không có trong bộ này

- UX02, UX05, UX06: không đổi nội dung ở vòng này; ảnh tham khảo ở `../r11/` (thiếu thanh điều hướng mới, xem `../KHO-ANH.md`).
- Cỡ còn lại của HT1, HT2, HT3, UX01-S4 chưa gửi/đã gửi, UX04-S2, các lối vào UX03 khác (danh mục gói, cộng đồng, đặt lại): có trong `../r12/`, phần lớn chưa được xem bằng mắt (xem `docs/reviews/R-22-nhat-ky-anh-ux.md`).

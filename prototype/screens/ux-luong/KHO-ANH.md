# Kho ảnh bản mẫu luồng UX (kiểm kê vòng Review 12)

Ghi nhận của tác tử AI, chưa phải người duyệt. Không xóa ảnh cũ nào; hai tệp ZIP `../ux-luong-anh-review11-phan1.zip`, `../ux-luong-anh-review11-phan2.zip` giữ nguyên, không sửa (sẽ đóng lại sau).

## 1. Tổng số

| Thư mục | Vòng | Số ảnh | Ghi chú |
|---|---|---|---|
| `vong1-r17/` | Vòng 1 (R-17) | 52 | Bố cục cũ, lưu lịch sử |
| `./` (gốc thư mục) | Vòng 2 (Review 11), 26 màn cũ chụp lại | 52 | |
| `r11/` | Vòng 2 (Review 11), màn mới | 148 | |
| **Cộng ảnh cũ** | | **252** | |
| `r12/` | Vòng 3 (Review 12) | 132 | Tạo lại mỗi lần chạy `node prototype/tests/ux-luong.cjs` |
| `trinh-po/` | Bộ trình PO (bản sao từ `r12/`) | 32 | Xem `trinh-po/MUC-LUC.md` |

## 2. Ảnh cũ so với bản mẫu hiện tại

Quy ước: **Lỗi thời** = màn hoặc luồng đã thay đổi, không dùng ảnh này để duyệt. **Lỗi thời một phần** = nội dung chính còn đúng nhưng thiếu thanh điều hướng sản phẩm (Khám phá / Cộng đồng / Chuyên gia / Hồ sơ) hoặc thiếu trạng thái mới. **Còn dùng tham khảo** = luồng chưa đổi ở vòng này.

Vì cả 252 ảnh cũ đều chụp trước khi thêm thanh điều hướng, không ảnh cũ nào được xếp "đúng với bản mẫu hiện tại".

| Nhóm (cả `./`, `vong1-r17/`, `r11/`) | Số ảnh (./ + vong1 + r11) | Phân loại | Lý do |
|---|---|---|---|
| HOME | 2 + 2 + 0 | Lỗi thời | Trang đầu nay có 11 thẻ (UX01–UX08 + HT1–HT3) và giải thích nhãn YÊU CẦU PO / ĐỀ XUẤT |
| LAB | 0 + 0 + 2 | Lỗi thời một phần | Bảng thử nghiệm có thêm mốc giờ UX03/UX04, lối vào UX03, mất nháp |
| UX01 | 8 + 8 + 8 | Lỗi thời (ảnh hết phiên) / một phần (còn lại) | Hết phiên nay che nội dung nháp; khôi phục chỉ khi đăng nhập đúng tài khoản; thêm trạng thái chưa gửi / đã gửi |
| UX02 | 2 + 2 + 16 | Còn dùng tham khảo (lỗi thời một phần) | Chỉ thêm nút "tiếp", thanh điều hướng |
| UX03 | 6 + 6 + 14 | **Lỗi thời hoàn toàn** | Luồng viết lại theo PO mục 0: yêu cầu → chuyên gia phản hồi → đề nghị → đồng thuận → giữ chỗ / xác nhận; ảnh cũ là luồng chọn gói rồi mua |
| UX04 | 20 + 20 + 26 | **Lỗi thời hoàn toàn** | Mốc thời gian cũ (07/01); nay theo mục 4.2–4.3 (mốc 11/03/2027 10:59 / 11:00 / 11:01), bảng bốn trục, Báo vấn đề độc lập |
| UX05 | 4 + 4 + 6 | Còn dùng tham khảo (lỗi thời một phần) | Không đổi nội dung |
| UX06 | 6 + 6 + 12 | Còn dùng tham khảo (lỗi thời một phần) | Không đổi nội dung |
| UX07 | 4 + 4 + 6 | Lỗi thời (S2), một phần (S1) | Thẻ "Bạn vẫn có thể" nay bấm được; thêm "Lưu câu hỏi riêng"; giờ làm mới ghi tuyệt đối |
| UX08 | 0 + 0 + 58 | Lỗi thời một phần; S6 lỗi thời | "Bạn còn làm được" nay đều bấm được, bỏ nút không có tác dụng, thêm "Xóa lá số" có trạng thái |
| HT1–HT3 | 0 | (chưa có ảnh cũ) | Mới ở vòng này |

Cộng: 52 + 52 + 148 = 252. Trong đó lỗi thời hoàn toàn (UX03, UX04, HOME): 12 + 12 + 40 + 2 + 2 = 68 ảnh; còn lại 184 ảnh lỗi thời một phần hoặc chỉ dùng tham khảo.

## 3. Cách dùng

- Duyệt màn hiện tại: dùng `trinh-po/` (đã xem bằng mắt bởi AI) hoặc `r12/`.
- Ảnh trong `r12/` bị ghi đè mỗi lần chạy kiểm; bộ `trinh-po/` là bản sao cố định của lần chạy cuối (358/358 đạt).
- Nhật ký ảnh đã xem: `docs/reviews/R-22-nhat-ky-anh-ux.md`.

## 4. Cập nhật 2026-12-22 (vòng sau R-23)

Mục này thay phần "Cách dùng" ở trên. Không xóa ảnh nào.

| Thư mục | Số ảnh | Phân loại hiện nay |
|---|---|---|
| `trinh-po-r13/` | 32 | **Bản hiện hành, dùng để PO xem.** AI đã xem 32/32, chưa người nào xem |
| `trinh-po-r13/kiem-nut-noi/` | 16 | Bản hiện hành, chỉ kiểm vị trí nút thử nghiệm. AI đã xem 16/16 |
| `trinh-po/` | 32 | Lỗi thời, lịch sử Review 12. Ảnh 32 có bảng thử nghiệm trong ảnh |
| `r12/` | 132 | Lỗi thời, lịch sử Review 12. 83 ảnh chưa từng được xem |
| `./`, `r11/`, `vong1-r17/` | 252 | Lỗi thời, lịch sử |

Cộng: 48 ảnh hiện hành + 416 ảnh lịch sử = 464. Lần chạy kiểm nay chỉ ghi vào `trinh-po-r13/`, không ghi đè `r12/` nữa. Hai ZIP Review 11 không đổi.

## 5. Cập nhật 2026-12-22, lần 2

Bảng ở mục 4 giữ nguyên, trừ các dòng dưới. Không xóa ảnh nào.

| Thư mục | Số ảnh | Thay đổi |
|---|---|---|
| `trinh-po-r13/` | 32 | 12 ảnh đổi nội dung, AI đã xem lại 12/12; 20 ảnh giống hệt bản đã xem |
| `trinh-po-r13/kiem-nut-noi/` | 16 | 6 ảnh đổi nội dung, AI đã xem lại 6/6; 10 ảnh giống hệt bản đã xem |
| `trinh-po-r13/bo-sung-d1/` | 2 | Hiện hành, chụp lại tay (không do tệp kiểm chụp), AI đã xem 2/2 |
| `trinh-po-r13/bo-sung-d1/cu/` | 2 | Lỗi thời: chữ cũ "Không mở được chủ đề" |

Cộng: 50 ảnh hiện hành + 418 ảnh lịch sử = 468. `desk-` và `phone-UX01-S3-b-doi-quyen.png` ở thư mục gốc còn chữ nêu lý do mất quyền (R24-01): chỉ là lịch sử, không dùng để duyệt.

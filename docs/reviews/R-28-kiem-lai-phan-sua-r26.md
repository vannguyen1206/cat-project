# R-28 · Kiểm lại phần sửa sau R-26 · 2026-12-22

**Người rà:** một tác tử AI mới, không tham gia viết. Không phải duyệt của PO, không bổ nhiệm ai, không công nhận Golden. Chỉ đọc; kiểm chạy trên bản sao ở `/tmp`. Phạm vi hẹp: phần sửa theo R-26 và R-27. Chưa có người thật xem ảnh hay chạy phần mềm thật.

## 1. Kết luận: **ĐƯỢC** (0 Nghiêm trọng, 0 Nặng, 1 Trung bình, 9 Nhẹ)
- **R26-01 (Nặng) đã đóng.** R26-02 đến R26-09 đều đã đóng; còn vài chỗ sót mức Nhẹ.
- "Được" chỉ nghĩa là không còn lỗi Nghiêm trọng hay Nặng trong phạm vi đã kiểm.

## 2. Phát hiện
### Trung bình
| Mã | Bằng chứng | Vì sao |
|---|---|---|
| **R28-01** | `prototype/ux-luong/app.js` dòng 46–56 (thẻ chọn), 98–99 (kết quả UX02), 487–488 (UX08). Nhãn "Thử nghiệm" chỉ có ở khung gợi ý (dòng 55) | REQ-22 (`requirements.md` dòng 67): phương pháp chưa có xác nhận chuyên môn "giữ nhãn thử nghiệm trong bản mẫu". Chưa có người chuyên môn xác nhận, nhưng hai cách chia nhà và màn kết quả không có nhãn này. Các ca REQ22-* cũng không kiểm. Nên thêm nhãn, hoặc để PO nói rõ câu này không áp cho hai cách chia nhà |

### Nhẹ
1. `phieu-trinh-D1.md` mục 4, `goi-ban-giao-dev.md` mục 3 và 8, CH-07 mục 3, báo cáo Review 12: ghi "số cuối ghi ở R-22", nhưng R-22 không có số 549. Số đúng nằm ở R-17 V6.2 và tệp json.
2. R-27 mục 4 ghi lần chạy 05:34 UTC; tệp json hiện hành ghi 05:39:43 UTC. Kết quả vẫn 549/0. `app.js` còn được ghi lại lúc 05:40:46, sau lần chạy đó; tôi chạy lại đúng bản này thì vẫn 549/0.
3. `design/ux.md` dòng 162: lịch "Cần xử lý, thông báo 48 giờ", trái F-11 ĐK 48. Cùng loại với R26-06 nhưng ở tệp chưa được sửa.
4. `bang-112-delta-tom-tat.md`: khung "SỐ HIỆN HÀNH" vẫn ghi md5 cũ `77da1466…` và "tối đa 53". Khung ngày 22/12 bên dưới mới đúng (`474b17d5…`; 51 nếu bác cả hai nhóm).
5. `bang-112-ca-chi-tiet.csv` dòng B2-03-04: vẫn ghi "chưa có F-03 ĐK riêng" và đề xuất thêm ĐK F-03 số 26/27, trong khi F-03 đã có ĐK 29. Chỉ bảng delta được sửa.
6. F11-40f và F-11 ĐK 54d: 40f lấy lý do đứng đầu để ghi số đo, nhưng danh sách lý do ở 54d không có "trùng lịch của khách" và "thiếu khoảng trống".
7. F11-40f yêu cầu hiện đủ lý do. Bảng giờ của bản mẫu làm đúng; thông báo lúc chốt (`app.js` dòng 332) chỉ nêu một lý do. R-17 V6.1 đã khai.
8. `goi-ban-giao-dev.md`: D6 ở mục 7 đi kèm F-12 ĐK 21, 22; mục 8 chỉ ghi F-12 ĐK 22.
9. `research/RS-05` dòng 26 vẫn xếp A2-001 vào mức 2 trong bảng, dù phần cập nhật bên dưới có nêu xung đột; golden-oracle nay không xếp mức.

## 3. R26-01: bản mẫu
**Đối chiếu REQ-22 và F-08 ĐK 3, 4, 32:**
| Yêu cầu | Kết quả |
|---|---|
| Không còn "Placidus" | Đạt. Tìm trong `prototype/`: chữ này chỉ còn ở tệp kiểm và tệp kết quả. Phép quét khi chạy (6.607 màn mỗi cỡ) không thấy |
| Đúng hai cách, không chọn sẵn | Đạt. `pick` và `house` ban đầu là rỗng ở UX02 và UX08 |
| Chọn rồi xác nhận mới tính | Đạt ở UX02-S1, UX08-S2. Nhảy bước hoặc gọi thẳng lệnh cũng không tạo lá số |
| "Giúp tôi chọn" chỉ gợi ý | Đạt, có nhãn thử nghiệm |
| Cách khác chưa hỗ trợ | Đạt: có giải thích, cho tiếp tục hoặc dừng; không nêu tên cách nào |
| Thiếu giờ sinh thì bỏ bước chọn | Đạt ở cả hai luồng. Bổ sung giờ sau đó thì phải chọn và xác nhận |
| Đổi cách thì có bản mới, giữ bản cũ | Đạt; mã `cr-000102` và `cr-000101`; vị trí hành tinh không đổi |
| Nhãn thử nghiệm cho phương pháp | **Thiếu**, xem R28-01 |

**Chạy lại:** 549 đạt, 0 trượt (máy tính 273, điện thoại 273, chung 3), khớp số công bố.

**Đọc mã kiểm REQ22-*:** giá trị mong đợi viết tay, mọi ca đều có thể trượt. Phép quét khi chạy bắt được cả khi chữ bị ghép trong mã nguồn (đột biến 3). Giới hạn: với vai khác U1, phép quét chỉ chạy trạng thái thường.

**Đột biến tự chọn (cỡ máy tính): bắt 5/5**
| # | Làm hỏng | Ca báo trượt |
|---|---|---|
| 1 | Thay Nhà bằng nhau bằng Placidus | REQ22-1, 5, 7, 9, 12, 14; UX02-b |
| 2 | Chọn sẵn Cung nguyên ở UX02, UX08 | REQ22-1, 3, 4, 5, 8, 11, 14 |
| 3 | Nhắc Placidus trong mô tả, ghép chữ để tìm trong mã không thấy | REQ22-7 |
| 4 | UX08 thiếu giờ vẫn hiện bước chọn | REQ22-14 |
| 5 | UX02 đổi cách thì ghi đè bản cũ | UX02-b |

**Ảnh:** mở 17 ảnh dạng ghép (03, 04, 15, 16, 28 và đủ 12 ảnh `bo-sung-r26/`). Nội dung khớp R-22 lần 3; không thấy chữ bị cắt hay che; bảng so hai bản trên điện thoại đủ ba cột. 32 ảnh trình và 12 ảnh bổ sung chụp lại giống từng điểm ảnh.

## 4. R26-02 đến R26-09
| Mã | Kết quả | Bằng chứng |
|---|---|---|
| R26-02 | Đóng | Phiếu D1 không còn 425 hay 517; 549 khớp json; LDA-33 đạt ở hai cỡ; câu trích khớp màn; bảy tệp dẫn đều có thật. 3A chỉ gồm F-02; ĐK 51, vế chuyên gia, ĐK 47–48 ở 3B |
| R26-03 | Đóng | 27/27 md5 khớp tệp (tự tính). F-02 khớp phiếu D1 mục 3A. F-10, F-11 chia A/B/C đúng CH-07 bản 2 mục 0 |
| R26-04 | Đóng | `dich-vu-chuyen-gia…` dòng 163–167, 178, 199, 251–259 khớp F-11 ĐK 48, 50, 51 và F-10 ĐK 25; chữ cũ đã gạch |
| R26-05 | Đóng | Ca mẫu bước 12–15: bài thiếu vẫn "Quá hạn", ngưng thì "Cần xử lý" tới 15:00 09/01, rồi khôi phục hoặc "Kết thúc không bàn giao". Khớp F-11 ĐK 20, 48, 50 và REQ-50d |
| R26-06 | Đóng ở tệp được nêu | `quy-chuan-ui.md` 6.2 bỏ 48 giờ khỏi lịch; nhãn yêu cầu, đề nghị, giữ chỗ khớp `dat-lich-trang-thai…` mục 1. Còn Nhẹ 3 |
| R26-07 | Đóng | `kiem-ke-man-hinh.md` dòng 52–54, 63, 217 theo luồng đặt lịch trước |
| R26-08 | Đóng | Đếm lại CSV: 72 Du_ve, 26 Mot_phan, 7 Cho_quyet_dinh, 5 Baseline, 1 Thieu, 1 Hoan = 112; 20 nâng, 6 hạ, 86 giữ; 19 Du_ve nhờ ĐK R-16; thêm 2 nhờ ĐK Review 12, nên 72 − 19 − 2 = 51. 108/112 dòng trùng bản PO cấp, khác đúng bốn dòng đã nêu; 12 dòng delta có ĐK Review 12. Còn Nhẹ 4, 5 |
| R26-09 | Đóng | A2-001 ở mục 2a-CL, không xếp mức, không đếm; đếm lại subset được 22 ca |

**Các lỗi Nhẹ của R-26:** 1, 2, 3, 4, 6, 7 đã sửa thật. Nhẹ 5 sửa ở bảng delta, còn sót ở CSV chi tiết (Nhẹ 5 ở trên).

**F11-40f:** không mâu thuẫn với tám điều kiện của ĐK 40 hay điều cấm lộ người giữ chỗ. Thứ tự khớp bản mẫu (`slotWhys`, dòng 131–132). Được ghi là đề xuất. Còn Nhẹ 6, 7.

## 5. Kiểm giữ nguyên và ranh giới
- F-01 `c0fa9d1d609bfe2d25ed24676f9ff1ad`, F-02 `171edd9422a27e7724762678787b1d83`, `requirements.md` `83c87893b9ce8d293a0682b5e8ceea82`: đúng.
- `design-check`: tất cả ĐẠT. `kiem_bo02.py`: khớp.
- Trong các tệp đã sửa, không thấy ghi PO duyệt mới, bổ nhiệm người hay giải pháp kỹ thuật mới (dựa trên tìm từ khóa và các đoạn đã đọc).

## 6. Giới hạn
- Không có bản trước sửa để so từng dòng. Đọc kỹ phiếu D1, gói bàn giao, CH-07, ca mẫu P1. Các tệp khác chỉ đọc đoạn liên quan, không đọc toàn văn.
- Đột biến chỉ chạy ở cỡ máy tính. 27 ảnh còn lại của bộ 32 không mở, chỉ so điểm ảnh.
- Không kiểm trình đọc màn hình, máy thật, người dùng thật hay nguồn chuyên môn ngoài.

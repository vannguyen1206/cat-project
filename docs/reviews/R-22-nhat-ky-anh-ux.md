# R-22 · Nhật ký ảnh bản mẫu luồng UX (Review 12, đóng R20-10)

**Trạng thái:** ghi nhận của tác tử AI. **Chưa có người nào xem các ảnh này.** Không phải duyệt của PO. Dữ liệu giả.

Chỉ ghi những ảnh đã thực sự mở và xem bằng công cụ đọc ảnh (từng ảnh riêng lẻ, không ghép). Ảnh nào không có trong bảng là **chưa xem**.

- Phiên bản bản mẫu: `prototype/ux-luong/` vòng Review 12. Ảnh ở `prototype/screens/ux-luong/r12/`, tạo bởi `node prototype/tests/ux-luong.cjs`.
- Lần chạy: L1 (349 đạt / 9 trượt, đã sửa), L2 (358/358), L3 (358/358, sau sửa liên kết cũ, thứ tự giờ, nhãn hạn phản hồi), **L4 (358/358, bản cuối; thêm nhãn "Đã có người giữ" ở nhánh tranh giờ, sửa dữ liệu HT3)**. Từ L3 sang L4 chỉ đổi màn UX03-S4 nhánh tranh giờ và HT3-S1/S5, nên quan sát L3 ở các màn khác còn đúng với ảnh L4.
- Cỡ màn: desk = 1280 × 800 (chụp cả trang), phone = 390 × 844 (cả trang), zoom200 = 640 × 400 (tương đương 200% của 1280 × 800), ngang = 844 × 390.
- Người xem: "AI" = tác tử AI. Không có dòng nào do người xem.

| # | Tệp (`r12/`) | Bản mẫu / lần chạy | Cỡ | Người xem | Quan sát | Lỗi | Xem lại |
|---|---|---|---|---|---|---|---|
| 1 | desk-UX03-S4-free-de-nghi.png | R12 / L1 | desk | AI | Bảng so sánh đọc được; nút nổi "Thử nghiệm" in đè giữa trang trong ảnh cả trang | Nút nổi đè nội dung trong ảnh chụp | Đã sửa (ẩn nút khi chụp cả trang; vị trí thật ở ảnh FAB riêng); xem lại L3 (#11) |
| 2 | phone-UX03-S4-free-de-nghi.png | R12 / L1 | phone | AI | Bảng ba cột chật, chữ gãy dòng khó đọc; nút nổi đè | Bảng chật trên phone | Đã sửa (bảng xếp dọc "Bạn yêu cầu / Chuyên gia đề nghị"); xem lại L3 (#12) |
| 3 | phone-UX03-S4-paid-de-nghi.png | R12 / L2 | phone | AI | Bảng xếp dọc đọc tốt; dòng khác yêu cầu tô nền | Không | |
| 4 | desk-UX03-S1-hoso.png | R12 / L2 | desk | AI | Hồ sơ chuyên gia, không có nút Mua, nhãn YÊU CẦU PO | Không (thứ tự giờ chưa theo thời gian, sửa ở L3) | Phone xem lại ở #36 |
| 5 | phone-UX03-S1-hoso.png | R12 / L2 | phone | AI | Như #4 | Như #4 | Xem lại qua #36 (cùng màn) |
| 6 | phone-UX03-S1-lienket.png | R12 / L2 | phone | AI | Đường dẫn cũ trong khung mã chồng lên chữ dòng dưới | Chữ chồng | Đã sửa (lớp `.url` cho phép xuống dòng); xem lại #10 |
| 7 | phone-UX03-S2-gui-yeu-cau.png | R12 / L2 | phone | AI | Form đủ trường; chip giờ không theo thứ tự thời gian | Thứ tự giờ | Đã sửa; desk xem lại ở #37 |
| 8 | desk-UX03-S3-E1-can-phan-hoi.png | R12 / L2 | desk | AI | Bốn thao tác rõ; "Hạn phản hồi" thiếu nhãn ĐỀ XUẤT; nhãn "Chờ chuyên gia" lặp ở tiêu đề và thẻ | Thiếu nhãn; lặp nhãn | Nhãn đã thêm, xem lại L4 (#41); lặp nhãn còn |
| 9 | phone-UX03-S3-E1-can-phan-hoi.png | R12 / L2 | phone | AI | Bốn nút xếp dọc, đọc được; cùng ghi chú #8 | Như #8 | Chưa xem lại ở L4 |
| 10 | phone-UX03-S1-lienket.png | R12 / L3 | phone | AI | Đường dẫn xuống dòng gọn, không chồng | Không | |
| 11 | desk-UX03-S4-free-de-nghi.png | R12 / L3 | desk | AI | Dòng "Gói" tô nền + nhãn "Khác yêu cầu"; hạn đề nghị 15:00 Thứ Sáu 08/01/2027 có nhãn ĐỀ XUẤT; nút gộp "Đồng ý và xác nhận miễn phí · 19:00" | Không | |
| 12 | phone-UX03-S4-free-de-nghi.png | R12 / L3 | phone | AI | Bảng xếp dọc; trang dài (khoảng 1,9 màn) nhưng nút chính ở cuối rõ | Không (trang dài, ghi nhận) | |
| 13 | desk-UX03-S5-paid-giu-cho.png | R12 / L3 | desk | AI | "Đang giữ đến 14:45 Thứ Sáu 08/01/2027", nhãn MÔ PHỎNG + ĐỀ XUẤT; "Mua gói (mô phỏng)" chỉ sau đồng thuận | Không | |
| 14 | phone-UX03-S5-paid-giu-cho.png | R12 / L3 | phone | AI | Như #13, nút toàn chiều rộng | Không | |
| 15 | desk-UX03-S5-free-xac-nhan.png | R12 / L3 | desk | AI | "Lịch đã xác nhận", "Không có giao dịch"; giữ chỗ "Đã sử dụng" | Không | |
| 16 | desk-UX03-S4-tranh-gio.png | R12 / L3 | desk | AI | Thông báo 19:00 đã có người giữ, nút chuyển sang 20:00; nhưng dòng "Giờ: 19:00" trong chi tiết vẫn in đậm không đánh dấu | Giờ đã mất không được đánh dấu | Đã sửa (nhãn "Đã có người giữ, không còn chọn được"); xem lại #39 |
| 17 | phone-UX03-S4-doi-vo-hieu.png | R12 / L3 | phone | AI | Đề nghị v1 "Hết hiệu lực", lý do đổi phạm vi, "Bạn chưa mua gì" | Không | |
| 18 | desk-UX03-S5-muon-doi-soat.png | R12 / L3 | desk | AI | Chờ đối soát DS-0001, Mua gói khóa có lý do, không tạo lịch trùng | Không | |
| 19 | phone-UX03-S4-ngung.png | R12 / L3 | phone | AI | Hết hiệu lực vì chuyên gia ngưng; "Báo vấn đề" xuất hiện hai lần (thẻ việc còn làm + thanh dưới) | Lặp nút (nhẹ) | Còn tồn tại |
| 20 | desk-UX03-S6-U1-lich-cua-toi.png | R12 / L3 | desk | AI | Tách "Đề nghị" / "Lịch đã xác nhận"; lịch cũ có "Đặt lại" | Không | |
| 21 | phone-UX03-S6-E1-viec-cua-toi.png | R12 / L3 | phone | AI | Ba khu Cần phản hồi / Lịch sắp tới / Bài cần giao | Không | |
| 22 | desk-UX03-S6-A1-hang-viec.png | R12 / L3 | desk | AI | 1 việc chênh lệch thanh toán; nút "Nhận lịch thay chuyên gia" khóa; A1 vẫn thấy thanh điều hướng của khách | A1 không có thao tác đối soát nào bấm được; thanh điều hướng không hợp vai | Còn tồn tại (ghi PO) |
| 23 | desk-UX04-S1-11-03-10-59.png | R12 / L3 | desk | AI | Bảng bốn trục; "Chưa đến hạn · đã gửi 1/2"; "Chưa kết luận trễ" | Không | |
| 24 | phone-UX04-S1-11-03-11-00.png | R12 / L3 | phone | AI | "Đến hạn", chưa kết luận trễ; bảng hai cột đọc được | Không | |
| 25 | desk-UX04-S1-11-03-11-01.png | R12 / L3 | desk | AI | "Quá hạn"; TD-0001 tự mở, nhãn đỏ | Không | |
| 26 | phone-UX04-S1-08-03-13-00.png | R12 / L3 | phone | AI | Mốc đóng cửa sổ phản đối 13:00 08/03; vẫn báo được | Không | |
| 27 | desk-UX04-S4-A1-hang-viec.png | R12 / L3 | desk | AI | VV-0001 / TD-0001 / RT-0001; ghi "3 diễn biến" (2 lần bấm + báo sự cố riêng tư cùng kịch bản kiểm) | Không (số diễn biến khớp kịch bản) | |
| 28 | phone-UX04-S3-gui-hai-lan.png | R12 / L3 | phone | AI | Số lần bấm 2, số vụ 1, diễn biến 2 | Không | |
| 29 | phone-UX01-S4-het-phien-che.png | R12 / L3 | phone | AI | Nội dung bị che; hai nút đăng nhập; nhãn ĐỀ XUẤT | Không | |
| 30 | desk-UX01-S4-khoi-phuc-dung-tk.png | R12 / L3 | desk | AI | "Đã khôi phục nháp", CAT không tự gửi; điều hướng đánh dấu "Khám phá" trong khi màn là chủ đề Cộng đồng | Điều hướng đánh dấu sai mục (nhẹ) | Còn tồn tại |
| 31 | phone-UX01-S4-sai-tai-khoan.png | R12 / L3 | phone | AI | U2 Lan không thấy nháp của U1 | Không | |
| 32 | phone-UX07-S2-loi-bam-duoc.png | R12 / L3 | phone | AI | Năm thẻ, mỗi thẻ một nút | Không | |
| 33 | desk-UX08-S6-ok.png | R12 / L3 | desk | AI | "Tiếp tục phiên" và "Tiếp tục phiên đã lưu" trùng nghĩa | Lặp thao tác (nhẹ) | Còn tồn tại |
| 34 | phone-UX08-S6-del.png | R12 / L3 | phone | AI | Phiên đã xóa, lá số còn; bốn việc còn làm | Không | |
| 35 | desk-HT1-S3-khong-biet-gio.png | R12 / L3 | desk | AI | Phần tính được / chưa tính được; hai nút cùng kiểu chính | Hai nút chính cùng màn (nhẹ) | Còn tồn tại |
| 36 | phone-UX03-S1-bao-van-de-chua-co-ma.png | R12 / L3 | phone | AI | Giờ có thể đề nghị theo thứ tự thời gian; Báo vấn đề gắn "Chưa có mã lịch" | Không | |
| 37 | desk-UX03-S2-gui-yeu-cau.png | R12 / L3 | desk | AI | Chip giờ theo thứ tự; "Đã chọn 1/3 giờ"; gói tùy chọn | Không | |
| 38 | desk-UX03-S3-U1-tu-choi.png | R12 / L3 | desk | AI | Lý do từ chối, không tính hủy lịch, hai việc còn làm | Không | |
| 39 | phone-UX03-S4-tranh-gio.png | R12 / L4 | phone | AI | Giờ 19:00 có nhãn "Đã có người giữ"; nút chuyển sang 20:00 | Không | |
| 40 | desk-HT3-S5-vu-viec-cu.png | R12 / L4 | desk | AI | VV-0007 của LH-0201 (buổi 01/12/2026); ngày nhất quán với "một tháng sau" | Không | Trước đó (L3, phone) thấy vụ gắn LH-0301 (03/2027) mà hạn cập nhật 12/2026: đã sửa |
| 41 | desk-UX03-S3-E1-can-phan-hoi.png | R12 / L4 | desk | AI | Nhãn ĐỀ XUẤT cho hạn phản hồi đã có | Lặp nhãn "Chờ chuyên gia" còn | |
| 42 | phone-UX03-S6-U1-lich-cua-toi.png | R12 / L4 | phone | AI | Như #20, thẻ xếp dọc | Không | |
| 43 | desk-UX04-S2-U1-gui-nham.png | R12 / L4 | desk | AI | Phần 2 gửi nhầm, đã chặn truy cập; không hứa xóa bản ngoài | Không | |
| 44 | desk-UX07-S2-loi-bam-duoc.png | R12 / L4 | desk | AI | Lưới 3 + 2 thẻ, đều có nút | Không | |
| 45 | desk-00-HOME.png | R12 / L3 | desk | AI | 11 thẻ, chú giải nhãn | Không | |
| 46 | phone-LAB-mo-ngan-keo.png | R12 / L3 | phone | AI | Bảng thử nghiệm dạng ngăn kéo, tách khỏi sản phẩm | Không | |
| 47 | phone-FAB-cuon-cuoi-UX03-S4.png | R12 / L3 | phone | AI | Cuộn cuối: nút nổi nằm dưới dòng cuối, không che | Không | |
| 48 | zoom200-UX03-S4.png | R12 / L3 | zoom200 | AI | Không tràn ngang; khi đang cuộn giữa trang nút nổi che một phần ô "Giá cuối cùng" | Nút nổi (bảng thử nghiệm, không thuộc sản phẩm) che nội dung khi màn thấp | Còn tồn tại |
| 49 | ngang-UX04-S1.png | R12 / L3 | ngang | AI | Như #48, che một phần dòng "Hạn gốc" | Như #48 | Còn tồn tại |
| 50 | phone-HT2-S2-canh-bao-nhan-dien.png | R12 / L3 | phone | AI | Cảnh báo nhận diện, nút "Bỏ thông tin nhận diện" | Không | |
| 51 | desk-HT3-S2-v1-dinh-chinh.png | R12 / L3 | desk | AI | So sánh v1/v2; "Dùng v1" khóa có lý do | Không | |
| 52 | desk-UX01-S4-da-gui.png | R12 / L3 | desk | AI | "Đã gửi bài", số bài 1 | Không | |
| 53 | phone-HT3-S5-vu-viec-cu.png | R12 / L3 | phone | AI | Vụ gắn LH-0301 nhưng hạn cập nhật 23/12/2026 | Ngày không nhất quán | Đã sửa; xem lại bản desk L4 (#40); bản phone L4 chưa xem lại |

Tổng: 53 lượt xem, 49 tệp khác nhau (trên 132 ảnh `r12/`). Cả 32 ảnh trong `trinh-po/` nằm trong số đã xem ở bản cuối hoặc bản tương đương (L3, màn không đổi ở L4). Ảnh `r12/` chưa xem (83 tệp, gồm phần lớn ảnh của UX02, UX05, UX06, các lối vào UX03 danh mục / cộng đồng / đặt lại, UX04 S2–S4 phone, HT1/HT2 các bước khác): **chưa xem**, không kết luận.

Ảnh cũ (252 tệp ở `./`, `r11/`, `vong1-r17/`): không xem lại ở vòng này; phân loại lỗi thời ở `prototype/screens/ux-luong/KHO-ANH.md`.

# Cập nhật 2026-12-22 (vòng sau R-23)

**Trạng thái:** ghi nhận của tác tử AI; **chưa có người nào xem**; không phải duyệt của PO. Phần trên giữ làm lịch sử của vòng Review 12.

**Cách đếm mới:** đếm theo **tệp của bản cuối**, không cộng lượt xem trùng. Ảnh chụp lại chỉ tính "đã xem" khi tệp cuối đã được mở, hoặc giống hệt từng điểm ảnh với tệp đã mở (so bằng tập lệnh).

| Nhóm (`prototype/screens/ux-luong/`) | Số tệp | Đã xem | Chưa xem | Dùng để duyệt? |
|---|---|---|---|---|
| `trinh-po-r13/01…32` | 32 | 32 | 0 | Có, bản hiện hành |
| `trinh-po-r13/kiem-nut-noi/` | 16 | 16 | 0 | Chỉ để kiểm nút nổi |
| `r12/` | 132 | 49 | **83 vẫn chưa xem** | Không, lỗi thời: bản mẫu đã đổi |
| `trinh-po/` | 32 | 32 (bản sao từ r12, không cộng thêm) | 0 | Không, lỗi thời |

Tệp đã xem, kết quả: 01–32 trong `trinh-po-r13/MUC-LUC.md`, không còn lỗi chặn. 47 tệp mở ở các lượt chụp trước; lượt cuối chụp lại giống hệt từng điểm ảnh. Tệp 23 mở lại sau khi sửa hạn giao.

**Lỗi chỉ thấy khi xem ảnh, đã sửa rồi chụp lại:**
- UX03-S4: nút đồng ý đứng trước điều kiện của đề nghị.
- Tệp 23 (15:10): hạn giao vẫn tính theo giờ 19:00 đã qua hạn.
- HT1-S3: lựa chọn và nút chính cùng kiểu.
- DS-0001 ở hàng việc A1: nhãn "Chờ phân công" lặp.
- Màn "Giữ chỗ đã hết" (xem riêng bản tạm, không thuộc bộ ảnh): dấu chấm rơi xuống dòng riêng.

**Sửa bỏ sót ở nhật ký trên:**
- Dòng 40 ghi "Không" lỗi nhưng ảnh 32 cũ `trinh-po/32-desk-HT3-S5-vu-viec-cu.png` có bảng thử nghiệm trong ảnh. Nay thay bằng tệp 21 và 22.
- Dòng 53: bản điện thoại của HT3-S5 nay đã xem (tệp 22).
- Dòng 47–49: "tập lệnh đạt" chỉ nói về hình học ở cuối trang, không đồng nghĩa "không bị che". Kết luận nay dựa trên 16 ảnh đã xem, cho hai màn.

**Chưa xem:** mọi trạng thái ngoài 32 ảnh của bản hiện hành.

# Cập nhật 2026-12-22 lần 2 (đóng lỗi nhẹ R-24, chạy L16–L32)

**Trạng thái:** ghi nhận của tác tử AI; **chưa có người nào xem**; không phải duyệt của PO. Cách đếm như mục trên: theo tệp cuối. So từng điểm ảnh với bộ đã xem ở lần trước.

| Nhóm | Số tệp | Đổi nội dung, đã mở xem tệp cuối | Giống hệt bản đã xem | Chưa xem lại |
|---|---|---|---|---|
| `trinh-po-r13/01…32` | 32 | 12 | 20 | 0 |
| `trinh-po-r13/kiem-nut-noi/` | 16 | 6 | 10 | 0 |
| `trinh-po-r13/bo-sung-d1/` | 2 | 2 | 0 | 0 |
| `r12/` | 132 | không chụp lại | | **83 vẫn chưa từng xem** |

| Tệp cuối đã mở | Quan sát | Lỗi |
|---|---|---|
| 03, 04 (UX02-S5) | "Nguồn không còn khả dụng", không nói bị thu hồi; ghi chú còn | Không |
| 05, 06 (UX03-S4, 14:30) | 19:00 đến 15:00, 20:00 đến 16:00; nhãn suất pilot, câu chống đòi tiền | Bản điện thoại dài 2.439 px |
| 11, 12 (UX06-S3) | Mã YD-0001, "Đã tiếp nhận", nhãn ĐỀ XUẤT | Không |
| 23 (15:10) | Chỉ còn 20:00; hạn giao 20:45 11/01 | Không |
| 24 (gửi 03:00) | Cả hai giờ ghi 15:00 | Không |
| 28 (hết suất) | 19:00 hết suất, 20:00 đã có người giữ; lối xin giờ khác | Không |
| 29, 30 (hàng việc A1) | Mốc vụ tiền 15:00 = hạn hoàn tất; phản ánh 16:30; A1 liên quan thì chỉ chuyển | Không |
| 32 (đích mất quyền) | "Nội dung không khả dụng", không lý do, hai lối về | Không |
| `kiem-nut-noi/`: desk, phone cuộn cuối; ngang giữa, cuối; zoom200 giữa, cuối (UX03-S4) | Nút thử nghiệm không đè chữ | Zoom 200%: nhãn "Còn chọn được" xuống hai dòng, vẫn đọc được |
| `bo-sung-d1/` desk, phone (UX01-S3-b) | "Nội dung không khả dụng", nháp không còn được giữ, hai lối về | Không; thay ảnh cũ có chữ "Không còn quyền" |

**Chưa xem:** các màn mới chỉ kiểm bằng tập lệnh, chưa có ảnh: thẻ bài mới UX01, ba biến thể hết phiên, sửa yêu cầu, làm rõ, tự nghỉ, lịch luồng cũ, kiểm kê, tệp hỏng và sai định dạng ở UX04, màn chưa xác minh ở UX06.

# Cập nhật 2026-12-22 lần 3 (đóng R26-01, cách chia nhà)

**Trạng thái:** ghi nhận của tác tử AI; **chưa có người nào xem**; không phải duyệt của PO. Đếm theo tệp cuối, so từng điểm ảnh với bộ trước khi sửa.

| Nhóm | Số tệp | Đổi hoặc mới, đã mở xem tệp cuối | Giống hệt bản đã xem |
|---|---|---|---|
| `trinh-po-r13/01…32` | 32 | 5 | 27 |
| `trinh-po-r13/kiem-nut-noi/` | 16 | 0 | 16 |
| `trinh-po-r13/bo-sung-d1/` | 2 | 0 (không chụp lại) | 2 |
| `trinh-po-r13/bo-sung-r26/` (mới) | 12 | 12 | 0 |

| Tệp cuối đã mở (từng ảnh riêng) | Quan sát | Lỗi |
|---|---|---|
| 03, 04 (UX02-S5) | "Lá số theo Cung nguyên (Whole Sign)" là cách vừa chọn ở bước 1, không phải mặc định | Không |
| 15, 16 (UX08-S6) | Như trên; một nút "Tiếp tục phiên" | Không |
| 28 (hết suất) | 20:00 nay nêu đủ hai lý do: đã có người giữ, hết suất trả bài | Không |
| `bo-sung-r26/` UX02-S1, UX08-S2 (desk, phone) | Đúng hai cách, chưa cách nào được chọn; nêu khác biệt; nút lập khóa có lý do | Không |
| `bo-sung-r26/` UX02-S2-b (desk, phone) | Bản mới cr-000102, bản cũ cr-000101 còn lưu | Không |
| `bo-sung-r26/` UX03-S1 hồ sơ E1 (desk, phone) | Đọc theo cách ghi trên lá số được chia sẻ | Không |
| `bo-sung-r26/` UX08-S5 (desk, phone) | Có hai bản thì chưa bản nào được chọn; nút Hỏi tiếp khóa | Không |
| `bo-sung-r26/` UX08-S6 so hai bản (desk, phone) | Bảng ba cột đọc được | Bản tạm trên điện thoại mất cột thứ ba; đã rút gọn tiêu đề, tệp cuối đủ ba cột |

**Chưa xem:** các trạng thái không có ảnh (gợi ý "giúp tôi chọn" chỉ xem ở ảnh tạm; bổ sung giờ sinh ở UX08; hai lá số) và 83 ảnh `r12/` cũ.

**Cập nhật 2026-12-22 (lần 4):** số kiểm tự động hiện hành của bản mẫu ghi ở `prototype/screens/ux-luong/trinh-po-r13/ket-qua-kiem-tu-dong-r13.json` (549 đạt ở R-28, trước khi thêm nhãn "Thử nghiệm" cho hệ nhà theo R28-01; số sau cùng xem tệp JSON). Ảnh nào chụp lại sau nhãn này mà chưa được xem lại thì **chưa xem lại**.

## Lần 5 (2026-12-22) – xem lại ảnh sau khi thêm nhãn "Thử nghiệm" (R28-01)
AI đã mở và xem lại 4 ảnh chụp lại: `bo-sung-r26/phone-UX02-S1`, `desk-UX08-S2` (nhãn "Thử nghiệm" hiện cạnh "Chọn cách chia nhà", không chọn sẵn), cùng `03-desk-UX02-S5-c-nguon-mat-quyen` và `16-phone-UX08-S6-quay-lai`. Ảnh `desk-UX02-S1` và `phone-UX08-S2` được chụp lại cùng lần nhưng chưa mở xem. Chưa có người xem ảnh. Số kiểm tự động: 549/549.

# R-26 · Rà độc lập lần 2 (sau sửa R-24) · 2026-12-22

**Người rà:** một tác tử AI mới, không tham gia viết. Không phải duyệt của PO, không bổ nhiệm ai, không công nhận Golden. Chỉ đọc; kiểm chạy trên bản sao ở `/tmp`. Chưa có người nào xem ảnh hay chạy phần mềm thật.

## 1. Kết luận: **CẦN SỬA** (0 Nghiêm trọng, 1 Nặng, 8 Trung bình, 7 Nhẹ)
- Lỗi Nặng nằm ở **bản mẫu lá số** (UX02, UX08, hồ sơ chuyên gia UX03), trái REQ-22 mà PO đã xác nhận. Đây là lỗi có từ trước, chưa vòng rà nào nêu; không do lần sửa R-24 gây ra.
- **R24-01 (Nặng cũ) đã đóng.** Sáu lỗi Trung bình của R-24: năm đóng, R24-06 đóng một phần.
- Lỗi Nặng không thuộc phạm vi D1. Riêng phiếu D1 cần sửa số liệu và câu trích cũ (R26-02) trước khi gửi PO.

## 2. Phát hiện

### Nặng
| Mã | Bằng chứng | Vì sao |
|---|---|---|
| **R26-01** | `prototype/ux-luong/app.js`: dòng 82 (UX02-S2 "Phương pháp: Placidus" khi không ở nhánh b), 83, 89; dòng 460 (UX08-S2: ô chọn chỉ có "Placidus" và "Whole Sign", Placidus đứng đầu nên được chọn sẵn); 452, 465, 484–494; dòng 208 (hồ sơ E1 "Phương pháp: Placidus"). UX02-S1 (dòng 80) bấm "Lập lá số" là tính, không có bước chọn hệ nhà. | REQ-22 (`requirements.md` dòng 67, PO xác nhận vòng 4): pilot chỉ có **Cung nguyên** và **Nhà bằng nhau**; người dùng "chủ động chọn và xác nhận… không chọn sẵn"; "Không đưa Placidus… vào pilot". F-08 dòng 64, 71 và D-03 cùng ý. Bản mẫu dùng phương pháp bị loại, chọn sẵn nó, và thiếu hẳn Nhà bằng nhau. PO xem bản mẫu sẽ thấy sai điều đã chốt. 517 kiểm không có ca nào bắt lỗi này (tệp kiểm không nhắc "Placidus"). |

Trong các ảnh tôi mở không thấy chữ này; ảnh chụp trạng thái khác không loại trừ được lỗi khi PO bấm bản mẫu.

### Trung bình
| Mã | Vị trí | Lỗi |
|---|---|---|
| **R26-02** (phần còn lại của R24-06) | `handover/phieu-trinh-D1.md` dòng 41, 52, 54–56, 69 | Còn "425/425" và "425 kiểm" trong khi tệp json được dẫn ghi 517/517. Còn ghi LDA-33 "chưa chạy theo mã" dù ca này đã chạy đạt. Dòng 69 trích màn mất quyền là "Chủ đề này không còn mở cho tài khoản của bạn"; màn thật nay ghi "Nội dung không khả dụng". Ghi chú 51e chưa chứng minh hai đường về cũng đã cũ. |
| **R26-03** | `handover/goi-ban-giao-dev.md` dòng 11, 16, 17, 51, 77; mục 7, 8 | Cột sẵn sàng ghi F-02 "ĐK 1–46" không loại vế chuyên gia của ĐK 15, 18 mà phiếu D1 đang giữ chờ. F-10 "ĐK 1–21", F-11 "ĐK 1–18, 20–22" còn gồm ĐK của luồng cũ mà CH-07 thay. Còn "F-07 bản 8" (dòng 21 ghi bản 9), "224 kiểm", "425", "L16–L32 chưa chạy". Dev đọc bảng này có thể làm nhầm phạm vi. |
| **R26-04** | `design/dich-vu-chuyen-gia-va-thanh-toan.md` dòng 162, 176, 254, 255, 257 | Còn coi bài thiếu cam kết là "Đã bàn giao"; hỏi tiếp tính từ lần giao đầu; "hạn phản ánh: chưa có"; "khách không còn nút nào". Trái dự thảo hiện hành F-11 ĐK 48, 50, 51 và F-10 ĐK 25, không đánh dấu là phần cũ. |
| **R26-05** | `design/ca-mau-chuyen-gia-p1.md` dòng 98, 100, 168, 174 | Bước 12–14 theo phương án A ("Đã bàn giao" dù thiếu chủ đề), trong khi F-11 ĐK 50 đã áp nghĩa ngược lại vào bản nháp. Dùng làm ca mẫu thì kết quả kỳ vọng sai. Ghi chú Review 12 ở bước 12 chỉ báo một phần. |
| **R26-06** | `design/ui/quy-chuan-ui.md` mục 6.2, 12 | "Cần xử lý" của **lịch** kèm "đồng ý lại trong 48 giờ"; F-11 ĐK 48 chỉ cho 48 giờ áp vào bàn giao của buổi đã diễn ra. Thiếu nhãn cho yêu cầu, đề nghị, giữ chỗ và "Đang nghỉ nhận lịch". |
| **R26-07** | `design/ui/kiem-ke-man-hinh.md` dòng 52, 53 và các dòng S-31, UX03, M1 | S-20, S-21 vẫn là "Đặt lịch: chọn gói, giờ, dữ liệu chia sẻ" của luồng cũ, trái F-10 ĐK 22 và F-11 ĐK 25, 41 (đặt lịch trước, chưa chia sẻ hồ sơ). |
| **R26-08** | `test-data/bang-112-ca-chi-tiet.csv` (B2-10-03, 10-05, 10-06, 11-02); `bang-112-delta-tom-tat.md` dòng 140 và câu "112/112 trùng"; `bang-112-delta-hien-hanh.csv` | Bốn dòng đã sửa nhưng tài liệu vẫn nói CSV lịch sử không đụng; so bằng tập lệnh nay chỉ 108/112 dòng trùng `business-112.csv`. B2-10-05 và B2-11-02 dẫn ĐK mới mà vẫn ghi "không có ĐK nào kiểm". Bảng delta chưa có các ĐK mới của F-10, F-11. Nội dung nghiệp vụ mới của bốn dòng thì khớp F-10/F-11. |
| **R26-09** | `knowledge-draft/golden-oracle-ung-vien.md` dòng 31, 59; mục 2a, 6 | A2-001 ghi đang cách ly (dòng 13) nhưng vẫn được xếp mức "3 tạm" cho 8 thiên thể và nằm trong bộ 23 dòng; mục 6 và tệp tổng kết nói không còn tính. Chưa bị dùng làm Golden, nhưng số đếm mâu thuẫn. |

### Nhẹ
1. `R-25` mục 5, 6 và các dòng "Thuộc bản mẫu", CH-07 mục 3 (dòng UX03), `changes/lich-su-review/CAT_Review_12_Bao_cao_hop_nhat.md` mục 1–3: trạng thái cũ (425, L16–L32 chưa chạy, còn lệch Nhẹ 3–6).
2. `phieu-6-bai-A.md`: một câu bị cắt giữa chừng; khối quyết định KBD-A-06 đặt sai chỗ, sau bảng đếm.
3. `goi-can-cu-nhom-B-C`: mục T4 vẫn nêu số của AI2-029 dù ghi không dùng số.
4. `R-17` V3.2 nói "23 cặp màu đều đạt"; V4.1 sau đó tìm ra viền 2,73–2,97:1 (nay đã sửa). V3.2 chưa có ghi chú tại chỗ. Các vòng 1–3 còn lại ghi trung thực phần chưa xem.
5. B2-03-04 còn ghi chú mâu thuẫn F-03 đã lỗi thời.
6. Khi một giờ vướng nhiều điều kiện, bản mẫu chỉ hiện lý do đầu tiên theo thứ tự cố định; đặc tả chưa nói thứ tự ưu tiên.
7. Bản mẫu còn hành vi tự chọn đã khai ở R-17 V5.4, và thanh toán thành công trước 15:00 (F-11 ĐK 47) chưa có ca kiểm.

## 3. Kiểm lại R-24
| Mã | Kết quả | Bằng chứng |
|---|---|---|
| R24-01 (Nặng) | **Đóng** | `app.js` dòng 63 (`s28`), dùng ở UX01-S3 nhánh b và S4: "Nội dung không khả dụng", không lý do, nói nháp không còn được giữ, có "Về Cộng đồng" và "Về Khám phá" (F-02 ĐK 51e). Hai ảnh `bo-sung-d1/` khớp. Kiểm UX01-b-1, b-2, LDA-33e, LDA-04b đạt; cài lại câu lộ lý do thì LDA-33 và LDA-04b báo trượt |
| R24-02 | Đóng | `notFound` dòng 199 "Không tìm thấy", không nhắc tạm ngưng |
| R24-03 | Đóng | dòng 119: hạn theo giờ muộn nhất; đột biến 2 bị bắt |
| R24-04 | Đóng | UX06 không còn "xem kết quả đã lưu"; mã YD-0001; ảnh 11, 12 |
| R24-05 | Đóng | CH-07 mục 7, CH-08, CH-DRAFT-A cùng một đề nghị cấp mã |
| R24-06 | **Đóng một phần** | ảnh dẫn có thật và đúng màn; số liệu và câu trích còn cũ (R26-02) |
| R24-07 | Đóng | F-11 ĐK 40 đủ tám điều kiện. Bản mẫu **đã mô phỏng** điều kiện 8 (dòng 115: số buổi/ngày, suất pilot); L23 kiểm cả hai; đột biến 1 và 7 bị bắt. Ghi chú "chưa mô phỏng" ở R-25 đã lỗi thời |

**Mười lỗi Nhẹ:** 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 đều đã có sửa thật. Riêng Nhẹ 2 còn dòng trạng thái bản mẫu cũ (Nhẹ mục 1 ở trên). Nhẹ 10: bảy lần đột biến, tệp kiểm báo trượt và chạy hết, không dừng giữa chừng; tôi không lặp lại đúng đột biến L11 của R-24. Chữ "bảy điều kiện" chỉ còn ở chỗ ghi lịch sử.

## 4. Kiểm bản mẫu
- Chạy lại trên bản sao: **517 đạt, 0 trượt**, khớp số công bố (desktop 257, điện thoại 257, chung 3). Không ca gán cứng. "Đạt một phần" được ghi rõ: trong nhóm L là L12, L19, L21, L30, L31, L32.
- Đọc mã kiểm L16–L32: giá trị kỳ vọng viết tay, mọi điều kiện con phải đúng, lỗi chạy tính là trượt. Các ca **có thể trượt thật**. Giới hạn: "đồng thời" chỉ là hai lệnh nối tiếp; nhiều ca đặt thẳng trạng thái bên trong; L32 chỉ kiểm công thức.
- Bảy đột biến tự chọn (chỉ ca có mã, desktop), **bắt 7/7**:

| # | Làm hỏng | Ca báo trượt |
|---|---|---|
| 1 | bỏ kiểm suất pilot | L23 |
| 2 | hạn phản hồi theo giờ sớm nhất | L20 |
| 3 | đúng mốc cuối bị coi là quá hạn | L16, L17, L18, L19, L25 |
| 4 | màn mất quyền nêu lý do | LDA-04b, LDA-33 |
| 5 | ngưng mà không trả chỗ | L25 |
| 6 | hạn làm rõ 24 giờ thay vì 12 | L20 |
| 7 | cho vượt số buổi/ngày một buổi | L23 |

- **Ảnh:** mở 15 ảnh `trinh-po-r13` (02, 03, 11, 12, 14, 15, 16, 17, 25, 26, 27, 29, 30, 31, 32) và 2 ảnh `bo-sung-d1`, xem dạng ghép, ảnh desktop có thu nhỏ. Nội dung khớp R-22 và MUC-LUC; không thấy chữ bị che hay cắt. Cả 32 ảnh chụp lại giống hệt từng điểm ảnh với bộ gốc; hai ảnh `bo-sung-d1` không được tệp kiểm chụp lại, chỉ xem bằng mắt.

## 5. Phạm vi mở rộng
- `van-hanh-ho-tro-pilot.md`, `tong-ket-goi-noi-dung`: không thấy mâu thuẫn đáng kể.
- Không thấy "đã duyệt" sai, bổ nhiệm người, giải pháp kỹ thuật cho sản phẩm, hay khẳng định chuyên môn được trình như đã xác nhận trong các tệp mở rộng. A2-001 vẫn được ghi là cách ly; chỗ lệch ở R26-09.
- Bảng 112 delta: đếm lại khớp số công bố.

## 6. D1 và mã kiểm
- F-02 `171edd9422a27e7724762678787b1d83`: khớp phiếu D1. Phạm vi phiếu chỉ là phần F-02 độc lập. Ảnh dẫn đều tồn tại.
- Mọi md5 trong `goi-ban-giao-dev.md` khớp tệp (đếm bằng tập lệnh: 14 tính năng, 12 tài liệu, 1 bản gốc).
- F-01 `c0fa9d1d609bfe2d25ed24676f9ff1ad` và `requirements.md` `83c87893b9ce8d293a0682b5e8ceea82`: **còn nguyên**.

## 7. Giới hạn
- Diff với bản trước sửa: đọc kỹ F-02 đến F-05; F-10 đến F-13 đọc bản hiện hành ở các ĐK liên quan. Chưa đọc hết diff F-06 đến F-09, F-14, `dat-lich`, ma trận, sổ vấn đề; CH-08 và CH-DRAFT-A chỉ đọc phần đầu và phần mã. Có thể còn lỗi ở đó.
- Mã kiểm nhóm LDA và P chỉ đọc một phần. Đột biến chỉ chạy ở cỡ desktop.
- 17 ảnh còn lại của bộ 32 không mở; chỉ biết là giống bản chụp lại.
- Không kiểm trình đọc màn hình, máy thật, người dùng thật, hay nguồn chuyên môn ngoài.

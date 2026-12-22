# R-11 Rà soát độc lập lần 6: F-03, F-04 (văn bản hiện tại)

**Ngày:** 2026-12-21. **Người rà:** AI (vai Product/BA/QA nghiệp vụ). **Không phải duyệt của PO.** Chỉ đọc và viết báo cáo; không sửa đặc tả, không commit, không gọi dịch vụ ngoài. "Đã sửa" nghĩa là đã sửa trong chữ, không phải đã chạy ca (mọi ĐK vẫn NOT RUN).

## 0. Tệp đã đọc
Toàn văn: `features/F-03`, `F-04`, `reviews/R-10-spec-lan-5.md`. Có chọn lọc: `F-11` (dòng 8..20, bảng mục 14), `requirements.md` (CON-09, REQ-27, REQ-36), `design/ux.md` (dòng 7, 78, 171..178). F-05 và F-07: chỉ tìm chuỗi liên quan (nhãn, thư, REQ-27/36), không đọc lại toàn văn (ngoài phạm vi vòng này). Không có bản mẫu, không chạy gì.

## 1. Hai Nặng R10

| Mã | Kết luận | Trích dẫn văn bản hiện tại |
|---|---|---|
| F-03-R10-1 | **Đã sửa** | Bảng thêm hàng "Nhãn loại nội dung | ... | "Ý kiến cộng đồng" | hệ thống gán cho mọi nội dung người dùng tạo (CON-09); khác nhãn vai "Chuyên gia" và nhãn phạm vi". Bước 7: "Mọi nội dung do người dùng tạo (chủ đề, phản hồi) hiện nhãn loại "Ý kiến cộng đồng" [Đ, tên nhãn] (CON-09) ... phản hồi của chuyên gia có thêm nhãn vai "Chuyên gia" (hai nhãn riêng)". Ví dụ T1: "mỗi nội dung có nhãn "Ý kiến cộng đồng"; R3 thêm nhãn "Chuyên gia"". ĐK 6: "nội dung người dùng tạo hiện (chủ đề hoặc phản hồi bất kỳ) thì có nhãn "Ý kiến cộng đồng" ... đổi tên hiển thị thành "Chuyên gia" không tạo nhãn". ĐK 24 vẫn cho R3 và khớp. Khớp CON-09 và `ux.md` dòng 171, 177 |
| F-04-R10-1 | **Đã sửa** (còn lệch chữ Nhẹ, xem F-04-R11-1) | "Không bao gồm": "F-04 chỉ **phát sự kiện** (có trả lời), **F-11 sở hữu bảng thư và việc gửi** (F-11 mục 14)". "Phục vụ": "REQ-27 (chỉ phát sự kiện)". ĐK 27: "thông báo trả lời chỉ khi REQ-36 bật (P1, ngoài pilot); vế "câu hỏi cộng đồng gửi chuyên gia" cũng chỉ khi chức năng đó bật, ngoài pilot". F-11 bảng: "F-04 phát sự kiện; F-11 gửi"; F-11 dòng 15: "F-11 sở hữu ... thư thông báo (... gồm thư của F-04 trả lời)". Ba chỗ nay cùng một mô hình; REQ-27 ("chỉ cho sự kiện của chức năng đang bật") khớp |

## 2. Nhẹ mở của F-03

| Mã | Trạng thái | Trích |
|---|---|---|
| F-03-R9-2 (ĐK 18) | Mở | ĐK 18 vẫn "không còn nội dung ... **ngay ở yêu cầu kế tiếp**" cho chỉ mục công cụ tìm kiếm bên ngoài và bản xem trước liên kết (bản sao ngoài CAT không bảo đảm "ngay") |
| F-03-R9-3 (ĐK 22, 23, 25) | Mở | ĐK 22 "U1 quản lý T3 riêng" (thuộc F-04/hồ sơ); ĐK 23 "xem 2 trang" không khớp bước 2 "tải thêm" và 20 + 1; ĐK 25 "Không mở tìm kiếm chưa cam kết", gộp nút thảo luận F-01; không có mã `F03-` |
| F-03-R8-2 (còn sót "tìm kiếm") | Mở | "Ranh giới": "tìm kiếm trong Cộng đồng (nếu có, xem Q5 chờ)"; "Phân loại nội dung": "tìm kiếm (gói Q5)"; "Quyết định cần PO": "Có tìm kiếm Cộng đồng trong MVP không" (bước 15 đã ghi PO trả lời không); ĐK 8 "tìm kiếm cập nhật" |
| F-03-R10-2 | Mở | Bước 15: "(điều kiện 17)" cho chỉ mục ngoài; đúng là ĐK 18 |
| F-03-R10-3 | Mở | Bảng, dòng cuối: "Dữ liệu F-03 **không lưu mới** ngoài nhật ký đọc"; ĐK 20 lưu lượt hữu ích |
| F-03-R10-4 | Mở | Đầu tệp: "bản 3 ... chưa rà soát lại độc lập"; không nêu ĐK 22..25 và lịch sử các lần rà |

## 3. Nhẹ mở của F-04

| Mã | Trạng thái | Trích |
|---|---|---|
| F-04-R9-2 | Mở | Bước 12 "giữ chữ trong trang đang mở nếu PO duyệt Q1" (PO đã chọn A ở Q1); ĐK 26 "đổi R1 hoặc thu hồi quyền" (đổi gì?); ĐK 23 không có bước/ví dụ trong "Cách hoạt động" |
| F-04-R8-1 | Mở | ĐK 6 "danh sách, số đếm, **tìm kiếm** cập nhật" (không có tìm kiếm pilot); "Quyết định cần PO": "PO chọn nhánh A hoặc B trong gói Q5" (PO đã chọn A) và "gộp vào Q2" |
| F-04-R8-2 | Mở | ĐK 8 "thành viên đủ quyền thấy bản đã xác nhận gần nhất ở phạm vi Thành viên [Đ]" so với bước 9 "mục về Thành viên CAT cho tới khi xem trước và xác nhận lại" (thành viên thấy bản cũ hay bản sửa chưa nói rõ) |
| F-04-R10-2 | Mở | "Phân loại nội dung" chỉ phủ ĐK 1..22 (ĐK 9 nằm giữa nhóm nhưng được xếp "chờ PO"; ĐK 23..27 không có nhóm; ĐK 27 là [B] ngoài pilot) |

## 4. Phát hiện mới R11 (do lần sửa hoặc lộ ra khi đối chiếu)

Tổng: **Nghiêm trọng 0; Nặng 0; Nhẹ 5.** Tất cả Mở.

| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-03-R11-1 | Nhẹ | Bước 2 (danh sách S-16) và "Ranh giới" | Bước 2 liệt kê "tiêu đề, tên tác giả, nhãn phạm vi, số phản hồi, thời điểm" nhưng không có nhãn loại nội dung, trong khi bước 7 và `ux.md` dòng 177 hiện "Ý kiến cộng đồng" cạnh chip phạm vi; "Ranh giới" F-03 sở hữu "nhãn phạm vi và nhãn vai trò", thiếu nhãn loại nội dung | Thêm nhãn loại nội dung vào bước 2 hoặc ghi rõ chỉ hiện ở S-18; thêm vào "Ranh giới" |
| F-03-R11-2 | Nhẹ | Ví dụ T1, đoạn "Ghi chú" | Dòng "**Ghi chú:**" chen giữa các gạch đầu dòng (khách, thành viên, tác giả R4), cắt ngang ví dụ | Chuyển xuống sau ví dụ |
| F-03-R11-3 | Nhẹ | Tên nhãn vai | F-03 dùng "Chuyên gia", `ux.md` dòng 171 ghi cụm chuẩn "Lời chuyên gia" (REQ-38) | Thống nhất tên hoặc ghi [Đ] cho nhãn vai |
| F-03-R11-4 | Nhẹ | "Màn hình" và "Không bao gồm" | "liên kết thư (S-26, tính năng thông báo sau)" và "thông báo thư (tính năng riêng)" không trỏ F-11 mục 14 (nay là chủ thư) | Trỏ F-11 mục 14 |
| F-04-R11-1 | Nhẹ | ĐK 27 câu cuối và "Ranh giới" | ĐK 27: "F-04 không sở hữu thư (chủ phát theo bảng F-11)" dễ đọc là F-11 phát sự kiện, trong khi bảng F-11 ghi "F-04 phát sự kiện; F-11 gửi"; "Ranh giới" F-04 chưa nêu vai phát sự kiện (chỉ có ở "Phục vụ" và "Không bao gồm"); không có bước nào mô tả khi nào F-04 phát sự kiện "câu hỏi cộng đồng gửi chuyên gia" | Sửa câu ĐK 27: "F-04 phát sự kiện, F-11 gửi thư"; thêm một dòng vào "Ranh giới" |

## 5. Verdict

| Tính năng | Verdict | Lý do |
|---|---|---|
| F-03 (bản 3 + ĐK 22..25) | **ĐƯỢC** (về đặc tả; không phải duyệt PO) | Nặng R10 đã đóng, không có Nặng mới. Nhẹ mở: R9-2, R9-3, R8-2, R10-2, R10-3, R10-4, R11-1..4 |
| F-04 (bản 3 + ĐK 23..27) | **ĐƯỢC** (về đặc tả; không phải duyệt PO) | Nặng R10 đã đóng, không có Nặng mới. Nhẹ mở: R9-2, R8-1, R8-2, R10-2, R11-1 |

Lưu ý: số ĐK F-03 (1..25) và F-04 (1..27) vẫn liên tục, không trùng. Đầu hai tệp vẫn ghi "chưa rà soát lại độc lập" và "Duyệt: chưa"; không tệp nào ghi PO đã duyệt.

## 6. Số liệu
- Nặng R10 đã đóng: 2/2.
- Nhẹ cũ còn mở: F-03 6 (R9-2, R9-3, R8-2, R10-2, R10-3, R10-4); F-04 4 (R9-2, R8-1, R8-2, R10-2).
- Phát hiện mới R11: Nghiêm trọng 0; Nặng 0; Nhẹ 5 (F-03: 4; F-04: 1).
- **Nặng mở: không có.**

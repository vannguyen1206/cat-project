# R-10 Rà soát độc lập lần 5: F-03, F-04, F-05, F-07 (văn bản hiện tại)

**Ngày:** 2026-12-21. **Người rà:** AI (vai Product/BA/QA nghiệp vụ). **Không phải duyệt của PO.** Chỉ đọc và viết báo cáo này; không sửa đặc tả, không commit, không gọi dịch vụ ngoài. "Đã sửa" nghĩa là đã sửa trong chữ của đặc tả, không phải đã chạy ca (mọi ĐK vẫn NOT RUN).

## 0. Tệp đã đọc và không kiểm gì

**Đọc trực tiếp toàn văn:** `features/F-03`, `F-04`, `F-05`, `F-07`; `reviews/R-09-spec-lan-4.md` (đủ mục 1..5); `design/tra-loi-po-vong-6-7.md`.
**Đọc có chọn lọc:** `features/F-11` (dòng 1..16, ĐK 4, ĐK 8, bảng thư mục 14 dòng 91..105); `features/F-06` (các dòng nhắc F-05, F-04, F-07, ĐK 24); `requirements.md` (REQ-04, 05, 07, 27, 28, 36, 43, 46, 48, CON-03, CON-09; dòng 47); `design/ux.md` (S-16, S-18, S-28).
**Không kiểm:** `R-08-spec-lan-3.md` (chỉ dùng các mã R-09 đã trích lại); `changes/lich-su-review/CAT_Review_06_MVP_Handover.md` (dùng bản tóm tắt trong `tra-loi-po-vong-6-7.md`); không đối chiếu `data.md`, `security.md`, `traceability.md`; không đọc toàn văn F-06 và F-11; không có bản mẫu nên không chạy gì.

## 1. Kết luận bốn Nặng của R-09

| Mã | Kết luận | Trích dẫn văn bản hiện tại |
|---|---|---|
| F-03-R9-1 (ĐK 24) | **Sửa một phần** (còn Nặng: F-03-R10-1) | ĐK 24 nay: "R3 hiện **hai nhãn riêng**: 'Chuyên gia' ... và 'Ý kiến cộng đồng' (loại nội dung theo CON-09, [Đ] tên nhãn); ... không có 'nút nguồn' riêng (khác với nút nguồn bài ở S-05 của F-01)". Phần "nút nguồn" đã làm rõ. Nhưng bảng "Thông tin hiển thị" (chỉ "Nhãn vai trò: người dùng hoặc Chuyên gia"), bước 7 ("nhãn 'Chuyên gia'", "Của bạn") và ví dụ T1 vẫn không có nhãn "Ý kiến cộng đồng"; câu trỏ "(bước 7, S-18)" trỏ tới chỗ không có quy tắc |
| F-04-R9-1 (ĐK 27) | **Sửa một phần** (Nặng về "có hay không trong pilot" đã đóng; còn Nặng: F-04-R10-1) | ĐK 27 nay [B]: "Thông báo trả lời **chỉ khi REQ-36 bật (P1, ngoài pilot)** ... Trong pilot (REQ-36 tắt) không có thư này; F-04 không sở hữu thư (chủ phát theo bảng F-11)". Nhưng bảng F-11 mục 14 ghi hàng này "Chủ phát: **F-04**" và F-11 dòng 15 ghi F-11 sở hữu "thư của F-04 trả lời"; F-04 "Không bao gồm" vẫn "thông báo thư"; "Phục vụ" vẫn thiếu REQ-27 |
| F-05-R9-1 (ĐK 22) | **Đã sửa** | ĐK 22: "chọn **một đích của bảng đích** (Hỏi AI, câu hỏi cộng đồng hoặc yêu cầu đặt lịch; cách 'hỏi chuyên gia' trong pilot là yêu cầu đặt lịch, không có đích REQ-43)". Khớp bảng đích, REQ-07 và REQ-43 (P1, không tự bật) |
| F-07-R9-1 (ĐK 19) | **Đã sửa** | ĐK 19: "**không có đường đề cử nào trong pilot** (cả tự động lẫn thủ công, REQ-48 hoãn); quản trị viên chỉ nhập bài theo quy trình F-07". Khớp "Không bao gồm" và REQ-48 |

## 2. Kết luận từng Nhẹ R9 của bốn tệp

### F-03

| Mã | Kết luận | Trích dẫn |
|---|---|---|
| F-03-R9-2 (ĐK 18, chỉ mục ngoài) | **Còn Mở** | ĐK 18 vẫn: "Chỉ mục công cụ tìm kiếm bên ngoài, bản xem trước liên kết và bộ nhớ đệm của CAT không còn nội dung ... **ngay ở yêu cầu kế tiếp**" kèm "bản sao ở bên ngoài CAT không thu hồi được"; bước 15 còn "chỉ mục công cụ tìm kiếm bên ngoài ... vẫn bắt buộc kiểm". Chỉ mục ngoài là bản sao ngoài CAT nên không thể bảo đảm "ngay" (REQ-04 (3), (4)) |
| F-03-R9-3 (ĐK 22, 23, 25) | **Còn Mở** | ĐK 22 vẫn "U1 quản lý T3 riêng" (thuộc F-04 và hồ sơ); ĐK 23 vẫn "xem 2 trang" trong khi bước 2 là "tải thêm", không nêu số cụ thể (20 + 1); ĐK 25 vẫn gộp "nút thảo luận trên bài tri thức" (F-01) và "Không mở tìm kiếm **chưa cam kết**" (PO đã trả lời không có tìm kiếm); không có mã `F03-` |
| F-03-R8-2 (còn sót từ "tìm kiếm", nhắc lại vì R-09 ghi "sửa một phần") | **Còn Mở** | "Ranh giới": "tìm kiếm trong Cộng đồng (nếu có, xem Q5 chờ)"; "Phân loại nội dung": "có tìm kiếm trong MVP hay không (Q5)"; "Quyết định cần PO": "**Có tìm kiếm Cộng đồng trong MVP không** ... Gộp với bộ câu hỏi cuối vòng" (PO đã trả lời ở bước 15) |

### F-04

| Mã | Kết luận | Trích dẫn |
|---|---|---|
| F-04-R9-2 (ĐK 23, 26, bước 12) | **Còn Mở** | ĐK 23 vẫn không có bước trong "Cách hoạt động" hay ví dụ; ĐK 26 vẫn "đổi R1 hoặc thu hồi quyền" (đổi gì?) và quy tắc "trích nguồn Thành viên không vào bài Internet" chỉ nằm ở ĐK này và bảng F-05; bước 12 vẫn "giữ chữ trong trang đang mở **nếu PO duyệt Q1**" (PO đã chọn A ở Q1) |
| F-04-R8-1 (nhắc lại, R-09 ghi "sửa một phần") | **Còn Mở** | ĐK 6 vẫn "danh sách, số đếm, **tìm kiếm** cập nhật"; "Quyết định cần PO" vẫn "PO chọn nhánh A hoặc B trong gói Q5" (PO đã chọn A) và "gộp vào Q2" |
| F-04-R8-2 (ĐK 8, bước 9) | **Còn Mở** | ĐK 8 vẫn "thành viên đủ quyền thấy bản đã xác nhận gần nhất ở phạm vi Thành viên [Đ]"; bước 9 vẫn "mục về Thành viên CAT cho tới khi xem trước và xác nhận lại [Đ: ẩn khỏi Internet ...]" (không rõ thành viên thấy bản cũ hay bản sửa) |

### F-05

| Mã | Kết luận | Trích dẫn |
|---|---|---|
| F-05-R9-2 (mô hình [Đ] phần C, "Quyết định cần PO", F-11 ĐK 4(a)) | **Còn Mở** | "Quyết định cần PO" vẫn "Chưa có câu hỏi mới ngoài bộ hiện có" trong khi hàng bảng ghi "chờ PO nếu muốn chặt hơn"; F-11 ĐK 4(a) vẫn "**chỉ ghi chú có quyền trích**, bản hiện hành" (lệch REQ-07, F-05 bước 6 và ĐK 7: thiếu quyền trích vẫn gửi lời tự viết) |
| F-05-R9-3 (ĐK 22, 23; B2-05-06, 07) | **Còn Mở** | ĐK 22 vẫn "tìm được đúng bản" (không định nghĩa); ĐK 23 vẫn "chưa có quyền công khai" (F-05 không có khái niệm này); ĐK 3 không nêu "ghi chú khác dùng chung nguồn không bị xóa theo"; chưa có vế lời chuyên gia (REQ-38) |
| F-05-R8-2 (nhắc lại) | **Còn Mở** | "Phục vụ": "Nhận từ F-03 và F-01 nút 'Lưu thành ghi chú'" nhưng cuối ĐK: "nguồn 'bài Khám phá' **không** là nguồn ghi chú trong pilot (F-01)"; "Quyết định cần PO": "Giới hạn số ghi chú và độ dài đề xuất, gộp vào Q2" nhưng ĐK 15 ghi "Chưa đặt trần số ghi chú" |

### F-07

| Mã | Kết luận | Trích dẫn |
|---|---|---|
| F-07-R9-2 (ĐK 16, 20, 22) | **Còn Mở** | ĐK 16 vẫn "Chỉ bản phù hợp được dùng; bản thay thế và thu hồi phân biệt" (không nêu kết quả cụ thể: v1 còn công bố khi v2 nháp); ĐK 20 vẫn "Chỉ vai trò và chức năng đã bật được phép"; ĐK 22 vẫn "quy tắc tự duyệt chờ PO" trong khi ĐK 3 và "Quyết định cần PO" đã ghi hướng của PO Q5.5, và ĐK 22 không nêu kết quả "bài Có thiếu bằng chứng giữ ở nháp" (ĐK 3) |

## 3. Phát hiện mới (mã `<F-xx>-R10-n`)

Tổng phát hiện mới: **Nghiêm trọng 0; Nặng 2; Nhẹ 7.** Tất cả Mở.

### Nặng

| Mã | Vị trí | Trích | Vấn đề | Đề xuất (một câu) |
|---|---|---|---|---|
| **F-03-R10-1** | F-03 bảng "Thông tin hiển thị", bước 7, ví dụ T1 so với ĐK 24 và CON-09 | CON-09: "Nội dung do người dùng tạo (cộng đồng) luôn được gắn nhãn là ý kiến cộng đồng". F-03 chỉ có nhãn "Chuyên gia" ở thân; "Ý kiến cộng đồng" chỉ ở ĐK 24, và ĐK 24 chỉ nêu phản hồi R3 của chuyên gia | CON-09 là ràng buộc P0 áp cho **mọi** nội dung do người dùng tạo; dev đọc thân F-03 sẽ không làm nhãn này, dev đọc ĐK 24 chỉ làm cho R3. Phản hồi thường, câu hỏi của chủ đề chưa có oracle nào; ĐK 3 (ví dụ T1) không kiểm nhãn | Thêm vào bảng, bước 7 và ví dụ T1: mọi chủ đề và phản hồi do người dùng viết hiện nhãn "Ý kiến cộng đồng" [Đ tên nhãn], phản hồi chuyên gia hiện thêm nhãn "Chuyên gia", và mở rộng ĐK 24 sang một phản hồi thường |
| **F-04-R10-1** | F-04 ĐK 27, "Không bao gồm", "Phục vụ" so với F-11 dòng 15 và bảng mục 14 | F-04 ĐK 27: "F-04 không sở hữu thư (chủ phát theo bảng F-11)"; F-11 bảng: "Câu trả lời hoặc phản hồi hỏi lại; câu hỏi cộng đồng gửi chuyên gia ... | **F-04**"; F-11 dòng 15: "F-11 sở hữu ... thư thông báo (... gồm thư của F-04 trả lời)"; F-04: "Không bao gồm ... thông báo thư" | Vòng tròn trách nhiệm: ba chỗ chỉ ba chủ khác nhau (F-04 / F-11 / không ai), nên không ai là người phát sự kiện. Hàng bảng còn có vế "câu hỏi cộng đồng gửi chuyên gia" (REQ-27 P0 "khi bật") mà F-04 và ĐK 27 không nhắc; ĐK 27 chỉ phủ vế REQ-36. "Phục vụ" của F-04 vẫn thiếu REQ-27 dù ĐK 27 dẫn REQ-27 | Chọn một cách: F-04 **phát sự kiện** và F-11 **gửi thư**; ghi vậy ở F-04 "Ranh giới" và "Không bao gồm", thêm REQ-27 vào "Phục vụ", sửa cột "Chủ phát" của F-11 cho khớp, và nêu rõ vế "câu hỏi cộng đồng gửi chuyên gia" có trong pilot hay [B] |

### Nhẹ

| Mã | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|
| F-03-R10-2 | F-03 bước 15 | Tham chiếu sai: "chỉ mục công cụ tìm kiếm bên ngoài ... vẫn bắt buộc kiểm (điều kiện 17)". ĐK 17 là ba tổ hợp phạm vi hiệu lực; chỉ mục ngoài là ĐK 18 | Đổi thành "điều kiện 18" |
| F-03-R10-3 | F-03 "Thông tin hiển thị" (dòng cuối) so với ĐK 20 | Bảng: "Dữ liệu F-03 **không lưu mới** ngoài nhật ký đọc"; ĐK 20: "Đây là dữ liệu mới F-03 lưu (một dòng: người, phản hồi, giá trị, thời điểm)" | Sửa dòng cuối bảng thành "ngoài lượt hữu ích (ĐK 20) và nhật ký đọc" |
| F-03-R10-4 | F-03 đầu tệp | "Bản 3 ... chưa rà soát lại độc lập" không nêu ĐK 22..25 (Bộ 02) và các lần rà R-04, R-08, R-09 (cùng loại #49 của F-02) | Nêu rõ bản đang duyệt gồm ĐK nào, ghi lịch sử rà |
| F-04-R10-2 | F-04 "Phân loại nội dung" | Chỉ phân loại ĐK 1..22; ĐK 9, 23..27 không có nhóm (bắt buộc, chờ PO, Dev chọn); ĐK 27 [B] ngoài pilot nên không nên nằm trong "bắt buộc nghiệp vụ" | Thêm phân loại cho ĐK 23..27 |
| F-05-R10-1 | F-05 ĐK 5 so với ví dụ Ca 2 | ĐK 5: "Khi nguồn **thu hẹp** hoặc ẩn thì phần trích ngừng hiển thị ngay"; ví dụ Ca 2: thu hẹp R1 xuống Thành viên thì Minh (vẫn là thành viên) **vẫn thấy** phần trích | Sửa ĐK 5: "thu hẹp tới mức người lưu không còn đủ quyền" |
| F-07-R10-1 | F-07 ĐK 5 | (a) Tham chiếu sai: "theo **F-03 ĐK 11**"; quy tắc không ân hạn nằm ở F-03 **bước** 11, còn ĐK 11 của F-03 là tên hiển thị `<script>`. (b) "pilot không dùng bộ nhớ đệm nội dung khách" là quy tắc tự đặt, không có [Đ], trong khi F-03 ghi "Dev chọn cách đệm" | Đổi thành "F-03 bước 11"; gắn [Đ] hoặc bỏ vế đệm |
| F-07-R10-2 | F-07 đầu tệp, "Quyết định cần PO" | Đầu tệp: "bản 4 ... sửa theo R-06; chưa rà soát lại" nhưng nội dung đã áp PO Q5.5 và thêm ĐK 15..22 (Bộ 02); `tra-loi-po-vong-6-7.md` ghi áp dụng ở "F-07 bản 3" (lệch số bản) | Nâng số bản, ghi lịch sử, đồng bộ bảng ở `tra-loi-po-vong-6-7.md` |

## 4. Kiểm số thứ tự ĐK, tham chiếu, [Đ], ghi PO duyệt

- **Số ĐK:** F-03 1..25 liên tục (17..21 trong "Bổ sung R-04", 22..25 Bộ 02); F-04 1..27 liên tục; F-05 1..23 liên tục; F-07 1..22 liên tục. Không trùng số. Số bước 1..20 của F-03 trùng dải số với ĐK nhưng có tiền tố "bước"/"điều kiện" ở hầu hết chỗ; chỗ lệch: F-03-R10-2, F-07-R10-1.
- **Tham chiếu sai đã tìm thấy:** F-03 bước 15 (ĐK 17 thay vì 18), F-07 ĐK 5 (F-03 ĐK 11 thay vì bước 11). Các tham chiếu khác của bốn tệp tới F-11 ĐK 4 (F-05), bảng mục 14 (F-04), F-03 ĐK 11 (F-07), S-18, S-28 đã đối chiếu.
- **Quy tắc tự đặt không [Đ]:** chỉ F-07 ĐK 5 vế đệm (F-07-R10-1). Các quy tắc khác (thứ tự cũ trước, tên nhãn, mô hình phần C, tiêu chí "cần xác nhận chuyên môn", người nhập bị chặn tự duyệt) đã gắn [Đ] hoặc nêu rõ là đề xuất.
- **Ghi PO đã duyệt:** không tệp nào ghi PO đã duyệt. Các chỗ trích trả lời PO (Q5.1, Q5.2, Q5.3, Q5.5, "bỏ trần 200") đều ghi "chỉ dẫn sửa bản nháp", "chưa duyệt".
- **Khớp F-06/F-11:** F-06 gọi đích AI theo bảng F-05 và quyền nhóm "Ghi chú" (khớp); F-05 ĐK 22 khớp F-11 (đặt lịch). Lệch còn lại: F-11 ĐK 4(a) (F-05-R9-2) và hàng thư F-04 (F-04-R10-1).

## 5. Verdict

| Tính năng | Verdict | Lý do |
|---|---|---|
| F-03 (bản 3 + ĐK 22–25) | **CẦN SỬA** | Còn Nặng F-03-R10-1 (nhãn "Ý kiến cộng đồng", CON-09, chỉ có ở ĐK 24 và chỉ cho R3). Nhẹ còn mở: R9-2, R9-3, R8-2, R10-2, R10-3, R10-4 |
| F-04 (bản 3 + ĐK 23–27) | **CẦN SỬA** | Còn Nặng F-04-R10-1 (chủ phát thư trả lời: F-04, F-11 và F-04 "Không bao gồm" mâu thuẫn). Nhẹ còn mở: R9-2, R8-1, R8-2, R10-2 |
| F-05 (bản 3 + ĐK 22–23) | **ĐƯỢC** (về đặc tả; không phải duyệt PO) | F-05-R9-1 đã sửa; không còn Nặng. Nhẹ còn mở: R9-2, R9-3, R8-2, R10-1 |
| F-07 (bản 4 + ĐK 15–22) | **ĐƯỢC** (về đặc tả; không phải duyệt PO) | F-07-R9-1 đã sửa; không còn Nặng. Nhẹ còn mở: R9-2, R10-1, R10-2 |

## 6. Số liệu

- **Nặng R9 đã đóng hẳn:** F-05-R9-1, F-07-R9-1. **Sửa một phần, còn Nặng ở dạng mới:** F-03-R9-1 (thành F-03-R10-1), F-04-R9-1 (thành F-04-R10-1).
- **Nhẹ R9 và Nhẹ cũ:** Đã sửa 0; Sửa một phần 0; Còn Mở 9 mã (F-03-R9-2, R9-3, R8-2; F-04-R9-2, R8-1, R8-2; F-05-R9-2, R9-3, R8-2) cộng F-07-R9-2 = **10 mã Còn Mở**.
- **Phát hiện mới R10:** Nghiêm trọng 0; **Nặng 2**; Nhẹ 7 (F-03: 3, F-04: 1, F-05: 1, F-07: 2).
- **Nặng Mở sau R-10:**
  1. F-03-R10-1: thêm nhãn "Ý kiến cộng đồng" (CON-09) vào bảng, bước 7, ví dụ T1 cho mọi nội dung người dùng tạo, và mở rộng ĐK 24 sang phản hồi thường.
  2. F-04-R10-1: chốt "F-04 phát sự kiện, F-11 gửi thư", sửa "Không bao gồm", "Phục vụ" (thêm REQ-27) và cột "Chủ phát" của F-11, nêu vế "câu hỏi cộng đồng gửi chuyên gia" là pilot hay [B].

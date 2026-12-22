# R-07 Rà soát độc lập lần 2: đặc tả F-06..F-14 sau khi tác giả sửa theo R-06

**Người rà:** AI (mô hình ngôn ngữ), vai Product/BA/QA nghiệp vụ; không phải người, không phải PO duyệt, không phải xác nhận chuyên môn. **Ngày:** 2026-12-21. Chỉ đọc và viết báo cáo; không sửa đặc tả, không commit, không gọi dịch vụ ngoài. Báo cáo không đặt trạng thái "PO chấp nhận" cho bất kỳ đặc tả hay phát hiện nào.

Quy ước: **Đã sửa** = vấn đề hết, văn bản hiện tại nhất quán; **Sửa một phần** = có bổ sung nhưng còn câu cũ, mâu thuẫn hoặc thiếu phần cốt lõi; **Còn Mở** = văn bản không đổi hoặc lời tác giả không khớp văn bản. Verdict CẦN SỬA khi còn Nghiêm trọng hoặc Nặng Mở. "ĐƯỢC" chỉ có nghĩa đủ để chuyển bước rà tiếp, không phải duyệt.

## 0. Đã đọc, không kiểm

**Đã đọc toàn văn (bản hiện tại):** `features/F-06`, `F-07` (bản 4), `F-08`, `F-09`, `F-10`, `F-11`, `F-12`, `F-13`, `F-14` (bản 3, gồm mục bổ sung cuối); `reviews/R-06-spec-F-07.md`, `reviews/R-06-spec-F-06-F-14.md` (toàn bộ); `design/tra-loi-po-vong-6-7.md`; `changes/CH-03-ngu-canh-hoi-tiep-ai.md`; `changes/lich-su-review/CAT_Review_06_MVP_Handover.md` (Q4, Q5 và đoạn "Ngữ cảnh AI", mục 2).
**Đọc có chọn lọc:** `requirements.md` (REQ-04, 07, 09, 12, 13, 14, 16, 17, 18, 24, 26, 27, 29, 31, 38, 39, 42, 44, 45, 47, 48, 50; CON-04, 09, 11, 12, 14, 15, 17; Phụ lục A toàn bộ; Phụ lục B T-01..T-23, VIS-01..04); `design/data.md` (dòng `kb_item`, vòng đời kho, bộ nhớ đệm, bảng quyền); `design/ux.md` (S-05, S-07, S-28, S-30, S-41, S-46, S-09b, S-10b); `design/quyet-dinh-can-po-vong-5.md` (chỉ có/không có dòng F-09..F-14); `design/ma-tran-phu-mvp.md` (tra dòng F-xx); `features/F-03` ĐK 11 (grep); `features/F-01`, `F-04` (grep); `test-data/CAT_Test_Pack_02/metrics-14.csv` (toàn bộ, 14 dòng).
**Không kiểm:** không chạy bản mẫu hay bộ kiểm thử, không tính lại md5 hai tệp bằng chứng F-08 (ĐK 5), không đọc `F-02`, `F-05` (nên không kiểm hành vi F-02 mà F-12 mục 8 viện: thư xác nhận/đặt lại cho tài khoản bị khóa), không đọc `security.md`, `delivery.md`, `ai-and-calc.md`, `traceability.md`; không đối chiếu từng giá trị ví dụ của bảng 14 chỉ số F-14 với tệp CSV (chỉ đối chiếu danh sách chỉ số và công thức với Phụ lục A); không đánh giá đúng sai chuyên môn chiêm tinh, thần số học; không đọc `features/baseline/`. Không kiểm lại các mã R-05 đã "Đã sửa" ở R-06.

## 1. Verdict

| Tính năng | Verdict | Lý do chính |
|---|---|---|
| F-06 | **ĐƯỢC** | Không còn Nặng. Còn Nhẹ: F06-N2, N3 chưa đụng tới; F-06-R6-3 một phần; 3 Nhẹ mới. CH-03 vẫn chờ PO |
| F-07 | **CẦN SỬA** | 5 Nặng cũ đã hết, nhưng chính lần sửa sinh 2 Nặng mới: F-07-R7-1 (ví dụ kb-003 "đã duyệt" nhưng "ở nháp"), F-07-R7-2 (tiêu chí tạm làm mọi bài chiêm tinh/thần số học thành "cần xác nhận", kb-004 mâu thuẫn) |
| F-08 | **ĐƯỢC** | F-08-R6-1 đã có bảng trường; còn Nhẹ: F08-N3, N4 (lời tác giả "sửa tại chỗ" không khớp văn bản) |
| F-09 | **ĐƯỢC** | F09-N3, N4 đã sửa; còn Nhẹ (F09-N5, N7, F-09-R6-2) |
| F-10 | **ĐƯỢC** | F10-N1 đã sửa (ĐK 9 trỏ mục 10); còn Nhẹ (S-30 tự mâu thuẫn) |
| F-11 | **CẦN SỬA** | F11-N4 vẫn Nặng (ví dụ và bước 1 gộp hai khối chia sẻ); mã T và bảng thư đã sửa |
| F-12 | **ĐƯỢC** | F12-N2, F-12-R6-1 đã sửa, chuyển thành "chờ PO" đúng chỗ; còn Nhẹ |
| F-13 | **CẦN SỬA** | F13-N4 vẫn Nặng: phía chuyên gia "lịch còn lại" không có kết quả, ĐK 5 vẫn chỉ phía người dùng |
| F-14 | **ĐƯỢC** | F-14-R6-1 và bảng 14 chỉ số đã vào; còn Nhẹ (quy tắc cấp thêm không [Đ], câu cũ song song) |

## 2. Trạng thái các mã đã mở ở lần 1

### 2.1 F-07 (báo cáo R-06-spec-F-07, và R-05 F07-N2, N3)

| Mã | Mức cũ | Kết luận | Bằng chứng từ văn bản hiện tại |
|---|---|---|---|
| F07-N2 (R-05) | Nhẹ | **Đã sửa** | Mục "Bổ sung R-06": "ngưỡng [3] lần gặp là quy ước của người nhập ... hệ thống không chặn theo ngưỡng"; "danh sách đóng bộ môn: chiêm tinh, thần số học, chung [Đ]"; ĐK 7 chỉ nêu cái máy kiểm được |
| F07-N3 (R-05) | Nhẹ | **Đã sửa** | ĐK 5: "ở yêu cầu kế tiếp, không có thời gian ân hạn cho truy cập mới, theo F-03 ĐK 11; pilot không dùng bộ nhớ đệm nội dung khách; [30 giây] chỉ áp màn đã mở". Khớp F-03 ĐK 11 và `data.md` "pilot không cache nội dung khách" |
| F07-R6-1 | Nặng | **Đã sửa** | Ranh giới: "Người duyệt khác người nhập; ngoại lệ pilot một quản trị viên: người nhập được tự duyệt biên tập ... Khi có từ hai quản trị viên, người nhập bị chặn tự duyệt [Đ] (ca F07-3d)" |
| F07-R6-2 | Nặng | **Đã sửa** | ĐK 3: trường "cần xác nhận chuyên môn" Có/Không [Đ], tiêu chí tạm [Đ], bằng chứng "(tên người rà, ngày, ghi chú)", "Bài 'Có' mà chưa có bằng chứng thì giữ ở nháp", đổi Không sang Có sau duyệt thì về nháp. Phát sinh mâu thuẫn mới: F-07-R7-2, R7-3 |
| F07-R6-3 | Nặng | **Đã sửa** | Ví dụ kb-003 có nhãn "Pythagoras (thử)"; mục cuối: "Danh sách nhãn phương pháp hợp lệ [Đ]: Cung nguyên, Nhà bằng nhau, Pythagoras (thử), chung" |
| F07-R6-4 | Nặng | **Đã sửa** | Xem F07-N3 ở trên; mục "Quyết định cần PO": "[30 giây] ... không tạo quyền xem tiếp dữ liệu đã thu hồi cho truy cập mới". Còn câu cũ ở "Phân loại" (F-07-R7-5) |
| F07-R6-5 | Nặng | **Sửa một phần** | Bảng "Trạng thái, phiên bản": lý do đóng "đã thay, thu hồi", "bản thu hồi không tra được theo (mã, phiên bản) ở bất kỳ nơi nào"; có lưu ý "data.md ghi bốn trạng thái ... cần Dev xác nhận". Quy tắc đã có nhưng chỉ nằm ở cột "Quy tắc", ĐK 5 (F07-5a..5e) không liệt "tra theo (mã, phiên bản)" nên chưa kiểm được. Phần Nặng đã hết, còn Nhẹ |
| F07-R6-6 | Nhẹ | **Sửa một phần** | Chỉ ở "Quyết định cần PO": "S-05 hiện nhãn 'duyệt biên tập' ... không hiện tên quản trị viên [Đ]"; ĐK 3 vẫn "hiển thị đúng vai trò", không có ca kiểm ở S-05 |
| F07-R6-7 | Nhẹ | **Sửa một phần** | [24 giờ] đã gỡ khỏi "Phân loại"; ghi "bỏ phương án chờ 24 giờ của bản 2", nhưng không hỏi PO rõ "tự duyệt có chờ 24 giờ không" (Q5 gốc có "chờ 24 giờ"). "Câu hỏi mới cho PO: không có; còn chờ PO: ..." tự mâu thuẫn |
| F07-R6-8 | Nhẹ | **Đã sửa** | "ngưỡng [3] ... quy ước của người nhập (nguồn từ ghi chép thủ công, không từ lịch sử AI/Tâm sự ... CON-11)" |
| F07-R6-9 | Nhẹ | **Sửa một phần** | ĐK 7: "email, số điện thoại, URL (kể cả URL phiên) bị từ chối; tên người không do máy phát hiện" (đã sửa). ĐK 11 vẫn chỉ "URL phiên"; đoạn Khoảng trống vẫn "không URL" |
| F07-R6-10 | Nhẹ | **Sửa một phần** | ĐK 3 có "(F07-3a..3e)", "Hủy duyệt = đưa bản đã công bố về nháp" (đã sửa). ĐK nhập bài (tiêu đề trống, chữ HTML) vẫn chỉ có trong dữ liệu kiểm thử; ĐK 7 mới nói về khoảng trống |
| F07-R6-11 | Nhẹ | **Đã sửa** | "Bổ sung R-06": "căn cứ thêm T-13b, REQ-18 và REQ-23; CON-15 chỉ liên quan xem lại lịch sử. 'Bài chuyên gia gửi để duyệt' (REQ-16) ngoài phạm vi pilot" |
| F07-R6-12 | Nhẹ | **Còn Mở** | Vẫn "Bổ sung sau rà soát R-04" ở giữa, thêm "Bổ sung R-06" ở cuối sau "Danh sách kiểm"; ĐK 10..14 tách khỏi ĐK 1..9 |

### 2.2 R-05 còn mở ở F-06..F-14 (23 mã)

| Mã | Mức | Kết luận | Bằng chứng từ văn bản hiện tại |
|---|---|---|---|
| F06-N2 | Nhẹ | **Còn Mở** | "Xem trước: hiện ở lần gửi đầu của phiên và mỗi khi gói gửi thay đổi ... lượt hỏi tiếp không đổi gói thì hiện dòng tóm tắt": không [Đ]; "Phân loại" không có quy tắc này |
| F06-N3 | Nhẹ | **Còn Mở** | "Phục vụ" nguyên văn cũ: "REQ-08, 19, 20, 24, 35, 37 (phần phiên AI), 39, 46, REQ-45 ...; kiểm tra T-20, ST-08"; vẫn thiếu REQ-38 (ĐK 22), REQ-07, T-12/T-14/T-16..T-19 (ĐK 14..17) |
| F08-N3 | Nhẹ | **Sửa một phần** | Mục 22 dùng S-09b, S-10b. Dòng "Màn hình" cũ vẫn: "S-09 ..., S-10 ..., S-11 (lịch sử phiên bản dữ liệu); chọn phương pháp và hệ nhà nằm ở S-09/S-10 [Đ, đề xuất bổ sung ux.md]" trong khi mục 22 giao S-11 cho F-09; ux.md đã có S-09b, S-10b |
| F08-N4 | Nhẹ | **Còn Mở** | ĐK 5 [S] vẫn: "**[P] đã có ở vòng 4:** ... (PASS mức bản mẫu cho LS-01, 02, 03, 05, 06, 07, 11, 12)". Mục "Sửa tại chỗ" cuối tệp viết "ĐK 5: dòng [P] riêng ... ĐK [S] chưa có PASS nào" nhưng ĐK 5 không đổi; md5 vẫn "cần ghi khi trình" (mục 26) |
| F08-N5 | Nhẹ | **Đã sửa** | Mục 23 [Đ] + dòng "23 [S] F08-23a ... mở rộng Q5.7 sang lập lá số, [Đ]"; thời hạn lưu [Đ] |
| F09-N3 | Nặng | **Đã sửa** | Ví dụ viết lại: "Ca 1 (đã cho phép đối chiếu giữa lĩnh vực): thấy hai bản đặt cạnh nhau ... Ca 2 (chưa cho phép): chỉ thấy lời mời bật quyền, không thấy bản đối chiếu"; mục 13 "nhận định" = từng dòng chỉ số, "cùng bộ môn không cần quyền [Đ, đồng bộ với bảng và ĐK 4]" |
| F09-N4 | Nặng | **Đã sửa** | Mục 14 và ĐK 18 [S] "mở lại bản đã dùng cho thấy đúng đầu vào và kết quả ... cảnh báo liệt kê bài, ghi chú, phiên đang dùng bản đó (F09-18a..18c). Phục vụ thêm: REQ-41 ... Màn hình thêm: S-11" |
| F09-N5 | Nhẹ | **Sửa một phần** | Mục 15 đúng ("ngừng hiển thị và ngừng dùng ngay; hoàn tất xóa theo F-13") nhưng ĐK 6 gốc vẫn "biến mất khỏi hồ sơ và khỏi mọi nơi" |
| F09-N7 | Nhẹ | **Sửa một phần** | Mục 17 "bỏ 'VIS-07 (phần hồ sơ)'" nhưng "Phục vụ" vẫn ghi "kiểm tra VIS-07 (phần hồ sơ)" |
| F10-N1 | Nặng | **Đã sửa** | ĐK 9: "Nhãn 'Chuyên gia' khi tạm ngưng theo mục 10 bên dưới (phản hồi cũ giữ nhãn ... F-03 và F-12 trỏ về đây)"; câu "nhãn mất" đã gỡ |
| F11-N1 | Nặng | **Đã sửa** | ĐK 13 "[S] Vắng mặt tối thiểu REQ-13 (P0): mục 10 (F11-13a..13d)"; mục 10 có số ví dụ đúng (20 phút → 10, 60 → 15). Còn Nhẹ: F-11-R7-1 |
| F11-N2 | Nặng | **Đã sửa** | Mục 11: T-01 (giao nhau cùng chuyên gia), T-02 (cùng người dùng), T-03 (liền kề), T-04 (đổi gói), T-05 (hủy), T-06 (buổi kết thúc 15h ngày 10 ... hạn giao 15h ngày 11, hạn phản đối 17h ngày 17), T-07; "'Đổi lịch = hủy và đặt lại' là quy tắc REQ-27, không phải ca T-04". Khớp Phụ lục B và REQ-14 |
| F11-N4 | Nặng | **Sửa một phần** | Mục 13 tách (a) ghi chú đính kèm (b) chia sẻ dữ liệu hồ sơ, viết "Ví dụ phải có hai thao tác riêng", nhưng Ví dụ và bước 1 giữ nguyên: "chọn chia sẻ ghi chú G1 và kết quả cr-000101 **cho buổi này**" (gộp hai khối); không ĐK nào cho đích "yêu cầu đặt lịch" nhận ghi chú. Còn Nặng |
| F11-N5 | Nặng | **Đã sửa** | Mục 14 có bảng thật 11 dòng khớp REQ-27 (yêu cầu đặt lịch, hủy, hủy/từ chối, xác nhận, đổi lịch = hai thông báo, bàn giao, quá hạn, tạm ngưng, được mời, trả lời, ẩn/xóa); "Không có thư 'phản đối' hay 'nhắc lịch'"; bước 8 viết lại theo bảng; "Quyết định cần PO": "Chờ PO: có thêm thư 'phản đối' hay không" |
| F11-N8 | Nhẹ | **Sửa một phần** | Bước 6 đã bỏ ngoặc "48 giờ" (mục 17). "Phân loại nội dung" vẫn "đề xuất chờ PO = 48 giờ của T-08 nếu chưa ghi" |
| F11-N9 | Nhẹ | **Đã sửa** | "Phục vụ": "Ngoài pilot: REQ-43, REQ-44 (P1)"; "Màn hình" có S-30; mục 17 giao S-30 cho F-11. REQ-38 vẫn "(chờ viết)" (xem F-11-R6-4) |
| F12-N2 | Nặng | **Đã sửa** | Mục 8: "Khóa tài khoản: REQ-27 không có thư này; không tự thêm loại thư, chờ PO quyết"; luồng sau xác minh gắn "[Đ, luồng mới]"; "ĐK: khách và người đã xác minh thấy khác nhau (F12-8a, 8b), không tiết lộ trạng thái cho người chưa xác minh"; "Quyết định cần PO": "Chờ PO: thư/luồng báo lý do khi khóa tài khoản" |
| F13-N3 | Nặng | **Sửa một phần** | Ví dụ viết lại đúng: "Lan xóa lá số cr-000101: ... bài đăng công khai A của Lan vẫn còn ... (Việc xóa bài A là thao tác khác ...)". Nặng đã hết. Còn Nhẹ: "ma trận" chỉ là đoạn văn (mục 9), ĐK 1..8 không có ghi chú, Tâm sự; bước 4 cũ |
| F13-N4 | Nặng | **Sửa một phần** | Mục 13 đã nêu người dùng (hủy lịch qua F-11, báo chuyên gia, "chờ PO thêm, không tự thêm loại thư"). Phía chuyên gia: "lịch còn lại, bàn giao còn nợ (xử lý như 'Kết thúc không bàn giao' cần lý do)": "lịch còn lại" không có kết quả (hủy? "Cần xử lý"? báo ai?). ĐK 5 vẫn "lịch chưa diễn ra hủy và báo chuyên gia" (phía người dùng); bước 4 cũ "hồ sơ chuyên gia xử lý riêng". Còn Nặng |
| F13-N5 | Nhẹ | **Sửa một phần** | Mục 9 "bỏ ngoặc" và dùng S-28; Ví dụ đã dùng "S-28". Bảng "Trạng thái xóa" vẫn "hoàn tất tối đa [30 ngày]" |
| F14-N2 | Nặng | **Sửa một phần** | Mục 16 có bảng 14 chỉ số (chỉ số, sự kiện nguồn, chủ sự kiện, tử số/mẫu số/cửa sổ, ví dụ), khớp 14 hàng Phụ lục A. Nặng đã hết. Còn: mục 12 vẫn "chưa kiểm từng hàng ... sẽ chép vào đặc tả khi chốt" (mâu thuẫn mục 16); ĐK 5 vẫn chung; hàng 4 Activation bỏ "kết quả một phần ghi riêng" (Phụ lục A, CSV M2-03) |
| F14-N4 | Nhẹ | **Đã sửa** | Mục 13: đổi hạn mức mặc định từ ngày kế; cấp thêm ngay trong ngày; "hai quản trị cấp cùng lúc: cộng một lần"; "mức cấp thêm tối đa: chờ PO [Đ]"; "Dừng khẩn cấp ... chờ PO, chưa xây" |
| F14-N5 | Nhẹ | **Sửa một phần** | Mục 14: "ĐK 9 viện CON-10 và T-22" nhưng ĐK 9 chỉ "(CON-10)", "Phục vụ" liệt T-16..T-19, T-21, không T-22 |

### 2.3 Mã mới của R-06 cho F-06..F-14 (27 mã)

| Mã | Mức | Kết luận | Bằng chứng từ văn bản hiện tại |
|---|---|---|---|
| F-06-R6-1 | Nhẹ | **Đã sửa** | Bước 5: "giữ ngữ cảnh theo CH-03 (chờ PO; nếu PO giữ REQ-39 nguyên văn thì áp nhánh B của CH-03)"; ĐK 12 nhãn "[B] cho tới khi PO chọn A/B/C". Còn thiếu mô tả nhánh B (F-06-R7-3) |
| F-06-R6-2 | Nhẹ | **Đã sửa** | "Chờ PO: CH-03 (A/B/C ngữ cảnh hỏi tiếp); Q5.4 ... Đều là đề xuất, chưa duyệt" |
| F-06-R6-3 | Nhẹ | **Sửa một phần** | ĐK 24 (cuối tệp): "Phiên AI vào từ Tâm sự dùng chung S-14/S-15 và S-07 ... lượt và ngân sách ... REQ-24 ... REQ-37 ... REQ-18 ... không tự đăng, không tự đổi người nhận (Q5.4)". Dòng "Màn hình" không có S-07; ĐK 24 đặt sau "Danh sách kiểm" |
| F-08-R6-1 | Nặng | **Đã sửa** | "Bảng trường được chia sẻ": trường, khách xem?, ảnh/nhãn/xem trước/API; "F-03 và F-04 dùng bảng này, không tự lọc. Ca: F08-19a (HTML khách), 19b (API khách), 19c (ảnh/SVG/nhãn), LS-11, VIS-05. [S]" |
| F-08-R6-2 | Nhẹ | **Còn Mở** | Hai câu cũ còn nguyên (xem F08-N3, F08-N4) |
| F-08-R6-3 | Nhẹ | **Đã sửa** | "Mức và mã cho mục 22–28: 22 [S] F08-22a; 23 [S] F08-23a ...; 24 [S] F08-24a; 26 [P]/[S] F08-26a; 27 [B]; 28 [B]". Mục 25 không gắn mức (không phải ĐK) |
| F-09-R6-1 | Nhẹ | **Đã sửa** | Bảng "Kết quả đặt cạnh nhau" và mục 13 cùng: cùng bộ môn không cần quyền [Đ]; ĐK 4 "khác bộ môn"; "Quyết định cần PO" hỏi PO một câu |
| F-09-R6-2 | Nhẹ | **Sửa một phần** | Mục 13: "câu nháp riêng [Đ, dữ liệu mới: đưa vào ma trận xóa F-13 và phạm vi Q1]". F-13 mục 9 chỉ liệt "F-09 (nhật ký, Tâm sự)", không nêu "điều muốn hỏi tiếp" |
| F-09-R6-3 | Nhẹ | **Đã sửa** | Mục 11 "(F-06 đã khớp.)"; mục 16 hết câu mâu thuẫn; mục 19 "hỏi tiếp từ Tâm sự theo CH-03 (chờ PO)" |
| F-10-R6-1 | Nhẹ | **Đã sửa** | Mục 12: "nếu phát hiện mẫu [Đ] (email; chuỗi 9–11 chữ số; http/https)"; "Phân loại": "khóa email, mẫu chặn chữ tự do" là đề xuất chờ PO |
| F-10-R6-2 | Nhẹ | **Sửa một phần** | "Phân loại" đã có [15 phút], giá > 0, tên gói ≤ 100, khóa email. Ví dụ vẫn "thấy 'Không tìm thấy'"; S-30 xem F-10-R7-1 |
| F-11-R6-1 | Nặng | **Đã sửa** | Xem F11-N2 |
| F-11-R6-2 | Nặng | **Đã sửa** | Xem F11-N5 |
| F-11-R6-3 | Nhẹ | **Đã sửa** | T-06: "buổi kết thúc 15h ngày 10, gói 24 giờ, chuyên gia đánh dấu 17h cùng ngày → hạn giao 15h ngày 11, hạn phản đối 17h ngày 17" (khớp REQ-14 ví dụ) |
| F-11-R6-4 | Nhẹ | **Sửa một phần** | ĐK 13 và "Phục vụ", "Màn hình" đã sửa. Còn "Phân loại ... 48 giờ của T-08 nếu chưa ghi"; REQ-38 "[chờ viết khi chốt nội dung REQ-38]" không có ĐK dù REQ-38 phần tối thiểu là P0 |
| F-11-R6-5 | Nhẹ | **Đã sửa** | Mục 18: "Suy luận của Agent từ handover mục 3 (không phải câu trả lời PO)"; mục 17: "hạn hủy: chưa định nghĩa, chờ PO (không tự đặt)" |
| F-12-R6-1 | Nặng | **Đã sửa** | Mục 11: "xóa vẫn có hiệu lực ngừng hiển thị ngay (REQ-18, CON-04); bản tại thời điểm báo cáo giữ cho quản trị viên chỉ theo ngoại lệ do PO duyệt riêng (F-13 mục 12), chờ PO" |
| F-12-R6-2 | Nhẹ | **Đã sửa** | Bảng "Báo cáo": "khách báo được? (hướng sửa PO Q5.7, chưa duyệt) [Đ ...]"; "Quyết định cần PO": "PO nêu hướng thử (Q5.7) ... chưa duyệt" |
| F-12-R6-3 | Nhẹ | **Đã sửa** | Mục 8: "[Đ, luồng mới]" và ĐK F12-8a, 8b. Còn lệch đánh số: xem F-12-R7-1 |
| F-13-R6-1 | Nhẹ | **Sửa một phần** | Mục 11: "ca kiểm riêng F13-R1 (không mượn T-11)". Mục 13 vẫn coi "xóa tài khoản chuyên gia" là lý do "Kết thúc không bàn giao" không [Đ] (REQ-14 chỉ nêu "chuyên gia bị tạm ngưng" làm ví dụ) |
| F-13-R6-2 | Nhẹ | **Đã sửa** | Mục 9: "xóa lần hai: người thực hiện thấy 'đã xóa'; người khác thấy S-28 'Nội dung không khả dụng'" |
| F-13-R6-3 | Nhẹ | **Đã sửa** | Mục 10: "bản chuyên gia đã nhận thuộc nhóm 'đã gửi ra ngoài' (REQ-14 ...; thời hạn giữ chờ PO/Dev nối với F-11 mục 16)" |
| F-14-R6-1 | Nặng | **Đã sửa** | Mục 13: "đổi hạn mức mặc định có hiệu lực từ ngày Việt Nam kế tiếp (PO Q5.7); cấp thêm lượt cho một người có hiệu lực ngay trong ngày, nằm trong trần ngân sách"; Ví dụ: "cấp thêm 5 lượt cho Minh (có hiệu lực ngay trong ngày, trong trần)". Quy tắc phụ chưa [Đ]: F-14-R7-1 |
| F-14-R6-2 | Nhẹ | **Sửa một phần** | Ví dụ đã 35/15, mục 15 thêm ĐK T-16, T-17 [S] (F14-15a..15d). ĐK 3 vẫn "đúng một lần mỗi mức mỗi tháng" (mục 11 nói "mỗi nhóm"); bảng "Ngân sách" vẫn một trần 50 USD |
| F-14-R6-3 | Nhẹ | **Đã sửa** | Mục 13: "'Dừng khẩn cấp' ... chờ PO, chưa xây"; "mức cấp thêm tối đa: chờ PO [Đ]" |
| G-R6-1 | Nhẹ | **Sửa một phần** | Có mức/mã ở F-14 mục 15, F-09 mục 18, F-08 dòng "Mức và mã", F-11 ĐK 13; F-10 mục 10..16, F-12 mục 7..11, F-13 mục 9..14 vẫn không mức, không mã |
| G-R6-2 | Nhẹ | **Đã sửa** | F-09, F-10, F-12 "PO nêu hướng thử (Q5.7), chưa duyệt"; `quyet-dinh-can-po-vong-5.md` đã có dòng 7 cho F-09..F-14 |

## 3. Phát hiện mới do chính các lần sửa gây ra (mã `<F-xx>-R7-n`)

Nghiêm trọng 0; **Nặng 2**; Nhẹ 17.

### F-07
| Mã | Mức | Vị trí | Trích ngắn | Vấn đề | Đề xuất |
|---|---|---|---|---|---|
| F-07-R7-1 | **Nặng** | Ví dụ kb-003, ĐK 3, bước 2 | "An tự duyệt biên tập ... thành v1 đã duyệt; trường 'cần xác nhận chuyên môn' của kb-003 là Có ... nên chưa công bố được: bài ở nháp" | Ví dụ trung tâm nói vừa "v1 đã duyệt" vừa "ở nháp". Bước 2 nói "Duyệt đổi nháp thành đã duyệt và công bố"; ĐK 3 nói bài "Có" thiếu bằng chứng "giữ ở nháp". Không rõ "tự duyệt biên tập" có đổi trạng thái hay chỉ ghi dấu, nên Dev không biết trạng thái kb-003 là gì và F07-3 không kiểm được | Định nghĩa hai bước rõ ràng (duyệt biên tập là điều kiện, trạng thái "đã duyệt" chỉ khi đủ cả xác nhận chuyên môn, hoặc ngược lại) và sửa ví dụ, bước 2, ĐK 3 cho cùng một mô hình |
| F-07-R7-2 | **Nặng** | ĐK 3, ĐK 10, danh sách nhãn, ví dụ kb-004 | "mọi bài có nhãn phương pháp hoặc quy tắc tính là Có" / "nhãn bắt buộc khi duyệt" / nhãn hợp lệ gồm "chung" / kb-004 "nhãn 'chung', trường là Không" | Mỗi bài chiêm tinh và thần số học phải có nhãn (ĐK 10), mà tiêu chí tạm coi bài có nhãn là "Có", và "Pilot một quản trị viên: mọi bài 'Có' nằm ở nháp". Hệ quả theo đúng chữ: không bài chiêm tinh hay thần số học nào công bố được ở pilot; kb-004 (nhãn "chung") phải là "Có", trái ví dụ. Trái ý Q5 mục 5 ("Giữ nhãn khi có liên quan và phân biệt bài tổng quát", tự duyệt biên tập) | Tách "có nhãn phương pháp" khỏi "cần xác nhận chuyên môn": nêu tiêu chí khác (ví dụ bài có quy tắc tính hoặc khẳng định kết quả), hoặc hỏi PO; sửa kb-004 theo tiêu chí đã chọn |
| F-07-R7-3 | Nhẹ | ĐK 3, bảng "Người nhập, người rà..." | "bằng chứng (tên người rà, ngày, ghi chú)"; "Bình (rà chuyên môn)" | Bằng chứng do chính người tự duyệt nhập, không nói ai được nhập, vai "người rà chuyên môn" là ai (chuyên gia ngoài hệ thống hay quản trị viên). Pilot một người: có thể gõ một cái tên là qua | Ghi là câu hỏi PO; ít nhất ghi người nhập bằng chứng và cách kiểm |
| F-07-R7-4 | Nhẹ | ĐK 3 | "đổi 'Không' sang 'Có' sau duyệt: bài về nháp"; "Hủy duyệt = đưa bản đã công bố về nháp" | Thêm chuyển "đã duyệt sang nháp" không có ở REQ-16 (ba trạng thái) và `data.md` (nháp, đã duyệt, ngừng dùng, thu hồi; không đảo). Không nói bản đang công bố có biến ngay khỏi người dùng không; không [Đ] | Đánh [Đ]; nêu kết quả cho người dùng và AI |
| F-07-R7-5 | Nhẹ | "Phân loại nội dung", "Quyết định cần PO" | "đề xuất chờ PO = ..., [30 giây], nhãn ...; Dev chọn = ... bộ nhớ đệm" / "Câu hỏi mới cho PO: không có; còn chờ PO: ..." | Câu cũ: [30 giây] và bộ nhớ đệm còn trong "Phân loại" dù ĐK 5 nói pilot không cache; dòng PO tự mâu thuẫn | Sửa tại chỗ |

### F-06
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-06-R7-1 | Nhẹ | "Phân loại nội dung" | Liệt "[6 lượt], [00:00 giờ Việt Nam]" là "đề xuất chờ PO" trong khi bảng gắn [6] [Đ] và PO đã nêu hướng ở Q5.2 ("6 lượt giả định", "đặt lại 00 giờ Việt Nam"); F-03, F-05 đã áp. Không đồng bộ gói Q5 | Ghi "PO nêu hướng thử (Q5.2), chưa duyệt" |
| F-06-R7-2 | Nhẹ | ĐK 24 | ĐK nằm sau "Danh sách kiểm" và mang [S] dù "gói gửi chỉ đoạn người dùng đã chọn" phụ thuộc F-09; F-09 mục 19 ghi "hỏi tiếp từ Tâm sự theo CH-03" còn ĐK 24 không nhắc CH-03 | Đưa vào danh sách ĐK, thêm [B] cho phần chọn đoạn, trỏ CH-03 |
| F-06-R7-3 | Nhẹ | Bước 5, ĐK 12 | "áp nhánh B của CH-03" nhưng CH-03 chỉ nói B là "giữ REQ-39 nguyên văn và sửa F-06 theo đó"; F-06 không mô tả nhánh B (khi từ chối xác nhận AI thấy gì) | Ghi tóm tắt nhánh B hoặc ghi "chưa viết" |

### F-08
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-08-R7-1 | Nhẹ | Mục "Sửa tại chỗ" cuối tệp | Câu "chọn phương pháp = S-09b ... (không còn 'S-09/S-10 [Đ]'); ĐK 5: dòng [P] riêng ... ĐK [S] chưa có PASS nào" không đúng với văn bản (cả hai câu cũ còn). Báo cáo hoàn thành sai | Sửa thật hai chỗ hoặc bỏ câu |
| F-08-R7-2 | Nhẹ | Bảng trường được chia sẻ | Hàng "Mã kết quả": "chỉ ví dụ, không lộ ra khách" mơ hồ; hàng cung theo "ASC" cho phép đăng công khai mà bảng không nêu cảnh báo suy ra giờ sinh (REQ-04) | Làm rõ, trỏ F-04 cho cảnh báo |

### F-09
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-09-R7-1 | Nhẹ | Mục 19 | "các mục 11–17 là [S] trừ mục 13 ca 1 [B]": gán [S] cho cả đoạn ghi chú, quy tắc [Đ] và mục 16 (nháp) không có mã ca; ĐK 4 chưa có ca cho "cùng bộ môn không cần quyền" (mục 13) | Gắn mã ca cho từng quy tắc cần kiểm |

### F-10
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-10-R7-1 | Nhẹ | "Phục vụ", "Màn hình", "Quyết định cần PO" | "Phục vụ" và "Màn hình" liệt "S-30 (soạn hồ sơ, gói)" còn "Quyết định cần PO" viết "S-30 thuộc F-11 (F-10 không nhận)"; `ux.md` S-30 = "hồ sơ, gói, khung giờ"; F-11 mục 17 giao cả S-30 cho F-11. Quyết định sở hữu màn bị ghi vào mục "cần PO" mà không phải câu hỏi PO | Chốt một chủ (hoặc ghi S-30 dùng chung hai phần) và sửa cả ba chỗ |

### F-11
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-11-R7-1 | Nhẹ | Mục 10 | Dùng mốc 15 phút / nửa thời lượng của REQ-44 (P1, "ngoài pilot", tính "từ giờ bắt đầu đã xác nhận") cho vắng mặt tối thiểu REQ-13 ("từ giờ hẹn"); REQ-13 không có mốc. Không [Đ] | Đánh [Đ] hoặc dùng "quản trị viên quyết, không có mốc tự động" |
| F-11-R7-2 | Nhẹ | Ranh giới; mục 18; F-13 mục 13 | "F-11 sở hữu thư thông báo (REQ-27 cho mọi sự kiện)" nhưng bảng ghi chủ phát F-10, F-12, F-04. Mục 18 coi thư hủy lịch do xóa tài khoản "thuộc bảng trên", F-13 mục 13 viết "nếu bảng chưa có sự kiện này thì chờ PO": hai tệp khác nhau | Thống nhất: hủy do hệ thống khi xóa tài khoản có thuộc dòng "Người dùng hủy lịch" không |

### F-12
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-12-R7-1 | Nhẹ | Mục 8 so với ĐK 8 | Mục 8 đặt mã "F12-8a, 8b" cho ĐK khóa tài khoản, trong khi ĐK 8 là "[B] Ghi chú liên quan (F-05), xóa dữ liệu (F-13)"; mục 7..11 không mức [S]/[P]/[B] | Đánh số lại, gắn mức |

### F-13
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-13-R7-1 | Nhẹ | Ví dụ, mục 10 | "bài đăng công khai A của Lan vẫn còn, phần lá số kèm bài biến mất" là quy tắc mới không [Đ] và không nêu ca "không tách an toàn được" (REQ-18: ẩn cả phần liên quan); chưa kiểm khớp F-04 | Đánh [Đ], nêu ca dự phòng, trỏ F-04 |

### F-14
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-14-R7-1 | Nhẹ | Mục 13 | Quy tắc "cấp thêm hiệu lực ngay trong ngày", "không cộng dồn sang ngày sau", "hai quản trị cấp cùng lúc: cộng một lần theo yêu cầu đầu" đều không [Đ]; PO (Q5.7) chỉ nêu đổi hạn mức từ ngày kế và "phân biệt cấp bổ sung với dừng chi khẩn cấp". "Phân loại" chưa cập nhật | Đánh [Đ]; thêm vào đề xuất chờ PO |
| F-14-R7-2 | Nhẹ | ĐK 3, 4; mục 12 | ĐK 3 không phân nhóm chat/tổng như mục 11; ĐK 4 chỉ "hết ngân sách chung"; mục 12 còn "sẽ chép vào đặc tả ... chưa kiểm từng hàng" trong khi mục 16 đã có bảng | Sửa tại chỗ |
| F-14-R7-3 | Nhẹ | Mục 16 | Câu "Bảng này đối chiếu với metrics-14.csv khi rà" chưa làm; ví dụ giả lệch CSV (D7 CSV 2/10 = 20%, bảng 3/14 = 21%) không sai vì là ví dụ nhưng không ghi rõ; hàng Activation bỏ "kết quả một phần ghi riêng" | Ghi rõ "ví dụ khác CSV"; thêm ghi chú một phần |

## 4. Các kiểm đặc biệt

| Kiểm | Kết quả |
|---|---|
| Không ghi PO đã duyệt | **Đạt.** Cả 9 tệp có "Duyệt: chưa. Agent không ghi PO đã duyệt." và trả lời PO ghi là "chỉ dẫn sửa nháp" (F-07 "Quyết định cần PO"). Không thấy chữ "PO đã duyệt" cho nội dung của đặc tả. F-13 mục 13 ghi "'XÓA' (PO, thử)", đúng với Q5.7 |
| Thư ngoài REQ-27 | **Đạt về cơ bản.** Bảng F-11 mục 14 khớp REQ-27; "nhắc", "phản đối" bị loại và đưa vào mục chờ PO; F-12 mục 8 và F-13 mục 13 không tự thêm thư. Còn một chỗ lệch: F-11-R7-2 |
| Quy tắc tự đặt không [Đ] | Còn: F-14-R7-1, F-13-R7-1, F-07-R7-4, F-11-R7-1, F06-N2, F-13-R6-1 (lý do mới). Có [Đ]: F-07 ĐK 3, F-09 mục 13, F-10 mục 12, F-12 mục 8, 11 |
| Tham chiếu T/S/REQ | Đúng sau sửa: T-01..T-07 (F-11), T-06 số liệu, S-09b/S-10b, S-30 theo ux.md. Còn sai: F14-N5 (ĐK 9 không có T-22); F-10/F-11 S-30 (F-10-R7-1); F-07 T-13b đã thêm |
| Số sai | Không thấy. Kiểm lại: 34,90 + 0,08 + 0,03 = 35,01 > 35; 3/14 = 21,4%; 4/5 = 80%; 20 phút → 10, 60 → 15; 2000/2001, 10000/10001 |
| Tuyên bố đã chạy | **Không đạt hoàn toàn (Nhẹ).** Mọi tệp ghi NOT RUN. F-08 ĐK 5 [S] vẫn chứa câu PASS bản mẫu và câu "sửa tại chỗ" báo sai (F08-N4, F-08-R7-1) |
| Ngân sách 35 + 15 = 50 USD | **Đạt.** F-14 Ranh giới và mục 10: "ngân sách đề xuất, chưa phải khoản chi đã duyệt" |

## 5. Số liệu

- **Phát hiện mới R7:** Nghiêm trọng 0; **Nặng 2** (F-07-R7-1, F-07-R7-2); **Nhẹ 17** (F-07 3, F-06 3, F-08 2, F-09 1, F-10 1, F-11 2, F-12 1, F-13 1, F-14 3).
- **Mã lần 1 còn mở, theo kết quả rà lại:**
  - 23 mã R-05 (F-06..F-14): Đã sửa 10, Sửa một phần 10, Còn Mở 3.
  - 12 mã F-07 (R6-1..12): Đã sửa 6, Sửa một phần 5, Còn Mở 1. Hai mã R-05 của F-07 (N2, N3): Đã sửa.
  - 27 mã mới R-06 (F-06..F-14): Đã sửa 19, Sửa một phần 7, Còn Mở 1.
- **Nặng còn mở sau R-07:** 4 (F11-N4, F13-N4, F-07-R7-1, F-07-R7-2). Toàn bộ 5 Nặng mới của R-06 và 9 trong 11 Nặng R-05 đã được sửa.

## 6. Nặng còn mở

- F11-N4 (F-11): Ví dụ và bước 1 vẫn gộp "chia sẻ ghi chú G1 và kết quả cr-000101 cho buổi này"; mục 13 chỉ ghi "ví dụ phải có hai thao tác riêng", không có ĐK nhận ghi chú.
- F13-N4 (F-13): xóa tài khoản chuyên gia, "lịch còn lại" không có kết quả mong đợi; ĐK 5 và bước 4 vẫn chỉ phía người dùng.
- F-07-R7-1 (F-07): ví dụ kb-003 "v1 đã duyệt" nhưng "ở nháp"; mô hình duyệt biên tập so với xác nhận chuyên môn không nhất quán với bước 2 và ĐK 3.
- F-07-R7-2 (F-07): tiêu chí tạm "bài có nhãn = cần xác nhận chuyên môn" cộng nhãn bắt buộc khiến không bài chiêm tinh hay thần số học nào công bố được ở pilot; kb-004 (nhãn "chung", "Không") mâu thuẫn.

Báo cáo này không thay duyệt của PO và không đặt trạng thái "Chủ dự án chấp nhận" cho bất kỳ đặc tả hay phát hiện nào.

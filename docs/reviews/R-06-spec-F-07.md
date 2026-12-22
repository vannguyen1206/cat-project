# R-06 Rà soát độc lập đặc tả F-07 (bản 3) — Quản trị kho tri thức

**Người rà:** AI (mô hình ngôn ngữ), không phải người; vai Product/BA/QA nghiệp vụ. Đây là ý kiến của AI, không phải PO duyệt, không phải xác nhận chuyên môn.
**Ngày:** 2026-12-21. **Đối tượng:** `docs/features/F-07-quan-tri-kho-tri-thuc.md` (bản 3, 14205 byte, đọc nguyên tệp). Không sửa đặc tả, không commit, không chạy dịch vụ.

## Kết luận: CẦN SỬA
Còn **5 Nặng** Mở, **7 Nhẹ** Mở, 0 Nghiêm trọng. Quy tắc: còn Nặng Mở thì CẦN SỬA.

## Đã đọc trực tiếp
- `features/F-07-quan-tri-kho-tri-thuc.md` (toàn bộ).
- `reviews/R-05-spec-F-03-F-14.md`: các dòng F-07 (bảng F07-1..12, mục F07-N1..N3) và các dòng X7, F03-N6, C7 (qua grep, không đọc toàn tệp 65 KB).
- `design/quyet-dinh-can-po-vong-5.md` (toàn bộ), `design/tra-loi-po-vong-6-7.md` (toàn bộ).
- `changes/lich-su-review/CAT_Review_06_MVP_Handover.md`: bảng Q5 và đoạn lân cận (dòng 44-70).
- `requirements.md`: chỉ các dòng REQ-16, 18, 23, 47, 48, 51, CON-04, 09, 11, 15, T-13/T-13b, VIS-04, REQ-01 (qua grep/đọc đoạn).
- `design/data.md` dòng `kb_item`, `kb_gap`, vòng đời (dòng 79, 82, 212); `design/ux.md` dòng bảng màn S-05, S-41, S-46 và mục 1-3; `design/traceability.md` (grep REQ-16, 47); `design/ma-tran-phu-mvp.md` (grep F-07); `features/F-01` (grep kb:import, F-07); `features/F-03` ĐK 11 (dòng 62).
- Luật dự án: `/mnt/project-files/cat-design/skeleton/AGENTS.md` (không có AGENTS.md ở gốc dự án; đọc phần đầu: ngôn ngữ, quy tắc cứng, "không bịa yêu cầu, số liệu, quyết định").

## Không kiểm
Không đọc toàn bộ `requirements.md`, `design.md`, `ux.md`, `design/ai-and-calc.md`, `delivery.md`, F-06 (nên không kiểm ca F-06 dùng nhãn phương pháp). Không chạy hay kiểm mã/bản mẫu (F-07 chưa có bản mẫu; mọi ĐK NOT RUN). Không kiểm tính đúng của nội dung chuyên môn. Không kiểm tệp baseline `features/baseline/`. Mã ca F07-1a.. chỉ kiểm có/không có, không có tệp ca để đối chiếu.

## 1. Kiểm ba phát hiện Nhẹ của R-05

| Mã R-05 | Kết quả | Chứng cứ trong bản 3 |
|---|---|---|
| F07-N1 (câu cũ mâu thuẫn: "đã thay", "tắt thu thập", VIS-04) | **Đã sửa** | Bước 2: "đã ngừng dùng ... (còn lưu, không thêm trạng thái mới)"; bước 5: "không có thu thập tự động trong pilot"; "Phục vụ": "VIS-04 không áp cho bài kho". Còn dư mẫu "phần Bổ sung ở cuối" (xem F07-R6-12) |
| F07-N2 (giá trị tự đặt không [Đ]; "tên người bị chặn"; ngưỡng) | **Sửa một phần** | Có [Đ] cho trạng thái xử lý, "có điều kiện", [80], [3]; "tên người" đổi thành danh sách kiểm của người nhập. Nhưng ngưỡng [3] không có ĐK kiểm, danh sách bộ môn đóng không liệt kê, ĐK 7 còn hứa "mọi trường nhận dạng bị từ chối" (F07-R6-8, 9) |
| F07-N3 ("gộp Q2"; ví dụ hai người; [30 giây] không có trong Q5) | **Sửa một phần** | Mục PO đã trỏ Q5 mục 5; ví dụ chỉ An. Nhưng [30 giây] của F-07 vẫn không có trong Q5 và nay mâu thuẫn F-03 (F07-R6-4); "Chưa có câu hỏi mới" sai (F07-R6-7) |

## 2. Phát hiện mới

| Mã | Mức | Vị trí | Trích ngắn | Vấn đề | Đề xuất sửa |
|---|---|---|---|---|---|
| F07-R6-1 | Nặng | "Ranh giới trách nhiệm" so với ĐK 3 và ví dụ | "Một người không tự duyệt bài mình viết [Đ]" / "người nhập được tự duyệt biên tập" | Hai câu trái nhau không có ngoại lệ; Dev đọc từ trên xuống sẽ chặn tự duyệt, làm F07-3 hỏng. Đúng mẫu R-05 (câu cũ không sửa tại chỗ) | Sửa tại chỗ: "Người duyệt khác người nhập; ngoại lệ pilot một quản trị viên: tự duyệt biên tập, ghi nhật ký 'tự duyệt biên tập' (Q5 mục 5, chỉ dẫn sửa nháp)". Thêm ĐK: khi có từ hai quản trị viên, người nhập có bị chặn tự duyệt hay không (hiện không có ca) |
| F07-R6-2 | Nặng | ĐK 3, ví dụ, bảng "Người nhập, người rà chuyên môn..." | "Bài cần xác nhận chuyên môn mà chưa có bằng chứng ... giữ ở nháp" / "kiến thức chung nên không cần xác nhận chuyên môn riêng" | Không định nghĩa: bài nào "cần xác nhận chuyên môn", ai quyết, "bằng chứng" gồm gì, "người rà chuyên môn" là vai nào (quản trị viên hay chuyên gia). Ví dụ để chính người tự duyệt tự khai "kiến thức chung" nên bỏ qua được chốt. ĐK không kiểm được (kiểm bằng gì để bài được công bố?). PO cũng không định nghĩa nên không được tự bịa | Thêm trường "cần xác nhận chuyên môn: có/không" (nhập khi tạo, đánh [Đ]); tiêu chí tạm [Đ] (ví dụ mọi bài có nhãn phương pháp hoặc quy tắc tính); trường bằng chứng (tên, ngày, ghi chú, đánh [Đ]); nêu rõ pilot một người: mọi bài "cần" đều ở nháp; ĐK có ca: đổi "không cần" thành "có" sau khi duyệt thì xử lý ra sao. Nếu thiếu cơ sở, nêu thành câu hỏi PO |
| F07-R6-3 | Nặng | Ví dụ kb-003 so với ĐK 10 và đoạn "Nhãn phương pháp" | "nhập bài kb-003 'Số chủ đạo 7' ... tự duyệt" | Thần số học thì nhãn "bắt buộc khi duyệt" (ĐK 10) nhưng ví dụ duyệt mà không có nhãn nên theo chính ĐK 10 là phải bị chặn; ví dụ sai so với điều kiện. Thêm: đoạn nhãn nói "mỗi bài thần số học" bắt buộc, còn PO nói "khi có liên quan, phân biệt bài tổng quát"; ví dụ nhãn "chung" không rõ nghĩa; danh sách nhãn không đóng | Ghi nhãn vào ví dụ (ví dụ "Pythagoras", đánh dữ liệu giả); làm rõ có giá trị "tổng quát" hay không và nó có thỏa ĐK 10 không; liệt kê giá trị nhãn hợp lệ [Đ] |
| F07-R6-4 | Nặng | ĐK 5 và mục "Quyết định cần PO" so với F-03 ĐK 11, R-05 F03-N6, X7 | "không quá [30 giây] với bộ nhớ đệm [Đ]" | F-03 bản 3 (theo PO vòng 6-7): "không có thời gian ân hạn cho truy cập mới", [30 giây] chỉ cho màn đã mở và không nằm trong bộ nhớ đệm dùng chung. F-07 ĐK 5 cho phép bộ nhớ đệm giữ bài thu hồi tới 30 giây, vừa mâu thuẫn câu "ở yêu cầu kế tiếp" ngay trong ĐK, vừa mâu thuẫn mục PO ("không tạo quyền xem tiếp... cho truy cập mới"); `design/data.md` còn ghi pilot không cache nội dung khách. R-05 đã yêu cầu F-07 trỏ về một định nghĩa chung; chưa làm. [30 giây] của F-07 không có trong Q5 và PO không trả lời riêng | Viết lại ĐK 5: máy chủ từ chối ngay ở mọi yêu cầu mới (theo F-03 ĐK 11); bỏ hoặc hạ [30 giây] thành "chỉ màn đã mở, giả định Dev đánh giá"; bỏ "bộ nhớ đệm [30 giây]" nếu pilot không cache; thêm ca kiểm yêu cầu mới sau thu hồi |
| F07-R6-5 | Nặng | Bảng "Trạng thái, phiên bản", bước 4 so với `design/data.md` (kb_item) | "'thu hồi' = chuyển bản đang công bố sang đã ngừng dùng kèm lý do" | Baseline thiết kế có bốn trạng thái (nháp, đã duyệt, ngừng dùng, thu hồi); bản đã thay "vẫn tra được theo (code, version) cho trích dẫn", còn bản thu hồi "không tra được". F-07 gộp hai trường hợp thành một trạng thái, chỉ phân biệt bằng "lý do" chữ tự do; không ĐK nào nói bản thu hồi (nguồn mất quyền) khỏi mọi tra cứu theo (mã, phiên bản) còn bản đã thay thì không. Nguy cơ nội dung mất quyền còn tra được qua trích dẫn | Chọn một: (a) đồng bộ F-07 với data.md bốn trạng thái và ghi rõ REQ-16 chỉ liệt kê ba trạng thái "kiểm duyệt" + hành động thu hồi; hoặc (b) giữ ba trạng thái và thêm trường "lý do ngừng" giá trị đóng (đã thay / thu hồi) kèm ĐK: bản "thu hồi" không tra được theo (mã, phiên bản). Báo xung đột cho Dev/PO theo luật "code và tài liệu khác nhau" |
| F07-R6-6 | Nhẹ | Bảng vai trò, ĐK 3 | "hiển thị đúng vai trò" | Không nói hiển thị ở đâu. REQ-01 và S-05 hiện "tên người duyệt" cho người dùng và khách; với tự duyệt biên tập, nhãn đó dễ bị hiểu là chuyên môn đã xác nhận. Cũng chưa nói có hiện tên người (dữ liệu cá nhân của quản trị viên) ở bài công khai hay không | Nói rõ: S-41 hiện đủ vai; S-05 hiện nhãn "duyệt biên tập" (không ghi "chuyên môn" khi chưa có); thêm ca kiểm |
| F07-R6-7 | Nhẹ | "Phân loại nội dung", "Quyết định cần PO" | "[24 giờ] ... Chưa có câu hỏi mới cho PO" | Còn [24 giờ] trong danh sách đề xuất dù cơ chế đã bỏ ("bỏ phương án chờ 24 giờ"). Q5 mặc định gốc là "duyệt sau 24 giờ và ghi tự duyệt"; câu PO "chờ 24 giờ không tạo xác nhận chuyên môn" không nói rõ bỏ hay giữ khoảng chờ. F-07 tự quyết bỏ, và dòng "Chưa có câu hỏi mới" không đúng khi R6-2 còn mở | Hỏi PO một câu: tự duyệt biên tập có phải chờ 24 giờ không; sửa danh sách phân loại; thay dòng "chưa có câu hỏi mới" |
| F07-R6-8 | Nhẹ | Đoạn "Khoảng trống" | "chỉ nhập khi số lần gặp từ [3] trở lên [Đ]"; "bộ môn (danh sách đóng)" | Ngưỡng [3] là quy tắc của người nhập, không ĐK nào (11a..11e) kiểm, không nói hệ thống chặn hay không. Danh sách bộ môn đóng không nêu giá trị. Chưa nói số lần gặp lấy từ đâu khi không có thu thập tự động và quản trị viên không mở được lịch sử AI hay Tâm sự (CON-11) | Nêu: ngưỡng là quy tắc nhập tay (không máy kiểm) hoặc máy chặn; liệt kê bộ môn [Đ] (Chiêm tinh, Thần số học); ghi nguồn số liệu hợp lệ (tổng hợp, không đọc hội thoại riêng) |
| F07-R6-9 | Nhẹ | ĐK 7, ĐK 11, đoạn "Khoảng trống" | "mọi trường nhận dạng ... bị từ chối"; "không URL" / "URL phiên" | ĐK 7 hứa chặn mọi nhận dạng, trái với chính đoạn bổ sung ("hệ thống không nhận biết được tên người"). Văn bản nói "không URL", ĐK 11 chỉ "URL phiên": mức chặn không thống nhất | ĐK 7 chỉ nêu cái máy kiểm được (email, điện thoại, URL, không có cột nội dung hội thoại/mã người dùng) và trỏ ĐK 11; thống nhất mọi URL hay URL phiên |
| F07-R6-10 | Nhẹ | ĐK 3, ĐK 12, "Dữ liệu kiểm thử" | "(F07-3a..3c)"; "hủy duyệt"; "chèn HTML" | ĐK 3 có ít nhất năm hành vi (tự duyệt ghi nhật ký, không tạo xác nhận chuyên môn, giữ nháp, chờ 24 giờ không thay, hai người hiển thị riêng) nhưng ba mã ca. "Hủy duyệt" không được định nghĩa ở phần "Cách hoạt động". Dữ liệu kiểm thử có "chèn HTML", "tiêu đề trống" nhưng không ĐK nào quy định | Thêm mã ca cho ĐK 3; định nghĩa hoặc bỏ "hủy duyệt"; thêm ĐK nhập (tiêu đề không trống, văn bản được thoát) |
| F07-R6-11 | Nhẹ | "Phục vụ", bước 4, phạm vi REQ-16 | "kiểm tra T-13"; "theo CON-15" | Thiếu T-13b (ma trận gán REQ-47 cho T-13b: "ghi một khoảng trống"). Không nêu REQ-18/REQ-23 dù ĐK 5 và ĐK 9 dựa vào quy tắc thu hồi nguồn; CON-15 chỉ nói xem lại lịch sử khi hết lượt, không phải căn cứ "nguồn không còn" (REQ-23). REQ-16 còn câu "bài chuyên gia gửi để duyệt": F-07 không ghi nằm trong hay ngoài phạm vi | Thêm T-13b; thêm REQ-18, REQ-23 vào căn cứ; ghi bài chuyên gia gửi là ngoài phạm vi (nếu đúng) vào "Không bao gồm" |
| F07-R6-12 | Nhẹ | Cấu trúc tệp | "Bổ sung sau rà soát R-04" | Vẫn là mục thêm ở cuối nên ĐK trùng/chia hai chỗ: ĐK 2 so với 10 và 14; ĐK 8 so với 13; "Phân loại nội dung" nằm trong phần bổ sung. Đây là mẫu R-05 đã cảnh báo, chưa gây mâu thuẫn mới nhưng dễ tái phát | Gộp tại chỗ vào "Cách hoạt động"/"Thông tin" và đánh số lại ĐK khi có dịp sửa |

## 3. Đối chiếu với trả lời PO Q5 mục 5
- Nhãn phương pháp giữ: có (nhưng R6-3).
- Người nhập/người rà chuyên môn hiển thị đúng vai trò: có trong bảng, thiếu nơi hiển thị và định nghĩa vai (R6-2, R6-6).
- Pilot một quản trị viên tự duyệt biên tập, nhật ký ghi: có (ĐK 3), mâu thuẫn dòng "Ranh giới" (R6-1).
- Chờ 24 giờ không là xác nhận chuyên môn: có; chưa rõ còn chờ hay không (R6-7).
- Bài cần xác nhận chuyên môn thiếu bằng chứng giữ nháp: có câu, nhưng không kiểm được (R6-2).
- Khoảng trống 80 ký tự, danh sách đóng, không chép nguyên văn riêng: có; còn R6-8, R6-9.
- Văn bản ghi đúng rằng đây là chỉ dẫn sửa nháp, không phải PO duyệt; "Duyệt: chưa". Không thấy chỗ nào ghi PO đã duyệt.

## 4. Số liệu
Nghiêm trọng 0; Nặng 5 (R6-1..R6-5); Nhẹ 7 (R6-6..R6-12). R-05: N1 đã sửa, N2 và N3 sửa một phần.

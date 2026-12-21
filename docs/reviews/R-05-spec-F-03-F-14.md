# R-05 Rà soát đặc tả F-03 đến F-14 (kiểm lại R-04 cho F-03..F-08 bản 2; rà soát lần đầu F-09..F-14 bản 1)

**Chế độ:** spec (nghiệp vụ: BA và kiểm thử nghiệp vụ)
**Ngày:** 2026-12-21
**Người rà soát:** AI ngữ cảnh mới (phiên con), chỉ đọc tệp dự án, không sửa đặc tả, bản mẫu hay kiểm thử nào. Cùng họ mô hình với tác giả nên có thể chung điểm mù; đây không phải người. Chưa có người thật rà. Báo cáo này không thay duyệt của PO và **không ghi "Chủ dự án chấp nhận"** cho bất kỳ đặc tả hay phát hiện nào.
**Đối tượng và md5 (tính lúc rà):**
- F-03 `040c5a2d98981db50b2ef32a140fcb15`, F-04 `858f385d62069de2aeb355ce71a53d09`, F-05 `7ea7710959a522f451de269444e0c5b8`
- F-06 `71551e831377e88e65551b01450015db`, F-07 `76e9a45aa90ea4c1d3953540de28a2a1`, F-08 `7c26ebf0e6add8fa17e6e731a760b9bb`
- F-09 `e160016a712f2c2547a337248f6cb30f`, F-10 `a72bc1a40f0912a487aadcee5cbb3de3`, F-11 `93bee7ab1e869ba010d773a1cc2246d6`
- F-12 `bbbc0852c8aa9e76fc8f03a665e279ae`, F-13 `955e6181212ca537142aae289a58c782`, F-14 `e453c943470fb8cfc9d6c3444b9fd5e1`
- Đối chiếu: `requirements.md` `83c87893…`, `design/ma-tran-phu-mvp.md` `ebf31292…`, `design/quyet-dinh-can-po-vong-5.md` `d02bdedf…`

**Đã đọc để đối chiếu:** toàn bộ 12 đặc tả; `reviews/R-04-spec-F-03-F-08.md`; `requirements.md` (CH-01, CH-02, Phạm vi phát hành, REQ-01..51, CON-01..17, Phụ lục A, Phụ lục B: T-01..T-23, VIS-01..07, LS-01..12); `design/ux.md` (mục 5 danh mục S-01..S-54, mục 6, 7, 11); `design/ma-tran-phu-mvp.md`; `design/quyet-dinh-can-po-vong-5.md`; `features/F-01` (dòng 21, 24, 85, 99, 113 đến 117: hợp đồng `linkToken`, `user_active`, nguồn ghi chú); `features/F-02` (trạng thái tài khoản, VIS-07 ở #26, khóa tài khoản); bằng chứng F-08 (`prototype/screens/chart-method-ket-qua.txt`, `prototype/screens/house-vectors-ket-qua.txt`, `docs/test-data/doi-chieu-bo-du-lieu-01.md`, `golden-dataset-ke-hoach.md`).
**Không chạy gì.** Ngoài bản mẫu F-02 và phần bản đồ vòng tròn F-08 (vòng 4), không tính năng nào có bản mẫu hay phần mềm. Mọi điều kiện của F-03..F-14 đều **NOT RUN**; báo cáo này không nói điều kiện nào đã đạt. Hai tuyên bố có chạy trong F-08 (12/12 vector chia nhà; PASS mức bản mẫu cho LS-01, 02, 03, 05, 06, 07, 11, 12) đối chiếu với tệp kết quả: **khớp** (xem F08-N4 về hai điểm nói quá nhẹ). Không có đặc tả nào trong F-09..F-14 tuyên bố đã chạy hay đã duyệt.
**Mức độ:** Nghiêm trọng (Blocker), Nặng (Major), Nhẹ (Minor). Với dòng "Sửa một phần" cột "Mức còn lại" là mức của phần chưa sửa. Mọi phát hiện mới ở trạng thái **Mở**.
**Ghi chú về số đếm:** nhiệm vụ nêu 66 phát hiện R-04; trong tệp R-04 tôi đếm được **79 mã** (F03: 12, F04: 16, F05: 12, F06: 14, F07: 12, F08: 13; trong đó 54 Nặng hoặc Nghiêm trọng, 25 Nhẹ). Bảng dưới dùng đủ 79 mã; nếu 66 là con số khác (ví dụ chỉ Nặng trở lên của một cách đếm khác) thì không ảnh hưởng kết luận.

---

## Tóm tắt kết luận

| Đặc tả | R-04: Đã sửa / Sửa một phần / Còn Mở | Mới: Nghiêm trọng | Mới: Nặng | Mới: Nhẹ | Còn Nặng sau kiểm lại (cũ chưa sửa hết + mới) | Kết luận |
|---|---|---|---|---|---|---|
| F-03 Đọc Cộng đồng | 6 / 5 / 1 (tổng 12) | 0 | 2 | 4 | 3 | **CẦN SỬA** |
| F-04 Đăng bài, trả lời | 10 / 5 / 1 (tổng 16) | 0 | 1 | 3 | 3 | **CẦN SỬA** |
| F-05 Ghi chú, mất nguồn | 9 / 3 / 0 (tổng 12) | 0 | 1 | 3 | 2 | **CẦN SỬA** |
| F-06 Hỏi AI, hạn mức, an toàn | 9 / 4 / 1 (tổng 14) | 0 | 1 | 2 | 2 | **CẦN SỬA** |
| F-07 Quản trị kho tri thức | 7 / 5 / 0 (tổng 12) | 0 | 0 | 3 | 0 | **ĐƯỢC** (mức rà soát đặc tả, kèm Nhẹ còn Mở) |
| F-08 Lập lá số | 7 / 6 / 0 (tổng 13) | 0 | 2 | 3 | 4 | **CẦN SỬA** |
| F-09 Hồ sơ, Tâm sự, Tổng quan | (lần đầu) | 0 | 4 | 3 | 4 | **CẦN SỬA** |
| F-10 Chuyên gia, hồ sơ, gói | (lần đầu) | 0 | 3 | 4 | 3 | **CẦN SỬA** |
| F-11 Đặt lịch, bàn giao, thư | (lần đầu) | 0 | 7 | 2 | 7 | **CẦN SỬA** |
| F-12 Báo cáo, kiểm duyệt | (lần đầu) | 0 | 3 | 2 | 3 | **CẦN SỬA** |
| F-13 Xóa dữ liệu, tài khoản | (lần đầu) | 0 | 4 | 1 | 4 | **CẦN SỬA** |
| F-14 Hạn mức, ngân sách, đo lường | (lần đầu) | 0 | 2 | 3 | 2 | **CẦN SỬA** |
| **Tổng** | **48 / 28 / 3 (79)** | **0** | **30** | **33** | | |

Cộng thêm 13 vấn đề liên đặc tả (X1..X13, mục 3) và 13 dòng phủ cần sửa (C1..C13, mục 4), đã đếm trong bảng đặc tả liên quan khi có chủ rõ; những dòng không có chủ duy nhất chỉ nằm ở mục 3, 4.

**Điểm tốt cần giữ:** bản 2 của F-03..F-08 xử lý thật phần lớn R-04 (48 trên 79 đã sửa trọn, kể cả Nghiêm trọng duy nhất F08-1 đã có bảng CH-02); các phần bổ sung đều gắn mã ca; tham số và quy tắc đề xuất phần lớn đã đánh dấu [Đ] hoặc ngoặc vuông; có tệp Q5 cho PO; F-09..F-14 giữ đúng phạm vi pilot (không có REQ-15, 28, 36, 43, 44, 48, 49 như chức năng đang bật), không có tuyên bố "đã duyệt" hay "đã chạy" sai, có ví dụ giá trị giả, bốn loại dữ liệu kiểm thử, thanh toán đúng là ngoài nền tảng, F-13 tự nêu màn "đang xóa" chưa có trong `ux.md` là [Đ].

**Mẫu lặp lại của bản 2 (nguyên nhân chính của phần "Sửa một phần"):** tác giả **thêm** mục "Bổ sung sau rà soát R-04" ở cuối nhưng **không sửa văn bản tại chỗ**, nên cùng một đặc tả có hai câu trả lời (ví dụ F-03: "không lưu mới" so với điều kiện 20; F-07: "đã thay" so với "không thêm trạng thái mới"; F-05: "nhận từ F-01 nút Lưu thành ghi chú" so với ghi chú cuối). Dev đọc từ trên xuống sẽ thực hiện câu cũ. Đề nghị sửa tại chỗ rồi xóa phần câu cũ, hoặc đánh dấu rõ câu nào bị thay.

---

## 1. Kiểm lại R-04 (79 mã)

Trạng thái: **Đã sửa** (nội dung đủ, không còn mâu thuẫn tại chỗ), **Sửa một phần** (có sửa nhưng thiếu hoặc còn câu cũ mâu thuẫn), **Còn Mở** (chưa sửa hoặc đã bị tình hình mới làm sai).

### F-03 (6 Đã sửa, 5 Sửa một phần, 1 Còn Mở)
| Mã R-04 | Mức gốc | Trạng thái | Căn cứ đọc được (bản 2) | Mức còn lại / việc còn |
|---|---|---|---|---|
| F03-1 | Nặng | Đã sửa | R4 nay là phản hồi Thành viên; có ghi chú "Chỉ mình tôi không phải phạm vi phản hồi"; ĐK 1 bỏ chủ đề Chỉ mình tôi khỏi Cộng đồng. **Nhưng số đếm của ví dụ chưa cập nhật theo: xem F03-N1** | |
| F03-2 | Nặng | Đã sửa | Quy tắc phạm vi hiệu lực (giao hai phạm vi) và ĐK 17 ba tổ hợp | |
| F03-3 | Nặng | Sửa một phần | ĐK 13: lọc trước chia trang, 120/60 → 2 trang (trang 2 có 10), "với người xem đó". Bước 19 tại chỗ vẫn viết "giống nhau cho mọi người xem" | Nhẹ (F03-N3) |
| F03-4 | Nặng | Đã sửa | Bước 2 và ĐK 19: thời điểm và thứ tự chỉ tính từ nội dung người xem thấy | |
| F03-5 | Nặng | Sửa một phần | ĐK 20 (hữu ích, chưa hữu ích, đổi, bỏ, một lượt, khách → S-27, dữ liệu mới F-03 lưu). Câu tại chỗ "Dữ liệu F-03 không lưu mới ngoài nhật ký đọc" còn nguyên | Nhẹ (F03-N4) |
| F03-6 | Nặng | Sửa một phần | Bước 15: mặc định không có tìm kiếm, tách chỉ mục ngoài; có Q5 mục 1. Bước 15 trỏ nhầm "điều kiện 17" (chỉ mục ngoài ở ĐK 18); ĐK 4 và 8 còn vế "tìm kiếm" vô điều kiện | Nhẹ (F03-N5) |
| F03-7 | Nặng | Đã sửa | Bước 11 và ĐK 18: [30 giây] [Đ], không nằm trong bộ nhớ đệm dùng chung; nhưng xem F03-N6 (xung đột với "ngay" của F-04/REQ-04) | |
| F03-8 | Nặng | Sửa một phần | Tham số có ở Q5 mục 2 (20, 50, 2 giây, 30 giây). Mục "Quyết định cần PO" vẫn ghi "đi cùng Q2"; danh sách vẫn "tải thêm" còn phản hồi "trang" | Nhẹ |
| F03-9 | Nhẹ | Sửa một phần | Bước 9 nêu nguồn `linkToken` (F-01, F-02); ĐK 5 vẫn không có ca `linkToken` hợp lệ so với đường dẫn trực tiếp | Nhẹ |
| F03-10 | Nhẹ | Đã sửa | Đoạn "Trạng thái bị rút" theo F-04; chủ bài thấy thông báo ở hồ sơ | |
| F03-11 | Nhẹ | **Còn Mở** | Chỉ ghi "[B], điều kiện khi F-10 có". F-10 nay có và nói ngược (nhãn mất), F-03 vẫn nói nhãn giữ nguyên: xem X3 | Nặng (nâng mức vì đã xung đột) |
| F03-12 | Nhẹ | Đã sửa | ĐK 21 (nhật ký chỉ ghi sự kiện); ví dụ R4 đã sửa. Lưu ý X8 về "không mã chủ đề" | |

### F-04 (10 Đã sửa, 5 Sửa một phần, 1 Còn Mở)
| Mã R-04 | Mức gốc | Trạng thái | Căn cứ | Mức còn lại / việc còn |
|---|---|---|---|---|
| F04-1 | Nặng | Đã sửa | Đoạn "Phản hồi của chính mình mở rộng" và ĐK 18 | |
| F04-2 | Nặng | Sửa một phần | Đoạn "Phản hồi Internet" (cảnh báo, xem trước, xác nhận, không lưu mặc định, giao của hai phạm vi). **Không có ĐK nào kiểm việc đăng phản hồi chọn Internet** (ĐK 5 chỉ mặc định; ĐK 18 chỉ mở rộng về sau); chưa nói phản hồi có kèm lá số không | Nặng |
| F04-3 | Nặng | Đã sửa | ĐK 2: bốn ý + hai lời nhắc | |
| F04-4 | Nặng | Sửa một phần | Trường sinh "không bao giờ" cho khách; danh sách trường do F-08 công bố. **F-08 cũng không có danh sách** (F-08 ĐK 19 chỉ nói "do F-08 công bố"), nên hai bên đẩy cho nhau; với phạm vi Thành viên CAT "ẩn mặc định" vẫn mơ hồ (có bật được không) | Nặng (X9) |
| F04-5 | Nặng | Sửa một phần | ĐK 8 hai nhánh [Đ]; sửa tham chiếu "bước 9 và điều kiện 8"; Q5 mục 3. Tóm tắt và dòng "Phiên bản nội dung" của bảng vẫn viết như quy tắc đã duyệt | Nhẹ |
| F04-6 | Nặng | Đã sửa | F-04 đặt và thu hồi, F-05 hệ quả; ĐK 19 | |
| F04-7 | Nặng | Đã sửa | ĐK 20 (VIS-07 chủ F-04); F-02 #26 xác nhận không nhận VIS-07; đoạn T-09 | |
| F04-8 | Nặng | Đã sửa | ĐK 14 (nháp), 15 (bài Chỉ mình tôi), 16 (sửa/xóa phản hồi của mình), 17, 22 | |
| F04-9 | Nặng | Đã sửa | ĐK 9: thông báo trước, độc lập quyền AI, không chuyển ra ngoài, T-12; phần "cho đăng Internet" là [Đ] khớp Q5 mục 4 | |
| F04-10 | Nặng | Đã sửa | ĐK 21 (đăng đôi, mất mạng), 22 (thu hẹp, ẩn, xóa khi đang soạn); mục Màn hình | |
| F04-11 | Nặng | Sửa một phần | Giá trị độ dài có ở Q5 mục 2; mục "Quyết định cần PO" vẫn "gộp vào Q2"; ĐK 10 chưa có ngoặc vuông (ghi chú nhãn có giá trị biên) | Nhẹ |
| F04-12 | Nhẹ | Đã sửa | Ma trận chuyển phạm vi (5 chiều) | |
| F04-13 | Nhẹ | Đã sửa | ĐK 12 gắn [Đ]; Phân loại: Dev chọn | |
| F04-14 | Nhẹ | **Còn Mở** | Dòng "Phục vụ" vẫn không có REQ-18, 20, 23 (và REQ-06, 07: xem F04-N1) | Nhẹ |
| F04-15 | Nhẹ | Sửa một phần | Ghi chú nhãn nói 3a là [S] nhưng ĐK 3 vẫn mang [P][S] và câu "3b là [S]": hai chỗ mâu thuẫn | Nhẹ |
| F04-16 | Nhẹ | Đã sửa | Ghi chú giá trị biên: 4 chặn, 5 nhận, 120 nhận, 121 chặn; 9, 10, 5000, 5001 | |

### F-05 (9 Đã sửa, 3 Sửa một phần, 0 Còn Mở)
| Mã R-04 | Mức gốc | Trạng thái | Căn cứ | Mức còn lại / việc còn |
|---|---|---|---|---|
| F05-1 | Nặng | Đã sửa | Hai ca (không cho trích / cho trích), tách quyền xem và quyền trích, ĐK 1, 2. **Ca 2 có lỗi mới: F05-N1** | |
| F05-2 | Nặng | Sửa một phần | Bảng đích duy nhất có ở F-05; F-06 có ĐK 11, 12; F-05 ĐK 21. **F-04 và F-11 không có bước hay ĐK nhận ghi chú đính kèm** (F04-N1, F11-N4); ma trận phủ chưa cập nhật | Nặng |
| F05-3 | Nặng | Đã sửa | ĐK 18, 19: nguồn đổi phải báo và xem lại, bản nháp cũ không gửi lại, không quét ghi chú; phần trích gắn phiên bản (xem bản đã trích và hiện hành) | |
| F05-4 | Nặng | Sửa một phần | Bốn loại nguồn nêu ở mục bổ sung. Câu sai "Nhận từ F-03 và F-01 nút 'Lưu thành ghi chú'" **còn nguyên ở "Phục vụ"** (F-01 dòng 116 không có nút đó; chính F-05 ở cuối ghi ngược lại). Chưa có ĐK lưu từ nguồn AI, chuyên gia, kết quả tư vấn | Nhẹ (F05-N2) và Nhẹ |
| F05-5 | Nặng | Đã sửa | Bảng đích: ba lớp quyền; ĐK 17 (T-20) | |
| F05-6 | Nặng | Đã sửa | ĐK 11..16 (lưu hai lần, mất quyền đúng lúc, chọn đoạn, lỗi lưu, giới hạn, HTML) | |
| F05-7 | Nặng | Sửa một phần | ĐK 15 cho 5000 và 200; Q5 mục 2. Mục "Quyết định cần PO" vẫn "gộp vào Q2" | Nhẹ |
| F05-8 | Nhẹ | Đã sửa | ĐK 20 | |
| F05-9 | Nhẹ | Đã sửa | ĐK 19 (CON-11) | |
| F05-10 | Nhẹ | Đã sửa | ĐK 21 ("Tiếp tục hỏi", sự kiện đo). F-14 chưa có sự kiện này: X8 | |
| F05-11 | Nhẹ | Đã sửa | Ca 2 có bước thu hẹp trung gian | |
| F05-12 | Nhẹ | Đã sửa | Màn hình S-12, S-13, S-27; Phân loại | |

### F-06 (9 Đã sửa, 4 Sửa một phần, 1 Còn Mở)
| Mã R-04 | Mức gốc | Trạng thái | Căn cứ | Mức còn lại / việc còn |
|---|---|---|---|---|
| F06-1 | Nặng | Đã sửa | Đoạn "Hỏi tiếp từ ghi chú" và ĐK 11 [B] | |
| F06-2 | Nặng | Sửa một phần | Bảng dữ liệu gửi kèm và ĐK 12 định nghĩa [6 lượt] [Đ]. Bước 5 tại chỗ vẫn "giữ ngữ cảnh trong phiên" không điều kiện, trong khi ĐK 12 cho phép AI "không biết các lượt trước" khi thiếu quyền: xem F06-N1 | Nặng (F06-N1) |
| F06-3 | Nặng | Đã sửa | Ví dụ liệt kê sáu nhóm; ĐK 13; quy tắc thời điểm xem trước (nhưng chưa [Đ]: F06-N2) | |
| F06-4 | Nặng | Sửa một phần | ĐK 17 (a) thông báo trước, (b) hỗ trợ khi chưa cấp quyền AI, (c) không gọi mô hình ngoài, (d T-12) lưu nháp không kiểm. **Câu hỏi "sau khi phát hiện, AI có trả lời không, lượt có trừ không" chưa được trả lời** | Nhẹ |
| F06-5 | Nặng | Đã sửa | ĐK 15 (giờ Việt Nam, 23:59:59, 00:00:01), ĐK 16 (T-16, 17, 18) | |
| F06-6 | Nặng | Đã sửa | ĐK 19 (REQ-37: lưu thành ghi chú, xóa phiên → T-10) | |
| F06-7 | Nặng | Sửa một phần | ĐK 18 (REQ-40, CH-02 #4, LS-08). Câu dẫn Golden Dataset làm thước đo chất lượng trả lời AI còn nguyên ở bước 5, ĐK 10 và bảng dữ liệu ("Golden Dataset 40+60 ca" là bộ chuẩn lá số của F-08, không phải bộ chất lượng AI) | Nhẹ |
| F06-8 | Nặng | Đã sửa | ĐK 14 (T-20) | |
| F06-9 | Nặng | Đã sửa | ĐK 20 (chậm, đóng tab, hai tab, câu rỗng, mất quyền), ĐK 21 (chèn lệnh) | |
| F06-10 | Nặng | **Còn Mở** | Mục "Quyết định cần PO" vẫn trỏ Q4 (Q4 là gói F-02). Q5 mục 4 chỉ nói đăng sau khi thấy hỗ trợ; **danh sách cụm đáng lo và chữ thông tin hỗ trợ theo quốc gia vẫn không có chỗ cho PO duyệt** dù ĐK 4 phụ thuộc | Nặng |
| F06-11 | Nhẹ | Đã sửa | ĐK 6 nay [B], bỏ vế trùng F-08 | |
| F06-12 | Nhẹ | Đã sửa | "Hữu ích hoặc chưa hữu ích" ở bảng và ĐK 9 | |
| F06-13 | Nhẹ | Sửa một phần | ĐK 22 (REQ-19, REQ-38 ba nhãn). "Phục vụ" vẫn thiếu REQ-38 (và REQ-07) | Nhẹ |
| F06-14 | Nhẹ | Đã sửa | Màn hình, Phân loại, ĐK 23 (2000/2001) | |

### F-07 (7 Đã sửa, 5 Sửa một phần, 0 Còn Mở)
| Mã R-04 | Mức gốc | Trạng thái | Căn cứ | Mức còn lại / việc còn |
|---|---|---|---|---|
| F07-1 | Nặng | Sửa một phần | Bảng dùng đúng bốn loại REQ-16, ba trạng thái, "thu hồi = chuyển bản công bố sang đã ngừng dùng". Bước 2 tại chỗ còn "bản công bố cũ thành 'đã thay'" | Nhẹ (F07-N1) |
| F07-2 | Nặng | Đã sửa | Danh sách kiểm khi duyệt và ĐK 10 | |
| F07-3 | Nặng | Sửa một phần | Đoạn "Khoảng trống": trường có cấu trúc, danh sách đóng, [80 ký tự], chặn email/điện thoại/URL, ĐK 11. Còn: chặn "tên người" không kiểm được tự động; giá trị trạng thái xử lý do tác giả tự đặt; ngưỡng số lần nhỏ chưa nêu | Nhẹ (F07-N2) |
| F07-4 | Nặng | Đã sửa | Bước 4 sửa (bài Khám phá không là nguồn ghi chú); ĐK 9 có "lịch sử AI nêu bài thu hồi hiện nguồn không còn" | |
| F07-5 | Nặng | Đã sửa | Nhãn phương pháp [Đ] theo CH-02 #4, bắt buộc khi duyệt, ĐK 10 | |
| F07-6 | Nặng | Sửa một phần | ĐK 3 gắn [Đ]; phương án thay thế duyệt sau [24 giờ] và ghi "tự duyệt"; Q5 mục 5. Mục "Quyết định cần PO" vẫn "gộp vào Q2" và "chưa có câu hỏi mới"; ví dụ vẫn cần hai quản trị viên | Nhẹ (F07-N3) |
| F07-7 | Nặng | Đã sửa | ĐK 12 (sửa cùng lúc, duyệt đúng lúc mở bài, hủy duyệt, trùng mã, ngừng dùng bản duy nhất) | |
| F07-8 | Nặng | Đã sửa | ĐK 5 mở rộng nơi kiểm (Khám phá, tìm, AI, liên kết, xem trước, metadata, chỉ mục CAT) và ngưỡng [30 giây] [Đ] | |
| F07-9 | Nhẹ | Sửa một phần | Đoạn khoảng trống nói "không có thu thập tự động trong pilot", nhưng bước 5 tại chỗ vẫn "có thể tắt thu thập" | Nhẹ (F07-N1) |
| F07-10 | Nhẹ | Đã sửa | Bốn giá trị quyền sử dụng và bằng chứng đính kèm | |
| F07-11 | Nhẹ | Sửa một phần | ĐK 13 (kb-001..999, kb-1000; kb-000, kb-99, kb-1000x chặn). "Phục vụ" vẫn ghi VIS-04 (phần bài rút) trong khi đoạn cuối nói VIS-04 không áp | Nhẹ (F07-N1) |
| F07-12 | Nhẹ | Đã sửa | S-41, S-46; thẻ ở S-24 ẩn; Phân loại | |

### F-08 (7 Đã sửa, 6 Sửa một phần, 0 Còn Mở)
| Mã R-04 | Mức gốc | Trạng thái | Căn cứ | Mức còn lại / việc còn |
|---|---|---|---|---|
| F08-1 | **Nghiêm trọng** | Sửa một phần | Đã có bảng CH-02 (thành phần, trường cần, quy ước, nguồn, thiếu dữ liệu, ca đối chiếu, trạng thái đã duyệt hay đề xuất): hết Nghiêm trọng. **Còn lỗi: tham chiếu LS sai (F08-N1) và dòng "điểm giao Mặt Trăng, góc chiếu" mâu thuẫn Q5 mục 6 (F08-N2)** | Nặng |
| F08-2 | Nặng | Đã sửa | ĐK 1 tách: 12 vector H-01..H-12 chạy 12/12 (đúng bằng chứng) và phần còn lại [B]; dung sai là đề xuất | |
| F08-3 | Nặng | Đã sửa | ĐK 12, 13 cho khoảng giờ, địa danh trùng, giờ lặp, giờ không tồn tại, ngày không tồn tại. (Ca "vĩ độ cực" vẫn chỉ ở bảng dữ liệu, không ĐK: Nhẹ) | |
| F08-4 | Nặng | Đã sửa | Đoạn "Nhập và xem lại dữ liệu (REQ-03)" và ĐK 11 | |
| F08-5 | Nặng | Sửa một phần | ĐK 14 bốn nhánh, "giúp tôi chọn", đổi phương pháp không nhập lại. **Thần số học: không ĐK cho giữ tên gốc và bản chuẩn hóa (dấu, Đ/đ, khoảng trắng, tên ghép), quy tắc từng chỉ số, hai người tính mẫu độc lập, chỉ tính chỉ số đủ dữ liệu** (ĐK 7 chỉ kiểm không hỏi giờ) | Nặng |
| F08-6 | Nặng | Đã sửa | ĐK 15 (LS-09), 16 (LS-10), 17 (LS-12), 18 (LS-08, [B]) | |
| F08-7 | Nặng | Sửa một phần | Có quy tắc "ai được lập" (thành viên đăng nhập) và thời hạn lưu [Đ]. Không có ĐK nào cho cả hai; "ai được lập" không đánh dấu [Đ] | Nhẹ |
| F08-8 | Nặng | Sửa một phần | F-08 nhận sở hữu danh sách trường và hàm dựng dữ liệu công khai (ĐK 19). **Danh sách đó không được viết ra ở đâu cả**; "ảnh chia sẻ" không nói chứa gì | Nặng (X9) |
| F08-9 | Nặng | Sửa một phần | ĐK 5 nay dẫn `prototype/index.html`, `prototype/screens/chart-method-ket-qua.txt`, nêu giới hạn "không chứng minh phần tính": đúng với bằng chứng. Thiếu md5; nhãn [S] của ĐK 5 trộn [P] | Nhẹ (F08-N4) |
| F08-10 | Nặng | Sửa một phần | Q5 mục 6 nay có (chữ Y, 11/22/33, nhãn, mã; thời hạn lưu; hành tinh). Mục "Quyết định cần PO" của F-08 vẫn "chưa hỏi lại ở đây… chưa có câu hỏi mới" | Nhẹ |
| F08-11 | Nhẹ | Đã sửa | "[Đ] tham chiếu từ bài, ghi chú, phiên lưu mã kết quả" | |
| F08-12 | Nhẹ | Đã sửa | Màn hình, trường hợp đặc biệt, Phân loại. (S-09b, S-10b: F08-N3) | |
| F08-13 | Nhẹ | Đã sửa | "Phục vụ bổ sung: REQ-18, CON-04, REQ-45" | |

---

## 2. Phát hiện mới

### F-03 (2 Nặng, 4 Nhẹ)
| # | Mức | Vị trí | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|
| F03-N1 | Nặng | Ví dụ T1; ĐK 3 (F03-3a..3c) | Sau khi đổi R4 thành phản hồi **Thành viên**, số liệu không được cập nhật. Ví dụ viết "Thành viên bất kỳ thấy R1, R2, R3; số 3" rồi ngay dưới "thành viên thấy tất cả phản hồi Thành viên; số 4 cho mọi thành viên"; ĐK 3 viết "thành viên thấy R1..R3, số 3; tác giả R4 thấy cả bốn, số 4". Theo CH-01 mọi thành viên đã đăng nhập đều thấy phản hồi Thành viên, nên R4 phải hiện với mọi thành viên và số là 4. Ca mẫu trung tâm đang kiểm một quy tắc sai (giấu phản hồi Thành viên của người khác với thành viên) | Sửa ví dụ và ĐK 3: khách R1, R3, số 2; mọi thành viên R1..R4, số 4; thêm người xem là tác giả R4 chỉ để kiểm "Của bạn" | Mở |
| F03-N2 | Nhẹ | Phục vụ, Phân loại | Không có CON-09 ("nội dung cộng đồng luôn gắn nhãn ý kiến cộng đồng, không phải kiến thức đã duyệt"). Ma trận chỉ gán CON-09 cho F-07 và F-06. Cần BA/PO quyết nhãn có hiện trên danh sách và chủ đề Cộng đồng hay chỉ khi nội dung cộng đồng đi vào câu trả lời AI | Thêm ĐK nhãn, hoặc ghi rõ CON-09 chỉ áp ở F-06 và F-05; cập nhật ma trận | Mở |
| F03-N3 | Nhẹ | Bước 19 và bước 2 so với ĐK 13 | Bước 19 tại chỗ: trang không tồn tại trả "giống nhau cho mọi người xem" (sai, vì số trang khác nhau theo người xem, như ĐK 13 đã nói đúng); danh sách chủ đề dùng "tải thêm" còn phản hồi dùng "trang" (Q5 ghi cả hai là "mỗi trang") | Sửa bước 19; thống nhất cơ chế | Mở |
| F03-N4 | Nhẹ | Cuối bảng "Thông tin" so với ĐK 20 | "Dữ liệu F-03 không lưu mới ngoài nhật ký đọc" mâu thuẫn ĐK 20 ("dữ liệu mới F-03 lưu: người, phản hồi, giá trị, thời điểm") | Sửa câu tại chỗ | Mở |
| F03-N5 | Nhẹ | Bước 15; ĐK 4, 8 | Bước 15 trỏ "điều kiện 17" cho chỉ mục ngoài; điều kiện đúng là 18. ĐK 4, 8 còn "tìm kiếm" không kèm "nếu bật" | Sửa tham chiếu, thêm "chỉ áp dụng nếu bật" | Mở |
| F03-N6 | Nặng | Bước 11, ĐK 8, ĐK 18 so với F-04 ĐK 6, REQ-04 | REQ-04 và F-04 ĐK 6: thu hẹp "có hiệu lực ngay". F-03 cho phép nội dung còn tới [30 giây] (Đ), F-03 ĐK 8 lại không nêu ngưỡng. Hai đặc tả cho hai kết quả cho cùng một thao tác; Dev không biết phải làm theo câu nào, và PO chưa quyết (Q5 chỉ nêu 30 giây ở F-03) | Một chỗ định nghĩa: "máy chủ từ chối ngay ở mọi lần gọi mới; [30 giây] chỉ áp cho bộ nhớ đệm và phần đã hiển thị"; F-04, F-05, F-07, F-12 trỏ về chỗ đó | Mở |

### F-04 (1 Nặng, 3 Nhẹ)
| # | Mức | Vị trí | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|
| F04-N1 | Nặng | Phục vụ; không bước, không ĐK | REQ-07 đích "đính kèm ghi chú vào câu hỏi cộng đồng" (và REQ-06, T-14, T-20, REQ-51) bị bảng đích của F-05 gán cho F-04 ("xem trước của F-04") nhưng **F-04 không có bước, màn hình hay ĐK** nào nhận ghi chú; REQ-51 còn đòi "quyền phải bao phủ đúng đối tượng nhận (Internet), thiếu quyền chỉ gửi phần tự viết sau khi xem lại" | Thêm bước nhận ghi chú vào soạn bài, xem trước đúng phần gửi, kiểm quyền trích theo phạm vi bài đích (Internet cần quyền bao phủ Internet), ĐK và ca T-14, T-20 | Mở |
| F04-N2 | Nhẹ | Đoạn "Phản hồi của chính mình mở rộng" | "Người phản hồi được báo khi bài họ trả lời bị thu hẹp": quy tắc mới không đánh dấu [Đ], không nêu kênh (thư không nằm trong danh sách sự kiện của REQ-27), không có ĐK | Đánh [Đ], nêu kênh trong ứng dụng, thêm ĐK hoặc bỏ | Mở |
| F04-N3 | Nhẹ | Ma trận chuyển phạm vi | Quy tắc mới chưa đánh dấu: "Chỉ mình tôi → Thành viên hoặc Internet là xuất bản lại, xác nhận như đăng mới"; "người đã phản hồi không còn thấy bài" khi về Chỉ mình tôi; "với bài Thành viên chỉ có lựa chọn Thành viên CAT". Phân loại gọi chung là "ma trận 5 chiều xuất bản lại" nhưng REQ-04 chỉ nêu mở rộng, thu hẹp, mở lại | Đánh [Đ] từng quy tắc | Mở |
| F04-N4 | Nhẹ | ĐK 6 | Vế "tìm kiếm cập nhật" còn nguyên dù Q5 mục 1 mặc định không có tìm kiếm (X12) | Thêm "nếu bật" | Mở |

### F-05 (1 Nặng, 3 Nhẹ)
| # | Mức | Vị trí | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|
| F05-N1 | Nặng | Ví dụ, Ca 2 | "Lan chuyển **R1** (hoặc cả bài) về Chỉ mình tôi": phản hồi **không có** phạm vi Chỉ mình tôi (REQ-05, F-03 ghi chú, F-04 ma trận chỉ áp cho bài). Ca trung tâm của F05-4, F05-5 lại dựa vào trạng thái không ai sinh ra, đúng kiểu lỗi F03-1 của R-04 | Thay bằng "Lan xóa R1" hoặc "chuyển cả bài về Chỉ mình tôi" hoặc "R1 bị gỡ vì vi phạm" | Mở |
| F05-N2 | Nhẹ | Phục vụ | Câu "Nhận từ F-03 và F-01 nút 'Lưu thành ghi chú'" sai và mâu thuẫn ghi chú cuối của chính F-05 (F-01 dòng 116: chưa mở rộng nguồn ghi chú sang bài Khám phá) | Sửa thành "nhận từ F-03 (phản hồi cộng đồng), F-06 (câu trả lời AI), F-10 và F-11 (khi có)" | Mở |
| F05-N3 | Nhẹ | Bảng đích, hàng "Câu hỏi cộng đồng" | Chưa có quy tắc REQ-51 khi đích là bài **Internet**: quyền trích phải bao phủ đúng đối tượng nhận; thiếu thì chỉ gửi phần tự viết sau khi xem lại | Thêm vào cột "Kiểm quyền" | Mở |
| F05-N4 | Nhẹ | ĐK 5 | "ngừng hiển thị ngay ở lần xem kế" so với ngưỡng [30 giây] của F-03: chưa thống nhất (F03-N6) | Trỏ về một định nghĩa | Mở |

### F-06 (1 Nặng, 2 Nhẹ)
| # | Mức | Vị trí | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|
| F06-N1 | Nặng | Bảng "Dữ liệu gửi kèm"; ĐK 12 so với bước 5 và REQ-39 | Đặc tả tự đặt quy tắc: lượt hỏi tiếp trong **chính phiên đang mở** chỉ gửi các lượt trước khi người dùng có quyền nhóm "Lịch sử trao đổi AI"; không có quyền thì "AI trả lời mà không biết các lượt trước". REQ-39 (P0) yêu cầu "giữ ngữ cảnh trong một phiên" và ví dụ "Nyc còn yêu tôi không?" phải tiếp tục ở lượt sau; REQ-09 nói quyền về "lịch sử trao đổi" (dữ liệu đã lưu dùng để cá nhân hóa), không rõ có áp cho chính cuộc trò chuyện đang diễn ra. Mặc định quyền tắt thì chat nhiều lượt không dùng được. Quy tắc này chỉ là [Đ] nhưng **không có trong Q5** và chạm giá trị cốt lõi; bước 5 tại chỗ nói ngược | Hỏi PO một câu: ngữ cảnh của chính phiên hiện tại có cần quyền "Lịch sử" không (khuyến nghị: không, chỉ phiên cũ cần quyền); sửa bước 5 | Mở |
| F06-N2 | Nhẹ | Đoạn "Xem trước" | "Hiện ở lần gửi đầu và mỗi khi gói thay đổi; không đổi thì hiện dòng tóm tắt" là quy tắc mới không đánh dấu [Đ] (R-04 F06-3c đã yêu cầu đánh dấu), không có trong Phân loại và Q5 | Đánh [Đ], đưa vào Q5 | Mở |
| F06-N3 | Nhẹ | Phục vụ | Thiếu REQ-38 và REQ-07 dù ĐK 11, 22 dùng; thiếu T-12, T-15..T-19 | Bổ sung | Mở |

### F-07 (0 Nặng, 3 Nhẹ)
| # | Mức | Vị trí | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|
| F07-N1 | Nhẹ | Bước 2, bước 5, "Phục vụ" so với bảng và đoạn bổ sung | Ba chỗ câu cũ còn mâu thuẫn câu mới: bước 2 "bản cũ thành 'đã thay'" (bảng nói không thêm trạng thái mới); bước 5 "có thể tắt thu thập" (đoạn bổ sung nói không có thu thập tự động); "Phục vụ" ghi VIS-04 (đoạn cuối nói không áp) | Sửa tại chỗ | Mở |
| F07-N2 | Nhẹ | Đoạn "Khoảng trống", "Quyền sử dụng" | Giá trị tác giả tự đặt, không đánh dấu: trạng thái xử lý (mới, đang xử lý, đã xử lý), "được phép dùng có điều kiện"; "tên người bị chặn khi khớp mẫu" không kiểm được (không có cách máy nhận biết tên người); ngưỡng "số lần nhỏ cộng chủ đề cụ thể" chưa nêu | Đánh [Đ] giá trị; thay "tên người" bằng danh sách kiểm của người nhập | Mở |
| F07-N3 | Nhẹ | "Quyết định cần PO"; ví dụ; ĐK 5 | Vẫn "gộp vào Q2… chưa có câu hỏi mới" (Q5 mục 5 đã có); ví dụ An nhập, Bình duyệt trong khi pilot có thể một quản trị viên (REQ: quản trị viên là chủ dự án); [30 giây] của F-07 không có trong Q5 (Q5 chỉ nêu 30 giây của F-03) | Sửa mục PO; thêm [30 giây] F-07 vào Q5 | Mở |

### F-08 (2 Nặng, 3 Nhẹ)
| # | Mức | Vị trí | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|
| F08-N1 | Nặng | Bảng chỉ số, cột "Ca đối chiếu" | Mã LS sai so với Phụ lục B: số chủ đạo gán LS-07 (LS-07 là "đổi cách tính sau khi đã dùng"), số linh hồn, nhân cách, biểu đạt gán LS-08..10 (LS-08 tương thích nguồn, LS-09 không tiêu lượt AI, LS-10 xóa một bản), vị trí hành tinh gán LS-01..05 (LS-05 là Thần số học). Thần số học đúng là **LS-05**. Cột "ca đối chiếu" là phần bắt buộc của bảng CH-02, nên bảng chưa dùng được để kiểm | Sửa: Thần số học LS-05 (kèm LS-12 khi đổi phiên bản quy tắc); chiêm tinh LS-01, 02, 03, 04 | Mở |
| F08-N2 | Nặng | Bảng chỉ số, dòng "Điểm giao Mặt Trăng, góc chiếu" so với Q5 mục 6 | Bảng gọi là "chỉ số phát hành pilot" nhưng liệt kê dòng này ở trạng thái "đề xuất mới, chờ PO" với nguồn "D-03 B (kỹ thuật)"; Q5 mục 6 nói **chưa đưa vào pilot trừ khi PO yêu cầu**. Dev đọc bảng sẽ xây thêm hai chỉ số không có yêu cầu (mở rộng phạm vi); nguồn quy ước là tài liệu kỹ thuật, không phải nghiệp vụ | Chuyển dòng sang "Ngoài pilot, không xây" hoặc xóa; ghi nguồn là yêu cầu | Mở |
| F08-N3 | Nhẹ | Màn hình | Ghi "chọn phương pháp và hệ nhà nằm ở S-09/S-10 [Đ đề xuất bổ sung ux.md]" nhưng `ux.md` mục 11 đã có **S-09b** (chọn phương pháp), **S-10b** (xem hai bản cùng đầu vào, thấy điểm khác, không kết luận "khác biệt nhỏ"). S-10b không thuộc F-08 hay F-09 (không ĐK) | Dùng đúng S-09b, S-10b; thêm ĐK S-10b hoặc giao rõ F-09 | Mở |
| F08-N4 | Nhẹ | ĐK 1, 5 | (a) ĐK 5 mang nhãn [S] nhưng đoạn [P] bên trong nói "PASS cho LS-11": trong bản mẫu LS-11 chỉ là "khách không xem được kết quả riêng, yêu cầu đăng nhập", **không** chứng minh ĐK 8 (HTML, API, SVG, ảnh cho khách không chứa trường sinh); (b) bản mẫu ux.md ghi hiện chỉ vẽ vòng tròn sơ sài, chưa chú giải, chạm xem chi tiết, kiểm ký hiệu chồng nhau, nên PASS ở bản mẫu không bao phủ ĐK 5 (F08-5a..5c); thiếu md5 hai tệp bằng chứng (`index.html` `0f1e7943…`, tệp kết quả `eea6ebac…` lúc rà) | Ghi [P] riêng ở dòng riêng, nêu phần chưa phủ, thêm md5 | Mở |
| F08-N5 | Nhẹ | Đoạn "Ai được lập" | "Thành viên đã đăng nhập" không đánh dấu [Đ], không ĐK (cả khách và đích quay lại sau đăng nhập); thời hạn lưu [Đ] cũng không ĐK | Đánh [Đ], thêm ĐK ngắn | Mở |

### F-09 Hồ sơ: Lĩnh vực, Tâm sự cơ bản, Tổng quan cơ bản (4 Nặng, 3 Nhẹ)
| # | Mức | Vị trí | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|
| F09-N1 | Nặng | Ranh giới; bước 3 so với F-06 "Không bao gồm" | **Vòng tròn sở hữu:** F-09 giao "trò chuyện Tâm sự với AI" cho F-06 ("Tâm sự dùng phiên AI của F-06"), còn F-06 liệt "Tâm sự (F-09)" trong "Không bao gồm". Không ai có: màn S-07 phần trò chuyện, lượt AI và ngân sách của phiên Tâm sự, giới hạn REQ-24 "trong Tâm sự", xem lại hội thoại (REQ-37), xóa phiên Tâm sự (REQ-18) | Chốt chủ: đề xuất F-06 sở hữu phiên (dùng chung S-14, S-15), F-09 chỉ có nhật ký và chọn đoạn; sửa "Không bao gồm" của F-06 | Mở |
| F09-N2 | Nặng | Toàn bản; T-12 | Thiếu REQ-20 cho đường duy nhất Tâm sự → AI: T-12 nêu REQ-32 và đòi (a) lưu nhật ký riêng: không kiểm tra, không chuyển ra ngoài; (b) gửi đoạn cho AI: hiện hỗ trợ; có thông báo trước. F-09 không có ĐK và ví dụ nào; cũng thiếu ĐK phủ định REQ-32 "hệ thống không tự chuyển cả nhật ký" và "nháp không là gửi" (ĐK 2 chỉ nói "không có gói nào gửi AI") | Thêm ĐK T-12 (a), (b), ĐK không có đường gửi cả nhật ký, không tự chọn đoạn | Mở |
| F09-N3 | Nặng | Bước 4; ĐK 4, 5; ví dụ | REQ-31 gồm: chọn hai kết quả, đặt cạnh theo nhãn lĩnh vực, **xem nguồn từng nhận định**, **ghi điều muốn hỏi tiếp** với AI hoặc chuyên gia. ĐK chỉ phủ vế "đặt cạnh", "không kết luận", quyền đối chiếu; "nhận định" không được định nghĩa (pilot không có tổng hợp tự động, nên nhận định là gì và lấy từ đâu: bảng chỉ số, bài kho?), "ghi điều muốn hỏi tiếp" (lưu ở đâu, ai thấy, gửi thế nào) không ĐK. Ví dụ tự mâu thuẫn: Lan "đặt cạnh nhau với nhãn và nguồn" rồi "chưa cho phép đối chiếu nên chỉ thấy lời mời, không thấy bản đối chiếu". Chưa nói hai kết quả **cùng** bộ môn (ví dụ hai hệ nhà) có cần quyền đối chiếu không | Định nghĩa "nhận định"; ĐK cho nguồn và điều muốn hỏi tiếp; sửa ví dụ thành hai ca (cho phép, chưa cho phép) | Mở |
| F09-N4 | Nặng | Phục vụ; so với ma trận hàng F-09 và ux S-11 | Ma trận gán F-09 "lịch sử phiên bản, danh sách kết quả của tôi" và "xem lại bản (REQ-41)"; F-09 không nhắc REQ-41, S-11, danh sách kết quả; F-08 nhắc S-11 nhưng không ĐK (ux mục 11: lịch sử gồm phiên bản đầu vào và các bản kết quả, mở lại đúng bản đã dùng, cảnh báo khi bài, ghi chú, phiên dùng bản này). REQ-33 "quản lý dữ liệu đầu vào, lá số, ... kết quả tư vấn" chỉ có một dòng ở bước 2 | Chia: F-08 sở hữu dữ liệu phiên bản, F-09 sở hữu màn S-08, S-11; thêm ĐK mở lại đúng bản và cảnh báo mục đang dùng | Mở |
| F09-N5 | Nhẹ | ĐK 6 | "biến mất khỏi hồ sơ và khỏi mọi nơi" chồng với F-13 (ngừng hiển thị ngay, hoàn tất ≤ 30 ngày) và F-05 ĐK 3; chủ của thao tác xóa mục nhật ký chưa rõ (F-05, F-09, F-13 cùng có) | Nói "ngừng hiển thị và dùng ngay; hoàn tất theo F-13" | Mở |
| F09-N6 | Nhẹ | "Điều muốn hỏi tiếp", "viết nháp" | "Viết nháp… không là gửi AI": nháp nhật ký có lưu ở máy chủ không? Q1 (F-02) chỉ nói chữ đang gõ khi hết phiên; chưa có dòng danh mục dữ liệu. Thiếu mục "Trường hợp đặc biệt và lỗi" (mất phiên khi viết, lỗi lưu) và "Phân loại nội dung" | Bổ sung | Mở |
| F09-N7 | Nhẹ | Phục vụ | Ghi "VIS-07 (phần hồ sơ)" nhưng không có nội dung (VIS-07 chủ là F-04); thiếu T-13, T-13b (tab ẩn khi tắt P1, hành trình pilot), T-22 (Hồ sơ trên di động) | Bỏ hoặc định nghĩa; thêm T-case | Mở |

### F-10 Chuyên gia: lời mời, hồ sơ, gói, tìm kiếm, tạm ngưng (3 Nặng, 4 Nhẹ)
| # | Mức | Vị trí | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|
| F10-N1 | Nặng | ĐK 9; so với F-03 "Trường hợp đặc biệt" | **Nhãn "Chuyên gia" khi tạm ngưng:** F-03 nói "nhãn giữ nguyên, nội dung theo phạm vi (quyết định F-10/F-12)"; F-10 ĐK 9 nói "nhãn mất khi tạm ngưng theo quyết định F-12"; F-12 không có điều khoản nào. Ba đặc tả đẩy cho nhau, hai câu trả lời ngược nhau | Chốt một quy tắc (đề xuất [Đ]: phản hồi cũ giữ nhãn và theo phạm vi cũ; không nhận phản hồi mới) và ĐK ở một chỗ | Mở |
| F10-N2 | Nặng | Cách hoạt động 1; ĐK 1 | REQ-12: chủ dự án **mời chuyên gia qua email**; REQ-27: "chuyên gia được mời" là sự kiện có thư (tiêu đề chung và liên kết, không dữ liệu riêng, liên kết cũ không thực hiện được hành động hết hiệu lực). F-10 không nói gửi thư, nội dung, ai gửi, liên kết một lần gắn với **email được mời** hay bất kỳ ai mở được (ca "email lạ" nằm ở dữ liệu kiểm thử nhưng không có ĐK), cũng không nêu tạm ngưng báo ai (F-11 có "tạm ngưng" nhưng không báo quản trị viên). Xem X1 | Thêm ĐK thư mời; ràng buộc email; nối bảng sở hữu REQ-27 | Mở |
| F10-N3 | Nặng | Bảng hồ sơ, ĐK 3 | Rò rỉ ra khách: ĐK 3 chỉ kiểm các **trường hệ thống** (email, điện thoại, lịch, liên kết họp). Hồ sơ có nhiều ô chữ tự do (kinh nghiệm, thế mạnh, phong cách, phạm vi tư vấn, tên gói) công khai cho khách; chuyên gia có thể gõ email hoặc số điện thoại riêng vào đó, đúng điều REQ-11 cấm. Không có cảnh báo, chặn mẫu hay mục trong danh sách kiểm khi quản trị viên **bật** hồ sơ (CON-11) | Thêm danh sách kiểm khi bật (không email, điện thoại, URL phòng họp trong chữ), nhắc khi nhập; ĐK có ca chữ chứa email | Mở |
| F10-N4 | Nhẹ | Bước 5; ĐK | "Khôi phục: bật lại" không nói REQ-26/50d: khôi phục không tự khôi phục quyền đọc, không mở lại nghĩa vụ; không có ĐK khôi phục | Thêm ĐK, trỏ F-11 | Mở |
| F10-N5 | Nhẹ | ĐK 7; bảng gói | Quy tắc mới không đánh dấu: giá > 0 (chặn 0, trong khi REQ-42 "chuyên gia tự đặt giá"), tên gói tối đa 100, thời lượng tối thiểu (dữ liệu có 15); giá trị "hình thức tư vấn", đơn vị "thời hạn trả" chưa liệt kê; chưa nói gói quan hệ nhiều người **không** có (REQ-42) | Đánh [Đ], liệt kê | Mở |
| F10-N6 | Nhẹ | Cách hoạt động 3; ĐK 4 | Tìm kiếm "theo bộ môn, tên, giá": khớp tên thế nào (một phần, không dấu), giá là khoảng hay sắp xếp, thứ tự mặc định (công bằng giữa chuyên gia), rỗng thì hiện gì: không kiểm được | Nêu | Mở |
| F10-N7 | Nhẹ | Ranh giới | "F-14 danh sách số liệu chuyên gia (đã mời, đã kích hoạt, có hành động)": F-10 không nêu sự kiện lời mời, bật hồ sơ phải ghi; F-14 không nhận (X8) | Gán sự kiện | Mở |

### F-11 Đặt lịch, xác nhận, bàn giao, thư (7 Nặng, 2 Nhẹ)
| # | Mức | Vị trí | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|
| F11-N1 | Nặng | ĐK 13; Phục vụ | **REQ-13 là P0** và ghi "pilot có báo vắng và quản trị viên ghi nhận thủ công": một bên báo, mốc 15 phút từ giờ hẹn với phiên ≥ 30 phút, phiên ngắn hơn chờ nửa thời lượng; một bên báo chưa đủ kết luận nếu bên kia phản đối; không tự phạt. F-11 đẩy sang "REQ-44 (P1)" và ĐK 13 [B], không viết gì về vắng mặt tối thiểu; cũng thiếu điều kiện cho trạng thái "Không diễn ra do vắng mặt" (chỉ khi có căn cứ) và "Đã hủy" (lý do bắt buộc), hủy rồi đặt lại. Ma trận gán "vắng mặt tối thiểu" cho F-11 | ĐK cho báo vắng tối thiểu, mốc 15 phút và nửa thời lượng, ghi nhận thủ công ở S-43; ĐK hủy | Mở |
| F11-N2 | Nặng | ĐK 5, 6, 9; Phục vụ chỉ nêu T-08a, T-08b | Thiếu hẳn T-01, T-02, T-03 (chỉ có ĐK 2 chung), T-04, T-05, T-06 (ví dụ 15h ngày 10, gói 24 giờ, hạn giao 15h ngày 11, hạn phản đối 17h ngày 17), T-07: **kết luận phản đối** (đã diễn ra thì giữ hạn gốc; không diễn ra thì "Không diễn ra do vắng mặt" khi có căn cứ, còn lại "Đã hủy" kèm lý do và bàn giao "Không áp dụng"; chưa đủ căn cứ giữ "Cần kiểm tra"; bản tổng kết đã giao không bị xóa; lịch đang phản đối **không tính vào phiên đã diễn ra, báo cáo riêng**) | Thêm ĐK mỗi ca, trích đúng số liệu của REQ-14 và Phụ lục B | Mở |
| F11-N3 | Nặng | Toàn bản; so với F-06 bước 8 | REQ-20 liệt "yêu cầu đặt lịch" là kênh phải kiểm dấu hiệu đáng lo ở lần gửi (T-12: lưu riêng không kiểm, gửi thì kiểm; thông báo trước; độc lập quyền AI; không chuyển nội dung cho quản trị viên **hay chuyên gia** trước khi người dùng gửi). F-06 nói "các kênh khác ở F-04, F-11"; F-11 không có | Thêm ĐK (dùng thành phần dùng chung của F-06) | Mở |
| F11-N4 | Nặng | Bước 1; ĐK 4; ví dụ | REQ-07 đích "yêu cầu đặt lịch đính kèm ghi chú" (bảng đích F-05 gán xem trước cho F-11; S-21 "ghi chú đính kèm") không có bước và ĐK; ví dụ trộn hai việc khác nhau: **đính kèm ghi chú vào yêu cầu** (REQ-07, REQ-51: quyền trích, bản nháp cũ) và **chia sẻ dữ liệu hồ sơ cho buổi** (REQ-26, REQ-45): "chọn chia sẻ ghi chú G1 và kết quả cr-000101". T-14, T-20 chỉ nhắc "phần chuyên gia" | Tách hai khối; thêm ĐK ghi chú đính kèm | Mở |
| F11-N5 | Nặng | Bước 8; ĐK 10 | Thư REQ-27 phủ thiếu: không có (a) báo quản trị viên khi tạm ngưng (bước 8 chỉ chuyên gia và người dùng), (b) "đổi lịch = hủy và đặt lại = hai thông báo", (c) **mở liên kết cũ phải đăng nhập, kiểm tra lại quyền và trạng thái, không thực hiện hành động đã hết hiệu lực (T-05)**, (d) báo người hỏi khi có câu trả lời hoặc phản hồi (REQ-27; REQ-36 là P1 nhưng "có câu trả lời" cho câu hỏi cộng đồng đang bật), (e) câu hỏi cộng đồng gửi tới chuyên gia báo chuyên gia. Ranh giới nói F-11 sở hữu "REQ-27 cho mọi sự kiện, gồm thư của F-04" nhưng bước 8 liệt kê chỉ sự kiện lịch. ĐK 10 thêm "không chứa đường dẫn phòng họp": chặt hơn REQ-27 (hợp lý, nhưng không đánh dấu [Đ]). Xem X1 | Bảng sự kiện đầy đủ REQ-27 với chủ, ĐK T-05 | Mở |
| F11-N6 | Nặng | ĐK 8 | ĐK 8 chỉ liệt kê "(T-08a, T-08b)" mà không viết kết quả mong đợi. Thiếu: không cho **nộp nội dung** kể cả từ ghi chép ngoài; báo đúng nhóm người dùng ảnh hưởng và **không báo nợ** cho người đã nhận bản giao; mốc 48 giờ giữ nguyên nếu đã "Cần xử lý"; khôi phục không tự khôi phục quyền; cấp lại quyền tối thiểu theo yêu cầu mới, giữ hạn giao gốc và lịch sử trễ; "Kết thúc không bàn giao" (lý do bắt buộc) khác "Không áp dụng"; không suy ra giao dịch hoặc hoàn tiền; mẫu số Service Quality | Viết kết quả từng ca | Mở |
| F11-N7 | Nặng | Phục vụ; ĐK 6 | **Bàn giao bình thường (T-23, REQ-14):** nhập và gửi tổng kết, ghi thời điểm giao lần đầu, ghi phiên bản lá số đã dùng (REQ-41), người dùng xem, lưu thành ghi chú, hỏi tiếp, xóa (S-23), chuyên gia không giữ bản sao vô thời hạn, "ghi chú tự viết của người dùng không thay bàn giao", "bàn giao trễ vẫn là trễ". S-23 có trong Phục vụ nhưng không ĐK | Thêm ĐK theo T-23 | Mở |
| F11-N8 | Nhẹ | Bước 6; Phân loại; "Quyết định cần PO" | "[48 giờ]" đặt ngoặc vuông như tham số đề xuất, trong khi mục PO nói "đã nằm trong yêu cầu" (đúng: REQ-50d). Thiếu quy tắc nhỏ: ai và khi nào được đánh dấu "Đã diễn ra" (trước giờ kết thúc?), múi giờ khung giờ, khung đã qua, kiểm tra đường dẫn phòng họp (https), hạn hủy | Bỏ ngoặc; bổ sung [Đ] | Mở |
| F11-N9 | Nhẹ | Màn hình; Phục vụ | Thiếu S-30 (chuyên gia đăng khung giờ); Phục vụ có REQ-43, REQ-44 (P1 "chỉ khi bật") dễ bị đọc như phạm vi; REQ-38 chỉ là câu ở bước 9, không ĐK | Thêm S-30; ghi rõ ngoài pilot | Mở |

### F-12 Báo cáo, kiểm duyệt (3 Nặng, 2 Nhẹ)
| # | Mức | Vị trí | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|
| F12-N1 | Nặng | Ví dụ; bảng "Báo cáo"; bước 1 | Ví dụ mở đầu "**Khách** Nam báo cáo phản hồi R1", trong khi bảng và bước 1 nói chỉ thành viên đăng nhập báo cáo, khách tới S-27 [Đ]. Dữ liệu kiểm thử "Mẫu: báo R1" dùng ca này. Ca mẫu chạy ngược quy tắc đề xuất của chính đặc tả | Sửa ví dụ (Nam là thành viên) hoặc đổi quy tắc và hỏi PO | Mở |
| F12-N2 | Nặng | Bước 3, 4; ĐK 4, 5 | REQ-17: "người bị xử lý được báo lý do" (cả ẩn, xóa, **khóa tài khoản**); REQ-27: nội dung bị ẩn hoặc xóa thì báo tác giả. F-12 không nêu kênh (thư? trong ứng dụng?), nội dung thư (chỉ tiêu đề chung và liên kết), và khi khóa tài khoản thì bước 4 và ĐK 5 buộc "thông báo như sai mật khẩu" (F-02 #8): người bị khóa không có đường nào biết lý do. Hai quy tắc xung đột | Chốt kênh (thư có liên kết, chỉ đọc được lý do sau khi xác thực, hoặc màn riêng khi cố đăng nhập có phân biệt), đặt vào bảng REQ-27 | Mở |
| F12-N3 | Nặng | Ranh giới; so với F-03 "Trạng thái bị rút" | F-03 nói chủ bài thấy "thông báo trạng thái ở hồ sơ (F-12, F-13)" khi nội dung bị ẩn hoặc xóa; F-12 không có màn, ĐK nào cho tác giả (thấy gì của nội dung mình, thấy lý do, quyền sửa hay không, kháng nghị là "không bao gồm" nên chỉ còn xem). Cùng chỗ với F10-N1 (nhãn chuyên gia) | Thêm mục "Người bị xử lý thấy gì" và ĐK | Mở |
| F12-N4 | Nhẹ | ĐK 3; bảng "Nhật ký" | Thiếu ĐK: nhật ký (có trong bảng, không kiểm), "bộ nhớ đệm, bản xem trước liên kết, chỉ mục do CAT kiểm soát mất hiệu lực" (REQ-18, F-03 ĐK 18 có; F-12 không), lá số (REQ-17 liệt kê lá số), mở khóa tài khoản, và vế T-09 "nếu B bị gỡ vì vi phạm thì theo quyết định kiểm duyệt" | Bổ sung | Mở |
| F12-N5 | Nhẹ | ĐK 6; dữ liệu "Lệch quyền" | "Quản trị viên đổi được tên hiển thị" là quyền mới không có trong REQ-17 và không đánh dấu [Đ]; "tác giả sửa hoặc xóa trong lúc đang xử lý: kết quả xác định" không nêu kết quả | Đánh [Đ], viết kết quả | Mở |

### F-13 Xóa dữ liệu, tài khoản (4 Nặng, 1 Nhẹ)
| # | Mức | Vị trí | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|
| F13-N1 | Nặng | Phục vụ; ĐK | **T-11 và phần vận hành của CON-04:** "lịch vận hành không còn tên, liên kết họp, ghi chú, tổng kết hay dữ liệu liên kết ngược, trừ ngoại lệ có căn cứ và được duyệt" (nhật ký bảo mật, thống kê ẩn danh thật sự, dữ liệu lịch đã loại nhận dạng, nghĩa vụ lưu theo quy định; "chỉ ẩn tên không phải ẩn danh"). F-13 không nêu T-11, REQ-14, REQ-26, và không ĐK | Thêm ĐK T-11 và danh mục ngoại lệ chờ PO | Mở |
| F13-N2 | Nặng | Ranh giới ("Dev chọn"); ĐK | CON-04 có ba việc tách riêng (thu hồi quyền, xóa dữ liệu, xử lý bản đã gửi ra ngoài: nhà cung cấp AI, chuyên gia), điều kiện khôi phục từ sao lưu phải áp dụng lại mọi xóa trước khi mở lại, danh mục dữ liệu trình PO trước khi dùng dữ liệu thật. F-13 giao toàn bộ cho Dev mà không có điều kiện nghiệp vụ nào kiểm được (ví dụ: khôi phục thử rồi kiểm mục đã xóa không hiện lại) | Thêm ĐK khôi phục và bản đã gửi ngoài; nêu phụ thuộc danh mục | Mở |
| F13-N3 | Nặng | Ví dụ; ĐK 1..8 | REQ-18 liệt kê năm đối tượng: lá số, **ghi chú**, lịch sử AI, **Tâm sự**, tài khoản. ĐK của F-13 không có ghi chú và Tâm sự (đẩy sang F-05, F-09, nhưng F-05 ĐK 3 và F-09 ĐK 6 cũng nói "xóa": ba chỗ không rõ ai kiểm hậu quả). **Xóa lá số đã dùng trong bài công khai, phiên AI, buổi tư vấn đã chia sẻ:** ví dụ "Lan xóa lá số cr-000101 … bài A" lẫn hai việc (xóa lá số, xóa bài); phần lá số kèm bài và quyền chuyên gia đang đọc chưa có quy tắc | ĐK mỗi đối tượng; quy tắc cho lá số đang dùng; phân vai F-05, F-09, F-13 | Mở |
| F13-N4 | Nặng | Bước 4; ĐK 5 | "Hồ sơ chuyên gia xử lý riêng" không chủ, không ĐK: tài khoản **chuyên gia** xóa (lịch, bàn giao còn nợ, tổng kết đã giao nằm ở người dùng; REQ-14 chuyên gia không giữ bản sao); tài khoản **người dùng** có buổi chưa diễn ra hoặc nợ tổng kết: "hủy lịch (F-11)" chỉ có ở F-13, F-11 không có ĐK tương ứng; "báo chuyên gia" bằng gì (REQ-27 không liệt kê sự kiện này) | Thêm mục xóa tài khoản chuyên gia; ĐK hai chiều F-11 | Mở |
| F13-N5 | Nhẹ | Bảng; thông điệp; ĐK 7 | "[30 ngày]" đặt ngoặc vuông dù đã duyệt (CON-04); "Không tìm thấy" (ví dụ) khác chữ chuẩn S-28 "Nội dung không khả dụng"; VIS-04 (phần xóa) ở Phục vụ không có ĐK; "xóa hai lần: kết quả xác định" không nêu kết quả | Sửa | Mở |

### F-14 Hạn mức, ngân sách AI, đo lường (2 Nặng, 3 Nhẹ)
| # | Mức | Vị trí | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|
| F14-N1 | Nặng | Bảng "Ngân sách"; ĐK 3, 4; Phục vụ cite T-16 | CON-14: **35 USD cho chat và 15 USD dự phòng, không tự chuyển dự phòng sang chat**; kiểm cả hạn mức nhóm lẫn tổng trước mỗi lần gọi, chi phí đã dùng, phần dành cho yêu cầu đang chạy, chi tối đa lần gọi mới; theo dõi riêng chi phí Agent phát triển và chi phí AI người dùng. F-14 chỉ có một trần "50 USD" (ví dụ "chạm 50% của 50 USD"), không có nhóm 35/15, không có ĐK T-16 dù Phục vụ nêu T-16..T-19, không nói cảnh báo 50/75/90% tính trên nhóm nào, không có ĐK cho việc ghi chi phí khi mất kết nối (T-17 chỉ trong dữ liệu kiểm thử) | Thêm nhóm, ĐK T-16, T-17, cảnh báo theo nhóm và tổng | Mở |
| F14-N2 | Nặng | Cách hoạt động 3, 4; ĐK 5, 6 | Phụ lục A có 14 chỉ số, mỗi chỉ số có công thức, mẫu số, sự kiện nguồn riêng. F-14 chỉ viết "theo Phụ lục A": ĐK 5 "đúng công thức và mẫu số" không kiểm được từng chỉ số; không có bảng chỉ số, sự kiện, tính năng sinh sự kiện (F-02 đăng ký, F-04 đăng câu hỏi và đánh dấu hữu ích, F-05 lưu ghi chú và hỏi tiếp từ ghi chú, F-08 lưu kết quả lá số, F-10 mời và bật, F-11 lịch và bàn giao; Phục vụ chỉ nêu F-01, F-06, F-10, F-11). Quy tắc riêng bị bỏ: Expert Supply báo ba số; Consultation loại "Cần kiểm tra"; Service Quality mẫu số gồm buổi đã đến hạn chưa giao; Community 48 giờ; Activation 7 ngày; D7 theo ngày lịch; North Star. Thêm: "sự kiện không nội dung, **không mã bài**" suy rộng từ F-01 #15 (chỉ nói về `user_active`) mâu thuẫn chỉ số Community (cần nối phản hồi với câu hỏi) và AI Quality (cần nối đánh giá với câu trả lời): mã nội bộ không phải nội dung riêng tư. Xem X8 | Bảng chỉ số, sự kiện, chủ; ĐK từng chỉ số; sửa câu "không mã bài" | Mở |
| F14-N3 | Nhẹ | Phục vụ, Ranh giới; ma trận REQ-12 | Ma trận gán REQ-12 "bật hoặc ngưng là thao tác quản trị" cho F-14; F-14 không có; F-10 sở hữu. S-40 (mời, bật, tạm ngưng) không ở F-14 | Sửa ma trận (C2) | Mở |
| F14-N4 | Nhẹ | Bảng; ĐK 1, 3 | Chưa nêu: cấp thêm lượt dùng trong ngày hay cộng dồn, có hết hạn không, giới hạn mỗi người; hai quản trị cấp đồng thời; kênh cảnh báo ngân sách (REQ-27 không liệt kê thư này); "đúng một lần mỗi mức mỗi tháng" (nếu chi phí giảm rồi tăng lại?) | Nêu hoặc [Đ] | Mở |
| F14-N5 | Nhẹ | ĐK 9 | CON-10 và T-22: nêu trang Hồ sơ trên di động, p75 so với trung bình; ĐK 9 không viện T-22 | Thêm tham chiếu | Mở |

---

## 3. Vấn đề liên đặc tả (cần sửa đồng bộ)

| Mã | Mức | Chủ đề | Các bên | Vấn đề | Đề xuất chủ sở hữu |
|---|---|---|---|---|---|
| X1 | Nặng | Sự kiện thư REQ-27 | F-02, F-04, F-10, F-11, F-12, F-13, F-14 | REQ-27 liệt kê 11 loại sự kiện. Phân phối hiện tại: F-02 (thư tài khoản, ngoài danh sách REQ-27), F-11 (lịch, bàn giao, tạm ngưng nhưng thiếu quản trị viên và đổi lịch), còn **chuyên gia được mời** (F-10 không nêu), **nội dung bị ẩn hoặc xóa → báo tác giả** (F-12 không nêu), **có câu trả lời → báo người hỏi** và **câu hỏi cộng đồng gửi tới chuyên gia** (F-04 "không bao gồm thông báo thư", F-03 "tính năng riêng") không ai nhận. "Tính năng thông báo thư riêng" mà F-03, F-04 nhắc không tồn tại; F-11 nhận "mọi sự kiện" nhưng chỉ viết sự kiện lịch | F-11 giữ một bảng sự kiện (sự kiện, người nhận, tính năng phát, ĐK T-05); các tính năng phát sự kiện chỉ ghi "phát sự kiện X" |
| X2 | Nặng | Tham số và quyết định PO | F-03..F-14, `quyet-dinh-can-po-vong-5.md`, ma trận | Q5 chỉ bao phủ F-03..F-08. Tham số của F-09..F-14 ([10000] nhật ký, [7 ngày] lời mời, [2000] hồ sơ, [10..500] lý do báo cáo, chữ "XÓA", hiệu lực đổi hạn mức, thời hạn khóa, "khách có báo cáo được không") ghi "gộp gói Q5" nhưng Q5 không có; PO không có chỗ duyệt. Trong F-03..F-08 các mục "Quyết định cần PO" vẫn trỏ Q2 (F-03, F-04, F-05, F-07), Q4 (F-06), CH-02 (F-08) thay vì Q5. Q5 còn thiếu danh sách cụm đáng lo và chữ hỗ trợ khẩn cấp theo quốc gia (F06-10), và câu về ngữ cảnh phiên (F06-N1) | Cập nhật Q5 (giữ tối đa năm câu: gộp tham số thành một câu, thêm F-09..F-14 vào mục 2); sửa các mục "Quyết định cần PO" |
| X3 | Nặng | Nhãn "Chuyên gia" khi tạm ngưng | F-03, F-10, F-12 | Ba bên đẩy nhau, hai câu trả lời ngược (F10-N1, F12-N3, F03-11) | F-10 |
| X4 | Nặng | Phiên Tâm sự với AI | F-06, F-09 | Vòng tròn sở hữu (F09-N1) | F-06 sở hữu phiên |
| X5 | Nặng | REQ-07 bảng đích | F-04, F-05, F-06, F-11, ma trận | Bảng đích có ở F-05, F-06 có ĐK; **F-04 và F-11 không có bước, ĐK** (F04-N1, F11-N4); ma trận hàng REQ-07 còn ghi "chưa chia rõ" | Thêm ĐK ở F-04, F-11; sửa ma trận |
| X6 | Nặng | REQ-20 kênh gửi | F-04 (có), F-06 (có), F-11 (thiếu), F-09 (thiếu), F-10 (không có kênh) | T-12 áp cho Tâm sự và đặt lịch; hai nơi chưa có ĐK (F09-N2, F11-N3). Kênh "câu hỏi tìm hiểu dịch vụ" (REQ-43) ngoài pilot, hợp lý | F-06 giữ thành phần chung |
| X7 | Nặng | Hiệu lực thu hẹp "ngay" so với [30 giây] | F-03, F-04, F-05, F-07, F-12, REQ-04, REQ-18 | Ba cách nói: "ngay", "lần xem kế", "không quá [30 giây]"; chỉ F-03 có ngưỡng, chỉ F-03 và F-07 được đánh [Đ] (F03-N6, F05-N4) | F-03 giữ định nghĩa, các bên trỏ về |
| X8 | Nặng | Sự kiện đo | F-01 #15, F-03 ĐK 21, F-05 ĐK 21, F-06 ĐK 9, F-14 | "Không nội dung hoặc mã bài" lấy từ F-01 #15 (riêng `user_active`) bị suy rộng; Phụ lục A cần liên kết sự kiện cùng một câu hỏi hoặc câu trả lời. Sự kiện "hỏi tiếp từ ghi chú" (F-05 ĐK 21), "lưu kết quả lá số", "đăng câu hỏi" chưa có trong F-14 (F14-N2) | F-14 giữ danh mục sự kiện, các bên dẫn |
| X9 | Nặng | Danh sách trường công khai của lá số (LS-11, VIS-05) | F-03, F-04, F-08 | Vòng tròn: F-04 và F-03 đẩy cho F-08, F-08 nhận sở hữu nhưng chưa viết danh sách ("ảnh chia sẻ" cũng chưa rõ) (F04-4, F08-8) | F-08 viết bảng trường, ĐK |
| X10 | Nặng | Xóa dữ liệu | F-05 ĐK 3, F-09 ĐK 6, F-11, F-13 | Ba chỗ cùng nói "xóa"; F-13 không có ghi chú, Tâm sự; tài khoản chuyên gia, hủy lịch hai chiều với F-11; chữ thông báo (F13-N3, F13-N4, F13-N5) | F-13 giữ hậu quả và thời hạn; F-05, F-09 chỉ thao tác |
| X11 | Nhẹ | Tìm kiếm Cộng đồng | F-03, F-04 | Q5 mục 1 mặc định không có; ĐK 4, 8 (F-03) và ĐK 6 (F-04) còn kiểm "tìm kiếm" không điều kiện (F03-N5, F04-N4) | |
| X12 | Nhẹ | Mẫu và nhãn | F-03..F-14 | Mức [P]/[S]/[B] khác [A] của F-01 (R-04 X11 chưa giải quyết); F-09..F-14 không có mục "Trường hợp đặc biệt và lỗi" riêng, F-09 thiếu "Phân loại nội dung"; không đặc tả nào có ĐK cho CON-01, CON-02 (trừ F-08 ĐK 5 ở 390 px và 1280 px) | Thống nhất |
| X13 | Nhẹ | S-code | F-08, F-11, ux.md | S-09b, S-10b có ở ux.md nhưng không tính năng nào gán; S-30 không ở F-11; S-11 gán F-08 trong spec nhưng F-09 trong ma trận (F09-N4) | |

---

## 4. Phủ yêu cầu (Phạm vi C): ma trận `design/ma-tran-phu-mvp.md`

**Kiểm tự động:** cả 51 REQ và 17 CON đều có một dòng ở mục 2 của ma trận (không thiếu dòng). Các dòng REQ-15, 28, 36, 43, 44, 48, 49 đúng là "—" (ngoài pilot) và không dòng nào trong F-09..F-14 xây chúng. Dòng REQ-31, 32, 34, 47 đúng là "có (PO chọn)". Phần dưới là dòng **sai, lạc hậu, hoặc thiếu chủ**.

| # | Mức | Dòng ma trận | Vấn đề | Việc cần làm |
|---|---|---|---|---|
| C1 | Nặng | Mục 1 (bảng tính năng) và mục 4 | Cột "Trạng thái đặc tả" lạc hậu: F-03, F-04 "bản 1"; F-05..F-14 "chưa soạn" (nay F-05..F-08 bản 2, F-09..F-14 bản 1). Mục 4: "Đã soạn bản 1: F-03. Đang làm: F-04. Tiếp theo: F-05, F-05, ..." (lỗi chép đôi); ghi chú cuối "F-09..F-14 chưa soạn". Dễ làm người đọc tin F-09..F-14 không tồn tại hoặc F-13 "chưa có chủ" | Cập nhật toàn bộ; ghi R-05 |
| C2 | Nặng | REQ-12 | Gán F-14 "bật hoặc ngưng là thao tác quản trị"; F-10 spec tự sở hữu bật và tạm ngưng (S-40), F-14 không có | Sửa ma trận về F-10 (hoặc thêm vào F-14) |
| C3 | Nặng | REQ-27 | Chỉ "F-11 (thư lịch, bàn giao), F-02 (thư tài khoản)"; thiếu chủ cho mời chuyên gia, ẩn hoặc xóa → báo tác giả, trả lời → báo người hỏi (X1) | Thêm bảng sự kiện |
| C4 | Nặng | REQ-07 | Ghi "chưa chia rõ, PO duyệt thứ tự ở câu hỏi vòng 5": nay F-05 có bảng; F-04, F-11 chưa có ĐK | Cập nhật khi F-04, F-11 sửa |
| C5 | Nặng | REQ-41 và F-09 | Dòng "REQ-40, 41: F-08, xem lại bản ở F-09": F-09 không nhận (F09-N4) | Gán rõ S-08, S-11 |
| C6 | Nhẹ | REQ-38 | "F-06, F-05" nhưng F-11 spec nhận REQ-38 (bước 9) và REQ-38 chỉ có nhãn tách lời chuyên gia khi lưu (F-05) hoặc diễn giải (F-06) hoặc bàn giao (F-11) | Thêm F-11; chọn một chủ cho ĐK "lời gốc giữ nguyên" |
| C7 | Nhẹ | CON-09 | Chỉ F-07, F-06; nhãn "ý kiến cộng đồng" ở Cộng đồng (F-03) và nguồn ghi chú (F-05) chưa gán (F03-N2) | Thêm hoặc ghi rõ phạm vi |
| C8 | Nhẹ | CON-11 | Chỉ F-12, F-07; nay còn F-05 (ghi chú), F-09 (Tâm sự), F-11 (lịch tối thiểu), F-10 (CON-11 bật hồ sơ) | Thêm |
| C9 | Nhẹ | CON-01, CON-02 | "Mọi tính năng, kiểm ở bản mẫu và nghiệm thu": không đặc tả F-03..F-14 nào có ĐK (X12) | Ghi cách kiểm một lần |
| C10 | Nhẹ | CON-10 | F-14 nhận đúng; T-22 không được viện | |
| C11 | Nhẹ | REQ-33 | "F-08 (tính), F-09 (hiển thị theo lĩnh vực)": F-09 chỉ có một dòng (F09-N4) | |
| C12 | Nhẹ | Ca kiểm Phụ lục B | **Chưa có tính năng nào viện:** T-01, T-02, T-03 (riêng lẻ), T-04, T-05, T-06, T-07, T-11, T-12 phần Tâm sự và đặt lịch, T-13, T-13b, T-22, T-23. Ngoài ra S-09b, S-10b, S-30 (F-11) không có chủ. Ma trận không có bảng "ca kiểm → tính năng" nên không phát hiện được | Thêm bảng T-VIS-LS → tính năng |
| C13 | Nhẹ | Mục 3 "Khoảng trống" | Mục 1 và 2 còn viết "chưa có chủ" cho F-13, F-10, F-11 | Sửa |

Ghi chú: ma trận không cần thêm F-15; mọi khoảng trống tìm được nằm trong các dòng trên.

---

## 5. Điểm dành cho tác giả khi sửa (thứ tự ưu tiên gợi ý)

1. Sửa ba ca mẫu sai trước vì Dev sẽ lấy làm chuẩn: F03-N1 (số đếm R4), F05-N1 (phản hồi Chỉ mình tôi), F12-N1 (khách báo cáo).
2. Chốt các vòng tròn sở hữu: X3 (nhãn chuyên gia tạm ngưng), X4 (Tâm sự với AI), X9 (danh sách trường công khai), X1 (sự kiện thư).
3. Viết kết quả mong đợi cho T-case thiếu trong F-11 (T-01..T-08, T-23), F-13 (T-11), F-09 (T-12), F-14 (T-16).
4. Cập nhật `quyet-dinh-can-po-vong-5.md` (X2, F06-N1, F06-10) và ma trận (mục 4).
5. Xóa hoặc đánh dấu "đã thay" các câu cũ mâu thuẫn trong F-03, F-05, F-07 (mẫu lặp lại ở đầu báo cáo).

## Việc tôi không kiểm
- Không đánh giá tính đúng chuyên môn chiêm tinh hay thần số học (kể cả danh sách chỉ số và quy tắc Y, 11/22/33).
- Không đối chiếu từng dòng của `data.md`, `security.md`, `delivery.md`, `traceability.md`, `ai-and-calc.md`, `D-05`; vì thế điểm F06-7 ("bộ 50 ca" chất lượng AI) và danh mục dữ liệu CON-04 dựa vào tham chiếu của R-04 và `requirements.md`.
- Không chạy bản mẫu hay bộ kiểm thử nào; số đếm 12/12 và PASS của F-08 chỉ đối chiếu với tệp kết quả đã lưu, không chạy lại.
- Không rà F-01 và F-02 (ngoài các chỗ F-03..F-14 dẫn tới).

Báo cáo này không thay thế duyệt của PO và không đặt trạng thái "Chủ dự án chấp nhận" cho bất kỳ đặc tả hay phát hiện nào.

# R-08 Rà soát độc lập lần 3: F-07 (bản 4), F-11, F-13 (bản 3) và F-02 (bản 5), F-03, F-04, F-05 (bản 3)

**Ngày:** 2026-12-21. **Người rà:** AI (vai Product/BA/QA nghiệp vụ). **Không phải duyệt của PO.** Tôi chỉ đọc và viết báo cáo này; không sửa đặc tả, không chạy bản mẫu, không commit.

## 0. Tệp đã đọc và không kiểm gì

**Đã đọc trực tiếp (toàn văn):** `features/F-02`, `F-03`, `F-04`, `F-05`, `F-07`, `F-11`, `F-13`; `design/tra-loi-po-vong-6-7.md`; `changes/lich-su-review/CAT_Review_06_MVP_Handover.md` (mục 1 Q1..Q5, mục 2, mục 3); `reviews/R-07-spec-F-06-F-14.md` (bảng kết luận, các mã F-07-R7-1..5, F11-N4, F13-N4, các Nhẹ liên quan F-11/F-13/F-07).
**Đã đọc có chọn lọc:** `reviews/R-03-spec-F-02.md` (dòng #35, #43..#52 và bảng trạng thái lần 3); `reviews/R-05-spec-F-03-F-14.md` (bảng F-03..F-05, F03-N*, F04-N*, F05-N*, X5, X7, X11); `design/quyet-dinh-can-po-vong-5.md` (Q3, Q4); `requirements.md` (REQ-04, REQ-18, REQ-23, CON-04, CON-12 qua tìm kiếm); `design/ux.md` (chỉ dòng S-24, S-27, S-28); `features/F-06` (chỉ các dòng nhắc Q5, 30 giây, 6 lượt, hạn chế đăng); đầu và vài dòng của `prototype/screens/f02-ket-qua.txt`.
**Không kiểm:** không chạy bản mẫu `prototype/f02.html` hay bộ kiểm thử; không tính lại mã băm; không đối chiếu `data.md`, `security.md`, `traceability.md`, `ma-tran-phu-mvp.md`; không đọc F-06, F-08..F-10, F-12, F-14 ngoài các dòng nêu trên; không đối chiếu `ux.md` đầy đủ với danh sách màn mới của F-02. Với F-03..F-05 tôi chỉ kiểm phần đổi vòng này và các Nặng R-05 tôi gặp lại khi đọc; không rà lại toàn bộ R-04/R-05.

## 1. Kết luận từng mã còn mở (F-07, F-11, F-13)

| Mã | Mức cũ | Kết luận | Trích dẫn từ văn bản hiện tại |
|---|---|---|---|
| F-07-R7-1 | Nặng | **Đã sửa** | Ví dụ: kb-004 "An tự duyệt biên tập ... thành v1 đã duyệt và hiện cho người dùng"; kb-003 "hệ thống **chặn** vì chưa có bằng chứng người rà chuyên môn; kb-003 **ở nháp v1**". ĐK 3: bài "Có" thiếu bằng chứng "thì **giữ ở nháp**". Một mô hình: duyệt bị chặn thì bản vẫn là nháp, không còn "đã duyệt mà ở nháp". Còn sót Nhẹ: F-07-R8-1 |
| F-07-R7-2 | Nặng | **Đã sửa** | ĐK 3: tiêu chí "bài nêu **quy tắc tính hoặc khẳng định chuyên môn riêng** (không chỉ vì có nhãn) là Có; bài giới thiệu chung có nhãn 'chung' có thể là Không"; ĐK 3 "Nhãn phương pháp vẫn bắt buộc khi duyệt (ĐK 10) và nhãn 'chung' hợp lệ". kb-004 (nhãn "chung", "Không") khớp tiêu chí. Hệ quả pilot xem F-07-R8-3 |
| F-07-R7-3 | Nhẹ | **Còn Mở** | "bằng chứng (tên người rà, ngày, ghi chú)" và "Bình (rà chuyên môn)": vẫn không nói ai nhập bằng chứng, kiểm bằng cách nào; "Quyết định cần PO" không hỏi |
| F-07-R7-4 | Nhẹ | **Sửa một phần** | ĐK 3 nằm trong khối có [Đ] ở trường và tiêu chí, nhưng câu "Hủy duyệt = đưa bản đã công bố về nháp" và "đổi Không→Có sau duyệt: bài về nháp" không có [Đ] riêng; không nói người dùng và AI thấy gì ngay sau đó (khác ĐK 5 cho thu hồi) |
| F-07-R7-5 | Nhẹ | **Còn Mở** | "Phân loại nội dung": "đề xuất chờ PO = ..., [30 giây], nhãn phương pháp; Dev chọn = lưu phiên bản, nhật ký, **bộ nhớ đệm**" trong khi ĐK 5 "pilot không dùng bộ nhớ đệm nội dung khách". "Câu hỏi mới cho PO: không có; còn chờ PO: ..." vẫn tự mâu thuẫn |
| F11-N4 | Nặng | **Đã sửa** | Ví dụ: "làm **hai việc riêng**: (a) đính kèm ghi chú G1 ... (b) chia sẻ cho buổi này kết quả cr-000101"; ĐK 4: "(a) **Ghi chú đính kèm** (S-21) ... (b) **Chia sẻ dữ liệu hồ sơ cho buổi** ... (F11-4a..4d; T-14, T-20 phần chuyên gia)"; mục 13 tách hai khối, "Đích 'yêu cầu đặt lịch' chọn ở F-05, F-11 nhận và kiểm lại". Còn xung đột với F-05 về quyền: F-05-R8-1; còn Nhẹ F-11-R8-1 |
| F-11-R7-1 (Nhẹ) | Nhẹ | **Đã sửa (căn cứ PO)** | Mục 10 "mốc 15 phút từ giờ hẹn với phiên ≥ 30 phút, phiên ngắn hơn chờ nửa thời lượng", ví dụ 20 phút → 10, 60 phút → 15. Khớp handover mục 3 (PO): "Giữ mốc 15 phút hoặc nửa buổi nếu dưới 30 phút". Chỉ thiếu ghi nguồn |
| F11-N8 | Nhẹ | **Còn Mở** | "Phân loại nội dung": "đề xuất chờ PO = 48 giờ của T-08 nếu chưa ghi" còn nguyên, trong khi mục 17 "bỏ ngoặc 48 giờ (REQ-50d đã duyệt)" |
| F-11-R7-2 | Nhẹ | **Sửa một phần** | F-13 ĐK 5b nay "người dùng nhận một thư theo bảng F-11" và bảng có "Người dùng hủy lịch → chuyên gia", "Chuyên gia hủy hoặc từ chối → người dùng"; nhưng F-11 "Ranh giới" vẫn "F-11 sở hữu ... thư thông báo (REQ-27 cho mọi sự kiện)" dù bảng ghi chủ phát F-10, F-12, F-04; F-13 mục 13 còn "nếu bảng chưa có sự kiện này thì chờ PO" dù bảng đã có |
| F13-N4 | Nặng | **Đã sửa** | ĐK 5 tách "người dùng"; ĐK **5b**: "Khi xóa tài khoản **chuyên gia**: hồ sơ và gói ngừng công khai ngay; lịch chưa diễn ra bị **hủy**, bàn giao 'Không áp dụng', người dùng nhận một thư theo bảng F-11; bàn giao còn nợ: 'Kết thúc không bàn giao' lý do 'tài khoản chuyên gia bị xóa' [Đ], không suy ra hoàn tiền; tổng kết đã giao vẫn ở người dùng; chuyên gia không còn quyền đọc dữ liệu buổi nào. (F13-5d..5g)". Có kết quả quan sát được cho "lịch còn lại". Còn Nhẹ: F-13-R8-1, R8-2 |
| F-13-R7-1 | Nhẹ | **Còn Mở** | Ví dụ "bài đăng công khai A của Lan **vẫn còn**, phần lá số kèm bài biến mất" và ĐK 10 vẫn không [Đ], không nêu ca "không tách an toàn được" (REQ-18), không trỏ F-04 |
| F13-N5 | Nhẹ | **Còn Mở** | Bảng "Trạng thái xóa" vẫn "hoàn tất tối đa **[30 ngày]**" trong ngoặc vuông, còn mục 9 "bỏ ngoặc" |

## 2. F-02..F-05: phần đã đổi vòng này

### 2.1 Q1..Q5 có được áp đúng không; có ghi "PO đã duyệt" không

Không văn bản nào ghi "PO đã duyệt". F-02: "Agent không ghi PO đã duyệt"; mục "Cập nhật theo trả lời PO" ghi "chỉ dẫn sửa bản nháp, **không** là duyệt F-02". F-03, F-04, F-05 đầu tệp: "Agent không ghi PO đã duyệt". Điểm này **đạt**.

| Câu PO | Tệp | Kết luận | Ghi chú ngắn |
|---|---|---|---|
| Q1 = A | F-02 | **Sửa một phần** | Khối "Cập nhật" nêu đủ (che ngay; chỉ khôi phục khi đúng tài khoản, cùng trang, còn quyền; nguồn thu hồi thì bỏ trích; cảnh báo rời trang; không xóa nhật ký). Nhưng ví dụ, bước 14, ĐK 27 và "Không bao gồm" còn "theo đề xuất Q1; PO có thể chọn phương án khác", "nếu PO không chọn Q1 phương án C"; ĐK 27 (F02-27a..27c) không có vế "còn quyền với đích", "nguồn bị thu hồi", "cảnh báo trước": xem F-02-R8-1 |
| Q2 | F-02 | **Sửa một phần** | Có: hạn xóa 7 ngày tách khỏi 24 giờ, mốc "lần đăng ký đầu tiên", đăng ký lại tạo tài khoản mới, dữ liệu còn lưu (email, tên, ngày, trạng thái), bảng sát hạn, "Đích hết hạn không làm thất bại đăng nhập". Thiếu: ca/ĐK cho các dòng bảng sát hạn mới ("đúng 24 giờ 00 phút", "23 giờ 59 không hoạt động rồi hoạt động"); ĐK 5, 7, 9 viết "≥10 ký tự", "5 thư", "5 lần" không ngoặc dù PO "chưa chốt" (R8-1, R8-5) |
| Q3 | F-02 | **Áp đúng, #35 mở đúng chỗ** | Xem 2.3 |
| Q4 | F-02 | **Sửa một phần** | P1, P3, P5, P6, P10 giữ; P4 thư "đã có tài khoản" đếm chung với thư xác nhận (bước 10, ĐK 7); P7 thư cảnh báo "tối đa một thư mỗi 24 giờ" và "không tính vào hạn mức thư đặt lại"; P9 tách (i)(ii) trong khối "Cập nhật" nhưng ĐK 32 chỉ phủ (i) (R8-1); bốn phần S-24 có nhưng thiếu cột "để làm gì" (R8-3); "chưa duyệt lời pháp lý" có |
| Q5.1 | F-03 | **Sửa một phần** | Bước 15: "Không có tìm kiếm Cộng đồng trong pilot (PO trả lời Q5 mục 1)". Còn tồn dư ở mục khác (F-03-R8-2) |
| Q5.2 | F-03, F-05 | **Đạt về nội dung, còn Nhẹ về nhãn** | 20 chủ đề, 50 phản hồi, 2 giây, 30 giây "cần Dev đánh giá", "không cho phép truy cập mới" (F-03 bước 11); F-05 ĐK 15 "Chưa đặt trần số ghi chú ... không tự xóa ghi chú", biên "ghi chú thứ 500 (không chặn)". Còn gọi các tham số này "đề xuất chờ PO" và "gộp vào Q2" (F-03-R8-2, F-05-R8-2). Riêng ĐK 18 của F-03 làm lại ân hạn: F-03-R8-1 |
| Q5.3 | F-04 | **Đạt** | ĐK 8: "khi người dùng **xác nhận lưu bản sửa để thay thế**, bản cũ ẩn khỏi Internet cho tới khi bản sửa được xem trước và xác nhận lại. **Mở ô sửa hoặc hủy khi chưa lưu không làm mất bài.** Nêu rõ ai còn thấy bản nào ... Thu hẹp và gỡ có hiệu lực ngay. Không mở rộng phản hồi theo bài." Còn Nhẹ F-04-R8-2 |
| Q5.4 | F-04 | **Đạt** | ĐK 9: "luôn cho tiếp cận hỗ trợ kể cả khi mất AI hoặc hết lượt; không tự đăng, không tự đổi người nhận ... Nếu hạn chế lần đăng ở mức Thành viên CAT thì phải giải thích ai sẽ đọc được, cho sửa, hủy hoặc giữ riêng và yêu cầu xác nhận mới. Quy tắc ... **cần rà chuyên môn trước khi chốt** (chưa chốt)". F-06 đồng bộ (mục "Chờ PO ... Q5.4", ĐK 24) |

### 2.2 Số trong ví dụ

- F-03: T1 có 4 phản hồi; khách thấy R1, R3, số 2; thành viên thấy R1..R4, số 4; ĐK 3 khớp. 120 phản hồi, người xem thấy 60, 50 mỗi trang → 2 trang, trang 2 có 10 (ĐK 13): đúng. Biên trang 0, 3, 4 hợp lý. **Đạt.**
- F-04: biên tiêu đề 4/5/120/121, câu hỏi 9/10/5000/5001 khớp ĐK 10. **Đạt.**
- F-05: biên 0, 1, 5000, 5001 ký tự; ghi chú thứ 500 không chặn; khớp ĐK 15. **Đạt.**
- F-02: 23 giờ 59/24 giờ 01 (ĐK 6); 23 giờ → còn, 25 giờ → hết; dùng đều mỗi 23 giờ thì còn đến 161 giờ (7 x 23), hết ở 184 giờ, trần 168 giờ (ĐK 29): số nhất quán. Dòng "đúng 24 giờ 00 phút" của bảng sát hạn không có ca (R8-1). Ví dụ F-11 (20 phút → 10, 60 phút → 15; hạn giao 15h ngày 11, phản đối 17h ngày 17) khớp REQ-13/REQ-14.

### 2.3 F-02: #35 mở có đúng là do chờ PO/Dev hay do lỗi đặc tả?

**Kết luận: mở đúng vì chờ PO/Dev, không phải lỗi đặc tả.** Lý do:
- PO (Q3) nói rõ: "Chưa có phương án được chấp thuận thì giữ #35 mở. Không tự bổ sung kênh hỗ trợ hay hứa luôn khôi phục được."
- Văn bản hiện tại làm đúng: ba ca (ca 1, 2 kiểm được ở bản mẫu [P]; ca 3 "**Chưa có phương án được chấp thuận.** Trình PO: (a) ... thử lại khi một thư rời cửa sổ 24 giờ; (b) hỗ trợ thủ công ... **chưa xác định, không tự thêm kênh hỗ trợ, không hứa luôn khôi phục được**"); bước 7 và P8 mềm hóa "(trừ khi bị hết hạn mức thư; xem Q3 và #35)"; câu "nên kẻ gõ sai liên tục không khóa chủ vô hạn" đã bỏ (R-03 #50 phần bước 7 đã sửa); ĐK 35 yêu cầu phản hồi trung tính, nêu giới hạn không chống được kẻ phân tán, mã ca F02-35a [S] NOT RUN; `quyet-dinh-can-po-vong-5.md` Q3 hàng A đã ghi "rủi ro còn lại ... không thể nói 'không bao giờ khóa chủ'" (R-03 #48 đã sửa).
- Phần việc còn lại thuộc Dev (giới hạn theo người yêu cầu) và PO (chọn phương án ca 3).

Nhưng quanh #35 vẫn có **lỗi đặc tả phụ (Nhẹ)**, ghi ở F-02-R8-2 và R8-4 (câu "quyết định chờ PO ở Q3" lỗi thời; thời điểm thử lại hiển thị có thể phá tính trung tính; mô tả rủi ro nhẹ hơn thực tế). Các lỗi này không làm #35 hết mở, nhưng nên sửa cùng lúc.

Các mã R-03 khác theo yêu cầu (trạng thái trong văn bản bản 5, không chạy bản mẫu):

| Mã | Kết luận | Căn cứ |
|---|---|---|
| #44 | **Sửa một phần** | Bước 10: "thư xác nhận và thư 'Đã có tài khoản' dùng chung một bộ đếm" và liệt quên mật khẩu trong nhóm; bảng thư ghi "xác nhận" gửi cả khi quên mật khẩu của tài khoản chờ. ĐK 7 chỉ nêu "cho cả đăng ký lặp, 'Gửi lại' và quên mật khẩu", không ca riêng "quên mật khẩu của tài khoản chờ"; bằng chứng bản mẫu chưa có |
| #45 | **Sửa một phần** | Bước 4: "điền sẵn tên người đăng ký đã gõ để chủ email thấy và sửa" (đã nói rõ). Ví dụ Lan không nhắc khai lại; chưa có điều kiện cho thông điệp trên màn xác nhận; ĐK 5 không kiểm ô tên |
| #46, #50 | **Sửa một phần** | Bước 7 đã gọn. Bước 5 vẫn "để kẻ lạ không giữ mãi một lần đăng ký (vẫn đăng ký lại được sau 7 ngày; Dev giới hạn theo người yêu cầu) một email" (câu lồng ngoặc, cụt) |
| #47 | **Đã sửa** | R-03 lần 3 ghi sửa ở bản mẫu; tôi không kiểm lại |
| #48 | **Đã sửa** | `quyet-dinh-can-po-vong-5.md` Q3 hàng A có "rủi ro còn lại" |
| #49 | **Đã sửa** | Đầu tệp "bản 5 ... bản 4 xem R-03 lần 3 ... chưa rà soát lại độc lập bản 5"; "PO duyệt ... theo đúng phiên bản và mã băm ghi ở bản gửi" |
| #51 | **Đã sửa** | ĐK 35 có phản hồi trung tính, giới hạn kẻ phân tán, mã F02-35a |
| #52 | **Còn Mở** | Không có thay đổi nào trong đặc tả về 5f (phân biệt lúc đăng ký và lúc xác nhận) hay 7e; `f02-ket-qua.txt` vẫn có dòng "F02-7e ... màn Kiểm tra email giống hệt ... (bộ đếm thư dùng chung)", chưa kiểm hạn mức thật hay đổi tên; handover mục 2 yêu cầu việc này |

### 2.4 Mâu thuẫn giữa F-03 / F-04 / F-05 / F-06

- **F-05 ↔ F-11 (quyền khi đính ghi chú vào yêu cầu đặt lịch):** F-05-R8-1.
- **F-05 ↔ F-04 (đích "câu hỏi cộng đồng"):** F-05 bảng đích gán "xem trước của F-04", nhưng F-04 không có bước, màn hay ĐK nhận ghi chú (F04-N1 của R-05 vẫn mở). Xem mục 3 (mang sang).
- **F-03 ↔ F-04 ↔ F-05 (hiệu lực thu hẹp):** F-04 ĐK 6 "có hiệu lực ngay", F-05 ĐK 5 "ở lần xem kế", F-03 bước 11 "mọi lần đọc mới ... theo quyền mới ngay" khớp nhau. Riêng F-03 ĐK 18 lệch: F-03-R8-1.
- **F-03 ↔ F-04 (tìm kiếm):** F-03 bước 15 bỏ tìm kiếm, nhưng F-04 ĐK 6 vẫn "danh sách, số đếm, tìm kiếm cập nhật"; F-03 ví dụ cuối "không còn trong ... tìm kiếm" (F-03-R8-2, F-04-R8-1).
- **F-04 ↔ F-06 (nội dung đáng lo):** F-04 ĐK 9 và F-06 ĐK 24 cùng trỏ Q5.4, không mâu thuẫn. F-06 còn một dòng trỏ "gói Q4" (dòng cuối phần Chờ PO), ngoài phạm vi đã đổi; ghi để F-06 tự dọn.
- **F-05 ↔ F-06 (nhóm Ghi chú cho AI):** khớp ("quyền dữ liệu nhóm 'Ghi chú' cho AI (F-02 phần A)"; ĐK 17).

### 2.5 Quy tắc tự đặt không đánh [Đ] (trong phần đã đổi)

- F-02 bước 10: "thư cảnh báo khóa tối đa một thư mỗi 24 giờ" (PO chỉ nói "tránh thư lặp", không nêu con số) không [Đ].
- F-02 khối Q2: "đăng ký lại sau khi bị xóa tạo tài khoản mới", "dữ liệu còn lưu chỉ gồm email, tên, ngày đăng ký, trạng thái": đây là phần PO yêu cầu nêu; cảnh báo có [Đ]; hai dòng trên chưa [Đ] nhưng là cách nêu theo yêu cầu PO, tôi coi là chấp nhận được.
- F-04 ĐK 8: "thành viên đủ quyền thấy bản đã xác nhận gần nhất ở phạm vi Thành viên **[Đ]**" có [Đ]: đạt.
- F-07 ĐK 3: "Hủy duyệt = đưa bản đã công bố về nháp" không [Đ] riêng (F-07-R7-4).
- F-13 ví dụ/mục 10 (bài A vẫn còn) không [Đ] (F-13-R7-1).

## 3. Phát hiện mới do lần sửa gây ra (mã `<F-xx>-R8-n`)

Tổng: **Nghiêm trọng 0; Nặng 3; Nhẹ 15.** Tất cả ở trạng thái Mở.

### Nặng

| Mã | Vị trí | Trích | Vấn đề | Đề xuất |
|---|---|---|---|---|
| **F-02-R8-1** | Khối "Cập nhật theo trả lời PO"; ví dụ hết phiên; bước 14; ĐK 27, 32; "Dữ liệu kiểm thử" | ĐK 27: "đăng nhập lại cùng tài khoản thì về chỗ soạn, đủ 300 ký tự ... (Theo đề xuất Q1.)"; bước 14: "(đề xuất Q1; PO có thể chọn phương án khác)"; khối "Cập nhật": "các điều thay đổi ở bản 5 (Q1, đích hết hạn, bảng sát hạn, hạn mức thư cảnh báo) chưa có ca chạy: NOT RUN" | Các thay đổi bản 5 chỉ nằm trong khối văn xuôi và hai bảng, **không vào danh sách ĐK đánh số và bảng "Dữ liệu kiểm thử"** nên Dev và QA không có ĐK và mã ca để kiểm: Q1 (điều kiện "còn quyền với đích", nguồn thu hồi thì bỏ trích nhưng xem lại phần tự viết, cảnh báo trước khi rời trang), dòng "đúng 24 giờ 00 phút", dòng "23 giờ 59 không hoạt động rồi hoạt động", hạn mức thư cảnh báo (≤1 thư/24 giờ, không tính vào hạn mức đặt lại), Q4 P9(ii) (mục đích mới không tự mở rộng quyền, dừng đúng mục đích, người đang đăng nhập không bị đăng xuất), ca 2 và 3 của Q3 (không có mã ca cho ca 2). Phần cũ của thân tệp còn gọi Q1 là "đề xuất", mâu thuẫn với khối "Cập nhật" (PO đã trả lời) | Đưa từng nội dung thành ĐK đánh số có mã ca (hoặc mở rộng ĐK 6, 7, 27, 29, 32, 35) và sửa các câu "đề xuất Q1" |
| **F-03-R8-1** | ĐK 18 so với bước 11 và handover mục 3 | ĐK 18: "Chỉ mục công cụ tìm kiếm bên ngoài, bản xem trước liên kết và bộ nhớ đệm của CAT không còn nội dung ... vừa thu hẹp, ẩn, xóa **sau ngưỡng ở bước 11**" | Bước 11 (đúng PO): "không có thời gian ân hạn cho truy cập mới ... nội dung đó **không** nằm trong bộ nhớ đệm dùng chung"; handover mục 3: "Không có thời gian ân hạn 30 giây cho truy cập mới". ĐK 18 (F03-18a..18c) lại hợp thức hóa một "ngưỡng" cho bản xem trước và bộ nhớ đệm do CAT kiểm soát, tức một truy cập mới (người thu thập liên kết) trong ngưỡng vẫn có thể thấy nội dung đã rút. Hai câu cho hai kết quả; QA không biết ca kiểm ngay hay sau 30 giây. REQ-18 cũng đòi "làm mất hiệu lực các bản lưu do CAT kiểm soát" không kèm ngưỡng | Sửa ĐK 18: ngay ở yêu cầu kế tiếp cho nơi CAT kiểm soát; ngưỡng (nếu còn) chỉ áp màn đã mở; bản sao ngoài CAT không thu hồi được |
| **F-05-R8-1** | Bảng đích hàng "Yêu cầu đặt lịch" so với F-11 ví dụ, ĐK 4, mục 13 | F-05: "Kiểm quyền: quyền nguồn, **quyền chia sẻ cho chuyên gia theo phiên (F-02 phần C)**". F-11 ĐK 4(a): "chỉ ghi chú có quyền trích, bản hiện hành; kiểm lại lúc gửi ..."; mục 13: "tách hai khối: (a) ghi chú đính kèm ... (b) chia sẻ dữ liệu hồ sơ cho buổi (REQ-26, REQ-45)" | Hai tệp trả lời khác nhau cho cùng một câu: đính ghi chú vào yêu cầu đặt lịch có cần quyền chia sẻ phần C (theo buổi) không. Theo F-11, G1 được đính mà không cần (b) (ví dụ làm (a) và (b) "hai việc riêng"); theo F-05, phải có quyền phần C. Ca F05-7 và F11-4 sẽ cho hai kết quả; đây là dữ liệu riêng gửi cho người ngoài. Handover mục 3 yêu cầu "phân biệt đính kèm ghi chú với chia sẻ hồ sơ theo buổi" nhưng không nói đính ghi chú cần hay không cần quyền phần C | Chọn một mô hình (đề xuất: đính ghi chú là hành động chủ động có xem trước, kiểm quyền trích và quyền nguồn; quyền phần C chỉ cho nhóm dữ liệu hồ sơ) và sửa F-05 hoặc F-11 cho khớp, hỏi PO nếu cần |

Nặng cũ **mang sang** (không phải phát hiện mới, tôi gặp lại khi đọc, còn Mở):
- **F04-N1 (R-05, Nặng): Còn Mở.** F-04 không có bước, màn hay ĐK nhận ghi chú vào bài. Dòng "Phục vụ" của F-04 chỉ có "REQ-04, REQ-05, REQ-45, REQ-51 (phần cho phép trích), CON-03" (không REQ-06, 07, 18, 20, 23), trong khi bảng đích F-05 viết "câu hỏi cộng đồng | F-04 | ... | người dùng, ở xem trước của F-04". Handover mục 3 giao rõ "F-06/04/11 nhận và kiểm lại khi gửi".
- **F04-2 (R-05, Nặng): Còn Mở.** Đoạn "Phản hồi Internet" có cảnh báo, xem trước, xác nhận riêng, nhưng không ĐK nào kiểm việc **đăng** phản hồi chọn Internet (ĐK 5 chỉ mặc định Thành viên; ĐK 18 chỉ mở rộng phản hồi đã có).

### Nhẹ

| Mã | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|
| F-02-R8-2 | ĐK 35 (câu cuối); "Danh sách kiểm" dòng cuối; "Không bao gồm" | ĐK 35: "Rủi ro này là **quyết định chờ PO ở Q3**, không có cam kết 'không bao giờ khóa chủ'"; danh sách kiểm: "[ ] Còn bốn quyết định chờ PO (Q1 đến Q4)". PO đã trả lời Q1..Q4; phần còn chờ chỉ là phương án ca 3 và chính sách thật (đúng như mục "Quyết định cần PO" của chính tệp) | Sửa thành "chờ phương án ca 3 (PO/Dev)" và cập nhật dòng danh sách kiểm |
| F-02-R8-3 | Bảng "Quyền theo mục đích (S-24 có bốn phần)" | Q4 yêu cầu mỗi phần nói "dữ liệu nào, ai nhận, **để làm gì**, trong bao lâu, cách từ chối hoặc thu hồi, hệ quả và giới hạn với bản đã gửi ra ngoài". Bảng không có cột "để làm gì"; ĐK 23 lại đòi thẻ nêu "để làm gì". Giới hạn với bản đã gửi ra ngoài có ở A và D, thiếu ở B và C (bản chuyên gia đã nhận) | Thêm cột; nêu giới hạn cho B, C (REQ-14, CON-04 mục "bản đã gửi ra ngoài") |
| F-02-R8-4 | Q3 ca 3 (a), ĐK 35 | "thời điểm thử lại hiển thị: giờ thư cũ nhất hết hạn mức": hiển thị giờ này cho người yêu cầu đặt lại sẽ khác nhau giữa email có tài khoản (có bộ đếm) và không có, trái yêu cầu "giữ phản hồi trung tính". Ngoài ra câu rủi ro "kẻ lạ có thể giữ chủ ... tới hết cửa sổ trượt" nhẹ hơn thực tế: kẻ lạ lấp lại chỗ trống mỗi khi một thư rời cửa sổ thì chủ không bao giờ có chỗ; ĐK 35 cũng không chặn được kẻ phân tán | Nêu cách hiển thị giờ thử lại mà không lộ (ví dụ chỉ trong thư đã gửi, hoặc cùng chữ cho mọi email); mô tả rủi ro "có thể kéo dài" trong lúc chờ phương án |
| F-02-R8-5 | ĐK 5, 7, 9 so với "Thông tin hiển thị" và Q2; ĐK 19 so với ĐK 21 | ĐK 5 "(≥10 ký tự, khác email)", ĐK 7 "5 thư", ĐK 9 "5 lần" không ngoặc vuông dù Q2 ghi "chưa chốt như chính sách thật". ĐK 19: liên kết thảo luận "quá 24 giờ" → S-28; ĐK 21 và phần "Vòng đời": đích quá 24 giờ → "về Khám phá, không báo lỗi" (Q2: "Đích hết hạn không làm thất bại đăng nhập"). Hai đồng hồ 24 giờ khác nhau (mã `linkToken` của F-01 và đích chờ) nhưng chưa phân biệt | Thêm ngoặc; viết một câu phân biệt hai mốc |
| F-02-R8-6 | "Nhật ký bản mẫu" so với `f02-ket-qua.txt` | Đặc tả: "bản mẫu ... và kết quả `f02-ket-qua.txt` là của **bản 4**". Tệp kết quả tự ghi "Kết quả chạy bản mẫu F-02 **bản 3**", ngày 2026-12-20. Handover mục 2 dặn "không đổi tiêu đề nhật ký cũ để coi như đã chạy bản 4"; hai văn bản nay mâu thuẫn về bản nào. Cũng chưa xử lý 5f, 7e (#52) | Ghi theo tiêu đề thật của tệp ("bản 3") hoặc chạy lại có ghi; xử lý 5f, 7e |
| F-03-R8-2 | "Ranh giới trách nhiệm"; ĐK 4, 8; ví dụ cuối; "Phân loại nội dung"; "Quyết định cần PO" | Tồn dư sau khi PO trả lời Q5.1, Q5.2: "tìm kiếm trong Cộng đồng (nếu có, xem Q5 chờ)"; ĐK 4 và 8 còn liệt "tìm kiếm" (có mã F03-4a..4g); ví dụ "không còn trong danh sách, số đếm, tìm kiếm"; "Phân loại": "đề xuất chờ PO = ... tìm kiếm (gói Q5)"; "Quyết định cần PO": "**Có tìm kiếm Cộng đồng trong MVP không** ... Gộp với bộ câu hỏi cuối vòng" và "đi cùng Q2". PO đã chốt không có; tham số PO gọi là "thử giao diện/giả định", không phải "đề xuất chờ PO" | Dọn các chỗ này, ĐK 4 và 8 ghi rõ "không áp dụng (không có tìm kiếm)" hoặc bỏ vế |
| F-04-R8-1 | ĐK 6; "Quyết định cần PO"; "Phục vụ" | ĐK 6 "danh sách, số đếm, **tìm kiếm** cập nhật" (không còn tìm kiếm); "Quyết định cần PO": "PO chọn nhánh A hoặc B trong gói Q5" (PO đã chọn A) và "gộp vào Q2" cho độ dài; "Phục vụ" thiếu REQ-06, 07, 18, 20, 23 (F04-14 cũ) | Sửa tại chỗ |
| F-04-R8-2 | ĐK 8 | "thành viên đủ quyền thấy **bản đã xác nhận gần nhất** ở phạm vi Thành viên [Đ]": người dùng sửa bài thường để gỡ thông tin riêng đã lỡ viết; trong lúc chờ xác nhận, thành viên vẫn thấy bản cũ chứa chính thông tin đó. Chỉ có hai mã ca (F04-8a, 8b) cho năm mệnh đề (xác nhận lưu, hủy không mất bài, ai thấy bản nào, thu hẹp/gỡ ngay, không mở rộng phản hồi) | Đưa thành câu hỏi PO (có cho gỡ ngay bản cũ khỏi mọi người xem khi người dùng chọn "gỡ thông tin") và tách mã ca |
| F-05-R8-2 | "Quyết định cần PO"; "Phục vụ" | "Giới hạn số ghi chú và độ dài đề xuất, gộp vào Q2": PO đã chọn **không** đặt trần số ghi chú. "Phục vụ" vẫn "Nhận từ F-03 và F-01 nút 'Lưu thành ghi chú'" trong khi cuối tệp nói bài Khám phá không là nguồn ghi chú (F05-N2 cũ) | Sửa tại chỗ |
| F-07-R8-1 | Bước 2; ĐK 2; ĐK 10 | Bước 2 "Duyệt cần: nguồn, quyền sử dụng, bộ môn"; ĐK 2 "đủ thì công bố"; ĐK 10 danh sách kiểm: không nêu cổng thứ ba "bằng chứng xác nhận chuyên môn cho bài 'Có'" (chỉ ở ĐK 3). Đọc ĐK 2 riêng, kb-003 đủ nguồn và quyền "thì công bố", trái ví dụ | Thêm cổng vào bước 2 và ĐK 2, 10 |
| F-07-R8-2 | ĐK 3 | Trường "cần xác nhận chuyên môn" do **chính người nhập (cũng là người tự duyệt)** chọn lúc tạo; đổi sang "Không" sau duyệt chỉ cần "ghi nhật ký", không bị chặn. Cổng chuyên môn mà PO muốn ("giữ nháp") chỉ mạnh bằng lựa chọn tự khai của người cần qua cổng | Ghi là câu hỏi PO/Dev: ai quyết cờ, có cần người thứ hai khi đổi "Có"→"Không" |
| F-07-R8-3 | ĐK 3, "Quyết định cần PO" | Hệ quả theo đúng chữ: ở pilot một quản trị viên chưa có người rà, **mọi bài nêu quy tắc tính** (thần số học, bài có nhãn phương pháp) ở nháp; F-06 chỉ dùng bài có nhãn tương thích nên AI không có nguồn kho nào cho các câu tính, chỉ bài "chung". Chưa nêu ở đâu đây là hệ quả chấp nhận được | Ghi hệ quả cho PO, và liên hệ khoảng trống (REQ-47) |
| F-11-R8-1 | Bước 1; ĐK 4(a); mục 13 | Bước 1 chỉ nói "chọn dữ liệu chia sẻ cho buổi" (không nhắc đính ghi chú). ĐK 4(b) "sau bàn giao quyền đóng", nhưng 4(a) không nêu bản ghi chú đã đính ở phía chuyên gia: khi nào đóng, chuyên gia không giữ bản sao vô thời hạn (REQ-14, F-13 mục 10 "chờ PO/Dev nối với F-11 mục 16") | Thêm vào bước 1 và 4(a) |
| F-13-R8-1 | ĐK 5, 5b, mã ca | Mã ca đánh "F13-5a..5c" rồi 5b = "F13-5d..5g" (nhãn 5b không khớp mã). ĐK 5b không nêu lịch đã diễn ra nhưng còn trong 7 ngày phản đối ("Cần kiểm tra") hoặc "Cần xử lý" khi chuyên gia bị xóa; ĐK 5 (người dùng xóa) "tổng kết còn nợ: 'Kết thúc không bàn giao' với lý do" không nói lý do là gì | Bổ sung hai ca và đánh số lại |
| F-13-R8-2 | Bước 4; mục 13 | Bước 4 vẫn "hồ sơ chuyên gia xử lý riêng"; mục 13 vẫn "lịch còn lại, bàn giao còn nợ (xử lý như 'Kết thúc không bàn giao' cần lý do)" và "nếu bảng chưa có sự kiện này thì chờ PO", mơ hồ so với ĐK 5b (lịch **hủy**) và bảng F-11 đã có dòng hủy | Đồng bộ chữ với ĐK 5b |

## 4. Verdict

| Tính năng | Verdict | Lý do ngắn |
|---|---|---|
| F-02 (bản 5) | **CẦN SỬA** | Nặng Mở: F-02-R8-1 (thay đổi bản 5 chưa vào ĐK/mã ca; thân tệp còn gọi Q1 là "đề xuất"). #35 vẫn Nặng Mở nhưng do **chờ PO/Dev, không phải lỗi đặc tả**; sửa chữ không đóng được #35 |
| F-03 (bản 3) | **CẦN SỬA** | Nặng Mở: F-03-R8-1 (ĐK 18 tái lập "ngưỡng" ân hạn trái PO) |
| F-04 (bản 3) | **CẦN SỬA** | Nặng Mở mang sang: F04-N1 (không nhận ghi chú), F04-2 (không ĐK đăng phản hồi Internet). Phần Q5.3, Q5.4 đạt |
| F-05 (bản 3) | **CẦN SỬA** | Nặng Mở: F-05-R8-1 (xung đột quyền với F-11); ngoài ra phụ thuộc F04-N1. Phần Q5.2 đạt |
| F-07 (bản 4) | **ĐƯỢC** | Hai Nặng R7 đã sửa; còn Nhẹ (R7-3, R7-4, R7-5, R8-1..R8-3) |
| F-11 (bản 3) | **ĐƯỢC** | F11-N4 đã sửa; còn Nhẹ (F11-N8, F-11-R7-2, F-11-R8-1) và phụ thuộc kết luận F-05-R8-1 |
| F-13 (bản 3) | **ĐƯỢC** | F13-N4 đã sửa bằng ĐK 5b; còn Nhẹ (F-13-R7-1, F13-N5, R8-1, R8-2) |

## 5. Số liệu

- **Phát hiện mới R8:** Nghiêm trọng 0; **Nặng 3** (F-02-R8-1, F-03-R8-1, F-05-R8-1); **Nhẹ 15** (F-02: 5, F-03: 1, F-04: 2, F-05: 1, F-07: 3, F-11: 1, F-13: 2).
- **Nặng cũ đã đóng vòng này:** F-07-R7-1, F-07-R7-2, F11-N4, F13-N4.
- **Nặng Mở sau R-08 (5, cộng #35):**
  1. F-02-R8-1 (F-02): thay đổi bản 5 chưa vào ĐK có mã ca; thân tệp mâu thuẫn khối "Cập nhật".
  2. F-03-R8-1 (F-03): ĐK 18 "sau ngưỡng ở bước 11" trái "không ân hạn truy cập mới".
  3. F-05-R8-1 (F-05 và F-11): đính ghi chú vào yêu cầu đặt lịch có cần quyền phần C không.
  4. F04-N1 (F-04, mang sang): không có bước/ĐK nhận ghi chú vào bài cộng đồng.
  5. F04-2 (F-04, mang sang): không ĐK đăng phản hồi chọn Internet.
  6. (Không tính là lỗi đặc tả) F-02 #35: chờ phương án ca 3 của PO và giới hạn theo người yêu cầu của Dev.
- **Không có ghi "PO đã duyệt" ở bất kỳ tệp nào trong phạm vi.**

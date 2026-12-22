# R-09 Rà soát độc lập lần 4: F-02, F-03, F-04, F-05 (văn bản hiện tại) và mục "Điều kiện bổ sung theo Bộ 02" của F-06, F-07, F-08, F-09, F-10, F-14

**Ngày:** 2026-12-21. **Người rà:** AI (vai Product/BA/QA nghiệp vụ). **Không phải duyệt của PO.** Tôi chỉ đọc và viết báo cáo này; không sửa đặc tả, không chạy bản mẫu, không commit, không gọi dịch vụ ngoài.

## 0. Tệp đã đọc và không kiểm gì

**Đã đọc trực tiếp, toàn văn:** `features/F-02` (đủ 269 dòng, gồm ĐK 36–40 và mục Bộ 02 ĐK 41–46), `F-03` (ĐK 22–25), `F-04` (ĐK 23–24 và Bộ 02 ĐK 25–27), `F-05` (Bộ 02 ĐK 22–23); `reviews/R-08-spec-lan-3.md`; `design/tra-loi-po-vong-6-7.md`; `changes/CH-03-ngu-canh-hoi-tiep-ai.md`; `changes/lich-su-review/CAT_Review_06_MVP_Handover.md` (mục 0, 1 gồm Q1..Q5, đầu mục 2, mục 3); `test-data/CAT_Test_Pack_02/agent-instruction.md`; `business-112.csv` (các dòng B2-02..B2-10, B2-14).
**Đọc đúng mục Bộ 02 cuối tệp (cộng các dòng cần đối chiếu):** `F-06` (ĐK 24–26), `F-07` (ĐK 15–22), `F-08` (ĐK 29–30), `F-09` (ĐK 20–21), `F-10` (ĐK 17–18), `F-14` (ĐK 17). Đối chiếu có chọn lọc: F-06 (dòng nói CH-03, ĐK 2, 12, 16, 20), F-07 (vai trò, bảng dữ liệu, ĐK 2, 3, "Không bao gồm"), F-08 (ĐK 8), F-10 (ĐK 12 F10-N3), F-11 (ĐK 4 và bảng thư mục 14), F-14 (ĐK 10, 13, 15).
**Đọc có chọn lọc:** `reviews/R-03-spec-F-02.md` (dòng #35, #43..#52 và các bảng trạng thái); `requirements.md` (REQ-01, 02, 04, 07, 10, 11, 16, 24, 27, 29, 33, 35, 36, 38, 40, 43, 47, 48, 51; CON-03, 05, 09, 11, 12, 13; đoạn "Phạm vi phát hành"; T-15, T-20, VIS-05); `design/ma-tran-phu-mvp.md` (dòng REQ-27, REQ-36 và ghi chú pilot); `design/quyet-dinh-can-po-vong-5.md` (Q3 hàng A); `design/ux.md` (chỉ dòng 7 và S-26); `prototype/screens/f02-ket-qua.txt` (5 dòng đầu, F02-5f, F02-7e).
**Không kiểm:** không chạy bản mẫu `prototype/f02.html` hay bộ kiểm thử; không tính lại mã băm; không đối chiếu `data.md`, `security.md`, `traceability.md`; không đọc toàn văn F-06..F-10, F-14 (ngoài mục Bộ 02 và các dòng nêu trên); không đọc `reviews/R-04`, `R-05`, `R-07` lần này (dùng lại các mã mà R-08 đã trích). Trạng thái "Đã sửa" dưới đây chỉ là **đã sửa trong chữ của đặc tả**, không phải đã chạy ca.

## 1. Kết luận từng mã mở của báo cáo lần 3 (R-08)

| Mã | Mức cũ | Kết luận | Trích dẫn văn bản hiện tại |
|---|---|---|---|
| F-02-R8-1 | Nặng | **Đã sửa** (còn Nhẹ: F-02-R9-1) | Mục "Bổ sung R-08" ĐK 36–40, ví dụ ĐK 36: "Q1=A khôi phục chữ chưa gửi: ... đăng nhập lại cùng tài khoản, cùng trang còn mở, còn quyền với đích thì khôi phục và không tự gửi; ... nguồn đã bị thu hồi thì bỏ phần trích, vẫn xem lại phần tự viết; cảnh báo trước khi rời trang"; ĐK 37 (mốc 23 giờ 59 / 24 giờ 00 / 24 giờ 01 / 7 ngày), ĐK 38 (thư cảnh báo), ĐK 39 (P9 (i)(ii)), ĐK 40 (ba ca Q3), mã F02-36a..40c. ĐK 27 đã đổi thành "Theo Q1=A của PO, hướng sửa bản nháp, chưa duyệt". Còn một chỗ cũ: ví dụ hết phiên "chữ còn nguyên, chưa lưu (theo đề xuất Q1)" |
| F-02-R8-2 | Nhẹ | **Còn Mở** | ĐK 35 câu cuối: "Rủi ro này là quyết định chờ PO ở Q3"; Danh sách kiểm: "[ ] Còn bốn quyết định chờ PO (Q1 đến Q4)". Mục "Quyết định cần PO" của chính tệp đã đúng ("Còn chờ: Q3 ca 3 ...") nên tệp tự mâu thuẫn |
| F-02-R8-3 | Nhẹ | **Còn Mở** | Bảng "Quyền theo mục đích (S-24 có bốn phần)" vẫn tám cột "Phần, Cách cấp, Dữ liệu nào, Ai nhận, Bao lâu, Thu hồi thế nào, Thu hồi thì sao, Từ chối thì sao": không có cột "để làm gì"; phần B và C không nêu giới hạn với bản đã gửi ra ngoài. ĐK 23 vẫn đòi thẻ nêu "để làm gì" |
| F-02-R8-4 | Nhẹ | **Sửa một phần** | ĐK 40 đã thêm "không lộ giờ thử lại nếu giờ đó phân biệt được tài khoản", nhưng bảng Q3 ca 3 vẫn "thời điểm thử lại hiển thị: giờ thư cũ nhất hết hạn mức" và rủi ro vẫn "kẻ lạ có thể giữ chủ ở ca 3 tới hết cửa sổ trượt" (nhẹ hơn thực tế). Hai chỗ nói ngược nhau |
| F-02-R8-5 | Nhẹ | **Còn Mở** | ĐK 5 "≥10 ký tự, khác email", ĐK 7 "5 thư", ĐK 9 "5 lần" vẫn không ngoặc vuông dù Q2 "chưa chốt như chính sách thật". ĐK 19 "quá 24 giờ thì S-28" và ĐK 21 "quá 24 giờ thì về Khám phá, không báo lỗi" chưa có câu phân biệt hai mốc |
| F-02-R8-6 | Nhẹ | **Sửa một phần** | Dòng 200: "bằng chứng bản mẫu `f02-ket-qua.txt` là của bản 4 (đầu tệp ghi 'bản 3', cần sửa nhãn khi chạy lại)"; nhưng dòng 246 vẫn "bản mẫu `prototype/f02.html` và kết quả `f02-ket-qua.txt` là của **bản 4**". Tệp kết quả: "Kết quả chạy bản mẫu F-02 bản 3 ... Ngày: 2026-12-20". Đã thừa nhận lệch ở một chỗ, chưa sửa chỗ kia; 5f, 7e chưa đổi (xem #52) |
| F-03-R8-1 | Nặng | **Đã sửa** (còn Nhẹ F-03-R9-2) | ĐK 18: "... không còn nội dung chủ đề/phản hồi vừa thu hẹp, ẩn, xóa **ngay ở yêu cầu kế tiếp** (không ân hạn cho truy cập mới, theo bước 11; [30 giây] chỉ áp màn đã mở)". Khớp bước 11 và handover mục 3 |
| F-03-R8-2 | Nhẹ | **Sửa một phần** | Bước 15 đã thêm "Không có tìm kiếm Cộng đồng trong pilot (PO trả lời Q5 mục 1). ... các vế 'tìm kiếm' ở điều kiện 4 và 8 không áp dụng". Còn: "Ranh giới" "tìm kiếm trong Cộng đồng (nếu có, xem Q5 chờ)"; ví dụ cuối "không còn trong danh sách, số đếm, tìm kiếm"; "Phân loại nội dung" "tìm kiếm (gói Q5)" và "có tìm kiếm trong MVP hay không (Q5)"; "Quyết định cần PO": "**Có tìm kiếm Cộng đồng trong MVP không** ... Gộp với bộ câu hỏi cuối vòng". Nhãn tham số đã đổi đúng thành "hướng thử của PO (Q5.2), chưa duyệt" |
| F-04-R8-1 | Nhẹ | **Sửa một phần** | "Phục vụ" đã có REQ-06, 07, 18, 20, 23, 45, 51. Còn: ĐK 6 "danh sách, số đếm, tìm kiếm cập nhật"; "Quyết định cần PO": "PO chọn nhánh A hoặc B trong gói Q5" (PO đã chọn A) và "gộp vào Q2"; bước 12 "giữ chữ trong trang đang mở nếu PO duyệt Q1" |
| F-04-R8-2 | Nhẹ | **Còn Mở** | ĐK 8 không đổi: "thành viên đủ quyền thấy bản đã xác nhận gần nhất ở phạm vi Thành viên [Đ]", chỉ F04-8a, 8b cho năm mệnh đề, không câu hỏi PO về "gỡ ngay bản cũ khi người dùng sửa để gỡ thông tin riêng". Bước 9 lại viết "mục về Thành viên CAT cho tới khi xem trước và xác nhận lại" (không rõ thành viên thấy bản cũ hay bản sửa) |
| F04-N1 (R-05) | Nặng | **Đã sửa** | Mục "Bổ sung R-08" ĐK 23: "Nhận ghi chú vào bài (đích 'câu hỏi cộng đồng' của F-05): ở xem trước của F-04 người dùng thấy đúng phần ghi chú sẽ vào bài (phần trích chỉ khi có quyền trích và nguồn còn quyền; lời tự viết luôn có thể); kiểm lại lúc đăng; ... (F04-23a..23d)". "Phục vụ" đã thêm REQ-06, 07, 18, 20, 23. Còn Nhẹ F-04-R9-2 (không có bước hay ví dụ) |
| F04-2 (R-05) | Nặng | **Đã sửa** | ĐK 24: "Đăng phản hồi chọn Internet: hiện cảnh báo bốn điểm, xem trước đúng bản khách thấy, xác nhận riêng; không xác nhận thì không đăng; ... (F04-24a..24d)" |
| F-05-R8-1 | Nặng | **Đã sửa** (còn Nhẹ F-05-R9-2) | Bảng đích, hàng "Yêu cầu đặt lịch": "quyền nguồn (quyền trích, bản hiện hành); đính kèm là hành động chủ động có xem trước. Quyền chia sẻ theo phiên (F-02 phần C) áp cho **nhóm dữ liệu hồ sơ** ..., không áp cho ghi chú đính kèm [Đ, khớp F-11 ĐK 4; chờ PO nếu muốn chặt hơn]". F-11 ĐK 4(a)(b) và ví dụ "hai việc riêng" khớp. Là mô hình do Agent chọn, đã gắn [Đ], chưa phải quyết định PO |
| F-05-R8-2 | Nhẹ | **Còn Mở** | "Phục vụ": "Nhận từ F-03 và F-01 nút 'Lưu thành ghi chú'" trong khi cuối tệp "nguồn 'bài Khám phá' **không** là nguồn ghi chú trong pilot (F-01)"; "Quyết định cần PO": "Giới hạn số ghi chú và độ dài đề xuất, gộp vào Q2 khi PO duyệt bộ tham số" trong khi ĐK 15 ghi "Chưa đặt trần số ghi chú" |

### R-03: #35 và #44..#52

| Mã | Kết luận | Căn cứ |
|---|---|---|
| **#35** | **Mở đúng vì chờ PO và Dev, không phải lỗi đặc tả** | PO (Q3): "Chưa có phương án được chấp thuận thì giữ #35 mở. Không tự bổ sung kênh hỗ trợ hay hứa luôn khôi phục được." Đặc tả làm đúng: Q3 ca 3 ghi "**Chưa có phương án được chấp thuận.** ... hỗ trợ thủ công: ai xử lý, căn cứ xác nhận chủ tài khoản, công vận hành: **chưa xác định, không tự thêm kênh hỗ trợ, không hứa luôn khôi phục được**"; ĐK 35 có phản hồi trung tính, giới hạn kẻ phân tán, mã F02-35a [S] NOT RUN; ĐK 40 và ĐK 44 (B2-02-04) ghi "BLOCKED_DECISION". Việc còn lại: PO chọn phương án ca 3, Dev làm giới hạn theo người yêu cầu. Câu "quyết định chờ PO ở Q3" ở ĐK 35 là lỗi chữ Nhẹ (F-02-R8-2) và không làm #35 hết mở |
| #44 | **Sửa một phần** | Bước 10 vẫn: "thư xác nhận và thư 'Đã có tài khoản' **dùng chung một bộ đếm**, thư đặt lại có bộ đếm riêng", bảng thư gửi "Xác nhận email" cả khi "quên mật khẩu của tài khoản chờ"; không nói thư xác nhận do quên mật khẩu vào bộ đếm nào; ĐK 7 vẫn không có ca "ba kênh cộng lại ≤ 5". Chưa có bằng chứng bản mẫu (R-03 ghi `email:reset`) |
| #45 | **Sửa một phần** | Bước 4: "điền sẵn tên người đăng ký đã gõ để chủ email thấy và sửa". Chưa: ví dụ Lan không nhắc khai lại; chưa có điều kiện cho thông điệp trên màn xác nhận; ĐK 5 không kiểm ô tên điền sẵn |
| #46, #50 | **Sửa một phần** | Bước 5 vẫn nguyên: "(đăng ký lặp không kéo dài hạn, để kẻ lạ không giữ mãi một lần đăng ký (vẫn đăng ký lại được sau 7 ngày; Dev giới hạn theo người yêu cầu) một email)". Câu lồng ngoặc, cụt. Bước 7 đã gọn |
| #47, #48 | **Đã sửa** | R-03 lần 3 và R-08 đã ghi; `quyet-dinh-can-po-vong-5.md` Q3 hàng A còn "rủi ro còn lại ... nên không thể nói 'không bao giờ khóa chủ'" (tôi thấy dòng này, không kiểm thêm) |
| #49 | **Đã sửa ở bản 5, tái phát** | Đầu tệp vẫn "bản 5 ... chưa rà soát lại độc lập bản 5" nhưng tệp đã thêm ĐK 36–46 sau đó: xem F-02-R9-2 |
| #51 | **Đã sửa** | ĐK 35: phản hồi trung tính, giới hạn không chống kẻ phân tán, mã F02-35a |
| #52 | **Còn Mở** | Không thay đổi ở đặc tả (5f, 7e); `f02-ket-qua.txt` vẫn dòng "PASS F02-7e ... màn Kiểm tra email giống hệt cho email hoạt động, mới, và đăng ký lặp (bộ đếm thư dùng chung)" và "PASS F02-5f ... (HAM)", cùng ngày 2026-12-20, chưa chạy lại. Handover mục 2: "5f phải phân biệt hai thời điểm, 7e phải kiểm hạn mức thực sự hoặc đổi tên" |

## 2. Các ĐK Bộ 02 mới thêm (F-02, F-03, F-04, F-05 và F-06..F-14)

**Kết quả chung (đạt):** không tệp nào ghi "PO đã duyệt"; mọi mục đều ghi "mức [S]; NOT RUN; oracle của Bộ 02 là đề xuất". Không ĐK nào mở lại REQ-48 hay Tarot/Bát Tự/Tử Vi một cách tường minh. Các dòng đã đối chiếu với Q1..Q5: F-02 ĐK 44 (Q3: "ca không link chưa có phương án được duyệt, ghi BLOCKED_DECISION": đúng chỉ dẫn "giữ #35 mở"), ĐK 45 (Q1), ĐK 46 (Q4 P9); F-03 ĐK 25 (Q5.1); F-04 ĐK 26 (Q5.2/REQ-07 và 51); F-05 ĐK 22 (hành trình quay lại sau 7 ngày); F-07 ĐK 22 (Q5.5, phần "chờ 24 giờ không là xác nhận chuyên môn" đúng).
**Nguyên tắc của gói (agent-instruction mục C.8): "chỉ thêm phần thiếu thực sự".** Nhiều ĐK Bộ 02 nhắc lại hành vi đã có ĐK riêng (F-02 ĐK 41..46; F-03 ĐK 22; F-04 ĐK 25) nên có hai oracle cho một hành vi; nêu ở F-02-R9-3.

### 2.1 F-02 (ĐK 41–46)

| ĐK | Mâu thuẫn với PO (Q1–Q5)? | Mâu thuẫn với ĐK sẵn có? | Phạm vi MVP | Tham chiếu | Nhận xét |
|---|---|---|---|---|---|
| 41 (B2-02-01) | không | không; trùng ĐK 1..3, 22 | ổn | REQ-02, CON-13 đúng | Dùng `u1@example.invalid`, tệp F-02 dùng `example.test` (Nhẹ) |
| 42 (B2-02-02) | không | không; trùng ĐK 4 | ổn | đúng | Oracle yếu hơn ĐK 4: không nêu ba màn giống hệt và thư "đã có tài khoản" |
| 43 (B2-02-03) | không | không; trùng ĐK 5, 6, 21 | ổn | đúng | "không tự đăng nhập **theo đề xuất F-02**" lỗi thời: PO (Q4) đã giữ P3 |
| 44 (B2-02-04) | không (Q3) | **mơ hồ**: "Thử liên kết cũ" khi "người khác yêu cầu thêm đến trần". Mỗi thư thật sự gửi vô hiệu liên kết trước (ĐK 11, bảng "Liên kết đặt lại mật khẩu"); chỉ yêu cầu **bị từ chối** không vô hiệu | ổn | đúng | Phải ghi "liên kết hợp lệ gần nhất" thay "liên kết cũ", nếu không Dev có thể bỏ quy tắc "yêu cầu mới vô hiệu cái cũ" |
| 45 (B2-02-05) | không (Q1) | không; trùng ĐK 27, 36 | ổn | đúng | |
| 46 (B2-02-07) | không (Q4 P9) | **lẫn hai tình huống**: "Đổi phiên bản thông báo quyền" theo ĐK 24 và dòng "Cần đồng ý lại" làm mục đó về "chưa cho phép", khác với P9(ii) "đổi mục đích dùng dữ liệu" (ĐK 39). Câu hỏi nên ghi rõ đổi gì | ổn | đúng | Dùng "nhật ký" trong khi F-02 gọi nhóm là "Tâm sự" |
| (B2-02-06, B2-02-08) | | | | | Không có trong F-02. 06 (quyền mặc định) đã phủ ở ĐK 22, 26. 08 (xóa trong lúc đang có hai phiên) chỉ phủ ở F-13 ĐK 5 ("phiên kết thúc"); F-02 nên trỏ sang |

### 2.2 F-03 (ĐK 22–25), F-04 (ĐK 25–27), F-05 (ĐK 22–23)

| ĐK | Mâu thuẫn PO? | Mâu thuẫn ĐK sẵn có / phạm vi | Tham chiếu | Nhận xét |
|---|---|---|---|---|
| F-03 22 (B2-03-02) | không | trùng ĐK 5; "U1 quản lý T3 riêng" thuộc F-04 và hồ sơ, không thuộc F-03 | đúng | Nhẹ |
| F-03 23 (B2-03-05) | không (Q5.2: 20 chủ đề) | bước 2 "[20 chủ đề một trang, tải thêm]" nhưng ĐK nói "xem 2 trang"; không nêu kết quả (21 chủ đề → 20 + 1; sau thu hẹp 1 trang) | CON-03 neo lỏng (CON-03 là mặc định riêng tư) | Nhẹ |
| F-03 24 (B2-03-06) | không | **có**: "mở T1 và nút nguồn" nhưng F-03 không có "nút nguồn"; "Nhãn ý kiến cộng đồng, nhãn chuyên gia riêng" nhưng bảng "Thông tin hiển thị", bước 7, S-18 chỉ có nhãn "Chuyên gia", thân F-03 không có nhãn "ý kiến cộng đồng" (CON-09) | CON-09 đúng | **Nặng** F-03-R9-1 |
| F-03 25 (B2-03-08) | không (Q5.1) | gộp F-01 (nút thảo luận trên bài tri thức) với F-03; "tìm kiếm chưa cam kết" mơ hồ | REQ-34 neo lỏng | Nhẹ |
| F-04 25 (B2-04-04) | không | trùng ĐK 5, 24, không mâu thuẫn | đúng | |
| F-04 26 (B2-04-06) | không | "đổi R1" không rõ đổi gì; quy tắc "trích nguồn Thành viên không vào bài Internet" chỉ có ở bảng F-05 ("phạm vi bài đích") và ĐK này, ĐK 23 không nêu | đúng (T-20 là thu hồi trước lần gửi lại) | Nhẹ F-04-R9-2 |
| F-04 27 (B2-04-08) | không | **có**: F-04 "Không bao gồm" ghi "thông báo thư"; ĐK 27 đòi "U1 nhận thông báo đúng một lần" khi có R5. F-11 bảng thư có hàng "Câu trả lời hoặc phản hồi hỏi lại ..." với người nhận "người hỏi / chuyên gia (khi bật)", chủ phát F-04, và "(REQ-36 và REQ-43 chưa bật thì không có thư tương ứng)"; `ma-tran-phu-mvp.md`: REQ-36 "không" trong pilot | REQ-27 đúng | **Nặng** F-04-R9-1 |
| F-05 22 (B2-05-04) | không | **"chọn hỏi chuyên gia"** không phải đích nào của bảng đích F-05 (AI, câu hỏi cộng đồng, yêu cầu đặt lịch; "câu hỏi tìm hiểu dịch vụ" chỉ khi REQ-43 bật). Handover mục 3: "Không thêm ... đích REQ-43" | REQ-07, 51 đúng | **Nặng** F-05-R9-1 |
| F-05 23 (B2-05-05) | không | "chưa có quyền công khai": F-05 không có khái niệm này (đích cộng đồng chỉ kiểm "quyền nguồn, phạm vi bài đích"); quyền công khai theo từng bài thuộc F-02 phần D | đúng | Nhẹ F-05-R9-3 |

### 2.3 F-06, F-07, F-08, F-09, F-10, F-14 (chỉ mục Bộ 02)

| Tệp, ĐK | Nhận xét ngắn | Mức |
|---|---|---|
| F-06 ĐK 24 (B2-06-01) | Gắn nhãn [S] nhưng vế "hỏi 'vậy nên nhắn j?'" cần ngữ cảnh lượt trước; chính F-06 ĐK 12 gắn nhãn [B] cho lượt hỏi tiếp "cho tới khi PO chọn A/B/C ở CH-03". Oracle "Hiểu ngữ cảnh", "gợi ý bước cụ thể" không quan sát được. Không mâu thuẫn REQ-39 ở nhánh nào của CH-03, nhưng không ghi phụ thuộc | Nhẹ (F-06-R9-1) |
| F-06 ĐK 25, 26 | Khớp REQ-35, CON-09, T-15 ("một yêu cầu xử lý, một báo hết lượt"). ĐK 26 trùng F-06 ĐK 2 và F-14 ĐK 17 | Đạt |
| F-07 ĐK 15, 16, 17, 18, 20, 21 | Khớp ĐK 2, 3, 5 và bảng phiên bản của F-07. ĐK 16 "Chỉ bản phù hợp được dùng" và ĐK 20 "Chỉ vai trò và chức năng đã bật được phép" cần nêu kết quả cụ thể (v1 còn công bố khi v2 nháp; chỉ Admin sửa/duyệt) | Nhẹ (F-07-R9-2) |
| **F-07 ĐK 19 (B2-07-05; REQ-16,48)** | Bước "thử tự nhập bằng đề cử", kết quả "đề cử **tự động** ngoài pilot". REQ-48 hoãn toàn bộ (cả đề cử thủ công của quản trị viên); F-07 bảng dữ liệu "không nhập nội dung cộng đồng vào kho (REQ-48 hoãn)", "Không bao gồm: đề cử từ cộng đồng vào kho (REQ-48 hoãn)", S-24 "thẻ ... ẩn". Chữ "tự động" ngụ ý đề cử thủ công có mặt trong pilot: nguy cơ mở lại REQ-48 | **Nặng** (F-07-R9-1) |
| F-07 ĐK 22 (B2-07-08) | "quy tắc tự duyệt chờ PO" lỗi thời: PO đã trả lời Q5.5 (F-07 dòng "PO đã trả lời ... pilot một quản trị viên tự duyệt biên tập; chờ 24 giờ không là xác nhận chuyên môn"). Kết quả không nêu "bài Có thiếu bằng chứng giữ ở nháp" (ĐK 3). Bước "Chờ 24 giờ" là ca âm hợp lý (bản 2 từng dùng chờ 24 giờ) | Nhẹ (F-07-R9-2) |
| F-08 ĐK 29 | Khớp REQ-40, CON-05, LS-09 | Đạt |
| F-08 ĐK 30 (B2-08-07) | "Không có ngày giờ/nơi sinh **chưa chọn**" gợi ý trường sinh có thể được chọn cho khách; F-08 ĐK 8 tuyệt đối: "dữ liệu cho khách thì không có họ tên, ngày, giờ, nơi sinh" | Nhẹ (F-08-R9-1) |
| F-09 ĐK 20, 21 | Khớp REQ-10 (ba phần), CON-01, không có tab bộ môn hoãn | Đạt |
| F-10 ĐK 17 (B2-10-02) | "kinh nghiệm, thế mạnh, **khuynh hướng**": hồ sơ F-10 và REQ-12 là "bộ môn, kinh nghiệm, thế mạnh, phong cách"; "Admin duyệt rồi bật": F-10 chỉ có "quản trị viên bật" | Nhẹ (F-10-R9-1) |
| F-10 ĐK 18 (B2-10-04) | Yếu hơn F-10 ĐK 12 (F10-N3: phát hiện mẫu thì "không cho bật cho đến khi sửa"); neo CON-03 không đúng (nên là REQ-11, CON-11 và đoạn "Không công khai email ... liên kết phòng họp") | Nhẹ (F-10-R9-1) |
| F-14 ĐK 17 (B2-14-01) | Khớp CON-05, T-15, REQ-29. "câu hợp lệ trả xong" không rõ là câu nào; trùng F-06 ĐK 26 | Nhẹ (F-14-R9-1) |

**Không có ĐK Bộ 02 nào ghi PO đã duyệt; không có mã REQ/CON sai hẳn.** Neo lỏng: F-03 ĐK 23 (CON-03), F-03 ĐK 25 (REQ-34), F-10 ĐK 18 (CON-03).

## 3. Phát hiện mới (mã `<F-xx>-R9-n`)

Tổng: **Nghiêm trọng 0; Nặng 4; Nhẹ 14.** Tất cả Mở.

### Nặng

| Mã | Vị trí | Trích | Vấn đề | Đề xuất |
|---|---|---|---|---|
| **F-03-R9-1** | F-03 ĐK 24 so với "Thông tin hiển thị", bước 7, S-18 | "Mở T1 và nút nguồn. ... Nhãn ý kiến cộng đồng, nhãn chuyên gia riêng; không gọi nội dung là bài tri thức đã duyệt." | F-03 không có "nút nguồn" nào (tìm trong F-01 và F-03 không thấy). Nhãn "ý kiến cộng đồng" (CON-09: "luôn được gắn nhãn là ý kiến cộng đồng") chỉ xuất hiện ở ĐK này, không ở bảng dữ liệu, bước 7 hay ví dụ; chỉ `ux.md` dòng 7 có. Không rõ R3 (chuyên gia, trong chủ đề cộng đồng) mang hai nhãn hay một. Một ĐK P0 không thực hiện được theo bước viết, và hai cách đọc cho hai kết quả | Đưa quy tắc nhãn vào thân F-03 (bảng, bước 7, ví dụ R3), bỏ "nút nguồn" hoặc nói đó là nút nào và của tính năng nào |
| **F-04-R9-1** | F-04 ĐK 27; "Không bao gồm" | "(B2-04-08; REQ-27) Thông báo trả lời ... Gửi R5, lặp lại cùng yêu cầu, mở email cũ sau thu hẹp. ... U1 nhận thông báo đúng một lần" so với "Không bao gồm: ... thông báo thư" | Không rõ pilot có thư "trả lời" này hay không. REQ-36 (hỏi lại, báo người phản hồi) là P1, "không" trong `ma-tran-phu-mvp.md`; F-11 bảng thư: "(khi bật)" và "(REQ-36 và REQ-43 chưa bật thì không có thư tương ứng)"; REQ-27 gắn "có câu trả lời hoặc phản hồi hỏi lại (REQ-36)". Nếu thư trả lời cộng đồng thuộc pilot, F-04 phải sở hữu (đang loại trừ); nếu không, ĐK 27 mở lại REQ-36. Dev và QA không biết có phải làm hay không | Chọn một cách đọc, ghi vào F-04 "Ranh giới", "Phục vụ" (thêm REQ-27) và F-11 bảng thư; hỏi PO nếu không suy ra được từ REQ-27; đổi nhãn ĐK 27 thành [B] hoặc "ngoài pilot" nếu không có |
| **F-05-R9-1** | F-05 ĐK 22 so với bảng đích | "(B2-05-04) ... Mở lại 8/12, **chọn hỏi chuyên gia**. ... Tìm được đúng bản; chọn phần gửi; không gửi tự động." | "Hỏi chuyên gia" không phải tên đích nào của bảng đích F-05; nếu hiểu là "câu hỏi tìm hiểu dịch vụ" thì là đích REQ-43 (P1, chưa bật, "không tự bật REQ-43"; handover mục 3: "Không thêm nguồn bài Khám phá hoặc đích REQ-43"); nếu là yêu cầu đặt lịch thì phải nói vậy. ĐK như viết có thể khiến Dev dựng đường vào REQ-43 | Thay "hỏi chuyên gia" bằng "yêu cầu đặt lịch (F-11)" hoặc ghi rõ ngoài pilot |
| **F-07-R9-1** | F-07 ĐK 19 | "(B2-07-05; REQ-16,48) ... thử tự nhập bằng đề cử. **Mong đợi:** Không tự biến thành tri thức, đề cử tự động ngoài pilot." | REQ-48 hoãn khỏi pilot hoàn toàn (đề cử thủ công cũng là REQ-48) và requirements ghi chỉ có "đề cử thủ công REQ-48" trong mục hoãn. Chữ "đề cử **tự động** ngoài pilot" ngụ ý đề cử thủ công có trong pilot; F-07 và F-02 (S-24 không có thẻ đóng góp) đều nói không có. Kết quả mong đợi không nói "không có đường vào đề cử nào" | Viết lại: "Pilot không có nút hay đường đề cử nội dung cộng đồng (REQ-48 hoãn); R3 không xuất hiện trong kho, không làm căn cứ cho AI" |

### Nhẹ

| Mã | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|
| F-02-R9-1 | F-02 ĐK 36–40 | (a) Nhãn: ĐK 38 gắn [P][S] nhưng bước 10 ghi thư cảnh báo "≤ 1 thư/24 giờ" là "[Dev thực hiện, bản mẫu chưa có]"; ĐK 39 gắn [P][S] nhưng ĐK 32 ghi chính sách đổi bản "Bản mẫu không kiểm". (b) ĐK 36–40 không có dữ liệu, thao tác cụ thể như danh sách kiểm yêu cầu ("Mỗi điều kiện có dữ liệu, thao tác, kết quả, mức kiểm và mã ca") và chưa vào bảng "Dữ liệu kiểm thử" (121 ca). (c) ĐK 36 thiếu vế Q1 "không cho gửi tới đích cũ" khi nguồn bị thu hồi. (d) ĐK 37 chỉ phủ đồng hồ phiên; dòng bảng Q2 "Đúng 24 giờ 00 phút" của **liên kết xác nhận** vẫn không có ca (ĐK 6 chỉ 23:59 và 24:01). (e) ĐK 39(i) "thông báo" lệch Q4 "hỏi đồng ý lại chính sách ở lần đăng nhập kế, cho đọc trước"; (ii) thiếu "người đang đăng nhập được hỏi ở lần dùng kế". (f) Bảng P1..P10: P9 chưa theo (i)(ii) | Sửa nhãn; thêm dữ liệu và mã; bổ sung các vế thiếu |
| F-02-R9-2 | F-02 dòng 3 | Tệp đã đổi (ĐK 36–46) nhưng đầu tệp vẫn "bản 5 ... chưa rà soát lại độc lập bản 5"; PO duyệt "theo đúng phiên bản và mã băm" sẽ không biết bản nào (cùng loại #49). Dòng 200 và 246 mâu thuẫn về "bản 3 hay 4" (R8-6) | Nâng số bản (bản 6), ghi lịch sử rà R-03, R-08, R-09, sửa dòng 246 theo tiêu đề thật của tệp kết quả |
| F-02-R9-3 | F-02 ĐK 41–46 | Trùng ĐK 1..5, 22, 27/36, 39, 40 (hai oracle cho một hành vi, ngược chỉ dẫn "chỉ thêm phần thiếu thực sự"); không có mã `F02-xx` (dùng `B2-`); `example.invalid` so với `example.test`; ĐK 43 "theo đề xuất F-02" lỗi thời; ĐK 44 "liên kết cũ" và ĐK 46 lẫn đổi phiên bản với đổi mục đích (bảng mục 2.1); B2-02-08 không có chỗ ở F-02 | Gộp vào ĐK sẵn có (ghi `B2-02-xx` làm nhãn phụ), sửa hai câu mơ hồ, trỏ B2-02-08 sang F-13 ĐK 5 |
| F-02-R9-4 | F-02 ĐK 36 so với bước 14 | "cùng trang còn mở" nhưng không nêu hộp "Phiên đã hết hạn" là lớp phủ trên trang đang soạn hay chuyển trang; nếu chuyển trang (đăng nhập ở thẻ khác hoặc qua S-03) thì chữ giữ "chỉ trong trang đang mở" mất. Ca F02-27a..27c đã có ở bản mẫu nhưng đặc tả không mô tả | Nêu hộp đăng nhập tại chỗ hay không; nếu đăng nhập ở thẻ khác thì chữ có còn không |
| F-03-R9-2 | F-03 ĐK 18 | "Chỉ mục công cụ tìm kiếm bên ngoài ... không còn nội dung ... ngay ở yêu cầu kế tiếp" trái REQ-04 (3)/(4) ("hạn chế được truy cập trên CAT, không thu hồi được mọi bản sao bên ngoài", "thu hẹp có hiệu lực ngay trên CAT") và chính câu sau "bản sao ở bên ngoài CAT không thu hồi được". Chỉ mục ngoài là bản sao ngoài CAT | Chỉ hứa phần CAT kiểm soát: trả "không khả dụng", không phục vụ bản xem trước/đệm của CAT ngay; chỉ mục ngoài ghi là không thu hồi được |
| F-03-R9-3 | F-03 ĐK 22, 23, 25 | Xem mục 2.2: "quản lý T3" thuộc F-04; "xem 2 trang" so với "tải thêm"; không số cụ thể; ĐK 25 gộp F-01; neo CON-03/REQ-34 lỏng; không mã `F03-` | Sửa tại chỗ |
| F-04-R9-2 | F-04 ĐK 23, 26; bước 12 | ĐK 23 không có bước trong "Cách hoạt động", không ví dụ; không nêu quy tắc giao phạm vi (trích từ nguồn Thành viên không vào bài Internet) nên ĐK 26 là nơi duy nhất; "đổi R1" mơ hồ; bước 12 còn "nếu PO duyệt Q1" | Thêm bước và một câu ví dụ; sửa bước 12 |
| F-05-R9-2 | F-05 bảng đích (hàng Yêu cầu đặt lịch), "Quyết định cần PO" | Mô hình [Đ] "quyền phần C không áp cho ghi chú đính kèm" chưa được phản ánh ở F-02 phần C và S-24 (C chỉ nêu "phần chọn cho buổi", "chuyên gia chỉ thấy phần bạn tự gõ"; không nói ghi chú đã đính có thu hồi được không, F-11-R8-1 cũng chưa trả lời). "Quyết định cần PO" vẫn ghi "Chưa có câu hỏi mới" dù hàng bảng ghi "chờ PO nếu muốn chặt hơn". Ngoài ra F-11 ĐK 4(a) "chỉ ghi chú có quyền trích" lệch với REQ-07 và F05-7 (thiếu quyền trích vẫn gửi lời tự viết) | Đưa vào "Quyết định cần PO"; nêu thu hồi ở F-02 phần C; sửa F-11 ĐK 4(a) |
| F-05-R9-3 | F-05 ĐK 22, 23 | ĐK 22 "Tìm được đúng bản" không định nghĩa (phiên bản con trỏ? bản ghi chú?); ĐK 23 "chưa có quyền công khai" không có khái niệm ở F-05. B2-05-06 (lời chuyên gia, REQ-38) và B2-05-07 (xóa một ghi chú, N2 không bị xóa theo) chưa có ĐK riêng: ĐK 3 không nêu "ghi chú khác dùng chung nguồn không bị xóa theo" | Định nghĩa hoặc đổi chữ; thêm hai vế còn thiếu |
| F-06-R9-1 | F-06 ĐK 24 | Xem mục 2.3 (nhãn [S] so với [B] của ĐK 12, oracle chủ quan) | Ghi phụ thuộc CH-03; viết oracle quan sát được (ví dụ: không có câu khẳng định tình cảm của người kia; có ≥ 1 bước hành động) |
| F-07-R9-2 | F-07 ĐK 16, 20, 22 | Xem mục 2.3 | Nêu kết quả cụ thể; bỏ "chờ PO" |
| F-08-R9-1 | F-08 ĐK 30 | "chưa chọn" trái ĐK 8 | Viết "không có trường sinh nào, dù người dùng chọn gì" |
| F-10-R9-1 | F-10 ĐK 17, 18 | Xem mục 2.3 | Dùng đúng tên trường; trỏ F10-N3 |
| F-14-R9-1 | F-14 ĐK 17 | "câu hợp lệ" không rõ; trùng F-06 ĐK 26 | Nêu câu nào hoàn tất; trỏ ĐK F-06 |

## 4. Verdict

| Tính năng | Verdict | Lý do ngắn |
|---|---|---|
| F-02 (bản 5 + ĐK 36–46) | **ĐƯỢC** (về đặc tả; không phải duyệt PO) | F-02-R8-1 đã sửa; không còn Nặng là lỗi đặc tả. **#35 vẫn mở do chờ PO (ca 3) và Dev (giới hạn theo người yêu cầu)**, không thể ghi "Hoàn thành". Còn Nhẹ cần dọn: R8-2, R8-3, R8-5, R9-1..R9-4, #44, #45, #46, #52 |
| F-03 (bản 3 + ĐK 22–25) | **CẦN SỬA** | F-03-R8-1 đã sửa; Nặng mới F-03-R9-1 (ĐK 24: "nút nguồn" và nhãn "ý kiến cộng đồng" không có trong thân tệp) |
| F-04 (bản 3 + ĐK 23–27) | **CẦN SỬA** | F04-N1, F04-2 đã sửa; Nặng mới F-04-R9-1 (ĐK 27 thư trả lời so với REQ-36 hoãn và "Không bao gồm"). Nhẹ: R8-1 một phần, R8-2 còn mở |
| F-05 (bản 3 + ĐK 22–23) | **CẦN SỬA** | F-05-R8-1 đã sửa (mô hình [Đ], chờ PO); Nặng mới F-05-R9-1 (ĐK 22 "hỏi chuyên gia" có thể là đích REQ-43). Nhẹ: R8-2 còn mở |

**Nhận xét riêng cho mục Bộ 02 ở F-06..F-14:**
- **F-06 (ĐK 24–26): ĐƯỢC**, một Nhẹ (F-06-R9-1).
- **F-07 (ĐK 15–22): CẦN SỬA** riêng mục Bộ 02 vì F-07-R9-1 (REQ-48); các ĐK còn lại ổn, có Nhẹ F-07-R9-2.
- **F-08 (ĐK 29–30): ĐƯỢC**, một Nhẹ.
- **F-09 (ĐK 20–21): ĐƯỢC**, không phát hiện.
- **F-10 (ĐK 17–18): ĐƯỢC**, một Nhẹ.
- **F-14 (ĐK 17): ĐƯỢC**, một Nhẹ.

## 5. Số liệu

- **Phát hiện mới R9:** Nghiêm trọng 0; **Nặng 4** (F-03-R9-1, F-04-R9-1, F-05-R9-1, F-07-R9-1); **Nhẹ 14** (F-02: 4, F-03: 2, F-04: 1, F-05: 2, F-06: 1, F-07: 1, F-08: 1, F-10: 1, F-14: 1).
- **Nặng cũ đã đóng vòng này (trong chữ đặc tả):** F-02-R8-1, F-03-R8-1, F-05-R8-1, F04-N1, F04-2.
- **Nhẹ cũ:** đã sửa F-03-R8-1 phần Nặng; còn Mở F-02-R8-2, R8-3, R8-5, F-04-R8-2, F-05-R8-2, #52; sửa một phần F-02-R8-4, R8-6, F-03-R8-2, F-04-R8-1, #44, #45, #46/#50.
- **Nặng Mở sau R-09:**
  1. F-03-R9-1 (F-03 ĐK 24): "nút nguồn" không tồn tại; nhãn "ý kiến cộng đồng" (CON-09) không có trong thân F-03.
  2. F-04-R9-1 (F-04 ĐK 27): thư thông báo trả lời mâu thuẫn REQ-36 hoãn, F-11 "khi bật" và F-04 "Không bao gồm thông báo thư".
  3. F-05-R9-1 (F-05 ĐK 22): "chọn hỏi chuyên gia" có thể là đích REQ-43 ngoài pilot.
  4. F-07-R9-1 (F-07 ĐK 19): oracle "đề cử tự động ngoài pilot" ngụ ý đề cử thủ công REQ-48 có trong pilot.
  5. (Không tính là lỗi đặc tả) F-02 #35: chờ PO chọn phương án ca 3 và Dev làm giới hạn theo người yêu cầu.
- **Không có ghi "PO đã duyệt" ở bất kỳ tệp nào trong phạm vi.**

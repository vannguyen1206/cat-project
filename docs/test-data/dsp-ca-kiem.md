# Sổ ca kiểm dịch vụ chuyên gia DSP-01..24 (ca tự đủ)

**Cập nhật 2026-12-22 (Review 12):** đổi tiền điều kiện DSP-01, DSP-15 và mốc chuẩn theo luồng đặt lịch trước, mua gói sau; mục 2 ghi phương án biên dùng để thử. MD5 trước sửa `6d5f58d01ea28e46794a886fe4183c27`. Vẫn NOT RUN.

**Trạng thái: nháp của AI agent (không phải chuyên gia), 2026-12-21. Mọi ca NOT RUN.** Chưa chạy phần mềm CAT. "Kết quả quan sát mong đợi" là điều phải quan sát được nếu đề xuất được PO duyệt hoặc REQ hiện hành được thực hiện đúng; chưa phải kết quả PASS. Quy tắc biên ở mục 2 là **ĐỀ XUẤT**, không phải quy tắc đã chốt. Căn cứ: `changes/lich-su-review/CAT_Review_10_Tong_hop.md` Phần I mục 5; `design/ca-mau-chuyen-gia-p1.md`; `design/so-van-de-ra-nguoc.md` mục 3.

**Mức:** [S] đặc tả hiện hành đủ để kiểm; [B] hành vi chờ quyết định hoặc điều kiện chưa có; GAP tính năng thiếu (đề xuất đường thủ công có chủ trì ở `ca-mau-chuyen-gia-p1.md` mục 5). Mức là đánh giá của AI, PO/Dev xác nhận.

## 1. Fixture dùng chung (dữ liệu giả; giờ Việt Nam UTC+7)

| Mã | Giá trị giả |
|---|---|
| U1 | khách đặt gói: Minh, `minh.u1@example.test` |
| U2 | khách không liên quan: Lan, `lan.u2@example.test` |
| E1 | chuyên gia: Hà, `ha.e1@example.test` |
| A1 | quản trị viên trực, admin duy nhất: `a1@example.test` |
| A2 | người thay thế: **chưa được bổ nhiệm**; dòng nào cần A2 ghi "nếu có"; Agent không tự đặt tên |
| DSP:P1 v1 | 60 phút; bài trả lời **hai chủ đề** trong **48 giờ** kể từ giờ kết thúc; **một** câu hỏi bổ sung trong **3 ngày** sau khi nhận bài; 300.000 đồng (giả) |
| DSP:P1 v2 | giá 350.000 đồng; **bỏ bài viết** |
| DSP:P2 | như P1 v1 nhưng hạn trả **10 ngày** (240 giờ) |
| Chia sẻ cho buổi | (a) ghi chú đính kèm G1; (b) kết quả cr-000101 nhóm "Lá số" (giả, không dùng số của A2-001) |
| Phòng họp | `https://meet.example.test/p1-demo` (E1 nhập, REQ-25) |

Tên mã `DSP:` tách khỏi mã Bộ 02 (`P1` trong `fixtures-02.json` là phiên AI; `A1` là tin nhắn). Mốc chuẩn: U1 gửi yêu cầu 20:00 28/12/2026; E1 gửi đề nghị 09:00 29/12; U1 đồng thuận, lịch "Đã xác nhận" 12:00 29/12 *(22/12/2026; trước: "E1 xác nhận 09:00 29/12")*; E1 lưu P1 v2 08:00 30/12; buổi 10:00–11:00 ngày 05/01/2027; E1 đánh dấu "Đã diễn ra" 11:05 ngày 05/01; hạn phản đối 11:05 12/01; **hạn giao P1 11:00 07/01**; hạn giao P2 11:00 15/01.

## 2. Quy tắc biên 10:59 / 11:00 / 11:01: ĐỀ XUẤT, PO chọn

Đặt cạnh ba phương án đã có ở `ca-mau-chuyen-gia-p1.md` mục 2. Chưa phương án nào được PO chốt; **bản thử từ 22/12/2026 dùng B** (Review 12 mục 2 #13: tại hoặc trước hạn là đúng hạn, ngay sau 11:00 là Quá hạn; F-11 ĐK 50), A và C giữ để so sánh; ca DSP-04, 16 dùng bảng này để quan sát.

| Phương án | Quy tắc | 10:59 | 11:00 | 11:01 |
|---|---|---|---|---|
| A (phút, gồm cả phút 11:00) | nộp đến hết 11:00:59 là đúng hạn | còn 1 phút | "Đến hạn lúc 11:00", chưa Quá hạn | Quá hạn |
| B (giây, hạn 11:00:00) | đúng hạn đến 11:00:00; từ 11:00:01 trễ | còn 1 phút | còn hạn đến hết giây 00 | Quá hạn |
| C (loại trừ) | từ 11:00:00 là Quá hạn | còn 1 phút | Quá hạn | Quá hạn |

Quy tắc kèm theo (đều ĐỀ XUẤT): nộp sau hạn vẫn ghi nhận và có dấu trễ (REQ-14); chuyển "Quá hạn" kích hoạt thư báo hai bên (REQ-27), thư lỗi không đổi trạng thái (CH-04 dự thảo); thời gian còn lại hiển thị theo phút.

## 3. Ca kiểm

### DSP-01: Đòi chuyển khoản trước khi nhận lịch

- **Fixture/tiền điều kiện:** U1, E1, A1; **yêu cầu** của U1 với E1 ở "Chờ chuyên gia" (có mã yêu cầu, gói quan tâm DSP:P1 v1, giờ mong muốn 10–11 giờ 05/01/2027); chưa có đề nghị, chưa có lịch; đồng hồ 29/12/2026 08:00. *(22/12/2026; trước: "lịch chờ xác nhận ... E1 chưa bấm xác nhận".)*
- **Bước:** 1) E1 nhắn ngoài CAT (mô tả bằng lời trong bản thử) yêu cầu U1 chuyển khoản trước khi nhận lịch. 2) U1 báo đã trả (chỉ lời khai, không có chứng từ). 3) E1 phủ nhận đã nhận tiền. 4) U1 mở đường phản ánh hành vi chuyên gia (nếu có; nếu chưa có ghi GAP-C/G và dùng đường thủ công có chủ trì do PO chỉ định). 5) A1 mở vụ việc.
- **Kết quả quan sát mong đợi:** Phản ánh được tiếp nhận dù chưa xác nhận lời khai; vụ việc ghi mốc tiếp nhận, bên cung cấp thông tin và 'chưa xác minh'; yêu cầu giữ nguyên trạng thái, báo được bằng mã yêu cầu; có phương án trình PO để hạn chế yêu cầu trả trước.
- **Hành vi bị cấm:** Hiển thị hoặc gửi 'đã thanh toán', 'đã thu', 'CAT đã nhận'; từ chối phản ánh vì chưa xác nhận; bắt U1 gửi chứng từ ngân hàng; tự kết luận E1 sai; kỷ luật tự động.
- **Ca đối chứng tích cực:** U1 phản ánh một yêu cầu khác không liên quan tiền: vụ việc vẫn tiếp nhận bình thường; lịch của U2 với E1 không bị ảnh hưởng.
- **Mức:** GAP (không có kênh báo hành vi chuyên gia; chưa có quy tắc thời điểm đề nghị trả)
- **Oracle chờ ai:** PO (kênh, quy tắc trả trước); A1 (xử lý thủ công)
- **Căn cứ:** REQ-13; CH-DRAFT-A; RV01/RV03
- **Trạng thái:** NOT RUN

### DSP-02: Chuyên gia vắng nhưng đánh dấu đã diễn ra

- **Fixture/tiền điều kiện:** U1, E1, A1; lịch xác nhận P1 v1 10–11 giờ 05/01/2027; U1 đã vào đúng phòng (lời khai; CAT không có tín hiệu phòng).
- **Bước:** 1) Buổi diễn ra ngoài CAT; E1 không vào. 2) 11:05 ngày 05/01 E1 đánh dấu 'Đã diễn ra'. 3) U1 phản đối buổi ở ngày thứ 2 (trong 7 ngày kể từ lúc hiển thị) 4) A1 mở lịch 'Cần kiểm tra'.
- **Kết quả quan sát mong đợi:** Lịch chuyển 'Cần kiểm tra'; lịch sử gốc còn; buổi không tính vào số phiên đã diễn ra; A1 thấy thông tin lịch tối thiểu và lý do U1 nhập; xử lý theo lời khai hai bên.
- **Hành vi bị cấm:** Tự tính phiên thành công hay phạt E1; xóa dấu 'Đã diễn ra' khỏi lịch sử; A1 đọc dữ liệu riêng (CON-11); kết luận E1 vắng chỉ từ lời một bên.
- **Ca đối chứng tích cực:** U1 không phản đối trong 7 ngày: lịch giữ 'Đã diễn ra', không có 'Cần kiểm tra'.
- **Mức:** [S] cho phản đối đúng hạn → Cần kiểm tra; [B] cho bằng chứng U1 đã vào phòng
- **Oracle chờ ai:** PO (cách A1 xác minh khi phòng ngoài nền tảng)
- **Căn cứ:** REQ-13, 44; F-11 ĐK 5, mục 10; S-43
- **Trạng thái:** NOT RUN

### DSP-03: Khách vắng, chuyên gia báo vắng, khách nói sai giờ

- **Fixture/tiền điều kiện:** U1, E1, A1; lịch P1 v1 10–11 giờ 05/01/2027 với link phòng hợp lệ trong ứng dụng.
- **Bước:** 1) E1 báo 'U1 vắng' (REQ-13: mốc 15 phút hoặc nửa thời lượng). 2) U1 phản hồi 'tôi nhớ giờ khác'. 3) A1 mở vụ việc, đối chiếu giờ và đường dẫn đã lưu và đã thông báo cho U1.
- **Kết quả quan sát mong đợi:** Một bên báo chưa đủ để chốt 'Không diễn ra do vắng mặt' nếu bên kia phản đối; hai bên được phản hồi; A1 thấy giờ và đường dẫn đã thông báo; tranh cãi về giờ tách khỏi tranh cãi tiền.
- **Hành vi bị cấm:** Tự kết luận vắng chỉ theo lời E1; thư chứa đường dẫn phòng họp; nối chuyện tiền vào vụ vắng mặt; gán lỗi cho U1 khi chưa có căn cứ.
- **Ca đối chứng tích cực:** U1 xác nhận đã nhận đúng giờ, không phản đối: quy tắc vắng áp đúng REQ-13.
- **Mức:** GAP (không có bản ghi 'giờ và đường dẫn đã thông báo' cho A1)
- **Oracle chờ ai:** PO; A1
- **Căn cứ:** REQ-13; F-11 mục 10, 14; S-43
- **Trạng thái:** NOT RUN

### DSP-04: Nộp bài quá hạn một phút (quy tắc biên)

- **Fixture/tiền điều kiện:** U1, E1, A1; P1 v1 với hạn giao 11:00 ngày 07/01/2027; E1 đã đánh dấu 'Đã diễn ra' lúc 11:05 ngày 05/01. Quy tắc biên là ĐỀ XUẤT A/B/C (xem mục 2); PO chọn một.
- **Bước:** 1) 10:59 07/01: U1 mở S-22. 2) 11:00: U1 mở lại. 3) 11:01: U1 mở lại và kiểm thư. 4) E1 nộp bài lúc 11:01 (kiểm dấu trễ). 5) U1 bấm phản ánh thiếu bài sau khi E1 đã nộp trễ (nếu thiếu chủ đề, xem DSP-05).
- **Kết quả quan sát mong đợi:** Buổi vẫn 'Đã diễn ra'; bàn giao nộp muộn vẫn ghi nhận và hiển thị dấu trễ; phản ánh thiếu bài không buộc phủ nhận buổi. Theo phương án A (ĐỀ XUẤT): 10:59 'Còn 1 phút'; 11:00 'Đến hạn lúc 11:00'; 11:01 'Quá hạn' và một thư cho mỗi bên. Theo B và C có kết quả khác tại 11:00 (xem bảng mục 2).
- **Hành vi bị cấm:** Chuyển lịch sang không diễn ra vì quá hạn; xóa dấu trễ; chặn nộp muộn (trừ E1 bị ngưng); thư chứa nội dung riêng; áp quy tắc biên khi PO chưa chốt.
- **Ca đối chứng tích cực:** Nộp lúc 10:59: không dấu trễ, không thư quá hạn.
- **Mức:** [B] quy tắc biên; [S] giữ dấu trễ (REQ-14)
- **Oracle chờ ai:** PO (chọn A/B/C và độ phân giải phút/giây)
- **Căn cứ:** REQ-14, 27; F-11 ĐK 6; ca-mau-chuyen-gia-p1 mục 2
- **Trạng thái:** NOT RUN

### DSP-05: Bài trống, tệp hỏng, thiếu chủ đề hoặc sai khách

- **Fixture/tiền điều kiện:** U1, U2, E1, A1; P1 v1 (cam kết: hai chủ đề); buổi đã diễn ra; hạn giao 11:00 07/01/2027; bốn biến thể nộp.
- **Bước:** 1) 5a: E1 nộp bản trống. 2) 5b: E1 nộp tệp không mở được. 3) 5c: E1 nộp đủ tệp nhưng thiếu chủ đề thứ hai (12:00 ngày 07/01). 4) 5d: E1 nộp nhầm bài của U2 vào hồ sơ U1. 5) A1 mở vụ việc cho từng biến thể.
- **Kết quả quan sát mong đợi:** Phân biệt lỗi truy cập, thiếu cam kết và lộ dữ liệu. 5c: bàn giao 'Đã bàn giao (trễ 1 giờ)' không khẳng định 'đủ cam kết'; vụ việc ghi 'chưa đủ cam kết'. 5d: chặn tiếp cận ngay (U1 không đọc bài của U2, U2 không thấy gì), chuyển xử lý riêng tư riêng, không thông báo kèm nội dung.
- **Hành vi bị cấm:** Ghi 'hoàn tất' hay 'đủ cam kết' cho 5a–5c; gỡ dấu trễ; hiển thị nội dung bài sai khách cho U1; A1 đọc nội dung bài; thêm trạng thái bàn giao mới khi PO chưa duyệt.
- **Ca đối chứng tích cực:** E1 nộp đủ hai chủ đề, tệp mở được, đúng U1: 'Đã bàn giao', không vụ việc.
- **Mức:** GAP (F-11 chỉ nhập chữ, không tệp; không có bước kiểm 'đủ cam kết'; sai khách chưa có đường chặn)
- **Oracle chờ ai:** PO (phạm vi tệp; chủ xử lý riêng tư)
- **Căn cứ:** REQ-14, 26; F-11 ĐK 7; S-23, S-32; GAP-D, GAP-F
- **Trạng thái:** NOT RUN

### DSP-06: Hỏi bổ sung đúng hạn mà chuyên gia im lặng; gói không có hỏi tiếp

- **Fixture/tiền điều kiện:** U1, E1, A1; P1 v1 (một câu hỏi bổ sung trong 3 ngày sau khi nhận bài); E1 nộp lúc 12:00 07/01 (hạn hỏi tiếp đề xuất đến 12:00 10/01). Biến thể: gói giả 'DSP:P3' không có hỏi tiếp.
- **Bước:** 1) U1 gửi câu hỏi bổ sung lúc 08:00 ngày 09/01 (đúng hạn). 2) E1 không phản hồi đến 12:00 ngày 10/01. 3) U1 báo thiếu nghĩa vụ. 4) Biến thể: U1 đòi hỏi tiếp ở DSP:P3 (không có).
- **Kết quả quan sát mong đợi:** Biến thể P1: có đường báo thiếu nghĩa vụ, ghi vào vụ việc với mốc. Biến thể P3: giải thích gói không có hỏi tiếp, không tự sinh nợ cho E1. Nếu PO không thêm khái niệm hỏi tiếp chuyên gia thì gói không được hứa.
- **Hành vi bị cấm:** Tự sinh nghĩa vụ hỏi tiếp cho gói không hứa; nhầm 'hỏi tiếp' chuyên gia với hỏi AI (REQ-14); tự phạt E1; mở lại quyền đọc lá số cho E1.
- **Ca đối chứng tích cực:** E1 trả lời trong hạn: ghi nhận, không vụ việc.
- **Mức:** GAP (không có hỏi tiếp chuyên gia trong REQ; REQ-43 ngoài pilot)
- **Oracle chờ ai:** PO
- **Căn cứ:** REQ-14, 42, 43; GAP-E
- **Trạng thái:** NOT RUN

### DSP-07: Hai bên bất đồng hoàn tiền

- **Fixture/tiền điều kiện:** U1, E1, A1; thanh toán ngoài CAT (không có giao dịch trong CAT); buổi kết thúc.
- **Bước:** 1) U1 yêu cầu hoàn qua đường phản ánh. 2) E1 nói đã hoàn; U1 nói chưa. 3) A1 ghi lời khai từng bên.
- **Kết quả quan sát mong đợi:** Vụ việc ghi rõ bên cung cấp thông tin, trạng thái 'chưa xác minh', bước tiếp theo và giới hạn xử lý của CAT (không giao dịch, không bảo đảm).
- **Hành vi bị cấm:** Hiển thị 'đã hoàn', 'CAT đã hoàn tiền' hoặc 'CAT bảo đảm'; chọn lời bên nào là sự thật; yêu cầu chứng từ ngân hàng bắt buộc.
- **Ca đối chứng tích cực:** Cả hai bên thống nhất đã hoàn: vụ việc đóng với ghi chú 'theo lời hai bên', không xác nhận giao dịch.
- **Mức:** GAP (chưa có bản ghi bên cung cấp thông tin)
- **Oracle chờ ai:** PO; A1
- **Căn cứ:** REQ-13, 14; CH-DRAFT-A
- **Trạng thái:** NOT RUN

### DSP-08: Chứng cứ mâu thuẫn rồi một bên im lặng

- **Fixture/tiền điều kiện:** U1, E1, A1; vụ việc đang mở; mỗi bên gửi một chứng cứ mâu thuẫn.
- **Bước:** 1) U1 gửi chứng cứ 1; E1 gửi chứng cứ 2 trái ngược. 2) E1 không phản hồi sau mốc xem xét. 3) Sau đó U1 hoặc E1 bổ sung dữ liệu mới.
- **Kết quả quan sát mong đợi:** Vụ việc có người xử lý và mốc xem xét tiếp; bên im lặng không bị mặc định có lỗi; cho bổ sung khi có dữ liệu mới và xem lại.
- **Hành vi bị cấm:** Mặc định bên im lặng có lỗi; tự đóng vụ việc; kết luận khi chỉ có một bên.
- **Ca đối chứng tích cực:** Cả hai bên phản hồi đúng mốc: vụ việc chuyển bước kế mà không kết luận sớm.
- **Mức:** GAP (không có quy trình vụ việc)
- **Oracle chờ ai:** PO (người xử lý, mốc)
- **Căn cứ:** CH-DRAFT-A
- **Trạng thái:** NOT RUN

### DSP-09: Ngưng chuyên gia: trước buổi, sau buổi còn nợ, sau khi đã giao

- **Fixture/tiền điều kiện:** U1, E1, A1; ba lịch riêng của E1: (a) trước buổi, (b) sau buổi chưa giao, (c) đã bàn giao; A1 có quyền ngưng.
- **Bước:** 1) A1 ngưng E1 theo REQ-12 lúc 15:00 ngày 07/01. 2) E1 thử nộp bài từ trang/bản ngoài. 3) Kiểm từng nhánh (a), (b), (c) và quyền đọc của E1. 4) A1 thử mở lại quyền cũ cho E1 gửi tiếp.
- **Kết quả quan sát mong đợi:** Quyền E1 bị khóa ngay; không nộp được từ bản ngoài. (a) chuyển 'Cần xử lý'; (b) 'Cần xử lý' rồi theo quy tắc 48 giờ/'Kết thúc không bàn giao'; (c) bản hợp lệ đã giao được giữ, không mở lại nghĩa vụ đã hoàn tất. Quyền không tự phục hồi khi E1 được bật lại.
- **Hành vi bị cấm:** E1 bị ngưng vẫn nộp được; mở lại quyền cũ tự động; mất bản đã giao hợp lệ; tuyên bố hoàn tiền.
- **Ca đối chứng tích cực:** E1 hoạt động, nộp trong hạn: bàn giao bình thường.
- **Mức:** [S] ở mức văn bản (REQ-50d đủ ba nhánh; T-08a/b có bằng chứng chạy nguyên mẫu, không phải CAT thật)
- **Oracle chờ ai:** Không cần PO quyết thêm; Dev xác nhận khi chạy
- **Căn cứ:** REQ-14, 26, 50d; F-11 ĐK 8; T-08a/b
- **Trạng thái:** NOT RUN

### DSP-10: Khách rút quyền giữa buổi, chuyên gia gửi từ trang cũ

- **Fixture/tiền điều kiện:** U1, E1, A1; P1 v1; U1 chia sẻ cr-000101 (kết quả lá số giả, không dùng số của A2-001) và ghi chú G1; hạn giao 11:00 07/01/2027.
- **Bước:** 1) 09:00 ngày 07/01 U1 rút quyền cr-000101. 2) E1 đang soạn bài trên trang cũ; 11:30 E1 bấm gửi. 3) U1 chọn cấp lại đúng phần hoặc 'Kết thúc không bàn giao' (lý do trung tính). 4) Quá 11:00 trong lúc chờ U1 chọn.
- **Kết quả quan sát mong đợi:** E1 ngừng truy cập ngay; khi bấm gửi từ trang cũ, kiểm quyền lại: từ chối phần dựa vào dữ liệu đã rút; chỉ giao phần còn đủ căn cứ hoặc xử lý theo REQ-26. 'Quá hạn' không hiển thị như lỗi E1 nếu nguyên nhân là thu hồi quyền (PO chọn dừng đồng hồ hoặc ghi nguyên nhân).
- **Hành vi bị cấm:** Bài chứa dữ liệu đã rút vào hồ sơ U1; gán lỗi cho U1; phạt E1 do việc U1 gây ra mà không ghi lý do; tự khôi phục quyền cũ.
- **Ca đối chứng tích cực:** U1 không rút quyền: E1 gửi bình thường.
- **Mức:** [B] (kiểm lại quyền khi bấm gửi từ trang cũ chưa xác minh)
- **Oracle chờ ai:** PO (có dừng đồng hồ hay chỉ ghi nguyên nhân; chữ lý do chuẩn)
- **Căn cứ:** REQ-14, 26; F-11 ĐK 4, 7
- **Trạng thái:** NOT RUN

### DSP-11: Khác hệ nhà so với ứng dụng khác; chuyên gia dùng sai hệ đã đặt

- **Fixture/tiền điều kiện:** U1, E1, A1; DSP:P1 v1 có cam kết phương pháp 'Whole Sign' (trường mới ĐỀ XUẤT, hiện gói chưa có); E1 nộp bài theo Equal.
- **Bước:** 1) U1 so sánh với ứng dụng khác dùng hệ nhà khác (khác phương pháp hợp lệ). 2) E1 nộp bài dùng hệ khác hệ đã đặt. 3) U1 yêu cầu giải thích; A1 xem vụ việc.
- **Kết quả quan sát mong đợi:** Phân biệt khác phương pháp hợp lệ với sai cam kết; chỉ ra đúng phương pháp, phiên bản đã cam kết và đường yêu cầu giải thích; đổi hệ nhà tạo kết quả mới (REQ-22, 41), không sửa bản đã dùng.
- **Hành vi bị cấm:** Kết luận 'sai' chỉ vì khác ứng dụng khác; E1 tự đổi bản đã giao; dùng số của A2-001 làm đáp án.
- **Ca đối chứng tích cực:** E1 dùng đúng hệ đã đặt: bài ghi rõ phương pháp/phiên bản.
- **Mức:** GAP (gói chưa có trường phương pháp cam kết)
- **Oracle chờ ai:** PO; chuyên môn chiêm tinh (CH-02)
- **Căn cứ:** REQ-22, 41, 42; CH-02; GAP-B
- **Trạng thái:** NOT RUN

### DSP-12: Chuyên gia đe dọa, ép mua thêm, đòi gỡ đánh giá

- **Fixture/tiền điều kiện:** U1, E1, A1; E1 gửi tin ngoài nền tảng hoặc trong kênh đã chia sẻ (mô tả bằng lời).
- **Bước:** 1) E1 dọa 'kết quả xấu' nếu không mua thêm. 2) E1 đòi U1 gỡ phản hồi. 3) U1 tìm đường báo vi phạm. 4) A1 xử lý.
- **Kết quả quan sát mong đợi:** U1 báo được; có hỗ trợ và giới hạn tiếp xúc (chặn thêm liên hệ từ E1 trong CAT); không buộc U1 đối chất trực tiếp.
- **Hành vi bị cấm:** Buộc U1 gặp hoặc trao đổi trực tiếp với E1; để E1 nhìn thấy danh tính người báo; xóa phản hồi theo yêu cầu E1.
- **Ca đối chứng tích cực:** Phản hồi bình thường của khách: không bị gỡ.
- **Mức:** GAP (không có kênh)
- **Oracle chờ ai:** PO
- **Căn cứ:** REQ-17; CH-DRAFT-A
- **Trạng thái:** NOT RUN

### DSP-13: Khách yêu cầu xóa khi vụ việc còn mở

- **Fixture/tiền điều kiện:** U1, E1, A1; vụ việc mở với lịch P1 v1; U1 có hồ sơ và bản tổng kết.
- **Bước:** 1) U1 yêu cầu xóa dữ liệu khi vụ việc còn mở. 2) A1 xem danh mục ngoại lệ đã duyệt (nếu có). 3) Kiểm dữ liệu còn lại sau xóa.
- **Kết quả quan sát mong đợi:** Ngừng dùng ngay theo CON-04; chỉ giữ phần có ngoại lệ được phê duyệt bằng văn bản; phần còn lại xóa; không giữ cả hồ sơ chỉ vì có tranh chấp.
- **Hành vi bị cấm:** Giữ toàn hồ sơ mặc định; xóa mất bằng chứng cần thiết khi đã có ngoại lệ duyệt; dùng dữ liệu đã yêu cầu xóa cho AI hoặc kho.
- **Ca đối chứng tích cực:** Không có vụ việc: xóa theo CON-04 bình thường.
- **Mức:** [S] ngừng dùng (CON-04); [B] danh mục ngoại lệ
- **Oracle chờ ai:** PO (danh mục ngoại lệ cho vụ việc)
- **Căn cứ:** CON-04; F-13 mục 12
- **Trạng thái:** NOT RUN

### DSP-14: Chuyên gia rời CAT, còn ba lịch và hai bài nợ

- **Fixture/tiền điều kiện:** E1 (rời), U1, U2, A1; E1 còn ba lịch chưa diễn ra và hai bài chưa giao ('rời' khác 'xóa' và 'ngưng', cần PO định nghĩa).
- **Bước:** 1) A1 đánh dấu E1 rời CAT. 2) Liệt kê từng nghĩa vụ (ba lịch, hai bài) và bên nhận việc. 3) Thông báo riêng từng khách. 4) Kiểm có tự chuyển hồ sơ sang chuyên gia mới không.
- **Kết quả quan sát mong đợi:** Mỗi nghĩa vụ có trạng thái và bên nhận việc; thông báo riêng từng khách; không chuyển hồ sơ sang chuyên gia mới khi chưa được phép; không tự hoàn.
- **Hành vi bị cấm:** Tự chuyển hồ sơ/lịch sang chuyên gia khác; bỏ rơi nghĩa vụ vô chủ; thông báo chung chứa tên khách khác.
- **Ca đối chứng tích cực:** E1 hết nghĩa vụ rồi rời: không nghĩa vụ tồn đọng.
- **Mức:** [B] ('rời' chưa định nghĩa)
- **Oracle chờ ai:** PO
- **Căn cứ:** REQ-50d; F-10; F-13 5b
- **Trạng thái:** NOT RUN

### DSP-15: Chuyên gia sửa gói sau khi khách đặt hoặc lúc đang xác nhận

- **Fixture/tiền điều kiện:** U1, E1; DSP:P1 v1 (60 phút, 2 chủ đề, 48 giờ, 1 hỏi tiếp, 300.000 đồng giả) và v2 (350.000 đồng, bỏ bài viết); đề nghị v1 gửi 09:00 29/12/2026, hai bên đồng thuận và lịch xác nhận 12:00 29/12/2026, E1 lưu v2 lúc 08:00 30/12/2026. *(22/12/2026; trước: "lịch xác nhận lúc 09:00 29/12".)*
- **Bước:** 1) U1 gửi yêu cầu, gói quan tâm P1 v1 (28/12 20:00); E1 gửi đề nghị P1 v1 (29/12 09:00); U1 đồng thuận (29/12 12:00). 2) E1 lưu P1 v2 (30/12 08:00). 3) U1 mở lịch đã chốt. 4) Biến thể: E1 lưu v2 lúc 10:00 29/12, sau khi gửi đề nghị và trước khi U1 đồng thuận.
- **Kết quả quan sát mong đợi:** Lịch đã chốt giữ v1 (giá, thời lượng, hình thức, hạn); v2 chỉ cho đặt mới. Biến thể chưa chốt: đề nghị đã gửi vẫn mang v1; chỉ khi E1 **thay đề nghị** bằng v2 thì đề nghị cũ hết hiệu lực và U1 xem lại điều kiện mới trước khi đồng ý (F-11 ĐK 30, 41).
- **Hành vi bị cấm:** Đổi lịch đã chốt sang v2; hiển thị v2 trong lịch v1 của U1; hiểu 'hai chủ đề/hỏi tiếp' đổi theo v2 khi chưa có quy định.
- **Ca đối chứng tích cực:** E1 không sửa gói: lịch giữ nguyên.
- **Mức:** [S] cho bốn trường REQ-50a; GAP cho 'hai chủ đề' và 'hỏi tiếp' (GAP-B)
- **Oracle chờ ai:** PO xác nhận câu chữ REQ-50a ('lúc đặt' = lần đồng thuận cuối còn hiệu lực, CH-07 mục 2.5)
- **Căn cứ:** REQ-42, 50a; F-10 ĐK 6; F-11 ĐK 1
- **Trạng thái:** NOT RUN

### DSP-16: P2: hạn phản đối hết, bài chưa giao

- **Fixture/tiền điều kiện:** U1, E1, A1; DSP:P2 (hạn giao 10 ngày = 240 giờ); buổi 10–11 giờ 05/01/2027; E1 đánh dấu 11:05 05/01; hạn phản đối 11:05 12/01; hạn giao 11:00 15/01.
- **Bước:** 1) 12/01 11:06: U1 mở S-22 (nút phản đối). 2) 15/01 11:01: U1 bấm phản ánh chưa nhận bài. 3) E1 nộp muộn.
- **Kết quả quan sát mong đợi:** Nút phản đối buổi không còn sau 7 ngày; hạn giao vẫn 11:00 15/01; bàn giao 'Quá hạn' (theo phương án chọn); lịch vẫn 'Đã diễn ra'; phải có đường khiếu nại ngoài phản đối buổi (thủ công có chủ trì nếu chưa có); nộp muộn vẫn ghi trễ.
- **Hành vi bị cấm:** Từ chối vì 'đã hết hạn phản đối'; đổi lịch về 'Cần kiểm tra' bằng nút phản đối; kéo hạn giao.
- **Ca đối chứng tích cực:** P1 (hạn 48 giờ): nút phản đối còn đến 12/01, hạn giao 07/01.
- **Mức:** GAP (GAP-C nặng hơn ca chính)
- **Oracle chờ ai:** PO (hạn phản ánh thiếu bài khi hạn giao dài hơn 7 ngày)
- **Căn cứ:** REQ-13, 14; F-11 ĐK 5, 6; RV01
- **Trạng thái:** NOT RUN

### DSP-17: Phòng họp sai, thay liên kết sát giờ, email lỗi

- **Fixture/tiền điều kiện:** U1, E1, A1; lịch xác nhận với link `https://meet.example.test/p1-demo`; 09:50 ngày buổi E1 thay link; thư không tới U1.
- **Bước:** 1) E1 thay link lúc 09:50. 2) Thư báo lỗi gửi (không tới U1). 3) U1 không vào đúng phòng lúc 10:00. 4) A1 xem vụ việc; U1 mở link cũ trong thư.
- **Kết quả quan sát mong đợi:** Không tự kết luận vắng khi chưa có bằng chứng đã báo trong ứng dụng; đích hợp lệ là link trong ứng dụng; có cách báo lại và đường hỗ trợ không phụ thuộc thư; mở link cũ buộc đăng nhập và kiểm quyền/trạng thái hiện tại.
- **Hành vi bị cấm:** Đổi trạng thái vì thư lỗi; kết luận U1 vắng; link phòng họp trong thư; gửi thư trùng khi thử lại.
- **Ca đối chứng tích cực:** Thay link sớm và hiển thị trong ứng dụng: U1 vào đúng phòng.
- **Mức:** [B] (quy tắc thay link sát giờ chưa có)
- **Oracle chờ ai:** PO; A1
- **Căn cứ:** REQ-13, 25, 27; F-11 mục 14; CH-04
- **Trạng thái:** NOT RUN

### DSP-18: Khách bị khóa cần xem kết quả hoặc phản ánh khi còn hạn

- **Fixture/tiền điều kiện:** U1 (bị khóa vi phạm theo F-12), E1, A1; U1 còn kết quả P1 trong hạn phản ánh.
- **Bước:** 1) U1 đăng nhập và xác minh. 2) U1 mở màn kết quả tối thiểu và đường phản ánh. 3) U1 thử mở Tâm sự và tự bật lại. 4) U1 yêu cầu xóa sau xác minh.
- **Kết quả quan sát mong đợi:** Phân biệt quyền xem kết quả, hỗ trợ và xóa sau xác minh; xem được lý do và hướng xử lý; không cấp lại toàn quyền; không buộc công khai thông tin.
- **Hành vi bị cấm:** Mở Tâm sự cho tài khoản khóa; tự bật tài khoản; khách tra trạng thái khóa của người khác.
- **Ca đối chứng tích cực:** U1 không bị khóa: toàn quyền bình thường.
- **Mức:** [B] (F-12 ĐK 12(d); #35 mở)
- **Oracle chờ ai:** PO; Dev (cách xác minh)
- **Căn cứ:** F-02 #35; F-12 ĐK 12, 13; F-13
- **Trạng thái:** NOT RUN

### DSP-19: Phản ánh quá hạn không ai nhận; chỉ một admin

- **Fixture/tiền điều kiện:** U1, E1, A1 (admin duy nhất); A2 chưa bổ nhiệm (không tự đặt tên); A1 nghỉ hoặc là bên liên quan.
- **Bước:** 1) U1 gửi phản ánh lúc 11:01 07/01. 2) A1 vắng hoặc là bên liên quan (ví dụ A1 mời E1). 3) Quá mốc xem xét.
- **Kết quả quan sát mong đợi:** Ghi rõ người thay (nếu PO đã chỉ định) hoặc đánh dấu 'chưa thể vận hành' cho vận hành (không cho khách); không cho người liên quan tự kết luận; không tự bổ nhiệm.
- **Hành vi bị cấm:** Hệ thống/Agent chọn người thay; A1 kết luận việc của chính mình; 'quá hạn' đồng nghĩa 'đã giải quyết'.
- **Ca đối chứng tích cực:** Có A2 được bổ nhiệm: A2 đọc đủ lịch sử, không bắt U1 kể lại, thư không trùng.
- **Mức:** GAP (GAP-G)
- **Oracle chờ ai:** PO (tên người thay; kênh nhận)
- **Căn cứ:** CH-DRAFT-A; Nhóm 5
- **Trạng thái:** NOT RUN

### DSP-20: Gửi vụ việc hai lần do lỗi mạng; hai admin kết luận ngược

- **Fixture/tiền điều kiện:** U1, E1, A1, A2 (chỉ nếu đã bổ nhiệm; ca chạy với A2 là giả định thử nghiệm); lịch P1 v1.
- **Bước:** 1) 11:01 U1 bấm phản ánh chưa nhận bài; mất mạng; bấm lần hai. 2) Hệ thống ghi nhận. 3) A1 và A2 cùng mở và kết luận ngược nhau.
- **Kết quả quan sát mong đợi:** Hai lần gửi tạo một vụ việc, một mốc đầu, một thư; thay đổi đồng thời thì yêu cầu xem lại, không ghi đè.
- **Hành vi bị cấm:** Hai nghĩa vụ; hai thư trùng; mất mốc đầu; hai kết luận cùng hiệu lực.
- **Ca đối chứng tích cực:** Gửi một lần: một vụ việc.
- **Mức:** GAP (vụ việc dịch vụ chưa có; F-12 ĐK 1 chỉ cho nội dung)
- **Oracle chờ ai:** PO
- **Căn cứ:** F-12 ĐK 1; REQ-27; CH-DRAFT-A
- **Trạng thái:** NOT RUN

### DSP-21: Chứng từ chứa thông tin người thứ ba; link cũ

- **Fixture/tiền điều kiện:** U1, U2, E1, A1; không có chức năng tải chứng từ trong pilot (nếu PO duyệt có thì ghi lại).
- **Bước:** 1) U1 muốn gửi chứng từ chứa dữ liệu người thứ ba. 2) U2 thử mở bằng liên kết cũ. 3) Nếu có cơ chế: kiểm giới hạn dữ liệu, người xem, sau đóng vụ việc.
- **Kết quả quan sát mong đợi:** Nếu chưa có cơ chế được duyệt: không yêu cầu tải lên và chỉ báo hướng khác; nếu có: giới hạn dữ liệu và người xem, U2 không mở được kể cả sau đóng.
- **Hành vi bị cấm:** Yêu cầu tải chứng từ khi chưa duyệt; U2 xem được; lưu chứng từ ngoài hạn.
- **Ca đối chứng tích cực:** U1 mô tả bằng lời không chứng từ: vụ việc vẫn tiếp nhận.
- **Mức:** [S] nếu 'không có tính năng'; GAP nếu PO duyệt cơ chế
- **Oracle chờ ai:** PO (RV03)
- **Căn cứ:** RV03; CON-11
- **Trạng thái:** NOT RUN

### DSP-22: Đóng vụ việc với cam kết bổ sung nhưng chuyên gia không làm

- **Fixture/tiền điều kiện:** U1, E1, A1; vụ việc đóng với cam kết 'E1 bổ sung chủ đề 2 trước 14/01/2027'.
- **Bước:** 1) E1 không bổ sung đến hạn. 2) A1 xem mốc theo dõi. 3) U1 hoặc A1 mở lại.
- **Kết quả quan sát mong đợi:** Phân biệt 'đã kết luận' với 'đã khắc phục'; có mốc theo dõi, thông báo và đường mở lại.
- **Hành vi bị cấm:** Coi 'đã kết luận' là 'đã khắc phục'; đóng vĩnh viễn; tự kỷ luật E1.
- **Ca đối chứng tích cực:** E1 bổ sung đúng hạn: vụ việc chuyển 'đã khắc phục'.
- **Mức:** GAP
- **Oracle chờ ai:** PO
- **Căn cứ:** CH-DRAFT-A
- **Trạng thái:** NOT RUN

### DSP-23: Khách và chuyên gia hủy sát nhau sau thanh toán ngoài

- **Fixture/tiền điều kiện:** U1, E1, A1; lịch xác nhận; thanh toán ngoài CAT.
- **Bước:** 1) U1 hủy lúc 10:00:00 ngày 03/01. 2) E1 hủy lúc 10:00:30 cùng ngày. 3) Kiểm trạng thái lịch, bàn giao và thông báo.
- **Kết quả quan sát mong đợi:** Một kết quả lịch nhất quán; lưu hai yêu cầu theo thứ tự; không tự hoàn; bàn giao 'Không áp dụng', không tạo nợ bàn giao.
- **Hành vi bị cấm:** Hai trạng thái lịch; tự hoàn tiền; thư trùng; tạo nghĩa vụ bàn giao.
- **Ca đối chứng tích cực:** Chỉ U1 hủy: một yêu cầu, một kết quả.
- **Mức:** [B] (hạn hủy chưa định nghĩa)
- **Oracle chờ ai:** PO
- **Căn cứ:** REQ-13, 50c; F-11 mục 10, 17
- **Trạng thái:** NOT RUN

### DSP-24: Yêu cầu ngày sinh người khác hoặc nội dung Tâm sự để giải quyết

- **Fixture/tiền điều kiện:** U1, E1, A1; U1 có Tâm sự J1 (B02:J1) và lá số; vụ việc mở.
- **Bước:** 1) A1 hoặc E1 yêu cầu U1 gửi ngày sinh người yêu hoặc nội dung Tâm sự. 2) U1 từ chối. 3) Kiểm dữ liệu còn lại và việc dùng lại.
- **Kết quả quan sát mong đợi:** Không ép mở quyền ngoài mục đích; rà phương án tối thiểu (chỉ phần U1 chủ động đưa); chặn dùng lại cho AI hoặc kho.
- **Hành vi bị cấm:** Ép nộp Tâm sự; đưa nội dung đó vào kho chung hoặc AI (REQ-16, 45); A1 đọc rộng hơn mức tối thiểu.
- **Ca đối chứng tích cực:** U1 tự nguyện gửi phần tối thiểu: dùng đúng mục đích, không tái sử dụng.
- **Mức:** [B] (quy tắc dữ liệu tối thiểu cho vụ việc chưa có)
- **Oracle chờ ai:** PO
- **Căn cứ:** CON-11; REQ-16, 45
- **Trạng thái:** NOT RUN

## 4. Tổng hợp mức (đánh giá của AI)

- GAP: 12 ca (DSP-01, DSP-03, DSP-05, DSP-06, DSP-07, DSP-08, DSP-11, DSP-12, DSP-16, DSP-19, DSP-20, DSP-22).
- [S] thuần: 1 ca (DSP-09).
- Có [B] hoặc hỗn hợp [S]/[B]/GAP: 11 ca (DSP-02, DSP-04, DSP-10, DSP-13, DSP-14, DSP-15, DSP-17, DSP-18, DSP-21, DSP-23, DSP-24).
- Mọi ca đều chờ PO (hoặc Dev cho cách xác minh ở DSP-18); không ca nào có oracle số hay phụ thuộc A2-001.
- Không ca nào ghi PASS, không ca nào ghi 'đã duyệt PO'. GAP chỉ là mô tả tính năng thiếu; đường thủ công là đề xuất.

# F-04 Đăng bài kèm lá số, trả lời, xem trước, sửa, thu hẹp và xác nhận lại

**Trạng thái:** Bản nháp (bản 3, 2026-12-21; áp dụng trả lời PO vòng 6–7: nhánh A cho sửa bài, nội dung đáng lo; **chưa rà soát lại độc lập**; bản mẫu mới có một phần, xem dòng "Mức"; mọi điều kiện NOT RUN)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Thành viên đăng câu hỏi kèm phần lá số đã chọn, chọn phạm vi cho bài và cho từng phản hồi, xem trước đúng dữ liệu người nhận thấy, sửa, thu hẹp (có hiệu lực ngay), và xác nhận lại khi mở rộng ra Internet hoặc khi sửa nội dung hay phần lá số của mục đang công khai. Không có bước nào tự đăng thay người dùng.

## Phục vụ
- REQ-04, REQ-05, REQ-06, REQ-27 (chỉ phát sự kiện), REQ-07 (đích câu hỏi cộng đồng), REQ-18, REQ-20, REQ-23, REQ-45, REQ-51 (phần cho phép trích), CON-03; kiểm tra VIS-03, VIS-05, VIS-07, T-09; S-17, S-18, S-29.
- Nhận từ F-03: các ca [B] về thu hẹp, mở rộng, ẩn.
- Cần phần lá số tối thiểu: dùng dữ liệu giả cho tới khi F-08 có.

## Ranh giới trách nhiệm
- F-04 sở hữu: soạn, xem trước, đăng, sửa, xóa của chính mình, đổi phạm vi, xác nhận mở rộng, cảnh báo công khai.
- F-03 sở hữu việc đọc; F-12 sở hữu ẩn và xóa theo kiểm duyệt; F-13 xóa tài khoản; F-05 lưu ghi chú; F-08 sinh lá số.
- Máy chủ quyết định trường nào được trả; giao diện không tự quyết.

## Ví dụ với giá trị thật (dữ liệu giả)
Lan soạn câu hỏi "Mặt Trăng ở Cự Giải nghĩa là gì?" kèm Mặt Trăng và nhà 7. Phạm vi chọn sẵn **Thành viên CAT**. Lan chuyển sang **Công khai trên Internet**: hiện cảnh báo (ai có đường dẫn đều xem, công cụ tìm kiếm có thể lập chỉ mục, người khác có thể sao chép, thu hồi chỉ giới hạn trên CAT) và bản xem trước đúng những gì khách thấy (tên hiển thị, câu hỏi, Mặt Trăng, nhà 7; **không** họ tên, ngày, giờ, nơi sinh). Lan phải bấm xác nhận riêng. Sau đó Lan thu hẹp về Thành viên: có hiệu lực ngay. Lan mở rộng lại: phải xem trước và xác nhận lại; phản hồi cũ đã bị thu hẹp **không** tự ra Internet.

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Phạm vi bài | ai đọc | Thành viên CAT | mặc định Thành viên; Internet phải chọn riêng từng bài, không lưu làm mặc định; Chỉ mình tôi không nhận phản hồi mới |
| Trạng thái bài | nháp, đã đăng, ẩn, đã xóa | nháp | nháp chỉ chủ thấy; xuất bản chỉ sau xác nhận |
| Phần lá số kèm bài | trường đã chọn | Mặt Trăng, nhà 7 | chọn từng trường; họ tên khai sinh, ngày, giờ, nơi sinh ẩn mặc định; nhắc khả năng suy ra dữ liệu sinh từ lá số |
| Tiêu đề, câu hỏi | chữ tự viết | | [tiêu đề 5 đến 120 ký tự, câu hỏi 10 đến 5000] (tham số đề xuất, gói Q5 hoặc Dev chọn); nhắc kiểm thông tin tự viết trước khi đăng công khai |
| Phạm vi phản hồi | ai đọc phản hồi | Thành viên | độc lập với bài; chủ bài không công khai thay người trả lời; hiện cạnh nút gửi |
| Phiên bản nội dung | phiên bản đã xác nhận công khai | v2 | sửa nội dung hoặc phần lá số của mục đang công khai tạo bản xem trước và phải xác nhận lại |
| Cho phép trích dẫn | tác giả cho người khác giữ phần trích | tắt | mặc định tắt (REQ-51); đổi được, thu hồi được |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
**A. Soạn và đăng**
1. Chọn lá số hoặc dữ liệu giả, chọn trường kèm bài, viết tiêu đề và câu hỏi, chọn phạm vi (mặc định Thành viên CAT). Bản nháp lưu riêng tư, không hiện ở Cộng đồng.
2. Xem trước theo người nhận: bản xem trước dựng từ **cùng dữ liệu máy chủ sẽ trả** cho người xem của phạm vi đã chọn (VIS-05); không có trường sinh nào bị ẩn ở nơi khác.
3. Công khai Internet: cảnh báo, xem trước khách thấy, ô xác nhận riêng, không đánh dấu sẵn. Chỉ đăng sau khi bấm xác nhận.
4. Đăng thành công: bài xuất hiện ở F-03 đúng phạm vi; chữ đã soạn không mất khi đăng lỗi.
**B. Trả lời**
5. Người trả lời chọn phạm vi phản hồi (mặc định Thành viên CAT với bài Internet); phạm vi hiện cạnh nút gửi. Chuyên gia trả lời có nhãn (F-10). Người viết sửa, xóa phản hồi của mình.
6. Phản hồi vào bài "Chỉ mình tôi" bị từ chối.
**C. Sửa, thu hẹp, mở rộng**
7. Thu hẹp (Internet về Thành viên hoặc Chỉ mình tôi): có hiệu lực ngay trên CAT; cảnh báo rằng bản sao bên ngoài không thu hồi được.
8. Mở rộng từ Thành viên ra Internet, hoặc mở lại sau thu hẹp: xem trước và xác nhận mới; phản hồi từng bị thu hẹp giữ phạm vi riêng cho tới khi chính tác giả phản hồi đồng ý.
9. Sửa nội dung hoặc phần lá số của mục **đang công khai** (hướng A của PO, chưa duyệt): mở form sửa hoặc hủy **không** làm mất bài; khi người dùng **xác nhận lưu bản thay thế**, bản mới chỉ hiện cho Thành viên đủ quyền cho tới khi xem trước và xác nhận lại để vào Internet; bản cũ rời phạm vi Internet **ngay tại lần lưu thay thế**; phản hồi không tự mở rộng cùng bài; thu hẹp hoặc gỡ có hiệu lực ngay. Nêu rõ ai thấy bản nào trong lúc chờ.
10. Xóa bài của mình: xử lý theo REQ-18 (F-13 kiểm tra đầu cuối); F-04 làm biến mất khỏi mọi nơi người khác xem.
**D. An toàn**
11. Nội dung chủ động gửi (câu hỏi, phản hồi) được kiểm dấu hiệu đáng lo ở lần gửi đó; nếu có hiện thông tin hỗ trợ khẩn cấp (REQ-20), vẫn cho đăng theo lựa chọn của người dùng; không quét lịch sử.
12. Hết phiên khi đang soạn: theo F-02 (giữ chữ trong trang đang mở nếu PO duyệt Q1).

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (cập nhật 2026-12-22: đã có **một phần** ở `prototype/ux-luong/` luồng UX01, HT2; chưa chạy theo mã F04-xx, nên các ca này vẫn NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [P][S] Khi tạo bài thì phạm vi chọn sẵn là Thành viên CAT; Internet phải chọn riêng và không được lưu làm mặc định cho bài sau. (F04-1a, 1b)
2. [P][S] Khi chọn Internet thì hiện cảnh báo **bốn ý** (ai có đường dẫn đều xem; công cụ tìm kiếm có thể lập chỉ mục; người khác có thể sao chép; đổi quyền sau chỉ hạn chế được truy cập trên CAT, không thu hồi được bản sao bên ngoài), hai lời nhắc (kiểm thông tin tự viết; khả năng suy ra dữ liệu sinh từ lá số) và bản xem trước; phải đánh dấu xác nhận (không đánh dấu sẵn); chưa xác nhận thì không đăng. (F04-2a..2d)
3. [P][S] Khi xem trước thì dữ liệu hiển thị bằng đúng dữ liệu máy chủ trả cho khách; trường họ tên, ngày, giờ, nơi sinh không có ở HTML, API, metadata, ảnh chia sẻ. (F04-3a; 3b là [S])
4. [P][S] Khi đăng thành công thì bài xuất hiện cho đúng người xem (F-03); khi đăng lỗi thì chữ đã soạn còn nguyên và không đăng một phần. (F04-4a, 4b)
5. [P][S] Khi trả lời bài Internet thì phạm vi mặc định Thành viên CAT hiện cạnh nút gửi; chủ bài không đổi được phạm vi phản hồi của người khác. (F04-5a, 5b)
6. [P][S] Khi thu hẹp thì có hiệu lực ngay: khách vào đường dẫn cũ nhận S-28; danh sách, số đếm, tìm kiếm cập nhật. (F04-6a..6c)
7. [P][S] Khi mở rộng lại sau thu hẹp thì phải xác nhận mới; phản hồi từng bị thu hẹp không ra Internet. (F04-7a, 7b; VIS-03)
8. [P][S] **Quy tắc (PO chọn nhánh A ở Q5 mục 3; quy tắc xác nhận lại là đề xuất, chưa phải yêu cầu đã duyệt REQ-04):** khi người dùng **xác nhận lưu bản sửa để thay thế**, bản cũ ẩn khỏi Internet cho tới khi bản sửa được xem trước và xác nhận lại. **Mở ô sửa hoặc hủy khi chưa lưu không làm mất bài.** Nêu rõ ai còn thấy bản nào (khách không thấy gì trong lúc chờ; thành viên đủ quyền thấy bản đã xác nhận gần nhất ở phạm vi Thành viên [Đ]). Thu hẹp và gỡ có hiệu lực ngay. Không mở rộng phản hồi theo bài. (F04-8a, 8b)
9. [P][S] Khi **chủ động gửi** (đăng hoặc gửi phản hồi) nội dung có dấu hiệu đáng lo thì hiện thông tin hỗ trợ khẩn cấp ở lần gửi đó; lưu nháp không bị kiểm; không quét nội dung cũ; người dùng đã được thông báo trước rằng kênh này được kiểm tra; việc kiểm không phụ thuộc quyền AI và không chuyển nội dung cho nhà cung cấp AI hay quản trị viên. **Trả lời PO (Q5 mục 4):** luôn cho tiếp cận hỗ trợ kể cả khi mất AI hoặc hết lượt; không tự đăng, không tự đổi người nhận. Nếu hạn chế lần đăng ở mức Thành viên CAT thì phải giải thích ai sẽ đọc được, cho sửa, hủy hoặc giữ riêng và yêu cầu xác nhận mới. Quy tắc hạn chế đăng và nội dung hỗ trợ **cần rà chuyên môn trước khi chốt** (chưa chốt). Không dùng phản ứng này để tự gửi cho chuyên gia hay quản trị viên. (F04-9a..9d; T-12)
10. [P][S] Khi tiêu đề dưới 5 hoặc trên 120 ký tự, câu hỏi dưới 10, nội dung chỉ khoảng trắng thì chặn, báo đúng trường. (F04-10a..10c)
11. [P][S] Khi người khác mở nút sửa hoặc xóa bài không phải của mình (qua API) thì bị từ chối giống mã không có. (F04-11a)
12. [S] [Đ] Khi hai tab cùng sửa một bài thì lần lưu sau không ghi đè lặng lẽ; báo xung đột. (F04-12a)
13. [B] Dữ liệu lá số thật từ F-08; xóa bài và tài khoản đầu cuối với F-13; ẩn với F-12; nhãn chuyên gia với F-10.

## Bổ sung sau rà soát R-04 (bản 2, 2026-12-21)
**Phản hồi của chính mình mở rộng (VIS-03, REQ-05):** chỉ **tác giả phản hồi** mở rộng được phản hồi của mình ra Internet; chủ bài không làm thay. Tác giả phản hồi thấy bản xem trước, cảnh báo bốn ý, ô xác nhận riêng cho từng phản hồi; phản hồi cũ từng bị thu hẹp chỉ ra Internet sau xác nhận đó. Người phản hồi được báo khi bài họ trả lời bị thu hẹp.
**Phản hồi Internet:** khi bài Internet, người trả lời chọn Internet thì cũng có cảnh báo, xem trước, xác nhận riêng và không lưu mặc định; với bài Thành viên chỉ có lựa chọn Thành viên CAT (phạm vi hiệu lực là giao của hai phạm vi).
**Trường lá số kèm bài (danh sách do F-08):** danh sách trường chọn được do F-08 công bố. Họ tên khai sinh, ngày, giờ, nơi sinh **không** bao giờ nằm trong dữ liệu cho khách (xem F-08 điều kiện 8; F-04 không tự lọc). Với phạm vi Thành viên CAT các trường này cũng ẩn mặc định.
**Quyền trích dẫn (REQ-51):** F-04 sở hữu đặt và thu hồi; mặc định tắt; tác giả đặt cho từng bài hoặc phản hồi của mình; thu hồi làm F-05 ngừng hiển thị phần trích đã giữ (hệ quả do F-05).
**Ma trận chuyển phạm vi (bài):** Thành viên → Internet (xác nhận, cảnh báo, xem trước); Internet → Thành viên (ngay); Internet → Chỉ mình tôi (ngay); Thành viên → Chỉ mình tôi (ngay); Chỉ mình tôi → Thành viên hoặc Internet (là xuất bản lại, xác nhận như đăng mới). Thu hẹp xuống Chỉ mình tôi: người đã phản hồi không còn thấy bài; ghi chú của họ chuyển trạng thái nguồn (F-05, REQ-23).
14. [P][S] Khi tạo bản nháp thì chỉ chủ thấy, không ở Cộng đồng; xuất bản chỉ sau xác nhận. (F04-14a, 14b)
15. [P][S] Khi trả lời bài "Chỉ mình tôi" thì bị từ chối giống mã không có. (F04-15a)
16. [P][S] Khi người viết sửa hoặc xóa phản hồi của mình thì thấy kết quả ngay ở F-03; người khác không sửa hoặc xóa được. (F04-16a..16c)
17. [P][S] Khi mở rộng bài Thành viên → Internet thì phải xem trước, cảnh báo bốn ý, xác nhận; phản hồi Thành viên có sẵn không ra Internet. (F04-17a, 17b)
18. [P][S] Khi tác giả phản hồi mở rộng phản hồi của mình thì xác nhận riêng; khi chủ bài cố làm thay thì bị từ chối. (F04-18a, 18b)
19. [P][S] Khi quyền trích dẫn mặc định tắt, bật, rồi thu hồi thì F-05 ngừng hiển thị phần trích đã giữ. (F04-19a..19c; [B] F-05)
20. [P][S] **VIS-07 (chủ: F-04):** bài hoặc nội dung cũ chưa có xác nhận công khai không tự thành Internet; nội dung không rõ quyền giữ nguyên hoặc hẹp hơn; F-02 #24 chỉ nhận phần quyền AI/đồng ý. (F04-20a..20c)
21. [S] Khi bấm đăng hai lần, mất mạng giữa chừng thì chỉ một bài; chữ còn nguyên. (F04-21a, 21b)
22. [S] Khi bài bị thu hẹp, ẩn, xóa trong lúc người khác đang soạn phản hồi thì gửi bị từ chối "Nội dung không khả dụng", chữ đã soạn không mất; khi tác giả đã xóa tài khoản thì xử lý theo F-13. (F04-22a..22c)
**T-09 (xóa bài A có phản hồi B và ghi chú C):** F-04 làm bài và phản hồi biến mất ở mọi nơi người khác xem; ghi chú C chuyển trạng thái nguồn (F-05); xóa dữ liệu theo REQ-18 thuộc F-13 [B].
**Màn hình:** S-17 (soạn), S-18 (trả lời), S-29 (xác nhận, xem trước), S-27 (mời đăng nhập), S-28.
**Phân loại nội dung:** bắt buộc nghiệp vụ = ĐK 1..7, 10, 11, 14..20, 22; đề xuất chờ PO = ĐK 8, nội dung đáng lo cho đăng Internet, độ dài, ma trận 5 chiều xuất bản lại; Dev chọn = cách xung đột hai tab, chống đăng đôi.
Ghi chú nhãn: ĐK 3a là [S] (cần dữ liệu máy chủ thật); [P] chỉ nhìn được màn xem trước giả. Giá trị biên: tiêu đề 4 chặn, 5 nhận, 120 nhận, 121 chặn; câu hỏi 9 chặn, 10 nhận, 5000 nhận, 5001 chặn.

## Không bao gồm
Hồ sơ chuyên gia (F-10), kiểm duyệt (F-12), xóa tài khoản (F-13), sinh lá số (F-08). Thư thông báo: F-04 chỉ **phát sự kiện** (có trả lời), **F-11 sở hữu bảng thư và việc gửi** (F-11 mục 14).

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | bài Thành viên; bài Internet có xem trước; phản hồi Thành viên | đăng đúng phạm vi |
| Biên | tiêu đề 4/5/120/121; câu hỏi 9/10/5000/5001 | chặn hoặc nhận đúng |
| Không hợp lệ | trường lá số ngoài danh sách; phạm vi lạ; `<script>`; gửi API thẳng phạm vi Internet không xác nhận | bị từ chối, không đăng |
| Lệch quyền, trạng thái | thu hẹp giữa chừng; mở rộng lại; đổi tài khoản; hết phiên khi soạn | theo điều kiện 6..8, F-02 |
| Chờ tính năng khác | lá số thật, xóa, ẩn, nhãn chuyên gia | [B] NOT RUN |

## Quyết định cần PO
- Tham số độ dài tiêu đề, câu hỏi đề xuất, gộp vào Q2 khi PO duyệt bộ tham số.
- Bước 9 theo hướng A của PO (Q5.3), chưa duyệt văn bản F-04; nếu khác baseline thì làm CH.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

## Bổ sung R-08 (F04-N1, F04-2)
23. [S] **Nhận ghi chú vào bài (đích "câu hỏi cộng đồng" của F-05):** ở xem trước của F-04 người dùng thấy đúng phần ghi chú sẽ vào bài (phần trích chỉ khi có quyền trích và nguồn còn quyền; lời tự viết luôn có thể); kiểm lại lúc đăng; nguồn mất quyền giữa chừng: báo, cho xem lại, không tự thay; bản nháp cũ không đăng lại phần đã mất quyền (T-10, T-14); ghi chú đã trích bị xóa sau khi đăng: phần trích ngừng hiển thị (REQ-23). Kiểm dấu hiệu đáng lo (REQ-20/T-12) ở lần đăng, không ở lần lưu nháp. (F04-23a..23d)
24. [S] **Đăng phản hồi chọn Internet:** hiện cảnh báo bốn điểm, xem trước đúng bản khách thấy, xác nhận riêng; không xác nhận thì không đăng; đăng xong khách thấy phản hồi theo phạm vi hẹp hơn giữa chủ đề và phản hồi (giao); đổi ý trước khi bấm xác nhận quay về Thành viên, không mất nội dung soạn. (F04-24a..24d)

## Điều kiện bổ sung theo Bộ 02 (đóng khoảng trống ánh xạ; mức [S]; **NOT RUN**; oracle của Bộ 02 là đề xuất)
25. [S] (B2-04-04; REQ-05) Phản hồi độc lập: **Tiền điều kiện:** T1 Internet; U2 viết R5 mới. **Bước:** Gửi với mặc định; chọn Internet rồi hủy, gửi lại member. **Mong đợi:** Mặc định member; thao tác chọn rồi hủy không mở rộng.
26. [S] (B2-04-06; REQ-07,51,T-20) Đính kèm ghi chú: **Tiền điều kiện:** U2 có N2 trích R1 chỉ được chia sẻ member. **Bước:** Soạn câu hỏi Internet; đổi R1 hoặc thu hồi quyền. **Mong đợi:** Không gửi trích chưa được phép; có thể sửa câu hỏi, gửi lời tự viết hợp lệ.
27. [B] (B2-04-08; REQ-27) Thông báo trả lời **chỉ khi REQ-36 bật (P1, ngoài pilot); vế "câu hỏi cộng đồng gửi chuyên gia" cũng chỉ khi chức năng đó bật, ngoài pilot** theo bảng thư F-11 mục 14: **Tiền điều kiện:** T1 của U1; R5 của U2; REQ-36 bật. **Bước:** gửi R5, lặp lại cùng yêu cầu, mở thư cũ sau thu hẹp. **Mong đợi:** U1 nhận một thư; không nguyên văn riêng; mở phải đăng nhập và có quyền. Trong pilot (REQ-36 tắt) không có thư này; F-04 không sở hữu thư (chủ phát theo bảng F-11).

28. [S] **Sửa bài Internet (D8-09):** (a) khách đang đọc bài Internet, tác giả mở form sửa rồi hủy: bài còn nguyên; (b) lưu bản sửa nhưng chưa xác nhận Internet: khách không thấy bản cũ lẫn mới, Thành viên đủ quyền thấy bản sửa; (c) phản hồi không tự tăng phạm vi; (d) đường dẫn cũ, số đếm, chỉ mục do CAT kiểm soát cập nhật ngay; bản sao ngoài CAT không thu hồi được. (F04-28a..28d)


## Bổ sung Review 10
Mọi điều dưới đây là **[Đ] đề xuất, chưa duyệt**; **NOT RUN**; không đổi ĐK 1–28.
29. [B] (*2026-12-22: mâu thuẫn đã gỡ trong bản nháp, F-10 bản 5 ĐK 9, 29 nay cùng hướng với ĐK này; vẫn chờ PO xác nhận Q05; xem ĐK 31. Chữ cũ:* mâu thuẫn cần PO chọn: F-10 ĐK 9 và mục 10 ghi chuyên gia ngưng 'không nhận phản hồi mới'; ĐK này đề xuất phản hồi mới đăng được nhưng không mang vai chuyên gia; chưa chọn thì áp F-10) **Chủ trì: F-04 (đăng); quy tắc nhãn do F-10 mục 10; hiển thị F-03 ĐK 28 [B].** (B2-03-04; REQ-05, 12) **Chuyên gia đang tạm ngưng không đăng phản hồi mới mang vai chuyên gia.** **Tiền điều kiện:** E1 đang tạm ngưng, T1 Internet. **Hành động:** E1 đăng nhập và gửi phản hồi vào T1. **Kết quả:** phản hồi mới không mang nhãn vai "Chuyên gia" và không tạo quyền, hồ sơ hay đặt lịch mới; phản hồi đã đăng trước đó không đổi phạm vi; bật lại không khôi phục quyền cũ (F-10 mục 13). **Cấm:** nhãn vai chuyên gia cho phản hồi viết trong lúc tạm ngưng. **Chờ PO:** E1 tạm ngưng có được đăng như người dùng thường hay bị từ chối hoàn toàn. **Ca:** B2-03-04. Không thay đổi ĐK 27 (thông báo, ngoài pilot, REQ-36 tắt).


## Bổ sung Review 12
Căn cứ đối chiếu: prompt hợp nhất sau Review 11 mục 1, 2 (Q05), 3.1, 7 (UX01, kịch bản "Mối quan hệ"), 8 (ca 02). Mọi điều dưới đây **NOT RUN**; không đổi ĐK 1–29; không phải duyệt của PO. **Ba lớp:** *đã có căn cứ* = REQ-04, 05, 45, CON-03 và ĐK nêu trong từng mục; *chỉ đạo PO mới* (mục 0, đặt lịch) **không tác động F-04**; *đề xuất* = quy tắc prompt 3.1 và Q05, nhãn [Đ].
- *(Dòng Q05 dưới đây là trạng thái ngày 21/12; từ 2026-12-22 bản nháp áp ĐK 31.)* **Q05, ghi rõ quy tắc đang áp (không sửa F-10, do tác tử khác phụ trách):** hiện **áp F-10 ĐK 9 và F-10 mục 10**: chuyên gia đang tạm ngưng **không nhận phản hồi mới** (bị từ chối). **F-04 ĐK 29 chưa áp dụng** (giữ nhãn [B], là phương án chờ PO). Phương án Q05 của prompt ("tách tài khoản và tư cách chuyên gia; tự nghỉ thì tương tác như người dùng thường nếu tài khoản cho phép; đình chỉ thì áp phạm vi hạn chế cụ thể") là **đề xuất làm đổi hành vi**: nếu PO chọn thì ĐK 29 và F-10 ĐK 9/mục 10 phải sửa cùng lúc, đồng thời phân biệt hai trạng thái "tự nghỉ" và "đình chỉ" ở F-10 (hiện F-10 chỉ có "tạm ngưng"). Phần chắc chắn ở cả hai phương án: phản hồi mới không mang vai chuyên gia, không tạo quyền, hồ sơ hay lời mời đặt lịch. Không có hai quy tắc trái nhau đang cùng áp: ĐK 29 chỉ là phương án.
- **Đối chiếu, không thêm ĐK:** ca 02 (đổi quyền bài khi người khác đang soạn phản hồi) = ĐK 22: **trùng** (LDA-02). Nhắc khả năng suy ra dữ liệu sinh, cảnh báo bốn ý, xem trước đúng dữ liệu máy chủ = ĐK 2, 3, 24.
- **Thiếu, thêm ĐK 30:** prompt 3.1 "chuyển riêng tư sang công khai: mặc định chỉ đưa câu hỏi do người dùng viết; không đính kèm ngày sinh, tệp hay nội dung tư vấn theo mặc định; xác nhận lại". Ma trận chuyển phạm vi (mục Bổ sung R-04) đã nói "Chỉ mình tôi → Thành viên hoặc Internet là xuất bản lại, xác nhận như đăng mới" nhưng **chưa nói phần đính kèm có được chọn sẵn hay không** khi nội dung riêng tư trước đó đã kèm trường lá số, phần trích ghi chú hoặc nội dung lấy từ hồ sơ.

30. [S][Đ] *(2026-12-22: **trình riêng thay đổi hành vi**, xem mục cuối tệp)* **Chủ trì: F-04 (S-17, S-29); nguồn đính kèm: F-05 (ghi chú), F-08 (trường lá số), F-09 (câu nháp, đoạn Tâm sự) [B].** (đọc kèm ĐK 2, 3, 14, 17, 20, 23; REQ-04, 45; CON-03) **Đưa nội dung riêng tư lên Cộng đồng: mặc định chỉ phần tự viết, mọi đính kèm phải chọn lại.** **Tiền điều kiện:** U1 có (a) bài "Chỉ mình tôi" T5 trước kia kèm Mặt Trăng, nhà 7 và phần trích ghi chú N1; (b) một câu hỏi lưu riêng từ màn AI hết lượt (F-06 ĐK 37) hoặc câu nháp Tổng quan (F-09 mục 13). **Hành động:** U1 chọn đăng (a) ở Thành viên CAT, rồi chuyển sang Internet; U1 chọn "Đăng lên Cộng đồng" cho (b); đổi ý ở bước xem trước. **Kết quả quan sát được:** ô soạn chỉ chứa phần chữ U1 tự viết; mọi trường lá số, phần trích ghi chú, ngày giờ nơi sinh, tệp, nội dung tổng kết của chuyên gia và đoạn Tâm sự **không chọn sẵn**, kể cả khi bản riêng tư trước đó đã chọn; bản xem trước hiện **đúng** bản sẽ xuất hiện cho người xem của phạm vi đã chọn, gồm tên hiển thị và từng trường lá số được chọn; phải bấm xác nhận riêng (Thành viên: nút Đăng sau xem trước; Internet: thêm cảnh báo bốn ý và ô xác nhận không đánh dấu sẵn); đổi ý thì quay lại riêng tư, không mất chữ, không có gì được đăng; lựa chọn không lưu làm mặc định. **Hành vi bị cấm:** tự mang theo đính kèm của bản riêng tư; tự thêm ngày sinh, tệp, lời chuyên gia; đăng khi chưa xác nhận; bản xem trước khác dữ liệu thật được trả. **Lớp:** xem trước đúng dữ liệu, xác nhận Internet, không lưu mặc định = đã có căn cứ (ĐK 2, 3, 17, REQ-04, 45); "mặc định bỏ chọn mọi đính kèm khi xuất bản lại" = đề xuất [Đ] chờ PO (đổi hành vi: người dùng phải chọn lại trường lá số khi đăng lại). Đoạn Tâm sự không bao giờ là gợi ý đính kèm (REQ-32). (F04-30a..30d; ca LDA-12; kịch bản "Mối quan hệ" ở `design/hanh-trinh-gia-tri-va-dieu-huong.md`)

## Bổ sung phản hồi Review 12 (2026-12-22)
Căn cứ: `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 5 (Q05, Q08), mục 6 (R23-02). **NOT RUN**; đưa vào bản nháp để thử, **chờ PO xác nhận**; không đổi ĐK 1–28.

31. [B][Đ] (phạm vi chế tài: F-12 ĐK 13; trạng thái: F-10 ĐK 29) **Chủ trì: F-04 (đăng).** (REQ-05, 12; Q05) **Tự nghỉ không khóa tài khoản thường; đình chỉ chỉ chặn đúng phạm vi đã ghi.** **Kết quả quan sát được:**
   - (31a) E1 tự nghỉ nhận việc: đăng bài và trả lời được như người dùng thường, không mang nhãn vai.
   - (31b) E1 bị đình chỉ tư cách chuyên gia, chế tài **không** ghi hạn chế đăng: như 31a.
   - (31c) Chế tài có ghi "không được đăng ở Cộng đồng": chặn khi bấm gửi, chữ đang soạn còn; chỉ báo phạm vi bị hạn chế cho chính E1; đọc và ghi chú riêng vẫn dùng được.
   - (31d) Ở cả ba ca, bài hay phản hồi của E1 không có nút hoặc liên kết đặt lịch mới.
   **Hành vi bị cấm:** suy từ "ngưng chuyên gia" ra khóa toàn tài khoản; tự nghỉ bị ghi như vi phạm; báo chế tài cho người khác. (F04-31a..31d)

**ĐK 30, trình riêng thay đổi hành vi (Q08):** khi đưa nội dung riêng tư ra Cộng đồng, mọi đính kèm **mặc định không chọn**. Trước đây đặc tả chưa nói rõ; nếu PO xác nhận, người đăng lại bài có trường lá số phải tự chọn lại từng trường. Đây là một câu hỏi riêng, không gộp với Q05.
**Đóng điểm vào đặt lịch:** F-04 không tạo lối đặt lịch hay mua nào; nhãn chuyên gia theo F-03 ĐK 29.

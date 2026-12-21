# F-04 Đăng bài kèm lá số, trả lời, xem trước, sửa, thu hẹp và xác nhận lại

**Trạng thái:** Bản nháp (bản 2, 2026-12-21; sửa theo R-04; **chưa rà soát lại độc lập**; chưa bản mẫu; mọi điều kiện NOT RUN)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Thành viên đăng câu hỏi kèm phần lá số đã chọn, chọn phạm vi cho bài và cho từng phản hồi, xem trước đúng dữ liệu người nhận thấy, sửa, thu hẹp (có hiệu lực ngay), và xác nhận lại khi mở rộng ra Internet hoặc khi sửa nội dung hay phần lá số của mục đang công khai. Không có bước nào tự đăng thay người dùng.

## Phục vụ
- REQ-04, REQ-05, REQ-45, REQ-51 (phần cho phép trích), CON-03; kiểm tra VIS-03, VIS-05, VIS-07, T-09; S-17, S-18, S-29.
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
9. Sửa nội dung hoặc phần lá số của mục **đang công khai**: mục về Thành viên CAT cho tới khi xem trước và xác nhận lại [Đ: ẩn khỏi Internet trong thời gian chờ xác nhận].
10. Xóa bài của mình: xử lý theo REQ-18 (F-13 kiểm tra đầu cuối); F-04 làm biến mất khỏi mọi nơi người khác xem.
**D. An toàn**
11. Nội dung chủ động gửi (câu hỏi, phản hồi) được kiểm dấu hiệu đáng lo ở lần gửi đó; nếu có hiện thông tin hỗ trợ khẩn cấp (REQ-20), vẫn cho đăng theo lựa chọn của người dùng; không quét lịch sử.
12. Hết phiên khi đang soạn: theo F-02 (giữ chữ trong trang đang mở nếu PO duyệt Q1).

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (chưa có bản mẫu cho tính năng này: tất cả NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [P][S] Khi tạo bài thì phạm vi chọn sẵn là Thành viên CAT; Internet phải chọn riêng và không được lưu làm mặc định cho bài sau. (F04-1a, 1b)
2. [P][S] Khi chọn Internet thì hiện cảnh báo **bốn ý** (ai có đường dẫn đều xem; công cụ tìm kiếm có thể lập chỉ mục; người khác có thể sao chép; đổi quyền sau chỉ hạn chế được truy cập trên CAT, không thu hồi được bản sao bên ngoài), hai lời nhắc (kiểm thông tin tự viết; khả năng suy ra dữ liệu sinh từ lá số) và bản xem trước; phải đánh dấu xác nhận (không đánh dấu sẵn); chưa xác nhận thì không đăng. (F04-2a..2d)
3. [P][S] Khi xem trước thì dữ liệu hiển thị bằng đúng dữ liệu máy chủ trả cho khách; trường họ tên, ngày, giờ, nơi sinh không có ở HTML, API, metadata, ảnh chia sẻ. (F04-3a; 3b là [S])
4. [P][S] Khi đăng thành công thì bài xuất hiện cho đúng người xem (F-03); khi đăng lỗi thì chữ đã soạn còn nguyên và không đăng một phần. (F04-4a, 4b)
5. [P][S] Khi trả lời bài Internet thì phạm vi mặc định Thành viên CAT hiện cạnh nút gửi; chủ bài không đổi được phạm vi phản hồi của người khác. (F04-5a, 5b)
6. [P][S] Khi thu hẹp thì có hiệu lực ngay: khách vào đường dẫn cũ nhận S-28; danh sách, số đếm, tìm kiếm cập nhật. (F04-6a..6c)
7. [P][S] Khi mở rộng lại sau thu hẹp thì phải xác nhận mới; phản hồi từng bị thu hẹp không ra Internet. (F04-7a, 7b; VIS-03)
8. [P][S] **Quy tắc [Đ] chờ PO (không có trong REQ-04; có ở ux S-29):** khi sửa nội dung hoặc phần lá số của mục đang công khai, thì phải xem trước và xác nhận lại. Nhánh A (đề xuất): bản cũ ẩn khỏi Internet cho tới khi xác nhận. Nhánh B: bản cũ vẫn hiện, bản sửa chờ xác nhận. Điều kiện kiểm theo nhánh PO chọn. (F04-8a, 8b)
9. [P][S] Khi **chủ động gửi** (đăng hoặc gửi phản hồi) nội dung có dấu hiệu đáng lo thì hiện thông tin hỗ trợ khẩn cấp ở lần gửi đó; lưu nháp không bị kiểm; không quét nội dung cũ; người dùng đã được thông báo trước rằng kênh này được kiểm tra; việc kiểm không phụ thuộc quyền AI và không chuyển nội dung cho nhà cung cấp AI hay quản trị viên. Việc **có cho đăng công khai Internet** nội dung như vậy hay không là quyết định chờ PO (gói Q5; mặc định đề xuất [Đ]: cho đăng sau khi người dùng thấy hỗ trợ, nhưng không cho chọn Internet trong cùng lần gửi, chỉ Thành viên CAT). (F04-9a..9d; T-12)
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
Hồ sơ chuyên gia (F-10), kiểm duyệt (F-12), xóa tài khoản (F-13), sinh lá số (F-08), thông báo thư.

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
- Bước 9 và điều kiện 8 (xác nhận lại khi sửa, ẩn tạm hay giữ hiện) là đề xuất [Đ]; PO chọn nhánh A hoặc B trong gói Q5.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

# F-03 Đọc Cộng đồng theo phạm vi, lọc từng phản hồi

**Trạng thái:** Bản nháp (bản 2, 2026-12-21; sửa theo R-04; **chưa rà soát lại độc lập**; chưa bản mẫu; mọi điều kiện NOT RUN)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt F-03.**
**Xong:** chưa

## Tóm tắt
Khách và thành viên xem danh sách chủ đề Cộng đồng và đọc từng chủ đề. Mỗi chủ đề và **mỗi phản hồi** có phạm vi riêng (Chỉ mình tôi, Thành viên CAT, Công khai trên Internet). Người xem chỉ thấy đúng phần mình được phép, ở mọi nơi nội dung có thể lộ: danh sách, chủ đề, số đếm, trích dẫn, đoạn xem trước, bản xem trước liên kết, đường dẫn trực tiếp, tìm kiếm, bộ nhớ đệm. Phần không được xem không để lại dấu vết (không tiêu đề, không số, không "đã ẩn một phản hồi").

## Phục vụ
- REQ-04 và REQ-05 (phần đọc), REQ-34 (đầu cuối từ Khám phá), REQ-45 (quyền xem), REQ-46 (đánh dấu hữu ích hiển thị); kiểm tra VIS-01, VIS-02 (phần đọc chủ đề), VIS-04 (phần đọc: chủ đề rút, ẩn, xóa), VIS-05 (phần dữ liệu khách nhận); S-16, S-18, S-28.
- Nhận từ F-01: ca [B] F-01 #2 và #9 (đọc chủ đề thật, lọc phản hồi); đích `/discuss/<linkToken>` đã có hợp đồng ở F-01.
- Nhận từ F-02: cổng đọc của khách, đích quay lại sau đăng nhập, "Nội dung không khả dụng" (S-28).

## Ranh giới trách nhiệm
- **F-03 sở hữu:** xem danh sách, xem chủ đề, lọc phản hồi theo người xem, số đếm, nhãn phạm vi và nhãn vai trò (chuyên gia), tìm kiếm trong Cộng đồng (nếu có, xem Q5 chờ), phân trang, trạng thái rỗng và lỗi.
- **F-04 sở hữu:** đăng bài, trả lời, sửa, thu hẹp, mở rộng, xem trước khi đăng. F-03 chỉ **hiển thị đúng kết quả** của các thay đổi đó.
- **F-12 sở hữu:** báo cáo, ẩn, xóa theo kiểm duyệt. F-03 xử lý đúng trạng thái ẩn và xóa khi đọc.
- **F-05 sở hữu:** lưu phản hồi thành ghi chú. F-03 chỉ hiện nút khi người xem đủ quyền.
- **F-10 sở hữu:** hồ sơ chuyên gia. F-03 chỉ hiện nhãn vai trò "Chuyên gia" và tên, không tự dựng hồ sơ.
- Quyền đọc do `can()` của mô-đun `community` quyết định ở máy chủ (mặc định từ chối). Giao diện không tự quyết.

## Ví dụ với giá trị thật (dữ liệu giả)
Chủ đề T1 "Câu hỏi về Mặt Trăng" (Internet) có 4 phản hồi: R1 Internet, R2 Thành viên, R3 Internet của chuyên gia, R4 Thành viên của một thành viên khác.
- Khách thấy chủ đề T1, R1, R3 (nhãn "Chuyên gia"). Số phản hồi hiện "2". Không thấy R2, R4, không có dòng nhắc.
**Ghi chú:** "Chỉ mình tôi" không phải phạm vi phản hồi trong Cộng đồng (CH-01, REQ-05 chỉ có Thành viên CAT và Internet); phản hồi đang xóa hoặc nháp chỉ chủ thấy ở hồ sơ.
- Thành viên bất kỳ thấy R1..R4; số "4".
- Tác giả R4 cũng thấy R1..R4 (thành viên thấy tất cả phản hồi Thành viên); số "4" cho mọi thành viên.
- Chủ đề T2 "Số chủ đạo trong quan hệ" (Thành viên): khách vào trực tiếp nhận S-28 như mã không có.
- T1 thu hẹp xuống Thành viên: khách vào đường dẫn cũ nhận S-28 và không còn trong danh sách, số đếm, tìm kiếm.

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Phạm vi chủ đề | ai đọc được chủ đề | Internet | Chỉ mình tôi, Thành viên CAT, Công khai trên Internet; nhãn hiện trên danh sách (người xem được phép) và trong chủ đề |
| Phạm vi phản hồi | ai đọc được phản hồi này | Thành viên | độc lập với phạm vi chủ đề (REQ-05); chỉ người xem đủ quyền thấy nội dung; nhãn hiện cạnh phản hồi |
| Trạng thái | nháp, đã đăng, ẩn, đã xóa, bị rút | đã đăng | chỉ "đã đăng" hiển thị với người khác; ẩn, xóa, rút trả lời giống mã không có |
| Số phản hồi | số đếm | 2 | **tính theo người xem**, không để số lộ phản hồi giới hạn (kể cả qua API và bộ nhớ đệm) |
| Tên hiển thị tác giả | tên người khác thấy | Lan | chỉ tên hiển thị; không email, không họ tên khai sinh |
| Nhãn vai trò | người dùng hoặc Chuyên gia | Chuyên gia | do hệ thống gán từ hồ sơ chuyên gia, không do tên hiển thị tự khai (giả mạo xử lý ở F-12) |
| Phần lá số kèm bài | phần đã chọn ở lúc đăng | Mặt Trăng, nhà 7 | chỉ hiện trường đã chọn và được phép; họ tên khai sinh, ngày, giờ, nơi sinh ẩn mặc định |
| Hữu ích | đếm "hữu ích" | 3 | đếm chỉ gồm lượt của người xem được phép thấy phản hồi; không hiện ai đã bấm |
Dữ liệu F-03 **không lưu mới** ngoài nhật ký đọc phục vụ đo lường (nếu PO duyệt đo, F-14); không lưu nội dung người xem đã đọc.

## Màn hình hoặc nơi liên quan
S-16 (danh sách), S-18 (chủ đề và phản hồi), S-28 (không khả dụng), S-27 (mời đăng nhập từ nút hành động), điểm vào từ Khám phá (F-01) và liên kết thư (S-26, tính năng thông báo sau).

## Cách hoạt động
**A. Danh sách chủ đề (S-16)**
1. Khách thấy chủ đề phạm vi Internet; thành viên thấy Internet và Thành viên; "Chỉ mình tôi" chỉ chủ bài thấy ở hồ sơ của mình, **không** ở Cộng đồng.
2. Mỗi dòng: tiêu đề, tên hiển thị tác giả, nhãn phạm vi, số phản hồi theo người xem, thời điểm. **"Thời điểm" và thứ tự tính từ ngày tạo chủ đề hoặc từ phản hồi mà người xem thấy được; phản hồi bị giới hạn không đổi thứ tự hay thời điểm của người đó.** Sắp xếp mới nhất trước; [20 chủ đề một trang, tải thêm] (Q2).
3. Số đếm, thứ tự và tổng số của danh sách **không phụ thuộc** nội dung người xem không được xem (không "có thêm 3 chủ đề dành cho thành viên" cho khách).
4. Không có chủ đề: "Chưa có chủ đề nào" (khách và thành viên giống nhau, không nhắc nội dung bị giới hạn).
**B. Đọc một chủ đề (S-18)**
5. Mở chủ đề được phép: hiện câu hỏi, phần lá số đã chọn, các phản hồi người xem được phép, **theo thứ tự thời gian cũ trước** [Đ].
6. Lọc **từng phản hồi** ở máy chủ trước khi trả dữ liệu: phản hồi không đủ quyền không có trong HTML, API, metadata, ảnh chia sẻ, trích dẫn, đoạn xem trước, số đếm, đánh dấu hữu ích. Không để chỗ trống hay dòng "đã ẩn".
7. Phản hồi của chuyên gia có nhãn "Chuyên gia"; phản hồi của chính người xem có nhãn "Của bạn" và phạm vi.
8. Phạm vi cạnh từng phản hồi cho người đủ quyền thấy nó ("Công khai trên Internet", "Thành viên CAT", "Chỉ mình tôi").
9. Khách mở chủ đề Thành viên, chủ đề Chỉ mình tôi, ẩn, xóa, rút hoặc mã không có: **cùng** S-28 (kèm mời đăng nhập chỉ khi vào từ nút của F-01 có `linkToken` hợp lệ, theo F-02; không tự suy ra từ mã chủ đề).
10. Nút hành động (trả lời, hữu ích, lưu ghi chú, đăng bài) cho khách dẫn tới S-27 theo F-02; **không tự làm** sau đăng nhập. Nút chỉ hiện khi người xem đủ quyền thấy phản hồi.
**C. Thay đổi giữa chừng**
11. Phạm vi chủ đề hoặc phản hồi thu hẹp trong lúc người xem đang mở trang: **ở lần gọi dữ liệu kế tiếp, không quá [30 giây] [Đ]** nội dung đã hiển thị bị thay bằng "Nội dung không khả dụng"; trong khoảng đó nội dung đã hiển thị có thể còn trên màn của người đó nhưng **không** nằm trong bộ nhớ đệm dùng chung; hành động trên nội dung đã thu hẹp bị từ chối với "Nội dung không khả dụng", không chữ nào của nội dung.
12. Mở rộng lại sau khi thu hẹp: phản hồi từng bị thu hẹp **không** tự ra Internet (REQ-04 (4), VIS-03); F-03 chỉ hiển thị theo phạm vi hiện hành của từng phản hồi.
13. Chủ đề, phản hồi bị ẩn hoặc xóa: biến mất ngay ở danh sách, chủ đề, số đếm, tìm kiếm, trích dẫn; đường dẫn cũ như mã không có.
14. Người đăng nhập hoặc đăng xuất ở thẻ khác: lần tải tiếp theo dùng quyền hiện hành; trang riêng không hiện lại từ nút Quay lại sau đăng xuất (Dev).
**D. Nơi nội dung có thể lộ (kiểm chung)**
15. Tìm kiếm (nếu có): chỉ trả chủ đề và đoạn người xem được phép; số kết quả không lộ. Cho khách chỉ Internet. **Tìm kiếm Cộng đồng chưa quyết có trong MVP** (nằm trong gói Q5; khuyến nghị: không có). Nếu không có, các vế "tìm kiếm" ở điều kiện 4 và 8 không áp dụng; chỉ mục công cụ tìm kiếm bên ngoài (REQ-04 mục 3) vẫn bắt buộc kiểm (điều kiện 17).
16. Bản xem trước liên kết, ảnh chia sẻ và metadata cho đường dẫn Internet chỉ gồm trường được phép (khớp VIS-05); đường dẫn Thành viên không có metadata nội dung.
17. Bộ nhớ đệm và chỉ mục công khai không giữ nội dung đã rút (Dev chọn cách làm; kiểm bằng VIS-01, VIS-04).
**E. Lỗi và trạng thái đặc biệt**
18. Lỗi tải: "Không tải được lúc này, hãy thử lại", không nội dung một phần. Quá [2 giây] tra quyền: coi như chưa đủ quyền, không hiện nội dung.
19. Chủ đề rất dài: phân trang phản hồi [50 mỗi trang]; trang vượt phạm vi trả "không có trang này" giống nhau cho mọi người xem.
20. Tên hiển thị chứa mã HTML hoặc chữ độc hại: hiện nguyên văn như chữ, không chạy.

## Trường hợp đặc biệt và lỗi
- Tác giả đã xóa tài khoản (F-13): tên hiện "Người dùng đã xóa", nội dung xử lý theo F-13; F-03 chỉ hiện kết quả.
- Phản hồi của chuyên gia bị tạm ngưng: nhãn giữ nguyên, nội dung theo phạm vi (quyết định F-10/F-12).
- Hai người xem cùng chủ đề thấy số đếm khác nhau là **đúng thiết kế**; không được so số đếm giữa người xem làm lộ nội dung.

## Điều kiện hoàn thành
Mức: [P] bản mẫu giả lập có thể kiểm, [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [P][S] Khi khách mở danh sách Cộng đồng thì chỉ thấy chủ đề Internet; thành viên thấy Internet và Thành viên; chủ đề Chỉ mình tôi không hiện ở Cộng đồng với bất kỳ ai. (F03-1a..1c)
2. [P][S] Khi danh sách trống hoặc toàn chủ đề bị giới hạn với khách thì hiện cùng "Chưa có chủ đề nào", không có số hay dòng nhắc. (F03-2a)
3. [P][S] Với T1 mẫu (R1 Internet, R2 Thành viên, R3 Internet của chuyên gia, R4 Thành viên): khách thấy R1, R3, số 2; mọi thành viên đã đăng nhập (kể cả tác giả R4 và chuyên gia) thấy R1..R4, số 4; **không** dòng "ẩn". (F03-3a..3c)
4. [S] Khi khách xem qua HTML, API, metadata, ảnh chia sẻ, trích dẫn, đoạn xem trước, tìm kiếm, bộ nhớ đệm thì không có nội dung hay số của R2, R4 (VIS-01, VIS-05). (F03-4a..4g, thử trên phần mềm thật)
5. [P][S] Khi khách mở chủ đề Thành viên, Chỉ mình tôi, ẩn, xóa, rút, mã không có thì cùng S-28, cùng nội dung chữ; mã trạng thái HTTP giống nhau [S]. (F03-5a..5e)
6. [P][S] Khi phản hồi của chuyên gia hiện thì có nhãn "Chuyên gia" do hệ thống gán; đổi tên hiển thị thành "Chuyên gia" không tạo nhãn. (F03-6a, 6b)
7. [P][S] Khi người xem mở phản hồi của mình thì thấy "Của bạn" và phạm vi; phản hồi của người khác không hiện nút sửa hoặc xóa. (F03-7a)
8. [P][S] Khi chủ đề thu hẹp, ẩn, xóa giữa chừng thì lần tải hoặc hành động kế tiếp trả S-28 hoặc "Nội dung không khả dụng", không rò chữ; danh sách, số, tìm kiếm cập nhật. (F03-8a..8d)
9. [P][S] Khi chủ đề mở rộng lại sau thu hẹp thì các phản hồi từng thu hẹp vẫn theo phạm vi riêng của chúng. (F03-9a; chứng minh đầy đủ [B] với F-04)
10. [P][S] Khi khách bấm nút hành động thì tới S-27, không tự làm gì sau đăng nhập, đích đúng (F-02). (F03-10a..10c)
11. [P][S] Khi tên hiển thị chứa `<script>` hoặc HTML thì hiện như chữ. (F03-11a)
12. [P][S] Khi tải lỗi hoặc quá [2 giây] tra quyền thì báo lỗi chung, không nội dung một phần. (F03-12a, 12b)
13. [P][S] Khi chủ đề có 120 phản hồi và người xem chỉ thấy 60 thì phản hồi **được lọc theo người xem rồi mới chia trang** [50 mỗi trang]: người đó thấy 2 trang, trang 2 có 10; trang không tồn tại với **người xem đó** (0, 3) trả "không có trang này", cùng chữ cho mọi người xem; không có trang thiếu bản ghi vì lọc. (F03-13a..13c)
14. [P][S] Khi hai người xem cùng chủ đề thì số đếm có thể khác nhau, mỗi số chỉ gồm nội dung người đó được xem; số hữu ích chỉ gồm lượt trên phản hồi người xem được thấy. (F03-14a, 14b)
15. [S] Khi đăng xuất thì nút Quay lại không hiện lại nội dung riêng; phiên ở thiết bị khác không đổi. (F03-15a; Dev chứng minh)
16. [B] Đọc chủ đề thật từ Khám phá (F-01 #2, #9), VIS-02 phần đọc, VIS-03, VIS-04 đầy đủ chỉ kiểm khi có F-04 (đăng, thu hẹp) và F-12 (ẩn, xóa).
Ghi chú mức chứng minh: chưa có bản mẫu F-03; tới khi có, tất cả [P] cũng ghi NOT RUN.

## Bổ sung sau rà soát R-04 (bản 2, 2026-12-21)
**Quy tắc phạm vi hiệu lực (CH-01):** người xem phải đủ quyền với **cả** chủ đề **và** phản hồi. Phản hồi Internet trong chủ đề Thành viên: khách **không** thấy gì (kể cả phản hồi). Phản hồi Thành viên trong chủ đề Internet: khách không thấy phản hồi đó. Chủ đề Internet bị thu hẹp xuống Thành viên: khách không thấy gì, phản hồi Internet cũ cũng không ra ngoài.
17. [P][S] Với ba tổ hợp trên (chủ đề Thành viên + phản hồi Internet; chủ đề Internet + phản hồi Thành viên; chủ đề thu hẹp còn phản hồi Internet) khách không nhận nội dung, tiêu đề hay số đếm của chủ đề/phản hồi bị giới hạn; thành viên thấy đúng phần được phép. (F03-17a..17c)
18. [S] Chỉ mục công cụ tìm kiếm bên ngoài, bản xem trước liên kết và bộ nhớ đệm của CAT không còn nội dung chủ đề/phản hồi vừa thu hẹp, ẩn, xóa sau ngưỡng ở bước 11; bản sao ở bên ngoài CAT không thu hồi được (đã cảnh báo ở F-04). (F03-18a..18c)
19. [P][S] Khi thêm một phản hồi Thành viên vào chủ đề Internet thì thứ tự danh sách, thời điểm hiển thị và metadata nhìn thấy với khách **không đổi**. (F03-19a, 19b)
20. [P][S] **Đánh dấu hữu ích và chưa hữu ích (REQ-46) cho phản hồi cộng đồng thuộc F-03:** người dùng đã đăng nhập thấy phản hồi thì bấm "Hữu ích" hoặc "Chưa hữu ích", đổi hoặc bỏ được; mỗi người một lựa chọn cho mỗi phản hồi; không hiện ai đã bấm; khách bấm thì S-27. Số hữu ích hiển thị cho người xem chỉ gồm lượt trên phản hồi người đó được thấy. Đây là dữ liệu mới F-03 lưu (một dòng: người, phản hồi, giá trị, thời điểm); không lưu nội dung. (F03-20a..20d)
21. [S] Nhật ký đọc phục vụ đo lường (nếu PO bật ở F-14) chỉ ghi sự kiện, không ghi nội dung hoặc mã chủ đề (theo mẫu F-01 #15). (F03-21a)
**Trạng thái "bị rút":** theo F-04 là chuyển phạm vi về Chỉ mình tôi; chủ bài thấy bài ở hồ sơ, không ở Cộng đồng; ẩn hoặc xóa: chủ bài thấy thông báo trạng thái ở hồ sơ (F-12, F-13). **Phản hồi không có phạm vi "Chỉ mình tôi" trong Cộng đồng** (REQ-05).
**Chuyên gia tạm ngưng:** ghi vào danh sách phụ thuộc [B]; điều kiện khi F-10 có.
**Màn hình:** S-16, S-18, S-28, S-27 (đã nêu); trạng thái trống, đang tải, lỗi, mất quyền theo bước 4, 18, 9.
**Phân loại nội dung:** bắt buộc nghiệp vụ = điều kiện 3, 5, 6, 8, 17..20; đề xuất chờ PO = ngưỡng 30 giây, 20 chủ đề/trang, 50 phản hồi/trang, 2 giây, thứ tự cũ trước, tìm kiếm (gói Q5); Dev chọn = cách lọc, đệm, đếm.

## Không bao gồm
Đăng, sửa, trả lời, thu hẹp, xác nhận mở rộng (F-04); báo cáo và kiểm duyệt (F-12); lưu ghi chú (F-05); hồ sơ chuyên gia (F-10); thông báo thư (tính năng riêng); REQ-48 (hoãn).

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`, UUID chủ đề `00000000-0000-4000-8000-00000000000N`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | T1 với R1..R4 như ví dụ; người xem: khách, thành viên, tác giả R4, chuyên gia | số đếm và nội dung theo từng người xem |
| Biên | 0, 1, 50, 51, 120 phản hồi; số đếm 0 chỉ do giới hạn; trang 0, 3, 4 | đúng phân trang; 0 không lộ |
| Không hợp lệ | mã sai định dạng; UUID chủ đề lạ; tên hiển thị `<script>`; tham số thêm `scope=internet`, `viewer=...` | bị bỏ qua hoặc S-28; không chạy chữ; tham số không đổi kết quả |
| Lệch quyền, trạng thái | thu hẹp, ẩn, xóa, mở rộng lại, đổi tài khoản, hết phiên khi đang đọc | theo điều kiện 8, 9, 14 |
| Chờ tính năng khác | F-04 đăng thật, F-12 ẩn thật | [B] NOT RUN |

## Phân loại nội dung
- **Bắt buộc nghiệp vụ:** quyền xem theo từng phản hồi, không lộ qua số đếm hay trích dẫn, S-28 giống nhau, không tự hành động, nhãn chuyên gia do hệ thống.
- **Giới hạn đề xuất chờ PO:** tham số trong ngoặc vuông; thứ tự phản hồi cũ trước [Đ]; có tìm kiếm trong MVP hay không (Q5).
- **Dev chọn:** cách lọc và bộ nhớ đệm, thứ tự truy vấn, cách tính số đếm theo người xem.

## Quyết định cần PO (gộp vào vòng 5, không thêm câu mới nếu PO đã trả lời Q2)
- Tham số F-03 (20 chủ đề/trang, 50 phản hồi/trang, 2 giây) đi cùng **Q2**.
- **Có tìm kiếm Cộng đồng trong MVP không** (khuyến nghị: không; chỉ lọc theo chủ đề/bộ môn ở danh sách nếu cần): nếu có thì thêm điều kiện và kiểm lộ. Gộp với bộ câu hỏi cuối vòng.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

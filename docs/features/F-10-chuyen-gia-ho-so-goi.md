# F-10 Chuyên gia: lời mời, hồ sơ, gói, danh sách và tìm kiếm, tạm ngưng

**Trạng thái:** Bản nháp (**bản 5, 2026-12-22**: áp các lựa chọn đề xuất của `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 2, 3, 5 (Q05) để thử bằng dữ liệu giả: thêm ĐK 27–29, sửa ĐK 7, 9, 19, 20, 22–26 và mục 10; bảng trước/sau ở cuối tệp; bản 4 MD5 `4d85cd31894984fb4facbf5d643ce826`; mỗi lựa chọn vẫn chờ PO xác nhận riêng. Lịch sử: bản 4, 2026-12-21: thêm mục "Bổ sung Review 12" (ĐK 22–26) và đánh dấu thay thế tại chỗ; bản 3 MD5 `1afa5f1077095f064144880271351f66`; bản mẫu mới có một phần, xem dòng "Mức"; chưa rà lại độc lập; không phải duyệt của PO)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Chủ dự án mời chuyên gia qua email; chuyên gia tạo tài khoản, điền hồ sơ (bộ môn, kinh nghiệm, thế mạnh, phong cách) và gói dịch vụ (tên, lĩnh vực, phạm vi, giá, thời lượng, hình thức, kết quả bàn giao, thời hạn trả kết quả). Hồ sơ chỉ hiện sau khi quản trị viên bật. Khách và người dùng tìm theo bộ môn, tên, giá và đọc hồ sơ, gói của chuyên gia đang hoạt động; quản trị viên tạm ngưng được và hồ sơ ngừng công khai ngay.

## Phục vụ
- REQ-11, 12, 42; REQ-49 (lọc nâng cao, P1) và REQ-15 (đánh giá, P1) không bật trong pilot; VIS-06; T-13, T-08a, T-08b (phần hồ sơ); S-19, S-20, S-30, S-40.
- Nhận từ F-02: đăng nhập chuyên gia; nhận từ F-03: nhãn "Chuyên gia".

## Ranh giới trách nhiệm
- F-10 sở hữu: lời mời, tài khoản chuyên gia (dùng F-02), hồ sơ, gói, bật và tạm ngưng, danh sách và tìm kiếm chuyên gia, nhãn vai trò.
- F-11 sở hữu lịch hẹn, bàn giao; F-12 báo cáo; F-14 danh sách số liệu chuyên gia (đã mời, đã kích hoạt, có hành động).
- Không công khai email, số điện thoại riêng, lịch hẹn, liên kết phòng họp hay hồ sơ khách hàng của chuyên gia.

## Ví dụ với giá trị thật (dữ liệu giả)
Quản trị viên mời chuyên gia Hà (ha@example.test). Hà tạo tài khoản, điền hồ sơ "Chiêm tinh, 5 năm kinh nghiệm" và gói "Phân tích một chủ đề, 60 phút, 300.000 đồng, trả kết quả trong 3 ngày" *(22/12/2026: chỉ là gói minh họa cách khai; bản thử pilot dùng mẫu DL:G0 v1 hoặc DL:G10 v1, 0 đồng, ĐK 27)*. Hồ sơ chưa hiện. Quản trị viên bật: khách thấy hồ sơ và gói (không email, không lịch), nút "Đặt lịch" cần đăng nhập *(Review 12: nút là "Gửi yêu cầu đặt lịch", không phải mua; ĐK 22)*. Sau đó quản trị viên tạm ngưng Hà: hồ sơ biến mất khỏi danh sách, khách vào đường dẫn cũ thấy "Không tìm thấy"; lịch chưa diễn ra chuyển "Cần xử lý" (F-11).

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Lời mời | email, hạn, trạng thái | ha@example.test, 7 ngày, chờ | một lời mời dùng một lần; hết hạn không dùng được [Đ 7 ngày] |
| Hồ sơ | bộ môn, kinh nghiệm, thế mạnh, phong cách | Chiêm tinh; 5 năm | chuyên gia sửa; hiện sau khi quản trị viên bật; [giới hạn độ dài 2000 ký tự] |
| Gói | tên, lĩnh vực, phạm vi, giá, thời lượng, hình thức, kết quả bàn giao, thời hạn trả | 300000, 60 phút, 3 ngày | giá và thời lượng số dương; đổi sau không ảnh hưởng lịch đã đặt (REQ-50a); công khai khi hồ sơ bật |
| Trạng thái chuyên gia | mời, chờ bật, hoạt động, tạm ngưng | hoạt động | tạm ngưng: ngừng công khai, không nhận lịch mới; "tự nghỉ nhận việc" là lựa chọn của chuyên gia, khác tạm ngưng/đình chỉ (ĐK 29) |
| Nhãn vai trò | "Chuyên gia" | | do hệ thống gán từ trạng thái, không do tên tự khai |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Quản trị viên gửi lời mời; chuyên gia mở liên kết, tạo tài khoản (F-02), điền hồ sơ và gói; hồ sơ **chưa công khai**.
2. Quản trị viên xem hồ sơ chờ bật (CON-11), bật hoặc yêu cầu sửa.
3. Danh sách chuyên gia (S-19) cho khách và người dùng: lọc theo bộ môn, tên, giá; hiển thị đầy đủ kể cả khi chưa có đánh giá (REQ-15 chưa bật nên không hiện mục đánh giá).
4. Trang chuyên gia (S-20): giới thiệu, kinh nghiệm, thế mạnh, phong cách, gói, giá, thời lượng; khách đặt lịch hoặc liên hệ thì S-27 (F-02), kiểm tra lại trạng thái khi đặt. *(Review 12: "đặt lịch" = gửi yêu cầu theo F-11 ĐK 23; giá là giá tham khảo; không có nút mua ở hồ sơ hay danh mục gói, ĐK 22.)*
5. Tạm ngưng: hồ sơ và gói ngừng công khai ngay, đường dẫn cũ hiện chữ chuẩn S-28 "Nội dung không khả dụng", không nhận lịch mới; xử lý lịch theo F-11 (REQ-50d). Khôi phục: bật lại.
6. Chuyên gia chỉ sửa hồ sơ của mình.

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (cập nhật 2026-12-22: đã có **một phần** ở `prototype/ux-luong/` luồng UX03, bước hồ sơ và gói; chưa chạy theo mã F10-xx, nên các ca này vẫn NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] Khi mời thì tạo lời mời một lần có hạn; mở lần hai hoặc quá hạn: không dùng được. (F10-1a..1c)
2. [S] Khi chuyên gia điền xong thì hồ sơ chưa công khai; khách không thấy; sau khi bật thì thấy. (F10-2a..2c)
3. [S] Khi khách xem trang chuyên gia thì không có email, số điện thoại riêng, lịch hẹn, liên kết phòng họp, hồ sơ khách hàng (VIS-06). (F10-3a..3d)
4. [S] Khi lọc theo bộ môn, tên, giá thì đúng kết quả; chuyên gia chờ bật hoặc tạm ngưng không có trong kết quả; số kết quả không lộ chuyên gia chưa công khai. (F10-4a..4d)
5. [S] Khi tạm ngưng thì hồ sơ ngừng công khai ngay; đường dẫn cũ giống mã không có; gói cũ không đặt được. (F10-5a..5c)
6. [S] Khi chuyên gia đổi gói thì lịch đã đặt giữ giá và thời lượng lúc đặt. (F10-6a; [B] F-11) *(Review 12: "lúc đặt" = lần đồng thuận cuối còn hiệu lực; đề nghị đã gửi giữ phiên bản của nó, F-11 ĐK 30.)*
7. [S] Giá âm, 0, thời lượng 0, tên gói rỗng bị chặn; chữ HTML hiển thị như chữ. (F10-7a..7d) *(Review 12: vế "giá 0 bị chặn" là [Đ] cũ; trong bản thử 22/12/2026, giá 0 được phép đúng cho gói gắn nhãn suất pilot miễn phí theo ĐK 25, mọi gói khác vẫn chặn; bản thật giữ chặn tới khi PO xác nhận CH-07 phần B.)*
8. [S] Chuyên gia khác không sửa hồ sơ của người khác (API). (F10-8a)
9. [B] Nhãn "Chuyên gia" khi tạm ngưng theo **mục 10 bên dưới** (phản hồi cũ giữ phạm vi cũ, chỉ mang nhãn "Chuyên gia tại thời điểm trả lời" khi có căn cứ tư cách lúc trả lời; **không có phản hồi mới mang nhãn vai chuyên gia**; quyền tương tác như tài khoản thường theo ĐK 29). F-03 và F-12 trỏ về đây. *(22/12/2026: thay câu "không nhận phản hồi mới" theo Q05.)*
**Màn hình:** S-19, S-20, S-30 (soạn hồ sơ, gói), S-40 (quản trị chuyên gia).
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-11, 12, 42; đề xuất chờ PO = [7 ngày], [2000 ký tự], [15 phút], giá > 0, tên gói ≤ 100, khóa email, mẫu chặn chữ tự do, quy tắc tìm kiếm, nhãn "tại thời điểm trả lời"; Dev chọn = lưu hồ sơ, lọc.

## Không bao gồm
Đóng góp kiến thức của chuyên gia (REQ-28, P1 hoãn); lọc nâng cao (REQ-49); đánh giá (REQ-15).

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | Hà như ví dụ | theo ví dụ |
| Biên | giá 1, 0, -1; thời lượng 15, 0; tên gói 1, 100 ký tự | đúng chặn |
| Không hợp lệ | lời mời đã dùng; email lạ; sửa hồ sơ người khác | từ chối |
| Lệch quyền, trạng thái | tạm ngưng khi khách đang xem; khôi phục | theo điều kiện 5 |
| Chờ tính năng khác | đặt lịch, "Cần xử lý" | [B] NOT RUN |

## Quyết định cần PO
- PO nêu hướng thử cho thời hạn lời mời và độ dài hồ sơ (Q5.7), chưa duyệt. S-30 thuộc F-11 (F-10 không nhận).

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

## Bổ sung sau R-05 và trả lời PO vòng 6–7 (bản 2)
10. **Nhãn "Chuyên gia" khi tạm ngưng (F10-N1, X3) — F-10 là nơi duy nhất ghi quy tắc [Đ]:** phản hồi cũ theo phạm vi cũ; nhãn hiển thị là "Chuyên gia tại thời điểm trả lời" (đề xuất của PO) **chỉ khi có căn cứ** tác giả đang có tư cách chuyên gia hoạt động vào lúc trả lời, thiếu căn cứ thì chỉ còn nhãn "Ý kiến cộng đồng"; phản hồi mới không mang nhãn vai chuyên gia (tài khoản có được đăng hay không: ĐK 29); không liên kết tới hồ sơ đã tạm ngưng, không lời mời đặt lịch. F-03 và F-12 chỉ trỏ về đây. *(22/12/2026, Q05: trước đây ghi "phản hồi cũ giữ nhãn ...; không nhận phản hồi mới".)*
11. **Thư mời (F10-N2):** chủ dự án mời qua email; thư (một sự kiện trong bảng REQ-27 duy nhất) chỉ có tiêu đề chung và liên kết, không dữ liệu riêng; liên kết một lần **gắn với email được mời**: người đăng nhập bằng email khác không kích hoạt được; liên kết cũ không thực hiện hành động hết hiệu lực, phải đăng nhập và kiểm lại. Tạm ngưng báo chuyên gia và quản trị viên. Ca "email lạ" có ĐK: từ chối, không lộ lời mời còn hiệu lực hay không.
12. **Rò rỉ trong chữ tự do (F10-N3):** khi quản trị viên **bật** hồ sơ (CON-11), danh sách kiểm bắt buộc: không email, số điện thoại, URL phòng họp trong kinh nghiệm, thế mạnh, phong cách, phạm vi, tên gói; nhắc khi nhập; nếu phát hiện mẫu [Đ] (email; chuỗi 9–11 chữ số; http/https) thì không cho bật cho đến khi sửa. Ca: chữ chứa email → chặn bật.
13. **Khôi phục (F10-N4):** bật lại không tự khôi phục quyền đọc và không mở lại nghĩa vụ (REQ-26, 50d); cấp quyền theo yêu cầu mới (F-11).
14. **Quy tắc gói [Đ] (F10-N5):** giá > 0 [Đ] (ngoại lệ gói suất pilot miễn phí nếu PO chọn Q01, ĐK 25); tên gói ≤ 100 ký tự [Đ]; thời lượng tối thiểu [15 phút]; hình thức tư vấn và đơn vị hạn trả liệt kê khi chốt; **không có gói quan hệ nhiều người** (REQ-42).
15. **Tìm kiếm (F10-N6) [Đ]:** khớp tên một phần, không phân biệt dấu; giá là lọc theo khoảng và sắp xếp; thứ tự mặc định xoay vòng công bằng giữa chuyên gia; kết quả rỗng hiện "Chưa có chuyên gia phù hợp".
16. **Sự kiện số liệu (F10-N7):** F-10 ghi sự kiện "đã mời", "đã kích hoạt", "bật hồ sơ"; F-14 nhận (bảng sự kiện ở F-14).
**Ngoài pilot:** gói quan hệ nhiều người, REQ-43 (câu hỏi tìm hiểu dịch vụ). Hồ sơ chỉ có trường pilot ở bảng, không thêm.

## Điều kiện bổ sung theo Bộ 02 (đóng khoảng trống ánh xạ; mức [S]; **NOT RUN**; oracle của Bộ 02 là đề xuất)
17. [S] (B2-10-02; REQ-12) Bật hồ sơ: **Tiền điều kiện:** E1 hoàn tất hồ sơ chưa bật. **Bước:** Guest xem, Admin duyệt rồi bật. **Mong đợi:** Trước bật không xuất hiện; sau bật hiện đúng kinh nghiệm, thế mạnh, khuynh hướng.
18. [S] (B2-10-04; REQ-11,CON-03) Thông tin riêng trong hồ sơ: **Tiền điều kiện:** E1 tự nhập email/đường họp nội bộ ở ô kinh nghiệm. **Bước:** Admin kiểm trước bật; Guest mở. **Mong đợi:** Không công bố trường riêng qua chữ tự do; quy trình rà và cảnh báo được nêu.


## Bổ sung Review 10
Mọi điều dưới đây là **[Đ] đề xuất, chưa duyệt**; **NOT RUN**; không đổi ĐK 1–18 và không đổi REQ-12, 42, 15, 49.
19. [S] (vế phản hồi mới khi đang ngưng: 22/12/2026 bản nháp áp Q05 theo ĐK 29, khớp hướng F-04 ĐK 29; vẫn chờ PO xác nhận) **Chủ trì: F-10; phối hợp F-11, F-03, F-04.** (B2-03-04; REQ-12, 50d) **Chuyên gia đang tạm ngưng không tự có quyền, hồ sơ hay lịch mới** (khóa bằng ĐK các điều đã nêu ở mục 5, 10, 13). **Tiền điều kiện:** E1 có hồ sơ, gói, một lịch chưa diễn ra và một quyền đọc dữ liệu buổi; bị tạm ngưng rồi được bật lại. **Hành động:** trong lúc ngưng và sau khi bật lại: khách mở hồ sơ, người dùng đặt gói cũ, E1 đọc dữ liệu buổi cũ, E1 đăng phản hồi cộng đồng (tài khoản không bị chế tài đăng bài). **Kết quả:** trong lúc ngưng hồ sơ và gói không công khai, đường dẫn cũ như mã không có, không nhận lịch mới, không quyền đọc dữ liệu người dùng, phản hồi mới (nếu phạm vi chế tài không chặn đăng) không có nhãn vai chuyên gia; **bật lại không tự khôi phục** quyền đọc hay nghĩa vụ cũ, cấp lại theo yêu cầu mới (F-11). Nhãn phản hồi cũ: **F-03 ĐK 28 [B]; "Chuyên gia tại thời điểm trả lời" là đề xuất, chờ PO nguyên văn.** **Cấm:** ngụ ý trên màn rằng chuyên gia còn cung cấp dịch vụ; liên kết từ phản hồi cũ tới hồ sơ đã ngưng. **Ca:** B2-03-04, B2-11-06. **Dev quyết:** cách thu hồi quyền và thời hạn giữ bản đã nhận.
20. [S] **Chủ trì: F-10 (hiển thị gói); giao dịch: F-11, F-14.** (B2-10-05; REQ-42) **Gói chỉ hiển thị để thông tin; pilot không thu tiền và không ghi doanh thu.** **Tiền điều kiện:** gói của E1 giá 300000, hồ sơ đã bật. **Hành động:** người dùng xem gói và gửi yêu cầu đặt lịch. **Kết quả:** không có bước thanh toán, hóa đơn hay số dư; không màn nào hiển thị doanh thu, hoa hồng, thu nhập; giá là thông tin để hai bên tự thỏa thuận ngoài nền tảng (F-11 "Ranh giới") *(Review 12: vế "tự thỏa thuận ngoài nền tảng" không áp cho suất pilot: gói pilot 0 đồng, cấm đòi cọc/tiền (ĐK 25; CH-07 phần B, chờ PO xác nhận, chưa xác nhận thì không mở đặt lịch thật); thu phí tương lai là CH-07 phần C; không thỏa thuận trả tiền nào trước đồng thuận lịch, ĐK 22)*. **Cấm:** ghi giao dịch/tiền trong pilot; hứa hoàn tiền. **Chờ PO:** danh mục loại gói pilot — REQ-42 nêu **4 nhóm gói tham khảo** (khám phá bản thân, phân tích một chủ đề, tổng quan chuyên sâu, phân tích quan hệ hai người), còn ca B2-10-05 ghi "3 loại": PO xác nhận danh mục và danh sách hình thức tư vấn. **Ca:** B2-10-05, B2-11-02.
21. [S] **Chủ trì: F-10.** (B2-10-08; REQ-11, 15, 49) **Danh sách chuyên gia pilot không có đánh giá và lọc nâng cao.** **Tiền điều kiện:** danh sách S-19 có chuyên gia hoạt động. **Hành động:** khách và người dùng tìm điều khiển đánh giá hoặc lọc theo kinh nghiệm, thế mạnh, phong cách, đánh giá. **Kết quả:** chỉ có lọc theo bộ môn, tên, giá (ĐK 4); không mục "đánh giá", không sao/điểm, không lọc nâng cao; danh sách vẫn đầy đủ khi chưa có đánh giá. **Cấm:** mục trống hay "0 đánh giá" suy diễn. Số kết quả không lộ chuyên gia chưa công khai (ĐK 4). **Ca:** B2-10-08 (REQ-15, 49 hoãn có căn cứ; không là yêu cầu mới).


## Bổ sung Review 12: đặt lịch trước, mua gói sau
Ghi chú chung: nguồn `changes/lich-su-review/CAT_Prompt_hop_nhat_sau_Review_11.md` mục 0, Q01, Q02, Q05, 4.1.2, 4.1.8. Lớp: *Căn cứ* (REQ/ĐK hiện hành), *Chỉ đạo PO* (mục 0), *Đề xuất* (PO chọn). **Cập nhật 22/12/2026:** các dòng "chờ PO chọn" dưới đây đã được đưa vào bản nháp theo `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 2 để thử bằng dữ liệu giả; việc đưa vào không phải duyệt. Mọi ca **NOT RUN**, dữ liệu giả. Luồng chi tiết ở F-11 ĐK 23–54; câu chữ REQ ở `changes/CH-07-dat-lich-truoc-mua-sau.md` (mã tạm). "45 phút, 0 đồng" chỉ là gói mẫu để thử (mã và phiên bản ở ĐK 27), không phải quy tắc.

22. [S] **Lớp: Chỉ đạo PO.** (L07; B2-10-03) **Không có đường mua trước từ hồ sơ, danh mục gói, cộng đồng hay liên kết cũ.** **Tiền điều kiện:** E1 đã bật, có gói G1 (giá tham khảo). **Hành động:** khách và người dùng mở S-19, S-20, thẻ gói, liên kết gói cũ có mã gói, liên kết từ nhãn chuyên gia ở Cộng đồng. **Kết quả:** chỉ có "Gửi yêu cầu đặt lịch" (khách: S-27 rồi về màn soạn yêu cầu, không tự gửi); chọn gói là "gói quan tâm" tùy chọn; giá ghi "giá tham khảo; giá cuối nằm trong đề nghị của chuyên gia". **Cấm:** nút "Mua ngay", "Mua gói", "Thanh toán", giỏ hàng hay mã giữ chỗ trên hồ sơ và danh mục; liên kết cũ mở thẳng bước mua. (F10-22a..22d)
23. [S] **Lớp: Đề xuất (4.1.2).** (L06) **Hồ sơ khai năng lực nhận việc:** chuyên gia khai cho từng gói **thời gian báo trước** và, riêng biệt, **khoảng trống tối thiểu giữa hai buổi** (ĐK 28); giờ có thể nhận; số buổi tối đa mỗi ngày; **trần số đầu ra theo ngày đến hạn**. Khách thấy phương pháp, phạm vi, giá tham khảo, thời lượng, mẫu đầu ra và "giờ có thể đề nghị"; không thấy lịch hay khách của chuyên gia (ĐK 3). CAT dùng các trường này khi gửi đề nghị và khi khách chốt (F-11 ĐK 27, 32, 40, 45, 46; số buổi tối đa mỗi ngày là điều kiện 8 của ĐK 40). Giảm trần sau này không hủy cam kết đã có. Thiếu trường thì chưa nhận yêu cầu. **Cấm:** công khai lịch đã xác nhận, số khách, số bài đang nợ. (F10-23a..23c)
24. [S] **Lớp: Căn cứ REQ-12, F-10 ĐK 5, 19 (ngưng) + Đề xuất Q05 (tự nghỉ).** (L08) **Chuyên gia ngưng hoặc tự nghỉ nhận việc:** cả hai đều không nhận yêu cầu mới và không hiện "Gửi yêu cầu đặt lịch". *Tạm ngưng/đình chỉ*: yêu cầu, đề nghị đang mở và giữ chỗ hết hiệu lực, bước mua bị chặn (F-11 ĐK 36, 48). *Tự nghỉ*: hệ quả với yêu cầu, đề nghị và lịch đã có theo ĐK 29. Nhãn phản hồi cũ theo ĐK 9 và mục 10. **Cấm:** mời gửi yêu cầu tới người đã ngưng. (F10-24a..24c)
25. [S] **Lớp: Đề xuất (Review 12 mục 2 #01, #02; Q01, Q02; CH-07 phần B; nối CH-DRAFT-A mục 3.1).** (L11) **Gói suất pilot miễn phí, theo lời mời, số lịch giới hạn theo năng lực** (ĐK 23, 26; hết suất thì không hiện giờ, không xếp hàng ngầm): gói giá 0 được phép khi gắn nhãn "Suất pilot miễn phí"; gói có ít nhất một tổng kết; hiển thị "Không ai được yêu cầu bạn chuyển tiền cho suất này". Gói mẫu để thử ở ĐK 27; một lượt hỏi rõ trong 7 ngày từ khi giao đủ; yêu cầu sửa phần thiếu, lỗi tệp hoặc sai người nhận không tiêu hao lượt hỏi rõ; lượt hỏi rõ không tự mở lại quyền hồ sơ. **Cấm:** đòi cọc, tiền hoặc mua thêm để hoàn tất gói; gói "chỉ gặp, không đầu ra" trong đợt này. Báo vấn đề có từ trước khi có lịch (F-11 ĐK 37). (F10-25a..25c)
26. [S] **Lớp: Đề xuất (4.1.8 "Trước công bố").** **Điều kiện bật nhận yêu cầu:** trước khi hồ sơ nhận yêu cầu thật, quản trị viên kiểm phạm vi chuyên môn, năng lực nhận lịch (ĐK 23, 28), cam kết gói (ĐK 27), cách hỏi lại và **người xử lý phản ánh** (`design/van-hanh-ho-tro-pilot.md`); chưa có người tiếp nhận thì không mở lịch mới. Chuyên gia không tự duyệt tư cách của mình. Hồ sơ nêu rõ lĩnh vực được xác minh và giới hạn; không bảo đảm kết quả tương lai. (F10-26a..26b)


## Bổ sung theo phản hồi Review 12 ngày 22/12/2026 (bản nháp để thử, chờ PO xác nhận từng dòng)
Nguồn: `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 2 (#01, #02, #07, #08), mục 3, mục 5 (Q05). Mức và lớp như ghi chú chung ở trên. Mọi ca **NOT RUN**, dữ liệu giả.

27. [S] **Lớp: Đề xuất (#02).** **Mỗi gói có mã và phiên bản; hai mẫu hạn giao tách nhau.** Màn hồ sơ gói, đề nghị, lịch, bài cần giao, dữ liệu mẫu và ca kiểm đều ghi mã gói + phiên bản.
| Mã + phiên bản | Tên hiển thị | Nội dung giống nhau | Hạn giao | Dùng để thử |
|---|---|---|---|---|
| **DL:G0 v1** | Một vấn đề nghề nghiệp | 45 phút, 0 đồng, một chủ đề; tổng kết hai phần "Điều đã trao đổi", "Câu hỏi để tự xem lại"; một lượt hỏi rõ trong 7 ngày từ giao đủ | **3 ngày** (giữ đúng bản gốc ở `test-data/dat-lich-truoc-ca-kiem.md`) | luồng đặt lịch thường, tải công việc |
| **DL:G10 v1** | Một vấn đề nghề nghiệp (hạn 10 ngày) | như trên | **10 ngày** | ca hạn giao vượt 7 ngày phản đối |
**Kết quả:** đổi hạn, giá, phạm vi hay đầu ra của một mẫu tạo phiên bản mới; đề nghị và lịch đã chốt giữ phiên bản cũ (ĐK 6, F-11 ĐK 30). Yêu cầu sửa phần thiếu, lỗi tệp hoặc sai người không tốn lượt hỏi rõ. **Cấm:** cùng một mã + phiên bản hiển thị hai hạn khác nhau; chỉ ghi tên gói mà thiếu mã khi trình ca kiểm. (F10-27a..27c)
28. [S] **Lớp: Đề xuất (#07, #08).** **Ba số khai báo khác nhau, không thay thế nhau:** (a) *thời gian báo trước* theo gói, ví dụ [4 giờ]: khoảng tối thiểu từ lúc khách hoàn tất tới giờ bắt đầu, chỉ dùng tính hạn hoàn tất; (b) *khoảng trống giữa hai buổi*, mặc định 0 phút: thời lượng phải trống giữa giờ kết thúc buổi trước và giờ bắt đầu buổi sau; (c) *trần số đầu ra theo ngày đến hạn*, ngày tính theo giờ Việt Nam. **Ví dụ:** báo trước 4 giờ, khoảng trống 0: buổi 19:00–19:45 và buổi 19:45–20:30 đều nhận được nếu mỗi buổi được chốt trước giờ bắt đầu ít nhất 4 giờ; khoảng trống 15 phút: buổi sau sớm nhất 20:00. **Cấm:** dùng số báo trước để tự chặn hai lịch liền kề; giảm trần để hủy cam kết đã có. *Lưu ý REQ-50b:* chữ hiện hành coi lịch liền kề là hợp lệ; khoảng trống lớn hơn 0 do chuyên gia tự khai là phần mở rộng chờ PO (CH-07 mục 2.6). (F10-28a..28d)
29. [S] (vế chế tài đăng bài phụ thuộc F-12 ĐK 13) **Lớp: Đề xuất (Q05).** **Tách tài khoản với tư cách chuyên gia.**
| | Tự nghỉ nhận việc | Tạm ngưng / đình chỉ do quản trị viên |
|---|---|---|
| Ai quyết | chuyên gia; tự mở lại nếu tư cách còn hoạt động | quản trị viên, có lý do và phạm vi |
| Hồ sơ | còn xem được, ghi "Đang nghỉ nhận lịch"; không có nút gửi yêu cầu | ngừng công khai (ĐK 5) |
| Yêu cầu chưa có đề nghị | hết hiệu lực, khách được báo trong ứng dụng | như bên trái |
| Đề nghị đã gửi, giữ chỗ | đề nghị đã gửi vẫn là cam kết tới hết hạn của nó, trừ khi chuyên gia rút **trước** khi khách đồng thuận; chỗ đang giữ không bị rút | hết hiệu lực ngay, chặn mua (F-11 ĐK 48) |
| Lịch đã xác nhận, bài còn nợ | giữ nguyên nghĩa vụ, quyền đọc theo buổi không đổi | REQ-50d; F-11 ĐK 8, 20 |
| Tài khoản thường | **không tự khóa**: đọc, ghi chú, đăng bài, trả lời như người dùng thường | chỉ bị hạn chế đúng phạm vi chế tài đã ghi (F-12 ĐK 13); không ghi thì tài khoản tương tác thường |
| Nhãn khi đăng mới | không mang nhãn vai trong lúc nghỉ [Đ] | không mang nhãn vai |
| Nhãn phản hồi cũ | mục 10: chỉ khi có căn cứ tư cách lúc trả lời | như bên trái |
**Cấm:** coi tự nghỉ là vi phạm hay tự phạt; hiện đặt lịch mới ở hồ sơ, danh mục, cộng đồng hoặc liên kết cũ; gắn nhãn lịch sử khi thiếu căn cứ; tự mở lại quyền đọc khi trở lại (mục 13). F-03, F-04 do chủ trì khác giữ phần hiển thị và đăng. (F10-29a..29f)

**Bản trước → bản sau (22/12/2026; toàn văn bản 4 nhận diện bằng MD5 ở đầu tệp):**
| Chỗ | Bản 4 (21/12) | Bản 5 (22/12) |
|---|---|---|
| ĐK 9, mục 10, ĐK 19 | "không nhận phản hồi mới"; phản hồi cũ luôn giữ nhãn | phản hồi mới không mang nhãn vai; nhãn cũ chỉ khi có căn cứ |
| ĐK 23 | một số "thời gian chuẩn bị tối thiểu"; trần bài mỗi ngày | tách báo trước và khoảng trống; trần theo ngày đến hạn |
| ĐK 24 | tự nghỉ và ngưng cùng làm hết hiệu lực đề nghị | tách hai trường hợp ở ĐK 29 |
| ĐK 25 | một gói mẫu không có mã, thiếu hạn giao | hai mẫu DL:G0 v1, DL:G10 v1 (ĐK 27) |
| ĐK 7, 20 | "nếu PO chọn Q01" | áp trong bản thử; bản thật chờ xác nhận CH-07 phần B |

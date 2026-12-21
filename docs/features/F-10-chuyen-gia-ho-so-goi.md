# F-10 Chuyên gia: lời mời, hồ sơ, gói, danh sách và tìm kiếm, tạm ngưng

**Trạng thái:** Bản nháp (bản 1, 2026-12-21; chưa bản mẫu; chưa rà soát độc lập)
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
Quản trị viên mời chuyên gia Hà (ha@example.test). Hà tạo tài khoản, điền hồ sơ "Chiêm tinh, 5 năm kinh nghiệm" và gói "Phân tích một chủ đề, 60 phút, 300.000 đồng, trả kết quả trong 3 ngày". Hồ sơ chưa hiện. Quản trị viên bật: khách thấy hồ sơ và gói (không email, không lịch), nút "Đặt lịch" cần đăng nhập. Sau đó quản trị viên tạm ngưng Hà: hồ sơ biến mất khỏi danh sách, khách vào đường dẫn cũ thấy "Không tìm thấy"; lịch chưa diễn ra chuyển "Cần xử lý" (F-11).

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Lời mời | email, hạn, trạng thái | ha@example.test, 7 ngày, chờ | một lời mời dùng một lần; hết hạn không dùng được [Đ 7 ngày] |
| Hồ sơ | bộ môn, kinh nghiệm, thế mạnh, phong cách | Chiêm tinh; 5 năm | chuyên gia sửa; hiện sau khi quản trị viên bật; [giới hạn độ dài 2000 ký tự] |
| Gói | tên, lĩnh vực, phạm vi, giá, thời lượng, hình thức, kết quả bàn giao, thời hạn trả | 300000, 60 phút, 3 ngày | giá và thời lượng số dương; đổi sau không ảnh hưởng lịch đã đặt (REQ-50a); công khai khi hồ sơ bật |
| Trạng thái chuyên gia | mời, chờ bật, hoạt động, tạm ngưng | hoạt động | tạm ngưng: ngừng công khai, không nhận lịch mới |
| Nhãn vai trò | "Chuyên gia" | | do hệ thống gán từ trạng thái, không do tên tự khai |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Quản trị viên gửi lời mời; chuyên gia mở liên kết, tạo tài khoản (F-02), điền hồ sơ và gói; hồ sơ **chưa công khai**.
2. Quản trị viên xem hồ sơ chờ bật (CON-11), bật hoặc yêu cầu sửa.
3. Danh sách chuyên gia (S-19) cho khách và người dùng: lọc theo bộ môn, tên, giá; hiển thị đầy đủ kể cả khi chưa có đánh giá (REQ-15 chưa bật nên không hiện mục đánh giá).
4. Trang chuyên gia (S-20): giới thiệu, kinh nghiệm, thế mạnh, phong cách, gói, giá, thời lượng; khách đặt lịch hoặc liên hệ thì S-27 (F-02), kiểm tra lại trạng thái khi đặt.
5. Tạm ngưng: hồ sơ và gói ngừng công khai ngay, đường dẫn cũ "Không tìm thấy", không nhận lịch mới; xử lý lịch theo F-11 (REQ-50d). Khôi phục: bật lại.
6. Chuyên gia chỉ sửa hồ sơ của mình.

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (chưa có bản mẫu cho tính năng này: tất cả NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] Khi mời thì tạo lời mời một lần có hạn; mở lần hai hoặc quá hạn: không dùng được. (F10-1a..1c)
2. [S] Khi chuyên gia điền xong thì hồ sơ chưa công khai; khách không thấy; sau khi bật thì thấy. (F10-2a..2c)
3. [S] Khi khách xem trang chuyên gia thì không có email, số điện thoại riêng, lịch hẹn, liên kết phòng họp, hồ sơ khách hàng (VIS-06). (F10-3a..3d)
4. [S] Khi lọc theo bộ môn, tên, giá thì đúng kết quả; chuyên gia chờ bật hoặc tạm ngưng không có trong kết quả; số kết quả không lộ chuyên gia chưa công khai. (F10-4a..4d)
5. [S] Khi tạm ngưng thì hồ sơ ngừng công khai ngay; đường dẫn cũ giống mã không có; gói cũ không đặt được. (F10-5a..5c)
6. [S] Khi chuyên gia đổi gói thì lịch đã đặt giữ giá và thời lượng lúc đặt. (F10-6a; [B] F-11)
7. [S] Giá âm, 0, thời lượng 0, tên gói rỗng bị chặn; chữ HTML hiển thị như chữ. (F10-7a..7d)
8. [S] Chuyên gia khác không sửa hồ sơ của người khác (API). (F10-8a)
9. [B] Nhãn "Chuyên gia" ở F-03 theo trạng thái; nhãn mất khi tạm ngưng theo quyết định F-12.
**Màn hình:** S-19, S-20, S-30 (soạn hồ sơ, gói), S-40 (quản trị chuyên gia).
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-11, 12, 42; đề xuất chờ PO = [7 ngày], [2000 ký tự]; Dev chọn = lưu hồ sơ, lọc.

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
- Thời hạn lời mời và độ dài hồ sơ gộp gói Q5.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

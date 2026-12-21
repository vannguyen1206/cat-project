# F-12 Báo cáo nội dung, kiểm duyệt, ẩn, xóa, khóa tài khoản vi phạm

**Trạng thái:** Bản nháp (bản 1, 2026-12-21; chưa bản mẫu; chưa rà soát độc lập)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Người dùng báo cáo nội dung không phù hợp; quản trị viên xem phần được báo cáo (đúng phạm vi), duyệt, ẩn, xóa bài, lá số, câu hỏi, câu trả lời, khóa tài khoản vi phạm; người bị xử lý được báo lý do; nội dung ẩn hoặc xóa biến khỏi danh sách, đoạn xem trước, chỉ mục cho khách. Đây là kiểm duyệt vi phạm cộng đồng, tách khỏi kiểm duyệt chất lượng kiến thức (F-07).

## Phục vụ
- REQ-17; CON-11; VIS-04 (phần quản trị); tên hiển thị giả mạo vai trò (chuyển từ F-02); S-18 (nút báo cáo), S-42.
- Nhận từ F-03 (hiển thị ẩn, xóa), F-04 (nút báo cáo).

## Ranh giới trách nhiệm
- F-12 sở hữu: nút và luồng báo cáo, hàng đợi quản trị, ẩn, xóa, khóa, thông báo lý do, nhật ký.
- F-03/F-04 hiển thị đúng hệ quả; F-13 xóa theo yêu cầu người dùng (khác với xóa do vi phạm); F-07 kiểm duyệt kiến thức.
- Quản trị viên **không** mở được "Tâm sự", ghi chú riêng, bài "Chỉ mình tôi", lịch sử AI (CON-11); chỉ nội dung công khai hoặc nội dung được báo cáo **đúng phạm vi người báo cáo thấy**.

## Ví dụ với giá trị thật (dữ liệu giả)
Thành viên Nam (đã đăng nhập) báo cáo phản hồi R1 (Internet) của Lan vì spam. Quản trị viên mở hàng đợi, thấy R1 và lý do. Quản trị viên ẩn R1: R1 biến khỏi chủ đề, số đếm, đoạn xem trước, chỉ mục cho khách; Lan được báo lý do; ghi chú trích R1 của Minh ngừng hiển thị phần trích (F-05). Báo cáo một phản hồi "Thành viên" bởi một thành viên: quản trị viên chỉ thấy phản hồi đó, không thấy phần "Chỉ mình tôi" của tác giả.

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Báo cáo | người báo, nội dung, lý do, thời điểm | Nam, R1, spam | khách báo được? [Đ: chỉ thành viên đã đăng nhập báo cáo; mặc định] ; [lý do 10 đến 500 ký tự] |
| Trạng thái báo cáo | mới, đang xem, đã xử lý | mới | |
| Quyết định | giữ, ẩn, xóa, khóa tài khoản | ẩn | kèm lý do hiển thị cho người bị xử lý |
| Nhật ký | ai, khi nào, đổi gì | | không sửa được |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Người dùng đã đăng nhập báo cáo từ bài hoặc phản hồi; khách bấm báo cáo thì S-27 [Đ].
2. Quản trị viên thấy hàng đợi; chỉ thấy nội dung đúng phạm vi người báo cáo đã thấy.
3. Quyết định ẩn hoặc xóa: nội dung biến khỏi danh sách, đoạn xem trước, chỉ mục khách, số đếm; người bị xử lý nhận lý do; ghi chú trích ngừng phần trích (REQ-23).
4. Khóa tài khoản: không đăng nhập (thông báo như sai mật khẩu theo F-02), nội dung theo quyết định riêng.
5. Người báo cáo không biết kết quả chi tiết [Đ].

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (chưa có bản mẫu cho tính năng này: tất cả NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] Khi báo cáo thì tạo mục chờ; báo cáo hai lần cùng nội dung của cùng người chỉ một mục. (F12-1a, 1b)
2. [S] Khi quản trị viên mở thì chỉ thấy nội dung công khai hoặc nội dung được báo cáo đúng phạm vi; không thấy Tâm sự, ghi chú riêng, bài Chỉ mình tôi, lịch sử AI. (F12-2a..2d)
3. [S] Khi ẩn hoặc xóa thì biến khỏi danh sách, đoạn xem trước, chỉ mục khách, số đếm; đường dẫn cũ như mã không có. (F12-3a..3d; VIS-04)
4. [S] Khi xử lý thì người bị xử lý nhận lý do; không lộ người báo cáo. (F12-4a, 4b)
5. [S] Khi khóa tài khoản thì không đăng nhập, thông báo như sai mật khẩu; phiên hiện có kết thúc. (F12-5a, 5b)
6. [S] Khi tên hiển thị giả mạo vai trò ("Chuyên gia", "Quản trị") thì quản trị viên đổi được tên hoặc khóa; nhãn vai trò không do tên. (F12-6a, 6b)
7. [S] Người dùng thường gọi thao tác quản trị bị từ chối giống mã không có. (F12-7a)
8. [B] Ghi chú liên quan (F-05), xóa dữ liệu (F-13).
**Màn hình:** nút báo cáo ở S-18; S-42 (quản trị: báo cáo, ẩn, xóa, khóa, báo lý do).
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-17, CON-11; đề xuất chờ PO = khách có báo cáo được hay không, [10..500] ký tự, người báo không biết kết quả; Dev chọn = hàng đợi.

## Không bao gồm
Kiểm duyệt chất lượng kiến thức (F-07); xóa theo yêu cầu người dùng (F-13); kháng nghị phức tạp.

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | báo R1; ẩn; xóa; khóa | theo ví dụ |
| Biên | lý do 9, 10, 500, 501 ký tự | đúng chặn |
| Không hợp lệ | báo nội dung không tồn tại; người dùng thường gọi API quản trị | từ chối |
| Lệch quyền, trạng thái | tác giả sửa hoặc xóa trong lúc đang xử lý | kết quả xác định |
| Chờ tính năng khác | ghi chú, xóa | [B] NOT RUN |

## Quyết định cần PO
- Khách có báo cáo được không và độ dài lý do gộp gói Q5.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

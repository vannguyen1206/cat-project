# F-11 Đặt lịch, xác nhận, bàn giao kết quả, thư thông báo

**Trạng thái:** Bản nháp (bản 1, 2026-12-21; chưa bản mẫu; chưa rà soát độc lập)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Chuyên gia đăng khung giờ rảnh; người dùng chọn gói và khung giờ rồi gửi yêu cầu; chuyên gia xác nhận hoặc từ chối. Trạng thái lịch và trạng thái bàn giao tách riêng. Chuyên gia chỉ thấy phần dữ liệu người dùng chọn chia sẻ cho buổi đó, quyền đóng sau bàn giao. Người dùng được báo, được phản đối trong 7 ngày, chuyên gia bị tạm ngưng thì lịch chuyển "Cần xử lý". Hệ thống gửi thư cho các sự kiện của chức năng đang bật. Quản trị viên chỉ thấy dữ liệu lịch tối thiểu.

## Phục vụ
- REQ-13, 14, 25, 26, 27, 38 (phần tối thiểu), 50; REQ-43 và REQ-44 (P1, chỉ khi bật); REQ-46 (hữu ích cho buổi tư vấn); T-08a, T-08b; S-21, S-22, S-23, S-26, S-31, S-32, S-43.
- Nhận từ F-05 đích đặt lịch (bảng đích), F-02 quyền chia sẻ theo phiên, F-10 hồ sơ và gói.

## Ranh giới trách nhiệm
- F-11 sở hữu: khung giờ, yêu cầu, xác nhận, trạng thái lịch, bàn giao, phản đối, tạm ngưng (xử lý lịch), thư thông báo (REQ-27 cho mọi sự kiện, gồm thư của F-04 trả lời), đường dẫn phòng họp (REQ-25).
- F-10 hồ sơ và gói; F-02 đồng ý chia sẻ; F-12 xử lý vi phạm; F-14 số liệu.
- **Thanh toán không có trong nền tảng** (giao dịch ngoài nền tảng, MVP không đo giao dịch).

## Ví dụ với giá trị thật (dữ liệu giả)
Minh chọn gói "Phân tích một chủ đề" của Hà, khung 2026-12-28 10:00 đến 11:00, chọn chia sẻ ghi chú G1 và kết quả cr-000101 **cho buổi này**, gửi yêu cầu (Chờ xác nhận). Hà xác nhận, nhập đường dẫn phòng họp; Minh được báo. Sau buổi Hà đánh dấu "Đã diễn ra"; Minh có 7 ngày để phản đối. Hà bàn giao kết quả trong 3 ngày (hạn tính từ giờ kết thúc cộng 3 ngày); quyền đọc của Hà đóng. Nếu Minh thu hồi quyền chia sẻ trước khi bàn giao, Hà ngừng truy cập ngay; thiếu căn cứ thì "Kết thúc không bàn giao" kèm lý do.

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Khung giờ | thời điểm rảnh | 2026-12-28 10:00-11:00 | không giao nhau; liền kề hợp lệ |
| Lịch hẹn | gói, giá, thời lượng, hình thức, hạn bàn giao **lưu theo lúc đặt** | 300000, 60 phút | đổi gói sau không ảnh hưởng |
| Trạng thái lịch | Chờ xác nhận, Đã xác nhận, Đã từ chối, Đã hủy, Đã diễn ra, Không diễn ra do vắng mặt, Cần kiểm tra, Cần xử lý | Đã xác nhận | theo REQ-13 |
| Trạng thái bàn giao | Chưa bàn giao, Đã bàn giao, Kết thúc không bàn giao, Quá hạn, Không áp dụng, Cần xử lý | Chưa bàn giao | tách riêng; "Kết thúc không bàn giao" bắt buộc lý do |
| Quyền chia sẻ cho buổi | phần dữ liệu người dùng chọn | ghi chú G1, cr-000101 | theo buổi; thu hồi có hiệu lực ngay; đóng sau bàn giao |
| Phòng họp | đường dẫn do chuyên gia nhập | | chỉ hiện cho hai bên sau xác nhận; không trong thư |
| Thư | sự kiện, người nhận | lịch xác nhận → Minh | mỗi sự kiện một thư mỗi người nhận; không nội dung riêng |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Chuyên gia đăng khung giờ; người dùng chọn gói và khung giờ, chọn dữ liệu chia sẻ cho buổi (xem trước đúng phần chuyên gia sẽ thấy), gửi yêu cầu. Khách: S-27. Hệ thống kiểm lại trạng thái chuyên gia và khung giờ khi đặt.
2. Chuyên gia xác nhận hoặc từ chối; **cấm xác nhận khoảng giao nhau** của cùng chuyên gia hoặc cùng người dùng.
3. Sau buổi chuyên gia đánh dấu "Đã diễn ra"; người dùng được báo, phản đối được trong 7 ngày liên tục; phản đối → "Cần kiểm tra", quản trị viên xử lý thủ công chỉ qua dữ liệu lịch tối thiểu.
4. Bàn giao: hạn = giờ kết thúc đã xác nhận cuối cùng + thời hạn gói đã chốt; đánh dấu muộn không kéo dài hạn; bàn giao chỉ phần còn đủ căn cứ và được phép.
5. Thu hồi quyền chia sẻ: chuyên gia ngừng truy cập ngay; không chép dữ liệu đã thu hồi vào tổng kết; thiếu căn cứ: báo người dùng, cho cấp lại quyền hoặc "Kết thúc không bàn giao".
6. Chuyên gia tạm ngưng: chặn xác nhận mới, khóa quyền đọc ngay, lịch chưa diễn ra thành "Cần xử lý" (xem REQ-50d; người dùng đồng ý lại hoặc quá hạn [48 giờ] theo T-08a, T-08b); không gửi nội dung riêng trong thư.
7. Lịch bị từ chối, hủy, không diễn ra: bàn giao "Không áp dụng", không thư trễ.
8. Thư (REQ-27): yêu cầu đặt lịch → chuyên gia; hủy → bên kia; xác nhận hoặc từ chối → người dùng; bàn giao → người dùng; quá hạn → hai bên; tạm ngưng → chuyên gia và người dùng bị ảnh hưởng; không báo trùng; chỉ sự kiện của chức năng đang bật.
9. Nội dung chuyên gia (lời gốc) hiển thị tách khỏi phần AI, phần AI có nhãn (REQ-38 tối thiểu).

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (chưa có bản mẫu cho tính năng này: tất cả NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] Khi đặt lịch thì lưu giá, thời lượng, hình thức, hạn bàn giao theo lúc đặt; đổi gói sau không ảnh hưởng. (F11-1a, 1b)
2. [S] Khi hai khoảng giao nhau (cùng chuyên gia hoặc cùng người dùng) thì không xác nhận được; liền kề hợp lệ. (F11-2a..2d)
3. [S] Khi chuyên gia xác nhận thì người dùng được báo và thấy đường dẫn phòng họp; người thứ ba không thấy. (F11-3a..3c)
4. [S] Chuyên gia chỉ thấy phần dữ liệu đã chọn cho buổi đó; thu hồi thì ngừng truy cập ngay; sau bàn giao quyền đóng. (F11-4a..4d; T-14, T-20 phần chuyên gia)
5. [S] "Đã diễn ra": người dùng phản đối trong 7 ngày → "Cần kiểm tra", lịch sử gốc giữ; ngày thứ 8 không phản đối được. (F11-5a..5c)
6. [S] Hạn bàn giao tính từ giờ kết thúc + thời hạn gói; đánh dấu muộn không đổi hạn; quá hạn → "Quá hạn", thư cho hai bên. (F11-6a..6c)
7. [S] Thiếu căn cứ hoặc quyền thu hồi trước bàn giao → báo người dùng, chọn cấp lại hoặc "Kết thúc không bàn giao" kèm lý do; không ghi "Đã bàn giao" khi thiếu. (F11-7a..7c)
8. [S] Tạm ngưng chuyên gia: chặn xác nhận mới, khóa đọc ngay, lịch chưa diễn ra "Cần xử lý", thư không có nội dung riêng; người dùng đồng ý trong 48 giờ hoặc không (T-08a, T-08b). (F11-8a..8d)
9. [S] Lịch bị từ chối, hủy, không diễn ra: bàn giao "Không áp dụng", không thư trễ. (F11-9a..9c)
10. [S] Mỗi sự kiện một thư mỗi người nhận; thư không chứa nội dung riêng, đường dẫn phòng họp hay dữ liệu hồ sơ. (F11-10a..10c)
11. [S] Quản trị viên chỉ thấy dữ liệu lịch tối thiểu, không mở nội dung riêng (CON-11). (F11-11a)
12. [S] Khách đặt lịch → S-27; sau đăng nhập không tự đặt; trạng thái chuyên gia kiểm lại khi đặt. (F11-12a..12c)
13. [B] Đánh dấu hữu ích buổi tư vấn (REQ-46); câu hỏi tìm hiểu dịch vụ (REQ-43, P1 chỉ khi bật); vắng mặt đầy đủ (REQ-44, P1; pilot dùng xử lý tối thiểu: báo quản trị viên, ghi nhận thủ công).
**Màn hình:** S-21 (đặt lịch), S-22 (lịch của tôi), S-23 (tổng kết), S-26 (thư), S-31 và S-32 (chuyên gia), S-43 (quản trị lịch tối thiểu).
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-13, 14, 25, 26, 27, 50; đề xuất chờ PO = [48 giờ] của T-08 nếu chưa ghi; Dev chọn = gửi thư, khóa quyền.

## Không bao gồm
Thanh toán, hoàn tiền; REQ-43 và REQ-44 đầy đủ (P1).

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | Minh đặt, Hà xác nhận, bàn giao | theo ví dụ |
| Biên | liền kề; ngày thứ 7 và thứ 8 phản đối; hạn bàn giao đúng giờ; 5 phút trước/sau | đúng ca |
| Không hợp lệ | khung đã qua; gói của chuyên gia tạm ngưng; chia sẻ dữ liệu không có | từ chối |
| Lệch quyền, trạng thái | thu hồi quyền; tạm ngưng; hủy; vắng mặt | theo điều kiện 4..9 |
| Chờ tính năng khác | AI, ghi chú, xóa tài khoản | [B] NOT RUN |

## Quyết định cần PO
- Chưa có câu mới. Các giá trị thời gian phản đối (7 ngày) và 48 giờ đã nằm trong yêu cầu.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

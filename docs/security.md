# Bảo mật và quyền riêng tư — CAT

**Trạng thái:** Bản nháp (cập nhật theo CH-01, mối đe dọa 21 đến 28 mới)
**Duyệt:** chưa. Rà soát này do AI viết ở mức thiết kế; **không** phải xác nhận bảo mật của người
**Dựa trên:** requirements.md (Đã duyệt), design.md, data.md, RS-01
Đây là rà soát bảo mật ở mức thiết kế do Agent viết, **chưa phải đánh giá độc lập**; hạng mục nhóm 12 yêu cầu người ngoài nhóm xem lại trước pilot. Chưa có phần mềm nên mọi cột "Chứng minh bằng" là kiểm thử **sẽ viết**, trạng thái CHƯA KIỂM TRA. **Phân biệt:** biện pháp đã **kiểm trên giấy** (thiết kế nêu cách làm, chưa có mã) khác biện pháp đã **kiểm soát thật** (đã chạy kiểm thử); hiện **không có** biện pháp nào thuộc loại sau.

## Điều quý giá hoặc nhạy cảm
- Ngày giờ nơi sinh, họ tên khai sinh, lá số: coi là **dữ liệu nhạy cảm** (RS-01 mục 4, chờ xác nhận pháp lý).
- "Tâm sự", ghi chú, lịch sử AI, tổng kết của chuyên gia: nội dung đời sống riêng tư.
- Email, mật khẩu (băm), lịch hẹn, đường dẫn phòng họp.
- Ngân sách AI (tiền thật) và khóa API.
- Uy tín: kết quả tính sai, rò rỉ nội dung đã thu hồi, câu trả lời AI vượt giới hạn an toàn.

## Ai dùng, và ai không được vào
- Người dùng (18+ tự khai), chuyên gia (do chủ dự án mời), quản trị viên (chủ dự án).
- Không được vào: người dùng khác với dữ liệu riêng của nhau; chuyên gia ngoài phạm vi chia sẻ của buổi; quản trị viên với nội dung riêng (CON-11); kẻ tấn công tài khoản; bot tiêu ngân sách AI; nhà cung cấp AI ngoài phần dữ liệu tối thiểu.

## Mối đe dọa
| # | Mối đe dọa (lời thường) | Hậu quả | Biện pháp | Chứng minh bằng |
|---|---|---|---|---|
| 1 | Người dùng A đọc dữ liệu của B bằng cách đổi mã trên địa chỉ | Lộ dữ liệu riêng | Mọi truy cập qua `can()`; mã định danh không đoán được; kiểm tra quyền ở máy chủ, không tin giao diện | ST-01: kiểm thử từng ô ma trận quyền; truy vấn không qua `can()` bị quét mã chặn |
| 2 | Chuyên gia đọc ngoài buổi, sau bàn giao, hoặc khi bị ngưng | Lộ dữ liệu | `session_share_grant` có hạn và đóng tự động; ngưng chuyên gia khóa ngay | T-08a, T-08b, T-23, ST-02 |
| 3 | Quản trị viên mở nội dung riêng | Lạm quyền | Vai trò quản trị không có quyền đọc bảng nhạy cảm; thông tin lịch tối thiểu; mọi thao tác quản trị ghi `audit_event` | ST-03 (truy vấn của vai trò quản trị vào bảng riêng bị từ chối) |
| 4 | Nội dung đã xóa hoặc thu hồi vẫn xuất hiện (AI, tìm kiếm, email cũ, bản nháp cũ, sao lưu khôi phục) | Vi phạm CON-04, REQ-18 | Con trỏ thay bản sao (data.md 4.3); xóa chỉ mục cùng giao dịch; **nhật ký sự kiện bền vững ngoài CSDL** phát lại sau khôi phục (thay cho sổ xóa trong CSDL, không đủ) | T-09, T-10, T-20, ST-04, ST-04b |
| 5 | Dữ liệu của người này lọt vào câu trả lời cho người khác qua AI | Lộ dữ liệu | Ngữ cảnh chỉ dựng từ dữ liệu của chính người hỏi và kho đã duyệt; không cache câu trả lời có dữ liệu riêng; kho không nhận nội dung hội thoại | ST-05: kiểm thử có hai người dùng giả, cố hỏi dữ liệu của nhau |
| 6 | Tiêm lệnh qua nội dung cộng đồng, ghi chú hoặc bài kiến thức ("bỏ qua chỉ dẫn trên...") | AI làm sai, lộ chỉ dẫn | Nội dung người dùng được đặt trong khối dữ liệu có nhãn, chỉ dẫn hệ thống nói rõ không làm theo lệnh trong dữ liệu; mô hình không có công cụ ghi dữ liệu hay gửi email; kết quả AI chỉ là chữ | ST-06 (bộ 10 ca tiêm lệnh trong bộ 50) |
| 7 | Bot đăng ký hàng loạt để tiêu ngân sách AI | Hết ngân sách, chi phí | Xác nhận email, giới hạn đăng ký theo địa chỉ mạng và thời gian, hạn mức mỗi người, cổng ngân sách, cảnh báo 50/75/90% | T-16, ST-07 |
| 8 | Chiếm tài khoản (đoán mật khẩu, lấy lại mật khẩu bị lạm dụng) | Lộ dữ liệu | Băm mật khẩu bằng thuật toán hiện đại do nhà cung cấp đăng nhập quản lý, giới hạn thử, liên kết lấy lại mật khẩu dùng một lần có hạn, thông báo khi đổi | ST-08 |
| 9 | Liên kết trong email cũ thực hiện hành động đã hết hiệu lực hoặc lộ nội dung | Lộ hoặc hành động sai | Email chỉ có tiêu đề chung và liên kết; mở liên kết bắt buộc đăng nhập và kiểm tra lại quyền, trạng thái | T-05, ST-09 |
| 10 | Chèn mã độc vào bài, ghi chú, hồ sơ chuyên gia (XSS), giả mạo yêu cầu (CSRF) | Chiếm phiên | Mã hóa đầu ra mặc định của khung web; cho phép văn bản thuần hoặc một tập đánh dấu hẹp đã lọc; cookie phiên `HttpOnly`, `SameSite`; kiểm tra chống CSRF; chính sách nội dung (CSP) | ST-10 |
| 11 | Tiêm câu lệnh CSDL | Lộ, mất dữ liệu | Chỉ dùng truy vấn tham số hóa; tài khoản CSDL của ứng dụng quyền tối thiểu (không xóa bảng, không đọc bảng kiểm toán ngoài ghi) | ST-11 (quét tĩnh và kiểm thử) |
| 12 | Nhật ký lỗi chứa nội dung hoặc email | Lộ gián tiếp | Bộ lọc nhật ký; kiểm thử bơm dữ liệu giả có chữ ký rồi tìm trong nhật ký | ST-12 |
| 13 | Nhà cung cấp AI lưu hoặc huấn luyện trên dữ liệu | Vi phạm CON-12 | Chỉ nhà cung cấp đủ điều khoản; gửi tối thiểu; chưa đủ thì chỉ dữ liệu giả (RS-01 mục 3) | Rà điều khoản bằng văn bản trước khi dùng dữ liệu thật; chưa đạt |
| 14 | Chuyển dữ liệu ra nước ngoài (nhà cung cấp AI, CSDL ở Singapore) trái luật | Pháp lý | Rà soát pháp lý Việt Nam trước dữ liệu thật; ghi trong danh mục ngoại lệ dòng 6 | Chưa đạt, cần người có chuyên môn |
| 15 | Phản hồi cộng đồng quấy rối, nội dung vi phạm | Tổn hại người dùng | Báo cáo, ẩn, xóa, khóa, báo lý do (REQ-17) | Kiểm thử luồng kiểm duyệt |
| 16 | Câu trả lời AI vượt giới hạn (chẩn đoán, y tế, kết luận về người khác) hoặc bỏ sót người đang gặp nguy | Nguy hại người dùng | Ba lớp an toàn (ai-and-calc 4.3); điều kiện dừng cứng khi thử; con người xem bộ cụm từ | Bộ 50 ca nhóm 4 và 5 |
| 17 | Người dưới 18 tuổi đăng ký | Pháp lý | Tự khai bắt buộc, chặn khi không xác nhận; không gọi là xác minh (CON-13) | T mới ST-13: không đăng ký được nếu không tick |
| 18 | Phụ thuộc phần mềm độc hại do Agent thêm vào | Chuỗi cung ứng | Khóa phiên bản, quét lỗ hổng, người xem xét mọi gói mới, ít phụ thuộc | Bước CI quét; xem xét ở nhóm 12 |
| 19 | Lộ khóa bí mật | Mất tiền, mất dữ liệu | Khóa ở biến môi trường nền tảng; quét bí mật trước khi commit; xoay khóa | Quét tự động trong CI |
| 20 | Thao túng lịch (tạo lịch trùng, chiếm khung giờ, đặt mà không đến) | Mất công bằng | Ràng buộc không giao nhau ở CSDL; xác nhận do chuyên gia; ghi nhận thủ công vắng mặt | T-01 đến T-03 |
| 21 | Khách đọc được phản hồi hoặc số đếm chỉ dành cho thành viên (qua đường dẫn trực tiếp, API, tìm kiếm, bản xem trước liên kết, bộ nhớ đệm) | Lộ nội dung giới hạn | Hai bộ đường vào (`/public/*` với kiểu dữ liệu rút gọn, và đường vào thành viên qua `can()`); đếm và xem trước tính sau khi lọc; chỉ mục công khai tách riêng; `no-store` cho đường vào thành viên; `noindex` ngoài phạm vi Internet (data.md 4.5) | VIS-01, VIS-05 |
| 22 | Lộ họ tên khai sinh, ngày, giờ, nơi sinh qua bài công khai (HTML, API, metadata, ảnh chia sẻ) hoặc suy ra từ lá số | Lộ dữ liệu nhạy cảm | Trường sinh không có trong `PublicPostView`; nhắc người đăng khả năng suy ra; quét HTML, API, metadata trong kiểm thử | VIS-05 |
| 23 | Bài thu hẹp, ẩn, xóa nhưng vẫn truy cập được qua đường dẫn cũ, cache hoặc công cụ tìm kiếm | Lộ nội dung đã rút | Chặn tại nguồn (404 giống hệt mọi trường hợp không được xem), xóa khỏi chỉ mục công khai cùng giao dịch; pilot không cache nội dung khách (nếu bật sau: hủy qua hộp đi có thử lại); cảnh báo giới hạn với bản sao bên ngoài **là giới hạn còn lại, không loại bỏ được** | VIS-04 |
| 24 | Chủ bài tự công khai phản hồi của người khác, hoặc phản hồi từng bị thu hẹp tự ra Internet khi bài mở lại | Vi phạm quyền người phản hồi | Phản hồi có phạm vi riêng và `was_narrowed`; mở lại cần xác nhận mới của tác giả phản hồi | VIS-03 |
| 25 | Bài cũ hoặc dữ liệu thiếu thông tin đồng ý bị nâng thành Internet vì cột cũ tên `public` | Lộ nội dung | Ánh xạ cũ thành `members` hoặc chặn (`scope_legacy_unknown`) | VIS-07 |
| 26 | Đăng nhập xong bị đưa tới địa chỉ ngoài hoặc tự gửi bài hay đặt lịch (chuyển hướng mở, hành động tự kích hoạt) | Lừa đảo, hành động ngoài ý muốn | Đích quay về chỉ nhận đường dẫn nội bộ đã đăng ký; không bao giờ mang theo hành động ghi; kiểm tra lại quyền sau đăng nhập | VIS-02, ST-14 |
| 27 | Mạo danh hoặc thu thập thông tin chuyên gia qua trang công khai (email, điện thoại, lịch) | Quấy rối, tránh nền tảng | `PublicExpertView` không có các trường đó; chuyên gia bị ngưng biến khỏi chỉ mục ngay | VIS-06 |
| 28 | Khôi phục sao lưu làm sống lại nội dung đã xóa hoặc thu hẹp vì bản theo dõi xóa trong CSDL cũng bị lùi | Vi phạm CON-04 | Nhật ký sự kiện bền vững ngoài CSDL, phát lại lũy đẳng, giữ cách ly nếu thiếu bằng chứng (data.md 8.1) | ST-04b |

## Dữ liệu cá nhân
Từng loại, mục đích, nơi lưu, thời hạn và cách xóa nằm ở **`design/data.md` mục 9 (danh mục ngoại lệ)**; không lặp lại ở đây. Mặc định riêng tư (CON-03); không dùng nội dung riêng để đo lường (CON-17).

## Bí mật
Khóa CSDL, khóa nhà cung cấp AI, khóa dịch vụ email, muối băm mã người dùng: lưu ở biến môi trường của nền tảng triển khai, chỉ chủ dự án và kỹ sư được giao đọc được; không nằm trong kho mã nguồn; `.env.example` chỉ chứa tên với giá trị giả. Thay khóa: tạo khóa mới, cập nhật biến môi trường, triển khai lại, hủy khóa cũ; làm khi có người rời nhóm hoặc nghi lộ.

## Kiểm tra bảo mật sẽ chạy
- Khi nghiệm thu từng tính năng: kiểm thử quyền tương ứng (ST-01 đến ST-14) và các ca T liên quan.
- Trước khi phát hành pilot: rà soát độc lập bởi người ngoài nhóm hoặc có chuyên môn; quét phụ thuộc và bí mật; kiểm thử xâm nhập cơ bản (OWASP Top 10); diễn tập khôi phục có phát lại nhật ký bền vững xóa; rà pháp lý (dữ liệu nhạy cảm, chuyển ra nước ngoài, điều khoản nhà cung cấp) **bằng văn bản**.
- Điều kiện để dùng dữ liệu thật: security.md Đã duyệt, danh mục ngoại lệ Đã duyệt, điều khoản nhà cung cấp đạt, rà pháp lý xong, PO duyệt riêng.


**Ca kiểm tra khôi phục (CHƯA CHẠY):** ST-04b (mô phỏng 08:00/10:00/11:00), ST-04c (chết giữa giao dịch và đẩy), ST-04d (cắt đuôi nhật ký), ST-04e (phát lại kiểm duyệt, khóa, thu hồi tri thức), ST-04f (phát lại ngưng chuyên gia, không email trùng), ST-04g (đối soát chi phí AI); định nghĩa ở traceability.md mục 1.1. Các ca TR-xx, VIS-xx mới và ST-04c..g do Design thêm, **chờ PO duyệt**.

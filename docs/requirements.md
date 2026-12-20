# Yêu cầu — CAT

**Trạng thái:** Bản nháp
**Ngày duyệt:**
**Cập nhật:** 2026-12-20 (bản 3, chờ PO xem xét)
**Dựa trên:** brief.md

## Cách đọc tài liệu này
**Ưu tiên:** P0 = bắt buộc để kiểm chứng giá trị cốt lõi và an toàn; P1 = cần để hoàn thiện trải nghiệm, làm sau P0; P2 = tối ưu vận hành và tăng trưởng; P3 = định hướng dài hạn.
**Nguồn của mỗi dòng:** `PO` = chủ dự án đã quyết định; `SR` = suy ra từ nghiệp vụ đã được PO quyết định; `GĐ` = giả định, cần xác nhận; `ĐX` = đề xuất của trợ lý, chưa phải quyết định.
**Vai trò:** Khách (chưa đăng nhập, chỉ đọc Khám phá), Người dùng (từ 18 tuổi), Chuyên gia (do chủ dự án mời), Quản trị viên (chủ dự án, người phê duyệt chính).
**Quy tắc dùng chung** (các dòng khác tham chiếu, không nhắc lại): *Quyền theo mục đích* = REQ-45. *Phiên bản dữ liệu* = REQ-41. *Hạn mức và ngân sách AI* = CON-05, CON-14, CON-15.

## Sản phẩm phải làm được gì

### Tài khoản và quyền riêng tư
- **REQ-02.** [P0 · PO/SR] Người dùng tạo tài khoản bằng email, xác nhận email, xác nhận mình đủ 18 tuổi, đồng ý chính sách quyền riêng tư, đăng nhập và lấy lại mật khẩu khi quên.
- **REQ-45.** [P0 · PO] Người dùng cấp quyền riêng cho từng mục đích, độc lập với nhau: công khai trên cộng đồng, dùng cho AI, chia sẻ với chuyên gia, đối chiếu giữa các lĩnh vực, đóng góp vào kho tri thức. Mỗi quyền nói rõ dữ liệu nào, ai nhận, dùng trong bao lâu, thu hồi thế nào và thu hồi thì điều gì xảy ra. Đồng ý cho mục đích này không có nghĩa là đồng ý mục đích khác.
- **REQ-09.** [P0 · PO] Theo REQ-45, AI chỉ dùng ngày giờ sinh, họ tên khai sinh, lá số, ghi chú, lịch sử trao đổi, "Tâm sự" sau khi người dùng cho phép đúng mục đích đó; thu hồi bất cứ lúc nào; AI không bao giờ dùng nội dung riêng tư của người khác.
- **REQ-18.** [P0 · PO] Người dùng xóa được từng lá số, ghi chú, lịch sử trao đổi AI, "Tâm sự" và toàn bộ tài khoản. Khi yêu cầu xóa được xác nhận, dữ liệu đó ngừng hiển thị và ngừng được dùng ở mọi nơi (hồ sơ, cộng đồng, chuyên gia, AI, tìm kiếm). Phạm vi xóa và thời hạn xem CON-04.

### Khám phá (nội dung chính thức)
- **REQ-01.** [P0 · PO] Người dùng và khách đọc bài kiến thức đã biên tập về Chiêm tinh học và Thần số học; mỗi bài có nguồn tham khảo, ngày cập nhật và tên người duyệt.
- **REQ-34.** [P1 · PO] Người dùng không bình luận trực tiếp ở bài Khám phá. Bài có thể liên kết tới chủ đề tương ứng ở Cộng đồng; nút "Tham gia thảo luận" đưa người dùng tới đúng chủ đề. Khám phá không trở thành khu cộng đồng thứ hai.
- **REQ-35.** [P0 · PO] Người dùng hỏi AI về bài đang đọc; AI trả lời dựa trên bài đó và kho tri thức đã duyệt.

### Lá số và kết quả theo bộ môn
- **REQ-03.** [P0 · PO] Hệ thống tự tính lá số từ thông tin người dùng nhập: Chiêm tinh học cần ngày, giờ, nơi sinh; Thần số học cần họ tên khai sinh và ngày sinh. Hệ thống chỉ hỏi những gì bộ môn đó cần.
- **REQ-21.** [P0 · PO] Khi thiếu dữ liệu (ví dụ không nhớ giờ sinh), hệ thống vẫn tính phần không cần dữ liệu đó, nói rõ phần nào không tính được hoặc kém chính xác theo từng bộ môn, và không tự đoán.
- **REQ-22.** [P0 · PO] Mỗi kết quả ghi rõ phương pháp tính của bộ môn đó. Khi người dùng sửa dữ liệu đầu vào, hệ thống tính lại và tạo phiên bản mới theo REQ-41.
- **REQ-40.** [P0 · PO] Kết quả lá số, bản đồ sao và chỉ số Thần số học do phần tính toán chuyên môn của hệ thống tạo ra, không do AI suy đoán. AI chỉ diễn giải kết quả đã tính.
- **REQ-41.** [P0 · PO] Mỗi lần sửa dữ liệu đầu vào tạo một phiên bản dữ liệu và kết quả mới. Mỗi phiên trao đổi, ghi chú và kết quả tư vấn ghi rõ nó dựa trên phiên bản nào; hệ thống không tự gắn kết quả tư vấn cũ vào lá số mới. Các phiên bản cũ vẫn tuân thủ xóa dữ liệu và thu hồi quyền.
- **REQ-33.** [P0 · PO] Mỗi lĩnh vực (MVP: Chiêm tinh học, Thần số học) quản lý được: dữ liệu đầu vào, lá số hoặc kết quả tính, phiên AI, phiên chuyên gia, ghi chú liên quan, kết quả tư vấn và việc hỏi tiếp. Một phiên chuyên gia có thể thuộc nhiều lĩnh vực; nội dung được gắn nhãn lĩnh vực mà không tạo bản ghi kết quả trùng lặp.

### Hồ sơ cá nhân
- **REQ-10.** [P0 · PO] Hồ sơ gồm ba phần: Tổng quan, Tâm sự và Lĩnh vực; hành vi từng phần ở REQ-31, REQ-32, REQ-33. Kiến thức và dữ liệu giữa các lĩnh vực không lẫn nhau khi chưa được người dùng cho phép đối chiếu.
- **REQ-31.** [P1 · PO] Tổng quan cho phép người dùng chọn chủ đề muốn tìm hiểu, chọn lĩnh vực muốn đối chiếu, chọn dữ liệu và phiên trao đổi được phép dùng, xem các góc nhìn riêng biệt, xem điểm giống và khác, truy ra nguồn từng nhận định, và tiếp tục trao đổi với AI hoặc chuyên gia. Hệ thống không tự tổng hợp dữ liệu khi chưa được phép. MVP chỉ làm đối chiếu cơ bản.
- **REQ-32.** [P1 · PO] Tâm sự là không gian riêng tư để người dùng viết nhật ký, ghi cảm xúc và trải nghiệm, tâm sự với AI, lưu vấn đề đã trao đổi, xem lại và tiếp tục hội thoại. Mặc định dữ liệu này không được dùng cho lĩnh vực khác, Tổng quan, chuyên gia, cộng đồng hay kho tri thức chung.

### Cộng đồng
- **REQ-04.** [P0 · PO] Người dùng đăng lá số kèm câu hỏi lên cộng đồng; phân biệt bài đăng công khai, bản nháp chưa đăng và nội dung cá nhân chỉ lưu trong hồ sơ; chọn công khai hoặc chỉ mình tôi xem; thấy trước dữ liệu nào sẽ công khai; sửa hoặc xóa bài của mình.
- **REQ-05.** [P0 · PO] Người dùng và chuyên gia trả lời câu hỏi; câu trả lời của chuyên gia có nhãn; người viết sửa hoặc xóa được câu trả lời của mình.
- **REQ-36.** [P1 · PO] Người dùng hỏi lại người phản hồi bằng cách trả lời tiếp trong cùng chủ đề; người phản hồi được báo (REQ-27). Nội dung của người khác chỉ được dùng theo quyền đã cấp (REQ-45); nguồn, chỉnh sửa, xóa và thu hồi theo REQ-23.
- **REQ-17.** [P0 · PO] Người dùng báo cáo nội dung không phù hợp; quản trị viên duyệt, ẩn, xóa bài, lá số, câu hỏi, câu trả lời và khóa tài khoản vi phạm; người bị xử lý được báo lý do. Đây là kiểm duyệt vi phạm cộng đồng, tách biệt với kiểm duyệt chất lượng kiến thức (REQ-16).

### Ghi chú và hỏi tiếp (giá trị cốt lõi)
- **REQ-06.** [P0 · PO] Người dùng lưu một phản hồi hữu ích (cộng đồng, chuyên gia, AI, kết quả tư vấn) thành ghi chú. Ghi chú gồm hai phần tách biệt: phần trích dẫn từ nội dung gốc (có nguồn: ai, khi nào, ở đâu) và phần ghi chú do chính người dùng viết. Người dùng sửa hoặc xóa ghi chú được.
- **REQ-07.** [P0 · PO] Người dùng dùng ghi chú để hỏi tiếp: đưa ghi chú đã chọn vào cuộc trò chuyện với AI, hoặc đính kèm vào câu hỏi cộng đồng, câu hỏi tìm hiểu dịch vụ hoặc yêu cầu đặt lịch với chuyên gia. Người dùng chọn phần nào được gửi đi (theo REQ-45).
- **REQ-23.** [P0 · PO] Quy tắc khi nguồn của ghi chú thay đổi:

| Tình huống | Phần trích dẫn | Ghi chú tự viết |
|---|---|---|
| Nội dung gốc còn hiệu lực | Hiển thị | Giữ nguyên |
| Nội dung gốc được chỉnh sửa | Báo nguồn đã cập nhật | Giữ nguyên |
| Tác giả xóa nội dung gốc | Ngừng hiển thị | Giữ nguyên nếu hợp lệ |
| Quản trị viên gỡ nội dung vi phạm | Ngừng hiển thị | Giữ nguyên nếu hợp lệ |
| Tác giả thu hồi quyền chia sẻ | Ngừng sử dụng phần bị thu hồi | Giữ nguyên nếu hợp lệ |
| Người dùng xóa ghi chú | Xóa | Xóa |

  Khi nguồn bị thu hồi hoặc xóa, phần trích dẫn tương ứng cũng ngừng được dùng cho AI, chuyển tiếp và tổng hợp. "Hợp lệ" nghĩa là ghi chú tự viết không còn chứa nguyên văn phần trích bị thu hồi và không vi phạm quy định nội dung *(GĐ: định nghĩa này cần PO xác nhận)*. Chính sách lưu giữ và dùng lại kết quả tư vấn riêng đã bàn giao: câu hỏi mở 2.

### Trao đổi với AI
- **REQ-08.** [P0 · PO] Người dùng trò chuyện miễn phí với AI. Hệ thống hiển thị số lượt còn lại, báo rõ khi hết lượt hoặc hết ngân sách. Quy tắc trừ lượt ở CON-05.
- **REQ-39.** [P0 · PO] AI hiểu câu hỏi tiếng Việt tự nhiên, kể cả viết tắt và tiếng lóng; nhận ra mục đích và ngữ cảnh; truy xuất tri thức liên quan; trả lời tự nhiên theo tình huống, không chỉ trả mẫu câu theo từ khóa; giữ ngữ cảnh trong một phiên; hỏi gợi mở khi thiếu thông tin; cá nhân hóa theo dữ liệu được phép; phân biệt rõ nguồn kiến thức, nội dung chuyên gia và phần diễn giải do AI tạo. Ví dụ "Nyc còn yêu tôi không?" được hiểu là câu hỏi tình cảm và cuộc trò chuyện tiếp tục được ở các lượt sau.
- **REQ-24.** [P0 · PO] AI hỗ trợ trong phạm vi Chiêm tinh học, Thần số học, kiến thức đã duyệt và việc lắng nghe, gợi mở để người dùng tự quan sát; AI không chẩn đoán tâm lý, không khẳng định chắc chắn suy nghĩ của người khác, không kết luận vượt quá căn cứ có sẵn. Câu hỏi y tế, pháp lý, đầu tư được từ chối nhẹ nhàng và gợi ý tìm chuyên gia phù hợp. Trong Tâm sự AI cũng giữ các giới hạn này.
- **REQ-19.** [P0 · PO] Mọi câu trả lời của AI và kết quả luận giải có dòng nhắc đây chỉ là tham khảo, không thay thế tư vấn y tế hay tâm lý.
- **REQ-20.** [P0 · PO/ĐX] Khi người dùng viết điều đáng lo (ví dụ ý định tự làm hại bản thân) vào nội dung họ gửi cho AI, câu hỏi cộng đồng hoặc yêu cầu đặt lịch, hệ thống hiện thông tin hỗ trợ khẩn cấp thay vì chỉ luận giải. *(ĐX, cần PO xác nhận: việc kiểm tra chỉ áp dụng cho nội dung người dùng gửi đi ở lần đó, không quét Tâm sự đã lưu khi người dùng chưa cấp quyền; không gian Tâm sự luôn có sẵn đường dẫn thông tin hỗ trợ.)*
- **REQ-37.** [P0 · PO] Người dùng quản lý các phiên trao đổi: tạo phiên, xem lại lịch sử, tiếp tục, lưu nội dung quan trọng, quản lý quyền dùng dữ liệu. Hệ thống phân biệt rõ phiên AI, phiên tư vấn chuyên gia, ghi chú cá nhân, bản tổng kết và nguồn dữ liệu đã dùng.
- **REQ-38.** [P1 · PO] Khi AI giải thích thêm kết quả của chuyên gia, nội dung gốc của chuyên gia được giữ nguyên và phần AI bổ sung được tách riêng, ghi rõ.
- **REQ-46.** [P0 · SR] Người dùng đánh dấu "hữu ích" hoặc "chưa hữu ích" cho câu trả lời AI, bài kiến thức, phản hồi cộng đồng và buổi tư vấn. Dữ liệu này phục vụ đo lường (Phụ lục A) và cải thiện kho tri thức.

### Chuyên gia và đặt lịch
- **REQ-12.** [P0 · PO] Chủ dự án mời chuyên gia qua email; chuyên gia tạo tài khoản, điền hồ sơ (bộ môn, kinh nghiệm, thế mạnh, phong cách luận giải) và gói dịch vụ (REQ-42); hồ sơ chỉ hiện cho người dùng sau khi quản trị viên bật; quản trị viên tạm ngưng chuyên gia được. Khi chuyên gia bị tạm ngưng, người dùng có lịch đã xác nhận được báo.
- **REQ-42.** [P0 · PO] Chuyên gia tự đặt giá và cấu hình gói dịch vụ cơ bản gồm: tên gói, lĩnh vực, phạm vi tư vấn, giá, thời lượng, hình thức tư vấn, kết quả bàn giao, thời hạn trả kết quả. Các nhóm gói tham khảo: khám phá bản thân, phân tích một chủ đề, tổng quan chuyên sâu, phân tích quan hệ hai người. Gói quan hệ nhiều người để giai đoạn sau.
- **REQ-11.** [P0 · PO] Người dùng tìm và xem chuyên gia theo bộ môn, tên và giá, đọc hồ sơ và gói dịch vụ. Danh sách hoạt động đầy đủ kể cả khi chưa có đánh giá (REQ-15).
- **REQ-49.** [P1 · PO] Người dùng lọc chuyên gia nâng cao theo kinh nghiệm, thế mạnh, phong cách luận giải và đánh giá (đánh giá chỉ khi có REQ-15). *(Tách ra từ REQ-11.)*
- **REQ-43.** [P1 · PO] Trước khi đặt lịch, người dùng gửi câu hỏi tìm hiểu dịch vụ cho chuyên gia bằng hình thức đơn giản (không trò chuyện thời gian thực); chuyên gia trả lời; có thể đính kèm ghi chú đã chọn.
- **REQ-13.** [P0 · PO] Chuyên gia đăng khung giờ rảnh; người dùng chọn gói và khung giờ rồi gửi yêu cầu đặt lịch; chuyên gia xác nhận hoặc từ chối. Lịch hẹn có các trạng thái: Chờ xác nhận, Đã xác nhận, Đã từ chối, Đã hủy, Đã diễn ra, và Không diễn ra do vắng mặt (REQ-44). Hủy hoặc đổi lịch bằng cách hủy rồi đặt lại, bên kia được báo. Thanh toán diễn ra ngoài nền tảng; nền tảng chỉ ghi nhận lịch hẹn và kết quả, không ghi nhận giao dịch.
- **REQ-44.** [P1 · SR] Khi một trong hai bên không tham gia buổi đã xác nhận, bên còn lại báo vắng mặt và hệ thống ghi nhận trạng thái tương ứng; có thể đặt lại. *(GĐ: thời gian chờ và hậu quả cụ thể — câu hỏi mở 4.)*
- **REQ-25.** [P0 · PO] Với buổi đã xác nhận, chuyên gia nhập đường dẫn phòng họp trực tuyến tự tạo bên ngoài nền tảng; người dùng thấy đường dẫn này.
- **REQ-26.** [P0 · PO/ĐX] Chuyên gia chỉ xem được phần dữ liệu hồ sơ người dùng chọn chia sẻ cho buổi đó (REQ-45); người dùng thu hồi bất cứ lúc nào. *(ĐX: thu hồi giữa buổi hoặc trước khi bàn giao thì chuyên gia ngừng truy cập phần bị thu hồi, bản tổng kết chuyên gia viết cho người dùng vẫn được bàn giao nhưng không đính kèm phần dữ liệu bị thu hồi.)*
- **REQ-14.** [P0 · PO] Trạng thái bàn giao kết quả tách riêng khỏi trạng thái lịch hẹn: Chưa bàn giao, Đã bàn giao, Quá hạn (so với thời hạn của gói). Sau buổi đã diễn ra, chuyên gia nhập tổng kết; người dùng thấy trong hồ sơ, lưu thành ghi chú, hỏi tiếp; tổng kết ghi rõ phiên bản lá số đã dùng (REQ-41). Nếu chuyên gia chưa bàn giao, người dùng tự thêm ghi chú về buổi đó.
- **REQ-15.** [P1 · PO] Người dùng đánh giá chuyên gia sau buổi đã diễn ra; đánh giá hiển thị trên trang chuyên gia.
- **REQ-27.** [P0 · SR] Hệ thống gửi email khi: chuyên gia có yêu cầu đặt lịch, câu hỏi tìm hiểu dịch vụ (REQ-43) hoặc câu hỏi cộng đồng gửi tới; người dùng có lịch được xác nhận, từ chối, hủy hoặc đổi; có câu trả lời hoặc phản hồi hỏi lại (REQ-36); kết quả được bàn giao; chuyên gia được mời; nội dung của mình bị ẩn hoặc xóa; bàn giao quá hạn. Nhắc lịch tự động thuộc "Chưa làm".

### Kho tri thức và quản trị
- **REQ-16.** [P0 · PO] Quản trị viên nhập và quản lý nguồn tài liệu cho kho tri thức. Mỗi mục có: bộ môn, chủ đề, trường phái (khi phù hợp), nguồn gốc, quyền sử dụng, trạng thái kiểm duyệt (bản nháp, đã duyệt, đã ngừng dùng) và loại nội dung (chính thức, quan điểm chuyên gia, phản hồi cộng đồng, nội dung AI). Chỉ mục đủ điều kiện mới được AI dùng làm căn cứ chuyên môn; mục có thể cập nhật, ngừng dùng hoặc thu hồi. Không đưa nội dung hội thoại riêng tư, Tâm sự hoặc dữ liệu cá nhân vào kho chung; số lượt thích không đồng nghĩa với kiến thức chính xác.
- **REQ-28.** [P1 · PO] Chuyên gia đóng góp kiến thức để quản trị viên duyệt; quản trị viên có thể nhờ chuyên gia rà soát kiến thức chuyên môn và ghi nhận bài đã được rà soát.
- **REQ-47.** [P2 · PO] Hệ thống ghi nhận nhóm câu hỏi thường gặp, khoảng trống kiến thức, và các trường hợp AI chưa trả lời được hoặc bị đánh giá không hữu ích, ở dạng chủ đề tổng hợp, không kèm nội dung riêng tư khi chưa được phép.
- **REQ-48.** [P1 · PO] Quản trị viên đề cử nội dung cộng đồng phù hợp để biên tập và kiểm duyệt thủ công. Nội dung chỉ được đề cử khi tác giả đã cấp quyền đóng góp (REQ-45).
- **REQ-29.** [P0 · PO] Quản trị viên cấu hình số lượt AI miễn phí mỗi ngày, cấp thêm lượt thủ công cho từng người, xem mức dùng lượt AI và chi phí AI thực tế (hai thứ riêng biệt), và được cảnh báo ngân sách theo CON-14. Cấp thêm lượt không vượt qua trần ngân sách.
- **REQ-30.** [P0 · PO] Hệ thống ghi nhận các sự kiện cần thiết và cho quản trị viên xem số liệu tổng hợp theo Phụ lục A, không thu thập hay hiển thị nội dung riêng tư để đo lường khi chưa được phép. Nếu công cụ quản trị nâng cao bị cắt, vẫn phải xuất được các số liệu của Phụ lục A.

## Điều kiện chung
- **CON-01.** [P0 · PO] Dùng tốt trên trình duyệt điện thoại và máy tính, không cần cài ứng dụng.
- **CON-02.** [P0 · PO] Toàn bộ giao diện và nội dung bằng tiếng Việt.
- **CON-03.** [P0 · PO] Ngày giờ sinh, họ tên khai sinh, lá số, ghi chú, lịch sử AI và "Tâm sự" mặc định riêng tư: chỉ chủ tài khoản thấy cho tới khi họ tự cấp quyền theo REQ-45.
- **CON-04.** [P0 · PO] Xóa dữ liệu: ngừng hiển thị và ngừng sử dụng ngay khi xác nhận; hoàn tất xử lý tối đa 30 ngày theo chính sách được duyệt và nghĩa vụ áp dụng. Phạm vi gồm dữ liệu gốc, dữ liệu liên quan, bộ nhớ AI, chỉ mục tìm kiếm, dữ liệu trung gian, bản sao lưu và các phiên bản dữ liệu (REQ-41). Ngoại lệ có thể giữ: nhật ký bảo mật thực sự cần thiết; số liệu thống kê đã ẩn danh thật sự; dữ liệu vận hành lịch hẹn đã loại bỏ thông tin nhận diện và nội dung riêng tư; dữ liệu có nghĩa vụ lưu theo quy định. Chỉ ẩn tên không được coi là đã ẩn danh. Cách xử lý dữ liệu đã chia sẻ với chuyên gia, dữ liệu được tham chiếu trong ghi chú của người khác và dữ liệu đã gửi nhà cung cấp AI: câu hỏi mở 2.
- **CON-05.** [P0 · PO] Hạn mức người dùng: mặc định 10 lượt AI miễn phí mỗi người mỗi ngày, quản trị viên thay đổi được và cấp thêm thủ công. Không trừ lượt khi: tra cứu nội dung có sẵn không gọi AI; lỗi kỹ thuật; hệ thống tự gọi lại sau lỗi.
- **CON-14.** [P0 · PO] Ngân sách AI của nền tảng: trần dự kiến tối đa 50 USD mỗi tháng cho giai đoạn thử nghiệm; đây là mức trần dự kiến, chưa phải phê duyệt phát sinh chi phí thực tế; ưu tiên phương án thấp hơn nếu đạt chất lượng. Cảnh báo ở 50%, 75%, 90%. Chạm trần thì ngừng các tác vụ AI phát sinh chi phí. Đánh giá lại sau 4 tuần có dữ liệu thực tế. Không tích hợp dịch vụ trả phí khi chưa được duyệt.
- **CON-15.** [P0 · PO] Khi hết lượt hoặc hết ngân sách AI, người dùng vẫn tra cứu được kiến thức có sẵn, xem lại lịch sử trao đổi, xem hồ sơ, lá số, kết quả tư vấn, dùng các tính năng không tốn chi phí AI, và thấy thông tin hỗ trợ an toàn khi cần.
- **CON-16.** [P0 · PO] Hệ thống dùng được một mô hình AI chính ở MVP nhưng có thể đổi nhà cung cấp mà không phải làm lại sản phẩm. Chưa chốt nhà cung cấp; nghiên cứu ở bước thiết kế (design-tasks.md).
- **CON-06.** [P0 · PO] Chi phí xây dựng và vận hành thấp nhất có thể; có dự toán được chủ dự án đồng ý trước khi đầu tư.
- **CON-07.** [P0 · PO] Mốc 4–6 tuần là mục tiêu có điều kiện, tiếp tục đánh giá khả thi. Nếu phải giảm phạm vi, bảo toàn 10 giá trị cốt lõi của MVP (kiến thức có nguồn; hồ sơ và kết quả theo bộ môn; đăng câu hỏi và nhận phản hồi; lưu phản hồi thành ghi chú; dùng ghi chú để hỏi tiếp; AI trả lời theo ngữ cảnh; kết nối và đặt lịch chuyên gia; lưu và dùng lại kết quả tư vấn; quyền riêng tư và an toàn; đo lường MVP). Ưu tiên cân nhắc cắt theo hành trình và giả thuyết cần kiểm chứng, không theo độ dễ cắt: đánh giá chuyên gia (REQ-15); tìm kiếm và bộ lọc nâng cao (REQ-49); những quy trình có thể làm thủ công thay vì tự động (ví dụ quản trị viên bật hồ sơ chuyên gia, gửi thông báo thủ công); tổng hợp đa lĩnh vực nâng cao (phần vượt REQ-31 cơ bản); cá nhân hóa nâng cao; công cụ quản trị nâng cao. Không cắt REQ-06, REQ-07 và các dòng P0 về quyền riêng tư.
- **CON-08.** [P1 · PO] Giao diện thân thiện, hiện đại, gần gũi, đáng tin cậy; kiểm tra: 3 người chưa biết sản phẩm thử và đọc bài, đặt câu hỏi, chat AI được mà không cần hướng dẫn.
- **CON-09.** [P0 · PO] Kiến thức làm căn cứ chuyên môn cho AI và hiển thị như kiến thức chính thức chỉ lấy từ kho tri thức đã duyệt và truy được nguồn. Nội dung do người dùng tạo (cộng đồng) luôn được gắn nhãn là ý kiến cộng đồng, không phải kiến thức đã duyệt.
- **CON-10.** [P1 · ĐX] Các trang chính mở xong trong **[N] giây** trên mạng di động thông thường *(chưa chốt; đề xuất 3 giây)*.
- **CON-11.** [P0 · SR] Quản trị viên không đọc được "Tâm sự", ghi chú và lịch sử AI của người dùng; chỉ xem nội dung công khai và nội dung bị báo cáo.
- **CON-12.** [P0 · PO] Mỗi lần gọi AI chỉ gửi dữ liệu cần thiết, liên quan và được người dùng cho phép; không gửi toàn bộ lịch sử trò chuyện hoặc hồ sơ. Dữ liệu cá nhân gửi cho nhà cung cấp AI không dùng để huấn luyện mô hình *(kiểm tra điều khoản nhà cung cấp ở bước thiết kế)*.
- **CON-13.** [P0 · PO] Chỉ người từ 18 tuổi trở lên được đăng ký trong MVP *(GĐ: xác nhận bằng tự khai)*. Trường hợp dưới 18 tuổi xét ở giai đoạn sau.
- **CON-17.** [P0 · PO] Đo lường MVP không dùng nội dung riêng tư; chỉ ghi nhận sự kiện (có hay không, khi nào, loại) khi chưa được phép dùng nội dung. Tiêu chí thành công của sản phẩm (Phụ lục A) khác với tiêu chí nghiệm thu từng chức năng (làm ở bước tính năng).

## Chưa làm (phiên bản này)
- Tarot, Bát Tự, Tử Vi. [P3]
- Ứng dụng iOS và Android. [P3]
- Thanh toán, đối soát, chia doanh thu trên nền tảng. [P3]
- Tự huấn luyện mô hình AI. [P3]
- Hệ thống cấp bậc, phần thưởng và nhiệm vụ đổi lượt AI (quản trị viên cấp lượt thủ công thay thế). [P3]
- Thị trường quốc tế. [P3]
- Cộng đồng ngoài đăng lá số, hỏi và trả lời. [P3]
- Tải lá số bên ngoài lên. [P2]
- Cộng đồng tự đóng góp trực tiếp vào kho tri thức, và hệ thống tự động thu thập tri thức cộng đồng (chỉ có đề cử thủ công REQ-48). [P2]
- Nhắc lịch tự động, đổi lịch tự động, trò chuyện thời gian thực giữa người dùng và chuyên gia. [P2]
- Gói dịch vụ phân tích quan hệ nhiều người. [P3]
- Người dùng dưới 18 tuổi. [P3]
- Phân tích đa lĩnh vực nâng cao, tự động tổng hợp toàn bộ lịch sử. [P2]

## Câu hỏi mở (chờ PO)
1. **Xác nhận giả định chỉ số (Phụ lục A):** giai đoạn đo là 4 tuần từ ngày mở cho người dùng đầu tiên; "chuyên gia hoạt động", "hoàn thành hồ sơ một bộ môn", cửa sổ 7 ngày cho Activation, và ngưỡng tin cậy khi ít phản hồi được đánh giá.
2. **Chính sách dữ liệu đã bàn giao:** kết quả tư vấn riêng đã bàn giao có được chuyên gia giữ lại không (và bao lâu), dữ liệu đã chia sẻ cho chuyên gia khi người dùng xóa hoặc thu hồi xử lý thế nào, dữ liệu đã gửi nhà cung cấp AI cần cam kết gì. Đề xuất: chuyên gia giữ tổng kết tối đa theo điều khoản dịch vụ và ẩn thông tin nhận diện; nhà cung cấp AI phải cam kết không lưu để huấn luyện.
3. **Cơ chế an toàn khi chưa cấp quyền đọc Tâm sự (REQ-20):** xác nhận đề xuất kiểm tra tại thời điểm gửi và luôn có đường dẫn hỗ trợ.
4. **Vắng mặt (REQ-44):** đề xuất chờ 15 phút kể từ giờ hẹn rồi cho phép bên còn lại báo vắng; hậu quả chỉ là ghi nhận trạng thái, không phạt vì thanh toán diễn ra ngoài nền tảng.
5. **Điều khoản quyền sử dụng nội dung:** khi đăng bài hoặc trả lời, người dùng và chuyên gia cấp những quyền nào cho nền tảng (hiển thị, lưu ghi chú của người khác, đề cử vào kho tri thức). Đề xuất: mặc định chỉ hiển thị; mọi quyền khác phải đồng ý riêng.

## Phụ lục A. Chỉ số thành công của MVP
Mục tiêu do PO đặt, có thể điều chỉnh theo dữ liệu. "Người dùng duy nhất" đếm mỗi người một lần; "lượt" đếm số lần hành động. Giờ tính theo múi giờ Việt Nam. Nhóm thử nghiệm: người dùng thật, loại tài khoản của chủ dự án và đội kiểm thử. Giai đoạn đo mặc định: 4 tuần *(GĐ)*.

| Nhóm | Chỉ số | Mục tiêu | Định nghĩa và công thức | Mẫu số | Sự kiện/nguồn |
|---|---|---|---|---|---|
| User Acquisition | Người dùng đăng ký | 100 | Số người dùng duy nhất đã xác nhận email và đủ 18 tuổi | — | Đăng ký, xác nhận email |
| Expert Supply | Chuyên gia tham gia | 5–10 | Số chuyên gia đã tạo tài khoản và được bật hiển thị | — | Lời mời, bật hồ sơ |
| Expert Activity | Chuyên gia hoạt động | ≥ 5 | Số chuyên gia có ít nhất một hành động thật mỗi tuần: trả lời, xác nhận hoặc từ chối lịch, bàn giao kết quả *(GĐ)* | — | Sự kiện hành động của chuyên gia |
| Activation | Hoàn thành hồ sơ một bộ môn | ≥ 60% | Người dùng duy nhất có ít nhất một lá số hoàn tất trong 7 ngày kể từ đăng ký *(GĐ)* | Người dùng đã đăng ký đủ 7 ngày | Tạo lá số |
| AI Adoption | Dùng AI | ≥ 50% | Người dùng duy nhất đã gửi ít nhất một câu hỏi AI thành công | Người dùng đăng ký | Lượt AI thành công |
| AI Quality | Phản hồi hữu ích | ≥ 70% | Số phản hồi AI được đánh giá "hữu ích" / số phản hồi AI được đánh giá. Nếu dưới 20% phản hồi được đánh giá, ghi chú kết quả chưa đủ tin cậy *(GĐ)* | Phản hồi AI đã được đánh giá | Đánh giá hữu ích (REQ-46) |
| Community | Câu hỏi có phản hồi hữu ích trong 48 giờ | ≥ 75% | Số câu hỏi công khai có ít nhất một phản hồi được người hỏi đánh dấu hữu ích trong 48 giờ kể từ khi đăng | Câu hỏi công khai đã đăng (trừ bị gỡ) | Đăng câu hỏi, phản hồi, đánh giá |
| Notes | Có lưu ghi chú | ≥ 30% | Người dùng duy nhất có ít nhất một ghi chú | Người dùng đăng ký | Lưu ghi chú |
| Cross-feature | Dùng lại ghi chú để hỏi tiếp | ≥ 20% | Người dùng duy nhất đã dùng ghi chú để hỏi tiếp AI hoặc chuyên gia (REQ-07) | Người dùng đã lưu ghi chú | Hỏi tiếp từ ghi chú |
| Retention | D7 Retention | ≥ 20% | Người dùng duy nhất có hành động (đọc, hỏi, chat) vào đúng ngày thứ 7 sau đăng ký | Người dùng đã đăng ký đủ 7 ngày | Đăng nhập và hành động |
| Booking | Yêu cầu đặt lịch hợp lệ | ≥ 10 | Số yêu cầu đặt lịch từ người dùng thật, chọn khung giờ còn trống (đếm yêu cầu, không đếm người) | — | Gửi yêu cầu đặt lịch |
| Consultation | Phiên tư vấn đã diễn ra | ≥ 5 | Số lịch hẹn chuyển sang "Đã diễn ra" (đếm buổi, không tính buổi thử của đội nội bộ) | — | Trạng thái lịch hẹn |
| Service Quality | Tổng kết đúng hạn | ≥ 90% | Buổi đã diễn ra có kết quả bàn giao trước thời hạn của gói | Buổi đã diễn ra mà thời hạn đã đến | Trạng thái bàn giao |
| Privacy | Sự cố lộ dữ liệu cá nhân | 0 | Số sự cố được xác nhận | — | Nhật ký sự cố |

**North Star Metric (đề xuất của trợ lý, chờ PO):** số người dùng duy nhất mỗi tuần đã đánh dấu "hữu ích" ít nhất một lần cho nội dung kiến thức, AI, cộng đồng hoặc chuyên gia (REQ-46). Mẫu số tham chiếu: người dùng hoạt động trong tuần.

**Phân biệt:** lượt đặt lịch (yêu cầu), phiên đã diễn ra (đã được chuyên gia đánh dấu) và giao dịch thực tế. Giao dịch diễn ra ngoài nền tảng nên nền tảng không đo được; nếu cần, chỉ ghi nhận theo khai báo của chuyên gia ở giai đoạn sau.

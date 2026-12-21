# Truy vết Brief → Yêu cầu bản 3.1 (đã duyệt)

Hai cột tách bạch: **Đã mô tả** (tài liệu Yêu cầu có nói đủ hành vi) và **MVP thực sự có** (còn lại gì nếu chỉ làm P0, theo mục "Phạm vi phát hành" trong `requirements.md`). Không đánh dấu đóng khi còn quyết định ảnh hưởng hành vi. Không dùng blog (chưa được yêu cầu) làm căn cứ chấm thiếu khả năng xây thương hiệu cho chuyên gia.

## 1. Từ Brief sang Yêu cầu
| # | Nội dung Brief | REQ/CON | Đã mô tả | MVP thực sự có | Quyết định còn mở ảnh hưởng hành vi |
|---|---|---|---|---|---|
| 1 | Đọc kiến thức có biên tập, có nguồn | REQ-01, 35, 16, CON-09; REQ-34 | Đủ | Có (REQ-34 nút thảo luận có điều kiện) | Không |
| 2 | Đăng lá số, hỏi, nhận phản hồi cộng đồng và chuyên gia | REQ-03, 04, 05, 17; REQ-36 | Đủ | Có (hỏi lại REQ-36 có điều kiện) | Không |
| 3 | Lưu phản hồi thành ghi chú, hỏi tiếp AI hoặc chuyên gia | REQ-06, 07, 23, 37, 45, 51 | Đủ về hành vi | Có | Không (REQ-23, REQ-51 đã được PO xác nhận) |
| 4 | Chat AI miễn phí, giới hạn lượt, cá nhân hóa theo dữ liệu được phép | REQ-08, 09, 24, 39, 40, 29; CON-05, 14, 15, 16 | Đủ | Có | Chưa chọn nhà cung cấp; ngân sách 50 USD chưa được duyệt chi thực tế |
| 5 | Tìm chuyên gia theo kinh nghiệm, thế mạnh, phong cách, đánh giá, giá | REQ-11, 12, 42; REQ-15, 49 | Đủ | Có phần cơ bản (tên, bộ môn, giá, gói). Lọc nâng cao và đánh giá là có điều kiện | Không |
| 6 | Đặt lịch tư vấn trực tuyến, lưu kết quả vào hồ sơ | REQ-13, 14, 25, 26, 27, 50; REQ-43, 44 | Đủ mô tả | Có (vắng mặt tối thiểu, thủ công; hỏi trước đặt lịch có điều kiện) | Không (vắng mặt, lưu tổng kết, hạn phản đối, hạn giao, chuyên gia bị ngưng đã được PO xác nhận) |
| 7 | Hồ sơ: Tổng quan, Tâm sự, từng lĩnh vực | REQ-10, 33, 41, 45, 31, 32 | Đủ | Có đủ ba phần ở bản cơ bản (pilot đã chọn); so sánh tự động chưa kiểm chứng | Không |
| 8 | Kho tri thức: tài liệu, chuyên gia, đóng góp đủ điều kiện của cộng đồng; sàng lọc, kiểm duyệt, nguồn | REQ-16; REQ-28, 47, 48 | Đủ cho MVP | Có phần tài liệu (REQ-16, thủ công). Ghi nhận khoảng trống (REQ-47) có mặt, thủ công; chuyên gia đóng góp và đề cử cộng đồng là có điều kiện; thu thập tự động hoãn | Không (REQ-51 đã được PO xác nhận) |
| 9 | Cách kiếm tiền: miễn phí, chuyên gia tự định giá | REQ-42, CON-05, 06 | Đủ | Có | Không |
| 10 | Cách kiếm tiền: chia doanh thu, nhiệm vụ đổi lượt AI | "Chưa làm"; REQ-29 | Hoãn có chủ ý | Hoãn; quản trị viên cấp lượt thủ công | Không |
| 11 | Chuyên gia chia sẻ kiến thức, cung cấp dịch vụ, xây thương hiệu | REQ-12, 42, 05; REQ-28 | Đủ cho MVP (hồ sơ, gói, câu trả lời có nhãn, bài đóng góp) | Có; bài đóng góp là có điều kiện | Không |
| 12 | MVP: hành trình tối thiểu, bộ môn đầu, 5–10 chuyên gia | REQ-03, 12, Phụ lục A | Đủ | Có | Không |
| 13 | Kiểm chứng MVP | REQ-30, 46, CON-17, Phụ lục A | Đủ mô tả | Có (REQ-30 tối thiểu là xuất số liệu) | Không (PO đã chấp nhận quy tắc đo; North Star dùng thử) |
| 14 | Giới hạn: web responsive, chi phí thấp, 4–6 tuần, riêng tư, chất lượng kiến thức, kiểm soát chi phí AI | CON-01, 03, 04, 05, 06, 07, 09, 11, 12, 14 | Đủ | Có | Dự toán chi phí và khả thi 4–6 tuần xem `feasibility.md`, `ai-cost-research.md` |
| 15 | Giao diện thân thiện, hiện đại, đáng tin cậy | CON-08 | Một phần (phần cảm nhận khó kiểm) | Có điều kiện | Không |
| 16 | Chưa làm ở lần đầu | "Chưa làm" | Đủ | Đúng | Không |
| 17 | Câu hỏi mở của Brief (tiến độ, dữ liệu nhạy cảm, cách nói kết quả, chi phí AI, kiểm duyệt) | CON-07, 04; REQ-09, 18, 19, 20, 24; CON-05, 14; REQ-16, 17 | Đã xử lý | Có | Danh mục ngoại lệ lưu giữ khi xóa lập ở Design và trình PO trước khi dùng dữ liệu thật |

## 2. Bảng phát hành pilot (đã chọn: P0 cộng hành vi tối thiểu)
Nhãn ưu tiên tách khỏi cam kết pilot. Bốn hành vi tối thiểu thực sự có mặt:
| Hành vi | Nhãn | Cam kết pilot | Nội dung có mặt |
|---|---|---|---|
| REQ-31 Tổng quan cơ bản | P1 | **Có mặt** | Chọn hai kết quả, đặt cạnh nhau theo nhãn lĩnh vực, xem nguồn, ghi điều muốn hỏi tiếp; không tự kết luận điểm chung (phần so sánh tự động chưa kiểm chứng) |
| REQ-32 Tâm sự cơ bản | P1 | **Có mặt** | Lưu và mở lại nhật ký riêng; chủ động chọn từng đoạn để hỏi trong phiên AI đang có |
| REQ-34 Khám phá sang Cộng đồng | P1 | **Có mặt** | Nút dẫn sang đúng chủ đề khi đã liên kết (nối thủ công); sau đăng nhập quay về đúng chủ đề; không bình luận tại Khám phá |
| REQ-47 Khoảng trống tri thức | P1 | **Có mặt (thủ công)** | Danh sách đơn giản trong khu quản trị hiện có (chủ đề, bộ môn, loại, số lần gặp, trạng thái); chỉ dữ liệu tổng hợp; chạy cả khi tắt P1 khác; 0,5 ngày thiết lập trong nhóm 2 của P0 |
| REQ-10 hồ sơ | P0 | Có mặt | Ba tab: Lĩnh vực, Tổng quan cơ bản, Tâm sự cơ bản |
| REQ-07 hỏi trước dịch vụ | P0 | Điều kiện | Đích chỉ hiện khi REQ-43 bật |
| REQ-38 | P0 phần tối thiểu | Có mặt | Áp dụng dù phần giải thích mở rộng tắt |
| REQ-15, 28, 36, 43, 44, 48, 49 | P1 | Có điều kiện | Không có trong pilot nếu thiếu thời gian |

Công sức khóa theo phương án B: P0 = 105,5 ngày công (131,875 sau dự phòng); pilot đã chọn = 111 (138,75); đầy đủ = 124 (155). Xem `feasibility.md`.

## 2b. Thử bỏ P1 và P2 ngoài bốn hành vi trên
**Vẫn chạy khi tắt các P1 còn lại:** đăng ký, đăng nhập; đọc bài và hỏi AI về bài; lập lá số hai bộ môn có phiên bản; ba tab hồ sơ ở bản cơ bản; đăng câu hỏi, trả lời, báo cáo và kiểm duyệt; lưu ghi chú và hỏi tiếp từ ghi chú; chat AI với hạn mức, ngân sách, an toàn; chuyên gia được mời, có hồ sơ, gói, lịch; tìm chuyên gia cơ bản; đặt lịch, xác nhận, bàn giao; email P0; xóa dữ liệu; đo lường tối thiểu; ghi nhận khoảng trống tri thức thủ công (REQ-47).

**Mất, và ảnh hưởng:**
| Mất | Ảnh hưởng đến hành trình | Xử lý trong tài liệu |
|---|---|---|
| REQ-36 hỏi lại người phản hồi | Hỏi lại phải đăng câu hỏi mới | Hỏi bằng ghi chú vẫn có (REQ-07) |
| REQ-43 hỏi trước đặt lịch | Rủi ro đặt nhầm gói | Mô tả gói đầy đủ ở REQ-42 |
| REQ-44 vắng mặt đầy đủ | Vắng mặt xử lý thủ công | REQ-13 mức tối thiểu |
| REQ-15, 49 đánh giá, lọc nâng cao | Chọn chuyên gia khó hơn | REQ-11 không phụ thuộc đánh giá |
| REQ-28, 48 | Kho chủ yếu do quản trị viên nhập | REQ-16 vẫn đủ làm căn cứ cho AI |
| CON-08 | Không có chỉ tiêu giao diện | Ghi là giả định |
| REQ-31, 32, 34 phần mở rộng | Không có so sánh tự động, nhật ký nâng cao | Chưa được kiểm chứng ở pilot |

## 3. Bảng từng yêu cầu (đã mô tả và MVP thực sự có)
| ID | Ưu tiên · nguồn | Đã mô tả (rút gọn) | MVP thực sự có |
|---|---|---|---|
| CON-01 | P0 · PO | Dùng tốt trên trình duyệt điện thoại và máy tính, không cần cài ứng dụng. | Có mặt |
| CON-02 | P0 · PO | Toàn bộ giao diện và nội dung bằng tiếng Việt. | Có mặt |
| CON-03 | P0 · PO | Ngày giờ sinh, họ tên khai sinh, lá số, ghi chú, lịch sử AI và "Tâm sự" mặc định riêng tư: | Có mặt |
| CON-04 | P0 · PO | Xóa dữ liệu: | Có mặt |
| CON-05 | P0 · PO | Hạn mức người dùng: | Có mặt |
| CON-06 | P0 · PO | Chi phí xây dựng và vận hành thấp nhất có thể; | Có mặt |
| CON-07 | P0 · PO | Mốc 4–6 tuần là mục tiêu có điều kiện, tiếp tục đánh giá khả thi. | Có mặt |
| CON-08 | P1 · PO | Giao diện thân thiện, hiện đại, gần gũi, đáng tin cậy; | Có điều kiện (bật khi tiến độ cho phép) |
| CON-09 | P0 · PO | Kiến thức làm căn cứ chuyên môn cho AI và hiển thị như kiến thức chính thức chỉ lấy từ kho tri thức đã duyệt và truy được nguồn. | Có mặt |
| CON-10 | P1 · PO | Đo bắt buộc trong pilot; | Đo bắt buộc trong pilot; tối ưu nâng cao có thể hoãn (phép đo ở DT-08) |
| CON-11 | P0 · PO/SR | Quản trị viên xem được: | Có mặt |
| CON-12 | P0 · PO | Mỗi lần gọi AI chỉ gửi dữ liệu cần thiết, liên quan và được người dùng cho phép; | Có mặt |
| CON-13 | P0 · PO | Chỉ người từ 18 tuổi trở lên được đăng ký trong MVP. | Có mặt |
| CON-14 | P0 · PO | Ngân sách AI phân biệt ba thứ: | Có mặt |
| CON-15 | P0 · PO | Khi hết lượt hoặc hết ngân sách AI, người dùng vẫn tra cứu được kiến thức có sẵn, xem lại lịch sử trao đổi, xem hồ sơ, lá số,… | Có mặt |
| CON-16 | P0 · PO | Hệ thống dùng được một mô hình AI chính ở MVP nhưng có thể đổi nhà cung cấp mà không phải làm lại sản phẩm. | Có mặt |
| CON-17 | P0 · PO | Đo lường MVP không dùng nội dung riêng tư; | Có mặt |
| REQ-01 | P0 · PO | Người dùng và khách đọc bài kiến thức đã biên tập về Chiêm tinh học và Thần số học; | Có mặt |
| REQ-02 | P0 · PO/SR | Người dùng tạo tài khoản bằng email, xác nhận email, xác nhận mình đủ 18 tuổi, đồng ý chính sách quyền riêng tư, đăng nhập và… | Có mặt |
| REQ-03 | P0 · PO | Hệ thống tự tính lá số từ thông tin người dùng nhập: | Có mặt |
| REQ-04 | P0 · PO | Người dùng đăng lá số kèm câu hỏi lên cộng đồng; | Có mặt |
| REQ-05 | P0 · PO | Người dùng và chuyên gia trả lời câu hỏi; | Có mặt |
| REQ-06 | P0 · PO | Người dùng lưu một phản hồi hữu ích (cộng đồng, chuyên gia, AI, kết quả tư vấn) thành ghi chú. | Có mặt |
| REQ-07 | P0 · PO | Người dùng dùng ghi chú để hỏi tiếp: | Có mặt |
| REQ-08 | P0 · PO | Người dùng trò chuyện miễn phí với AI. | Có mặt |
| REQ-09 | P0 · PO | Theo REQ-45, AI chỉ dùng ngày giờ sinh, họ tên khai sinh, lá số, ghi chú, lịch sử trao đổi, "Tâm sự" sau khi người dùng cho… | Có mặt |
| REQ-10 | P0 · PO | Hồ sơ gồm ba phần: | Có mặt |
| REQ-11 | P0 · PO | Người dùng tìm và xem chuyên gia theo bộ môn, tên và giá, đọc hồ sơ và gói dịch vụ. | Có mặt |
| REQ-12 | P0 · PO | Chủ dự án mời chuyên gia qua email; | Thủ công (mời, bật hồ sơ, tạm ngưng) |
| REQ-13 | P0 · PO | Chuyên gia đăng khung giờ rảnh; | Có; báo vắng và ghi nhận thủ công |
| REQ-14 | P0 · PO | Trạng thái bàn giao kết quả tách riêng khỏi trạng thái lịch hẹn, gồm sáu trạng thái: | Có mặt |
| REQ-15 | P1 · PO | Người dùng đánh giá chuyên gia sau buổi đã diễn ra; | Có điều kiện (bật khi tiến độ cho phép) |
| REQ-16 | P0 · PO | Quản trị viên nhập và quản lý nguồn tài liệu cho kho tri thức. | Có; nhập tài liệu thủ công |
| REQ-17 | P0 · PO | Người dùng báo cáo nội dung không phù hợp; | Có; kiểm duyệt thủ công |
| REQ-18 | P0 · PO | Người dùng xóa được từng lá số, ghi chú, lịch sử trao đổi AI, "Tâm sự" và toàn bộ tài khoản. | Có mặt |
| REQ-19 | P0 · PO | Mọi câu trả lời của AI và kết quả luận giải có dòng nhắc đây chỉ là tham khảo, không thay thế tư vấn y tế hay tâm lý. | Có mặt |
| REQ-20 | P0 · PO | Khi người dùng viết điều đáng lo (ví dụ ý định tự làm hại bản thân) trong nội dung họ chủ động gửi, hệ thống hiện thông tin hỗ… | Có mặt |
| REQ-21 | P0 · PO | Khi thiếu dữ liệu (ví dụ không nhớ giờ sinh), hệ thống vẫn tính phần không cần dữ liệu đó, nói rõ phần nào không tính được… | Có mặt |
| REQ-22 | P0 · PO | Mỗi kết quả ghi rõ phương pháp tính của bộ môn đó. | Có mặt |
| REQ-23 | P0 · PO | Quy tắc khi nguồn của ghi chú thay đổi: | Có mặt |
| REQ-24 | P0 · PO | AI hỗ trợ trong phạm vi Chiêm tinh học, Thần số học, kiến thức đã duyệt và việc lắng nghe, gợi mở để người dùng tự quan sát; | Có mặt |
| REQ-25 | P0 · PO | Với buổi đã xác nhận, chuyên gia nhập đường dẫn phòng họp trực tuyến tự tạo bên ngoài nền tảng; | Có mặt |
| REQ-26 | P0 · PO | Chuyên gia chỉ xem được phần dữ liệu hồ sơ người dùng chọn chia sẻ cho buổi đó (REQ-45). | Có mặt |
| REQ-27 | P0 · PO/SR | Hệ thống gửi email, chỉ cho sự kiện của chức năng đang bật, mỗi sự kiện một email cho mỗi người nhận (không báo trùng). | Có mặt |
| REQ-28 | P1 · PO | Chuyên gia đóng góp kiến thức để quản trị viên duyệt; | Có điều kiện (bật khi tiến độ cho phép) |
| REQ-29 | P0 · PO | Quản trị viên cấu hình số lượt AI miễn phí mỗi ngày, cấp thêm lượt thủ công cho từng người, xem mức dùng lượt AI và chi phí AI… | Có; cấp lượt thủ công |
| REQ-30 | P0 · PO | Hệ thống ghi nhận các sự kiện cần thiết và cho quản trị viên xem số liệu tổng hợp theo Phụ lục A, không thu thập hay hiển thị… | Có; tối thiểu là xuất số liệu |
| REQ-31 | P1 · PO | Tổng quan cơ bản, có mặt trong pilot đã chọn: | **Có mặt (bản cơ bản)** |
| REQ-32 | P1 · PO | Tâm sự cơ bản, có mặt trong pilot đã chọn: | **Có mặt (bản cơ bản)** |
| REQ-33 | P0 · PO | Mỗi lĩnh vực (MVP: | Có mặt |
| REQ-34 | P1 · PO | Có mặt trong pilot đã chọn. | **Có mặt (nút dẫn, nối thủ công)** |
| REQ-35 | P0 · PO | Người dùng hỏi AI về bài đang đọc; | Có mặt |
| REQ-36 | P1 · PO | Người dùng hỏi lại người phản hồi bằng cách trả lời tiếp trong cùng chủ đề; | Có điều kiện (bật khi tiến độ cho phép) |
| REQ-37 | P0 · PO | Người dùng quản lý các phiên trao đổi: | Có mặt |
| REQ-38 | P0 phần tối thiểu, P1 phần mở rộng · PO | Phần tối thiểu (P0) áp dụng ngay khi REQ-07 hoặc REQ-39 dùng kết quả của chuyên gia: | Có (phần tối thiểu); phần mở rộng có điều kiện |
| REQ-39 | P0 · PO | AI hiểu câu hỏi tiếng Việt tự nhiên, kể cả viết tắt và tiếng lóng; | Có mặt |
| REQ-40 | P0 · PO | Kết quả lá số, bản đồ sao và chỉ số Thần số học do phần tính toán chuyên môn của hệ thống tạo ra, không do AI suy đoán. | Có mặt |
| REQ-41 | P0 · PO | Chỉ khi một phiên trao đổi, ghi chú hoặc kết quả tư vấn thực sự dùng dữ liệu bộ môn thì mới cần phiên bản: | Có mặt |
| REQ-42 | P0 · PO | Chuyên gia tự đặt giá và cấu hình gói dịch vụ cơ bản gồm: | Có mặt |
| REQ-43 | P1 · PO | Trước khi đặt lịch, người dùng gửi câu hỏi tìm hiểu dịch vụ cho chuyên gia bằng hình thức đơn giản (không trò chuyện thời gian… | Có điều kiện (bật khi tiến độ cho phép) |
| REQ-44 | P1 · PO/SR | Quy trình vắng mặt đầy đủ: | Có điều kiện (tự phục vụ đầy đủ); pilot dùng mức tối thiểu ở REQ-13 |
| REQ-45 | P0 · PO | Người dùng cấp quyền riêng cho từng mục đích, độc lập với nhau: | Có mặt |
| REQ-46 | P0 · SR | Người dùng đánh dấu "hữu ích" hoặc "chưa hữu ích" cho câu trả lời AI, bài kiến thức, phản hồi cộng đồng và buổi tư vấn. | Có mặt |
| REQ-47 | P1 · PO | Có mặt trong pilot đã chọn, chạy cả khi tắt các phần P1 khác. | **Có mặt (thủ công)**, chạy cả khi tắt P1 khác |
| REQ-48 | P1 · PO | Quản trị viên đề cử nội dung cộng đồng phù hợp để biên tập và kiểm duyệt thủ công. | Thủ công (đề cử do quản trị viên) |
| REQ-49 | P1 · PO | Người dùng lọc chuyên gia nâng cao theo kinh nghiệm, thế mạnh, phong cách luận giải và đánh giá (đánh giá chỉ khi có REQ-15). | Có điều kiện (bật khi tiến độ cho phép) |
| REQ-50 | P0 · PO | Điều kiện của lịch hẹn: | Có mặt |
| REQ-51 | P0 · PO | Quyền dùng lại phản hồi của người khác: | Có mặt |

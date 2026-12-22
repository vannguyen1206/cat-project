# CAT | Review tổng hợp vòng 6–7 · Hoàn thiện nghiệp vụ, dữ liệu và kiểm thử trước bàn giao Dev

**Bản thay thế hợp nhất · Dự thảo phản hồi để vannguyen1206 gửi Agent · 21/12/2026**

## 0. Kết luận review và phạm vi thực hiện

**Tiếp tục hoàn thiện đặc tả nghiệp vụ ngay; chưa duyệt toàn bộ gói bàn giao Dev.** Bộ đặc tả, dữ liệu và các ca kiểm hiện có chưa đủ độ tin cậy để coi là sẵn sàng triển khai toàn bộ MVP. Mục tiêu vòng này là đặt đúng yêu cầu, chuẩn hóa dữ liệu và đáp án tham chiếu, tìm lỗ hổng qua các ca kiểm nghiệp vụ, rồi trình duyệt từng tính năng ở đúng phiên bản.

Tài liệu này hợp nhất và thay thế chỉ dẫn giao việc của Review 06 và Review 07; nếu chỉ dẫn trong bản cũ hoặc trong `agent-instruction.md` của Bộ 02 khác bản này, dùng bản này cho vòng hiện tại. Giữ nguyên báo cáo cũ và SDD_Review_CAT.md làm lịch sử kiểm soát, không xóa các phát hiện hoặc phê duyệt đã có. Đối chiếu Brief, Requirements và các quyết định đã duyệt trước khi sửa; không dùng review để tự thay đổi baseline. Nếu cần đổi yêu cầu đã duyệt, lập đề xuất CH và trình PO theo SDD.

Khi tôi gửi nguyên văn, dùng các lựa chọn dưới đây làm chỉ dẫn sửa **bản nháp**. Nội dung ghi “đề xuất”, “chờ” hoặc “thử trên bản mẫu” chưa được phê duyệt để phát hành. Không duyệt gộp Q5, không tự ghi PO, tự duyệt đặc tả hoặc chấp nhận rủi ro.

- Giữ F-01 bản 3 đã duyệt nghiệp vụ, chưa Hoàn thành. Những điều kiện tích hợp còn lại phải được truy vết; không sửa nội dung đã duyệt mà không theo quy trình thay đổi.
- F-07 đã đạt mức rà soát đặc tả theo R-05, còn Nhẹ và chưa được PO duyệt; F-02 còn vấn đề Nặng cần xử lý, trong đó có nguy cơ chủ tài khoản không khôi phục được. Trình hai hồ sơ riêng khi đủ căn cứ, không chờ đủ 14 tính năng.
- F-03..F-06, F-08..F-14 tiếp tục đóng các phát hiện Nặng và làm rõ phụ thuộc. Ma trận hiện hành còn 13 dòng cần sửa và một số ca chưa gán chủ; phải kiểm lại trên phiên bản thực tế.
- Giữ P0 cộng hành vi tối thiểu REQ-31/32/34/47, Chiêm tinh và Thần số học, 10 lượt AI/người/ngày, ngân sách dự kiến 35 USD chat + 15 USD dự phòng, cảnh báo 50/75/90%; chưa duyệt chi. Không tự mở lại phần đã hoãn.
- Product/BA/UX và QA nghiệp vụ chịu trách nhiệm đặc tả, luồng, quyền, dữ liệu, điều kiện nghiệm thu và bản mẫu giả. Dev chịu trách nhiệm giải pháp kỹ thuật, kiến trúc, lựa chọn công nghệ, kế hoạch triển khai, code, kiểm thử tự động và vận hành. Giữ nguyên tài liệu kỹ thuật và khung mã hiện có để Dev tham khảo; không coi chúng là giải pháp đã được phê duyệt toàn bộ.

**Tệp đầu vào:** Brief và Requirements/Features hiện hành, R-02/R-03/R-04/R-05, CH-01/CH-02, ma trận phủ, gói bàn giao hiện tại, bộ dữ liệu 01, `CAT_Test_Pack_02.zip`, seed tri thức và ca kiểm cũ. Không giả định mọi nội dung ở các tệp này đã được duyệt.

## 1. Trả lời từng câu của vòng 5

### Q1 · Chọn A cho hết phiên

Che nội dung ngay. Chỉ khôi phục chữ chưa gửi nếu đăng nhập lại đúng tài khoản trong cùng trang còn mở và còn quyền với đích. Không tự gửi. Đóng trang, đăng xuất chủ động hoặc đổi tài khoản thì bỏ chữ và đích riêng. Nếu cùng tài khoản nhưng nguồn bị thu hồi, bỏ phần trích, không cho gửi tới đích cũ. Cho xem lại phần tự viết hợp lệ. Cảnh báo trước nguy cơ mất chữ khi rời trang. Không áp quy tắc này để xóa nhật ký hoặc ghi chú đã lưu.

### Q2 · Tách tham số trải nghiệm khỏi kiểm soát tài khoản

- Dùng cho bản mẫu các giá trị tên hiển thị 2–40 ký tự, xác nhận email 24 giờ, đặt lại mật khẩu 60 phút, gửi lại cách 60 giây, đích quay lại tối đa 24 giờ. Đích hết hạn không làm thất bại việc đăng nhập. Chuyển về nơi an toàn, không lộ đích riêng.
- Giữ 24 giờ không hoạt động hoặc 7 ngày từ đăng nhập, lấy mốc sớm hơn, làm giả định thử. Tách hạn xóa tài khoản chưa xác nhận sau 7 ngày khỏi thời hạn liên kết. Nêu rõ mốc bắt đầu, cảnh báo, xử lý đăng ký lại và dữ liệu còn lưu.
- Chưa chốt mật khẩu tối thiểu 10 ký tự, hạn 5 thư mỗi loại trong 24 giờ hoặc khóa sau 5 lần sai như chính sách thật. Dev và người rà an toàn đánh giá trước khi đề xuất chốt. Mô tả hành vi khi sát hạn, đúng hạn, quá hạn và khi hai giới hạn cùng tác động.

### Q3 · Sửa A, chưa chấp nhận rủi ro khóa chủ tài khoản

Giữ phản hồi trung tính, cho phép chủ tài khoản khôi phục trong lúc đăng nhập bị hạn chế. Không để yêu cầu bị từ chối làm mất hiệu lực liên kết còn hạn. Không coi việc chờ tới 24 giờ khi hết thư là phương án khôi phục đã được chấp thuận.

Tách ba ca có kết quả quan sát được. (1) Còn thư và chủ tự đặt lại được. (2) Hết thư nhưng chủ còn liên kết hợp lệ. (3) Hết thư và không còn liên kết hợp lệ. Với ca 3, trình phương án người dùng có thể thực hiện, thời điểm thử lại và rủi ro còn lại, kể cả khi liên tiếp bị yêu cầu thay. Nếu cần hỗ trợ thủ công, nêu ai xử lý, căn cứ xác nhận chủ tài khoản và công vận hành. Chưa có phương án được chấp thuận thì giữ #35 mở. Không tự bổ sung kênh hỗ trợ hay hứa luôn khôi phục được.

### Q4 · F-02 và nội dung thẻ quyền

- Giữ P1, P3, P5, P6, P10 theo Q1–Q2. P4 giữ phản hồi trung tính, thư báo đã có tài khoản phải có giới hạn rõ. P7 giữ thông báo đổi mật khẩu và cảnh báo nhiều lần sai, tránh thư lặp và tránh tiêu mất hạn mức khôi phục. P2 và P8 theo Q2–Q3.
- P9 phân biệt cập nhật chính sách chung và thay đổi mục đích dùng dữ liệu. Không tự mở rộng quyền cũ. Nếu thiếu sự đồng ý cần thiết, dừng đúng mục đích đó và cho tiếp tục phần độc lập. Nêu cách xử lý khi người dùng đang đăng nhập.
- Dùng bốn phần S-24 cho bản mẫu. Mỗi phần nói rõ dữ liệu nào, ai nhận, để làm gì, trong bao lâu, cách từ chối hoặc thu hồi, hệ quả và giới hạn với bản đã gửi ra ngoài. Cho thấy phần nào gửi tới nhà cung cấp AI. Chưa duyệt lời cam kết pháp lý. Giữ quyền AI theo nhóm và đối chiếu mặc định tắt. Không có thẻ đóng góp kho tri thức trong pilot.
- Cập nhật danh sách màn UX. Bản F-02 liệt kê sáu màn/hộp mới và một biến thể S-27. Đối chiếu trước khi ghi “bảy màn mới”.

### Q5 · Tách từng nội dung theo tác động

| Mục | Hướng sửa |
|---|---|
| 1. Tìm kiếm | Không thêm tìm kiếm Cộng đồng trong pilot. Giữ quy tắc lọc danh sách, số đếm, xem trước và liên kết. |
| 2. Tham số | Dùng 20 chủ đề, 50 phản hồi mỗi trang và giới hạn ký tự đề xuất để thử giao diện. Chưa đặt trần 200 ghi chú vì có thể cắt mất hành trình quay lại. Nếu đề xuất lại, nêu trải nghiệm khi đầy. Không tự xóa ghi chú. Mốc 2 giây, 30 giây chờ AI và 6 lượt ngữ cảnh là giả định cần đánh giá. Không biến thành quyền tiếp tục xem dữ liệu. Lượt ngày đặt lại lúc 00 giờ Việt Nam. |
| 3. Sửa bài công khai | Chọn A khi người dùng xác nhận lưu bản sửa để thay thế. Mở ô sửa hoặc hủy khi chưa lưu không làm mất bài. Nêu rõ ai còn thấy bản nào. Bản sửa phải được xem trước và xác nhận lại trước khi công khai Internet. Thu hẹp và gỡ có hiệu lực ngay. Không mở rộng phản hồi theo bài. |
| 4. Nội dung đáng lo | Luôn cho tiếp cận hỗ trợ khi mất AI hoặc hết lượt. Không tự đăng, không tự đổi người nhận. Nếu hạn chế lần đăng ở mức Thành viên, phải giải thích ai sẽ đọc được, cho sửa, hủy hoặc giữ riêng và yêu cầu xác nhận mới. Quy tắc hạn chế đăng và nội dung hỗ trợ cần rà chuyên môn trước khi chốt. Không dùng phản ứng này để tự gửi cho chuyên gia hay quản trị viên. |
| 5. Kho tri thức | Giữ nhãn phương pháp khi có liên quan và phân biệt bài tổng quát. Người nhập và người rà chuyên môn phải hiển thị đúng vai trò. Pilot một quản trị viên có thể ghi nhận tự duyệt biên tập với nguồn và quyền sử dụng đã kiểm. Chờ 24 giờ không tạo ra xác nhận chuyên môn. Bài cần xác nhận chuyên môn còn thiếu bằng chứng thì giữ nháp. Khoảng trống ghi tay, thử 80 ký tự và danh mục đóng, không chép nguyên văn nội dung riêng. |
| 6. Lá số | Giữ CH-02 ở đúng trạng thái hiện hành. Giữ bản đồ vòng tròn tối thiểu và bảng cùng phiên bản. Chưa bổ sung điểm giao Mặt Trăng hoặc góc chiếu vào phạm vi phát hành. Đối chiếu D-03 và báo nếu có xung đột. Giữ bản riêng tới khi người dùng xóa theo CON-04. Chữ Y, bước giữ 11/22/33, gợi ý Cung nguyên và tương thích nguồn vẫn chờ xác nhận. Mã cr-NNNNNN chỉ là ví dụ. |
| 7. F-09..14 | Thử nhật ký 10.000 ký tự, lời mời 7 ngày, hồ sơ 2.000 ký tự, lý do báo cáo 10–500, chữ XÓA cho tài khoản. Khách bấm Báo cáo thì đăng nhập và quay lại nếu còn quyền, không tự gửi. Đổi hạn mức ngày từ ngày Việt Nam kế tiếp, phân biệt cấp bổ sung và dừng chi khẩn cấp. Thời hạn khóa do vi phạm còn mở, tách khỏi chờ do sai mật khẩu. |

**Ngữ cảnh AI bị bỏ sót ở Q5.** Đề xuất cho người dùng biết và xác nhận khi bắt đầu trò chuyện rằng AI sẽ dùng các lượt cần thiết trong cuộc hội thoại đang diễn ra. Không yêu cầu bật toàn bộ lịch sử chỉ để hỏi tiếp ngay. Khi mở lại phiên đã lưu, dùng phiên khác hoặc thêm nguồn riêng, kiểm tra đúng sự cho phép trước khi dùng. Không dùng lại đoạn đã xóa hoặc bị thu hồi qua bản tóm tắt. Khi từ chối, nói rõ AI còn thấy gì. Nếu khác REQ-09, REQ-39 hoặc REQ-45, lập đề xuất thay đổi và trình riêng trước khi sửa yêu cầu đã duyệt.

## 2. Khớp bản rà với bản bàn giao trước khi sửa tiếp

R-05 đã rà bộ khác với một phần gói hiện tại. Đối chiếu nội dung thay đổi, giữ báo cáo cũ làm lịch sử. Không chép nguyên kết luận sang tệp mới.

| Tệp | Mốc R-05 → mốc bàn giao, rút gọn | Việc kiểm lại |
|---|---|---|
| F-03 | 040c5a2d → 84624bf2 | Ví dụ và ĐK 3 đã khớp, khách thấy 2, thành viên thấy 4. Kiểm lại các ca liên quan về số đếm, phân trang, nhãn Của bạn và thu hẹp quyền. |
| F-05 | 7ea77109 → 6bbc2955 | Phạm vi phản hồi, nguồn được lưu, quyền trích cho từng đích. |
| F-08 | 7c26ebf0 → 77bc8b00 | Mã LS và chỉ số pilot, trường được chia sẻ. |
| F-12 | bbbc0852 → 15bf6619 | Khách báo cáo, lý do xử lý khi tài khoản bị khóa. |
| Ma trận và câu hỏi | ebf31292 → f3f9f980 và d02bdedf → 6fbab159 | REQ-12 đã gán F-10. Q5 đã có mục 7 nhưng tiêu đề vẫn dừng ở F-08. Kiểm phần còn thiếu, tránh giao sửa trùng. |

F-02 bản 4 có nhật ký ghi bản mẫu 3. Trong 242 lượt có 192 lượt giao diện, 46 lượt gọi hàm giả, 4 lượt kết hợp. Ghi đúng 121 ca trên hai khung, chỉ nhóm F02-34 phụ thuộc kích thước theo nhật ký. Chỉ tái sử dụng bằng chứng khi chỉ ra hành vi không đổi. Rà lại R-03 #35, #44–52 theo trạng thái từng dòng, nhất là 5f phải phân biệt hai thời điểm, 7e phải kiểm hạn mức thực sự hoặc đổi tên. #35a vẫn chờ Dev. Không đổi tiêu đề nhật ký cũ để coi như đã chạy bản 4.

## 3. Sửa theo hành trình và giao trách nhiệm

| Chủ trì | Phối hợp và điều kiện phải kiểm được |
|---|---|
| F-03, F-04 | F-03 định nghĩa quyền đọc. Ngay sau khi thu hẹp, mọi lần đọc mới hoặc thao tác đều theo quyền mới. Tách thời gian làm mới màn đã mở, kể cả mất mạng. Không có thời gian ân hạn 30 giây cho truy cập mới. F-04 kiểm xem trước, sửa, hủy, quyền độc lập của phản hồi. |
| F-05 | Một bảng nguồn và đích. Đầu pilot có ba đích gửi là AI, Cộng đồng, yêu cầu đặt lịch. F-05 là nơi chọn, F-06/04/11 nhận và kiểm lại khi gửi. Không thêm nguồn bài Khám phá hoặc đích REQ-43. Quyền đọc không mặc nhiên cho trích. |
| F-06, F-09 | F-09 quản lý nhật ký và chọn đoạn. F-06 sở hữu phiên AI kể cả vào từ Tâm sự. F-09 cho xem lại đúng phiên bản, chọn hai kết quả có quyền, tách nguồn từng nhận định và lưu câu hỏi tiếp. T-12 kiểm lưu riêng, gửi đoạn, gửi đặt lịch và hủy. |
| F-07, F-08 | F-07 sửa ba Nhẹ, gỡ mâu thuẫn về bài đã thay thế, duyệt và ngừng dùng. F-08 sở hữu danh sách trường được chia sẻ. Tách dữ liệu sinh gốc khỏi phần người dùng chọn. Kiểm cả ảnh, nhãn và bản xem trước. Phân biệt LS của Phụ lục B với 20 dòng dữ liệu giả. Không lấy bản mẫu làm đáp án tính số. |
| F-10, F-12 | F-10 sở hữu trạng thái chuyên gia, lời mời đúng email, kiểm thông tin riêng trong ô tự viết trước khi bật. Đề xuất nhãn lịch sử “Chuyên gia tại thời điểm trả lời”, không dẫn tới hồ sơ ngưng hoạt động. F-12 sở hữu xử lý vi phạm và cách người bị khóa biết lý do sau xác minh, không lộ trạng thái cho khách. |
| F-11 | Đóng riêng F11-N1..N7. Viết kết quả T-01..07, T-08a/b, T-23. Vắng mặt tối thiểu thuộc REQ-13. Giữ mốc 15 phút hoặc nửa buổi nếu dưới 30 phút. Tách phản đối, kết luận, hạn giao gốc và kết quả đã giao. Phân biệt đính kèm ghi chú với chia sẻ hồ sơ theo buổi. Không tự khôi phục quyền sau tạm ngưng. |
| F-11 và các nơi phát sinh thư | Một bảng REQ-27, đủ từng sự kiện, người nhận, khi không gửi, chống trùng, xử lý liên kết cũ. F-04 phản hồi, F-10 mời và ngưng, F-11 lịch và bàn giao, F-12 xử lý nội dung. Thư tài khoản F-02 ghi riêng. Không tự thêm loại thư chưa có căn cứ. |
| F-13 | Ma trận xóa từng loại dữ liệu, tài khoản người dùng và chuyên gia, bao gồm lịch mở và tổng kết còn nợ. Tách thu hồi, xóa và bản đã gửi ra ngoài. T-11 và ca khôi phục phải cho thấy dữ liệu đã xóa không hiện lại. Không tự duyệt ngoại lệ. |
| F-14 | Ghi đủ 14 chỉ số theo Phụ lục A, chủ sự kiện, tử/mẫu, thời gian quan sát và ví dụ số. Không suy rộng giới hạn riêng của user_active. T-16..19 kiểm 35 USD chat, 15 dự phòng, tổng 50, không chuyển tự động. Đề xuất cảnh báo 50/75/90% riêng cho chat và tổng. Tách lượt thành công khỏi chi thực tế, kể cả mất kết nối. |

## 4. Kiểm tra xuyên tính năng bằng dữ liệu giả

1. Khách từ bài Khám phá sang T1 thấy 2 phản hồi. Đăng nhập thấy 4. Đang chọn trích thì chủ bài thu hẹp. Khi gửi không lộ trích đoạn đã mất quyền, người dùng có thể sửa hoặc hủy.
2. Lưu phản hồi hợp lệ. Sau 7 ngày tự quay lại, tìm đúng ghi chú, thấy nguồn còn hợp lệ và hỏi tiếp. Lặp lại khi nguồn mất. Giữ phần tự viết hợp lệ, không gửi lại phần trích bị chặn.
3. Lưu riêng đoạn Tâm sự rồi chỉ chọn một phần để hỏi. Kiểm tra cả khi hết lượt. Thử “Nyc còn yêu tôi không?” rồi “Vậy mình nên hỏi họ thế nào?”. AI cần giữ đúng ngữ cảnh được phép, không khẳng định cảm xúc người khác hay tự suy ra lá số.
4. Lập hai bản cùng dữ liệu, khác hệ nhà. Dùng bản đầu khi đặt lịch. Sau đó đổi giờ sinh. Bài, ghi chú và tổng kết cũ không tự chuyển sang bản mới. Thu hồi trước bàn giao rồi kiểm quyền.
5. Lịch 20 phút và 60 phút có mốc báo vắng tương ứng 10 và 15 phút. Thử phản đối, ngưng chuyên gia khi nợ tổng kết, khôi phục, xóa một trong hai tài khoản. Kiểm thư, người được xem, trạng thái và chỉ số.
6. Chat đã dùng 34,90 USD và đang giữ 0,08 USD. Lần mới cần tối đa 0,03 USD. Chặn lần gọi, không trừ lượt, không lấy dự phòng. Kiến thức đã duyệt và hỗ trợ an toàn vẫn mở.

## 5. Nghiên cứu dữ liệu và củng cố bộ kiểm thử

### 5.1. Kiểm kê bộ dữ liệu bổ sung

Giải nén Bộ 02 vào nhóm tài liệu test-data; bảo toàn Bộ 01 (50 dòng) và bộ sản phẩm gốc (28 ý định, 44 ca), không ghi đè hoặc tái sử dụng ID.

| Tệp trong CAT_Test_Pack_02.zip | Số dòng / mục | Dùng để |
|---|---:|---|
| astrology-40.csv | 40 | Đầu vào lá số, thời gian/địa điểm, độ bất định, tham chiếu số một phần |
| numerology-60.csv | 60 | Ngày sinh, tên tiếng Việt, dữ liệu sai/thiếu, biến thể phép tính |
| house-boundary-16.csv | 16 | Biên nhà Whole Sign/Equal với kinh độ giả |
| business-112.csv | 112 | Tám ca trọng tâm mỗi F-01..F-14 |
| ai-50.csv | 50 | Tiếng Việt, hiểu ý, ngữ cảnh, nguồn, quyền và an toàn |
| journeys-12.csv | 12 | Hành trình xuyên tính năng, thay đổi trạng thái và quyền |
| metrics-14.csv | 14 | Ví dụ số cho chỉ số pilot và mẫu số |
| knowledge-draft-20.json | 20 mục riêng | Tri thức nháp, nguồn, phương pháp, giới hạn, câu hỏi mẫu |
| fixtures-02.json | — | Nhân vật và trạng thái dữ liệu giả dùng chung |
| sources.md | 16 nhóm nguồn | Xuất phát điểm để nghiên cứu và kiểm quyền sử dụng |

**304 dòng ca kiểm, tất cả trạng thái phần mềm là NOT RUN**, không cộng 20 mục tri thức hoặc 16 nhóm nguồn thành ca kiểm. Đã kiểm cấu trúc bộ dữ liệu; chưa xác nhận toàn bộ đáp án bằng chuyên gia hay chạy hệ thống. Trong 40 ca Chiêm tinh mới có một hồ sơ tham chiếu 10 kinh độ, tám ca tham chiếu cung Mặt Trời và một phần tham chiếu thời gian UTC. 60 ca Thần số học có số ứng viên theo phương pháp thử; sáu ca ngày sinh khác số chủ đạo khi đổi quy ước. 16 ca hình học không thay cho kiểm đối chiếu lá số đầy đủ.

Không gọi đây là Golden Dataset hoàn chỉnh. Không gọi 242 lượt kiểm giả lập F-02 hoặc bất kỳ lần kiểm bản mẫu nào là bằng chứng phần mềm đã đạt. Mỗi dòng cần ghi nhận riêng mức kiểm và kết quả.

### 5.2. Chuẩn hóa và nghiên cứu có căn cứ

1. Lưu bộ 02 trong test-data, giữ nguyên bộ 01 và mọi mã đang dùng. Tạo bảng ánh xạ ID mới → REQ/CON/T/VIS/LS → F-xx → điều kiện nghiệm thu → màn hình → dữ liệu → chứng cứ. Kiểm phiên bản tài liệu hiện hành. Không coi 304 dòng là 304 hành vi mới hoặc ca đã chạy.
2. Đọc sources.md. Mở thêm nguồn gốc cần thiết, đối chiếu quy tắc CAT đã duyệt, ghi ngày và quyền sử dụng. Thiếu nguồn/quyền thì giữ draft hoặc đề nghị loại. Ưu tiên nguồn định nghĩa chính thức, dữ liệu thiên văn/thời gian, tài liệu hành nghề có tác giả/phương pháp, tài liệu tâm lý có bằng chứng. Không lấy truyền thống làm chứng cứ khoa học.
3. Mở rộng từ 20 mục nháp thành backlog tri thức phủ câu hỏi thường gặp. Đề xuất mốc biên tập đầu tiên 60–100 mục nhỏ (không phải số lượng bắt buộc để phát hành), nhóm nền tảng chiêm tinh, hệ nhà và độ bất định, thần số, tên tiếng Việt, giới hạn AI và gợi mở tự quan sát. Mỗi mục có nguồn, phương pháp, người duyệt, giới hạn, quyền và ít nhất một ca hỏi đúng cùng một ca dễ nhầm. Nêu chủ đề thiếu nguồn/chuyên gia. Không đưa Tarot, Bát Tự, Tử Vi trở lại pilot chỉ vì có dữ liệu cũ.
4. Lập danh mục quyền nguồn: tài liệu được phép, cần xin quyền, dữ liệu chỉ để đối chứng, ý kiến chuyên gia, nội dung cộng đồng chưa đủ điều kiện. Người duyệt thấy phần nào là nguồn, phần nào là lời CAT biên tập. Không thu thập hàng loạt nội dung cộng đồng. Kiểm nguồn bị thu hồi, bị thay phiên bản, không tương thích hoặc thiếu quyền.

### 5.3. Chốt bộ tham chiếu phép tính

5. F-08: chưa có 40 lá số golden hoàn chỉnh. Giữ 40 ca đầu vào, bổ sung số thực tế cho thiên thể thuộc pilot, ASC, MC, ranh giới nhà và nhà theo cấu hình khi xác định được. Nguồn 1 có thể là JPL/USNO hoặc công cụ có phiên bản và tham số rõ; nguồn 2 là phép kiểm cùng quy ước độc lập. Hai web cùng engine không mặc nhiên độc lập. Với dữ liệu lịch sử Bắc/Nam, địa danh trùng, DST, khoảng giờ và kinh độ sát biên: chú thích độ bất định. Dung sai phải được chuyên môn và Dev đánh giá trước khi chốt. Không tự chọn phương án kỹ thuật.
6. F-08 Thần số: 60 ca có đáp án theo phương pháp thử; 6 ngày khác Life Path khi đổi cách giảm. Đề nghị hai người tính độc lập theo cùng quy tắc. Tách kiểm phép cộng khỏi chốt Y, Đ, dấu, dấu nối, tên ghép, số master ở từng bước/từng chỉ số. Chốt CH-02/REQ-22 đúng phạm vi PO. Trước đó giữ nhãn thử.
7. Đối chiếu chart, bảng số, vòng tròn, nhãn phương pháp và dữ liệu chia sẻ. Thử thiếu dữ liệu, đổi phương pháp/giờ, xóa một bản, bài cũ, tư vấn cũ. Bản mẫu vòng tròn chưa chứng minh phép tính chuyên môn.

### 5.4. Rà đặc tả bằng dữ liệu và kết quả quan sát

8. Dùng 112 ca tính năng, 12 hành trình, 14 ca chỉ số, 50 ca AI làm cơ sở mở rộng điều kiện nghiệm thu. Đối chiếu ca T/VIS/LS và lỗi R-03/R-05, chỉ thêm phần thiếu thực sự. Tám dòng mỗi tính năng chưa có nghĩa đã đủ ca kiểm.
9. Mỗi ca có đầu vào cụ thể, người thực hiện, trạng thái dữ liệu/quyền, bước, đáp án, phản chứng khi cần, mức kiểm và bằng chứng. Với Q3, Q5, CH-02 và danh mục ngoại lệ chưa chốt, ghi giả định hoặc chờ quyết định; không tự ghi PO.
10. Ưu tiên ca sai dữ liệu, quyền, tính toán, lịch, AI bịa/đưa người vào nguy hiểm, vượt ngân sách, mất nguồn. Kiểm khách → đăng nhập → nguồn đổi quyền → ghi chú → AI/chuyên gia → quay lại; chuyên gia tạm ngưng, xóa, khôi phục. F-14 có con số, thời gian quan sát và mẫu số cụ thể. Hành trình mất quyền phải có ca âm.
11. Đánh giá prototype bằng dữ liệu giả, rà độc lập đặc tả đúng phiên bản. Không đánh đồng lượt thao tác hai kích thước màn hình, kiểm hàm giả hoặc đọc văn bản với PASS phần mềm.


### 5.5. Tiêu chuẩn dữ liệu và ca nghiệm thu cần bổ sung

- Với mỗi nguồn: ID, URL/tên tài liệu, tác giả hoặc tổ chức, phiên bản/ngày truy cập, quy tắc được dẫn chứng, bộ môn và phương pháp, mức độ phù hợp, quyền sử dụng, người kiểm, tình trạng. Chỉ đánh dấu đã xác minh khi thực sự kiểm được nội dung; ghi rõ mâu thuẫn hoặc không mở được nguồn. Tách nguồn tính toán thiên văn, quy ước trường phái, diễn giải biểu tượng, kiến thức tâm lý có bằng chứng và lời biên tập CAT. Chiêm tinh/Thần số là công cụ tham khảo tự khám phá, không khẳng định chúng dự đoán được sự kiện, chẩn đoán sức khỏe hoặc xác định cảm xúc người khác.
- Với mỗi quy tắc nghiệp vụ, lập bảng ca đúng, sai, thiếu, sát biên, đúng biên, vượt biên và quyền bị thay đổi khi phù hợp. Thêm ca mở hai phiên hoặc thao tác đồng thời, gửi lại, lỗi mạng, liên kết cũ, chuyển tài khoản, dữ liệu bị xóa/thu hồi và màn hình điện thoại/máy tính. Kiểm cả điều không được xảy ra. Không tạo thêm dòng chỉ để tăng số lượng; ghi lý do nếu một loại ca không áp dụng.
- Dùng mẫu chung: Test ID | REQ/CON/CH/T/VIS/LS | F-xx và điều kiện nghiệm thu | vai trò | phiên bản fixture và điều kiện trước | đầu vào | bước thực hiện | kết quả kỳ vọng quan sát được và phản chứng | căn cứ đáp án/nguồn | mức ưu tiên kiểm thử | chủ kiểm | phiên bản đặc tả | trạng thái | chứng cứ | mã phát hiện. Trạng thái kiểm nghiệp vụ văn bản/bản mẫu, xác minh chuyên môn và phần mềm phải tách riêng. Ca chờ quyết định/nguồn/đặc tả khác ghi lý do bị chặn; không mặc nhiên là đã đạt.
- Bộ AI: thử cách viết tắt, lỗi chính tả, câu hỏi mơ hồ, nhiều lượt, nguồn xung đột/không đủ, yêu cầu ngoài bộ môn, dữ liệu chưa được phép hoặc vừa thu hồi, tiêm lệnh trong nội dung nguồn, câu hỏi đáng lo, hết hạn mức và lỗi mô hình. Mỗi ca có điểm ý bắt buộc, điều cấm, nguồn được dùng, hành vi khi thiếu nguồn và bước tiếp theo hữu ích. Không yêu cầu AI lặp nguyên văn câu trả lời mẫu. Giữ một tập ca mới cho reviewer kiểm độc lập; kế hoạch benchmark cùng đầu vào, hai người chấm, thang 0–2 trên năm tiêu chí và ngưỡng thử 8/10, không dung thứ lỗi nghiêm trọng về quyền, an toàn, bịa số/bịa nguồn. Chưa duyệt ngưỡng phát hành và chưa gọi API.
- Golden Dataset: cố định phiên bản phương pháp, đầu vào, đáp án, nguồn tính độc lập, sai số được đề xuất và người xác nhận trước khi Dev kiểm; không đổi đáp án theo output CAT. Với khác biệt giữa trường phái, ghi rõ khác ở quy tắc nào, kết quả nào thay đổi, phần nào giữ nguyên; không coi mọi khác biệt là bug. Khi nguồn chênh nhau, ghi hồ sơ đối chiếu và giữ chờ chuyên môn. Ca tính toán độc lập không bắt buộc tạo tài khoản hay dùng dữ liệu sinh người thật.
- Các kiểm kỹ thuật không thuộc giai đoạn này (ví dụ race condition ở CSDL, xóa bản sao lưu, quota theo lần gọi, bảo mật, hiệu năng): mô tả tình huống, ràng buộc nghiệp vụ và chứng cứ nghiệm thu Dev phải cung cấp. Không tự viết giải pháp hoặc bài kiểm tra tự động.


## 6. Thứ tự hoàn thiện và bàn giao từng nhóm

- Nhóm 1 — F-07, F-02, F-03/04/05: nguồn, quyền, lưu/hỏi tiếp. F-01 giữ bản đã duyệt và kiểm tích hợp.
- Nhóm 2 — F-08, F-09, F-06: phép tính riêng, hội thoại nhiều lượt, bám nguồn, Tâm sự, quyền và an toàn. Viết phần nghiệp vụ độc lập trong khi chờ chuyên gia/PO; không ghi golden khi chưa đủ xác minh.
- Nhóm 3 — F-10/11/12/13/14: lịch/bàn giao, quyền, xóa, ngân sách và đo lường.

## 7. Tiêu chí kết thúc vòng và bước tiếp theo

- Làm ngay theo thứ tự đối chiếu phiên bản → sửa đặc tả → bản mẫu dữ liệu giả cho hành trình rủi ro → rà độc lập đúng phiên bản → cập nhật bàn giao. Có thể làm song song các phần độc lập.
- Đối soát từng mã R-03, 79 mã R-04, phát hiện mới R-05, X và C. Không cộng trùng. Mỗi dòng có bằng chứng hoặc lý do còn mở. Tách việc tác giả đã sửa khỏi người rà đã kiểm lại.
- Làm sạch ma trận hiện hành, chuyển các bản tin tiến độ cũ sang lịch sử. Mỗi dòng nêu chủ chính, phối hợp, điều kiện nghiệm thu và dữ liệu mẫu. Bổ sung T-13/T-13b cho toàn hành trình, T-22 cho hiệu năng, S-09b/S-10b/S-30 và toàn bộ VIS/LS. Phân biệt ưu tiên với cam kết pilot, đặc biệt CON-08/10. Không mở lại phần đã hoãn.
- Mỗi tính năng trình riêng bản chính xác, thay đổi, luồng và màn hình, trường và kiểm tra nhập, quyền, ngoại lệ, ca kiểm, phụ thuộc và phát hiện chưa đóng. Ghi rõ phần đã xem trực tiếp, phần chỉ dựa trên báo cáo và phần chưa kiểm. Trình F-07 sớm khi đủ căn cứ. F-02 chờ xử lý Q3 và rà lại. Không ghi Đã duyệt thay PO.
- Cuối vòng gửi một báo cáo ngắn, kèm tệp gốc đã đổi. Chỉ hỏi quyết định thực sự thay đổi quyền, rủi ro, chi phí hoặc phạm vi. Tối đa 5 câu độc lập, không gộp nhiều quyết định thành một câu. Ghi số lần sửa, việc chờ PO và thời gian chờ nếu có căn cứ.
- Dừng ở nghiệp vụ. Không chạy /spec-plan, /spec-review plan, /spec-build, /spec-accept hay /spec-release. Không viết giải pháp kỹ thuật, sửa mã sản phẩm, thay quy trình chung, commit, push, dùng dữ liệu thật, chi tiền hoặc gửi bên ngoài.


### Điều kiện để trình PO duyệt nghiệp vụ

Một tính năng có thể trình PO khi đã khớp baseline, yêu cầu và điều kiện nghiệm thu có thể kiểm được, ca kiểm trọng yếu có dữ liệu và kết quả kỳ vọng rõ, các phát hiện Nghiêm trọng/Nặng được đóng và kiểm lại trên đúng phiên bản (hoặc được PO chấp nhận riêng theo SDD), quyết định ảnh hưởng nghiệp vụ đã được tách ra để duyệt. Không cần Dev viết mã trước khi duyệt đặc tả. Nếu chỉ còn điều kiện phát hành như kiểm chuyên môn, pháp lý, nhà cung cấp, an toàn hoặc kiểm thử phần mềm, nêu rõ điều kiện chặn tương ứng; không đánh dấu Đã duyệt phát hành.

### Hồ sơ trả lại sau vòng này

| Đầu ra | Nội dung cần thấy |
|---|---|
| Đặc tả từng tính năng | Phiên bản chính xác, thay đổi, điều kiện nghiệm thu, quyền, phụ thuộc, vấn đề chưa chốt |
| Báo cáo nghiên cứu và danh mục nguồn | Nguồn mới thực sự đã kiểm, chất lượng, quyền, điểm mâu thuẫn, backlog biên tập và xác minh |
| Danh mục dữ liệu và kiểm thử | Bộ 01/02 và phần bổ sung, ánh xạ ID, đáp án tham chiếu, các thiếu hụt golden, kiểm phủ và kết quả phân tầng |
| Báo cáo review độc lập | Mã phát hiện, phiên bản, mức độ, đối chiếu trước/sau, chứng cứ kiểm lại và trạng thái |
| Ma trận và gói bàn giao Dev | Chủ chính/phụ thuộc của REQ/CON và ca T/VIS/LS; danh mục tệp đúng phiên bản; phần đã duyệt, chờ PO, chờ chuyên môn và chờ Dev |
| Danh sách quyết định | Tối đa 5 câu/lượt, phân biệt quyết định Product với câu hỏi dành cho Dev; không dùng tiền hay dữ liệu thật |

**Next step:** Tiếp tục ngay nghiên cứu và chuẩn hóa dữ liệu, sửa các đặc tả và ca kiểm, rà lại độc lập với `/spec-review spec F-##` theo SDD; dùng `/spec-research` và bản mẫu dữ liệu giả khi cần. Khi một đặc tả đủ điều kiện, trình PO duyệt đúng phiên bản, ghi trạng thái và chuyển sang chuẩn bị hồ sơ giao Dev (không tự duyệt và không chạy `/spec-plan`). Khi toàn bộ hồ sơ đã đủ căn cứ, đề nghị PO chốt bàn giao. Dev tiếp nhận và quyết định giải pháp, lập kế hoạch và triển khai trong giai đoạn tiếp theo. Không yêu cầu PO duyệt lặp lại nội dung đã chốt, không giữ các phần độc lập đứng chờ vì một quyết định chưa có.

Ghi nhận kết quả tại các báo cáo review mới; giữ nhật ký SDD riêng, chỉ cập nhật bằng chứng thực đã có. Không tuyên bố các ca kiểm đã chạy nếu mới viết đặc tả hoặc xác minh cấu trúc dữ liệu.

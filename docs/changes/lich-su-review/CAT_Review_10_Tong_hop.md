# CAT · Review 10 tổng hợp | Yêu cầu, vận hành, UI/UX, dữ liệu và bàn giao Dev

**Bản giao việc cho Agent sau Review 09 · 21/12/2026 · Chờ PO quyết định nghiệp vụ**

Dùng duy nhất file này. Phần I bổ sung phạm vi rà và tình huống kiểm chứng. Phần II giữ đầy đủ chỉ dẫn Review 10 chưa gửi, gồm chi tiết CH-03..06, F-07, dữ liệu, Golden và nhóm bàn giao. Thực hiện chung một vòng, một danh mục, một báo cáo. Năm nhóm hỏi ở cuối phần I thay cách gom câu hỏi cũ trong phần II. Không coi việc nhận file là phê duyệt bất kỳ phương án nào.

## Phần I. Lệnh thực hiện

Đóng vai BA sản phẩm, người phụ trách vận hành, UX và QA nghiệp vụ. Đọc quy trình SDD tương ứng trước mỗi bước. Đối chiếu bản gốc và phiên bản hiện hành trong dự án, ghi rõ phần không tiếp cận được. Chỉ vannguyen1206 duyệt. Chỉ F-01 bản 3 đã được duyệt nghiệp vụ theo báo cáo Review 09. Kiểm lại lịch sử phê duyệt từng tài liệu, không suy từ trạng thái của bản khác.

Giữ nguyên Brief và các bản đã duyệt. Mọi thay đổi cam kết đi qua /spec-change ở dạng đề xuất, không tự cấp mã khi chưa kiểm sổ. Các mã RV, DSP, UX dưới đây chỉ để tham chiếu trong vòng rà. Không tổ chức lại dự án, không viết giải pháp, không chạy /spec-plan, /spec-build, /spec-accept, /spec-release, không sửa khung hoặc mã sản phẩm. Chỉ làm bản mẫu độc lập bằng dữ liệu giả. Không chi tiền, tích hợp, dùng thông tin người thật, liên hệ bên ngoài, commit hoặc push.

### 1. Cách rà ngược

Bắt đầu từ điều tệ nhất có thể xảy ra cho từng bên và từ từng tuyên bố trên giao diện như “Đã bàn giao”, “Chuyên gia đã xác minh”, “Đã xóa”. Với mỗi tuyên bố, tìm một trường hợp hệ thống có thể hiển thị đúng chữ nhưng người dùng vẫn bị thiệt. Lần ngược tới bước đầu tiên có thể ngăn, phát hiện, sửa và xác nhận đã khắc phục. Sau đó đi xuôi lại bằng cùng dữ liệu qua từng vai trò.

1. Ghi nhận thiệt hại, bên bị ảnh hưởng, điều đã hứa tại thời điểm hành động và bằng chứng ai được đọc.
2. Tìm điều kiện dẫn tới lỗi. Thử cả người làm đúng nhưng gặp sự cố, hai bên bất đồng, người cố tình lợi dụng, quản trị viên thao tác nhầm hoặc vắng mặt.
3. Đảo từng điều kiện. Thử trước, đúng và sau hạn. Đổi vai, đổi tài khoản, đổi phiên bản, thu hồi quyền giữa hai bước, gửi lặp, mất mạng sau khi gửi, hai bên thao tác cùng lúc, mở liên kết cũ.
4. Xác định điều phải luôn đúng, hành động bị chặn, đường xử lý thay thế, người nhận việc và người thay thế. Chỉ rõ hạn bắt đầu từ sự kiện nào, có dừng hay không, ai được mở lại, điều kiện kết thúc và cách thông báo.
5. Truy vết hai chiều từ cam kết tới REQ/CON, CH, F và điều kiện đánh số, màn hình, hành động, ca kiểm, dữ liệu và căn cứ kết quả. Chiều ngược tìm nút không có quyền, yêu cầu không có nơi thực hiện, trạng thái không có lối ra, chỉ số thiếu mẫu số.
6. Phân loại theo bằng chứng. Đã đủ, thiếu một phần, mâu thuẫn, thiếu hẳn, đề xuất mới, ngoài pilot hoặc chờ xác nhận. Trích đúng đường dẫn, phiên bản và đoạn liên quan. Nếu chưa có bản mới nhất, ghi “chưa xác minh”. Không biến giả thuyết thành lỗi đã xác nhận.

**Mẫu một dòng sổ vấn đề**

Mã | Kết quả xấu | Dữ liệu, tác nhân và chuỗi tái hiện | Cam kết bị phá | Bằng chứng hiện có | Khoảng trống | Biện pháp phòng ngừa và khắc phục | Chủ trì, hạn, người thay thế | REQ/CH/F/ĐK/UI/TC | Chặn bước nào | Điều kiện đóng và bằng chứng.

Mức ảnh hưởng tách khỏi độ chắc chắn. Ưu tiên mất tiền, lộ dữ liệu, nguy cơ gây hại, mất quyền truy cập và nghĩa vụ vô chủ. Sau đó xét sai đầu ra, mất hành trình, sai số liệu và lỗi trình bày. Một lỗi có thể chặn pilot có phí nhưng vẫn cho phép Dev đánh giá giao diện bằng dữ liệu giả.

### 2. Những điểm cần đối chiếu đầu tiên

| Mã | Phát hiện từ tài liệu đã cung cấp | Việc phải làm rõ |
|---|---|---|
| RV01 | REQ-13 cho phản đối việc buổi tư vấn đã diễn ra. REQ-14 có hạn bàn giao riêng | Nếu hạn nộp bài muộn hơn hạn phản đối thì khách còn đường phản ánh thiếu bài ở đâu? Tách căn cứ và đồng hồ hai việc |
| RV02 | REQ-42 đã có đầu ra, REQ-50 giữ giá, thời lượng, hình thức và hạn | Kiểm chứng cả nội dung cam kết, số câu hỏi, quyền hỏi lại, quy tắc hủy, phiên bản phương pháp có giữ theo lần đặt hay chưa |
| RV03 | REQ-13 không ghi nhận giao dịch. Hỗ trợ khiếu nại có thể đòi bằng chứng chuyển tiền | Phân biệt lời khai, bằng chứng tự nguyện và giao dịch được xác minh. Muốn tiếp nhận chứng từ phải có quyết định riêng về phạm vi, quyền và lưu giữ |
| RV04 | REQ-15 ngoài pilot, REQ-46 là đánh dấu hữu ích | Không dùng hữu ích thay đánh giá, khiếu nại hoặc xác nhận dịch vụ hoàn thành. Khách chưa được phục vụ vẫn cần đường phản ánh |
| RV05 | REQ-26 đóng quyền sau bàn giao, gói có thể hứa hỏi tiếp | Nếu cần dữ liệu riêng, yêu cầu cấp lại đúng phần, thời hạn. Không tự khôi phục quyền cũ |
| RV06 | REQ-50d chặn chuyên gia bị ngưng nộp bài. REQ-14 cho kết thúc không bàn giao | Đóng nghĩa vụ trên CAT không mặc nhiên giải quyết yêu cầu hỗ trợ, khiếu nại tiền hoặc quyền dữ liệu |
| RV07 | CON-11 giới hạn admin. Giải quyết tranh chấp có thể cần xem nội dung riêng | Không mở toàn hồ sơ. Xác định phần hai bên chủ động cung cấp và điều kiện tiếp nhận, phân quyền, xóa |
| RV08 | Danh mục ghi trình toàn bộ F-10, F-13, F-14 trong khi còn quyết định về nhãn, xóa khi khóa, đổi tháng | Đổi thành phạm vi có điều kiện đánh số. Rà cả F-02 #35 và F-07 sau năm dòng sửa |
| RV09 | Có quyền đọc bài chưa chắc có quyền đưa vào AI. Nội dung được duyệt vẫn có thể bị rút quyền ở một kênh | Kiểm từng kênh, phiên bản và thời điểm dùng, kể cả câu hỏi đang xử lý và bản tóm tắt cũ |
| RV10 | 58/112 ca được gắn đủ, sáu ca có nghi vấn trong mẫu 32 | Giải quyết từng nghi vấn, kiểm nốt 26 ca chưa lấy mẫu trước khi tuyên bố đã xác minh toàn nhóm. Không suy ra tỷ lệ lỗi toàn bộ |
| RV11 | A2-001 có hai giá trị lệch lớn, các ca liên quan có thể dùng lại đáp án | Khoanh vùng theo phụ thuộc dạng dữ liệu, kiểm đủ mười thiên thể và nguồn độc lập theo phần II |
| RV12 | Có thể đủ điều kiện trên từng màn nhưng đứt khi người dùng quay lại sau 7 ngày | Chạy lại từ ghi chú, nguồn đổi quyền, phiên AI cũ và phiên bản lá số khác. Ghi rõ người dùng còn làm được gì |

### 3. Chốt đúng tầng tài liệu

- **Requirements** ghi nghĩa vụ, phạm vi CAT đứng ra xử lý, điều kiện cung cấp dịch vụ thu phí, bên hưởng quyền, sự kiện có hiệu lực, cam kết đầu ra, quyền phản ánh và giới hạn sử dụng dữ liệu. Quy tắc liên tính năng chỉ có một nơi làm căn cứ.
- **Quy trình nghiệp vụ** ghi quan hệ giữa gói, lịch, buổi, kết quả, yêu cầu bổ sung, vụ việc, quyền chia sẻ và lịch sử thay đổi. Mỗi chuyển trạng thái có bên khởi tạo, điều kiện, tác động, đường sửa sai.
- **Feature** ghi thao tác cụ thể, kiểm tra dữ liệu, quyền từng vai, thông báo, ngoại lệ và điều kiện nghiệm thu. **UI** thể hiện đúng cam kết trước hành động và cách khắc phục sau lỗi.
- **Dev** quyết định cách hiện thực, lưu trữ, xác thực, tích hợp, hiệu năng và ước lượng. Phần nghiệp vụ chỉ nêu yêu cầu cần chứng minh. Nếu thay đổi do đề xuất mới, trình chênh lệch trước và sau, ảnh hưởng phạm vi, công vận hành và điều kiện triển khai.

### 4. Dịch vụ chuyên gia và thanh toán

**So sánh bốn mô hình** bằng cùng một ca khách đã trả tiền nhưng không nhận kết quả. Với từng mô hình nêu ai thu, ai đối soát, ai có quyền hoàn, bằng chứng, chi phí, người trực, ràng buộc pháp lý cần xác nhận, rủi ro còn lại và điều CAT có thể nói với khách.

| Mô hình | Ranh giới cần trình |
|---|---|
| Pilot miễn phí theo lời mời | Phương án dự phòng nếu chưa có người xử lý phản ánh. Làm rõ cấm yêu cầu chuyển tiền cho suất miễn phí và kênh báo vi phạm |
| Trả trực tiếp cho chuyên gia | Gần phạm vi hiện tại nhất. CAT không xác nhận thu tiền, không hiển thị “đã thanh toán” dựa trên lời khai, không cam kết hoàn thay. Trình quy định về thời điểm được đề nghị trả tiền, thay đổi người nhận, hủy và hoàn trực tiếp |
| Thu qua CAT hoặc đối tác | Đề xuất ngoài phạm vi hiện tại. Làm rõ đơn vị thu, biên nhận, giao dịch lỗi, thu trùng, đối soát, hoàn một phần, phí và trách nhiệm |
| Giữ tiền đến khi đủ điều kiện trả | Đánh giá riêng điều kiện giữ, giải ngân, đóng băng, tranh chấp và thẩm quyền. Không mặc định CAT có quyền giữ tiền |

**Hướng đề xuất cho PO** giữ nguyên nguyên tắc chưa ghi giao dịch trong pilot. Chỉ đề xuất mở dịch vụ trả trực tiếp khi đã có người xử lý, điều kiện dịch vụ công bố trước khi đặt, cách nhận vụ việc và đường hỗ trợ cho khách. Nếu chưa đáp ứng, trình pilot miễn phí giới hạn. Không tự thay đổi mô hình hoặc kích hoạt thanh toán.

#### 4.1. Hồ sơ và cam kết trước khi đặt

- Hồ sơ có giới thiệu ngắn, bộ môn, trường phái, kinh nghiệm, thế mạnh, phong cách, ngôn ngữ, dịch vụ và ví dụ bài luận đã được phép dùng. Phân biệt tự khai, danh tính được kiểm, năng lực được rà và hồ sơ được bật. Không biến nhãn chuyên gia thành bảo đảm kết quả.
- Làm rõ mời, kiểm tra, yêu cầu bổ sung, bật, sửa thông tin đã xác minh, từ chối, tạm dừng, rời CAT, xử lý nghĩa vụ tồn và điều kiện trở lại. Nêu ai rà khi quản trị viên có xung đột lợi ích.
- Mỗi gói có việc bao gồm và loại trừ, phương pháp, dữ liệu cần thiết, hình thức, giá và đơn vị tiền, thời lượng, đầu ra, hạn và mốc tính, quyền hỏi tiếp, thời hạn trả lời, hủy, vắng mặt, hỗ trợ và điều kiện hoàn nếu áp dụng. Không đồng nhất tư vấn trực tiếp, bài viết và gói kết hợp. Kiểm tra loại nào thực sự thuộc pilot.
- Trước xác nhận, khách thấy bản tóm tắt điều kiện và phạm vi dữ liệu. Sau đặt, hai bên xem lại đúng điều kiện đã chấp nhận kể cả khi gói sửa hoặc ngừng. Nếu thay đổi giữa lúc xem và xác nhận, yêu cầu xem lại. Không tự buộc khách nhận điều kiện mới.
- Bài luận mẫu gồm câu hỏi, dữ liệu được phép sử dụng, phương pháp và phiên bản, tổng quan, luận giải từng mục kèm căn cứ, điểm bất định, gợi mở, phần chưa trả lời, bước hỏi tiếp. Phân biệt lời chuyên gia, AI bổ sung và chữ khách tự viết. Chỉ bắt buộc thành phần đã cam kết. Tạo ví dụ đủ, thiếu và sai phiên bản.

#### 4.2. Bốn việc phải theo dõi riêng

| Đối tượng | Điều kiện kiểm chứng | Không được suy diễn |
|---|---|---|
| Lịch hẹn | REQ-13, 50 và bằng chứng xác nhận, hủy, vắng mặt, phản đối | Buổi diễn ra không chứng minh đã giao bài |
| Bàn giao | REQ-14, 26. So khớp đầu ra, hạn gốc, quyền hợp lệ và khả năng mở kết quả | Nộp một tệp hoặc một dòng chữ chưa chứng minh đủ cam kết |
| Tiền | Chỉ theo mô hình PO chọn. Với thanh toán ngoài chỉ có thông tin do bên liên quan trình nếu được phép | Không tạo sổ giao dịch, tự phán đã trả, đã hoàn hay gian lận |
| Vụ việc | Đề xuất quản lý độc lập theo mã lịch và loại phản ánh | Đóng lịch, khóa tài khoản hoặc hết hạn phản đối buổi không tự đóng mọi vụ việc |

Giữ đúng tám trạng thái lịch và sáu trạng thái bàn giao trong bản yêu cầu áp dụng. Đối chiếu văn bản mới nhất trước khi viết. Phân biệt “Không áp dụng”, “Cần xử lý” và “Kết thúc không bàn giao”. Khi kết luận buổi đã diễn ra, giữ mốc hạn gốc và dấu trễ. Không xóa lịch sử bàn giao khi hai bên bất đồng.

**Quy trình vụ việc đề xuất** tiếp nhận → phân loại → chờ thông tin từng bên → xem xét → kết luận theo thẩm quyền → theo dõi khắc phục → đóng hoặc mở lại. Có nhánh thiếu căn cứ, một bên im lặng, thay người xử lý, báo cáo trùng, khiếu nại kết luận và bảo vệ khẩn cấp. Mỗi bước nêu người trực, hạn và lịch làm việc, thông báo, dữ liệu tối thiểu, chuyển cấp và hành động được phép. Có thể vận hành thủ công nếu chứng minh được tính khả thi. Không tự thêm module hay SLA.

Tách thời hạn phản đối buổi, hạn giao bài, thời hạn đề nghị sửa, quyền hỏi tiếp và hạn phản ánh. Làm rõ khi khách chưa mở được kết quả hoặc không nhận thư. Không tự áp 7 ngày cho mọi tranh chấp. Thông báo trạng thái trung tính, không kèm nội dung riêng. Tách việc xử lý yêu cầu của khách khỏi quyết định kỷ luật chuyên gia.

**Đánh giá sau dịch vụ** trình ba mức giữ REQ-46, thêm khảo sát nội bộ, mở REQ-15 công khai qua CH. So sánh điều kiện đủ, một đánh giá mỗi dịch vụ, sửa hoặc rút, xử lý trả đũa, đánh giá giả, quyền phản hồi và sai lệch khi mẫu nhỏ. Không để chuyên gia tự gỡ ý kiến bất lợi. Đánh giá trải nghiệm không xác nhận độ đúng của luận giải. Người không được phục vụ vẫn có quyền phản ánh theo phương án trình PO.

### 5. Sổ tình huống rà ngược cho chuyên gia

Các dòng là giả thuyết kiểm thử, chưa phải chính sách hoặc kết quả chạy. Dùng một bộ giả xuyên suốt. U1 đặt gói P1 của E1, U2 không liên quan, A1 trực và A2 thay thế nếu có. P1 v1 gồm buổi 60 phút, bài trả lời hai chủ đề trong 48 giờ từ giờ kết thúc, một câu hỏi bổ sung trong ba ngày sau khi nhận bài. P1 v2 đổi giá và bỏ bài viết. Giờ Việt Nam, lịch 10–11 giờ 05/01/2027, hạn bài 11 giờ 07/01. Tạo P2 giả có hạn 10 ngày để thử trường hợp vượt cửa sổ phản đối. Các số này chỉ dùng dựng tình huống.

| Ca | Tác nhân và sự kiện thử | Kết quả cần kiểm hoặc phương án phải trình |
|---|---|---|
| DSP-01 | E1 yêu cầu chuyển khoản trước khi nhận lịch, U1 báo đã trả, E1 từ chối | Cho phản ánh ngay cả khi chưa xác nhận. Đối chiếu thời điểm, không đánh dấu đã thu. Trình cách hạn chế yêu cầu trả trước |
| DSP-02 | E1 vắng, U1 đã vào đúng phòng. E1 đánh dấu đã diễn ra | U1 phản đối đúng hạn, chuyển Cần kiểm tra, giữ lịch sử. Không tự tính phiên thành công hay phạt |
| DSP-03 | U1 vắng, E1 gửi báo cáo, U1 nói sai giờ | Kiểm giờ và đường dẫn đã thông báo, hai bên được phản hồi. Tách vắng mặt khỏi tranh cãi tiền |
| DSP-04 | E1 đã tư vấn, quá hạn một phút chưa nộp bài | Buổi đã diễn ra, bài quá hạn. Phản ánh thiếu bài không buộc phủ nhận buổi. Nộp muộn vẫn ghi trễ |
| DSP-05 | Nộp bản trống, tệp không mở được, thiếu một chủ đề hoặc sai khách | Phân biệt lỗi truy cập, thiếu cam kết và lộ dữ liệu. Với sai khách, chặn tiếp cận và chuyển xử lý riêng tư ngay |
| DSP-06 | U1 hỏi đúng hạn nhưng E1 im lặng. Thử thêm gói không có hỏi tiếp | Trường hợp đầu có đường báo thiếu nghĩa vụ. Trường hợp sau giải thích giới hạn, không tự sinh nợ |
| DSP-07 | U1 yêu cầu hoàn, E1 nói đã hoàn, hai bên không thống nhất | Ghi rõ bên cung cấp thông tin, trạng thái chưa xác minh, bước tiếp và giới hạn xử lý của CAT |
| DSP-08 | Hai bên gửi chứng cứ mâu thuẫn, sau đó một bên im lặng | Có người xử lý và mốc xem xét tiếp. Không mặc định bên im lặng có lỗi. Cho bổ sung khi có dữ liệu mới |
| DSP-09 | Ngưng E1 trước buổi, sau buổi còn nợ, sau khi đã giao | Kiểm ba nhánh REQ-50d. Khóa quyền ngay, không nộp từ bản ngoài, giữ bản hợp lệ đã giao, không tự phục hồi quyền |
| DSP-10 | U1 rút quyền giữa buổi, E1 gửi bài từ trang cũ | Không dùng phần đã rút, chỉ giao phần còn đủ căn cứ hoặc xử lý theo REQ-26. Không gán lỗi cho khách |
| DSP-11 | Khác hệ nhà so với ứng dụng khác, rồi thử E1 dùng sai hệ đã đặt | Phân biệt khác phương pháp hợp lệ với sai cam kết. Chỉ ra đúng phương pháp, phiên bản và đường yêu cầu giải thích |
| DSP-12 | E1 dọa kết quả xấu, ép mua thêm hoặc đòi gỡ đánh giá | Có đường báo vi phạm, hỗ trợ và giới hạn tiếp xúc. Không buộc khách đối chất trực tiếp |
| DSP-13 | U1 yêu cầu xóa khi vụ việc còn mở | Ngừng dùng theo CON-04. Chỉ giữ phần có ngoại lệ được phê duyệt. Không giữ cả hồ sơ chỉ vì có tranh chấp |
| DSP-14 | E1 rời CAT, còn ba lịch và hai bài nợ | Liệt kê từng nghĩa vụ và bên nhận việc, thông báo riêng, không chuyển hồ sơ sang chuyên gia mới khi chưa được phép |
| DSP-15 | E1 sửa gói sau khi U1 đặt hoặc trong lúc U1 đang xác nhận | Lịch đã chốt giữ bản cũ. Nếu chưa chốt và điều kiện đổi, U1 xem lại trước khi đồng ý |
| DSP-16 | P2 đến ngày 10 chưa giao, U1 không phản đối buổi trong 7 ngày | Vẫn xác định đúng hạn giao bài. Đánh dấu thiếu đường khiếu nại nếu chỉ còn nút phản đối buổi |
| DSP-17 | Phòng họp sai, E1 thay liên kết sát giờ, email lỗi | Không tự kết luận vắng. Xác định đích hợp lệ, cách báo lại và đường hỗ trợ không phụ thuộc thư |
| DSP-18 | U1 bị khóa, cần xem kết quả hoặc phản ánh khi còn hạn | Phân biệt quyền xem kết quả, hỗ trợ và xóa sau xác minh. Không cấp lại toàn quyền hay yêu cầu công khai thông tin |
| DSP-19 | A1 bị phản ánh hoặc chỉ có một admin, quá hạn chưa ai nhận | Ghi rõ người thay thế hoặc đánh dấu chưa thể vận hành. Không cho người liên quan tự kết luận |
| DSP-20 | Gửi vụ việc hai lần do lỗi mạng, hai admin kết luận ngược nhau | Không tạo hai nghĩa vụ hoặc thư trùng. Bảo toàn mốc đầu, yêu cầu xem lại khi thay đổi đồng thời |
| DSP-21 | U1 gửi chứng từ chứa thông tin người thứ ba. U2 thử xem từ liên kết cũ | Nếu chưa có cơ chế nhận được duyệt, không yêu cầu tải lên. Nếu có, giới hạn dữ liệu và người xem, thử cả sau đóng |
| DSP-22 | Đóng vụ việc với cam kết bổ sung bài nhưng E1 không thực hiện | Phân biệt đã kết luận với đã khắc phục. Có mốc theo dõi, thông báo và đường mở lại |
| DSP-23 | Khách và chuyên gia hủy sát nhau sau khi đã thanh toán ngoài | Một kết quả lịch nhất quán, lưu hai yêu cầu theo thứ tự, không tự hoàn, không tạo nợ bàn giao sai |
| DSP-24 | Chuyên gia yêu cầu gửi ngày sinh người yêu hoặc nội dung Tâm sự để giải quyết phản ánh | Không ép mở quyền ngoài mục đích. Rà phương án tối thiểu và chặn dùng lại cho AI hoặc kho |

**Ca mẫu đã triển khai chi tiết ở mức nghiệp vụ, chưa chạy**

- U1 đặt P1 v1, E1 xác nhận và đổi sang P1 v2. E1 đánh dấu buổi đã diễn ra. U1 đồng ý việc đã gặp. Lúc 10 giờ 59 ngày 07/01, U1 mở lịch. Phải thấy cam kết v1 và thời gian còn lại. Kiểm riêng đúng 11 giờ và 11 giờ 01, ghi quy tắc biên trước khi kết luận.
- Lúc 11 giờ 01, U1 bấm phản ánh chưa nhận bài hai lần do mất mạng. Kỳ vọng đề xuất là một vụ việc, một mốc tiếp nhận, không đổi trạng thái buổi sang không diễn ra. A1 thấy đúng phần cam kết và lý do U1 chủ động gửi. U2 không thấy dữ liệu. Nếu tính năng chưa có, ghi GAP và đề xuất đường thủ công có chủ trì.
- Lúc 12 giờ E1 nộp đủ tệp nhưng thiếu chủ đề thứ hai. Giữ lịch sử trễ, tách đã gửi khỏi đủ nghĩa vụ. U1 yêu cầu bổ sung. Sau đó E1 bị ngưng. Không mở lại quyền để E1 gửi tiếp. A1 xử lý theo trạng thái thực của bàn giao và vụ việc. Không tuyên bố CAT đã hoàn tiền.
- Lặp với P2, với U1 rút quyền, với A1 vắng, với email lỗi. Mỗi biến thể phải có kết quả riêng, điểm cần PO quyết và hành vi không được xảy ra.

### 6. Các lỗ hổng xuyên tính năng còn phải tìm

| Phạm vi | Thử ngược tới điều kiện làm hỏng | Điều cần chứng minh |
|---|---|---|
| F-01, 07, 14 | Đánh dấu hữu ích khi trang cũ vẫn mở nhưng bài đã thay hoặc thu hồi | Không tự gắn sang bản mới, không đếm trùng, không lộ bài cũ. Dùng CH-06 cho thay đổi |
| F-02, 12, 13 | Phiên hết khi soạn, đăng nhập bằng tài khoản khác, hết thư và mất liên kết, chủ tài khoản bị khóa | Không lộ chữ, không tự gửi, có đường hỗ trợ và yêu cầu dữ liệu sau xác minh. Giữ #35 mở đúng phần |
| F-03, 04 | Bài Internet có 21 phản hồi gồm một phản hồi chỉ thành viên. Hạ phạm vi sau khi khách tải trang | Kiểm nội dung, tên, số đếm, tải thêm, xem trước và liên kết cũ. Phân biệt bản CAT kiểm soát và bản sao ngoài |
| F-04, 05, 13 | Tác giả xóa bài, người khác đã lưu trích và thêm ý riêng | Phần trích bị hạn chế, chữ riêng xử lý theo REQ-23. Xem trước trước khi gửi lại. Không dùng bản cũ để lộ nguồn |
| F-05, 06, 09 | Sau 7 ngày hỏi “thế còn chuyện lần trước?”, phiên cũ đã xóa hoặc có hai lá số | Hỏi lại khi mơ hồ, chỉ dùng phần còn được phép. Không đoán từ Tâm sự, không trộn phiên hoặc tự thay phương pháp |
| F-06, 07 | Bài đã duyệt đọc, quyền AI hết trong khi sinh câu trả lời | Xử lý phần đang chạy và câu trả lời chưa hiển thị. Không tái dùng nguồn cấm qua bản tóm tắt. Nêu giới hạn dữ liệu đã chuyển |
| F-06, 14 | Hai yêu cầu khi còn một lượt, thử lại qua giao tháng, mô hình lỗi sau khi có phí | Tách lượt thành công, chi thật và phần giữ chỗ. Không trừ hai lần, không tự dùng dự phòng. Hỗ trợ an toàn vẫn mở |
| F-07 | Một nguồn phục vụ nhiều bài, một luận điểm dựa trên hai nguồn, một nguồn mất quyền AI | Xem trước tác động theo từng kênh và từng luận điểm. Không suy ra nguồn còn lại đủ căn cứ, không tự hạ nhóm |
| F-08, 09 | Không nhớ giờ, nửa đêm, giờ lặp, địa danh trùng, tên có Y hoặc Đ, hai cách giữ số kép | Không tạo độ chính xác giả. Hiển thị giới hạn, giữ bản cũ, phân biệt đáp án thử với đáp án được xác nhận |
| F-08, 04, 06, 11 | U1 nhập thông tin người yêu hoặc chia sẻ ảnh chứa thông tin người khác | Phân biệt nhập, lưu, công khai, gửi AI và gửi chuyên gia. Gói quan hệ vẫn hoãn. Đề xuất cách xử lý tối thiểu dữ liệu người khác trong văn bản tự do |
| F-09 | Một buổi thuộc hai lĩnh vực, U1 rút quyền tổng hợp một nguồn | Không nhân đôi kết quả và chỉ số. Tổng quan không để lộ nội dung vừa rút, kể cả tiêu đề |
| F-10, 12 | Người đổi tên thành “Chuyên gia”, chuyên gia bị ngưng vẫn còn bài cũ | Tách danh tính hiển thị, tư cách hiện tại, vai trò tại thời điểm viết và nhãn Ý kiến cộng đồng |
| F-11 | Hai lịch giao nhau hoặc liền kề, cùng khách khác chuyên gia, hai xác nhận đồng thời | Quy tắc REQ-50 áp cho cả hai bên. Không tạo quyền xem cho lịch thất bại |
| F-12, 13 | Hết hạn khóa, khôi phục bản sao cũ hoặc xử lý nhầm người | Không tự phục hồi bài, quyền chia sẻ hoặc dữ liệu đã xóa. Có đường sửa quyết định và thông báo |
| F-14 | Người mới chưa đủ 7 ngày, tài khoản nội bộ, vụ việc đang chờ, một người có nhiều phiên | Kiểm mẫu số, thời gian quan sát và số đếm. Không đưa nội dung riêng vào báo cáo |
| Vận hành | Admin nghỉ, thư chậm, nhà cung cấp gián đoạn, không có người rà B/C | Nêu chức năng tiếp tục, việc phải dừng và cách báo khách. Không tự duyệt hoặc bỏ qua điều kiện thiếu |

Lập thêm ca đối chứng tích cực cho mỗi hạn chế. Ví dụ, người đủ quyền vẫn đọc được đúng bản, chuyên gia đúng buổi vẫn thấy phần khách cho phép. Một hệ thống chặn tất cả cũng phải bị phát hiện là sai.

### 7. UI/UX và bản mẫu dùng để ra quyết định

Kiểm kê trước khi dựng mới. Đối chiếu S-xx, VIS, KM-Sxx, nguyên mẫu, ảnh và luồng đang có. Mỗi màn ghi vai trò, điểm vào, thông tin chính, quyết định cần thực hiện, điểm ra, trạng thái rỗng, đang chờ, lỗi, hết phiên, mất quyền, dữ liệu cũ, thao tác lặp và cách tiếp tục. Phân biệt màn đã có, thiếu trạng thái, thiếu hẳn và ngoài pilot.

- **Khách và thành viên** có đường vào Khám phá, Cộng đồng, AI, Chuyên gia và Hồ sơ theo quyền. Thiết kế tiếng Việt gần gũi, ưu tiên đọc trên điện thoại, dễ nhận ra nguồn, giới hạn và mức chia sẻ. Hồ sơ gồm ba phần theo pilot.
- **Chuyên gia** thấy lịch, điều kiện gói đã chốt, phần được chia sẻ, hạn gần nhất, đầu ra còn thiếu, hành động bàn giao, yêu cầu giải thích và phản ánh thuộc mình. Không có quyền duyệt vụ việc của chính mình.
- **Quản trị** tổ chức theo việc cần xử lý. Kho có bốn tab Nguồn, Nội dung, Cần xử lý, Khoảng trống. Các khu còn lại gồm chuyên gia, lịch và phản ánh, kiểm duyệt, quyền tài khoản, yêu cầu xóa, hạn mức và số liệu. Dùng bộ lọc theo hạn, chủ trì, lý do chờ và bước tiếp. Không thêm bảng điều khiển nâng cao hay màn đọc hồ sơ riêng.
- **Quy chuẩn UI** ghi kiểu chữ, màu và độ tương phản, khoảng cách, biểu mẫu, điều hướng, bảng và thẻ, nhãn trạng thái có chữ, thông báo lỗi, bàn phím, vị trí lấy nét, xác nhận thao tác nhạy cảm, tên dài và phóng to. Ưu tiên thao tác quan trọng trên màn nhỏ.
- **Ma trận hành động** ghi mã màn và nút, vai trò, điều kiện hiện/ẩn/khóa, nội dung xem trước, quyền kiểm lại khi bấm, kết quả, đối tượng bị tác động, thông báo, đường hoàn tác hoặc hỗ trợ, REQ/F/ĐK/TC. Không tạo nút không có hành vi.

| Luồng bấm thử ưu tiên | Nhánh phải trình diễn |
|---|---|
| UX01 Khám phá → đăng nhập → thảo luận | Đúng đích, không tự gửi. Chủ đề đổi quyền trong lúc đăng nhập |
| UX02 Lập lá số → hỏi → lưu → quay lại sau một tuần | Thiếu giờ, thay phương pháp, nguồn cũ mất quyền, chỉ còn chữ tự viết |
| UX03 Hồ sơ chuyên gia → gói → đặt → chia sẻ | Xem rõ đầu ra, tiền trả cho ai, hủy, hỏi tiếp. Gói thay đổi trước khi xác nhận |
| UX04 Đã gặp → nợ bài → phản ánh → xử lý | Dùng cùng P1 qua ba vai. So sánh với trường hợp giao đủ và trường hợp chuyên gia bị ngưng |
| UX05 Nhập nguồn → rà → duyệt → thu hồi | Xem trước phạm vi đọc và AI riêng, đổi phiên bản, một admin thiếu người xác nhận |
| UX06 Tài khoản bị khóa → hỗ trợ → yêu cầu xóa | Không còn liên kết, vụ việc chưa đóng, không cấp lại quyền trái phép |
| UX07 AI hết lượt hoặc hết ngân sách | Không tạo câu trả lời giả, giữ lối hỗ trợ và cách tiếp tục ngoài AI |

Dùng /spec-prototype cho bản mẫu độc lập. Trình một điểm bắt đầu, cách đổi vai và đặt lại dữ liệu mẫu. Thử desktop và mobile, cả màn hẹp 390 px và trường hợp văn bản dài. Chụp ảnh có mã bước, xem trực tiếp từng màn chính và trạng thái lỗi, ghi người hoặc AI quan sát. Chưa quan sát thì ghi chưa kiểm tra. Không lấy số lần chạy thay kết quả quan sát. Không cần vẽ lại các màn đủ bằng chứng và không thay đổi.

### 8. Nghiên cứu, dữ liệu và kiểm chứng

Dùng /spec-research để kiểm nguồn công khai liên quan trực tiếp tới quyết định. So sánh nền tảng dịch vụ tư vấn, marketplace, sản phẩm chiêm tinh, AI hội thoại và quản trị tri thức. Ưu tiên điều khoản và hướng dẫn chính thức về phạm vi bảo vệ, giao dịch ngoài nền tảng, chứng cứ, hủy, đánh giá, chặn và khiếu nại. Ghi URL, ngày, thị trường, điều áp dụng, khác biệt với CAT và giới hạn. Không sao chép UI hay nội dung. Tách thực tiễn tham khảo, đề xuất CAT và câu hỏi chờ chuyên gia pháp lý Việt Nam về trách nhiệm, dữ liệu, giao dịch, người tiêu dùng. Không kết luận chỉ làm kết nối thì CAT được miễn trách nhiệm.

Duy trì 304 mã Bộ 02. Đối chiếu thêm 12 ca nghiệp vụ trong nhóm 192 với 112 ca và các ca mới trước khi tính tổng. Với từng mệnh đề, ghi dữ liệu giả có ID ổn định, vai, phiên bản, quyền, thời gian, tiền điều kiện, từng bước và kết quả quan sát, tác dụng phụ bị cấm, căn cứ đáp án, cách đặt lại và bằng chứng. Dùng lại mã nếu trùng, chỉ thêm biến thể khi thay đổi rủi ro. Tách độ phủ văn bản, kiểm mô hình, kiểm giao diện giả, thử người thật và nghiệm thu phần mềm. Mọi kết quả sản phẩm chưa chạy ghi NOT RUN.

Đối chiếu ba tệp nguồn Review 09 gồm F-07 v6, sổ KM/D8 và tóm tắt 112 ca với bản mới trong dự án. Xử lý căn cứ nguồn, xung đột dữ liệu, phiên bản và câu hỏi chủ sở hữu theo phần II. Không sửa bộ cũ để khớp kết quả phần mềm. Thiếu người kiểm độc lập thì ghi tên vai trò còn thiếu, phạm vi chưa xác nhận và phần vẫn làm được.

### 9. Thứ tự làm và đầu ra duy nhất cho PO

1. Chốt danh mục phiên bản đọc. Rà ngược RV01..12, DSP-01..24 và các luồng chéo trước. Đối chiếu cả phần đã có để tránh tạo CH trùng.
2. Song song hoàn thiện các phần không phụ thuộc quyết định trong ba nhánh nghiệp vụ, UI/UX và dữ liệu. Dùng phương án giả định có nhãn để thử các lựa chọn còn mở. Không ghi giả định thành PO.
3. Cập nhật sổ quy tắc và vấn đề, sơ đồ trạng thái, ma trận màn hình và hành động, dữ liệu và ca kiểm vào các tài liệu hiện hành. Không nhân bản cùng quy tắc ở nhiều nơi. Mỗi đề xuất mới ghi ảnh hưởng nhóm bàn giao, phần làm thủ công, điều cần Dev ước lượng và điều kiện trước pilot thu phí.
4. Rà độc lập đúng phần thay đổi, gồm các luồng bị ảnh hưởng. Lưu phạm vi, phiên bản, bằng chứng và người rà. Nếu chưa thể kiểm lại, giữ trạng thái mở. Dừng khi phần còn lại cần đúng người quyết, không rà đi rà lại câu chữ.
5. Trả một bản tóm tắt có liên kết tới nguồn, chênh lệch, bản mẫu, sổ ca và danh mục bàn giao. Đầu báo cáo nêu ba rủi ro thực tế lớn nhất, phần có thể trình ngay, phần chờ, lý do, chủ trì và bước tiếp. Tách sẵn sàng trình PO, đã được PO duyệt để Dev đánh giá và đủ phát hành thật.

**Tối đa năm nhóm quyết định trong một lần trình.** Mỗi ý có thể trả lời riêng. Đính kèm đoạn trước và sau, khuyến nghị, hệ quả nếu chọn khác, trạng thái nếu chưa trả lời. Không lấy một câu đồng ý chung làm phê duyệt tất cả.

| Nhóm | Quyết định cần PO | Hướng đề xuất để soạn |
|---|---|---|
| 1 | Mô hình dịch vụ và tiền | Không tích hợp thanh toán trong pilot. So sánh miễn phí giới hạn và trả trực tiếp có điều kiện bảo vệ |
| 2 | Cam kết chuyên gia, tranh chấp, đánh giá và CH-04 | Ghi rõ đầu ra, quyền hỏi lại, đường phản ánh cả khi chưa gặp, tách các thời hạn. Trình phản hồi nội bộ trước khi mở đánh giá công khai |
| 3 | Quyền, dữ liệu người khác, #35, F-12/13 và vận hành hỗ trợ | Chỉ phần cần thiết, có đường xử lý khi khóa, xác định người trực và người thay thế. Không tự bổ nhiệm |
| 4 | CH-03, CH-06, AI, phiên bản, hạn mức và đo lường | Giữ nguyên nguyên tắc trong phần II, tách quyết định phiên bản khỏi quy tắc ngân sách, không duyệt chi |
| 5 | CH-05, F-07, nội dung và chuyên môn F-08 | KM tối thiểu, quyền theo mục đích, người rà phù hợp. Tách phê duyệt hành vi khỏi quyền bài và độ chính xác dữ liệu |

Nếu vượt khả năng quyết trong một lượt, trình trước tối đa năm câu thật sự chặn bước tiếp theo. Đưa phần còn lại vào danh sách chờ có thứ tự. Không gom nhiều chính sách độc lập dưới một ô duyệt. Các nhóm G0..G4 ở phần II là nhóm bàn giao. Riêng G2 phải loại trừ phần dịch vụ thu phí, chế tài và xử lý vụ việc chưa được PO xác nhận. Không chặn nhóm độc lập vì tranh chấp hoặc Golden.

---

## Phần II. Chỉ dẫn chi tiết kế thừa từ Review 10 chưa gửi

Giữ nguyên nội dung tham chiếu bên dưới để Agent có đủ mã, dữ liệu, giới hạn và việc cần làm. Số mục trong phần này dùng nội bộ phần II. Các phát biểu về tài liệu đã đọc và số liệu là ảnh chụp tại thời điểm Review 09. Kiểm lại đúng phiên bản hiện hành trước khi áp dụng.

### 1. Kết luận và mục tiêu vòng này

Review 09 đã đạt mục tiêu quan trọng ở mức mô hình: F-07 bản 6 phân biệt duyệt nội dung với quyền khai thác theo kênh, xác định tác động theo luận điểm, có trạng thái phiên bản, tách kho nguồn và AI nghiên cứu khỏi kho chính thức. Gói bàn giao đã tách ba trạng thái. **Giữ phương án này. Không mở thêm một vòng thiết kế KM tổng thể.**

Căn cứ đã đọc: F-07 v6 (MD5 chuẩn LF `a301ec21c26a7c57b275ea8fd28b94a0`, khớp manifest), sổ KM/D8 (MD5 chuẩn LF `bc946fc34ec3e177d1a5562281061680`), báo cáo 112 ca (`525562f3dabd678c25c6c6bd410cbdec`), CH-06, tổng kết gói ứng viên và manifest gửi kèm; đối chiếu Review 09 (`cd5e39e2b9b9124d3c04955c4f9a456f`) và Bộ 02 gốc. Chưa nhận toàn văn CH-03/04/05 bản hiện hành, 6 bài A, 10 gói B/C, báo cáo R-14/15 toàn văn, fixture cập nhật và các đặc tả khác đúng phiên bản mới nhất. Chưa chạy phần mềm. Không dùng báo cáo AI ĐƯỢC thay duyệt của PO.

Điểm nghẽn hiện tại không còn là thiếu mô hình tri thức mà là **chưa đóng được hàng đợi quyết định và mức phủ nghiệm thu thực tế**:

| Hạng mục | Hiện trạng | Xử lý |
|---|---|---|
| F-01 | Đã duyệt bản 3, chưa Hoàn thành | Giữ baseline; CH-06 xử lý thay đổi riêng |
| F-02..F-14 | Chưa PO duyệt; AI rà văn bản, kết quả có cả full/delta | Trình đúng bản theo nhóm; không đợi mọi điều kiện ra mắt |
| F-07 | R-14 báo 5 Nặng, R-15 ĐƯỢC; 5 dòng sau R-15 chưa rà lại | Một delta chốt rõ ở mục 3, không rà lại toàn bộ vô cớ |
| 112 ca | Báo cáo vẫn 58 đủ, 40 một phần, 5 baseline, 7 chờ, 1 thiếu, 1 hoãn | Đây là phân loại giữ từ tệp cũ; kiểm lại 6 nghi ngờ trong 58 đủ và delta đã sửa. Không tuyên bố tăng phủ |
| Nội dung | 6 bài A nháp đã viết, 10 gói căn cứ B/C chưa viết bài; 0 nội dung xác nhận quyền/duyệt | Trình 6 văn bản thật để quyết từng mục; thu hẹp pilot theo nội dung đủ điều kiện, không dừng giao kỹ thuật của nhóm độc lập |
| Golden | 16 phép kiểm ứng viên mức 3 tạm (không phải 16 ca Golden đã đạt); A2-001 nghi sai | Cách ly oracle đang tranh chấp, không dùng để nghiệm thu; xem mục 5 |
| Phần mềm | 0 ca chạy; wireframe 14 + 14, mô hình 21 là kiểm giả lập riêng | Không tính PASS phần mềm hoặc năng lực AI; chưa chi tiền |

**Bước tiếp theo:** Agent chuẩn bị phiếu quyết định/duyệt đúng phiên bản cho PO theo mục 2 và 6, sửa đúng các điểm có ảnh hưởng hành vi trong mục 3–5, rồi dừng ở bàn giao nghiệp vụ. Không yêu cầu nhiều vòng review chung để đợi tất cả người chuyên môn hoặc làm hết backlog 80 mục. Các phần độc lập đủ điều kiện phải được đưa ra trình duyệt ngay trong cùng gói.

### 2. Năm nhóm quyết định PO — phương án đề xuất

Đây là các lựa chọn để Agent làm bản chốt và trình xác nhận, **không phải giấy duyệt thay PO**. Khi một CH đã được PO duyệt đúng toàn văn, áp CH, cập nhật phiên bản, trình đặc tả chịu ảnh hưởng theo thủ tục. Không ghi mọi tài liệu nháp thành Đã duyệt. Những câu hỏi cần PO do Agent phát hiện thêm gom vào bảng phụ, không tái hỏi điều đã rõ.

#### Nhóm 1 — CH-03 ngữ cảnh và CH-06 hữu ích

- CH-03: giữ nguyên hướng đã chọn ở Review 08/09. Cho hỏi tiếp trong chính phiên với phạm vi consent rõ, không mặc nhiên mở hồ sơ/nhật ký/phiên khác; lần gửi mới kiểm quyền hiện hành kể cả tóm tắt, ngừng dùng dữ liệu mất quyền, nguồn đã thay/thu hồi. Không cố định 6 lượt ngữ cảnh. Trình **nguyên văn và diff** đúng mã `451c80571522cf2e2df084eba108f0f3` nếu không sửa, chưa duyệt nguyên văn chỉ dựa trên báo cáo.
- CH-06: chấp nhận hướng thêm đánh dấu Hữu ích trên bài Khám phá, đo theo **bài + phiên bản hiệu lực**. Một tài khoản có tối đa một lựa chọn trên mỗi phiên bản; có thể bỏ chọn; bản v2 không tự kế thừa lượt của v1. Tổng hợp theo bài phải ghi rõ đây là số lượt theo phiên bản, không giả là số người duy nhất; nếu Phụ lục A yêu cầu người dùng duy nhất thì khử trùng theo đúng định nghĩa đã duyệt. Không cộng chỉ số mới, không hiển thị số công khai, không biến thành bình luận, không dùng lượt làm xác nhận chuyên môn. Trình nguyên văn CH đã bổ sung các biến thể dưới đây và F-14 liên quan.
- Đang xem v1, v2 trở thành hiệu lực hoặc v1 mất quyền ngay trước khi bấm: không tự chuyển lựa chọn sang v2; thông báo tải lại/nội dung không khả dụng tùy quyền. Khách đăng nhập quay về đúng đích còn quyền, không tự đánh dấu. Xóa tài khoản/thu hồi bài phải tuân F-13 và chính sách số liệu; không phát sinh lượt mới trên bản thu hồi, không mặc định sửa ngược mọi báo cáo tổng hợp quá khứ nếu số liệu đã được giữ hợp lệ. Không lộ định danh trong báo cáo.
- Giải B2-01-05 cùng CH-06: đường đọc thông thường mở phiên bản đang hiệu lực có quyền; tham chiếu phiên bản cũ trong lịch sử mở đúng bản nếu chính bản đó còn quyền tra lịch sử theo F-07; bản bị thu hồi/mất quyền không mở và không tự trỏ sang v2. F-06 trả lời mới không dùng v1 đã thay; phần lịch sử còn hợp lệ được phân biệt với lần truy xuất mới. Giữ hợp đồng F-01 đã duyệt, không sửa thân trước CH.
- B2-01-08: CON-01 làm việc trên desktop/điện thoại là yêu cầu có sẵn, **không hoãn cả yêu cầu responsive**. Đưa ca UX/AC ngang tính năng vào hồ sơ chấp nhận, chỉ cần CH nếu bổ sung/sửa điều kiện cụ thể của F-01 đã duyệt. Không thêm một module.

#### Nhóm 2 — CH-04 thông báo lịch và CH-05 KM

- CH-04: chọn đúng một thông báo trung tính cho bên còn lại khi chuyển “Cần kiểm tra”, tái dùng loại thông báo hiện có nếu đã bao phủ sự kiện. Admin thấy việc cần xử lý; lỗi gửi thư không đổi trạng thái, lịch/hạn phản đối hay bàn giao. Không gửi riêng tư trong thư, đường dẫn cũ kiểm lại quyền; retry không tạo thư trùng. Trình CH-04 và bảng sự kiện/người nhận đúng bản `fdabae8cc7676d857e53a806595c8da5` nếu không sửa.
- CH-05: chọn **A về phạm vi KM tối thiểu**. Chọn **B về nơi lưu trữ**: kho file riêng CAT có quản lý + nghiên cứu thủ công với công cụ đã đủ quyền + kho CAT là nơi quyết định khai thác. Không mua SharePoint/NotebookLM, không dùng thư viện EAERA, không thiết kế lưu trữ. Đồ thị tri thức, Rule Builder, auto-sync, cấp vai mới trong app, nghiên cứu từ nhật ký riêng và REQ-48 đều hoãn. Trình nguyên văn CH-05 (`986f07ada0c904323eda400f56826559` nếu không sửa), delta F-07/KM/REQ và mục 3. Việc lựa chọn phạm vi không đồng nghĩa duyệt license hoặc tích hợp.

#### Nhóm 3 — F-07, người rà, 6 bài nhóm A

- Giữ nhãn A — Hướng dẫn và thông tin chung; B — Quy ước và diễn giải chuyên môn; C — Tâm lý và an toàn. Nhóm theo luận điểm; B+C phải đủ phạm vi xác nhận tương ứng. B/C thiếu người xác nhận vẫn nháp; không dùng AI, số lượt thích, tự chờ 24h hay nhãn chuyên gia thay xác nhận.
- **Đề xuất gỡ nghẽn pilot một admin:** PO duyệt danh mục loại nội dung A thuần túy (hướng dẫn thao tác, giới hạn sản phẩm, quyền riêng tư, cách đọc nhãn); một admin được tự biên tập/duyệt editorial loại A rõ ràng trong danh mục này, ghi nhật ký. Các trường hợp mới ngoài danh mục, không rõ nhóm, phát hiện gán sai, hoặc hạ B/C hay bỏ yêu cầu xác nhận luôn cần người khác có thẩm quyền rà phân loại. PO có thể chỉ định người rà phân loại hành chính, không thay người xác nhận chuyên môn. Nếu PO chính là admin/người nhập thì không được tự ký ở vị trí “người rà độc lập” khi quy tắc yêu cầu độc lập. Trình sửa ĐK 0/3/30/31 cho rõ (mục 3); nếu PO muốn mọi bài A có người rà khác thì giữ quy tắc chặt, ghi đây là phụ thuộc vận hành thật.
- Người rà B và C đầu tiên: chưa có. Lập danh sách nhiệm vụ cần mời, tiêu chí chuyên môn và hồ sơ bằng chứng, không tự bịa tên/chọn người hoặc ghi đã đồng ý. Không chờ người này để trình F-07 với dữ liệu giả.
- 6 bài A đã viết nhưng **chưa đưa toàn văn cho PO**. Trình 6 phiếu nội dung KBD-A-01..06 gồm toàn văn, căn cứ sản phẩm, nguồn nếu có, người/công cụ soạn, nhận định có nội dung bên thứ ba hay không, nhóm và quyền từng mục đích. Sau khi đọc, PO ghi quyết định CAT quản lý/sử dụng nội dung tự soạn đúng phạm vi có căn cứ; không mặc định “AI tự viết” chứng minh mọi bản quyền hoặc quyền bên ngoài. Chỉ chuyển nội dung được xác nhận và kiểm tra đủ điều kiện sang bàn biên tập/duyệt; chưa xác nhận thì giữ nháp. Việc duyệt F-07 không tự duyệt sáu bài.

#### Nhóm 4 — F-12 chế tài và quyền dữ liệu

- Tách ẩn nội dung vi phạm, hạn chế tương tác và khóa truy cập; admin chọn phạm vi, lý do, thời điểm bắt đầu/kết thúc. Giữ hai lựa chọn khóa tạm 24 giờ hoặc 7 ngày ở mức **đề xuất**, không tự động nâng mức hoặc phạt theo số báo cáo. Khóa không thời hạn cần lý do, người quyết định và bước xem xét; admin có thể kết thúc trước hạn khi đủ căn cứ và ghi nhật ký. Hết hạn chỉ khôi phục quyền được phép, không tự phục hồi nội dung đã ẩn/xóa hay quyền chia sẻ đã thu hồi.
- Người báo cáo và tác giả là hai đối tượng khác nhau; tác giả thấy lý do xử lý của mình theo phạm vi, người báo không được thấy thông tin riêng của tác giả hoặc người khác. Giữ khách chỉ đọc; báo cáo nội dung với tài khoản đăng nhập là lựa chọn MVP hiện hành cần PO xác nhận nếu vẫn [Đ]. Không tự tạo kênh báo cáo công khai mới. Người bị khóa đã xác minh đọc được kết quả tối thiểu và có đường yêu cầu xử lý dữ liệu của chính mình; không đồng nghĩa được truy cập các chức năng đang khóa, không thêm email khóa riêng ngoài quyết định đã chốt.
- Giao Agent lập bảng tình huống/điều kiện/biện pháp/hủy bỏ/thời hạn/ai thấy lý do/lối xử lý dữ liệu, đủ ca B2-12-01/02/07/08, F-13 liên quan. Chỉ chốt phạm vi nghiệp vụ; cơ chế xác minh/chống lạm dụng do Dev đánh giá.

#### Nhóm 5 — #35 ca 3 và tổ chức hỗ trợ pilot

- Chọn hỗ trợ thủ công có người được giao trực trước khi mở đăng ký thật. Mục tiêu phản hồi trong **1 ngày làm việc** chỉ là mục tiêu vận hành sau khi PO bố trí người, không bảo đảm khôi phục tài khoản trong 1 ngày. PO xác nhận người chính, người thay, kênh nhận yêu cầu và lịch trực; không tự tạo hotline/mailbox hoặc đưa cam kết công khai.
- #35 ca 3 vẫn [B] nếu hết thư, không còn liên kết. Dev cần trình phương án chứng minh chính chủ, lạm dụng liên tiếp, thu hồi quyền truy cập không an toàn, xử lý tài khoản bị hạn chế và đường xóa dữ liệu; không dựa họ tên/ngày sinh/lá số/Tâm sự/mật khẩu gửi qua email/chat. Chỉ cấp quyền sau chứng minh đúng phương thức; nếu chưa có giải pháp an toàn, chưa mở đăng ký thật/luồng hỗ trợ tương ứng. Không chặn việc giao các AC độc lập bằng dữ liệu giả.
- Không thay ngân sách, định mức email, hạn chế tài khoản một cách ngầm; không tự sửa bất kỳ tài liệu đã duyệt trước khi qua CH.

### 3. Delta cuối có mục tiêu (không viết lại F-07)

| ID | Mâu thuẫn hoặc rủi ro có bằng chứng | Yêu cầu đóng |
|---|---|---|
| CAT-R10-01 | F-07 ĐK 0 nói nếu chưa có người rà phân loại thì bài giữ nháp, trong khi ĐK 3 cho một admin tự duyệt bài A; phần gói 6 bài A cũng cho biết toàn bộ đợi rà phân loại. Nếu PO kiêm admin thì “PO rà khác admin” không phải hai người. | Chốt lựa chọn mục 2.3. Phân biệt phân loại A rõ ràng theo danh mục được duyệt với phân loại có rủi ro/hạ nhóm; khi cần độc lập thì ghi đúng hai người, không tự ký. Đổi hành vi phải qua CH-05. |
| CAT-R10-02 | ĐK 27 tách kênh; ĐK 4/16 còn câu “mọi lần dùng mới dùng v2”. ĐK 34 giải khi v1 dừng, nhưng chưa rõ v2 duyệt chỉ có kênh đọc thì AI chọn bản nào. | Chọn một bản hiệu lực nội dung; v2 thay v1 thì **không dùng v1 làm căn cứ mới** chỉ vì v2 không có quyền AI. Kênh bị mất điều kiện dừng, không quay về v1. Bổ sung ca xác nhận: v1 đọc+AI, v2 chỉ đọc; khi v2 duyệt, Khám phá dùng v2, AI không dùng cả v2 lẫn v1 làm căn cứ mới. Khi v2 nháp thì v1 có quyền vẫn dùng được. |
| CAT-R10-03 | Sổ KM/D8 gọi là “tự đủ” nhưng fixture mới chưa có trong JSON; D8-07 khai UNIT-A:v1 đọc có AI không, trái fixture ban đầu đọc+AI, thao tác sau hết quyền của SRC-KM-02 chưa chỉ bài phụ thuộc. D8-08 bước duyệt v2 chưa thiết lập xác nhận B dù v2 chứa B. | Tạo fixture delta có mã riêng, giá trị và trạng thái ban đầu xác định, không ghi đè fixture Bộ 02. D8-07 dùng UNIT-A-READ:v1 (chỉ đọc) với nguồn SRC-KM-02 và thêm đơn vị thứ hai dùng cùng nguồn; D8-08 có bước thử duyệt thiếu chứng cứ bị chặn, bổ sung bản ghi giả REV-01 đúng v2 rồi duyệt thành công. D8-06 phải phục hồi nhóm/cờ chuyên môn đúng trước duyệt lại; D8-12 dùng nháp B riêng thay vì UNIT-B đã khai thác trong ca khác. Tách subcase trạng thái; Dev không phải tự đoán dữ liệu nghiệp vụ. |
| CAT-R10-04 | Sổ 112 ghi F-07 cũ “không hiện tên quản trị” trong B2-07-08; v6 ĐK 22 đã hiện tên và vai. Tệp phân loại vẫn theo mốc trước sửa. | Giữ CSV lịch sử, tạo delta phân loại hiện hành theo phiên bản và mệnh đề; chỉ nâng đủ khi đạt từng vế và phân biệt còn chờ PO. Sửa 6 ca nghi ngờ trong 58 đủ, tách phủ hành vi vs oracle chưa chốt. Không báo 58 ca đã được xác minh đầy đủ. |
| CAT-R10-05 | Manifest xếp F-03/05/09/13/14 “Toàn bộ” có thể trình nhưng báo cáo 40 ca một phần nêu quyền truy cập riêng, bản gốc/tổng kết, xóa và phiên cũ, hạn ngân sách giữa kỳ chưa có ĐK. | Rà **delta các mệnh đề rủi ro**, không đưa cả tính năng vào gói không giới hạn nếu còn mệnh đề ảnh hưởng quyền/dữ liệu. Chỉ ghi “đủ trình” cho phạm vi đã nêu rõ; gói độc lập đi trước. Mục 4 nêu những mệnh đề cần xử lý. Không bắt mọi lỗi đánh số/chữ phải tạo vòng R mới. |

V5/V6 đã thật sự sửa hầu hết vấn đề Review 09; các điểm trên để khóa giao diện nghiệp vụ giữa tính năng, không mở lại kiến trúc. Rà R-15 delta 5 dòng còn lại cùng bản chốt mới và test có thay đổi, ghi hash đúng bản được đọc. Không tự kết luận GO cho tài liệu chưa được rà hoặc chưa cấp của PO.

### 4. Đóng mệnh đề nghiệm thu và quyết định nhỏ còn chặn

**Trước hết sửa số liệu hiện hành:** 58/112 chỉ là nhãn phân loại cũ. Lấy mẫu 32 có 26 khớp, 6 nghi ngờ, 0 phát hiện sai; 26 ca chưa lấy mẫu. Ba nghi ngờ do thiếu vế (B2-06-04/05, B2-11-06), ba do oracle/bước (B2-08-04, B2-09-06, B2-14-03). Không giữ nhãn “Đầy đủ đã xác minh” cho các vế chưa rõ; không tự suy ra 52 đủ bằng phép trừ nếu chưa tái phân loại. Lập bảng đối chiếu trước/sau, ID điều kiện và trạng thái chứng cứ.

Chỉ thêm điều kiện hoặc sửa oracle khi thiếu hành vi thực sự; nếu hành vi đã rõ ở nghiệp vụ, gắn ID điều kiện ổn định (không chép nguyên ca thành AC). Mục có số trùng đặt tên tham chiếu không nhập nhằng, giữ ID đã duyệt.

| Nhóm việc | Mệnh đề/đề xuất cần chốt |
|---|---|
| Quyền & xóa (F-02/03/05/09/13) | U2/admin không mở, sửa, xuất hay tìm marker dữ liệu riêng của U1; đích cũ của ghi chú bị xóa không dùng lại, N2/J2 độc lập vẫn còn; phiên cũ của tài khoản xóa không thể đọc/gửi hoặc tái tạo tài khoản; đối chiếu mất quyền phải dừng đúng mục đích, không tự dùng quyền AI thay quyền đối chiếu; buổi tư vấn và bản tổng kết có tham chiếu C1 bị xóa phải xử lý theo REQ-18/23 và ngoại lệ đã duyệt, không tự thay C2. Quyết định TTL, sao lưu, ngoại lệ pháp lý và thực thi kỹ thuật phải ghi khác điều kiện nghiệp vụ đã chốt. |
| Cộng đồng/chuyên gia (F-03/04/10) | Lọc trước phân trang/số đếm, khách và thành viên không thấy mục riêng/ẩn ngoài quyền, không có tìm kiếm chưa mở trong pilot. Nhãn đề xuất “Chuyên gia tại thời điểm trả lời” với phản hồi hợp lệ từ thời điểm đó, không là xác nhận chuyên môn của CAT và không ngụ ý còn đang cung cấp dịch vụ; nếu người đó bị ngưng thì không tự cho quyền/hồ sơ/đặt lịch mới. Xác nhận nguyên văn nhãn với PO. |
| Lá số/hồ sơ (F-08/09) | Thiếu giờ không tự giả định; giờ không tồn tại cho sửa hoặc tính phần độc lập nếu REQ-21 cho phép, test hai nhánh thay vì áp một nhánh duy nhất. Giờ lặp yêu cầu chọn rõ offset. Đổi hệ nhà không đổi vị trí địa tâm đã tính ở cùng UTC/hệ quy chiếu, sửa dữ liệu sinh tạo bản mới, bài/phiên cũ giữ tham chiếu bản đã dùng. Họ tên gốc và chuẩn hóa tách riêng; Y/Đ/11/22/33 theo phương pháp chờ chuyên môn. Không bắt người dùng nhập họ tên cho đầu ra không cần; màn trống có lối tiếp, không hiện kết quả giả. |
| AI & biên an toàn (F-05/06/11/14) | Hỗ trợ an toàn có đường truy cập kể cả 0 lượt/0 ngân sách; không thay bằng luận giải khi cần hỗ trợ, không phát sinh tác vụ AI tính phí trái hạn mức, không chuyển nhật ký riêng. Khi hai yêu cầu tranh lượt cuối, yêu cầu bị từ chối biết lý do phù hợp; mỗi lần retry tính phí phải kiểm hạn mức còn lại. Lời chuyên gia/tổng kết gốc và kết quả tính gốc không bị AI ghi đè; phần diễn giải có nhãn, không chép dữ liệu đã thu hồi vào bàn giao. |
| Chuyên gia ngưng & lịch (F-10/11) | Đối với B2-11-06, giữ quyết định đã chọn: buổi đã diễn ra còn nợ tổng kết chuyển “Cần xử lý”, giữ bản giao trước, quyền bị khóa; đi đến “Kết thúc không bàn giao” theo quy tắc/48h đã chốt, không tự hoàn tiền. Đối chiếu wording đúng REQ-14/26/50/T-08, không viết lại deadline. Giá lịch đã xác nhận giữ nguyên, lịch mới dùng điều kiện mới; không giao dịch/thu tiền trong pilot. |
| Hạn mức/kỳ chi (F-14) | Lượt người dùng và số lần API khác nhau: một phản hồi thành công = một lượt dù nhiều lần gọi, chi thực ghi mọi lần có phí kể cả lỗi/retry. Nêu rõ ví dụ đã chi chat 35 USD, tổng đã chi 50 USD, hoặc U1 hết 10 lượt là các tình huống khác nhau. **Đề xuất riêng B2-14-04:** hạn mức ngày theo múi giờ Việt Nam; chi vận hành theo tháng Việt Nam, gắn mỗi lần gọi đã được cấp phép/giữ chỗ với kỳ bắt đầu lần gọi; tác vụ đang chạy qua 0h vẫn đối soát/ghi đúng kỳ cũ, không giải giữ chỗ trước khi có kết quả; lần gọi mới tháng sau kiểm ngân sách kỳ mới, không tính lại phí cũ hoặc làm mất chi. Tách kỳ đối soát nhà cung cấp có thể khác, Dev đánh giá khả năng kiểm soát chi phí và trình PO xác nhận. Không đổi 35/15/50 USD hoặc chuyển dự phòng sang chat. |

Bổ sung hành vi cho các mệnh đề khác trong 40 ca nếu chúng thực sự thuộc phạm vi; nếu đã có ở F tương ứng, chỉ gắn chủ/ĐK. Biến thể ngoài pilot (REQ-36, 43, 48...) đánh dấu hoãn có căn cứ, không biến thành yêu cầu mới từ test. Hoàn thiện các fixture có CAN_BO_SUNG cho ca giao Dev (dữ liệu giả), tách source evidence và oracle từ giải pháp lưu trữ. 12 journey liên tính năng, 14 chỉ số và 50 ca AI trong 192 mã còn lại phải có chủ và điều kiện dùng; dữ liệu ứng viên/chờ chuyên môn ghi riêng. Không đặt điều kiện đủ 304 ca chạy mới bàn giao cho Dev.

### 5. Đính chính A2-001 và cổng Golden — lỗi của cả bộ dữ liệu tham chiếu phải được kiểm soát

**Điểm này cần xử lý ưu tiên, không xem như lỗi nhỏ.** Bộ 02 do trợ lý cung cấp trước đây thực sự ghi A2-001 tại 2000-01-01 07:00 Hà Nội = 2000-01-01 00:00 UTC; kinh độ nhiệt đới địa tâm. Giá trị ghi cho Sao Hỏa 267,583333°, Sao Thổ 10,400000°. Hai số tương ứng với 27°35′ Nhân Mã và 10°24′ Bạch Dương. Nếu cung gốc đúng là Bảo Bình và Kim Ngưu, sự lệch là 60° và 30° do gán cung, không phải sai số làm tròn.

Kiểm tra bổ sung ngày 21/12/2026 bởi trợ lý review:
- Thử mở PDF [Astrodienst 2000 theo SRC-02](https://www.astro.com/swisseph/ae/2000/ae_2000.pdf): trang yêu cầu JavaScript, chưa đọc được hàng gốc bằng mắt. Các bản trích của công cụ tìm kiếm chứa ký hiệu cung không nhất quán (kể cả ở các cột khác), **không dùng như bản gốc có thẩm quyền**.
- Đối chiếu bảng [FindYourFate – geocentric ephemeris 2000, 00:00 GMT](https://www.findyourfate.com/astrology/ephemeris/2000.html), hàng Sa 01 tháng 1: Sao Hỏa 27°34′ Bảo Bình; Sao Thổ 10°24′ Kim Ngưu. Nguồn thứ cấp này xác nhận hướng nghi sai cung và giá trị gần 327,57°/40,40°, không chứng minh tính độc lập engine hoặc dung sai. Không dùng nó để thay SRC-02.
- Thử mở truy vấn công khai [JPL Horizons API](https://ssd.jpl.nasa.gov/api/horizons.api) cùng thời điểm, tâm 500@399, OBSERVER, quantity 31 cho 499/699: công cụ không truy xuất được kết quả trong phiên này. Giá trị 327,58°/40,41° do Agent báo vẫn là bằng chứng ứng viên, chưa xác minh raw output của JPL.

| Thiên thể | Pack gốc | Cung ứng viên theo đối chiếu | Giá trị sửa ứng viên nếu giữ phút của bảng pack (chưa phải Golden) |
|---|---:|---|---:|
| Sao Hỏa | 267,583333° | 27°35′ Bảo Bình (nguồn thứ cấp ghi 27°34′) | 327,583333° |
| Sao Thổ | 10,400000° | 10°24′ Kim Ngưu | 40,400000° |

Yêu cầu Agent:
1. Giữ nguyên ZIP/CSV Bộ 02 lịch sử. Gắn **QUARANTINED — oracle nghi sai** cho A2-001 và mọi phép nghiệm thu số phụ thuộc A2-001 (C1, C2, A2-030 cùng UTC, bài/phiên/ảnh dựa trên vị trí). Dùng fixture này cho kiểm chức năng/quan hệ phiên bản chỉ khi dán nhãn giả định không kiểm số hoặc thay bằng fixture giả an toàn. Không chép số sai vào tri thức hay prompt chuẩn.
2. Tạo errata/patch dữ liệu mới có ID nguồn và phiên bản: giá trị cũ, ứng viên mới, lý do, ngày, người thực hiện, trạng thái, raw hàng nguồn + vị trí, raw output JPL/động cơ và tham số, cách đổi cung 0–360°. Đối chiếu thủ công **cả 10 thiên thể**, không chỉ hai cột bị phát hiện: bản trích công cụ có thể đọc sai ký hiệu cung. Không thay giá trị để khớp kết quả của sản phẩm.
3. Người giữ pack/chuyên môn kiểm lại hàng ngày 01/01/2000 00:00 UT thực tế và bộ tính độc lập theo cùng mốc, hệ quy chiếu, apparent/geometric, tâm địa cầu, phiên bản dữ liệu; thống nhất dung sai trước nghiệm thu. Hai web dùng cùng ephemeris không mặc nhiên là hai kiểm độc lập. Nếu chưa có người hoặc raw source, giữ cách ly, không ép “mức 4–5”.
4. Khi có quyết định sửa được xác nhận, phát hành Bộ 02 revision/errata mới, truy vết ca/xuất lại bảng chênh lệch, không xóa mã A2-001; cập nhật fixture C1/C2, A2-030 và các pack/benchmark phụ thuộc. Có thể thêm unit test quy đổi 27°35′ Bảo Bình/10°24′ Kim Ngưu để chống tái phạm ở giai đoạn Dev, không viết code lúc này.
5. 8 ca mặt trời quanh phân/chí và 12 ca hình học nhà có thể giao dưới dạng ứng viên với nguồn và nhãn đúng; 16 phép kiểm mức 3 tạm không phải 16 ca đạt mức 3 chính thức. Golden/CH-02 chờ xác nhận phương pháp và dung sai; các ca Y tiếng Việt và các cách giữ số master chưa thể dùng làm chuẩn. Không gọi dịch vụ trả phí, không lựa thư viện.

Tách luồng làm nội dung: 6 A trình duyệt câu chữ và quyền từng mục đích; 10 B/C là gói căn cứ chờ xem/sửa, chưa phải 10 bài. Nguồn chỉ có quyền rõ SRC-03/SRC-12 không suy ra đủ mọi mục đích; quyền dùng lại còn phải xác nhận phạm vi và bằng chứng. Không kể 10 gói B/C vào nội dung sẵn sàng. Giữ một workstream chuẩn bị nguồn và chuyên môn sau handover, trước pilot thật.

### 6. Gói trình duyệt và chuyển giao theo nhóm

**Không yêu cầu PO trả lời “duyệt hết” qua một danh mục MD5 mà chưa đọc nội dung.** Chuẩn bị một bộ hồ sơ trình duyệt có bản chính xác, mô tả thay đổi, phạm vi đủ/chờ, rủi ro còn lại, các quyết định theo mục 2. Có thể duyệt theo nhóm trong một lần họp/xác nhận, không đợi nhóm khó.

| Nhóm đề nghị trình PO | Phạm vi có thể đánh giá | Phụ thuộc vẫn giữ, không cấp quyền làm thật |
|---|---|---|
| G0 | F-01 baseline đã duyệt — giữ nguyên | CH-06 riêng; Dev đánh giá theo bản được duyệt, không mở pilot thật |
| G1 | F-02 phần độc lập ĐK 1–46, F-03, F-04, F-05, F-09: quyền/đọc/đăng/lưu/hồ sơ theo phạm vi rõ | #35, CH-03, các ca đầu cuối thiếu đối tượng, mệnh đề quyền còn mở phải tách; dùng lá số/nội dung/phiên giả; chỉ duyệt đúng phần đã sửa và có phụ thuộc |
| G2 | F-10, F-11 phần lịch/bàn giao, F-12/F-13 phần độc lập, F-14 phần quy tắc | CH-04, bảng chế tài, khóa/xóa chính chủ, điều kiện chi/kỳ tháng còn đề xuất. Không thực hiện giao dịch, dịch vụ thật hay chi phí |
| G3 | F-07 bản 6 sau delta với CH-05, và F-06 phần không phụ thuộc CH-03/benchmark thật | Nguồn, B/C chưa xác nhận; 6 A chưa duyệt nội dung; dữ liệu giả, không tạo kết nối mô hình thật |
| G4 | F-08 mô tả hành vi sản phẩm và quy tắc chọn phương pháp; phân biệt phần đã chốt và phần oracle | Golden, CH-02, quy ước chuyên môn, A2-001, dung sai. Dev có thể đánh giá kỹ thuật bằng ứng viên có nhãn; không nghiệm thu số hoặc mở tính thật dựa trên oracle nghi sai |

G0..G4 là nhóm trình dự thảo, **không** đồng nghĩa các phần G1..G4 đã đủ duyệt. Nếu nhóm còn chặn quyền/AC cốt lõi, tách phần đủ và phần chờ. Khi PO đồng ý chính xác bản/phạm vi, chuyển vào cột B “đã duyệt nghiệp vụ, giao Dev đánh giá” cùng hash, CH, ngoại lệ/giới hạn, ca [B], người chịu trách nhiệm. Dev quyết solution, thứ tự và kế hoạch triển khai sau bàn giao; Product không viết thay. Nếu chưa có phê duyệt, chỉ giữ A/C, không tự chuyển cột.

**Điểm dừng Product của vòng này:**
1. Phiếu quyết định/duyệt kèm bản chính xác, delta và các quyết định phụ thuộc (không gửi lại 14 spec cho mỗi thay đổi nhỏ).
2. Bảng mệnh đề AC hiện hành và 6 ca mẫu đã sửa, fixture giả dùng được, case/oracle chờ có chủ và điều kiện đóng, A2-001 cách ly + errata ứng viên.
3. Phiếu 6 bài A, kế hoạch mời người chuyên môn và gói B/C chờ; công việc chuyên môn/nguồn/benchmark/real data là track riêng.
4. Manifest một bản, ghi phạm vi rà đúng hash; giữ lịch sử R-14/15, rà delta cuối có tác động, không tạo thêm vòng tổng thể nếu chỉ lỗi chữ. Nợ nhỏ được PO chấp nhận bằng quyết định, không mặc định chấp nhận.
5. Bàn giao nhóm đã được duyệt cho Dev đánh giá; lập danh sách câu hỏi Dev trả lời. **Không trì hoãn nhóm độc lập vì Golden chưa đầy đủ. Không mở pilot thật** khi chưa đủ nguồn/quyền/chuyên môn, kiểm an toàn/bảo mật/pháp lý, benchmark và duyệt chi, nghiệm thu phần mềm.

Giữ nguyên Brief, mã REQ/CON/F/CH/T/VIS đã có, lịch sử và ngân sách. Không /spec-plan, /spec-build, /spec-accept, /spec-release; không sửa mã/khung, chọn giải pháp kỹ thuật, gọi dịch vụ tính phí, dùng dữ liệu thật, commit/push hoặc phê duyệt thay PO. Nếu cần làm việc mới ngoài phạm vi, đưa qua CH và trình riêng.

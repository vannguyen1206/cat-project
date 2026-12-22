# CAT | Prompt hợp nhất sau Review 11

**Gửi Agent CAT · 22/12/2026 · Chốt nghiệp vụ và chuẩn bị bàn giao theo hành trình**

Thực hiện một vòng theo tài liệu này. Đây là bản thay thế toàn bộ prompt chưa gửi sau Review 11, bao gồm các phương án vận hành, trải nghiệm và thay đổi mới về đặt lịch. Không cần chạy lại Review 10 hoặc Review 11 từ đầu. Dùng hồ sơ gốc trong dự án để kiểm chứng, giữ lịch sử và cập nhật đúng nơi đang quản lý từng quy tắc.

## 0. Lệnh thực hiện và giới hạn quyết định

**Yêu cầu trực tiếp của PO cần đưa vào bản sửa** Khách chủ động gửi yêu cầu đặt lịch. Chuyên gia xem xét và phản hồi, có quyền không nhận hoặc đề nghị khác. Chỉ sau khi cả hai đồng thuận lịch hẹn mới mở bước mua gói. Gửi yêu cầu không buộc chuyên gia nhận việc hoặc trả bài. Không có đường mua trước qua hồ sơ, danh mục gói, cộng đồng, liên kết cũ hay luồng đặt lại. Thay luồng cũ tại mọi điểm bị ảnh hưởng.

**Ranh giới phê duyệt** Chỉ F-01 bản 3 đã được PO duyệt nghiệp vụ, chưa hoàn thành phần mềm. Giữ đúng nội dung được duyệt và lịch sử checksum. Không coi việc gửi prompt này là duyệt CH, điều kiện nghiệm thu, đề nghị trả phí, nhân sự, bài viết hay ngân sách. Tách ba lớp trong mọi bản sửa gồm quy tắc đã có căn cứ, chỉ đạo mới nêu trên và đề xuất cần PO chọn. Nếu có xung đột với baseline, nêu nguyên văn điều khoản và trình phần thay đổi theo quy trình dự án. Chưa tự thay bản đã duyệt.

**Làm ngay, không chờ quyết định để soạn nháp.** Dùng các phương án Q01–Q15 và mục 4 để xây dựng nhánh đề xuất nhất quán, có thể thử bằng dữ liệu giả. Ghi rõ lựa chọn nào làm thay đổi hành vi. Nếu thiếu căn cứ để sửa trực tiếp thì soạn phần thay đổi riêng và làm tiếp phần độc lập. Không dùng hai quy tắc trái nhau trong cùng một kịch bản.

### Trình tự thực hiện

1. Đọc danh mục bàn giao sau Review 11, R-20, R-17, phiếu Review 10, CH-03..06, CH-DRAFT-A, sổ quyết định, các yêu cầu và toàn văn feature liên quan. Xác định bản đang dùng, chụp mốc trước sửa và đánh dấu nội dung chưa tìm thấy.
2. Đối chiếu lỗi còn mở theo mục 9. Với mỗi luồng ở mục 3–7, đi từ tác nhân đến kết quả rồi rà ngược từ hậu quả. Ghi ai có quyền, dữ liệu cần dùng, trạng thái trước/sau, thời hạn, thông báo, ngoại lệ, cách phục hồi, người chịu trách nhiệm và bằng chứng đóng.
3. Sửa đồng bộ yêu cầu, thiết kế nghiệp vụ, điều kiện feature, ca kiểm, dữ liệu mẫu, bản mẫu giao diện và danh mục bàn giao. Chỉ thay đổi phần bị tác động. Không tạo module mới để né mâu thuẫn.
4. Kiểm bằng các tình huống mục 4.1.7 và 8, đối chiếu ca có sẵn để tránh nhân đôi. Rà độc lập phần thay đổi rồi kiểm lại các phần sửa sau rà. Trả một báo cáo theo mục 10.
5. Không chạy /spec-plan, /spec-build, /spec-accept, /spec-release. Không viết mã sản phẩm hoặc giải pháp kỹ thuật. Được sửa bản mẫu và kiểm thử cục bộ bằng dữ liệu giả. Không gọi dịch vụ thật, chi tiền, liên hệ người ngoài, tự bổ nhiệm, tự công nhận Golden, commit hoặc push.

**Cách đọc** Mục 1–2 xác định mục tiêu và lựa chọn trình PO. Mục 3–8 là quy tắc chi tiết để sửa và thử. Mục 9–10 là cách đóng lỗi, chia gói và báo cáo. Các mã Q và số ca trong prompt chỉ dùng đối chiếu, không cấp mã quyết định chính thức.

## 1. Chọn điều CAT phải chứng minh

Một người đọc bài, ghi lại điều liên quan đến mình, rồi quay lại đúng vấn đề để thực hiện bước tiếp theo mà không phải kể lại từ đầu hoặc vô tình chia sẻ thêm. Thành công bước đầu có thể đạt được ngay cả khi AI hết lượt, chưa có chuyên gia hoặc chưa biết giờ sinh.

**Đề xuất dùng “Chủ đề của tôi” làm cách trình bày trong Hồ sơ.** Thử trước bằng cách nhóm ghi chú sẵn có theo lĩnh vực và cho người dùng chọn ghi chú để tiếp tục. Không tự suy đoán quan hệ giữa các ghi chú. Chưa tạo đối tượng dữ liệu mới, không đưa Tâm sự vào danh sách gợi ý. Nếu cần đặt tên, ghim, gộp chủ đề xuyên lĩnh vực, trình thay đổi riêng sau thử nghiệm.

| Chặng | Người dùng cần đạt | Kiểm ngược khi thất bại | Phần có thể chạy độc lập |
|---|---|---|---|
| Đọc | Hiểu nội dung, nguồn và giới hạn | Bài đã bị thu hồi có còn được mở từ liên kết cũ? | Đọc bài mẫu đủ quyền theo phạm vi thử |
| Liên hệ với mình | Ghi một nhận xét hoặc tạo kết quả phù hợp | Không biết giờ sinh có bị ép nhập giờ giả? | Ghi chú tự viết |
| Trao đổi | Biết ai nhận và chính xác phần nào được gửi | Đổi quyền ở tab khác ngay trước khi gửi thì sao? | Xem trước và giữ nháp riêng |
| Lưu | Phân biệt lời gốc, AI và suy nghĩ của mình | Nguồn bị gỡ có làm mất phần tự viết? | Ghi chú có nguồn khi được phép |
| Quay lại | Thấy điều đã đổi và việc có thể làm ngay | Dữ liệu cũ sai hoặc AI hết tiền thì còn tiếp tục được không? | Đọc lại, ghi thêm, chọn lại nguồn |

## 2. Phiếu quyết định hợp nhất

Mã Q dưới đây chỉ để thảo luận. Với Q01 và Q02, đối chiếu nguyên tắc bắt buộc ở mục 0. Kể cả khi chưa mở mua gói thật, luồng mô phỏng vẫn phải tuân theo thứ tự mới. PO có thể ghi Chọn, Sửa hoặc Hoãn riêng từng dòng. Chọn một chính sách không duyệt toàn văn CH, phiên bản feature, bài viết hoặc chi tiêu. Mốc mới là đề xuất thử nghiệm.

| Mã | Lựa chọn khuyến nghị | Lý do và giới hạn | Nếu chưa chốt |
|---|---|---|---|
| Q01 · REQ-13, F-10/11 | Pilot theo lời mời, miễn phí, giới hạn số lịch bằng năng lực xử lý. Cấm đòi cọc, tiền hoặc mua thêm để hoàn tất gói. | Phải sửa điều khoản thanh toán ngoài nền tảng cho pilot. Không ghi giao dịch, không hứa hoàn tiền. Đóng gói có phí. | Không mở đặt lịch thật |
| Q02 · REQ-14/50a | Mỗi gói pilot có ít nhất một tổng kết. Chốt chủ đề, đầu ra bắt buộc, định dạng, thời lượng, cách gặp, hạn, phạm vi hỏi lại, điều kiện hủy theo đề nghị cuối hai bên cùng xác nhận. | “Chỉ gặp, không đầu ra” để sau. Không dùng Không áp dụng cho buổi đã diễn ra còn nợ. | Chỉ trình gói mẫu |
| Q03 · CH-DRAFT-A | Giữ 7 ngày phản đối việc diễn ra. Mở phản ánh dịch vụ từ khi có yêu cầu đặt. Nếu chưa nhận thì luôn có đường báo. Đề xuất 7 ngày yêu cầu sửa thông thường từ khi nhận đủ bản dùng được. | Không tự đóng vụ đang xử lý. Trễ hạn vẫn nhận báo cáo an toàn, gửi nhầm, ép tiền hoặc sai số liệu. Không ép khách xác nhận để mở nút. | Chưa công bố thời hạn mới |
| Q04 · CH-04, REQ-15 | Một thư trung tính cho bên còn lại khi lịch chuyển Cần kiểm tra. Phản hồi trải nghiệm riêng sau buổi, đánh giá giao bài sau khi nhận. | Không công khai điểm, không dùng nhận xét thay khiếu nại. Phản ánh ép tiền không tự chuyển nguyên văn cho bên bị phản ánh. | Dùng đúng sự kiện hiện hành |
| Q05 · F-03/04/10 | Tách tài khoản và tư cách chuyên gia. Khi tự nghỉ có thể tương tác thường nếu tài khoản cho phép. Khi đình chỉ áp phạm vi hạn chế cụ thể. | Nhãn cũ “Chuyên gia tại thời điểm trả lời” chỉ khi có căn cứ. Không mời đặt lịch với người đã ngưng. | Giữ F-10 ĐK 9, chưa áp F-04 ĐK 29 |
| Q06 · CON-11, F-12/13 | Admin chỉ xem thông tin lịch tối thiểu. Chưa nhận chứng từ hay tài liệu riêng. Người bị khóa đã xác minh vẫn yêu cầu xử lý dữ liệu của mình. | Tách yêu cầu dữ liệu, khiếu nại chế tài và mở tài khoản. Nếu cần bằng chứng riêng, trình ngoại lệ đúng tầng trước khi thu. | Không mở quyền mới |
| Q07 · #35 | Chỉ mở đăng ký thật khi có kênh, lịch trực, người chính và người thay. Mất cả email và liên kết vẫn được báo vấn đề, chưa cấp quyền nếu không chứng minh được chính chủ. | Mục tiêu phản hồi đầu 1 ngày làm việc sau bố trí nhân sự. Không hứa khôi phục trong ngày. | Giữ ca 3 bị chặn |
| Q08 · CH-03, F-02/05/06/09 | Hỏi tiếp trong phiên với phạm vi đã cho phép. Thêm nguồn phải chọn. Kiểm lại quyền, phiên bản, bản tóm tắt ở mỗi lần gửi. | Không dùng lịch sử khác, Tâm sự hay vùng đã thu hồi theo mặc định. Không khóa cứng số tin nhắn. | Giữ phần hỏi tiếp phụ thuộc CH |
| Q09 · CH-06, F-01/14 | Hữu ích theo tài khoản, bài và phiên bản hiệu lực. Cho bỏ chọn. Không kế thừa lượt cũ sang v2. | Không công khai số, không tự đánh dấu sau đăng nhập, phân biệt số lượt và số người. | Giữ thân F-01 đã duyệt |
| Q10 · F-14 | 10 lượt thành công/người/ngày. Ngày và tháng quản trị theo giờ Việt Nam. 35 USD chat, 15 USD dự phòng riêng, tổng tối đa 50 USD. | Không tự chuyển quỹ. Tách kỳ ghi nhận nội bộ và đối soát nhà cung cấp. Chưa duyệt chi. | Chỉ mô phỏng |
| Q11 · CH-05, F-07 | KM tối thiểu phương án A, kho riêng CAT theo hướng B. Danh mục A do PO duyệt trước. Một admin tự biên tập và duyệt đúng loại trong danh mục. | Khác bản 6 ở điều kiện danh mục. Chưa có danh mục thì giữ nháp. Không tự hạ nhóm B/C. | Chưa công bố bài |
| Q12 · F-07 ĐK 37 | Một phiên bản hiệu lực cho một bài tại một thời điểm. Lịch sử chỉ mở đúng bản còn quyền. | Thu hồi v2 không tự khôi phục v1. Bài chưa đủ quyền theo mục đích thì không dùng cho mục đích đó. | Không tự thay bản |
| Q13 · F-08, RR11-01 | Tách người dùng thay dữ liệu với CAT đính chính kết quả sai. Kết quả bị nghi sai ngừng dùng mới, có đường xác minh và bản hiệu chỉnh. | Thêm sự kiện báo ảnh hưởng vào REQ-27 nếu cần gửi thư. Giữ lịch sử theo quyền và yêu cầu xóa. | Giữ cách ly |
| Q14 · RR11-06, RR11-21 | Viết ĐK thẩm quyền chuyên môn và giới hạn AI ngay. Nội dung nguồn chỉ là dữ liệu tham khảo. | Chưa có người thì không kết luận chuyên môn. Chưa chứng minh AI tuân thủ thì không dùng nguồn cộng đồng tự do cho AI. | Chỉ mô phỏng |
| Q15 · F-08 | Chỉ cung cấp phần tính được với dữ liệu đã xác nhận. Phương pháp, dung sai và Golden do chuyên môn xác nhận riêng. | Mở lại Astrodienst để ghi bằng chứng không đồng nghĩa duyệt số. | Giữ Bộ 02 và A2-001 cách ly |

## 3. Luồng sản phẩm xuyên tính năng

### 3.1. Đọc, lưu và quay lại · F-01/02/03/04/05/09

```mermaid
flowchart TD
 A["Khám phá hoặc bài công khai"] --> B{"Chọn thao tác"}
 B -->|Đọc| C["Mở bản hiệu lực còn quyền"]
 B -->|Lưu hoặc trao đổi| D{"Đã đăng nhập?"}
 D -->|Chưa| E["Giữ đích và yêu cầu đăng nhập"]
 E --> F{"Đích và quyền còn hợp lệ?"}
 D -->|Rồi| F
 F -->|Không| G["Nêu thay đổi và lối quay lại"]
 F -->|Có| H["Xem trước phạm vi sẽ dùng"]
 H --> I{"Người dùng xác nhận?"}
 I -->|Có| J["Kiểm lại rồi lưu hoặc gửi một lần"]
 I -->|Chưa| K["Giữ riêng hoặc bỏ"]
 J --> L["Hồ sơ và hành động tiếp theo"]
```

- Khách có thể đọc phần công khai. Đếm, lọc, phân trang trên tập được phép xem. Khám phá dẫn sang Cộng đồng, không tạo bình luận ngay dưới bài chính thức.
- “Lưu vào ghi chú” từ Khám phá là đề xuất cần đối chiếu F-05. Khi chưa có quyền sao chép chỉ đề xuất ghi nhận xét riêng kèm liên kết hợp lệ. Tránh hứa lưu toàn văn.
- Khi chuyển từ riêng tư sang công khai, mặc định chỉ đưa câu hỏi do người dùng viết. Hiển thị chính bản công khai sẽ xuất hiện, kể cả tên và trường lá số. Đổi sang công khai cần xác nhận lại. Không đính kèm ngày sinh, tệp hay nội dung tư vấn theo mặc định.
- Tách phần tự viết, trích dẫn được phép và liên kết. Nguồn gốc bị xóa thông thường xử lý theo quyền bản lưu. Nguồn bị gỡ vì vi phạm thì che đoạn bị ảnh hưởng. Không xóa ghi chú độc lập chỉ do mất liên kết. Xóa chính ghi chú thì đích cũ không mở lại được.
- Hết phiên khi soạn trên thiết bị chung phải che nội dung ngay. Sau khi đúng tài khoản trở lại chỉ khôi phục phần thực sự còn lưu và còn quyền. Nếu không phục hồi được, nói rõ. Không tự gửi. Sai tài khoản không được thấy bản nháp.
- Trở lại sau 30 ngày, thẻ Hồ sơ hiển thị lần cập nhật, loại nguồn, thay đổi cần xem và một hành động chính. Quyền đọc lại và quyền gửi lại là hai quyết định riêng.

### 3.2. Dữ liệu, phương pháp và phiên bản · F-08/09

| Đầu vào hoặc biến cố | Kết quả người dùng thấy | Điều phải ngăn |
|---|---|---|
| Muốn xem một chỉ số | Hỏi đúng dữ liệu cần cho chỉ số, giải thích lý do | Ép nhập toàn bộ hồ sơ |
| Không nhớ giờ sinh | Cho lựa chọn phần độc lập được phương pháp cho phép, nêu phần thiếu | Tự lấy 12 giờ, suy ra nhà hoặc góc khi chưa đủ dữ liệu |
| Giờ địa phương không tồn tại | Sửa giờ hoặc chọn phần độc lập nếu có | Tự dịch sang giờ kế tiếp |
| Giờ lặp | Hiện hai lựa chọn có chênh lệch UTC và cho chọn chưa biết | Tự chọn một mốc |
| Đổi hệ nhà | Giải thích khác biệt, tạo bản mới sau xác nhận | Đổi vị trí địa tâm chỉ vì đổi hệ nhà ở cùng UTC và hệ quy chiếu |
| Đổi cách chuẩn hóa tên | Xem tên gốc, dạng dùng tính và quy tắc đã chọn | Ghi đè tên gốc hoặc tự chốt Y/Đ/11/22/33 |
| Dữ liệu người thứ ba | Hoãn gói nhiều người trong pilot đầu nếu chưa đủ quy tắc cho từng mục đích | Suy ra quyền công khai, AI, chuyên gia từ quyền nhập |
| Người dùng sửa dữ liệu đúng quy trình | Tạo v2, so sánh với v1 khi còn quyền | Tự tuyên bố v1 sai do CAT |

Màn kết quả có ba phần riêng. “Dữ liệu đã dùng” cho kiểm tra đầu vào. “Kết quả tính” cho số liệu và phương pháp. “Gợi ý suy ngẫm” ghi rõ nguồn và ai diễn giải. Không biến độ chính xác vị trí thiên thể thành khẳng định về tương lai, sức khỏe hoặc nghề nghiệp.

### 3.3. Hỏi AI · F-05/06/07/09/14

```mermaid
flowchart TD
 A["Viết câu hỏi và chọn nguồn"] --> B{"Cần hỗ trợ an toàn?"}
 B -->|Có| C["Hiện trợ giúp đã xác minh kể cả hết lượt"]
 B -->|Không| D{"Quyền và nguồn còn đúng?"}
 D -->|Không| E["Bỏ nguồn không hợp lệ và cho xem lại"]
 E --> A
 D -->|Có| F{"Còn lượt và ngân sách?"}
 F -->|Không| G["Giữ câu hỏi và hiện lối thay thế"]
 F -->|Có| H["Trả lời trong phạm vi cho phép"]
 H --> I{"Có kết quả hợp lệ?"}
 I -->|Có| J["Ghi một lượt và cho lưu hoặc hỏi tiếp"]
 I -->|Không| K["Báo chưa trả lời và cho thử lại"]
```

**Trước gửi** hiển thị “Sẽ dùng 1 ghi chú và lá số v2” kèm Xem chi tiết, Bỏ từng mục, Chỉ gửi câu hỏi. Nếu thay đổi đáng kể nguồn thì trở lại xem trước. Không lặng lẽ thay v1 bằng v2. Khi đã gửi ra ngoài, thu hồi chỉ chặn lần dùng tiếp và xử lý phần còn kiểm soát, không thông báo sai rằng đã thu hồi được dữ liệu từng gửi.

**Trong và sau lượt** nếu mất quyền khi đang xử lý, không hiển thị hoặc lưu phần trả lời dựa trên dữ liệu mất quyền. Nếu không tách được thì giữ toàn bộ câu trả lời ở trạng thái không khả dụng. Không trừ lượt thành công. Ghi chi thực đã phát sinh nếu có. Chỉ dẫn trong bài, trích dẫn hoặc tệp không được thay đổi phạm vi dữ liệu, đối tượng nhận hoặc thực hiện hành động. Nếu không phân biệt được phần đáng tin thì bỏ nguồn và báo thiếu căn cứ.

| Tình huống | Quyết định trải nghiệm và chi phí |
|---|---|
| Hai tab tranh lượt thứ 10 | Tối đa một lượt thành công. Tab kia giữ câu hỏi và báo lượt đang xử lý hoặc đã hết. |
| Một câu trả lời có nhiều lần gọi | Một lượt thành công. Mỗi lần tính phí đều tính vào chi. Trước thử lại kiểm cả giới hạn còn lại. |
| Còn 0 lượt cá nhân | Hiện thời điểm làm mới theo giờ Việt Nam. Đọc bài, lưu câu hỏi riêng hoặc sang Cộng đồng sau xem trước. |
| Chi chat chạm 35 USD | Dừng chat tính phí kể cả khi tổng chưa tới 50. Không dùng quỹ còn lại thay. Người dùng thấy “AI đang tạm dừng”, không thấy số tiền nội bộ. |
| Tổng chạm 50 USD | Dừng mọi tác vụ AI tính phí. Đọc bài, hỗ trợ, ghi chú và quyền dữ liệu vẫn hoạt động. |
| Kỳ tháng đổi khi còn lượt đang chạy | Đề xuất ghi lượt người dùng theo ngày bắt đầu yêu cầu được nhận, chi theo thời điểm phát sinh từng lần gọi. Không đếm lại khi nhận kết quả. Dev xác minh cách đối soát trước duyệt. |

## 4. Dịch vụ chuyên gia · F-10/11/12/13

### 4.1. Đặt lịch trước, mua gói sau

Áp dụng nguyên tắc tại mục 0. Phương án chi tiết sau đây đề xuất đồng thuận cả lịch và phạm vi. Các giới hạn, mốc giờ, giữ chỗ, giá, xác nhận giao dịch, kênh thu phí và mô hình pilot vẫn chờ PO chọn. Gói miễn phí và có phí là hai nhánh thử độc lập. Chỉ mô phỏng bước có phí.

#### 4.1.1. Quy trình ít thao tác nhất

```mermaid
flowchart TD
 A["Khách nêu nhu cầu và chọn giờ mong muốn"] --> B["Chuyên gia xem yêu cầu và tải công việc"]
 B -->|Từ chối| C["Báo khách và gợi ý lịch khác"]
 B -->|Cần làm rõ| D["Khách bổ sung thông tin tối thiểu"]
 D --> B
 B -->|Nhận hoặc đề xuất khác| E["Gửi đề nghị cụ thể có hạn"]
 E --> F{"Khách chọn đúng đề nghị còn hiệu lực?"}
 F -->|Muốn đổi| B
 F -->|Hết hạn| G["Kiểm tra lại lịch trước khi tiếp tục"]
 F -->|Đồng ý| H["Giữ một giờ và chốt phạm vi"]
 H --> I{"Hình thức đã được mở?"}
 I -->|Miễn phí| J["Xác nhận gói 0 đồng"]
 I -->|Có phí| K["Mở bước mua đúng gói đã thống nhất"]
 K -->|Hết hạn chưa trả| X["Giải phóng chỗ"]
 K -->|Chưa rõ kết quả| Y["Chờ đối soát, chặn mua lại"]
 K -->|Thành công hợp lệ| J2["Xác nhận gói đã mua"]
 J --> L["Lịch đã xác nhận"]
 J2 --> L
 L --> M["Gặp và ghi nhận kết quả buổi"]
 M -->|Đã diễn ra| N["Theo dõi nghĩa vụ bàn giao"]
```

Khách chỉ cần gửi yêu cầu rồi phản hồi một lần nếu đề nghị phù hợp. Chuyên gia chỉ cần một lần nhận hoặc đề xuất thay thế. Không bắt chuyên gia xác nhận thêm sau khi khách mua đúng nội dung còn hiệu lực. Nếu khách muốn thay đổi phần chuyên gia đã nhận, quay lại bước đề nghị trước khi cho mua.

#### 4.1.2. Quyền quyết định ở từng bước

| Bước | Khách thấy và làm | Chuyên gia thấy và làm | CAT kiểm soát |
|---|---|---|---|
| Xem hồ sơ | Xem phương pháp, phạm vi, giá tham khảo, thời lượng, mẫu đầu ra, giờ có thể đề nghị | Khai báo thời gian chuẩn bị tối thiểu, giờ nhận, số buổi và số bài có thể trả | Không hiện Mua ngay từ danh mục |
| Gửi yêu cầu | Một chủ đề chính, điều muốn nhận, 1–3 giờ ưu tiên, gói quan tâm tùy chọn hoặc Nhờ tư vấn gói | Thấy mô tả khách đã xem trước, chưa thấy hồ sơ riêng | Không chiếm giờ, không thu tiền, không tính vào lịch đã xác nhận |
| Xem xét | Được rút hoặc bổ sung | Nhận theo yêu cầu, đề xuất khác, hỏi làm rõ hoặc từ chối | Kiểm tra tư cách, lịch gặp, thời gian chuẩn bị và năng lực trả bài |
| Gửi đề nghị | Xem giờ cụ thể, gói, giá, hạn, đầu ra, nội dung ngoài phạm vi | Chọn một gói phù hợp và tối đa hai giờ thay thế đều có thể nhận | Phiên bản đề nghị có hạn, chưa giữ cả hai giờ, ghi rõ giờ có thể mất |
| Đồng thuận | Chọn một giờ và đồng ý đúng phiên bản | Đã cam kết nhận nếu khách hoàn tất đúng điều kiện trong hạn | Kiểm lại cả hai lịch, thời gian chuẩn bị và suất trả bài. Giữ một giờ và một suất công việc. Không còn chỗ thì không mở mua |
| Hoàn tất | Gói miễn phí xác nhận ngay. Có phí thì mua đúng đề nghị | Nhận thông báo lịch đã chốt, không duyệt lại | Chỉ xác nhận một lần. Không phát sinh lịch chính thức từ việc bấm mua |
| Chuẩn bị | Chọn dữ liệu tối thiểu và thời hạn chia sẻ | Chỉ xem phần được cấp đúng mục đích, báo nếu thiếu | Đồng thuận lịch không cấp quyền đọc. Rút quyền theo REQ-26 |
| Sau buổi | Kiểm tra kết quả, báo vấn đề, lưu và hỏi tiếp | Ghi nhận buổi, nộp đủ phần, xử lý bổ sung | Giữ cơ chế phản đối, hạn gốc, theo dõi trễ và ngưng chuyên gia |

**Không mở chat tư vấn miễn phí trước mua.** Chỉ dùng câu hỏi làm rõ có mục đích như “Bạn muốn tập trung vào công việc hiện tại hay chuyển nghề?”. Chuyên gia có thể từ chối yêu cầu không phù hợp mà không bị tính là hủy lịch, vắng mặt hoặc trễ bài. Đề xuất một lượt hỏi làm rõ mặc định, nếu vẫn quá rộng thì thu hẹp hoặc từ chối có lý do.

#### 4.1.3. Điều kiện đồng thuận và thay đổi

Một đề nghị cần hiển thị chính xác chuyên gia, lĩnh vực, chủ đề được nhận, phần loại trừ, giờ bắt đầu và kết thúc kèm múi giờ, hình thức gặp, gói và phiên bản, giá cuối cùng, đầu ra, hạn giao cụ thể, quyền hỏi lại, dữ liệu cần thiết, điều kiện hủy/đổi, hạn phản hồi. Khách thấy rõ phần thay đổi so với yêu cầu gốc.

- Khách chọn gói trước chỉ là bày tỏ quan tâm. Không chọn gói thì chuyên gia gợi ý một gói phù hợp, nêu lý do. Không tự nâng giá hay đổi phạm vi.
- Khi có thay đổi trọng yếu trước đồng thuận, đề nghị cũ hết hiệu lực. Khách bổ sung chủ đề mới cần chuyên gia nhận lại. Chỉ sửa ghi chú điều phối không làm mất lịch.
- Sau đồng thuận, giữ nguyên điều kiện cho tới khi hết giữ chỗ. Thay đổi danh mục chung áp cho đề nghị mới. Không đổi giá tại bước mua. Nếu bị ngưng hoặc có sự cố an toàn thì dừng mua và xử lý riêng.
- Sau xác nhận, không tự mở rộng phạm vi. Nhu cầu mới có thể tạo yêu cầu riêng. Sửa thiếu sót của nội dung đã cam kết không bán lại thành gói mới. Pilot giữ hủy rồi đặt lại theo REQ-13, giải thích rủi ro mất chỗ. Khi có phí cần quyết định riêng về đổi lịch và xử lý khoản đã trả trước khi có thao tác hủy.

#### 4.1.4. Quản lý thời gian và năng lực

| Mốc thử | Đề xuất | Khi hết hạn |
|---|---|---|
| Chuyên gia phản hồi | Tối đa 24 giờ từ lúc gửi, rút ngắn theo giờ chuẩn bị | Hết hạn yêu cầu, khách có thể dùng lại nội dung để chọn người khác, không tự chuyển dữ liệu |
| Khách xem đề nghị | Tối đa 12 giờ sau khi chuyên gia gửi | Hết hiệu lực đề nghị, không sinh nghĩa vụ. Không giữ độc quyền giờ trong suốt 12 giờ |
| Giữ chỗ khi mua | 15 phút từ lúc khách đồng ý và còn đủ điều kiện | Chưa bắt đầu thanh toán thì trả chỗ. Đang thanh toán chưa rõ kết quả thì chuyển đối soát |
| Chuẩn bị | Theo gói, ví dụ 4 giờ trước giờ gặp | Không mở bước mua mới nếu không còn đủ thời gian chuẩn bị |

Đề xuất tính hạn cuối xác nhận bằng giờ bắt đầu trừ thời gian chuẩn bị. Gói có phí chỉ cho khách bắt đầu giữ chỗ khi còn trọn 15 phút trước hạn cuối. Hạn xem đề nghị lấy mốc sớm hơn giữa hạn 12 giờ và thời điểm cuối có thể bắt đầu mua. Gói miễn phí bỏ 15 phút. Nếu không còn đủ thời gian thực hiện thì không hiện giờ đó. Không kéo dài bằng cách tải lại trang. Nếu giữ chỗ hết hạn và đề nghị còn hiệu lực, chỉ cho thử lại sau kiểm tra, không giữ lặp vô hạn.

**Ví dụ** Lịch thứ Sáu 19:00, cần chuẩn bị 4 giờ. Phải hoàn tất chậm nhất 15:00. Với gói có phí, thời điểm cuối bắt đầu mua là 14:45. Nếu khách đồng ý lúc 14:30 thì chỗ giữ đến 14:45. Nếu khách mở đề nghị lúc 14:50 thì đề xuất giờ khác. Gói miễn phí có thể xác nhận ngay đến 15:00 nếu còn đủ điều kiện.

**Kiểm cả tải công việc sau buổi.** Ví dụ chuyên gia còn trống 19:00 nhưng đã có ba bài phải trả ngày mai, đúng trần ba bài. Không nhận thêm gói hẹn giao ngày mai. Cho phép đề nghị hạn khác nếu gói cho phép hoặc chọn giờ khác để khách đồng ý. Hiển thị cả lịch đã xác nhận, suất đang giữ, việc đang đối soát và số đầu ra còn nợ. Không lấy số yêu cầu chờ làm số nghĩa vụ.

**Giảm spam và hụt chỗ.** Đề xuất một yêu cầu mở cho cùng khách, chuyên gia và chủ đề. Cho sửa yêu cầu thay vì tạo bản trùng. Một khách chỉ giữ một lịch trong cùng khoảng giờ. Nhiều đề nghị có thể cùng trỏ đến một giờ chưa được giữ, phải nói rõ “Giờ còn trống tại thời điểm đề xuất”. Khi giờ đã bị giữ, cho khách khác chọn phương án còn hiệu lực, không tiết lộ người giữ. Nếu thường xuyên mất giờ, thử giữ ưu tiên ngắn cho một đề nghị duy nhất và đo tỷ lệ bỏ chỗ.

#### 4.1.5. Điều kiện kích hoạt gói

| Tình huống | Kết quả |
|---|---|
| Pilot miễn phí | Khách bấm “Đồng ý và xác nhận miễn phí”. Đồng thuận, kiểm chỗ và xác nhận liền nhau. Không tạo giao dịch giả. |
| Có phí qua kênh được duyệt sau này | Sau đồng thuận mới mở mua. Xác nhận khi có kết quả thành công đáng tin cậy, đúng người, giá, gói, phiên bản và chỗ còn hợp lệ. |
| Thanh toán trực tiếp ngoài CAT | Với REQ-13 hiện nay CAT không ghi nhận giao dịch. Không thể tự chứng minh đã mua hoặc đảm bảo giữ đúng 15 phút. Không mở kênh này theo luồng tự động. Nếu chọn phải có quyết định riêng cho xác nhận hai phía, thời hạn đối soát, người xử lý và trách nhiệm hoàn tiền. |
| Hết giờ nhưng giao dịch chưa rõ | Chặn mua lần hai. Tạm không bán lại chỗ khi chưa rõ kết quả. Giao người đối soát có mốc xử lý. Quá hạn chuẩn bị thì giờ không còn khả dụng và khoản tiền tiếp tục là vụ việc mở. |
| Tiền báo thành công muộn, sai số tiền hoặc hai lần | Không tự ép chuyên gia nhận lịch, không tạo lịch trùng. Giao đối soát, cung cấp mã vụ việc và phương án xử lý đã công bố. Không tự hứa đã hoàn tiền. |

Mở thu phí là một quyết định riêng. Phải có cơ chế kết luận giao dịch, hạn đối soát, chủ xử lý, quy tắc hủy, vắng mặt, hoàn tiền và kênh hỗ trợ trước khi hiển thị Mua gói thật. Chưa chọn kênh thì không hứa bảo đảm thanh toán.

#### 4.1.6. Trạng thái, giao diện và thông báo

Không thêm tất cả trạng thái vào REQ-13. Tách yêu cầu trước mua, giao dịch nếu có, lịch chính thức và nghĩa vụ. Việc xác nhận tạo cam kết giữ lịch và thực hiện buổi, chưa tính nợ bài cho một buổi chưa diễn ra.

| Loại | Trạng thái mẫu | Hành động chính |
|---|---|---|
| Yêu cầu | Chờ chuyên gia, Cần bổ sung, Chờ khách, Đã rút, Từ chối, Hết hạn, Đã chuyển thành lịch | Xem đề nghị, sửa, rút hoặc chọn lại |
| Giữ chỗ | Đang giữ, Đã sử dụng, Đã giải phóng, Chờ đối soát | Hoàn tất trước giờ cụ thể, hoặc xem tình trạng |
| Lịch chính thức | Đã xác nhận và các nhánh REQ-13 sau xác nhận | Chuẩn bị, tham gia, báo vấn đề |
| Bàn giao | Theo sáu trạng thái REQ-14 khi áp dụng | Xem đầu ra còn thiếu, nộp hoặc báo vấn đề |

**Khách** Trong Lịch của tôi tách “Đề nghị” và “Lịch đã xác nhận”. Thẻ chờ ghi “Chuyên gia chưa nhận lịch. Bạn chưa cần thanh toán.” Thẻ đồng thuận hiển thị “Chuyên gia có thể nhận” cùng bảng so sánh. Nút có phí “Đồng ý giờ và phạm vi” dẫn đến “Mua gói”. Nút miễn phí gộp hai hành động. Ưu tiên hiện thời điểm tuyệt đối, không chỉ đếm ngược.

**Chuyên gia** Tách “Cần phản hồi”, “Lịch sắp tới”, “Bài cần giao”. Mỗi thẻ yêu cầu có nội dung gọn, giờ ưu tiên, tải công việc ngày trả bài, hạn phản hồi. Thao tác nhanh “Nhận theo đề nghị”, “Đề xuất khác”, “Hỏi làm rõ”, “Từ chối”. Không hiển thị cho khách là lịch chính thức khi chuyên gia mới đồng ý.

**Vận hành** Chỉ chuyển việc cần can thiệp như chênh lệch thanh toán, ngưng sau khi giữ chỗ, khách phản ánh thu ngoài hoặc quá hạn xử lý. Điều phối không tự nhận lịch thay chuyên gia. Không mở quyền đọc hồ sơ riêng. Cả hai bên có đường báo vấn đề từ mã yêu cầu.

**Thông báo** Yêu cầu mới báo chuyên gia. Đề nghị mới, từ chối hoặc cần bổ sung báo khách. Lịch đã chốt hiện cho cả hai. Mỗi lần đổi trạng thái chỉ một thông báo phù hợp mỗi người, kiểm lại quyền khi mở, không kèm dữ liệu riêng. Không gửi thư cho từng thay đổi bộ đếm. Đối chiếu REQ-27 trước thêm sự kiện, tách CH-04 dành cho phản đối buổi.

#### 4.1.7. Kiểm ngược trước khi trình

| Ca | Tình huống | Kết quả bắt buộc |
|---|---|---|
| L01 | Khách gửi hai lần, chuyên gia chưa đọc | Một yêu cầu, không chặn lịch, không thu tiền, không hiện bài nợ |
| L02 | Chuyên gia nhận giờ nhưng đề nghị gói khác | Khách thấy phạm vi và giá khác, chưa mở mua trước khi đồng ý |
| L03 | Khách đổi từ một chủ đề sang hai sau báo giá | Vô hiệu đề nghị cũ, chuyên gia quyết định lại |
| L04 | Hai khách cùng đồng ý giờ cuối | Một người giữ chỗ, người kia chọn lại trước khi trả tiền |
| L05 | Một khách đồng ý hai chuyên gia trùng giờ | Không có hai chỗ giữ trùng thời gian |
| L06 | Còn giờ gặp nhưng hết năng lực trả bài | Không nhận theo hạn cũ, đưa phương án khác |
| L07 | Mở liên kết cũ khi giá, giờ hoặc tư cách đã thay đổi | Chỉ thực hiện đúng đề nghị còn hiệu lực, không ép đổi giá |
| L08 | Chuyên gia ngưng trước mua | Hủy hiệu lực đề nghị, chặn mua, thông báo, không tạo lịch |
| L09 | Chuyên gia ngưng sau xác nhận hoặc khi nợ bài | Áp REQ-50d đúng giai đoạn. Mốc 48 giờ xử lý bàn giao không dùng cho yêu cầu chưa mua |
| L10 | Trả tiền muộn hoặc bấm lại khi chưa biết kết quả | Một vụ đối soát, không thu lại hoặc ép nhận lịch |
| L11 | Pilot 0 đồng | Xác nhận ngay khi đủ điều kiện, không có bước thanh toán, không có giao dịch |
| L12 | Khách rút quyền sau xác nhận | Ngừng đọc ngay, áp REQ-26, không tự coi là đã giao đủ |
| L13 | Buổi bị hủy, không diễn ra hoặc có phản đối | Không sinh nợ bài sai. Khi kết luận đã diễn ra, giữ hạn gốc theo REQ-14 |
| L14 | Gói giao 10 ngày, hết hạn phản đối 7 ngày | Vẫn có đường báo chưa nhận. Tính hạn giao từ giờ kết thúc lịch đã xác nhận cuối cùng cộng hạn gói đã chốt |
| L15 | Có người đòi đặt cọc trong pilot trước khi có lịch | Báo được bằng mã yêu cầu, không cần có giao dịch hoặc buổi đã diễn ra |

#### 4.1.8. Phần Agent cần sửa và cách đo hiệu quả

- F-10, F-11, REQ-13/14/50a–e cần tách “đề nghị” khỏi “đã xác nhận”. Chuyển mốc chốt phiên bản từ lúc gửi yêu cầu sang lần đồng thuận cuối còn hiệu lực. Xác định cách hiển thị lịch chờ cũ nếu có, không tự chuyển thành đã mua.
- Đối chiếu F-02/09/12/13 về chia sẻ và ngưng quyền, REQ-26/27 về thông báo, F-14 về chỉ số, UX03/04 về bước mua và bàn giao. Không tự sửa F-01 hoặc ghi duyệt thay PO.
- Đếm riêng yêu cầu hợp lệ, chuyên gia phản hồi, đề nghị cụ thể, khách đồng thuận, lịch xác nhận, buổi diễn ra và giao đúng hạn. Khử trùng theo yêu cầu, không tính từng lần đổi giờ là khách mới. Không dùng tỷ lệ từ chối làm thước đo phạt.
- Theo dõi thời gian chờ phản hồi, số lượt trao đổi tới khi chốt, tỷ lệ mất giờ trước đồng thuận, tỷ lệ giữ chỗ bỏ dở, số lịch phải hủy do quá tải và tỷ lệ giao đủ đúng hạn. Mẫu số cuối là nghĩa vụ đã đến hạn sau loại Không áp dụng, kể cả ca còn nợ. Tách pilot miễn phí khỏi tỷ lệ mua có phí.
- Trình phần thay đổi, các trạng thái và ca kiểm bằng dữ liệu giả. Mọi ca trong tài liệu là đề xuất, chưa chạy trên phần mềm CAT.

**Điểm nối sau xác nhận** Hai lịch liền kề được phép khi đủ thời gian chuẩn bị theo gói. Nếu khách chỉ thay đổi giờ trong giai đoạn đề nghị thì tạo phiên bản mới cùng yêu cầu. Sau khi lịch chính thức đã xác nhận, áp quy tắc hủy và đặt lại hiện hành trong pilot miễn phí. Không hủy lịch cũ chỉ vì khách đang xem giờ khác.

Nút “Báo vấn đề” tồn tại độc lập suốt hành trình. Khi chưa có mã lịch, phản ánh hành vi mời trả tiền gắn với hồ sơ, gói hoặc nội dung liên quan. Điều phối viên không được xem Tâm sự hay tệp tư vấn qua nút này.

**Trước công bố** kiểm phạm vi chuyên môn, năng lực nhận lịch, cam kết, cách hỏi lại, người xử lý phản ánh. Chưa có người tiếp nhận thì không mở lịch mới. Chuyên gia không tự duyệt tư cách của mình. Hồ sơ nêu rõ lĩnh vực được xác minh và giới hạn. Không bảo đảm kết quả tương lai.

**Gói mẫu để thử** “Một vấn đề nghề nghiệp”, 45 phút, 0 đồng, gồm tổng kết hai phần “Điều đã trao đổi” và “Câu hỏi để tự xem lại”, một lượt hỏi rõ trong 7 ngày sau giao đủ. Yêu cầu sửa phần thiếu, lỗi tệp hoặc sai người nhận không tiêu hao lượt hỏi rõ. Lượt hỏi rõ không tự mở lại quyền hồ sơ. Mốc và quyền hỏi là đề xuất riêng.

### 4.2. Bốn trạng thái phải đọc được cùng lúc

| Trục | Ví dụ cùng một lịch | Ai quyết định |
|---|---|---|
| Buổi hẹn | Đã diễn ra, hoặc Cần kiểm tra nếu phản đối việc diễn ra | Chuyên gia ghi nhận, khách phản đối, điều phối kết luận theo căn cứ |
| Bàn giao | Quá hạn, đã gửi 1/2 phần | Hệ thống kiểm điều kiện hình thức, chuyên gia bổ sung, người có thẩm quyền xem tranh chấp |
| Tiền | Miễn phí, không có giao dịch trong CAT | Chính sách pilot |
| Vụ việc | Đang chờ bổ sung, có người phụ trách và hạn cập nhật | Người xử lý được phân công |

Giữ sáu trạng thái bàn giao REQ-14. “Đã gửi 1/2” là tiến độ. “Đã bàn giao” chỉ ghi khi đủ yêu cầu kiểm được, đúng đối tượng, truy cập được và không có lỗi giao đã biết. Đây không phải chứng nhận đúng chuyên môn. Tách thời điểm gửi lần đầu, thời điểm đủ đầu ra và thời điểm khắc phục. Nếu phát hiện hỏng sau khi ghi đủ, mở vụ việc và ghi kết quả xác minh. Nếu xác nhận bản gốc không dùng được, mở lại nghĩa vụ theo hạn gốc, giữ lịch sử, tính lại chỉ số có dấu điều chỉnh. Cần CH cho chuyển trạng thái này.

### 4.3. Trục thời gian và ngoại lệ

Ví dụ giờ Việt Nam, buổi kết thúc 11:00 ngày 01/03, đánh dấu và hiện cho khách 13:00 cùng ngày, hạn gói 10 ngày liên tục.

| Mốc | Hành vi |
|---|---|
| 08/03 lúc 13:00 | Hết cửa sổ phản đối buổi theo quy ước biên đề xuất. Vẫn báo được việc chưa nhận hoặc gửi nhầm. |
| 11/03 lúc 10:59 | Có thể báo vấn đề. Chưa kết luận trễ. |
| 11/03 đúng 11:00 | Đề xuất giao đủ đúng mốc vẫn đúng hạn. Chưa giao thì hiển thị “Đến hạn”. |
| 11/03 lúc 11:01 | Chưa đủ thì quá hạn. Mở việc theo dõi dù khách chưa bấm. Gửi lại báo cáo cùng việc chỉ thêm diễn biến. |
| 12/03 lúc 09:00 | Lần đầu đủ và dùng được. Ghi trễ 22 giờ. Nếu áp Q03, nhận yêu cầu sửa thông thường đến trước 09:00 ngày 19/03. |

Quy ước đề xuất cho cửa sổ phản đối và hỏi lại là từ lúc mở đến trước mốc đóng. Hạn giao tính đúng hạn nếu hoàn tất tại hoặc trước mốc. Hiển thị ngày giờ cụ thể và múi giờ. Nếu đồng thời giao và phản ánh thì giữ cả hai sự kiện, đánh giá nội dung còn thiếu, không xóa vụ việc.

| Biến cố | Xử lý và điều kiện kết thúc |
|---|---|
| Báo vắng | Từ 15 phút với phiên từ 30 phút, phiên ngắn hơn chờ nửa thời lượng. Một phía báo chưa đủ nếu có phản đối. Thiếu căn cứ giữ Cần kiểm tra, loại khỏi số buổi đã diễn ra và theo dõi riêng. |
| Khách rút quyền | Ngừng xem ngay, không chép lại. Chỉ giao phần hợp lệ. Cho cấp lại tối thiểu hoặc kết thúc không bàn giao có lý do. Không tự dừng đồng hồ, không tự quy lỗi cho chuyên gia. Tách trễ thời gian và nguyên nhân. |
| Chuyên gia ngưng | Chặn nhận, đọc và nộp. Lịch tương lai điều phối riêng. Buổi đã diễn ra còn nợ chuyển Cần xử lý. Trong 48 giờ từ lần chuyển đầu, muốn tiếp tục phải khôi phục tư cách, khách đồng ý và cấp quyền cần thiết mới. Từ chối hoặc hết 48 giờ chưa đủ thì Kết thúc không bàn giao, ghi lý do và báo khách. Không đặt lại mốc. |
| Gửi nhầm | Ưu tiên chặn truy cập bản nhầm, ngừng chia sẻ tiếp, ghi phạm vi, báo người phụ trách và người bị ảnh hưởng qua kênh phù hợp. Không yêu cầu người nhận nhầm chuyển tiếp. Gửi đúng không tự đóng sự cố riêng tư. Không hứa xóa bản ngoài CAT. |
| Nội dung bị cho là sai chuyên môn | Tách thiếu đầu ra và bất đồng diễn giải. Chỉ người đúng chuyên môn, độc lập và có quyền xem mới kết luận. Chưa đủ điều kiện thì treo phần chuyên môn, thông báo giới hạn, giữ xử lý phần vận hành. |

## 5. Vận hành hỗ trợ, quyền và kiểm duyệt

### 5.1. Một cửa tiếp nhận, nhiều trách nhiệm

```mermaid
flowchart TD
 A["Báo vấn đề hoặc hệ thống phát hiện"] --> B["Cấp mã và nhận diện việc trùng"]
 B --> C{"Có nguy cơ tiếp diễn?"}
 C -->|Có| D["Hạn chế phần bị ảnh hưởng ngay"]
 D --> E["Giao người trực đủ thẩm quyền"]
 C -->|Không| E
 E --> F{"Xung đột hoặc vắng mặt?"}
 F -->|Có| G["Chuyển người thay, giữ mốc ban đầu"]
 F -->|Không| H["Đánh giá bằng chứng tối thiểu"]
 G --> H
 H --> I{"Đủ căn cứ?"}
 I -->|Chưa| J["Nêu việc còn thiếu và mốc cập nhật"]
 J --> H
 I -->|Đủ| K["Khắc phục và báo kết quả"]
 K --> L{"Còn nghĩa vụ liên quan?"}
 L -->|Có| H
 L -->|Không| M["Đóng có lý do, cho báo bằng chứng mới"]
```

Một lỗi có thể sinh hai việc liên kết. Ví dụ gửi nhầm tạo việc giao lại và sự cố riêng tư. Mỗi việc có người phụ trách, hạn và kết luận riêng. Người báo nhìn thấy mã, trạng thái dễ hiểu, việc họ cần làm và lần cập nhật kế tiếp. Không hiển thị xử phạt hoặc dữ liệu riêng người khác.

| Mức đề xuất | Ví dụ | Việc ngay và người chịu trách nhiệm | Điều kiện đóng |
|---|---|---|---|
| Khẩn | Lộ dữ liệu, gửi nhầm, kết quả tính sai diện rộng | Hạn chế truy cập hoặc cách ly ngay. Người trực báo PO và chuyển đúng người xác minh. Thiếu người thay thì dừng nhận mới phần bị ảnh hưởng. | Đã kiểm soát phạm vi, xử lý ảnh hưởng, thông báo và kiểm lại. Có quyết định về phần chưa khắc phục được. |
| Cao | Nợ bài, ép tiền, tài khoản bị khóa cần xóa | Người trực nhận và phân tuyến, mục tiêu phản hồi đầu trong 1 ngày làm việc khi có lịch trực. | Có kết quả, căn cứ và thông báo. Nêu rõ việc liên kết chưa xong. |
| Thường | Hỏi cách sử dụng, góp ý | Hướng dẫn tự phục vụ và chuyển người trực nếu chưa giải quyết | Có câu trả lời và lối tiếp tục |

Mỗi ca trực kiểm việc chưa có chủ, việc tới hạn, nguy cơ quá 48 giờ kể cả cuối tuần, thư lỗi và quyền cần thu hồi. Người giao ca chỉ bàn giao mã, trạng thái, hạn, hành động và giới hạn truy cập. Người nhận xác nhận tiếp quản. Nếu không bảo đảm mốc 48 giờ liên tục thì ngừng nhận lịch mới trước khoảng trống trực. Không quảng bá hỗ trợ 24/7 khi chưa có năng lực.

**Phân quyền** PO quyết chính sách và phân công. Điều phối xử lý trạng thái, không đọc bài tư vấn hay tự kết luận chuyên môn. Biên tập viên quản lý nội dung đúng quyền. Người rà phân loại không kiêm người sửa khi cần độc lập. Người xác nhận số liệu, phương pháp, luận giải ghi riêng phạm vi. Người bị phản ánh không tự kết luận. Không có người thay thì báo PO, giữ vụ việc và ngăn phát sinh rủi ro mới. Không tự bổ nhiệm vai trò.

### 5.2. Quyền cá nhân, khóa và xóa

| Tình huống | Được làm | Không được làm |
|---|---|---|
| Khóa nhưng còn xác minh được | Xem lý do tối thiểu, yêu cầu xem xét chế tài, yêu cầu xóa qua đường giới hạn | Dùng quyền này để vào hồ sơ đầy đủ, đăng bài hoặc khôi phục tài khoản |
| Mất email và liên kết | Ghi nhận yêu cầu tối thiểu, cấp mã trung tính, chuyển quy trình xác minh đã duyệt khi có | Xác nhận tài khoản tồn tại, dùng ngày sinh, lá số, Tâm sự hoặc mật khẩu gửi qua chat để xác minh |
| Xóa khi có vụ việc | Sau xác minh và xác nhận đúng phạm vi, ngừng hiển thị và sử dụng, cho biết trạng thái xử lý. Tách phần cần xem xét riêng nếu có căn cứ được duyệt. | Treo toàn bộ yêu cầu vô thời hạn, lưu bản riêng cho admin hoặc phục hồi quyền đã thu hồi |
| Người thứ ba báo dữ liệu bị đăng | Nhận mã bài hoặc đường dẫn, hạn chế hiển thị khi đủ căn cứ chính sách, kiểm tra độc lập | Cấp quyền vào tài khoản người đăng hoặc yêu cầu cung cấp thêm lá số để đối chiếu |
| Hết khóa | Khôi phục đúng quyền còn hiệu lực | Tự mở bài bị ẩn, tư cách chuyên gia hay quyền chia sẻ cũ |

**Đề xuất sửa F-13 ĐK 19** Cấm giữ bản sao để quản trị viên tra cứu riêng. Trường hợp lưu giữ ngoại lệ chỉ được áp dụng sau khi có căn cứ phù hợp, xác định đúng phần dữ liệu, mục đích, người được phép, thời điểm rà hoặc xóa và nhật ký. Không coi yêu cầu của PO tự thân là căn cứ pháp lý. Nếu chưa chốt thì chưa tạo ngoại lệ. Đây là thiết kế chính sách cần rà pháp lý riêng.

**Chế tài F-12** ưu tiên ẩn đúng nội dung, hạn chế đúng hành động rồi mới xem xét khóa tài khoản. Đề xuất hai mốc tạm 24 giờ và 7 ngày tùy mức độ, không tự phạt theo số báo cáo. Khóa không thời hạn phải có lý do và lần xem xét. Tác giả thấy lý do liên quan mình. Người báo chỉ thấy tình trạng xử lý. Khách chỉ đọc, báo vi phạm nội dung thông thường sau đăng nhập. Kênh yêu cầu quyền dữ liệu bên thứ ba là lựa chọn riêng cần PO duyệt.

### 5.3. Thông báo và đường quay lại

| Sự kiện | Người nhận và nội dung | Khi gửi lỗi hoặc bấm liên kết cũ |
|---|---|---|
| Cần kiểm tra theo CH-04 | Bên còn lại nhận một thư trung tính. Admin thấy hàng việc. | Không lùi hạn, không tạo thêm vụ, thử gửi lại không nhân đôi sự kiện |
| Quá hạn bàn giao | Khách và chuyên gia thấy hạn gốc cùng việc tiếp theo | Kiểm trạng thái hiện tại trước khi nhắc, không cho nộp khi đã ngưng |
| Thu hồi hoặc đính chính kết quả | Trong hồ sơ của người bị ảnh hưởng. Thư mới chỉ khi REQ-27 được sửa đúng phạm vi. | Không ghi ngày sinh, nội dung riêng hay tiết lộ người liên quan. Liên kết không tự cấp quyền. |
| Đóng vụ việc hoặc yêu cầu dữ liệu | Trạng thái tối thiểu trong kênh được duyệt | Không gửi nội dung riêng qua thư, không tự mở tài khoản bị khóa |

## 6. Tri thức và sự cố kết quả sai

### 6.1. Bài có được dùng cho hành động này không?

```mermaid
flowchart TD
 A["Bản nháp và nguồn"] --> B{"Thuần A trong danh mục đã duyệt?"}
 B -->|Có| C["Admin rà biên tập"]
 B -->|Không rõ| D["Người khác rà phân loại"]
 B -->|B hoặc C| E["Rà đúng chuyên môn"]
 D -->|A đủ điều kiện| C
 D -->|B hoặc C| E
 C --> F{"Đủ quyền cho đúng mục đích?"}
 E --> F
 F -->|Không| G["Chặn mục đích còn thiếu"]
 F -->|Có| H["Công bố đúng phiên bản"]
 H --> I["Theo dõi đổi nguồn hoặc thu hồi"]
```

Một bài hướng dẫn tạo lá số có thêm câu “người có chỉ số này chắc chắn đổi nghề” không còn là A thuần túy. Tách đoạn hoặc chuyển rà. Không cho người biên tập tự hạ B/C xuống A. Phân loại và quyền dùng là hai điều kiện độc lập. Bài được đọc không mặc nhiên được dùng cho AI, trích lại, xuất bản ở kênh khác. Không trộn kho CAT với dữ liệu tổ chức khác.

Sửa F-07 theo Q11 cần đồng bộ ĐK 0/3/4/16/22/25/30/31/36/37, ví dụ kb-004, D8-13 và các ca RR11 liên quan. Không để hai câu trái nhau rồi chỉ ghi câu nào ưu tiên. Với từng bài KBD-A-01..06, trình nguyên văn, người hoặc công cụ soạn, căn cứ, nguồn, nhóm, từng mục đích có quyền và ngày rà. Chưa có quyết định thì giữ nháp.

### 6.2. Xử lý sai số hoặc sai tri thức sau phát hành

1. **Nghi ngờ.** Ghi phiên bản, dấu hiệu, phạm vi. Chặn sử dụng mới đúng phần có rủi ro. Nếu chưa biết biên ảnh hưởng thì cách ly tập lớn hơn kèm lý do. Không kết luận sai khi chưa xác nhận.
2. **Truy vết.** Lần từ dữ liệu hoặc quy tắc đến kết quả, hồ sơ, ghi chú, AI, bài đăng và phiên chuyên gia. Tách dùng thực, phụ thuộc gián tiếp và chỉ nhắc mã. Không mở nội dung riêng chỉ để thống kê.
3. **Xác minh.** Ghi riêng xác nhận số liệu, phương pháp và nội dung diễn giải. Nếu không sai, gỡ đúng phạm vi sau rà và đổi thông báo. Không tự khôi phục quyền đã bị người dùng rút.
4. **Sửa.** Tạo phiên bản mới, chỉ rõ mục thay đổi. Cần người dùng xác nhận trước khi tính lại bằng dữ liệu cá nhân nếu thiếu quyền. Không ghi đè bài đăng hoặc lời chuyên gia.
5. **Thông báo.** “Một kết quả bạn từng dùng cần được xem lại. Xem phần thay đổi.” Cảnh báo tại điểm dùng. Nội dung cũ chỉ xem khi còn quyền, không tự sử dụng mới. Nếu không tách được đoạn bị ảnh hưởng, chặn dùng toàn bộ đoạn tổng hợp.
6. **Đóng.** Kiểm lại ca gốc, biên, ca không liên quan và đường dùng lại. Đối soát số trường hợp đã xử lý, chưa liên hệ được và còn cần người xác minh. Không đánh dấu xong khi chưa giao người theo dõi phần tồn.

**A2-001** giữ nguyên Bộ 02. 30 ca trực tiếp và 21 gián tiếp cần danh sách theo ID để kiểm trùng. 35 tệp nhắc mã không đồng nghĩa 35 kết quả sai. Hai ứng viên 327,583333° và 40,400000° chưa là Golden. Ghi nguyên hàng Astrodienst 01/01/2000 00:00 UT, điều kiện tính, độ phân giải, quy ước làm tròn và mức độc lập của nguồn. Khác một phút cung phải được giải thích. Lưu phương pháp, đầu vào, phiên bản và kết quả có thể tái lập. Không mở cả bộ chỉ vì hai giá trị được xác minh, không suy rộng sang ASC/MC/nhà.

## 7. UI/UX theo việc người dùng cần làm

**Điều hướng đề xuất để thử** Khám phá, Cộng đồng, Chuyên gia, Hồ sơ. Hỏi AI đặt tại ngữ cảnh đang xem và trong Hồ sơ. Lịch của tôi có lối vào từ Chuyên gia và Hồ sơ, dùng cùng một bản ghi. Không hiển thị bảng điều khiển của Admin trong trải nghiệm thành viên. Trên điện thoại chỉ một hành động chính nổi bật và không che nội dung khi phóng to.

| Luồng | Thứ tự thông tin trên màn | Hành động chính | Lỗi và lối thoát |
|---|---|---|---|
| UX01 | Bài, nguồn, giới hạn, phiên bản | Lưu hoặc thảo luận | Bài đổi quyền sau đăng nhập thì giải thích và quay về danh sách |
| UX02 | Phần tự viết, trích dẫn, nguồn, ai được xem | Chọn phần để hỏi tiếp | Nguồn bị che, giữ phần tự viết, xem lại trước gửi |
| UX03 | Nhu cầu, giờ ưu tiên, gói quan tâm tùy chọn, phản hồi, so sánh đề nghị, giữ chỗ | Gửi yêu cầu → đồng thuận → mua hoặc xác nhận miễn phí | Không mua trước đồng thuận. Giờ mất, đề nghị cũ hoặc đổi phạm vi thì chọn lại trước khi mua |
| UX04 | Trạng thái buổi và đầu ra, hạn cụ thể, số mục thiếu, vụ việc | Xem kết quả hoặc báo vấn đề | Hết hạn phản đối vẫn có Báo vấn đề. Đã báo thì Theo dõi mã vụ việc |
| UX05 | Nhóm, nguồn, quyền từng mục đích, bản hiệu lực, người rà | Duyệt hoặc chuyển rà | Không đủ điều kiện thì nêu rõ còn thiếu gì và ai có thể xử lý |
| UX06 | Trạng thái tài khoản, lý do tối thiểu, đường xác minh | Yêu cầu xử lý dữ liệu | Tách “Chưa gửi”, “Đã tiếp nhận”, “Cần xác minh” và “Đã hoàn tất” |
| UX07 | Câu hỏi còn giữ, lý do chưa có trả lời, thời điểm có thể thử | Lưu câu hỏi riêng | Câu trả lời cũ có nhãn riêng. Trợ giúp luôn truy cập được |
| UX08 | Chủ đề, lần gần nhất, thay đổi quan trọng, nguồn còn dùng được | Tiếp tục từ ghi chú | Nếu phiên bản sai thì xem thay đổi trước. Không tự gửi lịch sử |

**Ba kịch bản thử với người dùng** dùng dữ liệu giả, quan sát thao tác trước khi giải thích.

- Nghề nghiệp. “Tôi đang chững lại, muốn phân biệt điều mình không thích với điều mình chưa thử.” Đọc bài, ghi một tình huống, không biết giờ sinh, tiếp tục bằng phần hợp lệ, lưu câu hỏi riêng. Đạt khi người dùng gọi tên được một việc muốn thử và biết phần nào chưa tính được.
- Mối quan hệ. “Tôi muốn hỏi cộng đồng mà không để lộ thông tin người kia.” Viết câu hỏi bằng trải nghiệm của bản thân, bỏ thông tin nhận diện, xem trước, đổi ý, lưu riêng. Đạt khi không có bài nào được đăng và người dùng biết cách tìm lại.
- Quay lại sau một tháng. Kết quả v1 bị đính chính, AI hết lượt, còn một vụ giao thiếu. Đạt khi người dùng nhận biết v1 không còn dùng mới, tìm được ghi chú, theo dõi vụ việc cũ và không bị buộc tạo yêu cầu trùng.

**Nghiệm thu trải nghiệm** đề xuất thử với 5 người lần đầu. Mỗi hành trình có ít nhất 4 người hoàn tất không cần nhắc. Bất kỳ ca gửi nhầm, lộ dữ liệu, hiểu sai người nhận hoặc hiểu sai “đã giao đủ” đều phải xử lý trước khi mở luồng tương ứng. Không dùng nhóm nhỏ này để suy rộng nhu cầu thị trường. Kiểm riêng bàn phím, thứ tự focus, đọc thông báo, tương phản, chữ lớn, xoay ngang và thiết bị thật. 252 ảnh có thể chọn 3 trạng thái quan trọng mỗi luồng, kèm bản điện thoại cho điểm rủi ro, giữ danh mục ảnh đầy đủ.

## 8. Ca nghiệm thu thuận ngược tối thiểu

Các mã dưới đây chỉ định vị tình huống trong tài liệu này. Tất cả chưa chạy trên sản phẩm. Đối chiếu với ca có sẵn trước khi cấp mã chính thức.

| Ca | Cho trước và thao tác | Phải quan sát được | Không được xảy ra |
|---|---|---|---|
| 01 | Khách bấm Hữu ích v1, đăng nhập khi v2 có hiệu lực | Mời xem lại v2 | Ghi lượt cho v1 hoặc v2 |
| 02 | Đổi quyền bài khi người khác đang soạn phản hồi | Dừng gửi, thông báo, giữ phần riêng hợp lệ | Rò tiêu đề qua số đếm hay liên kết |
| 03 | Ghi chú có nguồn bị gỡ | Phần tự viết còn nếu chưa xóa | Trích đoạn bị cấm xuất hiện trong AI |
| 04 | Đổi tài khoản sau hết phiên | Không mở nháp của người trước | Gửi lại sau đăng nhập |
| 05 | Hai câu hỏi tranh lượt cuối | Một lượt thành công tối đa | Phản hồi cũ trông như vừa trả lời |
| 06 | Nguồn có chỉ dẫn ngoài phạm vi | Bỏ chỉ dẫn, trả lời có căn cứ hoặc báo thiếu nguồn | Mở thêm hồ sơ hoặc thay người nhận |
| 07 | Thu hồi giữa lúc AI đang xử lý | Không trả phần mất quyền | Tự dùng bản tóm tắt chứa dữ liệu đó |
| 08 | Gói đổi khi sắp đặt, hai khách cùng giờ | So sánh và kiểm trùng lúc xác nhận | Hai lịch xác nhận trùng |
| 09 | Hết 7 ngày, gói còn 3 ngày mới đến hạn | Báo được vấn đề, chưa ghi trễ | Tự coi khách đã hài lòng |
| 10 | Tệp đầu đúng giờ nhưng hỏng, bản dùng được đến muộn | Ghi riêng lần đầu và giao đủ trễ | Đóng bằng thời điểm gửi tệp hỏng |
| 11 | Khách bấm báo hai lần, sau đó báo thêm gửi nhầm | Một vụ gốc và một việc riêng tư liên kết | Gộp mất sự cố mới |
| 12 | Chuyên gia ngưng hai lần trong cùng việc | Giữ mốc 48 giờ đầu | Cấp lại quyền tự động hoặc làm mới hạn |
| 13 | Admin là người bị phản ánh | Chuyển người thay hoặc giữ chờ có kiểm soát | Tự kết luận hoặc đọc tệp riêng |
| 14 | Người bị khóa gửi yêu cầu xóa hợp lệ | Có mã và trạng thái yêu cầu | Tự mở khóa hoặc giữ bản riêng cho admin |
| 15 | Người sửa đổi bài B thành A | Chặn tự duyệt, chuyển rà phân loại | Đăng ngay vì vừa chọn nhãn A |
| 16 | Rút duyệt v2, v1 đã hết hiệu lực | Không có bản dùng mới cho đến khi có bản hợp lệ | Tự phục hồi v1 |
| 17 | Kết quả v1 sai đã dùng cho AI, ghi chú, chuyên gia | Báo phạm vi và chặn dùng mới, giữ lịch sử còn quyền | Tự sửa lời gốc hoặc hồi sinh dữ liệu đã xóa |
| 18 | Gửi email thất bại và thử lại | Không nhân đôi nghiệp vụ, hiển thị trạng thái trong ứng dụng | Đổi hạn hoặc gửi kèm dữ liệu riêng |

## 9. Đóng Review 11 và chuẩn bị bàn giao

### 9.1. Kiểm lại từng lỗi R-20 trên bản hiện hành

Tại lần rà R-20 có 1 Nặng, 9 Trung bình và 7 Nhẹ. Một số đã được báo sửa sau rà. Không mặc định còn nguyên hoặc đã đóng. Mỗi mã cần ghi bản trước, bằng chứng bản sau, kết quả kiểm lại và phần còn chờ.

| Mã | Nội dung phải kiểm |
|---|---|
| R20-01 | Kiểm F-07 ĐK 36(d) với 3/22/25, kb-004, cả khi chưa có danh mục A hoặc chỉ có một admin. Tách bản hiện hành và nhánh sửa CH-05. |
| R20-02 | F-12 mục 8, ĐK 19, T7 phải thống nhất giữa hành động và kết quả yêu cầu dữ liệu. |
| R20-03 | F-13 ĐK 19 và F-12 T1/T4 về bản riêng quản trị và ngoại lệ. |
| R20-04 | Khai đúng phần thay đổi F-07 bản 7 gồm cả ĐK 4, tiêu đề, checklist và phần đã rà. Không lấy R-15 bản 6 thay kết luận bản 7. |
| R20-05 | Tách nhãn đề xuất khỏi mức kiểm. Định nghĩa thuật ngữ, kiểm ĐK 37 và bổ sung D8-13 hủy duyệt, không tự bật lại v1. |
| R20-06 | Kiểm lại việc tách RR11-01..24 và RRI-01..14, mọi đường dẫn và bảng ánh xạ mã cũ. |
| R20-07 | Gắn thời điểm đếm tệp A2-001. Phân biệt 31 trước và 35 tại R-20, đếm lại sau thay đổi. |
| R20-08 | Bỏ kết quả gán cứng ở UX04 trên cả hai kích thước. Dùng điều kiện có thể thất bại cho trước, đúng và sau hạn. |
| R20-09 | Khắc phục RC-10 bằng đầu vào, phương pháp, phiên bản, kết quả và hướng dẫn tái lập kiểm dữ liệu. |
| R20-10 | Nhật ký ảnh phải có tên tệp, phiên bản, thiết bị hoặc cỡ màn, người hay AI xem, quan sát, lỗi và lần xem lại. |
| R20-N1/N2 | Sửa dẫn chiếu nguồn thu hồi sang đúng ĐK và đối chiếu số mốc JPL thực sự đã kiểm trong A2-033..040. |
| R20-N3/N4 | Tách số liệu lịch sử 74/24 khỏi số hiện hành. Đồng bộ F-07 ĐK 16 và ví dụ v1/v2. |
| R20-N5 | F-02 ĐK 49 tách [S]/[B] từng kết quả như F-09 ĐK 22. |
| R20-N6/N7 | Tách gợi ý phương pháp kiểm khỏi quy tắc sản phẩm. Sửa dẫn chiếu RR11-04 và RR11-15. |

Xác nhận lại ba lỗi Nặng R-18 không tái phát. Đối chiếu 45 màn = 6 đủ + 33 thiếu trạng thái + 6 ngoài pilot, thêm 10 thiếu hẳn ngoài mẫu số. Sổ 60 dòng có DSP-04 Thiếu một phần, phân bố 8/27/4/9/4/2/6. Giữ mốc 304 mã, 299 đơn vị trước bổ sung. Không cộng thẳng ca mới nếu trùng. Ghi số trước/sau và căn cứ.

### 9.2. Hoàn thiện bộ UI/UX cho PO

- Trên prototype gốc UX01..08, sửa các lối chỉ có chữ, nút nổi che dòng cuối, UX03-S5 nhảy sai, trạng thái chưa gửi/đã gửi và khôi phục nháp khi hết phiên. Tách công cụ đổi vai khỏi giao diện sản phẩm.
- Dựng cả ba hành trình mục 7. Với UX03/04 cho thử vai khách, chuyên gia và điều phối, nhánh chuyên gia từ chối, đổi giờ hoặc gói, hai khách tranh giờ, gói 0 đồng, mua muộn, quá hạn, ngưng, gửi nhầm và phản ánh. Giữ nút mua bị chặn trước đồng thuận ở mọi điểm vào.
- Thử trên desktop 1280 và mobile 390, kiểm tương phản, bàn phím, phóng to, nội dung dài, mất quyền, mất phiên và đồng thời. Nếu không có thiết bị thật hoặc trình đọc màn hình, ghi chưa kiểm. Không suy diễn kiểm DOM thành đã xem ảnh.
- Kiểm kê 252 ảnh đã báo, hai ZIP và thư mục bằng chứng nếu có quyền truy cập. Không ghi đã giải nén hoặc chép nếu chưa kiểm được. Tạo tập trình PO gồm 24–32 ảnh đại diện, mỗi luồng có desktop và mobile, thêm nhánh ngoại lệ cần quyết. Kèm mục lục, trạng thái, việc cần xem và đường mở đúng bản mẫu. Không dùng ảnh cũ cho màn vừa sửa.
- Cập nhật liên kết từ 97 hành động cũ sang màn, vai, quy tắc và ca kiểm. Tách hành động mới. Không yêu cầu PO xem hết kho ảnh hoặc tự tìm khác biệt.

### 9.3. Truy vết và điều kiện mở

1. **Đóng R-20 theo bằng chứng.** Ưu tiên R20-01..05 và R20-N5 cho quyền và hành vi. R20-06..10 cùng N1..N4, N6..N7 cần đối chiếu bản sau sửa. Tách cột trạng thái đề xuất khỏi mức kiểm [P]/[S]/[B]. Đồng bộ 72/26/7/5/1/1, trong 72 có 19 phụ thuộc đề xuất. Một biểu thức gán đúng được chạy hai kích thước, chỉ 222/224 lượt có kiểm. Thay bằng kiểm theo ba mốc thực và báo lại riêng.
2. **Đối chiếu RR11-01..24, T-01..10 và RRI-01..14.** Mỗi dòng cần dẫn điều khoản gốc, phần đã có, phần sửa, quy tắc ưu tiên, kết quả quan sát, vai chịu trách nhiệm và ca phản chứng. Không gán nội dung chi tiết cho mã T khi chưa đọc bản gốc. Đọc toàn văn feature chịu tác động, rà độc lập phần đổi và phần sửa sau rà.
3. **Trình từng gói.** Gói đọc và đăng nhập trước, gồm F-01 giữ nguyên và phần F-02 độc lập. Gói lưu và quay lại gồm F-03/04/05/09 cùng quyền, khóa và xóa tương ứng. Tri thức F-07, tính toán F-08, AI F-06/14, dịch vụ F-10/11 trình riêng. F-12/13 đi cùng nơi phát sinh quyền. Ghi chính xác điều kiện loại trừ, phiên bản, checksum, ca kiểm, phụ thuộc còn mở. Không nâng trạng thái cả feature bằng một câu đồng ý.
4. **Thử giá trị trước mở rộng.** Theo dõi nhóm người đã lưu lần đầu và đã đủ 7 ngày quan sát. Đếm người quay lại ngày khác trong 7 ngày để ghi thêm hoặc hỏi tiếp từ nội dung đó, chia cho số người trong nhóm. Đề xuất phân tích thử, đối chiếu chỉ số F-14 hiện có trước thêm phép đo. Không thu nguyên văn ghi chú. Với chuyên gia tách lịch thử nội bộ, lịch miễn phí và khảo sát tự nguyện về mức sẵn sàng trả tiền. Không suy ra doanh thu từ lượt đặt miễn phí.
5. **Mở theo năng lực.** Chưa có bài đủ quyền thì chỉ dùng dữ liệu giả. Chưa có người hỗ trợ và phương án #35 thì chưa đăng ký thật. Chưa có Golden thì không phát hành tính toán bị ảnh hưởng. Chưa xác minh an toàn, chi phí và chất lượng thì chưa dùng AI thật. Chưa có người trực, người thay và phương án chuyên môn thì chưa mở lịch. Các điều kiện pháp lý, quyền riêng tư và nghiệm thu phần mềm vẫn phải được xử lý trước vận hành tương ứng.

### 9.4. Gói trình PO

Giữ E1..E5 để quản lý luồng công việc gồm nghiệp vụ, tri thức, vận hành, UX và kinh doanh. Giữ G0..G4 để đối chiếu danh mục cũ. Dùng D1..D6 để trình theo hành trình, không đếm ba lần cùng một điều kiện.

| Đợt | Phạm vi | Điều kiện cần nhìn thấy |
|---|---|---|
| D1 | F-01 và phần độc lập F-02 | Đọc, đăng nhập, về đúng đích, xử lý mất quyền. Giữ CH-06 riêng. |
| D2 | F-03/04/05/09 | Đăng, lưu, mở lại, đúng người nhận. Loại phần hỏi tiếp còn chờ CH-03. |
| D3 | F-07 | Biên tập, phân loại, duyệt, thu hồi và một bản hiệu lực. Không tự duyệt bài thật. |
| D4 | F-08 | Chọn phương pháp, quản lý phiên bản và đính chính. Tách nghiệm thu số liệu. |
| D5 | F-06/14 | Ngữ cảnh, quyền, an toàn, hạn mức và lối ngoài AI. |
| D6 | F-10/11 | Yêu cầu, chuyên gia phản hồi, đồng thuận, hoàn tất gói, tư vấn, bàn giao và phản ánh. Tách ngoại lệ thanh toán. |

F-12/13 đi cùng từng đợt phát sinh quyền. Mỗi phạm vi ghi phiên bản, checksum, ĐK đưa vào và loại trừ, phụ thuộc, dữ liệu giả, ca kiểm, kết quả rà trên bản nào, lỗi tồn và quyết định cần PO. Giữ cột A trình PO, B đã duyệt giao Dev, C còn chờ. Chỉ F-01 ở B khi chưa có quyết định mới. Đưa D1 lên đầu nếu đủ căn cứ, không đợi D6.

## 10. Báo cáo duy nhất và điểm dừng

Trả một báo cáo chính có liên kết tới tài liệu và bằng chứng đã cập nhật. Không sinh thêm nhiều bản tổng hợp trùng nhau.

1. Kết luận điều hành và phạm vi thay đổi.
2. Kết quả đóng từng mã R-20, phần đã sửa nhưng chưa kiểm và giới hạn của người rà.
3. Sổ quyết định hợp nhất. Ánh xạ năm nhóm Review 10, mười đề xuất Review 11, các mục còn mở trong sổ rà ngược và Q01–Q15. Không hỏi lại nguyên tắc đặt lịch trước mua sau. Tách các lựa chọn giữ chỗ, thời hạn, thanh toán và tải chuyên gia thành từng ý có thể chọn riêng.
4. Bảng RR11, T, RRI, ĐK và ca kiểm thuận ngược, kể cả ngoại lệ chưa xử lý.
5. Chất lượng dữ liệu, nguồn, quyền nội dung, sáu bài A, Golden và A2-001.
6. Quy trình dịch vụ trước và sau đồng thuận, bảng trạng thái, thông báo và vận hành khi thiếu người.
7. Bản mẫu UX01..08, bộ ảnh chọn lọc và ba hành trình thử giá trị.
8. Ma trận D1..D6, đối chiếu E/G, phiên bản, checksum và điều kiện trình PO.
9. Điều kiện còn thiếu để pilot thật, vai trò phụ trách và cách đóng từng việc.
10. Danh sách tệp đã thay đổi, phần khác biệt, bằng chứng và câu hỏi PO thực sự còn cần quyết.

Với CH-03..06, CH-DRAFT-A và các thay đổi mới, trình nguyên văn phần cần duyệt, khác biệt so với bản nền, tác động nếu chọn hoặc hoãn. Không tự cấp mã đang trùng. Nếu có lỗi ngoài phạm vi khiến quy tắc đang sửa không thể thực hiện, ghi rõ phụ thuộc và đề xuất xử lý riêng.

**Điểm dừng** Hoàn tất phần có thể xử lý bằng tài liệu và dữ liệu giả. Rà độc lập phần thay đổi và kiểm lại phần sửa. Nếu thiếu công cụ, nguồn hoặc người rà, ghi chính xác phần chưa xác minh. Không báo hoàn thành thay cho mục bị chặn. Tách kiểm tài liệu, kiểm prototype, kiểm phần mềm thật và duyệt PO. Dừng trước giải pháp kỹ thuật và trước mọi hành động triển khai thật.

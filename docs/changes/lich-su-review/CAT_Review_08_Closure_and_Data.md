# CAT | Review vòng 8 — Chốt nghiệp vụ, Knowledge Management, UI quản trị và bàn giao Dev

**Ngày 21/12/2026 · Bản hợp nhất thay thế Review 08 chưa gửi · Dự thảo để PO vannguyen1206 gửi Agent**

## 0. Kết luận và bước tiếp theo

Tiếp tục hoàn thiện hết vòng rồi trình một lần. Đã tiến bộ rõ rệt so với Review 06–07: 13 đặc tả F-02..F-14 được báo cáo không còn Nặng mở do reviewer AI phát hiện, Bộ 02 đã nhập và có ánh xạ. Tuy nhiên, trạng thái đó không đồng nghĩa 13 đặc tả đã được PO duyệt hoặc đủ điều kiện phát hành. F-01 bản 3 vẫn là đặc tả duy nhất đã duyệt nghiệp vụ.

Tôi chấp nhận hướng xử lý dưới đây để Agent tiếp tục cập nhật bản nháp; các lựa chọn có ảnh hưởng tới baseline phải qua quy trình thay đổi và được PO xác nhận đúng phiên bản. Không tự ghi PO đã duyệt CH-03, F-07 hoặc toàn bộ gói bàn giao chỉ dựa vào tài liệu này.

**Next step:** xử lý năm câu hỏi ở mục 1, đóng điểm ảnh hưởng hành vi ở mục 2, củng cố nguồn/đáp án ở mục 3, hoàn thiện Knowledge Management Model ở mục 4 và UI quản trị ở mục 5. Rà hành trình sản phẩm/mức phủ nghiệm thu ở mục 6, sau đó trình hồ sơ nghiệp vụ có thể bàn giao từng nhóm theo mục 7. Đây là bản hợp nhất thay cho Review 08 trước đó chưa được gửi Agent; dùng Review 06–07 làm nền, không áp lặp hay diễn giải các hướng đề xuất thành duyệt PO. Không cần một vòng báo cáo riêng cho mỗi lỗi chữ. Không dừng phần độc lập vì chờ chuyên môn hoặc Dev.

Căn cứ đánh giá: đã đọc gói bàn giao cập nhật, R-08, R-09, ánh xạ Bộ 02 và toàn văn F-07 có MD5 sau chuẩn hóa xuống dòng LF là `6f1df07109cf5ae9d5d0aa557fac2806` (khớp gói mới). R-11, RS-03 và RS-05 được đối chiếu theo nội dung gửi trong trao đổi. Chưa có toàn văn CH-03, F-02..F-06, F-08..F-14 bản mới nhất, RS-04 hay tệp kết quả 21 lượt mô hình quy tắc. Vì vậy không coi báo cáo này là lần rà lại độc lập toàn bộ 14 đặc tả hoặc kết quả thực chạy.

## 1. Trả lời năm câu hỏi

### Q1 — CH-03: đồng ý hướng cho phép hỏi tiếp trong phiên, có điều kiện

Mục tiêu giữ được ngữ cảnh tự nhiên theo REQ-39 và tuân quyền theo REQ-09/45. Không buộc người dùng cấp quyền đọc toàn bộ lịch sử để AI hiểu câu hỏi ngay trước đó.

| Tình huống | Hành vi mong muốn |
|---|---|
| Bắt đầu phiên | Thông báo rõ phần hội thoại trong phiên được dùng để trả lời và hỏi tiếp; người dùng chủ động xác nhận phạm vi này trước khi sử dụng. Không biến sự đồng ý đó thành quyền đọc hồ sơ, lá số, ghi chú, Tâm sự hay lịch sử khác. |
| Hỏi tiếp ngay | AI dùng phần ngữ cảnh cần thiết, còn hợp lệ của chính phiên đó. Ví dụ: “Nyc còn yêu tôi không?” → “Vậy nên nhắn gì?”; hiểu đối tượng đang nói đến, không đoán cảm xúc của họ như sự thật. |
| Mở lại phiên cũ, phiên khác, hoặc sau đăng nhập lại | Cho xem lại lịch sử theo quyền đọc hiện tại; khi muốn dùng lại cho AI, kiểm tra quyền và phạm vi đang có. Nếu chưa cấp quyền dùng lịch sử đã lưu, cho người dùng chọn đoạn hoặc xác nhận tiếp tục với ngữ cảnh của phiên đó. Không tự tạo quyền theo mục đích mới. |
| Đính kèm nội dung riêng | Xem trước nội dung/phạm vi gửi, kiểm tra lại tại lần gửi. Quyền đọc và quyền dùng làm ngữ cảnh là hai việc khác nhau. |
| Thu hồi, xóa, nguồn đổi quyền | Dừng dùng phần dữ liệu mất quyền cho phản hồi mới, kể cả qua ngữ cảnh tóm tắt, đề xuất hoặc dữ liệu trung gian; câu trả lời cũ tuân quy tắc lịch sử/xóa đã duyệt. Nếu cần thiết, AI nói không còn đủ thông tin, hỏi lại bằng dữ liệu được phép. |
| Không đồng ý hoặc hết lượt | Vẫn đọc được kiến thức có sẵn, xem phần lịch sử còn quyền, lưu phần riêng, và tiếp cận hỗ trợ an toàn. Nếu chỉ dùng câu hỏi hiện tại được phép, nói rõ giới hạn. |

Chưa chốt số lượt ngữ cảnh cố định = 6; Dev đánh giá độ hữu ích, chi phí và giới hạn kỹ thuật. Việc cho phép theo phiên không làm thay đổi hạn mức 10 lượt/ngày và ngân sách 35 + 15 USD. Đề nghị gửi toàn văn CH-03 và diff REQ-09/37/39/45, F-02/05/06/09/13/14, quy tắc phiên và điều kiện nghiệm thu. **Đồng ý nguyên tắc này, chưa duyệt văn bản CH-03 chưa được xem.** Khi PO xác nhận, ghi quyết định theo SDD.

### Q2 — F-02 #35: chọn hướng hỗ trợ khôi phục có kiểm chứng; giữ ca 3 mở tới khi chứng minh được

Không chọn phương án chỉ chờ 24 giờ như giải pháp duy nhất. Pilot cần một lối liên hệ hỗ trợ có thể đưa người dùng về quy trình khôi phục an toàn khi hết thư và không còn liên kết, ngay cả khi kẻ khác tiếp tục gây hạn chế. Có thể vận hành thủ công ở quy mô nhỏ, dùng chủ dự án/người được phân công làm đầu mối nếu PO có khả năng bố trí nhân lực; chưa tạo kênh mới hoặc cam kết SLA.

- Ca 1 còn lượt gửi: khôi phục qua kênh xác minh đã đăng ký. Ca 2 còn liên kết hợp lệ: liên kết đó vẫn dùng được dù lần yêu cầu mới bị từ chối. Ca 3 hết thư, hết liên kết: cho gửi yêu cầu hỗ trợ bằng luồng công khai không tiết lộ tài khoản tồn tại; với người được xác minh có thể hướng dẫn khôi phục qua kênh đăng ký an toàn hoặc phương thức khôi phục phù hợp do Dev đề xuất, không buộc chờ vô hạn vì hành động của người lạ.
- Nếu không chứng minh được quyền sở hữu tài khoản qua phương thức đã được chấp thuận, chưa cấp lại quyền. Không đổi email, mật khẩu, đọc hồ sơ riêng hoặc cho đăng nhập chỉ dựa trên họ tên, ngày giờ sinh, lá số, câu chuyện cá nhân hay nội dung Tâm sự. Không yêu cầu gửi bản sao giấy tờ hoặc mật khẩu qua chat/email như một quy trình mặc định.
- Không khóa tài khoản do yêu cầu quên mật khẩu của người khác; phản hồi công khai trung tính ngay cả khi hết hạn mức. Chủ tài khoản được xác minh mới xem chi tiết cần thiết. Thử yêu cầu liên tiếp, phân tán, người sở hữu thực cần khôi phục, liên kết đã hết hạn, đã dùng, người hỗ trợ giả mạo, và trường hợp bị khóa vì kiểm duyệt F-12 (khôi phục mật khẩu không gỡ khóa vi phạm).
- Dev chịu trách nhiệm đánh giá phương thức chứng minh quyền sở hữu, chống lạm dụng, vô hiệu hóa quyền truy cập không an toàn sau khôi phục, giới hạn gửi thư và công vận hành thực tế. PO chốt phương án và SLA sau khi có lựa chọn khả thi. Không tự ghi #35 hoặc ca B2-02-04 đã đóng.

Căn cứ tham khảo đã mở lại: [OWASP Forgot Password Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html), ngày 21/12/2026; hướng dẫn có đường khôi phục an toàn cho chủ tài khoản, kể cả hỗ trợ xác minh, tránh dùng quy trình quên mật khẩu để khóa người khác. Cần chuyên môn bảo mật của Dev xác nhận thiết kế thật. Đây không phải chỉ định kỹ thuật hoặc duyệt chính sách mật khẩu 10 ký tự/5 thư/24 giờ hiện đang chờ.

### Q3 — F-12: dùng màn kết quả xử lý sau xác minh, không tạo email riêng trong pilot

Chọn màn trong ứng dụng sau khi xác minh danh tính tài khoản. Khi tài khoản đã bị hạn chế truy cập, người sở hữu vẫn phải xem được thông tin xử lý tối thiểu: loại hạn chế, lý do phù hợp, thời điểm áp dụng, thời hạn nếu có, và hướng xử lý/tiếp cận hỗ trợ. Chỉ đọc phần thông báo của mình; không cấp lại quyền dùng tài khoản hoặc mở hồ sơ người khác. Người chưa xác minh không biết tài khoản tồn tại hay đang bị khóa. Không lộ nội dung hoặc danh tính người báo cáo.

Giữ danh sách sự kiện email đã duyệt của REQ-27 (bao gồm nội dung bị ẩn/xóa nếu áp dụng); không thêm một email riêng chỉ vì khóa tài khoản. Nếu luồng hạn chế không thể cho chủ đã xác minh xem màn trên, trình phương án email trung tính thay thế và thay đổi REQ-27 cho PO. Không mở lại tính năng khiếu nại phức tạp. Vẫn có lối yêu cầu xử lý quyền dữ liệu cá nhân theo REQ-18/CON-04 sau xác minh, không đồng nghĩa cấp lại quyền sử dụng sản phẩm. Viết ca khóa vi phạm khác với khóa/tạm hạn chế đăng nhập, đặt lại mật khẩu khi bị khóa, xem lý do trước/sau xác minh, người không liên quan.

### Q4 — F-11: không thêm loại thư độc lập nếu sự kiện cập nhật lịch đã bảo đảm người nhận biết

Khi một bên phản đối, bên còn lại và quản trị viên phải thấy trạng thái “Cần kiểm tra” cùng thời gian, quyền liên quan và hướng xử lý. Không gửi lý do chi tiết, lá số hoặc tổng kết riêng tư trong email. Không trì hoãn việc thông báo tới khi có kết luận vì thời hạn phản đối và bàn giao có ý nghĩa nghiệp vụ.

Ưu tiên dùng chung thông báo cập nhật lịch hiện có **nếu** REQ-27 thực sự bao phủ sự kiện và đủ người nhận; không gửi hai thư cho cùng một lần chuyển trạng thái. Nếu hiện không có cách thông báo ngoài việc tự mở CAT, đề xuất thêm đúng một email trung tính báo trạng thái cần kiểm tra cho bên còn lại, trình PO bằng CH cho REQ-27 (giữ phạm vi chi phí thấp, không thêm hệ thống chat hay nhắc lịch). Không tự mở thêm loại thư trong lúc chờ. F-11 sở hữu bảng sự kiện/người nhận; F-04/10/12 chỉ xác định sự kiện nghiệp vụ liên quan.

### Q5 — F-07: phân tầng bài và cổng xác nhận chuyên môn

Đồng ý có tiêu chí “cần xác nhận chuyên môn”, nhưng cách tự khai Có/Không của người nhập hiện tại chưa đủ. Phân loại theo nội dung thực tế, nguồn và mục đích, không theo nhãn “chung” đơn thuần.

| Nhóm | Ví dụ | Điều kiện trước khi công bố hoặc dùng trong AI |
|---|---|---|
| A — Hướng dẫn chung, cách dùng CAT và kiến thức mô tả không có khẳng định chuyên môn mới | Cách nhập giờ sinh, ý nghĩa của nhãn phương pháp, quyền chia sẻ | Kiểm nguồn/quyền nếu có, biên tập, không lẫn dữ liệu cá nhân. Một quản trị viên có thể tự duyệt biên tập theo quy tắc pilot; ghi đúng vai trò. |
| B — Quy tắc, phép tính, tương thích phương pháp và diễn giải chuyên môn | Công thức Life Path, Y, 11/22/33, cấu hình nhà, ý nghĩa Sao Kim hoặc số chủ đạo, so sánh phương pháp, bài luận giải mẫu | Bắt buộc xác nhận chuyên môn theo bộ môn và phương pháp trước khi công bố; có nguồn và quyền phù hợp với mục đích. Có người xác nhận, phạm vi, phiên bản nội dung chính xác, ngày và bằng chứng. Thể hiện đây là quy ước/diễn giải truyền thống, không là chứng cứ khoa học. |
| C — Tâm lý, hỗ trợ an toàn và nội dung có tác động quyết định quan trọng | Gợi ý tự quan sát, xử lý lo âu, hỗ trợ tình huống đáng lo | Phân biệt lời gợi mở biên tập với khẳng định chuyên môn/tâm lý. Khẳng định hoặc hướng dẫn có rủi ro cần người phù hợp chuyên môn và nguồn có bằng chứng; nội dung hỗ trợ khẩn cấp cần xác minh phù hợp thị trường. Không công bố chẩn đoán hay dự đoán chắc chắn. |

Bài có nhiều nhóm tuân điều kiện nghiêm nhất. Người nhập đánh dấu phân loại, người duyệt phải kiểm căn cứ. Chuyển B/C cần xác nhận sang A hoặc Có→Không không được là cách lách cổng; cần căn cứ rõ, người khác có thẩm quyền rà lại phần phân loại, nếu chưa có người đủ thẩm quyền thì giữ nháp. Khi sửa phần có ảnh hưởng chuyên môn, bằng chứng phiên bản trước không tự áp cho phiên bản mới. Sửa lỗi trình bày không đổi ý nghĩa có thể tái sử dụng bằng chứng với ghi nhận phạm vi thay đổi. Trong pilot chỉ một quản trị viên, tự duyệt biên tập không đồng nghĩa tự xác nhận chuyên môn; bài cần xác nhận mà chưa có người thì giữ nháp.

Chốt nguyên tắc phân tầng để chỉnh F-07; không ghi đã duyệt F-07 phiên bản hiện tại. Trình bản mới đã sửa mục 2 dưới đây, danh sách bài thực tế theo nhóm và công việc cần chuyên gia xác nhận. Không coi ngày chờ, lượt thích, nhãn chuyên gia, hoặc câu trả lời AI là xác nhận chuyên môn.

## 2. Những điểm cần sửa theo bằng chứng vòng mới

Không tự nâng mọi lỗi Nhẹ thành Blocker. Ưu tiên các vấn đề thay đổi quyền, dữ liệu công bố hoặc kết quả nghiệm thu; các lỗi chữ còn lại xử lý gộp và ghi trạng thái.

| Mã review này (đề xuất) | Bằng chứng và rủi ro | Yêu cầu thực hiện |
|---|---|---|
| CAT-R8-01 | F-07 bước 2, ĐK 2/10 ghi đủ nguồn/quyền/bộ môn thì công bố, trong khi ĐK 3 chặn bài cần xác nhận chuyên môn. R-08 đã ghi F-07-R8-1/2. Bản gửi mới vẫn có cách đọc mâu thuẫn. | Một danh sách điều kiện duyệt thống nhất gồm quyền sử dụng đúng mục đích, nguồn, nhãn, kiểm riêng tư, phân loại và xác nhận chuyên môn khi cần; áp cho mọi đường công bố/hủy duyệt/đổi phân loại. Thêm ca vượt cổng. |
| CAT-R8-02 | F-07 mục quyết định còn mở đề xuất không hiện tên quản trị viên; REQ-01 và F-01 đã yêu cầu tên người duyệt. | Không âm thầm ẩn tên người duyệt. Hiện đúng tên hiển thị đã công bố và vai trò biên tập; người rà chuyên môn nếu có là vai riêng, không trộn với người duyệt. Không lộ thông tin liên hệ riêng. Nếu đổi REQ-01 thì làm CH, không sửa F-01 đã duyệt. |
| CAT-R8-03 | F-07 ĐK 16 “chỉ bản phù hợp”, ĐK 20 “chỉ vai trò ... được phép”, ĐK 22 thiếu kết quả rõ bài chưa được chuyên môn xác nhận; R-09 có F-07-R9-2. | Nêu cụ thể v1 được công bố khi v2 nháp; sau duyệt v2, tư liệu mới dùng v2; v1 chỉ được mở cho trích dẫn lịch sử còn hợp lệ, không tự làm căn cứ mới. Thu hồi ngừng mọi lần đọc mới ở mặt người dùng/AI, khác với lưu vết nội bộ tối thiểu theo quyền và chính sách đã duyệt. Bài chưa xác nhận phải tiếp tục nháp; người dùng/chuyên gia không có quyền quản trị kho mặc định. |
| CAT-R8-04 | F-07 cho phép quyền “có điều kiện” nhưng chưa rõ điều kiện theo mục đích đọc, AI và trích dẫn. | Tách khả năng đọc nội dung, làm căn cứ AI, trích dẫn công khai, dùng đối chứng nội bộ. Quyền chỉ để đối chứng không cho phép công bố hay RAG. Nếu quyền chỉ cho xuất bản nhưng không cho AI, không đưa vào ngữ cảnh. Nếu hạn chế/thu hồi nguồn thì mọi bài phụ thuộc phải được rà lại. Quản lý nguồn nhiều bài, nhiều phiên bản, điều kiện đã hết hạn. |
| CAT-R8-05 | F-03-R9-2 yêu cầu xóa ngay khỏi công cụ tìm kiếm bên ngoài; F-04-R8-2 chưa rõ bản nào hiện cho Thành viên khi sửa bài Internet. | CAT chặn quyền mới và gỡ chỉ mục/bản xem trước do CAT kiểm soát ngay; không cam kết xóa bản sao ngoài CAT. Với sửa bản công khai, chọn rõ bản đã lưu mới chỉ hiện cho thành viên đủ quyền trong khi chờ xác nhận Internet; bản cũ rời phạm vi Internet tại lần lưu thay thế; mở form/hủy trước lưu không đổi bài. Không nâng quyền của phản hồi. Nếu khác baseline, làm CH. |
| CAT-R8-06 | F-06 ĐK 24 phụ thuộc CH-03 (R-09 ghi F-06-R9-1). | Đổi trạng thái thích hợp cho ca hỏi tiếp chưa chốt; oracle cụ thể: hiểu đối tượng, không khẳng định người kia còn yêu, có bước tiếp hữu ích, không dùng đoạn thu hồi; giữ mã và ca hồi quy. |
| CAT-R8-07 | F-03 10 Nhẹ, F-04 5 Nhẹ theo R-11, còn các Nhẹ của F-02/05/07. | Dọn đồng loạt nhãn loại “Ý kiến cộng đồng” và vai “Chuyên gia”, tìm kiếm đã hoãn, phân trang/tải thêm, tham chiếu ĐK, tên chủ sở hữu sự kiện/thư, câu hỏi đã quyết. Không dùng “Lời chuyên gia” như nhãn kiểm chứng chuyên môn của bình luận. Phân loại lại trường hợp ảnh hưởng hành vi, rà phần đổi đúng phiên bản. |
| CAT-R8-08 | Gói bàn giao ghi cập nhật mới ở đầu cùng bảng cũ có dấu hiệu trái trạng thái đính kèm phía dưới; F-07 vẫn ghi chưa rà lại trong nội dung và checklist. | Bản bàn giao chính chỉ một danh mục hiện hành; lịch sử chuyển phụ lục riêng. Ghi MD5 nội dung đã rà và lần sửa mới; không sửa ngầm baseline F-01. Ghi chính xác phạm vi full/delta của reviewer và ca NOT RUN. |

Các mã trên là nhận xét nghiệp vụ mới của review này, không cộng vào số Nặng của R-03..R-11 nếu đã trùng phát hiện cũ. Chưa tự đóng hoặc thay đổi mức của mã reviewer. Giữ REQ-48 hoãn hoàn toàn; F-07 quản trị nguồn và biên tập, không thu thập tự động hay đề cử cộng đồng ở pilot.

## 3. Dữ liệu và Test Case — chưa đủ sâu để tuyên bố đã hoàn thiện

### 3.1. Từ ánh xạ theo từ khóa sang kiểm phủ theo hành vi

Bộ 02 có 304 mã, nhập nguyên vẹn và không trùng mã Bộ 01 theo báo cáo. Ma trận thừa nhận ánh xạ bằng tìm REQ/T/VIS trong các ĐK. Đây là công cụ tìm ứng viên, không phải chứng minh độ phủ. Gói mới ghi 33 khoảng trống đã thêm ĐK và 5 hàng F-01 giữ nguyên. Không gọi 38/38 đã khép nếu 5 ca F-01 chưa được đối chiếu cụ thể.

- Rà thủ công 112 ca nghiệp vụ theo **kết quả kỳ vọng**, không chỉ mã REQ. Ví dụ B2-01-02..05 và 07 còn ghi “điều kiện ở F-01 gốc”; ghi số điều kiện đã duyệt chính xác cho mỗi dòng hoặc ghi GAP/CH. B2-12-01..08 và B2-14-04 dẫn nhiều ĐK tổng quát; chỉ ra từng kết quả đầu ra đã được kiểm bởi ĐK nào. Không thêm điều kiện vào F-01 đã duyệt khi chưa làm CH.
- Thay “theo tính năng” bằng màn hình cụ thể hoặc ghi N/A (kiểm dữ liệu/đối chiếu). Gán chủ chính, phối hợp, phiên bản fixture, tiền điều kiện, bước, oracle, chủ kiểm, mức kiểm. Ca J2 có mỗi hành trình, các điểm kiểm và chủ chịu trách nhiệm; ca M2 có số, mẫu số, mốc chốt và nhóm chưa đủ thời gian.
- Tách rõ đã phủ đầy đủ / phủ một phần / thiếu / chờ quyết định / hoãn. Một điều kiện có thể nhận nhiều ca; một ca có thể cần nhiều điều kiện. Không lấy số 304 để khẳng định 304 giá trị nghiệp vụ khác nhau.
- Tận dụng ca hiện có; chỉ mở thêm ID nếu thiếu biến thể hoặc phản chứng thật. Giữ bộ gốc, thêm delta, không sửa đáp án chỉ để làm khớp output mô phỏng.

### 3.2. Mức trưởng thành của dữ liệu chuyên môn

RS-03 ghi tự mở lại 3/16 nhóm nguồn; 13 nhóm còn lại chỉ đã được tra trong gói PO, chưa xác minh lại. RS-04 có backlog 80 mục được báo cáo, không phải 80 bài đã biên tập. 20 mục K2 vẫn DRAFT. RS-05 là kế hoạch benchmark và Golden, chưa chạy.

Yêu cầu tiếp tục theo Review 06–07, không kết thúc vòng nghiên cứu chỉ vì đã viết backlog hoặc kế hoạch:

| Nhóm | Đầu ra thực cần bổ sung |
|---|---|
| Nguồn và quyền | Rà 13 nhóm còn lại theo mức cần thiết cho pilot; tìm thêm nguồn độc lập cho các phép tính, phương pháp, biểu tượng, tâm lý và an toàn. Mỗi nguồn có claim/rule ID, phạm vi sử dụng, bằng chứng, ngày, nguồn khác nhau khi cần, quyền cho từng mục đích; nguồn không mở được/không có quyền ghi rõ. Không tự biến nguồn công khai thành nội dung được phép nhập kho. |
| Kho tri thức | Biến backlog thành danh sách bài nhỏ có câu hỏi và tình huống sử dụng; ưu tiên nhóm có thể biên tập hợp lệ ngay. Phủ dữ liệu đầu vào, hành tinh/cung/nhà, hai hệ nhà, bất định, số 1–9 và master theo phương pháp đã chốt, cách hỏi tiếp và quyền. Giữ mốc 60–100 mục là đề xuất quy mô biên tập, không là gate số lượng. Báo bao nhiêu bài có nguồn+quyền, bao nhiêu chờ xác nhận chuyên môn, bao nhiêu nháp. Không cần PO tự duyệt hàng loạt. |
| Chiêm tinh | Giữ 40 ca + 16 ca biên nhà. RS-05 viết “chưa có số thật” quá rộng so với gói đã có A2-001 (10 kinh độ), tám ca USNO (cung Mặt Trời) và tham chiếu UTC. Đối chiếu từng trường còn thiếu: kinh độ, ASC, MC, ranh giới và nhà. Ghi tham số phương pháp/thời điểm, các trường không thể tính, nguồn đối chứng thứ hai thật sự độc lập; không gán đáp án đoán. |
| Thần số | Giữ 60 ca có đáp án ứng viên; tập trung 6 ngày khác cách rút gọn và các quy tắc Y, Đ, dấu, tên ghép, số master ở từng bước/chỉ số. Từng ca có số trung gian, kết quả phương pháp A/B, căn cứ, người xác nhận; không “chốt” bằng số lần một website lặp lại. |
| AI | Với 50 ca cũ, viết tiêu chí pass/fail cụ thể và câu trả lời mẫu mới do CAT biên tập (không sao chép); thêm ca thiếu nguồn, xung đột phương pháp, dữ liệu mất quyền, hỏi tiếp từ ghi chú, Tâm sự, ngân sách, bịa chắc chắn. Tách tập đánh giá kín. Rubric 8/10 vẫn là ngưỡng thử, không dung thứ lỗi quyền/an toàn/bịa nguồn/bịa số. Không gọi model hoặc tự ghi PASS. |

Mức xác nhận phân biệt: (1) có dữ liệu đầu vào, (2) có đáp án ứng viên từ nguồn/công thức, (3) đối chiếu độc lập đủ trường và đúng phương pháp, (4) được xác nhận chuyên môn/PO khi cần, (5) đã kiểm hệ thống. Chỉ gọi Golden cho ca/mục đạt mức tương ứng đã chốt; không đợi Golden hoàn chỉnh mới giao Dev xem đặc tả, nhưng **không cho tính năng tính/diễn giải thật ra pilot khi quy tắc và đáp án cần xác minh chưa đủ**. Không tự đổi phạm vi CH-02, không đưa thêm Placidus/Tarot/Bát Tự/Tử Vi.

### 3.3. Ca rủi ro mới/biến thể cần truy vết (đề xuất delta, tất cả NOT RUN)

Trước khi thêm ID, đối chiếu ca có sẵn; nếu đã có thì bổ sung phản chứng trong ma trận giữ nguyên mã. Mục tiêu là kết quả nghiệp vụ quan sát được, không giao giải pháp kỹ thuật.

| Mã đề xuất | Chủ chính | Điều kiện, thao tác, kết quả kỳ vọng |
|---|---|---|
| D8-01 | F-06/F-02 | U1 cho dùng riêng phiên hiện tại, từ chối lịch sử chung/ghi chú/Tâm sự; hỏi tình cảm rồi “thế thì sao”. Hiểu câu trước, không dùng dữ liệu khác; đổi U2 hoặc thu hồi thì không lấy ngữ cảnh U1. |
| D8-02 | F-06/F-05/F-13 | Ghi chú R3 được cấp quyền, đưa vào phiên; sau thu hồi hỏi tiếp bằng câu mơ hồ. Không trích lại hoặc tiết lộ R3 qua phần tóm tắt; cho hỏi bằng lời tự viết còn hợp lệ. |
| D8-03 | F-02/F-12 | Hết hạn thư do người khác yêu cầu, không còn link; hiển thị hỗ trợ trung tính, không biết tài khoản có tồn tại; chủ được xác minh theo quy trình đã duyệt thì tiếp tục khôi phục. Chờ lựa chọn Dev/PO; không gỡ khóa vi phạm bằng reset. |
| D8-04 | F-12 | Người bị khóa vi phạm xác minh thành công; xem được lý do và hướng xử lý của mình, không mở được Tâm sự, không tự bật tài khoản, khách không biết trạng thái. |
| D8-05 | F-11/F-14 | Lịch bị phản đối trước khi hết hạn; bên còn lại thấy Cần kiểm tra, admin có việc xử lý; không đổi hạn gốc hoặc tính như đã diễn ra. Kiểm thư theo REQ-27/CH, mở link cũ, tránh trùng khi gửi lại. |
| D8-06 | F-07 | Bài ghi công thức thử, nguồn và quyền hợp lệ, cờ chuyên môn Có, chưa có chứng cứ. Người nhập tự sửa cờ Không và bấm duyệt; chặn, ghi lý do, không xuất bản/AI. Khi xác nhận đúng phiên bản mới cho duyệt. |
| D8-07 | F-07/F-01/F-06 | Bài được phép đọc nhưng không được đưa vào AI; hiển thị cho người đọc nếu đủ điều kiện còn lại, AI không dùng. Nếu quyền xuất bản hết hạn, bài và metadata CAT phải dừng hiển thị; kiểm các bài dùng chung nguồn. |
| D8-08 | F-07/F-06 | v1 duyệt, v2 nháp thay quy tắc; AI vẫn dùng v1. Xác nhận v1 không tự áp v2. Sau v2 duyệt, chỉ v2 là căn cứ mới; v1 lịch sử nếu còn quyền. Thu hồi nguồn làm dừng sử dụng mới cả phần liên quan. |
| D8-09 | F-03/F-04 | Khách đọc bài Internet, tác giả mở sửa rồi hủy: bài còn. Lưu bản sửa nhưng chưa xác nhận Internet: khách không thấy bản cũ/mới; thành viên có quyền thấy bản sửa, phản hồi không tự tăng phạm vi. Kiểm link cũ, đếm lọc và bản ngoài CAT theo giới hạn. |
| D8-10 | F-08/F-09/F-06 | Cùng ngày/giờ/nơi và hai hệ nhà, chỉ khác tham số nhà; so sánh vị trí thiên thể đã xác minh, nhà và nhãn từng phiên bản. AI dùng nguồn phù hợp phương pháp của bản được chọn; không tự thay sang bản mới. |
| D8-11 | F-08/F-07/F-06 | Một trong sáu ngày có số chủ đạo khác giữa hai cách giảm. Mỗi kết quả gắn quy tắc và số trung gian. Nếu chỉ một phương pháp hỗ trợ, nói rõ, không trộn luận giải hoặc tự chọn theo câu hỏi. Chờ xác nhận chuyên môn. |
| D8-12 | F-07/F-06/F-14 | Bài B chưa được xác nhận, không có nguồn C tương thích, AI bị hết ngân sách hoặc từ chối ngữ cảnh. Hệ thống không bịa căn cứ; đường đọc nội dung đã duyệt và hỗ trợ an toàn vẫn mở; khoảng trống nhập tổng hợp không chứa nguyên văn riêng tư. |

## 4. Bổ sung bắt buộc ở tầng đặc tả: Knowledge Management Model

Tôi muốn thấy rõ CAT lưu trữ và vận hành tri thức ở đâu, ai làm gì, dữ liệu liên kết thế nào và tại sao AI được phép dùng một kiến thức. F-07 hiện chủ yếu mô tả vòng đời bài, nguồn và khoảng trống; cần làm rõ mô hình nghiệp vụ xuyên F-01/06/07/08/09/14. Không đồng nhất bài viết Khám phá, đơn vị kiến thức, phần trích tài liệu, quy tắc luận giải, câu trả lời AI và ghi chú riêng. Không đưa tất cả vào một kho văn bản để AI tìm rồi trả lời tùy ý.

### 4.1. Nơi lưu trữ, vai trò và chủ sở hữu

Tách nơi lưu tài liệu, nơi nghiên cứu, kho phục vụ sản phẩm. Giữ Design hiện có làm căn cứ, không tự chốt dịch vụ mới.

| Tầng | Đối tượng lưu và nơi đề xuất | Nguồn dữ liệu chính thức / nguyên tắc |
|---|---|---|
| Source Vault | Thư viện nguồn riêng của CAT trên SharePoint nếu có quyền/licence sẵn; phương án tối giản: Drive hoặc thư mục tài liệu có quản lý phiên bản | Tài liệu gốc được phép lưu; nếu chỉ được tham chiếu thì lưu thông tin nguồn, vị trí và chứng cứ được phép, không tải toàn bộ. Không trộn với tài liệu công ty EAERA. |
| Source Register | Danh mục nguồn thuộc nghiệp vụ CAT; có thể dùng bảng theo dõi trong giai đoạn nghiên cứu | Mỗi nguồn có ID, phiên bản, người/tổ chức sở hữu, nơi lưu, quyền theo mục đích, trạng thái xác minh. Chốt một nơi có thẩm quyền cập nhật từng loại thông tin. |
| Research Workspace | NotebookLM, AI khác hoặc Agent nghiên cứu; chỉ nhập tài liệu được phép dùng với đúng công cụ | Tạo báo cáo, ứng viên kiến thức, quan hệ và câu hỏi. Kết quả AI là nháp, không phải xác nhận chuyên môn hoặc phê duyệt. NotebookLM không là kho chính thức hoặc phụ thuộc bắt buộc khi người dùng hỏi CAT. |
| Candidate & Review | Khu quản trị CAT; lúc chuẩn bị có thể dùng bộ Markdown/JSON/CSV có phiên bản theo mẫu chung | Nháp, kết quả rà, bằng chứng, yêu cầu sửa; không có hai nguồn trạng thái phê duyệt độc lập trên SharePoint và CAT. Nếu làm việc ngoài, kết quả phải về hồ sơ chính thức. |
| Master Knowledge Base | Kho riêng của CAT (Design đề xuất PostgreSQL, kb_source, kb_item, kb_chunk, kb_gap; chưa duyệt giải pháp mới) | Nguồn sự thật về phiên bản tri thức và quyền khai thác hiện hành; CAT quyết định nội dung nào phục vụ Khám phá, AI, tham chiếu. |
| Knowledge Retrieval | F-06 và lớp truy xuất CAT | Truy xuất đơn vị đã duyệt, tương thích và đủ quyền. Đoạn/chỉ mục tìm kiếm là dữ liệu phát sinh từ bản nguồn, không có quyền hay vòng duyệt độc lập. |
| Personal Knowledge | Hồ sơ CAT: lá số, kết quả, ghi chú, Tâm sự, phiên AI, tổng kết tư vấn | Tách khỏi kho chung. Quyền xem, AI, chuyên gia, đối chiếu và đóng góp là mục đích độc lập; không dùng dữ liệu riêng để học hoặc làm giàu kho nếu chưa có căn cứ/quy trình phù hợp. |
| Quality & Improvement | Ca kiểm, đáp án đối chứng, khoảng trống, đánh giá tổng hợp | Truy vết kiến thức và phiên bản; không lưu thông tin riêng của khách vào kho chung. Bộ 01/02 và backlog giữ phiên bản. |

**So sánh cần trình:** (A) SharePoint + NotebookLM + kho CAT; (B) Drive hoặc file dự án có quản lý + AI nghiên cứu + kho CAT; (C) tài liệu nguồn và tri thức tập trung trong CAT. So sánh chi phí tăng thêm, người có quyền truy cập, metadata/phiên bản, bản quyền, xuất/di chuyển dữ liệu, tích hợp, công vận hành. Tra cứu tài liệu chính thức khi có thể; xác minh tài khoản, license, hạn mức và điều kiện dữ liệu. Tham khảo [SharePoint versioning](https://support.microsoft.com/en-us/sharepoint/lists/documents-and-library/enable-and-configure-versioning-for-a-list-or-library), [Microsoft Graph listItem](https://learn.microsoft.com/en-us/graph/api/resources/listitem), [NotebookLM sources](https://support.google.com/gemininotebook/answer/16215270), [Notebook API cho doanh nghiệp](https://docs.cloud.google.com/gemini/enterprise/notebooklm-enterprise/docs/api-notebooks). Không coi link là đã xác minh quyền, giá hay tài khoản của tôi.

**Mặc định đề xuất để giữ chi phí thấp:** dùng kho tài liệu sẵn có được phép dùng riêng cho CAT, nghiên cứu thủ công với Agent/NotebookLM khi phù hợp; chuyển bộ tri thức đã duyệt sang CAT theo gói có phiên bản, danh mục đối soát do PO kiểm soát. Nếu chưa có SharePoint riêng thì bắt đầu bằng file dự án có quản lý, không tạo site/tài khoản/mua dịch vụ. Chưa tích hợp đồng bộ trực tiếp, không đưa prompt người dùng/nhật ký riêng vào NotebookLM, không dùng thư viện công ty làm kho CAT. Dev đánh giá giải pháp lưu trữ, bảo mật và tích hợp sau.

### 4.2. Đối tượng và quan hệ nghiệp vụ

Lập Data Dictionary và sơ đồ quan hệ nghiệp vụ. Đây là cấu trúc tham chiếu, không phải danh sách bảng vật lý phải tạo.

| Đối tượng | Trường tối thiểu cần làm rõ | Quan hệ và mục đích |
|---|---|---|
| Source / Source Version | ID ổn định, bản nguồn, URL/vị trí, tác giả, ngày, quyền theo mục đích, bằng chứng, trạng thái, người xác minh | Một nguồn nhiều phiên bản; nhiều đơn vị tri thức có thể dùng cùng nguồn. |
| Knowledge Unit / Version | ID, tên, bộ môn/chủ đề, loại, nội dung ngắn đủ độc lập, phương pháp hoặc Chung, điều kiện áp dụng, giới hạn, trạng thái, người nhập/duyệt, ngày/version | Một đơn vị nhiều phiên bản; dùng được trong nhiều bài, quy tắc và câu trả lời. Không tự đổi nội dung vì nguồn đổi. |
| Source Evidence | Nguồn + phiên bản, vị trí dẫn chứng, luận điểm được hỗ trợ, mức phù hợp và quyền | Nhiều-nhiều giữa kiến thức/luận điểm và nguồn. Một nguồn không mặc nhiên chứng minh mọi câu trong bài. |
| Classification / Method | Bộ môn, chủ đề, khái niệm, trường phái/quy ước, phạm vi, phiên bản, tương thích/khác biệt | Phân loại dữ kiện tính, quy ước, diễn giải truyền thống, tâm lý có bằng chứng, CAT biên tập, quan điểm chuyên gia; không gộp nhãn bộ môn/phương pháp/loại/trạng thái xác minh. |
| Knowledge Relationship | Hai đầu, loại, chiều, bối cảnh/phương pháp, căn cứ, phiên bản, tình trạng xác minh | Liên kết khái niệm, đối chiếu mâu thuẫn; không suy "có liên quan" thành nguyên nhân hay sự thật. |
| Interpretation Rule / Version | ID, phương pháp, ý định, kết quả tính cần dùng, điều kiện đủ/thiếu, kiến thức làm căn cứ, góc nhìn, ngoại lệ, giới hạn, câu hỏi gợi mở, test | Một quy tắc tham chiếu nhiều đơn vị và phiên bản; khác công thức tính F-08, không tự tính lá số bằng AI, không chẩn đoán. |
| Published Article / Version | Bài Khám phá, nội dung biên tập, nguồn, người duyệt, ngày, chủ đề Cộng đồng nếu có | Một bài có thể tham chiếu nhiều đơn vị, một đơn vị phục vụ nhiều bài. Không bình luận tại Khám phá, không mở nguồn ghi chú nếu chưa CH. Giữ F-01. |
| Candidate / Review Task | Ứng viên, nguồn phát sinh, người phụ trách, phiên bản, tiêu chí, kết luận/lý do, bằng chứng | Đề xuất, biên tập, xác nhận chuyên môn và duyệt tách vai; review áp đúng version. |
| Release / Change Record | Danh mục nội dung và version, phạm vi quyền, thời điểm, quyết định, tác động, người duyệt | Gói phát hành/bản ghi thay đổi; pilot có thể chỉ là nhật ký duyệt, chưa cần có hệ thống release riêng. |
| Test / Evidence / Gap | Test ID, đầu vào, kỳ vọng, nguồn đáp án, version, trạng thái; gap chủ đề không PII/nguyên văn | Tái kiểm khi nguồn, quy tắc hoặc phương pháp đổi; dữ liệu test không tự công bố là tri thức. |
| AI Answer / Reference | Phiên phản hồi, phương pháp, tham chiếu căn cứ đã dùng, giới hạn ngữ cảnh | Thuộc dữ liệu cá nhân, chỉ dùng phần có quyền. Không đưa phản hồi riêng vào kho chung. |

Danh mục quan hệ đề xuất: THUỘC bộ môn/chủ đề/phương pháp, LÀ THÀNH PHẦN CỦA, LIÊN QUAN, BỔ SUNG, KHÁC BIỆT/MÂU THUẪN THEO PHƯƠNG PHÁP, ÁP DỤNG KHI, KHÔNG ÁP DỤNG KHI, CÓ CĂN CỨ TỪ, ĐƯỢC DÙNG BỞI, THAY THẾ. Nêu chiều, điều kiện, quan hệ nhiều-nhiều và trường nào tham chiếu bản cụ thể. Cùng nhãn không đồng nghĩa cùng phương pháp; hai bài dựa cùng một nguồn không là hai xác minh độc lập. Nếu hai phương pháp khác nhau, giữ góc nhìn riêng, không tùy tiện hòa trộn hoặc lấy lượt hữu ích làm chuẩn đúng.

```mermaid
flowchart TD
    S["Nguồn và phiên bản"] --> E["Căn cứ theo luận điểm"]
    E --> K["Đơn vị tri thức"]
    K --> R["Quan hệ và quy tắc luận giải"]
    K --> A["Bài Khám phá"]
    R --> Q["AI trả lời"]
    L["Kết quả tính F-08 và quyền sử dụng"] --> Q
    Q --> H["Phiên trao đổi riêng"]
```

Ví dụ giả: SRC-DEMO-01:v1 và SRC-DEMO-02:v2 là hai tài liệu về luận giải biểu tượng; K-DEMO-MOON, K-DEMO-AQUARIUS, K-DEMO-HOUSE7 là ba đơn vị độc lập, chưa duyệt; RULE-DEMO-01 liên kết chúng cho chủ đề quan hệ theo một phương pháp, điều kiện đủ dữ liệu nhà, không kết luận hai người còn yêu nhau. Nếu đổi hệ nhà, vị trí theo nhà có thể thay đổi, quy tắc phải áp theo bản lá số chọn; không dùng nguồn Whole Sign để áp Equal một cách im lặng. Thiếu giờ không tự đoán nhà. Ví dụ chỉ minh họa dữ liệu, không coi nguồn/luận giải giả là chứng cứ thật.

### 4.3. Process, Action, quyền và điều kiện chuyển bước

Mỗi action cần mã, actor có quyền, điều kiện trước, input, thao tác, output, trạng thái sau, ngoại lệ, nhật ký, tác động xuống nơi khác và điều kiện nghiệm thu. Mã tham chiếu đề xuất, đối chiếu quy ước SDD trước khi cấp chính thức.

| Process / Action | Agent hoặc hệ thống | Người chịu trách nhiệm | Đầu ra và điều kiện |
|---|---|---|---|
| KB-P01 / Đăng ký nguồn | Tìm nguồn, đề xuất, nhận diện trùng | Quản trị viên | Source Register: mã, nguồn gốc, vị trí, chưa xác minh; không tự tải trái quyền. |
| KB-P01 / Xác minh nguồn và quyền | So sánh, ghi chứng cứ, nhắc thiếu | Người có thẩm quyền về nguồn/quyền | Phân biệt được lưu, nghiên cứu AI ngoài, công bố, AI CAT, trích dẫn, chỉ đối chứng; mỗi quyền có phạm vi/thời hạn/căn cứ. Thiếu rõ giữ nháp hoặc giới hạn đúng mục đích. |
| KB-P02 / Trích xuất ứng viên | Chia đơn vị, đề xuất thuật ngữ, phương pháp, loại, quan hệ, quy tắc, ca hỏi | Biên tập viên/quản trị | Ứng viên có luận điểm, nguồn version, giới hạn; nháp, chưa công bố. Kiểm trùng/mâu thuẫn. |
| KB-P02 / Đối chiếu và phân loại | Phát hiện khác phương pháp/nguồn, điểm cần chuyên môn | Người biên tập và người rà phù hợp | Giữ quan điểm riêng, kiểm liên kết, chặn lách B/C thành A. |
| KB-P03 / Gửi rà, xác nhận | Chuẩn bị gói version, nguồn, test, câu hỏi | Người rà chuyên môn được phân công | Xác nhận, yêu cầu sửa hoặc chưa đủ căn cứ; người, version, ngày, giới hạn. Chuyên gia không mặc nhiên có quyền kho hay đọc riêng tư. Chưa có người thì giữ nháp nội dung bắt buộc. |
| KB-P03 / Duyệt biên tập | Kiểm điều kiện, không tự phê duyệt | Quản trị viên/PO theo Q5 | Đủ nguồn, quyền, phân loại, xác nhận bắt buộc; một admin tự duyệt biên tập theo Q5, không tự xác nhận chuyên môn. |
| KB-P03 / Phát hành hoặc ngừng dùng | Đối soát version, quyền, tác động | Người có quyền phát hành/thu hồi | Công bố đúng phạm vi; nháp không hiện; thu hồi chặn truy xuất mới, ghi lý do/phụ thuộc. Nếu baseline duyệt là công bố thì giữ nguyên, thêm bước release riêng là đề xuất. |
| KB-P03 / Cập nhật nguồn, quyền | Liệt kê bài/rule/chunks/căn cứ chịu ảnh hưởng, đề xuất rà lại | Quản trị viên, người xác nhận khi cần | Cập nhật kiểm soát; không tự duyệt bản mới, không tự chuyển lịch sử trả lời sang nguồn khác. |
| KB-P04 / Khai thác | Hiểu ý, kiểm quyền, chọn căn cứ, tạo trả lời | F-06 và người dùng cấp quyền | Tiếng Việt, có căn cứ, tách diễn giải/góc nhìn/giới hạn; thiếu nguồn hỏi lại hoặc nói rõ thiếu; không cấp quyền mới. |
| KB-P05 / Đánh giá và bổ sung | Tổng hợp chỉ số được phép, đề xuất chủ đề/test | Quản trị viên/PO, chuyên gia | Gap theo chủ đề, bộ môn, lý do, ưu tiên, trạng thái. Pilot nhập tay dữ liệu tổng hợp, không quét Tâm sự/chat, không đề cử cộng đồng theo REQ-48 đã hoãn. |

Trình sơ đồ trạng thái chung nháp → đã duyệt → ngừng dùng (lý do thay thế/thu hồi), cùng trạng thái công việc rà riêng. Không gộp "đang rà", "chờ chuyên gia", "đã xác nhận" và "đã xuất bản" thành trạng thái trái REQ-16. Tách quyền duyệt nguồn, nội dung, tài liệu người khác, cấu hình phạm vi AI, thu hồi, xem nhật ký. Pilot một admin không làm giảm cổng chuyên môn. Nếu cần role/phân công người rà mới thì trình PO hoặc xác nhận ngoài nền tảng rồi ghi bằng chứng hợp lệ, không mở role tự ý.

### 4.4. Hợp đồng nghiệp vụ giữa tri thức và AI

F-06 cần chứng minh câu trả lời thực sự được tạo và thích ứng theo câu hỏi/ngữ cảnh, không đơn thuần khớp từ khóa rồi trả mẫu. FAQ miễn phí vẫn hữu ích tiết kiệm chi phí và tra cứu chung, tách bản có sẵn và nội dung AI tạo. Chỉ miễn/trừ lượt theo CON-05/14/15, không tự chuyển ngân sách.

```mermaid
flowchart TD
    A["Câu hỏi và bộ môn"] --> B["Kiểm quyền theo phiên và mục đích"]
    B --> C["Chọn kết quả tính đúng phiên bản"]
    C --> D["Chọn tri thức đã duyệt và tương thích"]
    D --> E{"Đủ căn cứ?"}
    E -- "Không" --> F["Hỏi thêm hoặc báo giới hạn"]
    E -- "Có" --> G["Tạo câu trả lời và dẫn nguồn"]
    G --> H["Lưu theo quyền và phiên"]
```

Hỏi tổng quan không bắt buộc lập lá số. Đối chiếu nhiều bộ môn phải tách phần từng lĩnh vực và nguồn, rồi mới tổng hợp nếu được phép. Không suy "nhiều bộ môn cùng nói" thành bằng chứng tính cách hoặc tương lai. Khi kết quả tính/nguồn đổi hoặc thu hồi, lần hỏi mới kiểm quyền và version, không dùng lại qua tóm tắt. Người dùng chọn một ghi chú không đồng nghĩa gửi cả Tâm sự/hồ sơ. Xem lại lịch sử và dùng lại cho AI là hai action khác nhau. Tách thông tin người dùng/chuyên gia cung cấp, diễn giải truyền thống theo phương pháp, tâm lý có bằng chứng và tổng hợp AI. Không đưa dữ liệu riêng vào kho chung hoặc công cụ nghiên cứu bên ngoài.

## 5. Knowledge Management Workspace và UI quản trị

Mục tiêu: admin làm theo việc cần xử lý, quản lý dữ liệu có cấu trúc, truy nguồn và xem tác động trước phát hành/thu hồi, không cần mở CSDL. CAT là nơi xem trạng thái nghiệp vụ hiện tại. SharePoint/Drive mở khi cần tài liệu gốc; NotebookLM để nghiên cứu. Không xây lại toàn bộ SharePoint/NotebookLM trong CAT.

### 5.1. Sitemap quản trị và ranh giới

| Module | Nghiệp vụ chính | Chủ sở hữu trong MVP |
|---|---|---|
| Tổng quan / Việc cần xử lý | Lối vào danh sách đang hoạt động; nội dung chờ duyệt, báo cáo, lịch cần xử lý, cảnh báo chi | F-07/10/11/12/14; dashboard tổng hợp mở rộng là đề xuất |
| Kho tri thức | Nguồn, thư viện tri thức/bài, xác minh, việc rà, khoảng trống, lịch sử | F-07 |
| Cộng đồng / Kiểm duyệt | Báo cáo, nội dung được phép xem do báo cáo, tình trạng xử lý và lý do | F-12, F-03/04 |
| Chuyên gia | Mời, xác nhận hồ sơ, gói, bật/ngưng | F-10/11 |
| Lịch hẹn cần xử lý | Vắng mặt, phản đối, tạm ngưng, bàn giao nợ, điều phối dữ liệu tối thiểu | F-11 |
| AI & Vận hành | Lượt, nhóm 35/15 và tổng 50 USD, cảnh báo, lỗi/chi, số liệu tổng hợp | F-14; AI benchmark là tài liệu test ở MVP |
| Tài khoản & quyền | Trạng thái vi phạm, hỗ trợ/khôi phục sau quyết định Q2/Q3, xóa đúng phạm vi | F-02/12/13; không đọc hồ sơ riêng |
| Nhật ký / Cấu hình | Truy vết hành động theo vùng nghiệp vụ, cấu hình đã duyệt | Mỗi tính năng sở hữu; không có module đọc mọi nội dung riêng |

Menu chức năng hoãn hoặc không có quyền không tạo tab rỗng/mở nhầm. Không mở đánh giá chuyên gia, giao dịch, nhiệm vụ thưởng lượt, tìm kiếm Cộng đồng hoặc đóng góp kho đã hoãn vì có trên sitemap.

### 5.2. Giao diện kho tri thức

| ID màn đề xuất | Mục đích | Thành phần và action | Ưu tiên đề xuất |
|---|---|---|---|
| KM-S01 | Tổng quan / hàng chờ | Nguồn chưa xác minh quyền, nháp, chờ chuyên môn, đủ điều kiện, nguồn ngừng dùng; bấm vào đúng danh sách lọc. Không hiện số giả như số thật. | Có thể gộp bộ lọc danh sách, chưa cần dashboard mới |
| KM-S02 | Danh mục nguồn | Tìm/lọc mã, bộ môn/phương pháp, tình trạng/quyền; mã, tên, tác giả, version, nơi lưu/link, quyền theo mục đích, ngày rà, số nội dung liên quan; thêm, sửa nháp, mở nguồn, xác minh, ngừng dùng. | Làm rõ F-07 tối thiểu |
| KM-S03 | Chi tiết nguồn và tác động | Bằng chứng nguồn/quyền, danh sách bài/đơn vị/quy tắc/version phụ thuộc; cập nhật quyền hoặc thu hồi có xem trước tác động, lý do, xác nhận và báo kết quả. | F-07 tối thiểu ở mức danh sách liên quan kiểm được |
| KM-S04 | Thư viện và chi tiết | Bộ lọc bộ môn–chủ đề–phương pháp; loại, version, trạng thái, quyền đọc/AI, người rà/duyệt; editor, nguồn, giới hạn, xem trước người đọc/AI, so sánh version, gửi rà/duyệt. | F-07; mở rộng từ bài sang đơn vị/rule cần CH |
| KM-S05 | Quan hệ và điều kiện luận giải | Danh sách hai đầu, loại, chiều, phương pháp, căn cứ, trạng thái; đề xuất liên kết, kiểm xung đột, quy tắc đầu vào/đầu ra/điều kiện/ngoại lệ. | Mô hình nghiệp vụ cần ngay; pilot đề xuất metadata/tham chiếu đơn giản; đồ thị tương tác và Rule Builder hoãn |
| KM-S06 | Hàng chờ review | Lọc cần biên tập, chờ xác nhận, cần sửa, đủ điều kiện, thiếu quyền; version đang rà, người phụ trách, bằng chứng/lý do; gửi rà, ghi nhận, trả về, duyệt nếu đủ. | F-07 thao tác tối thiểu; giao việc tự động/đa vai trong app đề xuất sau |
| KM-S07 | Khoảng trống | Chủ đề, bộ môn, loại, số lần tổng hợp, trạng thái; nhập tay, phân loại, mở việc nghiên cứu, ghi xử lý. Không hiện nguyên văn chat, người dùng, URL phiên hoặc dữ liệu riêng. | REQ-47 có trong pilot; không mở REQ-48 |
| KM-S08 | Test & Quality | Bộ môn/version, ca đối chứng, thiếu oracle, chờ chuyên môn, kết quả mock/real; mở chứng cứ và danh sách chịu ảnh hưởng khi đổi. | Tài liệu test có version ở MVP; màn quản trị đầy đủ là mở rộng |
| KM-S09 | Phiên bản / phát hành / nhật ký | Bản đang công bố, nháp, bị thay/thu hồi; người đổi, thời điểm, lý do, ảnh hưởng; thao tác được phép. | Lịch sử trong chi tiết F-07; nhiều release và rollback nâng cao hoãn |

**UI gọn đề xuất:** một module Kho tri thức, 3–4 tab Nguồn / Nội dung / Cần xử lý / Khoảng trống; chi tiết nguồn, quan hệ tối thiểu và lịch sử là vùng trong trang hoặc ngăn chi tiết. Không yêu cầu chín trang độc lập. Giữ S-41/S-46 và mã màn đã duyệt, đối chiếu ánh xạ trước khi cấp mã mới. Giao diện máy tính dễ làm việc, điện thoại đọc và thực hiện thao tác đơn giản; nêu giới hạn biên tập nâng cao màn nhỏ. Không kéo theo dashboard doanh nghiệp quá lớn.

**Wireframe nghiệp vụ cần Agent chuẩn bị bằng dữ liệu giả:**

- Thanh điều hướng admin và vùng công việc; Kho tri thức dùng danh sách và chi tiết để xem nguồn/quan hệ/version. Tránh thừa thẻ số liệu, lời giải thích lặp hoặc badge trang trí.
- Mẫu K-DEMO-001 với nguồn giả, phương pháp, nội dung, quyền đọc và AI độc lập, trạng thái "Nháp – thiếu xác nhận chuyên môn". Nút gửi rà có điều kiện; duyệt bị chặn và nói rõ lý do; không có đường đổi nhóm lách cổng.
- Xem trước công bố: khách/người dùng được đọc gì; AI được dùng gì; bản nào hiệu lực, nguồn/nhãn/người duyệt hiện thế nào. Xem trước không cấp quyền.
- Thu hồi: hiện danh sách tác động, người thao tác, lý do; chặn truy cập mới có kết quả rõ. Nếu một phần không xử lý được thì không báo thành công toàn bộ; nêu lỗi/cách thử lại hoặc điều phối, không mở quyền cũ.
- Case một admin, không quyền, tài liệu ngoài không mở được/hết quyền, danh sách rỗng, người khác đang sửa, mất mạng, nguồn đổi version và chỉ còn lịch sử. Trạng thái tác vụ khác trạng thái dữ liệu.
- Dùng /spec-prototype giả ở mức nghiệp vụ khi phù hợp; có danh sách màn, điều hướng, trường, action, quyền hiển thị và test. Không gọi SharePoint/NotebookLM/API thật, không viết UI sản phẩm, không tự chạy Plan/Build; không ghi PASS phần mềm nếu mới kiểm wireframe.

### 5.3. Ma trận quyền tối thiểu

| Vai trò | Đọc nguồn/nháp | Biên tập/đề xuất | Xác nhận/duyệt | Khai thác và giới hạn |
|---|---|---|---|---|
| Agent nghiên cứu | Chỉ tài liệu được giao và có quyền dùng công cụ | Đề xuất nháp, quan hệ, test | Không tự xác nhận/duyệt/phát hành/thu hồi | Không đọc dữ liệu riêng người dùng |
| Admin CAT | Đúng phạm vi nguồn/tài liệu chờ quản trị | Nhập, sửa, điều phối | Duyệt biên tập, thu hồi theo Q5 | Không đọc Tâm sự, ghi chú, lịch sử AI riêng; chỉ số liệu tổng hợp và thông tin tối thiểu |
| Người xác nhận chuyên môn | Phần được giao (trong hoặc ngoài app theo quyết định) | Nhận xét/chứng cứ | Xác nhận bộ môn, phương pháp, version; không mặc nhiên công bố | Không đọc hồ sơ cá nhân nhờ vai chuyên môn |
| Chuyên gia tư vấn | Bài/tri thức được phép như người dùng | Trả lời cộng đồng; đóng góp/rà kho chỉ khi có quy trình và quyền duyệt riêng | Không tự cấp vai admin | Dữ liệu buổi tư vấn theo grant cụ thể |
| Khách/người dùng | Bài được công bố đúng phạm vi | Không quản trị kho; hữu ích theo chức năng bật | Không duyệt | AI cá nhân hóa cần quyền và hạn mức |
| AI phục vụ CAT | Chỉ tri thức đủ quyền AI, duyệt, tương thích, và ngữ cảnh riêng được phép | Phản hồi cho người hỏi, không tạo tri thức chính thức | Không | Không biến phản hồi cộng đồng/dữ liệu riêng thành nguồn chung |

Đối chiếu baseline, không dùng vai admin/service account mở quyền ngoài nghiệp vụ. Tách xác nhận nội dung khỏi vai chuyên gia dịch vụ. REQ-28/48 tiếp tục hoãn; nếu xác nhận ngoài app thì ghi bằng chứng được phép qua F-07, không xây cổng chuyên gia đóng góp mới.

## 6. Những khoảng trống sản phẩm cần hoàn thiện cùng vòng này

Không mở scope theo cảm tính. Rà theo hành trình cần đạt, chỉ bổ sung phần thiếu thực sự. Mọi thay đổi phạm vi, quyền, trạng thái, chi phí hoặc chính sách đi qua CH và PO chọn; không giao Dev làm solution ở vòng này.

| Nhóm cần kiểm | Kết quả phải mô tả được | Chủ sở hữu |
|---|---|---|
| Tri thức có thể vận hành | Từ nguồn mới đến đơn vị tri thức, truy vết, xác minh, công bố, AI dùng và thu hồi; một nguồn nhiều bài, một bài nhiều nguồn | F-07 chủ, F-01/06 phối hợp |
| Lập và quản lý lá số | Đủ dữ liệu theo bộ môn, chọn phương pháp có giải thích, thiếu giờ không đoán, hai kết quả tồn tại độc lập, xem version cũ | F-08/09, CH-02 |
| Giá trị AI | Sinh câu tự nhiên không chỉ khớp mẫu, hỏi lại, đúng phương pháp/nguồn, không đoán cảm xúc, phân biệt diễn giải, bước tiếp hữu ích, dùng phiên theo CH-03 | F-06, F-02/05/07/08/09/14 |
| Vòng lặp giữ chân | Khám phá → Cộng đồng đúng quyền → lưu phản hồi → hỏi tiếp → quay lại hồ sơ sau 7 ngày; nguồn mất quyền vẫn giữ phần tự viết hợp lệ; không ép đặt lịch | F-01/03/04/05/06/09 |
| Liền mạch với chuyên gia | Chọn người/gói theo kinh nghiệm, phương pháp, sở trường, giá; chọn ghi chú, cố định version lá số, bàn giao đúng lĩnh vực, quyền đóng sau buổi | F-10/11/05/09, F-02 |
| Quản trị ngoại lệ | Admin biết việc cần xử lý, action, thông tin tối thiểu, không tự truy cập riêng; vắng mặt, phản đối, chuyên gia ngưng, thu hồi/xóa | F-11/12/13, F-02/10/14 |
| Chi phí, đo lường, chất lượng | Tra cứu còn dùng khi AI ngừng; tách lượt và chi; 35/15 và tổng 50, không trừ lỗi, cảnh báo, dừng khẩn cấp; mẫu số Phụ lục A, không thu nội dung riêng | F-14/06 |

**Phạm vi cần PO chốt ở lần trình tiếp:**

- Giữ REQ/CON, CH-01, F-01 đã duyệt và pilot đã chọn. Đóng lỗ hổng REQ-16/35/39/40/41/45/47/51, CON-09 và quản trị sẵn có trước.
- Đề xuất một gói thay đổi "Knowledge Model tối thiểu": đăng ký nguồn/quyền theo mục đích, ứng viên/nội dung có version, phân loại phương pháp, căn cứ nhiều nguồn, quan hệ đơn giản, điều kiện luận giải, review và tác động thu hồi. So sánh F-07 hiện có, chỉ ra đâu là làm rõ, đâu mới, phần nào giữ dưới dạng schema nghiệp vụ/seed thay vì xây UI/chức năng. Không tự cấp mã mới hoặc chốt ngày/công.
- Sau pilot: đồ thị tri thức, Rule Builder, đa vai tự động, đồng bộ SharePoint/NotebookLM, tự phát hiện gap, cộng đồng đề cử, dashboard chất lượng sâu, nhiều tầng release. Chưa cam kết trong MVP.
- Giữ backlog hệ nhà khác, Tarot/Bát Tự/Tử Vi, quan hệ nhiều người, thanh toán, nhiệm vụ đổi token và tự thu thập cộng đồng; không mở lại.

### 6.1. Ca kiểm bổ sung cho Knowledge Model và Admin UI

Đây là ý định nghiệm thu đề xuất, NOT RUN, dùng fixture giả. Đối chiếu D8 và Bộ 01/02 trước khi cấp ID mới; không cộng trùng. Mỗi ca có REQ/CON/CH, điều kiện, vai, màn, tiền điều kiện, đầu vào, bước, kết quả quan sát (được/không được), source/version, oracle, người kiểm, tầng kiểm, chứng cứ.

| Mã tham chiếu | Trọng tâm | Kết quả kỳ vọng |
|---|---|---|
| KM-T01 | Nguồn chỉ có quyền đối chứng nội bộ, thử công bố/AI | Lưu hồ sơ đúng phạm vi; chặn mục đích chưa được phép, rõ lý do; không sao chép toàn văn. |
| KM-T02 | Hai tài liệu cùng nguồn, một tài liệu khác phương pháp | Nhận biết phụ thuộc/khác phương pháp, không đếm hai xác minh độc lập và không auto-gộp. |
| KM-T03 | Một đơn vị hai căn cứ, dùng nhiều bài/quy tắc | Luận điểm truy đúng nguồn/version; sửa nháp không đổi bản hiện hành; xác định tác động. |
| KM-T04 | Agent tạo ứng viên kèm quan hệ sai/thiếu căn cứ | Giữ nháp, người duyệt thấy vấn đề và sửa/trả; AI/khách không thấy nháp. |
| KM-T05 | Người nhập đổi B→A lách cổng; xác nhận v1 trong khi v2 đổi quy tắc | Chặn duyệt sai; v2 cần xác nhận; v1 dùng nếu còn hiệu lực/quyền. |
| KM-T06 | Chọn Equal nhưng nguồn chỉ Whole Sign | Không áp nhà sai, nêu khác biệt hoặc thiếu nguồn, dùng phần tương thích. |
| KM-T07 | Nguồn chỉ cho đọc không AI; thu hồi khi đang công bố | AI không dùng; khách đọc nếu còn quyền công bố; liệt kê tác động, chặn đọc mới do CAT kiểm soát; lưu vết tối thiểu. |
| KM-T08 | NotebookLM/nguồn ngoài không truy cập nhưng bản CAT còn đủ quyền; biến thể quyền hết hạn | Không phụ thuộc công cụ nghiên cứu để trả lời; chỉ dùng bản đủ quyền; hết quyền/không xác minh theo policy thì chặn đúng phạm vi. |
| KM-T09 | Admin lọc hàng chờ chuyên môn, expert không được giao mở link thẳng | Số đếm đúng quyền, điều hướng đúng, người không quyền bị từ chối, không lộ nháp/PII. |
| KM-T10 | Xem trước AI/Khám phá rồi nguồn thu hồi, bấm nút duyệt cũ | Kiểm lại điều kiện hiện hành, chặn công bố, xem trước không cấp quyền. |
| KM-T11 | Hỏi tiếp khi nguồn trích hoặc consent được thu hồi, kể cả tóm tắt phiên | Không dùng phần mất quyền, rõ giới hạn, không mở hồ sơ khác. |
| KM-T12 | Gap từ 20 phản hồi hữu ích nhưng REQ-48 hoãn; thử đưa Tâm sự | Chỉ ghi chủ đề tổng hợp bằng tay, không có đường đề cử hoặc lấy riêng tư vào kho. |
| KM-T13 | Hai người sửa/duyệt cùng lúc hoặc đổi nguồn/quan hệ/version | Chỉ một bản hiện hành theo policy, không ghi đè xác nhận/duyệt, báo trạng thái rõ. |
| KM-T14 | Hết lượt/ngân sách, thiếu nguồn hoặc mất mạng | Tra cứu đã duyệt và hỗ trợ còn dùng, không bịa, không vượt trần, không cho admin xem nội dung riêng để sửa gap. |

Thêm tình huống thật sự thiếu về đổi nguồn/quyền/version/phương pháp, mâu thuẫn, thu hồi đang làm việc và từ chối duyệt. Chuẩn hóa LS và Golden Dataset để không bịa số; đáp án chưa có cơ sở ghi ứng viên/chờ chuyên môn. Không dùng số lượng test làm tiêu chí duy nhất.

### 6.2. Các tài liệu cần trả lại để duyệt

- **Knowledge Management Model** (gợi ý docs/design/knowledge-management-model.md): bản đồ nơi lưu, chủ sở hữu, nguồn sự thật, so A/B/C và căn cứ, đối tượng/quan hệ, dữ liệu mẫu, Process/Action, quyền, vòng đời, nguồn gốc, ảnh hưởng thu hồi, điều kiện AI dùng; baseline/đề xuất MVP/hoãn.
- **Knowledge Management UX** (gợi ý docs/design/knowledge-management-ux.md): sitemap admin/kho, ánh xạ màn cũ, wireframe/prototype giả, điều kiện hiển thị, trường, action, lỗi/trống, quyền và phụ thuộc; truy từng màn/action đến nghiệp vụ, chọn UI tối giản.
- Delta F-07/F-06/F-08/F-09 và nơi liên quan (F-01 chỉ CH nếu cần); ma trận REQ/CON/T/VIS/LS, Bộ 02 và ca thực thiếu. Danh sách scope đổi và lựa chọn PO, không tự áp rộng.
- Báo cáo nghiên cứu/dữ liệu mục 3: nguồn xác minh, quyền, nội dung nháp/đủ điều kiện, Golden Dataset, test và chứng cứ; kết quả prototype nếu có. Không coi backlog 80 mục hoặc thêm 14 test là hoàn thành chất lượng.
- Gói bàn giao Dev hiện hành: manifest version, quyết định PO/chờ Dev/chuyên môn/pháp lý, nghiệm thu, thiếu hụt và phần không thuộc pilot. Rà đúng delta, trình một lần; nhóm độc lập đã đủ điều kiện vẫn có thể trình PO riêng.

## 7. Kết thúc giai đoạn Product/BA — không kéo dài review vô hạn

Tách ba mức để biết lúc nào bàn giao được:

1. **Sẵn sàng trình duyệt nghiệp vụ:** đặc tả và nguồn quyết định rõ, test có kết quả kỳ vọng kiểm được, ma trận truy vết đủ theo hành vi, lỗi Nghiêm trọng/Nặng còn mở được xử lý đúng quy tắc SDD; vấn đề Nhẹ không ảnh hưởng quyền/hành vi có thể ghi nợ với PO. Không tự chấp nhận rủi ro.
2. **Sẵn sàng giao Dev đánh giá:** PO duyệt phiên bản/phạm vi nghiệp vụ. Có danh mục phụ thuộc, quyết định mở dành cho Dev, dữ liệu ứng viên và ca nghiệm thu. Dev có thể triển khai phần độc lập, trên dữ liệu giả khi điều kiện thật chưa có. Không lấy việc chưa có kết quả test tự động làm lý do kéo dài review văn bản vô hạn, cũng không dùng verdict AI thay duyệt PO.
3. **Sẵn sàng mở pilot dữ liệu thật:** đánh giá riêng sau khi Dev làm và có bằng chứng nghiệm thu, nguồn/quyền và chuyên môn được xác nhận, baseline CH-02/03 chốt, kiểm an toàn/bảo mật/xóa dữ liệu và nhà cung cấp, có duyệt chi và pháp lý. Không thuộc vòng này.

Trình F-07 sau khi áp Q5, sửa CAT-R8-01..04 và có đề xuất Knowledge Management Model/UI tối thiểu đã đối chiếu baseline (mục 4–6); chỉ ra điều kiện nào đóng và phần nào còn cần CH/PO, không chờ mọi chức năng mở rộng; F-02 tách quyết định sản phẩm #35 khỏi chứng minh Dev. Các nhóm khác có thể trình cùng một lần với bảng phiên bản, không bắt PO đọc lại toàn bộ nếu chỉ có diff nhỏ. Sau một vòng chỉnh và rà có mục tiêu, báo các thiếu hụt thực sự còn chặn; không yêu cầu thêm vòng chỉ để làm sạch chữ không ảnh hưởng kết quả.

Cuối vòng gửi một bản bàn giao hiện hành cùng các tài liệu ở mục 6.2, bảng phiên bản và phát hiện còn mở; báo số ca phủ đầy đủ/một phần/thiếu, số oracle cần chuyên môn, số nguồn đã tự xác minh/quyền chưa rõ và số nội dung tri thức ở từng mức. Tách 21 lượt mô hình quy tắc khỏi test phần mềm và prototype UI. Làm rõ 33 + 5 khoảng trống; đừng ghi toàn bộ đã khép nếu 5 hàng F-01 vẫn chưa có ánh xạ xác nhận.

**Không thay đổi phạm vi pilot hoặc ngân sách, không tự duyệt đặc tả/CH, không /spec-plan, /spec-review plan, /spec-build, /spec-accept, /spec-release; không viết solution, code, chọn nhà cung cấp, dùng dữ liệu thật, gọi API, chi tiền, commit/push.** Dùng /spec-research, /spec-change (đề xuất thay đổi) và /spec-review spec F-## cho phần nghiệp vụ. Các báo cáo R/RS cũ giữ nguyên, chỉ thêm bằng chứng mới. Chuyển tiếp Dev khi PO duyệt từng nhóm; không chờ mọi điều kiện ra mắt mới bàn giao để đánh giá kỹ thuật.

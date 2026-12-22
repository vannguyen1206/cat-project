# CAT | Review 09 — Chốt mô hình tri thức, quyền khai thác, dữ liệu và bàn giao nghiệp vụ

**21/12/2026 · Dự thảo phản hồi để PO vannguyen1206 gửi Agent · Chưa phải phê duyệt văn bản CH hay đặc tả.**

## 0. Kết luận và next step

Tiếp tục hoàn thiện ngay ở giai đoạn Product/BA; không quay lại thiết kế kỹ thuật hoặc viết solution. Review 08 đã tạo bước tiến đúng: mô hình tri thức không còn chỉ là danh sách bài viết, có nơi lưu nguồn, quy trình nghiên cứu, phân loại, kiểm duyệt, phiên bản, tác động và UI quản trị. Danh mục bàn giao đã tách lịch sử. Tuy nhiên, tôi chưa duyệt toàn bộ gói và chưa coi F-07 đã khóa nghiệp vụ.

Căn cứ vòng này: F-07 bản 5 (MD5 nội dung chuẩn hóa xuống dòng LF: `e92eb033f1a6c300a02f64fb5994d3c9`) và Knowledge Management Model (`49172cd477ef19962735dbb565e2ea8d`) khớp danh mục gửi; KM UX, CH-05, sổ KM-T/D8 và báo cáo Agent Review 08. Chưa nhận toàn văn CH-03/04, các bản F-02..06/F-08..14 mới nhất, toàn bộ CSV phủ ca, RS-04 và mã wireframe/test hiện hành. Không tuyên bố đã kiểm những tài liệu hoặc kết quả chạy chưa nhận. F-07 có hai chỉnh sửa sau R-13 chưa được reviewer kiểm lại.

| Mặt đánh giá | Kết quả báo cáo vòng này | Kết luận |
|---|---|---|
| Đặc tả | Agent báo 13 tính năng F-02..F-14 đạt mức rà văn bản; F-01 đã duyệt bản 3 | AI ĐƯỢC không thay duyệt PO; chỉ F-01 duyệt nghiệp vụ |
| KM | Model, UX, F-07, CH-05, 14 kiểm wireframe đạt | Có thể hoàn thiện và trình quyết định phạm vi; chưa có test phần mềm |
| Dữ liệu | 112 ca đã rà thủ công: 58 đủ, 40 một phần, 5 baseline F-01, 7 chờ quyết định, 1 thiếu, 1 hoãn | 51,8% số ca đã rà được phủ đầy đủ theo báo cáo; 54 chưa ở trạng thái “đủ”, không phải 54 lỗi. Không suy rộng tỷ lệ này sang toàn bộ 304 mã |
| Nguồn | 20 nhóm: 9 xác minh nội dung, 9 một phần, 2 chưa mở; quyền rõ 2 | Quyền sử dụng theo từng mục đích còn là điểm nghẽn; chưa có xác nhận chuyên môn |
| Tri thức | RS-04: 80 đề xuất (A6/B66/C8), 0 bài biên tập | Backlog, chưa phải kho nội dung đủ điều kiện ra mắt |
| Golden, AI | Chưa có ca Golden xác minh độc lập nguồn thứ hai; benchmark là kế hoạch | Không lấy kết quả từ CAT làm oracle; không gọi API thật |
| Nghiệm thu | 0 ca phần mềm CAT thật chạy | NOT RUN; mô hình quy tắc/wireframe là các lớp chứng cứ riêng |

**Next step:** xử lý các lựa chọn và mâu thuẫn nghiệp vụ dưới đây, hoàn thiện gói dữ liệu tối thiểu thực sự dùng được, rà delta liên tính năng rồi trình một lần đúng phiên bản. Có thể trình song song nhóm đã đủ điều kiện độc lập. Không yêu cầu chờ toàn bộ Golden hay điều khoản nhà cung cấp mới cho Dev đánh giá các phần đã duyệt bằng dữ liệu giả.

## 1. Các lựa chọn để đưa vào bản sửa

Các lựa chọn sau là hướng đề xuất để PO gửi Agent soạn/chốt bản dự thảo; không tự chuyển trạng thái CH/REQ/spec thành Đã duyệt. Nếu thay đổi baseline, ghi diff và trình đúng thủ tục /spec-change. Không gộp nhiều quyết định khác nhau dưới một nhãn A/B/C.

| Nhóm | Hướng tôi đề nghị | Điều kiện/giới hạn |
|---|---|---|
| CH-03 | Giữ nguyên nguyên tắc ở Review 08: cho phép hỏi tiếp trong phiên với phạm vi consent rõ; khi mở lại, sử dụng dữ liệu đã lưu phải kiểm lại quyền | Gửi toàn văn CH-03 và diff REQ-09/37/39/45 cùng ca D8-01/02, KM-T11. Chưa duyệt nguyên văn chưa được xem. Không chốt cứng 6 lượt. |
| CH-04 | Chọn đúng **một thông báo email trung tính** cho bên còn lại khi lịch lần đầu chuyển “Cần kiểm tra” vì phản đối, nếu bảng thư hiện tại chưa có sự kiện tương đương | Không gửi lý do, lá số, tổng kết hoặc thông tin riêng trong email. Link yêu cầu đăng nhập và kiểm tra quyền; cả hai bên thấy trạng thái trong CAT; admin thấy việc cần xử lý. Nếu đã có email cập nhật tương đương thì tái dùng, không gửi thêm. Trình nguyên văn CH cho REQ-27. Giữ 7 ngày phản đối và mốc bàn giao đã chọn; không thay đổi vì thư lỗi. |
| CH-05 | Chọn **A của CH-05 (gói KM tối thiểu)**, có các làm rõ ở mục 2–5 | Đây là quyết định phạm vi, không phải lựa chọn mua SharePoint. Quan hệ/căn cứ ở mức metadata và mẫu dữ liệu; không thêm đồ thị, Rule Builder, luồng tự động, vai đăng nhập mới. Pilot có thể một bài = một đơn vị, nhưng không đồng nhất hai khái niệm về sau. |
| F-07 | Nhãn đề xuất: A — Hướng dẫn & thông tin chung; B — Quy ước & diễn giải chuyên môn; C — Tâm lý & an toàn. Người xác nhận theo chuyên môn phù hợp; người rà phân loại khác người sửa khi hạ điều kiện | Chưa bố trí người thật. Không tự chỉ định chuyên gia, không lấy Agent thay người xác nhận. PO/đại diện được chỉ định có thể rà phân loại hành chính khi đủ căn cứ; không thay xác nhận phương pháp hoặc tâm lý. B/C thiếu người thì giữ nháp. Bài B+C phải đáp ứng cả hai phạm vi chuyên môn liên quan. |
| F-02 #35 ca 3 và F-12 | Giữ hỗ trợ thủ công có xác minh, màn kết quả hạn chế sau xác minh, không thêm email riêng vì khóa. Đề xuất mục tiêu phản hồi hỗ trợ trong 1 ngày làm việc khi có người trực pilot, không cam kết khôi phục thành công trong thời hạn này | Chưa có người phụ trách hoặc bằng chứng chống lạm dụng: #35 ca 3 giữ [B], yêu cầu Dev đưa phương án, ước công và mô phỏng trước khi mở đăng ký thật; không quyết định kỹ thuật tại Product. |
| F-12 hạn khóa | Tách ẩn nội dung, hạn chế tương tác, khóa truy cập; khóa có lý do, phạm vi, thời điểm bắt đầu/kết thúc nếu tạm thời. Đề xuất lựa chọn tạm thời 24 giờ/7 ngày do admin chọn theo căn cứ; việc khóa không thời hạn phải có lý do và bước xem xét được PO quy định | Chưa duyệt bảng chế tài hay tự động nâng mức. Trình ma trận hành vi vi phạm/mức xử lý, người có quyền, kết thúc sớm/hết hạn; không khôi phục nội dung đã ẩn/xóa chỉ vì hết khóa; không cản quyền xóa dữ liệu hoặc xem lý do của chính chủ sau xác minh. |
| REQ-46 trên Khám phá | Đồng ý làm rõ hành vi đánh dấu “Hữu ích” của người đăng nhập với bài được phép đọc nếu nằm trong mục tiêu đo hiện hành; không biến thành bình luận hay mạng xã hội | Đối chiếu F-01 #15 và Phụ lục A, tạo CH tiếp theo nếu thêm hành vi chưa có ở bản được duyệt. Một lựa chọn hữu ích hiện hành trên mỗi tài khoản/đối tượng, có thể bỏ chọn; chốt đơn vị đo bài hay version, không cộng trùng do thao tác lại. Không hiển thị số công khai nếu chưa được duyệt. Không sửa thân F-01 trước duyệt CH. Xử lý cả 5 dòng baseline F-01, không chỉ B2-01-07. |

Tập hợp các điểm thật sự cần PO quyết thành tối đa 5 nhóm tại cuối vòng, mỗi nhóm ghi rõ khuyến nghị, hệ quả và văn bản/diff cần xác nhận. Các điểm chưa đủ dữ liệu hoặc phụ thuộc Dev/chuyên môn phải giữ mở với chủ trì và điều kiện đóng, không yêu cầu PO ký duyệt giả định kỹ thuật hay xác nhận chuyên môn thay người phù hợp.

## 2. Chốt ý nghĩa nơi lưu trữ và quan hệ nghiệp vụ

**Chọn hướng B trong bảng phương án lưu trữ của KM Model cho pilot:** kho tài liệu/project folder có quản lý, tách riêng CAT + nghiên cứu thủ công bằng Agent/NotebookLM nếu đủ quyền + kho tri thức chính thức của CAT. Có thể dùng SharePoint nếu CAT đã có môi trường riêng được phép sử dụng, sau khi xác minh điều kiện và chi phí. Không dùng kho công ty EAERA mặc định; không đăng ký dịch vụ mới; không đồng bộ tự động hoặc coi NotebookLM là kho chạy của CAT. Dev mới chọn giải pháp lưu trữ, công cụ, database, API, bảo mật, nhập/xuất.

| Nơi/đối tượng | Trách nhiệm và nguồn dữ liệu có thẩm quyền |
|---|---|
| Kho tài liệu gốc | Bản tài liệu và phiên bản được phép lưu; nguồn chỉ được tham chiếu thì giữ định danh, vị trí và chứng cứ được phép. Không bắt admin phải mở công cụ nghiên cứu khi vận hành CAT. |
| Danh mục nguồn CAT | Chủ sở hữu, bản nguồn, quyền theo mục đích, căn cứ xác minh, thời hạn, người xác nhận, phụ thuộc. Trong giai đoạn chuẩn bị có thể dùng tệp; khi chuyển sang CAT cần đối soát, chốt mốc chuyển và một nơi cập nhật quyền hiện hành. |
| Workspace nghiên cứu | Agent đề xuất luận điểm, quan hệ, câu hỏi, bản nháp, dẫn vị trí trong nguồn. Kết quả nghiên cứu không phải nguồn xác nhận cuối, không có quyền tự công bố. |
| Knowledge Base CAT | Nguồn sự thật về bản tri thức được phép khai thác, nhãn, quyền và trạng thái duyệt. Bài Khám phá là một cách trình bày, lượt hỏi AI là cách khai thác khác. Cả hai kiểm cùng căn cứ và quyền hiện hành. |
| Hồ sơ riêng | Lá số, ghi chú, Tâm sự, kết quả tư vấn, phiên AI lưu theo quyền riêng. Không đưa vào workspace nghiên cứu, seed, gap, benchmark hoặc KB chung. |
| Bộ kiểm và backlog gap | Ca giả, đáp án đối chứng, lỗi thiếu nguồn và nhu cầu tri thức theo chủ đề, tổng hợp không nhận diện. REQ-47 nhập tay; REQ-48 vẫn hoãn. |

Chốt mô hình **nghiệp vụ**, không vẽ schema kỹ thuật:

- Source ID → Source Version → Source Evidence (luận điểm, vị trí trong nguồn, mức hỗ trợ, quyền) → Knowledge Unit Version. Một nguồn có thể hỗ trợ nhiều đơn vị; một luận điểm cần nhiều nguồn; không đếm lại một tài liệu chép từ nguồn khác như xác nhận độc lập.
- Knowledge Unit Version → quan hệ/điều kiện áp dụng, ngoại lệ, phương pháp và giới hạn → bài Khám phá hoặc căn cứ AI. Quan hệ “liên quan”, “bổ sung”, “mâu thuẫn theo phương pháp” không là quan hệ nhân quả và không được tự suy diễn thành kết luận thực tế.
- Published Article Version là đối tượng trình bày; Knowledge Unit Version là nội dung đủ ngữ nghĩa, có căn cứ và có thể dùng riêng. MVP được triển khai tối giản 1:1 nếu đáp ứng được hành vi, không ép Dev xây bộ soạn tách bài/quy tắc nhiều tầng. Mô hình đích có thể 1:N/N:M; nếu chưa hỗ trợ, đánh dấu rõ ca ngoài phạm vi thay vì báo đạt. Truy được luận điểm tới căn cứ, và từ nguồn tới nơi phụ thuộc, là bắt buộc.
- Interpretation Rule Version là quy ước/điều kiện luận giải có nguồn và giới hạn. Không phải công thức thiên văn hay phép tính F-08, không để AI tự tính lại. Giữ mô tả metadata đơn giản của phương pháp, dữ liệu tối thiểu, trường hợp thiếu, không áp dụng, nguồn tương thích; không xây Rule Builder hoặc tự thực thi đồ thị trong pilot.
- Bằng chứng xác nhận chuyên môn gắn đúng phiên bản và phạm vi (không chỉ gắn tên người). Thay nội dung, thay phương pháp, thay nguồn dùng làm căn cứ hoặc đổi quyền cần xác định tác động; không nâng quyền tự động.

## 3. Điểm phải sửa trước trình F-07/CH-05

Mã R9 dưới đây là nhận xét mới ở tầng Product, không phải phát hiện do R-13 ghi. Kiểm theo ảnh hưởng hành vi, không tự tăng số Nặng cũ.

| Mã | Phát hiện cụ thể | Hành vi phải thống nhất và nơi sửa |
|---|---|---|
| CAT-R9-01 | F-07 bước 2/ĐK 2: “đã duyệt và công bố”; ĐK 14/23/24 lại cho quyền đọc và AI độc lập. KM Model cũng ghi “đã xuất bản = đã duyệt + đang công bố”. | Tách **đã duyệt nội dung** với **được phép khai thác theo kênh/mục đích**, kể cả trạng thái hiệu lực theo bản. Nháp không dùng kênh nào. Đã duyệt chỉ đọc nếu có quyền công bố; AI chỉ dùng nếu đủ quyền AI và căn cứ có thể trình bày hợp lệ theo CON-09. Bản chỉ đối chứng giữ ngoài kho khai thác. Nếu quyền AI có nhưng không có quyền công bố bài, không tự tạo trang công khai; nếu không thể dẫn nguồn/kết quả hợp lệ thì không dùng làm căn cứ. |
| CAT-R9-02 | ĐK 23 có bốn mục đích khai thác nhưng chưa quản việc sao chép/lưu tài liệu gốc hoặc gửi vào AI nghiên cứu bên ngoài; nguồn X có quyền đọc không có nghĩa được tải lên. | Giữ 4 mục đích F-07 (đọc/công bố nội dung CAT, AI phục vụ khách, trích đoạn công khai, đối chứng nội bộ) và thêm kiểm soát **nơi lưu bản gốc/được sao chép** và **xử lý nghiên cứu ngoài CAT** trong Source Register. Làm rõ “đọc” không phải quyền đọc website nguồn. Ghi căn cứ, phạm vi, hạn, bên được xử lý, trạng thái, điều kiện và bằng chứng được duyệt. Không mặc định giấy phép cho mọi mục đích. Thiếu thông tin vẫn đăng ký nguồn/nháp nhưng không thực hiện việc chưa được phép. |
| CAT-R9-03 | Một bài có nhiều căn cứ/đơn vị nhưng F-07 chủ yếu “mọi bài cùng nguồn bị ảnh hưởng”; không rõ khi một nguồn bị rút, còn nguồn khác. | Xem trước tác động theo phiên bản + luận điểm + mục đích. Khi nguồn mất quyền, chặn ngay phần phụ thuộc tương ứng; nếu không thể tách an toàn trong MVP, dừng cả đơn vị/bài ở kênh ảnh hưởng. Không tự coi còn một nguồn là đủ để tiếp tục, không đổi nguồn của lịch sử. Admin rà và duyệt lại căn cứ/thay bản khi đủ; nguồn không bị ảnh hưởng vẫn hoạt động. Gỡ nguồn không bị cổng duyệt chặn. |
| CAT-R9-04 | F-07 ĐK 3 nói nhóm nghiêm nhất và người rà chuyên môn theo nhóm; B+C có thể cần cả chuyên môn phương pháp và tâm lý. ĐK 25 “Có→Không” chưa định nghĩa tên trường. | Dùng nhóm/điều kiện thực tế ở từng luận điểm; nội dung nhiều nhóm phải có đủ xác nhận tương ứng. Chặn hạ nhóm hoặc bỏ yêu cầu xác nhận bằng đường sửa bản/cập nhật quyền. Gọi tên trường và action chính xác; thiếu người xác nhận thì nháp. Nhãn “chung” không miễn cổng. Rà mẫu thật K2-03 (cách nhập thiếu giờ khác khẳng định giới hạn tính) và K2-17 (lời gợi mở biên tập khác tư vấn có tác động). |
| CAT-R9-05 | F-07 ĐK 3: đổi A→B/C sau duyệt “bài về nháp”, ĐK 4/16: bản cũ vẫn công bố tới khi bản mới duyệt. | Tách hai sự kiện: (a) phát hiện bản A **đang công bố** bị gán sai nhóm/căn cứ không đạt → dừng ngay bản đó ở mục đích ảnh hưởng; (b) v2 mới thêm luận điểm B/C → v2 giữ nháp, v1 A vẫn dùng nếu chính nó còn hợp lệ. Không làm mất lịch sử; ghi lý do, không tái xác nhận tự động. |
| CAT-R9-06 | F-07 bước 4 nói lịch sử AI đã nêu bài vẫn xem được; ĐK 16 cho mở v1 lịch sử nếu còn hợp lệ. Thu hồi quyền/vi phạm/xóa có thể làm nội dung trích không còn được xem. | Đối chiếu REQ-18/23/51 với F-05/06/13. Phân biệt bài bị thay, ngừng khai thác do quyền, thu hồi vì sai/vi phạm và nguồn mất phép trích. Không mở trực tiếp bản thu hồi; lần hỏi mới không dùng dữ liệu đó kể cả tóm tắt. Lịch sử câu trả lời/phần tự viết chỉ giữ và hiển thị trong phạm vi còn hợp lệ; đoạn trích không còn quyền phải chịu quy tắc mất nguồn, thông báo trung tính. Không dùng CON-15 như ngoại lệ giữ bản sao riêng. |
| CAT-R9-07 | UX gửi rà chỉ khi đủ nguồn+quyền; hàng chờ đồng thời có “thiếu quyền”, chưa rõ người xem/đường đưa vào hàng chờ. | Cho lưu nháp/đánh dấu “cần xác minh nguồn/quyền” để quản trị xử lý; gửi chuyên gia rà nội dung chỉ khi có quyền chia sẻ đúng người nhận và dữ liệu đã được sàng lọc. Chặn duyệt/khai thác nếu thiếu điều kiện, không chặn nhập backlog hợp lệ. Tách người rà ngoài CAT ghi bằng chứng với quyền đăng nhập. Không mở vai mới trong app. |
| CAT-R9-08 | Model và F-07 dùng 3 trạng thái + lý do, data.md nêu 4; UX “hủy duyệt” về nháp, “thu hồi” ngừng dùng. Ranh giới bản nháp sau hủy duyệt có thể lẫn bản đã xác nhận. | Một bảng chuyển trạng thái nghiệp vụ: nháp, bản được duyệt/hiệu lực, đã thay, thu hồi/không còn hiệu lực; trạng thái chính xác đối chiếu REQ-16/data.md, không tự đổi baseline. Tách trạng thái công việc, quyền từng mục đích và thời điểm. Hủy duyệt/thu hồi tức ngừng khai thác, lưu chứng cứ lịch sử; muốn tái công bố kiểm lại theo version/quyền hiện hành. Dev chọn biểu diễn kỹ thuật. |
| CAT-R9-09 | F-07 ĐK 7 từ chối email/URL/số điện thoại trong gap, nhưng tên/chi tiết tự nhiên không phát hiện; ĐK 10 chỉ người kiểm, không quét. | Giữ nhập tay, dùng danh mục/chủ đề tổng quan, không có trường dán hội thoại. Người nhập kiểm và xác nhận không chứa dữ liệu cá nhân; không lấy lịch sử chat/Tâm sự làm nguồn. Nếu lỡ ghi dữ liệu riêng, phải có action sửa/xóa, không lan vào nghiên cứu/KB. Bổ sung ca lời tâm sự không chứa email hay số điện thoại. Không tuyên bố lọc hết PII bằng vài trường mẫu. |
| CAT-R9-10 | F-07 ĐK 5 [30 giây] cho màn đã mở, yêu cầu kế tiếp phải chặn; nguồn ngoài mất truy cập chưa rõ có còn quyền. | Thời điểm thu hồi/ngừng quyền có hiệu lực tại mọi yêu cầu mới do CAT kiểm soát, không ân hạn 30 giây. Màn đang mở và bản ngoài CAT có giới hạn, không cam kết xóa hồi tố. Link ngoài lỗi không mặc nhiên mất quyền; kiểm căn cứ còn hiệu lực, trạng thái “cần rà”, thời hạn; nếu chưa xác minh được quyền bắt buộc thì dừng mục đích liên quan. |

Các điểm R9-01..06 có thể làm sai quyền khai thác, sai căn cứ và sai ngữ cảnh AI; phải giải quyết ở mức văn bản và ca kiểm trước đề nghị duyệt phần liên quan. R9-07..10 cũng không bỏ nếu tác động quyền/hiệu lực. Trường hợp chỉ lỗi chữ/nhãn có thể ghi nợ nếu PO chấp nhận. Rà lại F-01 theo hướng đối chiếu, chỉ sửa qua CH. Không dùng thiết kế kỹ thuật để thay cho quyết định nghiệp vụ.

## 4. UI quản trị và quy trình người thật vận hành

Giữ sitemap và bốn tab kho **Nguồn / Nội dung / Cần xử lý / Khoảng trống**. Không phát sinh dashboard chất lượng, đồ thị, Rule Builder, giao việc tự động hoặc menu mới chỉ vì có wireframe. CAT quản trị trạng thái và quyết định; file gốc mở ngoài khi cần và được phép.

| Tab / màn | Trường và thao tác tối thiểu | Điều gì phải nhìn thấy trước quyết định |
|---|---|---|
| Nguồn (S-41) | Tìm/lọc nguồn, version, nơi lưu, người sở hữu/xác minh, quyền theo mục đích, căn cứ/hạn, danh sách phụ thuộc; đăng ký, cập nhật, đánh dấu cần rà, ngừng dùng | Phân biệt quyền lưu nguyên bản, nghiên cứu bên ngoài, công bố/đọc, AI, trích đoạn và đối chứng. Trường hết hạn và “không rõ” nhìn thấy được; không có nút tải/chia sẻ nếu thiếu quyền. |
| Nội dung (S-41) | Mã, bộ môn, chủ đề, phương pháp, loại, A/B/C, nguồn/luận điểm, bản nháp và bản hiệu lực, điều kiện/giới hạn, quyền theo kênh, người nhập/xác nhận/duyệt; lưu nháp, gửi rà phù hợp, xem trước, duyệt, rút | Hai trạng thái đọc/AI riêng; xem bản nào người dùng thực sự thấy, căn cứ AI thực sự được dùng gì. Người duyệt biết thiếu mục nào, không gắn “đã xác nhận chuyên môn” khi chỉ duyệt biên tập. |
| Cần xử lý (S-41) | Bộ lọc/pending source rights, cần biên tập, chờ người rà, yêu cầu sửa, sắp hết hạn (nếu có căn cứ), đủ điều kiện duyệt, cần rà tác động | Mỗi hàng có người phụ trách hoặc “chưa phân công”, việc tiếp theo, phiên bản; số đếm theo quyền/trạng thái, không yêu cầu giao việc tự động. |
| Khoảng trống (S-46) | Chủ đề, bộ môn, loại, số gặp ghi thủ công, trạng thái; nhập, sửa, đóng, mở lại hoặc tạo ứng viên nháp theo lối được duyệt | Không có nguyên văn hội thoại, URL phiên, định danh, lá số; chưa có tri thức thì ghi backlog, không tự tạo bài chính thức. Không mở REQ-48. |

Mô phỏng tối thiểu 4 hành trình dữ liệu giả trong wireframe có sẵn: (1) admin nhập nguồn và nháp A đủ quyền đọc nhưng không AI; (2) nháp B chưa xác nhận bị chặn, xem việc cần xử lý và ghi bằng chứng giả có nhãn; (3) mất quyền AI của nguồn tác động hai bài nhưng quyền đọc vẫn còn, rồi mất quyền đọc; (4) phát hiện sai phân loại ở bản đang công bố khác với sửa bản nháp mới. Đối chiếu tất cả với quyền người đăng nhập. Người xác nhận ngoài hệ thống không có đường mở dashboard admin. Rà ảnh màn desktop/mobile, chữ trạng thái, điều kiện bấm, lỗi/rỗng/xung đột/không có quyền; bản mẫu giả không chứng minh cổng máy chủ.

Ngoài kho, giữ lối công việc quản trị đã đặc tả F-10/11/12/13/14: chuyên gia chờ bật/ngưng, lịch cần xử lý, báo cáo nội dung, yêu cầu xóa, ngân sách/lượt và số đo. Một trang tổng quan “Việc cần xử lý” chỉ là điều hướng đến danh sách đã có; không cần thêm module cho pilot. Không có màn xem Tâm sự, ghi chú, lịch sử AI, hồ sơ riêng hàng loạt hay đọc nội dung để đo chất lượng. Cập nhật ánh xạ S-xx/REQ/F/ĐK và owner sự kiện. Chỉ mô phỏng UI nghiệp vụ, không viết UI sản phẩm.

## 5. Hợp đồng nghiệp vụ giữa KB, AI, lá số và ghi chú

- F-06 nhận ý định và phương pháp/phiên bản lá số đã chọn từ F-08/09 theo quyền hiện hành. Tri thức thuộc phương pháp khác chỉ được dùng làm phần so sánh có nhãn và khi phù hợp câu hỏi; không dùng để kết luận nhà hoặc con số của bản khác. Hỏi tiếp phải kiểm quyền lại; không lấy toàn bộ lịch sử, bản tóm tắt chứa dữ liệu đã thu hồi hoặc nguồn hết hiệu lực.
- Mỗi luận giải quan trọng truy được căn cứ đã duyệt, đúng phiên bản, đúng phạm vi; tách số tính được, quy ước/diễn giải truyền thống, lời chuyên gia, ý kiến cộng đồng, và gợi mở AI. Không tự biến đánh giá hữu ích thành bằng chứng chuyên môn. Tri thức AI không có căn cứ phù hợp thì nói giới hạn và vẫn gợi ý bước tiếp phù hợp, không bịa nguồn/kết quả.
- Bài viết được đọc không mặc nhiên dùng làm căn cứ cho AI hoặc quyền trích vào ghi chú. Trích dẫn lịch sử tuân F-05/13; phiên mới không dùng bản đã thay hay rút. Khi hết lượt/hết ngân sách vẫn giữ tra cứu có sẵn đúng quyền, hỗ trợ an toàn, hồ sơ/ghi chú còn quyền. Giữ 10 lượt/ngày, 35 USD chat + 15 USD dự phòng, cảnh báo 50/75/90%; chưa chi.
- Không thêm xử lý tự động nội dung cá nhân nhằm “học” từ câu hỏi. Đường cải tiến pilot: tín hiệu tổng hợp được phép → admin ghi gap không nhận diện → nghiên cứu nguồn đủ quyền → ứng viên nháp → rà/duyệt → tri thức hiệu lực; áp dụng quy trình giống mọi nguồn khác.

## 6. Dữ liệu và test: đóng theo chất lượng chứ không theo số lượng

### 6.1. Chốt 112 ca đã rà và phạm vi phần còn lại

Xuất bảng chi tiết 112 dòng (ID ổn định, feature owner, REQ/CON/CH, ĐK, tiền điều kiện, fixture ID, bước, kết quả mong đợi, nguồn/oracle, phụ thuộc, trạng thái):

- 40 “Một phần”: chỉ rõ mệnh đề nào chưa được bao phủ, thêm điều kiện nếu thuộc phạm vi; ca tích hợp có chủ của từng đầu vào/đích đến và không coi chỉ có tên REQ là đủ.
- 1 “Thiếu”: nêu ID, lý do, chủ trì; sửa nếu trong pilot, nếu hoãn phải có quyết định. 7 “Chờ”: nối quyết định/phụ thuộc chính xác. 1 hoãn giữ mã và lý do. 5 baseline F-01: tạo bảng delta/CH nếu thiếu thực; không ép sửa toàn bộ F-01.
- 58 đủ: lấy mẫu có rủi ro (riêng tư, thu hồi, phương pháp, nhầm kênh, lịch hẹn, ngân sách) đối chiếu oracle độc lập. Báo phủ hành vi và bằng chứng, không tuyên bố PASS. Với 192 mã còn lại trong 304 (nếu các nhóm không trùng), phân loại dữ liệu thuần/Golden/benchmark/ca nghiệp vụ/hệ số; ghi những mã chưa áp dụng, không bỏ mất phần chưa rà hoặc tính lại 112.
- Sổ KM/D8 hiện chủ yếu là bảng trỏ dòng. Giữ mã KM-T01..14 và D8-01..12 nhưng mỗi ca phải tự đủ thông tin để Dev đọc và thực hiện; trỏ tài liệu theo ID/mục + version, không chỉ theo số dòng thay đổi. KM-T02 không nên phụ thuộc hãng lưu trữ; KM-T03 kết quả luận điểm/căn cứ do Product xác định còn Dev quyết cách lưu; D8-09 số đếm mong đợi do nghiệp vụ quyền xác định, Dev chọn cách thực hiện; D8-10 chờ nguồn đối chứng thứ hai; tách phần độc lập [S] và phần chuyên môn/chờ [B] bằng subcase. Số 14 kiểm wireframe không phải KM-T01..14 đã chạy.

### 6.2. Fixture kiểm xuyên tính năng (đề xuất, dữ liệu giả; tất cả phần mềm NOT RUN)

Mở rộng dataset bằng một fixture nhỏ có quan hệ thật để tái dùng, không cấp mã bài sản phẩm thật. Mỗi nguồn dùng tên/URL giả example.test, quyền là giả lập, không phải giấy phép có thật.

| Fixture | Dữ liệu ban đầu |
|---|---|
| SRC-KM-01:v1 | Có quyền công bố nội dung CAT và AI, không trích nguyên văn, nguồn cho A. |
| SRC-KM-02:v1 | Có quyền công bố, không AI; trích nguyên văn không được phép. |
| SRC-KM-03:v1 | Chỉ đối chứng nội bộ, không chuyển vào công cụ nghiên cứu ngoài CAT. |
| SRC-KM-04:v1 | Chỉ quy ước Equal; căn cứ chuyên môn giả đã xác nhận đúng v1. |
| SRC-KM-05:v1 | Cùng nguồn gốc với SRC-KM-04, không phải xác minh độc lập. SRC-KM-06:v1 là ứng viên khác phương pháp Whole Sign. |
| UNIT-A:v1 | Hướng dẫn chung với SRC-KM-01; bản đã duyệt, được đọc và AI; UNIT-A:v2 nháp thêm luận điểm B chưa xác nhận. |
| UNIT-B:v1 | Đơn vị B có 2 nguồn/căn cứ, SRC-KM-01 cho luận điểm X và SRC-KM-02 cho Y; một bài liên quan. Trạng thái và quyền đầu vào ghi rõ từng mục đích, không gắn quyền AI cho Y. |
| UNIT-E:v1 / UNIT-W:v1 | Hai đơn vị B chỉ phù hợp Equal/Whole Sign tương ứng; xác nhận giả đúng version; kết quả F-08 chart-e/ chart-w dùng cùng dữ liệu giả khác hệ nhà. |
| U1/U2/A1/E1 | Hai người dùng khác nhau, một admin, một chuyên gia không được cấp vai kho; bản ghi người rà ngoài hệ thống giả REV-01 (B), REV-02 (C). |

Minh họa các ca delta dưới đây; giữ mã chính, thêm subcase vào ca liên quan khi trùng. Tất cả có kết quả kỳ vọng quan sát được; không chạy dịch vụ thật.

| Ca tham chiếu | Bước / kỳ vọng |
|---|---|
| KM-T01.a | A1 đăng ký SRC-KM-03, thử duyệt UNIT lấy nó làm căn cứ công bố/AI, thử đưa tài liệu sang công cụ nghiên cứu ngoài: cả ba mục đích bị chặn; hồ sơ đối chứng được lưu đúng quyền; nháp không hiện cho U1/E1. |
| KM-T04.a / 05.a | A1 lưu UNIT-A:v2 và gán A dù thêm luận điểm B, thử duyệt, đổi nhãn/đổi quyền: chặn; v1 vẫn hiện nếu chính v1 đủ điều kiện. Biến thể phát hiện v1 thực ra B chưa xác nhận → dừng v1, không để v1 tiếp tục chỉ vì v2 nháp. |
| KM-T05.b | Bài chứa một luận điểm B và một hướng dẫn C; chỉ có REV-01 xác nhận B → chặn phần thiếu C; bằng chứng REV-02 đúng version mới đủ cổng còn lại; sửa ý nghĩa v2 không tái dùng v1. |
| KM-T03.a / 07.a | Với UNIT-B, F-01 đọc được phần X,Y nếu quyền công bố đủ; F-06 không nhận Y làm căn cứ. Nếu MVP không tách an toàn thì dừng toàn UNIT-B ở AI, vẫn đọc. Mất quyền AI SRC-KM-01 → dừng tiếp căn cứ liên quan ngay, không tự thay Y. Mất quyền đọc SRC-KM-02 → bài/phần tương ứng không hiện; admin thấy tác động, không tự chuyển lịch sử sang nguồn khác. |
| KM-T08.a | Kho nghiên cứu/link nguồn tạm lỗi, bản CAT còn quyền có chứng cứ chưa hết hạn → có thể tiếp tục khai thác hợp lệ; sau hết hạn/chưa rõ quyền → chặn đúng kênh. Không đọc prompt riêng để sửa lỗi nguồn. |
| KM-T06.a / D8-10 | Hỏi theo chart-w nhưng nguồn chỉ UNIT-E, không có UNIT-W: AI nói thiếu hoặc giải thích khác biệt, không áp nhà Equal. Khi đủ UNIT-W, chỉ luận đúng bản Whole Sign. Test số tính thật tách riêng, chờ Golden/chuyên môn. |
| KM-T10.a / 13.a | A1 xem trước UNIT, thay đổi quyền SRC trước lúc bấm duyệt: chặn theo điều kiện hiện tại, bản nháp không công bố; thao tác thu hồi vẫn thực hiện được. Hai quản trị giả sửa cùng version nếu hỗ trợ nhiều người: không ghi đè duyệt/xác nhận. |
| KM-T11.a / D8-02 | U1 đã lưu phần trích hợp lệ, tự ghi lời cá nhân, hỏi AI; rồi nguồn rút quyền trích/AI. Lần mới không nhận phần mất quyền kể cả qua tóm tắt, U2 không thấy; phần tự viết và lịch sử còn được phép xử lý đúng F-05/13, không mở bản nguồn thu hồi. |
| KM-T12.a | A1 nhập gap có nguyên văn nhật ký giả không có email/số điện thoại, chưa xác nhận sàng lọc → không chuyển sang nghiên cứu/kho; nhập chủ đề tổng hợp thì lưu. Khi phát hiện dữ liệu cá nhân trong gap đã ghi, loại nội dung đó và không lan sang ứng viên. |
| KM-T09.a | E1 mở đường quản trị/nháp trực tiếp, không có vai được cấp → từ chối, không có số đếm nháp hoặc dữ liệu cá nhân. Người rà ngoài CAT không tự nhận quyền. |
| KM-T14.a | Hết 35 USD chat hoặc hết 10 lượt (fixture số liệu), F-06 chặn tác vụ tính phí theo chính sách; F-01 bài đủ quyền vẫn đọc, thẻ hỗ trợ vẫn truy cập được; không gọi AI thật. |

### 6.3. Tăng chất lượng kho và Golden

Không tiếp tục chỉ nghiên cứu danh sách nguồn. Lập **gói ứng viên nội dung có thể duyệt thật**:

1. Chọn một nhóm nhỏ A (ví dụ 4–6 mục hướng dẫn/cách dùng, nếu có nguồn/quyền/căn cứ đầy đủ) từ RS-04 và K2, biên tập mới bằng tiếng Việt. Nếu là nội dung CAT tự soạn, ghi rõ chủ sở hữu, phiên bản và căn cứ chính sách, không bịa URL. Nếu có khẳng định phương pháp thì phân nhóm B. Mỗi mục đủ nội dung, nguồn & vị trí, quyền theo mục đích, phạm vi, giới hạn, người biên tập, ngày, version, ca hỏi tốt/sai, người cần xác nhận. Giữ DRAFT đến khi được duyệt; không đặt chỉ tiêu buộc Agent công bố.
2. B/C ưu tiên theo hành trình đầu: dữ liệu giờ/nơi sinh và tên, hai cách chia nhà, cách diễn giải giới hạn, Pythagoras với Y/Đ/dấu/11/22/33, gợi mở Tâm sự và hỗ trợ an toàn. Mỗi chủ đề có gói nguồn/căn cứ, điểm còn tranh luận, biến thể phản chứng, người chuyên môn cần tìm và dữ liệu kiểm. Nếu nguồn thiếu quyền, tìm nguồn thay thế có điều kiện rõ; không sao chép bài thương mại. RS-04 80 mục vẫn là backlog; báo số ứng viên biên tập xong, đủ quyền từng mục đích, chờ chuyên môn, đã duyệt (nếu thực sự có) riêng biệt.
3. Nguồn SRC-03/12: kiểm lại **phạm vi quyền đã rõ**, không suy ra được phép cho mọi nhóm AI/ấn phẩm/tệp. Bổ sung nguồn chính thống theo mục đích cho số thiên văn/thời gian/múi giờ và nguồn mô tả quy ước; tách bằng chứng khoa học khỏi diễn giải truyền thống. Ghi phiên bản, tham số và độ phù hợp. Không mở được/không rõ thì giữ trạng thái, không sử dụng. Xác minh điều khoản nghiên cứu ngoài CAT trước khi gửi bất kỳ tài liệu có giới hạn nào. Không gọi dịch vụ hay dùng dữ liệu thật.
4. Golden giữ kế hoạch 40 ca Chiêm tinh + 16 biên nhà và 60 Thần số học, đối chiếu xem có ca trùng; phân công xây **oracle ứng viên** trước khi Dev tính, nguồn thứ nhất/thứ hai thực sự độc lập cùng quy ước, tham số/dung sai chờ xác nhận. Trình subset đối chứng có giá trị bằng chứng rõ, ưu tiên ranh giới nhà/cung, thiếu/ước lượng giờ, mốc múi giờ, tên có dấu/Đ/Y/tên ghép/số kép và các ngày khác cách rút gọn. Không buộc hoàn thành đủ ca bằng cách tự bịa số. Chốt quy tắc chuyên môn CH-02 với người phù hợp; giữ ca chưa có giá trị chuẩn [B].
5. Benchmark 50 ca AI là tập ứng viên; bổ sung các tình huống mới về quyền theo kênh, nguồn mất, thay phiên bản, khác hệ nhà, cùng phiên/khác phiên, thiếu căn cứ, nội dung đáng lo và hết ngân sách. Đối chiếu tránh trùng, chốt rubric và ca lỗi nghiêm trọng; để riêng tập kiểm chưa thấy. Chưa chạy, chưa chọn mô hình hay phát sinh phí.

## 7. Điều kiện dừng Product và bàn giao

Làm một vòng sửa có mục tiêu và rà đúng delta, không một chuỗi vòng chỉ để sạch chữ. Cập nhật đầu tệp F-07, checksum chính xác bản được reviewer đọc và bản sau sửa, trạng thái NOT RUN, bảng phủ R-12/13 (cả F-03/04/05, lỗi nhẹ có tác động quyền thì xử lý lại), gói tài liệu duy nhất đang hiệu lực.

Đầu ra:
- Bản F-07/CH-05/KM Model/UX đã thống nhất hành vi mục 2–5, bảng quyết định CH-03/04 và REQ-46, diff baseline/phụ thuộc. Không thay F-01 được duyệt.
- Bảng 112 ca với delta và phân loại toàn bộ mã còn lại, bộ fixture + Expected Result độc lập theo mục đích; ghi oracle chờ xác nhận. Ma trận REQ/CON/T/VIS/F/ĐK cập nhật R-12/13 và ca mới.
- Danh mục nguồn quyền theo mục đích và nhóm ứng viên nội dung đã biên tập, Golden ứng viên có chứng cứ nếu tìm được; danh sách việc cần người ngoài, không tự xác nhận.
- Gói bàn giao theo 3 cột: **đủ điều kiện trình PO**, **PO đã duyệt đúng phiên bản/giao Dev đánh giá**, **chờ quyết định/chuyên môn/Dev**. Tách điều kiện phát hành thật (nguồn/quyền, chuyên môn, benchmark, bảo mật/pháp lý, chi phí, nghiệm thu) khỏi đủ điều kiện đánh giá kỹ thuật. Cho Dev nhận từng nhóm nghiệp vụ đã duyệt, không chờ tất cả những điều kiện phát hành mới giao. PO chấp nhận nợ nhỏ bằng quyết định ghi nhận, không giả GO.
- Nếu thiếu nguồn hoặc người chuyên môn, nêu điểm chặn thật, phạm vi bị ảnh hưởng, hành động và chủ trì; không báo đã hoàn thành hoặc bắt chờ vô hạn.

**Ranh giới cuối:** Product dùng /spec-feature, /spec-change, /spec-research, /spec-review spec, /spec-prototype (dữ liệu giả), /spec-status. Không /spec-plan, /spec-build, /spec-review plan/code, /spec-accept, /spec-release; không thiết kế API/database/kiến trúc/solution, không sửa mã sản phẩm hoặc khung cũ, không tự duyệt, commit/push, dùng dữ liệu thật, tích hợp hoặc phát sinh chi phí. Dev đảm nhận giải pháp và triển khai sau khi nhận nghiệp vụ đủ điều kiện. Các tài liệu lịch sử và SDD review được giữ riêng.

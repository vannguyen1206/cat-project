# CH-02 Lập lá số theo dữ liệu cần thiết và theo phương pháp người dùng chọn

**Trạng thái:** Đã xác nhận một phần (phạm vi hành vi lập lá số theo phương pháp, gồm bản đồ sao vòng tròn tối thiểu); phần mới phát sinh chờ duyệt
**Duyệt:** 2026-12-20 bởi vannguyen1206, phản hồi vòng 4 "Phản hồi vòng 4 về CH-02, D-03 và F-01": đồng ý áp dụng CH-02 theo các giới hạn ở mục 1 của phản hồi; **PO chưa đọc toàn văn phiên bản 3.3 hay văn bản CH-02 này**
**Người yêu cầu và ngày:** vannguyen1206, 2026-12-20 (phản hồi "CAT | Phản hồi vòng 3 và yêu cầu lập lá số theo phương pháp"; yêu cầu chạy /spec-change với mã tiếp theo còn trống, giữ mốc Requirements 3.2 và lịch sử CH-01)
**Nguồn quyết định:** PO yêu cầu (a) CAT tự tính từ dữ liệu cần thiết, (b) giải thích khác biệt, (c) hỏi người dùng muốn theo cách nào khi có lựa chọn. Mọi chi tiết phương pháp, giao diện, phạm vi kiểm thử bên dưới là **đề xuất của PO trong phản hồi để đưa vào bản sửa** hoặc **đề xuất bổ sung của Agent** (ghi rõ), chưa phải quyết định đã duyệt.
**Mốc đối chiếu:** Requirements 3.2 (`docs/requirements.md`, không sửa trong bản nháp này) và lịch sử CH-01 (`CH-01-*.md`). Requirements bản 3.3 (nháp) đã cập nhật theo phạm vi PO xác nhận; mốc 3.2 lưu ở `docs/changes/baseline/requirements-v3.2.md`; quy tắc mới chờ duyệt nằm riêng ở mục "Quy tắc mới của CH-02 chờ PO duyệt" trong requirements.md.

## Thay đổi gì
Làm rõ luồng lập lá số, bản đồ sao và bảng chỉ số: (1) dữ liệu hỏi phụ thuộc kết quả muốn tạo; (2) chọn và xác nhận phương pháp trước khi tính; (3) mỗi kết quả có mã riêng, đổi phương pháp tạo kết quả mới từ cùng dữ liệu; (4) mọi nơi dùng kết quả trỏ đúng bản, không tự chuyển sang bản mới; (5) kiểm tra tương thích phương pháp với nguồn tri thức, chuyên gia và diễn giải AI.

## Đối chiếu với yêu cầu hiện hành (từ phản hồi của PO, đã kiểm lại với Requirements 3.2)
| Mã hiện hành | Đã có | Cần bổ sung (đề xuất) |
|---|---|---|
| REQ-03, 21 | Tính theo từng môn; thiếu dữ liệu vẫn trả phần tính được | Trường bắt buộc theo từng đầu ra, dữ liệu không chắc chắn, hình thức trả kết quả |
| REQ-22 | Ghi phương pháp; quy ước thử Pythagoras | Chọn trước khi tính, giải thích lựa chọn, đổi phương pháp với cùng đầu vào |
| REQ-40, 41 | Bộ tính độc lập AI; phiên bản khi sửa đầu vào | Phiên bản khi đổi phương pháp, quy ước, bộ tính dù dữ liệu sinh giữ nguyên |
| REQ-16, 39 | Phân loại tài liệu theo trường phái; AI dựa trên nguồn | Kiểm tra tương thích giữa phương pháp của lá số, nguồn và phần diễn giải |
| REQ-04, 09, 14, 26, 45 | Chia sẻ có quyền; gắn kết quả chuyên gia với phiên bản | Xem trước phương pháp, đúng bản đã chọn, không tự chuyển quyền sang bản mới |

**Kiểm lại D-03 và thiết kế mới nhất (kết quả của Agent):** D-03 chọn Astronomy Engine tự cài; hệ nhà pilot chỉ có Cung nguyên (Whole Sign) và Bằng nhau (Equal), hoàng đạo nhiệt đới (ai-and-calc 5.2). D-03 chưa nói "hệ nhà là lựa chọn người dùng", chỉ nói là phương pháp phải ghi trên kết quả. Hai hệ nhà là **hai tùy chọn tính trong cùng một cấu hình Chiêm tinh**, không phải hai trường phái hoàn chỉnh. Nhãn trường phái trên tài liệu kho tri thức (REQ-16) **không** tạo ra chức năng chọn phương pháp. Thần số học pilot chỉ có một quy ước (Pythagoras).

## Nội dung đề xuất cho Requirements (giữ mã đã có; không đánh lại số)
Mức ưu tiên **đề xuất** (khác với phần đã duyệt: REQ-03, 21, 22, 40, 41 hiện là P0 · PO): đề xuất giữ P0 cho phần đổi nhãn "dữ liệu theo kết quả" và "ghi phương pháp, mã kết quả riêng"; đề xuất P0 cho "hỏi phương pháp trước khi tính" **chỉ ở Chiêm tinh có đủ giờ và nơi** (có hai hệ nhà thật); mục "so sánh tự động hai bản" không bắt buộc ở pilot.

### REQ-03 và REQ-21 (sửa): dữ liệu phụ thuộc kết quả muốn tạo
Người dùng chọn bộ môn và loại kết quả; nhập mới hoặc chọn dữ liệu đã lưu, hiển thị lại để kiểm tra trước khi tính. Không bắt lập lá số để đọc bài, tâm sự hoặc hỏi kiến thức chung.
| Kết quả | Dữ liệu cần | Nếu thiếu |
|---|---|---|
| Chiêm tinh đầy đủ | Ngày sinh; giờ và phút theo giờ địa phương; nơi sinh đủ xác định địa điểm và múi giờ tại ngày sinh. Không cần họ tên khai sinh | Không nhớ giờ: bỏ Cung Mọc, MC và nhà. Thiếu nơi sinh: chỉ trả phần xác định được theo thông tin thời gian còn có. Không dùng giờ hoặc vị trí thiết bị thay dữ liệu sinh |
| Chiêm tinh một phần | Ngày sinh và phần thời gian, nơi sinh người dùng biết | Đánh dấu từng phần: chắc chắn, có thể đổi, chưa tính được. Nếu cung hoặc nhà có thể đổi trong khoảng giờ: nêu các khả năng hoặc để trống, không chọn tùy ý |
| Thần số học theo ngày sinh | Ngày, tháng, năm sinh cho chỉ số phụ thuộc ngày (ví dụ số chủ đạo theo quy ước pilot) | Chưa có tên vẫn tính phần theo ngày. Không hỏi giờ hoặc nơi sinh |
| Thần số học theo tên | Họ tên khai sinh đầy đủ cho chỉ số chỉ phụ thuộc tên; chỉ hỏi thêm ngày sinh nếu công thức cụ thể cần cả hai | Không dùng tên tài khoản hay biệt danh thay tên khai sinh. Chỉ có tên: trả phần độc lập với ngày khi đã có công thức được duyệt |
- Loại lịch và định dạng ngày: đề xuất pilot nhập **dương lịch**; chọn âm lịch hoặc không rõ thì yêu cầu xác nhận trước khi tính; không tự chuyển đổi khi chưa hỗ trợ.
- Giờ sinh có ba mức: chính xác, ước lượng theo khoảng, không nhớ. Phân biệt 00:00 với bỏ trống. Địa danh trùng tên: chọn tỉnh/thành và quốc gia. Giờ địa phương lặp: chọn đúng mốc. Giờ không tồn tại: yêu cầu sửa hoặc tính phần độc lập.
- Hiển thị tên gốc và bản chuẩn hóa để kiểm tra; nêu quy tắc dấu, Đ/đ, khoảng trắng, tên ghép và trường hợp chưa hỗ trợ; không sửa đè tên gốc. Pythagoras: ghi từng bước rút gọn và cách giữ 11/22/33 theo từng chỉ số; hai người tính mẫu độc lập như REQ-22.
- Đặc tả tính năng lập lá số phải có bảng đầy đủ cho từng chỉ số/thành phần phát hành: tên, trường cần, quy ước, nguồn, kết quả, điều kiện thiếu dữ liệu, ca đối chiếu; tách phần đã duyệt khỏi chỉ số mới đề xuất.

### REQ-22 (sửa): chọn và xác nhận cách tính
1. Mỗi bộ môn có danh sách phương pháp đã hỗ trợ và đã kiểm chứng. Phân biệt hệ tính với phong cách diễn giải của chuyên gia. Chỉ hiện lựa chọn thay đổi được và có ý nghĩa với dữ liệu đang có.
2. Nhiều phương pháp phù hợp: hỏi trước khi tính; mỗi lựa chọn có tên dễ hiểu, phần thay đổi, dữ liệu cần; có "Tôi chưa rõ, giúp tôi chọn" kèm phương án đề xuất, lý do, nút xác nhận. Không tự chốt thay khách; không quảng bá cách nào chính xác hơn nếu thiếu căn cứ.
3. Chỉ một phương pháp: ghi "CAT hiện hỗ trợ…" trước nút tạo kết quả, không tạo danh sách giả. Khách muốn cách chưa hỗ trợ: giải thích, để khách chọn tiếp tục hoặc dừng.
4. Chưa đủ dữ liệu tính nhà: giải thích vì sao bỏ lựa chọn hệ nhà; khi bổ sung giờ/nơi thì hỏi lại trước khi tính phần mới; dùng lại lựa chọn cũ thì hiện tên và cho đổi ngay.
5. Đổi phương pháp và tính lại từ cùng dữ liệu không nhập lại. So sánh tự động không bắt buộc ở pilot. Mở lại từng bản, thấy rõ điểm khác. Không mặc định mọi khác biệt đều nhỏ.
Màn hình mẫu (cần đối chiếu chuyên môn): "Bạn muốn chia nhà theo cách nào?" với Cung nguyên (Whole Sign: mỗi cung là một nhà, cung chứa điểm Mọc là nhà 1), Nhà bằng nhau (Equal House từ điểm Mọc: mỗi nhà 30°, nhà 1 bắt đầu đúng độ điểm Mọc), "Tôi chưa rõ, giúp tôi chọn". Cùng thiết lập khác giữ nguyên thì vị trí hành tinh trên vòng hoàng đạo không đổi; chỉ nhà đổi. **Ghi cấu hình trong D-03. Không đưa Placidus, hoàng đạo sao, hay trường phái Thần số học thứ hai vào pilot**; cấu hình mới cần nguồn, quy tắc, bộ mẫu và kiểm chứng trước khi bật.

### REQ-40 và REQ-41 (sửa): tạo, lưu, dùng lại
- Sản phẩm xem được: đề xuất Chiêm tinh có **bản đồ sao dạng vòng tròn** và **bảng vị trí đọc được trên di động**; bản thiếu dữ liệu không vẽ nhà giả. Thần số học có bảng chỉ số, cách tính, trạng thái từng chỉ số. Ghi rõ phần thuộc phạm vi đã ước tính và phần cần thêm công (mục "Công tăng thêm").
- Mỗi kết quả có: bộ môn, phương pháp, tùy chọn tính, phiên bản quy tắc và bộ tính, mức đầy đủ, ngày tạo, phần dữ liệu đã dùng; thông tin sinh gốc chỉ hiện cho người có quyền; kết quả tính tách khỏi diễn giải và lời nhắc.
- Đổi dữ liệu: tạo phiên bản đầu vào mới. Chỉ đổi phương pháp: có thể dùng lại cùng bản đầu vào, tạo bản kết quả mới. **Mỗi kết quả có mã riêng**; không dùng mã đầu vào để phân biệt hai kết quả khác phương pháp. Nâng cấp bộ tính không âm thầm thay kết quả lịch sử.
- Bài, ghi chú, phiên AI, tổng kết chuyên gia trỏ đúng bản kết quả; không tự chuyển bài cũ, nội dung công khai, quyền chia sẻ sang bản mới. Nhiều bản mà không rõ: hỏi lại. Chuyên gia dùng phương pháp khác: nêu khác biệt, xin xác nhận trước khi tạo hoặc dùng bản khác.
- AI chỉ diễn giải kết quả có sẵn mà người dùng cho phép; ưu tiên nguồn đã duyệt đúng phương pháp; thiếu căn cứ thì nói rõ và ghi khoảng trống theo REQ-47; không tự tính bù, không tự phối hợp trường phái. Hết lượt AI vẫn lập và xem lá số; phép tính không trừ lượt.
- Xóa từng bản kết quả; trước khi xóa dữ liệu gốc, hiện các bản phụ thuộc và hệ quả; áp dụng REQ-18, REQ-23, CON-04. Chỉ chia sẻ phần đã chọn sau khi xem trước; mặc định ẩn tên khai sinh, thời gian, nơi sinh.

## Luồng (theo sơ đồ PO gửi)
Chọn bộ môn → nhập hoặc dùng dữ liệu đã lưu → kiểm tra dữ liệu → *có nhiều phương pháp phù hợp?* **Không**: thông báo phương pháp hiện có. **Có**: giải thích khác biệt → người dùng chọn hoặc nhận gợi ý → **Xác nhận** → tạo lá số và bảng chỉ số → lưu phiên bản vào hồ sơ → từ đó: đổi phương pháp (quay lại "giải thích khác biệt"), trao đổi chuyên gia, đăng cộng đồng, hỏi AI.

## Quan hệ với F-01
Không thay đổi hợp đồng dữ liệu của F-01 (kb_item, kb_source_ref, resolveDiscussionLink, user_active). Điểm chạm duy nhất: REQ-16 gắn "nhãn trường phái" của bài; chức năng chọn phương pháp **không** dựa vào nhãn này. Không chặn F-01.

## Tác động
| Hạng mục | Thay đổi |
|---|---|
| requirements.md | **Bản 3.3 nháp:** sửa REQ-03, 21, 22, 40, 41; thêm mục "Lập lá số theo phương pháp" và "Quy tắc mới chờ PO duyệt"; LS-01..12 (có phần bổ sung của PO) ở Phụ lục B |
| decisions/D-03 | Phụ lục "Cấu hình pilot" (đã thêm bản nháp, chưa duyệt) |
| design/data.md | `chart_result` có mã riêng, `method_id`, `options`, `input_version`, `completeness`; quy tắc "không tự chuyển bản" (đã thêm bản nháp) |
| design/ux.md | S-09, S-10, S-11 mở rộng; thêm S-09b (chọn phương pháp), S-10b (xem hai bản) (đã thêm bản nháp) |
| design/ai-and-calc.md, traceability.md | Cổng tương thích phương pháp ↔ nguồn ↔ diễn giải; thêm LS-01..12 (CHƯA CHẠY) |
| prototype | Luồng chọn, thiếu giờ, đổi hệ nhà, xem bản cũ (dữ liệu giả) |
| features, plans, code | Chưa có; sẽ soạn sau khi duyệt |

## Công tăng thêm
Xem `design/delivery.md` mục 3b (bóc theo dòng, căn cứ cũ, tăng ròng 6,0–9,5 ngày; dự trù ở mức cao 9,5: 137,5 ngày, 171,875 sau dự phòng, 11,46 tuần). Chưa cam kết.

## Ca nghiệm thu đề xuất (tất cả CHƯA CHẠY; đã kiểm tra không trùng mã hiện có)
| Mã | Tình huống | Kết quả mong đợi |
|---|---|---|
| LS-01 | Đủ dữ liệu Chiêm tinh, không có họ tên | Tạo bản đồ và bảng vị trí theo lựa chọn đã xác nhận |
| LS-02 | Cùng đầu vào, lần lượt chọn Whole Sign và Equal | Hai mã kết quả, giữ đúng cấu hình; mẫu có hành tinh đổi nhà; phần giữ nguyên và phần đổi khớp chuẩn độc lập |
| LS-03 | Không nhớ giờ; nhập 00:00; nhập khoảng giờ cắt ranh giới | Ba tình huống khác nhau; không dựng nhà giả; đánh dấu phần bất định |
| LS-04 | Nơi trùng tên, giờ lặp hoặc không tồn tại | Hỏi đúng phần thiếu; không tự chọn mốc hay địa danh |
| LS-05 | Chỉ có ngày sinh, sau đó thêm họ tên có Đ và dấu | Có kết quả theo ngày ngay; bổ sung chỉ số theo tên; kiểm tên chuẩn hóa và quy tắc 11/22/33 |
| LS-06 | Một phương pháp; nhiều; khách chưa rõ; chọn cách chưa hỗ trợ | Mỗi nhánh có hướng dẫn phù hợp; chưa xác nhận thì chưa tạo bản mới |
| LS-07 | Đổi cách tính sau khi đã đăng bài và được tư vấn | Bản mới riêng tư; tổng kết, ghi chú, bài, phiên cũ vẫn trỏ đúng bản gốc |
| LS-08 | Chuyên gia hoặc AI dùng phương pháp khác, hoặc thiếu nguồn | Nêu khác biệt; không âm thầm đổi phương pháp hay bịa |
| LS-09 | Hết lượt AI, AI lỗi, hoặc không cho gửi dữ liệu sang AI | Vẫn tạo và xem kết quả độc lập; không gọi AI tính phí |
| LS-10 | Thu hồi quyền hoặc xóa một trong hai bản cùng đầu vào | Bản bị thu hồi không còn truy cập theo quyền cũ; xóa đúng phạm vi, không gắn nhầm sang bản còn lại |
| LS-11 | Khách mở bài công khai có lá số | Đúng mức chia sẻ; không trả trường riêng trong HTML, API, ảnh, dữ liệu xem trước |
| LS-12 | Đổi phiên bản quy tắc rồi mở lại phiên cũ | Xem đúng bản đã dùng; chỉ tính lại khi có yêu cầu và tạo kết quả mới |

## Điều Agent chưa biết hoặc cần người
- Nội dung mô tả hai hệ nhà và quy ước tên cần **người có chuyên môn chiêm tinh/số học** xác nhận (chưa có).
- Chưa có vector chuẩn độc lập; chưa kiểm giấy phép Astronomy Engine.
- Gợi ý "Tôi chưa rõ, giúp tôi chọn": chưa có căn cứ để nói cách nào "tốt hơn"; đề xuất của Agent là mặc định Cung nguyên (Whole Sign) vì quy tắc đơn giản, đúng khi chưa có chuyên gia nói khác. **Chờ PO hoặc chuyên gia.**
- Bản đồ vòng tròn có nằm trong 128 hay không.

## Danh sách việc theo dõi
- [x] PO xác nhận phạm vi hành vi (vòng 4); [ ] PO đọc toàn văn 3.3: chưa
- [x] Requirements 3.3 nháp đã cập nhật theo phạm vi xác nhận
- [x] Bản nháp D-03, data, ux, traceability, prototype dữ liệu giả
- [ ] Rà soát độc lập thay đổi: chưa

# F-07 Quản trị kho tri thức: nhập, sửa, duyệt, nguồn, phiên bản, thu hồi, khoảng trống thủ công

**Trạng thái:** Bản nháp (bản 2, 2026-12-21; sửa theo R-04; **chưa rà soát lại độc lập**; chưa bản mẫu; mọi điều kiện NOT RUN)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Quản trị viên nhập và quản lý nguồn tài liệu và bài của kho tri thức: bộ môn, chủ đề, trường phái, nguồn gốc, quyền sử dụng, trạng thái (nháp, đã duyệt, đã ngừng dùng), phiên bản. Chỉ nội dung **đã duyệt** có nguồn và quyền sử dụng hợp lệ mới ra cho người dùng và AI. Thu hồi có hiệu lực ngay. Danh sách khoảng trống tri thức được ghi thủ công, dữ liệu tổng hợp, không nhập tự động vào kho.

## Phục vụ
- REQ-16, REQ-47 (danh sách khoảng trống, chạy cả khi tắt P1 khác), CON-09, CON-11; kiểm tra T-13, VIS-04 (phần bài rút).
- Nhận từ F-01: ca [B] danh sách bài và thu hồi bằng giao diện thật; lệnh `kb:import` chỉ dành cho dữ liệu giả cho tới khi F-07.

## Ranh giới trách nhiệm
- F-07 sở hữu: giao diện quản trị kho, vòng đời nháp → duyệt → ngừng dùng, phiên bản, nguồn và quyền sử dụng, thu hồi, khoảng trống thủ công, nhật ký thay đổi.
- F-01 sở hữu cách người dùng thấy bài. F-06 dùng kho cho AI. F-12 xử lý nội dung cộng đồng vi phạm (không phải kho).
- Vai trò: chỉ quản trị viên có quyền (mặc định từ chối). **Một người không tự duyệt bài mình viết** [Đ].

## Ví dụ với giá trị thật (dữ liệu giả)
Quản trị viên An nhập bài kb-003 "Số chủ đạo 7" (nháp v1) kèm nguồn "Tài liệu mẫu A" và quyền sử dụng "được phép dùng nội dung". Bình duyệt thành v1 đã duyệt. An sửa thành v2 nháp; người dùng vẫn thấy v1 cho tới khi Bình duyệt v2. Khi nguồn bị phát hiện không đủ quyền, Bình thu hồi: bài biến mất khỏi Khám phá và khỏi AI ngay, đường dẫn cũ trả 404 chung, ghi nhật ký.

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Mã bài | định danh | kb-003 | duy nhất, không đổi |
| Bộ môn, chủ đề, trường phái | phân loại | Thần số học, số chủ đạo | bộ môn bắt buộc |
| Nguồn gốc | tài liệu và vị trí | Tài liệu mẫu A, tr.12 | bắt buộc để duyệt |
| Quyền sử dụng | giấy phép hoặc thỏa thuận | được phép | bắt buộc để duyệt; không rõ thì không duyệt |
| Loại nội dung (REQ-16) | chính thức, quan điểm chuyên gia, phản hồi cộng đồng, nội dung AI | chính thức | giữ đúng bốn loại của REQ-16; hiển thị phân biệt; loại "phản hồi cộng đồng" chỉ dùng cho tham chiếu hiển thị nhãn "ý kiến cộng đồng" (CON-09), **không** nhập nội dung cộng đồng vào kho (REQ-48 hoãn) |
| Trạng thái, phiên bản | nháp, đã duyệt, đã ngừng dùng (REQ-16); v1, v2 | v1 đã duyệt | một phiên bản công bố mỗi bài; sửa tạo nháp version+1; bản đã bị thay vẫn lưu ở trạng thái đã ngừng dùng (không thêm trạng thái mới); "thu hồi" = chuyển bản đang công bố sang đã ngừng dùng kèm lý do |
| Người nhập, người duyệt, thời điểm | nhật ký | An, Bình | hai người khác nhau [Đ]; không sửa được nhật ký |
| Khoảng trống | chủ đề, bộ môn, loại, số lần, trạng thái | "Mặt Trăng nhà 8", chưa có bài | chỉ tổng hợp: không nguyên văn hội thoại, không thông tin nhận diện, không lá số, không liên kết phiên riêng |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Quản trị viên (đã đăng nhập, đúng vai trò) nhập bài nháp; người dùng khác bị từ chối giống mã không có.
2. Duyệt cần: nguồn, quyền sử dụng, bộ môn; thiếu thì chặn và báo trường thiếu. Duyệt đổi nháp thành đã duyệt và công bố; bản công bố cũ thành "đã thay" (còn lưu).
3. Sửa bài đã duyệt tạo nháp version+1; bản đang công bố không đổi tới khi duyệt.
4. Thu hồi (ngừng dùng): ngay lập tức ngừng hiện ở Khám phá, kết quả tìm, AI, liên kết bài, bản xem trước, metadata; đường dẫn cũ 404 chung; ghi lý do và người thu hồi. (Bài Khám phá không là nguồn ghi chú trong pilot theo F-01 nên không có tác động tới ghi chú; lịch sử phiên AI đã nêu bài vẫn xem được theo CON-15 và hiện "nguồn không còn".)
5. Danh sách khoảng trống: nhập, xem, đổi trạng thái; không tự nhập vào kho; có thể tắt thu thập mà danh sách thủ công vẫn dùng.
6. Nạp hàng loạt (`kb:import`) chỉ dùng dữ liệu giả cho tới khi F-07 được duyệt và có kiểm quyền thật; nhập thật cần PO duyệt nguồn.
7. Mọi thao tác quản trị ghi nhật ký (ai, khi nào, đổi gì).

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (chưa có bản mẫu cho tính năng này: tất cả NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] Khi người không phải quản trị viên gọi thao tác quản trị thì bị từ chối giống mã không có, không lộ gì. (F07-1a..1c)
2. [S] Khi duyệt thiếu nguồn hoặc quyền sử dụng thì chặn và báo trường thiếu; đủ thì công bố. (F07-2a..2c)
3. [S] Khi cùng một người nhập và duyệt thì bị chặn [Đ]. (F07-3a)
4. [S] Khi sửa bài đã duyệt thì người dùng vẫn thấy bản cũ cho tới khi duyệt bản mới. (F07-4a, 4b)
5. [S] Khi thu hồi thì **ngay** (ở yêu cầu kế tiếp, không quá [30 giây] với bộ nhớ đệm [Đ]) bài biến khỏi Khám phá, tìm kiếm, AI, liên kết, bản xem trước, metadata, chỉ mục CAT kiểm soát; đường dẫn cũ 404 chung. (F07-5a..5e)
6. [S] Khi thu hồi thì có dòng nhật ký đủ ai, khi nào, lý do; nhật ký không sửa được. (F07-6a, 6b)
7. [S] Khi nhập khoảng trống thì mọi trường nhận dạng, lá số, liên kết phiên bị từ chối. (F07-7a..7c)
8. [S] Khi mã bài trùng hoặc sai định dạng thì chặn. (F07-8a, 8b)
9. [B] Đầu cuối với F-01 (danh sách, thu hồi), F-06 (AI không dùng bài đã thu hồi; lịch sử AI nêu bài thu hồi hiện "nguồn không còn").

## Bổ sung sau rà soát R-04 (bản 2, 2026-12-21)
**Danh sách kiểm khi duyệt (REQ-16):** người duyệt đánh dấu từng mục: nguồn gốc, quyền sử dụng, **không có dữ liệu cá nhân, không có hội thoại riêng tư, không có nội dung Tâm sự**, không lấy lượt thích làm chuẩn kiến thức; thiếu một mục thì không duyệt. Hệ thống không quét tự động nội dung (nếu Dev thêm kiểm tra, ghi vào đề xuất). 
**Quyền sử dụng:** giá trị hợp lệ: "được phép dùng nội dung", "được phép dùng có điều kiện (ghi điều kiện)", "không rõ" (không duyệt), "không được phép" (không duyệt); bằng chứng đính kèm: tên giấy phép hoặc tệp, ngày, người xác nhận.
**Nhãn phương pháp trên tài liệu [Đ, đề xuất của Agent theo CH-02 #4]:** mỗi bài chiêm tinh có nhãn phương pháp (ví dụ Cung nguyên, Nhà bằng nhau, chung) và mỗi bài thần số học có nhãn phương pháp; nhãn bắt buộc khi duyệt. F-06 chỉ dùng bài có nhãn tương thích với kết quả được chọn; khác phương pháp: nêu khác biệt; thiếu nguồn: ghi khoảng trống (REQ-47).
**Khoảng trống (REQ-47):** trường có cấu trúc: loại (câu hỏi thường gặp, khoảng trống kiến thức, AI chưa trả lời được hoặc bị đánh giá không hữu ích: danh sách đóng), bộ môn (danh sách đóng), chủ đề (chữ ngắn [tối đa 80 ký tự], không email, không số điện thoại, không URL, không tên người, bị chặn khi khớp mẫu), số lần gặp (số), trạng thái xử lý (mới, đang xử lý, đã xử lý). Không có ô nhập nguyên văn hội thoại. Không có thu thập tự động trong pilot (P2).
**Một người một vai [Đ] và pilot một quản trị viên:** quy tắc "người duyệt khác người nhập" là đề xuất. Nếu pilot chỉ có một quản trị viên thì phương án thay thế (đề xuất): duyệt sau [24 giờ] kể từ lúc nhập và ghi rõ trong nhật ký "tự duyệt". Gói Q5 để PO chọn.
**Điều kiện bổ sung:**
10. [S] Khi duyệt thiếu mục nào của danh sách kiểm (kể cả nhãn phương pháp với bài chiêm tinh/thần số học) thì chặn. (F07-10a..10d)
11. [S] Khi nhập khoảng trống với email, số điện thoại, URL phiên, tên người hoặc chữ dài hơn giới hạn thì chặn; loại và bộ môn ngoài danh sách đóng thì chặn. (F07-11a..11e)
12. [S] Khi hai quản trị sửa cùng lúc, duyệt đúng lúc người dùng mở bài, hủy duyệt, nhập trùng mã, hoặc ngừng dùng bản đang công bố mà không có bản thay: kết quả xác định (không mất bản công bố, không công bố hai bản, báo rõ). (F07-12a..12e)
13. [S] Mã bài: `kb-001` đến `kb-999` rồi `kb-1000`; `kb-000`, `kb-99`, `kb-1000x` bị chặn. (F07-13a..13d)
14. [S] Bài mô tả quyền sử dụng "không rõ" hoặc "không được phép" không duyệt được. (F07-14a, 14b)
**Màn hình:** S-41 (quản trị kho), S-46 (khoảng trống nhập tay); thẻ "Đóng góp kho tri thức" ở S-24 vẫn ẩn (REQ-48 hoãn).
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-16, 47, CON-09, 11; đề xuất chờ PO = hai người nhập/duyệt (hoặc thay thế), [24 giờ], [80 ký tự], [30 giây], nhãn phương pháp; Dev chọn = lưu phiên bản, nhật ký, bộ nhớ đệm.
Tham chiếu VIS-04 không áp cho bài kho (VIS-04 là nội dung cộng đồng); bài kho chỉ theo T-13 và đoạn thu hồi này.

## Không bao gồm
Đánh giá chất lượng nội dung bài; nhập tự động từ nguồn ngoài; đề cử từ cộng đồng vào kho (REQ-48 hoãn).

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | nhập, duyệt, sửa, thu hồi kb-003 | theo ví dụ |
| Biên | mã kb-000, kb-999, kb-1000; tiêu đề trống | chặn hoặc nhận đúng |
| Không hợp lệ | thiếu nguồn; quyền "không rõ"; chèn HTML; vai trò sai | chặn |
| Lệch quyền, trạng thái | thu hồi khi đang có người đọc; hai quản trị sửa cùng lúc | theo điều kiện 4, 5 |
| Chờ tính năng khác | AI không dùng bài đã thu hồi (F-06), ghi chú (F-05) | [B] NOT RUN |

## Quyết định cần PO
- Có bắt buộc hai người (nhập khác duyệt) trong pilot không: đề xuất [Đ] có; pilot chỉ có thể có một quản trị viên thì PO quyết thay thế bằng kiểm lại sau 24 giờ. Gộp vào Q2.
- Chưa có câu hỏi mới.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

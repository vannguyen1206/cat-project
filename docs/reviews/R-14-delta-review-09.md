# R-14 · Rà delta áp Review 09 (F-07 bản 6 ĐK 27–35, F-12 ĐK 13–14, F-02 ĐK 48, CH-04/05/06, KM Model 2b, KM UX, sổ KM/D8)

Reviewer AI độc lập, chỉ đọc; không phải duyệt của PO. Ngày 2026-12-21. Chỉ rà delta; không kiểm lại toàn bộ F-07 ĐK 1–26.

## Verdict: CẦN SỬA

Còn 5 Nặng, 0 Nghiêm trọng, 4 Trung bình, 3 Nhẹ. Hướng chung đúng: 10 mã CAT-R9 đều đã có ĐK riêng. Các lỗi còn lại là mâu thuẫn giữa phần mới và phần cũ chưa dọn, hoặc chưa kiểm được. Sửa theo từng điểm bên dưới, không cần viết lại.

## Trả lời câu hỏi

**(a) CAT-R9-01..10 đã có ĐK cụ thể, kiểm được, không mâu thuẫn ĐK 1–26 chưa?** Phần lớn đã có ĐK. Ba mã còn mâu thuẫn hoặc chưa dọn hết:
- R9-01: ĐK 27 đã tách duyệt nội dung và khai thác theo kênh, nhưng bước 2, ĐK 2, Tóm tắt và KM Model vẫn viết "duyệt = công bố" (R14-3).
- R9-04: ĐK 30 mâu thuẫn quy tắc "nhóm nghiêm nhất" ở ĐK 3 và bảng thông tin (R14-4).
- R9-05/08: ĐK 31(a) dừng bản theo mục đích, nhưng bảng ĐK 34 không có trạng thái tương ứng (R14-6).

R9-02, 03, 06, 07, 09, 10 ↔ ĐK 28, 29, 32, 33, 33, 35 đạt: có hành vi quan sát được và đánh mã subcase. ĐK 4, 5, 14, 16, 23, 24, 25 không mâu thuẫn trực tiếp. ĐK 35 khớp ĐK 5 ("[30 giây]" chỉ áp màn đã mở). ĐK 29 khớp ĐK 24 (dừng theo kênh).

**(b) Có ghi PO đã duyệt/chọn như quyết định cuối không?** Không thấy. Đạt:
- F-07 đầu tệp và mục Quyết định ghi "chưa duyệt, hướng để soạn".
- CH-04/05/06 ghi "PO đề nghị … chưa duyệt văn bản".
- KM Model 2b có tiêu đề "hướng để soạn, chưa duyệt văn bản".
- F-12 mục Review 09 ghi "đề xuất, chưa duyệt"; F-02 ĐK 48 ghi "đề xuất, #35 vẫn MỞ".

Chỉ lưu ý: thân KM Model 2b viết "Lưu trữ pilot: hướng B" theo giọng khẳng định, tiêu đề đã chặn nên không tính lỗi.

**(c) Mở rộng scope?** Không có dịch vụ mới, vai mới, thiết kế kỹ thuật hay chọn vendor. SharePoint/NotebookLM chỉ xuất hiện dưới dạng "không dùng/chỉ khi", Dev chọn giải pháp. Người rà ngoài CAT được ghi rõ không đăng nhập, không vai mới (ĐK 33, UX). Có phát sinh metadata mới (nơi lưu bản gốc, xử lý ngoài CAT, trạng thái "cần xác minh", luận điểm theo bài) mà CH-05 chưa liệt kê (R14-7, Trung bình).

**(d) F-12 ĐK 13 và CH-06?**
- F-12 ĐK 13 mâu thuẫn ĐK 12(b) và F-13/ĐK 5 (R14-1, R14-2).
- CH-06 không sửa F-01: tệp F-01 sửa lần cuối 2026-12-20 16:22, trước toàn bộ delta, và không có từ "Hữu ích" hay "CH-06". Đạt.

**(e) Tham chiếu và số ĐK:** xem R14-6..R14-12.

## Danh sách Nặng

### R14-1 · Nặng · F-12 ĐK 13 ↔ ĐK 12(b)
- Trích ĐK 13: "(c) khóa truy cập … Hết hạn tự gỡ đúng mức đó."
- Trích ĐK 12(b): "khóa vi phạm F-12: chỉ gỡ do quản trị viên".
- Lý do: khóa 24 giờ/7 ngày tự hết hạn mâu thuẫn "chỉ gỡ do quản trị viên", nên không có kết quả mong đợi duy nhất. Ca D8-04 cũng cite ĐK 12.
- Sửa: sửa ĐK 12(b) thành "khóa vi phạm không thời hạn chỉ gỡ do quản trị viên; khóa tạm thời hết đúng mốc đã ghi hoặc được quản trị viên kết thúc sớm". Ghi (a) tự hết do sai mật khẩu là cơ chế khác.

### R14-2 · Nặng · F-12 ĐK 13 ↔ ĐK 5, ĐK 12, F-13
- Trích ĐK 13: "Khóa không cản quyền yêu cầu xóa dữ liệu (F-13) hoặc xem lý do của chính chủ sau xác minh".
- Lý do: ĐK 5 cho khóa = không đăng nhập, thông báo như sai mật khẩu. ĐK 12(c) đặt lại mật khẩu không gỡ khóa. F-13 ghi xóa tài khoản "cần mật khẩu" và không nói gì về tài khoản bị khóa. Vì vậy chưa có đường để người đang khóa gửi yêu cầu xóa. "Sau xác minh" lại treo ở ĐK 12(d) [B], #35.
- Sửa: hoặc ghi rõ đường xóa của người bị khóa là [B] phụ thuộc #35 và F-13 (ghi ĐK F-13 cần thêm), hoặc bỏ cam kết trong ĐK 13. Test "đang bị khóa vẫn yêu cầu xóa được" ở ĐK 14 phải đánh [B] tương ứng. Hiện chỉ (d) của ĐK 12 là [B], còn ĐK 13 để [S].

### R14-3 · Nặng · F-07 bước 2, ĐK 2, Tóm tắt ↔ ĐK 27 (CAT-R9-01)
- Trích bước 2: "Duyệt đổi nháp thành đã duyệt và công bố". Trích ĐK 2: "đủ thì công bố".
- Trích ĐK 27: "đã duyệt nội dung (đủ cổng ĐK 2)" và "Đã duyệt nhưng thiếu quyền công bố: không hiện ở Khám phá".
- Lý do: ĐK 2 chặn duyệt khi thiếu "quyền theo đúng mục đích". ĐK 14 viết "không duyệt được cho mục đích đó". Hai ĐK này đọc như duyệt = công bố, trái ĐK 27 (đã duyệt có thể không được đọc).
- Tóm tắt vẫn ghi "(nháp, đã duyệt, đã ngừng dùng)" và mục Phân loại ghi "mô hình ba trạng thái", trái ĐK 34 (bốn trạng thái).
- KM Model dòng 110 vẫn ghi "'đã xuất bản' = đã duyệt + đang công bố", đúng câu mà R9-01 yêu cầu sửa. Model mục "Vòng đời" không nhắc ĐK 27/34.
- Sửa:
  - ĐK 2 và bước 2: cổng duyệt nội dung độc lập với quyền từng kênh.
  - Quyền từng kênh quyết định "được đọc/AI/trích".
  - Sửa Tóm tắt, Phân loại nội dung và dòng 110 KM Model thành bốn trạng thái và hai lớp, trỏ ĐK 27/34.
  - Ghi rõ ĐK 14 chỉ chặn việc khai thác cho mục đích đó, không chặn duyệt nội dung (hoặc ngược lại, nhưng phải chọn một).

### R14-4 · Nặng · F-07 ĐK 3 và bảng thông tin ↔ ĐK 30 (CAT-R9-04)
- Trích bảng: "bài nhiều nhóm theo nhóm nghiêm nhất". Trích ĐK 3: "nhóm áp theo mức nghiêm nhất của nội dung".
- Trích ĐK 30: "Nội dung nhiều nhóm (ví dụ B và C) cần đủ xác nhận của từng phạm vi".
- Lý do: theo ĐK 3, bài B+C có nhóm C và chỉ cần người rà tâm lý/an toàn. Theo ĐK 30, cần cả phương pháp và tâm lý. Hai kết quả khác nhau cho cùng một đầu vào, có thể bỏ sót xác nhận phương pháp.
- Sửa: sửa bảng và ĐK 3 thành "xét theo từng luận điểm; mức nghiêm nhất chỉ để xếp tên nhóm hiển thị, xác nhận cần đủ từng phạm vi". Trỏ ĐK 30. Đồng bộ F07-3x.

### R14-5 · Nặng · test-data/km-va-d8-ca-kiem.md: ca chưa "tự đủ"
- Trích đầu tệp: "Mỗi ca tự nêu tiền điều kiện, bước, kết quả mong đợi".
- Lý do: lời khai này sai với thân tệp. Phần lớn ca (D8-01..12 và KM-T01..14 chính) chỉ có một dòng "tình huống/kết quả (PO)" (nhiều dòng nối bằng " / "), không có tiền điều kiện, không có fixture ID, không có bước đánh số, không có ID ca ổn định kèm ĐK chi tiết.
- Review 09 mục 6.1 yêu cầu mỗi ca tự đủ để Dev thực hiện.
- Chỉ các subcase (khớp mục 6.2: KM-T01.a, T04.a/05.a, T05.b, T03.a/07.a, T08.a, T06.a/D8-10, T10.a/13.a, T11.a/D8-02, T12.a, T09.a, T14.a, đủ 11 dòng) có fixture và bước.
- Sửa: với mỗi ca thêm ba trường (tiền điều kiện + fixture ID, bước, kết quả mong đợi quan sát được). Hoặc đổi câu mở đầu thành "ca chưa tự đủ, còn thiếu …" và đưa việc bổ sung vào danh sách còn nợ. Không tuyên bố trái thực tế.

## Trung bình (không chặn verdict, nên sửa cùng đợt)

### R14-6 · Trung bình · F-07 ĐK 31(a)/24/29 ↔ ĐK 34 và ĐK 4
- ĐK 31(a) "dừng ngay bản đó ở mục đích bị ảnh hưởng" và ĐK 24/29 (dừng theo kênh) không có trạng thái đích trong bảng ĐK 34 (chỉ bốn chuyển trạng thái theo cả bản).
- Không rõ kết quả là "thu hồi", "về nháp" hay "hạn chế theo kênh", dẫn tới không rõ đường công bố lại và lịch sử (ĐK 32).
- ĐK 4 ("vẫn dùng bản cũ cho tới khi duyệt bản mới") không ghi ngoại lệ ĐK 31(a).
- Sửa: thêm vào ĐK 34 dòng "hiệu lực → bị dừng theo kênh/mục đích (lý do)", nêu cách trở lại. Thêm "trừ ĐK 31(a), 24, 29, 5" vào ĐK 4.

### R14-7 · Trung bình · CH-05 bảng "Phân loại"
- Cột "Chỗ ở" chỉ dẫn ĐK 3, 24, 25. Không liệt kê các hành vi mới của ĐK 28 (nơi lưu bản gốc, xử lý nghiên cứu ngoài CAT), ĐK 29 (căn cứ theo luận điểm), ĐK 33 (nhãn "cần xác minh nguồn/quyền", sửa/xóa gap).
- PO duyệt CH-05 sẽ không thấy các phần này.
- Sửa: thêm các dòng "Làm rõ/Mới (metadata)", gắn ĐK 28–35, nêu rõ không UI riêng ngoài bốn tab.

### R14-8 · Trung bình · KM-T02 cite sai nơi viết điều kiện
- KM-T02 cite "F-07 ĐK 14, 21, 25". Không ĐK nào trong F-07 nêu "tài liệu chép từ nguồn khác không là xác minh độc lập"; quy tắc chỉ nằm ở KM Model mục 2b.
- Sửa: thêm ĐK vào F-07 (hoặc ghi rõ KM-T02 chỉ kiểm theo KM Model, [B] chờ CH-05).

### R14-9 · Trung bình · CH-06 và KM-T12.a
- CH-06: dòng B2-01-05 "CH bổ sung … nối F-07 ĐK 16, 32" là thay đổi baseline F-01, nhưng mục "Chờ PO" chỉ hỏi hành vi 1–6. B2-01-05 không có chỗ để PO chọn. Thêm một câu vào "Chờ PO".
- KM-T12.a "nhập gap có nguyên văn nhật ký giả … chưa xác nhận sàng lọc → không chuyển sang nghiên cứu/kho". F-07 ĐK 7 nói biểu mẫu không có cột nội dung hội thoại. ĐK 33 không định nghĩa bước "xác nhận sàng lọc" chặn "chuyển". Cần nêu rõ trong ĐK 33 hoặc sửa ca (nhập chủ đề tổng hợp chứa dữ liệu cá nhân vào trường chủ đề).

## Nhẹ (3)
- R14-10: F-07 đầu tệp nói "3 chỗ sửa nhỏ ở bước 4, bảng trạng thái, mục Quyết định", nhưng ĐK 3 cũng đổi nghĩa ("A→B/C sau duyệt: áp ĐK 31"). Nên liệt kê cả ĐK 3.
- R14-11: D8-08 "Nơi viết điều kiện" dẫn ĐK 16, 24, 31 mà câu "thu hồi nguồn … cả phần liên quan" thuộc ĐK 29. Nên thêm ĐK 29.
- R14-12: `handover/goi-ban-giao-dev.md` còn md5 F-07 bản 5 (`e92eb033…`) và F-12 cũ (`b322b1b0…`), trong khi F-07 là bản 6 và F-12 đã thêm ĐK 13–14. Cần cập nhật checksum và trạng thái rà delta khi chốt.

## Điểm đã kiểm và đạt (để khỏi rà lại)
- F-02 ĐK 48: số ĐK duy nhất, khớp ĐK 47, #35 giữ MỞ, ca 3 [B] BLOCKED_DECISION, "không hứa với người dùng", Dev đưa phương án, không dùng thông tin cá nhân để xác minh. Đạt.
- CH-04: chỉ một thư trung tính, tái dùng thư REQ-27 nếu có, giữ 7 ngày, "chưa gửi thư nào". Đạt.
- CH-06: "không sửa F-01"; nêu rõ 5 dòng baseline (01, 02, 03, 04, 06) và hai dòng GAP (05, 07), một dòng ghi nợ (08), khớp `bang-112-ca-chi-tiet.csv`. Không hiển thị số công khai; không là bằng chứng chuyên môn. Đạt.
- KM UX "Bổ sung Review 09": khớp ĐK 27–29, 33; không thêm module; người rà ngoài không có đường mở màn quản trị. Đạt.
- ĐK 32, 35 và CON-15: không có ngoại lệ giữ bản sao riêng. Đạt.

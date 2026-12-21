# F-09 Hồ sơ: Lĩnh vực, Tâm sự cơ bản, Tổng quan cơ bản

**Trạng thái:** Bản nháp (bản 1, 2026-12-21; chưa bản mẫu; chưa rà soát độc lập)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Hồ sơ gồm ba phần: **Lĩnh vực** (kết quả lá số, phiên AI, ghi chú liên quan, quản lý từng bộ môn, REQ-33), **Tâm sự cơ bản** (nhật ký riêng tư; người dùng chủ động chọn từng đoạn để hỏi AI; trò chuyện Tâm sự với AI, REQ-32) và **Tổng quan cơ bản** (đặt hai kết quả cạnh nhau, nguồn từng nhận định, ghi điều muốn hỏi tiếp; không tự kết luận điểm chung, REQ-31). Dữ liệu giữa các lĩnh vực không lẫn nhau khi chưa được cho phép đối chiếu. Phần chưa có chức năng thì không hiện tab rỗng.

## Phục vụ
- REQ-10, 31, 32, 33 (phần quản lý), 37 (phần Tâm sự), 45 (đối chiếu bộ môn); kiểm tra VIS-07 (phần hồ sơ); pilot đã chọn gồm REQ-31, REQ-32 (P1 có mặt tối thiểu).
- Nhận từ F-05 (danh sách ghi chú theo lĩnh vực), F-06 (phiên AI), F-08 (kết quả).

## Ranh giới trách nhiệm
- F-09 sở hữu: khung hồ sơ và ba tab, nhật ký Tâm sự, chọn đoạn gửi AI, chọn hai kết quả đặt cạnh nhau, gắn nhãn lĩnh vực.
- F-08 sinh kết quả; F-06 gọi AI (Tâm sự dùng phiên AI của F-06 với giới hạn REQ-24); F-05 ghi chú; F-13 xóa; F-02 quyền "Tâm sự" và "đối chiếu bộ môn".
- **Mặc định Tâm sự không được dùng cho lĩnh vực khác, Tổng quan, chuyên gia, Cộng đồng hay kho chung.**

## Ví dụ với giá trị thật (dữ liệu giả)
Lan viết nhật ký Tâm sự "Dạo này tôi hay lo" và lưu: chỉ Lan thấy, **không** gửi AI. Lan chọn đoạn "hay lo" rồi bấm "Hỏi AI về đoạn này": màn xem trước chỉ đoạn đó, nhóm "Tâm sự" đã cho phép; gửi. Ở Tổng quan, Lan chọn hai kết quả (chiêm tinh cr-000101 và thần số học cr-000201), đặt cạnh nhau với nhãn lĩnh vực và nguồn từng nhận định; chưa cho phép đối chiếu bộ môn nên chỉ thấy lời mời bật quyền, không thấy bản đối chiếu. Lan viết "muốn hỏi chuyên gia về nhà 7" để hỏi tiếp, không tự gửi.

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Nhật ký Tâm sự | chữ riêng tư | Dạo này tôi hay lo | riêng tư; lưu hoặc viết nháp không là gửi AI; [tối đa 10000 ký tự mỗi mục]; xóa được |
| Đoạn chọn gửi | phần người dùng chọn | hay lo | chỉ gửi khi người dùng chọn và xem trước; cần quyền nhóm Tâm sự |
| Kết quả đặt cạnh nhau | hai mã kết quả | cr-000101, cr-000201 | chỉ kết quả của chính người dùng; cần quyền đối chiếu bộ môn khi khác bộ môn |
| Nhãn lĩnh vực | bộ môn | Chiêm tinh học | gắn nhãn, không tạo bản ghi trùng |
| Điều muốn hỏi tiếp | chữ tự viết | hỏi chuyên gia | không tự gửi |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Hồ sơ hiện ba tab: Lĩnh vực, Tổng quan, Tâm sự; tab của chức năng chưa bật không hiển thị (REQ-10).
2. **Lĩnh vực:** theo từng bộ môn xem dữ liệu đầu vào, kết quả (mã kết quả), phiên AI, phiên chuyên gia, ghi chú liên quan, kết quả tư vấn; một phiên chuyên gia thuộc nhiều lĩnh vực được gắn nhãn, không nhân bản.
3. **Tâm sự:** viết, sửa, xóa mục nhật ký; trò chuyện Tâm sự với AI (F-06) giữ giới hạn REQ-24 và quyền nhóm Tâm sự; xem lại hội thoại theo REQ-37.
4. **Tổng quan:** chọn hai kết quả, đặt cạnh nhau theo nhãn lĩnh vực, xem nguồn từng nhận định, ghi điều muốn hỏi tiếp; **không** tự tổng hợp hay kết luận điểm chung; phần so sánh tự động (hoãn) ghi rõ "chưa được kiểm chứng".
5. Đối chiếu khác bộ môn chỉ khi người dùng đã cho phép (F-02 phần B); chưa cho phép: không dùng, chỉ lời mời bật.
6. Quản trị viên không mở được Tâm sự (CON-11).
7. Hết lượt AI: vẫn viết, xem nhật ký, xem Tổng quan.

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (chưa có bản mẫu cho tính năng này: tất cả NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] Khi mở hồ sơ thì chỉ thấy tab của chức năng đã bật; khi tắt REQ-31 hoặc REQ-32 thì tab đó ẩn. (F09-1a, 1b)
2. [S] Khi viết hoặc lưu nhật ký thì không có gói nào gửi AI; không dùng ở lĩnh vực khác, chuyên gia, Cộng đồng, kho. (F09-2a..2c)
3. [S] Khi chọn đoạn để hỏi AI thì xem trước đúng đoạn đó, cần quyền nhóm Tâm sự; không có quyền thì không gửi và báo. (F09-3a..3c)
4. [S] Khi chọn hai kết quả khác bộ môn mà chưa cho phép đối chiếu thì không hiển thị đối chiếu; khi đã cho phép thì đặt cạnh nhau có nhãn và nguồn; thu hồi quyền thì ngừng ngay. (F09-4a..4c)
5. [S] Khi xem Tổng quan thì không có câu kết luận tự động về điểm chung. (F09-5a)
6. [S] Khi xóa mục nhật ký thì biến mất khỏi hồ sơ và khỏi mọi nơi; quản trị viên không mở được. (F09-6a, 6b)
7. [S] Khi một phiên chuyên gia thuộc hai lĩnh vực thì chỉ một bản ghi, hai nhãn. (F09-7a)
8. [S] Khi hết lượt AI thì vẫn viết nhật ký và xem Tổng quan. (F09-8a)
9. [S] Khi nhật ký 10000 ký tự nhận, 10001 chặn; chữ HTML hiển thị như chữ. (F09-9a..9c)
10. [B] Kết quả thật (F-08), phiên (F-06), ghi chú (F-05), xóa (F-13).
**Màn hình:** S-06 (Tổng quan), S-07 (Tâm sự), S-08 (Lĩnh vực).

## Không bao gồm
Tổng hợp tự động, so sánh tự động giữa kết quả (hoãn); chia sẻ nhật ký.

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | nhật ký; chọn đoạn; hai kết quả | theo ví dụ |
| Biên | nhật ký 0, 1, 10000, 10001 ký tự; một kết quả (không đủ hai) | đúng chặn |
| Không hợp lệ | chọn kết quả của người khác; đoạn ngoài nhật ký | từ chối |
| Lệch quyền, trạng thái | thu hồi quyền đối chiếu; xóa kết quả đang đặt cạnh | theo điều kiện 4, F-13 |
| Chờ tính năng khác | kết quả thật, phiên AI | [B] NOT RUN |

## Quyết định cần PO
- Không có câu mới; tham số [10000] gộp gói Q5.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

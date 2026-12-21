# F-13 Xóa dữ liệu theo yêu cầu: từng mục và toàn bộ tài khoản

**Trạng thái:** Bản nháp (bản 1, 2026-12-21; chưa bản mẫu; chưa rà soát độc lập)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Người dùng xóa từng lá số, ghi chú, lịch sử trao đổi AI, "Tâm sự" và toàn bộ tài khoản. Khi yêu cầu xóa được xác nhận, dữ liệu ngừng hiển thị và ngừng được dùng ở mọi nơi (hồ sơ, cộng đồng, chuyên gia, AI, tìm kiếm); hoàn tất xử lý tối đa 30 ngày theo chính sách được duyệt. Xóa bài công khai có câu trả lời xử lý theo REQ-18; nội dung đã xóa không khôi phục được qua email cũ, AI, hồ sơ hay tổng hợp.

## Phục vụ
- REQ-18, REQ-23 (hệ quả), CON-04, REQ-41 (xóa một kết quả), REQ-45; T-09, T-10; VIS-04 (phần xóa); LS-10.
- REQ-18 trước đây chưa có chủ (R-03); nay F-13.

## Ranh giới trách nhiệm
- F-13 sở hữu: luồng yêu cầu và xác nhận xóa, phạm vi xóa, trạng thái "đang xóa", hệ quả ở mọi tính năng, hồ sơ chuyên gia và lịch khi xóa tài khoản.
- Mỗi tính năng khác hiển thị đúng hệ quả (F-03, F-04, F-05, F-06, F-08, F-09, F-11).
- Cách xóa kỹ thuật (bản sao lưu, chỉ mục, bộ nhớ AI, dữ liệu trung gian) do Dev chọn; Product giữ yêu cầu "ngừng hiển thị và dùng ngay, hoàn tất tối đa 30 ngày".

## Ví dụ với giá trị thật (dữ liệu giả)
Lan xóa lá số cr-000101: lá số biến khỏi hồ sơ; bài đăng công khai A của Lan có phản hồi B của Minh: toàn bộ luồng A ẩn với công chúng; Minh chỉ xem phần tự viết của mình ở hồ sơ riêng, không thấy lại phần trích A hay lá số; ghi chú trích A của Minh mất phần trích, giữ lời tự viết. Lan xóa tài khoản: nhập "XÓA" và mật khẩu, thấy "Đang xóa, hoàn tất trong tối đa 30 ngày"; đăng nhập lại không được; thư cũ mở bài đã xóa thấy "Không tìm thấy".

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Yêu cầu xóa | loại, đối tượng, thời điểm, trạng thái | lá số, cr-000101, xác nhận | cần xác nhận riêng; tài khoản cần mật khẩu |
| Trạng thái xóa | đã xác nhận (ngừng ngay), đang xử lý, hoàn tất | đang xử lý | hoàn tất tối đa [30 ngày] |
| Phạm vi | dữ liệu gốc, liên quan, bộ nhớ AI, chỉ mục, trung gian, sao lưu, phiên bản | | theo CON-04 |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Từ hồ sơ chọn xóa một mục hoặc tài khoản; xem tác động (ví dụ "3 ghi chú trích mục này sẽ mất phần trích"); xác nhận (tài khoản: mật khẩu và chữ xác nhận).
2. Khi xác nhận: ngừng hiển thị và ngừng dùng **ngay** ở hồ sơ, Cộng đồng, chuyên gia, AI, tìm kiếm.
3. Xóa bài công khai A có B: theo REQ-18 (ẩn cả luồng với công chúng; tác giả B xem phần tự viết trong hồ sơ riêng; nếu không tách an toàn được thì ẩn cả phần liên quan); mở A từ email cũ, AI, hồ sơ hay tổng hợp không khôi phục.
4. Xóa tài khoản: kết thúc mọi phiên; hủy lịch chưa diễn ra (F-11); hồ sơ chuyên gia xử lý riêng; tên hiện "Người dùng đã xóa".
5. Xóa kết quả lá số chỉ xóa bản đó và các tham chiếu chỉ thuộc nó (REQ-41).

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (chưa có bản mẫu cho tính năng này: tất cả NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] Khi xác nhận xóa thì ngay ở mọi nơi nội dung không hiển thị và không được dùng (hồ sơ, Cộng đồng, chuyên gia, AI, tìm kiếm). (F13-1a..1e)
2. [S] Với T-09: xóa A có B và ghi chú C → luồng ẩn với công chúng, B xem phần tự viết, C mất phần trích giữ lời tự viết. (F13-2a..2c)
3. [S] Khi mở A từ email cũ, AI, hồ sơ, tổng hợp thì không khôi phục. (F13-3a..3d)
4. [S] Khi xóa lịch sử AI thì phần trích ghi chú từ phiên đó ẩn (T-10). (F13-4a)
5. [S] Khi xóa tài khoản thì phiên kết thúc, đăng nhập lại như sai mật khẩu, lịch chưa diễn ra hủy và báo chuyên gia. (F13-5a..5c)
6. [S] Xóa một bản kết quả không xóa bản cùng đầu vào (LS-10). (F13-6a)
7. [S] Trạng thái "đang xử lý" hiển thị và hoàn tất trong tối đa 30 ngày (đồng hồ giả). (F13-7a, 7b)
8. [S] Xác nhận sai (mật khẩu sai, chữ xác nhận sai) không xóa. (F13-8a, 8b)
9. [B] Từng tính năng nhận kiểm hệ quả.
**Màn hình:** S-24 (xóa từng mục và tài khoản); màn "trạng thái đang xóa" chưa có trong ux.md: [Đ] đề xuất bổ sung.
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-18, CON-04; đề xuất chờ PO = chữ xác nhận "XÓA", hiển thị tác động; Dev chọn = xử lý sao lưu, chỉ mục, bộ nhớ AI.

## Không bao gồm
Khôi phục sau xóa; xuất dữ liệu (không trong pilot).

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | xóa lá số; xóa bài có B; xóa tài khoản | theo ví dụ |
| Biên | xóa mục đang được dùng ở phiên AI mở; hết 30 ngày; xóa hai lần | kết quả xác định |
| Không hợp lệ | mật khẩu sai; xóa mục của người khác (API) | từ chối |
| Lệch quyền, trạng thái | xóa khi đang đặt lịch; khi đang đăng | theo điều kiện 5 |
| Chờ tính năng khác | mọi hệ quả ở tính năng khác | [B] NOT RUN |

## Quyết định cần PO
- Chưa có câu mới; thời hạn 30 ngày đã duyệt (CON-04).

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

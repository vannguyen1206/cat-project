# F-05 Ghi chú từ phản hồi hoặc câu trả lời AI, mất nguồn, quay lại sau một tuần

**Trạng thái:** Bản nháp (bản 2, 2026-12-21; sửa theo R-04; **chưa rà soát lại độc lập**; chưa bản mẫu; mọi điều kiện NOT RUN)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Người dùng lưu một phản hồi hữu ích (cộng đồng, AI, chuyên gia) thành ghi chú gồm hai phần tách biệt: phần trích có nguồn và phần tự viết. Ghi chú sửa, xóa được. Khi nguồn đổi, bị xóa hoặc thu hồi quyền, phần trích xử lý theo REQ-23 và phần tự viết giữ nguyên nếu hợp lệ. Người dùng quay lại sau một tuần vẫn hiểu ghi chú đang ở trạng thái nào.

## Phục vụ
- REQ-06, REQ-07 (phần đưa ghi chú vào các đích; bảng đích duy nhất ở mục "Bổ sung" bên dưới), REQ-23, REQ-51; CON-03; kiểm tra T-09, VIS-04 (phần ghi chú), VIS-07.
- Nhận từ F-03 và F-01 nút "Lưu thành ghi chú".

## Ranh giới trách nhiệm
- F-05 sở hữu: tạo, sửa, xóa ghi chú; trạng thái nguồn; xem lại; chọn phần đưa đi.
- Đích nhận (REQ-07): AI = F-06; câu hỏi cộng đồng = F-04; yêu cầu đặt lịch = F-11; câu hỏi tìm hiểu dịch vụ = F-11 (chỉ khi REQ-43 bật, P1).
- Quyền dùng lại phản hồi của người khác (REQ-51) kiểm ở F-05 lúc lưu và lúc gửi đi.

## Ví dụ với giá trị thật (dữ liệu giả)
**Ca 1 (không cho trích):** Lan chưa bật quyền trích dẫn R1 (mặc định). Minh lưu R1: ghi chú chỉ có **liên kết nguồn** và lời tự viết "Cần hỏi thêm về nhà 7". **Ca 2 (cho trích):** Lan bật quyền trích; Minh lưu thì giữ phần trích có nguồn. Một tuần sau Lan thu hẹp R1 xuống Thành viên: Minh vẫn là thành viên nên **vẫn thấy** phần trích. Sau đó Lan chuyển **cả bài** về Chỉ mình tôi (hoặc xóa R1, hoặc quản trị gỡ R1 vì vi phạm; phản hồi không có phạm vi Chỉ mình tôi): Minh không còn đủ quyền, ghi chú hiện "Nguồn không còn khả dụng", phần trích ngừng hiển thị, lời tự viết nguyên; Minh vẫn hỏi AI bằng lời tự viết (nếu nhóm ghi chú được phép gửi AI).

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Phần trích | con trỏ có mã nguồn, phiên bản, phạm vi đoạn | R1 v1 đoạn 1 | không lưu bản chụp độc lập; chỉ hiển thị khi người xem còn đủ quyền nguồn |
| Nguồn | ai, khi nào, ở đâu | Lan, 2026-12-14, Chủ đề T1 | luôn hiện nếu phần trích hiện |
| Ghi chú tự viết | chữ của người dùng | Cần hỏi thêm | riêng tư; [tối đa 5000 ký tự] |
| Trạng thái nguồn | còn hiệu lực, đã cập nhật, không còn khả dụng | đã cập nhật | theo bảng REQ-23 |
| Quyền trích dẫn | tác giả có cho phép giữ phần trích | không | mặc định chỉ hiển thị trong phạm vi bài (REQ-51) |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Nút "Lưu thành ghi chú" hiện cạnh phản hồi người xem đủ quyền thấy. Khách bấm: S-27 (F-02), không lưu.
2. Lưu: nếu tác giả cho phép trích thì giữ phần trích có nguồn; nếu không, lưu **liên kết nguồn** và để người dùng viết suy nghĩ riêng, không sao chép nguyên văn.
3. Ghi chú gồm hai phần tách biệt; sửa, xóa phần tự viết; xóa ghi chú xóa cả hai phần.
4. Khi nguồn đổi, hiển thị theo bảng REQ-23: còn hiệu lực (hiện), được chỉnh sửa (báo "Nguồn đã cập nhật", cho xem lại), tác giả xóa, quản trị gỡ, thu hồi hoặc thu hẹp quyền (ngừng hiển thị phần trích), người dùng xóa phiên AI chứa nguồn (ẩn phần trích).
5. Quay lại sau một tuần: danh sách ghi chú hiện trạng thái nguồn rõ; không tự gửi, tự hỏi AI hay nhắc qua thư/tin (không nhắc thủ công hay email theo quyết định F-01).
6. Đưa ghi chú đi (REQ-07): người dùng chọn phần nào gửi; hệ thống kiểm quyền nguồn **và** lựa chọn người gửi; thiếu quyền thì chỉ gửi lời tự viết.
7. Ghi chú không hiện cho ai khác, không vào kho tri thức, không vào hồ sơ chuyên gia.

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (chưa có bản mẫu cho tính năng này: tất cả NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] Khi lưu từ phản hồi mà người xem **đủ quyền xem** thì tạo ghi chú hai phần, có nguồn đúng (ai, khi nào, ở đâu). (F05-1a, 1b)
2. [S] Khi tác giả không cho phép trích thì chỉ có liên kết nguồn và lời tự viết, không có chữ nguyên văn của phản hồi. (F05-2a)
3. [S] Khi sửa hoặc xóa ghi chú thì chỉ đổi phần của mình; xóa ghi chú xóa cả hai phần. (F05-3a, 3b)
4. [S] Với từng dòng REQ-23 (7 tình huống), phần trích và lời tự viết hiển thị đúng bảng. (F05-4a..4g)
5. [S] Khi nguồn thu hẹp hoặc ẩn thì phần trích ngừng hiển thị ngay ở lần xem kế; lời tự viết còn. (F05-5a..5c)
6. [S] Khi quay lại sau 7 ngày (đồng hồ giả) thì danh sách hiện đúng trạng thái nguồn và không có thông báo tự gửi. (F05-6a, 6b)
7. [S] Khi đưa ghi chú tới đích thiếu quyền nguồn thì chỉ gửi lời tự viết và báo cho người dùng. (F05-7a..7c)
8. [S] Khi khách bấm lưu thì S-27 và không lưu. (F05-8a)
9. [S] Khi một người khác truy cập ghi chú của mình qua API thì bị từ chối giống mã không có. (F05-9a)
10. [B] Đầu cuối tới AI với F-06, tới câu hỏi cộng đồng với F-04, tới đặt lịch với F-11.

## Bổ sung sau rà soát R-04 (bản 2, 2026-12-21)
**Bảng đích duy nhất của REQ-07 (F-05 giữ):**
| Đích | Chủ tính năng | Ghi chú gửi đi gồm | Kiểm quyền | Ai chọn phần gửi |
|---|---|---|---|---|
| Hỏi AI | F-06 | phần trích (nếu có quyền) và/hoặc lời tự viết | quyền nguồn **và** lựa chọn người gửi **và** quyền dữ liệu nhóm "Ghi chú" cho AI (F-02 phần A, REQ-09) | người dùng, ở màn xem trước của F-06 |
| Câu hỏi cộng đồng | F-04 | như trên, thành phần của bài | quyền nguồn, phạm vi bài đích | người dùng, ở xem trước của F-04 |
| Yêu cầu đặt lịch | F-11 | như trên | quyền nguồn, quyền chia sẻ cho chuyên gia theo phiên (F-02 phần C) | người dùng, ở xem trước của F-11 |
| Câu hỏi tìm hiểu dịch vụ | F-11 (chỉ khi REQ-43 bật, P1) | như trên | như trên | người dùng |
Thiếu quyền nguồn: chỉ gửi lời tự viết. **Chưa cấp quyền AI cho nhóm "Ghi chú": không gửi gì của ghi chú tới AI** (kể cả lời tự viết); người dùng vẫn gõ câu hỏi mới bằng chữ của mình. Nguồn đổi sau khi chọn nhưng trước khi gửi: báo và cho xem lại, không tự thay phần đã chọn (REQ-23, T-10). Bản nháp cũ không gửi lại phần đã mất quyền (T-14, T-20).
**Bốn loại nguồn (REQ-06):** phản hồi cộng đồng; phản hồi chuyên gia (F-10, nhãn tách lời gốc chuyên gia và phần diễn giải AI, REQ-38); câu trả lời AI (nguồn: phiên và lượt; nút "Lưu thành ghi chú" ở F-06); kết quả tư vấn (F-11). Phần trích chỉ một **đoạn do người dùng chọn**; sửa nguồn thì phần trích hiển thị báo "Nguồn đã cập nhật", cho xem bản hiện hành và bản đã trích (phiên bản gắn con trỏ).
**Điều kiện bổ sung:**
11. [S] Khi lưu hai lần cùng một phản hồi thì tạo một ghi chú (hoặc hỏi "đã có"), không trùng. (F05-11a)
12. [S] Khi nguồn mất quyền đúng lúc bấm lưu thì từ chối "Nguồn không còn khả dụng", không lưu nội dung nguồn. (F05-12a)
13. [S] Khi chọn đoạn để trích thì lưu đúng đoạn (mã nguồn, phiên bản, vị trí); chọn rỗng thì chỉ lưu liên kết. (F05-13a, 13b)
14. [S] Khi lưu lỗi thì chữ đã viết còn nguyên, báo thử lại. (F05-14a)
15. [S] Khi vượt giới hạn [5000 ký tự lời tự viết] hoặc [200 ghi chú] thì chặn và báo; 4999/5000 nhận, 5001 chặn; 199/200 nhận, ghi chú thứ 201 chặn. (F05-15a..15d)
16. [S] Chữ HTML trong lời tự viết hiển thị như chữ. (F05-16a)
17. [S] Khi chưa cấp quyền AI nhóm Ghi chú thì không gửi gì của ghi chú tới AI; khi thu hồi quyền rồi gửi lại cùng nội dung thì không gửi phần bị thu hồi (T-20). (F05-17a, 17b)
18. [S] Khi nguồn sửa sau khi chọn ghi chú để gửi thì báo và cho xem lại trước khi gửi; bản nháp cũ không gửi lại phần đã mất quyền (T-10, T-14). (F05-18a, 18b)
19. [S] Quản trị viên không mở được ghi chú riêng của người dùng (CON-11); hệ thống không quét nội dung ghi chú riêng và không tự xóa lời giống nguồn. (F05-19a, 19b)
20. [S] Thông điệp "Nguồn không còn khả dụng" dùng chung mọi nguyên nhân, không nêu ai xóa, ai gỡ hay thu hẹp. (F05-20a)
21. [S] Từ danh sách ghi chú có nút "Tiếp tục hỏi" mở đích AI với ghi chú đã chọn (xem trước của F-06); sự kiện "dùng lại ghi chú để hỏi tiếp" ghi cho đo lường (F-14). (F05-21a; [B] F-06, F-14)
**Màn hình:** S-12 (danh sách và chi tiết ghi chú), S-13 (chọn phần đưa đi, xem trước), S-27.
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-06, 23, 51, bảng đích; đề xuất chờ PO = [5000], [200]; Dev chọn = cách lưu con trỏ.
**Trường hợp đặc biệt:** tác giả nguồn xóa tài khoản (F-13) xử lý như tác giả xóa nội dung.
Lưu ý: nguồn "bài Khám phá" **không** là nguồn ghi chú trong pilot (F-01).

## Không bao gồm
Gửi ghi chú tới chuyên gia và đặt lịch (F-11); AI (F-06); nhắc tự động; chia sẻ ghi chú cho người khác.

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | lưu R1; viết lời riêng; sửa; xóa | theo điều kiện 1, 3 |
| Biên | lời riêng 0, 1, 5000, 5001 ký tự; ghi chú thứ 1 và thứ [200] | chặn hoặc nhận đúng |
| Không hợp lệ | nguồn không đủ quyền; mã nguồn giả; chữ HTML | từ chối, chữ như văn bản |
| Lệch quyền, trạng thái | 7 tình huống REQ-23; đồng hồ +7 ngày | theo bảng |
| Chờ tính năng khác | đích AI, cộng đồng, đặt lịch | [B] NOT RUN |

## Quyết định cần PO
- Giới hạn số ghi chú và độ dài đề xuất, gộp vào Q2 khi PO duyệt bộ tham số.
- Chưa có câu hỏi mới ngoài bộ hiện có.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

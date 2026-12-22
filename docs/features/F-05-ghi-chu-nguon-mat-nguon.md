# F-05 Ghi chú từ phản hồi hoặc câu trả lời AI, mất nguồn, quay lại sau một tuần

**Trạng thái:** Bản nháp (bản 3, 2026-12-21; bỏ trần 200 ghi chú theo PO; **chưa rà soát lại độc lập**; bản mẫu mới có một phần, xem dòng "Mức"; mọi điều kiện NOT RUN)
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
Mức: [P] kiểm được ở bản mẫu giả lập (cập nhật 2026-12-22: đã có **một phần** ở `prototype/ux-luong/` luồng UX02, UX08; chưa chạy theo mã F05-xx, nên các ca này vẫn NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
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
| Yêu cầu đặt lịch | F-11 | như trên | quyền nguồn (quyền trích, bản hiện hành); đính kèm là hành động chủ động có xem trước. Quyền chia sẻ theo phiên (F-02 phần C) áp cho **nhóm dữ liệu hồ sơ** (lá số, kết quả), không áp cho ghi chú đính kèm [Đ, khớp F-11 ĐK 4; chờ PO nếu muốn chặt hơn] | người dùng, ở xem trước của F-11 |
| Câu hỏi tìm hiểu dịch vụ | F-11 (chỉ khi REQ-43 bật, P1) | như trên | như trên | người dùng |
Thiếu quyền nguồn: chỉ gửi lời tự viết. **Chưa cấp quyền AI cho nhóm "Ghi chú": không gửi gì của ghi chú tới AI** (kể cả lời tự viết); người dùng vẫn gõ câu hỏi mới bằng chữ của mình. Nguồn đổi sau khi chọn nhưng trước khi gửi: báo và cho xem lại, không tự thay phần đã chọn (REQ-23, T-10). Bản nháp cũ không gửi lại phần đã mất quyền (T-14, T-20).
**Bốn loại nguồn (REQ-06):** phản hồi cộng đồng; phản hồi chuyên gia (F-10, nhãn tách lời gốc chuyên gia và phần diễn giải AI, REQ-38); câu trả lời AI (nguồn: phiên và lượt; nút "Lưu thành ghi chú" ở F-06); kết quả tư vấn (F-11). Phần trích chỉ một **đoạn do người dùng chọn**; sửa nguồn thì phần trích hiển thị báo "Nguồn đã cập nhật", cho xem bản hiện hành và bản đã trích (phiên bản gắn con trỏ).
**Điều kiện bổ sung:**
11. [S] Khi lưu hai lần cùng một phản hồi thì tạo một ghi chú (hoặc hỏi "đã có"), không trùng. (F05-11a)
12. [S] Khi nguồn mất quyền đúng lúc bấm lưu thì từ chối "Nguồn không còn khả dụng", không lưu nội dung nguồn. (F05-12a)
13. [S] Khi chọn đoạn để trích thì lưu đúng đoạn (mã nguồn, phiên bản, vị trí); chọn rỗng thì chỉ lưu liên kết. (F05-13a, 13b)
14. [S] Khi lưu lỗi thì chữ đã viết còn nguyên, báo thử lại. (F05-14a)
15. [S] Khi lời tự viết vượt [5000 ký tự] (đề xuất thử giao diện) thì chặn và báo; 4999 và 5000 nhận, 5001 chặn. **Chưa đặt trần số ghi chú** (PO: trần 200 có thể cắt mất hành trình quay lại; nếu đề xuất lại phải nêu trải nghiệm khi đầy; hệ thống không tự xóa ghi chú). (F05-15a..15c)
16. [S] Chữ HTML trong lời tự viết hiển thị như chữ. (F05-16a)
17. [S] Khi chưa cấp quyền AI nhóm Ghi chú thì không gửi gì của ghi chú tới AI; khi thu hồi quyền rồi gửi lại cùng nội dung thì không gửi phần bị thu hồi (T-20). (F05-17a, 17b)
18. [S] Khi nguồn sửa sau khi chọn ghi chú để gửi thì báo và cho xem lại trước khi gửi; bản nháp cũ không gửi lại phần đã mất quyền (T-10, T-14). (F05-18a, 18b)
19. [S] Quản trị viên không mở được ghi chú riêng của người dùng (CON-11); hệ thống không quét nội dung ghi chú riêng và không tự xóa lời giống nguồn. (F05-19a, 19b)
20. [S] Thông điệp "Nguồn không còn khả dụng" dùng chung mọi nguyên nhân, không nêu ai xóa, ai gỡ hay thu hẹp. (F05-20a)
21. [S] Từ danh sách ghi chú có nút "Tiếp tục hỏi" mở đích AI với ghi chú đã chọn (xem trước của F-06); sự kiện "dùng lại ghi chú để hỏi tiếp" ghi cho đo lường (F-14). (F05-21a; [B] F-06, F-14)
**Màn hình:** S-12 (danh sách và chi tiết ghi chú), S-13 (chọn phần đưa đi, xem trước), S-27.
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-06, 23, 51, bảng đích; đề xuất thử giao diện = [5000]; chưa đặt trần số ghi chú; Dev chọn = cách lưu con trỏ.
**Trường hợp đặc biệt:** tác giả nguồn xóa tài khoản (F-13) xử lý như tác giả xóa nội dung.
Lưu ý: nguồn "bài Khám phá" **không** là nguồn ghi chú trong pilot (F-01).

## Không bao gồm
Gửi ghi chú tới chuyên gia và đặt lịch (F-11); AI (F-06); nhắc tự động; chia sẻ ghi chú cho người khác.

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | lưu R1; viết lời riêng; sửa; xóa | theo điều kiện 1, 3 |
| Biên | lời riêng 0, 1, 5000, 5001 ký tự; ghi chú thứ 1 và thứ 500 (không chặn) | chặn hoặc nhận đúng |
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

## Điều kiện bổ sung theo Bộ 02 (đóng khoảng trống ánh xạ; mức [S]; **NOT RUN**; oracle của Bộ 02 là đề xuất)
22. [S] (B2-05-04; REQ-07, 51) Quay lại sau 7 ngày: **Tiền điều kiện:** U1 lưu N1 hôm 1/12. **Bước:** mở lại 8/12, chọn **một đích của bảng đích** (Hỏi AI, câu hỏi cộng đồng hoặc yêu cầu đặt lịch; cách "hỏi chuyên gia" trong pilot là yêu cầu đặt lịch, không có đích REQ-43). **Mong đợi:** tìm được đúng bản; người dùng chọn phần gửi ở xem trước của đích; không gửi tự động.
23. [S] (B2-05-05; REQ-07,51) Ba đích: **Tiền điều kiện:** N1 được lưu riêng, có quyền gửi AI nhưng chưa có quyền công khai. **Bước:** Chọn AI, cộng đồng Internet, đặt lịch. **Mong đợi:** Xem trước theo từng đích; không gộp quyền; cho bỏ trích và gửi phần hợp lệ.


## Bổ sung Review 10
Mọi điều dưới đây là **[Đ] đề xuất, chưa duyệt**; **NOT RUN**; không đổi ĐK 1–23; không nhân bản F-13 ĐK 1–3 và mục 9 (đã phủ "mở mục đã xóa hiện S-28"); không chọn cách lưu hay công cụ quản trị.
24. [S] **Chủ trì: F-05 (màn thao tác); hậu quả xóa: F-13.** (B2-05-07; REQ-18, 23) **Đích cũ của ghi chú đã xóa không dùng lại; ghi chú khác cùng nguồn còn nguyên.** **Tiền điều kiện:** U1 có N1 và N2 cùng trích R1; N1 đã được chọn vào nháp hỏi AI, nháp câu hỏi cộng đồng và một yêu cầu đặt lịch chưa gửi. **Hành động:** U1 xóa N1 (xác nhận), rồi mở lại từng nháp và đường dẫn cũ của N1. **Kết quả:** phần của N1 không còn trong nháp, không gửi được, chỗ đó hiện "Nội dung không khả dụng" (S-28); người dùng vẫn soạn tiếp bằng lời mới; không ghi chú nào khác (kể cả N2) hiện thay vào đường dẫn cũ của N1; N2 và phần trích của N2 không đổi. **Cấm:** gửi phần N1 từ nháp cũ; tái dùng đường dẫn cũ của N1 cho nội dung khác; xóa N2 theo N1. **Ca:** B2-05-07 (vế 1 mở mục đã xóa đã có ở F-13 mục 9; vế 2 N2 độc lập: xem F-13 ĐK 16). **Liên tính năng:** F-06 (nháp AI), F-04 (nháp bài), F-11 (yêu cầu lịch), F-13.
25. [S] **Chủ trì: F-05.** (B2-05-08; REQ-06, CON-11) **Quản trị viên và người dùng khác không sửa, không xuất và không tìm thấy dấu hiệu của ghi chú riêng.** **Tiền điều kiện:** N4 của U1 chứa chuỗi PRIVATE_U1; người thực hiện: admin A1 và U2. **Hành động:** A1 và U2 cố mở, sửa, xóa, xuất N4 và tìm PRIVATE_U1 qua mọi công cụ quản trị, báo cáo, đo lường, thư. **Kết quả:** mọi thao tác bị từ chối giống mã không có; không kết quả tìm kiếm, không số, không chuỗi trong báo cáo hay nhật ký quản trị; chủ (U1) vẫn sửa, xóa N4 bình thường. Pilot **không có đường xuất ghi chú** cho ai (F-13 "Không bao gồm"). **Cấm:** "chế độ xem hỗ trợ" mở nội dung ghi chú; quét nội dung để phát hiện trùng nguồn (nối ĐK 19). **Ca:** B2-05-08. **Liên tính năng:** F-07 ĐK 1 (admin từ chối như mã không có), F-12 (xử lý vi phạm không dùng ghi chú riêng), F-14 (đo lường chỉ sự kiện). Nhật ký truy cập và giữ bản sao: Dev quyết.
26. [B] **Chủ trì: F-05 (nhãn trong ghi chú); bản gốc tổng kết: F-11; nhãn AI: F-06 ĐK 22.** (B2-05-06; REQ-06, 38, T-14) **Lời gốc của chuyên gia và phần AI diễn giải không lẫn nhau, AI không ghi đè bản gốc.** **Tiền điều kiện:** U1 lưu đoạn tổng kết của E1 thành N4 rồi nhờ AI giải thích. **Hành động:** mở N4; chạy giải thích; sửa lời tự viết. **Kết quả:** đoạn trích hiện nhãn riêng là lời gốc của chuyên gia (kèm nguồn), phần AI diễn giải hiện nhãn riêng; bản gốc tổng kết và kết quả tính gốc không đổi khi AI hay người dùng sửa phần của mình. **Cấm:** AI sửa, viết lại hay thay chữ của lời gốc; chép dữ liệu đã thu hồi vào phần diễn giải. **Chờ PO:** nội dung REQ-38 (F-11 mục 17 đang ghi "chờ viết") và chữ nhãn. **Ca:** B2-05-06, B2-11-08.


## Bổ sung Review 12
Căn cứ đối chiếu: prompt hợp nhất sau Review 11 mục 1, 3.1, 7 (UX02), 8 (ca 03). **Không thêm ĐK**; không đổi ĐK 1–26; NOT RUN; không phải duyệt của PO. Hai điểm **mâu thuẫn hoặc lệch** được ghi để PO chọn, quy tắc hiện hành giữ nguyên:
- **"Lưu vào ghi chú" từ Khám phá (prompt 3.1 gạch 2, nêu là đề xuất cần đối chiếu F-05): mâu thuẫn với bản đã duyệt. (2026-12-22: đã soạn CH riêng, mã tạm CH-08, chưa duyệt.)** F-01 bản 3 (đã duyệt) ghi "Chưa mở rộng nguồn ghi chú sang bài Khám phá" (mục quyết định, gạch 4) và F-05 mục "Bổ sung sau rà soát R-04" ghi "nguồn 'bài Khám phá' **không** là nguồn ghi chú trong pilot"; REQ-06 chỉ liệt kê bốn loại nguồn. **Hiện hành:** không có nút lưu ghi chú trên bài Khám phá. Nếu PO muốn thử biến thể an toàn của prompt (chỉ ghi nhận xét riêng kèm liên kết hợp lệ tới bài, không trích, không hứa lưu toàn văn) thì cần **CH riêng** sửa REQ-06 và một bản F-01 sau; Agent không tự thêm ĐK, không sửa F-01. Trong lúc chờ, chặng "Liên hệ với mình" (prompt mục 1) đạt được bằng đường sẵn có: ghi chú từ phản hồi cộng đồng hoặc câu trả lời AI về bài (ĐK 1, F-06 ĐK 19), câu nháp "điều muốn hỏi tiếp" (F-09 mục 13) hoặc nhật ký Tâm sự (F-09).
- **"Nguồn gốc bị xóa thông thường xử lý theo quyền bản lưu" (prompt 3.1 gạch 4): có thể hiểu trái REQ-23.** REQ-23 (PO) ghi "Tác giả xóa nội dung gốc → phần trích **ngừng hiển thị**" và "không có ngoại lệ cho phép giữ bản sao độc lập của phần trích đã mất quyền". Nếu câu prompt nghĩa là phần trích còn hiện khi tác giả từng cho phép trích, đó là thay đổi REQ-23/REQ-18 và cần CH; **hiện hành giữ ĐK 4, 5 theo REQ-23.** Nếu câu đó chỉ nghĩa là "phần tự viết xử lý theo quyền của chính người lưu" thì đã khớp ĐK 4, 5. PO xác nhận cách hiểu.
- **Đã có, không thêm:** tách phần tự viết, trích dẫn được phép và liên kết = ĐK 1, 2, 13; nguồn bị gỡ vì vi phạm thì phần trích ngừng hiển thị, lời tự viết còn = ĐK 4, 5, 20 (thông báo chung không nêu lý do); không xóa ghi chú chỉ vì mất liên kết = REQ-23 "Giữ nguyên nếu hợp lệ" và ĐK 19; xóa chính ghi chú thì đích cũ không mở lại = ĐK 24; trích bị cấm không đi vào AI = ĐK 17, 18 và F-06 ĐK 11. Ca 03 mục 8: **trùng** (LDA-03).
- **Liên kết mới:** danh sách ghi chú là nguồn cho cách trình bày "Chủ đề của tôi" và thẻ quay lại ở F-09 ĐK 26, 27 (đề xuất); F-05 không đổi dữ liệu, không thêm trường.

## Bổ sung phản hồi Review 12 (2026-12-22)
Căn cứ: `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 5 (Hồ sơ và Khám phá), mục 6 (R23-02, R23-03). **NOT RUN**; không phải duyệt của PO; không đổi ĐK 1–26.

**Ghi chú từ bài Khám phá: không có trong nhánh hiện hành.** Đề xuất nằm riêng ở `changes/CH-08-ghi-chu-tu-kham-pha.md` (mã tạm, chưa duyệt). Trong lúc chờ: trang bài **không có nút** "Lưu vào ghi chú", ô viết nhận xét hay mục nào tạo ghi chú từ bài; bản mẫu nào còn hiện nút này là sai nhánh. Việc chờ CH-08 không chặn D1.

27. [S][Đ] (màn soạn yêu cầu thật: **[B]** F-11) **Chủ trì: F-05 (lối ra từ ghi chú); đích: F-11 ĐK 4a, 23, 25, 41.** (REQ-06, 13, 26; R23-02, R23-03) **"Gửi yêu cầu đặt lịch" từ ghi chú tới màn soạn yêu cầu, không tới bước mua.** **Tiền điều kiện (dữ liệu giả):** N1 của U1 có phần trích R3 và phần tự viết chứa chuỗi `PRIVATE_N1`. **Hành động:** ở S-12 hoặc S-13 chọn đích "Gửi yêu cầu đặt lịch", chọn E1. **Kết quả quan sát được:**
   - (27a) Mở màn soạn yêu cầu của E1; ô mô tả **trống**, N1 chỉ là mục "có thể đính kèm", chưa chọn.
   - (27b) U1 chọn đính kèm thì thấy xem trước đúng phần sẽ gửi; quyền trích và bản hiện hành kiểm lại lúc Gửi. Đổi ý hoặc bỏ chọn thì E1 không nhận `PRIVATE_N1`.
   - (27c) Trước khi U1 bấm Gửi: 0 yêu cầu, 0 giữ chỗ, 0 lượt mua, E1 không có thông báo.
   - (27d) E1 đã ngưng hoặc đang nghỉ: không chọn được, có đường chọn người khác hoặc giữ ghi chú; ghi chú không đổi.
   **Hành vi bị cấm:** chép nội dung ghi chú vào mô tả hoặc địa chỉ liên kết; tự chia sẻ lá số; mở bước mua. (F05-27a..27d; ca LDA-31)

**Đóng điểm vào đặt lịch:** dòng "Đích 'yêu cầu đặt lịch' từ ghi chú" ở F-11 đã có ĐK 27 phía F-05.

# F-08 Lập lá số theo phương pháp, bản đồ vòng tròn tối thiểu, bản riêng cho mỗi phương pháp

**Trạng thái:** Bản nháp (bản 2, 2026-12-21; sửa theo R-04; **chưa rà soát lại độc lập**; bản mẫu chỉ có phần bản đồ vòng tròn ở vòng 4 (xem điều kiện 5); mọi điều kiện NOT RUN)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Người dùng nhập dữ liệu sinh, hệ thống (phần tính chuyên môn, không phải AI) tạo **kết quả riêng cho từng phương pháp** với mã kết quả riêng: Chiêm tinh (hoàng đạo nhiệt đới; chia nhà Cung nguyên hoặc Nhà bằng nhau từ điểm Mọc, do người dùng chọn và xác nhận) và Thần số học. Thiếu dữ liệu thì tính phần xác định được và nói rõ phần nào chắc chắn, có thể đổi, chưa tính được. Có bản đồ sao vòng tròn tối thiểu kèm bảng vị trí, cùng nguồn mã kết quả. Đổi hệ nhà tạo kết quả mới riêng tư.

## Phục vụ
- REQ-03, 21, 22, 33 (phần tính), 40, 41; CH-02 (requirements 3.3 nháp); kiểm tra LS-01..12, VIS-05 (không trường sinh ở dữ liệu cho khách).
- Golden Dataset (40 ca chiêm tinh, 60 ca thần số học) **vẫn là kế hoạch**: chưa có bằng chứng, chưa nghiệm thu.

## Ranh giới trách nhiệm
- F-08 sở hữu (kèm danh sách trường được phép cho khách và hàm dựng dữ liệu công khai của kết quả): nhập dữ liệu sinh, tính, mã kết quả, mức đầy đủ, chọn và xác nhận hệ nhà, bản đồ vòng tròn tối thiểu, bảng vị trí, đổi hệ nhà, xóa kết quả riêng.
- F-04 dùng kết quả để đăng; F-06 để AI diễn giải; F-05 ghi chú; F-09 hồ sơ; F-13 xóa.
- Quy tắc chuyên môn chưa duyệt (chữ Y, 11/22/33, nhãn gợi ý "Cung nguyên", mã `cr-NNNNNN`) **chỉ là đề xuất chờ PO** và cần xác nhận chuyên môn độc lập; không tuyên bố đã đúng.

## Ví dụ với giá trị thật (dữ liệu giả)
Lan nhập ngày sinh 1990-06-15, 08:30, Hà Nội. Hệ thống tính chiêm tinh đầy đủ và hỏi hệ nhà (Cung nguyên hoặc Nhà bằng nhau), không chọn sẵn; Lan chọn và xác nhận: kết quả `cr-000101`. Lan đổi sang Nhà bằng nhau: **kết quả mới** `cr-000102` riêng tư, `cr-000101` giữ nguyên, bài hay ghi chú đã trỏ `cr-000101` không tự chuyển. Minh không nhớ giờ sinh: không dựng Cung Mọc, MC, nhà; phần Mặt Trời, các hành tinh theo ngày đánh dấu "chắc chắn" hoặc "có thể đổi"; không hỏi chọn hệ nhà. Giờ 00:00 là giờ hợp lệ, không phải bỏ trống.

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Ngày, giờ, nơi sinh | dữ liệu đầu vào | 1990-06-15 08:30 Hà Nội | riêng tư theo mặc định; giờ có ba mức (chính xác, khoảng, không nhớ); 00:00 hợp lệ |
| Họ tên khai sinh | cho chỉ số Thần số học phụ thuộc tên | Nguyễn Văn A | không dùng tên tài khoản hay biệt danh |
| Phương pháp, tùy chọn | bộ môn và cách tính | astro, Whole Sign | hiện trên kết quả |
| Mã kết quả | định danh riêng | cr-000101 | không dùng lại; [Đ] tham chiếu từ bài, ghi chú, phiên lưu mã kết quả; đầu vào có phiên bản riêng (REQ-41) |
| Mức đầy đủ | đủ, thiếu giờ, thiếu nơi, chỉ ngày, chỉ tên | full | hiện cho người dùng |
| Độ chắc từng phần | chắc chắn, có thể đổi, chưa tính được | chắc chắn | theo từng chỉ số |
| Bản đồ vòng tròn | hình và bảng vị trí | | cùng mã kết quả; đọc được trên điện thoại và máy tính; có chú giải, tên hệ nhà |
| Phiên bản quy tắc và bộ tính | gắn vào kết quả | rules 1 | kết quả cũ giữ phiên bản cũ |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Nhập dữ liệu; kiểm hợp lệ (ngày thật, giờ 00:00 đến 23:59, nơi xác định được múi giờ tại ngày sinh).
2. Hệ thống tính phần cần thiết theo bảng "dữ liệu tối thiểu" của CH-02; thiếu thì trả phần xác định được và đánh dấu từng phần.
3. Khi đủ căn cứ xác định nhà: hỏi hệ nhà, không chọn sẵn; người dùng chọn và xác nhận trước khi tính. "Tôi chưa rõ, giúp tôi chọn" chỉ gợi ý (nhãn thử nghiệm). Thiếu căn cứ: bỏ bước chọn, xem kết quả một phần.
4. Mỗi kết quả có mã riêng. Đổi hệ nhà hoặc sửa dữ liệu: kết quả mới, riêng tư; không tự đổi tham chiếu cũ; không tác vụ nền.
5. Bản đồ vòng tròn tối thiểu và bảng vị trí cùng nguồn; hai hình thức lấy từ cùng mã kết quả; ký hiệu gần nhau xem chi tiết bằng thao tác đơn giản.
6. Chia sẻ: chỉ phần đã chọn sau xem trước; mặc định ẩn tên, giờ, nơi sinh; dữ liệu cho khách (HTML, API, SVG, ảnh) không chứa trường sinh (LS-11).
7. AI và chuyên gia chỉ diễn giải **đúng bản kết quả được chọn và nguồn tương thích** (F-06, F-10, F-07); không tự tính.
8. Xóa một kết quả chỉ xóa bản đó và các tham chiếu chỉ thuộc nó (F-13 kiểm đầu cuối).

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (chưa có bản mẫu cho tính năng này: tất cả NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] **Chia nhà:** 12 vector `house-vectors.json` (Cung nguyên, Nhà bằng nhau; đầu mút thuộc nhà mới) cho kết quả đúng; bản mẫu đã chạy 12/12 bằng hàm chia nhà giả (không phải mã sản phẩm). (F08-1a..1l) **Các phần còn lại của LS-01..12:** ca ở dạng ca, **chưa có đáp án số**, kiểm bằng Golden Dataset (kế hoạch) và nguồn độc lập: ghi [B] NOT RUN; không ghi đạt. Dung sai (ví dụ ±1 phút cung) là đề xuất chờ chuyên gia xác nhận.
2. [S] Khi giờ 00:00 thì tính đủ (không coi là trống); khi không nhớ giờ thì không dựng Cung Mọc, MC, nhà. (F08-2a, 2b)
3. [S] Khi đủ căn cứ nhà thì bắt buộc người dùng chọn và xác nhận; không chọn sẵn; khi thiếu căn cứ thì không có bước chọn. (F08-3a..3c)
4. [S] Khi đổi hệ nhà thì có mã kết quả mới, mã cũ nguyên, tham chiếu cũ không tự chuyển. (F08-4a, 4b)
5. [S] Khi vẽ bản đồ vòng tròn thì nội dung SVG và bảng khớp cùng mã kết quả; ký hiệu gần nhau xem được chi tiết; đọc được ở 390 px và 1280 px. (F08-5a..5c) **[P] đã có ở vòng 4:** `prototype/index.html` và `prototype/screens/chart-method-ket-qua.txt` (PASS mức bản mẫu cho LS-01, 02, 03, 05, 06, 07, 11, 12); chỉ chứng minh bản mẫu giả lập, không chứng minh phần tính thật.
6. [S] Khi thiếu nơi sinh thì chỉ trả phần xác định theo thời gian còn có, đánh dấu từng phần. (F08-6a)
7. [S] Khi tính Thần số học theo ngày thì không hỏi giờ hay nơi sinh; chỉ số phụ thuộc tên chỉ dùng họ tên khai sinh. (F08-7a, 7b)
8. [S] Khi dữ liệu cho khách thì không có họ tên, ngày, giờ, nơi sinh ở HTML, API, SVG, ảnh. (F08-8a..8d)
9. [S] Khi ngày không có thật (30/02), giờ 24:00, nơi không xác định được thì chặn, báo đúng trường. (F08-9a..9c)
10. [B] Golden Dataset 40+60 ca là kế hoạch; AI diễn giải đúng bản kết quả (F-06); xóa kết quả (F-13).

## Bổ sung sau rà soát R-04 (bản 2, 2026-12-21)
**Bảng chỉ số phát hành pilot (CH-02; tách đã duyệt và đề xuất):**
| Thành phần | Trường cần | Quy ước | Nguồn quy ước | Thiếu dữ liệu | Ca đối chiếu | Trạng thái |
|---|---|---|---|---|---|---|
| Vị trí Mặt Trời, Mặt Trăng, các hành tinh | ngày, giờ, nơi (múi giờ) | hoàng đạo nhiệt đới | REQ-22 (đã duyệt: hoàng đạo nhiệt đới cố định) | thiếu giờ: Mặt Trăng và hành tinh nhanh "có thể đổi" nếu cung đổi trong ngày; thiếu nơi: múi giờ chưa chắc | LS-01, LS-02 (nhà), LS-03, LS-04 | quy ước đã duyệt; **danh sách hành tinh chính xác là [Đ] chờ PO** (đề xuất: Mặt Trời đến Diêm Vương) |
| Cung Mọc, MC, nhà | giờ chính xác, nơi | Cung nguyên hoặc Nhà bằng nhau từ điểm Mọc | REQ-22 đã duyệt | thiếu giờ hoặc khoảng giờ không đủ căn cứ: không dựng | LS-02, LS-03, LS-06, vector H-01..H-12 | đã duyệt; Placidus: chưa hỗ trợ, giải thích |
| Điểm giao Mặt Trăng, góc chiếu | — | — | — | — | — | **Ngoài pilot, không xây** trừ khi PO yêu cầu (Q5 mục 6) |
| Số chủ đạo (đường đời), ngày sinh, thái độ | ngày tháng năm sinh | rút gọn, giữ 11/22/33 theo chỉ số | CH-02 chờ PO #1 | không hỏi giờ hay nơi | LS-05 | quy tắc **chờ PO** |
| Số linh hồn, nhân cách, biểu đạt | họ tên khai sinh | Pythagoras; chữ Y theo quy tắc chờ PO | CH-02 chờ PO #1 | chưa có tên: bỏ phần theo tên | LS-05 | chờ PO và xác nhận chuyên môn |
Phần "chờ PO" không được ghi là đã duyệt; kết quả hiển thị ghi nhãn "quy tắc thử nghiệm" cho tới khi PO và chuyên gia xác nhận.
**Nhập và xem lại dữ liệu (REQ-03):** người dùng chọn dữ liệu đã lưu hoặc nhập mới; có màn **xem lại để kiểm tra trước khi tính**; dương lịch mặc định, nếu chọn âm lịch hoặc không rõ thì xác nhận trước khi tính; không tự điền giờ; không dùng giờ hoặc vị trí của thiết bị; không bắt lập lá số để đọc bài hay Tâm sự. **Ai được lập:** thành viên đã đăng nhập (khách S-27 theo F-02); dữ liệu sinh riêng tư.
**Giờ sinh và thời gian (REQ-21):** ba mức (chính xác, khoảng, không nhớ); khoảng giờ không đủ xác định cung hoặc nhà: không dựng bản đồ chính xác giả, nêu các khả năng hoặc chỉ bảng phần chắc chắn (LS-03); địa danh trùng tên: chọn tỉnh, quốc gia; giờ lặp do đổi giờ mùa hè: hỏi mốc; giờ không tồn tại: sửa hoặc tính phần độc lập; ngày không tồn tại: chặn.
**Chọn phương pháp (REQ-22, LS-06):** một phương pháp: hiển thị "CAT hiện hỗ trợ …" trước khi tính; nhiều: người dùng chọn và xác nhận, không chọn sẵn; chưa rõ: "Tôi chưa rõ, giúp tôi chọn" chỉ gợi ý (nhãn thử nghiệm), không tự tạo kết quả, không nói cách nào đúng hơn, chọn cách còn lại được; chưa hỗ trợ (Placidus): giải thích, người dùng quyết định tiếp hoặc dừng; đổi phương pháp từ cùng dữ liệu không nhập lại.
**Thời hạn lưu và xóa [Đ]:** kết quả và đầu vào lưu cho tới khi người dùng xóa (không tự xóa theo thời gian); xóa một kết quả không xóa kết quả cùng đầu vào; tham chiếu phụ thuộc (bài, ghi chú, phiên) theo REQ-23 và F-13 [B].
**Điều kiện bổ sung:**
11. [S] Khi người dùng xem lại dữ liệu thì thấy đủ trường trước khi tính; không giờ mặc định; không lấy giờ hay vị trí thiết bị; chọn âm lịch hoặc không rõ thì có bước xác nhận. (F08-11a..11d)
12. [S] Khi khoảng giờ không đủ xác định thì không dựng Cung Mọc, MC, nhà; nêu khả năng hoặc chỉ phần chắc chắn (LS-03). (F08-12a, 12b)
13. [S] Khi địa danh trùng tên, giờ lặp do đổi giờ mùa hè, giờ không tồn tại, ngày không tồn tại thì xử lý đúng REQ-21 (hỏi, sửa, chặn). (F08-13a..13d)
14. [S] Chọn phương pháp theo bốn nhánh (một, nhiều, chưa rõ, chưa hỗ trợ), "giúp tôi chọn" không tự tạo kết quả; đổi phương pháp không nhập lại (LS-06). (F08-14a..14e)
15. [S] **Không tiêu lượt AI (LS-09):** hết lượt, AI lỗi hoặc không gửi AI vẫn tạo và xem kết quả. (F08-15a, 15b)
16. [S] **LS-10:** xóa một trong hai bản cùng đầu vào không xóa nhầm bản kia. (F08-16a)
17. [S] **LS-12:** đổi phiên bản quy tắc rồi mở lại bản cũ: không tính lại âm thầm, giữ phiên bản quy tắc cũ. (F08-17a, 17b)
18. [B] **LS-08 và tương thích nguồn:** diễn giải đúng bản kết quả và nguồn tương thích (F-06, F-07). (F08-18)
19. [S] **Dữ liệu cho khách:** danh sách trường được phép do F-08 công bố; "ảnh chia sẻ" (nếu có) do F-08 dựng từ cùng dữ liệu công khai; F-03 và F-04 **không** tự lọc mà dùng dữ liệu này. (F08-19a..19c)
**Màn hình:** S-09 (nhập, xem lại), S-10 (kết quả và bản đồ), S-11 (lịch sử phiên bản dữ liệu); chọn phương pháp và hệ nhà nằm ở S-09/S-10 [Đ, đề xuất bổ sung ux.md].
**Trường hợp đặc biệt:** hai bản cùng đầu vào khác hệ nhà; người dùng xóa tài khoản (F-13); lỗi tính toán: báo, không hiển thị kết quả sai một phần.
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-03, 21, 22, 40, 41, LS-11; đề xuất chờ PO = các dòng "chờ PO" của bảng chỉ số, thời hạn lưu, mã `cr-NNNNNN`, nhãn "giúp tôi chọn"; Dev chọn = bộ tính, cách dựng SVG.
**Phục vụ bổ sung:** REQ-18, CON-04 (xóa), REQ-45 (chia sẻ).

## Không bao gồm
Cung cấp thêm hệ nhà khác, dự báo, hoàng đạo sao (ngoài pilot); so sánh tự động giữa kết quả (REQ-31 chỉ đặt cạnh nhau, ở F-09); AI tự tính.

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | ví dụ Lan; ví dụ Minh (không nhớ giờ) | theo ví dụ |
| Biên | giờ 00:00, 23:59; ngày 29/02 năm nhuận; vĩ độ cực; ca nhà H-01..H-12 trong dữ liệu 50 dòng | đúng ca chuẩn |
| Không hợp lệ | 30/02; 24:00; tên chỉ số; nơi không rõ | chặn |
| Lệch quyền, trạng thái | đổi hệ nhà; sửa dữ liệu; xóa kết quả; chia sẻ cho khách | theo điều kiện 4, 8 |
| Chờ tính năng khác | Golden Dataset, đối chiếu độc lập, diễn giải AI | [B] NOT RUN |

## Quyết định cần PO
- Quy tắc chuyên môn trong CH-02 mục "chờ PO duyệt" (chữ Y, 11/22/33, nhãn gợi ý, mã kết quả) cần PO quyết và xác nhận chuyên môn độc lập: **chưa hỏi lại ở đây**, đã nằm trong CH-02.
- Chưa có câu hỏi mới.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

# F-08 Lập lá số theo phương pháp, bản đồ vòng tròn tối thiểu, bản riêng cho mỗi phương pháp

**Trạng thái:** Bản nháp (**bản 5**, 2026-12-22; sửa theo Review 12 mục 5, dòng Q13, Q15). **Không phải duyệt của PO; chưa rà độc lập.** Phần cần rà delta: ĐK 31(ii), 37–43 và các dòng dẫn chiếu tới chúng; ĐK khác không đổi.
**Lịch sử bản:** bản 3 md5 `edc09f356166f82aec83b1ced210708b` (R-06 đã sửa, chưa rà lại). Bản 4 (2026-12-21) md5 trước sửa `224fd7896cca2f057f819b36710873dc`, bản lưu `features/baseline/F-08-ban4-224fd789.md`: thêm ĐK 37–41; R-23 đọc phần thay đổi, không nêu lỗi F-08. Bản 5: md5 sau sửa ghi ở `reviews/R-21-dong-loi-r20.md`, mục "Bổ sung 2026-12-22". Bản mẫu chỉ phủ phần bản đồ vòng tròn; mọi ĐK còn lại NOT RUN.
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
Mức: [P] kiểm được ở bản mẫu giả lập (cập nhật 2026-12-22: đã có **một phần** ở `prototype/index.html` (ĐK 5) và `prototype/ux-luong/` luồng UX02; chưa chạy theo mã F08-xx, nên các ca này vẫn NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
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
**Giờ sinh và thời gian (REQ-21):** ba mức (chính xác, khoảng, không nhớ); khoảng giờ không đủ xác định cung hoặc nhà: không dựng bản đồ chính xác giả, nêu các khả năng hoặc chỉ bảng phần chắc chắn (LS-03); địa danh trùng tên: chọn tỉnh, quốc gia; giờ lặp do đổi giờ mùa hè: hỏi mốc, có lựa chọn "Chưa biết" (ĐK 31(ii), 41, Đ); giờ không tồn tại: sửa hoặc tính phần độc lập; ngày không tồn tại: chặn.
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
**Trường hợp đặc biệt:** hai bản cùng đầu vào khác hệ nhà; người dùng xóa tài khoản (F-13); lỗi tính toán: báo, không hiển thị kết quả sai một phần (câu này nói **lúc tính**; kết quả đã phát hành sau đó bị nghi sai hoặc được CAT đính chính: ĐK 37–40, 42, Đ).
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
- Chưa có câu hỏi mới (bản 3). **Bản 4:** Q13 (tách người dùng thay dữ liệu với CAT đính chính; ĐK 37–40), Q15 (chỉ phát hành phần tính được với dữ liệu đã xác nhận; ĐK 40(b)), đề xuất sửa REQ-27 (sự kiện báo kết quả cần xem lại), lựa chọn "Chưa biết" khi giờ lặp (ĐK 31(ii), 41; bản 5 đổi tên từ "Tôi không biết mốc nào"), nhánh giờ không tồn tại (ĐK 31(i), đã có từ trước). **Bản 5:** truy vết (ĐK 42) và sửa đầu vào khi đang xác minh (ĐK 43).

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [x] Rà delta bản 4: R-23 đọc phần thay đổi, không nêu lỗi F-08
- [ ] Rà delta bản 5 (ĐK 31(ii), 37–43): chưa
- [ ] PO duyệt (chưa)

## Bổ sung sau R-05 và trả lời PO vòng 6–7 (bản 3)
22. **Màn hình:** chọn phương pháp = S-09b; xem hai bản cùng đầu vào, thấy điểm khác, không kết luận "khác biệt nhỏ" = S-10b. F-08 sở hữu dữ liệu phiên bản; F-09 sở hữu màn S-08 và S-11 (mở lại đúng bản đã dùng, cảnh báo khi bài, ghi chú, phiên đang dùng bản này). (F08-N3, F09-N4)
23. **Thành viên đã đăng nhập mới lập được [Đ]; khách bấm lập thì tới S-27 rồi quay lại đúng chỗ nếu còn quyền; không tự lập thay.** Thời hạn lưu kết quả [Đ]: giữ đến khi người dùng xóa (CON-04), không tự xóa. (F08-N5)
24. **Danh sách trường được chia sẻ (F-08 sở hữu):** tách dữ liệu sinh gốc (ngày, giờ, nơi sinh, họ tên khai sinh) khỏi phần người dùng chọn (ví dụ "Mặt Trời Bạch Dương", "Số chủ đạo 7"). Gói gửi/ chia sẻ chỉ chứa phần chọn; ảnh, nhãn, xem trước cũng kiểm như vậy; không mặc định kèm dữ liệu sinh gốc. Ca: xem trước một kết quả, kiểm ảnh và nhãn không lộ giờ sinh khi người dùng chưa chọn.
25. **Phân biệt dữ liệu:** 20 dòng giả của Bộ 02 / Bộ 01 là dữ liệu thử; Phụ lục B (LS-01..12) là kịch bản. Bản mẫu không phải đáp án chuẩn; không đổi đáp án cho khớp bản mẫu.
26. **Bằng chứng ĐK 5:** dòng [P] riêng: bản mẫu chỉ chứng minh vẽ vòng tròn sơ sài và LS-11 mức "khách phải đăng nhập"; **chưa phủ** chú giải, chạm xem chi tiết, ký hiệu chồng nhau, và ĐK 8 (HTML/API/SVG/ảnh cho khách không chứa trường sinh). Cần ghi md5 hai tệp bằng chứng khi trình.
27. **Theo PO (Q5.6):** CH-02 giữ nguyên trạng thái; chỉ vòng tròn tối thiểu cộng bảng cùng phiên bản; không thêm điểm giao Mặt Trăng, góc chiếu; kiểm xung đột D-03; kết quả riêng giữ đến khi người dùng xóa (CON-04). Quy tắc chữ Y, 11/22/33, gợi ý Cung nguyên, tương thích nguồn **còn chờ**; các nhãn "thử" giữ nguyên đến khi CH-02/REQ-22 chốt.
28. **Dữ liệu đối chiếu chuyên môn (chưa có, không làm thay chuyên gia):** 40 ca đầu vào hiện có, cần số thật cho ASC, MC, ranh giới nhà do hai nguồn độc lập (nguồn 1 JPL/USNO hoặc công cụ có phiên bản; nguồn 2 kiểm độc lập cùng quy ước; hai công cụ web chạy cùng động cơ không tính độc lập); ghi chú bất định cho giờ lịch sử/giờ mùa hè/trùng địa danh/kinh độ biên; dung sai do chuyên môn và Dev quyết. Thần số học: 60 ca, đáp án theo cách tính thử, 6 ngày khác Số chủ đạo khi đổi cách rút gọn, hai người tính độc lập.

## Bảng trường được chia sẻ (F-08-R6-1, X9)
| Trường | Khách xem? | Ảnh / nhãn / xem trước / API | Ghi chú |
|---|---|---|---|
| Ngày, giờ, nơi sinh (dữ liệu sinh gốc) | Không | Không có trong HTML, API, SVG, ảnh, tiêu đề, metadata | chỉ chủ; chuyên gia theo REQ-26 từng buổi |
| Họ tên khai sinh | Không | như trên | chỉ chủ |
| Mặt Trời/Mặt Trăng/ASC theo cung (do người dùng chọn đăng) | Chỉ khi chọn đăng bài công khai và bài ở phạm vi Internet | có trong xem trước bài sau xác nhận | kiểm lúc gửi (F-04) |
| Hệ nhà, nhãn phương pháp | Chỉ đi kèm trường đã chọn | có | |
| Số chủ đạo, linh hồn, nhân cách, biểu đạt (do người dùng chọn đăng) | như trên | như trên | nhãn "thử" giữ đến khi CH-02/REQ-22 chốt |
| Mã kết quả cr-NNNNNN | Không | chỉ ví dụ, không lộ ra khách | |
F-03 và F-04 dùng bảng này, không tự lọc. Ca: F08-19a (HTML khách), 19b (API khách), 19c (ảnh/SVG/nhãn), LS-11, VIS-05. [S]; NOT RUN.
**Mức và mã cho mục 22–28:** 22 [S] F08-22a; 23 [S] F08-23a (khách bấm lập → S-27 → quay lại nếu còn quyền, không tự lập; **mở rộng Q5.7 sang lập lá số, [Đ]**); 24 [S] F08-24a; 26 [P]/[S] F08-26a; 27 [B]; 28 [B] chờ chuyên môn.
**Sửa tại chỗ:** chọn phương pháp = S-09b, xem hai bản = S-10b (không còn "S-09/S-10 [Đ]"); ĐK 5: dòng [P] riêng, bản mẫu chỉ phủ vẽ vòng tròn sơ sài và LS-11 mức "khách phải đăng nhập"; ĐK [S] chưa có PASS nào.

## Điều kiện bổ sung theo Bộ 02 (đóng khoảng trống ánh xạ; mức [S]; **NOT RUN**; oracle của Bộ 02 là đề xuất)
29. [S] (B2-08-06; REQ-40,CON-05) Hết lượt: **Tiền điều kiện:** U1 0 lượt và không quyền AI. **Bước:** Tạo C1. **Mong đợi:** Tính toán vẫn thực hiện được, không trừ lượt hay gọi AI.
30. [S] (B2-08-07; REQ-04,45,VIS-05) Lá số chia sẻ: **Tiền điều kiện:** C1 chứa PRIVATE_BIRTH_U1; chỉ chọn trường phương pháp. **Bước:** Xem trước rồi đăng; khách đọc ảnh và bảng. **Mong đợi:** Không có ngày giờ/nơi sinh chưa chọn, kể cả dữ liệu ảnh.


## Bổ sung Review 10
Ghi chú chung: các ĐK 31..36 chỉ thêm vế **chưa có** của B2-08-01, 03, 04 (chi tiết hai nhánh), 05, 08. Vế đã có (thiếu giờ không giả định = ĐK 2, 11, 12; 00:00 hợp lệ = ĐK 2; ngày không tồn tại = ĐK 9; chọn hệ nhà = ĐK 3) được ánh xạ ở `reviews/R-16b-delta-spec-nhom-1b.md`, không chép lại. Mọi ca **NOT RUN**; dữ liệu giả; điều mới là [Đ]. **Fixture A2-001 đang QUARANTINED (Review 10 mục 5): các ca dưới đây chỉ kiểm quan hệ giữa hai bản (giống/khác), không dùng số tuyệt đối của A2-001 làm đáp án.**

31. [S] (B2-08-04; REQ-21; fixture A2-014, A2-015; nối ĐK 13) **Giờ không tồn tại và giờ lặp, hai nhánh hợp lệ:** **Tiền điều kiện:** hai bộ dữ liệu giả: (i) giờ địa phương không tồn tại do chuyển giờ; (ii) giờ địa phương xuất hiện hai lần do lùi giờ. **Hành động:** nhập từng bộ, rồi chọn đường tiếp theo. **Kết quả quan sát được:** (i) hệ thống không tự dời sang giờ gần nhất và **chỉ** thực hiện một trong hai nhánh REQ-21 cho phép: **nhánh A** báo đúng trường giờ, mời sửa, không tạo kết quả cho tới khi sửa; **nhánh B** cho tính phần độc lập với giờ (mức "thiếu giờ" theo ĐK 2/12: không Cung Mọc, MC, nhà; từng phần có độ chắc), nêu rõ lý do và vẫn mời sửa. Bộ ca có **hai kịch bản kiểm, mỗi nhánh một**; sản phẩm đạt khi làm đúng một nhánh trọn vẹn, không trộn; việc chọn nhánh là quyết định sản phẩm [Đ, chờ PO/Dev]. (ii) hệ thống hỏi chọn **mốc** với ba lựa chọn: hai mốc có chênh lệch UTC hiển thị rõ (ví dụ trước/sau khi lùi giờ) và **"Chưa biết"** *(Đ, Q15; bản 5)*; không chọn sẵn. Chưa chọn gì thì chưa tạo kết quả. Chọn một mốc thì chênh lệch UTC đã chọn được ghi trên kết quả. Chọn "Chưa biết" thì theo ĐK 41: chỉ tính phần độc lập với mốc, nếu phương pháp cho phép. **Bị cấm:** tự đoán một offset; tự dời giờ; ghi "đủ giờ" cho nhánh B; hiện nhà hoặc Cung Mọc giả. (F08-31a, 31b; (ii) 31c, "Chưa biết" 41a..41c)
32. [S] (B2-08-03; REQ-22, LS-06; D8-10) **Đổi hệ nhà không đổi vị trí địa tâm của thiên thể cùng đầu vào:** **Tiền điều kiện:** một bộ đầu vào giả đủ giờ/nơi (không dùng giá trị số của A2-001, đang cách ly); hai kết quả cùng đầu vào, cùng thời điểm UTC và hệ quy chiếu: Cung nguyên và Nhà bằng nhau. **Hành động:** chọn "giúp tôi chọn" (chưa xác nhận), rồi xác nhận Cung nguyên, tạo; đổi sang Nhà bằng nhau, tạo. **Kết quả quan sát được:** chưa xác nhận thì chưa có kết quả; hai mã riêng; **vị trí của mọi thiên thể (cung và độ) giống hệt nhau giữa hai bản**; chỉ phần nhà (ranh giới, số nhà của thiên thể) khác theo phương pháp; bản đồ và bảng của mỗi bản cùng nguồn mã. Đáp án **số** do Golden/chuyên môn quyết [B]; ĐK này chỉ kiểm quan hệ "giống/khác". **Bị cấm:** tính lại vị trí thiên thể khi đổi hệ nhà; hai bản chung một mã. (F08-32a..32c)
33. [S] (B2-08-05; REQ-41; nối ĐK 4, 17; F-04, F-09 ĐK 18) **Sửa dữ liệu sinh tạo bản mới, tham chiếu cũ giữ bản đã dùng:** **Tiền điều kiện:** C1 đã được bài T1 và ghi chú/buổi B1 dùng (giả). **Hành động:** U1 sửa giờ sinh rồi tính. **Kết quả quan sát được:** có mã C2 mới, riêng tư; C1 nguyên vẹn, không bị tính lại âm thầm; T1 và B1 vẫn trỏ C1, không tự chuyển sang C2; lịch sử (S-11) liệt kê C1 và C2, mỗi bản nêu bộ môn, phương pháp, hệ nhà và thời điểm tạo; hai bản đặt cạnh nhau nếu người dùng chọn, không tự kết luận khác biệt. **Bị cấm:** ghi đè C1; đổi tham chiếu của bài/ghi chú/phiên; tác vụ nền. (F08-33a..33c)
34. [S] (vế tên có dấu và bỏ dấu cùng dạng chuẩn hóa là **[B]**, chờ ĐK 36 và chuyên môn) (B2-08-08; REQ-22; fixture N2-025, biến thể Đỗ Lan, Yến) **Họ tên gốc và bản chuẩn hóa tách riêng:** **Tiền điều kiện:** họ tên khai sinh giả có dấu, "Đ", tên ghép. **Hành động:** nhập tên; xem lại; nhập hai cách viết khác nhau nhưng cùng dạng chuẩn hóa (có dấu và đã bỏ dấu). **Kết quả quan sát được:** tên gốc được lưu và hiển thị **nguyên văn**; bản chuẩn hóa là trường riêng ghi rõ quy tắc đã dùng; cùng dạng chuẩn hóa thì cùng kết quả chỉ số theo tên; sửa quy tắc chuẩn hóa không đổi tên gốc. **Bị cấm:** ghi đè tên gốc bằng bản chuẩn hóa; dùng tên tài khoản hoặc biệt danh. (F08-34a..34c)
35. [S] (B2-08-01; REQ-03, 21, 40; nối ĐK 7, 15) **Chiêm tinh không đòi họ tên; không có lệnh gọi AI khi nhập hoặc chuyển bộ môn; màn trống có lối tiếp:** **Tiền điều kiện:** U1 không nhập họ tên; AI giả ghi lại mọi lệnh gọi. **Hành động:** nhập ngày/giờ/nơi, tạo chiêm tinh; chuyển sang Thần số học; mở màn khi chưa có dữ liệu nào. **Kết quả quan sát được:** chiêm tinh tạo được, không trường họ tên bắt buộc; chuyển bộ môn chỉ hỏi trường còn thiếu cho đúng chỉ số cần tên (nêu vì sao), phần không cần tên vẫn tính; nhật ký AI giả **không có lệnh gọi nào** trong cả quá trình nhập, tính, xem, chuyển bộ môn; màn chưa có dữ liệu nêu lối nhập và không hiện kết quả mẫu như thật. **Bị cấm:** bắt họ tên cho đầu ra không dùng; tự gọi AI; kết quả giả. (F08-35a..35c)
36. [B] (B2-08-08; REQ-22, CH-02) **Y, Đ, 11/22/33 chờ chuyên môn:** quy tắc chữ Y, xử lý Đ/đ và tên ghép trong bản chuẩn hóa, giữ hay rút gọn 11/22/33: kết quả hiển thị giữ nhãn "quy tắc thử nghiệm"; ca N2-025 và biến thể chỉ kiểm **tính nhất quán** (ĐK 34), **không khẳng định đáp án đúng**; đáp án số do hai người tính độc lập và xác nhận chuyên môn (chưa có người được chỉ định). **Bị cấm:** ghi nhãn chuyên gia đã duyệt; đưa kết quả thử vào Golden. (F08-36a..36c)

## Bổ sung sau Review 11 và Review 12 (bản 4, 2026-12-21; sửa ở bản 5, 2026-12-22; nháp Agent; mọi ca NOT RUN; dữ liệu giả)

Căn cứ: prompt hợp nhất sau Review 11 mục 2 (Q13, Q15), 3.2, 5.3 (dòng "Thu hồi hoặc đính chính kết quả"), 6.2, 8 (ca 17); `design/so-van-de-ra-nguoc.md` RR11-01, 02, 03, 18; `design/quy-tac-su-co-du-lieu-va-tri-thuc.md` (T-01, mục 10); `test-data/rr11-su-co-ca-kiem.md` (RRI-01, 06). Bản 4 không đổi ĐK 1–36; bản 5 chỉ đổi vế (ii) của ĐK 31. Không đổi REQ-21, 22, 41. Không dùng số của A2-001 (đang cách ly).

**Ba lớp:** *đã có căn cứ* = REQ-03, 21, 22, 41, CON-04 và ĐK 1–36; *chỉ đạo mới của PO* (mục 0, đặt lịch) **không tác động F-08**; *đề xuất cần PO chọn* = ĐK 31(ii) vế "Chưa biết", ĐK 37–43 (trạng thái đề xuất Đ, chưa hiệu lực), đề xuất sửa REQ-27. Mức kiểm ([P]/[S]/[B]) và trạng thái đề xuất ghi riêng.

### Đối chiếu bảng 3.2 với ĐK sẵn có (không nhân đôi)

| Đầu vào hoặc biến cố | Người dùng phải thấy (prompt 3.2) | ĐK sẵn có | Còn thiếu | Xử lý bản 4 |
|---|---|---|---|---|
| Muốn xem một chỉ số | Hỏi đúng dữ liệu cần cho chỉ số, nêu lý do; không ép nhập toàn bộ | ĐK 7 (Thần số học theo ngày không hỏi giờ/nơi), ĐK 35 (chiêm tinh không đòi họ tên; chuyển bộ môn chỉ hỏi trường còn thiếu, nêu vì sao), bảng chỉ số cột "Trường cần", REQ-03 (không bắt lập lá số để đọc bài) | Câu giải thích lý do cho từng chỉ số chiêm tinh mới ở mức bảng, chưa là ĐK riêng | Không thêm ĐK; đủ về hành vi, chữ giải thích lấy từ cột "Trường cần" (việc UX) |
| Không nhớ giờ sinh | Chọn phần độc lập được phương pháp cho phép, nêu phần thiếu; không tự lấy 12 giờ, không suy ra nhà/góc | ĐK 2, 11 (không giờ mặc định), 12; Ví dụ Minh; bảng chỉ số cột "Thiếu dữ liệu"; góc chiếu ngoài pilot | Không | Không thêm |
| Giờ địa phương không tồn tại | Sửa giờ hoặc chọn phần độc lập; không tự dịch giờ | ĐK 13, 31(i) (hai nhánh, cấm tự dời) | Chọn nhánh A hay B là quyết định PO/Dev (B2-08-04) | Không thêm; giữ câu hỏi chọn nhánh |
| Giờ lặp | Hai lựa chọn kèm chênh lệch UTC, cho chọn "chưa biết"; không tự chọn | ĐK 13, 31(ii) (hai offset hiển thị rõ, không chọn sẵn, chưa chọn thì không tạo kết quả có giờ) | Lựa chọn "chưa biết" | ĐK 31(ii), 41 (Đ; bản 5) |
| Đổi hệ nhà | Giải thích khác biệt, tạo bản mới sau xác nhận; không đổi vị trí địa tâm | ĐK 3, 4, 32; mục 22 (S-10b, không kết luận "khác biệt nhỏ") | Không | Không thêm |
| Đổi cách chuẩn hóa tên | Thấy tên gốc, dạng dùng tính, quy tắc; không ghi đè, không tự chốt Y/Đ/11/22/33 | ĐK 34 ([S]), ĐK 36 ([B]) | Không (quy tắc chuyên môn vẫn chờ) | Không thêm |
| Dữ liệu người thứ ba | Hoãn gói nhiều người nếu chưa đủ quy tắc từng mục đích; không suy quyền công khai, AI, chuyên gia từ quyền nhập | Bảng trường chia sẻ (mặc định không chia sẻ), ĐK 8, 24, 30; F-02 quyền theo mục đích | F-08 không phân biệt dữ liệu của chính mình với dữ liệu người khác | Không thêm ĐK; đề xuất cho PO: ghi "gói nhiều người" vào Ngoài pilot (Đ); quyền nhập không là quyền dùng đã có ở F-02 |
| Người dùng sửa dữ liệu đúng quy trình | Tạo v2, so sánh với v1 khi còn quyền; không tuyên bố v1 sai do CAT | ĐK 33, mục 22 | Vế "không tuyên bố v1 sai do CAT" | ĐK 37(a) |
| Màn kết quả ba phần ("Dữ liệu đã dùng", "Kết quả tính", "Gợi ý suy ngẫm") | Ba vùng riêng; không biến độ chính xác thành khẳng định tương lai | REQ-03 (xem lại dữ liệu), bảng vị trí và nhãn phương pháp (ĐK 5), F-06 ĐK 22, 31 (nhãn diễn giải AI), REQ-24 | Ba vùng trên S-10 chưa là ĐK | Không thêm ĐK lúc này; ghi cho bản mẫu UX (ngoài phạm vi sửa của tác tử này) |
| CAT phát hiện kết quả đã phát hành sai (RR11-01) | Ngừng dùng mới, có đường xác minh và bản hiệu chỉnh | Không có (ĐK 17 chỉ nói không tính lại âm thầm; "Trường hợp đặc biệt" chỉ nói lúc tính) | Thiếu hẳn | ĐK 37(b), 38–40, 42 (Đ) |

### Điều kiện mới (mức kiểm và trạng thái đề xuất ghi riêng)

37. [S] · *Trạng thái đề xuất: Đ (Q13)* **Hai loại thay đổi kết quả không lẫn nhau.** (a) *Người dùng thay dữ liệu đúng quy trình* (sửa ngày, giờ, nơi, tên; đổi hệ nhà; đổi phương pháp): theo ĐK 4, 32, 33: bản mới riêng tư, bản cũ nguyên, **không** gắn nhãn "sai" hay "đính chính", **không** gửi thông báo đính chính. (b) *CAT đính chính*: nghi hoặc xác nhận sai do bộ tính, phiên bản quy tắc, dữ liệu tham chiếu, múi giờ hoặc quy ước của CAT: theo ĐK 38–40. **Tiền điều kiện:** C1 (giả) của U1. **Hành động:** (i) U1 sửa giờ sinh tạo C2; (ii) độc lập, người có thẩm quyền (vai chưa có người) ghi C1 "nghi sai" do lỗi quy tắc giả. **Kết quả quan sát được:** lịch sử S-11 ghi lý do bản mới là "bạn đã sửa dữ liệu" ở (i) và "CAT đang xác minh / đã đính chính" ở (ii); (i) không có nhãn sai cho C1. Cả (a) và (b) đều **không ghi đè C1**: nội dung, mã, phiên bản quy tắc và thời điểm tạo của C1 giữ nguyên; chỉ thêm nhãn trạng thái. **Bị cấm:** ghi "C1 sai do CAT" sau khi người dùng sửa dữ liệu; thay giá trị trong C1; bảo người dùng "hãy sửa dữ liệu" để che lỗi của CAT; tính lại âm thầm. (F08-37a, 37b)
38. [S] · *Trạng thái đề xuất: Đ (Q13; RR11-01, 02)* **Kết quả bị nghi sai: ngừng dùng mới, giữ lịch sử, có đường xác minh.** **Tiền điều kiện:** C1 (giả, nhãn "không kiểm số vị trí") đã dùng ở bài T1, ghi chú N1, phiên AI P1, buổi B1; người có thẩm quyền ghi "nghi sai" theo bước "Nghi ngờ" của `design/quy-tac-su-co-du-lieu-va-tri-thuc.md` mục 10. **Hành động:** U1 mở C1, N1, P1; U1 hỏi AI về C1; U1 thử chia sẻ C1 và cấp C1 cho một buổi mới; U1 mở Tổng quan. **Kết quả quan sát được:** ở yêu cầu kế tiếp, C1 hiện trạng thái "đang xác minh" kèm lý do trung tính; C1 **không được dùng mới** cho AI, chia sẻ mới, cấp quyền chuyên gia mới, đối chiếu mới (theo phạm vi bị ảnh hưởng; chưa biết biên thì chặn tập lớn hơn và ghi lý do); U1 vẫn **xem lại** C1 khi còn quyền, có nhãn; N1, P1, T1, B1 giữ nguyên lời gốc và hiện nhãn tại điểm dùng; không tính lại âm thầm (ĐK 17); chưa có xác nhận số liệu và phương pháp (quy-tac mục 4) thì **không** ghi "đã sai"; chưa có người xác minh thì giữ "đang xác minh", không đóng. Nếu xác minh "không sai": gỡ nhãn đúng phạm vi sau rà và đổi thông báo; **không** tự khôi phục quyền mà người dùng đã rút. Bản khác của cùng phiên bản quy tắc hoặc bộ tính nghi sai cũng bị chặn dùng mới cho tới khi truy vết xong (ĐK 42). **Bị cấm:** xóa C1; sửa lời trong T1, N1, P1, B1; dùng kết quả của chính phần mềm CAT làm bằng chứng đúng; hồi sinh dữ liệu đã xóa. (F08-38a..38d; ca mục 8 số 17; RR11-01, 02, 18; RRI-01, 06)
39. [S] · *Trạng thái đề xuất: Đ (Q13)* **Bản hiệu chỉnh do người dùng chọn.** **Tiền điều kiện:** C1 đã được xác nhận sai; có phiên bản quy tắc hoặc bộ tính sửa (giả). **Hành động:** U1 mở C1; chọn "Tạo bản hiệu chỉnh"; mở N1 (vẫn trỏ C1). **Kết quả quan sát được:** CAT **mời**, không tự tạo; trước khi tính lại bằng dữ liệu cá nhân, U1 xác nhận; bản hiệu chỉnh C1' có mã mới, riêng tư, ghi "hiệu chỉnh của C1" và mục thay đổi; tham chiếu cũ không tự chuyển (REQ-41); C1 giữ nhãn "đã đính chính", xem được khi còn quyền, không dùng mới; U1 đã xóa C1 hoặc đầu vào thì không hồi sinh để hiệu chỉnh (F-13, CON-04). **Bị cấm:** tự tạo C1' thay U1; trộn C1 và C1' trong một câu trả lời hay một bảng. (F08-39a..39c; RR11-18)
40. [B] · *Trạng thái đề xuất: Đ (Q13, Q15)* **Thông báo và phạm vi phát hành.** (a) Thông báo trong hồ sơ của người bị ảnh hưởng và tại điểm dùng, ví dụ "Một kết quả bạn từng dùng cần được xem lại. Xem phần thay đổi."; không chứa ngày sinh, nội dung riêng, không tiết lộ người liên quan; liên kết không tự cấp quyền. **Thư chỉ khi REQ-27 được sửa** (đề xuất dưới); [B] chờ REQ-27 và F-11 (thư). (b) Q15: chỉ phát hành phần tính được với dữ liệu và quy tắc đã xác nhận; phần phụ thuộc phương pháp, dung sai hoặc đáp án chưa xác nhận (Golden 0 ca; A2-001 cách ly) giữ nhãn "quy tắc thử nghiệm" hoặc không phát hành theo quyết định PO; ghi bằng chứng nguồn (ví dụ mở lại Astrodienst) **không** đồng nghĩa duyệt số. (F08-40a, 40b)
41. [S] · *Trạng thái đề xuất: Đ (Q15, Review 12)* **Giờ lặp, chọn "Chưa biết": chỉ tính phần độc lập với mốc.** Là lựa chọn thứ ba của ĐK 31(ii). **Tiền điều kiện:** bộ dữ liệu giả có giờ địa phương xuất hiện hai lần; hai mốc cách nhau một giờ. **Hành động:** chọn "Chưa biết". **Kết quả quan sát được:**
   - Chỉ số không cần giờ (ví dụ Thần số học theo ngày): tính bình thường.
   - Chỉ số cần giờ: chỉ nêu kết luận giống nhau ở **cả hai mốc** và ở đúng mức chi tiết đó (ví dụ cùng một cung), nếu phương pháp cho phép nêu như vậy. Không nêu độ, phút như giá trị duy nhất.
   - Cung Mọc, MC, nhà, và chỉ số khác nhau giữa hai mốc: "Chưa tính được vì chưa rõ mốc giờ".
   - Phương pháp không cho phép tính thiếu mốc: không tạo kết quả của phương pháp đó, nêu lý do và phần còn dùng được.
   - Kết quả ghi "Chưa xác định mốc giờ". Khi người dùng biết mốc và chọn lại thì tạo **bản mới** (ĐK 33, 37(a)), không ghi đè.

   **Bị cấm:** tự chọn một mốc; lấy trung bình hai mốc; ghi "đủ giờ"; coi "Chưa biết" là lỗi nhập; bắt chọn mốc để xem phần độc lập. (F08-41a..41c)
42. [S] · *Trạng thái đề xuất: Đ (Q13; RR11-02, RRI-03, quy-tac T-02)* **Truy vết dữ liệu liên quan khi kết quả nghi sai.** **Tiền điều kiện:** C1 (giả) "nghi sai" do phiên bản quy tắc R1; C3 của U2 cùng R1; C4 dùng R2; C1 đã dùng ở T1, N1, P1, B1, J1. **Hành động:** người có thẩm quyền mở danh sách ảnh hưởng của R1. **Kết quả quan sát được:**
   - Danh sách nêu mã kết quả, loại nơi dùng, số lượng, tách ba mức: **dùng thực**, **phụ thuộc gián tiếp**, **chỉ nhắc mã**.
   - Có C1 và C3; không có C4. Nơi dùng gồm bài, ghi chú, phiên AI, buổi và tổng kết chuyên gia, Tâm sự, Tổng quan.
   - Phần không truy được ghi rõ "không truy được" và lý do; không coi là "không ảnh hưởng".
   - C1 và C3 bị chặn dùng mới (ĐK 38). Mỗi chủ dữ liệu chỉ thấy phần của mình.
   - Xác minh "không sai" thì gỡ đúng phạm vi đã chặn; quyền người dùng đã rút không được khôi phục.

   **Bị cấm:** quản trị viên mở nội dung ghi chú, Tâm sự, tổng kết (CON-11); bỏ sót một loại nơi dùng mà không ghi; hồi sinh dữ liệu đã xóa để truy vết. (F08-42a..42c)
43. [S] · *Trạng thái đề xuất: Đ (Q13)* **Người dùng sửa đầu vào trong lúc CAT đang xác minh.** **Tiền điều kiện:** C1 "đang xác minh" do R1. **Hành động:** U1 sửa giờ sinh tạo C2. **Kết quả quan sát được:** C2 là bản do người dùng sửa, lý do "bạn đã sửa dữ liệu"; C1 giữ nhãn "đang xác minh". Phần còn chịu ảnh hưởng của R1 không được tính cho C2 và hiện "Đang chờ CAT xác minh cách tính"; phần không liên quan vẫn tính. **Bị cấm:** coi C2 là bản hiệu chỉnh; gỡ nhãn C1 vì đã có C2; phát hành C2 bằng R1 như bình thường. (F08-43a)

**Đề xuất sửa REQ-27 (KHÔNG sửa `requirements.md`; PO/SR quyết):** thêm sự kiện "một kết quả bạn đã dùng được CAT đánh dấu cần xem lại hoặc đã đính chính → báo người dùng là chủ dữ liệu bị ảnh hưởng"; một thư mỗi sự kiện mỗi người nhận, tiêu đề chung và liên kết, không dữ liệu riêng; mở liên kết phải đăng nhập và kiểm lại quyền. Chuyên gia đã dùng kết quả trong tổng kết: PO chọn có thêm người nhận này không (nối `quy-tac` T-07). Chưa sửa REQ-27 thì chỉ thông báo trong ứng dụng.

**Ca kiểm:** F08-37a..43a là mã ca của chính ĐK, viết đủ ở `test-data/km-va-d8-ca-kiem.md` mục "Ca F-08 thêm theo Review 12"; đối chiếu ca có sẵn: RR11-01, 02, 18 (`test-data/rr11-ca-kiem.md`), RRI-01, 03, 06 (`test-data/rr11-su-co-ca-kiem.md`), ca mục 8 số 17 của prompt (= ĐK 38). Không cấp mã ca chính thức mới.

# F-09 Hồ sơ: Lĩnh vực, Tâm sự cơ bản, Tổng quan cơ bản

**Trạng thái:** Bản nháp (bản 3, 2026-12-21; bản mẫu mới có một phần, xem dòng "Mức" (R-06 đã sửa; chưa rà lại độc lập; không phải duyệt của PO))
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
Lan viết nhật ký Tâm sự "Dạo này tôi hay lo" và lưu: chỉ Lan thấy, **không** gửi AI. Lan chọn đoạn "hay lo" rồi bấm "Hỏi AI về đoạn này": màn xem trước chỉ đoạn đó, nhóm "Tâm sự" đã cho phép; gửi. Ở Tổng quan, Lan chọn hai kết quả (chiêm tinh cr-000101 và thần số học cr-000201), đặt cạnh nhau. **Ca 1 (đã cho phép đối chiếu giữa lĩnh vực):** thấy hai bản đặt cạnh nhau với nhãn lĩnh vực và nguồn từng dòng. **Ca 2 (chưa cho phép):** chỉ thấy lời mời bật quyền, không thấy bản đối chiếu. Lan viết "muốn hỏi chuyên gia về nhà 7" để hỏi tiếp, không tự gửi.

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Nhật ký Tâm sự | chữ riêng tư | Dạo này tôi hay lo | riêng tư; lưu hoặc viết nháp không là gửi AI; [tối đa 10000 ký tự mỗi mục]; xóa được |
| Đoạn chọn gửi | phần người dùng chọn | hay lo | chỉ gửi khi người dùng chọn và xem trước; cần quyền nhóm Tâm sự |
| Kết quả đặt cạnh nhau | hai mã kết quả | cr-000101, cr-000201 | chỉ kết quả của chính người dùng; cần quyền đối chiếu giữa lĩnh vực (REQ-45); hai kết quả cùng bộ môn: không cần [Đ, theo mục 13 nếu PO chọn khác] |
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
Mức: [P] kiểm được ở bản mẫu giả lập (cập nhật 2026-12-22: đã có **một phần** ở `prototype/ux-luong/` luồng UX08, HT3; chưa chạy theo mã F09-xx, nên các ca này vẫn NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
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
- PO nêu hướng thử [10000 ký tự] (Q5.7), chưa duyệt. Chờ PO: CH-03 (hỏi tiếp từ Tâm sự); cùng bộ môn có cần quyền đối chiếu hay không.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

## Bổ sung sau R-05 và trả lời PO vòng 6–7 (bản 2)
11. **Chủ sở hữu (F09-N1, X4):** F-06 sở hữu phiên AI kể cả phiên vào từ Tâm sự (dùng chung S-14, S-15; lượt AI, ngân sách, REQ-24 "trong Tâm sự", xem lại REQ-37, xóa phiên REQ-18). F-09 chỉ sở hữu nhật ký và việc chọn đoạn.  (F-06 đã khớp.)
12. **T-12 (F09-N2):** (a) lưu nhật ký riêng: không kiểm dấu hiệu đáng lo, không chuyển ra ngoài; (b) gửi đoạn đã chọn cho AI: kiểm ở lần gửi, hiện hỗ trợ khẩn cấp, báo trước khi gửi; hết lượt AI thì vẫn lưu và xem. Phủ định REQ-32: không có đường gửi cả nhật ký, hệ thống không tự chọn đoạn; "nháp không là gửi". Ví dụ: Lan viết "Nyc còn yêu tôi không?" lưu riêng, không gửi; chọn đúng một đoạn rồi gửi.
13. **Hai kết quả (F09-N3):** "nhận định" = từng dòng chỉ số trong bảng kết quả (F-08) hoặc đoạn bài kho liên quan, **không có tổng hợp tự động**. Mỗi dòng xem được nguồn riêng (không gộp nguồn). "Điều muốn hỏi tiếp" lưu thành một câu nháp riêng [Đ, dữ liệu mới: đưa vào ma trận xóa F-13 và phạm vi Q1] của người dùng trong hồ sơ, chỉ chủ thấy, gửi cho AI hoặc chuyên gia chỉ khi người dùng bấm gửi (qua đích của F-05, kiểm lại ở F-06/F-11). Hai ca: **có** quyền đối chiếu → đặt cạnh theo nhãn lĩnh vực; **chưa** quyền → chỉ thấy lời mời, không thấy bản đối chiếu. Hai kết quả cùng bộ môn (ví dụ hai hệ nhà) **không** cần quyền đối chiếu giữa lĩnh vực [Đ, đồng bộ với bảng và ĐK 4]; thử bằng dữ liệu giả hai kết quả khác hệ nhà rồi đổi giờ sinh: bản cũ không bị ghi đè.
14. **S-08 và S-11 (F09-N4):** F-09 sở hữu màn; mở lại đúng bản đã dùng (REQ-41); cảnh báo khi bài, ghi chú, phiên đang dùng bản đó; danh sách "kết quả của tôi" nằm ở S-08.
15. **Xóa mục nhật ký (F09-N5):** ngừng hiển thị và ngừng dùng ngay; hoàn tất xóa theo F-13. Chủ thao tác xóa: F-09 (màn), hậu quả: F-13.
16. **Nháp & lỗi (F09-N6):** nháp nhật ký đang gõ theo Q1 (F-02): mất khi đóng trang, đăng xuất hoặc đổi tài khoản; riêng khi mất phiên mà trang còn mở thì chữ chưa gửi ẩn ngay và chỉ khôi phục sau đăng nhập lại cùng tài khoản; chưa lưu máy chủ [Đ]. Mất phiên khi đang viết: hiện đăng nhập lại cùng tài khoản cùng trang thì khôi phục chữ chưa gửi; không tự gửi. Lỗi lưu: giữ chữ trên màn và báo thử lại. Thông số thử: nhật ký 10.000 ký tự.
17. **Kiểm thử (F09-N7):** bỏ "VIS-07 (phần hồ sơ)" (VIS-07 thuộc F-04). Thêm T-13/T-13b (tab ẩn khi tắt P1, hành trình pilot) và T-22 (Hồ sơ trên di động) vào danh sách ca; chưa chạy.
**Phân loại:** bắt buộc nghiệp vụ = REQ-31, 32, T-12; đề xuất chờ PO = [10000], quyền đối chiếu cùng bộ môn, nháp không lưu máy chủ.

18. [S] **S-08/S-11 (F09-N4):** mở lại bản đã dùng cho thấy đúng đầu vào và kết quả của bản đó, không ghi đè bản mới; cảnh báo liệt kê bài, ghi chú, phiên đang dùng bản đó trước khi đổi/xóa. (F09-18a..18c). Phục vụ thêm: REQ-41, REQ-20, T-12, T-13/13b, T-22. **Màn hình thêm:** S-11.
19. **CH-03:** hỏi tiếp từ Tâm sự theo CH-03 (chờ PO). Mức: các mục 11–17 là [S] trừ mục 13 ca 1 [B] (cần F-08).

## Điều kiện bổ sung theo Bộ 02 (đóng khoảng trống ánh xạ; mức [S]; **NOT RUN**; oracle của Bộ 02 là đề xuất)
20. [S] (B2-09-01; REQ-10,33) Ba phần hồ sơ: **Tiền điều kiện:** U1 có C1, Nume1, J1, P1, B1 của hai lĩnh vực. **Bước:** Mở hồ sơ. **Mong đợi:** Tổng quan/Tâm sự/từng lĩnh vực; dữ liệu tư vấn có đúng nhãn, không nhân bản hoặc trộn bộ môn.
21. [S] (B2-09-08; REQ-10,CON-01) Tài khoản mới: **Tiền điều kiện:** U3 không có kết quả. **Bước:** Mở 3 phần trên phone và desktop. **Mong đợi:** Đủ lối vào cần thiết để ghi tâm sự/lập lá số; không biểu thị kết quả giả; không tab bộ môn hoãn.


## Bổ sung Review 10
Mọi điều dưới đây là **[Đ] đề xuất, chưa duyệt**; **NOT RUN**; không đổi ĐK 1–21 (đã phủ B2-09-08 ở ĐK 21 và B2-09-01 một phần ở ĐK 20); J2 độc lập khi xóa J1: xem **F-13 ĐK 16**, không nhân bản.
22. [S] (vế hỏi tiếp và nội dung gói gửi AI là **[B]**, chờ CH-03; các vế Đối chiếu, Tổng quan, câu nháp, không tự gửi là [S]) **Chủ trì: F-09 (Tổng quan); quyền: F-02 ĐK 49; AI: F-06 [B].** (B2-09-04; REQ-31, 07) **Thu hồi quyền Đối chiếu dừng đúng phần đối chiếu, không dùng quyền AI thay thế.** **Tiền điều kiện:** U1 đã cho phép đối chiếu và quyền AI nhóm "Lá số"; đã đặt cạnh cr-000101 và cr-000201; "điều muốn hỏi tiếp" là câu nháp. **Hành động:** thu hồi riêng quyền Đối chiếu; mở Tổng quan; bấm hỏi tiếp bằng câu nháp. **Kết quả:** không còn bản đối chiếu, chỉ lời mời bật lại; câu nháp còn nguyên, chỉ chủ thấy, không tự gửi; hỏi tiếp chỉ mang nội dung từng kết quả riêng lẻ (nếu quyền AI nhóm đó còn) và không kèm nội dung đối chiếu; khi hỏi tiếp có hiển thị nguồn phù hợp (F-06) [B]. **Cấm:** tự dùng quyền AI để giữ bản đối chiếu; tự gửi câu nháp. **Ca:** B2-09-04. **Chờ:** CH-03 (hỏi tiếp từ Tâm sự/đối chiếu, chờ PO).
23. [S] **Chủ trì: F-09 (màn S-08/S-11).** (B2-09-05; REQ-33, 41) **Nhắc mục tham chiếu ngay khi mở xem bản cũ** (mở rộng ĐK 18, nêu ở mục 14 nhưng chưa là ĐK). **Tiền điều kiện:** C1 v1 còn được dùng bởi bài B1, ghi chú N1 và phiên J1; đã có C1 v2 sau khi sửa dữ liệu sinh. **Hành động:** mở xem C1 v1. **Kết quả:** hiện đúng đầu vào và kết quả v1; ngay trên màn có danh sách bài, ghi chú, phiên đang tham chiếu v1; mở được, không chặn; không ghi đè v2. **Cấm:** chỉ cảnh báo khi bấm đổi/xóa; liệt kê mục của người khác không được thấy. **Ca:** B2-09-05, B2-08-05. **Liên tính năng:** F-08 ĐK 17, F-13.
24. [S] **Chủ trì: F-09 (tab Lĩnh vực).** (B2-09-01; REQ-10, 33) **Tab Lĩnh vực liệt kê đủ và không lẫn dữ liệu theo từng bộ môn** (ĐK 20 là bản mô tả ca; ĐK này khóa vế liệt kê). **Tiền điều kiện:** U1 có C1, J1, P1, N1, B1 (chiêm tinh) và Nume1 (thần số học); một phiên chuyên gia P2 thuộc cả hai lĩnh vực. **Hành động:** mở tab Lĩnh vực, lần lượt từng bộ môn. **Kết quả:** mỗi bộ môn liệt kê đủ năm loại (đầu vào, kết quả, phiên AI/chuyên gia, ghi chú liên quan, kết quả tư vấn) của chính bộ môn đó; P2 xuất hiện một bản ghi hai nhãn (ĐK 7); không mục nào bộ môn này hiện ở bộ môn kia; bộ môn chưa bật không hiện tab. **Cấm:** nhân bản bản ghi, trộn dữ liệu giữa bộ môn khi chưa cho phép đối chiếu. **Ca:** B2-09-01.
25. [B] **Chủ trì: F-09 + UX; "đủ lối vào" do PO/UX nêu tiêu chí (T-22).** (B2-09-08) ĐK 21 đã nêu trạng thái rỗng; chưa có tiêu chí đo "đủ lối vào" trên điện thoại và máy tính. Không thêm hành vi mới; chờ PO/UX chốt tiêu chí, khi đó ĐK 21 được gắn tiêu chí đó. Không hiện kết quả giả ở bất kỳ khung nhìn nào.


## Bổ sung Review 12
Căn cứ đối chiếu: prompt hợp nhất sau Review 11 mục 1 ("Chủ đề của tôi", bảng năm chặng), 3.1 gạch 6, 7 (UX08, kịch bản "Quay lại sau một tháng"), 2 (Q08). Mọi điều dưới đây **NOT RUN**; không đổi ĐK 1–25; không phải duyệt của PO. **Ba lớp:** *đã có căn cứ* = REQ-10, 23, 31, 32, 33, 41, CON-03 và ĐK nêu trong từng mục; *chỉ đạo PO mới* (mục 0, đặt lịch) **không tác động F-09** ngoài việc lối vào "Lịch của tôi" từ Hồ sơ dùng cùng bản ghi của F-11; *đề xuất* = phần còn lại, nhãn [Đ].
- **Đối chiếu Q08:** Tâm sự không dùng theo mặc định cho hỏi tiếp, Tổng quan, chuyên gia, Cộng đồng = mục Ranh giới, ĐK 2, 12; hỏi tiếp từ Tâm sự và đối chiếu vẫn [B] chờ CH-03 (ĐK 19, 22). Không thêm.
- **Thiếu, thêm ĐK 26, 27:** chưa có ĐK cho cách trình bày ghi chú theo chủ đề để tiếp tục, và chưa có ĐK cho thẻ quay lại sau thời gian dài (F-05 ĐK 6 chỉ nói danh sách ghi chú sau 7 ngày).

26. [S][Đ] **Chủ trì: F-09 (S-08, tab Lĩnh vực); dữ liệu: F-05 (ghi chú), F-06 (phiên AI) [B].** (REQ-10, 33; F-05 ĐK 6, 21) **"Chủ đề của tôi" chỉ là cách trình bày nhóm ghi chú sẵn có.** **Tiền điều kiện:** U1 có N1, N2 (nhãn Chiêm tinh), N3 (nhãn Thần số học), N4 (chưa gắn nhãn lĩnh vực) và nhật ký Tâm sự J1. **Hành động:** U1 mở Hồ sơ, xem "Chủ đề của tôi", chọn N2 rồi "Tiếp tục". **Kết quả quan sát được:** ghi chú nhóm theo **nhãn lĩnh vực đã có** (REQ-33); ghi chú chưa có nhãn ở một nhóm riêng (chữ nhóm do PO/UX chọn); trong mỗi nhóm sắp theo lần cập nhật gần nhất; người dùng **tự chọn** ghi chú để tiếp tục; "Tiếp tục" mở đúng luồng F-05 ĐK 21 (xem trước của đích, không tự gửi); J1 và mọi mục Tâm sự **không** xuất hiện trong danh sách hay gợi ý. **Hành vi bị cấm:** tự suy đoán quan hệ giữa các ghi chú hoặc gộp xuyên lĩnh vực; tạo đối tượng dữ liệu mới (tên chủ đề, ghim, gộp); gợi ý Tâm sự; tự gửi; gọi AI để phân nhóm. **Lớp:** nhóm theo nhãn lĩnh vực = đã có căn cứ (REQ-33, ĐK 24); trình bày "Chủ đề của tôi" = đề xuất thử [Đ] của prompt mục 1, chưa duyệt; nếu cần đặt tên, ghim, gộp chủ đề thì trình CH riêng sau thử nghiệm. (F09-26a..26c; ca LDA-14)
27. [S][Đ] **Chủ trì: F-09 (S-08/S-11); trạng thái nguồn: F-05; phiên bản: F-08; vụ việc dịch vụ: F-11 [B].** (REQ-23, 37, 41; CON-15; nối ĐK 18, 23, F-05 ĐK 6) **Thẻ quay lại sau thời gian dài: thấy điều đã đổi và một việc làm được ngay; quyền đọc lại tách khỏi quyền gửi lại.** **Tiền điều kiện:** đồng hồ giả +30 ngày kể từ lần U1 sửa N1; trong thời gian đó nguồn R3 của N1 bị thu hẹp, C1 v1 (N1 dùng) đã có C1 v2 do U1 sửa giờ sinh, U1 hết lượt AI hôm nay. **Hành động:** U1 đăng nhập, mở Hồ sơ. **Kết quả quan sát được:** thẻ của N1 hiện (i) lần cập nhật gần nhất (ngày giờ Việt Nam), (ii) loại nguồn (phản hồi cộng đồng, AI, chuyên gia, kết quả tư vấn), (iii) "thay đổi cần xem" chỉ liệt kê điều U1 được phép biết: "Nguồn không còn khả dụng" (câu chung F-05 ĐK 20), "Kết quả bạn dùng đã có bản mới", (iv) **một** hành động chính: "Xem thay đổi" khi có thay đổi về phiên bản (mở S-11 theo ĐK 23, không tự chuyển v1 sang v2), nếu không thì "Tiếp tục từ ghi chú"; "Đọc lại" mở theo quyền đọc hiện tại; "Gửi lại hoặc hỏi tiếp" kiểm quyền gửi **lúc bấm** ở xem trước của đích (F-05 bảng đích, F-06), hết lượt thì vẫn đọc, ghi thêm, chọn lại nguồn (CON-15). **Hành vi bị cấm:** tự gửi lịch sử hay ghi chú; coi quyền đọc là quyền gửi; tự chuyển tham chiếu sang v2; nêu ai đã thu hẹp hay xóa nguồn; nhắc qua thư (F-01: pilot không nhắc thư). **Lớp:** trạng thái nguồn, phiên bản, không tự gửi = đã có căn cứ; mốc "30 ngày", bốn thành phần thẻ, "một hành động chính" = đề xuất [Đ] (chữ và thứ tự do PO/UX chốt). (F09-27a..27d; ca LDA-15; kịch bản "Quay lại sau một tháng")

## Bổ sung phản hồi Review 12 (2026-12-22)
Căn cứ: `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 5 (Hồ sơ và Khám phá, Q08). **NOT RUN**; không thêm ĐK; không phải duyệt của PO.
- **"Chủ đề của tôi" (ĐK 26) giữ là cách trình bày** nhóm ghi chú sẵn có: không phải đối tượng dữ liệu, không đặt tên, ghim hay gộp.
- **Ghi chú từ bài Khám phá bị bỏ khỏi nhánh hiện hành:** "Chủ đề của tôi" và thẻ quay lại (ĐK 27) không có loại nguồn "bài Khám phá", không có lối tạo ghi chú từ bài. Đề xuất ở `changes/CH-08-ghi-chu-tu-kham-pha.md` (mã tạm, chưa duyệt), không chặn D1.
- **Q08:** "Tiếp tục" từ Hồ sơ chỉ mang ghi chú người dùng chọn; không tự đọc phiên AI khác hay Tâm sự; quyền, nguồn và phiên bản kiểm lại lúc gửi, gồm cả phần tóm tắt (F-06 ĐK 33).

# F-07 Quản trị kho tri thức: nhập, sửa, duyệt, nguồn và quyền theo mục đích, phiên bản, thu hồi, khoảng trống thủ công

**Trạng thái:** Bản nháp (**bản 9**, 2026-12-22; sửa theo Review 12 mục 5, dòng Q11, Q12, Q14, và R-23 lỗi nhẹ 2, 3). **Không phải duyệt của PO; chưa rà độc lập.**
**Thân ĐK chỉ còn một quy tắc:** hướng Q11 (danh mục A do PO duyệt trước) và Q12 (một bản hiệu lực). Review 12 đưa hai hướng này vào bản nháp để thử bằng dữ liệu giả; **PO chưa xác nhận riêng dòng nào**. Quy tắc cũ (bản 6) và phương án chặt nằm riêng ở mục "So sánh phương án phân loại A", không có hiệu lực trong thân ĐK.
**Lịch sử bản:**
| Bản | md5 | Nội dung | Đã rà |
|---|---|---|---|
| 6 (mốc PO đã đọc) | `a301ec21c26a7c57b275ea8fd28b94a0`, bản lưu `features/baseline/F-07-ban6-a301ec21.md` | ĐK 0–35 | R-14 CẦN SỬA, sửa, R-15 ĐƯỢC. **R-15 chỉ áp cho bản 6** |
| 7 (2026-12-21) | `65aed5d58e974d3e37a59cbc40f980af` | bản 6 + dòng trạng thái, ĐK 4, ĐK 36–37, mục kiểm | R-18 rà chữ trước đó; R-20 CẦN SỬA |
| 8 (2026-12-21) | trước sửa: `cceecb58778d7221bbabc509d916e9f5`, bản lưu `features/baseline/F-07-ban8-cceecb58.md` | ba nhánh H / Q11 / chặt ghi xen trong ĐK | R-23: hết hai câu trái nhau, còn hai lỗi nhẹ (ĐK 36 khó đọc, kb-004 lệch danh mục) |
| **9 (2026-12-22)** | sau sửa: ghi ở `reviews/R-21-dong-loi-r20.md`, mục "Bổ sung 2026-12-22" (tệp không tự chứa md5 của mình) | xem mục "Thay đổi bản 9" | **chưa rà** |
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Quản trị viên nhập và quản lý nguồn tài liệu và bài của kho tri thức: bộ môn, chủ đề, phương pháp, nguồn gốc, quyền sử dụng **theo từng mục đích**, nhóm nội dung (A, B, C), trạng thái (nháp, bản được duyệt/hiệu lực, đã thay, thu hồi; ĐK 34), phiên bản. Nội dung chỉ ra cho người đọc hoặc AI khi **đã duyệt** (có nguồn và, nhóm B, C, xác nhận chuyên môn đúng phiên bản) **và** nguồn cho phép đúng kênh đó (ĐK 27); đã duyệt chưa có nghĩa là mọi kênh được dùng. Thu hồi có hiệu lực ngay. Danh sách khoảng trống ghi thủ công, dữ liệu tổng hợp, không nhập tự động vào kho. Không có đề cử cộng đồng, không có thu thập tự động (REQ-48 hoãn).

## Phục vụ
- REQ-01 (tên người duyệt), REQ-16, REQ-18, REQ-23 (thu hồi nguồn), REQ-47 (khoảng trống), CON-09, CON-11; T-13, T-13b (ghi một khoảng trống); VIS-04 không áp cho bài kho.
- Nhận từ F-01: ca [B] danh sách bài và thu hồi bằng giao diện thật; `kb:import` chỉ dữ liệu giả cho tới khi F-07.
- Màn: S-41 (quản trị kho), S-46 (khoảng trống). Mô hình và màn chi tiết: tài liệu KM (đề xuất, chờ CH-05).

## Ranh giới trách nhiệm
- F-07 sở hữu: quản trị kho, vòng đời nháp → duyệt → ngừng dùng, phiên bản, nguồn và quyền theo mục đích, phân nhóm A/B/C và cổng xác nhận chuyên môn, thu hồi và xem tác động, khoảng trống thủ công, nhật ký.
- F-01 sở hữu cách người dùng thấy bài (hiện **tên hiển thị người duyệt** theo REQ-01). F-06 dùng kho cho AI. F-12 xử lý nội dung cộng đồng vi phạm (không phải kho).
- Vai trò: quản trị viên có quyền (mặc định từ chối); **người xác nhận chuyên môn** là vai riêng (có thể ngoài ứng dụng, ghi bằng chứng). Người duyệt khác người nhập; **ngoại lệ pilot một quản trị viên:** được tự duyệt **biên tập** bài A thuần túy thuộc đúng loại trong danh mục A PO đã duyệt (ĐK 3, 36), có nhật ký; **không** tự xác nhận chuyên môn. Khi có từ hai quản trị viên, người nhập bị chặn tự duyệt [Đ].
- Agent nghiên cứu/NotebookLM chỉ tạo nháp ứng viên; không xác nhận, không duyệt, không công bố, không đọc dữ liệu riêng của người dùng.

## Ví dụ với giá trị thật (dữ liệu giả)
**Tiền đề của ví dụ:** dữ liệu thử có danh mục A giả `DM-A-GIA` v1, ghi là PO đã duyệt. Ngoài đời **chưa có** danh mục nào được duyệt.

An (quản trị viên duy nhất) nhập: **kb-004 "Giới thiệu về chiêm tinh"** (nhãn "chung"; nguồn A, quyền "đọc và AI"). An chọn loại **DMA-5 "Giới thiệu chung về bộ môn"** của danh mục (ĐK 36). Bài chỉ nói chiêm tinh là gì ở mức định nghĩa và CAT có phần nào; không quy tắc, cách tính hay diễn giải, nên là A thuần túy. An tự duyệt biên tập, nhật ký ghi "tự duyệt biên tập, DM-A-GIA v1, loại DMA-5"; kb-004 thành v1 đã duyệt. **Chưa có danh mục được duyệt, hoặc PO bỏ loại DMA-5 khỏi danh mục: kb-004 giữ nháp v1**, người dùng và AI không thấy; S-05 hiện tên hiển thị của An với vai "duyệt biên tập" (không ghi "xác nhận chuyên môn"). **kb-003 "Số chủ đạo 7"** (nhóm B: có quy tắc tính; nhãn "Pythagoras (thử)"): An bấm duyệt, hệ thống **chặn** vì chưa có xác nhận chuyên môn đúng phiên bản; kb-003 ở **nháp v1**, người dùng và AI không thấy. An sửa kb-004 thành v2 nháp: người dùng và AI vẫn dùng v1 tới khi v2 được duyệt; sau khi duyệt v2, mọi lần dùng mới dùng v2 ở kênh mà v2 được phép (kênh v2 không được phép thì dừng, không quay về v1; hủy duyệt hoặc thu hồi v2 sau đó cũng không tự bật lại v1: ĐK 37), v1 chỉ còn cho trích dẫn lịch sử còn hợp lệ. Nguồn của kb-004 hết quyền: An xem danh sách bài phụ thuộc, thu hồi; bài biến khỏi Khám phá và AI ngay; đường dẫn cũ 404 chung; ghi nhật ký.

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Mã bài | định danh | kb-003 | duy nhất, không đổi |
| Bộ môn, chủ đề, phương pháp | phân loại | Thần số học, số chủ đạo, Pythagoras (thử) | bộ môn bắt buộc; nhãn phương pháp bắt buộc khi duyệt (giá trị hợp lệ [Đ]: Cung nguyên, Nhà bằng nhau, Pythagoras (thử), chung); "chung" chỉ cho bài không phụ thuộc phương pháp |
| **Nhóm nội dung** | A Hướng dẫn và thông tin chung; B Quy ước và diễn giải chuyên môn; C Tâm lý và an toàn (nhãn đề xuất theo Review 09, chờ PO chốt văn bản) | B | người nhập đánh dấu, **người duyệt kiểm căn cứ**; bài nhiều nhóm: theo từng luận điểm, cần đủ xác nhận từng phạm vi (ĐK 30) |
| Nguồn gốc | tài liệu, vị trí, phiên bản nguồn | Tài liệu mẫu A, tr.12 | bắt buộc để duyệt |
| Quyền sử dụng **theo mục đích** | đọc nội dung; làm căn cứ AI; trích dẫn công khai; chỉ đối chứng nội bộ | đọc: có; AI: có; trích dẫn: không | mỗi mục đích một giá trị (được phép / có điều kiện ghi rõ [Đ] / không rõ / không được phép) kèm bằng chứng, ngày, người xác nhận, hạn nếu có; **chỉ đối chứng nội bộ không cho công bố hay AI** |
| Loại nội dung (REQ-16) | chính thức, quan điểm chuyên gia, phản hồi cộng đồng, nội dung AI | chính thức | bốn loại của REQ-16; không nhập nội dung cộng đồng vào kho (REQ-48 hoãn) |
| Trạng thái, phiên bản | nháp, bản được duyệt/hiệu lực, đã thay, thu hồi/không còn hiệu lực (bảng chuyển ở ĐK 34); v1, v2 | v1 đã duyệt | một phiên bản công bố mỗi bài; sửa tạo nháp version+1; bản bị thay: ngừng dùng, lý do "đã thay", còn tra theo (mã, phiên bản) cho trích dẫn lịch sử còn hợp lệ; thu hồi: ngừng dùng, lý do "thu hồi", **không tra được ở mặt người dùng/AI**. Lưu ý Dev/PO: data.md có bốn trạng thái, cần Dev xác nhận tương đương |
| Vai, người, thời điểm | nhật ký | An (nhập), Bình (xác nhận chuyên môn), An (duyệt biên tập) | không sửa nhật ký; "duyệt biên tập" ≠ "xác nhận chuyên môn"; **S-05 hiện tên hiển thị đã công bố của người duyệt và vai**, không hiện thông tin liên hệ; người xác nhận chuyên môn hiển thị riêng nếu có |
| Xác nhận chuyên môn | người, phạm vi (bộ môn, phương pháp), **phiên bản nội dung**, ngày, bằng chứng, giới hạn | Bình, Thần số học–Pythagoras, kb-003 v1 | bắt buộc cho nhóm B, C; bằng chứng của bản trước không tự áp cho bản mới có đổi ý nghĩa chuyên môn; sửa lỗi trình bày không đổi ý nghĩa có thể tái dùng với ghi phạm vi thay đổi |
| Khoảng trống | chủ đề, bộ môn, loại, số lần, trạng thái | "Mặt Trăng nhà 8" | chỉ tổng hợp: không nguyên văn hội thoại, không nhận diện, không lá số, không liên kết phiên riêng |
Tham số trong ngoặc vuông là đề xuất chờ PO; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Quản trị viên nhập bài nháp (ứng viên do Agent nghiên cứu cũng chỉ vào nháp); người khác bị từ chối giống mã không có.
2. **Một danh sách điều kiện duyệt duy nhất** (ĐK 2) áp cho mọi đường dẫn tới công bố (duyệt lần đầu, duyệt bản mới, đổi nhóm hoặc đổi quyền làm bài thành công bố được). **Hủy duyệt và thu hồi không bị cổng chặn**, luôn làm được và có hiệu lực ngay. Cổng kiểm các mục sau: nguồn, quyền theo mục đích, bộ môn, nhãn phương pháp, kiểm riêng tư, nhóm nội dung, xác nhận chuyên môn khi nhóm B/C. Thiếu mục nào thì chặn và báo mục thiếu. Duyệt đổi nháp thành bản được duyệt/hiệu lực; nội dung chỉ ra ở kênh nào mà quyền của kênh đó cho phép (ĐK 27); bản hiệu lực cũ thành "đã thay".
3. Sửa bài đã duyệt tạo nháp version+1; bản đang công bố không đổi tới khi duyệt; xem trước người đọc/AI không cấp quyền và được kiểm lại tại lúc bấm duyệt.
4. Thu hồi: xem **danh sách tác động** (bài, phiên bản phụ thuộc cùng nguồn), nhập lý do, xác nhận; ngay lập tức ngừng ở Khám phá, tìm, AI, liên kết, xem trước, metadata do CAT kiểm soát; đường dẫn cũ 404 chung. Lịch sử phiên AI đã nêu bài hiển thị theo **ĐK 32** (phân biệt bài bị thay, ngừng do quyền, thu hồi vì sai/vi phạm), không mở lại bản thu hồi.
5. Khoảng trống: nhập, xem, đổi trạng thái; chỉ nhập tay.
6. Nạp hàng loạt chỉ dữ liệu giả cho tới khi F-07 được duyệt; nhập thật cần PO duyệt nguồn.
7. Mọi thao tác quản trị ghi nhật ký (ai, khi nào, đổi gì).

## Điều kiện hoàn thành
Mức: [P] bản mẫu giả lập (chưa có cho tính năng này), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
**Trạng thái đề xuất** (ghi riêng sau mức, **không phải mức kiểm**): *Đ* = ĐK hoặc vế đề xuất, PO chưa xác nhận; dùng được để thử bằng dữ liệu giả, không dùng để công bố bài thật. ĐK không ghi *Đ* là văn bản bản 6 (có căn cứ, PO đã đọc, chưa duyệt). Ký hiệu "[Đ]" đứng trong câu của một ĐK (tham số, nhãn, danh sách đóng) giữ nghĩa cũ ở chú thích bảng thông tin: một vế đề xuất bên trong ĐK đó.
0. **Vai (trong F-07):** *quản trị viên* (duy nhất trong pilot, có `can()`); *người rà chuyên môn* = người ngoài hệ thống có chuyên môn đúng bộ môn, được ghi tên trong bản ghi xác nhận, không có quyền quản trị mặc định; *người rà phân loại* = người khác quản trị viên đang thao tác và có thẩm quyền xác nhận nhóm (PO chọn, [Đ]; chưa có thì bài giữ nháp). **Khi nào bắt buộc có người rà phân loại:** bài muốn gán A nhưng ngoài danh mục A; nhóm không rõ; hạ B/C xuống A hoặc bỏ yêu cầu xác nhận (ĐK 25); v2 thêm nội dung B/C mà vẫn gán A (ĐK 30); bản đang hiệu lực gán sai nhóm (ĐK 31). Định nghĩa "A thuần túy", "nhóm không rõ": ĐK 36. Vai chuyên môn đặc tả ở ĐK 39. Không có vai mới trong hệ thống ngoài quản trị viên (KM dùng tên vai gọi nghiệp vụ, không thêm quyền).
1. [S] Khi người không phải quản trị viên gọi thao tác quản trị thì bị từ chối giống mã không có, không lộ gì. (F07-1a..1c)
2. [S] **Cổng duyệt thống nhất:** mọi đường dẫn tới công bố (duyệt, duyệt bản mới, đổi nhóm, đổi quyền) chặn nếu thiếu nguồn, quyền theo đúng mục đích, bộ môn, nhãn phương pháp, kiểm riêng tư, nhóm nội dung, hoặc (nhóm B/C) xác nhận chuyên môn đúng phiên bản; báo từng mục thiếu; đủ thì được duyệt và ra ở từng kênh theo quyền của kênh đó (ĐK 14, 27). Không có đường nào công bố mà bỏ qua cổng. **Hủy duyệt, thu hồi, ngừng dùng không qua cổng** (không được chặn việc rút bài khi thiếu nguồn hoặc mất xác nhận), có hiệu lực ngay ở yêu cầu kế tiếp, ghi nhật ký. (F07-2a..2f)
3. [S] **Pilot một quản trị viên:** người nhập tự duyệt **biên tập**, nhật ký "tự duyệt biên tập", **không** tạo xác nhận chuyên môn. **Nhóm A** · *Đ (Q11)*: quản trị viên tự duyệt biên tập khi bản là A thuần túy, thuộc đúng một loại trong danh mục A PO đã duyệt, và đủ nguồn, quyền, nhãn, kiểm riêng tư; nhật ký ghi phiên bản danh mục và loại. Chưa có danh mục được duyệt thì bài A giữ nháp. Ngoài danh mục hoặc nhóm không rõ thì cần người rà phân loại khác người sửa (ĐK 36). **Nhóm B, C:** giữ nháp cho tới khi có xác nhận chuyên môn (người, phạm vi, phiên bản, ngày, bằng chứng). Không có thời gian chờ, lượt thích, nhãn chuyên gia, hoặc câu trả lời AI nào thay cho xác nhận chuyên môn. **Xác nhận chuyên môn hợp lệ** phải có người xác nhận khác người nhập và khác người bấm duyệt (với quản trị viên duy nhất: tên người rà là người ngoài, quản trị viên chỉ ghi lại), bằng chứng không rỗng (tài liệu hoặc ghi chú có ngày), bộ môn, phương pháp, đúng phiên bản; thiếu một mục thì không tính. **Nhóm do ai gán:** bài mới phải gán nhóm kèm lý do; bài có nội dung quy tắc, tính toán, diễn giải, tâm lý, an toàn thì không được gán A; nhóm áp **theo từng luận điểm** (bài nhiều nhóm cần đủ xác nhận của từng phạm vi, ĐK 30); sửa nhãn nhóm từ B/C xuống A hoặc v2 thêm nội dung B/C mà vẫn gán A đều cần người khác rà phân loại. Sửa "trình bày không đổi ý nghĩa" chỉ được dùng lại xác nhận cũ khi người rà (không phải người sửa) xác nhận điều đó, nếu không bản mới như đổi ý nghĩa. **Điều kiện riêng:** nhóm B: gắn nhãn "quy ước/diễn giải truyền thống" khi là diễn giải. Nhóm C: người rà có chuyên môn tâm lý/an toàn, nội dung khẩn cấp theo thị trường Việt Nam được kiểm bởi người rà, không chẩn đoán, không dự đoán chắc chắn (theo Review 08 Q5; phần còn lại [Đ]). Đổi nhóm B/C → A hoặc bỏ yêu cầu xác nhận cần căn cứ ghi rõ và **người khác có thẩm quyền rà phần phân loại**; nếu chưa có người thì bài giữ nháp. Đổi A → B/C sau duyệt: áp ĐK 31 (dừng ngay bản đang hiệu lực ở mục đích bị ảnh hưởng, không phải mọi trường hợp "về nháp"). "Hủy duyệt" = đưa bản đã công bố về nháp với lý do, ghi nhật ký. Khi có từ hai người trở lên, người rà chuyên môn hiển thị riêng, người nhập bị chặn tự duyệt [Đ]. (F07-3a..3f)
4. [S] Khi sửa bài đã duyệt thì người dùng và AI vẫn dùng bản cũ cho tới khi duyệt bản mới; sau khi duyệt bản mới thì mọi lần dùng mới dùng bản mới (đọc kèm **ĐK 27, 34, 37**: kênh mà bản mới không được phép thì dừng, không quay về bản cũ; hủy duyệt hoặc thu hồi bản mới cũng không tự đưa bản cũ trở lại, ĐK 37). (F07-4a..4c)
5. [S] Khi thu hồi thì **ngay** ở yêu cầu kế tiếp (không ân hạn cho truy cập mới, theo F-03 bước 11; pilot không dùng bộ nhớ đệm nội dung khách [Đ, data.md]; [30 giây] chỉ áp màn đã mở, giả định Dev đánh giá) bài biến khỏi Khám phá, tìm kiếm, AI, liên kết, xem trước, metadata, chỉ mục CAT kiểm soát; đường dẫn cũ 404 chung; bản thu hồi không tra được ở mặt người dùng/AI; lưu vết nội bộ tối thiểu theo chính sách đã duyệt. (F07-5a..5e)
6. [S] Khi thu hồi thì có dòng nhật ký đủ ai, khi nào, lý do; nhật ký không sửa được. (F07-6a, 6b)
7. [S] Khi nhập khoảng trống thì biểu mẫu không có cột nội dung hội thoại; email, số điện thoại, URL (kể cả URL phiên) bị từ chối; tên người không do máy phát hiện (người nhập tự kiểm). Tiêu đề trống bị chặn; chữ HTML hiển thị như chữ. (F07-7a..7d)
8. [S] Khi mã bài trùng hoặc sai định dạng thì chặn. (F07-8a, 8b)
9. [B] Đầu cuối với F-01 (danh sách, thu hồi), F-06 (AI không dùng bài đã thu hồi; lịch sử AI nêu bài thu hồi hiện "nguồn không còn").
10. [S] Khi duyệt thiếu mục nào của danh sách kiểm (nguồn, quyền theo mục đích, **không có dữ liệu cá nhân, hội thoại riêng tư, nội dung Tâm sự**, không lấy lượt thích làm chuẩn, nhãn phương pháp với bài chiêm tinh/thần số học) thì chặn. Hệ thống không quét tự động nội dung. (F07-10a..10d)
11. [S] Khoảng trống: loại, bộ môn thuộc danh sách đóng [Đ] (loại: câu hỏi thường gặp, khoảng trống kiến thức, AI chưa trả lời được; bộ môn: chiêm tinh, thần số học, chung); chủ đề tối đa [80 ký tự]; số lần gặp là con số người nhập ghi từ ghi chép thủ công (ngưỡng [3] chỉ là quy ước người nhập, hệ thống không chặn theo ngưỡng; nguồn không phải lịch sử AI/Tâm sự vì quản trị viên không đọc được, CON-11); trạng thái mới, đang xử lý, đã xử lý [Đ]. (F07-11a..11e)
12. [S] Khi hai quản trị sửa cùng lúc, duyệt đúng lúc người dùng mở bài, hủy duyệt, nhập trùng mã, hoặc ngừng dùng bản đang công bố mà không có bản thay: kết quả xác định (không mất bản công bố, không công bố hai bản, không ghi đè xác nhận hay duyệt của người khác, báo rõ). (F07-12a..12e)
13. [S] Mã bài: `kb-001` đến `kb-999` rồi `kb-1000`; `kb-000`, `kb-99`, `kb-1000x` bị chặn. (F07-13a..13d)
14. [S] Quyền "không rõ", "có điều kiện chưa đáp ứng" hoặc "không được phép" cho mục đích nào thì không được bật khai thác cho mục đích đó (ĐK 27); nội dung vẫn duyệt được cho các mục đích còn được phép. (F07-14a, 14b)
15. [S] (B2-07-01; REQ-16,CON-09) Nguồn thiếu: Admin nhập KB4 thiếu nguồn hoặc quyền; thử duyệt và hỏi AI. Mong đợi: không xuất bản hay dùng làm căn cứ tới khi đủ dữ liệu.
16. [S] (B2-07-02; REQ-16) **Phiên bản:** KB1 v1 đã duyệt, v2 nháp. Khi v2 chưa duyệt: người dùng và AI chỉ dùng v1. Khi v2 duyệt: **mọi lần dùng mới dùng v2** ở kênh v2 được phép (kênh v2 không được phép thì dừng, không quay về v1; hủy duyệt hoặc thu hồi v2 không tự bật lại v1: đọc kèm ĐK 27, 34, 37; ca D8-13, D8-13b); v1 ngừng dùng "đã thay", chỉ mở cho trích dẫn lịch sử còn hợp lệ, **không tự làm căn cứ mới**. Bản thay thế và thu hồi phân biệt; nhật ký ghi phiên bản. Xác nhận chuyên môn của v1 không tự áp cho v2 nếu v2 đổi ý nghĩa. (F07-16a..16d)
17. [S] (B2-07-03; REQ-16,CON-09) Thu hồi khi đang dùng: KB1 liên kết phiên P1; thu hồi KB1, hỏi tiếp. Mong đợi: không lấy KB1 làm căn cứ mới; thông báo nguồn không còn khả dụng.
18. [S] (B2-07-04; REQ-16,47) Khoảng trống: Admin chưa có bài về Y; ghi thủ công, mở danh sách. Mong đợi: lưu, đọc lại, theo dõi trạng thái; không sao chép nguyên văn nhật ký riêng.
19. [S] (B2-07-05; REQ-16, 48 hoãn) R3 có 100 "hữu ích", chưa có quyền sử dụng; tìm trong kho và AI, thử đưa vào kho. Mong đợi: R3 không thành tri thức; **không có đường đề cử nào trong pilot** (cả tự động lẫn thủ công).
20. [S] (B2-07-06; REQ-16,CON-11) **Phân quyền:** U2 thường, E1 chuyên gia, Admin thử sửa/duyệt KB1: chỉ vai quản trị viên được phép; chuyên gia và người dùng **không có quyền quản trị kho mặc định**; không mở REQ-28 đã hoãn. (F07-20a..20c)
21. [S] (B2-07-07; REQ-16,CON-09) Phương pháp nguồn: KB5 chỉ Equal, kết quả C1 Whole Sign; hỏi về nhà theo C1. Mong đợi: nêu khác phương pháp; không áp nhà từ nguồn sai; nguồn phù hợp hoặc nói thiếu.
22. [S] (B2-07-08; REQ-01,16) Admin duy nhất tự nhập bài nhóm B, chờ 24 giờ, thử công bố. Mong đợi: **không công bố được**, chờ không thành xác nhận chuyên môn; nhật ký ghi đúng người nhập và "tự duyệt biên tập" kèm phiên bản danh mục và loại nếu là bài A được tự duyệt theo ĐK 3 (bài A không đủ điều kiện đó cũng giữ nháp); **S-05 hiện tên hiển thị người duyệt** (không ẩn, REQ-01) với vai đúng.
23. [S] **Quyền theo mục đích (CAT-R8-04):** nguồn chỉ "đối chứng nội bộ" → không công bố, không AI; nguồn "đọc có, AI không" → người đọc thấy nếu đủ điều kiện còn lại, AI không dùng (không đưa vào ngữ cảnh); nguồn chỉ cho xuất bản mà không cho AI thì không vào AI; mỗi mục đích có bằng chứng, ngày, hạn. **Bốn mục đích:** đọc, AI, trích dẫn công khai (hiện đoạn nguồn trích cho người đọc), đối chứng nội bộ. "Nguồn luôn hiện" của F-01 là tên và liên kết nguồn, không phải trích đoạn; "trích dẫn: không" nghĩa là không hiện đoạn trích nguyên văn, vẫn hiện tên nguồn. "Có điều kiện" không được bật khai thác cho mục đích đó cho tới khi điều kiện được ghi và người duyệt xác nhận đã đáp ứng. (F07-23a..23e)
24. [S] **Nguồn đổi quyền, hết hạn, thu hồi:** hệ thống liệt kê mọi bài và phiên bản phụ thuộc nguồn; bài bị ảnh hưởng **ngừng ngay cho đúng mục đích bị mất quyền** (mất quyền AI → AI không dùng; mất quyền công bố/đọc → ngừng hiển thị) ngay ở yêu cầu kế tiếp, còn mục đích vẫn được phép tiếp tục; trạng thái "cần rà" chỉ là nhãn nội bộ của quản trị, không phải trạng thái người dùng thấy, và bài không tự duyệt lại; quyền công bố hết hạn thì bài và metadata do CAT kiểm soát ngừng hiển thị. (F07-24a..24c)
25. [S] **Đổi nhóm không lách cổng:** đổi B/C → A, bỏ yêu cầu xác nhận, hoặc "Có → Không" chỉ có hiệu lực khi người khác có thẩm quyền xác nhận phần phân loại; một quản trị viên đơn lẻ không tự làm được; không có người thì bài giữ nháp. Danh mục A **không** miễn ĐK này: bài B/C được đổi nhãn A, kể cả khi chọn một loại có trong danh mục, vẫn bị chặn tự duyệt và chuyển rà phân loại (KM-T05.c). (F07-25a..25c)
26. [S] **Xem trước và nút cũ:** xem trước người đọc/AI không cấp quyền; nếu nguồn bị thu hồi sau khi xem trước, bấm "duyệt" kiểm lại điều kiện hiện hành và chặn. (F07-26a, 26b)

27. [S] **Duyệt nội dung ≠ được phép khai thác theo kênh (CAT-R9-01):** mỗi bài/bản có hai lớp: (a) *đã duyệt nội dung* (đủ cổng ĐK 2) và (b) *được phép khai thác* theo từng kênh: đọc (Khám phá, bài), AI làm căn cứ, trích đoạn công khai. Nháp không dùng kênh nào. Đã duyệt nhưng thiếu quyền công bố: không hiện ở Khám phá; không tự tạo trang công khai. AI chỉ dùng khi có quyền AI **và** có thể dẫn nguồn/kết quả hợp lệ theo CON-09; nếu không dẫn được thì không dùng làm căn cứ. Bản chỉ đối chứng nội bộ nằm ngoài kho khai thác. Danh sách và AI đọc cùng trạng thái hiệu lực theo bản. (F07-27a..27e)
28. [S] **Sao chép và xử lý ngoài CAT (CAT-R9-02):** Danh mục nguồn ngoài bốn mục đích ở ĐK 23 còn ghi: **nơi lưu bản gốc/được sao chép**, **được xử lý nghiên cứu ngoài CAT hay không** (kể cả gửi vào công cụ/Agent ngoài), bên được xử lý, căn cứ, phạm vi, hạn, trạng thái, bằng chứng. "Đọc" nghĩa là quyền hiển thị nội dung CAT biên tập, **không phải** quyền đọc trang nguồn, tải hay sao chép. Thiếu thông tin: vẫn đăng ký nguồn và lưu nháp, nhưng không lưu bản gốc, không đưa ra ngoài CAT, không dùng cho mục đích chưa được phép. Không mặc định một giấy phép cho mọi mục đích. **(e)** Nguồn chép lại hoặc cùng gốc với nguồn khác **không** tính là xác minh độc lập thứ hai; Source Evidence ghi "cùng gốc với" khi biết. (F07-28a..28e)
29. [S] **Tác động theo luận điểm (CAT-R9-03):** mỗi bài/bản ghi căn cứ theo từng luận điểm. Khi một nguồn mất quyền, xem trước tác động theo **phiên bản + luận điểm + mục đích** và chặn ngay phần phụ thuộc tương ứng ở yêu cầu kế tiếp. Nếu MVP không tách được phần an toàn thì dừng cả đơn vị/bài ở kênh bị ảnh hưởng. Còn nguồn khác không tự coi là đủ để tiếp tục; không đổi nguồn của lịch sử; quản trị rà, bổ sung căn cứ hoặc thay bản rồi duyệt lại; nguồn/bài không bị ảnh hưởng vẫn chạy. Gỡ nguồn không bị cổng duyệt chặn. (F07-29a..29d)
30. [S] **Nhóm theo luận điểm (CAT-R9-04):** nhóm áp theo luận điểm thực tế, không theo nhãn chung. Nội dung nhiều nhóm (ví dụ B và C) cần **đủ** xác nhận của từng phạm vi chuyên môn (phương pháp **và** tâm lý/an toàn); thiếu người thì giữ nháp. Nhãn "chung" hoặc loại có trong danh mục A đều không miễn cổng: bài có một luận điểm B/C thì không còn là A thuần túy (ĐK 36). Hạ nhóm hoặc bỏ yêu cầu xác nhận chỉ qua hành động "đổi nhóm nội dung" hoặc "đổi yêu cầu xác nhận chuyên môn (Có→Không)" với căn cứ và người rà phân loại khác người sửa; không qua sửa bản hay cập nhật quyền. Mẫu rà: K2-03 (cách nhập thiếu giờ phải khác khẳng định giới hạn tính toán) và K2-17 (lời gợi mở biên tập khác tư vấn có tác động). (F07-30a..30e)
31. [S] **Bản đang công bố gán sai nhóm (CAT-R9-05):** (a) phát hiện bản **đang hiệu lực** gán sai nhóm hoặc căn cứ không đạt: dừng ngay bản đó ở mục đích bị ảnh hưởng (bản về nháp nếu sai nhóm hoặc căn cứ không đạt; chỉ tắt cờ kênh nếu chỉ một mục đích bị ảnh hưởng), ghi lý do; (b) bản v2 mới thêm luận điểm B/C: v2 giữ nháp, v1 loại A vẫn dùng nếu chính v1 còn hợp lệ. Không mất lịch sử; không tái xác nhận tự động. Thay cho quy tắc "A→B/C sau duyệt: bài về nháp" ở ĐK 3: áp (a) với bản đang hiệu lực. Bài thuộc danh mục A bị phát hiện có luận điểm B/C cũng áp (a). (F07-31a..31c)
32. [S] **Lịch sử sau khi bản không còn dùng (CAT-R9-06):** phân biệt (i) bị thay, (ii) ngừng khai thác do quyền, (iii) thu hồi vì sai/vi phạm, (iv) nguồn mất phép trích. Không mở trực tiếp bản thu hồi; lần hỏi mới không dùng dữ liệu đó kể cả tóm tắt (F-06). Lịch sử câu trả lời và phần người dùng tự viết chỉ giữ và hiển thị trong phạm vi còn hợp lệ theo F-05/F-13; đoạn trích không còn quyền chịu quy tắc mất nguồn và thông báo trung tính. CON-15 không là ngoại lệ giữ bản sao riêng. (F07-32a..32d)
33. [S] **Đường nhập và rà (CAT-R9-07, 09):** cho lưu nháp và đánh dấu "cần xác minh nguồn/quyền"; chặn duyệt và khai thác nếu thiếu, không chặn nhập backlog hợp lệ. Gửi người rà nội dung ngoài hệ thống chỉ khi có quyền chia sẻ cho đúng người nhận và dữ liệu đã sàng lọc; người rà ngoài CAT ghi bằng chứng, **không có quyền đăng nhập, không vai mới**. Khoảng trống: người nhập tự kiểm và xác nhận không chứa dữ liệu cá nhân; có hành động **sửa và xóa** mục lỡ ghi; mục đã xóa không đi vào nghiên cứu/ứng viên; không lọc tự động hết dữ liệu cá nhân (chỉ chặn email, số điện thoại, URL). (F07-33a..33e)
34. [S] **Bảng chuyển trạng thái nghiệp vụ (CAT-R9-08):** `nháp → bản được duyệt/hiệu lực` (qua cổng ĐK 2); `hiệu lực → đã thay` (v2 duyệt); `hiệu lực → thu hồi/không còn hiệu lực` (thu hồi, hoặc mất **toàn bộ** quyền khai thác của nguồn); mất **một phần** quyền (một kênh/mục đích) thì chỉ tắt cờ kênh đó, trạng thái giữ hiệu lực; `hiệu lực → nháp` (hủy duyệt). Hủy duyệt và thu hồi ngừng khai thác ngay và giữ chứng cứ lịch sử (bằng chứng xác nhận cũ ghi theo phiên bản, không bị xóa); muốn công bố lại phải qua cổng với phiên bản và quyền hiện hành, xác nhận cũ chỉ dùng được nếu còn đúng phiên bản và phạm vi. Trạng thái công việc (cần rà, chờ người rà) tách khỏi trạng thái này. **Dừng theo kênh/mục đích** (ĐK 24, 29, 31a, 35) không là trạng thái thứ năm: bản vẫn ở trạng thái hiệu lực nhưng cờ khai thác của kênh bị tắt, hoặc (31a, sai nhóm) đưa về nháp; ĐK 4 ("người dùng và AI dùng bản cũ tới khi duyệt bản mới") không áp khi bản cũ đã bị dừng theo các ĐK này. Dev đối chiếu với REQ-16 và data.md (bốn trạng thái), Product không đổi baseline. (F07-34a..34d)
35. [S] **Hiệu lực tức thì và nguồn ngoài (CAT-R9-10):** quyền bị thu hồi/hết hạn có hiệu lực tại **mọi yêu cầu mới** do CAT kiểm soát, không ân hạn 30 giây; [30 giây] chỉ nói về màn đã mở. Bản ngoài CAT chỉ có giới hạn, không cam kết xóa hồi tố. Liên kết nguồn ngoài lỗi **không** mặc nhiên mất quyền: kiểm bằng chứng quyền còn hiệu lực, hạn, trạng thái "cần rà"; nếu không xác minh được quyền bắt buộc thì dừng mục đích liên quan. (F07-35a..35d)

36. [S] · *Trạng thái đề xuất: Đ (Q11, CH-05, CAT-R10-01)* **Danh mục A và người rà phân loại.**
   - **(a) Danh mục.** PO duyệt trước một danh mục loại bài A, có phiên bản. Bản đề xuất ở bảng dưới. Chưa có phiên bản nào được duyệt thì **mọi bài A giữ nháp**, kể cả khi đã có người rà phân loại.
   - **(b) Trong danh mục.** Bản là A thuần túy, đúng một loại, đủ quyền và qua cổng ĐK 2: một quản trị viên tự biên tập và tự duyệt. Nhật ký ghi người, giờ, phiên bản danh mục, loại đã chọn.
   - **(c) Phải có người khác rà.** Ngoài danh mục, nhóm không rõ, hạ B/C xuống A, bỏ yêu cầu xác nhận, hoặc bị phát hiện gán sai (ĐK 31): cần người rà phân loại khác người sửa. Chưa có người thì giữ nháp. Người rà phân loại không thay xác nhận chuyên môn của nhóm B, C.
   - **(d) Độc lập.** PO kiêm người nhập hoặc người sửa thì không ký ở vị trí người rà của chính bài đó. Nhật ký ghi hai người khác nhau hoặc "chưa có người độc lập".
   - **(e) Định nghĩa.** *A thuần túy*: mọi luận điểm của **phiên bản đó** thuộc nhóm A; không có quy tắc, cách tính, diễn giải chuyên môn, nhận định về một người hay tương lai, tâm lý, an toàn. v1 thuần túy không làm v2 thuần túy. *Nhóm không rõ*: không nêu được lý do gán nhóm, có luận điểm không xác định được A hay B/C, hoặc hai người gán khác nhau.

   | Loại đề xuất (chưa duyệt) | Được có | Không được có | Bài mẫu |
   |---|---|---|---|
   | DMA-1 Hướng dẫn thao tác | cách dùng màn, cách đặt câu hỏi | lời khuyên tâm lý | KBD-A-02 |
   | DMA-2 Giới hạn sản phẩm | CAT làm được gì, không làm gì, vì sao nội dung đổi bản | hệ quả chuyên môn cụ thể | KBD-A-01, 03, 06 |
   | DMA-3 Quyền riêng tư | người dùng chọn, rút quyền thế nào | cam kết pháp lý chưa duyệt | KBD-A-05 |
   | DMA-4 Cách đọc nhãn | nghĩa của nhãn nguồn, kết quả, diễn giải | đánh giá phương pháp nào đúng hơn | KBD-A-04 |
   | **DMA-5 Giới thiệu chung về bộ môn** *(Agent thêm, ngoài bốn loại của CAT-R10-01)* | bộ môn là gì ở mức định nghĩa, CAT có phần nào | ý nghĩa cung, nhà, con số; quy tắc; khẳng định hiệu quả | **kb-004** |

   PO có thể bỏ DMA-5; khi đó kb-004 là bài ngoài danh mục và theo (c). Cột bài mẫu chỉ là xếp loại đề xuất, sáu bài KBD-A vẫn nháp. (F07-36a..36e)
37. [S] · *Trạng thái đề xuất: Đ (Q12, CAT-R10-02)* **Một bản hiệu lực; lịch sử theo quyền của đúng bản.**
   - **(a) Một bản.** Mỗi thời điểm một bài có tối đa **một** bản hiệu lực. v2 còn nháp thì v1 vẫn dùng ở kênh còn hợp lệ. v2 được duyệt thì v2 thay v1 ở mọi kênh; kênh nào v2 không được phép thì kênh đó dừng, không quay về v1.
   - **(b) Không tự bật lại.** Hủy duyệt hoặc thu hồi v2 không đưa v1 trở lại hiệu lực. Bài không có bản dùng mới cho tới khi một bản qua đủ cổng ĐK 2. Muốn dùng lại nội dung v1 thì tạo nháp mới (v3) từ v1 rồi duyệt lại theo quyền và nhóm hiện hành; ĐK 34 không có chuyển "đã thay → hiệu lực".
   - **(c) Lịch sử.** Trích dẫn cũ mở **đúng phiên bản đã dùng lúc đó** và kiểm quyền hiện hành của chính bản đó, không dùng quyền của bản đang hiệu lực. Bản "đã thay" còn quyền thì xem được, có nhãn "đã có bản mới" hoặc "không còn bản dùng mới". Bản thu hồi, bản đã về nháp hoặc bản mất quyền thì không mở nội dung, chỉ hiện lý do trung tính (ĐK 32). Không mở bản khác thay thế.
   - **(d) Đường dẫn bài sau hủy duyệt.** Bản về nháp nên người dùng và AI không thấy (ĐK 27); đường dẫn cũ 404 chung như thu hồi. (F07-37a..37e)
38. [S] · *Trạng thái đề xuất: Đ (Q14, DX-02 phía kho)* **Nguồn tri thức khác phần người dùng chủ động chọn để hỏi tiếp.**
   - **(a) Nguồn AI tự dùng:** chỉ bài kho đang hiệu lực và được phép ở kênh AI (ĐK 27). AI không tự tìm, tự lấy bài đăng, phản hồi, tổng kết hay "hữu ích" của cộng đồng chưa kiểm duyệt; lượt thích và nhãn chuyên gia không đổi điều này (ĐK 19).
   - **(b) Phần người dùng chọn:** người hỏi tự chọn đúng đoạn mình có quyền, thấy trong xem trước, gửi cho đúng lần hỏi đó. Đoạn này là **bối cảnh của câu hỏi**, giữ nhãn gốc (ví dụ "ý kiến cộng đồng"), không tính là nguồn CON-09, không vào kho, không dùng cho người khác hay lần khác. Hành vi phía hỏi AI thuộc F-06.
   - **(c) Không có quyền ra lệnh:** chữ trong bài kho hay phần được chọn không cấp quyền, không đổi người nhận, không mở thêm dữ liệu, không kích hoạt hành động.
   - **(d) Kiểm trước duyệt:** danh sách ĐK 10 thêm mục người duyệt tự kiểm "bài không chứa câu chỉ dẫn trợ lý AI đổi dữ liệu, người nhận hoặc hành động". Có thì tách đoạn hoặc không duyệt; phát hiện sau duyệt thì tắt kênh AI của bản đó (ĐK 31(a), 34).
   - **Bị cấm:** coi "đã duyệt" là bằng chứng bài không có chỉ dẫn; ghi phần người dùng chọn vào kho hoặc khoảng trống. (F07-38a..38d; RR11-21)
39. [S] · *Trạng thái đề xuất: Đ (Q14, DX-01 phía kho)* **Vai chuyên môn có đặc tả dù chưa có người.** Ba việc xác nhận tách nhau: số liệu, phương pháp, nội dung luận giải (thêm tâm lý/an toàn cho nhóm C). Mỗi bản ghi nêu vai, phạm vi, phiên bản, ngày, bằng chứng, giới hạn. Việc, quyền xem và giới hạn của từng vai: `design/quy-tac-su-co-du-lieu-va-tri-thuc.md` mục 12. **Chưa có người thì** quản trị hiện "Chờ người có chuyên môn", bài B/C giữ nháp, phản ánh chuyên môn ghi "chưa thể kết luận". **Bị cấm:** quản trị viên, AI, số lượt thích hoặc nhãn chuyên gia thay vai này; hiện tên người chưa được PO chỉ định; tự cấp tài khoản hay quyền kho cho người rà ngoài (ĐK 33). Đặc tả này không bổ nhiệm ai. (F07-39a..39c; RR11-06)

**Màn hình:** S-41 (quản trị kho), S-46 (khoảng trống). Thẻ "Đóng góp kho tri thức" ở S-24 vẫn ẩn (REQ-48 hoãn).
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-01, 16, 47, CON-09, 11; theo hướng sửa của PO (Review 08 Q5), chưa duyệt = ba nhóm A/B/C và cổng xác nhận, tự duyệt biên tập một admin; đề xuất Agent chờ PO = tên nhãn phương pháp, danh sách đóng bộ môn/loại, [80 ký tự], [3], [30 giây], mô hình bốn trạng thái nghiệp vụ (ĐK 34); Dev chọn = lưu phiên bản, nhật ký, bộ nhớ đệm.
Ngoài pilot: "bài chuyên gia gửi để duyệt" (REQ-16), đề cử cộng đồng (REQ-48), thu thập tự động, đồng bộ SharePoint/NotebookLM, đồ thị tri thức, Rule Builder.

## So sánh phương án phân loại A (không có hiệu lực trong thân ĐK)

Mục này chỉ để PO so sánh. Thân ĐK và mọi ca kiểm chạy theo cột Q11.

| Tiêu chí | **Q11 (đang viết trong thân ĐK)** | H: quy tắc bản 6 | Chặt |
|---|---|---|---|
| Quản trị viên tự duyệt bài A khi | A thuần túy, đúng loại trong danh mục PO đã duyệt, đủ cổng | đủ nguồn, quyền, nhãn, kiểm riêng tư | không bao giờ; mọi bài A có người rà phân loại khác |
| Chưa có danh mục | mọi bài A giữ nháp | không cần danh mục | không cần danh mục |
| Chưa có người rà phân loại | bài trong danh mục vẫn duyệt được; phần còn lại giữ nháp | bài A đủ cổng vẫn duyệt được | mọi bài A giữ nháp |
| kb-004 | duyệt được nếu danh mục có DMA-5; nếu không thì nháp | An tự duyệt | nháp cho tới khi có người rà |
| Nếu PO chọn | giữ thân ĐK | khôi phục ĐK 3, 22 và Ví dụ từ bản lưu bản 6; bỏ ĐK 36(a), (b) và vế "ngoài danh mục" ở (c) | thay ĐK 3 phần nhóm A và ĐK 36(b) |

Chung cho mọi phương án: hạ B/C, gán sai nhóm vẫn cần người khác rà; chưa công bố bài thật nào khi F-07, quyền nguồn và danh mục chưa được PO duyệt.
Biến thể Q11': chưa có danh mục nhưng có người rà phân loại độc lập thì duyệt từng bài qua người rà. **Không** nằm trong thân ĐK.

## Thay đổi bản 9 (phạm vi cần rà delta)

| Chỗ | Bản 8 | Bản 9 |
|---|---|---|
| Dòng trạng thái | một đoạn dài | bảng lịch sử bản, md5 |
| Ranh giới "Vai trò", Ví dụ, ĐK 0, 3, 22, 25, 30, 31 | ghi xen nhánh H / Q11 / chặt | chỉ quy tắc Q11 |
| ĐK 4, 16 | "chờ PO" ở vế v1/v2 | dẫn ĐK 37, cùng nội dung |
| ĐK 36 | một đoạn có câu cũ kèm chú thích | năm ý và bảng danh mục đề xuất DMA-1..5; kb-004 thuộc DMA-5 |
| ĐK 37 | cách hiện sau hủy duyệt để ngỏ; "qua cổng với v1 hoặc v3" | lịch sử mở theo quyền đúng bản; hủy duyệt thì 404 chung; dùng lại v1 bằng nháp v3 |
| ĐK 38, 39 | chưa có | mới (DX-02, DX-01 phía kho) |
| "Bổ sung sau R-20 (bản 8)" | ba phương án, văn bản thay thế, bảng đồng bộ | rút thành mục so sánh; nguyên văn ở bản lưu bản 8 |

Ca đồng bộ (NOT RUN): D8-13, D8-13b, KM-T05.c ở `test-data/km-va-d8-ca-kiem.md`; RR11-06, RR11-21, RR11-22 ở `test-data/rr11-ca-kiem.md`.

## Không bao gồm
Đánh giá chất lượng nội dung bài; nhập tự động từ nguồn ngoài; đề cử từ cộng đồng vào kho (REQ-48 hoãn).

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | nhập, duyệt, sửa, thu hồi kb-004; kb-003 chặn tới khi có xác nhận | theo ví dụ |
| Biên | mã kb-000, kb-999, kb-1000; tiêu đề trống | chặn hoặc nhận đúng |
| Không hợp lệ | thiếu nguồn; quyền "không rõ" cho mục đích AI; chèn HTML; vai trò sai; đổi nhóm B→A không có người rà | chặn |
| Lệch quyền, trạng thái | thu hồi khi đang có người đọc; hai quản trị sửa cùng lúc; nguồn thu hồi sau xem trước | theo ĐK 5, 12, 26 |
| Chờ tính năng khác | AI không dùng bài đã thu hồi (F-06), ghi chú (F-05) | [B] NOT RUN |

## Quyết định cần PO
- Review 08 Q5 đồng ý **nguyên tắc** phân tầng A/B/C và cổng xác nhận; **chưa duyệt văn bản F-07**. PO duyệt từng bản riêng.
- Review 09 (PO) đề nghị hướng: nhãn A/B/C như bảng trên; người rà phân loại là PO hoặc đại diện được chỉ định (rà hành chính, **không** thay xác nhận phương pháp hoặc tâm lý); bài B+C cần cả hai phạm vi; B/C thiếu người thì giữ nháp. Đây là hướng để soạn, **chưa duyệt văn bản**; chưa bố trí người thật, Agent không tự chỉ định.
- Chờ PO: tên nhãn phương pháp và danh sách đóng; phân nhóm thực tế của bài (danh sách bài theo nhóm ở `design/knowledge-management-model.md`); ai là người rà chuyên môn đầu tiên (hiện chưa có); CH-05 mô hình tri thức tối thiểu.
- [30 giây] chỉ là giả định cho màn đã mở, không tạo quyền truy cập mới.
- **Q11:** xác nhận hướng đang viết (danh mục A duyệt trước), hoặc chọn H, chặt, Q11' ở mục So sánh.
- **Danh mục A:** duyệt từng loại DMA-1..4; giữ hay bỏ DMA-5 (kb-004 phụ thuộc loại này). Khi danh mục đổi, bài đã duyệt theo bản cũ có phải rà lại không: chưa có đề xuất.
- **Q12:** xác nhận ĐK 37, gồm vế 404 chung sau hủy duyệt.
- **Q14:** xác nhận ĐK 38, 39. Ai giữ vai chuyên môn là việc phân công riêng của PO.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (wireframe KM ở `prototype/km-admin.html`, chưa phải bản mẫu tính năng)
- [x] Rà soát độc lập bản 5: R-12 CẦN SỬA, R-13 ĐƯỢC
- [ ] Rà delta bản 7 và 8: R-20 CẦN SỬA; R-23 xác nhận hết hai câu trái nhau, còn hai lỗi nhẹ
- [ ] Rà delta bản 9 (mục "Thay đổi bản 9"): chưa; người sửa đã tự kiểm, không thay rà độc lập
- [x] Rà delta bản 6 (ĐK 27–35): R-14 CẦN SỬA (5 Nặng), sửa, R-15 ĐƯỢC (0 Nặng)
- [ ] PO duyệt (chưa)

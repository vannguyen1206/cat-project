# R-18 · Rà delta đặc tả theo Review 10 (F-07 ĐK 36–37, mục "Bổ sung Review 10" của F-02..F-14, CH-06 bản 2)

**Người lập:** reviewer AI độc lập (không phải duyệt của PO). Chỉ đọc; không sửa tệp nguồn. Ngày 2026-12-21. Gốc: `/mnt/project-files/cat-design/docs/`.
**Phạm vi:** đúng delta: (1) `features/F-07*.md` ĐK 36–37 và header bản 7; (2) mục "## Bổ sung Review 10" cuối F-02, 03, 04, 05, 06, 08, 09, 10, 11, 12, 13, 14 (danh sách ĐK ở R-16a, R-16b); (3) `changes/CH-06-*.md` bản 2. Yêu cầu gốc: `changes/lich-su-review/CAT_Review_10_Tong_hop.md` Phần II mục 2–4. Không rà lại toàn bộ.

## Verdict: **CẦN SỬA**
Không có Nghiêm trọng. Có **3 Nặng** (R18-01, R18-02, R18-03), đều sửa nhanh bằng chỉnh chữ/đổi nhãn, không cần PO quyết thêm. Sau khi sửa 3 điểm này có thể coi delta đủ điều kiện trình theo nhóm (không bắt chờ Golden Dataset).

## Kết quả theo 6 câu hỏi
| Câu | Kết quả |
|---|---|
| a) Mâu thuẫn ĐK mới/cũ | Phần lớn không mâu thuẫn. Cặp bạn nêu: **F-12 ĐK 19 vs ĐK 5/12(d)/F-13 ĐK 18: có mâu thuẫn một phần (R18-01)**. F-06 ĐK 28 vs F-14: khớp (F-14 ĐK 18 cuối nêu rõ hỗ trợ an toàn dùng được ở cả ba tình huống). F-14 ĐK 19 vs F-06 ĐK 20: **không xung đột** (ĐK 19 cuối tách giữ chỗ lượt người dùng với giữ chỗ ngân sách; đọc kèm F-06 ĐK 3, 16(b): lượt không trừ khi mất kết nối, chi vẫn ghi). F-07 ĐK 37 vs ĐK 4/16/34/31: **nhất quán về nội dung**, chỉ còn lệch chữ ở ĐK 4/16 (R18-05). F-07 ĐK 36 vs ĐK 0/3/25/30: **nhất quán với ĐK 3/25/30**; ĐK 0 chưa có chữ "trừ danh mục A" (R18-05). Mâu thuẫn khác: R18-04, R18-06. |
| b) Trùng số, tham chiếu sai | **Không trùng số** trong các mục mới (F-02 49; F-03 26–28; F-04 29; F-05 24–26; F-06 28–32; F-08 31–36; F-09 22–25; F-10 19–21; F-11 20–22; F-12 15–19; F-13 15–19; F-14 18–19; F-07 36–37), đều nối tiếp số lớn nhất trước đó. Trùng số có sẵn, không do delta: F-06 hai ĐK 24; F-13 hai mục 9 (R-16 đã ghi nhận, ĐK mới không dùng số trùng). Tham chiếu sai: F-13 ĐK 15 (R18-06); F-02 ĐK 49 dùng "phần A/phần B" chưa định nghĩa trong F-02 (Nhẹ). Các tham chiếu F-12 ĐK 5/12/13, F-13 ĐK 5/5b/18, F-02 ĐK 39/46/47, F-06 ĐK 2(c)/3/15/16/17/20/22/26, F-14 ĐK 4/8/15/17, F-07 ĐK 19, D8-13 đã đối chiếu: đúng. |
| c) Ghi như PO đã duyệt; giải pháp kỹ thuật/vendor/vai mới | Không có vendor, dịch vụ mới, vai mới. Không có câu "PO đã duyệt/quyết" nào, **trừ một chỗ**: F-13 ĐK 17 "ngoại lệ **đã được PO duyệt riêng** (mục 12)" trong khi F-13 mục 12 ghi "danh mục ngoại lệ chờ PO" (R18-03). Chi tiết kỹ thuật lệch nhẹ: F-03 ĐK 26 "mã trạng thái" (Nhẹ). Các chỗ khác ghi "Dev quyết" đúng. |
| d) F-01 bị sửa? | **Không.** md5 hiện tại `c0fa9d1d609bfe2d25ed24676f9ff1ad` (khớp), mtime 2026-12-20 16:22, sớm hơn mọi tệp delta. |
| e) [B]/[Đ] đánh dấu | Đa số đúng: F-03 28, F-04 29, F-05 26, F-06 32, F-08 36, F-09 25, F-12 19, F-13 18, F-14 19 là [B]; F-13 17, 19 ghi rõ vế [B]. Còn **[S] thực ra phụ thuộc quyết định chưa chốt**: F-09 ĐK 22 và F-02 ĐK 49 (CH-03) (R18-02); F-08 ĐK 34 (quy tắc chuẩn hóa) (R18-07); F-06 ĐK 28 (bộ cụm thử chưa duyệt) (R18-08). |
| f) CH-06 sửa F-01? | **Không.** CH-06 bản 2 ghi rõ "không sửa F-01", chỉ đề xuất; không có ĐK nào chèn vào F-01. Chỉ thiếu liên hệ F-14 (R18-09). |

## Danh sách Nghiêm trọng / Nặng

**Nghiêm trọng: không có.**

### R18-01 · Nặng · F-12 ĐK 19 (và bảng T7) mâu thuẫn F-13 "Không bao gồm", F-13 ĐK 18, F-12 ĐK 13, F-05 ĐK 25
- **Vị trí:** `features/F-12-bao-cao-kiem-duyet.md`, mục "Bổ sung Review 10", ĐK 19; bảng T7 cột "Lối xử lý dữ liệu".
- **Trích:** ĐK 19 "U2 gửi yêu cầu xử lý dữ liệu của mình (**xóa/xuất** theo F-13)" và kết quả "gửi được yêu cầu xử lý dữ liệu của chính mình".
- **Lý do:** (1) F-13 "Không bao gồm": "xuất dữ liệu (không trong pilot)"; F-05 ĐK 25: "Pilot không có đường xuất ghi chú cho ai". (2) F-13 ĐK 18 ghi "Không quyết đường xóa" cho tài khoản bị khóa, F-12 ĐK 13 ghi "chưa có đường xóa cho tài khoản đang bị khóa, chờ #35". Kết quả quan sát ở ĐK 19 viết như đường đó đã tồn tại. (3) F-12 mục 8 (cũ) còn viết "Vẫn có lối yêu cầu xử lý quyền dữ liệu... sau xác minh" không điều kiện, ĐK 19 nối tiếp mâu thuẫn này thay vì làm rõ. Tuy ĐK 19 mang nhãn [B], ca viết ra sẽ có oracle sai nếu Dev/QA dựa vào đó.
- **Cách sửa:** bỏ chữ "xuất"; đổi "gửi được yêu cầu xử lý dữ liệu" thành kết quả có điều kiện: "nếu PO chọn đường (#35, F-13 ĐK 18) thì gửi được; nếu chưa chọn thì màn nêu hướng hỗ trợ, không tạo bản ghi yêu cầu"; thêm câu "không quyết đường xóa ở ĐK này" như F-13 ĐK 18; sửa T7 tương tự.

### R18-02 · Nặng · F-09 ĐK 22 và F-02 ĐK 49 là [S] nhưng vế "hỏi tiếp" phụ thuộc CH-03 chưa quyết
- **Vị trí:** `F-09` ĐK 22 (Hành động "bấm hỏi tiếp bằng câu nháp"; Kết quả "hỏi tiếp chỉ mang nội dung từng kết quả riêng lẻ... không kèm nội dung đối chiếu"); `F-02` ĐK 49 ("mở Tổng quan và hỏi tiếp... thao tác cần đối chiếu dừng, báo 'cần cho phép đối chiếu'").
- **Lý do:** hành vi gửi AI từ Tổng quan/đối chiếu chính là nội dung CH-03 (Review 10 mục 2 Nhóm 1: chưa duyệt; F-09 tự ghi "Chờ: CH-03"). Chỉ phần "nguồn phù hợp" được gắn [B], còn bước hỏi tiếp và oracle "mang gì / không mang gì" ghi [S]. Dev sẽ coi đây là hành vi đã chốt. Phần độc lập (thu hồi riêng quyền Đối chiếu thì Tổng quan ngừng hiện, chỉ còn lời mời bật lại; câu nháp còn nguyên, chỉ chủ thấy, không tự gửi; chiều ngược lại "chỉ có phần B thì không gửi AI") thì không phụ thuộc CH-03 và đủ [S].
- **Cách sửa:** tách mỗi ĐK làm hai vế: (a) [S] phần Đối chiếu/Tổng quan/câu nháp/không tự gửi; (b) [B, chờ CH-03] vế "hỏi tiếp" và nội dung gói gửi AI. Ghi rõ nếu CH-03 đổi thì (b) đổi theo.

### R18-03 · Nặng · F-13 ĐK 17 ghi ngoại lệ "đã được PO duyệt riêng" trong khi chưa có
- **Vị trí:** `F-13` ĐK 17, câu Kết quả: "xử lý theo REQ-18/23 và ngoại lệ **đã được PO duyệt riêng** (mục 12)".
- **Lý do:** F-13 mục 12 ghi "Agent không tự duyệt ngoại lệ; danh mục ngoại lệ chờ PO". Câu trên đọc như ngoại lệ đã tồn tại, vi phạm nguyên tắc không ghi như PO đã quyết. Ca là [S] nên oracle sẽ dựa vào ngoại lệ không có.
- **Cách sửa:** đổi thành "ngoại lệ **nếu và khi** PO duyệt riêng (mục 12, đang chờ PO); chưa có ngoại lệ thì không có ngoại lệ nào được áp dụng". Đưa vế này vào phần [B] của ĐK 17.

## Trung bình (không chặn, nên sửa trong cùng lượt)
- **R18-04 · Trung bình · F-04 ĐK 29 vs F-10 ĐK 9/mục 10/ĐK 19.** F-10 ĐK 9 và mục 10 ghi chuyên gia tạm ngưng "không nhận phản hồi mới" (từ chối). F-04 ĐK 29 Kết quả viết phản hồi mới "không mang nhãn vai" (tức vẫn đăng được) trong khi dòng "Chờ PO" hỏi đúng câu "đăng như người dùng thường hay bị từ chối hoàn toàn". F-10 ĐK 19 [S] lại nói "không phản hồi mới có nhãn vai" (mơ hồ giữa hai nhánh). Sửa: ghi hai nhánh trong cả ba chỗ, oracle chỉ khẳng định phần chung "không có nhãn vai chuyên gia, không quyền/hồ sơ/lịch mới"; hạ F-10 ĐK 19 vế phản hồi mới sang [B].
- **R18-05 · Trung bình · F-07: chữ cũ chưa đọc kèm ĐK 36/37.** ĐK 37 tự ghi "đọc kèm ĐK 4 và 16", nhưng ĐK 4 và 16 vẫn nguyên văn "mọi lần dùng mới dùng v2" (sai với kênh AI khi v2 chỉ đọc). ĐK 0 vẫn viết "chưa có [người rà phân loại] thì bài giữ nháp" không loại trừ danh mục A của ĐK 36(a); ĐK 36 không có câu "đọc kèm ĐK 0/3". Ngoài ra danh mục loại A "do PO duyệt" chưa tồn tại nên ĐK 36(a) chưa áp dụng được; ĐK 36(d) "chưa chọn thì áp (a)–(c)" nên ghi rõ "chưa có danh mục được duyệt thì mọi bài là ngoài danh mục: cần người rà, nếu chưa có thì giữ nháp". ĐK 37 còn thêm quy tắc mới ngoài Review 10 ("hủy duyệt/thu hồi v2 không tự đưa v1 trở lại"), đã ghi PO xác nhận; nên gắn [Đ] riêng cho câu này. Sửa: thêm một câu tham chiếu ở ĐK 0, 3, 4, 16 (không đổi nghĩa), và câu mặc định ở ĐK 36(d). Header ghi bản 7 đúng, F-07 ĐK 36/37 không trùng số.
- **R18-06 · Trung bình · F-13 ĐK 15 tham chiếu sai.** "cùng một thông báo như ĐK 8 của F-02": F-02 ĐK 8 là Đăng xuất (phiên thiết bị khác không đổi), không định nghĩa thông báo "sai mật khẩu". Nguồn đúng là F-13 ĐK 5 ("đăng nhập lại như sai mật khẩu") và F-02 ĐK 28 (S-27 khi phiên không còn). Sửa tham chiếu.
- **R18-07 · Trung bình · F-08 ĐK 34 [S] ngầm giả định quy tắc chuẩn hóa chưa chốt.** Hành động: nhập "có dấu và đã bỏ dấu" như "hai cách viết khác nhau nhưng cùng dạng chuẩn hóa", nhưng việc bỏ dấu/Đ/Y cho cùng dạng chuẩn hóa là đúng điều ĐK 36 [B] ghi chờ chuyên môn. Sửa: chỉ giữ oracle quan hệ ("cùng dạng chuẩn hóa thì cùng kết quả; tên gốc không bị ghi đè; trường chuẩn hóa riêng nêu quy tắc"), bỏ khẳng định hai cách viết trên cùng dạng chuẩn hóa, hoặc gắn [B].
- **R18-08 · Trung bình · F-06 ĐK 28 [S] dựa vào "cụm đáng lo thử do PO/chuyên môn duyệt".** Bộ cụm chưa tồn tại; điểm [Đ] "lần gửi bị chặn vẫn là lần gửi để kiểm tại chỗ" đã ghi chờ PO là đúng, nhưng nên tách ca 28a..28c (S-25 hiện ở 0 lượt/0 ngân sách/AI lỗi, không đổi bộ đếm, không chi, không gọi ngoài; đủ [S] với cụm giả) khỏi vế phát hiện cụm (chờ bộ cụm và PO).
- **R18-09 · Trung bình · CH-06 bản 2 thiếu liên hệ F-14 và có va chạm F-14 ĐK 4.** Review 10 mục 2 Nhóm 1 yêu cầu trình CH-06 "và F-14 liên quan". CH-06 không nhắc F-14. F-14 ĐK 4 quy định sự kiện đo "không nội dung hay mã bài", trong khi CH-06 đo lượt theo "bài + phiên bản". Sửa: thêm mục nêu rõ số lượt Hữu ích là dữ liệu tổng hợp riêng (không phải sự kiện đo F-14 ĐK 4), hoặc nêu F-14 ĐK 4 cần ngoại lệ; PO quyết. CH-06 phù hợp ở các điểm khác (không sửa F-01; hành vi 1–7 đủ so với Review 10; B2-01-05 nối F-07 ĐK 16, 32, 37; B2-01-08 không cần CH; không ghi PO đã duyệt). Lưu ý CH-06 dẫn F-07 ĐK 37 là đề xuất chưa duyệt; nên ghi "nếu PO xác nhận ĐK 37".
- **R18-10 · Trung bình · F-13 ĐK 19 "Cấm: giữ bản xem riêng cho quản trị" tuyệt đối** trong khi F-12 mục 11, bảng T1/T4 và F-13 mục 12 vẫn để ngỏ "bản giữ theo ngoại lệ PO duyệt". Sửa: "trừ ngoại lệ PO duyệt riêng (mục 12); chưa có thì cấm".

## Nhẹ (tối đa 5)
1. F-02 ĐK 49 dùng "phần A / phần B" nhưng F-02 không định danh hai phần này; thêm chú thích ngắn hoặc dùng tên quyền.
2. F-03 ĐK 26 "cùng mã trạng thái như mã không có": hơi sát cách làm; đổi thành "cùng kết quả quan sát được".
3. F-12 ĐK 16 và 15 mang [S] nhưng điều kiện nền ([10..500], khách báo cáo cần tài khoản) vẫn [Đ chờ PO]; nên ghi [S] "nếu PO xác nhận", có sẵn câu "đổi qua CH" nhưng nhãn chưa phản ánh.
4. F-07 ĐK 36/37 mang nhãn [S] trong khi tiêu đề ghi "đề xuất [Đ]"; thống nhất nhãn (đề xuất: [S] cho hành vi kiểm được, ghi "[Đ]" ở câu chờ PO).
5. F-06 vẫn có hai ĐK cùng số 24 (có sẵn, R-16b đã ghi); chưa sửa vì ngoài delta nhưng nên đánh số lại khi sửa thân.

## Ghi chú bàn giao
- Delta không thêm vai, vendor, dịch vụ hay giải pháp kỹ thuật; mọi chỗ thực thi ghi "Dev quyết".
- Các điểm PO còn phải xác nhận đã được gom đúng ở R-16a mục 3 và R-16b mục 3; không có điểm nào được viết như đã chốt ngoài R18-03.
- Không chạy phần mềm; mọi ca NOT RUN. Báo cáo này không thay duyệt của PO.

# R-17 · Quan sát bản mẫu luồng UX01..UX07

**Trạng thái:** ghi nhận của tác tử AI (không phải người). Bản mẫu dùng dữ liệu giả, không phải phần mềm thật. Không phải duyệt nghiệp vụ. Mọi nhãn "ĐỀ XUẤT, chưa có trong pilot" trên màn là điểm chưa có trong đặc tả, chưa được PO duyệt.

**Tệp:** `prototype/ux-luong/index.html` (+ `app.js`, `style.css`), `prototype/tests/ux-luong.cjs`, ảnh `prototype/screens/ux-luong/*.png`, kết quả tự động `prototype/screens/ux-luong/ket-qua-kiem-tu-dong.json`. Chạy: `cd prototype/tests && node ux-luong.cjs`.

## 1. Kết quả kiểm tự động (tách riêng, KHÔNG thay cho quan sát)
Lần chạy cuối: **116 đạt, 0 trượt** (gồm cả hai cỡ: desktop 1280 và mobile 390; mỗi cỡ 58 kiểm). Kiểm văn bản/trạng thái DOM, không kiểm đẹp xấu. Gồm: một điểm bắt đầu, 7 luồng, 6 vai, nút đặt lại; mã bước đúng ở mọi bước × nhánh × vai × trạng thái; không tràn ngang với văn bản dài (mọi tổ hợp); trạng thái rỗng/lỗi/mất quyền/hết phiên cho cả 7 luồng; logic từng nhánh (UX01 a/b, UX02 a-d, UX03 a/b, UX04 ba vai và ba nhánh, UX05 a/b, UX06 ba nhánh, UX07 hai nhánh); không gọi mạng; không lỗi console.
Giới hạn: test do cùng tác tử viết, chỉ khẳng định điều tác tử đã nghĩ tới. Không có người dùng, trình đọc màn hình hay máy thật.

## 2. Bảng quan sát bằng mắt
"AI-đã xem" = tác tử AI đã mở ảnh bằng công cụ đọc ảnh và mô tả điều nhìn thấy. Chưa có người nào xem.
Ký hiệu cột "lần xem": **L1** = xem ở lần chụp đầu (trước khi sửa CSS); **L2** = xem lại sau sửa.

| Màn / mã bước | Ai quan sát | Quan sát thấy | Lỗi bố cục | Chưa kiểm tra |
|---|---|---|---|---|
| HOME (điểm bắt đầu), desk + phone | AI-đã xem (L1; phone chỉ L1) | 7 thẻ luồng, mô tả nhãn ĐỀ XUẤT, thanh vai. Desk: nút "Điểm bắt đầu" rơi xuống dòng riêng, hơi lệch | Phone: tiêu đề sticky cao khoảng 280 px chiếm 1/3 màn và đè lên nội dung trong ảnh. Đã sửa (bỏ sticky ở ≤480 px, gom hai nút một hàng). Mã "UX0n" trong thẻ phone bị kéo giãn hết bề ngang: đã sửa (chưa xem lại ảnh HOME sau sửa) | HOME phone sau sửa |
| UX01-S2 cổng đăng nhập, desk+phone | AI-đã xem (L1) | Banner "Chưa gửi gì", đích đã giữ, mã bước rõ | Không thấy | Trạng thái lỗi/rỗng của màn này (chỉ test chữ) |
| UX01-S3 nhánh b (đổi quyền), desk+phone | AI-đã xem (L1 desk, L1+L2 phone) | Khung đỏ "Chủ đề đã đổi quyền", nhãn "Đã chuyển Riêng tư", "Không gửi gì thay bạn", nút lối thoát | Phone L1: sticky đè nội dung (đã sửa, L2 ổn) | |
| UX01-S4 soạn (nhánh a), desk+phone | AI-đã xem (L1) | Vùng Cộng đồng nền kem, "Số bài đã gửi 0 / Chưa gửi" | Nút "Bước sau" bị gạch ngang khi khóa, khó đọc (đã sửa CSS, chưa xem lại ảnh này) | |
| UX01-S4 hết phiên, desk+phone | AI-đã xem (L1) | Khung hết phiên, nhãn "Hết phiên", nhãn ĐỀ XUẤT cho quy tắc chung | Khung nói "chữ đang soạn được giữ" nhưng không hiện chữ đó: chưa đúng với lời hứa (chưa sửa) | |
| UX02-S5 nhánh c (nguồn mất quyền), desk+phone | AI-đã xem (L1 desk, L1+L2 phone) | Nguồn che, còn chữ tự viết. L1: nói "câu trả lời giữ lại" mà không hiển thị | Thiếu nội dung (đã sửa, L2 phone thấy câu trả lời đã lưu + nguồn che) | |
| UX03-S2 gói + văn bản dài, desk+phone | AI-đã xem (L1) | Tên gói dài xuống dòng đúng, không tràn; điều kiện tiền trả cho ai, hủy, hỏi tiếp đủ | Không thấy | Tên chuyên gia dài ở S1; email dài ở UX06-S2 chưa chụp, chưa xem (chỉ test không tràn ngang) |
| UX03-S3 nhánh b (gói đổi), desk+phone | AI-đã xem (L1 phone; L1+L2 desk) | Banner "Gói vừa đổi", so v1/v2, nút xác nhận khóa kèm chữ giải thích | Gạch ngang trên nút khóa (đã sửa, L2 desk ổn) | |
| UX04-S1 U1 / E1 / U2 (10:59), desk+phone | AI-đã xem (L1) | Ba vai khác nhau thấy: U1 cam kết v1 + hạn; E1 thêm "Đầu ra còn thiếu 0/2"; U2 chỉ "Không có gì để hiển thị". Nhãn ĐỀ XUẤT cho quy tắc 10:59/11:00/11:01 | Không thấy | Ảnh 11:00 và 11:01 (chỉ test chữ) |
| UX04-S2 nợ bài (U1) / giao đủ (A1) / ngưng (E1), desk+phone | AI-đã xem (L1) | "Đã gửi, chưa đủ nghĩa vụ" + "Nộp trễ 1 giờ"; "Đã giao đủ"; "Chuyên gia tạm ngưng", nút Nộp bài khóa | Gạch ngang nút khóa (đã sửa, chưa xem lại) | Chế độ E1 nợ bài có nút nộp bổ sung chưa chụp |
| UX04-S3 U1 gửi hai lần, desk+phone | AI-đã xem (L1) | "Số lần bấm 2, số vụ việc 1, mốc 11:01 07/01, VV-0001"; nhãn ĐỀ XUẤT cho màn phản ánh | Không thấy | |
| UX04-S4 A1 / E1 / A1 ngưng, desk+phone | AI-đã xem (L1; A1-ngưng phone L2) | A1 có ba hành động; E1 thấy vụ việc của mình, nút Duyệt khóa + chữ giải thích; ngưng: nút yêu cầu bổ sung khóa, câu "không tuyên bố CAT đã hoàn tiền" | L1: nhánh ngưng mang nhãn "Đã yêu cầu chuyên gia bổ sung" từ nhánh khác (lỗi logic dữ liệu, đã sửa, L2 thấy "Đang chờ xử lý") | Vai U1 và U2 ở S4 chưa chụp |
| UX05-S3 nhánh b (một admin), desk+phone | AI-đã xem (L1) | "Chưa thể duyệt", "Điểm PO cần quyết", nút Duyệt khóa | Gạch ngang (đã sửa) | UX05-S1, S2 chưa chụp |
| UX05-S4 thu hồi, desk+phone | AI-đã xem (L1) | Nhãn "Đã thu hồi", nút khóa, nhãn ĐỀ XUẤT | Nút "Thu hồi nguồn" khóa bị nhạt + gạch, độ tương phản thấp (đã bỏ gạch, chưa xem lại) | |
| UX06-S1 liên kết cũ, desk+phone | AI-đã xem (L1) | "Liên kết đã hết hiệu lực / Không còn quyền", không có phiên | Không thấy | Nhánh S1 "bị khóa" bình thường chưa chụp |
| UX06-S3 vụ việc chưa đóng, desk+phone | AI-đã xem (L1) | Banner CON-04, tích xác nhận, nút xóa khóa + nhãn "Đã yêu cầu, vẫn bị khóa" | Nút đỏ khóa nhạt, khó phân biệt "đã gửi" với "chưa được phép" (chưa sửa, ghi nhận) | |
| UX06-S4 A1, desk+phone | AI-đã xem (L1) | "Mở lại quyền" khóa, ghi chú không có đường mở lại, nhãn ĐỀ XUẤT | Không thấy | |
| UX07-S1 hết lượt, desk+phone | AI-đã xem (L1; phone L2) | "còn 0/10 lượt", khung đỏ "Không có câu trả lời", câu hỏi giữ nguyên. L1: câu trả lời cũ hiện ngay trên khung lỗi dễ nhầm là vừa trả lời | Đã đổi nhãn "Trả lời lần hỏi trước" (L2 phone ổn) | Nhánh hết ngân sách chưa chụp |
| UX07-S2 lối ngoài AI, desk+phone | AI-đã xem (L1) | Bốn lối: hỗ trợ, bài viết, chuyên gia, cộng đồng; ĐỀ XUẤT nhắc làm mới | Thẻ "Đọc bài viết/Hỏi chuyên gia/Thảo luận" không phải nút bấm được (chỉ chữ) | |
| Mọi màn trạng thái Rỗng / Lỗi / Mất quyền (ngoài hết phiên UX01-S4) | **chưa kiểm tra** (chưa chụp, chưa xem) | Chỉ có test chữ + vai trò alert | — | Toàn bộ ảnh |
| UX02-S1..S4, UX03-S1/S4/S5, UX05-S1/S2, UX06-S2, UX01-S1 | **chưa kiểm tra** (chưa chụp) | — | — | Toàn bộ |
| Người rà ngoài (chỉ xem) và vai Khách ở mọi luồng | **chưa kiểm tra** bằng mắt | Test chữ: nút thao tác khóa | — | |

## 3. Lỗi thị giác đã thấy và đã sửa (đã chụp lại)
1. Phone: thanh đầu trang dính (sticky) cao ~280 px, che nội dung. Sửa: không dính ở ≤480 px.
2. Nút khóa bị gạch ngang dạng chấm làm chữ khó đọc. Sửa: chỉ giảm độ đậm.
3. Logic: trạng thái vụ việc của nhánh "Nợ bài" rò sang nhánh "ngưng". Sửa: đổi nhánh UX04 đặt lại vụ việc (thêm kiểm UX04-10a).
4. UX02-S5 nhánh c nói giữ câu trả lời nhưng không hiện. Sửa.
5. UX07-S1: câu trả lời lượt trước đứng cạnh thông báo hết lượt. Sửa nhãn.

## 4. Còn tồn tại, chưa sửa
- Phone: khối chọn vai + nhánh + trạng thái chiếm ~450 px trước nội dung (bản mẫu điều khiển, không phải thiết kế sản phẩm); cuộn hơi dài.
- Màn "hết phiên" không hiện chữ đang soạn dù hứa giữ.
- Chưa có ảnh/mắt xem cho các trạng thái rỗng/lỗi/mất quyền và vài bước nêu ở bảng.
- Tương phản màu chưa đo thật; nhãn chữ xanh lục trên nền Riêng tư (4,44:1 theo quy-chuan-ui.md 2.1) chưa xử lý trong bản mẫu (dùng `#176A42` cho nhãn thành công nhưng chưa tính tỉ lệ).

## 5. Điểm cần PO (không tự quyết)
Quy tắc biên 10:59/11:00/11:01; thu hồi nguồn khi chỉ có một admin; người thay thế A1 (A2 chưa bổ nhiệm); quy trình cấp lại quyền sau khóa; màn "phản ánh khi chưa nhận bài"; quy tắc chung hết phiên khi đang soạn. Tất cả đang gắn nhãn ĐỀ XUẤT trên bản mẫu.

---

# Vòng 2 (Review 11, mục D)

**Trạng thái:** ghi nhận của tác tử AI (không phải người). Dữ liệu giả, không phải phần mềm thật, không phải duyệt nghiệp vụ. Mọi màn/quy tắc chưa có trong đặc tả vẫn gắn nhãn "ĐỀ XUẤT". Lịch sử vòng 1 ở trên giữ nguyên; ảnh vòng 1 (bố cục cũ) lưu ở `prototype/screens/ux-luong/vong1-r17/`.

## V2.1 Đã làm
- **Tách lớp thử nghiệm khỏi sản phẩm.** Khung sản phẩm (`#prod`: logo, nhãn dữ liệu giả, tên tài khoản, nội dung màn) không còn chứa chọn vai, nhánh, trạng thái, đặt lại, mã bước, đồng hồ giả. Chúng nằm ở `#lab`: desktop là ngăn bên phải 340 px, thu gọn/mở được; mobile là ngăn kéo dưới, đóng sẵn, mở bằng nút nổi "Thử nghiệm · mã bước". Mã bước vẫn có (trên nút nổi và trong ngăn). Nội dung sản phẩm bắt đầu trong 170 px đầu trang (R-17 ghi ~450 px).
- **3 lỗi R-17:** (1) khối chọn vai cao: hết (đã vào ngăn kéo); (2) hết phiên hiện "Chữ đang soạn của bạn (đã giữ)" kèm nội dung thật (UX01, UX02, UX06, UX07, UX04); (3) nút khóa UX06-S3: "chưa được phép" là nút xám nét đứt kèm dòng lý do "cần tích ô xác nhận"; "đã gửi" là nút xanh có dấu ✓ "Đã gửi yêu cầu xóa" kèm dòng giải thích. Cùng kiểu cho "Đã thu hồi nguồn", "Đã duyệt", "Đã lập lá số", "Đã lưu phiên".
- **R19-5:** (a) UX07-S1 nút Hỏi khóa khi 0/10 hoặc hết ngân sách, kèm lý do; nhãn "Số lần AI đã trả lời trong phiên mẫu · lượt đã dùng" thay dòng dễ hiểu sai; (b) UX05-S4 chỉ nhánh một admin mới có câu "Chỉ có một admin…", nhánh có người xác nhận thứ hai có câu riêng (ĐỀ XUẤT); (c) mốc tiếp nhận vụ việc lấy từ đồng hồ giả đã chọn (10:59/11:00/11:01), không gán cứng.
- **Trạng thái mới** ở mọi luồng: hết lượt AI, hết ngân sách AI, thao tác đồng thời (bảng bên A/bên B, nhãn ĐỀ XUẤT, nút tải lại). Màn không dùng AI nói rõ "không bị ảnh hưởng".
- **Vai:** Khách ở màn cần đăng nhập thấy cổng đăng nhập (bấm đăng nhập thì ở lại đúng màn); Người rà ngoài thấy mọi màn × nhánh ở chế độ chỉ xem (mọi điều khiển khóa); E1/A1/U2/Khách không đọc được lá số và ghi chú riêng ở UX02/UX08 (trước đây E1, A1 vào được UX02: đã sửa).
- **UX04:** đồng hồ 10:59/11:00/11:01 chuyển sang lớp thử nghiệm; thêm nhánh "Chưa gặp chuyên gia (vắng mặt)" với màn "Phản ánh khi chưa gặp/chưa nhận bài" (ĐỀ XUẤT), loại phản ánh, danh sách CAT làm/không làm (không tự hoàn tiền).
- **UX08 mới** (6 bước, 6 nhánh: bình thường, nguồn mất quyền, phiên đã xóa, hai lá số, đổi phương pháp, thiếu giờ sinh); mỗi nhánh có khối "Bạn còn làm được". Hai lá số: lá số B ghi là dữ liệu người thứ ba (ĐỀ XUẤT). Đổi phương pháp: bắt chọn rõ, không trộn.
- Sửa lỗi thị giác thấy ở vòng này: cột "Đoạn" bị ngắt chữ ở UX05-S2; email dài bị cắt trong ô (UX06-S2): nay xuống dòng; nhãn ĐỀ XUẤT trong đoạn chữ ở UX04-S4 lẻ dòng; UX04 vắng mặt (E1/U1) thiếu nút đi tiếp; UX08 hết lượt thiếu thông báo; ô chọn phương pháp bị cắt chữ; email trống cho Khách ở UX06-S2.

## V2.2 Kết quả kiểm tự động (tách riêng, KHÔNG thay cho quan sát)
Chạy: `cd prototype/tests && node ux-luong.cjs`. Lần chạy cuối: **224 đạt, 0 trượt** (mỗi cỡ 112: desktop 1280 và mobile 390). Test cũ giữ: 118 đạt / 118 (kết quả `ket-qua-kiem-tu-dong.json`). Test mới R11: 106 đạt / 106 (`ket-qua-kiem-tu-dong-r11.json`, mã `R11-*`). Test cũ được sửa vì giao diện đổi (không đổi ý nghĩa): bộ lọc bấm qua ngăn thử nghiệm; HOME 8 luồng; UX07-2/UX07-3 (nút Hỏi nay khóa thay vì bấm được rồi báo hết); UX06-5 viết hoa/thường. Giới hạn: do cùng tác tử viết; không có người dùng, trình đọc màn hình, máy thật.

## V2.3 Quan sát bằng mắt (AI đã xem; chưa có người nào xem)
Cách xem: mở ảnh bằng công cụ đọc ảnh. Với mobile, ghép 4 ảnh một tấm rồi xem (độ phân giải đủ đọc chữ, không đủ soi từng điểm ảnh). Ảnh mới ở `prototype/screens/ux-luong/r11/`, ảnh các màn cũ chụp lại ở `prototype/screens/ux-luong/`.

| Màn | Cỡ | Trạng thái xem | Quan sát |
|---|---|---|---|
| HOME | desk, phone | AI đã xem | Desk: lưới 8 thẻ, ngăn thử nghiệm bên phải tách bạch. Phone: tiêu đề gọn (~75 px), thẻ đủ rộng. Nút nổi "Thử nghiệm" trong ảnh chụp cả trang rơi giữa nội dung (do kỹ thuật chụp, khi dùng thật nằm cố định góc dưới) |
| Ngăn kéo thử nghiệm mở (phone) | phone | AI đã xem | Phủ ~78% màn, che nội dung, có "Thu gọn"; nhóm chip dài phải cuộn trong ngăn |
| Sản phẩm sạch, thu gọn ngăn | desk | AI đã xem | Chỉ còn nội dung, nút nổi góc dưới phải; nội dung căn giữa, nhiều khoảng trống |
| UX01-S1 Khách, S3 (hết lượt không ảnh hưởng), S4 hết phiên (có chữ) | phone | AI đã xem | Rõ; hết phiên hiện chữ đang soạn trong khung nét đứt |
| UX01 S2/S3-b/S4 (ảnh cũ chụp lại) | phone | AI đã xem | Không chồng lấn, gọn hơn vòng 1 |
| UX02-S1 Khách (cổng), S1..S5 U1, S4 hết phiên, S4 mất quyền, S5 nguồn mất quyền | phone | AI đã xem | Nội dung riêng không lộ cho Khách; hết phiên giữ ghi chú |
| UX03-S1 (tên dài), S2 rỗng, S3, S4, S5, đồng thời | phone | AI đã xem | Tên 60+ ký tự xuống dòng, không tràn. UX03-S5 hiện "Gói ghi nhận: chưa có" khi nhảy thẳng tới bước này (lệch logic khi không đi qua xác nhận) |
| UX04-S1 10:59/11:00/11:01, đồng thời, vắng mặt | phone | AI đã xem | Ba dòng trạng thái khác nhau, nhãn ĐỀ XUẤT; đồng hồ giả không còn trong sản phẩm |
| UX04-S2 lỗi, vắng mặt (E1, U1), nợ bài E1 tên dài | phone | AI đã xem | Nút "Nộp bài" khóa nét đứt + lý do; U1 có "Phản ánh vấn đề này" |
| UX04-S3 11:00, Ngoài chỉ xem, Khách, vắng mặt, gửi hai lần | phone | AI đã xem | Form phản ánh đủ; ngoài chỉ xem khóa nút; Khách thấy cổng đăng nhập. Phản ánh 10:59 vẫn cho gửi (quy tắc chờ PO) |
| UX04-S4 vắng A1, A1, E1, sus-A1 | phone | AI đã xem | E1 thấy "Duyệt vụ việc" khóa; nhãn ĐỀ XUẤT riêng dòng |
| UX05-S1, S2, S2 hết phiên, S3-b, S4 | phone | AI đã xem (S3-b, S4: ảnh vòng 2 chỉ xem ở dạng ghép) | Bảng v1/v2 không còn ngắt chữ cột "Đoạn" |
| UX06-S1, S2 (U1, Khách, email dài), S3 trước/sau, S4 | phone | AI đã xem | Phân biệt "chưa được phép" (xám, đỏ nhạt nét đứt) với "đã gửi" (xanh, dấu ✓) rõ; email dài hiện đủ |
| UX07-S1 hết lượt, hết lượt (ảnh trạng thái), hết ngân sách, đồng thời, S2 | phone | AI đã xem | Nút Hỏi khóa + lý do; câu hỏi giữ. UX07-S2 thẻ "Đọc bài viết/Hỏi chuyên gia/Thảo luận" vẫn là chữ, không bấm được (tồn tại từ vòng 1) |
| UX08 S1..S6 × 6 nhánh (ảnh cần thiết), Ngoài chỉ xem, hết lượt, đồng thời | phone | AI đã xem | Từng nhánh nêu đúng tình huống; "Bạn còn làm được" là danh sách chữ, KHÔNG phải nút bấm |
| UX05/UX06/UX04/UX08 các ảnh **desktop** của vòng 2 | desk | **chưa xem** (chỉ xem HOME, UX08-S5-đổi phương pháp, màn sản phẩm sạch) | Bố cục desktop dùng chung CSS với mobile, dự kiến ổn nhưng chưa xác nhận bằng mắt |

Số ảnh: tạo mới 148 ảnh vòng 2 (`r11/`, 74 mỗi cỡ) + 52 ảnh màn cũ chụp lại. Đã xem trực tiếp: 3 ảnh desktop riêng lẻ + 1 ảnh phone HOME riêng lẻ + khoảng 72 ảnh phone (lần xem đầu) và 24 ảnh phone chụp lại sau sửa (qua ảnh ghép 4). Chưa xem: phần lớn ảnh desktop (khoảng 95 ảnh), một số ảnh phone cũ (UX03-S2/S3, UX04-S1..S2 U1/U2/ok, UX05-S3/S4 ở bản chụp lại).

## V2.4 Đánh giá trải nghiệm ngắn từng luồng (AI, không phải người dùng)
- **UX01:** hiểu được "chưa gửi gì", đích giữ; mất quyền có lối thoát. Ổn.
- **UX02:** Khách bị dẫn đăng nhập đúng chỗ; kết quả/hỏi/lưu rõ. Nhánh nguồn mất quyền giải thích đủ.
- **UX03:** điều kiện trước khi đặt rõ; bước 5 lệch nếu nhảy bước (chỉ do điều khiển thử nghiệm).
- **UX04:** nhánh vắng mặt cho thấy khách vẫn phản ánh được; người dùng biết CAT không tự hoàn tiền. Mốc biên chưa chốt thể hiện đúng là chờ PO.
- **UX05:** quản trị hiểu vì sao Duyệt khóa. Bảng so sánh sơ sài nhưng đọc được.
- **UX06:** khác biệt "đã gửi"/"chưa được phép" rõ, đây là lỗi R-17 đã khắc phục bằng mắt.
- **UX07:** người dùng hiểu lý do không hỏi được, có bốn lối khác (nhưng ba lối chỉ là chữ).
- **UX08:** hành trình liền mạch; ở mỗi nhánh có "Bạn còn làm được". Điểm yếu: danh sách đó không bấm được, người dùng thật có thể thắc mắc "làm bằng cách nào".

## V2.5 Còn tồn tại / chưa kiểm tra
- Danh sách "Bạn còn làm được" (UX08) và thẻ UX07-S2 là chữ, không phải nút.
- Nút nổi "Thử nghiệm" có thể che dòng cuối khi cuộn trên mobile (đã chừa 80 px đệm đáy, chưa thử trên máy thật).
- Ảnh desktop vòng 2 chưa xem bằng mắt (xem V2.3).
- Chưa đo tương phản thật (nhãn nút khóa mới `#4A4F5E` trên `#E6E7EC`, chữ xanh `#14583A` trên `#E7F4EC` chỉ ước lượng bằng mắt). Chưa có kiểm bằng trình đọc màn hình, bàn phím thật, máy thật, người dùng thật. Chưa kiểm hướng ngang, chữ phóng to hệ thống.
- Quy tắc thao tác đồng thời, hết phiên khi đang soạn, người thay thế A1, quy tắc biên 11:00, thu hồi đơn phương, dữ liệu người thứ ba (lá số B), phản ánh khi chưa gặp chuyên gia: đều là ĐỀ XUẤT, cần PO; bản mẫu chỉ minh họa.
- Các màn UX08 không có mặt trong đặc tả UI hiện hành (`docs/design/ui/*.md`); chưa đưa vào ma trận hành động (ngoài phạm vi tệp được sửa).

# Vòng 3 (Review 12)

**Trạng thái:** ghi nhận của tác tử AI (không phải người). Dữ liệu giả, không phải phần mềm thật. **Không phải duyệt của PO**: nhãn "YÊU CẦU PO (mục 0)" chỉ đánh dấu chỉ đạo "đặt lịch trước, mua gói sau"; mọi mốc giờ, hạn, trần và bước có phí vẫn gắn "ĐỀ XUẤT, chưa có trong pilot". Lịch sử vòng 1 và vòng 2 ở trên giữ nguyên. Ảnh vòng này ở `prototype/screens/ux-luong/r12/`; bộ trình PO ở `prototype/screens/ux-luong/trinh-po/` (32 ảnh + `MUC-LUC.md`); kiểm kê 252 ảnh cũ ở `prototype/screens/ux-luong/KHO-ANH.md`; nhật ký ảnh đã xem ở `docs/reviews/R-22-nhat-ky-anh-ux.md`.

## V3.1 Đã làm
- **Sửa các lỗi còn lại ở V2.5:** thẻ UX07-S2 (5 thẻ) và mọi mục "Bạn còn làm được" ở UX08 thành nút có tác dụng (kiểm tự động bấm từng nút, phát hiện và bỏ 5 nút không có tác dụng); đệm đáy cho nút nổi tăng lên 112 px + vùng an toàn, kiểm cuộn cuối ở mọi bước; nhảy thẳng UX03-S5 qua bảng thử nghiệm tạo dữ liệu nền, không còn báo "chưa có" sai; trạng thái "Chưa gửi" / "Đã gửi" cho bài, báo cáo, phiếu hỗ trợ; hết phiên che nội dung nháp, đăng nhập lại đúng tài khoản thì khôi phục, tài khoản khác không thấy nháp; công cụ đổi vai vẫn chỉ ở bảng thử nghiệm.
- **UX03 viết lại theo luồng PO:** 7 bước (điểm vào → gửi yêu cầu → chuyên gia xem xét → đề nghị có so sánh → giữ chỗ/hoàn tất → Lịch của tôi theo vai → chia sẻ). Năm lối vào (hồ sơ, danh mục gói, cộng đồng, liên kết cũ, đặt lại) đều không có nút Mua trước đồng thuận. Pilot 0 đồng: một nút "Đồng ý và xác nhận miễn phí", không giao dịch. Nhánh có phí: MÔ PHỎNG + ĐỀ XUẤT. 11 nhánh: pilot 0 đồng, có phí, hỏi làm rõ, từ chối, đổi giờ/gói (vô hiệu đề nghị cũ), hai khách tranh giờ cuối, mua muộn/chưa rõ (chờ đối soát), quá hạn đề nghị, chuyên gia ngưng, hết năng lực trả bài, bị đòi đặt cọc. Giờ tuyệt đối, giờ Việt Nam; ví dụ 19:00 Thứ Sáu 08/01/2027, chuẩn bị 4 giờ, hạn đề nghị 15:00 (0 đồng) / 14:45 (có phí). Lịch của tôi tách "Đề nghị" / "Lịch đã xác nhận"; chuyên gia "Cần phản hồi / Lịch sắp tới / Bài cần giao"; điều phối có hàng việc.
- **UX04 theo mục 4.2–4.3:** bảng bốn trục (buổi hẹn, bàn giao, tiền, vụ việc), mốc 11/03/2027 10:59 / 11:00 / 11:01, "Báo vấn đề" độc lập có suốt hành trình (kể cả trước khi có mã lịch ở UX03).
- **Ba hành trình mục 7:** HT1 Nghề nghiệp, HT2 Mối quan hệ, HT3 Quay lại sau một tháng; mỗi hành trình có tiêu chí đạt hiển thị trong bảng thử nghiệm.
- Thanh điều hướng sản phẩm (Khám phá / Cộng đồng / Chuyên gia / Hồ sơ).

## V3.2 Kết quả kiểm tự động (tách riêng, KHÔNG thay cho quan sát)
`node prototype/tests/ux-luong.cjs` (Chrome không giao diện, không mạng): **358 đạt, 0 trượt / 358** (166 ca desktop 1280, 166 ca phone 390, 26 ca chung / zoom 200% / ngang). **Số ca gán cứng `rec(..., true)`: 0** (ca R20-08-SELF tự đếm). R20-08: ca UX04 cũ gán cứng đã thay bằng 18 ca có điều kiện ở hai cỡ (trước / đúng / sau mốc 11:00, mỗi mốc so trạng thái bàn giao, cửa sổ phản đối, theo dõi trễ). Chặn mua trước đồng thuận: 26 ca (5 lối vào × 2 vai × 2 cỡ + quét). Ba hành trình: 26 ca (mỗi hành trình có ca đạt đủ tiêu chí và ca âm chứng minh kiểm có thể trượt). Nhảy bước: 16 ca. Lần chạy đầu vòng này có 9 ca trượt thật (đã sửa, xem R-22 #1–#9).

*(Đính chính 2026-12-22, R-26 Nhẹ 4: 23 cặp này nhập tay, không phủ hết. Vòng 4 đo trên phần tử hiển thị và thấy viền ô nhập trên nền màu chỉ 2,73–2,97:1, dưới 3:1; đã sửa, xem V4.1, V4.2. Câu dưới giữ làm lịch sử.)*

*(Ghi chú 2026-12-22 lần 3, R-26 nhẹ 4: câu dưới chỉ đúng với 23 cặp nhập tay. V4.1 đo trên phần tử thật đã tìm ra viền 2,73–2,97:1, dưới ngưỡng 3:1; nay đã sửa.)* Khả năng tiếp cận đo bằng tập lệnh: 23 cặp màu đều đạt ngưỡng WCAG (thấp nhất: viền ô nhập 3,24:1 so với cần 3:1; chữ phụ trên nền Riêng tư 5,29:1 so với cần 4,5:1). Bàn phím: thứ tự Tab trong sản phẩm đi xuống, không lùi, viền tiêu điểm ≥ 2 px ở cả hai cỡ; bảng thử nghiệm dùng được bằng bàn phím. Zoom 200% (640 × 400) và ngang (844 × 390): 51 bước, không tràn ngang, nút nổi không che dòng cuối khi cuộn hết.

## V3.3 Quan sát bằng mắt (AI đã xem; chưa có người nào xem)
53 lượt xem, 49 tệp riêng lẻ (không ghép ảnh), chi tiết từng ảnh ở R-22. Lỗi thấy bằng mắt và đã sửa: nút nổi in đè trong ảnh cả trang; bảng so sánh chật trên phone (chuyển sang xếp dọc); đường dẫn cũ chồng chữ; chip giờ sai thứ tự; thiếu nhãn ĐỀ XUẤT ở hạn phản hồi của chuyên gia; giờ đã mất ở nhánh tranh giờ không được đánh dấu; dữ liệu ngày của vụ cũ ở HT3 không nhất quán.

## V3.4 Còn tồn tại / chưa kiểm
- Nhẹ: nhãn "Chờ chuyên gia" lặp ở tiêu đề và thẻ (UX03-S3 vai chuyên gia); "Báo vấn đề" lặp ở nhánh chuyên gia ngưng; UX08-S6 có "Tiếp tục phiên" trùng "Tiếp tục phiên đã lưu"; HT1-S3 hai nút chính; thanh điều hướng đánh dấu "Khám phá" ở màn chủ đề cộng đồng UX01.
- Vai điều phối (A1) thấy thanh điều hướng của khách và không có thao tác đối soát nào bấm được ở UX03 (chỉ xem): cần PO quyết A1 làm gì với DS-0001.
- Ở zoom 200% và ngang, khi đang cuộn giữa trang, nút nổi "Thử nghiệm" che một phần nội dung (nút này không thuộc sản phẩm).
- 83 ảnh `r12/` chưa xem bằng mắt (UX02, UX05, UX06, một số lối vào UX03, một số bước HT).
- **Chưa kiểm:** trình đọc màn hình, máy thật, người dùng thật, người xem ảnh; chữ phóng to hệ thống (chỉ thử bằng thu nhỏ khung nhìn).

# Vòng 4 (sau R-23, 2026-12-22)

**Trạng thái:** ghi nhận của tác tử AI, dữ liệu giả, không phải phần mềm thật, **không phải duyệt của PO**. Mọi mốc và quy tắc chưa duyệt mang nhãn "ĐỀ XUẤT". Vòng 1–3 giữ nguyên làm lịch sử.

## V4.1 Đã sửa
- **UX03, hạn từng giờ:** hạn xem chung = gửi + 12 giờ; mỗi giờ hiện hạn riêng đủ ngày, giờ, múi giờ. Gửi 08:00: 19:00 đến 15:00, 20:00 đến 16:00. Gửi 03:00: cả hai đến 15:00. Có phí thì giữ đủ 15 phút.
- **Một đề nghị chỉ có một chỗ giữ**, kể cả khi chỗ đã hết hạn. Bỏ nút "giữ lại" và "chọn giờ khác"; chỉ còn "Xin đề nghị lại (cùng yêu cầu)", khớp F-11 ĐK 42.
- **Sau mốc hoàn tất** khi tiền chưa rõ: giờ và suất được trả, vụ DS-0001 còn mở riêng, không tự xác nhận lịch, không thu lần hai.
- **Điều phối (A1):** hàng việc bấm được (nhận, chuyển, chuyển cấp, hẹn cập nhật, báo tình trạng), bốn ca trực gồm vắng người và xung đột lợi ích. Người đối soát hiện "Chờ phân công".
- **UX07-S2:** ba lối (đọc, lưu riêng, hỏi Cộng đồng), trợ giúp an toàn tách riêng. Người khác không thấy câu hỏi của U1; kiểm tự động đã phát hiện E1 và A1 thấy được, đã sửa.
- **Bỏ "lưu vào ghi chú từ Khám phá".** Thêm lối vào từ ghi chú và từ đăng nhập (S-27); đích mất quyền có lối quay lại.
- **Lỗi nhẹ ở V3.4:** nhãn lặp, nút lặp UX08-S6, hai nút chính HT1-S3, điều hướng UX01, điều hướng riêng cho A1, viền ô nhập trên nền màu (trước chỉ 2,73–2,97:1).

## V4.2 Kiểm tự động (không thay cho quan sát)
`node prototype/tests/ux-luong.cjs`: **425 đạt, 0 trượt / 425**.

| Cỡ | Đạt | Trượt |
|---|---|---|
| Máy tính 1280 | 211 | 0 |
| Điện thoại 390 | 211 | 0 |
| Zoom 200% | 1 | 0 |
| Ngang | 1 | 0 |
| Chung | 1 | 0 |

Số ca gán cứng: 0. Màu đo trên phần tử hiển thị thật (hơn 21.000 phần tử mỗi cỡ), thay cho 23 cặp màu nhập tay ở vòng 3: thấp nhất 3,63:1 với viền (cần 3:1), không ca nào dưới ngưỡng.

**L01–L15** chạy riêng, đạt ở cả hai cỡ (30 kiểm), **trên bản mẫu giả**. Trạng thái NOT RUN ở `docs/test-data/dat-lich-truoc-ca-kiem.md` vẫn đúng với phần mềm thật.

**Kiểm có trượt được không:** 22 lần cố ý làm hỏng bản mẫu (cỡ máy tính). 21 lần tập lệnh in FAIL; mỗi ca L trừ L11 có ít nhất một lần FAIL. Với L11 (0 đồng phải chờ duyệt) tập lệnh dừng vì hết giờ chờ, không in dòng FAIL.

**Mức mô phỏng hạn chế:**
- L01: "mạng chậm" chỉ là gọi hai lần. L04: "đồng thời" là hai thao tác nối tiếp.
- L10 và mọi nhánh có phí: chỉ mô phỏng, không có kênh thu.
- L12: chỉ kiểm việc ngừng đọc; **chưa** mô phỏng "tổng kết không chép dữ liệu đã rút".
- Thông báo chỉ là nhật ký giả.

*(Cập nhật 2026-12-22 lần 2: L16–L32 đã chạy theo mã, xem Vòng 5; số liệu ở V4.2 là của lần trước.)* **Chưa chạy theo mã:** L16–L32. Một phần nội dung L16, L17, L18, L22, L24, L25, L29 có kiểm tương ứng (R13-HAN, TAI, NGOAILE, ENTRY, S27) nhưng không đủ để ghi là đã chạy ca đó.

## V4.3 Quan sát bằng mắt
AI đã xem 32/32 ảnh trình PO và 16/16 ảnh nút nổi của bản cuối; chi tiết ở R-22. Chưa người nào xem.

## V4.4 Còn tồn tại / chưa kiểm
- Mẫu chỉ có một chuyên gia: "Chọn chuyên gia khác" dừng ở thông báo.
- Màn đề nghị trên điện thoại dài (khoảng 2.400 px).
- Trên điện thoại dọc, nút thử nghiệm có thể che nội dung khi đang cuộn giữa trang.
- Chưa có danh bạ trợ giúp an toàn; người trực, người thay, người đối soát chưa bổ nhiệm.
- **Chưa kiểm:** trình đọc màn hình, máy thật, người dùng thật, chữ phóng to của hệ thống (zoom chỉ thử bằng thu khung nhìn).

# Vòng 5 (đóng lỗi nhẹ R-24, 2026-12-22 lần 2)

**Trạng thái:** ghi nhận của tác tử AI, dữ liệu giả, chưa PO duyệt. Cùng một tác tử sửa bản mẫu và viết kiểm: **chưa rà độc lập**.

## V5.1 Kết quả
`node prototype/tests/ux-luong.cjs`: **517 đạt, 0 trượt** (máy tính 257, điện thoại 257, zoom 1, ngang 1, chung 1); 0 ca gán cứng. Màn nào đứng máy giữa chừng nay báo FAIL thay vì mất cả lượt (R-24 nhẹ 10).

- **L16–L32:** cả 17 ca có kiểm riêng ở hai cỡ. 12 ca đạt; 5 ca đạt một phần: L19, L21, L30, L31, L32.
- **A01–A06, P10, P11, P12, P14:** đạt; A04, P11, P14 đạt một phần.
- **LDA:** 17 ca có kiểm (6 đạt, 11 đạt một phần), 17 ca không mô phỏng được. Lý do từng ca ở hai tệp ca kiểm trong `docs/test-data/`.
- Trên phần mềm thật, mọi ca vẫn NOT RUN.

## V5.2 Bản mẫu lệch đặc tả, đã sửa
- **Đồng ý nhầm bản:** bấm nút trên màn cũ sau khi chuyên gia thay đề nghị thì nhận luôn bản mới. Nay nút mang theo phiên bản và bị chặn (L19).
- **Hạn phản hồi:** thêm hạn 24 giờ, làm rõ 12 giờ, yêu cầu tự hết hạn, sửa không kéo dài hạn (L20; nhẹ 5).
- **Lúc chốt:** kiểm lại đủ tám điều kiện F-11 ĐK 40 (L23). Khoảng trống mặc định 0 phút (L21; nhẹ 6).
- **Ngưng chuyên gia khi đang trả tiền:** trả giờ và suất ngay, vụ tiền còn mở (L25; nhẹ 4).
- **Lịch "Chờ xác nhận" cũ, tự nghỉ nhận việc, gói bị gỡ:** thêm mới (L26, L30, LDA-33; nhẹ 5).
- **Mốc vụ tiền:** theo giờ khách chọn, 15:00 hoặc 16:00; tới mốc tự báo PO (A04; nhẹ 3).
- **Bàn giao:** tệp hỏng, sai định dạng, 11:00:01, ngưng lần hai (L27, L28, P10, P12).
- **Mất quyền:** câu chung, không nêu lý do, có lối về (LDA-02, 03, 33). Đổi tài khoản thì bỏ hẳn chữ của người trước; bản cũ trả lại khi người trước quay về (LDA-04).
- **Xóa tài khoản:** mã, trạng thái, nhánh chưa xác minh (P14).

## V5.3 Thử cố ý làm hỏng
72 lần trên bản sao, cỡ máy tính: ca tương ứng bắt **72/72**. Lượt đầu lọt 3 (L25: xin lại đề nghị sau khôi phục; L30: gửi yêu cầu bằng lệnh khi chuyên gia nghỉ; L21: khoảng trống với chỗ đang giữ) và lần của L11 chỉ làm tệp dừng. Đã tăng cường bốn chỗ này rồi chạy lại. Các ca cũ L01–L10, L12–L15 không thử lại ở vòng này.

## V5.4 Còn tồn tại / chưa kiểm
- F-11 ĐK 47, tiền báo thành công **trước** 15:00 khi đang đối soát: chưa có kiểm.
- Khi giờ bị chặn vì khoảng trống mà suất cũng hết, màn chỉ nêu lý do hết suất.
- Tự chọn, đặc tả không nói rõ, cần xác nhận: xin lại đề nghị thì hạn phản hồi tính lại từ lúc xin; lịch cũ thành "Đã hủy" ngay khi chuyên gia mở đề nghị mới.
- Mẫu chỉ có một chuyên gia. Thao tác "cùng lúc" chỉ là hai lệnh nối tiếp.
- **Chưa kiểm:** trình đọc màn hình, máy thật, người dùng thật.
- R-24 nhẹ 1, 2, 7, 8, 9 thuộc tài liệu, ngoài phạm vi vòng này.

# Vòng 6 (đóng R26-01, 2026-12-22 lần 3)

**Trạng thái:** ghi nhận của tác tử AI, dữ liệu giả, chưa PO duyệt. Cùng một tác tử sửa bản mẫu và viết kiểm: **chưa rà độc lập**.

## V6.1 Đã sửa (REQ-22; F-08 ĐK 3, 4, 32)
- **Hệ nhà:** bỏ hẳn Placidus. Pilot chỉ còn Cung nguyên (Whole Sign) và Nhà bằng nhau (Equal), không chọn sẵn.
- **UX02-S1, UX08-S2:** có bước chọn rồi xác nhận, nêu khác biệt, "giúp tôi chọn" chỉ gợi ý (nhãn thử nghiệm). Thiếu giờ sinh thì bỏ bước chọn.
- **Đổi cách:** lập bản mới sau xác nhận, bản cũ giữ nguyên. Có hai bản thì người dùng tự chọn bản để hỏi tiếp.
- **UX08, bổ sung giờ sinh:** trước đây tự ghi "lập bản mới"; nay phải chọn cách chia nhà và xác nhận.
- **UX02 thêm nhánh đầu "Đủ giờ sinh".** Trước đây mở luồng là vào ngay nhánh thiếu giờ, không thấy bước chọn. Câu trả lời mẫu ở nhánh thiếu giờ không còn nói về nhà 7.
- **Hồ sơ E1:** đọc theo cách ghi trên lá số khách chia sẻ. Sửa "Thiên văn" thành "Chiêm tinh".
- **R-26 nhẹ 6:** giờ vướng nhiều điều kiện thì cột Tình trạng nêu đủ. Khớp thứ tự F-11 ĐK 40 (F11-40f, đề xuất mới thêm cùng ngày, chờ PO). Thông báo lúc chốt vẫn nêu một lý do.
- **R-26 nhẹ 7:** thêm mô phỏng và kiểm F-11 ĐK 47 (đối soát rõ thành công trước hoặc đúng 15:00).

## V6.2 Kết quả
`node prototype/tests/ux-luong.cjs`: **549 đạt, 0 trượt** (máy tính 273, điện thoại 273, zoom 1, ngang 1, chung 1); 0 ca gán cứng. Tăng 32 so với 517: 16 ca mới × hai cỡ (REQ22-1..14, R26-N6, R26-N7).
REQ22-7 quét 6.607 màn mỗi cỡ (mọi luồng, nhánh, bước, vai; mọi trạng thái với vai U1) và mã nguồn, không còn chữ "Placidus".

## V6.3 Thử cố ý làm hỏng
15 lần trên bản sao (UXL_DIR), cỡ máy tính: bắt **15/15**.
- **Đưa Placidus trở lại, 6 lần** (bản cũ trước sửa; thay Nhà bằng nhau; thêm lựa chọn thứ ba; hồ sơ E1; bảng so sánh; màn hết lượt): REQ22-7 báo trượt cả sáu.
- **Chọn sẵn, áp mặc định, bỏ bước chọn, gợi ý tự chọn, chọn sẵn bản để hỏi tiếp, 7 lần:** REQ22-1, 3, 4, 5, 8, 11, 12, 14 báo trượt tùy ca.
- **Hai lỗi nhẹ, 2 lần:** R26-N6, R26-N7 báo trượt.

Ở lượt đầu, lần "gợi ý tự chọn" chỉ làm tệp dừng, còn bản cũ dừng trước khi tới phép quét. Đã sửa ca kiểm rồi chạy lại cả 15.

## V6.4 Còn tồn tại
- REQ-22 cần giải thích cách chưa hỗ trợ (ví dụ Placidus). Theo yêu cầu vòng này màn không nêu tên, chỉ ghi "cách chia nhà khác… chưa hỗ trợ".
- Lá số mẫu là số giả: Cung mọc Cự Giải không khớp thiên văn với ngày 14/03, 06:30. Không dùng làm đáp án; nên thay khi có ca chuẩn.
- Hai lá số (UX08): một lần chọn áp cho cả A và B, màn có nói rõ; đặc tả chưa quy định.
- Chưa kiểm trình đọc màn hình, máy thật, người dùng thật.

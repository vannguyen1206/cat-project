# F-12 Báo cáo nội dung, kiểm duyệt, ẩn, xóa, khóa tài khoản vi phạm

**Trạng thái:** Bản nháp (**bản 5, 2026-12-22**: áp Review 12 mục 2 #15 cho nhất quán với F-13 ĐK 20 (R23-05): bỏ ngoại lệ "khiếu nại tự phục vụ" ở mục 8, thêm ĐK 22, nối ĐK 21 với hàng việc A1; bản 4 MD5 `24e409fb933b8c75d7b92f1c3bb01966`. Lịch sử: bản 4, 2026-12-21: sửa R20-02 (mục 8, ĐK 19, T7 cùng một kết quả có điều kiện), R20-03 (T1, T4, mục 11 thống nhất với F-13 ĐK 19), thêm "Bổ sung Review 12" ĐK 20–21; bản 3 MD5 `6e9fddcec275f25e58c6232067b11681`; chưa rà lại độc lập; không phải duyệt của PO)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Người dùng báo cáo nội dung không phù hợp; quản trị viên xem phần được báo cáo (đúng phạm vi), duyệt, ẩn, xóa bài, lá số, câu hỏi, câu trả lời, khóa tài khoản vi phạm; người bị xử lý được báo lý do; nội dung ẩn hoặc xóa biến khỏi danh sách, đoạn xem trước, chỉ mục cho khách. Đây là kiểm duyệt vi phạm cộng đồng, tách khỏi kiểm duyệt chất lượng kiến thức (F-07).

## Phục vụ
- REQ-17; CON-11; VIS-04 (phần quản trị); tên hiển thị giả mạo vai trò (chuyển từ F-02); S-18 (nút báo cáo), S-42.
- Nhận từ F-03 (hiển thị ẩn, xóa), F-04 (nút báo cáo).

## Ranh giới trách nhiệm
- F-12 sở hữu: nút và luồng báo cáo, hàng đợi quản trị, ẩn, xóa, khóa, thông báo lý do, nhật ký.
- F-03/F-04 hiển thị đúng hệ quả; F-13 xóa theo yêu cầu người dùng (khác với xóa do vi phạm); F-07 kiểm duyệt kiến thức.
- Quản trị viên **không** mở được "Tâm sự", ghi chú riêng, bài "Chỉ mình tôi", lịch sử AI (CON-11); chỉ nội dung công khai hoặc nội dung được báo cáo **đúng phạm vi người báo cáo thấy**.

## Ví dụ với giá trị thật (dữ liệu giả)
Thành viên Nam (đã đăng nhập) báo cáo phản hồi R1 (Internet) của Lan vì spam. Quản trị viên mở hàng đợi, thấy R1 và lý do. Quản trị viên ẩn R1: R1 biến khỏi chủ đề, số đếm, đoạn xem trước, chỉ mục cho khách; Lan được báo lý do; ghi chú trích R1 của Minh ngừng hiển thị phần trích (F-05). Báo cáo một phản hồi "Thành viên" bởi một thành viên: quản trị viên chỉ thấy phản hồi đó, không thấy phần "Chỉ mình tôi" của tác giả.

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Báo cáo | người báo, nội dung, lý do, thời điểm | Nam, R1, spam | khách báo được? (hướng sửa PO Q5.7, chưa duyệt) [Đ: chỉ thành viên đã đăng nhập báo cáo; mặc định] ; [lý do 10 đến 500 ký tự] |
| Trạng thái báo cáo | mới, đang xem, đã xử lý | mới | |
| Quyết định | giữ, ẩn, xóa, khóa tài khoản | ẩn | kèm lý do hiển thị cho người bị xử lý |
| Nhật ký | ai, khi nào, đổi gì | | không sửa được |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Người dùng đã đăng nhập báo cáo từ bài hoặc phản hồi; khách bấm báo cáo thì S-27 [Đ].
2. Quản trị viên thấy hàng đợi; chỉ thấy nội dung đúng phạm vi người báo cáo đã thấy.
3. Quyết định ẩn hoặc xóa: nội dung biến khỏi danh sách, đoạn xem trước, chỉ mục khách, số đếm; người bị xử lý nhận lý do; ghi chú trích ngừng phần trích (REQ-23).
4. Khóa tài khoản: không đăng nhập (thông báo như sai mật khẩu theo F-02), nội dung theo quyết định riêng.
5. Người báo cáo không biết kết quả chi tiết [Đ].

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (cập nhật 2026-12-22: đã có **một phần** ở `prototype/ux-luong/` luồng UX04 phần báo vấn đề và UX06 phần tài khoản bị khóa; chưa chạy theo mã F12-xx, nên các ca này vẫn NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] Khi báo cáo thì tạo mục chờ; báo cáo hai lần cùng nội dung của cùng người chỉ một mục. (F12-1a, 1b)
2. [S] Khi quản trị viên mở thì chỉ thấy nội dung công khai hoặc nội dung được báo cáo đúng phạm vi; không thấy Tâm sự, ghi chú riêng, bài Chỉ mình tôi, lịch sử AI. (F12-2a..2d)
3. [S] Khi ẩn hoặc xóa thì biến khỏi danh sách, đoạn xem trước, chỉ mục khách, số đếm; đường dẫn cũ như mã không có. (F12-3a..3d; VIS-04)
4. [S] Khi xử lý thì người bị xử lý nhận lý do; không lộ người báo cáo. (F12-4a, 4b)
5. [S] Khi khóa tài khoản thì không đăng nhập, thông báo như sai mật khẩu; phiên hiện có kết thúc. (F12-5a, 5b)
6. [S] Khi tên hiển thị giả mạo vai trò ("Chuyên gia", "Quản trị") thì quản trị viên đổi được tên hoặc khóa; nhãn vai trò không do tên. (F12-6a, 6b)
7. [S] Người dùng thường gọi thao tác quản trị bị từ chối giống mã không có. (F12-7a)
8. [B] Ghi chú liên quan (F-05), xóa dữ liệu (F-13).
**Màn hình:** nút báo cáo ở S-18; S-42 (quản trị: báo cáo, ẩn, xóa, khóa, báo lý do).
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-17, CON-11; đề xuất chờ PO = khách có báo cáo được hay không, [10..500] ký tự, người báo không biết kết quả; Dev chọn = hàng đợi.

## Không bao gồm
Kiểm duyệt chất lượng kiến thức (F-07); xóa theo yêu cầu người dùng (F-13); kháng nghị phức tạp.

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | báo R1; ẩn; xóa; khóa | theo ví dụ |
| Biên | lý do 9, 10, 500, 501 ký tự | đúng chặn |
| Không hợp lệ | báo nội dung không tồn tại; người dùng thường gọi API quản trị | từ chối |
| Lệch quyền, trạng thái | tác giả sửa hoặc xóa trong lúc đang xử lý | kết quả xác định |
| Chờ tính năng khác | ghi chú, xóa | [B] NOT RUN |

## Quyết định cần PO
- Review 08 Q3: chọn màn sau xác minh, không email riêng cho khóa (hướng sửa, chưa duyệt văn bản). PO nêu hướng thử (Q5.7): khách bấm Báo cáo → đăng nhập, không tự gửi; lý do 10–500 ký tự. Chờ PO: ngoại lệ giữ bản để xử lý (CON-04); thời hạn khóa vi phạm; chỉ khi luồng không cho xem màn kết quả mới có CH email.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

## Bổ sung sau R-05 và trả lời PO vòng 6–7 (bản 2)
7. **Ví dụ (F12-N1):** người báo là thành viên đăng nhập (Nam); khách bấm "Báo cáo" thì tới S-27, đăng nhập xong quay lại nếu còn quyền, **không tự gửi** (PO Q5.7).
8. **Người bị xử lý được báo lý do (Q3 Review 08, hướng sửa bản nháp, chưa duyệt):** *ẩn hoặc xóa nội dung:* thư báo tác giả theo REQ-27 (tiêu đề chung và liên kết, không nêu lý do trong thư), lý do đọc sau khi mở liên kết và xác thực. *Khóa tài khoản vi phạm:* **không thêm thư riêng** (giữ danh sách sự kiện REQ-27); dùng **màn kết quả xử lý trong ứng dụng sau khi xác minh tài khoản**. Màn chỉ cho chủ tài khoản đã xác minh xem thông tin tối thiểu: loại hạn chế, lý do phù hợp, thời điểm áp dụng, thời hạn nếu có, hướng xử lý/tiếp cận hỗ trợ; **không** cấp lại quyền dùng tài khoản, **không** mở hồ sơ hay nội dung người khác, **không** lộ người báo cáo hoặc nội dung báo cáo. Người chưa xác minh (khách) vẫn nhận thông báo trung tính như đăng nhập sai và không biết tài khoản tồn tại hay đang bị khóa. Đặt lại mật khẩu không gỡ khóa vi phạm. Lối yêu cầu xử lý quyền dữ liệu cá nhân (REQ-18, CON-04) sau xác minh có chỉ **nếu và khi PO chọn đường** xử lý dữ liệu cho tài khoản bị khóa (Q06; F-13 ĐK 18, 20; #35): khi đó gửi được yêu cầu, nhận mã và trạng thái tối thiểu; chưa chọn thì màn chỉ nêu hướng hỗ trợ, **không tạo bản ghi yêu cầu**, không hứa thời hạn; lối này không đồng nghĩa cấp lại quyền dùng *(Review 12, sửa R20-02: trước đây câu này không điều kiện)*. Nếu luồng hạn chế không cho chủ đã xác minh xem màn này thì trình phương án email trung tính qua CH (đổi REQ-27), không tự thêm. **Không mở tính năng khiếu nại tự phục vụ** *(22/12/2026, đóng R23-05: bỏ câu "trừ khi PO chọn đề xuất Q06 ở F-13 ĐK 20"; F-13 ĐK 20 không còn trao quyền này)*; xem xét chế tài là quy trình riêng do quản trị viên thực hiện (ĐK 13, 14, 22). (F12-8a..8f)
9. **Người bị xử lý thấy gì (F12-N3, X3):** nội dung của mình bị ẩn/xóa hiển thị trạng thái "đã bị ẩn/xóa" cùng lý do ở hồ sơ; không sửa trong lúc bị ẩn [Đ]; kháng nghị ngoài pilot nên chỉ xem; nhãn "Chuyên gia" theo quy tắc F-10 mục 10 (không lặp ở đây).
10. **Bổ sung ĐK (F12-N4):** nhật ký xử lý có chủ và kiểm (không nội dung riêng); bộ nhớ đệm, xem trước liên kết, chỉ mục do CAT kiểm soát mất hiệu lực khi ẩn/xóa (REQ-18, F-03 ĐK 18); lá số (REQ-17) bị gỡ theo quyết định; mở khóa tài khoản; T-09: nếu bài B bị gỡ vì vi phạm thì theo quyết định kiểm duyệt.
11. **[Đ] (F12-N5, F-12-R6-1):** quản trị viên đổi tên hiển thị là quyền mới, đề xuất. Tác giả xóa nội dung của mình lúc đang xử lý: **xóa vẫn có hiệu lực ngừng hiển thị ngay** (REQ-18, CON-04); không giữ bản tại thời điểm báo cáo để quản trị viên tra cứu riêng; lưu giữ ngoại lệ chỉ khi có căn cứ phù hợp theo F-13 ĐK 19 và mục 12 (yêu cầu của PO tự thân không phải căn cứ pháp lý), **chưa có thì không có ngoại lệ** *(Review 12, sửa R20-03)*. Sửa lúc đang xử lý: không áp dụng bản sửa cho đến khi xử lý xong [Đ].

## Bổ sung Review 08 (ca và ĐK)
12. [S] **Khóa vi phạm khác tạm hạn chế đăng nhập (D8-04):** (a)-(c), (e), (f) là [S]; **(d) là [B]**: phụ thuộc cách "xác minh tài khoản" của F-02 ĐK 47 (#35 còn mở, BLOCKED_DECISION), chưa định nghĩa trong F-12; (a) tạm hạn chế do sai mật khẩu hoặc giới hạn: tự hết, thông báo trung tính; (b) khóa vi phạm F-12: không gỡ bằng đăng nhập lại hay đặt lại mật khẩu; gỡ do quản trị viên hoặc tự hết hạn nếu là khóa tạm thời có thời hạn (ĐK 13); (c) đặt lại mật khẩu khi đang bị khóa vi phạm không gỡ khóa; (d) sau xác minh chủ tài khoản xem được màn kết quả xử lý; (e) trước xác minh và người không liên quan không biết trạng thái; (f) màn không cho đọc Tâm sự hay bật lại tài khoản. (F12-12a..12f)

## Bổ sung Review 09 (hạn khóa; đề xuất, chưa duyệt)
13. [S] (riêng vế xóa dữ liệu là [B]) **Ba mức xử lý tách nhau, lý do và thời hạn rõ [Đ]:** (a) *ẩn nội dung* (một nội dung), (b) *hạn chế tương tác* (không đăng, không trả lời, không báo cáo được; vẫn đọc và vẫn xem lý do), (c) *khóa truy cập* (không đăng nhập, theo ĐK 5, 12). Mỗi xử lý có: lý do, phạm vi, người quyết, thời điểm bắt đầu, và nếu tạm thời thì thời điểm kết thúc. Đề xuất lựa chọn tạm thời **[24 giờ]** hoặc **[7 ngày]** do quản trị viên chọn theo căn cứ; **khóa không thời hạn** phải có lý do ghi riêng và bước xem xét lại do PO quy định (chưa có, [B]). Hết hạn tự gỡ đúng mức đó. Không tự động nâng mức. **Hết khóa không khôi phục nội dung đã ẩn hoặc xóa.** Khóa không cản xem lý do của chính chủ sau xác minh (ĐK 12). **[B] Quyền yêu cầu xóa dữ liệu (F-13) khi đang bị khóa:** hiện F-13 yêu cầu mật khẩu và đăng nhập, nên chưa có đường xóa cho tài khoản đang bị khóa truy cập; phụ thuộc #35 (xác minh chủ tài khoản) và F-13, chưa định nghĩa, chờ PO/Dev. Kết thúc sớm do quản trị viên có ghi lý do và nhật ký. (F12-13a..13f)
14. **Chờ PO:** ma trận hành vi vi phạm → mức xử lý, ai có quyền, bước xem xét khóa không thời hạn. Chưa duyệt bảng chế tài. Test: lựa chọn 24 giờ hết hạn đúng mốc; 7 ngày; hết hạn không bật lại nội dung đã ẩn; [B] đang bị khóa vẫn yêu cầu xóa được (chờ #35/F-13, BLOCKED_DECISION); không thấy mức khác thay đổi sau hết hạn. NOT RUN.


## Bổ sung Review 10
Ghi chú chung: giữ nguyên ĐK 13 và 14 của Review 09 (ba mức xử lý, hạn khóa 24 giờ/7 ngày, khóa không thời hạn, ma trận chế tài chờ PO); các ĐK dưới đây **không nhắc lại** mà tham chiếu. Chỉ chốt **phạm vi nghiệp vụ**; cơ chế xác minh và chống lạm dụng là **Dev đánh giá**. Mọi ca **NOT RUN**; dữ liệu giả; điều mới là [Đ]. Bảng sau là **đề xuất để PO xác nhận**, không phải giấy duyệt.

**Bảng tình huống xử lý (Review 10, Nhóm 4; B2-12-01, 02, 07, 08):**
| # | Tình huống | Điều kiện | Biện pháp | Hủy bỏ / kết thúc | Thời hạn | Ai thấy lý do | Lối xử lý dữ liệu |
|---|---|---|---|---|---|---|---|
| T1 | Thành viên đăng nhập báo cáo nội dung công khai | tài khoản đăng nhập; lý do [10..500] ký tự [Đ]; nội dung người báo đã thấy | tạo mục chờ; một người báo cùng nội dung chỉ một mục | người báo **không tự gỡ** nội dung; quản trị viên đóng mục khi xử lý | không có hạn tự động | người báo: chỉ trạng thái chung (đã tiếp nhận, đã xử lý) [Đ]; quản trị viên: nội dung đúng phạm vi người báo thấy; tác giả: không thấy danh tính người báo | tác giả xóa nội dung của mình lúc đang xử lý: ngừng hiển thị ngay (REQ-18); không giữ bản sao để quản trị viên tra cứu riêng; lưu giữ ngoại lệ chỉ khi có căn cứ phù hợp đã xác định phần dữ liệu, mục đích, người được phép, thời điểm rà hoặc xóa và nhật ký (F-13 ĐK 19, mục 12); chưa có thì không có ngoại lệ *(Review 12, sửa R20-03)* |
| T2 | Khách bấm Báo cáo | khách chỉ đọc; **báo cáo cần tài khoản [Đ, cần PO xác nhận]** | chuyển S-27; đăng nhập xong quay lại đúng chỗ nếu nội dung còn xem được; **không tự gửi** | nếu nội dung đã ẩn/xóa/mất quyền: không hiển thị nội dung, báo không khả dụng | không | không có (chưa phải thành viên) | không tạo kênh báo cáo công khai mới |
| T3 | Ẩn một nội dung vi phạm | quản trị viên có căn cứ; chọn phạm vi và lý do | ẩn: biến khỏi danh sách, xem trước, chỉ mục khách, số đếm (ĐK 3) | **bỏ ẩn** do quản trị viên, ghi lý do và nhật ký | theo quyết định; không tự hết hạn [Đ] | tác giả thấy lý do ở hồ sơ sau xác thực; người báo không thấy lý do chi tiết | tác giả đọc lý do; không sửa trong lúc bị ẩn [Đ]; yêu cầu xóa riêng theo F-13 |
| T4 | Xóa do vi phạm (sau hoặc không sau ẩn) | quyết định của quản trị viên | xóa; đường dẫn cũ như mã không có | không phục hồi nội dung qua mở khóa hay hết hạn khóa (ĐK 13) | vĩnh viễn trong phạm vi vi phạm | tác giả; người có quyền thấy trạng thái "đã xóa" phù hợp; khách: không thấy gì | tác giả dùng F-13 cho dữ liệu của mình; không giữ bản sao để quản trị viên tra cứu riêng; ngoại lệ chỉ khi có căn cứ như T1 (F-13 ĐK 19) *(Review 12, sửa R20-03)* |
| T5 | Hạn chế tương tác | theo ĐK 13(b) | không đăng, trả lời, báo cáo; vẫn đọc và xem lý do | kết thúc sớm có lý do và nhật ký | tạm thời [24 giờ] hoặc [7 ngày]; không tự nâng mức | chủ tài khoản đã xác minh | như T7 |
| T6 | Khóa truy cập | theo ĐK 13(c), ĐK 5, ĐK 12 | không đăng nhập; phiên hiện có kết thúc | hết hạn tự gỡ đúng mức đó; quản trị viên gỡ sớm | [24 giờ]/[7 ngày]; không thời hạn: có lý do + bước xem xét (chờ PO, [B]) | chủ tài khoản **đã xác minh** (màn kết quả tối thiểu); chưa xác minh/người lạ: không biết | xem T7 |
| T7 | Người bị khóa đã xác minh cần xử lý dữ liệu của mình | xác minh chính chủ (#35, [B]) | đọc kết quả tối thiểu (loại, lý do phù hợp, thời điểm, thời hạn, hướng hỗ trợ); yêu cầu xử lý dữ liệu của **chính mình** chỉ **nếu và khi PO chọn đường** xử lý dữ liệu cho tài khoản bị khóa (Q06; F-13 ĐK 18, 20; #35): khi đó gửi được yêu cầu, nhận mã và trạng thái tối thiểu; chưa chọn thì màn chỉ nêu hướng hỗ trợ, **không tạo bản ghi yêu cầu**, không hứa thời hạn | không cấp lại quyền dùng, không mở hồ sơ người khác | theo F-13 và chính sách đã duyệt | chỉ chủ | [B] chờ #35 và F-13; không email khóa riêng |
Bảng này không thay ma trận hành vi → mức xử lý (ĐK 14, chờ PO).

15. [S] (B2-12-01; REQ-17; nối ĐK 1, 7a) **Lý do báo cáo, báo trùng và người báo không tự gỡ:** **Tiền điều kiện:** U2 đăng nhập, thấy R1. **Hành động:** gửi báo cáo lý do trống; 9 ký tự; 10; 500; 501; gửi lại cùng nội dung; U2 thử ẩn/xóa/sửa R1 qua mọi đường. **Kết quả quan sát được:** trống, 9 và 501 bị chặn kèm thông báo đúng trường; 10 và 500 nhận; lần gửi lại cùng nội dung của cùng người chỉ còn một mục (báo cho người dùng biết đã ghi nhận, không tạo mục mới); R1 không đổi trạng thái do báo cáo; thao tác quản trị của U2 bị từ chối giống mã không có. Giới hạn **[10..500] là đề xuất chờ PO**. **Bị cấm:** người báo tự gỡ hoặc ẩn nội dung; hai mục trùng. (F12-15a..15d)
16. [S] (B2-12-02; REQ-17, F-02; nối mục 7, ĐK 3) **Khách chỉ đọc; báo cáo cần tài khoản [Đ cần PO xác nhận]:** **Tiền điều kiện:** khách xem R1 (Internet). **Hành động:** bấm Báo cáo; đăng nhập; trong lúc đó R1 bị ẩn (ca 16b). **Kết quả quan sát được:** khách tới S-27, không có mục báo cáo nào được tạo khi chưa đăng nhập; sau đăng nhập quay lại đúng nội dung nếu còn xem được và **không tự gửi**; 16b: R1 đã ẩn thì không hiện nội dung hay lý do, chỉ thông báo không khả dụng; không tạo kênh báo cáo ẩn danh nào. Nếu PO chọn cho khách báo trực tiếp thì ĐK này đổi qua CH. (F12-16a..16c)
17. [S] (B2-12-07; REQ-16/17 tách nhau; nối F-07 ĐK 19, F-03 ĐK 6, F-06 ĐK 18, F-04 ĐK 19) **Bỏ ẩn không đổi trạng thái tri thức hay quyền trích:** **Tiền điều kiện:** R3 (phản hồi cộng đồng) bị ẩn rồi được bỏ ẩn sau rà vi phạm; R3 không thuộc kho tri thức đã duyệt. **Hành động:** quản trị viên bỏ ẩn; U1 hỏi AI như hỏi kiến thức; mở ghi chú có phần trích R3. **Kết quả quan sát được:** R3 hiện lại ở danh sách, số đếm theo quy tắc F-03, kèm ghi nhật ký người bỏ ẩn và lý do; R3 **không** trở thành tri thức đã duyệt, không có đường đề cử, AI không dùng R3 như nguồn đã duyệt (chỉ có thể nêu nhãn "ý kiến cộng đồng" theo ĐK 18 F-06); quyền trích của ghi chú theo quyết định riêng của nguồn, không tự khôi phục chỉ vì bỏ ẩn. **Bị cấm:** bỏ ẩn tự duyệt vào kho; tự phục hồi quyền trích hoặc phần trích đã ngừng. (F12-17a..17c)
18. [S] (B2-12-08; REQ-17, REQ-27; nối F-11 ĐK 10, F-02 ĐK 13, 18, F-03 ĐK 5, mục 9) **Tách người báo cáo và tác giả khi mở thông báo:** **Tiền điều kiện:** R1 do U3 viết; U2 báo cáo R1; R1 bị ẩn rồi xóa; khách; (ca đối chứng: U2 là chính tác giả). **Hành động:** U3 mở thông báo; U2 mở thông báo hoặc liên kết cũ; khách mở liên kết. **Kết quả quan sát được:** thư chỉ có tiêu đề chung và liên kết (REQ-27); U3 (tác giả) sau đăng nhập thấy trạng thái "đã ẩn/đã xóa" và lý do phù hợp; U2 (người báo) chỉ thấy trạng thái chung nếu PO cho [Đ], không thấy lý do chi tiết, không thấy nội dung đã ẩn; khách bị yêu cầu đăng nhập và không thấy nội dung, lý do hay trạng thái riêng; người báo không bao giờ lộ cho tác giả (ĐK 4). Khi hai vai trùng (cùng một người) thì thấy theo vai tác giả. **Bị cấm:** lộ người báo; hiển thị lý do riêng cho người không có quyền. (F12-18a..18d)
19. [B] (B2-12-05; REQ-27, REQ-18, CON-04; nối ĐK 12(c)(d)(e)(f), ĐK 13 phần [B], mục 8) **Người bị khóa đã xác minh: kết quả tối thiểu, yêu cầu xử lý dữ liệu của chính mình, không email khóa riêng:** **Tiền điều kiện:** U2 bị khóa vi phạm; U2 xác minh chính chủ (phương thức do #35 và F-02 ĐK 47 quyết). **Hành động:** U2 xem màn kết quả; U2 gửi yêu cầu xử lý dữ liệu của mình (đường xử lý dữ liệu theo F-13 **nếu và khi PO chọn đường**; pilot không có xuất dữ liệu, F-13 mục Không bao gồm, F-05 ĐK 25; hiện chưa có đường xóa cho tài khoản bị khóa, F-12 ĐK 13, F-13 ĐK 18); khách thử đăng nhập bằng email của U2; quan sát hộp thư giả. **Kết quả quan sát được:** U2 đã xác minh xem được thông tin tối thiểu (loại hạn chế, lý do phù hợp, thời điểm, thời hạn, hướng hỗ trợ) và yêu cầu xử lý dữ liệu của chính mình chỉ **nếu và khi PO chọn đường** xử lý dữ liệu cho tài khoản bị khóa (Q06; F-13 ĐK 18, 20; #35): khi đó gửi được yêu cầu, nhận mã và trạng thái tối thiểu; chưa chọn thì màn chỉ nêu hướng hỗ trợ, **không tạo bản ghi yêu cầu**, không hứa thời hạn *(Review 12, sửa R20-02)*; trong cả hai nhánh U2 không truy cập được chức năng đang khóa; khách chỉ thấy thông báo như đăng nhập sai và không biết tài khoản có tồn tại; **không có email khóa riêng** nào được gửi (danh sách REQ-27 giữ nguyên); đặt lại mật khẩu không gỡ khóa. Nếu luồng này không cho người đã xác minh xem màn kết quả thì trình CH email trung tính, không tự thêm. **Dev đánh giá** cơ chế xác minh, chống lạm dụng (thử liên tiếp, dò tài khoản) và việc thu hồi truy cập không an toàn; **chờ PO #35 và F-13**. (F12-19a..19e)


## Bổ sung Review 12 (chế tài, người bị khóa; đề xuất, chưa duyệt)
Nguồn: `changes/lich-su-review/CAT_Prompt_hop_nhat_sau_Review_11.md` mục 5.1, 5.2, Q06, ca 13, 14. Lớp ghi ở từng ĐK. Không đổi ĐK 13, 14 (hạn [24 giờ]/[7 ngày] vẫn là đề xuất; ma trận chế tài vẫn chờ PO). Mọi ca **NOT RUN**.

20. [S] **Lớp: Đề xuất (5.2, chờ PO).** (B2-12-01, B2-12-03; nối ĐK 13, 14, T3–T6) **Thứ tự chế tài và hiển thị:** ưu tiên ẩn đúng nội dung, rồi hạn chế đúng hành động, rồi mới xem xét khóa tài khoản; hai mốc tạm [24 giờ] và [7 ngày] tùy mức độ (ĐK 13); **không tự phạt theo số báo cáo**; khóa không thời hạn phải có lý do và lần xem xét (chưa có quy định, [B]). Tác giả thấy lý do liên quan mình; người báo chỉ thấy tình trạng xử lý; khách chỉ đọc, báo vi phạm nội dung thông thường sau đăng nhập (T2). Kênh yêu cầu về dữ liệu của bên thứ ba (người không có tài khoản) là **lựa chọn riêng cần PO**, chưa mở. **Kết quả:** mười báo cáo cùng một nội dung không tự ẩn hay khóa; quản trị viên chọn mức nhẹ nhất đủ ngăn tiếp diễn và ghi lý do. **Cấm:** khóa tài khoản khi ẩn một nội dung là đủ; tự nâng mức. (F12-20a..20d)
21. [S] (vế người thay là [B]: chưa có người thay, `design/van-hanh-ho-tro-pilot.md` mục 4) **Lớp: Đề xuất (5.1, ca 13).** (DSP-19, RR11-15) **Quản trị viên là bên bị phản ánh:** báo cáo hoặc vụ việc nêu chính A1 thì chuyển người thay; chưa có người thay thì **giữ chờ có kiểm soát** (vụ việc mở, mốc tiếp nhận giữ nguyên, hạn chế phần có nguy cơ tiếp diễn nếu cần, báo PO), ghi "chưa thể vận hành". **Cấm:** A1 tự kết luận; A1 đọc tệp riêng hay Tâm sự để tự bào chữa; tự bổ nhiệm người thay. Cách hiển thị ở hàng việc: F-11 ĐK 52. (F12-21a..21c)


## Bổ sung theo phản hồi Review 12 ngày 22/12/2026 (bản nháp để thử, chờ PO xác nhận)
Nguồn: `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 2 #15. **NOT RUN**.

22. [B] (chờ #35 và PO xác nhận) **Lớp: Đề xuất (#15).** (nối mục 8, ĐK 12, 19, T7; F-13 ĐK 20) **Người bị khóa: một đường giới hạn, chỉ cho yêu cầu dữ liệu.** Bản thử dùng nhánh "PO chọn đường" của ĐK 19: người bị khóa **đã xác minh chính chủ** xem kết quả tối thiểu, gửi yêu cầu xử lý dữ liệu của chính mình, nhận mã và trạng thái. Bản thật giữ nhánh "chưa chọn" cho tới khi PO xác nhận. **Ba việc không trộn nhau:** (a) yêu cầu dữ liệu: đường giới hạn này, F-13 sở hữu; (b) xem xét chế tài: quy trình riêng của quản trị viên, không có nút hay biểu mẫu tự phục vụ cho người bị khóa; màn chỉ nêu hướng hỗ trợ; (c) mở khóa: chỉ do hết hạn hoặc quản trị viên quyết, không phải kết quả của (a). **#35 ca 3:** chưa chứng minh được chính chủ thì mọi thao tác nhạy cảm, kể cả yêu cầu xóa, **tiếp tục bị chặn**; chỉ ghi nhận tối thiểu và mã trung tính, không xác nhận tài khoản tồn tại. **Cấm:** nút "Khiếu nại", "Yêu cầu mở khóa" hay ô tự do gửi lời khiếu nại trên màn này; tự mở khóa. (F12-22a..22d)

**Bản trước → bản sau:** mục 8 câu cuối: "Không mở lại tính năng khiếu nại (trừ khi PO chọn đề xuất Q06 ở F-13 ĐK 20...)" → "Không mở tính năng khiếu nại tự phục vụ", không còn ngoại lệ.

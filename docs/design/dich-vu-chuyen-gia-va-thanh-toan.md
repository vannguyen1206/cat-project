# Dịch vụ chuyên gia và thanh toán: so sánh mô hình, cam kết trước khi đặt, vụ việc, đồng hồ, đánh giá

**Trạng thái: DỰ THẢO của Agent, chờ PO. Không phải quyết định, không phải bản đã duyệt.** Không có mô hình, quy tắc hay con số nào dưới đây được PO duyệt. Mọi chỗ ghi "đề xuất" là để PO chọn hoặc bác. Chỉ F-01 bản 3 đã được duyệt nghiệp vụ (theo Review 09); F-10..F-14 vẫn là bản nháp.

**Cập nhật Review 12 (21/12/2026):** thêm mục (ix) theo chỉ đạo PO "đặt lịch trước, mua gói sau" (prompt hợp nhất mục 0); chỗ cũ bị thay được đánh dấu tại chỗ; MD5 trước sửa `376290c99d3ca811557540187b1492a6`.

**Cập nhật 22/12/2026 (R26-04):** sửa chỗ trái F-11 ĐK 48, 50, 51 và F-10 ĐK 25 ở mục ii.5, iii.1, iii.4, (v); chữ cũ gạch ngang tại chỗ. Các điều kiện này vẫn là đề xuất chờ PO.

**Ngày soạn:** 21/12/2026 · **Vai:** BA sản phẩm + vận hành + QA nghiệp vụ · **Dừng trước:** giải pháp kỹ thuật, chọn nhà cung cấp thanh toán, SLA, module mới.

## 0. Phiên bản đọc và phần không tiếp cận được

| Tài liệu | Phiên bản / MD5 đã đọc | Ghi chú |
|---|---|---|
| `docs/requirements.md` | MD5 `83c87893b9ce8d293a0682b5e8ceea82` (bản 3.1 đã duyệt; 3.2 chỉ phần CH-01; 3.3 nháp CH-02; **PO chưa đọc toàn văn 3.2/3.3**) | REQ-13 hiện hành **khác bản 3.1** ở nhánh "kết luận không diễn ra" (so với `changes/baseline/requirements-v3.1.md`); REQ-14, 15, 26, 42, 46, 50 giống bản 3.1 (so từng dòng). Thân REQ-13 có nhánh "Không diễn ra do vắng mặt / Đã hủy" thuộc bản sau 3.1, tức **chưa chắc đã được PO đọc**. |
| `features/F-10..F-14` | bản 3 (nháp), MD5 `62cf4df4…`, `74674c56…`, `01304424…`, `196446c0…`, `1ac6f455…` | Chưa bản mẫu, chưa rà lại độc lập, mọi ĐK NOT RUN. |
| `changes/lich-su-review/CAT_Review_10_Tong_hop.md` | MD5 `2829ad15e2f1650f7014142239f7ece0` | Nguồn của yêu cầu rà. |
| `changes/CH-04`, `CH-06` | `fdabae8c…`, `391349ed…` | Đã đọc phần liên quan. CH-03, CH-05 chỉ đọc theo trích dẫn trong Review 10. |
| `features/F-01..F-09`, manifest, báo cáo R-14/R-15, `coverage.md` | Chỉ đọc đầu tệp và đoạn trích bằng từ khóa | **Chưa xác minh toàn văn.** Dòng nào dựa vào các tệp này được ghi "chưa xác minh toàn văn". |
| Phần mềm | Chưa chạy | Không có ca PASS nào. |

Mã **CH-DRAFT-A** là mã tạm; chưa kiểm sổ CH nên **chưa cấp mã thật**. Thư mục `changes/` đang có CH-01..CH-06 (tệp tìm thấy), nhưng sổ cấp mã chính thức Agent không có; cần kiểm trước khi đặt số.

---

## (i) So sánh bốn mô hình bằng cùng một ca

**Ca chuẩn (dữ liệu giả).** Minh (U1) đặt gói P1 của Hà (E1), buổi 10–11 giờ ngày 05/01/2027 (giờ Việt Nam). Gói v1: buổi 60 phút, bài trả lời hai chủ đề trong 48 giờ từ giờ kết thúc, một câu hỏi bổ sung trong 3 ngày sau khi nhận bài. Giá 300.000 đồng (giả). Minh nói đã trả 300.000 đồng. Đến 11 giờ 01 ngày 07/01 Minh **không nhận được kết quả**. Hà nói "đã gửi rồi".

Quy ước đọc: ô ghi "CAT" là điều CAT **làm hoặc không làm** theo REQ hiện hành (REQ-13: *"Thanh toán diễn ra ngoài nền tảng; nền tảng chỉ ghi nhận lịch hẹn và kết quả, không ghi nhận giao dịch"*; mục "Chưa làm": *"Thanh toán, đối soát, chia doanh thu trên nền tảng. [P3]"*).

| Tiêu chí | M1. Pilot miễn phí theo lời mời | M2. Trả trực tiếp cho chuyên gia | M3. Thu qua CAT hoặc đối tác | M4. Giữ tiền đến khi đủ điều kiện |
|---|---|---|---|---|
| **Vị thế so với REQ hiện hành** | Gần nhất; không đụng REQ-13 câu thanh toán. **Nhưng** F-10 ĐK 7 / mục 14 (đề xuất [Đ]) chặn giá 0, nên gói miễn phí phải có chỗ trong REQ-42/F-10 (xem CH-DRAFT-A) | Đúng REQ-13 hiện hành (ngoài nền tảng) | **Ngoài phạm vi**: mục "Chưa làm" [P3] | **Ngoài phạm vi** và nặng hơn M3 |
| **Ca "đã trả nhưng không nhận" còn tồn tại không?** | Không có khoản phải trả hợp lệ. Nếu Minh đã chuyển tiền thì là **vi phạm điều kiện suất miễn phí** (có người đòi tiền) | Có | Có, nhưng giao dịch nằm trong hệ thống CAT/đối tác | Có, tiền đang bị giữ |
| **Ai thu** | Không ai | Hà (E1) trực tiếp | CAT hoặc đối tác thu | CAT hoặc đối tác thu và giữ |
| **Ai đối soát** | Không có gì để đối soát | Hai bên tự đối chiếu sao kê ngoài CAT; CAT không đối soát | CAT hoặc đối tác (sổ giao dịch, trùng, lỗi) | CAT hoặc đối tác + quy tắc giải ngân |
| **Ai có quyền hoàn** | Không có hoàn. CAT chỉ có thể ghi nhận phản ánh vi phạm và xử lý chuyên gia (cảnh báo, ngưng) | Chỉ Hà. CAT **không có quyền** hoàn, không cam kết hoàn thay | Bên thu (CAT hoặc đối tác) theo điều khoản chưa tồn tại | Bên giữ, khi có kết luận theo thẩm quyền chưa tồn tại |
| **Bằng chứng** | Lời khai của Minh; chứng từ **chỉ nếu PO cho phép nhận** (RV03/DSP-21) | Lời khai hai bên; chứng từ tự nguyện nếu PO cho phép; CAT **không** hiển thị "đã thanh toán" dựa trên lời khai | Sổ giao dịch (mới phát sinh) + lịch + bàn giao | Như M3 + nội dung đã giao. **Muốn xét "đủ điều kiện" CAT phải đánh giá nội dung bài, mà CON-11 chặn admin đọc nội dung riêng** |
| **Chi phí (không ước lượng bằng số)** | Công trực vận hành thủ công; không phí giao dịch | Công trực vận hành thủ công; không phí giao dịch | Phí cổng/đối tác, kế toán, thuế, đối soát, hỗ trợ hoàn | Như M3 + vốn giữ, quản trị tranh chấp |
| **Người trực** | Cần người nhận báo vi phạm | Cần người nhận phản ánh (chưa có; chỉ một admin; Nhóm 5 chưa có người chính/thay) | Cần đội đối soát và hỗ trợ | Cần người có thẩm quyền quyết giải ngân |
| **Ràng buộc pháp lý cần luật sư Việt Nam xác nhận** | Điều kiện sử dụng suất miễn phí; cấm đòi tiền; nội dung kênh báo vi phạm; quảng cáo dịch vụ | Điều kiện dịch vụ công bố trước khi đặt; vai trò của CAT với giao dịch giữa người dùng và chuyên gia; chứng từ, thuế của chuyên gia; bảo vệ người tiêu dùng; dữ liệu cá nhân trong chứng từ | Tư cách thu hộ/trung gian thanh toán, biên nhận/hóa đơn, thuế, hoàn tiền, bảo vệ người tiêu dùng, cấp phép thanh toán, thanh toán xuyên biên giới nếu có | Tất cả mục M3 + quyền **giữ tiền**, đóng băng, giải ngân, thẩm quyền xét tranh chấp |
| **Rủi ro còn lại** | Chuyên gia vẫn có thể đòi tiền ngoài CAT mà CAT không thấy; phản ánh không có chủ; chất lượng dịch vụ miễn phí vẫn có thể kém | Khách mất tiền mà CAT không có quyền xử lý; khách kỳ vọng CAT bảo đảm; hai bên bất đồng hoàn tiền (DSP-07); mức độ "CAT đứng sau" bị hiểu sai | CAT thành bên chịu trách nhiệm tài chính; gian lận; thu trùng; hoàn một phần | CAT phải phán đoán chất lượng luận giải; kiện tụng; bị coi là giữ tiền trái phép nếu chưa đủ cơ sở |
| **CAT có thể nói gì với khách** | "Suất này miễn phí. Không ai được yêu cầu bạn chuyển tiền. CAT đã ghi nhận phản ánh, chưa kết luận" | "CAT đã ghi nhận phản ánh của bạn về việc chưa nhận kết quả. Việc thanh toán và hoàn tiền là thỏa thuận giữa bạn và chuyên gia ngoài CAT; CAT không xác nhận giao dịch và không hoàn thay" | "Giao dịch của bạn ở trạng thái X theo sổ của CAT/đối tác" (**chỉ khi có sổ thật; hiện chưa có**) | "Khoản tiền đang được giữ theo điều kiện Y" (**chỉ khi có cơ sở**; hiện chưa có) |
| **CAT không được nói** | "Đã hoàn", "chuyên gia gian lận" | "Đã thanh toán", "CAT bảo đảm", "CAT sẽ hoàn", "đã xác minh chuyên gia" | Bất kỳ trạng thái tiền nào ngoài sổ | "Đủ điều kiện" khi chưa có định nghĩa và thẩm quyền |

### Khuyến nghị đề xuất (chờ PO)

1. **Giữ nguyên nguyên tắc chưa ghi giao dịch trong pilot** (REQ-13). Không tích hợp thanh toán, không chọn nhà cung cấp, không mở M3/M4. M3 và M4 chỉ đưa vào danh sách "đánh giá riêng sau pilot", mỗi mô hình một CH riêng.
2. **Mặc định đề xuất: M1 (pilot miễn phí giới hạn theo lời mời)** cho đến khi hai điều kiện sau đều có xác nhận của PO: (a) có người chính và người thay nhận phản ánh (Nhóm 5), (b) điều kiện dịch vụ công bố trước khi đặt.
3. **M2 chỉ mở khi đủ điều kiện** (không tự mở): người xử lý có tên; điều kiện dịch vụ hiển thị trước khi xác nhận; quy định về **thời điểm được đề nghị trả tiền** (đề xuất cân nhắc: không trước khi chuyên gia xác nhận lịch; *Review 12: chỉ đạo PO là không mở bước mua trước khi hai bên đồng thuận lịch; thanh toán trực tiếp ngoài CAT không mở theo luồng tự động, mục ix*), thay đổi người nhận, hủy, hoàn trực tiếp; đường phản ánh có chủ cho khách (mục iv); ý kiến luật sư Việt Nam; PO cho phép hay không nhận chứng từ (RV03).
4. Nếu chưa đủ: **lùi về M1**. Đây là phương án dự phòng, không phải thất bại.
5. M2 không làm CAT "đứng ngoài" hoàn toàn: khách đã trả vẫn cần **đường phản ánh có chủ**. Không có đường đó, không nên mở M2.

---

## (ii) Hồ sơ và cam kết trước khi đặt (Review 10 mục 4.1)

### ii.1 Trường hồ sơ chuyên gia

Phân biệt bốn mức, **không dùng một nhãn "đã xác minh" chung**:

| Mức | Nghĩa | Hiện có trong REQ/F? | Hiển thị đề xuất |
|---|---|---|---|
| **Tự khai** | Chuyên gia tự nhập | Có (REQ-12; F-10 mục "Thông tin hiển thị") | Không cần nhãn riêng nhưng nên nói rõ "do chuyên gia cung cấp" |
| **Danh tính được kiểm** | CAT kiểm người đứng sau tài khoản | **Chưa có** định nghĩa. Thư mời gắn email (F-10 mục 11) chỉ chứng minh quyền truy cập email | Không dùng chữ "danh tính đã xác minh" cho tới khi PO định nghĩa việc kiểm |
| **Năng lực được rà** | Người có chuyên môn rà | **Chưa có**; REQ-28 (rà soát kiến thức) là P1 hoãn | Không hiển thị |
| **Hồ sơ được bật** | Quản trị viên bật hiển thị (REQ-12) | Có | "Hồ sơ đã được CAT bật hiển thị" **không** có nghĩa "CAT bảo đảm kết quả" |

| Trường | Nguồn hiện có | Tình trạng | Ghi chú đề xuất |
|---|---|---|---|
| Giới thiệu ngắn | REQ-12 (hồ sơ) | Thiếu một phần: F-10 liệt kê bộ môn, kinh nghiệm, thế mạnh, phong cách; **không có "giới thiệu ngắn" tách riêng** | Có thể dùng chung ô kinh nghiệm; PO chọn |
| Bộ môn | REQ-12 | Đủ | |
| Trường phái | REQ-16 có cho kho tri thức; hồ sơ chuyên gia **không** có trường này | Thiếu | Đề xuất mới, nhỏ; hoặc ghi vào "phong cách" |
| Kinh nghiệm, thế mạnh, phong cách | REQ-12, F-10 | Đủ | Chặn email/số điện thoại/URL khi bật (F-10 mục 12) |
| Ngôn ngữ | Không có | Thiếu | Đề xuất mới, nhỏ |
| Dịch vụ (gói) | REQ-42 | Đủ ở mức tám trường | Xem ii.2 |
| Ví dụ bài luận đã được phép dùng | Không có | Thiếu hẳn | Chỉ khi có quyền (REQ-45) và người đọc phân biệt "ví dụ" với bài giao cho khách; **Đề xuất mới**, không bắt buộc cho pilot |
| Nhãn "Chuyên gia" | F-10 (gán theo trạng thái) | Đủ | Không là bảo đảm kết quả |

**Vòng đời hồ sơ** (Review 10 4.1): mời → kiểm tra → yêu cầu bổ sung → bật → sửa thông tin đã xác minh → từ chối → tạm dừng → rời CAT → xử lý nghĩa vụ tồn → điều kiện trở lại.

| Bước | Đã có | Thiếu |
|---|---|---|
| Mời, bật, tạm ngưng, khôi phục | REQ-12, F-10 ĐK 1, 2, 5; F-10 mục 13 | |
| Yêu cầu bổ sung | F-10 "bật hoặc yêu cầu sửa" (cách hoạt động mục 2) | Chưa nói hồ sơ ở trạng thái nào trong lúc chờ sửa |
| **Sửa thông tin đã bật** | Chưa nói | Sửa gói/hồ sơ đang công khai: có cần bật lại không? Đề xuất: PO chọn |
| **Từ chối** | Chưa có trạng thái | Thiếu |
| **Rời CAT** | F-13 5b chỉ có "xóa tài khoản chuyên gia" | **"Rời CAT" khác "xóa tài khoản" và khác "tạm ngưng"**: thiếu (DSP-14) |
| Nghĩa vụ tồn khi rời | F-13 5b: "Kết thúc không bàn giao" lý do "tài khoản chuyên gia bị xóa" [Đ] | Chưa có bên nhận việc, chưa có thông báo riêng |
| Điều kiện trở lại | F-10 mục 13 (bật lại không khôi phục quyền) | Chưa có điều kiện về nghĩa vụ tồn |
| **Xung đột lợi ích của admin** | Không có | Một admin duy nhất, đồng thời là chủ dự án; người rà thay thế chưa được chỉ định. **Không tự bổ nhiệm** |

### ii.2 Gói dịch vụ: trường, bao gồm/loại trừ, hạn, hỏi tiếp, hủy, vắng

REQ-42 hiện có 8 trường: *tên gói, lĩnh vực, phạm vi tư vấn, giá, thời lượng, hình thức tư vấn, kết quả bàn giao, thời hạn trả kết quả*. REQ-50(a) chỉ lưu theo lúc đặt: *giá, thời lượng, hình thức và hạn bàn giao*.

| Trường cam kết | Có trong REQ-42? | Lưu theo lần đặt (REQ-50a)? | Đề xuất |
|---|---|---|---|
| Việc bao gồm | "phạm vi tư vấn" (văn tự do) | **Không** | Lưu bản đã hiển thị cho khách lúc đặt |
| Việc loại trừ | Không | Không | **Đề xuất mới** |
| Phương pháp và phiên bản phương pháp | Không (REQ-22 ở mức kết quả lá số) | Không | Đề xuất ghi tên phương pháp; "phiên bản" chỉ khi gói dùng dữ liệu bộ môn (REQ-41) |
| Dữ liệu cần thiết | Không | Không (REQ-26 có phạm vi chia sẻ theo buổi) | Nối với danh sách nhóm dữ liệu của S-21 |
| Hình thức | Có | Có | |
| Giá và đơn vị tiền | Giá có; **đơn vị tiền không nêu** | Giá có | Thêm đơn vị tiền (VND); chỉ hiển thị, không tạo giao dịch |
| Thời lượng | Có | Có | |
| Đầu ra (thành phần) | "kết quả bàn giao" (tự do) | Không | Đề xuất liệt kê thành phần: ví dụ "hai chủ đề" |
| Hạn và mốc tính | "thời hạn trả" | Có (REQ-14: *"giờ kết thúc theo lịch đã xác nhận cuối cùng cộng thời hạn của gói đã chốt lúc đặt"*) | Đủ; xem (v) cho biên 11:00 |
| Quyền hỏi tiếp chuyên gia (số câu, thời hạn, mốc tính) | **Không.** "Hỏi tiếp" trong REQ-14 là **người dùng hỏi tiếp AI** về bản tổng kết, không phải hỏi chuyên gia | Không | **Đề xuất mới.** Nếu PO không muốn thêm: gói không được hứa hỏi tiếp chuyên gia |
| Thời hạn chuyên gia trả lời hỏi tiếp | Không | Không | Đề xuất mới, chỉ khi có hỏi tiếp |
| Hủy | REQ-13: *"Hủy hoặc đổi lịch bằng cách hủy rồi đặt lại"*; **hạn hủy: chưa định nghĩa, chờ PO** (F-11 mục 17) | Không | PO quyết; không tự đặt |
| Vắng mặt | REQ-13, REQ-44 (mốc 15 phút / nửa thời lượng) | Không | Đủ cho pilot ở mức ghi nhận thủ công |
| Hỗ trợ | Không | Không | Ghi kênh phản ánh (mục iv) |
| Điều kiện hoàn | Không; REQ-14 *"không suy ra có giao dịch hay hoàn tiền"* | Không | Chỉ hiển thị nếu M2 được mở: "thỏa thuận trực tiếp với chuyên gia" |

### ii.3 Ba loại dịch vụ, loại nào thuộc pilot

| Loại | Đối chiếu REQ | Thuộc pilot? |
|---|---|---|
| **Tư vấn trực tiếp** (chỉ buổi, không văn bản) | REQ-13/14 gắn bàn giao với mọi buổi: *"Không áp dụng (dành cho buổi không diễn ra, REQ-50c)"*. Buổi đã diễn ra mà gói không có đầu ra thì **không có trạng thái bàn giao đúng** | **Chưa rõ, mâu thuẫn nhỏ.** Cần quy tắc: gói không có đầu ra → bàn giao thế nào. P1 v2 (bỏ bài viết) rơi đúng vào đây (DSP-15) |
| **Bài viết** (không buổi) | Không có REQ nào đặt hàng không qua lịch; mốc tính hạn (REQ-14) cần buổi | **Ngoài pilot** |
| **Gói kết hợp** (buổi + bài, như P1 v1) | REQ-13, 14, 42, 50 | **Thuộc pilot** (đây là hình dạng REQ mô tả) |

### ii.4 Trước và sau khi đặt, đổi gói giữa chừng

| Thời điểm | Điều khách và chuyên gia phải thấy (đề xuất) | Hiện có |
|---|---|---|
| Trước xác nhận | Bản tóm tắt: giá, thời lượng, hình thức, đầu ra, hạn, hỏi tiếp (nếu có), hủy, vắng; **phạm vi dữ liệu chia sẻ** | Dữ liệu chia sẻ có xem trước (F-11 mục 1, ĐK 4). **Tóm tắt điều kiện gói: chưa có** |
| Giữa lúc xem và lúc xác nhận | Nếu gói đổi: yêu cầu xem lại; không tự buộc điều kiện mới | F-11 mục 1: "kiểm lại trạng thái chuyên gia và khung giờ khi đặt". **Không kiểm phiên bản gói**: Thiếu |
| Sau đặt | Hai bên xem đúng điều kiện đã chấp nhận (kể cả khi gói sửa hoặc ngừng) | REQ-50a lưu bốn trường. Các trường cam kết khác: Thiếu |
| Gói đổi sau khi đã đặt | Lịch đã chốt giữ bản cũ | Đủ cho bốn trường (F-10 ĐK 6, F-11 ĐK 1). ~~"Lúc đặt" là lúc gửi yêu cầu hay lúc chuyên gia xác nhận? Chưa định nghĩa. Điểm cần PO~~ *Review 12: "lúc đặt" = lần đồng thuận cuối còn hiệu lực (chỉ đạo PO 4.1.8; F-11 ĐK 30; chữ REQ-50a chờ CH-07)* |
| Gói ngừng bán | Lịch đã đặt vẫn theo bản đã chấp nhận | Chưa nói |

**Đổi gói giữa chừng, bảng ca** (giả: P1 v1 → v2: giá 300.000 → 350.000, bỏ bài viết):

| Ca | Hành vi đề xuất |
|---|---|
| U1 đang xem S-21 lúc v1, E1 lưu v2 trước khi U1 bấm gửi | U1 phải xem lại và đồng ý với v2; không gửi bằng v1 mà không cảnh báo |
| U1 đã gửi yêu cầu, E1 lưu v2 trước khi phản hồi | ~~Đề xuất: lịch giữ v1 vì U1 đã gửi theo v1; E1 muốn đổi điều kiện thì từ chối để U1 đặt lại.~~ *Review 12: yêu cầu chưa là lịch; E1 gửi đề nghị theo phiên bản nào thì đề nghị mang phiên bản đó; đề nghị đã gửi theo v1 giữ v1 cho tới khi hết hạn hoặc bị thay; U1 đồng thuận đúng phiên bản trên đề nghị (F-11 ĐK 26, 30)* |
| E1 đã xác nhận, rồi lưu v2 | Lịch giữ v1 (REQ-50a). Màn S-22 của U1 hiện cam kết **v1** |
| Buổi đã diễn ra, E1 lưu v2 | Hạn giao, thành phần bài, hỏi tiếp theo v1 |

### ii.5 Bài luận mẫu (đối chiếu với bản giao)

Chỉ **bắt buộc những thành phần đã cam kết** trong gói. Các thành phần dưới đây là danh mục để chuyên gia chọn, không phải bắt buộc chung.

| Thành phần | Có thể bắt buộc? | Phân biệt tác giả |
|---|---|---|
| Câu hỏi của khách | Nếu cam kết | Chữ khách tự viết |
| Dữ liệu được phép sử dụng (nhóm dữ liệu đã chia sẻ) | Nên có | Hệ thống |
| Phương pháp và phiên bản | Khi dùng dữ liệu bộ môn (REQ-41, REQ-14: tổng kết ghi phiên bản lá số) | Hệ thống/chuyên gia |
| Tổng quan | Nếu cam kết | Chuyên gia |
| Luận giải từng mục kèm căn cứ | Nếu cam kết ("hai chủ đề") | Chuyên gia; AI bổ sung phải có nhãn (REQ-38) |
| Điểm bất định | Khuyến nghị | Chuyên gia |
| Gợi mở | Khuyến nghị | Chuyên gia |
| Phần chưa trả lời | Khuyến nghị | Chuyên gia |
| Bước hỏi tiếp | Chỉ khi gói có hỏi tiếp | Chuyên gia |

**Ví dụ đủ, thiếu, sai phiên bản** (P1 v1 cam kết: *hai chủ đề*; dữ liệu giả):

| Ví dụ | Nội dung | Kết quả kiểm theo cam kết | Trạng thái bàn giao REQ-14 |
|---|---|---|---|
| **Đủ** | Tổng quan + chủ đề 1 "Công việc" + chủ đề 2 "Tài chính", mỗi chủ đề có căn cứ trên kết quả cr-000101 (v1 phương pháp), điểm bất định | Đủ cam kết | Đã bàn giao |
| **Thiếu** | Tổng quan + chủ đề 1; chủ đề 2 bỏ trống | **Thiếu cam kết** nhưng có nội dung | **Chưa phải "Đã bàn giao"** (F-11 ĐK 50): giữ "Chưa bàn giao", qua hạn thì "Quá hạn"; "Đã gửi 1/2" chỉ là tiến độ. Ghi giờ gửi lần đầu, giờ đủ, giờ khắc phục. Không thêm trạng thái thứ bảy. ~~Đề xuất cũ: giữ "Đã bàn giao" và ghi "chưa đủ cam kết" ở dữ liệu vụ việc~~ |
| **Sai phiên bản** | Bài dựa trên cr-000099 (phương pháp khác hoặc bản lá số cũ) trong khi khách chia sẻ cr-000101 | **Không khớp phiên bản** (REQ-41, REQ-14) | Như trên: chưa phải "Đã bàn giao" khi chưa đúng mục đã nhận (suy từ F-11 ĐK 50, chờ PO). Nếu bản cũ chưa được chia sẻ cho buổi này thì còn là vấn đề **quyền** (REQ-26), xem DSP-05/10 |
| **Sai khách** | Bài chứa tên hoặc dữ liệu của U2 | **Lộ dữ liệu người khác** | Không "đúng người" nên **chưa phải "Đã bàn giao"** (F-11 ĐK 50). Chặn tiếp cận ngay, chuyển xử lý riêng tư (DSP-05); không coi là "thiếu cam kết" |
| **Mở không được** | Tệp hỏng hoặc đường dẫn chết | Lỗi truy cập | **Chưa phải "Đã bàn giao"**; giờ gửi tệp hỏng không phải giờ giao đủ. Biết hỏng sau khi đã ghi đủ thì mở lại nghĩa vụ theo hạn gốc, giữ lịch sử (F-11 ĐK 50). Khác thiếu cam kết. **F-11 chỉ mô tả "nhập và gửi tổng kết" bằng văn bản; không nêu tệp đính kèm** (xem ca mẫu GAP-F) |

---

## (iii) Bốn việc theo dõi riêng

### iii.1 Bảng bốn việc và "không được suy diễn"

| Đối tượng | Điều kiện kiểm chứng | Không được suy diễn |
|---|---|---|
| **Lịch hẹn** | REQ-13, 50; bằng chứng xác nhận, hủy, vắng mặt, phản đối | Buổi diễn ra **không** chứng minh đã giao bài. Lịch "Đã diễn ra" **không** nghĩa là khách đồng ý hoặc đã hài lòng. Hết 7 ngày phản đối **không** nghĩa là bài đủ |
| **Bàn giao** | REQ-14, 26; so khớp đầu ra, hạn gốc, quyền hợp lệ, khả năng mở kết quả | *(22/12/2026, F-11 ĐK 50)* "Đã bàn giao" chỉ ghi khi đúng người, đủ mục, đúng định dạng, truy cập được; **không** chứng nhận đúng chuyên môn và không cần khách bấm hài lòng. ~~"Đã bàn giao" không chứng minh đủ cam kết.~~ Nộp một tệp hoặc một dòng chữ không chứng minh đủ. "Đã bàn giao" **không** xóa dấu trễ. "Quá hạn" **không** nghĩa là chuyên gia có lỗi (có thể do khách rút quyền: DSP-10) |
| **Tiền** | Chỉ theo mô hình PO chọn. Thanh toán ngoài chỉ có thông tin do bên liên quan trình nếu được phép | Không tạo sổ giao dịch. Không tự phán **đã trả**, **đã hoàn**, **gian lận**. "Kết thúc không bàn giao" **không** suy ra hoàn tiền (REQ-14) |
| **Vụ việc** | Đề xuất quản lý độc lập theo mã lịch và loại phản ánh | Đóng lịch, khóa tài khoản, hết hạn phản đối buổi **không** tự đóng mọi vụ việc. Không tự kết luận lỗi bên im lặng. Kết luận **không** bằng đã khắc phục |

### iii.2 Tám trạng thái lịch (trích đúng REQ-13, `requirements.md` hiện hành)

> "Danh sách trạng thái lịch hẹn thống nhất: Chờ xác nhận, Đã xác nhận, Đã từ chối, Đã hủy, Đã diễn ra, Không diễn ra do vắng mặt, **Cần kiểm tra** (có phản đối), **Cần xử lý** (lịch chưa diễn ra của chuyên gia bị tạm ngưng, REQ-50d)."

Đếm: 8. Khớp F-11 bảng "Trạng thái lịch". Không thêm trạng thái.

### iii.3 Sáu trạng thái bàn giao (trích đúng REQ-14)

> "gồm sáu trạng thái: Chưa bàn giao, Đã bàn giao, **Kết thúc không bàn giao** (bắt buộc ghi lý do, ví dụ thiếu căn cứ theo REQ-26 hoặc chuyên gia bị tạm ngưng theo REQ-50d; không gộp với "Không áp dụng"), Quá hạn, Không áp dụng (dành cho buổi không diễn ra, REQ-50c), Cần xử lý (REQ-50d; chỉ áp dụng cho bàn giao còn nghĩa vụ chưa hoàn tất, tức Chưa bàn giao hoặc Quá hạn)."

Đếm: 6. Khớp F-11.

### iii.4 Ba nhãn dễ nhầm

| Nhãn | Thuộc | Nghĩa | Khi nào | Không phải |
|---|---|---|---|---|
| **Không áp dụng** | Bàn giao | Không có nghĩa vụ giao vì buổi không diễn ra (REQ-50c) | Lịch bị từ chối, hủy, không diễn ra | Không phải "đã giao", không phải "kết thúc không bàn giao" |
| **Cần xử lý** | Lịch (chưa diễn ra, chuyên gia bị ngưng) **và** Bàn giao (Chưa bàn giao/Quá hạn của buổi đã diễn ra, chuyên gia bị ngưng) | Hai đối tượng **cùng nhãn**, cùng căn cứ REQ-50d. Mốc **48 giờ chỉ áp cho bàn giao** còn nghĩa vụ của buổi đã diễn ra; lịch chưa diễn ra do điều phối xử lý theo nhánh riêng (F-11 ĐK 48) | Chuyên gia bị tạm ngưng | Không phải vụ việc; không phải kỷ luật |
| **Kết thúc không bàn giao** | Bàn giao | Nghĩa vụ không còn thực hiện được, bắt buộc có lý do | Thiếu căn cứ (REQ-26); quá 48 giờ không tiếp tục được; người dùng từ chối (REQ-50d) | Không suy ra giao dịch/hoàn tiền; không phải "Không áp dụng" |

**Mốc hạn và dấu trễ khi kết luận buổi đã diễn ra:** REQ-13: *"Nếu kết luận đã diễn ra thì giữ hạn bàn giao gốc"*; REQ-14: *"Bàn giao trễ vẫn là trễ kể cả sau khi trạng thái đổi sang Đã bàn giao"*. Do đó: giữ **mốc hạn gốc** và **dấu trễ**; không xóa lịch sử bàn giao khi hai bên bất đồng (REQ-13 giữ *"nguyên lịch sử trạng thái gốc"*).

---

## (iv) Quy trình vụ việc đề xuất

**Phạm vi:** quy trình quản lý **theo mã lịch và loại phản ánh**, độc lập với trạng thái lịch và trạng thái bàn giao. Không phải module mới; mức tối thiểu có thể là một sổ vận hành thủ công, hoặc một hành động "Phản ánh về buổi này" trên S-22 và một hàng chờ ở S-43 (đây là **đề xuất mới** cần CH; xem CH-DRAFT-A).

**Hiện trạng (bằng chứng):** REQ-13 chỉ có **phản đối việc buổi đã diễn ra**. F-12 chỉ có báo cáo **nội dung cộng đồng**. Không REQ nào có "khiếu nại", "phản ánh dịch vụ" hoặc "vụ việc" (đã tìm bằng từ khóa `khiếu nại`, `phản ánh` trong `requirements.md`: không có). Nhóm 5 trong Review 10 mới nêu mục tiêu phản hồi **1 ngày làm việc** cho hỗ trợ tài khoản, sau khi PO bố trí người; không phải SLA cho vụ việc dịch vụ.

### iv.1 Bảng trạng thái chuyển

Cột "Hạn": **chưa có số.** Agent không tạo SLA. Mọi mốc dưới đây là chỗ PO điền, hoặc ghi rõ "không có hạn cứng". Cột "Thông báo": trung tính, không kèm nội dung riêng, theo mẫu REQ-27 (tiêu đề chung và liên kết, đăng nhập và kiểm quyền khi mở).

| # | Chuyển | Bên khởi tạo | Điều kiện | Tác động lên lịch/bàn giao | Đường sửa sai | Người trực / thay | Hạn | Thông báo trung tính | Dữ liệu tối thiểu |
|---|---|---|---|---|---|---|---|---|---|
| V1 | (mới) → **Tiếp nhận** | Khách hoặc chuyên gia (người liên quan tới lịch) | Có mã lịch hợp lệ do chính người đó tham gia (*Review 12, Q03: hoặc mã yêu cầu đặt lịch, kể cả khi chưa có lịch; F-11 ĐK 37*); loại phản ánh chọn từ danh sách đóng | **Không đổi** trạng thái lịch hay bàn giao | Gửi nhầm loại: người gửi đổi loại khi chưa xử lý; gửi lặp: gộp, giữ **mốc đầu** | Người nhận chính; người thay **chưa có** (DSP-19) | Mốc tiếp nhận ghi nhận ngay | "CAT đã nhận phản ánh của bạn" | Mã lịch, loại, thời điểm, người gửi, lời nêu ngắn do người gửi chủ động viết |
| V2 | Tiếp nhận → **Phân loại** | Người nhận | Đọc **chỉ** thông tin lịch tối thiểu + cam kết lúc đặt (REQ-50e) | Không | Phân loại sai: người nhận khác rà hoặc người gửi nêu lại | Như V1 | PO điền | Không gửi thêm (tránh thư trùng) | Loại; liên quan an toàn/riêng tư? |
| V3 | Phân loại → **Chờ thông tin từng bên** | Người nhận | Thiếu căn cứ để kết luận | Không | Bên nhận sai yêu cầu: đính chính | Như V1 | PO điền (không tự áp 7 ngày) | Hỏi bên liên quan bằng câu trung tính, cùng một nội dung cho hai bên khi phù hợp | Chỉ câu hỏi; không chuyển lời của bên này sang bên kia nếu bên kia chưa đồng ý |
| V3a | Chờ thông tin → **Bên im lặng** | Hết hạn đã định | Bên chưa trả lời | Không; **không mặc định bên im lặng có lỗi** | Bên im lặng bổ sung khi có dữ liệu mới | Như V1 | Mốc xem xét tiếp (PO điền) | Nhắc trung tính một lần | Không thêm |
| V3b | Chờ thông tin → **Thiếu căn cứ** | Người nhận | Hai bên không đủ chứng cứ | Giữ nguyên trạng thái gốc | Có dữ liệu mới thì mở lại | Như V1 | | "CAT chưa đủ căn cứ để kết luận" | Lý do thiếu |
| V4 | → **Xem xét** | Người nhận | Đủ thông tin hoặc hết thời gian chờ | Không | Người xem xét **không phải người liên quan** (A1 bị phản ánh thì phải có người khác) | Người xem xét độc lập; nếu chỉ một admin thì **ghi "chưa thể vận hành"** | | Không | Chỉ dữ liệu đã được các bên cung cấp |
| V5 | Xem xét → **Kết luận theo thẩm quyền** | Người có thẩm quyền (chưa xác định) | Có căn cứ | **Chỉ qua thao tác hiện có**: kết luận "đã diễn ra" giữ hạn gốc (REQ-13); "không diễn ra" → trạng thái lịch theo REQ-13 | **Khiếu nại kết luận** (V7) | PO xác định người | | "CAT đã có kết luận về phản ánh của bạn" | Kết luận ngắn, không trích dữ liệu riêng |
| V6 | Kết luận → **Theo dõi khắc phục** | Người nhận | Kết luận có việc phải làm (bổ sung bài, trả lời hỏi tiếp) | Không đổi trạng thái bàn giao thứ bảy; giữ dấu trễ | Chuyên gia đang bị ngưng không được nộp (REQ-50d): người nhận ghi "không khắc phục được trên CAT" | Như V1 | Mốc theo dõi (PO điền) | Nhắc trung tính | Việc cần làm, mốc |
| V7 | Kết luận → **Khiếu nại kết luận** | Bên không đồng ý | Có dữ liệu mới hoặc cho rằng sai thủ tục | Không | Người xem lại **khác** người kết luận | Người xem lại độc lập | | Như V1 | Lý do khiếu nại |
| V8 | → **Đóng** | Người nhận | Đã khắc phục **hoặc** kết luận "không khắc phục được trên CAT"; **hai điều này khác nhau và phải ghi riêng** | Không | **Mở lại** nếu bên liên quan nêu dữ liệu mới | Như V1 | | "Phản ánh đã được đóng" | Kết quả đóng |
| V9 | Đóng → **Mở lại** | Người gửi hoặc người nhận | Dữ liệu mới | Không | | Như V1 | | Như V1 | Lý do mở lại |
| V10 | * → **Bảo vệ khẩn cấp** | Bất kỳ bên | Dấu hiệu nguy cơ gây hại hoặc **lộ dữ liệu** (sai khách), ép buộc | Chặn tiếp cận ngay phần liên quan (REQ-26); không chờ phân loại | Người xử lý xem lại sau | Người nhận chính hoặc người thay; **nếu không có ai thì ghi "chưa thể vận hành" và hiện thông tin hỗ trợ (S-25)** | "Ngay khi người trực thấy" (không có SLA) | Trung tính | Tối thiểu |
| V11 | * → **Báo cáo trùng** | Người nhận | Cùng mã lịch + cùng loại + cùng người gửi | Không | Gộp, giữ mốc đầu; người gửi thấy "đã nhận" một lần | | | Không gửi thư trùng | |
| V12 | * → **Thay người xử lý** | Người nhận hoặc PO | Người xử lý nghỉ, hoặc là bên liên quan | Không | Người mới đọc lịch sử, không bắt hai bên kể lại | PO chỉ định (Agent không bổ nhiệm) | | Không | Lịch sử vụ việc |

**Tách xử lý phản ánh khỏi kỷ luật.** Vụ việc trả lời câu hỏi "khách có nhận được điều đã cam kết không và làm gì tiếp". Quyết định **kỷ luật** chuyên gia (ngưng, rời CAT) là việc khác theo REQ-12/REQ-50d, do người có thẩm quyền quyết riêng, không đi tự động từ vụ việc.

### iv.2 Khả năng vận hành thủ công

| Câu hỏi | Trả lời đề xuất |
|---|---|
| Có thể chạy bằng sổ thủ công không? | Có thể **nếu** có người trực có tên và một sổ riêng (không dùng REQ-47: đó là sổ khoảng trống tri thức, sai mục đích). Quản trị viên chỉ thấy dữ liệu lịch tối thiểu (CON-11); sổ không chứa nội dung riêng |
| Kênh nhận | **Chưa có kênh được PO duyệt** (Nhóm 5: "không tự tạo hotline/mailbox"). Nếu kênh là email, ca email lỗi (DSP-17) vẫn xảy ra |
| Phản ánh khi chuyên gia hoặc admin là bên liên quan | Cần người thay. Hiện một admin (chủ dự án): **chưa thể vận hành** theo DSP-19 |
| Cách chứng minh khả thi trước pilot thu phí | Diễn tập 5 vụ giả (thiếu bài, trễ bài, vắng, sai khách, hỏi tiếp không trả lời) với người trực và người thay thật, ghi thời gian thực tế; PO xem trước khi đặt hạn |
| Khối lượng | **Không ước lượng.** Dev/PO cần số buổi dự kiến của pilot để biết |

---

## (v) Tách các đồng hồ

Tất cả theo **giờ Việt Nam (UTC+7)**; ví dụ dùng ca mẫu P1 (buổi kết thúc 11:00 ngày 05/01/2027; E1 đánh dấu "Đã diễn ra" giả định lúc 11:05).

| Đồng hồ | Căn cứ | Bắt đầu từ | Dừng/kéo dài? | Ai mở lại | Kết thúc | P1 (48 giờ) | P2 (10 ngày) |
|---|---|---|---|---|---|---|---|
| **Hạn phản đối buổi** | REQ-13, 14: 7 ngày liên tục | Chuyên gia đánh dấu "Đã diễn ra" **và** trạng thái hiện cho khách | Không dừng; **không kéo dài** nếu đánh dấu muộn (nhưng hạn tính từ lúc đánh dấu hiển thị) | Chỉ quản trị viên khi xử lý lịch "Cần kiểm tra" | Hết 7 ngày | 11:05 ngày 12/01 | 11:05 ngày 12/01 |
| **Hạn giao bài** | REQ-14: giờ kết thúc lịch đã xác nhận cuối cùng + thời hạn gói đã chốt lúc đặt | Giờ kết thúc lịch | Không dừng; đánh dấu muộn không kéo dài; **không cần chờ hết hạn phản đối mới được giao** | Không áp dụng | Giao **đủ và dùng được** (F-11 ĐK 50) hoặc Quá hạn; ~~giao lần đầu~~ | **11:00 ngày 07/01** | **11:00 ngày 15/01** |
| **Đề nghị sửa thông thường** | **Chưa có trong REQ.** Đề xuất: F-11 ĐK 51 | Từ lúc **giao đủ và dùng được**; chưa giao đủ thì chưa chạy | Không dừng; vụ đang xử lý không đóng vì hết hạn | PO | 7 ngày (đề xuất); ~~PO định, ví dụ 3 ngày~~ | Ví dụ F-11 ĐK 51: dùng được 09:00 ngày 12/03 thì trước 09:00 ngày 19/03 | Như P1 |
| **Hỏi tiếp** | **Chưa có** quyền hỏi tiếp chuyên gia trong REQ (REQ-14 là hỏi tiếp AI). Đề xuất: F-10 ĐK 25 (một lượt hỏi rõ) | Từ khi **giao đủ**; ~~thời điểm giao lần đầu~~ | Không dừng; sửa phần thiếu, lỗi tệp, sai người không tốn lượt | PO | 7 ngày với suất pilot (đề xuất); gói P1 giả giữ 3 ngày | 3 ngày từ khi giao đủ (giả: đủ lúc 12:00 07/01 thì đến 12:00 10/01) | Như P1 |
| **Phản ánh** | **Chưa có trong REQ.** Đề xuất: F-11 ĐK 37, 51. Review 10: *"Không tự áp 7 ngày cho mọi tranh chấp"* | Mở **từ khi có yêu cầu**, chưa cần có lịch | Vụ đang xử lý không đóng vì hết hạn | PO | Không có hạn chung. Hết các cửa sổ 7 ngày vẫn nhận: gửi nhầm, ép tiền, sai dữ liệu, an toàn, chưa nhận bài. ~~PO điền theo từng loại~~ | Chưa nhận bài: báo được cả sau 11:05 ngày 12/01 | Như P1 |

**Hệ quả với P2** (RV01, DSP-16): hạn phản đối hết 11:05 ngày 12/01, **trước** hạn giao 15/01 11:00. ~~Từ 12/01 11:05 khách không còn nút nào ngoài vụ việc thủ công.~~ *(22/12/2026)* Bản nháp hiện hành: khách vẫn còn nút **"Báo vấn đề"** (F-11 ĐK 37, 51), "chưa nhận bài" nhận cả sau cửa sổ 7 ngày. REQ hiện hành chưa có đường này nên còn chờ PO (CH-DRAFT-A), và chưa có người tiếp nhận.

**Khi khách không mở được bài hoặc không nhận thư:** thư chỉ có tiêu đề chung và liên kết (REQ-27, F-11 mục 14); không có thư nhắc. Khách chỉ biết khi mở S-22/S-23. Hạn "đề nghị sửa" và "hỏi tiếp" tính từ lúc **giao đủ và dùng được** (F-11 ĐK 50, 51, đề xuất; trước ghi "mở được"), theo kiểm tra khả dụng, để khách không mất quyền vì lỗi truy cập. PO quyết.

**Quy tắc biên đề xuất cho hạn giao (11:00):** xem `ca-mau-chuyen-gia-p1.md` mục "Quy tắc biên". Đó là **đề xuất, chờ PO**.

---

## (vi) Đánh giá sau dịch vụ: ba mức

| Tiêu chí | Mức 1. Giữ REQ-46 (hữu ích / chưa hữu ích) | Mức 2. Thêm khảo sát nội bộ | Mức 3. Mở REQ-15 công khai (qua CH) |
|---|---|---|---|
| **Hiện trạng** | REQ-46 P0: dấu "hữu ích" / "chưa hữu ích" cho *"câu trả lời AI, bài kiến thức, phản hồi cộng đồng và buổi tư vấn"*. F-11 ĐK 13 ghi **[B]**: chưa có ĐK riêng. F-14: chỉ số AI Quality dùng cho AI | **Chưa có.** Đề xuất mới | REQ-15 P1; **ngoài pilot**; CON-07: đứng đầu danh sách cắt. F-10: "REQ-15 chưa bật nên không hiện mục đánh giá" |
| **Điều kiện đủ để đánh giá** | Chưa định nghĩa: buổi "Đã diễn ra"? Đã bàn giao? Không phản đối? | Đề xuất: sau Đã diễn ra hoặc sau Quá hạn; **khách chưa gặp hoặc chưa nhận bài vẫn có đường phản ánh** (không qua mức này) | Đề xuất: buổi Đã diễn ra và không ở "Cần kiểm tra" |
| **Một đánh giá mỗi dịch vụ** | Một lựa chọn hiện hành mỗi (tài khoản, đối tượng) (theo CH-06 cho bài) | Một phiếu mỗi lịch | Một đánh giá mỗi lịch |
| **Sửa hoặc rút** | Bỏ chọn được | Cho sửa trong thời gian PO định | Cho sửa/rút; lịch sử sửa |
| **Trả đũa** | Không hiển thị công khai, chuyên gia không thấy từng người | Chuyên gia chỉ thấy tổng hợp, không thấy người | **Rủi ro cao**: chuyên gia biết người đánh giá qua lịch; cần quy tắc ẩn danh/giới hạn |
| **Đánh giá giả** | Giới hạn: một tài khoản/một lịch | Như mức 1 | Cần chống: người không có lịch hợp lệ không đánh giá được; tài khoản nội bộ loại |
| **Quyền phản hồi của chuyên gia** | Không | Không | Cần; không để chuyên gia tự gỡ ý kiến bất lợi |
| **Mẫu nhỏ** | Số đếm kèm mẫu số; cảnh báo độ phủ (Phụ lục A) | Không hiển thị khi mẫu nhỏ | Dễ sai lệch ở pilot nhỏ; **không nên công khai khi mẫu nhỏ** |
| **Đúng sai của luận giải** | Không xác nhận | Không xác nhận | Đánh giá trải nghiệm **không** chứng nhận độ đúng của luận giải (REQ-16: số lượt thích không là kiến thức chính xác) |
| **Khách chưa được phục vụ** | Có thể bấm "chưa hữu ích" cho buổi nhưng **chưa có nghĩa là phản ánh** | Có thể kèm lựa chọn "chưa nhận bài" nhưng vẫn không thay vụ việc | Không thích hợp |
| **Chi phí / công** | Thấp | Trung bình (thiết kế câu hỏi, đọc tổng hợp) | Cao: kiểm duyệt đánh giá, tranh chấp, pháp lý |
| **Đề xuất** | **Giữ** và định nghĩa điều kiện đủ (cho F-11 ĐK 13) | **Cân nhắc** cho nửa sau pilot, câu hỏi **có cấu trúc**, không ô tự do (ô tự do mở thêm bài toán dữ liệu riêng tư) | **Chưa mở**; chỉ trình sau khi mức 2 có dữ liệu và khi có người xử lý trả đũa |

Quy tắc chung đề xuất: **trình phản hồi nội bộ trước khi mở đánh giá công khai**; đánh giá/hữu ích **không** thay phản ánh và **không** là xác nhận dịch vụ hoàn thành (RV04).

---

## (vii) Tầng tài liệu: điều nào ở đâu

| Điều | Requirements | Quy trình nghiệp vụ | Feature | UI | Dev |
|---|---|---|---|---|---|
| Pilot không tích hợp thanh toán; CAT không ghi nhận giao dịch | **X** (REQ-13 đã có) | | | Câu "CAT không xác nhận thanh toán" ở S-20/S-21 | |
| Suất miễn phí cấm đòi tiền; kênh báo vi phạm | **X** (điều kiện dịch vụ) | Quy trình vụ việc loại "đòi tiền" | F-10 (giá 0), F-11 | Nhãn "Suất miễn phí" | |
| Gói: bao gồm/loại trừ, đầu ra, hỏi tiếp, hủy | **X** (REQ-42) | | F-10 | S-30, S-21 | Lưu phiên bản gói |
| Lưu cam kết theo lần đặt | **X** (REQ-50a) | | F-11 ĐK 1 | S-22 | Cách lưu |
| Ý nghĩa "Đã bàn giao" so với "đủ cam kết" | **X** (REQ-14) | Cách ghi ở vụ việc | F-11 | Nhãn S-22/S-23/S-32 | |
| Hạn biên 11:00 | **X** (REQ-14 định nghĩa hạn) | | F-11 ĐK 6 | Hiển thị thời gian còn lại | Độ phân giải thời gian |
| Quy trình vụ việc (V1..V12) | Nghĩa vụ CAT xử lý và phạm vi | **X** | Hàng chờ/hành động | S-22, S-43 | Lưu, quyền |
| Đồng hồ: đề nghị sửa, hỏi tiếp, hạn phản ánh | **X** nếu thêm quyền | Cách tính mốc | F-11 | Hiển thị hạn | |
| Admin không mở nội dung riêng (CON-11); chứng từ tự nguyện | **X** (quyết định riêng của PO) | Cách tiếp nhận | | | Phân quyền, lưu, xóa |
| Không tự khôi phục quyền sau bàn giao/ngưng | **X** (REQ-26, 50d) | | F-11 | | |
| Đánh giá 3 mức | **X** (REQ-46/15) | | F-11/F-10 | S-50 nếu REQ-15 | |
| Người trực, người thay | Điều kiện vận hành (Nhóm 5) | **X** | | | |
| Thông báo trung tính | REQ-27 | Bảng sự kiện | F-11 mục 14 | S-26 | Gửi thư |

---

## (viii) Ảnh hưởng, phần thủ công, điều cần Dev ước lượng, điều kiện trước pilot thu phí

**Nhóm bàn giao** (Review 10 mục 9, G0..G4): các đề xuất ở đây ảnh hưởng **G2** (F-10, F-11 lịch/bàn giao, F-12/F-13 phần độc lập). **Phải loại trừ khỏi G2 các phần dịch vụ thu phí, chế tài và xử lý vụ việc chưa được PO xác nhận.** Phần lịch/bàn giao hiện có (tám trạng thái, sáu trạng thái, hạn, REQ-50) vẫn giao độc lập được. Không nhóm nào bị chặn bởi Golden Dataset.

| Hạng mục | Nội dung |
|---|---|
| **Ảnh hưởng nhóm** | G2 (chủ yếu); G1 nhẹ (F-02 #35: kênh hỗ trợ). G0, G3, G4 không bị ảnh hưởng |
| **Phần làm thủ công** | Nhận và ghi phản ánh; xem xét; liên lạc hai bên; ghi kết luận; theo dõi khắc phục; xử lý thay người; kiểm tra vi phạm "đòi tiền" |
| **Dev cần ước lượng** | Lưu điều kiện gói theo lần đặt; kiểm phiên bản gói lúc xác nhận; nút "Phản ánh" và hàng chờ ở S-43 (nếu PO chọn); độ phân giải thời gian ở hạn; chống gửi lặp; quyền xem vụ việc cho từng vai; xóa dữ liệu vụ việc (CON-04) |
| **Điều kiện trước pilot thu phí (M2)** | (1) PO chọn M2 bằng văn bản riêng; (2) người chính và người thay nhận phản ánh có tên, kênh nhận (không phụ thuộc email); (3) điều kiện dịch vụ công bố trước khi đặt; (4) quy tắc thời điểm trả tiền, hủy, hoàn trực tiếp; (5) ý kiến luật sư Việt Nam về các mục ở (i); (6) quyết định về chứng từ (RV03); (7) vụ việc thủ công đã diễn tập; (8) #35 ca 3 (khóa/mất liên kết) có phương án; (9) CH-DRAFT-A hoặc bản được cấp mã đã được PO duyệt đúng văn bản |
| **Điều kiện cho đánh giá giao diện bằng dữ liệu giả** | Không cần các điều kiện trên; Dev vẫn có thể đánh giá giao diện lịch/bàn giao theo REQ hiện hành |

**Điểm cần PO quyết (tách riêng, mỗi ý trả lời riêng):**
1. Chọn mô hình dịch vụ pilot: M1 giới hạn hay M2 có điều kiện (không mở M3, M4).
2. ~~"Lúc đặt" tính từ lúc gửi yêu cầu hay lúc chuyên gia xác nhận.~~ *Review 12: không còn là câu hỏi; chỉ đạo PO chuyển mốc sang lần đồng thuận cuối còn hiệu lực; chỉ còn duyệt câu chữ CH-07.*
3. Có thêm đường phản ánh cho khách (không phải phản đối buổi) hay chỉ làm thủ công ngoài ứng dụng.
4. Có thêm quyền hỏi tiếp chuyên gia vào gói hay không.
5. Quy tắc biên đúng giờ (xem ca mẫu).
6. Gói không có đầu ra bàn giao xử lý thế nào (liên quan P1 v2).
7. Có nhận chứng từ chuyển tiền hay không (RV03).
8. Mức đánh giá sau dịch vụ.

---

## (ix) Bổ sung Review 12: đặt lịch trước, mua gói sau

**Lớp.** *Chỉ đạo PO* (prompt hợp nhất mục 0): khách gửi yêu cầu → chuyên gia xem xét, được không nhận hoặc đề nghị khác → chỉ sau khi hai bên đồng thuận lịch mới mở bước mua gói; gửi yêu cầu không buộc chuyên gia nhận việc hay trả bài; không có đường mua trước qua hồ sơ, danh mục gói, cộng đồng, liên kết cũ, luồng đặt lại. *Đề xuất* (PO chọn từng ý): mọi mốc giờ, giữ chỗ, tải công việc, thư mới, mô hình tiền. Câu chữ REQ: `changes/CH-07-dat-lich-truoc-mua-sau.md` (mã tạm). Điều kiện: F-10 ĐK 22–29, F-11 ĐK 23–54. **Cập nhật 22/12/2026** (`changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 2–4): các phương án đề xuất đã áp vào bản thử, chờ PO xác nhận; CH-07 tách ba phần A (thứ tự), B (0 đồng), C (thu phí). Trạng thái, thông báo, chỉ số: `design/dat-lich-trang-thai-va-thong-bao.md`.

### ix.1 Quy trình trước và sau đồng thuận

| Giai đoạn | Khách | Chuyên gia | CAT kiểm soát | Tiền | Nghĩa vụ bàn giao |
|---|---|---|---|---|---|
| Xem hồ sơ | Xem phương pháp, phạm vi, giá tham khảo, mẫu đầu ra | Khai báo trước, khoảng trống giữa hai buổi, giờ nhận, trần buổi và trần đầu ra theo ngày đến hạn | Không có nút mua | Không | Không |
| Yêu cầu | Gửi nhu cầu, 1–3 giờ ưu tiên, gói quan tâm tùy chọn; sửa hoặc rút | Nhận theo yêu cầu, đề xuất khác, hỏi làm rõ, từ chối | Không chiếm giờ; chống trùng | Không | Không |
| Đề nghị | So sánh với yêu cầu gốc | Một gói, tối đa hai giờ thay thế | Phiên bản có hạn chung và hạn riêng từng giờ, kiểm trần đầu ra, chưa giữ giờ | Không | Không |
| Đồng thuận | Đồng ý đúng một phiên bản | Đã cam kết nhận nếu khách hoàn tất trong hạn | Kiểm lại đồng thời tám điều kiện (F-11 ĐK 40); đạt mới ghi đồng thuận và lấy một giờ, một suất | Không | Không |
| Hoàn tất | Miễn phí: xác nhận 0 đồng; có phí (mô phỏng): mua đúng đề nghị | Nhận thông báo, không duyệt lại | Xác nhận một lần | Pilot: không có giao dịch | Chưa (buổi chưa diễn ra) |
| Lịch chính thức → sau buổi | Chuẩn bị dữ liệu tối thiểu; gặp; kiểm tra kết quả; báo vấn đề | Ghi nhận buổi; nộp đủ | REQ-13, 14, 26, 50 hiện hành | Không | Theo REQ-14 từ khi đã diễn ra |

### ix.2 Mô hình tiền dưới thứ tự mới

| Mô hình (mục i) | Sau Review 12 |
|---|---|
| M1 pilot miễn phí | Phù hợp nhất (Q01, đề xuất): hoàn tất bằng xác nhận 0 đồng; cấm đòi cọc, tiền, mua thêm; PO chưa xác nhận CH-07 phần A và B thì không mở đặt lịch thật; không phải chờ phần C |
| M2 trả trực tiếp | Không mở theo luồng tự động: CAT không tự chứng minh đã mua, không bảo đảm giữ chỗ; nếu chọn cần quyết định riêng về xác nhận hai phía, hạn đối soát, người xử lý, trách nhiệm hoàn tiền |
| M3/M4 thu qua CAT, giữ tiền | Ngoài phạm vi; chỉ mô phỏng bước mua sau đồng thuận để thử giao diện; không chọn kênh |

### ix.3 Vận hành khi thiếu người

Chưa có người tiếp nhận phản ánh thì không mở lịch mới (F-10 ĐK 26). Ngưng chuyên gia trước khi có lịch: yêu cầu và đề nghị hết hiệu lực, không dùng mốc 48 giờ (F-11 ĐK 36, 48); lịch chờ theo luồng cũ vẫn vào "Cần xử lý" (ĐK 49). Hàng việc điều phối ở F-11 ĐK 52. Điều phối không nhận lịch thay chuyên gia. Bảng mức Khẩn/Cao/Thường và giao ca ở `design/van-hanh-ho-tro-pilot.md` mục 4.

### ix.4 Điểm PO chọn riêng (bổ sung danh sách ở mục viii)

9. Q01 pilot miễn phí theo lời mời (giới hạn số lịch bằng năng lực xử lý).
10. Mốc phản hồi chuyên gia [24 giờ]. 11. Hạn xem đề nghị [12 giờ]. 12. Giữ chỗ có phí [15 phút]. 13. Thời gian báo trước theo gói, tách khỏi khoảng trống giữa hai buổi. 14. Trần đầu ra theo ngày đến hạn. 15. Một yêu cầu mở cho cùng khách, chuyên gia, chủ đề. 16. Một lượt hỏi làm rõ. 17. Thư cho từng sự kiện mới (CH-07 mục 2.9). 18. Mở thu phí: quyết định riêng, sau pilot.

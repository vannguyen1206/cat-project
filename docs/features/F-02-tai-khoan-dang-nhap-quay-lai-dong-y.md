# F-02 Tài khoản, đăng nhập, quay lại đúng đích và đồng ý theo mục đích

**Trạng thái:** Bản nháp (bản 4, 2026-12-20; bản 3 đã kiểm lại hai lần (R-03 lần 2, 3), bản 4 sửa theo lần 3, chưa kiểm lại; bản 2 sửa theo R-03 bản 1: 20 Nặng, 13 Nhẹ; bản 3 sửa 3 Nặng và 4 Nhẹ phát hiện khi kiểm lại bản 2; kết quả ở `docs/reviews/R-03-spec-F-02.md`)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt F-02.** PO duyệt từng bản riêng, theo đúng phiên bản và mã băm ghi ở bản gửi.
**Xong:** chưa

## Tóm tắt
Người dùng tạo tài khoản bằng email, tự khai đủ 18 tuổi, đồng ý chính sách, **đặt mật khẩu khi xác nhận email**; đăng nhập, đăng xuất, lấy lại mật khẩu. Khách đọc được nội dung được phép mà không lộ thêm gì. Khi khách bấm hành động cần đăng nhập, hệ thống giữ **đích** (không giữ hành động), đăng nhập xong đưa về đúng đích, kiểm lại quyền ở đích và **không tự làm gì thay người dùng**. Quyền dùng dữ liệu cho từng mục đích tách khỏi việc đồng ý chính sách, mặc định chưa cho phép, thu hồi được và nói rõ hệ quả.

## Phục vụ
- REQ-02, REQ-45, REQ-09, CON-03, CON-13, CH-01; kiểm tra T-20, VIS-02 (phần đăng nhập và quay lại), ST-08, ST-13 (bảo mật; chỉ là ca chờ, không ghi đạt).
- Nối F-01: hợp đồng đích (`/discuss/<linkToken>`, `/article/<mã bài>`), điều kiện F-01 #3, #5, #7, #16, #17; bảng "Điều kiện F-01 chuyển sang F-02".
- **VIS-01, VIS-06, VIS-07 không thuộc F-02:** nội dung Cộng đồng và đếm phản hồi cho khách do F-03; nội dung cũ và chuyển đổi phạm vi do F-04 (VIS-07, theo bảng thứ tự ở F-01); hồ sơ chuyên gia cho khách do F-10 (mã đề xuất ở ma trận MVP). F-02 chỉ sở hữu **cổng** (khu nào cần đăng nhập, bị chặn thế nào) và sổ quyền theo mục đích; các ca #13, #14, #26 chỉ kiểm cổng và dữ liệu giả, còn kiểm nội dung thật ở tính năng nhận.

## Mục tiêu, giá trị, vai trò
- **Mục tiêu:** ai cũng vào đọc được phần được phép; muốn làm điều riêng tư thì đăng nhập một lần và quay về đúng chỗ; không ai bị coi là đã đồng ý điều họ chưa đồng ý.
- **Giá trị người dùng:** không mất ngữ cảnh khi đăng nhập; biết dữ liệu của mình ai nhận, dùng bao lâu, thu hồi thế nào; không bị tự gửi câu hỏi, tự lưu ghi chú hay tự đặt lịch.
- **Vai trò** (theo requirements.md): *Khách* (chưa đăng nhập); *Người dùng* (đã đăng nhập; trong tài liệu này gọi "người dùng" để không nhầm với phạm vi "Thành viên CAT" của nội dung); *tài khoản chờ xác nhận* (là trạng thái của tài khoản, không có phiên và không có quyền). *Chuyên gia* và *Quản trị viên* đăng nhập cùng cơ chế nhưng tài khoản của họ do PO mời (REQ-12): cách tạo, đặt mật khẩu, tự khai 18 tuổi và chính sách của họ thuộc F-10 và F-07; **chưa quyết:** email trùng giữa đăng ký thường và lời mời chuyên gia (ux.md: một email một vai trò chính) giao F-10.

## Phạm vi, hoãn, điều kiện bắt đầu và kết thúc
- **Trong phạm vi:** đăng ký, xác nhận email và đặt mật khẩu, 18 tuổi tự khai, đồng ý chính sách, đăng nhập, đăng xuất, quên và đặt lại mật khẩu, hết phiên, đích quay lại, quyền theo mục đích (xem, cấp, thu hồi, thu hẹp), cổng khách và người dùng.
- **Hoãn:** đăng nhập mạng xã hội hay số điện thoại; xác minh tuổi bằng giấy tờ (CON-13 chỉ tự khai); xác thực hai bước; đổi email; quản lý thiết bị; **xóa lá số, ghi chú, phiên AI, Tâm sự và tài khoản (REQ-18, 23, CON-04): chưa có tính năng, đề xuất F-13 ở ma trận MVP**; S-24 của F-02 chỉ có phần quyền theo mục đích, các nút xóa của ux.md thuộc F-13; nội dung đọc thật (F-03), soạn bài (F-04), lưu ghi chú (F-05), hỏi AI và hạn mức (F-06).
- **Bắt đầu:** người dùng mở CAT lần đầu (khách) hoặc đã có tài khoản. **Kết thúc:** có phiên hợp lệ và đã về đích; hoặc người dùng hủy, không có gì được tạo hay đổi ngoài những gì mô tả.

## Ranh giới trách nhiệm
- F-02 sở hữu: tài khoản và trạng thái tài khoản, phiên, **hợp đồng đích quay lại**, **sổ quyền theo mục đích** (văn bản đồng ý, phiên bản, cấp, thu hồi), nội dung các thư của F-02, thông báo "sẽ không tự gửi", cổng khách.
- F-02 không sở hữu nội dung ở đích. Đích tự kiểm quyền. Nơi **dùng** quyền (AI đọc dữ liệu, chuyên gia xem, đăng công khai) kiểm quyền lúc dùng và chặn khi đã thu hồi; kiểm đầu cuối ở tính năng nhận.
- Cách làm kỹ thuật (lưu phiên, ký mã, thư viện, bộ đếm theo địa chỉ mạng, tiêu đề bộ nhớ đệm) do Dev chọn; đặc tả nêu hành vi người dùng thấy và giới hạn. Nếu Dev thêm giới hạn theo địa chỉ mạng thì **không được làm đổi thông báo** hay lộ tài khoản có tồn tại hay không.

## Ví dụ với giá trị thật (dữ liệu giả)
Lan (`lan@example.test`, tên hiển thị "Lan") là khách, mở bài "Số chủ đạo là gì?" (`kb-002`), bấm "Đăng nhập để tham gia thảo luận". Màn đăng nhập ghi: "Sau khi đăng nhập bạn sẽ quay lại đúng chỗ đang làm. CAT sẽ không tự gửi, tự lưu hay đặt lịch thay bạn." Lan chọn "Tạo tài khoản": nhập email, tên "Lan", tự khai 18 tuổi, đồng ý chính sách bản `2026-12` (không có ô mật khẩu). Hệ thống gửi thư "Xác nhận email CAT". Lan mở liên kết (cùng trình duyệt, kể cả ở thẻ mới) trong 24 giờ, đặt mật khẩu `Mat-khau-mau-1`, thấy "Email đã được xác nhận", bấm Đăng nhập, và về chủ đề "Số chủ đạo trong quan hệ" (phạm vi Thành viên CAT). Không lượt AI nào bị trừ, không phản hồi nào được gửi. Mục "Dùng cho AI" ở Quyền riêng tư: cả sáu nhóm dữ liệu đều **Chưa cho phép**.
Ví dụ lệch: Lan bấm nút của bài, trong lúc đăng nhập chủ đề bị thu hẹp xuống Chỉ mình tôi: Lan thấy "Nội dung không khả dụng", không có tiêu đề hay phản hồi. Ví dụ hết phiên: Minh (`minh@example.test`) đang gõ 300 ký tự ghi chú riêng, phiên hết hạn; bấm Lưu thì không lưu, hiện "Phiên đã hết hạn" (màn này **không hiện** chữ đang gõ); đăng nhập lại bằng Minh thì chữ còn nguyên, chưa lưu (theo đề xuất Q1); đăng nhập bằng Lan thì chữ bị xóa và không chuyển cho Lan.

## Thông tin hiển thị hoặc lưu
Tham số trong ngoặc vuông là **đề xuất chờ PO (Q2)**. Quy tắc đánh dấu **[Đ]** là đề xuất của Agent chưa phải yêu cầu đã duyệt (xem "Quy tắc đề xuất chờ PO").
| Tên | Ý nghĩa | Ví dụ | Quy tắc (bắt buộc, mặc định, kiểm tra, quyền xem/sửa) |
|---|---|---|---|
| Email | định danh đăng nhập và nơi nhận thư | `lan@example.test` | bắt buộc; đúng dạng email; **không phân biệt hoa thường** (kiểm ở #4); một email một tài khoản; chỉ chủ xem; không bao giờ hiện cho người khác hay khách |
| Mật khẩu | bí mật đăng nhập; **đặt ở bước xác nhận email [Đ]** | `Mat-khau-mau-1` | bắt buộc; [≥10 ký tự], khác email (kiểm ở #5); không hiện lại, không ghi nhật ký; chỉ chủ đặt hoặc đặt lại |
| Tên hiển thị | tên người khác thấy trong Cộng đồng | Lan | bắt buộc; [2 đến 40 ký tự] [Đ]; cắt khoảng trắng đầu cuối; không dùng để tính lá số; người đăng ký được báo tên này có thể hiện cho người khác khi họ tự chọn công khai bài (REQ-04); tên giả mạo vai trò ("Quản trị", "Chuyên gia…") **chưa quy định**, giao F-12 (kiểm duyệt) |
| Tự khai đủ 18 tuổi | xác nhận của người dùng (CON-13) | đã đánh dấu | bắt buộc; không đánh dấu sẵn; chủ email **khai lại ở màn xác nhận**, ghi ngày giờ lúc xác nhận (lời khai ở S-02 chỉ để chặn sớm, không được tính); không phải xác minh tuổi |
| Đồng ý chính sách | đồng ý chính sách quyền riêng tư (khác quyền mục đích) | bản `2026-12` | bắt buộc; không đánh dấu sẵn; chủ email đồng ý lại ở màn xác nhận, ghi mã bản và ngày giờ lúc xác nhận (bản hiện hành lúc đó); đổi bản thì hỏi lại ở lần đăng nhập kế tiếp [Đ] (#32) |
| Trạng thái tài khoản | chờ xác nhận, hoạt động, bị khóa, đã xóa | hoạt động | chờ xác nhận: không có mật khẩu, không đăng nhập được, [xóa sau 7 ngày kể từ lần đăng ký đầu tiên] (#30); khóa hoặc đã xóa: không đăng nhập, thông báo như sai mật khẩu |
| Liên kết xác nhận email | chứng minh quyền sở hữu email | — | dùng một lần; [hết hạn sau 24 giờ]; liên kết mới vô hiệu liên kết cũ |
| Liên kết đặt lại mật khẩu | đặt mật khẩu mới | — | dùng một lần; [hết hạn sau 60 phút]; yêu cầu mới vô hiệu cái cũ |
| Phiên đăng nhập | trạng thái đăng nhập của một trình duyệt | — | [hết sau 24 giờ không hoạt động hoặc 7 ngày kể từ lúc đăng nhập]; đăng xuất kết thúc phiên đó; xác nhận email không tự tạo phiên [Đ] |
| Đích quay lại | nơi về sau đăng nhập | `/article/kb-002` | **chỉ do hệ thống cấp** khi khách bấm hành động hoặc mở trang cần đăng nhập, thuộc danh sách và đúng định dạng (bảng "Đích quay lại"); [hạn 24 giờ]; giữ ở trình duyệt đã bấm (kể cả thẻ khác); tham số `next` trên địa chỉ **bị bỏ qua hoàn toàn** |
| Quyền theo mục đích | một dòng mỗi lần cấp hoặc thu hồi | AI, nhóm "Lá số", văn bản `ai-2026-12` | mặc định **chưa cho phép**; ghi chủ, mục đích, nhóm dữ liệu, bên nhận, thời hạn, mã văn bản, ngày cấp, ngày thu hồi; không sửa dòng cũ; chủ xem và đổi. **Quy ước mã văn bản:** `ai-AAAA-MM`, `cm-AAAA-MM` (cộng đồng, đối chiếu), `pc-AAAA-MM` (chính sách; ví dụ chính sách hiện hành `pc-2026-12`, viết tắt "bản 2026-12" trên màn hình) |

## Màn hình hoặc nơi liên quan
S-02 (đăng ký), S-03 (đăng nhập, quên mật khẩu), S-27 (đăng nhập để tiếp tục; biến thể "Phiên đã hết hạn" **đề xuất bổ sung vào ux.md**), S-24 (quyền riêng tư, bốn phần, xem "Quyền theo mục đích"), S-28, S-04/S-05, S-20 (chỉ phần khách được xem), S-26 (thư; xem "Các thư của F-02"). Màn **chưa có mã trong ux.md và đề xuất bổ sung**: "Kiểm tra email", "Đặt mật khẩu để hoàn tất", "Email đã được xác nhận", "Liên kết không dùng được", "Đặt mật khẩu mới", hộp hỏi quyền tại chỗ (từ chối thì tiếp tục không dùng dữ liệu cá nhân). Cập nhật ux.md là việc của vòng sau, cần PO đồng ý (Q4).

## Đích quay lại: giữ gì, về đâu, không làm gì
Đích do hệ thống cấp, đúng định dạng: bài `kb-` và ít nhất 3 chữ số; chủ đề UUID chữ thường (8-4-4-4-12); chuyên gia `ex-` và ít nhất 3 chữ số; gói `pk-` và ít nhất 3 chữ số; liên kết thảo luận `/discuss/<linkToken>` do F-01 cấp. Mã sai định dạng hoặc không nằm trong danh sách: bỏ qua. Quyền kiểm lại ngay lúc tới đích; không hành động nào tự chạy.
**Hòa giải với F-01 #3:** F-01 #3 (đã duyệt) là đích hệ thống cấp cho hai nút của F-01 và việc bỏ qua giá trị độc hại. F-02 **mở rộng** danh sách đích cho các hành động ngoài F-01, không đổi hành vi F-01. Khi khách mở đăng nhập bằng nút Đăng nhập chung (không qua nút hành động), đích mặc định là **trang khách đang xem nếu thuộc danh sách** (với F-01 #3 là chính bài "Số chủ đạo"), nếu không thì Khám phá.
| Hành động khách bấm hoặc mở | Đích sau đăng nhập | Giữ | Không giữ, không làm | Nếu đích đã đổi |
|---|---|---|---|---|
| Tham gia thảo luận (F-01) | `/discuss/<linkToken>` rồi chủ đề | mã liên kết | không đọc phạm vi hay mã chủ đề từ trình duyệt | khác lúc dựng trang, mã giả, hết hạn: "Nội dung không khả dụng" (F-01 #5, #17) |
| Hỏi AI về bài (F-06) | `/article/<mã bài>` | mã bài | không gửi tin, không trừ lượt, không tạo phiên | bài đã rút: 404 chung |
| Trả lời | chủ đề đó, ô trả lời rỗng | mã chủ đề | không lưu chữ khách gõ, không đăng | chủ đề không còn khả dụng: S-28; **không** chuyển sang chủ đề khác |
| Đánh dấu hữu ích | chủ đề đó | mã chủ đề, mã phản hồi | không đánh dấu | như trên |
| Lưu thành ghi chú (F-05) | chủ đề kèm vị trí phản hồi | mã chủ đề, mã phản hồi (con trỏ) | không lưu ghi chú, không sao chép chữ | phản hồi bị thu hẹp hoặc xóa: S-28 |
| Đăng bài mới (F-04) | trang soạn bài rỗng | không có | không lưu chữ, không đăng | — |
| Đặt lịch hoặc liên hệ chuyên gia | trang chuyên gia kèm mã gói nếu có | mã chuyên gia, mã gói | không tạo lịch, không giữ giờ, không chia sẻ dữ liệu; kiểm lại gói và lịch ở đích | chuyên gia tạm ngưng: "Không tìm thấy" (404 chung); gói gỡ: trang chuyên gia không còn gói đó |
| Tab Hồ sơ hoặc Hỏi AI (ux.md mục 3) | chính tab đó | tên tab | không tạo gì | — |
| Mở thẳng chủ đề Thành viên, Quyền riêng tư, trang soạn ghi chú | chính trang đó | địa chỉ trang (đúng danh sách) | không tạo gì | như đích tương ứng |
| Đăng nhập chung (nút Đăng nhập) | trang đang xem nếu thuộc danh sách, không thì Khám phá | địa chỉ trang | — | — |
**Đích riêng của một tài khoản** (bản nháp, ghi chú, phiên AI, lá số của tài khoản A) **không** thuộc danh sách; nếu tài khoản đổi (A hết phiên rồi B đăng nhập) thì đích riêng bị bỏ và người dùng về Khám phá kèm "Bạn đã đăng nhập bằng tài khoản khác, nội dung đang soạn không được chuyển".
**Vòng đời:** đích được giữ qua đăng ký và xác nhận email **ở cùng trình duyệt, kể cả thẻ khác hoặc ứng dụng thư mở lại trình duyệt đó**; ở thiết bị hoặc trình duyệt khác thì đăng nhập về Khám phá; quá 24 giờ thì bị bỏ và về Khám phá, không báo lỗi.

## Các thư của F-02 (S-26)
Mọi thư chỉ có tiêu đề chung và liên kết, không chứa dữ liệu riêng hay mật khẩu (REQ-27). Năm loại:
| Thư | Tiêu đề | Gửi khi | Nội dung tối thiểu |
|---|---|---|---|
| Xác nhận email | Xác nhận email CAT | đăng ký, đăng ký lại khi chờ xác nhận, "Gửi lại", quên mật khẩu của tài khoản chờ | liên kết đặt mật khẩu và xác nhận, hạn, "bỏ qua nếu không phải bạn" |
| Đã có tài khoản | Email này đã có tài khoản CAT | đăng ký bằng email của tài khoản hoạt động | liên kết đăng nhập và liên kết quên mật khẩu; không có dữ liệu tài khoản |
| Đặt lại mật khẩu | Đặt lại mật khẩu CAT | quên mật khẩu của tài khoản hoạt động | liên kết đặt lại, hạn, "bỏ qua nếu không phải bạn" |
| Mật khẩu đã đổi [Đ] | Mật khẩu CAT của bạn vừa được đổi | sau khi đặt lại mật khẩu | giờ đổi, "nếu không phải bạn hãy đặt lại ngay" (đáp ứng biện pháp "thông báo khi đổi" của security.md, ST-08) |
| Nhiều lần đăng nhập sai [Đ] | Có nhiều lần đăng nhập sai vào tài khoản CAT | sai lần thứ 5 của tài khoản hoạt động | giờ, liên kết quên mật khẩu |
Email không có tài khoản không nhận thư nào. Thư "đã có tài khoản" cũng chịu giới hạn gửi (5 thư trong 24 giờ trượt).

## Quyền theo mục đích (S-24 có bốn phần)
Đồng ý chính sách là một việc, quyền dữ liệu là việc khác; chính sách **không** bật quyền nào. Mọi quyền mặc định **Chưa cho phép**. Chỉ hiện mục đích đang bật trong pilot; **"Đóng góp kho tri thức" không hiện** vì REQ-48 hoãn (requirements: tab hay nút của chức năng chưa bật không hiển thị). Nội dung thẻ bám data.md mục 5; câu chữ cụ thể là **đề xuất chờ PO duyệt chữ (Q4)**.
| Phần | Cách cấp | Dữ liệu nào | Ai nhận | Bao lâu | Thu hồi thế nào | Thu hồi thì sao | Từ chối thì sao |
|---|---|---|---|---|---|---|---|
| **A. Dùng cho AI** (thường trực, **bật riêng từng nhóm**: ngày giờ sinh, họ tên khai sinh, lá số, ghi chú, lịch sử trao đổi AI, Tâm sự) | nút Cho phép trên từng nhóm, hoặc hộp hỏi tại chỗ khi dùng lần đầu | nhóm được bật | **nhà cung cấp AI bên ngoài qua cổng AI của CAT**, có thể xử lý ở nước ngoài; điều khoản lưu của họ nêu trong văn bản đồng ý | đến khi thu hồi [không hạn mặc định] | thu hồi từng nhóm ở S-24 | từ lần gọi sau nhóm đó không được đưa cho AI; tóm tắt phiên có nhóm đó bị **sinh lại hoặc xóa**; lượt đã gửi ra ngoài không thu lại được; dữ liệu không bị xóa | vẫn hỏi AI, nhưng AI không đọc nhóm đó |
| **B. Đối chiếu giữa các lĩnh vực** (REQ-31, thường trường) | nút Cho phép | hai kết quả người dùng chọn mỗi lần đặt cạnh | chỉ người dùng (và AI nếu nhóm tương ứng ở A cũng bật) | đến khi thu hồi | thu hồi ở S-24 | phần đối chiếu ẩn; kết quả gốc giữ nguyên | không dùng được màn đặt cạnh |
| **C. Chia sẻ với chuyên gia** (**theo từng buổi**, không có công tắc chung) | chọn phần chia sẻ khi đặt lịch (F-11) | phần chọn cho buổi đó | một chuyên gia | đến khi bàn giao hoặc thu hồi; mở lại cần quyền mới | S-24 liệt kê các buổi đang chia sẻ, mỗi buổi một nút Thu hồi | chuyên gia ngừng truy cập ngay; chưa bàn giao thì chỉ giao phần còn đủ căn cứ; có thể "Kết thúc không bàn giao" (REQ-26) | vẫn đặt lịch, chuyên gia chỉ thấy phần bạn tự gõ |
| **D. Công khai Cộng đồng** (**theo từng bài và từng phản hồi**, không mặc định, không lưu làm mặc định; hai mức Thành viên CAT và Internet; đăng ở Thành viên CAT **không cần cấp quyền trước**, REQ-04) | chọn khi đăng, có xem trước | các trường người dùng chọn ở xem trước | thành viên hoặc khách trên Internet theo mức chọn | đến khi thu hẹp hoặc xóa | S-24 liệt kê nội dung đang công khai, mỗi mục một nút Thu hẹp | về phạm vi hẹp hơn (Internet về Thành viên; Thành viên về Chỉ mình tôi); người không đủ quyền không xem; phần người khác đã trích ngừng dùng (REQ-23); **bản đã sao chép ngoài Internet không thu lại được** | chỉ đăng ở Thành viên hoặc Chỉ mình tôi |
Phần C và D **không** hiện nhãn "Chưa cho phép" chung. Văn bản đồng ý đổi phiên bản: mục bị ảnh hưởng về "Cần đồng ý lại", xem như chưa cho phép (#24).

## Cách hoạt động
**A. Đăng ký và xác nhận email**
1. S-02: email, tên hiển thị, hai ô không đánh dấu sẵn ("Tôi tự khai đủ 18 tuổi", "Tôi đồng ý Chính sách… bản 2026-12"), dòng "Bạn sẽ đặt mật khẩu ở bước xác nhận email". Chưa đánh dấu 18 tuổi: chặn, không lưu gì, "CAT chỉ dành cho người từ 18 tuổi trở lên" (CON-13).
2. Gửi hợp lệ: tạo tài khoản **chờ xác nhận** (không có mật khẩu), gửi thư xác nhận, hiện "Kiểm tra email" kèm nút "Gửi lại". Màn này **giống hệt** cho email mới, email đã có tài khoản hoạt động và email đang chờ xác nhận.
3. Email của tài khoản hoạt động: không tạo gì, gửi thư "Đã có tài khoản". Email đang chờ xác nhận: **gửi thư xác nhận mới, liên kết cũ vô hiệu; không thay tên, tự khai 18 tuổi hay chính sách đã có** (kẻ đăng ký trước không được ghi đè dữ liệu của chủ thật). Mật khẩu, tên hiển thị, tự khai 18 tuổi và đồng ý chính sách **do chính người bấm liên kết khai lại ở màn xác nhận** (ghi ngày lúc xác nhận), nên kẻ đăng ký trước bằng email của người khác không đặt được mật khẩu, không vào được tài khoản và không để lại lời khai thay chủ email.
4. Liên kết còn hạn: màn "Đặt mật khẩu để hoàn tất" kèm tên hiển thị (2 đến 40 ký tự; **điền sẵn tên người đăng ký đã gõ để chủ email thấy và sửa**, vì chủ email là người chịu trách nhiệm tên đó; tên không phải bí mật) và hai ô không đánh dấu sẵn (18 tuổi, chính sách); thiếu ô hoặc tên sai thì chặn, liên kết vẫn dùng được; mật khẩu hợp lệ thì tài khoản **hoạt động** (ghi ngày xác nhận), hiện "Email đã được xác nhận" và nút Đăng nhập, **không tự đăng nhập**. Mật khẩu không hợp lệ: báo, liên kết vẫn dùng được. Liên kết hết hạn, đã dùng, sai: "Liên kết không dùng được" và ô nhận liên kết mới.
5. Tài khoản chờ bị xóa sau 7 ngày kể từ **lần đăng ký đầu tiên** (đăng ký lặp không kéo dài hạn, để kẻ lạ không giữ mãi một lần đăng ký (vẫn đăng ký lại được sau 7 ngày; Dev giới hạn theo người yêu cầu) một email). Hủy giữa chừng (đóng, bỏ ở bước xác nhận): không đổi gì; đăng ký lại được.
**B. Đăng nhập, đăng xuất**
6. Đúng và hoạt động: có phiên, về đích đã giữ hoặc Khám phá. Mọi trường hợp còn lại (sai mật khẩu, email lạ, khóa, đã xóa, chưa xác nhận) cùng **một** thông báo: "Email hoặc mật khẩu chưa đúng. Nếu bạn vừa đăng ký, hãy mở email xác nhận." Đã có phiên mà mở đăng nhập: về Khám phá, không tạo phiên thứ hai.
7. **5 lần sai trong 15 phút gần nhất cho một email**: chờ đến khi lần sai cũ nhất rời khỏi cửa sổ 15 phút trượt (tối đa 15 phút kể từ lần sai thứ năm); lần thử kế (kể cả đúng mật khẩu) bị chờ với thông báo "Đăng nhập tạm thời bị chờ 15 phút. Bạn có thể đặt lại mật khẩu bằng 'Quên mật khẩu'", **giống nhau cho email có và không có tài khoản**. Đăng nhập đúng trước đó xóa bộ đếm. Chủ tài khoản thường vẫn vào được **bằng cách đặt lại mật khẩu qua email** (trừ khi bị hết hạn mức thư; xem Q3 và #35) ; đặt lại thành công xóa bộ đếm. Chủ tài khoản hoạt động nhận thư "Nhiều lần đăng nhập sai" ở lần sai thứ năm (Q3).
8. Đăng xuất: kết thúc phiên ở trình duyệt này, về Khám phá, xóa chữ đang soạn chưa gửi [Đ] và đích chờ; Quay lại của trình duyệt không hiện lại nội dung riêng (cách làm: Dev); phiên ở thiết bị khác không đổi.
**C. Quên mật khẩu**
9. Nhập email: luôn "Nếu email có tài khoản, chúng tôi đã gửi liên kết". Tài khoản hoạt động nhận thư đặt lại; tài khoản chờ nhận thư xác nhận; email lạ không nhận gì. Đặt mật khẩu mới hợp lệ: **mọi phiên của tài khoản đó kết thúc**, gửi thư "Mật khẩu đã đổi", phải đăng nhập lại. Liên kết đã dùng hoặc quá hạn: không dùng được; yêu cầu mới vô hiệu yêu cầu cũ; hủy giữa chừng: mật khẩu cũ vẫn dùng được.
10. **Giới hạn gửi thư (đăng ký, gửi lại, quên mật khẩu, đã có tài khoản):** cách nhau ít nhất 60 giây và tối đa **5 thư cho một email trong 24 giờ trượt, kể cả thư đầu tiên**; thư xác nhận và thư "Đã có tài khoản" **dùng chung một bộ đếm** (để "Gửi lại" không phân biệt được email mới với email đã có), thư đặt lại có bộ đếm riêng, thư cảnh báo khóa tối đa một thư mỗi 24 giờ [Dev thực hiện, bản mẫu chưa có]; vượt thì không gửi thêm, màn vẫn như bình thường (không lộ); nút "Gửi lại" báo "Hãy chờ 60 giây" hoặc "Đã quá 5 lần trong 24 giờ".
**D. Đọc trước khi đăng nhập (cổng)**
11. Khách vào được: Khám phá, Cộng đồng phạm vi **Công khai trên Internet**, hồ sơ và gói đã công bố của chuyên gia đang hoạt động. Thành viên CAT: lời mời đăng nhập chung, không tiêu đề. Chỉ mình tôi, mã không tồn tại: cùng S-28. Chuyên gia tạm ngưng và mã không có: cùng "Không tìm thấy". Số đếm cho khách chỉ tính nội dung khách xem được (kiểm thật ở F-03).
12. Mọi hành động cần đăng nhập dẫn tới S-27 "Đăng nhập để tiếp tục. CAT sẽ không tự gửi, tự lưu hay đặt lịch thay bạn."
**E. Đăng nhập để tiếp tục**
13. Đích được giữ qua đăng nhập, qua đăng ký và xác nhận email ở cùng trình duyệt. Về đích: quyền kiểm lại tại đích. Nút hợp lệ chưa đổi (F01-04): vào đúng chỗ. Nút cũ gặp đổi phạm vi theo **bất kỳ chiều nào** (F01-05 và thu hẹp, mở rộng): "Nội dung không khả dụng", không mời đăng nhập lần nữa. Bài rút: 404 chung. Chủ đề bị thay: không tự chuyển. Chuyên gia ngưng: "Không tìm thấy". Tra cứu lỗi hoặc quá 2 giây: "Không kiểm tra được lúc này, hãy thử lại", không chuyển, không đoán quyền (F-01 #16). Đổi tài khoản: theo bảng đích.
**F. Quyền theo mục đích** (bảng ở trên). Khi người dùng gặp điểm cần quyền (ví dụ lần đầu hỏi AI kèm lá số), hệ thống hỏi đúng nhóm đó, có lựa chọn "Không cho phép, tiếp tục không dùng dữ liệu cá nhân". Thu hồi có hiệu lực từ lần dùng kế tiếp; không tự cấp lại.
**G. Hết phiên**
14. Phiên hết sau [24 giờ không hoạt động hoặc 7 ngày từ lúc đăng nhập]. Hết lúc đang soạn nội dung riêng: bấm Lưu hoặc Gửi **không lưu, không gửi**, hiện S-27 "Phiên đã hết hạn"; **màn này không hiện chữ đang soạn** (tránh lộ ở máy dùng chung); chữ được giữ **chỉ trong trang đang mở** (không gửi lên máy chủ, không lưu trong bộ nhớ trình duyệt, mất khi đóng trang); đăng nhập lại **cùng tài khoản** thì về chỗ cũ, chữ còn nguyên, chưa lưu; tài khoản khác thì xóa chữ (đề xuất Q1; PO có thể chọn phương án khác). Hai thẻ: đăng xuất hay hết phiên ở thẻ này thì thao tác riêng tư ở thẻ kia bị chặn bằng S-27; **trang mở sẵn ở thẻ kia có thể còn hiện nội dung đã tải trước đó** (chỉ hành động bị chặn).

## Trường hợp đặc biệt và lỗi
- Lỗi mạng khi đăng ký, đăng nhập, quên mật khẩu: "Chưa gửi được, hãy thử lại"; giữ email và tên đã nhập, **không** giữ mật khẩu; không tạo tài khoản; bấm lại không tạo trùng.
- Gửi thư lỗi: màn vẫn như bình thường (không lộ), tài khoản chờ vẫn có, lỗi được ghi nhận; người dùng bấm "Gửi lại" khi hết lỗi.
- Đích ngoài danh sách hoặc sai định dạng (`next=https://evil.example`, `//evil.example`, `javascript:`, `/thread/../admin`, `/\evil.example`, `%2F%2Fevil.example`, `///evil.example`, `https:evil.example`, mã sai định dạng): bỏ qua, dùng đích hệ thống cấp nếu có, không thì trang đang xem nếu thuộc danh sách, không thì Khám phá.
- Văn bản chính sách đổi bản: hỏi đồng ý lại ở lần đăng nhập kế tiếp (#32); văn bản đồng ý một mục đích đổi bản: mục đó "Cần đồng ý lại". Chưa đồng ý lại thì xem như chưa cho phép; người dùng vẫn xem và đổi quyền của chính mình.
- Giờ theo giờ Việt Nam; hạn tính theo khoảng thời gian.

## Quy tắc đề xuất chờ PO
Các quy tắc sau **do Agent đề xuất**, chưa nằm trong yêu cầu đã duyệt; PO duyệt cả bộ hoặc sửa từng dòng (Q4). Tham số số ở Q2.
| # | Quy tắc | Lý do |
|---|---|---|
| P1 | Mật khẩu đặt ở bước xác nhận email, đăng ký không có ô mật khẩu | chặn kẻ đăng ký trước bằng email người khác chiếm tài khoản |
| P2 | Tên hiển thị 2 đến 40 ký tự; mật khẩu tối thiểu 10 ký tự và khác email | tối thiểu hợp lý |
| P3 | Xác nhận email không tự đăng nhập | thêm một xác nhận mật khẩu, tránh liên kết thư thành chìa khóa |
| P4 | Phản hồi trung tính và thư "đã có tài khoản" khi email đã có | không lộ ai có tài khoản (security.md) |
| P5 | Đăng xuất xóa chữ đang soạn; đổi tài khoản xóa chữ và bỏ đích riêng | máy dùng chung, CON-03 |
| P6 | Giữ chữ đang soạn khi hết phiên (Q1) | không mất công người dùng |
| P7 | Thư "Mật khẩu đã đổi" và "Nhiều lần đăng nhập sai" | ST-08 |
| P8 | Chờ 15 phút sau 5 lần sai nhưng đặt lại qua email vẫn vào được **khi chưa hết hạn mức thư** (Q3, rủi ro còn lại ở Q3) | tránh khóa tài khoản người khác vô hạn |
| P9 | Chính sách đổi bản thì hỏi lại ở lần đăng nhập kế tiếp | data.md `user.policy_version_accepted` |
| P10 | Đích do hệ thống cấp, hạn 24 giờ, bỏ qua `next` | chống chuyển hướng độc hại |

## Điều kiện hoàn thành
Nhãn: **[P]** kiểm được ở bản mẫu giao diện dữ liệu giả (`prototype/f02.html`, kết quả ở `prototype/screens/f02-ket-qua.txt`; không chứng minh phần mềm thật); **[S]** kiểm được trên phần mềm F-02 do Dev xây, dùng đối tượng giả cho phần của tính năng khác (chưa chạy: NOT RUN); **[B]** kiểm đầu cuối chờ tính năng nhận (bảng cuối). Mã ca kiểm `F02-<số điều kiện><chữ>` khớp tệp kiểm thử. Dữ liệu mẫu ở `docs/test-data/F02-du-lieu-mau.json`.
1. [P][S] Khi khách điền email `lan@example.test`, tên "Lan", đánh dấu 18 tuổi và chính sách `2026-12` (không có ô mật khẩu), thì tạo tài khoản **chờ xác nhận**, gửi một thư xác nhận, hiện "Kiểm tra email", và đăng nhập ngay bị từ chối bằng thông báo chung (#8). Sau đăng ký, xác nhận, đăng nhập từ nút "Tham gia thảo luận" thì về đúng chủ đề, không tự làm gì, lượt AI không đổi. (F02-1a..1e)
2. [P][S] Khi email sai dạng (`lan2@`), tên 1 hoặc 41 ký tự, thiếu 18 tuổi, thiếu chính sách, thì không tạo tài khoản, không gửi thư, báo đúng trường, giữ email và tên, hai ô không đánh dấu sẵn; tên 2 và 40 ký tự hợp lệ. (F02-2a, 2b)
3. [P][S] Khi không đánh dấu 18 tuổi, thì chặn với "CAT chỉ dành cho người từ 18 tuổi trở lên", không lưu email hay bản ghi nào, và nói rõ đây là tự khai, CAT chưa xác minh. (F02-3a)
4. [P][S] Khi đăng ký bằng email đã có tài khoản hoạt động hoặc đang chờ xác nhận hoặc email mới, thì ba màn **giống hệt** nhau; email hoạt động không tạo tài khoản thứ hai và nhận thư "đã có tài khoản"; email đang chờ thì dữ liệu chờ **không đổi** (tên, lời khai giữ nguyên), nhận thư xác nhận mới, liên kết cũ vô hiệu; email so sánh không phân biệt hoa thường (`Lan@Example.test` và `lan@example.test` là một tài khoản). (F02-4a..4d; chữ hoa thường: S)
5. [P][S] Khi bấm liên kết xác nhận còn hạn, thì hiện màn đặt mật khẩu; mật khẩu 4 ký tự hoặc trùng email, thiếu ô 18 tuổi hoặc chính sách, tên 1 ký tự bị chặn và liên kết vẫn dùng được; kẻ đăng ký lặp bằng email đó không đổi được tên hay lời khai đã có; mật khẩu hợp lệ (≥10 ký tự, khác email) thì tài khoản hoạt động, ghi ngày xác nhận, chính sách `2026-12`, tự khai 18 tuổi, hiện "Email đã được xác nhận" và **không** tự đăng nhập; liên kết dùng một lần. (F02-5a..5f)
6. [P][S] Khi liên kết xác nhận ở 23 giờ 59 thì dùng được, ở 24 giờ 01, đã dùng hoặc sai mã thì không dùng được, hiện "Liên kết không dùng được" kèm ô nhận liên kết mới. (F02-6a, 6b)
7. [P][S] Khi gửi lại trong 60 giây thì bị từ chối; khi đã có 5 thư (thư xác nhận và "đã có tài khoản" chung một bộ đếm, thư đặt lại một bộ đếm riêng) cho một email trong 24 giờ trượt (kể cả thư đầu) thì thư thứ 6 không gửi, cho cả đăng ký lặp, "Gửi lại" và quên mật khẩu; sau 24 giờ gửi lại được. (F02-7a..7d)
8. [P][S] Khi đăng nhập đúng email và mật khẩu của tài khoản hoạt động, thì có phiên và về đích đã giữ hoặc Khám phá; khi sai mật khẩu, email lạ, tài khoản khóa, đã xóa hoặc chưa xác nhận, thì **cùng một** thông báo. (F02-8a, 8b)
9. [P][S] Khi sai 5 lần liên tiếp trong 15 phút cho một email, thì lần kế (kể cả đúng mật khẩu) bị chờ 15 phút với thông báo **giống nhau** cho email có và không có tài khoản; chủ tài khoản hoạt động nhận một thư cảnh báo, email không có tài khoản không nhận thư; chủ vẫn vào được sau khi đặt lại mật khẩu bằng liên kết email; sau 15 phút đăng nhập đúng được. (F02-9a..9d)
10. [P][S] Khi đăng xuất, thì phiên ở trình duyệt này kết thúc, về Khám phá, chữ chưa gửi và đích chờ bị xóa, và mở lại trang riêng chỉ thấy S-27. Vế "phiên ở thiết bị khác không đổi" và "nút Quay lại của trình duyệt không hiện nội dung riêng (không lưu bộ nhớ đệm)" chỉ kiểm được ở [S]. (F02-10a, 10b)
11. [P][S] Khi quên mật khẩu, thì email có, không có và chưa xác nhận đều nhận cùng phản hồi; tài khoản hoạt động nhận thư đặt lại, tài khoản chờ nhận thư xác nhận, email lạ không nhận thư; đặt mật khẩu mới hợp lệ thì phiên của tài khoản kết thúc, có thư "Mật khẩu đã đổi", phải đăng nhập lại; liên kết đã dùng, quá 60 phút không dùng được; yêu cầu mới vô hiệu cũ. Vế "mọi phiên ở mọi thiết bị" chỉ kiểm được ở [S]. (F02-11a..11f)
12. [P][S] Khi bỏ giữa chừng (S-02 trước khi gửi; bỏ ở bước xác nhận; mở quên mật khẩu rồi bỏ), thì không tạo bản ghi mới (S-02), mật khẩu cũ vẫn dùng được, đăng ký lại vẫn một tài khoản chờ. (F02-12a..12c)
13. [P][S][B] Khi khách mở Khám phá, Cộng đồng Internet, hồ sơ và gói chuyên gia hoạt động thì xem được; mở thẳng chủ đề Thành viên thì chỉ có lời mời đăng nhập; Chỉ mình tôi và mã không tồn tại cùng S-28; số phản hồi cho khách chỉ tính phản hồi Internet; hồ sơ chuyên gia không hiện email riêng. Bản mẫu chỉ kiểm cổng và dữ liệu giả. **[B]** thật: F-03 (VIS-01), F-10 (hồ sơ, không có điện thoại, lịch hẹn, phòng họp, hồ sơ khách). (F02-13a..13f)
14. [P][S][B] Khi chuyên gia tạm ngưng, thì không có trong danh sách và đường dẫn cũ ra trang "Không tìm thấy" như mã không có (VIS-06). Bản mẫu dùng cùng hàm dựng trang nên bằng chứng yếu. **[B]** F-10. (F02-14a)
15. [P][S][B] Khi khách bấm từng hành động ở bảng đích (tham gia thảo luận, hỏi AI, trả lời, hữu ích, lưu ghi chú, đặt lịch, đăng bài mới, tab Hồ sơ, tab Hỏi AI) hoặc mở thẳng chủ đề Thành viên, Quyền riêng tư, trang soạn, rồi đăng nhập, thì về đúng đích; không tin AI nào gửi, không ghi chú nào lưu, không phản hồi nào đăng, không đánh dấu hữu ích, không lịch nào tạo, số lượt AI không đổi. **[B]** thật ở F-03, F-04, F-05, F-06, F-11. (F02-15-*)
16. [P][S] Khi địa chỉ có `next=` bất kỳ (11 giá trị ở "Trường hợp đặc biệt", kể cả mã sai định dạng), thì `next` bị bỏ qua; có đích hệ thống cấp thì dùng nó; không có thì trang đang xem nếu thuộc danh sách (F-01 #3: chính bài), không thì Khám phá. Định dạng mã đích: `kb-`+≥3 số, UUID, `ex-`+≥3 số, `pk-`+≥3 số. (F02-16a, 16b, 16c, 16d)
17. [P][S] Khi nút thảo luận hợp lệ chưa đổi (F01-04), thì sau đăng nhập vào đúng chủ đề; khi phạm vi chủ đề đổi sau lúc dựng trang theo bất kỳ chiều nào (Thành viên về Chỉ mình tôi; Thành viên lên Internet; Internet về Thành viên, F01-05), thì khách hay người dùng bấm nút cũ đều thấy S-28, không mời đăng nhập lần nữa, không lộ tiêu đề hay phản hồi. (F02-17a..17e)
18. [P][S][B] Khi đích đổi trong lúc đăng nhập: bài đã rút thì 404 chung; chủ đề bị thay thì S-28 và không chuyển sang chủ đề mới; chuyên gia tạm ngưng thì "Không tìm thấy", không lịch; gói bị gỡ thì trang chuyên gia không còn gói đó, không lịch. **[B]** F-03, F-10, F-11. (F02-18a..18d)
19. [P][S] Khi sau đăng nhập mà liên kết thảo luận là mã giả hoặc quá 24 giờ, thì S-28; khi địa chỉ mang thêm `threadId`, `renderedScope`, `scope` thì bị bỏ qua, vào đúng chủ đề của mã; khi hàm tra cứu lỗi hoặc quá 2 giây thì "Không kiểm tra được lúc này, hãy thử lại", không chuyển, không đoán quyền (F-01 #16, #17). (F02-19a..19d)
20. [P][S][B] Khi người dùng A hết phiên rồi B đăng nhập, thì đích **chung** (bài, chủ đề, chuyên gia) đi tiếp theo quyền của B; đích **riêng** của A và chữ đang soạn bị bỏ, B về Khám phá kèm thông báo "tài khoản khác"; quyền theo mục đích của A không sang B. **[B]** nháp và ghi chú thật: F-04, F-05. (F02-20a..20c)
21. [P][S] Khi liên kết xác nhận mở ở thẻ mới cùng trình duyệt, thì đăng nhập xong vẫn về đích đã giữ; ở trình duyệt khác hoặc sau 24 giờ thì về Khám phá, không báo lỗi. (F02-21a..21c)
22. [P][S] Khi tài khoản vừa xác nhận mở S-24, thì sáu nhóm dữ liệu AI và "Đối chiếu" đều "Chưa cho phép", sổ quyền rỗng, không có ô đánh dấu sẵn, không hiện "kho tri thức", chữ nói rõ chính sách không bật quyền nào; S-24 có bốn phần; phần chia sẻ chuyên gia và công khai không mang nhãn chung "Chưa cho phép". (F02-22a, 22b)
23. [P][S] Khi người dùng bật nhóm "Lá số" của "Dùng cho AI", thì thẻ AI nêu đủ: dữ liệu nào (sáu nhóm), ai nhận (nhà cung cấp AI bên ngoài), để làm gì, bao lâu, thu hồi thế nào, thu hồi thì sao (kể cả "sinh lại hoặc xóa" tóm tắt), từ chối thì sao, mã văn bản; nhóm khác và "Đối chiếu" vẫn "Chưa cho phép". (F02-23a, 23b)
24. [P][S][B] Khi thu hồi nhóm "Lá số" rồi gửi lại cùng nội dung có lá số, thì lá số không được gửi; hỏi lại quyền tại chỗ với lựa chọn "không cho phép, tiếp tục không dùng dữ liệu cá nhân"; khi văn bản đồng ý đổi bản thì mục đó "Cần đồng ý lại", lá số không được gửi, mục khác không đổi (T-20). Bản mẫu chỉ kiểm hàm giả; **[B]** cổng thật ở F-06. (F02-24a, 24b)
25. [P][S][B] Khi người dùng có một buổi đang chia sẻ chuyên gia và một bài đang công khai Internet, thì S-24 liệt kê, mỗi buổi một nút Thu hồi, mỗi bài một nút Thu hẹp (Internet về Thành viên về Chỉ mình tôi), chữ nói rõ bản đã sao chép ngoài Internet không thu lại được. **[B]** hệ quả thật ở F-11 (bàn giao), F-04 (trích REQ-23). (F02-25a)
26. [P][S][B] Khi nội dung cũ dùng trường `public` hoặc thiếu thông tin đồng ý, thì được xem là **Chỉ mình tôi** (không tự thành công khai Internet hay quyền AI), không hiện ở Cộng đồng, không mở được; S-24 liệt kê nhãn này. Quy tắc chuyển đổi nội dung cũ do F-04 (VIS-07: giữ phạm vi cũ hoặc hẹp hơn; không rõ quyền thì chặn đến khi xác định). (F02-26a)
27. [P][S][B] Khi phiên hết lúc đang soạn 300 ký tự ghi chú riêng rồi bấm Lưu, thì không lưu, không gửi; hiện "Phiên đã hết hạn" không kèm chữ; chữ không nằm trong bộ nhớ trình duyệt; đăng nhập lại cùng tài khoản thì về chỗ soạn, đủ 300 ký tự, chưa lưu; tài khoản khác thì chữ bị xóa; trang mới (như đóng trang rồi vào lại) không còn chữ. (Theo đề xuất Q1.) **[B]** soạn và lưu thật: F-05. (F02-27a..27c)
28. [P][S] Khi đăng xuất ở thẻ 1, thì ở thẻ 2 bấm Lưu bị chặn bằng S-27, không lưu. (F02-28a)
29. [P][S] Khi đã 23 giờ không hoạt động thì phiên còn, 25 giờ thì hết; khi dùng đều mỗi 23 giờ thì còn đến 161 giờ và hết ở 184 giờ (tối đa 168 giờ kể từ lúc đăng nhập); mở đăng nhập khi đang có phiên thì về Khám phá, không tạo phiên thứ hai. (F02-29a..29c)
30. [P][S] Khi tài khoản chờ xác nhận quá 7 ngày kể từ lần đăng ký **đầu tiên** (đăng ký lặp không kéo dài), thì bị xóa; ở 6 ngày 23 giờ 58 phút còn. (F02-30a, 30b)
31. [P][S] Khi lỗi mạng lúc đăng ký, đăng nhập, quên mật khẩu, thì báo "Chưa gửi được, hãy thử lại", giữ email, không tạo gì; khi gửi thư lỗi thì màn vẫn như bình thường, tài khoản chờ vẫn có, "Gửi lại" gửi được khi hết lỗi. (F02-31a..31e)
32. [S] Khi văn bản chính sách đổi bản, thì người dùng được hỏi đồng ý lại ở lần đăng nhập kế tiếp; chưa đồng ý lại thì xem và đổi quyền của chính mình được, không dùng được hành động cần chính sách mới. **Bản mẫu không kiểm.** (NOT RUN)
33. [P][S] Khi chạy các luồng trên, thì có đủ năm loại thư (xác nhận, đã có tài khoản, đặt lại, mật khẩu đã đổi, nhiều lần đăng nhập sai), tiêu đề chung, không chứa mật khẩu hay dữ liệu riêng; thư không gửi cho email không có tài khoản. Nội dung tối thiểu từng thư: bảng "Các thư của F-02" (kiểm nội dung chữ ở [S]). (F02-33a)
34. [P] Khi chạy ở 390 px và 1280 px, thì sáu màn (đăng ký, đăng nhập, S-27, bài, chuyên gia, hộp thư), "Kiểm tra email" và S-24 không tràn ngang; thông báo lỗi nằm trong khung nhìn, cạnh trường lỗi. "Đọc được" và "không bị che" chỉ kiểm vị trí và tràn ngang, cần người xem ảnh `prototype/screens/f02-*.png`. (F02-34a..34c)
35. [S] Khi một người yêu cầu (cùng địa chỉ mạng hoặc thiết bị) gửi nhiều yêu cầu thư đặt lại hoặc đăng ký cho nhiều email, thì bị giới hạn theo người yêu cầu ngoài giới hạn theo email, và yêu cầu bị từ chối **không** làm vô hiệu liên kết còn hạn của chủ tài khoản. Khi bị giới hạn, phản hồi **trung tính như bình thường** (không lộ email có hay không). Giới hạn theo người yêu cầu **không chống được kẻ tấn công phân tán** (nhiều địa chỉ). Bản mẫu chỉ có phần vô hiệu liên kết; phần đầu do Dev thực hiện và chứng minh (mã ca chờ: F02-35a, [S] NOT RUN). **Rủi ro này là quyết định chờ PO ở Q3, không có cam kết "không bao giờ khóa chủ".**

### Điều kiện F-01 chuyển sang F-02
| Điều kiện F-01 | Nội dung | Kiểm ở F-02 | Mốc |
|---|---|---|---|
| #3 (thật) | Đăng nhập thật, về đúng chủ đề; đích độc hại bị bỏ; đích mặc định = chính bài | F-02 #1, #15, #16, #17 | nghiệm thu F-02, F-03 |
| #5 | Nút cũ sau đổi phạm vi: S-28, không mời đăng nhập | F-02 #17 | nghiệm thu F-02 |
| #7 | Khách bấm Hỏi AI, đăng nhập, về đúng bài, không gửi | F-02 #15 | nghiệm thu F-06 |
| #16 | Tra cứu lỗi hoặc quá 2 giây sau đăng nhập | F-02 #19 | nghiệm thu F-02 |
| #17 | Mã giả, hết hạn 24 giờ, tham số tự thêm | F-02 #19 | nghiệm thu F-02 |

### Ca tích hợp chờ [B]
| Ca | Nội dung | Tính năng nhận | Mốc |
|---|---|---|---|
| F-02 #13, #15 (thật) | Chủ đề thật, đếm và xem trước cho khách; về đúng chủ đề, vị trí phản hồi | F-03, F-04, F-05 | nghiệm thu F-03, F-04, F-05 |
| F-02 #15, #24 (thật) | Về đúng bài rồi hỏi AI; thu hồi thì không gửi phần bị thu hồi | F-06 | nghiệm thu F-06 |
| F-02 #13, #14, #18 (thật) | Hồ sơ chuyên gia cho khách, chuyên gia ngưng, gói gỡ | F-10 | nghiệm thu F-10 |
| F-02 #15, #18, #25 (thật) | Về trang chuyên gia, gói và lịch kiểm lại, không giữ giờ; thu hồi chia sẻ theo buổi | F-11 | nghiệm thu F-11 |
| F-02 #20, #26, #27 (thật) | Nháp và ghi chú của người khác không lộ; nội dung cũ; chữ đang soạn khi đổi tài khoản | F-04, F-05 | nghiệm thu F-04, F-05 |
F-02 chỉ được **Hoàn thành** khi các điều kiện [S] chạy ở phần mềm thật có bằng chứng; [B] chuyển sang tính năng nhận. Mã F-10, F-11, F-13 là **đề xuất** ở `docs/design/ma-tran-phu-mvp.md`.

## Không bao gồm
Xóa dữ liệu và tài khoản (F-13); đăng nhập mạng xã hội hay số điện thoại; hai bước; xác minh tuổi; đổi email; quản lý thiết bị; thư ngoài năm loại trên; đóng góp kho tri thức (REQ-48 hoãn); lưu nháp trên máy chủ (nếu PO không chọn Q1 phương án C); kiểm duyệt tên hiển thị giả mạo vai trò (F-12).

## Số đo sản phẩm đề xuất (không phải tiêu chí nghiệm thu)
Tỷ lệ hoàn tất xác nhận email trong 24 giờ; tỷ lệ khách về đúng đích sau đăng nhập; số lần "Nội dung không khả dụng" sau đăng nhập; số lần bị chờ đăng nhập. Không dùng như KPI kinh doanh.

## Dữ liệu kiểm thử
Dữ liệu giả: `docs/test-data/F02-du-lieu-mau.json` (miền `example.test`, UUID chủ đề `00000000-0000-4000-8000-00000000000N`, `ex-001`, `pk-001`). Mã ca = mã trong `prototype/tests/f02.cjs` (121 ca, chạy ở hai khung = 242 lần chạy; chỉ F02-34 phụ thuộc khung nhìn). Bảng gom theo loại:
| Loại | Ca | Dữ liệu, thao tác, kết quả mong đợi (tóm tắt) | Mức |
|---|---|---|---|
| Mẫu | F02-1a..1e, 5c, 8b, 10a, 15-*, 17a, 21a, 22a, 23b | luồng hợp lệ như điều kiện tương ứng | [P] đã chạy; [S] chưa |
| Biên | F02-2a (tên 1/2/40/41), 6a (23g59, 24g01), 7a..7d (60 giây, 5 thư), 9a..9d (5 sai, 15 phút), 29a..29c (23, 25 giờ; 161, 184 giờ), 30a (6 ngày 23g58, 7 ngày 2 phút) | giá trị biên đúng ở điều kiện | [P] đã chạy; [S] chưa |
| Không hợp lệ | F02-2b, 3a, 4a..4d, 5a, 5b, 6b, 8a, 16a (11 giá trị), 19a..19c, 20a, 28a, 31a..31d | dữ liệu sai hoặc độc hại bị chặn, không lộ | [P] đã chạy; [S] chưa |
| Lệch quyền, trạng thái | F02-17b..17e, 18a..18d, 24a, 24b, 25a, 26a, 27a..27c | quyền hoặc đích đổi giữa chừng | [P] đã chạy |
| Chờ tính năng khác | F02-13a..13f, 14a (bản mẫu chỉ kiểm cổng), mọi dòng [B] ở bảng trên | nội dung và hồ sơ thật | [B] NOT RUN |
| Phần mềm thật | mọi điều kiện [S], #32, nút Quay lại, thiết bị khác, nội dung chữ thư | theo điều kiện | [S] NOT RUN |
**Mức chứng minh** của từng lần chạy ghi ở `f02-ket-qua.txt`: GD (qua giao diện), HAM (gọi hàm giả trong trang). **Giới hạn của bằng chứng (R-03 #40):** các bản vá cho thử âm chưa lưu thành tệp riêng, F02-16a chưa có thử âm riêng cho `next` (mới có qua 16b, 16d), F02-29b chưa kiểm đúng mốc 168 giờ. **Thử âm:** cố ý phá bản mẫu bằng 10 lỗi (nhận `next`, bỏ kiểm phạm vi liên kết, tự gửi sau đăng nhập, bỏ kiểm đổi tài khoản, gửi nhóm đã thu hồi, lộ email có sẵn, thông báo khác cho tài khoản khóa, không vô hiệu liên kết cũ, không giữ đích giữa các thẻ, bỏ giới hạn 5 lần) thì ca kiểm tương ứng chuyển đỏ (xem `docs/evidence/f02-thu-am.txt`).

## Phân loại nội dung (để Dev biết cái nào bắt buộc)
- **Bắt buộc nghiệp vụ:** REQ-02, 45, 09, CON-03, 13, CH-01; không tự hành động; quyền tách riêng, mặc định chưa cho phép, thu hồi có hiệu lực; không lộ tài khoản có tồn tại hay không; đích riêng không chuyển giữa tài khoản.
- **Giới hạn đề xuất chờ PO:** các tham số trong ngoặc vuông (Q2); P1 đến P10 (Q4); chữ thẻ quyền (Q4).
- **Đề xuất giải pháp (Dev chọn):** cách lưu phiên, ký mã, thư viện đăng nhập (Design hiện có: dịch vụ đăng nhập được quản lý, D-01, D-02; Dev phải kiểm dịch vụ đó đạt được các tham số này, nếu không đề xuất thay qua quy trình thay đổi).
- **Dev kiểm:** giới hạn theo địa chỉ mạng không đổi thông báo; không lộ khác biệt thời gian phản hồi giữa email có và không có tài khoản; danh mục dữ liệu (data.md mục 9) cần thêm dòng cho tài khoản chờ xác nhận, bộ đếm sai, mã liên kết, đích chờ (hiện chưa có dòng nào phủ).

## Quyết định cần PO (gộp, bốn câu cho F-02)
Chi tiết, khuyến nghị và hệ quả ở `docs/design/quyet-dinh-can-po-vong-5.md`:
- **Q1** chữ đang soạn khi hết phiên: giữ trong trang đang mở (khuyến nghị) / không giữ gì / lưu trong trình duyệt 30 phút.
- **Q2** bộ tham số thời gian và độ dài (từng giá trị có thể sửa).
- **Q3** khóa sai mật khẩu: chờ 15 phút nhưng đặt lại qua email vẫn vào được (khuyến nghị) / chờ cứng 15 phút / chờ tăng dần. **Rủi ro còn lại (ghi rõ):** giới hạn theo email có thể bị kẻ lạ dùng để làm chủ tài khoản chờ lâu hơn (hết 5 thư đặt lại trong 24 giờ); Dev phải thêm giới hạn theo người yêu cầu (địa chỉ mạng, thiết bị) và không để yêu cầu bị từ chối làm vô hiệu liên kết còn hạn. Bản mẫu chỉ vô hiệu liên kết khi thư thật sự được gửi; giới hạn theo người yêu cầu chưa chứng minh.
- **Q4** gói quy tắc đề xuất P1 đến P10, chữ thẻ quyền, và đề xuất bổ sung màn vào ux.md.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Màn hình nêu tên; màn chưa có mã được liệt kê là đề xuất bổ sung
- [x] Mỗi điều kiện có dữ liệu, thao tác, kết quả, mức kiểm và mã ca
- [x] Điều kiện cho: phiên 24 giờ và 7 ngày (#29), xóa sau 7 ngày (#30), lỗi mạng và lỗi gửi thư (#31), đã có phiên (#29), đổi bản chính sách (#32), hộp hỏi quyền tại chỗ (#24), thư (#33)
- [x] Mỗi thông tin có định nghĩa và quyền xem/sửa
- [x] Phục vụ REQ-02, 45, 09; CON-03, 13; ranh giới F-03, F-04, F-10, F-13 nêu rõ
- [ ] Còn bốn quyết định chờ PO (Q1 đến Q4), mỗi cái có khuyến nghị; phần phụ thuộc là tham số, tính năng vẫn viết đủ
- [x] Không chồng chéo: VIS-01, 06, 07 giao F-03, F-10, F-04

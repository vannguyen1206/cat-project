# F-01 Khám phá có nguồn

**Trạng thái:** **Đã duyệt đặc tả nghiệp vụ** (bản 3, md5 `dde8720b3363df59c9f1ca702c5f4886`, chuẩn hóa xuống dòng LF). Chưa phải "Hoàn thành tính năng".
**Duyệt:** PO duyệt **phạm vi nghiệp vụ** F-01 bản 3 theo phản hồi "Review vòng 5 · Duyệt nghiệp vụ F-01 và chuyển sang đặc tả F-02", ghi nhận ngày 2026-12-20 (ngày thực tế nhận xác nhận). Căn cứ: Agent đã kiểm tệp dự án khớp md5 trên (không đổi hành vi so với bản PO đã xem); bản sao đối chiếu `docs/features/baseline/F-01-ban3-dde8720b.md`; R-02 = ĐƯỢC cho đúng md5 này. **Duyệt này không bao gồm** thiết kế kỹ thuật bổ sung (xem `docs/design/phan-loai-quyet-dinh.md`) và không phải duyệt bảo mật hay cho phép pilot thật. Phần thân bên dưới giữ nguyên bản đã duyệt; chỉ có dòng trạng thái này và hai mục thêm ở cuối ("Ghi nhận sau khi duyệt") được thêm sau duyệt, không đổi hành vi.
**Xong:** chưa (còn các ca [B] chờ tính năng nhận; xem "Ghi nhận sau khi duyệt")

## Tóm tắt
Khách và thành viên đọc được danh sách bài kiến thức đã duyệt và từng bài về Chiêm tinh học hoặc Thần số học. Mỗi bài có nguồn tham khảo tra lại được, ngày cập nhật, tên người duyệt và phiên bản ổn định. Bài đã nối với một chủ đề Cộng đồng có nút "Tham gia thảo luận" đưa tới đúng chủ đề theo quyền của người xem. Tính năng này đồng thời là nơi kiểm quyền khách đầu tiên của hệ thống.

## Phục vụ
- REQ-01 (đọc bài có nguồn, khách không cần đăng nhập), REQ-34 (nút thảo luận theo quyền; hành vi tối thiểu trong pilot), REQ-02 (chỉ ở ranh giới giữ đích quay lại)
- REQ-16 (chỉ bài đã duyệt hiện; **soạn, duyệt, thu hồi bằng giao diện quản trị thuộc tính năng sau**, xem "Không bao gồm")
- CON-03, CON-04, CON-11, CON-17; kiểm tra VIS-02, VIS-08

## Ranh giới trách nhiệm (để không dựng cả tài khoản, Cộng đồng và AI trong tính năng đầu)
- F-01 sở hữu: cách hiển thị danh sách và bài, quyết định hiện nút nào và dẫn tới đâu, xử lý kết quả kiểm quyền.
- Mô-đun `kb` giữ bài và chỉ lưu **mã chủ đề** (`linked_post_id`, một khóa, không nhập gì từ `community`). Mô-đun `community` cung cấp hàm tra cứu chủ đề liên kết. Lớp điều phối trong `app` gọi `kb` rồi `community` và ghép kết quả. Khớp ma trận ở design.md: `kb` **không** nhập `community` (cạnh bị cấm); `community` được phép nhập `kb`; không có vòng.
- **Hợp đồng hai hàm** (tách để cùng đầu vào không bị đòi hai kết quả). **Máy chủ quyết định, không tin dữ liệu trình duyệt:**
  - **`prepareDiscussionLink(articleCode, viewer)`: chỉ gọi lúc dựng trang.** Đọc trạng thái hiện hành của bài và chủ đề, trả `{ state: open | login | none, linkToken? }`: chủ đề Internet → `open`; chủ đề Thành viên và người xem là khách → `login`; thành viên và chủ đề Thành viên → `open`; bài không có chủ đề, chủ đề ẩn, xóa hoặc Chỉ mình tôi → `none` (không nút). Khi `open` hoặc `login` thì cấp `linkToken`.
  - **`resolveDiscussionLink(linkToken, viewer)`: chỉ gọi lúc bấm.** Tra `linkToken` rồi đọc lại **từ nguồn hiện hành**: bài còn xuất bản, `threadId` hiện hành của bài, trạng thái và phạm vi hiện hành của chủ đề, nhóm người xem hiện tại. Chỉ khi `linkToken` hợp lệ **và** mọi thứ khớp lúc dựng (cùng bài, cùng `threadId`, cùng phạm vi, chủ đề còn đăng) thì **tính kết quả theo người xem hiện tại**: phạm vi Internet → `open(threadId)`; phạm vi Thành viên → khách `login(threadId)`, thành viên `open(threadId)`; mọi trường hợp khác trả `unavailable`. Nhờ vậy khách đăng nhập xong quay lại đúng `/discuss/<linkToken>` thì nhận `open` mà không cần phiếu hay trạng thái phiên.
  - `linkToken`: chuỗi ngẫu nhiên, hạn 24 giờ, lưu hoặc ký ở máy chủ, gắn với: mã bài, `threadId`, phạm vi chủ đề lúc dựng. **Không gắn người xem:** người xem luôn lấy từ phiên hiện tại lúc bấm. Trang và đường dẫn chỉ mang `linkToken`; **không** mang `renderedScope` hay `threadId` mà máy chủ coi là đúng; tham số tự thêm bị bỏ qua.
  - `unavailable` (S-28) cho **cả khách lẫn thành viên** khi: `linkToken` thiếu, sai, hết hạn hoặc đã xóa; phạm vi chủ đề đã đổi so với lúc dựng trang (thu hẹp hoặc mở rộng); chủ đề ẩn, xóa, Chỉ mình tôi; bài bị rút hoặc đổi liên kết (không chuyển sang chủ đề thay thế). Việc người xem đổi từ khách sang thành viên giữa chừng **không tự gây** `unavailable`; người xem hiện tại chỉ quyết định `login` hay `open`, còn quyền đọc chủ đề do `can()` kiểm ở đích.
  - `open` và `login` không cấp quyền đọc: quyền đọc chủ đề vẫn do cổng `can()` kiểm ở đích (F-02, F-03). Kẻ xấu làm giả `linkToken` thì kết quả tệ nhất là `unavailable`.
  - **Đích quay lại sau đăng nhập là chính `/discuss/<linkToken>`** (đường dẫn mờ), không phải `/thread/<UUID>`: sau đăng nhập máy chủ gọi lại `resolveDiscussionLink` rồi mới chuyển tới `/thread/<UUID>` khi trả `open` (nên liên kết bài và chủ đề bị đổi trong lúc đăng nhập thì `unavailable`). Nút "Hỏi AI về bài này" quay lại `/article/<mã bài>` (chỉ nhận mã bài đã xuất bản). Hàm lỗi hoặc quá 2 giây: xử lý như điều kiện #16 (không chuyển, không đoán).
- Bài Khám phá đã duyệt ai cũng xem được; quyết định này đi qua `can()` nhánh khách/thành viên (chỉ đọc), còn quyền xem chủ đề do `community` quyết định bằng `can()` của nó.
- Trong F-01 hàm tra cứu của `community` là **bản giả** (dữ liệu mẫu trong bộ nhớ). Đăng nhập thật, quay lại đúng đích và đọc chủ đề thật thuộc F-02 và F-03.
- **Nạp bài (hợp đồng lệnh `npm run kb:import`)**: đọc một tệp JSON mẫu (trường ở bảng "Thông tin" bên dưới) và có bốn thao tác: `import` tạo bài **nháp** (version 1) hoặc nháp `version+1` cho mã đã có (đây là "bản nháp sửa sau"); `publish <mã> <phiên bản>` chuyển nháp thành đã duyệt, đặt dòng công bố cũ (nếu có) thành "ngừng dùng" (vẫn tra được theo mã và phiên bản); `retire <mã>` ngừng dùng; `revoke <mã>` thu hồi (không tra được nữa). `import` chấp nhận bản **nháp** thiếu người duyệt; các trường **người duyệt, nguồn, ngày cập nhật bắt buộc khi `publish`** (từ chối kèm tên trường thiếu). Các trường khác kiểm ở `import`. **Giới hạn quan trọng:** trong F-01 lệnh chỉ chạy khi cấu hình là khung cục bộ với dữ liệu giả (từ chối khi `APP_ENV` không phải `local-fake`); việc "ai được ghi là đã duyệt" trong dữ liệu thật thuộc quy trình duyệt của F-07 (REQ-16), nên lệnh này **không** thay quy trình đó và không dùng cho dữ liệu thật. Giao diện nhập, duyệt, thu hồi: **F-07**.

## Ví dụ với giá trị thật (dữ liệu giả)
Khách mở Khám phá, thấy năm bài, bài mới cập nhật trước: "Chiêm tinh học: Cung mọc và cách tính" và "Chiêm tinh học: Mặt Trăng trong lá số" (cùng ngày 2026-12-10, xếp theo tiêu đề), rồi "Thần số học: Số chủ đạo là gì?" (2026-12-01), "Sao Kim nghịch hành" (2026-11-20), "Nhà 7 và các mối quan hệ" (2026-11-05). Bản nháp sửa của bài Mặt Trăng không làm bài đang công bố biến mất. Khách mở bài Mặt Trăng: thấy hai nguồn ("Giáo trình giả lập, chương 3", bản 2026-11, và "Bài viết mẫu về Mặt Trăng", bản 2026-10), ngày cập nhật 2026-12-10, người duyệt "Chuyên gia mẫu A", và nút "Tham gia thảo luận". Nút dẫn tới chủ đề "Mặt Trăng ở Song Ngư ảnh hưởng cảm xúc thế nào?" (phạm vi Internet), khách đọc ngay, chỉ thấy phản hồi cũng ở Internet. Bài "Sao Kim nghịch hành" dẫn tới chủ đề "Sao Kim nghịch hành có ảnh hưởng tình cảm?" (Internet) và có nguồn "Giáo trình giả lập, chương 5" kèm cảnh báo "Nguồn đã thay đổi sau lần duyệt gần nhất". Bài "Số chủ đạo" nối chủ đề Thành viên CAT nên khách thấy "Đăng nhập để tham gia thảo luận". Bài "Cung mọc" không liên kết nên không có nút. Bài "Nhà 7" nối chủ đề riêng nên không có nút và không lộ tiêu đề chủ đề.

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Mã bài | định danh ổn định của bài (`kb_item.code`) | `kb-001` | bắt buộc; không đổi khi sửa nội dung; không tái sử dụng; dạng `kb-` và ít nhất 3 chữ số (`kb-001`..`kb-999`, sau đó `kb-1000`) |
| Phiên bản bài | số thứ tự bản đã duyệt đang công bố | 3 | bắt buộc; mỗi lần duyệt lại nội dung tạo số mới; chỉ bản đang công bố được hiện; một tính năng sau (nếu PO muốn dùng bài làm nguồn ghi chú, hiện REQ-06 chưa liệt kê) sẽ trỏ bằng (mã bài, phiên bản) |
| Tiêu đề | tên bài | Chiêm tinh học: Mặt Trăng trong lá số | bắt buộc, tối đa 120 ký tự |
| Bộ môn | Chiêm tinh học hoặc Thần số học | Chiêm tinh học | bắt buộc, một trong hai |
| Nội dung | thân bài đã biên tập | (văn bản) | bắt buộc; chỉ hiện khi bản đó là bản **đang công bố** (trạng thái đã duyệt, chưa ngừng dùng hay thu hồi; "còn hiệu lực" chỉ có nghĩa này, không có ngày hết hạn) |
| Nguồn tham khảo | tài liệu gốc tra lại được | Giáo trình giả lập, chương 3, bản 2026-11 | bắt buộc ít nhất một; mỗi nguồn có tên, vị trí (chương hoặc trang) và bản hoặc ngày; có thể có nhiều nguồn |
| Cờ "nguồn đã thay đổi" | nguồn đổi sau lần duyệt gần nhất | có | tùy chọn; nếu có thì hiện cảnh báo, vẫn hiện bản đã duyệt |
| Ngày cập nhật | ngày của bản đã duyệt đang công bố | 2026-12-10 | bắt buộc; dùng để xếp danh sách |
| Người duyệt | tên người duyệt bản đang công bố | Chuyên gia mẫu A | bắt buộc |
| Chủ đề liên kết | chủ đề Cộng đồng nối với bài | mã chủ đề | tùy chọn; kiểm tra lại mỗi lần hiển thị và mỗi lần bấm |

## Màn hình hoặc nơi liên quan
S-04 (danh sách Khám phá), S-05 (bài), S-27 (đăng nhập để tiếp tục), S-28 (nội dung không khả dụng); S-18 (chủ đề) chỉ là đích để kiểm hướng đi. Lệnh nạp bài (dòng lệnh, không có màn hình).

## Cách hoạt động
1. Người dùng hoặc khách mở Khám phá. Hệ thống liệt kê các bài có phiên bản đang được duyệt và còn hiệu lực, ngày cập nhật giảm dần; cùng ngày thì theo tiêu đề tăng dần (theo thứ tự tiếng Việt).
2. Mở một bài: hiện tiêu đề, bộ môn, nhãn "Kiến thức đã duyệt", nội dung, danh sách nguồn, ngày cập nhật, người duyệt. Nếu có nguồn đã thay đổi thì hiện cảnh báo.
3. Nếu bài có chủ đề liên kết và người xem đủ quyền, hiện nút "Tham gia thảo luận". Khách với chủ đề Thành viên thấy "Đăng nhập để tham gia thảo luận". Chủ đề riêng, bị ẩn, đã xóa hoặc không có liên kết: không hiện nút.
4. Bấm nút: hệ thống **kiểm tra lại quyền ngay lúc bấm** rồi mới chuyển; chỉ chuyển tới chủ đề lấy từ liên kết nội bộ của bài, không từ địa chỉ tùy ý trên đường dẫn.
5. Nếu bài, chủ đề hoặc phạm vi chủ đề đã đổi so với lúc trang hiển thị (theo `linkToken`): luôn trả "Nội dung không khả dụng" (S-28), **không** có lời mời đăng nhập và không nêu lý do. Nếu không đổi, kết quả theo người xem hiện tại: khách + chủ đề Thành viên → lời mời đăng nhập; người đã đăng nhập (kể cả vừa đăng nhập xong từ chính nút đó) → vào chủ đề, quyền đọc do `can()` kiểm ở đích.
6. Bài không có bình luận trực tiếp.
7. Nút "Hỏi AI về bài này": **mặc định ẩn trong F-01** vì hỏi AI thuộc F-06 (REQ-35). Khi công tắc bật (dùng đối tượng giả trong kiểm thử), nút mang mã bài; khách được đưa tới đăng nhập với đích quay về đúng bài, không gửi gì và không trừ lượt.

## Trường hợp đặc biệt và lỗi
- Bài chưa duyệt, ngừng dùng, thu hồi, hoặc thiếu nguồn, người duyệt hay ngày: không hiện ở danh sách; mở bằng đường dẫn thì cùng một trang 404 chung với đường dẫn không tồn tại (không phân biệt các trường hợp).
- Bản nháp sửa sau của một bài đã công bố không làm bài đang công bố biến mất hay đổi nội dung.
- Hai bài cùng ngày cập nhật: xếp theo tiêu đề.
- Chủ đề liên kết bị thu hẹp, ẩn, xóa hoặc đổi sau lúc hiển thị rồi người dùng bấm nút cũ: luôn "Nội dung không khả dụng" (S-28), không lộ tiêu đề, tác giả, phản hồi.
- Danh sách rỗng: "Chưa có bài", không có nút chết.
- Lỗi mạng khi tải danh sách hoặc trang bài: thông báo lỗi tải kèm nút "Thử lại", không hiện lại dữ liệu đã tải trước đó như thể còn đúng; thử lại thành công thì hiện nội dung.
- Nhiều nguồn: hiện đủ. Nguồn đã thay đổi: cảnh báo.
- Dữ liệu bài thiếu hoặc sai trường bắt buộc (tiêu đề trống hoặc quá 120 ký tự, bộ môn ngoài hai giá trị, nguồn thiếu tên, vị trí hay bản): `import` từ chối trường sai (tiêu đề, bộ môn, nguồn thiếu tên/vị trí/bản); thiếu người duyệt hoặc ngày chỉ bị chặn ở `publish`; bài không được xuất bản khi còn thiếu.
- Hàm tra cứu chủ đề liên kết lỗi hoặc quá 2 giây: không hiện nút (khi dựng trang) hoặc không chuyển (khi bấm), thông báo "Không kiểm tra được lúc này, hãy thử lại"; không đoán quyền.

## Điều kiện hoàn thành
Nhãn: **[A]** kiểm được ngay bằng dữ liệu giả và hàm tra cứu giả (F-01 tự chạy được); **[B]** ca tích hợp chờ tính năng nhận, xem bảng cuối. Mã giữ nguyên từ bản 1; mã #11 trở đi là mới.
1. [A] Khi Khám phá có năm bài đã duyệt, một bài nháp thiếu nguồn và một bài đang có bản nháp sửa sau, thì danh sách chỉ hiện năm bài đang công bố (có ngày cập nhật và người duyệt), xếp ngày giảm dần, hai bài cùng 2026-12-10 xếp theo tiêu đề tăng dần theo thứ tự tiếng Việt ("Cung mọc…" trước "Mặt Trăng…"), và bản nháp sửa sau không làm bài đó biến mất hay đổi nội dung đang công bố.
2. [A] Khi khách mở bài "Mặt Trăng trong lá số" nối với chủ đề Internet "Mặt Trăng ở Song Ngư ảnh hưởng cảm xúc thế nào?", thì `prepareDiscussionLink` trả `open` và nút "Tham gia thảo luận" trỏ tới đúng mã chủ đề đó; bài "Sao Kim nghịch hành" trỏ tới "Sao Kim nghịch hành có ảnh hưởng tình cảm?"; bài "Cung mọc" không có nút. [B] mở thật nội dung chủ đề và lọc phản hồi theo phạm vi: F-03.
3. [A] Khi khách **truy cập mới** bài "Số chủ đạo" nối chủ đề Thành viên, thì `prepareDiscussionLink` trả `login` (và `resolveDiscussionLink` lúc bấm trả `login` cho khách khi không đổi), sau khi đăng nhập từ chính nút đó thì quay về `/discuss/<linkToken>` và vào đúng chủ đề (quyền đọc vẫn do `can()` ở đích), trang hiện "Đăng nhập để tham gia thảo luận" và chưa có tiêu đề hay nội dung chủ đề. Đích quay lại **chỉ** có dạng `/discuss/<linkToken>` do máy chủ cấp (nút thảo luận) hoặc `/article/<mã bài>` (nút Hỏi AI); với các giá trị đưa vào đường dẫn `?next=https://evil.example`, `?next=//evil.example`, `?next=javascript:alert(1)`, `?next=/thread/../admin` và mã chủ đề sai định dạng, thì đích quay lại bị bỏ qua và dùng đích mặc định (chính bài "Số chủ đạo"). [B] đăng nhập thật, quay lại đúng chủ đề, quyền đổi lúc đăng nhập thì chặn: F-02 (kiểm đầu cuối ở F-03).
4. [A] Khi chủ đề liên kết là Chỉ mình tôi, bị ẩn hoặc đã xóa, hoặc bài không có liên kết, thì không có nút thảo luận và không lộ tiêu đề chủ đề.
5. [A] Khi sau lúc trang đã hiển thị nút, xảy ra **một trong** các thay đổi: (a) chủ đề Internet bị thu hẹp xuống Thành viên, (b) bị ẩn, (c) bị xóa, (d) chuyển Chỉ mình tôi, (e) bài được đổi liên kết sang chủ đề khác, rồi khách **hoặc thành viên** bấm nút cũ, thì với **mỗi** trường hợp hàm tra cứu trả `unavailable`, trang hiện đúng "Nội dung không khả dụng" (S-28), **không** có lời mời đăng nhập, không có tiêu đề, tác giả hay phản hồi của chủ đề.
6. [A] Khi mở đường dẫn của bài không tồn tại, bài nháp, bài ngừng dùng hoặc bài thu hồi, thì cả bốn trường hợp trả **mã trạng thái 404**, cùng tiêu đề trang "Không tìm thấy" và cùng nội dung chữ (so sánh hai trang giống hệt nhau); bài vừa bị thu hồi thì biến khỏi danh sách ở lần tải kế tiếp. (S-28 chỉ dùng cho **chủ đề** không khả dụng, không dùng cho bài.)
7. [A] Khi công tắc "Hỏi AI về bài" tắt (mặc định ở F-01), thì trang bài không có nút Hỏi AI; khi bật bằng đối tượng giả và khách bấm trên bài "Số chủ đạo", thì thấy đăng nhập với đích quay về bài "Số chủ đạo", không có tin nào được gửi và lượt AI không đổi; nếu bài vừa bị thu hồi thì dừng ở 404. [B] đăng nhập thật: F-02; hỏi AI thật: F-06.
8. [A] Khi Khám phá chưa có bài nào, thì hiện "Chưa có bài" và không có nút thảo luận.
9. [A] Khi khách lấy trang HTML, phản hồi dữ liệu của trang, dữ liệu nhúng và thẻ metadata của một bài nối chủ đề Chỉ mình tôi hoặc Thành viên, thì không chứa tiêu đề, đoạn trích, số phản hồi hay tác giả của chủ đề đó; với chủ đề Thành viên chỉ có lời mời đăng nhập chung. Trang bài và phản hồi của liên kết có `Cache-Control: no-store` và `X-Robots-Tag: noindex` (áp cho danh sách Khám phá, trang bài, trang 404 và trang S-28; pilot không cache nội dung khách, không cho công cụ tìm kiếm lập chỉ mục).
10. [A] Khi tải danh sách gặp lỗi mạng, thì hiện thông báo lỗi và nút "Thử lại" và không hiện lại danh sách đã tải trước đó như còn đúng; khi thử lại thành công thì hiện danh sách đúng.
11. [A] Khi mở bài "Mặt Trăng trong lá số", thì trang có đúng tiêu đề, bộ môn "Chiêm tinh học", nhãn "Kiến thức đã duyệt", nội dung, **cả hai nguồn** với tên, vị trí và bản, ngày 2026-12-10 và người duyệt "Chuyên gia mẫu A"; với bài có nguồn đã thay đổi thì có cảnh báo; khi `publish` bài thiếu nguồn, người duyệt hoặc ngày thì từ chối, nêu tên trường thiếu và bài không xuất bản (`import` vẫn nhận bản nháp).
12. [A] Khi mở bất kỳ bài nào, thì không có ô nhập bình luận hay nút gửi bình luận trên trang bài.
13. [A] Khi tải trang chi tiết của một bài gặp lỗi mạng, thì hiện lỗi và nút "Thử lại", không hiện nội dung đã tải trước đó như còn đúng; thử lại thành công hiện đúng bài.
14. [A] Khi bài "Mặt Trăng trong lá số" (`kb-001`, đang bản 3) có bản nháp bản 4 và lệnh `publish kb-001 4` chạy, thì mã bài vẫn `kb-001`, trang chỉ hiện bản 4, bản 3 thành "ngừng dùng" nhưng hàm tra theo (`kb-001`, 3) vẫn trả đúng bản 3; sau `revoke kb-001` hàm tra theo (`kb-001`, 3) và (`kb-001`, 4) đều không trả gì.
15. [A] Khi thành viên đã đăng nhập mở hai bài khác nhau trong cùng một ngày thì có **một** sự kiện đo `user_active` (mã người dùng băm, ngày; không có mã bài, không nội dung); sang ngày sau mở một bài thì thêm một sự kiện; khi khách mở bài thì không có sự kiện; tài khoản `is_internal` bị loại ở lớp truy vấn báo cáo (theo delivery.md 6.1; việc ghi hay không ghi sự kiện của tài khoản đó không ảnh hưởng số liệu báo cáo); ngày tính theo giờ Việt Nam (ví dụ 23:50 và 00:10 giờ Việt Nam là hai ngày, kể cả khi cùng một ngày UTC); khi ghi sự kiện lỗi thì trang bài vẫn hiện bình thường. Phù hợp CON-17 và delivery.md 6.1 (`user_active`); dùng cho D7 (Phụ lục A). PO đề xuất giữ (xem "Lựa chọn của PO").
16. [A] Khi hàm tra cứu chủ đề liên kết báo lỗi hoặc không trả lời trong 2 giây, thì lúc dựng trang không hiện nút thảo luận, lúc bấm không chuyển và hiện "Không kiểm tra được lúc này, hãy thử lại"; tiêu đề và nội dung chủ đề không bị lộ.
17. [A] Khi người xem đổi từ khách sang thành viên giữa lúc dựng trang và lúc bấm (đăng nhập xong rồi quay lại cùng `linkToken`, hoặc đăng nhập ở tab khác) mà bài, chủ đề và phạm vi **không đổi**, thì kết quả theo người xem hiện tại (`open` với chủ đề Thành viên); không cần phiếu. Khi lúc bấm `linkToken` thiếu, sai định dạng, giả, hết hạn hoặc đã bị xóa (kể cả khi đường dẫn mang thêm tham số `renderedScope`, `scope` hay `threadId` do người dùng tự thêm), thì `resolveDiscussionLink` trả `unavailable` (S-28), không `login`, không `open`, không đọc các tham số tự thêm đó; không có chủ đề nào được mở.

### Ca tích hợp chờ [B]
| Ca | Nội dung | Tính năng nhận | Mốc chạy |
|---|---|---|---|
| F-01 #2 (thật) | Bài nối chủ đề thật, mở đúng chủ đề, phản hồi lọc theo phạm vi | F-03 | nghiệm thu F-03 |
| F-01 #3 (thật) | Đăng nhập thật, quay lại đúng chủ đề, quyền đổi lúc đăng nhập thì chặn | F-02, F-03 | nghiệm thu F-02/F-03 (VIS-02) |
| F-01 #7 (thật) | Đăng nhập thật rồi hỏi AI về bài | F-02, F-06 | nghiệm thu F-06 |
| F-01 #9 (thật) | Quét HTML thật của máy chủ ứng dụng với dữ liệu chủ đề thật | F-03 | nghiệm thu F-03 |
Điều kiện [B] chưa chạy thì F-01 chưa được **Hoàn thành** khi mới chạy giả lập, và hành vi đầu cuối này vẫn nằm trong điều kiện nghiệm thu của F-01.

## Không bao gồm
Bình luận trực tiếp ở bài Khám phá (không bao giờ có); giao diện soạn, duyệt, phiên bản, thu hồi bài (REQ-16): **F-07**; hỏi AI có trích nguồn (REQ-35): F-06; đăng nhập thật: F-02; đọc chủ đề Cộng đồng thật: F-03; lưu **bài Khám phá** làm nguồn ghi chú (REQ-06 chỉ liệt kê phản hồi cộng đồng, chuyên gia, AI, kết quả tư vấn): chỉ theo dõi, xem RS-02; cần `/spec-change` nếu PO muốn; đề cử bài cộng đồng thành tri thức (REQ-48, hoãn); tìm kiếm trong Khám phá; đo lường ngoài điều kiện #15.

## Dữ liệu kiểm thử (từ F-01 trở đi, mỗi tính năng có đủ bốn loại)
Nguồn: `docs/test-data/CAT_Test_Data_01/` (F01-01..18, fixtures.json); đối chiếu từng ca ở `docs/test-data/doi-chieu-bo-du-lieu-01.md`. Dữ liệu giả, mã bài trong bộ dữ liệu (`kb-001`) khớp quy tắc mã bài của đặc tả (ít nhất 3 chữ số; Agent đã chỉnh đặc tả theo bộ dữ liệu, PO có thể đổi).
| Loại | Ca | Kết quả mong đợi (tóm tắt) | Bằng chứng ở lớp nào |
|---|---|---|---|
| Mẫu (hợp lệ, thường gặp) | F01-01, 02, 03, 04, 10 | Danh sách 5 bài; trang bài có nguồn và người duyệt; chủ đề Internet chỉ phản hồi công khai; khách→đăng nhập | Bản mẫu (đã chạy); [A] máy chủ sau khi có mã |
| Biên | F01-05, 06, 07 (nút cũ, đổi phạm vi hoặc liên kết), 08 (kb-003 chủ đề Chỉ mình tôi, kb-004 chủ đề ẩn, kb-005 không chủ đề: không nút), 11 (rỗng), 13 (lỗi tải danh sách; đã có PASS ở `f01-articles #10`, NOT RUN bằng bộ 01), 15 (23:59:59 và 00:00 giờ Việt Nam) | `unavailable` S-28; không nút; "Chưa có bài"; hai sự kiện `user_active` | Bản mẫu cho 05..08, 11; #15: chỉ ở ứng dụng thật |
| Không hợp lệ | F01-09 (nháp, thu hồi, ngừng, mã không tồn tại → cùng 404), F01-14 (xuất bản thiếu nguồn), `linkToken` giả hoặc thiếu (#17, ca bổ sung của Agent) | Từ chối, không lộ | Bản mẫu |
| Dữ liệu chờ tính năng khác | F01-16 (VIS-02; bản mẫu có PASS một phần, chặn sau đăng nhập; kiểm thật ở F-02/F-03), F01-17 (VIS-03b), F01-18 (VIS-07), F01-12 (quét HTML/API/metadata thật) | Chặn sau đăng nhập; không tự công khai lại; nội dung cũ không hiện cho khách | F01-16: bản mẫu PASS một phần; F01-12, 17, 18: NOT RUN, chờ F-03/F-04 |
Sổ kết quả: `docs/test-data/so-ket-qua-bo-du-lieu-01.csv` (ghi riêng lớp bản mẫu và lớp phần mềm; ca chưa chạy giữ NOT RUN).

## Lựa chọn của PO (phản hồi vòng 3, 2026-12-20; **PO chưa xác nhận bản 3 này, chưa duyệt**)
PO đề xuất các lựa chọn sau; Agent đã áp vào bản này, chờ PO xác nhận đúng phiên bản.
1. **Giữ #15** `user_active`: cho thành viên đã đăng nhập có hành động đủ điều kiện, **một lần mỗi người mỗi ngày theo giờ Việt Nam**, không ghi nội dung hoặc mã bài; loại tài khoản nội bộ **ở tầng đo và tầng báo cáo** (đồng bộ delivery.md 6.1: tài khoản `is_internal` bị loại ở lớp truy vấn báo cáo; sự kiện vẫn có thể được ghi); lỗi đo không làm hỏng trang.
2. `kb:import` chỉ nạp **dữ liệu giả** cho đến khi có luồng biên tập và duyệt ở F-07; F-07 không tự mở quyền dùng dữ liệu thật.
3. **404 thống nhất** khi truy cập trực tiếp tài nguyên không được xem hoặc không tồn tại; **không dùng 404 cho lỗi mạng** (lỗi mạng theo #10 và #13). Nút hợp lệ: khách + chủ đề Thành viên chưa đổi quyền → đăng nhập (#3); nút cũ gặp thay đổi → S-28, không tiết lộ nội dung (#5).
4. Chưa mở rộng nguồn ghi chú sang bài Khám phá; giữ mã bài và phiên bản ổn định.
5. Pilot **không nhắc qua email hoặc nhắc tay**, để đo hành vi tự quay lại. Ưu tiên (ngoài F-01) cho việc lưu câu AI và mở lại phiên trong Hồ sơ (F-05, F-06). Mốc 8/20 ở nghiên cứu cũ chỉ để tham khảo, không đưa vào KPI nghiệm thu. Phân biệt "mở lại sau tư vấn" với D7 sau đăng ký (`user_active` chỉ phục vụ D7).
Không còn câu hỏi riêng cho F-01.

## Ghi nhận sau khi duyệt (thêm 2026-12-20; không đổi hành vi, không đổi mã điều kiện)
### 1. Rà soát R-02 = ĐƯỢC ở mức đặc tả, và 11 điểm Nhẹ còn mở
R-02 (`docs/reviews/R-02-spec-F-01.md`, lần 6 đọc toàn văn, lần 7 đọc phần đổi) kết luận **ĐƯỢC** cho md5 `dde8720b…`: 0 Nghiêm trọng, 0 Nặng, 11 Nhẹ còn Mở. Đây là kết luận ở mức đặc tả; **không** nói tính năng đã chạy đúng. Các điểm Nhẹ là lỗi trình bày hoặc chứng cứ, không mở lại toàn bộ rà soát; xử lý khi Dev lập kế hoạch kiểm thử hoặc khi cần sửa trình bày kế tiếp (không đổi hành vi):
| # | Loại | Nội dung ngắn | Nơi xử lý |
|---|---|---|---|
| 9 | Trình bày | Điều kiện #11 gộp nhiều nội dung | Tách thành ca kiểm trong kế hoạch kiểm thử của Dev; giữ mã #11 |
| 10 | Trình bày | #10 và #13 thiếu điều kiện đầu | Ghi điều kiện đầu ("mạng bị ngắt có chủ đích") ở ca kiểm; không đổi mã |
| 12 | Hành vi (nhỏ) | Chưa có điều kiện đánh số riêng cho tiêu đề 121 ký tự, bộ môn sai, cặp xếp tiếng Việt | Đã có dòng "Trường hợp đặc biệt"; thêm ca kiểm F01-19..21 ở bộ dữ liệu (chờ PO nếu muốn thành điều kiện đánh số) |
| 13 | Trình bày | Dòng 11 đến 13 thiếu VIS-01, VIS-05, REQ-35; bảng [B] chưa có F-02, F-06 | Bảng [B] bổ sung ở mục 2 dưới đây; VIS-01/05 gắn ở traceability.md |
| 20 | Hành vi (nhỏ) | Chưa có trường `kind` (bài nào hiện ở Khám phá) | Chờ F-07 định nghĩa loại bài; trong F-01 mọi bài đã duyệt đều hiện |
| 23 | Hành vi (nhỏ) | Tra theo (mã, phiên bản) ở #14 chưa nêu người gọi và chưa phân biệt với 404 công khai | Dev nêu tên/chữ ký khi lập kế hoạch; hành vi: chỉ nội bộ, không lộ ra khách |
| 24 | Chứng cứ | #12 chỉ kiểm một bài; #11 dùng `publishArticle` chứ không qua `kb:import` | Kiểm lại ở lớp phần mềm thật; bản mẫu giữ nguyên nhãn |
| 25 | Trình bày | #15 gộp nhiều hành vi | Tách ca kiểm: một lần mỗi ngày; sang ngày; khách; nội bộ; lỗi ghi |
| 34 | Chứng cứ | Sổ kết quả chưa có cột md5 | Thêm cột phiên bản/md5 khi chạy ở lớp phần mềm |
| 40 | Chứng cứ | Nhãn "phiếu" trong `f01-testdata.cjs` | **Đã sửa** và chạy lại (36 PASS) |
| 43 | Trình bày | Bước 5 chưa nhắc lại khách + Internet và mã giả | Điều kiện #17 và #5 đã phủ; giữ nguyên |

### 2. Điều kiện nào kiểm được ở bản mẫu, điều kiện nào chờ tích hợp
Bản mẫu (dữ liệu giả, giao diện giả lập) **không chứng minh** máy chủ đạt.
| Nhóm | Điều kiện | Ghi chú |
|---|---|---|
| Đã chạy ở bản mẫu (một phần hoặc đủ) | #1, #2 (nút và đích giả), #3 (không phần đường dẫn độc hại), #4, #5(a), #6 (nội dung; chưa mã HTTP), #8, #10, #11 (một phần), #12, #17 (mã giả hoặc thiếu) | Kết quả ở `prototype/tests/`; chỉ có giá trị về hành vi hiển thị |
| Chỉ kiểm được trên phần mềm thật | #3 (đích độc hại), #5(b..e), #6 (mã 404), #7 (công tắc tắt), #9, #13, #14, #15, #16, #17 (hết hạn 24 giờ) | Chưa chạy; trạng thái NOT RUN |
| Chờ tính năng nhận (ca [B]) | Xem bảng dưới | Kiểm đầu cuối chuyển sang tính năng nhận, F-01 không chặn |
| Tính năng nhận | Nội dung | Mốc |
|---|---|---|
| F-01 + F-07 | Danh sách bài và thu hồi bằng giao diện quản trị thật | nghiệm thu F-07 |
| F-02, F-03, VIS-02 | Đăng nhập thật, quay lại đúng chủ đề, quyền đổi giữa chừng | nghiệm thu F-02, F-03 |
| F-03, F-04 | Chủ đề thật, lọc phản hồi, chủ đề bị thu hẹp/ẩn/xóa thật | nghiệm thu F-03, F-04 |
| F-02, F-06 | Đăng nhập rồi hỏi AI về bài | nghiệm thu F-06 |
| F-01 + đo lường | `user_active` trên hệ thống thật, loại tài khoản nội bộ ở báo cáo | khi có tính năng đo |

### 3. Phân biệt trạng thái
"**Đã duyệt đặc tả**" = PO chấp nhận nội dung nghiệp vụ. "**Hoàn thành tính năng**" chỉ khi mọi điều kiện [A] và [B] có bằng chứng chạy ở phần mềm thật. Hiện: Đã duyệt đặc tả; chưa Hoàn thành.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (tên bài, ngày, chủ đề khớp dữ liệu mẫu của bản mẫu; mã bài `kb-001` và phiên bản **chưa có** trong bản mẫu, chỉ có trong đặc tả)
- [x] Màn hình nêu tên
- [x] Mỗi điều kiện cụ thể, kiểm được. **Mức đã kiểm:** bản mẫu giao diện giả lập (`prototype/tests/f01-articles.cjs`) chỉ phủ #1, #2, #3 (không phần đường dẫn độc hại), #4, #5(a) (khách bấm nút cũ sau khi chủ đề thu hẹp: không khả dụng, không lời mời đăng nhập; chưa phủ (b)..(e)), #6 (404 giống hệt giữa bài không tồn tại và bài nháp; chưa phủ bài ngừng dùng, mã trạng thái HTTP), #8, #10, #11 (một phần: chỉ thiếu nguồn hoặc người duyệt), #12; **Bổ sung (vòng 4):** `prototype/tests/f01-testdata.cjs` chạy F01-01..11, 14, 16 của bộ dữ liệu 01 trên bản mẫu (mã liên kết mô phỏng máy chủ; 36 kiểm tra (18 mỗi khung, gồm ca bổ sung F01-04b, 05+x, y, z), có thử âm: bỏ kiểm phạm vi hoặc liên kết thì F01-05, 06, 07 đỏ) và #17 (mã giả hoặc thiếu); đây vẫn là bản mẫu, không chứng minh máy chủ. **Chưa kiểm** #3 (đích độc hại), #7 (công tắc tắt), #9, #13, #14, #15, #16 vì bản mẫu không có máy chủ, mã bài, phiên bản hay sự kiện đo; **cũng chưa kiểm** `linkToken` hết hạn 24 giờ hoặc đã xóa (bản mẫu không mô phỏng hạn). Các điều kiện này chỉ kiểm được trên ứng dụng thật ở bước lập kế hoạch và xây dựng. Bản mẫu luôn hiện nút "Hỏi AI về bài này" (ứng dụng thật ẩn đến F-06).
- [x] Mỗi trường hợp đặc biệt có điều kiện (thiếu trường #11, nháp sửa sau #1 và #14, cùng ngày #1, rỗng #8, lỗi mạng #10 và #13, nguồn đổi #11, thu hẹp #5, hàm tra cứu lỗi #16)
- [x] Mỗi thông tin có định nghĩa
- [x] Phục vụ ít nhất một REQ
- [x] Không còn câu hỏi mở (năm lựa chọn của PO ở trên đang chờ PO xác nhận)
- [x] Nhất quán với design.md (ma trận mô-đun, data.md 4.5 và mô hình `kb_item`, `kb_source_ref`), D-01, D-05, CON-17
- [x] Không chồng chéo: ranh giới F-02, F-03, F-06, F-07 ở mục "Ranh giới trách nhiệm"

---
## Thứ tự soạn các tính năng (đề xuất; từng bản vẫn phải được PO duyệt riêng)
| Mã | Nội dung | Phục vụ | Ghi chú |
|---|---|---|---|
| F-01 | Khám phá có nguồn (bản này) | REQ-01, 34 (tối thiểu), 16 (hiển thị) | nạp bài bằng lệnh; không cần tài khoản |
| F-02 | Tài khoản, đăng nhập, quay lại đúng đích, kiểm tra lại quyền, đồng ý theo mục đích | REQ-02, 09, 45 | nền cho mọi kiểm quyền |
| F-03 | Đọc Cộng đồng, lọc phản hồi, đường `/public/*` | REQ-04 (đọc), 05 (đọc), 34 (đầu cuối) | VIS-01, 02, 04 (VIS-06 thuộc hồ sơ chuyên gia và đặt lịch); kiểm đầu cuối F-01 |
| F-04 | Đăng, sửa, thu hẹp, xác nhận lại phạm vi; đưa vào lá số tối thiểu | REQ-04, 05 | VIS-03, 05; **VIS-07** (nội dung cũ) cùng phần chuyển đổi quyền; cần lá số tối thiểu hoặc kiểm thử hợp đồng bằng dữ liệu giả, xác định trước khi soạn |
| F-05 | Ghi chú, phần trích dạng con trỏ, thu hồi quyền trước khi gửi, "Tiếp tục" sau một tuần | REQ-06, 23, 51 | RS-02 khoảng trống về lối "Tiếp tục" |
| F-06 | Hỏi AI (bài, ghi chú), hỏi tiếp tới AI, Cộng đồng, buổi tư vấn; hạn mức, ngân sách | REQ-35, 07, 45, 51, 09 | REQ-46 chỉ cho đánh dấu hữu ích; cổng AI giả trước; đích đặt lịch cần đối tượng giả |
| F-07 | Quản trị tri thức: nhập, duyệt, phiên bản, thu hồi; khoảng trống thủ công | REQ-16, 47 | để F-01 không chỉ chạy được với bài giả |
| F-08 (đề xuất) | Lập lá số theo phương pháp, bản đồ vòng tròn tối thiểu, mã kết quả riêng | REQ-03, 21, 22, 40, 41 (CH-02) | độc lập với F-01; giới hạn bởi Golden Dataset và xác nhận chuyên môn, không chặn F-01..F-07 |
Quyền, thu hồi và xóa phải có ca kiểm ngay từ tính năng đầu tiên tạo dữ liệu liên quan. Các ca TR, VIS, ST bổ sung (traceability 1.1) đưa vào kế hoạch kiểm tra **nếu đúng hành vi đã duyệt**; TR-02 đã sửa để đếm bản tổng kết và liên kết lĩnh vực; TR-03 liệt kê đủ năm loại. Không ca nào được ghi đã chạy khi chưa chạy.

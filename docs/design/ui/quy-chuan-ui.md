# Quy chuẩn UI CAT (đề xuất)

**Trạng thái:** ĐỀ XUẤT chờ PO (Review 10, Phần I mục 7). Tệp mới; không sửa `ux.md` mục 8, không chọn thư viện hoặc khung giao diện, không viết mã. Chỗ nào lấy nguyên từ `ux.md` mục 8 (đã là "[Đề xuất]") thì ghi "Gốc: ux.md §8"; chỗ mới là đề xuất của tài liệu này. Mọi con số **[Đ]** là đề xuất chờ PO, không phải yêu cầu đã duyệt.
**Dùng cùng:** `kiem-ke-man-hinh.md` (màn nào) và `ma-tran-hanh-dong.md` (nút nào).
**Chưa kiểm chứng:** tỉ lệ tương phản dưới đây do tôi **tính bằng công thức WCAG 2.x** từ mã màu trong ux.md §8 (không đo trên màn thật); chưa thử trình đọc màn hình, chưa thử máy thật, chưa có người dùng thật (ux.md §10 đã ghi các hạn chế này).

## 1. Kiểu chữ
| Mục | Quy chuẩn đề xuất | Căn cứ |
|---|---|---|
| Font | Font hệ thống hỗ trợ đủ dấu tiếng Việt; không tải font ngoài | ux.md §8, CON-10 |
| Cỡ nền | 16 px trên điện thoại; không có chữ chính dưới 14 px; chữ chú thích tối thiểu 13 px [Đ] | ux.md §8 (16 px); 13/14 là [Đ] |
| Thang | Tiêu đề màn 24 px; tiêu đề phần 20 px; thân 16 px; nhãn/chú thích 14 px [Đ] | [Đ] |
| Dòng | Chiều cao dòng 1,5; độ dài dòng đọc tối đa khoảng 70 ký tự trên máy tính [Đ] | ux.md §8 (1,5) |
| Dấu | Không dùng chữ in hoa toàn bộ cho câu dài (khó đọc dấu); không dùng chữ nghiêng cho thông báo quan trọng | [Đ] |
| Ngôn ngữ | Toàn bộ tiếng Việt, xưng hô nhất quán ("bạn"); cụm chuẩn: "Ý kiến cộng đồng", "Kiến thức đã duyệt", "AI diễn giải, chỉ để tham khảo", "Lời chuyên gia" | CON-02, ux.md §8 |
| Số, ngày, tiền | Ngày dd/mm/yyyy, giờ 24 giờ kèm "giờ Việt Nam" khi có hạn; tiền "300.000 đồng" (dấu chấm ngăn nghìn); luôn kèm đơn vị | [Đ]; prototype đã dùng `200.000đ` (ux.md mục 10) |

## 2. Màu và độ tương phản
**Ngưỡng WCAG 2.x mức AA:** chữ thường 4,5:1; chữ lớn (từ 24 px, hoặc từ 18,66 px đậm) 3:1; thành phần giao diện (viền ô nhập, biểu tượng mang nghĩa, vòng lấy nét) 3:1 so với nền kế bên.

### 2.1 Token màu từ ux.md §8 và tỉ lệ tính được
| Chữ (token) | Nền thường `#FBFAF7` | Riêng tư `#E8ECF5` | Cộng đồng `#FFF4E0` | AI `#EEF7F1` | Chuyên gia `#F3EDFA` | Kết luận |
|---|---|---|---|---|---|---|
| Chữ chính `#1F2430` | 14,87 | 13,11 | 14,24 | 14,19 | 13,53 | Đạt AA và AAA ở mọi vùng |
| Màu chính `#3D4FA3` (liên kết, chữ nút phụ) | 7,07 | 6,24 | 6,77 | 6,75 | 6,43 | Đạt AA ở mọi vùng |
| Cảnh báo `#B3261E` | 6,26 | 5,52 | 6,00 | 5,98 | 5,70 | Đạt AA ở mọi vùng |
| Thành công `#1E7B4F` | 5,03 | **4,44** | 4,82 | 4,80 | 4,57 | **KHÔNG đạt (4,44 < 4,5) trên vùng Riêng tư** nếu dùng làm chữ thường; đạt ở các vùng còn lại |
| Chữ trên nút chính: trắng trên `#3D4FA3` | 7,38 | | | | | Đạt |
| Chữ trên nút nguy hiểm: trắng trên `#B3261E` | 6,54 | | | | | Đạt |
| Chữ trên nhãn thành công: trắng trên `#1E7B4F` | 5,25 | | | | | Đạt |

**Phát hiện cần xử lý:** chữ "thành công" xanh lá `#1E7B4F` trên nền vùng Riêng tư `#E8ECF5` chỉ đạt 4,44:1, dưới ngưỡng 4,5:1. Đề xuất: [Đ] không dùng `#1E7B4F` làm chữ thường trên vùng Riêng tư; dùng đậm hơn `#176A42` hoặc để nhãn thành công trên nền trắng riêng; PO/Design chọn một cách rồi **tính lại** (tôi chưa tính tỉ lệ cho mã đậm hơn này, nên chưa nêu số).

### 2.2 Quy tắc bổ sung [Đ]
1. **Chữ phụ (xám):** tối thiểu `#5B6070` trên nền thường = 6,00:1. Không dùng xám nhạt hơn `#6B7080` (4,73:1, sát ngưỡng) cho thông tin cần đọc; `#767676` chỉ đạt 4,35:1 trên nền thường nên **không dùng cho chữ**.
2. **Viền ô nhập, nút phụ, ô chọn:** tối thiểu 3:1 so với nền; `#8A8F9C` trên `#FBFAF7` đạt 3,10:1 (sát ngưỡng, chấp nhận được); `#757B88` đạt 4,07:1.
3. **Viền vùng nội dung** (vùng Riêng tư viền `#3D4FA3`): 6,24:1 trên nền vùng, đạt.
4. **Vòng lấy nét** 2 px màu chính `#3D4FA3`, cách phần tử 2 px: 7,07:1 trên nền thường (xem mục 8).
5. **Không dùng màu là dấu hiệu duy nhất** (gốc ux.md §8): bốn vùng nội dung luôn có chip chữ và biểu tượng ổ khóa (Riêng tư); nhãn trạng thái luôn có chữ (mục 6); lỗi biểu mẫu có biểu tượng và chữ, không chỉ viền đỏ; thanh số lượt AI ghi bằng số ("còn 7/10 lượt").
6. **Chế độ tối:** chưa có trong tài liệu nào; không đề xuất thêm trong pilot.
7. **Kiểm lại:** mọi cặp màu mới thêm phải ghi tỉ lệ vào bảng 2.1 trước khi dùng.

## 3. Khoảng cách và bố cục
| Mục | Đề xuất [Đ] |
|---|---|
| Đơn vị | Thang 4 px: 4, 8, 12, 16, 24, 32, 48 |
| Lề trang | 16 px trên điện thoại (390 px); 24 px từ 640 px; khung nội dung tối đa 1120 px từ 1024 px |
| Điểm gãy | 640 px và 1024 px (gốc ux.md §8) |
| Khoảng giữa các thẻ | 16 px điện thoại, 24 px máy tính |
| Vùng chạm | Tối thiểu 44 x 44 px (gốc ux.md §8; cao hơn mức 24 x 24 px của WCAG 2.2 AA mục 2.5.8); khoảng cách giữa hai nút kề nhau tối thiểu 8 px, giữa nút thường và nút nguy hiểm tối thiểu 16 px |
| Cuộn | Không cuộn ngang ở 390 px (gốc ux.md §8) |
| Góc bo | Vừa (8 đến 12 px) (gốc: "góc bo vừa") |

## 4. Biểu mẫu
1. **Một cột**, nhãn đặt **trên** ô nhập, luôn hiện (không dùng chữ gợi ý trong ô thay nhãn). Ô bắt buộc ghi "(bắt buộc)" bằng chữ; ô tùy chọn ghi "(tùy chọn)".
2. **Kiểu bàn phím di động:** email dùng ô email; ngày/giờ sinh dùng bộ chọn có thể nhập tay; không dùng ô chỉ chọn cuộn khó thao tác.
3. **Kiểm tra:** báo lỗi **tại trường** và tóm tắt ở đầu biểu mẫu khi bấm Gửi; không báo lỗi ngay khi mới gõ; **giữ nguyên chữ đã nhập** khi lỗi (ca F-02-2b "báo đúng 4 trường, giữ email"; F-05 ĐK 14; F-04 ĐK 4).
4. **Giới hạn độ dài hiện đếm**: ghi chú 5000, Tâm sự 10000, câu hỏi AI 2000, tiêu đề 5 đến 120 (các số là [Đ] của F-05, F-09, F-06, F-04); hiện còn bao nhiêu khi gần chạm trần.
5. **Mật khẩu:** có nút hiện/ẩn; không chặn dán; thông báo lỗi nêu quy tắc cụ thể (F-02: tối thiểu độ dài, không trùng email).
6. **Chặn gửi hai lần:** nút chuyển "Đang gửi…" và khóa trong khi chờ; mất mạng giữa chừng thì giữ chữ (F-04 ĐK 21; F-05 ĐK 11).
7. **Hai ô đồng ý (18 tuổi, chính sách) không đánh dấu sẵn**, có chữ rõ (F-02 ĐK ca F02-1b).
8. **Chọn phạm vi chia sẻ:** mặc định hẹp nhất; mức rộng hơn phải chọn riêng, kèm chip phạm vi cạnh nút gửi (ux.md §5 S-17, S-18).
9. **Văn bản nhập tự do chứa dữ liệu người khác (Tâm sự, ghi chú, câu hỏi):** nhắc ngắn trước ô nhập "Tránh nhập thông tin cá nhân của người khác" [Đ, liên quan Review 10 mục 6 hàng F-08, 04, 06, 11; PO chưa quyết cách xử lý tối thiểu].

## 5. Điều hướng
| Mục | Quy chuẩn | Căn cứ |
|---|---|---|
| Điện thoại | Thanh dưới 5 mục: Khám phá, Cộng đồng, Hỏi AI, Chuyên gia, Hồ sơ; thông báo và Quyền riêng tư trong menu của Hồ sơ | ux.md §3 |
| Máy tính | Thanh trên cùng 5 mục; Hồ sơ có menu trái (Tổng quan, Tâm sự, Lĩnh vực, Ghi chú, Phiên, Quyền riêng tư) | ux.md §3 |
| Chuyên gia | Thêm khu "Công việc của tôi"; **chưa có mã màn** (xem kiểm kê M2) | ux.md §3 |
| Quản trị | Khu riêng `/admin`, giao diện không chung với người dùng; kho có đúng 4 tab Nguồn, Nội dung, Cần xử lý, Khoảng trống; không hiện tab hoặc mục rỗng khi chức năng hoãn hoặc không có quyền | ux.md §3; knowledge-management-ux.md §1 |
| Mục chưa bật (P1) | Không hiện tab, nút hay mục menu rỗng | ux.md §1.4 |
| Tên mục đang đứng | Mục hiện tại có chữ đậm và `aria-current`, không chỉ đổi màu | [Đ] |
| Quay lại | Mỗi màn con có liên kết "Quay lại" tới màn mẹ ghi tên màn ("Quay lại Ghi chú"); nút Quay lại của trình duyệt không hiện lại nội dung riêng sau đăng xuất (F-03 ĐK 15) | [Đ]; F-03 |
| Dấu vết trang | Tiêu đề trang (`<h1>`) duy nhất mỗi màn, trùng tên trong kiểm kê | [Đ] |
| Đường vào hỗ trợ | Thông tin hỗ trợ khẩn cấp (S-25) truy cập được từ chân trang và mọi thẻ lỗi liên quan; **hỗ trợ tài khoản chưa có** (kiểm kê M6) | ux.md §7; GAP |

## 6. Bảng, thẻ và nhãn trạng thái
### 6.1 Bảng và thẻ
- Máy tính: bảng có tiêu đề cột, sắp xếp mặc định theo hạn gần nhất ở các danh sách việc (Việc cần xử lý, bàn giao, lịch Cần xử lý) [Đ]. Điện thoại: **bảng dài chuyển thành thẻ**, mỗi thẻ gồm tiêu đề, một nhãn trạng thái bằng chữ, một dòng hạn, tối đa một nút chính (gốc ux.md §8).
- Thẻ nội dung theo **bốn vùng**: Riêng tư (khóa, nền xám xanh, viền chính), Cộng đồng (chip "Ý kiến cộng đồng" + chip phạm vi), AI ("AI · tham khảo"), Chuyên gia (tên + "Chuyên gia"); **không trộn hai vùng trong một khối chữ** (ux.md §1.1).
- Danh sách dài: chia trang sau khi đã lọc theo quyền người xem (F-03 ĐK 13); đếm chỉ gồm phần người đó được thấy; **khách không thấy số lượng phần bị giới hạn**.
- Ô trống trong bảng ghi "Chưa có" hoặc "Không áp dụng" (không để trống và không ghi 0 khi mẫu số là 0: F-14 "Chưa có dữ liệu").

### 6.2 Nhãn trạng thái BẰNG CHỮ (không chỉ màu)
Mỗi nhãn = **chữ đầy đủ** + biểu tượng tùy chọn + màu hỗ trợ. Không dùng viết tắt. Chữ lấy đúng từ đặc tả để không thành hai cách gọi.
| Đối tượng | Nhãn chữ (đúng theo đặc tả) | Ghi chú |
|---|---|---|
| Lịch hẹn (8, F-11) | Chờ xác nhận, Đã xác nhận, Đã từ chối, Đã hủy, Đã diễn ra, Không diễn ra do vắng mặt, Cần kiểm tra, Cần xử lý | "Cần kiểm tra" khác "Cần xử lý": kèm một dòng giải thích cạnh nhãn ("Có phản đối, quản trị đang xem" / "Chuyên gia bị tạm ngưng, CAT đang điều phối hủy hoặc tiếp tục lịch này"). *(22/12/2026, R26-06: bỏ câu "đồng ý lại trong 48 giờ" ở lịch; mốc 48 giờ của REQ-50d chỉ áp cho bàn giao còn nợ của buổi đã diễn ra, F-11 ĐK 48.)* "Chờ xác nhận", "Đã từ chối" chỉ còn ở lịch cũ, kèm nhãn "Lịch chờ theo luồng cũ" (F-11 ĐK 33, 49) |
| Bàn giao (6, F-11) | Chưa bàn giao, Đã bàn giao, Kết thúc không bàn giao, Quá hạn, Không áp dụng, Cần xử lý | Review 10 mục 4.2 yêu cầu phân biệt "Không áp dụng", "Cần xử lý", "Kết thúc không bàn giao"; "Quá hạn" kèm giờ hạn gốc. "Cần xử lý" kèm "Chuyên gia bị tạm ngưng khi còn nợ bài; hướng giải quyết chậm nhất [giờ, ngày]" (48 giờ, REQ-50d). "Đã bàn giao" chỉ khi đúng người, đủ mục, đúng định dạng, truy cập được (F-11 ĐK 50). **Chữ phụ, không phải trạng thái:** "Đến hạn", "Đã gửi 1/2", dấu trễ |
| Yêu cầu đặt lịch (F-11 ĐK 33; [Đ]) | Chờ chuyên gia, Cần bổ sung, Chờ khách, Đã rút, Từ chối, Hết hạn, Đã chuyển thành lịch | Không thuộc tám trạng thái lịch. "Chờ chuyên gia" kèm "Chuyên gia chưa nhận lịch. Bạn chưa cần thanh toán." (F-11 ĐK 23). Nguồn tên: `design/dat-lich-trang-thai-va-thong-bao.md` mục 1 |
| Đề nghị ([Đ]) | Còn hiệu lực, Hết hiệu lực, Đã đồng thuận | Kèm hạn xem chung và hạn riêng của từng giờ, đủ ngày và múi giờ (F-11 ĐK 42). Hết hiệu lực nêu lý do trung tính |
| Giữ chỗ (chỉ nhánh có phí, MÔ PHỎNG; [Đ]) | Đang giữ, Đã sử dụng, Đã giải phóng, Chờ đối soát | "Đang giữ" kèm giờ kết thúc tuyệt đối; nhánh miễn phí không có nhãn này |
| Chuyên gia (F-10) | Đã mời, Chờ bật, Hoạt động, Tạm ngưng; chữ phụ khi còn hoạt động: **Đang nghỉ nhận lịch** ([Đ], F-10 ĐK 29) | "Đang nghỉ nhận lịch": hồ sơ vẫn xem được, không có nút gửi yêu cầu; do chuyên gia tự chọn, không hiện như bị phạt. "Tạm ngưng" không hiện cho khách: hồ sơ ngừng công khai, đường dẫn cũ giống mã không có (F-10 ĐK 5) |
| Hàng việc điều phối (F-11 ĐK 52; [Đ]) | Chờ phân công | Kèm mốc cần chuyển cấp; không đặt tên người khi chưa có |
| Báo cáo nội dung (F-12) | Mới, Đang xem, Đã xử lý | |
| Bài kho (F-07) | Nháp, Chờ rà, Đã duyệt, Đã thay, Thu hồi, Ngừng dùng; hai lớp riêng "Người đọc thấy: có/không" và "AI dùng: có/không" | Không gộp thành một nhãn "Đã duyệt" (F-07 ĐK 27) |
| Phạm vi bài | Chỉ mình tôi, Thành viên CAT, Công khai trên Internet | Chip chữ + khóa/biểu tượng; có trên từng phản hồi |
| Nguồn ghi chú | Còn khả dụng, Phần trích không còn khả dụng (một câu chung mọi nguyên nhân, F-05 ĐK 20) | |
| Xóa | Đã xác nhận, Đang xử lý, Hoàn tất | kèm "tối đa 30 ngày" |
| Vụ việc/phản ánh | **GAP**: chưa có bộ trạng thái trong đặc tả; Review 10 mục 4.2 chỉ đề xuất quy trình (tiếp nhận, phân loại, chờ thông tin, xem xét, kết luận, theo dõi khắc phục, đóng/mở lại) | Không đặt nhãn cho đến khi PO chọn |
- Nhãn **không** đổi chữ theo ngôn ngữ nội bộ ("Cần kiểm tra" không đổi thành "Có tranh chấp").
- Mọi nhãn trạng thái có chữ **đọc ra được** cho trình đọc màn hình ("Trạng thái: Quá hạn"), không chỉ biểu tượng.

## 7. Thông báo lỗi và thông báo hệ thống bằng tiếng Việt
**Công thức [Đ] (gốc ux.md §7):** *chuyện gì xảy ra* + *dữ liệu còn an toàn không* + *làm gì tiếp (đúng một nút chính)* + *đường hỗ trợ khi cần*. Không dùng từ kỹ thuật (mã lỗi, "exception"), không đổ lỗi cho người dùng, không lộ lý do chi tiết khi thông tin có thể làm lộ dữ liệu riêng.
| Tình huống | Mẫu chữ đề xuất [Đ] | Căn cứ |
|---|---|---|
| Lưu lỗi | "Không lưu được. Nội dung của bạn vẫn ở trên màn hình. [Thử lại]" | ux.md §7 |
| Mất mạng khi gửi | "Mất kết nối. Chưa gửi gì cả và nội dung vẫn còn nguyên. [Thử lại]" | F-04 ĐK 21 |
| Hết phiên khi đang soạn | "Phiên đã hết. Đăng nhập lại để tiếp tục; nội dung đang soạn sẽ được giữ nếu bạn đăng nhập cùng tài khoản. Chưa có gì được gửi." | F-02 (ca Q1); biến thể S-27 |
| Đăng nhập tài khoản khác | "Bạn đã đăng nhập bằng tài khoản khác, nội dung đang soạn không được chuyển." | F-02 |
| Sai email hoặc mật khẩu (mọi nguyên nhân) | Một câu chung, không nêu nguyên nhân (không phân biệt khóa, chưa xác nhận, đã xóa) | F-02 ĐK 8 |
| Nội dung không khả dụng | "Nội dung này không khả dụng." Một câu chung, không nêu ai xóa, ẩn hay thu hẹp | F-03 ĐK 5; F-05 ĐK 20 |
| Thiếu quyền | "AI chưa được dùng ngày sinh của bạn. Bật trong Quyền riêng tư." (nêu quyền nào, bật ở đâu, bật thì gì xảy ra) | ux.md §7 |
| Hết lượt cá nhân | "Bạn đã dùng hết 10 lượt hôm nay. Lượt mới từ 0 giờ (giờ Việt Nam)." Vẫn đọc bài, xem lịch sử, hỗ trợ | ux.md §7; F-06 ĐK 3, 15 |
| Hết ngân sách chung | "AI đang tạm dừng. Bạn vẫn đọc bài và xem hồ sơ được." (2026-12-22, đề xuất chờ PO; trước đây "Hôm nay AI tạm nghỉ…") Khác câu hết lượt cá nhân | ux.md §7 |
| Lỗi dịch vụ AI | "AI đang gặp sự cố. Lượt của bạn không bị trừ." | ux.md §7 |
| Điều kiện đổi giữa lúc xem và xác nhận | "Gói này vừa thay đổi. Hãy xem lại điều kiện mới trước khi gửi." Không tự buộc nhận điều kiện mới | Review 10 mục 4.1 (M3 GAP) |
| Xung đột đồng thời | "Có người vừa sửa mục này. Xem bản mới nhất rồi lưu lại." Không ghi đè lặng lẽ | F-04 ĐK 12; KM mục 3 |
| Gửi lặp | "Bạn đã gửi mục này rồi" (không tạo bản ghi thứ hai) | F-04 ĐK 21; F-05 ĐK 11 |
- Thông điệp lỗi hiện **trong vùng `aria-live`** và đặt lấy nét theo mục 8.
- Thư thông báo: tiêu đề chung và liên kết, **không** nội dung riêng, không đường dẫn phòng họp, không lý do chi tiết (F-11 mục 14; Review 10 mục 4.2).

## 8. Bàn phím và lấy nét
1. **Mọi thao tác dùng được bằng bàn phím** (gốc ux.md §8); thứ tự Tab theo thứ tự đọc; không có bẫy bàn phím.
2. **Vòng lấy nét luôn nhìn thấy**, 2 px, tỉ lệ ≥ 3:1 (đề xuất màu chính `#3D4FA3`, 7,07:1 trên nền thường); không bỏ `outline` mà không thay thế.
3. **Hộp thoại:** mở ra thì lấy nét vào tiêu đề hộp thoại hoặc điều khiển đầu tiên an toàn (**không** lấy nét vào nút nguy hiểm); giữ lấy nét trong hộp khi mở; Esc đóng khi thao tác chưa nhạy cảm; đóng thì trả lấy nét về nút đã mở.
4. **Sau khi gửi biểu mẫu lỗi:** chuyển lấy nét tới tóm tắt lỗi đầu biểu mẫu (có liên kết tới từng trường); sau khi thành công: tới thông báo kết quả hoặc tiêu đề màn tiếp theo.
5. **Thông báo động** (số lượt AI còn lại, kết quả lưu, hết lượt) dùng vùng `aria-live` lịch sự (gốc ux.md §8: "`aria-live` cho lượt AI và thông báo"); lỗi chặn dùng mức khẩn cấp hơn.
6. **Khi trang tải xong hoặc đổi màn trong ứng dụng một trang:** lấy nét về `<h1>` của màn mới.
7. **Thẻ hỗ trợ khẩn cấp** (REQ-20): khi hiện sau khi bấm Gửi, đưa lấy nét vào thẻ, nút hành động trong thẻ là phần tử lấy nét đầu tiên; thẻ không che ô đang soạn (chữ đang soạn không mất).
8. **Nút khóa:** nút bị khóa phải nêu **lý do bằng chữ ngay cạnh** ("Duyệt bị chặn: thiếu xác nhận chuyên môn"), không chỉ làm xám; dùng thuộc tính khóa có thể đọc được bởi trình đọc màn hình. Không dùng nút khóa mà không giải thích.
9. **Trình đọc màn hình:** mọi điều khiển có nhãn; ảnh minh họa có chữ thay thế hoặc đánh dấu trang trí; bản đồ vòng tròn có **bảng vị trí đi kèm cùng dữ liệu** (ux.md mục 11) làm bản thay thế đọc được.

## 9. Xác nhận thao tác nhạy cảm
Thao tác nhạy cảm gồm: xóa (lá số, ghi chú, phiên, Tâm sự, tài khoản), thu hồi quyền chia sẻ, mở rộng phạm vi lên Internet, gửi dữ liệu cho AI/chuyên gia, hủy lịch, bàn giao tổng kết, thu hồi/duyệt kho tri thức, ẩn/xóa/khóa tài khoản vi phạm, cấp thêm lượt AI.
| Mức | Thao tác | Hộp xác nhận cần có [Đ] |
|---|---|---|
| 1 Xác nhận một bước | Hủy lịch; thu hồi quyền chia sẻ cho một buổi; xóa một ghi chú | Nêu **đối tượng cụ thể**, **hệ quả** ("3 ghi chú trích mục này sẽ mất phần trích"), hai nút: tên hành động ("Xóa ghi chú") và "Giữ lại" |
| 2 Xem trước rồi xác nhận | Gửi cho AI/chuyên gia/đăng lại; đăng bài; mở rộng phạm vi; Duyệt/Thu hồi kho | **Xem trước đúng dữ liệu sẽ rời đi** (gửi gì, cho ai, bao lâu, thu hồi thế nào); khớp 100% với dữ liệu thực gửi; cho sửa hoặc hủy; hủy thì không gửi gì (ux.md §1.3) |
| 3 Xác nhận mạnh | Xóa tài khoản | Xem tác động; nhập chữ "XÓA" và mật khẩu; thông báo kết quả "Đang xóa, hoàn tất trong tối đa 30 ngày" (F-13) |
- **Kiểm lại quyền và điều kiện tại lúc bấm xác nhận** (không tin trạng thái lúc mở hộp): nếu đã đổi, chặn và quay về màn xem lại kèm lý do (F-07 ĐK 26; F-05 ĐK 18; F-11 ĐK 4).
- Nút nguy hiểm dùng màu cảnh báo **và** chữ động từ rõ ràng; không dùng "OK/Có/Không" làm nhãn.
- Không đặt nút nguy hiểm làm nút mặc định; khoảng cách theo mục 3.
- Sau thao tác: thông báo kết quả cụ thể và **đường hoàn tác hoặc hỗ trợ** nếu có (xem cột tương ứng trong ma trận). Với thao tác không hoàn tác được (xóa), nói rõ "không khôi phục được".
- Thao tác quản trị cần lý do bắt buộc (ẩn, xóa, khóa, thu hồi, "Kết thúc không bàn giao"): ô lý do 10 đến 500 ký tự [Đ theo F-12]; không sao chép dữ liệu riêng vào ô lý do.

## 10. Tên dài và phóng to 200%
| Tình huống | Quy chuẩn đề xuất [Đ] |
|---|---|
| Phóng to chữ/trang 200% (WCAG 1.4.4, 1.4.10 reflow 320 CSS px) | Không mất nội dung hay chức năng; **không cuộn ngang** ở chiều rộng tương đương 320 px (bảng đổi thành thẻ); thử ở 390 px thật và 200% |
| Cỡ chữ theo trình duyệt | Dùng đơn vị tương đối (không khóa cỡ chữ tuyệt đối) |
| Tên hiển thị tối đa | Tên 2 đến 40 ký tự (F-02 F02-2a); tên dài hơn trong dữ liệu cũ hoặc tên chuyên gia/gói: **xuống dòng**, không cắt ở nơi cần đọc đầy đủ; cắt có dấu "…" chỉ ở danh sách và phải có đủ tên ở trang chi tiết |
| Tên gói, tiêu đề bài, đường dẫn dài | Xuống dòng trong thẻ; không vỡ bố cục; nút không tràn khỏi thẻ |
| Chuỗi không có khoảng trắng (email, URL) | Cho phép ngắt dòng bất kỳ chỗ nào trong khối chứa |
| Văn bản người dùng (HTML, `<script>`) | Hiển thị như chữ thuần (F-03 ĐK 11; F-05 ĐK 16; F-09 ĐK 9) |
| Dấu tiếng Việt chồng (Ắ, Ộ, Ữ…) | Chiều cao dòng 1,5 đủ để không cắt dấu; thử với chuỗi dài nhiều dấu |
| Kiểm | Bộ dữ liệu giả có ít nhất: tên chuyên gia 40 ký tự, tên gói 120 ký tự, tên có Y/Đ, tiêu đề 120 ký tự, một từ không khoảng trắng 60 ký tự; ghi kết quả kèm ảnh có mã bước (Review 10 mục 7 yêu cầu văn bản dài; **chưa kiểm tra** trên nguyên mẫu hiện tại) |

## 11. Ưu tiên thao tác quan trọng trên màn 390 px
1. **Một nút chính mỗi màn**, đặt trong tầm ngón cái (đáy màn hoặc ngay dưới nội dung chính) và luôn thấy khi cuộn qua biểu mẫu dài [Đ]; nút phụ nhỏ hơn về trọng số, không về vùng chạm.
2. **Thao tác quan trọng được dùng đầy đủ ở 390 px**, không chỉ trên máy tính: đăng nhập/đăng ký, đọc bài, đăng và trả lời, lưu ghi chú, hỏi AI và xem lượt còn lại, đặt lịch và chọn dữ liệu chia sẻ, **thu hồi quyền**, **xóa**, xem hỗ trợ khẩn cấp (S-25), chuyên gia xác nhận/từ chối và nộp bàn giao (sát hạn thường làm trên điện thoại [Đ]), quản trị **duyệt, thu hồi, xem hàng chờ** (knowledge-management-ux.md mục 3).
3. **Việc nặng giữ ở máy tính** (chấp nhận hạn chế ở màn nhỏ, ghi rõ trên màn): soạn dài và so sánh phiên bản kho; bảng số liệu Phụ lục A; thông tin ngay trên màn nhỏ phải có thông báo "Mở trên máy tính để so sánh phiên bản" thay vì ẩn lặng lẽ.
4. **Thanh dưới 5 mục** luôn hiển thị; không che nút chính (chừa khoảng đệm bằng chiều cao thanh); bàn phím ảo không che ô đang gõ.
5. **Thông tin quyết định đi cùng nút:** chip phạm vi cạnh nút Gửi; "Gửi gì · cho ai · bao lâu · thu hồi thế nào" nằm phía trên nút xác nhận, không bắt cuộn để thấy rồi mới thấy nút.
6. **Bảng thành thẻ** (mục 6.1); bản đồ vòng tròn đọc được ở 390 px, chạm ký hiệu mở chi tiết; bảng vị trí đi kèm (ux.md mục 11).
7. **Tốc độ:** p75 ≤ 3 giây, đo riêng di động và máy tính (CON-10); khung xương cho nội dung chính, không khóa cả trang (ux.md §7).

## 12. Danh sách kiểm quy chuẩn (dùng khi duyệt từng màn) [Đ]
*Cập nhật 22/12/2026: cột cuối nói về bản mẫu `prototype/ux-luong/`, đo bằng tập lệnh (R-17 vòng 3, 4). Không phải người thật kiểm, không phải phần mềm thật.*

| # | Kiểm | Cách kiểm | Đã làm trên nguyên mẫu hiện tại? |
|---|---|---|---|
| 1 | Tương phản chữ ≥ 4,5:1, thành phần ≥ 3:1 | Đo công cụ trên màn thật | Đã đo bằng tập lệnh, không cặp nào dưới ngưỡng (R-17 V4.2); màn thật: chưa |
| 2 | Không dùng màu duy nhất | Xem ở thang xám | Chưa kiểm tra |
| 3 | Bàn phím đủ, lấy nét thấy và đúng chỗ | Thử không chuột | Một phần, bằng tập lệnh (R-17 V3.2); người thử: chưa |
| 4 | Trình đọc màn hình: nhãn, thông báo động | Thử với trình đọc thật | Chưa (ux.md §10) |
| 5 | 390 px không cuộn ngang | Playwright 390 x 844 | Đã chạy ở mức giả lập (ux.md §10); chưa trên máy thật |
| 6 | Phóng to 200%, tên dài | Thử và chụp | Một phần: zoom 200% bằng tập lệnh và vài ảnh AI xem (R-17, R-22); tên dài: chưa |
| 7 | Lỗi tiếng Việt đúng công thức mục 7 | Đối chiếu bảng chữ | Một phần (có chữ lỗi trong mẫu; chưa đối chiếu từng chữ) |
| 8 | Xác nhận nhạy cảm đúng mức 1/2/3 | Đi từng nút theo ma trận hành động | Một phần (xem trước và hủy có trong mẫu; nút xóa chưa có hành vi) |

## 13. Việc PO cần chốt (không tự quyết)
1. Chấp nhận các con số [Đ] (cỡ chữ, khoảng cách, giới hạn ký tự lỗi) hay đổi.
2. Cách xử lý màu thành công trên vùng Riêng tư (mục 2.1).
3. Chấp nhận quy tắc "bảng dài thành thẻ" và danh sách thao tác bắt buộc đủ trên 390 px (mục 11.2).
4. Bộ nhãn trạng thái vụ việc/phản ánh (mục 6.2) sau khi quyết M1 trong kiểm kê.

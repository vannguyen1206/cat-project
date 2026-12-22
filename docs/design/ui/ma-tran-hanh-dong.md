# Ma trận hành động CAT (đề xuất)

**Trạng thái:** ĐỀ XUẤT chờ PO (Review 10, Phần I mục 7). Tệp mới; không sửa đặc tả, không thêm hành vi, không viết mã. **Nguyên tắc cứng: chỉ ghi nút có hành vi trong đặc tả (F-01..F-14, ux.md, knowledge-management-ux.md).** Nút nào Review 10 hoặc ux.md nhắc nhưng đặc tả chưa có hành vi thì ghi **GAP** và **không** coi là nút đã có.
**Dùng cùng:** `kiem-ke-man-hinh.md` (mã màn, nhãn M…, F02-U…), `quy-chuan-ui.md` (mức xác nhận 1/2/3, nhãn trạng thái, thông báo lỗi).
**Đọc cột:**
- *Hiện/ẩn/khóa*: khi nào nút hiện, bị ẩn hoặc bị khóa (khóa phải nêu lý do bằng chữ, quy chuẩn mục 8.8).
- *Xem trước*: nội dung phải hiện trước khi bấm (nếu đặc tả yêu cầu); "—" = không có xem trước.
- *Kiểm lại khi bấm*: quyền/điều kiện hệ thống phải kiểm **lại lúc bấm**, không tin trạng thái lúc trang dựng.
- *Căn cứ*: REQ / tính năng / điều kiện (ĐK) / ca kiểm (TC). Mã ca lấy từ đặc tả hoặc `prototype/screens/*.txt`; chỗ không có mã ca ghi "chưa có TC". **Tất cả ca ở F-02..F-14 hiện là NOT RUN trên phần mềm thật.**
- Nhãn nút trong ngoặc kép là nhãn đặc tả hoặc nguyên mẫu; nhãn gạch chân dạng *mô tả* là tên chức năng của tôi vì đặc tả chưa đặt nhãn.
- Vai trò: K = Khách, N = Người dùng (thành viên), C = Chuyên gia, Q = Quản trị.

**Thống kê:** xem mục 9 (cuối tệp). **Review 12:** mục 10 (bảng liên kết 97 dòng cũ, 27 dòng mới R12-*, cập nhật 2026-12-22; chỉ liên kết tài liệu).

## 1. UX01: Khám phá, đăng nhập, thảo luận
| ID | Màn + nút | Vai | Hiện / ẩn / khóa | Xem trước | Kiểm lại khi bấm | Kết quả | Đối tượng bị tác động | Thông báo | Hoàn tác / hỗ trợ | Căn cứ |
|---|---|---|---|---|---|---|---|---|---|---|
| U1-01 | S-05 "Tham gia thảo luận" | K, N | Hiện **chỉ khi** chủ đề liên kết còn đăng và đủ phạm vi cho người xem; ẩn nếu chủ đề Chỉ mình tôi, ẩn, xóa, không liên kết; ẩn và không lộ tiêu đề nếu tra cứu lỗi hoặc quá 2 giây | — | Phạm vi và trạng thái chủ đề tại lúc bấm (khác lúc dựng trang thì theo kết quả mới) | Chủ đề mở được: mở chủ đề; khách với chủ đề Thành viên: S-27; không còn khả dụng: S-28; tra cứu lỗi: "Không kiểm tra được lúc này", không chuyển | Người bấm | Báo lỗi chung; không nêu lý do chi tiết | Thử lại; S-28 chung | REQ-34; F-01 ĐK 2, 3, 4, 5, 16, 17; VIS-02; F-02 bảng đích |
| U1-02 | S-05 "Hỏi AI về bài này" | K, N | **Ẩn** đến khi F-06 bật (mặc định tắt ở F-01); khách bấm thì S-27 | — (xem trước theo đích ở F-06 sau đăng nhập) | Quyền và lượt khi vào F-06 | Khách: S-27, không gửi tin, không trừ lượt, không tạo phiên; N: mở S-14 (F-06) | Người bấm | — | — | F-01 ĐK 7; F-06 ĐK 8 (F06-8a); F-02 bảng đích |
| U1-03 | S-27 "Đăng nhập" | K | Hiện kèm dòng "Sẽ không tự gửi gì" | — | Quyền tại đích sau đăng nhập | Về đúng đích đã giữ; **không** tự đăng, gửi, lưu, đặt lịch | Người bấm | — | Đích đã đổi hoặc quá 24 giờ: Khám phá hoặc S-28 | REQ-02, 34; F-02 mục Đích quay lại; F02-1e; VIS-02 |
| U1-04 | S-27 "Tạo tài khoản" (sang S-02) | K | Hiện cùng S-27 | — | — | Mở S-02, giữ đích | Người bấm | — | — | F-02; F02-1a |
| U1-05 | S-02 "Tạo tài khoản" (gửi) | K | Khóa nếu thiếu email, tên 2 đến 40 ký tự, ô 18 tuổi, ô chính sách (hai ô không đánh dấu sẵn); nêu đúng trường lỗi | — | Email đã có tài khoản hay chưa (**không lộ**; ba tình huống cùng màn) | Tạo chờ xác nhận; một thư xác nhận; màn "Kiểm tra email"; không đăng nhập | Chủ email | Một thư xác nhận (đã xác nhận: thư "đã có tài khoản") | Gửi lại (U1-07); S-25/hỗ trợ tài khoản: **GAP (M6)** | REQ-02, CON-13; F02-1b, 1c, 2a, 2b, 3a, 4a, 4b |
| U1-06 | F02-U2 "Hoàn tất" (đặt mật khẩu từ thư) | K | Chỉ qua liên kết thư còn hạn (24 giờ), dùng một lần | — | Mật khẩu ≥ độ dài tối thiểu, khác email; lời khai 18+ và chính sách ghi lúc **chủ email** xác nhận | Kích hoạt, ghi ngày xác nhận; **không** tự đăng nhập | Chủ email | — | Liên kết hỏng: F02-U4 kèm xin liên kết mới | F02-5a..5f, 6a, 6b |
| U1-07 | F02-U1 "Gửi lại thư xác nhận" | K | Khóa trong 60 giây; sau 5 thư/24 giờ trượt thì từ chối | — | Giới hạn gửi lại | Thư mới vô hiệu thư cũ | Chủ email | Thư xác nhận | Chờ hết hạn mức | F02-4c, 7a, 7b, 7d |
| U1-08 | S-03 "Đăng nhập" | K, N, C, Q | Luôn hiện | — | Trạng thái tài khoản | Thành công: đích hoặc Khám phá; sai, khóa, chưa xác nhận, đã xóa: **một** thông báo chung; sai 5 lần thì chờ 15 phút kể cả đúng | Người bấm; chủ tài khoản nhận thư cảnh báo khi bị chờ | Thư cảnh báo (chỉ email có tài khoản) | Đặt lại bằng thư; hỗ trợ khi bị khóa/mất thư: **GAP (M6)** | REQ-02; F02-8a, 8b, 9a..9d |
| U1-09 | S-03 "Quên mật khẩu" / F02-U5 "Đặt mật khẩu mới" | K | Luôn hiện | — | Liên kết còn hạn, chưa dùng | Cùng phản hồi cho mọi email; đặt xong: phiên tài khoản kết thúc, thư "mật khẩu đã đổi" | Chủ tài khoản | Thư đặt lại; thư đã đổi | Yêu cầu mới vô hiệu yêu cầu cũ | F02-11a..11e |
| U1-10 | S-18 "Trả lời" (gửi) | N (K: S-27) | Khách thấy nút dẫn S-27; ẩn/khóa nếu chủ đề không khả dụng; phạm vi mặc định **Thành viên CAT** hiện cạnh nút gửi | Phạm vi và dữ liệu rời đi | Chủ đề còn khả dụng; quyền xem; nội dung đáng lo (kiểm ở lần gửi) | Đăng phản hồi; lỗi/ mất mạng: giữ chữ, không đăng một phần; chủ đề không còn: "Nội dung không khả dụng", giữ chữ | Chủ bài, người xem theo phạm vi | Thư tới người liên quan (REQ-27) khi bật | Sửa/xóa phản hồi của mình (F04-16a) | REQ-05, 20, 45; F-04 ĐK 4, 5, 9, 21, 22; F04-5a, 21a |
| U1-11 | S-18 "Hữu ích" / "Chưa hữu ích" | N | Khách: S-27; khóa với nội dung của chính mình | — | Quyền xem phản hồi lúc bấm | Một phiếu mỗi đích; đổi hoặc bỏ được; phiếu tự đánh giá không vào số liệu | Số đếm hữu ích | — | Đổi/bỏ lựa chọn. **GAP/CH-06:** hành vi khi trang cũ mở nhưng bài đã thay/thu hồi (Review 10 mục 6) chưa thấy ở F-03 | REQ-46; F-03 ĐK 20; TR-06 |
| U1-12 | S-18 "Báo cáo" | N (K: S-27 [Đ]) | Khách bấm: S-27 (đề xuất, chưa duyệt) | Lý do 10 đến 500 ký tự | Quyền xem nội dung | Tạo mục chờ; báo trùng cùng người cùng nội dung: một mục | Quản trị (hàng đợi S-42); nội dung bị báo | Người báo **không** biết kết quả chi tiết [Đ] | — | REQ-17; F-12 ĐK 1; F12-1a, 1b |
| U1-13 | S-18 "Lưu thành ghi chú" | N (K: S-27) | Khách: S-27, không lưu; ẩn nếu phản hồi không còn xem được | Đoạn trích + vị trí; nếu tác giả không cho trích thì chỉ liên kết nguồn | Nguồn còn khả dụng tại lúc bấm; tác giả có cho trích không | Tạo ghi chú hai phần (trích có nguồn + lời mình); lưu hai lần cùng phản hồi: một ghi chú; nguồn mất quyền đúng lúc: "Nguồn không còn khả dụng", không lưu | Ghi chú của người bấm | — | Sửa/xóa ghi chú (xóa cả hai phần) | REQ-06, 23, 51; F-05 ĐK 1, 2, 8, 11, 12, 13, 14; F05-8a, 11a, 12a |
| U1-14 | Mọi màn "Đăng xuất" | N, C, Q | Hiện khi có phiên | — | — | Kết thúc phiên; xóa chữ và đích chờ; về Khám phá; Quay lại không hiện lại nội dung riêng | Người bấm (thiết bị khác không đổi) | — | Đăng nhập lại | F02-10a, 10b; F-03 ĐK 15 |
| U1-15 | S-28 (không có nút trong đặc tả) | K, N | — | — | — | Chỉ có chữ chung; **GAP:** chưa nêu nút "Về Khám phá" hay đường hỗ trợ | — | — | **GAP** | F-03 ĐK 5; F-05 ĐK 20; kiểm kê S-28 |

## 2. UX02: Lập lá số, hỏi, lưu, quay lại sau một tuần
| ID | Màn + nút | Vai | Hiện / ẩn / khóa | Xem trước | Kiểm lại khi bấm | Kết quả | Đối tượng bị tác động | Thông báo | Hoàn tác / hỗ trợ | Căn cứ |
|---|---|---|---|---|---|---|---|---|---|---|
| U2-01 | S-09 *Tạo kết quả* (sau nhập dữ liệu) | N | Chặn nếu ngày không có thật, giờ 24:00, nơi không xác định, báo đúng trường; ba mức giờ; 00:00 khác bỏ trống; Thần số theo ngày không hỏi giờ/nơi | Hiện lại dữ liệu đã nhập để kiểm tra | Dữ liệu hợp lệ; thiếu nơi sinh: chỉ trả phần xác định, đánh dấu từng phần | Kết quả riêng tư có mã; **không dựng Cung Mọc, MC, nhà khi không nhớ giờ** | Lá số của người bấm | — | Xóa kết quả (U2-19); đổi phương pháp tạo bản mới | REQ-03, 21, 22, 40, 41; F-08 ĐK 2, 6, 7, 9; F08-2a, 2b, 6a, 9a..9c |
| U2-02 | S-09b "Xác nhận phương pháp" / "Tôi chưa rõ, giúp tôi chọn" | N | Một phương pháp: dòng "CAT hiện hỗ trợ…" + nút tạo; nhiều: danh sách có tên, phần thay đổi, dữ liệu cần. **Không chọn sẵn**; chưa xác nhận thì chưa có kết quả | Gợi ý có lý do (nhãn thử nghiệm); chỉ gợi ý | — | Tạo kết quả theo đúng phương pháp đã xác nhận | Kết quả mới của người bấm | — | Quay lại chọn lại; Review 10: nhánh "thay phương pháp" | REQ-40, 41; F-08 ĐK 3; F08-3a..3c; ux.md mục 11 (chưa duyệt) |
| U2-03 | S-10 "Đổi phương pháp" | N | Hiện trên kết quả | — | — | Tạo **mã kết quả mới**; mã cũ và tham chiếu cũ nguyên, không tự chuyển | Kết quả cũ không đổi; phiên/ghi chú đang dùng bản cũ | — | Mở lại bản cũ ở S-11 | F-08 ĐK 4; F08-4a, 4b |
| U2-04 | S-10b *So sánh hai bản cùng đầu vào* | N | — | — | — | **GAP:** ux.md mục 11 mô tả màn nhưng F-08 chưa có hành vi/ĐK; không có mẫu | — | — | **GAP** | ux.md mục 11 (chưa duyệt) |
| U2-05 | S-11 *Mở lại bản đã dùng* | N | Cảnh báo khi một bài/ghi chú/phiên đang dùng bản này | — | — | Mở đúng bản cũ, không tự gắn bản mới | — | — | — | REQ-41; F-09 (lịch sử phiên bản); TR-04 |
| U2-06 | S-12 *Sửa lời mình* / *Xóa ghi chú* | N | Chỉ chủ ghi chú; ẩn với người khác (API từ chối giống mã không có) | Mức 1: nêu đối tượng và hệ quả | Quyền chủ sở hữu | Sửa chỉ đổi phần của mình; xóa xóa cả hai phần | Ghi chú; bản đã đính kèm/gửi trước đó không đổi | — | Không khôi phục sau xóa (nói rõ) | REQ-06, 23; F-05 ĐK 3, 9, 15, 16; F05-3a, 3b, 9a |
| U2-07 | S-12 "Tiếp tục hỏi" (Hỏi tiếp) | N | Hiện trên ghi chú; phần trích đã mất quyền bị bỏ | Mở S-13 | — | Mở S-13 với ghi chú đã chọn; sự kiện "dùng lại ghi chú" ghi cho đo lường | — | — | — | REQ-07; F-05 ĐK 21; F05-21a |
| U2-08 | S-13 "Gửi" (tới AI / Câu hỏi Cộng đồng / Yêu cầu đặt lịch) | N | Khóa nếu đích chưa được cấp quyền (mời bật tại chỗ, F02-U6); phần trích hết quyền bị bỏ và **báo** | **Bắt buộc** xem trước đúng nội dung rời đi, cho sửa; hủy thì không gửi gì | Quyền trích của tác giả, quyền nhóm Ghi chú của đích, nguồn còn hiệu lực, lượt còn (với AI) | Gửi đúng phần còn quyền; mất quyền giữa chừng: **không gửi**, quay lại màn xem lại | AI/Cộng đồng/chuyên gia theo đích; ghi chú gốc không đổi | Thư theo đích (câu hỏi cộng đồng, yêu cầu đặt lịch) | "Hủy"; sửa rồi gửi lại; chỉ gửi lời tự viết (T-14) | REQ-07, 23, 51; F-05 ĐK 7, 17, 18; F-06 ĐK 1, 11, 13, 14; F05-7a..7c, 17a, 17b, 18a, 18b; T-10, T-14, T-20; prototype: `ket-qua-thao-tac.txt` ("revoke: nothing sent without user review") |
| U2-09 | S-14 "Gửi" câu hỏi AI | N | Khách: S-27; **khóa** khi hết lượt cá nhân / hết ngân sách chung / lỗi dịch vụ (ba thông báo khác nhau, nêu lý do); câu hỏi rỗng chặn; 2000 ký tự nhận, 2001 chặn | Xem trước đúng danh sách nhóm dữ liệu sẽ gửi (6 nhóm, "Sẽ gửi"/"Chưa cho phép") + "Hỏi không dùng dữ liệu cá nhân" | Quyền nhóm dữ liệu, lượt (giữ chỗ), ngân sách, dấu hiệu đáng lo (chỉ nội dung chủ động gửi) | Giữ chỗ một lượt; thành công thì trừ; lỗi trả lại ("Lượt không bị trừ"); hai yêu cầu cuối: tối đa một thành công; đáng lo: hiện hỗ trợ khẩn cấp (S-25) | Lượt AI của người bấm; gói dữ liệu gửi AI | Số lượt còn lại (`aria-live`) | Hết lượt: vẫn đọc, xem lịch sử, hỗ trợ; lượt mới từ 0 giờ giờ Việt Nam | REQ-08, 19, 20, 24, 29, 37, 39; F-06 ĐK 1, 2, 3, 4, 13, 15, 17, 20, 23; F06-1a..1c, 2a..2c, 3a..3c, 15a..15c; T-16..T-19 |
| U2-10 | S-14 "Hữu ích" / "Chưa hữu ích" | N | Khóa trên nội dung của mình | — | — | Một lựa chọn; đổi/bỏ được; đếm cả hai | Số liệu đo lường | — | Đổi/bỏ | REQ-46; F-06 ĐK 9; F06-9a, 9b |
| U2-11 | S-14 "Lưu thành ghi chú" | N | Hiện trên câu trả lời AI | Đoạn lưu | Nguồn còn khả dụng | Tạo ghi chú nhãn "AI · tham khảo" | Ghi chú | — | Như U2-06 | REQ-06, 37; F-06 ĐK 19; F-05 |
| U2-12 | S-15 *Tiếp tục phiên*, *Xóa phiên* | N | Phân biệt phiên AI/chuyên gia/ghi chú/tổng kết | Mức 1 khi xóa: nêu "N ghi chú trích phiên này sẽ mất phần trích" | Chủ phiên | Tiếp tục: mở S-14; xóa: ẩn phần trích ghi chú từ phiên đó (T-10) | Phiên và ghi chú liên quan | — | Không khôi phục sau xóa | REQ-37; F-06 ĐK 10, 19; F-13 ĐK 4; F13-4a; TR-03 |
| U2-13 | S-17 "Xem trước" → "Đăng" / "Lưu nháp" | N | Phạm vi mặc định Thành viên CAT; Internet phải chọn riêng, hiện **cảnh báo bốn ý**; trường sinh ẩn; tiêu đề 5 đến 120, câu hỏi ≥ 10; khóa khi đang gửi | Xem trước = **đúng dữ liệu máy chủ trả cho khách** | Phạm vi hợp lệ; dấu hiệu đáng lo (lúc Đăng, **không** lúc lưu nháp) | Đăng đúng trường đã xem trước; lỗi: giữ chữ, không đăng một phần; bấm hai lần: một bài | Bài, người xem theo phạm vi | Thư theo REQ-27 | Sửa/thu hẹp/xóa (U2-15, U2-20); nháp chỉ chủ thấy | REQ-04, 20, 45; F-04 ĐK 1, 2, 3, 4, 9, 10, 14, 21; F04-1a, 3a, 4a, 4b, 14a, 21a; VIS-05, TR-07 |
| U2-14 | S-29 "Xác nhận mở rộng ra Internet" | N | Hiện khi mở rộng Thành viên → Internet, hoặc xác nhận lại sau sửa nội dung/phần lá số của mục đang công khai (mục về Thành viên đến khi xác nhận); tác giả phản hồi xác nhận **riêng** cho phản hồi của mình; chủ bài không thay được | Bắt buộc xem trước + cảnh báo bốn ý | Phạm vi hiện hành lúc bấm; thu hẹp đồng thời thì kết quả luôn hẹp hơn | Mục lên Internet; phản hồi Thành viên có sẵn **không** tự ra Internet | Bài/phản hồi; khách | — | Thu hẹp (U2-15) | REQ-04, 05, 45; F-04 ĐK 7, 8, 17, 18; F04-7a, 17a, 18a; VIS-03, 03b, 03c, 05b |
| U2-15 | S-18 "Thu hẹp phạm vi" (chủ bài) | N | Chỉ chủ; ẩn với người khác | Mức 1/2: nêu tác động lên phản hồi | Quyền chủ bài | **Có hiệu lực ngay**: đường dẫn cũ → S-28; danh sách, số đếm, tìm kiếm cập nhật; phản hồi `internet` thành `members`, ghi lịch sử | Bài, mọi phản hồi, ghi chú có trích (mất phần trích), khách | — | Mở rộng lại cần xác nhận mới (U2-14) | REQ-04, 05, 23; F-04 ĐK 6; F04-6a..6c; VIS-03b |
| U2-16 | S-24 "Bật / Thu hồi quyền AI" (theo nhóm: hồ sơ, ghi chú, Tâm sự…) | N | Mặc định tắt; mỗi nhóm bật riêng | Hộp quyền ba dòng: gửi gì · cho ai · thu hồi thế nào | — | Bật/thu hồi có hiệu lực ngay cho lần gửi kế; gói sau thu hồi không còn nhóm đó | Dữ liệu nhóm đó | — | Thu hồi bất kỳ lúc nào | REQ-09, 45; F-02 mục Quyền theo mục đích; F-06 ĐK 14; F02-31*; T-20 |
| U2-17 | S-24 "Bật / Thu hồi đối chiếu khác lĩnh vực" | N | Mặc định tắt | Như U2-16 | — | Chưa cho phép: không đối chiếu ở S-06; thu hồi: ngừng ngay | Tổng quan (S-06) | — | Thu hồi | REQ-31, 45; F-09 ĐK 4; F09-4a |
| U2-18 | S-24 "Thu hồi quyền chia sẻ cho buổi" | N | Hiện cho từng buổi | Mức 1 | — | Chuyên gia **ngừng truy cập ngay**; không chép phần đã thu hồi vào tổng kết; thiếu căn cứ: báo người dùng, chọn cấp lại hoặc "Kết thúc không bàn giao" | Chuyên gia của buổi; bàn giao | Báo người dùng (trong ứng dụng) | Cấp lại quyền | REQ-26, 45; F-11 ĐK 4, 7; F11-7a..7c; DSP-10 |
| U2-19 | S-24 / S-10 "Xóa một lá số" | N | Hiện; **trong `index.html` nút chưa có hành vi (GAP mẫu M7)** | **Mức 1**: tác động ("3 ghi chú trích mục này sẽ mất phần trích") | Chủ sở hữu | Ngừng hiển thị và dùng **ngay** ở mọi nơi; chỉ xóa bản đó (bản cùng đầu vào còn); bài đã đăng vẫn còn nhưng mất phần lá số; quyền chuyên gia đang đọc bị thu hồi | Lá số, bài kèm, ghi chú, chuyên gia đang đọc | Trạng thái "Đang xử lý, tối đa 30 ngày" | Không khôi phục (nói rõ) | REQ-18, 41; F-13 ĐK 1, 6, 7; F13-1a..1e, 6a, 7a, 7b; LS-10 |
| U2-20 | S-24 / S-12 / S-15 / S-07 "Xóa" ghi chú, phiên AI, Tâm sự, bài | N | Như trên; xóa bài công khai có phản hồi theo REQ-18 | Mức 1 | Chủ sở hữu | Xóa bài A có B: A ẩn với công chúng; B xem phần tự viết; C mất phần trích giữ lời tự viết; A mở lại từ email cũ/AI không khôi phục | Nội dung, phản hồi, ghi chú trích | Thư "nội dung bị xóa" chỉ cho trường hợp bị **ẩn/xóa do kiểm duyệt** (F-12), không do tự xóa | Không khôi phục | REQ-18, 23; F-13 ĐK 2, 3, 4; F13-2a..2c, 3a..3d; T-09 |
| U2-21 | S-24 "Xóa tài khoản" | N | Cần mật khẩu và gõ "XÓA"; sai thì không xóa | **Mức 3**: tác động | Mật khẩu, chữ xác nhận | Kết thúc mọi phiên; đăng nhập lại như sai mật khẩu; hủy lịch chưa diễn ra (bàn giao "Không áp dụng") và báo chuyên gia; tên "Người dùng đã xóa" | Toàn bộ dữ liệu người dùng; chuyên gia có lịch với người này | Thư cho chuyên gia bị ảnh hưởng | Không khôi phục; đang xử lý tối đa 30 ngày; vụ việc đang mở (DSP-13): **GAP** (chưa có ngoại lệ được duyệt) | REQ-18; CON-04; F-13 ĐK 5, 7, 8; F13-8a, 8b; DSP-13 |
| U2-22 | S-07 "Gửi đoạn này cho AI" | N | Khóa nếu chưa có quyền nhóm Tâm sự; lưu/viết nhật ký **không** gửi gì | Xem trước đúng đoạn đã chọn | Quyền nhóm Tâm sự | Gửi đúng đoạn; không quyền: không gửi và báo | Đoạn đã chọn | — | — | REQ-32; F-09 ĐK 2, 3; F09-3a..3c |
| U2-23 | S-06 "Đối chiếu hai kết quả" | N | Khóa khi chưa cho phép đối chiếu (lời mời bật); không có câu kết luận tự động | — | Quyền đối chiếu | Đặt cạnh nhau có nhãn lĩnh vực và nguồn | — | — | Thu hồi quyền ngừng ngay | REQ-31; F-09 ĐK 4, 5 |
| U2-24 | S-14 *Hỏi lại khi mơ hồ* ("thế còn chuyện lần trước?") | N | **GAP:** không có nút/hành vi trong F-05/F-06/F-09 | — | — | Review 10 mục 6 yêu cầu hỏi lại khi mơ hồ, chỉ dùng phần còn quyền, không trộn phiên; chưa có đặc tả | — | — | **GAP** | Review 10 mục 6 (hàng F-05, 06, 09); CH-03 chờ PO |

## 3. UX03: Hồ sơ chuyên gia, gói, đặt, chia sẻ (cùng hành động phía chuyên gia và quản trị)
| ID | Màn + nút | Vai | Hiện / ẩn / khóa | Xem trước | Kiểm lại khi bấm | Kết quả | Đối tượng bị tác động | Thông báo | Hoàn tác / hỗ trợ | Căn cứ |
|---|---|---|---|---|---|---|---|---|---|---|
| U3-01 | S-19 "Lọc" (bộ môn, tên, giá) | K, N | Chỉ chuyên gia Hoạt động; số kết quả không lộ chuyên gia chưa công khai | — | — | Danh sách đúng | — | — | — | REQ-11; F-10 ĐK 4; F10-4a..4d; VIS-06 |
| U3-02 | S-20 "Đặt lịch" | K (S-27), N | Hiện khi hồ sơ bật; chuyên gia tạm ngưng: S-28/404; gói gỡ: không còn gói | Hiển thị đúng trường đã công bố (không email/điện thoại/lịch) | Trạng thái chuyên gia và gói **lúc bấm** | Khách: S-27, sau đăng nhập về trang chuyên gia **không tự đặt**; N: mở S-21 | — | — | — | REQ-11, 42; F-10 ĐK 3, 5; F-11 ĐK 12; F11-12a..12c; VIS-06 |
| U3-03 | S-21 "Đính kèm ghi chú" | N | Chỉ ghi chú có quyền trích và là **bản hiện hành** | Xem trước đúng nội dung đính | Quyền trích lúc gửi; ghi chú sửa sau không đổi bản đã đính | Đính vào yêu cầu | Ghi chú đính; chuyên gia chỉ thấy phần đính | — | Bỏ đính trước khi gửi | REQ-07, 51; F-11 ĐK 4a; F11-N4 |
| U3-04 | S-21 "Chia sẻ dữ liệu cho buổi này" (từng nhóm) | N | Mặc định không chọn; hai thao tác **riêng** với U3-03 | Xem trước đúng phần chuyên gia sẽ thấy | Quyền nhóm dữ liệu | Chia sẻ theo buổi; đóng sau bàn giao | Chuyên gia của buổi | — | Thu hồi (U2-18) | REQ-26, 45; F-11 ĐK 4b |
| U3-05 | S-21 "Gửi yêu cầu đặt lịch" | N | Khung đã qua không đặt được; khung giờ theo giờ Việt Nam; đây là kênh kiểm dấu hiệu đáng lo ở lần gửi (lưu nháp không kiểm) | **GAP:** bản tóm tắt điều kiện gói (đầu ra, hạn, hủy, hỏi tiếp, thanh toán ngoài nền tảng) **chưa có trong đặc tả**; chỉ có dòng "Không có thông tin hoàn tiền: thanh toán ngoài nền tảng" trong mẫu | Trạng thái chuyên gia, khung giờ trống, **gói chưa đổi** (hành vi "gói đổi giữa lúc xem và xác nhận" là **GAP** M3), không giao nhau (cùng chuyên gia, cùng người dùng) | Tạo lịch "Chờ xác nhận"; lưu **bản chụp** giá, thời lượng, hình thức, hạn lúc đặt | Lịch; chuyên gia | Thư "Yêu cầu đặt lịch" cho chuyên gia (không nội dung riêng) | Hủy (U3-06) | REQ-13, 20, 26, 50; F-11 ĐK 1, 2, 12; F11-1a, 1b, 2a..2d; T-01..T-05 |
| U3-06 | S-22 "Hủy lịch" | N, C | Lý do bắt buộc ("Đã hủy"); **hạn hủy chưa định nghĩa (GAP, chờ PO)** | Mức 1 | Trạng thái lịch lúc bấm; hủy đồng thời hai bên: một kết quả lịch nhất quán (DSP-23) | "Đã hủy"; bàn giao "Không áp dụng"; không thư trễ; hủy rồi đặt lại là hai bản ghi | Lịch; bên kia | Một thư cho bên còn lại | Đặt lại | REQ-13, 50; F-11 ĐK 9, mục 10, 17; F11-9a..9c; T-05 |
| U3-07 | S-22 "Phản đối" (sau "Đã diễn ra") | N | Hiện trong **7 ngày liên tục** kể từ khi "Đã diễn ra"; ngày thứ 8 không bấm được (nêu lý do) | Mức 1; không nêu lá số/tổng kết riêng trong thông báo | Thời điểm so với hạn 7 ngày; phản đối trùng | Lịch sang "Cần kiểm tra"; lịch sử gốc giữ; hạn phản đối và hạn bàn giao giữ nguyên | Lịch; chuyên gia; quản trị | Bên còn lại **và** quản trị thấy "Cần kiểm tra" trong ứng dụng cùng lúc; thư theo CH-04 (chờ PO) | Quản trị xử lý (U3-18). **GAP:** nút phản đối buổi **không phải** đường phản ánh chưa nhận bài (DSP-16) | REQ-13, 14; F-11 ĐK 5, 19; F11-5a..5c; TR-05; DSP-02, 16 |
| U3-08 | S-22 *Xem điều kiện đã chốt* | N, C | **GAP (M3):** chưa có màn/nút | — | — | Đặc tả chỉ lưu bản chụp, chưa nêu nơi xem lại | — | — | **GAP** | Review 10 mục 4.1; F-11 ĐK 1 |
| U3-09 | S-23 "Lưu thành ghi chú" / "Hỏi tiếp" / "Xóa" | N | Hiện sau bàn giao | Đoạn lưu | Nguồn, quyền | Lưu thành ghi chú; hỏi tiếp (S-13); xóa phần của mình | Ghi chú | — | Như U2-06 | REQ-14, 23; F-11 mục 16 (T-23) |
| U3-10 | S-23 *Hỏi tiếp chuyên gia* (câu hỏi bổ sung trong 3 ngày) | N | **GAP:** gói **không có** trường "quyền hỏi tiếp" và đặc tả F-11 không có hành vi này; REQ-43/36 ngoài pilot | — | — | Review 10 DSP-06 cần đường báo thiếu nghĩa vụ; chưa có | — | — | **GAP** | DSP-06 |
| U3-11 | S-30 "Lưu hồ sơ" / "Lưu gói" | C | Hồ sơ **chưa công khai** đến khi quản trị bật; chỉ sửa hồ sơ của mình; giá > 0, thời lượng > 0, tên gói không rỗng, hồ sơ ≤ [2000] ký tự | — | Quyền chủ hồ sơ | Lưu; đổi gói không ảnh hưởng lịch đã đặt (giữ giá/thời lượng/hạn lúc đặt) | Hồ sơ/gói; không đổi lịch cũ | — | Sửa tiếp | REQ-12, 42, 50a; F-10 ĐK 2, 6, 7, 8; F10-6a, 7a..7d, 8a |
| U3-12 | S-30 "Đăng khung giờ" | C | Không giao nhau, liền kề hợp lệ; giờ Việt Nam | — | Giao nhau với khung/lịch khác | Khung rảnh hiện ở S-21 | Khách có thể đặt | — | Xóa khung chưa đặt (**GAP:** đặc tả chưa nêu) | REQ-13, 50; F-11 ĐK 2 |
| U3-13 | S-31 "Xác nhận" | C | **Khóa** nếu khoảng giao nhau (cùng chuyên gia hoặc cùng người dùng); chuyên gia bị tạm ngưng: chặn xác nhận mới | Xem đúng phần dữ liệu người dùng đã chia sẻ | Trạng thái chuyên gia và giao nhau **lúc bấm**; hai xác nhận đồng thời | "Đã xác nhận"; mở đường dẫn họp cho hai bên | Lịch; người dùng | Thư "lịch được xác nhận" cho người dùng | — | REQ-13, 50; F-11 ĐK 2, 3, 8; F11-2a..2d, 3a..3c; T-01, T-02 |
| U3-14 | S-31 "Từ chối" | C | — | Mức 1 | Trạng thái lịch | "Đã từ chối"; bàn giao "Không áp dụng" | Lịch; người dùng | Thư cho người dùng | — | REQ-13; F-11 ĐK 9 |
| U3-15 | S-31 "Lưu đường dẫn họp" | C | Chỉ sau xác nhận; **phải https**; không đưa vào thư | — | Trạng thái lịch | Chỉ hai bên thấy; hủy/ngưng thì ẩn; E1 đổi sát giờ: **GAP** (DSP-17 chưa có cách báo lại) | Hai bên | — | Đổi đường dẫn | REQ-25; F-11 ĐK 3, mục 17; TR-01; DSP-17 |
| U3-16 | S-31/S-32 "Đánh dấu Đã diễn ra" | C | Cho phép từ giờ kết thúc [Đ]; chuyên gia bị ngưng: khóa | Mức 1: nêu "Bạn A có 7 ngày để phản đối" | Trạng thái lịch | "Đã diễn ra"; mở hạn phản đối 7 ngày; hạn bàn giao tính từ giờ kết thúc + thời hạn gói đã chốt | Lịch; người dùng | Người dùng được báo | Người dùng phản đối (U3-07) | REQ-13, 14; F-11 ĐK 5, 6, mục 17; T-06 (hạn giao 15h ngày 11, hạn phản đối 17h ngày 17) |
| U3-17 | S-32 "Gửi tổng kết" (bàn giao) | C | **Khóa** khi bị tạm ngưng hoặc mất quyền chia sẻ (nêu lý do); không nộp từ bản ngoài | Xem trước phần sẽ giao; chỉ phần còn đủ căn cứ | Quyền chia sẻ và trạng thái chuyên gia **lúc bấm**; phần đã thu hồi bị loại | "Đã bàn giao"; ghi thời điểm giao lần đầu và phiên bản lá số; quyền đọc của chuyên gia **đóng**; giao trễ vẫn là trễ | Người dùng; hạn | Thư "kết quả được bàn giao" cho người dùng | **GAP:** kiểm "đủ cam kết" (bản trống, tệp không mở được, thiếu chủ đề, sai khách: DSP-05) **chưa có hành vi**; yêu cầu bổ sung sau bàn giao: GAP | REQ-14, 26, 41; F-11 ĐK 6, 7, 8; mục 16; F11-6a..6c, 7a..7c, 8a..8d; T-08a, T-08b, T-23 |
| U3-18 | S-32 "Kết thúc không bàn giao" | C hoặc N (**GAP vai**) | Lý do bắt buộc; khác "Không áp dụng" | Mức 1 | Điều kiện thiếu căn cứ/quyền thu hồi | "Kết thúc không bàn giao"; không ghi "Đã bàn giao" khi thiếu | Bàn giao | — | Cấp lại quyền tối thiểu theo yêu cầu mới (giữ hạn gốc, lịch sử trễ) | F-11 ĐK 7, mục 15; ghi: đặc tả nêu "người dùng chọn cấp lại hoặc Kết thúc không bàn giao", chưa nói rõ ai bấm |
| U3-19 | M2 *Danh sách việc theo hạn gần nhất, đầu ra còn thiếu* | C | **GAP (M2):** chưa có màn/nút | — | — | — | — | — | **GAP** | Review 10 mục 7; kiểm kê M2 |
| U3-20 | S-40 "Mời chuyên gia" | Q | Hiện ở /admin | Email nhận lời mời | — | Lời mời một lần, hạn [7 ngày]; mở lần hai/quá hạn không dùng được | Người được mời | Thư "Chuyên gia được mời" | Mời lại | REQ-12; F-10 ĐK 1; F10-1a..1c |
| U3-21 | S-40 "Bật hồ sơ" / "Yêu cầu sửa" | Q | Chỉ khi chuyên gia điền xong; **GAP:** người rà khi quản trị có xung đột lợi ích (Review 10 mục 4.1) | Xem hồ sơ chờ bật (CON-11) | Trạng thái chuyên gia | Hồ sơ/gói công khai ngay khi bật; khách thấy, không email/lịch | Chuyên gia; khách | — | Tạm ngưng (U3-22) | REQ-12; F-10 ĐK 2; F10-2a..2c |
| U3-22 | S-40 "Tạm ngưng" / "Khôi phục" | Q | Hiện ở chuyên gia Hoạt động / Tạm ngưng | Mức 2: danh sách lịch bị ảnh hưởng (chưa diễn ra, còn nợ bàn giao, đã giao) | Trạng thái lịch lúc bấm | Ngừng công khai ngay; đường dẫn cũ như mã không có; chặn xác nhận mới, **khóa đọc ngay**; lịch chưa diễn ra "Cần xử lý" (người dùng đồng ý lại hoặc quá hạn 48 giờ); **không báo nợ** người đã nhận bản giao; khôi phục **không** tự khôi phục quyền | Chuyên gia; người dùng bị ảnh hưởng; quản trị | Thư tới chuyên gia, người dùng thực sự bị ảnh hưởng, quản trị | Khôi phục; "Kết thúc không bàn giao" cho nợ | REQ-12, 50d; F-10 ĐK 5; F-11 ĐK 8; F11-8a..8d; T-08a..T-08e; DSP-09 |
| U3-23 | S-43 "Ghi nhận vắng mặt" | Q | Mốc 15 phút (phiên ≥ 30 phút) hoặc nửa thời lượng; một bên báo mà bên kia phản đối thì **chưa đủ kết luận** | Chỉ dữ liệu lịch tối thiểu | Căn cứ của hai bên | "Không diễn ra do vắng mặt" chỉ khi có căn cứ; không tự phạt | Lịch | Hai bên thấy trạng thái | Sửa quyết định: **GAP** (đặc tả chưa nêu đường sửa) | REQ-13; F-11 mục 10; F11-13a..13d; TR-05; T-06 |
| U3-24 | S-43 "Xử lý Cần kiểm tra" / "Cần xử lý" | Q | Quản trị xử lý **thủ công** chỉ qua dữ liệu lịch tối thiểu, đếm ngược 48 giờ | — | — | **GAP:** đặc tả chỉ nói "xử lý thủ công"; **chưa nêu** các lựa chọn kết luận, ghi lý do, hay người thay thế khi quản trị duy nhất bị phản ánh (DSP-19) | — | — | **GAP** | F-11 mục 3, ĐK 11; DSP-19 |

## 4. UX04: Đã gặp, nợ bài, phản ánh, xử lý (phần phản ánh là GAP toàn bộ)
Căn cứ: `phản ánh` có **0 kết quả** trong `docs/features/` và `docs/design/`. Các dòng dưới chỉ để PO thấy nút nào **sẽ** cần nếu mở đường phản ánh; **chưa phải nút của sản phẩm**.
| ID | Màn + nút | Vai | Điều kiện hiện | Kết quả mong đợi theo Review 10 | GAP / điểm PO phải quyết | Căn cứ |
|---|---|---|---|---|---|---|
| U4-01 | S-22 *Báo chưa nhận bài / Phản ánh* (M1a) | N | Lịch "Đã diễn ra" và quá hạn giao hoặc thiếu đầu ra | **Một** vụ việc, một mốc tiếp nhận, bấm hai lần do mất mạng không tạo hai vụ việc; **không** đổi trạng thái buổi sang không diễn ra | Có mở trong pilot không; loại phản ánh; xem trước dữ liệu gửi; hạn phản ánh tách khỏi hạn phản đối 7 ngày | Review 10 mục 4.2, ca mẫu 11:01; DSP-04, 06, 16, 20 |
| U4-02 | M1b *Theo dõi vụ việc* | N | Sau khi gửi | Trạng thái trung tính, không kèm nội dung riêng | Bộ trạng thái chưa có (quy chuẩn 6.2) | Review 10 mục 4.2 |
| U4-03 | M1c *Phản hồi / giải thích* | C | Vụ việc thuộc mình | Thấy đúng phần cam kết và lý do; không đọc dữ liệu ngoài phần chia sẻ; **không có quyền duyệt vụ việc của chính mình** | Quyền và hạn phản hồi | Review 10 mục 7 (vai chuyên gia); DSP-19 |
| U4-04 | M1d *Xem và kết luận vụ việc tối thiểu* | Q | Quản trị khác người liên quan | Kết luận theo thẩm quyền; thay người khi thiếu; hai admin kết luận ngược nhau: giữ mốc đầu, yêu cầu xem lại | Ai trực, hạn, người thay thế; thông báo | DSP-19, 20, 22 |
| U4-05 | So sánh cùng P1 qua ba vai (người dùng S-22, chuyên gia S-32, quản trị S-43) | N, C, Q | — | Cùng một mã lịch hiển thị nhất quán; trường hợp giao đủ và chuyên gia bị ngưng | Chưa có mẫu; chuyên gia S-31/S-32 không mẫu | Review 10 mục 7 (UX04) |

## 5. UX05: Nhập nguồn, rà, duyệt, thu hồi (kho tri thức, S-41 / S-46)
Mẫu: `prototype/km-admin.html`, `km-hanh-trinh.html` (nút "Gửi rà", "Duyệt", "Ghi nhận xác nhận chuyên môn", "Xem trước", "Đổi nhóm B→A", "Thu hồi (xem tác động)", "Xác nhận thu hồi"). **Kiểm đạt của mẫu chỉ là wireframe, không phải cổng máy chủ.**
| ID | Màn + nút | Vai | Hiện / ẩn / khóa | Xem trước | Kiểm lại khi bấm | Kết quả | Đối tượng bị tác động | Thông báo | Hoàn tác / hỗ trợ | Căn cứ |
|---|---|---|---|---|---|---|---|---|---|---|
| K-01 | Tab Nguồn "Thêm / Sửa nháp nguồn" | Q | Chỉ quản trị; người khác bị từ chối giống mã không có; không có nút tải/chia sẻ khi thiếu quyền; trường *nơi lưu bản gốc*, *xử lý nghiên cứu ngoài CAT*, hết hạn/"không rõ" hiện | — | Quyền quản trị | Lưu nháp; đánh dấu "cần xác minh nguồn/quyền" cho phép nhập backlog nhưng **chặn duyệt và khai thác** nếu thiếu | Nguồn | — | Sửa tiếp | REQ-16; F-07 ĐK 1, 23, 28, 33; F07-1a..1c |
| K-02 | Tab Nguồn "Xác minh" / cập nhật quyền theo mục đích (đọc, AI, đối chứng nội bộ, đóng góp) | Q | "Không rõ", "có điều kiện chưa đáp ứng", "không được phép" thì **không bật** khai thác mục đích đó; "Đọc" chỉ là quyền hiển thị nội dung CAT | **Xem trước tác động** theo phiên bản + luận điểm + mục đích | Điều kiện hiện hành | Quyền đổi; bài bị ảnh hưởng **ngừng ngay cho đúng mục đích mất quyền** | Mọi bài/phiên bản phụ thuộc nguồn | Nhật ký | Cấp lại quyền | REQ-16; CON-09; F-07 ĐK 14, 23, 24, 29; B2-07-* |
| K-03 | Tab Nguồn "Ngừng dùng" | Q | — | Danh sách tác động | Phụ thuộc hiện hành | Bài phụ thuộc ngừng đúng mục đích; ngừng dùng bản đang công bố mà không có bản thay: kết quả xác định | Bài, AI | Nhật ký | — | F-07 ĐK 12, 24 |
| K-04 | Chi tiết nguồn "Thu hồi (xem tác động)" → "Xác nhận thu hồi" | Q | Nêu lý do; **mức 2** | **Danh sách bài/đơn vị bị tác động** | Điều kiện **lúc bấm** | Có hiệu lực **ngay ở yêu cầu kế tiếp** (không ân hạn cho truy cập mới); AI không dùng; lịch sử AI nêu "nguồn không còn" | Bài, phiên AI, ghi chú trích | Nhật ký ai, khi nào, lý do (không sửa được) | **Không tự phục hồi**; nhà thu hồi nhầm: **GAP đường sửa** | REQ-16; F-07 ĐK 5, 6, 17; F07-17; B2-07-03; km-hanh-trinh J3 |
| K-05 | Tab Nội dung "Lưu nháp" | Q | Trạng thái tác vụ (đang lưu, lỗi) khác trạng thái dữ liệu; người khác đang sửa: báo xung đột, không ghi đè | — | Xung đột phiên bản | Nháp; v1 vẫn là bản hiệu lực | Nội dung | — | Sửa tiếp | F-07 ĐK 4, 12; KM mục 3 |
| K-06 | Tab Nội dung "Gửi rà" | Q | **Chỉ bật khi đủ nguồn + quyền** (khóa kèm lý do) | — | Điều kiện lúc bấm | Chuyển "Chờ rà" | Người rà (ngoài hệ thống; không có đường mở màn quản trị) | **GAP:** đường người rà ngoài hệ thống nhận việc và trả kết quả chưa mô tả (không có vai mới) | Trả về | F-07 ĐK 2, 3, 25; KM mục "Bổ sung Review 09" |
| K-07 | "Ghi nhận xác nhận chuyên môn (người, phạm vi, version, ngày, bằng chứng)" | Q ghi nhận (người rà không đăng nhập) | Nhóm B/C cần; **một quản trị tự nhập không thành xác nhận chuyên môn**; "duyệt biên tập" **không** gắn nhãn xác nhận chuyên môn | — | Điều kiện đủ | Ghi nhận; mở khóa cổng Duyệt nếu đủ | Nội dung | Nhật ký "tự duyệt biên tập" nếu tự duyệt | — | F-07 ĐK 3, 22, 25; B2-07-08; km-hanh-trinh J2 |
| K-08 | "Xem trước" (người đọc / AI) | Q | — | Xem đúng cái người đọc và AI sẽ thấy; **không cấp quyền** | — | Không thay đổi dữ liệu | — | — | — | F-07 ĐK 26; F07-26a, 26b |
| K-09 | "Duyệt" | Q | **Khóa + nêu mục thiếu** khi cổng chưa đạt; hai lớp riêng: "Người đọc thấy" và "AI dùng"; "Có → Không" hoặc đổi nhóm cần người rà phân loại | Xem trước (K-08) | **Kiểm lại toàn bộ điều kiện lúc bấm** (nguồn thu hồi sau khi xem trước thì chặn) | Bản mới hiệu lực: mọi lần dùng mới dùng bản mới; bản cũ "đã thay" | Người đọc, AI | Nhật ký | Hủy duyệt / thu hồi | REQ-16; CON-09; F-07 ĐK 2, 4, 10, 16, 26, 27, 34; B2-07-02; km-admin "Duyệt bị chặn" |
| K-10 | "Đổi nhóm" (B/C → A, bỏ yêu cầu xác nhận) | Q | **Chỉ có hiệu lực khi người khác có thẩm quyền xác nhận phần phân loại**; một quản trị không tự đổi để lách | — | Thẩm quyền | Chặn nếu thiếu; km-admin có nút "Đổi nhóm B→A" chỉ để chứng minh bị chặn | Nhóm, cổng | — | — | F-07 ĐK 25 |
| K-11 | "Hủy duyệt" | Q | — | Danh sách tác động | Điều kiện hiện hành | Nội dung ngừng ở người đọc/AI đúng phạm vi; ghi nhật ký | Bài | Nhật ký | Duyệt lại sau khi sửa | F-07 ĐK 6, 12, 34 |
| K-12 | Tab Khoảng trống "Thêm / Sửa / Xóa mục" (S-46) | Q | Biểu mẫu **không có** cột nội dung hội thoại; email, số điện thoại, URL bị từ chối; loại/bộ môn thuộc danh sách đóng [Đ] | — | Dữ liệu cá nhân | Lưu; sửa/xóa mục lỡ ghi dữ liệu cá nhân | Danh sách khoảng trống | — | Xóa; **mẫu chưa có nút sửa/xóa (ghi chưa thấy)** | REQ-47; F-07 ĐK 7, 11, 33; B2-07-04 |
| K-13 | Tab Nội dung "So sánh phiên bản" / tab Nhật ký phiên bản (KM-S09) | Q | KM nêu "so sánh version" và "bản đang công bố, nháp, thay/thu hồi"; trên màn nhỏ là hạn chế | — | — | **GAP:** F-07 có ĐK nhật ký/phiên bản (ĐK 6, 32) nhưng **không có hành vi "so sánh" riêng**; không thấy trong mẫu | — | — | **GAP nhỏ** | KM-S04, KM-S09; F-07 ĐK 6, 32 |
| K-14 | M4 *Hộp "Việc cần xử lý"* (liên kết sang danh sách đã có) | Q | **GAP (M4):** chưa có mã/hành vi | — | — | Chỉ điều hướng tới danh sách đã có; số đếm theo quyền | — | — | **GAP** | KM mục 1, mục "Bổ sung Review 09" |

## 6. UX06: Khóa tài khoản, hỗ trợ, yêu cầu xóa
| ID | Màn + nút | Vai | Hiện / ẩn / khóa | Xem trước | Kiểm lại khi bấm | Kết quả | Đối tượng bị tác động | Thông báo | Hoàn tác / hỗ trợ | Căn cứ |
|---|---|---|---|---|---|---|---|---|---|---|
| A-01 | S-42 "Ẩn" / "Xóa" nội dung bị báo | Q | Chỉ thấy nội dung công khai hoặc **đúng phạm vi người báo cáo đã thấy**; không thấy Tâm sự, ghi chú riêng, bài Chỉ mình tôi, lịch sử AI | Nội dung bị báo + lý do | Phạm vi lúc bấm | Biến khỏi danh sách, đoạn xem trước, chỉ mục khách, số đếm; đường dẫn cũ như mã không có; ghi chú trích mất phần trích | Tác giả; người lưu ghi chú; khách | **Tác giả nhận lý do**; không lộ người báo | **GAP:** khiếu nại quyết định/đường sửa quyết định nhầm (Review 10 mục 6 hàng F-12, 13) chưa có | REQ-17, 23; CON-11; F-12 ĐK 2, 3, 4; F12-2a..2d, 3a..3d, 4a, 4b; VIS-04 |
| A-02 | S-42 "Khóa tài khoản" | Q | Lý do bắt buộc; mức 2 | Phạm vi quyết định (nội dung theo quyết định riêng) | — | Không đăng nhập (**thông báo như sai mật khẩu**); phiên hiện có kết thúc | Người bị khóa | **Thư khóa chưa có trong REQ-27 (chờ PO)** | **GAP:** không còn đường hỗ trợ cho người bị khóa (M6); hết hạn khóa là đề xuất Review 09 chưa duyệt; DSP-18 (xem kết quả, hỗ trợ khi còn hạn) | F-12 ĐK 5, mục "Bổ sung Review 09"; F12-5a, 5b; DSP-18 |
| A-03 | S-42 "Đổi tên hiển thị / khóa" (giả mạo vai trò) | Q | Nhãn vai trò **không** do tên tự khai | — | — | Đổi tên hoặc khóa; nhãn "Chuyên gia" do hệ thống gán từ trạng thái | Người dùng bị xử lý | Lý do | — | F-12 ĐK 6; F12-6a, 6b; F-10 nhãn vai trò |
| A-04 | M5 *Tài khoản và quyền: mở khóa, theo dõi yêu cầu xóa* | Q | **GAP (M5)** | — | — | Chưa có màn/nút; F-13 chỉ có trạng thái xóa hiển thị cho người dùng | — | — | **GAP** | KM mục 1; Review 10 mục 6 (F-02, 12, 13) |
| A-05 | M6 *Liên hệ hỗ trợ tài khoản* | K | **GAP (M6)** | — | — | Chưa có; S-25 là hỗ trợ khẩn cấp tâm lý | — | — | **GAP** | Review 10 mục 6; UX06 |
| A-06 | Mở liên kết cũ trong thư (S-26) | Tất cả | Đăng nhập, **kiểm lại quyền và trạng thái**; không thực hiện hành động hết hiệu lực; bài đã xóa: S-28 | — | Quyền lúc mở | Về đích hợp lệ hoặc S-28 | — | — | — | REQ-27; F-11 mục 14; F-13 ví dụ; F02-31* |

## 7. UX07: AI hết lượt hoặc hết ngân sách
| ID | Màn + nút | Vai | Hiện / ẩn / khóa | Xem trước | Kiểm lại khi bấm | Kết quả | Đối tượng bị tác động | Thông báo | Hoàn tác / hỗ trợ | Căn cứ |
|---|---|---|---|---|---|---|---|---|---|---|
| I-01 | S-14 "Gửi" khi hết lượt/ngân sách/lỗi AI | N | Nút khóa kèm **một trong ba thông báo khác nhau**; **không sinh câu trả lời giả** | — | Lượt, ngân sách (trần 35 + 15 USD chưa duyệt chi), dịch vụ | Chặn; **không trừ lượt**; không dùng dự phòng; tri thức đã duyệt và hỗ trợ vẫn dùng được | Người dùng | "Bạn đã dùng hết 10 lượt hôm nay…" / "AI đang tạm dừng…" (chữ đề xuất 2026-12-22) / "AI đang gặp sự cố. Lượt không bị trừ" | Đọc bài, xem lịch sử, S-25; **GAP:** "cách tiếp tục ngoài AI" (ví dụ gợi ý chuyên gia, hỏi lại ngày mai) chưa có đặc tả riêng cho hết lượt (F-06 ĐK 5 chỉ gợi ý chuyên gia khi từ chối y tế/pháp lý/đầu tư) | REQ-29; CON-05, 14, 15; F-06 ĐK 3, 16, 20; F06-3a..3c; T-16..T-18; `ket-qua-thao-tac.txt` J6 |
| I-02 | S-44 "Đổi hạn mức mặc định" | Q | Hiệu lực từ ngày kế (giờ Việt Nam) [Đ] | — | — | Đổi hạn mức | Người dùng ngày sau | — | Đổi lại | REQ-29; F-14 ĐK 1; F14-1a, 8a |
| I-03 | S-44 "Cấp thêm lượt" (cho một người) | Q | Ghi người cấp và lý do; **không vượt trần ngân sách** (chạm trần: cấp được nhưng vẫn không gọi AI) | — | Trần ngân sách lúc bấm | Hiệu lực ngay trong ngày | Một người dùng | Cảnh báo 50/75/90% cho quản trị (mỗi mức một lần mỗi tháng) | — | REQ-29; CON-05; F-14 ĐK 1, 3, 4; F14-1b, 1c, 3a..3c, 4a, 4b; T-18 |
| I-04 | S-44 *Xem lượt và chi phí* | Q | Hai số **riêng** (lượt đã dùng, chi phí thực tế) | — | — | Số liệu không chứa nội dung riêng | — | — | — | F-14 ĐK 2; F14-2a |
| I-05 | S-45 "Xuất số liệu" (tệp) | Q | Mẫu số 0: "Chưa có dữ liệu"; nhóm "chưa đủ thời gian"; độ phủ đánh giá < 20% có cảnh báo; loại tài khoản nội bộ | — | — | Tệp xuất được kể cả khi công cụ nâng cao tắt | Số liệu tổng hợp | — | — | REQ-30; F-14 ĐK 5, 7; F14-5a..5d, 7a; T-21 |
| I-06 | S-25 "Xem thông tin hỗ trợ khẩn cấp" | Tất cả | Luôn truy cập được, không cần AI, không cần quyền AI | — | — | Hiện thông tin | — | — | — | REQ-20; CON-15; F-06 ĐK 4, 17 |

## 8. Hành động chéo (thư, quyền tại chỗ) dùng ở nhiều luồng
| ID | Màn + nút | Vai | Hiện / ẩn / khóa | Xem trước | Kiểm lại khi bấm | Kết quả | Đối tượng | Thông báo | Hoàn tác / hỗ trợ | Căn cứ |
|---|---|---|---|---|---|---|---|---|---|---|
| X-01 | F02-U6 "Cho phép" / "Không, hỏi không dùng dữ liệu cá nhân" (hộp quyền tại chỗ) | N | Hiện khi nhóm chưa cho phép | Hộp quyền ba dòng | — | Cho phép: tiếp tục; từ chối: tiếp tục không dùng dữ liệu cá nhân | Nhóm dữ liệu | — | Thu hồi ở S-24 | REQ-09, 45; F-02 mục Màn hình |
| X-02 | S-26 Thư thông báo (không có nút trong thư ngoài liên kết) | Tất cả | Mỗi sự kiện một thư mỗi người nhận; chỉ chức năng đang bật; **không** nội dung riêng, đường dẫn họp, lý do chi tiết | — | Quyền khi mở liên kết | Xem bảng thư F-11 mục 14 | — | — | — | REQ-27; F-11 ĐK 10; F11-10a..10c |
| X-03 | *Thông báo trong ứng dụng* (M8) | N, C, Q | **GAP**: chưa có màn danh sách thông báo | — | — | — | — | — | **GAP** | ux.md mục 3; F-11 ĐK 19 |

## 9. Thống kê, GAP lớn và điểm PO cần biết
- **Số dòng:** 97 dòng (UX01 15, UX02 24, UX03 24, UX04 5, UX05 14, UX06 6, UX07 6, chéo 3). **80 dòng là nút có hành vi trong đặc tả** (trong đó nhiều dòng còn ô GAP một phần, tìm bằng chữ "GAP" trong ô). **17 dòng là GAP hoàn toàn, không phải nút:** U1-15, U2-04, U2-24, U3-08, U3-10, U3-19, U3-24, U4-01..U4-05, K-13, K-14, A-04, A-05, X-03.
- **GAP lớn nhất (cần PO trước khi dựng bản mẫu hoặc viết giải pháp):**
  1. **Phản ánh/vụ việc** (U4-01..U4-05): không có hành vi nào; chỉ có phản đối buổi 7 ngày. Liên quan DSP-04, 06, 16, 20, 22.
  2. **Điều kiện gói đã chốt: xem trước khi xác nhận và xem lại sau** (U3-05, U3-08), gồm "gói đổi giữa lúc xem và xác nhận", việc bao gồm/loại trừ, hủy, hỏi tiếp (U3-10).
  3. **Chuyên gia: hạn, đầu ra còn thiếu và kiểm "đủ cam kết"** (U3-17, U3-19; DSP-05).
  4. **Quản trị: Việc cần xử lý** (K-14) và **xử lý Cần kiểm tra** (U3-24), thay người khi quản trị duy nhất bị phản ánh (DSP-19).
  5. **Hỗ trợ và tài khoản:** A-02, A-04, A-05 (người bị khóa, mất thư, yêu cầu xóa khi vụ việc còn mở: DSP-13, 18).
  6. **Hỏi lại khi mơ hồ** (U2-24) và **hạn hủy** (U3-06).
  7. **Kết luận sai/đường sửa quyết định** ở S-42 và thu hồi kho (A-01, K-04).
- **Nút trong nguyên mẫu hiện có nhưng chưa có hành vi:** "Xóa một lá số", "Xóa tài khoản" trong `prototype/index.html` (kiểm kê M7). Cần bổ sung hành vi mẫu trước khi dùng làm bằng chứng UX06.
- **Mức độ bằng chứng:** cột "Căn cứ" chỉ nêu đặc tả và mã ca; **mọi ca F-02..F-14 là NOT RUN trên phần mềm thật**; kết quả trong `prototype/screens/*.txt` chỉ là giả lập. Tôi chưa quan sát từng nút trên bản mẫu bằng mắt người (xem giới hạn ở kiểm kê).
- **Không tạo nút ngoài đặc tả:** các dòng GAP không được đưa vào bản mẫu hay giải pháp kỹ thuật cho đến khi PO chọn phương án và /spec-change cấp mã.

## 10. Liên kết Review 12 (chỉ liên kết tài liệu)
**Phạm vi:** mục này **chỉ nối** các dòng đã có với màn, vai, quy tắc (ĐK), ca kiểm và đợt trình D1..D6 (prompt hợp nhất sau Review 11 mục 9.2, 9.4); **không sửa, không xóa** dòng nào ở mục 1–8, không tạo hành vi ngoài đặc tả, không viết mã. Cột "Màn", "Quy tắc", "Ca kiểm" được **trích từ chính các dòng gốc** (cột "Màn + nút" và "Căn cứ") rồi rút gọn; khi khác nhau, dòng gốc là chuẩn. Cột "Đợt" suy từ tính năng được dẫn (F-01/02 → D1; F-03/04/05/09 → D2; F-07 → D3; F-08 → D4; F-06/14 → D5; F-10/11 → D6; F-12/13 đi cùng nơi phát sinh quyền). Cột "Liên kết Review 12" dẫn tới ĐK "Bổ sung Review 12" của F-02, F-04, F-05, F-06, F-09, F-14 và ca `test-data/luong-doc-luu-ai-ca-kiem.md` (LDA-*). Mọi ca NOT RUN. Các dòng UX03/UX04 có đánh dấu **bị tác động chỉ đạo mục 0** (đặt lịch trước, mua sau): dòng gốc mô tả luồng REQ-13 hiện hành, **được giữ** cho tới khi F-10/F-11 bản mới (tác tử khác) xong; khi đó cần liên kết lại, không dùng dòng cũ làm căn cứ cho luồng mua.

### 10.1. Bảng liên kết 97 dòng cũ
| ID | Màn | Vai | Quy tắc (ĐK) | Ca kiểm | Đợt | Liên kết Review 12 |
|---|---|---|---|---|---|---|
| U1-01 | S-05 | K, N | F-01 ĐK 2, 3, 4, 5, 16, 17; F-02 | VIS-02 | D1 | — |
| U1-02 | S-05 | K, N | F-01 ĐK 7; F-02; F-06 ĐK 8 | F06-8a | D1, D5 | — |
| U1-03 | S-27 | K | F-02 | F02-1e, VIS-02 | D1 | F-02 ĐK 50 (báo phần không khôi phục); LDA-04, LDA-04b |
| U1-04 | S-02, S-27 | K | F-02 | F02-1a | D1 | — |
| U1-05 | S-02 | K | F-02 | F02-1b, 1c, 2a, 2b, 3a, 4a, 4b | D1 | GAP như dòng gốc (chưa đổi) |
| U1-06 | F02-U2 | K | F-02 | F02-5a..5f, 6a, 6b | D1 | — |
| U1-07 | F02-U1 | K | F-02 | F02-4c, 7a, 7b, 7d | D1 | — |
| U1-08 | S-03 | K, N, C, Q | F-02 | F02-8a, 8b, 9a..9d | D1 | GAP như dòng gốc (chưa đổi) |
| U1-09 | F02-U5, S-03 | K | F-02 | F02-11a..11e | D1 | — |
| U1-10 | S-18 | N (K: S-27) | F-04 ĐK 4, 5, 9, 21, 22 | F04-5a, 21a | D2 | LDA-02 (trùng F-04 ĐK 22) |
| U1-11 | S-18 | N | F-03 ĐK 20 | TR-06 | D2 | Bài Khám phá: F-14 ĐK 24 [B] chờ CH-06; LDA-01 |
| U1-12 | S-18 | N (K: S-27 [Đ]) | F-12 ĐK 1 | F12-1a, 1b | F-12/13 theo nơi phát sinh | F-06 ĐK 35 (báo nội dung chứa chỉ dẫn); LDA-06 |
| U1-13 | S-18 | N (K: S-27) | F-05 ĐK 1, 2, 8, 11, 12, 13, 14 | F05-8a, 11a, 12a | D2 | F-05 Bổ sung R12 (không lưu từ Khám phá); LDA-03 |
| U1-14 | — | N, C, Q | F-02; F-03 ĐK 15 | F02-10a, 10b | D1, D2 | F-02 ĐK 50 |
| U1-15 | S-28 | K, N | F-03 ĐK 5; F-05 ĐK 20 | chưa có TC | D2 | GAP như dòng gốc (chưa đổi) |
| U2-01 | S-09 | N | F-08 ĐK 2, 6, 7, 9 | F08-2a, 2b, 6a, 9a..9c | D4 | — |
| U2-02 | S-09b | N | F-08 ĐK 3 | F08-3a..3c | D4 | — |
| U2-03 | S-10 | N | F-08 ĐK 4 | F08-4a, 4b | D4 | — |
| U2-04 | S-10b | N | — | chưa có TC | — | GAP như dòng gốc (chưa đổi) |
| U2-05 | S-11 | N | F-09 | TR-04 | D2 | F-09 ĐK 27 ("Xem thay đổi"); LDA-15 |
| U2-06 | S-12 | N | F-05 ĐK 3, 9, 15, 16 | F05-3a, 3b, 9a | D2 | F-09 ĐK 26 (nhóm ghi chú, không dữ liệu mới) |
| U2-07 | S-12 | N | F-05 ĐK 21 | F05-21a | D2 | F-09 ĐK 26, 27; LDA-14, LDA-15 |
| U2-08 | S-13 | N | F-05 ĐK 7, 17, 18; F-06 ĐK 1, 11, 13, 14 | F05-7a..7c, 17a, 17b, 18a, 18b, T-10, T-14, T-20 | D2, D5 | F-06 ĐK 33 (Bỏ từng mục); F-04 ĐK 30; LDA-08, LDA-12 |
| U2-09 | S-14 | N | F-06 ĐK 1, 2, 3, 4, 13, 15, 17, 20, 23 | F06-1a..1c, 2a..2c, 3a..3c, 15a..15c, T-16..T-19 | D5 | F-06 ĐK 33, 34, 35, 36; LDA-05..09 |
| U2-10 | S-14 | N | F-06 ĐK 9 | F06-9a, 9b | D5 | — |
| U2-11 | S-14 | N | F-05; F-06 ĐK 19 | chưa có TC | D2, D5 | F-06 ĐK 34 (không lưu phần mất quyền) |
| U2-12 | S-15 | N | F-06 ĐK 10, 19; F-13 ĐK 4 | F13-4a, TR-03 | D5 + F-12/13 theo nơi phát sinh | F-06 ĐK 34 (tóm tắt phiên [B] CH-03) |
| U2-13 | S-17 | N | F-04 ĐK 1, 2, 3, 4, 9, 10, 14, 21 | F04-1a, 3a, 4a, 4b, 14a, 21a, VIS-05, TR-07 | D2 | F-04 ĐK 30 (đính kèm bỏ chọn khi xuất bản lại); LDA-12 |
| U2-14 | S-29 | N | F-04 ĐK 7, 8, 17, 18 | F04-7a, 17a, 18a, VIS-03 | D2 | F-04 ĐK 30 |
| U2-15 | S-18 | N | F-04 ĐK 6 | F04-6a..6c, VIS-03b | D2 | — |
| U2-16 | S-24 | N | F-02; F-06 ĐK 14 | F02-31, T-20 | D1, D5 | F-06 ĐK 33 ("Bỏ" không là thu hồi), 34 |
| U2-17 | S-24 | N | F-09 ĐK 4 | F09-4a | D2 | F-02 ĐK 49 (đã gắn [S]/[B] từng vế) |
| U2-18 | S-24 | N | F-11 ĐK 4, 7 | F11-7a..7c, DSP-10 | D6 | — |
| U2-19 | S-10, S-24 | N | F-13 ĐK 1, 6, 7 | F13-1a..1e, 6a, 7a, 7b, LS-10 | F-12/13 theo nơi phát sinh | GAP như dòng gốc (chưa đổi) |
| U2-20 | S-07, S-12, S-15, S-24 | N | F-13 ĐK 2, 3, 4 | F13-2a..2c, 3a..3d, T-09 | F-12/13 theo nơi phát sinh | — |
| U2-21 | S-24 | N | F-13 ĐK 5, 7, 8 | F13-8a, 8b, DSP-13 | F-12/13 theo nơi phát sinh | GAP như dòng gốc (chưa đổi) |
| U2-22 | S-07 | N | F-09 ĐK 2, 3 | F09-3a..3c | D2 | — |
| U2-23 | S-06 | N | F-09 ĐK 4, 5 | chưa có TC | D2 | F-02 ĐK 49 |
| U2-24 | S-14 | N | F-05 | chưa có TC | D2 | Vẫn GAP; CH-03 chờ PO |
| U3-01 | S-19 | K, N | F-10 ĐK 4 | F10-4a..4d, VIS-06 | D6 | — |
| U3-02 | S-20 | K (S-27), N | F-10 ĐK 3, 5; F-11 ĐK 12 | F11-12a..12c, VIS-06 | D6 | Nút thành "Gửi yêu cầu đặt lịch": F-11 ĐK 23; F-10 ĐK 22, 24; đích sau đăng nhập F-02 ĐK 51. Ca DL-L08; R12-16 |
| U3-03 | S-21 | N | F-11 ĐK 4 | F11-N4 | D6 | F-11 ĐK 25 (đính kèm chỉ khi khách chọn, xem trước); F-05 ĐK 27; LDA-31 |
| U3-04 | S-21 | N | F-11 ĐK 4 | chưa có TC | D6 | F-11 ĐK 25: chia sẻ hồ sơ **chuyển sang bước Chuẩn bị sau lịch chính thức**, không còn ở màn gửi yêu cầu; rút quyền ĐK 38. Ca DL-L12 |
| U3-05 | S-21 | N | F-11 ĐK 1, 2, 12 | F11-1a, 1b, 2a..2d, T-01..T-05 | D6 | F-11 ĐK 23, 25, 31, 41, 44; không giữ giờ, không thu tiền. Ca DL-L01; R12-16 |
| U3-06 | S-22 | N, C | F-11 ĐK 9 | F11-9a..9c, T-05 | D6 | F-11 ĐK 38 (sau lịch chính thức). Trước lịch là "Rút yêu cầu", không phải hủy: R12-18. Ca DL-L13 |
| U3-07 | S-22 | N | F-11 ĐK 5, 19 | F11-5a..5c, TR-05, DSP-02 | D6 | Giữ nguyên quy tắc phản đối 7 ngày (F-11 ĐK 5, 19); F-11 ĐK 37 là đường báo vấn đề **khác**, không thay. Ca DL-L14 |
| U3-08 | S-22 | N, C | F-11 ĐK 1 | chưa có TC | D6 | F-11 ĐK 30 (bản chốt tại lần đồng thuận cuối), 34 (nơi xem). Ô GAP dòng gốc giữ tới khi PO xác nhận |
| U3-09 | S-23 | N | F-11 | T-23 | D6 | — |
| U3-10 | S-23 | N | — | DSP-06 | — | GAP như dòng gốc (chưa đổi) |
| U3-11 | S-30 | C | F-10 ĐK 2, 6, 7, 8 | F10-6a, 7a..7d, 8a | D6 | — |
| U3-12 | S-30 | C | F-11 ĐK 2 | chưa có TC | D6 | F-11 ĐK 27, 32 (giờ chỉ là "có thể đề nghị", không phải chỗ đã giữ); F-10 ĐK 23, 28 |
| U3-13 | S-31 | C | F-11 ĐK 2, 3, 8 | F11-2a..2d, 3a..3c, T-01, T-02 | D6 | Thao tác "Xác nhận" một phía **được thay** bằng "Nhận theo yêu cầu" / "Đề xuất khác": F-11 ĐK 24, 26, 27, 40; lịch chỉ có sau khách đồng thuận; lịch chờ cũ theo ĐK 49. Lúc khách đồng thuận kiểm tám điều kiện của ĐK 40. Ca DL-L02, DL-L04, DL-L23; R12-19 |
| U3-14 | S-31 | C | F-11 ĐK 9 | chưa có TC | D6 | F-11 ĐK 24: từ chối **yêu cầu**, không phải từ chối lịch; không tính phạt. R12-19 |
| U3-15 | S-31 | C | F-11 ĐK 3 | TR-01, DSP-17 | D6 | GAP như dòng gốc (chưa đổi) |
| U3-16 | S-31, S-32 | C | F-11 ĐK 5, 6 | T-06 | D6 | **Không áp dụng** ĐK 23–37, 39: thao tác sau buổi, vẫn theo F-11 ĐK 5, 6. ĐK 38 chỉ nhắc lịch hủy, không diễn ra không sinh nợ bài. Ca DL-L13 |
| U3-17 | S-32 | C | F-11 ĐK 6, 7, 8 | F11-6a..6c, 7a..7c, 8a..8d, T-08a, T-08b, T-23 | D6 | F-11 ĐK 30, 38 (đúng gói đã chốt, hạn từ giờ kết thúc). Quy tắc giao giữ F-11 ĐK 6, 7, 8; mốc biên và "đã bàn giao" theo ĐK 50. Ca DL-P10 |
| U3-18 | S-32 | C hoặc N (**GAP vai**) | F-11 ĐK 7 | chưa có TC | D6 | **Không áp dụng** ĐK 23–39 (và 40–54): kết thúc bàn giao vẫn theo F-11 ĐK 7; GAP vai giữ nguyên |
| U3-19 | M2 | C | — | chưa có TC | — | F-11 ĐK 32, 34, 46 ("Cần phản hồi", "Lịch sắp tới", "Bài cần giao"). Ca DL-L06. Ô GAP dòng gốc giữ tới khi PO xác nhận |
| U3-20 | S-40 | Q | F-10 ĐK 1 | F10-1a..1c | D6 | — |
| U3-21 | S-40 | Q | F-10 ĐK 2 | F10-2a..2c | D6 | GAP như dòng gốc (chưa đổi) |
| U3-22 | S-40 | Q | F-10 ĐK 5; F-11 ĐK 8 | F11-8a..8d, T-08a..T-08e, DSP-09 | D6 | F-11 ĐK 36, 48; F-10 ĐK 24, 29 (tạm ngưng khác tự nghỉ). Ca DL-L08, DL-L09 |
| U3-23 | S-43 | Q | F-11 | F11-13a..13d, TR-05, T-06 | D6 | GAP như dòng gốc (chưa đổi) |
| U3-24 | S-43 | Q | F-11 | DSP-19 | D6 | F-11 ĐK 34 (vận hành chỉ nhận việc cần can thiệp), 48 (mốc 48 giờ chỉ cho bàn giao còn nợ của buổi đã diễn ra), 52 (hàng việc); GAP lựa chọn kết luận giữ nguyên. Ca DL-P12; R12-26 |
| U4-01 | M1a, S-22 | N | — | DSP-04 | — | F-11 ĐK 37, 51: báo được từ khi có mã yêu cầu, không đợi "Đã diễn ra". Ca DL-L14, DL-L15; R12-22 |
| U4-02 | M1b | N | — | chưa có TC | — | F-11 ĐK 37; bộ trạng thái vụ việc vẫn chờ CH-DRAFT-A. Ca DL-P11 |
| U4-03 | M1c | C | — | DSP-19 | — | F-11 ĐK 37; quyền phản hồi chờ CH-DRAFT-A |
| U4-04 | M1d | Q | — | DSP-19 | — | F-11 ĐK 37 (vế người nhận [B], chưa có người trực). Ca DL-P13 |
| U4-05 | S-22, S-32, S-43 | N, C, Q | — | chưa có TC | — | F-11 ĐK 33, 34 (một bản ghi, ba vai cùng mã). Ca DL-L09 |
| K-01 | S-41 (KM) | Q | F-07 ĐK 1, 23, 28, 33 | F07-1a..1c | D3 | — |
| K-02 | S-41 (KM) | Q | F-07 ĐK 14, 23, 24, 29 | B2-07-* | D3 | — |
| K-03 | S-41 (KM) | Q | F-07 ĐK 12, 24 | chưa có TC | D3 | — |
| K-04 | S-41 (KM) | Q | F-07 ĐK 5, 6, 17 | F07-17, B2-07-03 | D3 | GAP như dòng gốc (chưa đổi) |
| K-05 | S-41 (KM) | Q | F-07 ĐK 4, 12 | chưa có TC | D3 | — |
| K-06 | S-41 (KM) | Q | F-07 ĐK 2, 3, 25 | chưa có TC | D3 | GAP như dòng gốc (chưa đổi) |
| K-07 | S-41 (KM) | Q ghi nhận (người rà không đăng nhập) | F-07 ĐK 3, 22, 25 | B2-07-08 | D3 | — |
| K-08 | S-41 (KM) | Q | F-07 ĐK 26 | F07-26a, 26b | D3 | F-06 ĐK 35 (chỉ dẫn trong bài là dữ liệu) |
| K-09 | S-41 (KM) | Q | F-07 ĐK 2, 4, 10, 16, 26, 27, 34 | B2-07-02 | D3 | — |
| K-10 | S-41 (KM) | Q | F-07 ĐK 25 | chưa có TC | D3 | — |
| K-11 | S-41 (KM) | Q | F-07 ĐK 6, 12, 34 | chưa có TC | D3 | — |
| K-12 | S-46 | Q | F-07 ĐK 7, 11, 33 | B2-07-04 | D3 | — |
| K-13 | S-41 (KM) | Q | F-07 ĐK 6, 32 | chưa có TC | D3 | GAP như dòng gốc (chưa đổi) |
| K-14 | M4 | Q | — | chưa có TC | D3 | GAP như dòng gốc (chưa đổi) |
| A-01 | S-42 | Q | F-12 ĐK 2, 3, 4 | F12-2a..2d, 3a..3d, 4a, 4b, VIS-04 | F-12/13 theo nơi phát sinh | GAP như dòng gốc (chưa đổi) |
| A-02 | S-42 | Q | F-12 ĐK 5 | F12-5a, 5b, DSP-18 | F-12/13 theo nơi phát sinh | GAP như dòng gốc (chưa đổi) |
| A-03 | S-42 | Q | F-10; F-12 ĐK 6 | F12-6a, 6b | D6 + F-12/13 theo nơi phát sinh | — |
| A-04 | M5 | Q | F-02 | chưa có TC | D1 | GAP như dòng gốc (chưa đổi) |
| A-05 | M6 | K | — | chưa có TC | — | GAP như dòng gốc (chưa đổi) |
| A-06 | S-26 | Tất cả | F-02; F-11; F-13 | F02-31 | D1, D6 + F-12/13 theo nơi phát sinh | — |
| I-01 | S-14 | N | F-06 ĐK 3, 16, 20 | F06-3a..3c, T-16..T-18 | D5 | GAP "cách tiếp tục ngoài AI" có đề xuất: F-06 ĐK 37, 38 (không gợi ý chuyên gia ở màn này), F-14 ĐK 20; LDA-10, 11, 16 |
| I-02 | S-44 | Q | F-14 ĐK 1 | F14-1a, 8a | D5 | — |
| I-03 | S-44 | Q | F-14 ĐK 1, 3, 4 | F14-1b, 1c, 3a..3c, 4a, 4b, T-18 | D5 | — |
| I-04 | S-44 | Q | F-14 ĐK 2 | F14-2a | D5 | F-14 ĐK 20 (người dùng không thấy số tiền), 21; LDA-17 |
| I-05 | S-45 | Q | F-14 ĐK 5, 7 | F14-5a..5d, 7a, T-21 | D5 | F-14 ĐK 22 (phân tích thử), 23 (đo dịch vụ), 24 [B]; LDA-19 |
| I-06 | S-25 | Tất cả | F-06 ĐK 4, 17 | chưa có TC | D5 | LDA-20 (trùng F-06 ĐK 28) |
| X-01 | F02-U6 | N | F-02 | chưa có TC | D1 | — |
| X-02 | S-26 | Tất cả | F-11 ĐK 10 | F11-10a..10c | D6 | LDA-18 (trùng DSP-17, F-11 ĐK 10) |
| X-03 | M8 | N, C, Q | F-11 ĐK 19 | chưa có TC | D6 | GAP như dòng gốc (chưa đổi) |

### 10.2. Dòng hành động mới (Review 12; đề xuất [Đ], chờ PO)
| ID | Màn + nút | Vai | Hiện / ẩn / khóa | Kiểm lại khi bấm | Kết quả | Quy tắc (ĐK) | Ca | Đợt |
|---|---|---|---|---|---|---|---|---|
| R12-01 | S-14 dòng tóm tắt "Sẽ dùng 1 ghi chú và lá số v1" + "Xem chi tiết" | N | hiện trên nút Gửi khi gói có dữ liệu cá nhân | — | mở bảng sáu nhóm (ĐK 13) | F-06 ĐK 33 | LDA-08 | D5 |
| R12-02 | S-14/S-13 "Bỏ" cạnh từng mục | N | hiện cạnh từng mục trong gói | gói lúc bấm Gửi | mục bị bỏ chỉ cho lần gửi này; quyền ở S-24 không đổi | F-06 ĐK 33; F-05 ĐK 23 | LDA-08 | D5 |
| R12-03 | S-14 "Chỉ gửi câu hỏi" | N | luôn hiện | — | gói còn câu hỏi và bài đã duyệt nếu hỏi từ bài; không dữ liệu cá nhân (cùng hành vi "Hỏi không dùng dữ liệu cá nhân") | F-06 ĐK 13, 33 | LDA-08 | D5 |
| R12-04 | S-14 "Dùng bản v1" / "Dùng bản v2" (khi kết quả có bản mới sau xem trước) | N | chỉ hiện khi gói đổi đáng kể lúc bấm Gửi | quyền, phiên bản, gói | quay lại xem trước, người dùng chọn; không tự thay | F-06 ĐK 33 | LDA-09 | D5 |
| R12-05 | S-14 "Lưu câu hỏi riêng" (hết lượt hoặc AI tạm dừng) | N | hiện khi gửi bị chặn vì hết lượt/ngân sách | — | PO chọn: (i) giữ trong ô soạn (mặc định khi chưa chọn) hoặc (ii) câu nháp F-09 mục 13 | F-06 ĐK 37 | LDA-10, LDA-11 | D5 |
| R12-06 | S-14 "Hỏi Cộng đồng" (lối thay thế) | N | hiện khi gửi bị chặn | — | mở S-17 chỉ với phần tự viết; xem trước, xác nhận; không tự đăng | F-06 ĐK 37; F-04 ĐK 30 | LDA-10, LDA-12 | D5, D2 |
| R12-07 | S-14 "Đọc bài liên quan" (lối thay thế) | N | hiện khi gửi bị chặn | — | mở Khám phá; không gọi AI | F-06 ĐK 37; CON-15 | LDA-10 | D5 |
| R12-08 | S-14 "Gửi lại" sau câu trả lời "không khả dụng" | N | hiện khi câu trả lời bị giữ vì mất quyền | quyền, gói hiện hành | gửi lại với gói hiện hành; lượt chưa bị trừ cho lần trước | F-06 ĐK 34 | LDA-07 | D5 |
| R12-09 | S-17/S-29 "Đăng" nội dung từng riêng tư | N | đính kèm không chọn sẵn | phạm vi, đính kèm đã chọn | chỉ đăng phần đã chọn sau xem trước, xác nhận | F-04 ĐK 30 | LDA-12 | D2 |
| R12-10 | S-08 "Chủ đề của tôi" → "Tiếp tục" | N | nhóm theo nhãn lĩnh vực; không có Tâm sự | quyền gửi ở đích | mở xem trước của đích (F-05 ĐK 21) | F-09 ĐK 26 | LDA-14 | D2 |
| R12-11 | S-08 thẻ quay lại: một hành động chính "Xem thay đổi" hoặc "Tiếp tục từ ghi chú" | N | "Xem thay đổi" khi có bản mới hoặc nguồn đổi | phiên bản, trạng thái nguồn | mở S-11 hoặc luồng tiếp tục; không tự chuyển v2 | F-09 ĐK 27 | LDA-15 | D2 |
| R12-12 | S-08 "Đọc lại" / "Gửi lại hoặc hỏi tiếp" | N | hai nút riêng | đọc: quyền đọc; gửi: quyền gửi lúc bấm | quyền đọc không thay quyền gửi | F-09 ĐK 27; F-05 bảng đích | LDA-15 | D2 |
| R12-13 | Sau đăng nhập lại: dòng "Nội dung đang soạn trước khi hết phiên không còn được giữ" (thông báo, không phải nút) | N | khi không khôi phục được hoặc khôi phục một phần | quyền đích, nguồn | nói rõ phần không khôi phục; không tự gửi | F-02 ĐK 50 | LDA-04b | D1 |
| R12-14 | S-05 "Hữu ích" trên bài Khám phá | N (K: S-27) | **GAP, chờ CH-06**; không thêm vào F-01 | phiên bản hiệu lực | nếu CH-06 duyệt: một lựa chọn mỗi phiên bản, v2 không kế thừa | F-14 ĐK 24 [B]; CH-06 | LDA-01 | D1 (sau CH-06) |
| R12-15 | S-45 *Xem phân tích thử "nhóm lưu ghi chú lần đầu"* | Q | chỉ khi PO chọn chạy phân tích thử | — | số đếm kèm tỷ lệ, nhóm "chưa đủ thời gian"; không nội dung ghi chú | F-14 ĐK 22 | LDA-19 | D5 |
| R12-16 | S-19/S-20 "Gửi yêu cầu đặt lịch" → S-21 "Gửi yêu cầu" | N (K: S-27 → S-21) | ẩn khi chuyên gia ngưng hoặc nghỉ nhận lịch | trạng thái chuyên gia, trường bắt buộc, yêu cầu đang mở cùng chủ đề | một yêu cầu; **không** giữ giờ, không lịch, không mua; gửi lặp mở lại yêu cầu cũ | F-11 ĐK 23, 25, 41; F-10 ĐK 22; F-02 ĐK 51 | DL-L01 | D6 (đích: D1) |
| R12-17 | S-27 "Đăng nhập" khi khách vừa bấm đặt lịch (**lối vào bổ sung**) | K | luôn hiện cùng câu "CAT sẽ không tự gửi" | đích hệ thống cấp, quyền tại đích | về S-21; ngưng: "Không tìm thấy" kèm đường về; nghỉ: về S-20 | F-02 ĐK 51 | LDA-33 | D1 |
| R12-18 | S-22 "Sửa yêu cầu" / "Rút yêu cầu" / "Trả lời làm rõ" | N | trước đồng thuận; trả lời chỉ khi chuyên gia đã hỏi | trạng thái, hạn | sửa phạm vi: đề nghị cũ hết hiệu lực; rút: đóng yêu cầu, **không** ghi "Đã hủy lịch" | F-11 ĐK 24, 25, 26, 44 | DL-L03, DL-L20 | D6 |
| R12-19 | S-31 "Nhận theo yêu cầu" / "Đề xuất khác" / "Hỏi làm rõ" / "Từ chối" | C | ở "Cần phản hồi"; khóa nhận khi hết sức nhận hoặc giờ không còn | giờ, trần đầu ra theo ngày hạn, tư cách | tạo đề nghị, câu hỏi hoặc từ chối; chưa có lịch, chưa nợ bài | F-11 ĐK 24, 26, 32, 44, 46 | DL-L02, DL-L06, DL-L22 | D6 |
| R12-20 | S-22 "Đồng ý và xác nhận miễn phí" | N | gói 0 đồng, đề nghị còn hiệu lực | giờ hai bên, suất trả bài, phiên bản đề nghị | lịch "Đã xác nhận" ngay; không bước thanh toán | F-11 ĐK 27, 28, 40, 42, 43 | DL-L04, DL-L05, DL-L11, DL-L16..L19 | D6 |
| R12-21 | S-22 "Đồng ý giờ và phạm vi" → "Mua gói" (**chỉ mô phỏng**) | N | "Mua gói" không tồn tại trước khi đồng thuận thành công | như trên và hạn giữ chỗ | giữ một giờ, mở bước mua giả lập; kết quả chưa rõ: "Chờ đối soát" | F-11 ĐK 27, 29, 40, 42, 47 [B] | DL-L10, DL-L24 | D6 |
| R12-22 | S-22 "Báo vấn đề" khi **chưa có mã lịch** | N | từ khi có mã yêu cầu | — | một vụ việc gắn mã yêu cầu; không đòi chứng từ ngân hàng | F-11 ĐK 37 | DL-L15 | D6 |
| R12-23 | S-22 "Đặt lại" | N | sau khi lịch đã hủy | chuyên gia còn nhận yêu cầu | mở S-21 thành yêu cầu mới; không mở mua, không tự chép dữ liệu đã chia sẻ | F-11 ĐK 38 | chưa có ca riêng | D6 |
| R12-24 | S-12/S-13 "Gửi yêu cầu đặt lịch" từ ghi chú (**lối vào bổ sung**) | N | mục đính kèm không chọn sẵn | quyền trích, bản hiện hành lúc Gửi | về S-21, mô tả trống; E1 chỉ nhận phần khách chọn và xem trước | F-05 ĐK 27; F-11 ĐK 25 | LDA-31 | D6, D2 |
| R12-25 | Nhãn chuyên gia ở S-16/S-18 → S-20 | K, N | chỉ khi chuyên gia hoạt động hoặc tự nghỉ; ngưng thì không có liên kết | trạng thái chuyên gia lúc bấm | mở hồ sơ; Cộng đồng không có nút mua hay giờ | F-03 ĐK 29; F-10 ĐK 22 | chưa có ca riêng | D2, D6 |
| R12-26 | S-43 hàng việc: đối soát, ngưng sau giữ chỗ, thu tiền ngoài, quá hạn xử lý | Q | chỉ việc cần can thiệp | thẩm quyền, không phải bên liên quan | ghi xử lý; **không** nhận lịch thay chuyên gia, không đọc hồ sơ riêng. **GAP:** chưa có người trực | F-11 ĐK 34, 37, 52 [B] | DL-P13, DL-A01..A06 | D6 |
| R12-27 | S-14 khi bị chặn: **không có** "Gửi cho hỗ trợ", "Hỏi chuyên gia", nút nhắc lượt mới | N | chỉ ba lối R12-05..07; S-25 mở độc lập | — | câu hỏi không đi kèm bất kỳ lối nào khi chưa xác nhận | F-06 ĐK 38 | LDA-29 | D5 |

### 10.3. Thống kê Review 12
- Dòng cũ: **97**, giữ nguyên ở mục 1–8; mục 10.1 liên kết đủ 97. Trong đó 21 dòng UX03/UX04 bị tác động chỉ đạo mục 0 **đã nối lại ngày 2026-12-22**: 19 dòng nối với F-11 ĐK 23–39, 2 dòng (U3-16, U3-18) ghi lý do không áp dụng; F-11 ĐK 40–54 thêm cùng ngày được nối ở các dòng có liên quan trực tiếp; I-01 có đề xuất đóng GAP "cách tiếp tục ngoài AI" (F-06 ĐK 37), chưa duyệt nên ô GAP ở mục 7 **chưa xóa**.
- Dòng mới: **27**. Đợt 2026-12-22 thêm **12** (R12-16..27): 11 dòng đặt lịch gồm hai lối vào bổ sung (R12-17 từ S-27, R12-24 từ ghi chú) và 1 dòng làm rõ màn AI bị chặn. Đợt 21/12 có **15** (R12-01..15): 13 hành động hoặc thông báo có ĐK [Đ], 1 GAP chờ CH-06 (R12-14), 1 màn quản trị cho phân tích thử (R12-15).
- Ca của mọi dòng R12-*: **NOT RUN** trên phần mềm. Phóng to 200%, xoay ngang, cặp màu, thứ tự Tab ở một màn: mới kiểm **một phần trên bản mẫu**; đi hết luồng bằng bàn phím, trình đọc màn hình, thiết bị thật: chưa kiểm (`design/hanh-trinh-gia-tri-va-dieu-huong.md` mục 6).

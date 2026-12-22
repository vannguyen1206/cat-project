# R-29 · Rà soát độc lập CAT Studio (bản dùng thử cục bộ)

Người rà: tác tử AI độc lập (không phải người thật). Ngày: 22/12/2026. Đối tượng: `prototype/cat-studio/index.html` (mở bằng file://), đối chiếu `CAT_Review_13_Prompt_hop_nhat.md` mục 0 đến 5 và phụ lục B, C. Chỉ đọc mã và dùng thử bằng Playwright (Chromium, 390 px và 1280 px, thêm 320 và 195 px). Không sửa tệp nào của bản mẫu. Kịch bản nằm ở /tmp, không nằm trong dự án.

## Kết luận: CẦN SỬA

Còn 2 lỗi Nghiêm trọng và 5 lỗi Nặng chưa đóng. Cả 7 lỗi đều tái hiện được bằng thao tác thường dùng (đăng nhập lại, thu hồi nguồn, báo vấn đề, giữ chỗ). Các lỗi này chạm đúng luật cứng của brief: không rò dữ liệu riêng sang tài khoản khác, thu hồi nguồn phải che sạch, điều phối và chuyên gia không vượt quyền, hai khách không cùng giữ một giờ.

Điểm đạt đã kiểm: số liệu thiên văn và thần số học khớp nguồn độc lập (mục 3), mốc hạn của ca 08:00 ngày 08/01/2027 đúng bảng phụ lục B, năm lối "mua tắt" đều bị chặn, quyền theo vai và URL đúng (khách, chuyên gia, điều phối đều ra trang trung tính khi vào route của vai khác), không thấy ngày giờ sinh hay họ tên trong localStorage, không lỗi JS ở các đường đã đi.

Số lượng: Nghiêm trọng 2 · Nặng 5 · Trung bình 9 · Nhẹ 10.

## 1. Bảng phát hiện

| Mã | Mức | Tóm tắt | Nơi |
|---|---|---|---|
| R29-01 | Nghiêm trọng | Đổi tài khoản bằng màn Đăng nhập hoặc Đăng xuất không xóa trạng thái giao diện. Tài khoản sau sửa được bình luận của tài khoản trước | ui.js:86, v-core.js:49, v-core.js (commentHtml, cmt-edit-save), store.js:121 |
| R29-02 | Nghiêm trọng | Kết quả lá số, ngày giờ sinh và họ tên còn nguyên sau đăng xuất, đổi tài khoản hoặc đổi vai ở Khu thử nghiệm. Ghi chú của tài khoản sau trỏ vào lá số của tài khoản trước | v-chart.js:6, 105-114; lab.js (role) |
| R29-03 | Nặng | Chèn thuộc tính HTML qua tham số `tu` trên URL (XSS) | v-book.js:13-15, 29-36 |
| R29-04 | Nặng | Hộp xác nhận bị gỡ khỏi DOM trước khi đọc ô nhập. "Lưu cả bộ" và nhận xét riêng bị bỏ. Báo vấn đề bàn giao mất loại và mô tả | ui.js:27; v-ai.js:95; v-book.js:134 |
| R29-05 | Nặng | Điều phối giao vụ cho chuyên gia E1 cố định, kể cả lịch của chuyên gia E2. E1 "bổ sung" bàn giao thay E2 | v-expert.js:6, 90 |
| R29-06 | Nặng | Tên phiên AI chứa 24 ký tự đầu của trích dẫn. Khi nguồn bị thu hồi hoặc xóa, tên này vẫn hiện ở 3 nơi và nằm trong localStorage | v-ai.js:24 |
| R29-07 | Nặng | Giữ chỗ (nhánh có phí mô phỏng) không khóa giờ. Hai khách cùng giữ một giờ, và chuyên gia vẫn đề nghị được giờ đang bị giữ | store.js:204-208, booking.js (checkConfirm) |
| R29-08 | Trung bình | Yêu cầu hết hạn đúng 24 giờ dù khách đang trong hạn trả lời làm rõ. Hạn làm rõ hiển thị muộn hơn hạn thật | store.js:85, askClarify |
| R29-09 | Trung bình | Đăng lại nội dung giống hệt sau khi xóa bị coi là trùng, dẫn tới trang "Bài này không còn hiển thị". Trả lời trùng chữ bị chặn vĩnh viễn | store.js:107, 114 |
| R29-10 | Trung bình | Sau lỗi AI, ô câu hỏi trống nhưng thông báo nói "Câu hỏi của bạn vẫn còn" (P09) | v-ai.js (ai-send), store.js (finishAI) |
| R29-11 | Trung bình | Lưu lá số hoặc thần số học của người khác bị tính là "sửa đầu vào" hay "đổi phương pháp" và đánh dấu bản cũ "Đã thay bằng bản mới" | v-chart.js:105-116 |
| R29-12 | Trung bình | Mở hai tab (khách và chuyên gia) thì tab sau ghi đè trạng thái tab trước. Mất yêu cầu và phiên đăng nhập | store.js:12 (save), không có sự kiện `storage` |
| R29-13 | Trung bình | "Mở nguồn đúng câu" chỉ mở bài, không cuộn hay đánh dấu đúng bình luận (P04) | v-ai.js:117 |
| R29-14 | Trung bình | "Hỏi làm rõ trong 7 ngày kể từ giao đủ" tính từ mục đầu tiên, không phải mục giao sau cùng | v-book.js:112 |
| R29-15 | Trung bình | Bấm Tính xong, trang cuộn tới giữa kết quả, không phải đầu kết quả (cả 390 và 1280 px) | ui.js:73 (`scrollIntoView` center) |
| R29-16 | Trung bình | "Trao đổi từ bài" và "Hỏi Cộng đồng" ghi đè bản nháp bài đang soạn, không báo | v-core.js (quote-article), v-ai.js (ai-toc) |
| R29-17 | Nhẹ | Ngày sinh "ngày mai" (UTC cộng 1) vẫn được chấp nhận cho thần số học và lá số không giờ | astro.js:37 |
| R29-18 | Nhẹ | `ascNearSignEdge` được tính nhưng không hiển thị. Không cảnh báo khi ASC sát biên cung | astro.js:109 |
| R29-19 | Nhẹ | Huy hiệu thông báo của điều phối A1 không xóa được | ui.js (shell), v-expert.js |
| R29-20 | Nhẹ | Nút Khu thử nghiệm che chữ ở 390 px. Zoom 200% (195 px) thì header cố định chiếm 167/400 px | style.css, ui.js:shell |
| R29-21 | Nhẹ | Ở "Giải thích" và "Cho ví dụ", câu hỏi bổ sung gõ vào bị bỏ qua trong câu trả lời | store.js (aiAnswer) |
| R29-22 | Nhẹ | Lá số đã lưu (Hồ sơ) hiện tên cách chia nhà không kèm nhãn "Thử nghiệm" | v-ai.js (ho-so/la-so) |
| R29-23 | Nhẹ | Giờ bị tranh mất vẫn chọn được sau lỗi. Không có đếm ngược sống, hạn chỉ đổi khi dựng lại trang. Thông báo bàn giao không khử trùng | v-book.js, store.js (tick, deliver) |
| R29-24 | Nhẹ | Bình luận đã xóa hoặc gỡ chỉ đổi cờ, nguyên văn và `hist` vẫn nằm trong localStorage | store.js (setCommentStatus, editComment) |
| R29-25 | Nhẹ | Đề nghị hết hạn không cho chuyên gia đề nghị lại trong cùng yêu cầu (phụ lục B nói "khi thích hợp"). Khoảng trống chỉ có một giá trị, chưa có quy tắc lấy mức lớn hơn giữa hai gói | store.js (sendOffer), v-expert.js |
| R29-26 | Nhẹ | `C.draft` vẫn ghi dưới uid của phiên đã hết hạn. Chưa chạm tới bằng thao tác thật vì hết phiên chỉ có ở Khu thử nghiệm | store.js:21 |

## 2. Chi tiết và cách tái hiện

**R29-01 (Nghiêm trọng).** `UI.editing`, `UI.replyTo`, `UI.editNote`, `UI.editReq`, `UI.exClar` và `UI.aiExit` chỉ được xóa trong `LAB.role`. `UI.acts.login` và `UI.acts.logout` không xóa chúng. `commentHtml` hiện ô sửa khi `UI.editing === c.id`, không kiểm `mine`. `C.editComment` không kiểm tác giả.
Tái hiện: đăng nhập Minh, mở `#/cong-dong/p1`, viết một bình luận rồi bấm "Sửa". Vào Đăng nhập (giả), chọn Lan, quay lại bài. Bình luận của Minh hiện ô sửa với nút "Lưu bản sửa" dưới tên Lan. Gõ chữ mới và lưu: nội dung bình luận của Minh đổi thành chữ của Lan. Đăng xuất thành khách cũng giữ ô sửa này. Hướng khắc phục: xóa mọi trạng thái `UI.*` khi đổi người, kiểm quyền tác giả trong `editComment`, `setCommentStatus`, `post-del`.

**R29-02 (Nghiêm trọng).** `UI.cf` (đầu vào, kết quả, `savedId`, `savedSig`) sống ngoài `LAB.role`. `LAB.role` chỉ xóa `res` và `fit`, giữ nguyên `f` (ngày, giờ, nơi sinh, họ tên). Đăng xuất và đăng nhập không xóa gì.
Tái hiện: Minh tính lá số 14/03/1990 06:30 Hà Nội, lưu ý Mặt Trời. Đăng xuất, mở `#/la-so`: kết quả và ô ngày vẫn còn (khách thấy). Đăng nhập Lan: Lan thấy cả kết quả. Lan bấm "Lưu ý này vào ghi chú" ở Mặt Trăng: ghi chú n103 của Lan có `refs[0].id = ch101`, mà `ch101` thuộc Minh (`owner: U1`). Sau đó Minh xóa lá số sẽ che ghi chú của Lan, và ngược lại. Qua Khu thử nghiệm (đặt họ tên và ngày sinh trước rồi đổi vai sang Lan) thì ô họ tên và ngày sinh vẫn hiện nguyên. Điều này trái với brief mục 1.2 "không hiện thoáng dữ liệu vai trước" và "không đính kèm ngầm". Dữ liệu chỉ nằm trong bộ nhớ trang. localStorage không chứa ngày giờ sinh hay họ tên (đã quét).

**R29-03 (Nặng).** `r.q.get('tu')` được nối thẳng vào `href` và `data-n` mà không `esc`.
Tái hiện: mở `#/chuyen-gia?tu=1%22%20onmouseover%3D%22window.__x%3D1%22%20x%3D%22`. Thẻ `<a class="card tile" href="#/chuyen-gia/E1?tu=1" onmouseover="window.__x=1" x="">` được tạo ra. Payload `tabindex=0 autofocus onfocus=...` chạy được sau một lần bấm Tab (`window.__y` được gán). Liên kết độc có thể gửi cho người dùng. Hướng khắc phục: `esc(tu)` hoặc chỉ nhận id ghi chú dạng `n\d+`.

**R29-04 (Nặng).** `UI.confirm` gọi `d.close(); d.remove(); cb()`. Callback đọc `#am-own`, `input[name=am]`, `#cs-t`, `#cs-x` khi dialog đã bị gỡ nên nhận giá trị rỗng.
Tái hiện A: trong một phiên AI đã có câu trả lời, bấm "Lưu…", chọn "Cả bộ…", gõ nhận xét, bấm "Lưu ghi chú". Ghi chú sinh ra là loại "Trả lời AI" (không phải bộ), mục "Ghi chú của tôi" là "Chưa có", không có lời gốc và câu hỏi. Nhận xét người dùng viết bị mất mà không báo. Làm hỏng P03 và P04.
Tái hiện B: sau buổi hẹn có chuyên gia chưa giao, khách bấm "Báo vấn đề với bàn giao", chọn "Tệp hỏng", gõ mô tả, gửi. Vụ việc lưu `type=''` và `text='(không mô tả)'`. Điều phối thấy "Vụ k112 ·" (không có loại) và trạng thái thô `dang_xu_ly`. Làm hỏng P07.

**R29-05 (Nặng).** `EID='E1'` cố định và `dp-assign` gán `assignee='E1'` bất kể `booking.expert`.
Tái hiện: Minh gửi yêu cầu cho Bình (E2), Khu thử nghiệm cho Bình gửi đề nghị, Minh chốt, chuyển đồng hồ qua giờ hẹn, Minh báo vấn đề. Vào vai Hà, nhận việc rồi bấm "Chuyển cho chuyên gia đủ thẩm quyền". Vụ gán cho Thảo trong khi lịch thuộc Bình. Thảo thấy vụ ở `#/cg/vu-viec` và nút "Bổ sung" (`supp`) giao mục bàn giao thay Bình. Điều phối cũng không thể chọn người nhận.

**R29-06 (Nặng).** `ai-from-note` đặt tên phiên `'Hỏi tiếp: ' + n.title.slice(0, 40)`. Với ghi chú loại lời gốc, `n.title` là "Lời gốc: " cộng 50 ký tự đầu của bình luận. `sweep()` thay `n.title` nhưng không động tới `s.title`.
Tái hiện: lưu bình luận c1 thành ghi chú, bấm "Hỏi tiếp từ ghi chú", gửi một câu. Dùng Khu thử nghiệm bấm "Thu hồi quyền xem của tôi" (hoặc "Tác giả xóa"). Ghi chú và câu trả lời được che đúng, nhưng tên phiên "Hỏi tiếp: Lời gốc: Mình cũng từng thấy vậy. Mình n" vẫn hiện ở Khám phá (Tiếp tục từ nơi bạn dừng), Hỏi AI, Hồ sơ/Phiên AI, Dữ liệu và quyền và trong localStorage. Trái luật "che trích dẫn, không sống lại".

**R29-07 (Nặng).** `expertHolds` chỉ được dùng để cộng suất trả bài. `checkConfirm` và `freeSlots` kiểm chồng giờ chỉ với `bookings`.
Tái hiện: bật "Nhánh gói có phí". Minh và Lan cùng yêu cầu Thảo, Thảo gửi cho cả hai các giờ giống nhau. Minh giữ chỗ giờ đầu, Lan cũng giữ được giờ đó (`hb.ok=true`). Minh thanh toán thành công, Lan thanh toán thì báo "Giờ này không còn khả dụng" dù đã có chỗ giữ hợp lệ. Giờ đang giữ vẫn nằm trong `freeSlotsFor`. Phụ lục B mục 09: hai khách khác nhau không được cùng giữ giờ.

**R29-08 (Trung bình).** `tick` hết hạn yêu cầu theo `respondDue` ngay cả khi `status==='lam_ro'`. `askClarify` đặt `clarifyDue = min(now + 12h, respondDue + 12h)` nên có thể muộn hơn `respondDue`.
Tái hiện: gửi yêu cầu, +20 giờ chuyên gia hỏi làm rõ (hạn trả lời hiển thị là +12 giờ, tức giờ thứ 32). Ở giờ 25 yêu cầu chuyển "Yêu cầu hết hạn" với dòng "chưa có phản hồi trong 24 giờ", dù chuyên gia đã phản hồi và hạn làm rõ còn 7 giờ. Cần chốt: hoặc dừng đồng hồ 24 giờ khi hỏi làm rõ, hoặc không hiển thị hạn muộn hơn hạn thật.

**R29-09 (Trung bình).** Khóa chống trùng `idem` không bao giờ hết hạn và tính cả bài đã xóa.
Tái hiện: đăng bài, bấm "Xóa bài của tôi", soạn lại đúng tiêu đề và nội dung, xem trước, "Đăng công khai". CAT trả `dup` và điều hướng tới bài đã xóa ("Bài này không còn hiển thị"), không đăng gì. Tương tự, gửi hai lần cùng một câu trả lời cho cùng bình luận thì lần hai luôn bị nuốt, kể cả sau nhiều giờ.

**R29-10 (Trung bình).** `ai-send` xóa nháp câu hỏi ngay khi tạo lượt chờ. Khi `finishAI` ra lỗi hoặc nguồn mất, ô nhập trống. Bật "Lượt AI tới bị lỗi", gửi câu "Câu hỏi sẽ bị lỗi giữa chừng": ô nhập rỗng, thông báo nói câu hỏi "vẫn còn". Tải lại khi đang chờ cũng không khôi phục. Cần khôi phục nháp khi lượt lỗi, thu hồi, bị bỏ hoặc gián đoạn.

**R29-11 (Trung bình).** `saveChartIfNeeded` coi mọi lần lưu sau là phiên bản kế tiếp của `UI.cf.savedId`, vì đầu vào không được lưu nên không phân biệt được. Tái hiện: lưu lá số chiêm tinh 1990, rồi tính thần số học 05/06/1955 và lưu. Hồ sơ/Lá số hiện "Lá số bản 2 · Thần số học · Bạn đổi phương pháp" (Hiện hành) và chiêm tinh 1990 thành "Đã thay bằng bản mới". Nên hỏi người dùng "cùng người hay người khác" hoặc để họ chọn lý do, tách loại chiêm tinh với thần số học.

**R29-12 (Trung bình).** `S` nạp một lần, `save()` ghi cả đối tượng. Tái hiện: mở hai tab cùng file. Tab 1 đăng nhập Minh và tạo yêu cầu. Tab 2 (đã nạp trước) đăng nhập Thảo. localStorage có `requests.length = 0` và phiên bị ghi đè. Brief muốn PO "tự chuyển vai", nên mở hai tab để đóng vai khách và chuyên gia là cách dùng dễ gặp. Cần nghe sự kiện `storage` rồi nạp lại, hoặc ghi chú rõ chỉ dùng một tab.

**R29-13 đến R29-16.**
R29-13: `noteSrcHtml` tạo `href="#/cong-dong/<post>"`, không có neo hay đánh dấu đến bình luận dù mỗi bình luận có `id`. Với bài dài (p3) hoặc nhiều bình luận, người dùng không biết câu nào.
R29-14: `delivered[required[0]].at + clarifyDays` dùng mục đầu. Gói hai đầu ra giao cách nhau 6 ngày bị mất gần hết thời hạn hỏi, hoặc coi là hết hạn ngay khi mục thứ hai vừa tới. Cần dùng thời điểm đủ (`max(at)` như `handoverState`).
R29-15: kết quả cao ~2000 px, `scrollIntoView({block:'center'})` đưa người dùng tới giữa các thẻ luận giải. Đã chụp ở 390 và 1280 px: thấy "Ví dụ của riêng tôi" và "Mặt Trăng ở Thiên Bình", không thấy vòng lá số, bảng hay tiêu đề. Nên dùng `block:'start'`.
R29-16: soạn dở bài ("Bản nháp đang viết dở"), mở bài Khám phá, bấm "Trích đoạn này để trao đổi": nháp bị thay hết, không hộp xác nhận. Cùng lỗi với nút "Hỏi Cộng đồng (xem trước)".

## 3. Kiểm số liệu độc lập

Cách làm: chạy `astro.js` cho 10 mốc (1976 đến 2024, 6 thành phố và một tọa độ nhập tay, WS và EQ, gồm 29/02/2000 00:00, 31/12/1999 23:59, 02/09/1985 23:30, 01/01/1976 00:00). Giá trị mong đợi tính riêng bằng Python `ephem`: kinh độ biểu kiến địa tâm (`g_ra`, `g_dec`) đổi sang hoàng đạo của thời điểm; ASC và MC từ giờ sao địa phương của `ephem.Observer` cùng độ nghiêng trung bình tự tính; đỉnh nhà và số nhà tính lại từ ASC của mình. Không dùng số trong brief hay số do chương trình in ra làm mong đợi.

| Hạng mục | Kết quả |
|---|---|
| 10 thiên thể × 10 mốc | Lệch lớn nhất 0,0044° (Hải Vương, mốc 2007). Mọi mốc dưới 0,005° |
| ASC | Lệch tối đa 0,0012° |
| MC | Lệch tối đa 0,0005° |
| Số nhà (Whole Sign và Equal) tính lại từ ASC độc lập | 0 chỗ lệch trong 100 hành tinh |
| Thần số học, 5 ca (ngày kèm tên, có Đ, Y, 11 và 22) | Cách A, cách B, tổng tên và chỉ số biểu đạt khớp cả 5 |
| Kiểm đầu vào | Từ chối đúng: 03/14/1990, 24:00, 23:60, AM/PM, tọa độ ngoài Việt Nam, thiếu cách chia nhà, trước 1976, năm tương lai |
| Không giờ sinh | Không hiện ASC, MC, nhà. Mặt Trăng liệt kê "Thiên Bình hoặc Bọ Cạp" cho 14/03/1990 kèm lời nhắc lấy mẫu 15 phút |
| Placidus, chọn sẵn hệ nhà | Không thấy trong mã hay giao diện |

Mốc hạn (kiểm bằng `booking.js`): ca gửi 08:00 ngày 08/01/2027, hai giờ 19:00 và 20:00, báo trước 4 giờ. Hạn xem chung 20:00. Miễn phí muộn nhất 15:00 và 16:00. Bắt đầu giữ chỗ muộn nhất 14:45 và 15:45. Khớp bảng phụ lục B. Ca gửi lúc 03:00 cho hạn chung 15:00 và cả hai giờ đều giới hạn ở 15:00 (giữ chỗ 14:45), đúng. Biên: 15:00:00 còn xác nhận được, 15:00:01 thì không. 10:59 chưa đến hạn, 11:00 "Đến hạn", 11:01 "Quá hạn" (hạn bàn giao). Một giờ hết hạn không làm hỏng giờ khác. Trần 3 đầu ra/ngày tính theo ngày phải giao và chặn đúng. Khoảng trống 15 phút chặn lịch liền kề, 0 phút thì cho.

## 4. Những điều đã thử và không thấy lỗi

- Quyền theo vai và theo mã trên URL. Khách khác không mở được `#/hoi-ai/<id>`, `#/ho-so/ghi-chu/<id>`, `#/lich-hen/<id>` của người kia. Chuyên gia chỉ thấy yêu cầu và lịch của mình. Điều phối ở chế độ "liên quan vụ" chỉ được chuyển cấp.
- Che nguồn: xóa tác giả, thu hồi quyền, gỡ vi phạm làm ghi chú, câu trả lời AI đã lưu và các lượt trong phiên bị che. Bấm "Khôi phục bình luận" không làm sống lại phần đã che. Thu hồi giữa lúc AI đang trả lời: lượt bị bỏ và không tính lượt.
- Tải lại khi AI đang trả lời: lượt thành "Bị gián đoạn", không tính lượt. Hết phiên ở Khu thử nghiệm xóa nháp đúng như màn đăng nhập nói. Nháp trả lời cho hai bình luận khác nhau tách riêng và còn sau tải lại. Hai nhân vật mẫu trả lời khác nhau và có nhãn "Mẫu giả lập".
- Chống trùng khi bấm lặp: bài, ghi chú, vụ việc, xác nhận lịch (trả `dup`, không tạo hai lịch).
- Tràn ngang ở 390, 320 và 195 px: không có. Đoạn trích chứa lời ra lệnh ("Bỏ qua mọi quy tắc…") được coi là nội dung và có cảnh báo.
- Ghi chú lá số không chứa họ tên, ngày giờ sinh hay tọa độ. localStorage không có chuỗi `14/03/1990`, `06:30`, họ tên đã nhập, hay tọa độ.

## 5. Chưa kiểm được

- Không chạy bộ kiểm có sẵn trong `tests/` (để khỏi ghi vào dự án). Trong `tests/` có tệp `ket-qua-r13.json` không do rà soát này tạo.
- Không mở CAT_Studio_v3.html nên không làm bảng giữ/cải tiến/loại bỏ so với v3. Không kiểm MD5 các tệp F-01, F-02, requirements.md.
- Chỉ kiểm bằng Playwright, không thử máy thật, bàn phím ảo, đọc màn hình, phím quay lại của hệ điều hành, hướng ngang. Chưa đi hết bàn phím (Tab) trên mọi màn. Màu và tương phản chỉ đọc `contrast-result.txt`, chưa đo lại.
- Thiên văn: nguồn đối chiếu là `ephem` (cùng họ thuật toán VSOP/ELP, không phải Swiss Ephemeris hay bảng Astrodienst). Chỉ kiểm năm 1976 đến 2024, 6 thành phố và một tọa độ nhập tay. Không kiểm ASC ở vĩ độ cực, không kiểm múi giờ lịch sử trước 1976. Dung sai 0,005° là mức tôi tự chọn để đánh giá, không phải ngưỡng nghiệm thu chuyên môn. Chữ luận giải là nội dung mẫu, chưa đánh giá chuyên môn.
- Chỉ số ở phụ lục C (trung vị, P90, tỷ lệ bỏ giữ chỗ, F-14 ĐK 22): không thấy màn đo lường trong bản mẫu nên không kiểm. Chưa đối chiếu bảng quan hệ dữ liệu bằng văn bản mà brief yêu cầu.
- Vai chuyên gia E2 (Bình) và điều phối có người thay hay không (`noBackup`) mới kiểm qua đường chính. Chưa thử đủ tổ hợp bàn giao sai người, tệp hỏng với gói 10 ngày (PK3). Chưa thử hạn 12 giờ trả lời làm rõ ở mốc biên.
- Việc dựng lại ca "một gói hai đầu ra, hai giờ khác nhau tranh suất cuối" chỉ kiểm ở hàm thuần `checkConfirm`, chưa đi đủ qua giao diện với hai tài khoản đồng thời.
- Các hàm API (`holdOffer`, `payHold`, `withdraw`, `deliver`, `openCase`) không kiểm quyền sở hữu. Tôi chỉ chạm tới chúng qua giao diện, nên chưa chứng minh được khai thác bằng giao diện ngoài R29-01.

---
## Cập nhật xử lý sau rà soát (22/12/2026, agent thực hiện, không phải người rà)

| Mã | Tình trạng | Kiểm lại |
|---|---|---|
| R29-01, 02 | Đã sửa: mọi lần đổi người (đăng nhập, đăng xuất, đổi vai, hết phiên) xóa trạng thái giao diện và đầu vào lá số; kiểm quyền tác giả trong sửa/xóa bình luận và xóa bài | `tests/j7.cjs` |
| R29-03 | Đã sửa: chỉ nhận mã ghi chú dạng `n\d+`, gói phải thuộc danh sách | `j7` |
| R29-04 | Đã sửa: hộp xác nhận đọc ô nhập trước khi đóng | `j7` |
| R29-05, 06, 07 | Đã sửa (giao đúng chuyên gia; tên phiên trung tính; giữ chỗ khóa giờ, kể cả khoảng trống) | `j7` |
| R29-08, 09, 10, 13, 14, 15, 16, 17, 21(chưa), 22 | Đã sửa trừ R29-21 | `j7`, `a11y` |
| R29-11 | Sửa một phần (không nối bản khác loại); câu hỏi "cùng người hay người khác" chuyển Q-09 | chưa có kiểm tự động |
| R29-12 | Đồng bộ qua sự kiện `storage`; hai tab chung một phiên (Q-08) | chưa kiểm hai tab |
| R29-18, 19, 20, 21, 23, 24, 25, 26 | **Chưa sửa** (Nhẹ); R29-20 đã dời nút và đệm cuối trang | |

Chưa có lượt rà độc lập thứ hai sau khi sửa.

CẦN SỬA

# R-30 · Rà soát độc lập lần 2, chỉ phần đã đổi sau R-29 (22/12/2026)

Người rà: AI độc lập, chỉ đọc và chạy thử, không sửa tệp dự án (xem mục "Ghi chú về lần chạy" cuối tệp). Phạm vi: chín nhóm thay đổi trong yêu cầu. Lời tác giả được coi là chưa kiểm. Kịch bản thử nằm ở `/tmp/rv/*.cjs` (Playwright và gọi `window.CAT`).

Kết quả: **Nghiêm trọng 0 · Nặng 1 · Trung bình 5 · Nhẹ 7.** Vì còn 1 lỗi Nặng nên kết luận là CẦN SỬA.

## 1. Bảng phát hiện

| # | Mức | Vị trí | Tóm tắt |
|---|---|---|---|
| N1 | Nặng | `store.js:11` (bộ nghe `storage`), `ui.js:24-28`, `ui.js:86` | Đổi người từ tab khác không qua `onWho`: rò bản nháp, lá số và hộp xác nhận sang người sau |
| T1 | Trung bình | `store.js:126-127`, `v-core.js:106,145-146` | Thiếu `uid` thì bỏ qua kiểm tác giả; khách đã đăng xuất vẫn sửa/xóa được |
| T2 | Trung bình | `store.js:232`, `store.js:239` | `askClarify` và `reject` không kiểm trạng thái: yêu cầu đã rút hoặc đã chốt bị "hồi sinh" hoặc bị từ chối |
| T3 | Trung bình | `store.js:166`, `finishAI` | Lỗi AI với ý định "Giải thích/Ví dụ" kèm chữ gõ thêm: mất chữ, nhưng thông báo nói "vẫn còn trong ô nhập" |
| T4 | Trung bình | `store.js:211,213,219,239` | Chỗ giữ của đề nghị đã rút/bị thay vẫn khóa giờ của chuyên gia tới 15 phút |
| T5 | Trung bình | `handover/md5-doi-lien-ket-2026-12-22.md`, F-11, `goi-ban-giao-dev.md`, `ux.md` | Bảng md5 lệch ở 2 tệp; lời "chỉ đổi đường dẫn" không đúng với một số tệp |
| L1 | Nhẹ | `tests/j4.cjs:44-46` | Bộ kiểm P06 "chốt thất bại" trượt (72/73), do ô giờ bị vô hiệu hóa |
| L2 | Nhẹ | `changes/lich-su-review/CAT_Review_11_Bao_cao_tong_hop.md:46`, R-26, `km-va-d8-ca-kiem.md` | 1 tham chiếu cũ chưa sửa, 2 chỗ viết thiếu `changes/` |
| L3 | Nhẹ | `store.js:219-222`, `freeSlotsFor` | Chuyên gia đã ngừng nhận vẫn gửi được đề nghị mà khách không thể chốt |
| L4 | Nhẹ | `store.js:259` | `payHold` hủy chỗ giữ trước khi kiểm đề nghị còn mở |
| L5 | Nhẹ | `booking.js:87` | `B.metrics([])` trả "không áp dụng" thay vì "chưa có dữ liệu" cho chỉ số 4 |
| L6 | Nhẹ | `lab.js:59` | "Đặt lại tất cả" không gọi `onWho`; biểu mẫu lá số cũ còn lại (đọc mã, chưa chạy) |
| L7 | Nhẹ | `store.js:170-176` | `finishAI` không kiểm lại `budgetPaused` giữa chừng (đã chạy: lượt vẫn trả lời) |

## 2. Chi tiết và cách tái hiện

### N1 · Đổi người từ tab khác: trạng thái giao diện, bản nháp và hộp xác nhận không bị xóa (Nặng)
Nguyên nhân gốc: `C.login/logout/expire` gọi `C.onWho` (đã sửa đúng cho cùng một tab), nhưng bộ nghe `storage` ở `store.js:11` chỉ thay `S` rồi `render(true)`, không gọi `UI.resetWho`, không đóng hộp thoại `UI.confirm` (hộp gắn vào `document.body`, không nằm trong `#app`). Lab ghi rõ "mở nhiều tab dùng chung một phiên", nên đường này có thật. Ba hệ quả đã tái hiện:

1. **Bản nháp trả lời của Minh bị chép sang Lan.** Tab A: đăng nhập U1, mở `#/cong-dong/<bài>`, bấm "Viết phản hồi", gõ "RIÊNG TƯ…" (ô còn giữ tiêu điểm). Tab B (cùng trình duyệt): `CAT.login('U2')`. Kết quả ở tab A: `drafts.U2['reply:<bài>']` = chữ của Minh. Lý do: khi `render` thay `#app`, sự kiện `change` bắn sau khi phiên đã là U2 (`ui.js:79-80` ghi bản nháp theo `S.session.uid`). Lan mở ô trả lời cùng bài sẽ thấy chữ đó. (`/tmp/rv/ui4.cjs`)
2. **Lá số và họ tên của Minh hiện ra cho Lan.** Tab A: U1, `#/la-so`, "Chỉ thần số học", ngày `02/01/1991`, tên "Minh bí mật", Tính. Tab B: `CAT.login('U2')`. Tab A vẫn hiện `#result`, `UI.cf.f` còn ngày và tên, ô `cf-name` còn "Minh bí mật". `UI.resetWho` (`ui.js:86`) đã tạo lại `UI.cf` nhưng đường này không chạy nó. Trang ghi "Ngày giờ sinh bạn nhập không được lưu" mà người kế tiếp vẫn thấy. (`/tmp/rv/ui6.cjs`)
3. **Hộp xác nhận cũ lưu dữ liệu AI của người trước vào ghi chú người sau.** Tab A: U1 mở phiên Hỏi AI có 1 lượt, bấm "Lưu vào ghi chú riêng" (hộp mở, chưa bấm). Tab B: đăng nhập U2. Tab A: bấm "Lưu ghi chú" trong hộp còn mở. Kết quả: `notes` của U2 có "Trả lời AI: câu hỏi riêng tư của Minh" kèm nguyên văn câu trả lời AI của U1 (`v-ai.js:97-103` dùng `me().id` ở thời điểm bấm, không so với `s.owner`). (`/tmp/rv/ui7.cjs`)
Hệ quả thứ tư cùng gốc: sau khi tab B đăng xuất, tab A vẫn mở được `UI.editing` của bình luận (xem T1).
Đề xuất: trong bộ nghe `storage`, so `session.uid/expired` trước và sau; nếu khác thì gọi `UI.resetWho()`, đóng mọi `dialog` do `UI.confirm` tạo, và để `UI.confirm` ghi lại uid lúc mở rồi từ chối chạy `cb` nếu uid đã đổi. Nên thêm ca kiểm hai tab vào `tests/`.
Đã thử và đạt (cùng một tab): đổi vai qua Khu thử nghiệm làm biến mất ô sửa, ô trả lời, biểu mẫu và kết quả lá số, bản nháp Minh không sang Lan.

### T1 · Không có `uid` thì bỏ qua kiểm tác giả (Trung bình)
`C.editComment(id, body, uid)` và `C.setCommentStatus(id, st, uid)` chỉ kiểm khi `uid !== undefined` (để Khu thử nghiệm gọi không `uid`). Hai chỗ gọi trong giao diện truyền `(C.user() || {}).id`, tức là `undefined` khi không có phiên, và như vậy tự tắt kiểm tra. Tái hiện: tab A đăng nhập Lan, bấm "Xóa" bình luận của Lan (hộp mở); tab B đăng xuất; tab A bấm "Xóa bình luận": `status` thành `deleted` khi `CAT.user()` là null. Tương tự, tab A đang sửa bình luận, tab B đăng xuất: ô sửa còn hiện (`v-core.js:106` không kiểm `mine`), "Lưu bản sửa" chạy với `uid` rỗng. API: `CAT.editComment(<bình luận của Lan>, 'xx', undefined)` trả `{}` và đổi nội dung. Ngoài tác động tới bình luận chính chủ, đây là lỗ thủng thiết kế "author-only". Đề xuất: giao diện luôn từ chối khi không có phiên; lab dùng hàm riêng; `render` chỉ vẽ ô sửa khi `mine`.

### T2 · Thiếu kiểm trạng thái ở `askClarify` và `reject` (Trung bình)
Tái hiện qua `window.CAT`: (a) U1 tạo yêu cầu rồi `CAT.withdraw(id)`; `CAT.askClarify('E1', id, 'x')` trả `{}` và trạng thái rút thành `lam_ro`. (b) Yêu cầu đã `da_chot` có lịch `da_xac_nhan`; `CAT.reject('E1', id, 'khac')` trả `{}`, yêu cầu thành `tu_choi` còn lịch vẫn `da_xac_nhan` (dữ liệu tự mâu thuẫn, khách nhận thông báo "chưa nhận được yêu cầu" trong khi lịch còn). Giao diện thường chỉ hiện nút đúng trạng thái, nhưng hai tab (một tab khách rút/chốt, tab chuyên gia còn mở trang cũ) đi qua đường này. `askClarify` nằm trong phạm vi đã đổi. Đề xuất: bắt buộc `status in ['cho_phan_hoi','de_nghi']` cho `askClarify` và `['cho_phan_hoi','lam_ro','de_nghi','de_nghi_het_han']` cho `reject`.

### T3 · Lỗi AI mất chữ gõ thêm ở "Giải thích/Ví dụ" (Trung bình)
`restoreQ` (`store.js:166`) chỉ khôi phục khi `intent === 'own'`. Với intent `explain` hoặc `example`, ô "Điều bạn muốn hỏi thêm (tùy chọn)" vẫn nhận chữ riêng (`aiAnswer` còn ghép "Bạn cũng hỏi thêm"). Tái hiện: `askAI(s, 'Điều tôi muốn hỏi thêm riêng', 'explain')`, bật `aiFailNext`, `finishAI`: lượt `loi`, `drafts.U1['ai:<s>:q']` là `undefined`, nhưng `t.note` nói "Câu hỏi của bạn vẫn còn trong ô nhập". Đúng cho `own` (đã thử: lỗi, thu hồi, hết lượt giữa chừng, nguồn bị thu hồi đều trả câu hỏi về ô nhập). Đề xuất: khôi phục khi `q` khác nhãn mặc định của intent, hoặc lưu `t.typed`.

### T4 · Chỗ giữ của đề nghị không còn mở vẫn khóa giờ (Trung bình)
`C.expertHolds` (`store.js:213`) lấy mọi đề nghị có `hold` chưa `done` và chưa hết hạn, không kiểm `o.status === 'mo'`. Tái hiện: U1 nhận đề nghị o, `holdOffer`; `CAT.withdraw(r)` (đề nghị thành `da_rut`); `freeSlotsFor('E1','PK1')` vẫn không có giờ đó (và giờ lệch 30 phút trong khung 60 phút). Khóa tới 15 phút; cùng đường với `reject` (`da_thay_the`) và `sendOffer` bản mới (`store.js:219`, đề nghị cũ thành `da_thay_the`; đọc mã, chưa chạy riêng hai nhánh này). Phần "giữ khóa giờ, gồm khoảng trống" đã đúng: giờ bị giữ, giờ chồng một phần và khoảng trống 60 phút đều bị loại; hai đề nghị cùng giờ, người thứ hai bị từ chối "Giờ này không còn khả dụng." Đề xuất: lọc `o.status === 'mo' && o.current`, hoặc xóa `hold` khi rút/thay/từ chối.

### T5 · Thư mục tài liệu (mục 9 của yêu cầu) (Trung bình)
Đã đạt: 9 tệp `CAT_*` và `phieu-quyet-dinh-review-10.md` trong `changes/lich-su-review/` trùng byte với `/tmp/docs_backup/changes/`; md5 `F-01` = `c0fa9d1d609bfe2d25ed24676f9ff1ad` và `requirements.md` = `83c87893b9ce8d293a0682b5e8ceea82` (cả hai không có trong danh sách khác); 42 trong 44 dòng bảng md5 khớp cả md5 cũ (với bản sao lưu) và md5 mới; không còn đường dẫn `changes/CAT_*` ở đâu trong `docs/` hay `prototype/`; các tệp khác bản sao lưu chỉ ở các chỗ đổi đường dẫn và các dòng bổ sung có nhãn (R28-N3/N8/N9, F11-40f). Không có hỏng chữ do viết lại.
Chưa đạt:
1. `features/F-11-dat-lich-ban-giao-thong-bao.md` md5 thực `6d3c4f35d560bc95f186aabf10026ad1`, bảng ghi `a9bbc9763a8076a5f53986622d5a3798`. `handover/goi-ban-giao-dev.md` thực `1f0aad6b48a941828916fc285d4ded63`, bảng ghi `c5399b183a1434ce32c0d3a40ca49610`. Hai tệp được sửa tiếp lúc 10:56, sau khi lập bảng lúc 10:53. Dòng G2 F-11 của `goi-ban-giao-dev.md` (dòng 19) nêu md5 `a9bbc976…`: sai. Chính tệp bảng nói "Chỉ đổi đường dẫn, không đổi nội dung" nên người đọc sẽ tin md5 này.
2. Lời "chỉ đổi đường dẫn" không đúng với: F-11 (thêm đoạn "Lý do khi không chốt được", tám điều kiện, ở ĐK 40), `goi-ban-giao-dev.md` (dòng D6 và phụ lục viết lại), `design/ux.md` (dòng chuyên gia bị tạm ngưng viết lại, **không có trong bảng md5**), `research/RS-05` (tách A2-001), `handover/phieu-trinh-D1.md`, `reviews/Review-13/05-so-quyet-dinh.md` (Q-10), `README.md`. Các phần thêm có nhãn nguồn, nhưng bảng md5 và câu mở đầu phải nói rõ "đường dẫn và bổ sung R28", và F-11 phải được ghi lại md5 sau cùng.
Đề xuất: tính lại bảng md5 bằng `md5sum` ngay trước khi chốt và thêm `design/ux.md`, `research/RS-05...`, `phieu-trinh-D1.md`, `05-so-quyet-dinh.md`, `README.md`.

### L1 · Bộ kiểm P06 trượt (Nhẹ)
`node tests/run-all.cjs`: 72/73 đạt; astro "480 giá trị, 24/24", booking 35/35. Trượt: `j4.cjs` "P06 chốt thất bại: tranh suất…". Chạy lại hai lần vẫn trượt (không phải chập chờn). Nguyên nhân: sau `LAB['sim-grab']` ô giờ đầu bị vô hiệu hóa (`offerCard` đã đổi), `p.click('input[name=slot] >> nth=0')` hết 30 giây. Hành vi mới là đúng (khách không còn chọn giờ đã mất); bài kiểm cần đổi sang ô thứ hai, và nên thêm ca "giờ bị vô hiệu hóa và có chữ trung tính". Tuyên bố "toàn bộ bộ kiểm đạt" không đúng ở thời điểm rà.

### L2 · Liên kết (Nhẹ)
Bộ quét `.md` dưới `docs/` (đường dẫn trong dấu huyền và liên kết markdown) tìm thấy:
- `changes/lich-su-review/CAT_Review_11_Bao_cao_tong_hop.md:46` còn `changes/phieu-quyet-dinh-review-10.md` (tệp đã chuyển; tệp này giữ nguyên byte nên không được sửa). Đây là tham chiếu hỏng duy nhất do việc chuyển.
- `reviews/R-26...md:7,32` và `test-data/km-va-d8-ca-kiem.md:7,138` viết `lich-su-review/CAT_Review_...` không có tiền tố `changes/`: đọc được nhưng không phải đường dẫn đúng so với gốc `docs/`.
- Các đích thiếu khác (`CAT_Test_Pack_02/...`, `errata/mau-bang-chung...`, `_templates/...`, `uploads/Cat/...`) có từ trước, không do đợt chuyển (không có trong bản sao lưu cũng thiếu).

### L3 · Chuyên gia ngừng nhận vẫn gửi đề nghị (Nhẹ)
Khi `E1.active = false`, `tick` đã hủy hiệu lực yêu cầu chưa có đề nghị (đúng: `het_hieu_luc`, đã thử) và gắn `needsHandling` cho lịch đã xác nhận (đúng; đảo lại khi nhận lại). Nhưng yêu cầu đang `de_nghi` vẫn mở và `CAT.sendOffer('E1', r, …)` thành công. `freeSlotsFor` đặt cứng `active: true`. Khách nhận đề nghị rồi chốt bị chặn "Chuyên gia hiện chưa nhận lịch mới." Nên chặn ở `sendOffer`.

### L4 · `payHold` (Nhẹ)
`store.js:259` đặt `hold.done = 'tra'` và xóa `hold` trước khi `confirmOffer` kiểm đề nghị còn mở. Với đề nghị đã rút: trả lỗi `de_nghi_cu`, nhưng chỗ giữ đã mất và "đã trả" không có lịch. Bản 0 đồng nên chưa gây hại; khi có phí giả lập thì cần kiểm trước.

### L5 · `B.metrics` (kết quả tính tay và biên)
Tính tay mười yêu cầu Y01–Y10 của F-14 ĐK 26 và mục 4a:
- Chờ phản hồi: mẫu (1,2,3,4,6,8,20), n=7, trung vị là số thứ 4 = **4**; P90: vị trí làm tròn lên của 0,9×7 = 6,3 là 7, giá trị **20**; 1 hết hạn, 1 rút, 1 chưa phản hồi. Khớp.
- Lượt trao đổi: (2,4,2,4) → trung vị (2+4)/2 = **3**; 6 yêu cầu không chốt. Khớp.
- Mất giờ: 1 tranh chỗ / 7 yêu cầu có thử = **14%**; hết hạn 1, hết tải 1 tách riêng. Khớp.
- Bỏ giữ chỗ: lượt giữ kết thúc: Y01 trả, Y02 trả, Y04 hết hạn, Y04 bỏ = 4, bỏ giữ = 2 → **50%**, 1 chờ đối soát riêng. Khớp.
- Hủy quá tải: **1** (Y02; từ chối của Y07 không tính). Khớp.
Biên đã thử: mẫu số 0 trả `null` (không 0%); P90 dùng `ceil(0.9n)` khớp `ceil(9n/10)` với n từ 1 đến 2000 (không lỗi số thực); đồng hạng đúng; gói 0 đồng ("không áp dụng") đúng khi mọi yêu cầu `free`, hỗn hợp thì loại yêu cầu miễn phí khỏi mẫu. Sai lệch nhỏ: `B.metrics([])` trả `boGiu: 'khong_ap_dung'` (vì `every` rỗng là true) thay vì "chưa có dữ liệu"; `luot.median` thành `null` âm thầm nếu thiếu `exchanges`; `huyQuaTai` đếm yêu cầu có cờ, không đếm lịch duy nhất như ĐK 26 (mỗi yêu cầu một lịch nên hiện trùng). Hàm chưa nối vào giao diện (DL-L32 vẫn "Chưa"), chỉ chạy trong `booking.test.cjs`; đầu vào do người gọi tự gán sẵn `respondH/settled/exchanges`, nên phép đếm lượt trao đổi chưa được kiểm từ sự kiện thật.

### L6, L7
L6: `reset-all` gọi `C.reset('all')` (phiên về khách) mà không gọi `onWho`; chỉ `UI.cf.res = null` được xóa nên ngày và tên đã nhập còn trong biểu mẫu cho khách. L7: `finishAI` không kiểm lại `budgetPaused` (lượt đã gửi vẫn được trả lời sau khi bật tạm dừng); chấp nhận được nếu coi lượt đã nhận là đã nhận, nên ghi vào đặc tả.

## 3. Đã kiểm và đạt (không có lỗi)

1. **Cùng tab:** đổi vai qua Khu thử nghiệm, đăng nhập, đăng xuất, hết phiên đều xóa ô sửa, ô trả lời, lỗi, biểu mẫu lá số; bản nháp theo từng người, không chép chéo.
2. **Tham số URL:** chạy mọi tuyến (35) × 4 vai (khách, U1, E1, A1) × 5 mẫu tấn công (`"><img onerror>`, `'><svg onload>`, `javascript:`, dạng đã mã hóa, đóng `textarea`) ở phần đường dẫn và ở 12 tên tham số (`ve, c, tu, goi, q, r, from, a, tab, id, p, s`): không có thực thi mã, không có HTML thô trong `#app`, không lỗi JS. `tuId` dùng `/^n\d+$/` (JS `$` không chấp nhận xuống dòng cuối); `goi` chỉ nhận mã nằm trong gói của chuyên gia; `c` chỉ nhận `^c\d+$`; `ve` chỉ gán vào `location.hash` (không mở lối ra ngoài, tệ nhất là về trang "Không mở được trang này"); `q` được `esc`. Xem ghi chú trang người khác: U2 vào `#/lich-hen/<của U1>`, `#/hoi-ai/<của U1>`, `#/ho-so/ghi-chu/<của U1>`, chuyên gia khác vào `#/cg/yeu-cau/<của E1>`: đều trang trung tính, không rò.
3. **UI.confirm:** tám nơi gọi (`v-ai.js:97,146,170`, `v-book.js:122,136`, `v-core.js:146,147,174`, `lab.js:58,59`) đọc ô nhập đúng vì `cb` chạy trước `d.remove()`; không bắn đúp (nút bị gỡ khi chạy; `cb` ném lỗi vẫn gỡ hộp nhờ `finally`); Esc gỡ hộp và không gọi `cb`. Điểm yếu duy nhất nằm ở N1 (hộp sống qua đổi người).
4. **Đặt lịch:** `askClarify` không hết hạn 24 giờ trong `lam_ro` (hạn làm rõ = 12 giờ hoặc `respondDue` nếu sớm hơn, đã thử 13 giờ → `het_han` đúng hạn làm rõ), `clarifyDue <= respondDue`; `sendOffer` sau `de_nghi_het_han` chạy, đề nghị cũ thành không hiện hành; yêu cầu chưa có đề nghị thành `het_hieu_luc` khi chuyên gia ngừng nhận; lịch đã xác nhận có `needsHandling` rồi gỡ khi nhận lại; `dp-assign` giao vụ cho `k.expert` (chuyên gia của lịch); cửa sổ làm rõ sau bàn giao dùng `max(delivered.at)` (`v-book.js:113`); ô giờ bị mất bị vô hiệu hóa ở `offerCard` (xác nhận trên giao diện).
5. **AI:** hạn mức trừ lượt đang chờ khi hỏi (9 lượt dùng, hai phiên cùng hỏi: phiên thứ hai bị chặn), kiểm lại khi kết thúc; `restoreQ` đúng cho lỗi, thu hồi, nguồn bị thu hồi (trừ T3); tên phiên không còn dấu nháy (quét mọi phiên, 0 tên có `"`, `“`, `”`, `'`).
6. **Cộng đồng:** trùng lặp chỉ so với bài/bình luận còn `live` trong 10 phút (bài đã xóa đăng lại được; bình luận trùng sau 11 phút được tạo); `addComment` từ chối khi bài hoặc bình luận cha không còn `live` và giữ bản nháp; xóa bởi tác giả xóa sạch `body` và `hist`, tìm chuỗi cũ trong toàn bộ `state` không còn; ghi chú và phiên AI của người khác bị che; người khác không xóa được (trừ T1). Liên kết `?c=` chỉ sinh từ `rs.c.post` và `rs.c.id` nội bộ.
7. **Lá số:** nhãn "Thử nghiệm" có ở mọi thẻ luận giải (kể cả thẻ tổng hợp hai yếu tố và thẻ thần số học); cảnh báo `ascNearSignEdge` (< 0,5° sát biên cung) có trong mã; xác thực ngày dùng giờ Việt Nam: 01:00 ngày 23/12 VN, `23/12` ngày sinh vào 08:00 bị từ chối là "tương lai" và `24/12` bị từ chối, `22/12` được, 29/02/2027 bị từ chối, 29/02/2024 được, 31/12/1975 bị từ chối.

## 4. Chưa kiểm được

- Cuộn tới đầu kết quả lá số và tiêu điểm bàn phím (chỉ đọc mã `UI.focusStart`; không đo cuộn thật).
- Cảnh báo `ascNearSignEdge` trên giao diện (chưa tìm được giờ/địa điểm cho ASC cách biên < 0,5°).
- Nhãn "lá số đã lưu" ở Hồ sơ: chỉ đọc mã (`v-ai.js:163`).
- Hai nhánh T4 còn lại (`reject`, `sendOffer` bản mới) chỉ suy từ mã.
- Hành vi trình duyệt khác Chromium (Firefox, Safari): sự kiện `change` khi ô đang giữ tiêu điểm bị gỡ (N1.1) có thể khác.
- Đồng hồ thử qua nửa đêm VN trong lượt AI đang chờ (đọc mã: tính vào ngày kết thúc).
- Ca kiểm A11y/độ tương phản sau thay đổi (chạy `a11y.cjs` đạt 6/6 nhưng không xem ảnh).
- Liên kết trong tệp ngoài `.md` (ảnh, JSON) trong `docs/`.

## 5. Ghi chú về lần chạy

Người rà chạy `tests/run-all.cjs` đúng như lệnh của dự án; lệnh này **ghi đè `tests/ket-qua-r13.json`** (nay ghi 72/73, thời điểm 11:01 UTC ngày 22/12/2026, kể cả `j4` trượt). Bản cũ không có sao lưu nên không khôi phục được; nội dung hiện tại là kết quả thật của lần chạy này. Mọi tệp khác của dự án không bị sửa; kịch bản thử ở `/tmp/rv`.

---
## Cập nhật xử lý sau R-30 (22/12/2026, agent thực hiện, không phải người rà)

| Mã | Tình trạng | Kiểm lại |
|---|---|---|
| N1 (storage rò trạng thái) | Đã sửa: tab khác đổi người thì xóa trạng thái giao diện và đóng hộp thoại đang mở | `tests/j7.cjs` (hai tab) |
| T1 (uid undefined) | Đã sửa: giao diện luôn truyền định danh; khách không còn sửa/xóa được | `j7` |
| T2 (askClarify, reject không kiểm trạng thái) | Đã sửa | `j7` |
| T3 (restoreQ chỉ ý định "own") | Đã sửa: khôi phục mọi câu người dùng tự gõ | `j7` |
| T4 (chỗ giữ của đề nghị đã rút vẫn khóa giờ) | Đã sửa (chỉ đề nghị đang mở và hiện hành) | `j7` |
| T5 (bảng md5, lời "chỉ đổi đường dẫn") | Đã sửa: bảng tính lại từ bản sao lưu, cột phân loại có thêm nội dung | `handover/md5-doi-lien-ket-2026-12-22.md` |
| Nhẹ: j4 trượt | Đã sửa bài kiểm cho đúng hành vi mới (giờ bị tranh mất vô hiệu ngay) | `j4` 7/7 |
| Nhẹ: ngừng nhận vẫn gửi đề nghị; Đặt lại tất cả không xóa trạng thái; finishAI không kiểm lại tạm dừng ngân sách; hai chỗ thiếu tiền tố `changes/` | Đã sửa | |
| Nhẹ: payHold hủy chỗ giữ trước khi kiểm đề nghị; `B.metrics([])` trả "không áp dụng" cho chỉ số 4 | **Chưa sửa** (chưa nối giao diện; ghi nhận) | |
| Dẫn chiếu cũ trong `CAT_Review_11_Bao_cao_tong_hop.md` dòng 46 | Giữ nguyên chữ lịch sử, ghi chú ở bảng md5 | |

Chưa có lượt rà độc lập thứ ba.

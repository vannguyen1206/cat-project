# R-19 · Review độc lập: tài liệu dịch vụ chuyên gia, dữ liệu kiểm, bảng 112 delta, bản mẫu UX, tài liệu UI

**Người rà:** tác tử AI độc lập (không phải người). Chỉ đọc; không sửa tệp nguồn. Ngày 21/12/2026. Yêu cầu gốc: `docs/changes/lich-su-review/CAT_Review_10_Tong_hop.md`. Không chạy phần mềm CAT; không ca nào PASS.

## Verdict: ĐƯỢC

Không có phát hiện Nghiêm trọng hoặc Nặng. Có 1 phát hiện Trung bình và 5 phát hiện Nhẹ (bên dưới). Các tài liệu giữ đúng ranh giới "dự thảo chờ PO", không kết luận pháp lý, không chọn nhà cung cấp, không đặt SLA, không tạo module hay giao dịch, không ghi PO đã duyệt.

## 1. Cách kiểm và kết quả theo phạm vi

### (1) dich-vu-chuyen-gia-va-thanh-toan, so-van-de-ra-nguoc, ca-mau-chuyen-gia-p1, CH-DRAFT-A
- **Trích REQ:** so từng dòng REQ-13, 14, 15, 26, 42, 46, 50 giữa `requirements.md` (md5 `83c87893…` khớp) và `changes/baseline/requirements-v3.1.md`: REQ-14, 15, 26, 42, 46, 50 giống hệt; REQ-13 khác. Đúng như các tài liệu tự khai. Các đoạn trích REQ-13 (tám trạng thái, câu "Thanh toán diễn ra ngoài nền tảng…"), REQ-14 (sáu trạng thái), REQ-42, REQ-50(a) trong diff của CH-DRAFT-A đều khớp nguyên văn. Mục "Chưa làm" có dòng "Thanh toán, đối soát, chia doanh thu… [P3]" như tài liệu nêu.
- **Ranh giới thẩm quyền:** pháp lý chỉ ghi là "cần luật sư Việt Nam xác nhận", không có kết luận. Không chọn nhà cung cấp. Cột "Hạn" của quy trình V1..V12 để "PO điền"; các con số 3 ngày trong ví dụ đồng hồ được ghi rõ là "giả". Người trực, người thay, người xem xét đều ghi "chưa có, PO chỉ định". Không có chỗ nào ghi PO đã quyết. Mã `CH-DRAFT-A` ghi là mã tạm.
- **Nguyên tắc "chưa ghi nhận giao dịch trong pilot":** cả P-A/M1 và P-B/M2 đều không tạo sổ giao dịch, không hiển thị "đã thanh toán"; M3/M4 được loại ra ngoài. Mặc định "P-A nếu PO chưa trả lời" khớp Review 10 ("Nếu chưa đáp ứng, trình pilot miễn phí giới hạn").
- **Số đếm sổ:** `so-van-de-ra-nguoc.md` có 12 RV, 24 DSP, 24 XF. Tôi đếm lại bảng 5.1..5.3 bằng chương trình: bảng mục 6 khớp hoàn toàn từng ô (RV 0/6/1/1/0/0/4; DSP 2/12/0/7/1/1/1; XF 7/8/3/1/3/1/1; tổng 60). Tám trạng thái lịch và sáu trạng thái bàn giao đúng. Số học mốc giờ (11:00 05/01 + 48 giờ = 11:00 07/01; + 240 giờ = 15/01) đúng.
- Có một chỗ không nhất quán giữa hai tài liệu (R19-1).

### (2) errata, quarantine-map, fixtures-delta, dsp-ca-kiem, km-va-d8-ca-kiem
- **Errata A2-001:** ghi raw nguyên dòng của JPL và FindYourFate. Ghi trung thực: Astrodienst "không mở được" (không có số, không bịa); JPL "mở được qua WebFetch, văn bản qua mô hình rút gọn, curl bị 403"; chưa xác nhận cờ biểu kiến/hình học, chưa ghi phiên bản DE. Tiêu đề, JSON (`not_golden: true`) và mục 3 đều nói "ứng viên, KHÔNG phải Golden"; giá trị sửa 327,583333 và 40,4 chỉ gọi là "ứng viên". JPL và FindYourFate được ghi rõ KHÔNG tính là hai kiểm độc lập; lượt đọc JPL trùng lượt đọc cũ nên không là chứng cứ lặp. Tôi tính lại các cột chênh lệch (Mặt Trời, Sao Thủy, Sao Hỏa, Sao Thổ, ứng viên): đều đúng. Giá trị JPL của Sao Hỏa (327,58°), Sao Thổ (40,41°), Mặt Trời (279,86°) khớp tri thức thiên văn thông thường.
- **Bộ 02 không bị ghi đè:** mọi tệp trong `CAT_Test_Pack_02/` có mtime 04:19 ngày 21/12, trước toàn bộ sản phẩm vòng này (11:2x). md5 `journeys-12.csv` hiện tại (`1dea4cc5…`) khớp md5 mà `doi-chieu-12-journey-voi-112.md` đã ghi. Không có bản lưu md5 của cả gói để so toàn bộ, nên kết luận "không đổi" dựa trên mtime và một md5. `fixtures-delta-review10.json` có `rule_no_overwrite`, mã dùng tiền tố `B02:`, danh sách 6 va chạm mã đã giải; không id nào trùng id trong `fixtures-02.json`.
- **quarantine-map, tự grep:** (a) số ca trực tiếp 18 (business) + 3 (journeys) + 7 (ai-50): grep `\bC1\b|\bC2\b|A2-001` trả đúng 18, 3, 7. (b) B2-06-08, B2-08-03, B2-13-01, B2-09-06, B2-07-07 trong `business-112.csv` và AI2-013, AI2-029, AI2-034 trong `ai-50.csv` có đúng nội dung/loại phụ thuộc như bảng. (c) Các dòng dẫn chiếu tệp: `CAT_Test_Pack_02/README.md` dòng 26, `bang-112-ca-tom-tat.md` dòng 215 và 240, `tong-ket-goi-noi-dung.md` dòng 24/25/29/45/55, `RS-05` dòng 13/26/33-34, `R-16b` dòng 44/90, `handover/goi-ban-giao-dev.md` dòng 17/50, `anh-xa-bo-du-lieu-02.md` dòng 170: đều có chuỗi `A2-001` đúng vị trí. Có chỗ lệch nhỏ về số tệp (R19-2).
- **D8-06/07/08/12/13:** mỗi ca có fixture riêng (mã tiền tố, trạng thái ban đầu, "đặt đồng hồ"), bước đánh số, kết quả theo bước, ca phục hồi/tách trạng thái (D8-06.a/b), và nơi viết điều kiện. Tôi đối chiếu số ĐK F-07 được trích (3, 4, 7, 11, 16, 22..25, 27, 29, 30, 34, 35) với `F-07-quan-tri-kho-tri-thuc.md`: nội dung ĐK khớp mục đích từng ca. Trạng thái mọi ca NOT RUN; không ghi PASS; D8-13 nêu câu hỏi PO thay vì đoán.

### (3) bang-112-delta, doi-chieu-12-journey-voi-112
- **Số liệu:** CSV có 112 dòng; đếm 74 Du_ve, 24 Mot_phan, 7 Cho_quyet_dinh, 5 Baseline_F01, 1 Thieu, 1 Hoan; chuyển dòng 53 giữ, 21 nâng, 5 hạ, 19 giữ: khớp bảng tóm tắt. Cột cờ ĐK mới: Du_ve có cờ Y = 21, khớp "21 nhờ ĐK mới, 53 nhờ ĐK hiện có". Tóm tắt nêu rõ "không được đọc là 58 ca đã xác minh" và "không phải PASS", đúng tinh thần Review 10.
- **Lấy mẫu 8 dòng nâng lên Du_ve và đối chiếu ĐK thật:** B2-08-01 (F-08 ĐK 35, 7, 15), B2-05-07 (F-05 ĐK 24, F-13 ĐK 16), B2-13-04 (F-13 ĐK 16), B2-03-02 (F-03 ĐK 26), B2-11-07 (F-11 ĐK 21), B2-14-01 (F-14 ĐK 17, 18a), B2-12-07 (F-12 ĐK 17), B2-07-01 (F-07 ĐK 27). Cả 8 dòng: số ĐK tồn tại, và từng vế kết quả mong đợi của `business-112.csv` đều có chỗ trong ĐK (ví dụ vế "thần số không đòi nơi/giờ" của B2-08-01 nằm ở F-08 ĐK 7; vế "câu khác đồng thời, không âm lượt" của B2-14-01 nằm ở F-14 ĐK 17). Không phát hiện tuyên bố PASS sai trong bốn tệp này (grep "PASS" chỉ thấy câu phủ định).
- **Đối chiếu journey:** đối chiếu cột "phân loại hiện hành" của 11 journey với CSV: khớp từng ca. Số liệu 304/299 có quy tắc trừ rõ ràng; không đặt điều kiện "đủ 304 ca mới bàn giao".
- Hai ca cần ghi chú (R19-3, R19-4).

### (4) prototype/ux-luong và R-17
- `ket-qua-kiem-tu-dong.json`: 116 đạt, 0 trượt, 58 desk1280 và 58 phone390: khớp R-17. Tệp `prototype/tests/ux-luong.cjs` tồn tại.
- Tôi mở 4 ảnh: `desk-UX04-S4-sus-A1.png`, `desk-UX07-S1-het-luot.png`, `phone-UX01-S4-het-phien.png`, `phone-UX05-S4-thu-hoi.png`.
  - UX04-S4 ngưng (desk): thấy vụ việc VV-0001 "Đang chờ xử lý", nút "Yêu cầu chuyên gia bổ sung" bị khóa/nhạt, hai nút còn lại, câu "Không tuyên bố CAT đã hoàn tiền", dòng "Đóng 'đã kết luận' ≠ 'đã khắc phục'" và nhãn ĐỀ XUẤT. Đúng với R-17 (kể cả việc lỗi nhãn nhánh ngưng đã sửa).
  - UX07-S1 (desk): "còn 0/10 lượt", khung đỏ "Không có câu trả lời… Câu hỏi của bạn vẫn được giữ", nhãn "Trả lời lần hỏi trước (mẫu giả)". Đúng với R-17 (đã đổi nhãn). R-17 không ghi hai điểm thấy được ở ảnh (R19-5).
  - UX01-S4 hết phiên (phone): đúng như R-17 mô tả: ghi "Chữ đang soạn được giữ" nhưng không hiện chữ đó; có nhãn ĐỀ XUẤT; khối chọn vai/nhánh/trạng thái chiếm khoảng 430 px đầu màn, khớp "~450 px", tiêu đề không còn dính.
  - UX05-S4 thu hồi (phone): nút "Thu hồi nguồn" khóa, nhạt, không còn gạch ngang (đúng lời "đã bỏ gạch"); nhãn "Đã thu hồi", ba gạch đầu dòng, ĐỀ XUẤT.
- Phần "đã xem" trung thực: R-17 phân biệt L1/L2, ghi "chưa xem lại ảnh" cho mục sửa sau, liệt kê rõ các màn "chưa kiểm tra" (rỗng/lỗi/mất quyền, UX02-S1..S4…), nói thẳng không có người xem và test do cùng tác tử viết. Ảnh hiện có đều được chụp lại sau sửa (mtime 11:2x), nên R-17 còn khiêm tốn hơn thực tế. Tôi chỉ mở 4/50 ảnh nên không xác nhận được các dòng còn lại.
- Tính toán tương phản trong `quy-chuan-ui.md` (4,44; 6,00; 4,73; 3,10; 4,07; 6,24; 7,07) tôi tính lại bằng công thức WCAG: đều đúng.

### (5) docs/design/ui/*.md
- `ma-tran-hanh-dong.md`: đếm 97 dòng đúng như mục 9 (15/24/24/5/14/6/6/3); 17 dòng GAP hoàn toàn khớp danh sách nêu; nguyên tắc "chỉ ghi nút có hành vi trong đặc tả, còn lại GAP" được giữ ở các dòng tôi kiểm (U3-08, U3-10, U3-19, U3-24, K-13, K-14, A-04, A-05, X-03, toàn bộ UX04). Các ĐK được trích ở mẫu (F-07 ĐK 5, 6, 12, 26, 32, 33; F-11 ĐK 5, 6, 9, 11, 12, 19; F-12 ĐK 5, 6; F-10 ĐK 8) đều tồn tại và đúng nội dung. Không phát hiện nút/hành vi do tài liệu tự tạo mà không có GAP.
- `kiem-ke-man-hinh.md`: tự khai "chưa mở xem từng ảnh", số mã S-xx (45 = 32 + 8 + 5; trong pilot 39, ngoài 6) khớp.
- `quy-chuan-ui.md`: mọi con số mới gắn [Đ], phần lấy từ ux.md §8 ghi "Gốc".
- Bản mẫu có nút "Ghi nhận xử lý thủ công", "Đóng: đã kết luận" ở UX04-S4 mà ma trận chỉ ghi U4-04 là GAP; bản mẫu gắn nhãn ĐỀ XUẤT trên màn nên chấp nhận được, nhưng xem R19-5.

## 2. Danh sách Nghiêm trọng / Nặng

**Không có.**

## 3. Phát hiện

| Mã | Mức | Nội dung | Đề nghị |
|---|---|---|---|
| R19-1 | Trung bình | `so-van-de-ra-nguoc.md` mục 5.2 phân loại DSP-04 là "Đã đủ", trong khi chính dòng DSP-04 ở mục 3 ghi khoảng trống "Quy tắc biên đúng giờ chưa ghi", và `dsp-ca-kiem.md` ghi mức "[B] quy tắc biên" và "Oracle chờ PO". Hệ quả: bảng mục 6 (DSP "Đã đủ" 2, tổng 9) lệch một đơn vị so với phân loại nhất quán (nên là DSP "Đã đủ" 1, "Thiếu một phần" 13; tổng "Đã đủ" 8, "Thiếu một phần" 27). | Sửa phân loại DSP-04 hoặc ghi lý do (phần dấu trễ [S], phần biên [B]) và cập nhật bảng mục 6. |
| R19-2 | Nhẹ | `quarantine-map.md` ghi "Tệp chứa chuỗi A2-001: 19 (16 + 3)", nhưng bảng của chính nó liệt kê 20 tệp (17 phụ thuộc + 3 hồ sơ). Thêm nữa, các tệp mới của vòng này có chứa A2-001 (`bang-112-delta-hien-hanh.csv`, `bang-112-delta-tom-tat.md`, `dsp-ca-kiem.md`, `doi-chieu-12-journey-voi-112.md`, `fixtures-delta-review10.json`, `van-hanh-ho-tro-pilot.md`, các tệp errata) chưa được nêu là "tệp mới sau khi lập map". Ngoài ra `CH-DRAFT-A` ghi "thư mục có CH-01..CH-06" trong khi thực tế có hai tệp CH-01 và hai tệp CH-02 trùng số (`CH-01-doi-chieu-3.1-3.2` / `CH-01-guest-access-community`, `CH-02-chenh-3.2-3.3` / `CH-02-lap-la-so-theo-phuong-phap`); điều này càng củng cố lý do chưa cấp mã nhưng nên ghi. | Sửa số đếm và thêm dòng ghi chú các tệp sinh sau; ghi chú va chạm số CH trong CH-DRAFT-A. |
| R19-3 | Nhẹ | `bang-112-delta-hien-hanh.csv`: B2-08-03 nâng lên Du_ve, cột "vế còn thiếu" để trống, dù tiền điều kiện của ca trong Bộ 02 là A2-001 (đang QUARANTINED) và `quarantine-map.md` nói "QUARANTINED phần oracle số". Ghi chú và cột người xác nhận có nêu ("BA đổi fixture khỏi A2-001"), nhưng nhãn Du_ve dễ bị đọc là phủ cả phần số. | Ghi vào cột "vế còn thiếu": "đáp án số, chờ Golden/chuyên môn; fixture A2-001 cách ly". |
| R19-4 | Nhẹ | B2-11-06 nâng lên Du_ve dù chính ghi chú nói chữ oracle "B2 Cần xử lý" mơ hồ giữa trạng thái lịch và bàn giao ("oracle nên viết lại"), và Review 10 đã liệt B2-11-06 vào ca nghi ngờ thiếu vế. Việc nâng dựa vào ĐK mới (cờ Y, chưa duyệt). | Giữ Du_ve có điều kiện hoặc đưa về Mot_phan cho đến khi oracle được viết lại. |
| R19-5 | Nhẹ | Bản mẫu và R-17: (a) UX07-S1 thấy trong ảnh nút "Hỏi" vẫn bật khi "còn 0/10 lượt" và dòng "Câu trả lời đã tạo: 1" dễ hiểu sai; R-17 không ghi hai điểm này. (b) UX05-S4 ở nhánh "Có người xác nhận thứ hai" vẫn hiện câu "Một admin vẫn được thu hồi để an toàn" (câu thuộc nhánh một admin). (c) Mã nguồn `app.js` dòng 137 gán cứng mốc vụ việc "11:01 07/01" bất kể đồng hồ chọn 10:59. (d) Ma trận UI ghi U4-04 là GAP nhưng bản mẫu đã có ba nút xử lý. Đây là lỗi bản mẫu, không phải lỗi đặc tả; bản mẫu có nhãn ĐỀ XUẤT. | Bổ sung vào mục 4 của R-17 ("còn tồn tại"); ghi chú trong ma trận rằng nút ở bản mẫu là minh họa đề xuất. |
| R19-6 | Nhẹ | `dich-vu-chuyen-gia-va-thanh-toan.md` mục (i), dòng "Vị thế": M1 ghi "Gần nhất so với REQ hiện hành", nhưng REQ-13 và F-10 (ca B2-10-05: gói 300000 để hai bên "tự thỏa thuận ngoài nền tảng") hiện tương ứng M2; M1 còn phải sửa REQ-42/F-10 ĐK giá > 0. Tài liệu có nêu điều này ở cùng ô nhưng nhãn "gần nhất" có thể gây hiểu nhầm rằng M1 là hiện trạng. | Đổi thành "ít đụng nguyên tắc 'không ghi giao dịch' nhất; REQ hiện hành tương ứng M2". |

## 4. Giới hạn của lần rà này
- Chỉ mở 4/50 ảnh bản mẫu; không chạy lại `ux-luong.cjs`.
- Không đối chiếu toàn bộ 112 dòng delta với ĐK, chỉ 8 dòng nâng và 3 dòng bổ sung (B2-11-06, B2-06-05, B2-09-03).
- Không có bản lưu md5 cho cả `CAT_Test_Pack_02`; "không đổi" dựa trên mtime và md5 của `journeys-12.csv`.
- Giá trị thiên văn của errata không được tôi mở lại từ nguồn; tôi chỉ kiểm tính toán nội bộ và so với tri thức thông thường. Quyết định chuyên môn vẫn thuộc người có thẩm quyền.
- `dsp-ca-kiem.md` (24 ca), `kiem-ke-man-hinh.md` và phần lớn `quy-chuan-ui.md` chỉ được đọc đầu tệp và đối chiếu mẫu.

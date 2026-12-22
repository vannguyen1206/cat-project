# R-20 · Rà độc lập các thay đổi sau R-18 và tài liệu Review 11

**Người lập:** reviewer AI độc lập (chưa tham gia viết). Không phải duyệt của PO. Chỉ đọc; không sửa tệp nguồn, không commit, không gọi dịch vụ ngoài. Ngày 2026-12-21. Gốc: `/mnt/project-files/cat-design/docs/` (và `prototype/`). Chưa chạy phần mềm thật; mọi ca nghiệp vụ vẫn NOT RUN. Bài kiểm giao diện ở mục 4 chạy trên **bản sao tạm** ngoài kho (`/tmp`), không ghi đè tệp trong kho.

## Kết luận: **CẦN SỬA**
Có **1 lỗi Nặng** (R20-01), không có Nghiêm trọng. Có 9 Trung bình và 7 Nhẹ. Ba lỗi Nặng của R-18 (R18-01..03) đã hết mức Nặng; còn tàn dư Trung bình ở R18-01 và R18-10 (xem R20-02, R20-03). Mọi số liệu cần đối chiếu đều khớp, trừ hai chỗ lỗi thời ghi ở R20-07 và R20-N3.

## 1. Kiểm ba lỗi Nặng R-18

| Mã | Kết quả | Bằng chứng |
|---|---|---|
| R18-01 (F-12 ĐK 19 / T7) | Hết mức Nặng; **còn tàn dư** (R20-02) | Chữ "xuất" đã bỏ; ĐK 19 mang [B]; Hành động nêu "nếu và khi PO chọn đường", dẫn F-13 "Không bao gồm", F-05 ĐK 25, F-12 ĐK 13, F-13 ĐK 18 (`F-12:108`). T7 ghi "chỉ khi PO đã chọn đường; hiện chưa có" (`F-12:101`). Nhưng phần **Kết quả** của ĐK 19 vẫn viết không điều kiện "**gửi được** yêu cầu xử lý dữ liệu của chính mình" (`F-12:108`), và mục 8 cũ vẫn viết "Vẫn có lối yêu cầu xử lý quyền dữ liệu cá nhân... sau xác minh" không điều kiện (`F-12:76`). |
| R18-02 (F-09 ĐK 22, F-02 ĐK 49) | **Đã hết lỗi** (còn Nhẹ R20-N5) | F-09 ĐK 22 tách rõ: vế hỏi tiếp và nội dung gói gửi AI là [B] chờ CH-03; Đối chiếu, Tổng quan, câu nháp, không tự gửi là [S] (`F-09`, ĐK 22, mục "Bổ sung Review 10"). F-02 ĐK 49 có cùng cách tách (`F-02:277`). Phần phụ thuộc CH-03 không còn gắn [S]. |
| R18-03 (F-13 ĐK 17 "đã được PO duyệt riêng") | **Đã hết lỗi** | `F-13:88`: "ngoại lệ **nếu và khi PO duyệt** (mục 12 còn chờ PO; chưa duyệt thì không có ngoại lệ nào)"; vế hiển thị chi tiết gắn [B]. Cũng đã sửa R18-06: F-13 ĐK 15 nay dẫn "ĐK 5 của F-13 và ĐK 28 của F-02" (`F-13:86`). |

Mâu thuẫn mới với F-04 ĐK 29 / F-10 ĐK 19 / F-07 ĐK 4: **không có**. F-04 ĐK 29 (`F-04:127`) và F-10 ĐK 19 (`F-10:94`) cùng ghi chưa chọn thì áp F-10 ĐK 9 (không nhận phản hồi mới); phần chắc chắn chung ("không nhãn vai chuyên gia, không quyền/hồ sơ/lịch mới") nhất quán; F-10 ĐK 19 chỉ còn vế phản hồi mới gắn [B]. F-07 ĐK 4 nay đọc kèm ĐK 27, 34, 37 và nhất quán với ĐK 34 câu cuối.

## 2. Phân tách F-07 bản 7 so với bản 6 (đã so từng dòng)
Tôi tìm được bản 6 tại `/tmp/F-07-ban6-final.md`, `md5sum` = `a301ec21c26a7c57b275ea8fd28b94a0` (khớp). `diff` với bản hiện tại (md5 `cdc15006fd0f6f5edb0a27f2e2a5fe97`, khớp `handover/goi-ban-giao-dev.md:21`) chỉ có **4 chỗ khác**:
1. Dòng 3 (đầu tệp): thêm câu "bản 7 = bản 6 + ĐK 36–37...".
2. ĐK 4 (dòng 54): thêm "(đọc kèm **ĐK 27, 34, 37**: kênh mà bản mới không được phép thì dừng, không quay về bản cũ)".
3. ĐK 36 và 37 mới (dòng 88-89), kể cả 36(d).
4. Dòng 119: thêm mục kiểm "Rà delta bản 7 (ĐK 36–37): xem R-18".

Mọi thứ khác (ĐK 0–35, ví dụ, bảng thông tin, mục Quyết định) **giống hệt bản 6**. Không có chữ "đã duyệt/PO đã" nào sai trong phần mới: ĐK 37 ghi "chờ PO xác nhận", ĐK 36–37 mang [Đ], mục Duyệt ghi "chưa".

### R20-01 · **Nặng** · ĐK 36(d) mâu thuẫn trực tiếp với ĐK 3, ĐK 22, ĐK 25 và Ví dụ kb-004 (phần kế thừa bản 6) mà không có câu xác định cái nào thắng
- **Vị trí:** `F-07:88` (ĐK 36(d)) so với `F-07:53` (ĐK 3), `F-07:72` (ĐK 22), `F-07:22` (Ví dụ), `F-07:50` (ĐK 0), `F-07:75` (ĐK 25).
- **Trích:** ĐK 36(d): "Chưa có danh mục A được PO duyệt thì mặc định chặt: **mọi bài A giữ nháp** cho tới khi có người rà phân loại". ĐK 3: "**Nhóm A: có thể công bố** khi đủ nguồn, quyền, nhãn, kiểm riêng tư" và pilot một quản trị viên "tự duyệt biên tập". Ví dụ: "kb-004 (nhóm A)... An tự duyệt biên tập... thành v1 đã duyệt". ĐK 22: "nhật ký ghi... 'tự duyệt biên tập' nếu là bài nhóm A".
- **Lý do:** cùng tình huống (một quản trị viên, bài nhóm A đủ nguồn, chưa có danh mục A được duyệt, chưa có người rà phân loại) cho hai kết quả đối nghịch: công bố được (ĐK 3, 22, Ví dụ, đều [S] hoặc minh họa chính) và giữ nháp (ĐK 36(d), [Đ]). Hiện chưa có danh mục A nào, nên **ĐK 36(d) là nhánh duy nhất đang áp dụng** và lật ngược ví dụ chính của F-07. ĐK 36 không có câu "thay ĐK 3 phần nhóm A", ĐK 3/22 không có câu "đọc kèm ĐK 36". Dev và QA không biết oracle nào đúng; một ca [S] sẽ sai bất kể chọn bên nào. Chính CAT-R10-01 (`changes/lich-su-review/CAT_Review_10_Tong_hop.md:269`) nêu đúng xung đột ĐK 0/3 này; bản 7 xử lý bằng một ĐK [Đ] đứng cạnh mà không sửa ĐK 0, 3, 22, 25 (đúng điều R18-05 đã yêu cầu thêm câu tham chiếu). Hệ quả lan sang ca kiểm: `rr11-ca-kiem.md:233-240` (RR11-22, đối chứng "bài nhóm A đủ nguồn: công bố được", cũng gọi là "kiểm quy tắc hiện hành"), `so-van-de-ra-nguoc.md:261` (RR11-22 xếp "Đã đủ"), `km-va-d8-ca-kiem.md:128` (D8-13: "ADM-KM đủ cổng nhóm A", A1 duyệt v2 nhóm A một mình, bước 2).
- **Hướng:** chỉ nêu nhu cầu nghiệp vụ, không đưa giải pháp: văn bản phải nói rõ khi chưa có danh mục A được PO duyệt thì ĐK nào ưu tiên (hoặc ghi "PO chọn, chưa chọn"), và các ĐK/ví dụ/ca kế thừa phải khớp nhãn đó. Việc này thuộc PO/BA, không thuộc rà soát.

## 3. Các lỗi Trung bình

**R20-02 · F-12 ĐK 19 (Kết quả) và mục 8 còn không điều kiện (tàn dư R18-01).** `F-12:108`: Kết quả "và **gửi được** yêu cầu xử lý dữ liệu của chính mình" trong khi Hành động của chính ĐK này nói chưa có đường (F-12 ĐK 13, F-13 ĐK 18). R18-01 đề nghị kết quả có điều kiện ("nếu PO chọn đường thì..., chưa thì màn nêu hướng hỗ trợ, không tạo bản ghi yêu cầu"). `F-12:76` (mục 8) vẫn viết không điều kiện. Oracle sai nếu QA dựa vào Kết quả. (Mức Trung bình vì nay là [B] và Hành động đã có điều kiện.)

**R20-03 · F-13 ĐK 19 "Cấm: giữ bản xem riêng cho quản trị" tuyệt đối, trong khi chính ĐK này và F-12 để ngỏ ngoại lệ PO (R18-10 chưa sửa).** `F-13:90` (Cấm tuyệt đối, kế câu "PO duyệt riêng... ngoại lệ pháp lý"); `F-12:95` (T1) và `F-12:98` (T4): "bản lưu/bản giữ theo ngoại lệ PO duyệt riêng/chờ PO". ĐK [S] có oracle sai nếu có ngoại lệ.

**R20-04 · F-07 bản 7 báo phạm vi delta chưa đủ, và gói bàn giao gắn nhãn chưa đúng.** (a) Dòng 3 nói "chỉ phần này (ĐK 36–37) cần rà delta" nhưng ĐK 4 cũng đã đổi (diff mục 2); (b) `F-07:119` ghi "Rà delta bản 7 (ĐK 36–37): xem R-18", trong khi R-18 rà bản chữ trước (R18-05 nói ĐK 4 "vẫn nguyên văn") nên không phủ chữ hiện hành của ĐK 4 và 36(d); (c) `handover/goi-ban-giao-dev.md:21` gắn md5 bản 7 với "ĐK 1–35 (bản 6, R-15 ĐƯỢC)": md5 này khác md5 bản 6 và ĐK 4 trong đó đã đổi sau R-15. Dòng 25 của cùng tệp nói đúng "chưa rà lại"; hai chỗ không nhất quán.

**R20-05 · F-07 ĐK 36, 37 không kiểm thử được theo thang mức của chính tệp, vài thuật ngữ chưa định nghĩa, và ĐK 37 dẫn ca không chứa quy tắc.** (a) `F-07:49` chỉ định nghĩa [P], [S], [B]; ĐK 36–37 mang [Đ] (chỉ định nghĩa ở chú thích bảng) nên mức kiểm không xác định (R18 Nhẹ #4 đã nêu); (b) ĐK 36(a) "loại A thuần túy", 36(b) "nhóm không rõ" không có tiêu chí; (c) ĐK 37 kết thúc "(PO xác nhận quy tắc này, ca D8-13)": đọc có thể hiểu PO đã xác nhận; thực tế D8-13 (`km-va-d8-ca-kiem.md:131`) liệt kê "hủy duyệt v2 thì v1 có quay lại" là **câu hỏi mở**, không phải ca kiểm của quy tắc, và "Nơi viết điều kiện" của D8-13 chỉ ghi ĐK 4, 16, 27, 34 (không có 36, 37). Quy tắc "hủy duyệt/thu hồi v2 không đưa v1 trở lại" (đã ghi rõ là quy tắc bổ sung của Agent, chờ PO) hiện không có ca kiểm nào.

**R20-06 · Mã RR11-01..RR11-14 trùng giữa hai tệp ca kiểm với nghĩa khác nhau.** `rr11-su-co-ca-kiem.md` (RR11-01..14, ví dụ RR11-01 "Cách ly ngay khi nghi sai") và `rr11-ca-kiem.md` (RR11-01..24, ví dụ RR11-01 "Kết quả đã phát hành bị đính chính"; cùng bộ mã với sổ `so-van-de-ra-nguoc.md`). Tôi đếm bằng script: 14 mã trùng, 0 mã lặp trong từng tệp. Không tệp nào ghi cách phân biệt; `rr11-su-co-ca-kiem.md:22` và `quy-tac-su-co...:95` (T-09) dẫn "RR11-03, 04, 07, 08, 09"/"rr11-su-co-ca-kiem" dễ bị đọc nhầm sang sổ. Mã ca nên duy nhất.

**R20-07 · `quarantine-map.md` mục 7 khẳng định "31 tệp" nay đã lỗi thời (35 tệp).** `quarantine-map.md:108`: "`grep -rlI "A2-001" docs/` tại thời điểm này trả **31 tệp**". Tôi chạy lại: **35 tệp**. 4 tệp mới chứa chuỗi này: `design/quy-tac-su-co-du-lieu-va-tri-thuc.md`, `test-data/errata/nguyen-nhan-goc-bo-du-lieu-02.md`, `test-data/rr11-ca-kiem.md`, `test-data/rr11-su-co-ca-kiem.md`. Bảng nhóm (5+10+3+3+2+2+2+2+2=31) cộng đúng với 31 lúc đó, nhưng không còn khớp thực tế. Trong phần đếm 30 ca trực tiếp + 21 gián tiếp (=51) tôi đối chiếu bảng mục 3 và 4: **khớp**.

**R20-08 · `ux-luong.cjs` có một ca PASS gán cứng, đang tính trong "106/106".** `prototype/tests/ux-luong.cjs:159`: `rec('R11-UX04-clock 10:59/11:00/11:01 cho ba dòng khác nhau', true, 'xem ảnh')`: luôn PASS, không kiểm gì (ghi chú "xem ảnh" nhưng không có biểu thức). Ca này xuất hiện ở cả hai cỡ trong `ket-qua-kiem-tu-dong-r11.json` (2 trong 106) và R-17 "Vòng 2" V2.2 báo "224 đạt, 0 trượt" không nêu việc này. Con số thực "có kiểm" là 222.

**R20-09 · `nguyen-nhan-goc-bo-du-lieu-02.md` tự mâu thuẫn về tính tái lập.** Nêu RC-10 phê "kiểm không kèm tập lệnh, đầu vào, băm tệp" (`:20`), nhưng mục 3 (`:32`) ghi chính kiểm nội bộ của nó dùng "tập lệnh tạm ngoài kho, không lưu" cho 31/31, 28/28, 0 sai lệch..., và mục 4 dựa trên truy vấn WebFetch (qua mô hình, tự ghi "không bảo đảm nguyên văn", `:52`). Các kết quả "31/31 khớp", "0 sai lệch", "28/28" là lời khẳng định **không có bằng chứng tái lập trong kho**. (Tôi không chạy lại các kiểm này; chỉ xác nhận phần số học tự suy được: danh sách 31 ca tzdb cộng đúng 31 và 9 ca không UTC cộng đúng 40; JD của A2-033/034/037/040 đúng; Sun 279.859167 = 279°51'33".)

**R20-10 · R-17 "Vòng 2" V2.3: cột "AI đã xem" không có bản ghi để kiểm chứng.** Số ảnh khớp (r11: 148 = 74 desk + 74 phone; ảnh cũ chụp lại: 52; vòng 1: 52), nhưng "Đã xem trực tiếp... khoảng 72 ảnh phone ... 24 ảnh phone" chỉ là lời khai, không có danh sách ảnh đã xem. Ưu điểm: tài liệu tự nêu rõ giới hạn (chưa xem ~95 ảnh desktop, chưa người nào xem, không đo tương phản). Vẫn xếp Trung bình vì nhiều dòng mang nhãn "AI đã xem" mà không thể kiểm chứng; nên ghi mức bằng chứng thấp hơn ("ảnh có tồn tại").

## 4. Đối chiếu số liệu (tự đếm bằng script)

| Hạng mục | Kết quả |
|---|---|
| `bang-112-delta-hien-hanh.csv` | 112 dòng. Du_ve **72**, Mot_phan **26**, Cho_quyet_dinh **7**, Baseline_F01 **5**, Thieu **1**, Hoan **1**: **khớp**. thay_doi: 20 nâng, 6 hạ, 86 giữ (khớp mục điều chỉnh). Du_ve có `phu_nho_dk_moi_R10=Y`: 19 (khớp). Chuyển nhãn cũ→mới: Day_du→Du_ve 52, Day_du→Mot_phan 6, Mot_phan→Du_ve 20, Mot_phan giữ 20. B2-08-03 = Mot_phan (giữ) khớp mục điều chỉnh. |
| 299 đơn vị | 112 + 192 = 304 id; trừ 3 journey và 2 chỉ số trùng = **299**: nhất quán giữa `bang-112-delta-tom-tat.md:145`, `doi-chieu-12-journey-voi-112.md:32,47`, `goi-ban-giao-dev.md:45`. (Tôi không đếm lại 192 mã và journeys/metrics từ bộ 02; chỉ kiểm nhất quán giữa các tài liệu.) |
| 45 màn hình | `ux.md` và `ui/kiem-ke-man-hinh.md` đều có **45** mã S-xx khác nhau, tập mã **trùng nhau**. 6 + 33 + 6 = 45 (bảng `kiem-ke:` mục 2). **Khớp.** |
| DSP-04 / dãy 8/27/4/9/4/2/6 = 60 | Đếm cột phân loại của các bảng 5.1..5.3 (RV 12, DSP 24, XF 24): Đã đủ 8, Thiếu một phần 27, Mâu thuẫn 4, Thiếu hẳn 9, Đề xuất mới 4, Ngoài pilot 2, Chờ xác nhận 6 = **60**. DSP-04 = "Thiếu một phần" (`so-van-de-ra-nguoc.md:150`), bảng mục 6 khớp. Không còn "9/26" ở nơi nào khác ngoài đoạn ghi lịch sử. Phần Review 11 (RR11-01..24): Đã đủ 1, Thiếu một phần 10, Mâu thuẫn 1, Thiếu hẳn 8, Đề xuất mới 3, Chờ 1 = 24: khớp bảng R11.3. |
| A2-001 31 tệp | Khớp **lúc lập**, nhưng thực tế hiện là **35** (R20-07). 30 + 21 ca: khớp. |
| Bài kiểm `ux-luong` | Chạy lại trên bản sao tạm (`playwright`, `google-chrome` có sẵn, không dùng mạng; test tự kiểm "NET-1 không gọi mạng"): **224 đạt, 0 trượt** (118 cũ + 106 R11), khớp `ket-qua-kiem-tu-dong*.json` và R-17 V2.2. Lưu ý R20-08. |

## 5. Tài liệu mới: nhận xét còn lại
- **Không có** "PO đã duyệt", bổ nhiệm người, hay SLA trong `quy-tac-su-co-du-lieu-va-tri-thuc.md`, `nguyen-nhan-goc...`, `rr11-ca-kiem.md`, `rr11-su-co-ca-kiem.md`, phần Review 11 của `so-van-de-ra-nguoc.md`; mọi vai ghi "chưa có người" (`quy-tac:18-23, 102`); mọi ca NOT RUN; không ghi PASS. Chữ "đã duyệt" còn lại đều là điều kiện (ví dụ `rr11-ca-kiem.md:157` "ngoại lệ PO duyệt").
- Không có giải pháp kỹ thuật cho sản phẩm. Đã dò từ khóa (API, cơ sở dữ liệu, hash, queue...): không có. Chỉ có hướng dẫn phương pháp kiểm trong RC-08 (xem R20-N6).
- `quy-tac...` dẫn F-07 ĐK 5, 24, 29, 31, 35, F-08 ĐK 4, 17, 33, F-09 ĐK 18, F-06 ĐK 14, 31, F-05 ĐK 4, 26: tôi đối chiếu các ĐK này tồn tại và đúng chủ đề, ngoại trừ R20-N1.
- `rr11-ca-kiem.md` Tổng hợp: 20 ca phụ thuộc PO + 4 ca quy tắc hiện hành = 24, khớp 24 tiêu đề `### RR11-` và sổ. RR11-22 bị ảnh hưởng bởi R20-01.

## 6. Lỗi Nhẹ
- **R20-N1.** `quy-tac-su-co...:70` điều cấm 8 "Không dùng nguồn bị thu hồi như căn cứ mới ở bất kỳ kênh nào (F-07 ĐK 37)": ĐK 37 nói về một bản hiệu lực và v1/v2, không phải nguồn bị thu hồi; ĐK 5, 24, 35 đúng hơn.
- **R20-N2.** `nguyen-nhan-goc...:61`: "Một lần gửi sáu mốc trong một TLIST (A2-033..040 một nửa)": sáu hay bốn (một nửa của tám)? Bốn ca chưa kiểm liệt kê ngay sau (035, 036, 038, 039).
- **R20-N3.** `bang-112-delta-tom-tat.md` mục 2, 3, 6, 7 còn số trước điều chỉnh (74, 24, 21 nâng, 5 hạ); chỉ có chú thích ở dòng cuối mục "Điều chỉnh Review 11" (`:143`) nói đó là lịch sử. Ngoài ra mục 3 và 7 (`F-07 chưa có mục Bổ sung R10... bản 6 không đổi`) nay sai vì bản 7 đã có ĐK 36–37. Người đọc dễ lấy 74/24.
- **R20-N4.** F-07 ĐK 16 và Ví dụ (`F-07:66`, `:22`) vẫn nguyên chữ "mọi lần dùng mới dùng v2" (chỉ ĐK 4 được thêm tham chiếu); ĐK 37 nói đọc kèm nhưng ĐK 16 không có chỉ dẫn (R18-05 yêu cầu cả ĐK 16). Nội dung vẫn nhất quán nhờ vế "v1 không tự làm căn cứ mới" trong ĐK 16.
- **R20-N5.** F-02 ĐK 49 (`F-02:277`): chỉ nêu "vế hỏi tiếp sang AI là [B]" ở đầu; trong Kết quả không chỉ rõ câu nào [S] và câu nào [B] ("việc dùng từng kết quả riêng lẻ cho AI vẫn theo phần A", "chỉ có phần B... không gửi gì cho AI"). F-09 ĐK 22 làm tốt hơn.
- **R20-N6.** `nguyen-nhan-goc...` cột "Cách ngăn lần sau" có hướng dẫn phương pháp kiểm khá cụ thể (RC-08: "số thập phân/phân số, không dùng float"; RC-07: tzdb; RC-11: "mở bằng trình duyệt"). Là kiểm thử, không phải sản phẩm; nên đánh dấu "gợi ý cho Dev/QA".
- **R20-N7.** Dẫn chiếu ca: `rr11-ca-kiem.md` RR11-04 (`:60`) dẫn F-07 ĐK 9, 17 nhưng vế "phân biệt lý do" nằm ở F-07 ĐK 32; RR11-15 (`:170`) dẫn F-07 ĐK 3, chưa dẫn ĐK 36(c) (quy tắc PO kiêm quản trị viên, mới ở bản 7).

## 7. Việc không làm được hoặc giới hạn
- Không có bản 6 trong kho; dùng `/tmp/F-07-ban6-final.md` (md5 khớp tuyên bố). Nếu tệp này bị xóa, kết luận ở mục 2 phải làm lại.
- Không kiểm chuyên môn chiêm tinh/thiên văn/thần số học; không kiểm lại số JPL/Astrodienst; không mở ảnh để xác nhận "AI đã xem".
- Báo cáo này không thay duyệt của PO và không đề xuất người nào đảm nhận vai nào.

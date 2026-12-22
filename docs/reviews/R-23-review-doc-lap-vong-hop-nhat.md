# R-23 · Rà độc lập vòng hợp nhất sau Review 11

**Người rà:** tác tử AI mới, không tham gia viết hay sửa các tệp được rà. Ngày 2026-12-21. Chỉ đọc; tệp duy nhất được tạo là tệp này. Không sửa tệp khác, không commit, không gọi dịch vụ ngoài, không đề xuất giải pháp kỹ thuật, không ghi PO đã duyệt, không bổ nhiệm ai. **Đây không phải duyệt của PO.**

**Căn cứ:** `changes/lich-su-review/CAT_Prompt_hop_nhat_sau_Review_11.md` mục 0, 4.1, 6, 9. Bản trước sửa lấy ở `/tmp/pre12/` để `diff`. Phạm vi gồm phần sửa của các nhóm A, B1, B2, C theo lệnh giao việc.

## 0. Kết luận

**CẦN SỬA.** Có 0 lỗi Nghiêm trọng, **1 lỗi Nặng**, 7 lỗi Trung bình và 13 lỗi Nhẹ.

Lỗi Nặng là mâu thuẫn liên tính năng về điểm vào đặt lịch sau khi đăng nhập (R23-01). Cùng một thao tác đang có hai quy tắc trái nhau, trái mục 0 của prompt: "Không dùng hai quy tắc trái nhau trong cùng một kịch bản". Lỗi này sửa được bằng cách chỉnh chữ một dòng trong bảng đích của F-02, không cần PO quyết thêm.

Phần kiểm còn lại đều ổn:

- **Tệp baseline không đổi.** F-01 có MD5 `c0fa9d1d609bfe2d25ed24676f9ff1ad` và `requirements.md` có MD5 `83c87893b9ce8d293a0682b5e8ceea82`, đúng như baseline.
- **Không thấy chỗ nào ghi PO đã duyệt sai.** Không có câu nào bổ nhiệm người. Không có giải pháp kỹ thuật lọt vào đặc tả.
- **Số liệu tự đếm khớp với tài liệu.**
- **Prototype chạy lại trên bản sao ở `/tmp` đạt 358/358.** Không còn ca gán cứng. Nút Mua chỉ bật sau khi hai bên đồng thuận.

## 1. Lỗi Nặng

### R23-01 · Nặng · Đích sau đăng nhập cho "Đặt lịch" trái nhau giữa F-02 và F-10/F-11/CH-07

- **F-02.** `features/F-02-tai-khoan-dang-nhap-quay-lai-dong-y.md:64`, bảng đích, ghi: "Đặt lịch hoặc liên hệ chuyên gia → **trang chuyên gia kèm mã gói nếu có**". Mục "Bổ sung Review 12" ở `:281` còn khẳng định chỉ đạo mục 0 "**không áp vào F-02 ngoài bảng đích … đã có**". Như vậy F-02 coi dòng này đã đạt.
- **F-10.** `features/F-10-chuyen-gia-ho-so-goi.md:102`, ĐK 22, ghi: khách đi qua "S-27 rồi về **màn soạn yêu cầu**, không tự gửi"; gói chỉ là "gói quan tâm".
- **F-11.** `features/F-11-dat-lich-ban-giao-thong-bao.md:58`, ĐK 12, ghi: "sau đăng nhập về màn soạn yêu cầu". Bảng điểm vào ở `:150` ghi dòng "Đích sau đăng nhập 'trang chuyên gia kèm mã gói'" là **"chưa sửa"**.
- **CH-07.** `changes/CH-07-dat-lich-truoc-mua-sau.md:102` (mục 3) yêu cầu chủ trì F-02 đổi đích này.
- **Hệ quả.** Ca F-02 ĐK 15 ("về đúng đích") có hai oracle khác nhau. Tác tử sửa F-02 đã khai lớp "chỉ đạo PO" là đã đạt, trong khi ba tài liệu khác ghi là chưa sửa.
- **Cần làm.** Một bên phải sửa chữ để chỉ còn một đích. Tôi không chọn đích thay PO. Đích "màn soạn yêu cầu" đã có trong F-10/F-11 với lớp chỉ đạo PO.

## 2. Lỗi Trung bình

**R23-02 · Dẫn chiếu chéo lỗi thời do các tác tử sửa song song.** Các chỗ dưới đây vẫn ghi "chưa sửa" hoặc "chờ bản mới", trong khi phần đó đã được sửa trong cùng vòng:

- `F-11:142`, ĐK 39, và `design/dat-lich-trang-thai-va-thong-bao.md:64` ghi "F-14 chưa sửa". F-14 ĐK 23 đã có.
- `F-14:127`, ĐK 23, ghi "chờ F-11 bản mới". F-11 bản 4 đã có.
- Bảng điểm vào `F-11:144–152` ghi F-03, F-04, F-05 "chưa sửa", và `CH-07:102` cũng vậy. Thực tế F-03, F-04, F-05 đã có mục "Bổ sung Review 12", nhưng mục đó nói chỉ đạo **không tác động** (F-04) hoặc không nhắc điểm vào đặt lịch (F-03, F-05).

Cần đóng từng dòng của bảng điểm vào bằng một trong hai kết luận, có bằng chứng: "không cần sửa, vì …" hoặc "đã sửa ở ĐK …".

**R23-03 · Ma trận hành động chưa nối luồng đặt lịch mới.** `design/ui/ma-tran-hanh-dong.md` mục 10.1 (từ `:206`) có 21 dòng U3/U4 ghi "liên kết lại khi F-10/F-11 bản mới xong". Hai bản này đã có, nhưng các dòng chưa nối tới F-11 ĐK 23–39 và các ca DL-L01..L15. Mục 10.2 có 15 dòng hành động mới nhưng **không có dòng nào** cho UX03, gồm: "Gửi yêu cầu đặt lịch", "Nhận theo đề nghị / Đề xuất khác / Hỏi làm rõ / Từ chối", "Đồng ý và xác nhận miễn phí", "Đồng ý giờ và phạm vi → Mua gói", "Báo vấn đề khi chưa có mã lịch". Việc này trái prompt 9.2: "Cập nhật liên kết … Tách hành động mới".

**R23-04 · `design/ux.md` vẫn mô tả luồng cũ.** `design/ux.md:80–81` ghi S-21 là "chọn gói, giờ, ghi chú đính kèm, chọn dữ liệu chia sẻ". Tệp này không đổi so với `/tmp/pre12`. F-11 tự ghi "`design/ux.md` (chưa sửa)", nhưng prompt mục 0 yêu cầu "Thay luồng cũ tại mọi điểm bị ảnh hưởng". Cần sửa hoặc đánh dấu thay thế tại chỗ cho S-20, S-21, S-22, S-31.

**R23-05 · Mâu thuẫn chưa khai giữa F-13 ĐK 20 và F-12 mục 8.** `F-13:96`, ĐK 20 ([B], đề xuất), cho người bị khóa "yêu cầu xem xét chế tài" với mã riêng. Trong khi đó `F-12:76`, mục 8, ghi "**Không mở lại tính năng khiếu nại**". Việc xem xét chế tài lại thuộc phạm vi F-12, không thuộc F-13. Q06 khuyến nghị tách ba loại yêu cầu, nhưng không bản nào ghi điểm trái này cho PO.

**R23-06 · F-14 thiếu chỉ số vận hành mà F-11 giao cho F-14.** F-11 ĐK 39 nói "chủ sở hữu chỉ số là F-14". F-14 ĐK 23 (`:127`) chỉ có phễu từng chặng và tỷ lệ giao đúng hạn. Năm chỉ số của prompt 4.1.8 hiện chỉ có ở `dat-lich…:64–75`, không có trong ĐK của tính năng nào:

- thời gian chờ chuyên gia phản hồi;
- số lượt trao đổi tới khi chốt;
- tỷ lệ mất giờ trước khi đồng thuận;
- tỷ lệ giữ chỗ bỏ dở;
- số lịch phải hủy do quá tải.

**R23-07 · Bộ ảnh trình PO chưa đủ theo yêu cầu 9.2.** Prompt 9.2 yêu cầu "mỗi luồng có desktop và mobile". Trong `prototype/screens/ux-luong/trinh-po/MUC-LUC.md` (mục "Không có trong bộ này", `:52`):

- UX02, UX05, UX06 không có ảnh nào;
- HT1 và HT3 chỉ có ảnh desktop, HT2 chỉ có ảnh phone.

**R23-08 · Prototype UX07-S2 lệch F-06 ĐK 37.** `F-06:137`, ĐK 37, quy định ba lối thay thế (Đọc bài liên quan, Lưu câu hỏi riêng, Hỏi Cộng đồng) cùng hỗ trợ an toàn. Ảnh `trinh-po/26-desk-UX07-S2-loi-bam-duoc.png` khác ở ba điểm:

- Nút chính là "**Gửi cho hỗ trợ — Kèm câu hỏi đã soạn**", tức gửi nội dung riêng cho một vai hiện chưa có người (`van-hanh-ho-tro-pilot.md` mục 4.6). Không ĐK nào quy định thao tác này.
- Có thêm thẻ "Hỏi chuyên gia".
- Có nhãn ĐỀ XUẤT "nhắc khi lượt được làm mới". Nhãn này cần đối chiếu với F-06 ĐK 37 ("cấm tự gửi khi có lượt mới") và F-09 ĐK 27 ("pilot không nhắc thư").

Cần chọn một trong hai hướng: sửa bản mẫu cho khớp ĐK, hoặc thêm ĐK hay đề xuất có nhãn rõ cho PO.

## 3. Lỗi Nhẹ

1. **F-06 vẫn có hai ĐK cùng số 24** (`F-06:108`, `:111`). Tệp chỉ ghi chú, không đánh số lại. `test-data/anh-xa-bo-du-lieu-02.md:62` dẫn "F-06 ĐK 24 (bổ sung)" nên vẫn không rõ chỉ ĐK nào.
2. **F-07 ĐK 36 khó đọc.** Câu cũ "Nếu PO chọn phương án chặt (chưa có danh mục…)" được giữ nguyên, kèm chú thích rằng nó nay mang nghĩa Q11. Nên đọc lại cho gọn.
3. **Ví dụ kb-004 nhánh Q11 không khớp danh sách loại A.** `F-07:123` dùng loại "giới thiệu chung", nhưng loại này không có trong danh sách ví dụ của danh mục A ở ĐK 36(a). Nếu PO duyệt danh mục theo đúng (a) thì kb-004 sẽ giữ nháp.
4. **Tên nút nhận yêu cầu không thống nhất.** F-11 ĐK 24, CH-07 và `dat-lich` dùng "Nhận theo yêu cầu"; prototype (ảnh 06) dùng "Nhận theo đề nghị". Chính prompt cũng dùng cả hai tên (4.1.2 và 4.1.6).
5. **Hạn giao của gói mẫu không thống nhất.** `test-data/dat-lich-truoc-ca-kiem.md:18` ghi DL:G0 hạn giao 3 ngày; prototype (ảnh 08, 16) ghi 10 ngày.
6. **Ảnh 16 (tranh giờ, chuyển sang 20:00) vẫn hiện "Hạn phản hồi đề nghị 15:00".** Đây là mốc tính cho giờ 19:00. Cần làm rõ hạn này áp cho cả đề nghị hay cho từng giờ.
7. **Ảnh 32 có bảng điều khiển thử nghiệm chiếm khoảng 1/4 màn.** R-22 dòng 40 không ghi điều này. MUC-LUC chỉ nói nút nổi được ẩn khi chụp.
8. **MUC-LUC ảnh 01 coi việc giữ nháp là đề xuất, trái với F-02.** MUC-LUC hỏi PO "Có giữ nháp khi hết phiên không (ĐỀ XUẤT)", trong khi F-02 ĐK 50 xếp việc khôi phục đúng tài khoản vào lớp đã có căn cứ (Q1=A).
9. **Hai tài liệu vẫn ghi "chưa kiểm" cho phần đã kiểm một phần.** `design/hanh-trinh-gia-tri-va-dieu-huong.md` mục 6 và `ma-tran-hanh-dong.md` mục 10.3 ghi tương phản, focus, zoom 200% và xoay ngang là "chưa kiểm". Thực tế `ux-luong.cjs` (R12-A11Y-*) và R-22 (#46–49) đã kiểm một phần.
10. **23/358 ca tương phản không đo trên giao diện thật.** Các ca này tính từ danh sách cặp màu nhập tay trong tệp kiểm, không lấy màu đang áp dụng trên giao diện. Biểu thức vẫn có thể thất bại, nhưng không phát hiện được trường hợp giao diện dùng cặp màu khác.
11. **Prototype chưa có hai lối vào UX03.** Chưa mô phỏng lối "ghi chú → yêu cầu đặt lịch" (F-05) và lối "quay lại sau đăng nhập S-27". Đây cũng là chỗ R23-01 tác động.
12. **Lớp và dẫn chiếu chưa khớp.** F-11 ĐK 34 ghi lớp "Đề xuất" nhưng chứa vế cấm thuộc chỉ đạo PO ("nút mua ở bất kỳ điểm nào trước đồng thuận"). LDA-24 và LDA-28 (`luong-doc-luu-ai-ca-kiem.md:205`, `:209`) vẫn ghi "F-08 chưa có", trong khi F-08 ĐK 41 và 37(a) đã thêm.
13. **CH-DRAFT-A dòng 5 ghi "không dùng CH-07 … cho tới khi kiểm".** Mã tạm CH-07 nay đã được dùng. CH-07 có tự khai điều này nhưng CH-DRAFT-A chưa cập nhật.

## 4. Diff từng tệp so với `/tmp/pre12`

| Tệp | Thay đổi | Nhận xét |
|---|---|---|
| F-01 | không đổi | MD5 khớp `c0fa9d1d…`; baseline `dde8720b…` |
| F-02 | ĐK 49a–g, ĐK 50, Bổ sung R12 | R20-N5 đã đóng; R23-01 |
| F-03 | Bổ sung R12, không thêm ĐK | Không nhắc điểm vào đặt lịch (R23-02) |
| F-04 | ĐK 30, Bổ sung R12 | Q05 ghi rõ đang áp F-10 ĐK 9; ổn |
| F-05 | Bổ sung R12 | Đã nêu mâu thuẫn "lưu từ Khám phá" với F-01, không sửa F-01: đúng ranh giới |
| F-06 | ĐK 33–37 | Ba lớp tách rõ; Nhẹ 1; R23-08 (bản mẫu) |
| F-07 bản 8 | ĐK 0, 3, 4, 16, 22, 25, 30, 31, 36, 37, Ví dụ, bảng ba phương án | Mỗi câu đều có điều kiện nhánh H/Q11/chặt; không còn hai câu trái nhau cùng hiệu lực; R20-01 đã đóng ở mức văn bản; Nhẹ 2, 3 |
| F-08 bản 4 | ĐK 37–41, sửa 3 chỗ chữ | Có trạng thái đề xuất Đ; tách đúng "người dùng thay dữ liệu" với "CAT đính chính"; không dùng số A2-001 |
| F-09 | ĐK 26, 27 | Ổn; không đưa Tâm sự vào gợi ý |
| F-10 bản 4 | ĐK 22–26, chú thích thay thế tại chỗ | Ổn; liên quan R23-01 |
| F-11 bản 4 | ĐK 23–39, bảng điểm vào | Thứ tự yêu cầu → đồng thuận → hoàn tất đúng mục 0; R23-01, R23-02 |
| F-12 bản 4 | Mục 8, ĐK 19, T1/T4/T7, mục 11, ĐK 20–21 | R20-02, R20-03 đã đóng; R23-05 |
| F-13 bản 4 | ĐK 19, mục 12, ĐK 20–21 | R18-03 không tái phát; R23-05 |
| F-14 | ĐK 20–24 | R23-02, R23-06 |
| `design/` (dich-vu, ca-mau, van-hanh, quy-tac, so-van-de) | Đánh dấu thay thế tại chỗ, thêm mục mới | Không bổ nhiệm ai; "chưa có tên" ghi đúng; `so-van-de` chỉ thêm bảng liên kết |
| `design/ux.md` | không đổi | R23-04 |

## 5. Kiểm lại R-18 và R-20

**Ba lỗi Nặng của R-18: không tái phát.**

- **R18-01:** F-12 ĐK 19, mục 8 và T7 nay cùng một câu có điều kiện "nếu và khi PO chọn đường", nhánh chưa chọn ghi "không tạo bản ghi".
- **R18-02:** F-02 ĐK 49 đã gắn [S]/[B] cho từng vế; F-09 ĐK 22 đã tách vế [B].
- **R18-03:** F-13 ĐK 17 nay ghi "nếu và khi PO duyệt … chưa duyệt thì không có ngoại lệ nào".

**Kết quả kiểm từng mã R-20.** Tất cả chỉ đóng ở mức văn bản và prototype, chưa phải phần mềm thật.

| Mã | Kết quả R-23 |
|---|---|
| R20-01 (Nặng) | **Đóng.** F-07 bản 8 ghi điều kiện nhánh tại ĐK 3, 22, Ví dụ, 0, 25, 30, 31; D8-13 và RR11-22 có ghi nhánh. Còn Nhẹ 2, 3 |
| R20-02 | **Đóng.** F-12 mục 8, ĐK 19 và T7 dùng cùng một câu có điều kiện |
| R20-03 | **Đóng.** F-13 ĐK 19, F-12 T1/T4/mục 11 thống nhất: không giữ bản sao cho quản trị, chỉ có ngoại lệ khi có căn cứ |
| R20-04 | **Đóng phần F-07.** Phần gói bàn giao vẫn còn md5 bản 7 (chỉ ghi nhận theo lệnh, không tính lỗi) |
| R20-05 | **Đóng.** Có dòng "Trạng thái đề xuất" tách khỏi mức kiểm; định nghĩa ĐK 36(e); D8-13b có trong `km-va-d8-ca-kiem.md` |
| R20-06 | **Đóng.** Có bảng ánh xạ 14 dòng; mọi chuỗi "RR11-" trong `rr11-su-co-ca-kiem.md` chỉ còn trong bảng ánh xạ và ghi chú |
| R20-07 | **Đóng.** Tôi đếm được 43 tệp, khớp `quarantine-map.md` mục 8. Sau khi tạo R-23, số này thành 44, vì tệp này có nhắc A2-001 |
| R20-08 | **Đóng.** Chạy lại 358/358; tôi tự quét 136 lời gọi `rec()` và không thấy đối số nào là hằng; UX04 có oracle ở 6 mốc, kiểm trên cả hai cỡ màn |
| R20-09 | **Đóng phần kiểm nội bộ.** `kiem_bo02.py` chạy lại: mọi kiểm "KHỚP". Phần đối chiếu nguồn ngoài (JPL, Astrodienst) vẫn mở |
| R20-10 | **Đóng có giới hạn.** R-22 đủ các cột yêu cầu; 83/132 ảnh `r12/` chưa xem; Nhẹ 7 |
| R20-N1 | **Đóng.** Điều cấm 8 dẫn F-07 ĐK 5, 24, 35 |
| R20-N2 | Theo R-21; tôi không kiểm lại bảng raw |
| R20-N3 | **Đóng.** Tự đếm khớp (xem mục 6) |
| R20-N4 | **Đóng.** ĐK 4, 16 và Ví dụ đã có câu về kênh và hủy duyệt |
| R20-N5 | **Đóng.** ĐK 49a–g |
| R20-N6 | Theo R-21; tôi chỉ đọc lướt |
| R20-N7 | **Đóng.** RR11-04 dẫn thêm F-07 ĐK 32; RR11-15 dẫn thêm F-07 ĐK 36(c) |

## 6. Số liệu tự đếm bằng script

| Mục | Kết quả | Khớp? |
|---|---|---|
| Màn S-xx (`ui/kiem-ke-man-hinh.md` bảng A, `ux.md`) | 45 = 6 đủ + 33 thiếu trạng thái + 6 ngoài pilot; `ux.md` có 45 mã | Khớp |
| Sổ 60 dòng (`so-van-de-ra-nguoc.md` 5.1–5.3) | 8/27/4/9/4/2/6 = 60; DSP-04 = "Thiếu một phần" | Khớp |
| Bảng 112 (`bang-112-delta-hien-hanh.csv`) | 72/26/7/5/1/1; 19 Du_ve có cờ phụ thuộc ĐK mới; 20 nâng / 6 hạ / 86 giữ | Khớp |
| Tệp chứa "A2-001" trong `docs/` | 43 (trước khi tạo R-23) | Khớp |
| `dat-lich-truoc-ca-kiem.md` | 22 dòng DL- (15 L + 7 P), không trùng mã; tất cả NOT RUN | Khớp mục 4 của tệp (6 mới, 9 trùng một phần, 7 trùng) |
| `luong-doc-luu-ai-ca-kiem.md` | 29 mã LDA (21 tiêu đề + 8 dòng bảng), không trùng mã | Khớp (11 + 16 + 2) |

Mã DL- và LDA- không trùng nhau giữa hai tệp. Hai tệp chia ca mục 8 theo phần: ca 01–07 và 18 ở LDA, ca 08–14 ở DL, ca 15–16 ở `km-va-d8`, ca 17 ở F-08 ĐK 38. Tôi không kiểm lại mốc 304/299.

## 7. Prototype

- **Chạy lại test.** Tôi chép `prototype/` sang `/tmp/r23/proto` rồi chạy `node tests/ux-luong.cjs` với Chrome cục bộ. Kết quả **358 đạt / 0 trượt**, đúng con số 358 đã báo. Ca NET-1 xác nhận không gọi mạng. Lần chạy không ghi vào thư mục dự án.
- **Không còn ca gán cứng.** Tôi tự phân tích 136 lời gọi `rec()`: không có đối số kết quả nào là hằng. Chỉ có tên của ca tự kiểm R20-08-SELF chứa chữ "true".
- **Nút mua bị chặn ở mọi lối vào.** Ca R12-BUY-SWEEP quét mọi luồng × nhánh × bước × vai × giai đoạn: nút Mua chỉ bật khi đã đồng thuận, gói có phí và đang giữ chỗ. Các lối vào hồ sơ, danh mục, cộng đồng, liên kết cũ, đặt lại và "Hỏi chuyên gia" từ UX07 đều không có Mua bật. Lối từ ghi chú và lối sau đăng nhập chưa được mô phỏng (Nhẹ 11).
- **Ảnh đã mở xem (13 ảnh):** 01, 05, 06, 08, 11, 13, 14, 16, 20, 21, 23, 26, 32. Thứ trong tuần và các mốc 14:30/14:45/15:00, 10:59/11:00/11:01 khớp prompt và MUC-LUC. Quan sát của R-22 cho các ảnh này đúng, kể cả các lỗi R-22 ghi "còn tồn tại" (#22: điều phối thấy thanh điều hướng của thành viên; #30: điều hướng đánh dấu "Khám phá"). R-22 có một chỗ bỏ sót: dòng 40 không ghi bảng thử nghiệm hiện trong ảnh 32. Tôi không thấy ảnh nào bị R-22 mô tả sai.

## 8. Gói bàn giao

`handover/goi-ban-giao-dev.md` dòng 16, 17, 21, 23 vẫn ghi md5 của F-10, F-11 bản 3, F-07 bản 7 và F-08 bản 3. Theo lệnh, tôi chỉ ghi nhận và không tính là lỗi. MD5 hiện tại để đối chiếu:

- F-07: `cceecb58…`
- F-08: `224fd789…`
- F-10: `4d85cd31…`
- F-11: `b5f40c31…`

## 9. Giới hạn

- Tôi đọc toàn bộ phần diff của F-02..F-14 và các tệp thiết kế được nêu. Tôi không đọc toàn văn phần không đổi của từng feature.
- Tôi chưa rà sâu R-17 vòng 3, CH-DRAFT-A (chỉ đọc các chỗ ghi Review 12), `hanh-trinh` và `knowledge-draft`.
- Tôi không kiểm chuyên môn chiêm tinh hay thần số học, không mở nguồn ngoài.
- Tôi xem 13/32 ảnh trình PO và 0/100 ảnh `r12/` còn lại.
- Prototype chỉ là bản mẫu với dữ liệu giả. Mọi ca nghiệp vụ vẫn NOT RUN trên phần mềm thật.
- Kết luận ở đây là kiểm tài liệu và bản mẫu, không phải duyệt PO.

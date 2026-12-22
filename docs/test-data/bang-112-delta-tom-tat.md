# Bảng 112 ca: phân loại HIỆN HÀNH theo đặc tả hiện tại (delta, tóm tắt)

**Người lập:** tác tử AI độc lập, vai QA nghiệp vụ, 2026-12-21. Theo `changes/lich-su-review/CAT_Review_10_Tong_hop.md` Phần II mục 3 (CAT-R10-04, CAT-R10-05) và mục 4 (đoạn "sửa số liệu hiện hành").
**Không phải PASS, không phải duyệt của PO, không có ca nào chạy phần mềm (NOT RUN).** Lúc lập (21/12) không sửa `bang-112-ca-chi-tiet.csv` *(đã sửa bốn dòng ngày 22/12, xem khung "Đồng bộ")*, `bang-112-ca-tom-tat.md`, `business-112.csv`, `bang-192-ma-con-lai.csv` hay bất kỳ đặc tả nào; tệp lịch sử giữ nguyên (md5 báo cáo cũ `525562f3...` không đổi). Tệp này đi kèm `bang-112-delta-hien-hanh.csv` (112 dòng) và `doi-chieu-12-journey-voi-112.md`.

> **Không được đọc ra "58 ca đã xác minh đầy đủ" hay "phủ tăng lên N ca".** "Du_ve" ở đây chỉ nghĩa: đọc lại đặc tả hiện hành thì mỗi vế của kết quả mong đợi đều có ĐK hoặc mục văn bản nói tới và không vế nào đang bị đặc tả đánh dấu chờ PO. Đó là phủ trên văn bản, không chứng minh ĐK đúng nghiệp vụ, không chứng minh phần mềm làm đúng. 19 ca "Du_ve" (sửa 2026-12-22; 21 là số trước Điều chỉnh Review 11) nhờ ĐK mới của R-16a/R-16b, mà các ĐK này do tác tử khác viết, mang nhãn [Đ] đề xuất, chưa duyệt.

> **SỐ HIỆN HÀNH (sửa R-21 theo R20-N3; đếm lại bằng `errata/kiem-du-lieu/kiem_bo02.py` ngày 2026-12-21 trên `bang-112-delta-hien-hanh.csv` md5 `77da14660ae714b7dd9d27fb21020001`):** **Du_ve 72, Mot_phan 26, Cho_quyet_dinh 7, Baseline_F01 5, Thieu 1, Hoan 1 = 112.** Trong 72 Du_ve có **19 phụ thuộc ĐK đề xuất** R-16a/R-16b (chưa duyệt) và 53 dựa ĐK hiện có; nếu PO bác các ĐK đề xuất thì tối đa 53. So tệp lịch sử: 20 nâng, 6 hạ, 86 giữ. Nguồn: mục "Điều chỉnh Review 11" cuối tệp.
>
> **Số LỊCH SỬ (trước Điều chỉnh Review 11, giữ để truy vết, không dùng):** 74 Du_ve / 24 Mot_phan, "21 nâng, 5 hạ", "21 nhờ ĐK mới", và các số suy ra từ đó ở mục 2, 3, 6, 7 (ví dụ 33 ca không Du_ve, 57 ca cần người ngoài BA). Các mục đó được đánh dấu "(lịch sử)" ở tiêu đề. Câu ở mục 3 và mục 7 "F-07 chưa có mục Bổ sung R10 ... bản 6 không đổi" **không còn đúng**: F-07 bản 7 thêm ĐK 36–37 (CAT-R10-01/02, trạng thái đề xuất Đ) bản 8 (R-21) đồng bộ ĐK 3, 22, Ví dụ theo nhánh, bản 9 (2026-12-22) chỉ còn một quy tắc Q11/Q12; B2-07-02 và B2-07-08 vẫn **Mot_phan** vì các ĐK đó chưa được PO chọn (Q11, Q12).

> **Đồng bộ 22/12/2026 (R26-08), đọc trước các câu "không đụng" và "112/112" bên dưới.** Không đổi mã ca, không đổi nhãn, tổng vẫn 72/26/7/5/1/1.
> - **`CAT_Test_Pack_02/business-112.csv` (bản PO cấp) không sửa.** `bang-112-ca-chi-tiet.csv` là **bản làm việc**, đã sửa bốn dòng sau Review 12. So ba cột tiền điều kiện, bước, kết quả mong đợi: **108/112 dòng trùng** bản PO cấp; trước đó là 112/112.
> - Hai dòng B2-10-05, B2-11-02 sửa thêm cột `menh_de_chua_phu`, `de_xuat` để hết tự mâu thuẫn. Cột `muc_phu` của tệp đó là nhãn lịch sử; nhãn hiện hành ở bảng delta.
> - Bảng delta thêm ĐK Review 12 của F-10, F-11 (và F-02, F-03, F-04) ở 12 dòng. Các ĐK này là đề xuất, chưa duyệt.
> - Trong 72 Du_ve: 19 nhờ ĐK R-16a/b; thêm **2** (B2-10-03, B2-10-06) nay phụ thuộc cả ĐK Review 12. PO bác cả hai nhóm thì tối đa 51, không phải 53.
> - md5 hiện hành của `bang-112-delta-hien-hanh.csv`: `474b17d57e61f5c2a9226736208d7fa3` (trước: `77da14660ae714b7dd9d27fb21020001`); chạy lại `kiem_bo02.py`: khớp.
>
> | Ca | Bản trước (đúng bản PO cấp) | Bản sau (22/12/2026) |
> |---|---|---|
> | B2-10-03 | E1 có G1 150000đ/30 phút; "bấm đặt"; đặt cần đăng nhập, kiểm lại trạng thái | Thêm: giá tham khảo, chưa có yêu cầu hay đề nghị; bấm "Gửi yêu cầu đặt lịch"; về màn soạn yêu cầu, không tự gửi, không nút mua |
> | B2-10-05 | 3 loại gói cá nhân; gói quan hệ nhiều người hoãn | Thêm: suất pilot 0 đồng gắn nhãn; gói có giá chỉ hiển thị |
> | B2-10-06 | B1 đã xác nhận, "B2 chờ"; "lịch cần xử lý" | Tách B2a (yêu cầu/đề nghị: hết hiệu lực, không mốc 48 giờ) và B2b (lịch chờ cũ: vào "Cần xử lý" cùng B1) |
> | B2-11-02 | B1 giá cũ; "lịch mới dùng giá mới" | B1 chốt ở lần đồng thuận cuối; đề nghị đã gửi giữ phiên bản của nó; "đề nghị mới dùng giá mới" |

## 0. Bằng chứng đã đọc và phần chưa đọc lại

Đặc tả và báo cáo đã đọc trong phiên này, kèm md5 tại thời điểm đọc:

| Tệp | md5 |
|---|---|
| F-01 | c0fa9d1d609bfe2d25ed24676f9ff1ad |
| F-02 | 3ebab5dff71c7977f375baed346e98d9 |
| F-03 | be1925ea92e7404177eddb348a4f4063 |
| F-04 | a76dc1a5316852a325b42e743c45e45b |
| F-05 | ca184b19b7458fd86979f7faaa75ea55 |
| F-06 | 277879f15bf95882b3645c10caecf39a |
| F-07 (bản 6, không có mục Bổ sung R10) | a301ec21c26a7c57b275ea8fd28b94a0 |
| F-08 | 4e466685e2377c5da853c7508637306c |
| F-09 | 50b756c9252f2bcb850600a256887e7c |
| F-10 | f77a0225155a652cdb4db9cc1619bc14 |
| F-11 | 704a67d6ec09d567b53ad5c2c3704795 |
| F-12 | 62512f1562adb639b6b331d8d5d8da31 |
| F-13 | 4939673f4d1543fae3b0e85a545912cc |
| F-14 | 0141f6b9aa148e6529d48a7daeaa1085 |
| R-16a | a5c5d857baff9c6eb3c85f8dea409784 |
| R-16b | 820c97630bf3c1b461c9dcd10c7eb170 |

Đã đọc lại: mọi ĐK đánh số và mục "Bổ sung" (gồm "Bổ sung Review 10") của F-01..F-14 mà 112 ca trích dẫn; các mục văn bản không đánh số được ca trích (F-10 mục 10-13, F-11 mục 10, 11, 14-17, F-13 mục 9-13, F-09 mục 12-14, F-04 ma trận, F-08 bảng chỉ số và bảng trường chia sẻ); R-16a, R-16b; CAT_Review_10 Phần I (đầu) và Phần II mục 1-5; `business-112.csv` (đối chiếu với `bang-112-ca-chi-tiet.csv`: 112/112 dòng trùng ở tiền điều kiện, bước, kết quả mong đợi **lúc 21/12**; nay 108/112, xem khung 22/12 đầu tệp); `astrology-40.csv` cho A2-001/002/003/007/014/015.

**Chưa đọc lại hoặc chưa kiểm** (không được coi là đã xác minh): phần mô tả dài (Phục vụ, Ranh giới, Ví dụ, Cách hoạt động) của F-01 và F-02 ngoài chỗ ca trích; `fixtures-02.json` (cột `fixture_id`/CAN_BO_SUNG không kiểm lại); đáp án số Golden/Astrodienst (A2-001 đang cách ly, không dùng); tính lại số học chỉ làm cho UTC của A2-002/003/015, mốc 11/12 15h và 17/12 17h của B2-11-03, 34,90+0,08+0,03=35,01 của B2-14-02; mọi thứ khác về số học dựa vào kết quả kiểm cũ. Thời điểm sửa cuối của F-02..F-14 là 09:14 đến 11:10 ngày 21/12 và R-16a/b là 11:11; R-16b ghi F-06, F-08, F-11 từng bị tác tử khác sửa trong lúc R-16 chạy. Md5 ở trên là mốc: nếu đặc tả đổi sau mốc này thì kết luận ở đây có thể lệch.

## 1. Quy tắc phân loại hiện hành (áp cho 112 dòng)

- **Du_ve**: đã đọc lại ĐK hiện hành và từng vế kết quả mong đợi có ĐK/mục nói tới; không vế nào bị đặc tả ghi [B] chờ quyết định PO (CH-03, #35, REQ-38, v.v.) hay [Đ] chờ PO riêng cho vế đó. [B] chờ tính năng khác (tích hợp F-xx) không chặn Du_ve. Oracle cần người xác nhận (PO/Dev/chuyên môn) là cột riêng `cho_PO_hay_Dev_hay_chuyen_mon`, không tự hạ ca.
- **Mot_phan**: có ít nhất một vế chưa có ĐK hoặc đang chờ quyết định; cột `cac_menh_de_con_thieu` nêu đúng vế.
- **Cho_quyet_dinh / Thieu / Hoan / Baseline_F01**: giữ nghĩa cũ.
- `phu_nho_dk_moi_R10 = Y`: một phần Du_ve/Mot_phan dựa vào ĐK mới của R-16a/R-16b (đề xuất, chưa duyệt).
- `trang_thai_bang_chung`: `doc_van_ban_doc_lap` = vế được đối chiếu với văn bản đặc tả đọc lại trong phiên này. Cả 112 dòng đạt mức này theo nghĩa hẹp ở mục 0; không dòng nào là `chua_doc_lai`, nhưng "đã đọc ĐK được trích" khác "đã đọc toàn văn đặc tả".

## 2. Bảng đếm cũ và mới (lịch sử, trước Điều chỉnh Review 11; số hiện hành ở khung đầu tệp)

| Phân loại | Cũ (tệp lịch sử) | Mới (hiện hành) | Chênh |
|---|---:|---:|---:|
| Du_ve (cũ: Day_du) | 58 | **74** | +16 |
| Mot_phan | 40 | **24** | -16 |
| Cho_quyet_dinh | 7 | 7 | 0 |
| Baseline_F01 | 5 | 5 | 0 |
| Thieu | 1 | 1 | 0 |
| Hoan (ngoài pilot) | 1 | 1 | 0 |
| **Tổng** | 112 | 112 | |

Dòng chuyển: 53 Day_du giữ Du_ve; **5 Day_du hạ xuống Mot_phan** (B2-06-04, B2-08-04, B2-09-06, B2-10-02, B2-13-06); **21 Mot_phan nâng lên Du_ve**; 19 Mot_phan giữ; 7, 5, 1, 1 giữ nguyên. Tổng số ca đổi nhãn: 26.

Trong 74 Du_ve: **21 nhờ ĐK mới R-16a/R-16b (chưa duyệt)**; 53 nhờ ĐK hiện có (50 giữ nhãn cũ, 3 do tệp cũ bỏ sót ĐK F-07 bản 5/6: B2-07-01, 07-04, 07-06). Nếu PO không duyệt các ĐK mới thì quay về tối đa 53.

Du_ve x người xác nhận oracle (cột `cho_...`): không cần người ngoài 50; PO 10; Dev 8; chuyên môn 6.

## 3. 26 ca đổi nhãn và lý do (lịch sử, trước Điều chỉnh Review 11; số hiện hành ở khung đầu tệp)

Nâng lên Du_ve (21):

| Ca | ĐK đóng vế còn thiếu | Nhờ |
|---|---|---|
| B2-02-08 | F-13 ĐK 15 | R10 mới |
| B2-03-02 | F-03 ĐK 26 | R10 mới |
| B2-03-05 | F-03 ĐK 27 | R10 mới |
| B2-05-07 | F-05 ĐK 24 + F-13 ĐK 16 | R10 mới |
| B2-05-08 | F-05 ĐK 25 | R10 mới |
| B2-06-06 | F-06 ĐK 30 | R10 mới |
| B2-07-01 | F-07 ĐK 2, 14, 27, 33 | ĐK có sẵn |
| B2-07-04 | F-07 ĐK 11, 33 | ĐK có sẵn |
| B2-07-06 | F-07 ĐK 1, 20 | ĐK có sẵn |
| B2-08-01 | F-08 ĐK 35 | R10 mới |
| B2-08-03 | F-08 ĐK 32 (chỉ quan hệ; số tuyệt đối chờ Golden; A2-001 cách ly) | R10 mới |
| B2-08-05 | F-08 ĐK 33 | R10 mới |
| B2-08-08 | F-08 ĐK 34, 36 (oracle tự nói không khẳng định vàng) | R10 mới |
| B2-09-01 | F-09 ĐK 24 | R10 mới |
| B2-09-05 | F-09 ĐK 23 | R10 mới |
| B2-10-08 | F-10 ĐK 21 | R10 mới |
| B2-11-02 | F-11 ĐK 22 | R10 mới |
| B2-11-07 | F-11 ĐK 21 | R10 mới |
| B2-12-07 | F-12 ĐK 17 | R10 mới |
| B2-13-04 | F-13 ĐK 16 | R10 mới |
| B2-14-01 | F-14 ĐK 18(a) (ĐK 17 đã có) | R10 mới |

Hạ xuống Mot_phan (5): B2-06-04, B2-08-04, B2-09-06 (ba trong sáu ca nghi ngờ, mục 4), B2-10-02 và B2-13-06 (phát hiện ở bước kiểm 26 ca, mục 5).

Không nâng dù tệp cũ đề xuất: **B2-07-02** (F-07 chưa có mục Bổ sung R10; CAT-R10-02 còn mở trong văn bản, và F-06 không có ĐK chọn bản) và **B2-07-08** (CAT-R10-01: ĐK 0 và ĐK 3 của F-07 chưa sửa; oracle tự ghi "quy tắc tự duyệt chờ PO"). Tên người duyệt ở S-05 (vế cũ nói "không hiện tên quản trị") đã hết mâu thuẫn: F-07 ĐK 22 nay hiện tên, khớp F-01 ĐK 11.

## 4. Sáu ca nghi ngờ

| Ca | Kết luận | Đã đóng bởi | Còn thiếu / oracle cần ai |
|---|---|---|---|
| **B2-06-04** | Mot_phan (hạ) | F-06 ĐK 28 (28a 0 lượt, 28b chạm trần, 28c AI lỗi): không thay bằng luận giải, không chi, không chuyển nhật ký | Vế "gửi câu nguy cơ khi 0 lượt thì hiện hỗ trợ": ĐK 28 ghi [Đ] "bấm gửi bị chặn vẫn được coi là lần gửi để kiểm tại chỗ, chờ PO xác nhận"; danh sách cụm đáng lo chưa duyệt (chuyên môn); cơ chế phát hiện Dev chọn |
| **B2-06-05** | Du_ve (giữ) | F-06 ĐK 29 (29a "hết lượt cá nhân", 29b "hết ngân sách chung", không dòng chi cho câu thua) | Không thiếu vế nào của oracle. Phần [Đ] của ĐK 29 (câu thắng lỗi thì trả lượt) nằm ngoài oracle. ĐK 29 là ĐK mới chưa duyệt |
| **B2-11-06** | Du_ve (giữ) | F-11 ĐK 20 (20a/b/c): lịch B2 giữ Đã diễn ra, bàn giao B2 Cần xử lý, 48 giờ giữ nguyên (F-11 mục 17 ghi REQ-50d đã duyệt), Kết thúc không bàn giao, không hoàn tiền | Chữ oracle "B2 Cần xử lý" là trạng thái bàn giao, khác Cần xử lý của lịch; F-11 Tóm tắt còn viết gộp (R-16b 4.2). BA viết lại oracle, không cần người ngoài |
| **B2-08-04** | Mot_phan (hạ) | F-08 ĐK 13, 31: giờ lặp phải chọn mốc (đủ vế); giờ không tồn tại không tự dời | Oracle ghi cứng nhánh "mời sửa"; REQ-21, ĐK 31 và fixture A2-014 cho hai nhánh (mời sửa hoặc tính phần độc lập), việc chọn nhánh [Đ chờ PO/Dev]. PO chọn nhánh hoặc chấp nhận oracle hai nhánh. UTC A2-015 05:30Z/06:30Z tính lại khớp |
| **B2-09-06** | Mot_phan (hạ, mức nhẹ) | Không có ĐK mới R10. Nền: F-11 ĐK 4(b), F-09 ĐK 2 | Không ĐK đánh số nêu "E1 mở trực tiếp Tổng quan/Tâm sự hoặc dữ liệu J1, P1 bị từ chối như mã không có"; E1 không có màn S-06/S-07 nên bước oracle không thực thi như viết. BA sửa bước, Dev chốt cách quan sát |
| **B2-14-03** | Du_ve (giữ) | F-14 ĐK 4, 13, 18(b2) (tổng đã chi 50 USD: mọi tác vụ AI tính phí dừng; bài đã duyệt, lịch sử, hỗ trợ an toàn vẫn dùng được); F-06 ĐK 3, 16(c) | Chỉ sửa chữ oracle: "Tổng 50 USD" = tổng đã chi 50 USD; "FAQ" không là đối tượng trong đặc tả, ánh xạ sang bài kiến thức đã duyệt và hỗ trợ an toàn. BA làm được |

Kết quả: 3/6 đã đóng bằng ĐK mới (cả ba dựa ĐK R10 chưa duyệt), 3/6 vẫn thiếu vế (hai cần PO, một cần BA và Dev).

## 5. 26 ca "Đủ" chưa lấy mẫu

Danh sách: 58 Đủ trừ 32 ca đã lấy mẫu (danh sách 32 ở `bang-112-ca-tom-tat.md` mục 4): B2-02-01, 02-02, 02-03, 03-01, 03-06, 03-07, 04-02, 04-03, 04-04, 04-05, 05-01, 05-03, 05-04, 06-02, 07-05, 08-02, 08-06, 09-02, 09-03, 10-01, 10-02, 10-03, 10-04, 12-03, 13-03, 13-06.

Kết quả: **đúng 21, nghi ngờ 5, sai 0**. Chi tiết từng ca nằm ở cột `ghi_chu` của CSV; điểm cần nhớ:

- Nghi ngờ thực chất (2, đều hạ xuống Mot_phan): **B2-10-02** (oracle và F-10 ĐK 17 viết "khuynh hướng", bảng hiển thị và ĐK 12 của F-10 viết "phong cách"); **B2-13-06** (vế "xử lý theo chính sách đã duyệt" trỏ tới chính sách chưa có: thời hạn chuyên gia giữ bản đã nhận chờ PO/Dev, F-13 ĐK 17 [B]).
- Nghi ngờ nhẹ về chữ oracle (3, giữ Du_ve): B2-03-06 (ĐK 24 nói R3 không có "nút nguồn"), B2-03-07 ("bảng" không rõ), B2-05-04 ("hỏi chuyên gia" không là đích pilot, F-05 ĐK 22 đã viết lại).
- Đúng nhưng phát hiện đặc tả lệch: **B2-04-05**: F-04 ĐK 8 ghi thành viên thấy bản đã xác nhận gần nhất, ĐK 28(b) ghi thành viên thấy bản sửa (oracle không nêu vế này).
- Đúng nhưng nợ ID: B2-10-01 và B2-10-04 dựa vào F-10 mục 11 và mục 12 (không đánh số).
- Không phát hiện kết quả mong đợi sai về số học hay quy tắc.

## 6. Số ca còn cần người ngoài BA (lịch sử, trước Điều chỉnh Review 11; số hiện hành ở khung đầu tệp)

- 33 ca không Du_ve và không Baseline cần người ngoài để đóng phần còn thiếu: cần PO 31, Dev 11, chuyên môn 4 (các nhóm chồng nhau); chỉ **2** ca không cần PO (B2-09-06 cần BA và Dev; B2-14-08 chỉ Dev). Theo loại: Mot_phan 24, Cho_quyet_dinh 7, Thieu 1, Hoan 1.
- 24 ca Du_ve cần người xác nhận oracle (PO 10, Dev 8, chuyên môn 6).
- Tổng ca cần ít nhất một người ngoài BA: **57** trên 112 (5 Baseline_F01 không cần). Cũ (tệp lịch sử, theo `oracle_can`): 51 ca (PO 31, Dev 11, chuyên môn 9; Khong 61). Hai cách đếm khác nhau (cũ đếm oracle, mới thêm vế còn thiếu) nên không so trực tiếp.

## 7. Điều đáng chú ý (lịch sử, trước Điều chỉnh Review 11; số hiện hành ở khung đầu tệp)

1. Mức tăng ròng +16 không phải bằng chứng chất lượng tăng: nó là 21 ca nâng (18 nhờ ĐK R10 mới chưa duyệt, 3 nhờ ĐK F-07 có sẵn) trừ 5 ca hạ. PO nên duyệt hoặc bác từng ĐK R10 trước khi dùng số 74.
2. CAT-R10-01/02/03 vẫn còn mở trong văn bản F-07 (bản 6 không đổi, không có mục Bổ sung R10): ảnh hưởng trực tiếp B2-07-02, B2-07-08, và fixture D8-06/07/08/12.
3. Phụ thuộc quyết định chưa duyệt còn chặn: CH-03 (B2-06-01, 06-03, 06-07, 09-04, 09-07), REQ-38 (B2-05-06, 06-08, 11-08), #35 (B2-02-04, 12-05), nhãn "Chuyên gia tại thời điểm trả lời" (B2-03-04), giới hạn [10..500] và khách báo cáo (B2-12-01, 12-02), kỳ chi qua 0h (B2-14-04), danh mục loại gói (B2-10-05), nhánh giờ không tồn tại (B2-08-04), tiêu chí "đủ lối vào" (B2-09-08).
4. Lệch trong đặc tả cần BA sửa chữ, không cần người ngoài: F-04 ĐK 8 và 28(b); F-10 ĐK 17 và bảng hiển thị; F-11 Tóm tắt gộp hai "Cần xử lý"; F-06 có hai ĐK số 24; F-13 có hai mục số 9; F-14 ĐK 18(b) dùng cùng chữ "hết ngân sách chung" cho chạm nhóm chat 35 USD và chạm tổng 50 USD (PO xác nhận có cần phân biệt, R-16b 3.9).
5. Ghi nợ cũ của B2-01-02 và B2-01-03 (bước nút thảo luận "không đánh số") không còn đúng: F-01 ĐK 2, 3 đã đánh số bước đó. Phần "chỉ R1, R3; đếm 2" và "không tự gửi" thuộc F-03 ĐK 3 và F-02 ĐK 15, không là thiếu của F-01. Hai ca giữ Baseline_F01.
6. Cờ lệch số 14 chỉ số: F-14 mục 16 có 14 hàng (có "Người dùng đăng ký", không có North Star), `metrics-14.csv` có 14 ca (có M2-14 North Star, không có hàng đăng ký). Chi tiết ở `doi-chieu-12-journey-voi-112.md`.
7. B2-08-03 và mọi ca dùng A2-001: fixture đang cách ly; đáp án số do Golden/chuyên môn, không nằm trong kết luận Du_ve.

## Điều chỉnh Review 11 (mục A; 21/12/2026)

Theo R-19 (R19-3 và mục liên quan) và quarantine-map, sửa đúng 2 dòng của `bang-112-delta-hien-hanh.csv` (`bang-112-ca-chi-tiet.csv` không đụng **ở lần sửa 21/12**; bốn dòng sửa ngày 22/12, xem khung đầu tệp):

| Ca | Trước | Sau | Lý do và điều kiện trở lại Du_ve |
|---|---|---|---|
| B2-08-03 | Du_ve (nang) | **Mot_phan** (giu) | Tiền điều kiện ghi thẳng A2-001 (QUARANTINED); chỉ trở lại Du_ve khi fixture thay thế (không lấy từ A2-001) được chốt, hoặc oracle tách thành phần quan hệ (ĐK 32) và phần số do Golden/Chuyên môn |
| B2-11-06 | Du_ve (giu) | **Mot_phan** (ha) | Oracle "B2 Cần xử lý" còn gộp trạng thái bàn giao với trạng thái lịch; viết lại oracle tách hai trường thì trở lại Du_ve |

Bảng đếm sau điều chỉnh (script đếm lại 112 dòng): **Du_ve 72**, **Mot_phan 26**, Cho_quyet_dinh 7, Baseline_F01 5, Thieu 1, Hoan 1 = 112. Chuyển nhãn so với tệp cũ: 20 nâng, 6 hạ, 86 giữ. Trong 72 Du_ve: **19 nhờ ĐK mới R-16a/R-16b** (chưa duyệt), 53 nhờ ĐK hiện có. Các câu "74", "58 -> 74", "21 nhờ ĐK mới", "5 hạ", "21 nâng" ở trên là số **trước** điều chỉnh này (giữ làm lịch sử); số hiện hành là số trong mục này.

Đối chiếu 304 -> 299 (đọc `bang-112-ca-chi-tiet.csv`, `bang-192-ma-con-lai.csv`, `journeys-12.csv`, `metrics-14.csv`): 112 + 192 = 304 id khác nhau, giao rỗng; J2-02, J2-06, J2-08 và M2-05, M2-08 có trong 192; M2-05 (100/10/8, 80%, độ phủ 10%) khớp B2-14-07 và M2-08 (5/2/3, 40%) khớp B2-14-06; 304 - 3 - 2 = **299**. Không đổi nhờ điều chỉnh trên.

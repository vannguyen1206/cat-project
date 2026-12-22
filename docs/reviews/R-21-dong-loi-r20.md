# R-21 · Đối chiếu đóng lỗi R-20 (phần F-07, F-08, dữ liệu, sự cố)

**Người lập:** tác tử AI BA/QA nghiệp vụ, 2026-12-21; **cũng là người đã sửa** các tệp dưới đây, nên đây là **tự kiểm sau sửa, không phải rà độc lập** và không phải duyệt của PO. Căn cứ: `changes/lich-su-review/CAT_Prompt_hop_nhat_sau_Review_11.md` mục 9.1, 9.3.1–9.3.2; `reviews/R-20-review-11-doc-lap.md`. Không chạy phần mềm thật; mọi ca nghiệp vụ **NOT RUN**. Không ghi PO đã duyệt, không bổ nhiệm người, không công nhận Golden hay quy tắc Y/Đ/11/22/33.

**Phạm vi:** R20-01, 04, 05, 06, 07, 09 và R20-N1, N2, N3, N4, N6, N7. **Ngoài phạm vi tác tử này** (do tác tử khác): R20-02, R20-03 (F-12, F-13), R20-08, R20-10 (bản mẫu, nhật ký ảnh), R20-N5 (F-02 ĐK 49). Phần kiểm lại 45 màn, sổ 60 dòng, 304/299 của mục 9.1 không làm ở đây (chỉ kiểm lại 72/26/19 của bảng 112, xem R20-N3).

**Nghĩa của cột "Đề xuất trạng thái":** "Đã sửa văn bản, chờ rà độc lập" = bằng chứng sau sửa có trong kho và tự kiểm khớp, nhưng **chưa đóng** cho tới khi một người rà khác người sửa xác nhận. "Còn mở" = phần còn chờ quyết định hoặc người ngoài.

## 1. Bảng đóng lỗi

| Mã (mức R-20) | Bản trước | Bằng chứng bản sau | Kết quả kiểm lại (cách kiểm) | Phần còn chờ | Đề xuất trạng thái |
|---|---|---|---|---|---|
| **R20-01** (Nặng) | F-07 bản 7 md5 `65aed5d5…`: ĐK 36(d) "chưa có danh mục A thì mọi bài A giữ nháp" đứng cạnh ĐK 3, 22, Ví dụ kb-004 "bài A công bố được"; sau R-20 đã thêm câu "Thứ tự áp dụng" (ĐK 36 chưa hiệu lực) nhưng vẫn là "ghi câu nào ưu tiên", ĐK 3/22/Ví dụ không có chỉ dẫn; RR11-22 đối chứng và D8-13 bước 2 chỉ đúng một nhánh | F-07 bản 8: ĐK 3, 22, Ví dụ, ĐK 0, 25, 30, 31 ghi **điều kiện nhánh tại chỗ** (H hiện hành bản 6 / Q11 / chặt); mục "Bổ sung sau R-20 (bản 8)" có bảng ba phương án, văn bản thay thế đầy đủ khi chọn Q11 và bảng đồng bộ 13 chỗ; ĐK 36(b) nói rõ áp khi đã có danh mục; `km-va-d8-ca-kiem.md` D8-13 ghi nhánh; `rr11-ca-kiem.md` RR11-22 đối chứng ghi nhánh | Đọc lại toàn văn F-07 bản 8 theo bốn kịch bản: (1) một quản trị viên, bài A đủ điều kiện, chưa danh mục, chưa người rà; (2) như (1) nhưng có danh mục; (3) bài B đổi thành A; (4) v2 hủy duyệt. Mỗi kịch bản cho **một** kết quả trên mỗi nhánh, không câu nào của nhánh khác áp đồng thời. Không còn câu "PO đã xác nhận". | PO chọn H / Q11 / chặt / Q11' (Q11); danh mục A nếu chọn Q11; người rà phân loại: **chưa có người** | Đã sửa văn bản, chờ rà độc lập |
| **R20-04** (TB) | F-07 bản 7 dòng 3 "chỉ phần này (ĐK 36–37) cần rà delta"; mục kiểm "Rà delta bản 7 (ĐK 36–37): xem R-18"; `handover/goi-ban-giao-dev.md:21` gắn md5 bản 7 với "ĐK 1–35 (bản 6, R-15 ĐƯỢC)" | F-07 bản 8 dòng trạng thái khai: bản 6 md5 `a301ec21…` (R-15 ĐƯỢC chỉ cho bản 6), bản 7 md5 `65aed5d5…` = bản 6 + 4 chỗ (dòng trạng thái, ĐK 4, ĐK 36–37, mục kiểm), R-18 không phủ ĐK 4 và câu thứ tự áp dụng, R-20 CẦN SỬA; bản 8 liệt kê mọi chỗ sửa; mục kiểm bản 7 sửa phạm vi, thêm mục kiểm bản 8 | `diff /tmp/F-07-ban6-final.md` (md5 khớp `a301ec21…`) với bản 7 lưu ở `/tmp/r21-truoc/` cho đúng 4 chỗ như R-20 mục 2; `diff` bản 7 với bản 8 chỉ gồm các chỗ đã liệt kê | **`handover/goi-ban-giao-dev.md` dòng 21, 25, 50, 63 chưa sửa** (không thuộc tệp tác tử này được giao); md5 F-07 nay khác `65aed5d5…`: người giữ gói bàn giao cần cập nhật md5 và nhãn "ĐK 1–35 (bản 6, R-15 ĐƯỢC)" | Còn mở một phần (handover) |
| **R20-05** (TB) | F-07 dòng Mức chỉ định nghĩa [P]/[S]/[B]; ĐK 36–37 mang "[Đ]" ở vị trí mức; "A thuần túy", "nhóm không rõ" không định nghĩa; ĐK 37 kết thúc "(PO xác nhận quy tắc này, ca D8-13)"; D8-13 chỉ có câu hỏi mở, không có ca cho "hủy duyệt v2 không bật lại v1" | F-07 bản 8: dòng "Trạng thái đề xuất" riêng sau Mức; ĐK 36, 37 ghi "[S] · Trạng thái đề xuất: Đ"; ĐK 36(e) định nghĩa hai thuật ngữ; ĐK 37 thêm câu sửa "là yêu cầu PO xác nhận, PO chưa xác nhận (Q12)", nêu quan hệ với ĐK 34; `km-va-d8-ca-kiem.md` thêm **D8-13b** (hủy duyệt và thu hồi v2, ba biến thể) | Đọc lại; D8-13b có tiền điều kiện, bước, kết quả, điều cấm, nơi viết ĐK 4, 16, 34, 37, 5, 32; NOT RUN | Q12 chưa quyết; cách hiển thị đường dẫn cũ sau **hủy duyệt** (khác thu hồi) chưa có ĐK, ghi "chờ PO/Dev" | Đã sửa văn bản, chờ rà độc lập |
| **R20-06** (TB) | `rr11-su-co-ca-kiem.md` dùng RR11-01..14 trùng chữ với `rr11-ca-kiem.md` RR11-01..24, nghĩa khác (sau R-20 đã đổi thành RRI-01..14 nhưng chưa có bảng ánh xạ) | `rr11-su-co-ca-kiem.md` thêm "Bảng ánh xạ mã cũ" 14 dòng (mã cũ → RRI, mục tiêu, mã cùng chữ nghĩa khác); `quy-tac-su-co…` T-09 dẫn RRI-10 kèm ghi chú mã cũ; quy-tac mục 8 ghi T-01..T-10 khác T-01..T-22 Phụ lục B và T-01..T-07 F-11; bảng liên kết ở `so-van-de-ra-nguoc.md` mở đầu bằng định nghĩa ba bộ mã | `grep -rn "RR11-"` toàn `docs/`: các chỗ còn RR11 đều chỉ dòng sổ RR11-01..24 (F-06, F-12, F-14, handover, Review 11) hoặc là hồ sơ R-20; không chỗ nào dùng RR11-xx để chỉ ca sự cố dữ liệu | Không | Đã sửa văn bản, chờ rà độc lập |
| **R20-07** (TB) | `quarantine-map.md` mục 7 "31 tệp" (đúng lúc lập), R-20 đếm 35; ghi chú "Cập nhật sau R-20" chưa có thời điểm, chưa có danh sách theo nhóm | `quarantine-map.md` mục 8 mới: thời điểm đếm (UTC), danh sách theo nhóm, ba mốc 31 / 35 / số hiện tại, liệt kê tệp mới | `grep -rlI "A2-001" docs/` chạy hai lần: trước sửa 38 tệp (2026-12-21T18:40:45Z), sau sửa (số và giờ ghi ở `quarantine-map.md` mục 8) | Số tệp nhắc mã không đồng nghĩa số kết quả sai; danh sách 30 trực tiếp + 21 gián tiếp **không đổi** | Đã sửa văn bản, chờ rà độc lập |
| **R20-09** (TB) | `nguyen-nhan-goc…` RC-10 phê kiểm không tái lập, nhưng mục 3 dùng "tập lệnh tạm ngoài kho, không lưu" cho 31/31, 28/28, 0 sai lệch | `test-data/errata/kiem-du-lieu/`: `kiem_bo02.py` (chỉ dữ liệu trong kho, không mạng), `HUONG-DAN-TAI-LAP.md` (đầu vào có md5, phương pháp, phiên bản Python và tzdb, kết quả, phần không tái lập được), `ket-qua-2026-12-21.txt`; RC-10 và mục 3 thêm ghi chú trỏ tới | Chạy hai lần, chỉ khác dòng thời điểm; mã thoát 0. Đối chứng âm (đổi kỳ vọng H2-05 trên bản sao `/tmp`) báo LECH 27/28. **Phát hiện mới:** mẫu số cũ không tái lập: 57 ca tính được trên 60 dòng có ngày (cũ ghi 55/58) và 33 ca có tổng chữ trên 37 dòng có tên (cũ ghi 35); kết luận 0 sai lệch giữ nguyên | Bốn mốc JPL, đối chiếu 10 thiên thể và Astrodienst vẫn không tái lập được bằng tập lệnh (đọc qua công cụ có mô hình rút gọn); khác biệt tzdb 2026c/2026e chưa đánh giá | Đã sửa phần kiểm nội bộ; phần nguồn ngoài còn mở |
| **R20-N1** | `quy-tac-su-co…` điều cấm 8 dẫn "F-07 ĐK 37" cho nguồn bị thu hồi | Điều cấm 8 dẫn F-07 ĐK 5, 24, 35; ĐK 37 chỉ cho phiên bản bị thay, hủy duyệt, thu hồi; có ghi chú sửa | Đọc toàn văn F-07 ĐK 5, 24, 35, 37 bản 8: đúng chủ đề | Không | Đã sửa văn bản, chờ rà độc lập |
| **R20-N2** | `nguyen-nhan-goc…` mục 4 "một lần gửi sáu mốc ... (A2-033..040 một nửa)" | Thêm "Đính chính R-21": số mốc trong lần gộp không xác định được (không lưu raw), bị loại; **số mốc A2-033..040 đã kiểm qua JPL = 4** (033, 034, 037, 040); 035, 036, 038, 039 chưa kiểm qua JPL; dòng "8 ca" ở mục 3 ghi rõ là so bảng mốc USNO trong kho, không phải JPL | Đọc lại bảng mục 4: đúng 4 dòng raw; `quarantine-map.md` mục 6 câu "8 thiên thể khớp JPL" nói về 8 thiên thể của A2-001, không phải mốc A2-033..040 (không mâu thuẫn) | Không | Đã sửa văn bản, chờ rà độc lập |
| **R20-N3** | `bang-112-delta-tom-tat.md` mục 2, 3, 6, 7 còn 74/24, "21 nâng, 5 hạ"; mục 3, 7 "F-07 bản 6 không đổi" | Khung "SỐ HIỆN HÀNH" đầu tệp: 72/26/7/5/1/1, 19 Du_ve phụ thuộc ĐK đề xuất, 20 nâng / 6 hạ / 86 giữ; "SỐ LỊCH SỬ" 74/24; bốn tiêu đề mục 2, 3, 6, 7 gắn "(lịch sử)"; câu F-07 cập nhật (bản 7, 8; B2-07-02, 07-08 vẫn Mot_phan) | `kiem_bo02.py` đếm lại CSV md5 `77da1466…`: 112 dòng, 72/26/7/5/1/1, 19 | Các số suy ra ở mục 6 (33, 57) chưa tính lại theo số hiện hành | Đã sửa văn bản, chờ rà độc lập |
| **R20-N4** | F-07 ĐK 16 và Ví dụ giữ "mọi lần dùng mới dùng v2" không chỉ dẫn ĐK 37 | ĐK 16 và Ví dụ thêm "ở kênh v2 được phép; kênh không được phép thì dừng, không quay về v1; hủy duyệt hoặc thu hồi v2 không bật lại v1 (ĐK 27, 34, 37; D8-13, D8-13b)" | Đọc lại ĐK 4, 16, Ví dụ, 37: cùng một nội dung | Q12 | Đã sửa văn bản, chờ rà độc lập |
| **R20-N6** | `nguyen-nhan-goc…` cột "Cách ngăn lần sau" (RC-07, 08, 11) dễ đọc thành quy tắc sản phẩm | Ghi chú dưới chú giải mức bằng chứng: cột là **gợi ý phương pháp kiểm cho Dev/QA và người giữ pack**, không phải quy tắc sản phẩm hay giải pháp kỹ thuật bắt buộc; `HUONG-DAN-TAI-LAP.md` mục 6 ranh giới tương tự | Đọc lại | Không | Đã sửa văn bản, chờ rà độc lập |
| **R20-N7** | `rr11-ca-kiem.md` RR11-04 dẫn F-07 ĐK 9, 17 (thiếu ĐK 32); RR11-15 dẫn ĐK 3 (thiếu ĐK 36(c)) | RR11-04 thêm F-07 ĐK 32; RR11-15 thêm F-07 ĐK 36(c) (trạng thái đề xuất Đ) | Đọc toàn văn F-07 ĐK 32, 36(c) | Không | Đã sửa văn bản, chờ rà độc lập |

## 2. Mâu thuẫn hoặc phát hiện còn lại sau sửa

1. **Gói bàn giao lệch phiên bản F-07** (`handover/goi-ban-giao-dev.md` dòng 21, 25, 50, 63): vẫn md5 bản 7 và nhãn "ĐK 1–35 (bản 6, R-15 ĐƯỢC)". Cần người giữ gói cập nhật md5 F-07 bản 8 và F-08 bản 4.
2. **Mẫu số kiểm thần số học cũ không tái lập** (55/58, 35) so với lần chạy có tập lệnh (57/60, 33): không đổi kết luận, nhưng các tài liệu trích số cũ nên trích số mới.
3. **Mã T trùng chữ** giữa `quy-tac` (T-01..T-10), Phụ lục B `requirements.md` (T-01..T-22) và F-11 mục 11 (T-01..T-07): đã ghi chú, không đổi mã; nếu PO muốn mã duy nhất thì cần một lần đổi có bảng ánh xạ.
4. **R11.1 của sổ rà ngược** (không sửa vì là dòng cũ): RR11-22 "Đã đủ" chỉ đúng phần chính; RR11-04 "Thiếu một phần" có vế đã nằm ở F-07 ĐK 32. Ghi ở bảng liên kết, chờ người giữ sổ quyết có sửa phân loại.
5. **F-02, F-04, F-10..F-14** đang được tác tử khác sửa cùng vòng; các dòng bảng liên kết dẫn tới đó ghi "chưa xác minh toàn văn".

## 3. Tệp đã sửa hoặc tạo trong lần này (md5 sau sửa ghi trong báo cáo gửi người điều phối)

Sửa: `features/F-07-quan-tri-kho-tri-thuc.md` (bản 8), `features/F-08-lap-la-so-theo-phuong-phap.md` (bản 4), `design/quy-tac-su-co-du-lieu-va-tri-thuc.md` (điều cấm 8, ghi chú mã T, T-09, mục 10, 11), `design/so-van-de-ra-nguoc.md` (chỉ thêm mục "Bảng liên kết RR11/T/RRI"; 310 dòng cũ không đổi, đã `diff`), `test-data/rr11-ca-kiem.md`, `test-data/rr11-su-co-ca-kiem.md`, `test-data/km-va-d8-ca-kiem.md`, `test-data/bang-112-delta-tom-tat.md`, `test-data/errata/nguyen-nhan-goc-bo-du-lieu-02.md`, `test-data/errata/quarantine-map.md` (mục 8), `knowledge-draft/phieu-6-bai-A.md` (bảng trình). Tạo: `test-data/errata/kiem-du-lieu/` (3 tệp), `test-data/errata/mau-bang-chung-astrodienst-A2-001.md`, tệp này. Bản trước sửa lưu tạm ở `/tmp/r21-truoc/` (ngoài kho, có thể mất). Không sửa F-01 (md5 `c0fa9d1d609bfe2d25ed24676f9ff1ad` giữ nguyên), `requirements.md`, feature khác F-07/F-08, `prototype/`, `design/ui`, đặt lịch.

## 4. Giới hạn của người lập

Cùng người sửa và người kiểm; không mở nguồn ngoài (JPL, Astrodienst); không kiểm chuyên môn chiêm tinh, thiên văn, thần số học; không đọc toàn văn F-02, F-04, F-10..F-14; không chạy prototype. Kết luận "đã sửa" chỉ là đối chiếu văn bản.

## Bổ sung 2026-12-22

**Người lập:** cùng tác tử AI đã sửa; đây là **tự kiểm, không phải rà độc lập**, không phải duyệt của PO. Phần trên giữ nguyên làm lịch sử. Căn cứ: `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md`, `reviews/R-23-review-doc-lap-vong-hop-nhat.md`. Lần này chỉ đọc dữ liệu trong kho, không gọi JPL hay Astrodienst. Mọi ca nghiệp vụ **NOT RUN**.

### A. Phiên bản và md5

| Tệp | Trước sửa | Sau sửa | Bản lưu |
|---|---|---|---|
| F-07, mốc PO đã đọc (bản 6) | `a301ec21c26a7c57b275ea8fd28b94a0` | không áp dụng | `features/baseline/F-07-ban6-a301ec21.md` |
| F-07 bản 8 → bản 9 | `cceecb58778d7221bbabc509d916e9f5` | `309a2d499f55ce0178a2334d9cec3b5f` | `features/baseline/F-07-ban8-cceecb58.md` |
| F-08 bản 4 → bản 5 | `224fd7896cca2f057f819b36710873dc` | `a2fda6a2e650c28633ea658b0a0a0b38` | `features/baseline/F-08-ban4-224fd789.md` |

F-01 vẫn `c0fa9d1d609bfe2d25ed24676f9ff1ad`; `requirements.md` vẫn `83c87893b9ce8d293a0682b5e8ceea82`. Dẫn chiếu đổi theo cách xếp lại ĐK 36: 36(b) cũ (người khác rà) nay là **36(c)**; 36(c) cũ (độc lập) nay là **36(d)**. Bảng ở mục 1 phía trên dùng số của bản 8.

### B. Trạng thái mã R-20 thuộc phạm vi

| Mã | Đã đọc và kiểm gì | Kết quả |
|---|---|---|
| R20-01, 04, 05, 06, 07, N1, N3, N4, N7 | R-23 đã kiểm và ghi đóng ở mức văn bản. Bản 9 của F-07 đổi chữ ở R20-01, 05, N4, N7 | Giữ kết luận R-23 cho bản 8; **phần chữ bản 9 chưa rà độc lập**. R20-04 còn md5 cũ ở gói bàn giao |
| **R20-N2** | Đọc `golden-oracle-ung-vien.md` mục 1b và `nguyen-nhan-goc-bo-du-lieu-02.md` mục 4 | Câu "035, 036, 038, 039 chưa kiểm qua JPL" ở mục 1 **không đúng hẳn**. Kho có số JPL cho cả 8 mốc từ một lượt đọc; chỉ 033, 034, 037, 040 có dòng phản hồi gốc. Đã đính chính văn bản. **Đóng phần văn bản; bằng chứng gốc của 4 mốc còn thiếu** |
| **R20-N6** | Đọc ghi chú ở `nguyen-nhan-goc…`; tìm RC-07, RC-08, RC-11, tzdb, Decimal, float trong `features/`, `quy-tac-su-co…`, `requirements.md`, `changes/`, `handover/` | Ghi chú "gợi ý phương pháp kiểm, không phải quy tắc sản phẩm" có thật; không thấy gợi ý nào đã thành quy tắc sản phẩm. **Đóng** |
| **R20-09** | Chạy lại `kiem_bo02.py`: mọi kiểm khớp. Tập lệnh mới `liet_ke_id_mau_so.py` in danh sách ID (bảng C) | **Đóng phần nội bộ**; nguồn ngoài vẫn mở |
| **R20-10** | Chỉ đối chiếu số trong R-22 bản 2026-12-21: 53 lượt xem, 49 tệp, trên 132 ảnh `r12/`; 83 chưa xem; 32 ảnh trình PO đã được AI xem. R-23 xem 13/32 ảnh | 132 − 49 = 83, khớp. **Người chưa xem ảnh nào.** Ảnh vòng này do tác tử khác cập nhật, không kiểm ở đây |

### C. R20-09: vì sao mẫu số khác nhau (mã N2-…)

| Số | Nghĩa | ID |
|---|---|---|
| 60 | dòng có trường ngày | 001..060 |
| 58 (cũ) | bỏ hai ngày không có thật | 001..053, 055, 057..060 |
| 57 (mới) | tính được | 001..053, 057..060 |
| 55 (cũ) | 58 − 3, trong đó 054 và 056 bị trừ hai lần (58 đã bỏ sẵn), chỉ 055 là trừ đúng | không có tập ID thật; trừ đúng theo ID thì ra 57. Đây là **suy luận**, không có ghi chép gốc |
| 35 (cũ) | tập lệnh cũ coi là có tên | 024..053, 055, 057..060 |
| 33 (mới) | có tổng chữ để so | 024..056 |

Bộ 35 cũ thừa 057..060 và sót 054, 056, nên thực chất chỉ so 31 ca có tổng chữ. Không đáp án nào thay đổi. Tập lệnh cũ lưu nguyên văn ở `test-data/errata/kiem-du-lieu/lich-su-kiem-lan-dau-2026-12-21.py.txt`.

### D. Tách hai bộ bằng chứng JPL

- **Bộ A:** 10 thiên thể của A2-001 tại một mốc; 8 khớp, 2 lệch. **A2-001 vẫn cách ly.**
- **Bộ B:** chỉ kinh độ **Mặt Trời**, 8 mốc A2-033..040; 4 mốc có dòng gốc. Bộ B không chứng minh gì cho Mặt Trăng, hành tinh, nhà hay A2-001.

| Cách xử lý | Tệp |
|---|---|
| Đã sửa để tách | `test-data/errata/A2-001-errata.md`, `nguyen-nhan-goc-bo-du-lieu-02.md`, `kiem-du-lieu/HUONG-DAN-TAI-LAP.md` (cùng thư mục errata); `knowledge-draft/golden-oracle-ung-vien.md`, `tong-ket-goi-noi-dung.md`, `goi-can-cu-nhom-B-C.md` |
| Đã tách sẵn, không sửa | `research/RS-05-ke-hoach-benchmark-ai-va-golden.md`, `test-data/anh-xa-bo-du-lieu-02.md` |
| Giữ vì là lịch sử hoặc đầu vào | `handover/phu-luc-lich-su-review-09.md` dòng 52 ("16 phép kiểm" gộp hai bộ), `changes/CAT_Review_11_*`, `reviews/R-19…`, `test-data/bang-112-ca-tom-tat.md` dòng 215, README Bộ 02 |

### E. Còn lại

1. `handover/goi-ban-giao-dev.md` dòng 21, 63, 75, 76 cần đổi sang F-07 bản 9 và F-08 bản 5 với md5 ở bảng A.
2. DX-01 phía F-11, F-12 chưa thấy áp; sáu vai chuyên môn vẫn chưa có người.
3. F-06 (tác tử khác sửa) nay cùng hướng với F-07 ĐK 38; ĐK 35 còn giữ phương án rộng hơn làm lịch sử, PO cần chọn ở Q14.
4. Danh mục DMA-1..5 chỉ là đề xuất. DMA-5 do Agent thêm; bỏ DMA-5 thì kb-004 giữ nháp.

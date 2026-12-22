# CAT – Báo cáo hợp nhất sau Review 11 (một báo cáo theo mục 10 của chỉ dẫn hợp nhất)

Ngày 2026-12-21. Thay thế làm báo cáo chính cho vòng này; `CAT_Review_11_Bao_cao_tong_hop.md` giữ làm đầu vào lịch sử. Mọi nội dung là bản nháp của tác tử: **chỉ F-01 bản 3 được PO duyệt** (md5 `c0fa9d1d609bfe2d25ed24676f9ff1ad`, không đổi; `requirements.md` không đổi). Không ghi PO duyệt, không bổ nhiệm người, không công nhận Golden, 0 ca phần mềm đã chạy, không giải pháp kỹ thuật, không commit/push. Ba lớp trong mọi bản sửa: đã có căn cứ / chỉ đạo PO / đề xuất [Đ].

## 1. Kết luận điều hành và phạm vi thay đổi
- **Chỉ đạo PO "đặt lịch trước, mua gói sau" đã đưa vào F-10 (ĐK 22–26), F-11 (ĐK 23–39), CH-07 (mã tạm), bản mẫu UX03.** Khách gửi yêu cầu, chuyên gia nhận/đề xuất khác/hỏi làm rõ/từ chối không bị buộc, chỉ sau đồng thuận mới mở bước mua (pilot: xác nhận gói 0 đồng). Mọi lối vào mua cũ bị thay; bản mẫu chặn nút Mua ở cả 5 lối vào.
- Có xung đột câu chữ với baseline (REQ-13, REQ-14/50a "lúc đặt", REQ-50d, REQ-27): đã trích nguyên văn ở CH-07, **chưa sửa requirements.md**.
- Đã đóng phần lớn lỗi R-20 (mục 2), sửa F-07 (bản 8, ba nhánh điều kiện, hết hai câu trái nhau), F-08 bản 4 (đính chính kết quả sai), thêm ĐK cho F-02/04/06/09/14, quy tắc sự cố dữ liệu và bảng liên kết RR11/T/RRI.
- Bản mẫu UX01..08 + 3 hành trình: 358 kiểm tự động đạt; 32 ảnh trình PO.
- **Rà độc lập R-23: CẦN SỬA, 1 Nặng (đích sau đăng nhập của "Đặt lịch" trái nhau giữa F-02 và F-10/F-11). Đã sửa; phần sửa chưa rà lại.**

## 2. Đóng R-20
Bảng đầy đủ: `reviews/R-21-dong-loi-r20.md`; kiểm độc lập: `reviews/R-23-...md`.
| Mã | Kết quả |
|---|---|
| R20-01, 05 (F-07) | Sửa; R-23 xác nhận đóng ở mức văn bản. F-07 bản 8 md5 `cceecb58…`; bản 6 `a301ec21…` (PO đã đọc); R-15 chỉ áp bản 6 |
| R20-02, 03 (F-12/F-13) | Sửa; R-23 xác nhận. Còn lệch nhỏ: F-13 ĐK 20 "xem xét chế tài" so với F-12 mục 8 (R23-05): đã ghi chú đề xuất chờ Q06 |
| R20-04 | Khai đúng phần thay đổi; md5 gói bàn giao đã tính lại |
| R20-06, 07 | Tách RR11/RRI + bảng ánh xạ; đếm A2-001 có mốc thời gian (31 → 35 → 43 → 44 hiện tại) |
| R20-08 | Hết ca gán cứng; chạy lại độc lập 358/358 |
| R20-09 | Một phần: script kiểm dữ liệu tái lập được; phần nguồn ngoài (Astrodienst) vẫn chưa mở |
| R20-10 | Nhật ký ảnh R-22 có; **83 ảnh r12 chưa ai xem** |
| N1, N3, N4, N5, N7 | Đóng (R-23). N2, N6: R-23 không kiểm lại |
Ba lỗi Nặng R-18 không tái phát (R-23).

## 3. Sổ quyết định hợp nhất (PO chọn riêng từng ý; Agent không ghi thay PO)
Ánh xạ: 5 nhóm Review 10 (`phieu-quyet-dinh-review-10.md`), 10 đề xuất Review 11 (`CAT_Review_11_Bao_cao_tong_hop.md` mục 6), Q01–Q15. Không hỏi lại nguyên tắc đặt lịch trước mua sau (đã là chỉ đạo).
| Nhóm | Ý cần chọn (khuyến nghị) |
|---|---|
| Dịch vụ (Q01–Q03, Q05–Q07) | 1 pilot miễn phí (chọn); 2 nội dung gói/tổng kết (chọn gói mẫu để thử); 3 giữ hay bỏ trạng thái "Chờ xác nhận/Đã từ chối" (giữ); 4 phản hồi 24h; 5 xem đề nghị 12h; 6 giữ chỗ 15 phút (chỉ nhánh có phí); 7 chuẩn bị theo gói; 8 trần bài/ngày; 9 một yêu cầu mở/khách–chuyên gia–chủ đề; 10 một lượt hỏi làm rõ; 11 thư cho từng sự kiện mới (một thư trung tính, sửa REQ-27); 12 nghĩa "Đã bàn giao" (A của CH-DRAFT-A hay B mục 4.2); 13 mốc biên 11:00 (A hay B); 14 Q03 phản ánh từ khi có yêu cầu, 7 ngày sửa; 15 đường dữ liệu cho người bị khóa (Q06/#35); 16 **mở thu phí là quyết định riêng, chưa chọn** |
| Tri thức (Q11, Q12, Q14) | F-07 loại A: giữ bản 6 hiện hành / Q11 (danh mục A PO duyệt trước, chưa có thì giữ nháp) / chặt; Q12 một bản hiệu lực; Q14 chặn nguồn cộng đồng tự do cho AI. Khuyến nghị: Q11, Q12, Q14 chọn |
| Tính toán (Q13, Q15) | Đính chính kết quả sai tách khỏi người dùng sửa dữ liệu (chọn); đề xuất sửa REQ-27; giờ lặp "chưa biết" (thiếu); Golden riêng |
| AI và ngân sách (Q08–Q10) | Hỏi tiếp CH-03; hữu ích theo bài+phiên bản CH-06; 10 lượt/ngày; 35+15 USD, chi chat dừng chat dù tổng <50 (không phải duyệt chi); chữ thông báo "AI đang tạm dừng"; mốc lượt: lúc nhận (Dev xác minh); chạy phân tích thử F-14 ĐK 22 hay không |
| Khác | Q05 tự nghỉ/đình chỉ; F-04 ĐK 30 mặc định bỏ chọn đính kèm (đổi hành vi); "Chủ đề của tôi" chỉ là cách trình bày; A1 (điều phối) làm gì ở UX03; **"Lưu vào ghi chú từ Khám phá" trái F-01 bản 3, REQ-06: cần CH riêng nếu muốn** |

## 4. RR11 / T / RRI, ĐK và ca thuận–ngược
- Bảng liên kết 48 dòng ở cuối `design/so-van-de-ra-nguoc.md` (310 dòng cũ không đổi, đã diff); điều khoản gốc, phần đã có, phần sửa, vai (đều "chưa có người"), ca phản chứng. Mã T trùng chữ với Phụ lục B và F-11: đã ghi chú.
- Ca kiểm (tất cả NOT RUN): `test-data/dat-lich-truoc-ca-kiem.md` 22 ca DL- (6 mới, 9 trùng một phần, 7 trùng); `luong-doc-luu-ai-ca-kiem.md` 29 dòng (2 mới, 16 trùng một phần, 11 trùng); `rr11-ca-kiem.md` 24; `rr11-su-co-ca-kiem.md` RRI-01..14; D8-13/13b và KM-T05.c cho ca 15–16. Mã không trùng giữa các tệp (R-23). Số 299 đơn vị giữ trước bổ sung; ca mới không cộng thẳng khi trùng.
- Ngoại lệ chưa xử lý: ca B2-10-03/05/06, B2-11-02, DSP-01/15 còn tiền điều kiện theo luồng cũ.

## 5. Chất lượng dữ liệu, nguồn, quyền nội dung, sáu bài A, Golden, A2-001
- A2-001 giữ cách ly; 30 ca trực tiếp, 21 gián tiếp; hai ứng viên 327,583333° và 40,400000° chưa là Golden. Mẫu ghi bằng chứng Astrodienst (`errata/mau-bang-chung-astrodienst-A2-001.md`): **chưa mở được nguồn, chưa ghi giá trị**. JPL mới kiểm 4 mốc Mặt Trời (A2-033/034/037/040); 035, 036, 038, 039 chưa.
- Script kiểm dữ liệu tái lập được: `test-data/errata/kiem-du-lieu/` (có đối chứng âm). Mẫu số kiểm thần số học cũ không tái lập (script đếm 57/60 và 33; bản cũ 55/58 và 35); kết luận 0 sai lệch không đổi.
- Quy tắc sự cố (nghi ngờ → truy vết → xác minh → sửa → thông báo → đóng) ở `design/quy-tac-su-co-du-lieu-va-tri-thuc.md` mục 10; ĐK đề xuất DX-01 (thẩm quyền chuyên môn), DX-02 (chỉ dẫn gián tiếp) chờ áp. Sáu bài KBD-A-01..06: bảng trình ở `knowledge-draft/phieu-6-bai-A.md`, **tất cả giữ nháp**; đủ quyền: 0.

## 6. Quy trình dịch vụ, trạng thái, thông báo, vận hành khi thiếu người
`design/dat-lich-trang-thai-va-thong-bao.md`: tách 4 loại (yêu cầu, giữ chỗ, lịch chính thức, bàn giao) + 4 trục + thông báo + chỉ số. Mốc 24h/12h/15 phút/chuẩn bị, tải công việc, chống trùng: đề xuất. `van-hanh-ho-tro-pilot.md`: mức Khẩn/Cao/Thường, giao ca, nguy cơ 48h; chưa người trực → ngừng nhận lịch mới; không hứa 24/7. Người bị khóa/mất email: F-12/F-13 ĐK 20–21 (đề xuất, chờ Q06/#35). Chế tài 24h/7 ngày là đề xuất.

## 7. Bản mẫu UX01..08, bộ ảnh, ba hành trình
- 358 kiểm đạt, 0 trượt (166 desktop + 166 phone + 26 chung/zoom/ngang), 0 ca gán cứng; lần đầu có 9 trượt thật đã sửa; R-23 chạy lại độc lập 358/358. 23 cặp màu đạt WCAG (thấp nhất 3,24:1 cho mức 3:1); focus, zoom 200%, ngang: đạt bằng script.
- Ảnh: AI xem 53 lượt/49 tệp, cả 32 ảnh `prototype/screens/ux-luong/trinh-po/` (mục lục `MUC-LUC.md`); R-23 xem lại 13, không phát hiện mô tả sai. **Chưa người nào xem.** 83 ảnh r12 chưa xem; 68 ảnh cũ lỗi thời hoàn toàn (`KHO-ANH.md`).
- Lỗi nhẹ còn: nhãn lặp, 2 nút chính ở HT1-S3, thanh điều hướng đánh dấu sai ở UX01, A1 không có thao tác đối soát, nút nổi che nội dung khi zoom 200%/ngang. Không kiểm: trình đọc màn hình, máy thật, người dùng thật. Ba hành trình HT1–HT3 chỉ chạy một cỡ màn (R23-07).

## 8. Ma trận D1..D6, đối chiếu E/G, phiên bản, checksum
`handover/goi-ban-giao-dev.md` mục 1–2 (md5 tính lại), mục 6 (E1..E5), mục 7 (D1..D6). Cột B vẫn chỉ F-01; không feature nào được nâng trạng thái. D1 có thể trình trước.

## 9. Điều kiện còn thiếu để pilot thật
Nguồn/quyền: 0 bài đủ; xác nhận chuyên môn, người rà độc lập, người tiếp nhận/trực/thay, người xác nhận số liệu/phương pháp/luận giải: **chưa có người** (PO phải phân công); Golden: 0; benchmark AI chưa chạy; kênh thu phí và đối soát chưa chọn (mở thu phí là quyết định riêng); ý kiến luật sư VN, bảo mật, ngân sách 35+15 USD (chưa duyệt chi); phần mềm thật 0 ca.

## 10. Tệp thay đổi, bằng chứng, câu hỏi PO còn cần quyết
Features: F-02, F-03, F-04, F-05, F-06, F-07 (bản 8), F-08 (bản 4), F-09, F-10..F-14. Changes: CH-07 (mới, mã tạm), CH-DRAFT-A, bản chỉ đạo. Design: dat-lich-trang-thai-va-thong-bao, hanh-trinh-gia-tri-va-dieu-huong (mới); dich-vu-chuyen-gia, ca-mau-chuyen-gia-p1, van-hanh-ho-tro-pilot, quy-tac-su-co, so-van-de-ra-nguoc, ux.md (S-21), ui/*. Test-data: các tệp ca kiểm ở mục 4, errata/*. Reviews: R-17 (vòng 3), R-21, R-22, R-23. Prototype và ảnh. design-check: tất cả ĐẠT.
**Lỗi còn mở sau R-23 (chưa sửa):** R23-02 tham chiếu chéo F-11 ĐK 39/F-14 ĐK 23 cũ; R23-03 ma-tran-hanh-dong 21 dòng U3/U4 chưa nối F-11 ĐK 23–39; R23-06 F-14 thiếu 5 chỉ số vận hành F-11 giao; R23-07 ảnh trình PO thiếu UX02/05/06; R23-08 UX07-S2 có nút/lời nhắc ngoài F-06 ĐK 37; 13 lỗi Nhẹ. Đã sửa nhưng chưa rà lại: R23-01, 04, 05.
**Câu hỏi PO thực sự còn cần quyết:** các ý ở mục 3; người đảm nhận các vai ở mục 9; có mở CH cho "Lưu vào ghi chú từ Khám phá" hay bỏ.

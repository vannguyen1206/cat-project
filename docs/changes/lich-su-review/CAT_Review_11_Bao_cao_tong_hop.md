# CAT – Review 11: Business Closure & Delivery Readiness – Báo cáo tổng hợp

Ngày 2026-12-21. Bản nháp của tác tử, **chưa có duyệt nào của PO ngoài F-01 bản 3**. Không bổ nhiệm người, không công nhận Golden, không xác nhận nội dung chuyên môn, không chạy ca phần mềm (0 ca chạy), không commit/push, không dịch vụ thật, không chi tiền.

## 1. Tóm tắt điều hành
- Đã đóng Review 10 về số liệu: 45 màn = 6 đủ + 33 thiếu trạng thái + 6 ngoài pilot (10 màn thiếu hẳn nằm ngoài 45); DSP-04 sửa thành "Thiếu một phần" (8/27/4/9/4/2/6 = 60); bảng 112 ca = Du_ve 72 / Mot_phan 26 / Cho 7 / Baseline 5 / Thieu 1 / Hoan 1 (19 ca Du_ve nhờ ĐK [Đ] chưa duyệt); 304 mã = 299 đơn vị; A2-001 hiện nằm trong 35 tệp (chỉ nhắc, không dùng giá trị sai).
- Rà ngược từ 12 hậu quả: 24 dòng mới RR11-01..24 (loại 15 ý trùng), 24 ca NOT RUN. Ba phát hiện nặng nhất: không có đường đính chính khi lá số đã phát hành bị phát hiện sai (RR11-01); chỉ dẫn gián tiếp trong nội dung cộng đồng/nguồn có thể điều khiển AI (RR11-21); không ai có thẩm quyền chấm nội dung chuyên môn của đầu ra chuyên gia (RR11-06).
- Chất lượng dữ liệu: 16 nguyên nhân gốc cho Bộ 02; kiểm nội bộ 31/31 UTC, 55 ca thần số, 28/28 chia nhà khớp, JPL Mặt Trời 4/4 khớp; **A2-001 sai ở Sao Hỏa (+59,99°) và Sao Thổ (+30,01°) lọt qua mọi kiểm nội bộ vì gói nhất quán với chính nó**; A2-001 vẫn cách ly.
- UI/UX vòng 2: nguyên mẫu tách khung sản phẩm khỏi ngăn thử nghiệm, 8 luồng, trạng thái hết lượt/ngân sách/đồng thời; 224 kiểm tự động đạt (R-20 chạy lại: khớp; thực chất 222 có kiểm). Ảnh chỉ do AI xem một phần, chưa người nào xem.
- Rà độc lập R-20: **CẦN SỬA, 1 Nặng** (F-07 ĐK 36(d) mâu thuẫn ĐK 3/22/kb-004). Đã sửa bằng thứ tự áp dụng rõ ràng; **phần sửa chưa rà lại**.
- Không có gì mới đủ điều kiện chuyển cột B; cột B vẫn chỉ F-01.

## 2. Đóng Review 10
| Việc | Kết quả | Bằng chứng |
|---|---|---|
| Rà lại 3 Nặng R-18 | R18-02, R18-03 hết lỗi; R18-01 hết Nặng, còn sót chữ ở F-12 mục 8 (đã sửa, chưa rà lại) | `reviews/R-20-review-11-doc-lap.md` |
| F-07 bản 7 so với bản 6 | Bản 6 md5 `a301ec21…` khớp; khác đúng 4 chỗ: header, ĐK 4, ĐK 36–37, checklist; phần còn lại giống hệt. Lỗi mới R20-01 ở ĐK 36(d) đã sửa | R-20 |
| 45 vs 6+33+10 | Đúng là 6+33+6=45 | `design/ui/kiem-ke-man-hinh.md` |
| DSP-04 | Sửa | `design/so-van-de-ra-nguoc.md` |
| 112 ca / 299 / A2-001 | Đối chiếu bằng script; 2 ca hạ nhãn (B2-08-03, B2-11-06) | `test-data/bang-112-delta-*`, `errata/quarantine-map.md` mục 7 |
| 53 ảnh + bằng chứng về thư mục dự án | Có trong thư mục làm việc; chép về máy ở bước cuối (xem mục 10) | `prototype/screens/ux-luong/` |
Không xóa lịch sử, không đổi mã ca.

## 3. Rà ngược (delta)
24 dòng ở cuối `design/so-van-de-ra-nguoc.md` (mục Review 11) và `test-data/rr11-ca-kiem.md`. Phân loại: Thiếu một phần 10, Thiếu hẳn 8, Đề xuất mới 3, Mâu thuẫn 1, Chờ xác nhận 1, Đã đủ 1. Năm rủi ro mới lớn nhất: (1) đính chính kết quả đã phát hành; (2) chỉ dẫn gián tiếp vào AI; (3) thiếu người đánh giá chuyên môn; (4) mất email/người thứ ba mất quyền; (5) pilot miễn phí không chứng minh nhu cầu trả tiền và chỉ số lẫn nguồn lịch, kèm yêu cầu tiền ngoài lịch hẹn. Giới hạn: F-01..F-09 chỉ đọc theo từ khóa ở ĐK đã trích, dòng phụ thuộc ghi "chưa xác minh toàn văn". Chưa đưa thành ĐK trong feature (cần rà delta riêng).

## 4. Quy tắc chất lượng dữ liệu và sự cố
`design/quy-tac-su-co-du-lieu-va-tri-thuc.md`: chuỗi cách ly → truy vết ảnh hưởng → xác minh → bản sửa → thông báo → hồi quy; ba xác nhận tách riêng (số liệu, phương pháp, luận giải). Khoảng trống so với ĐK hiện có T-01..T-10 (ví dụ chưa có "kết quả tính toán bị xác nhận sai" ở F-08, chưa truy vết đa loại, chưa nhãn cho lượt AI cũ dựa trên bài bị cách ly) **chưa thêm vào feature**, chờ PO. Nguyên nhân gốc: `test-data/errata/nguyen-nhan-goc-bo-du-lieu-02.md` (RC-01..16). Ca kiểm sự cố: `test-data/rr11-su-co-ca-kiem.md` (mã RRI-01..14, NOT RUN). Mọi vai (người tiếp nhận, người rà độc lập, người xác nhận số liệu/phương pháp/luận giải) ghi "chưa có người".

## 5. Đóng UI/UX
Xem `reviews/R-17-quan-sat-ban-mau-ux.md` mục Vòng 2 và `prototype/ux-luong/`. Đã sửa 3 lỗi R-17, R19-5, lỗ hổng riêng tư (E1/A1 đọc lá số riêng ở UX02), thêm UX08 (liên tục), nhánh vắng mặt UX04. Còn mở: "Bạn còn làm được" là chữ chưa bấm được; nút nổi mobile có thể che dòng cuối; UX03-S5 nhảy thẳng hiện "chưa có"; ~95 ảnh desktop chưa ai xem; không đo tương phản, không kiểm bàn phím/đọc màn hình/thiết bị thật/ngang/chữ phóng to; 2 ca kiểm gán cứng PASS; không dùng DOM thay cho kiểm thị giác ở các kết luận nhưng nhãn "AI đã xem" thiếu bản ghi kiểm chứng.

## 6. Sổ quyết định nghiệp vụ (đề xuất của Agent, chờ PO)
| # | Đề xuất Review 11 | Khuyến nghị | Tình trạng |
|---|---|---|---|
| 1 | Pilot miễn phí giới hạn, giữ thiết kế mô hình thu phí cho sau pilot | Chọn | Chờ PO |
| 2 | Tự quản lý riêng: đặt lịch, nghĩa vụ bàn giao, thanh toán, sự cố | Chọn | Chờ PO |
| 3 | Đường phản ánh cả khi chưa gặp chuyên gia/chưa nhận đầu ra | Chọn (nhãn ĐỀ XUẤT ở UX04) | Chờ PO |
| 4 | Không mở rộng quyền đọc dữ liệu riêng của admin để giải quyết tranh chấp | Chọn | Chờ PO |
| 5 | Người bị khóa vẫn có đường thực hiện quyền dữ liệu của mình | Chọn, nếu và khi PO chọn đường (F-13) | Chờ PO |
| 6 | Giữ nguyên tắc CH-03 (ngữ cảnh/quyền/phiên bản hỏi tiếp) | Chọn | Chờ PO |
| 7 | "Hữu ích" đo theo bài + phiên bản (CH-06) | Chọn | Chờ PO |
| 8 | Khung 35+15 USD, không phải duyệt chi | Giữ | Chờ PO |
| 9 | KM tối thiểu theo CH-05; duyệt theo bài/phạm vi nguồn/quyền | Chọn | Chờ PO |
| 10 | Không công nhận Golden khi thiếu bằng chứng và xác nhận chuyên môn | Giữ | Chờ PO |
Ngoài ra: 5 nhóm quyết định ở `changes/phieu-quyet-dinh-review-10.md` và 11 việc PO nêu cuối mục Review 11 của sổ rà ngược.

## 7. Ma trận sẵn sàng bàn giao
Xem `handover/goi-ban-giao-dev.md` mục 1 (G0..G4 theo ĐK, md5 hiện hành) và mục 6 (5 phạm vi độc lập E1..E5). Tóm tắt: cột A (trình PO) có F-02..F-05, F-09..F-14, F-06, F-07 (ĐK 1–35), F-08 (hành vi chọn phương pháp); cột B chỉ F-01; phần chờ ghi từng ĐK. Mọi ĐK [S] đều NOT RUN.

## 8. Ma trận sẵn sàng pilot (đủ điều kiện chạy pilot thật: KHÔNG)
| Điều kiện | Tình trạng |
|---|---|
| Nguồn/quyền theo mục đích | 0 bài đủ |
| Xác nhận chuyên môn | Chưa có người |
| Golden/dung sai | 0 ca mức 4–5; A2-001 cách ly |
| Benchmark AI | Chưa chạy |
| Người trực hỗ trợ, người rà độc lập | Chưa có |
| Mô hình dịch vụ/tiền, pháp lý VN | Chưa chọn / chưa có ý kiến |
| Bảo mật, ngân sách | Chưa nghiệm thu / chưa duyệt chi |
| Phần mềm thật | 0 ca chạy |

## 9. Quyết định PO cần đưa ra (kèm khuyến nghị)
1. F-07 loại A: giữ hành vi bản 6 (admin tự duyệt biên tập nhóm A) hay phương án chặt (mọi bài A giữ nháp tới khi có người rà)? Khuyến nghị: giữ bản 6 cho pilot, chặt khi có người rà; nếu chặt phải đổi ĐK 3/22 bằng CH-05.
2. Có đưa RR11-01 (đính chính kết quả đã phát hành), RR11-21 (chỉ dẫn gián tiếp), RR11-06 (người chấm chuyên môn) và T-01..T-10 thành ĐK [Đ] không? Khuyến nghị: có RR11-01, RR11-21, T-01; còn lại chờ người thật.
3. Đề xuất 1–10 ở mục 6 (khuyến nghị: chọn như bảng).
4. Cách mở lại Astrodienst bằng tay và duyệt hiệu chỉnh A2-001 (người thật; không tự động).
5. Xem ảnh nguyên mẫu (chưa người nào xem) và các màn nhãn ĐỀ XUẤT.
6. Năm nhóm ở phiếu quyết định Review 10.

## 10. Tài liệu thay đổi và bằng chứng
Features: F-07 (ĐK 36(d) thứ tự áp dụng), F-12 (mục 8/ĐK 19 điều kiện). Design: `so-van-de-ra-nguoc.md`, `quy-tac-su-co-du-lieu-va-tri-thuc.md` (mới), `ui/kiem-ke-man-hinh.md`. Test-data: `bang-112-delta-hien-hanh.csv`, `bang-112-delta-tom-tat.md`, `rr11-ca-kiem.md` (mới), `rr11-su-co-ca-kiem.md` (mới, mã RRI), `errata/quarantine-map.md`, `errata/nguyen-nhan-goc-bo-du-lieu-02.md` (mới). Reviews: `R-17` (vòng 2), `R-20` (mới). Handover: `goi-ban-giao-dev.md` (md5 mới, mục 6). Prototype: `prototype/ux-luong/*`, `prototype/tests/ux-luong.cjs`, ảnh `prototype/screens/ux-luong/` (vong1-r17, r11), `ket-qua-kiem-tu-dong*.json`. design-check: tất cả ĐẠT.
**Lỗi còn mở (R-20, Trung bình/Nhẹ chưa sửa):** F-13 ĐK 19 "Cấm" tuyệt đối vs ngoại lệ PO; header F-07 nói chỉ ĐK 36–37 nhưng ĐK 4 cũng đổi; nhãn [Đ] ngoài thang [P]/[S]/[B]; D8-13 thiếu ca kiểm hủy duyệt; `bang-112-delta-tom-tat.md` mục 2,3,6,7 còn số cũ 74/24 (mục điều chỉnh Review 11 ghi số hiện hành); 2 ca kiểm gán cứng; RC-10 vs phương pháp kiểm không lưu; vài dẫn chiếu ĐK nhẹ. Lỗi sửa sau R-20 chưa rà lại.

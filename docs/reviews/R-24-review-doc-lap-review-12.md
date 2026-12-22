# R-24 · Rà độc lập phần thay đổi sau Review 12 và R-23

**Ngày:** 22/12/2026. **Người rà:** một tác tử AI chưa tham gia viết. Không phải người thật, không phải PO. Không ghi nhận phê duyệt, không bổ nhiệm ai. Dữ liệu giả; phần mềm thật vẫn NOT RUN.

## 1. Kết luận

**CẦN SỬA.** Nghiêm trọng 0 · Nặng 1 · Trung bình 6 · Nhẹ 10.

Lỗi Nặng nằm ở bản mẫu, trên đúng màn "mất quyền trong lúc đăng nhập" mà D1 dùng làm bằng chứng. Phần văn bản về đích đặt lịch (F-02 ĐK 51) và logic đặt lịch (F-11 ĐK 39–54) không còn lỗi Nặng nào mà tôi tìm được.

## 2. Lỗi

### Nặng

**R24-01 · Màn mất quyền nêu lý do và nói sai về bài nháp.**
- Bằng chứng: `prototype/ux-luong/app.js:70` ghi "người đăng đã đổi chủ đề sang Riêng tư", nhãn "Đã chuyển Riêng tư", và "Bài nháp của bạn vẫn còn ở máy này". Dòng 72 ghi "Chủ đề đã Riêng tư".
- Trái với: F-02 ĐK 17 (`F-02…md:156`, màn S-28) và ĐK 50c (dòng 287: không khôi phục, không lộ lý do; cấm câu làm lộ người khác đã thu hẹp).
- Ca kiểm không bắt được: UX01-b-1, b-2 (`prototype/tests/ux-luong.cjs:81–82`) vẫn ĐẠT; UX01-b-1 còn dò câu của màn sai.
- Tác động: "mất quyền" là một điều D1 cần chứng minh. Phiếu D1 mục 5 đã tự khai lỗi này, nhưng cột kết quả ở mục 4 vẫn ghi "đạt".
- Cần làm: dùng câu "Nội dung không khả dụng" kèm dòng trung tính của ĐK 50c và hai đường về của ĐK 51e; đổi ca kiểm để cấm chữ nêu lý do; chụp lại ảnh.

### Trung bình

| Mã | Lỗi và bằng chứng | Cần làm |
|---|---|---|
| R24-02 | Sau đăng nhập, bản mẫu nói "Chuyên gia vừa tạm ngưng nhận yêu cầu" (`app.js:611`). F-02 ĐK 51d yêu cầu "Không tìm thấy", và ĐK 51 cấm nêu "đã tạm ngưng". Ca R13-S27-3-ngung (`ux-luong.cjs:122`) lại bắt buộc có câu sai | Sửa câu và sửa ca |
| R24-03 | Hạn phản hồi của chuyên gia tính sai: `app.js:200` lấy giờ ưu tiên **sớm nhất** và luôn trừ 15 phút giữ chỗ, kể cả gói 0 đồng. F-11 ĐK 44 (`F-11…md:186`) dùng hạn hoàn tất của giờ **muộn nhất** | Sửa công thức; thêm ca có hai giờ |
| R24-04 | Bản mẫu cho người bị khóa "xem kết quả đã lưu (chỉ đọc)" (`app.js`, UX06 bước 1). F-13 ĐK 20 và F-12 ĐK 22 chỉ cho xem lý do tối thiểu, gửi yêu cầu dữ liệu, nhận mã và trạng thái. Màn sau khi gửi không có mã (ảnh 11). Vai Khách cũng tới được bước xóa mà không qua xác minh | Đồng bộ UX06 với hai ĐK; tách nhánh chưa xác minh |
| R24-05 | Hai thay đổi tranh số 08. CH-07 mục 7 đề nghị cấp 08 cho CH-DRAFT-A và nói CH ghi chú từ Khám phá "chưa đặt số trước", nhưng tệp `CH-08-ghi-chu-tu-kham-pha.md` đã có và không nằm trong bảng kiểm. CH-08 dòng 3 nói chưa thấy tệp nào dùng mã này | Thống nhất một đề nghị ở cả ba tệp; PO hoặc người giữ sổ cấp số |
| R24-06 | Phiếu D1 lỗi thời. Dòng 37, 51 nói bản mẫu còn theo đích cũ và "chưa có" bằng chứng, trong khi R13-S27-1, 2 đạt và có ảnh 31, 32. Dòng 49, 52 dẫn bộ `trinh-po/` và `r12`, là hai bộ mà MUC-LUC r13 ghi đã cũ. Lỗi còn lại số 2 (nhãn "ĐỀ XUẤT" khi giữ nháp) đã sửa | Dẫn sang `trinh-po-r13` và lần kiểm cuối; chuyển trạng thái dòng 37 sau khi sửa R24-02 |
| R24-07 | F-10 ĐK 23 bắt khai "số buổi tối đa mỗi ngày" và ĐK 25 giới hạn số suất pilot, nhưng bảy điều kiện ở F-11 ĐK 40 không kiểm hai giới hạn này. Chuyên gia có thể nhận vượt số buổi đã khai | Thêm vào điều kiện 6–7, hoặc bỏ trường |

### Nhẹ

1. F-14 ĐK 26, ca giả: cả bảy yêu cầu có phản hồi đều đã "thử đồng ý", nên "một lần từ chối trước chốt" không rõ thuộc yêu cầu nào. Năm kết quả số vẫn đúng.
2. CH-07: mục 0 không xếp F-10 ĐK 26 vào phần A/B; mục 3 còn ghi UX03 và ma trận "chưa kiểm ở đây".
3. Bản mẫu: mốc chuyển cấp vụ tiền có trần 15:00 cố định (`app.js:206`), không đổi khi khách chọn 20:00.
4. Bản mẫu: ngưng chuyên gia khi đang đối soát thì chỗ vẫn ở trạng thái đối soát; F-11 ĐK 48 yêu cầu giải phóng ngay giờ và suất.
5. Bản mẫu chưa có: hạn 12 giờ cho khách trả lời làm rõ, gói bị gỡ (51c), chuyên gia tự nghỉ (51d).
6. Khoảng trống giữa hai buổi: bản mẫu dùng 15 phút, dữ liệu mẫu trong `dat-lich` dùng 0.
7. `hanh-trinh` dòng 47 còn ghi tương phản "23 cặp nhập tay"; R-17 vòng 4 đã đo màu thật.
8. F-10, 11, 12, 13 còn ghi "chưa có bản mẫu cho tính năng này"; nay đã có một phần.
9. D1 mục 3A gồm cả ĐK 22–26, 39, 49 (cấp quyền dữ liệu, cổng AI giả), rộng hơn câu mở đầu "đúng màn, đúng tài khoản, đúng quyền". Nên nói rõ với PO. ĐK 51e (đường về khi mất quyền) lại bị giữ ở 3B, dù cùng màn với ĐK 17.
10. Kiểm L11: khi cố ý làm hỏng, tệp kiểm dừng giữa chừng thay vì báo trượt (R-17 đã khai).

## 3. Đóng lỗi R-23 và R-20

| Mã | Kết quả |
|---|---|
| R23-01 | Đóng ở đặc tả (F-02 ĐK 51) và ở hai đích chính của bản mẫu. Câu cho nhánh tạm ngưng còn sai: R24-02 |
| R23-02, 03, 04, 05, 06, 07 | Đóng. R23-05 đóng ở văn bản F-12, F-13; bản mẫu còn lệch: R24-04 |
| R23-08 | Đóng (ba lối, trợ giúp an toàn tách riêng, không gửi câu hỏi) |
| 13 lỗi nhẹ R-23 | 1–8, 10–12 đóng. 9 đóng một phần (mục Nhẹ 7). 13: CH-DRAFT-A đã ghi rõ mã tạm và phương án thay thế; còn vướng số 08 (R24-05) |
| R20-N2 | Đóng phần văn bản; bảng nối chưa có dòng gốc cho bốn mốc |
| R20-N6 | Đóng |
| R20-09 | Đóng phần nội bộ; nguồn ngoài còn mở |
| R20-10 | Đóng có giới hạn: AI đã xem 32 + 16 ảnh; 83 ảnh `r12` chưa xem; chưa người nào xem |

## 4. Số liệu tự đếm

- Ca đặt lịch 45, LDA 34, DSP 24: khớp, không trùng mã. 45 màn S-xx khớp ở hai tệp.
- Bảng 112 dòng: 72/26/7/5/1/1, khớp.
- MD5: `requirements.md` và F-01 không đổi; F-02 khớp phiếu D1; F-07, F-08 khớp R-21.
- Bảng hạn 08:00 và ca gửi 03:00 tính tay: khớp F-11 ĐK 42, thiết kế, ca kiểm và bản mẫu. F-14 ĐK 26, 27: phép tính đúng.

## 5. Bản mẫu

- Chạy lại trên bản sao: **425 đạt, 0 trượt**. L01–L15 đạt ở hai cỡ.
- Cố ý làm hỏng 12 chỗ (chỉ cỡ máy tính): 10 chỗ bị đúng ca bắt. L10 không bị ca L10 bắt nhưng bị ca R13-NGOAILE-2 bắt. L11 làm tệp kiểm dừng. L02, 07, 12, 14, 15 chỉ đọc mã, chưa thử làm hỏng.
- 425 đạt không chứng minh bản mẫu đúng đặc tả: R24-01 và R24-02 đều nằm trong các ca đạt.
- 32 ảnh `trinh-po-r13` chụp lại giống hệt từng điểm ảnh.
- Đã mở xem 18 ảnh: 01, 04, 05, 07, 09, 11, 13, 22–32. Nội dung khớp MUC-LUC; không thấy chữ bị che hay cắt. Không ảnh nào trong bộ 32 cho thấy màn sai ở R24-01; ảnh màn đó nằm ở `ux-luong/desk-UX01-S3-b-doi-quyen.png`.

## 6. Phiếu D1

Phiếu không ghi PO đã duyệt, tách riêng D2–D6, ghi rõ #35 và các vai chưa có người. **Chưa nên gửi PO** cho tới khi sửa R24-01, R24-02 và cập nhật bằng chứng (R24-06). Tôi đã rà văn bản ĐK 51 và hai dòng đích: không thấy mâu thuẫn. Điều kiện còn lại của dòng 37 là chạy lại LDA-33 sau khi sửa.

## 7. Giới hạn

- Đọc toàn văn: chỉ đạo Review 12, R-22, R-23, F-07, phiếu D1, CH-07; gần toàn văn F-11, CH-DRAFT-A.
- Chỉ đọc phần thay đổi: F-02 đến F-06, F-08 đến F-10, F-12 đến F-14, và các tệp thiết kế chính.
- Chưa đọc phần thay đổi của: `dich-vu`, `ca-mau`, `van-hanh-ho-tro-pilot`, `quy-chuan-ui`, `kiem-ke-man-hinh`; các tệp CSV; nháp tri thức; R-17 vòng 1–3. `quy-tac` mục 11–12 chỉ đọc phần đầu.
- 14 ảnh còn lại trong bộ 32, và 16 ảnh kiểm nút nổi, tôi chưa mở.
- Không sửa tệp nào ngoài báo cáo này.

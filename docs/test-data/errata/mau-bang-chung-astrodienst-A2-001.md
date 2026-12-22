# Mẫu ghi bằng chứng Astrodienst cho A2-001 (hàng 01/01/2000 00:00 UT)

**Trạng thái: CHƯA MỞ ĐƯỢC NGUỒN.** Nháp mẫu của tác tử AI (BA/QA dữ liệu), 2026-12-21. Mọi ô số để trống. A2-001 vẫn **QUARANTINED**; hai ứng viên Sao Hỏa 327,583333° và Sao Thổ 40,400000° **chưa là Golden** (`A2-001-errata.md`). Điền mẫu này **không** đồng nghĩa duyệt số (Q15): người điền chỉ ghi điều đã thấy; xác nhận số liệu (lớp A), phương pháp (lớp B) và công nhận Golden là việc riêng của người có thẩm quyền (hiện **chưa có người**, `design/quy-tac-su-co-du-lieu-va-tri-thuc.md` mục 2). Không mở rộng sang ASC/MC/nhà; không mở cả Bộ 02 chỉ vì hai giá trị được xác minh.

Lần thử gần nhất: tác tử AI, 2026-12-21, `https://www.astro.com/swisseph/ae/2000/ae_2000.pdf` trả trang kiểm tra trình duyệt cần JavaScript: **không có số liệu, không ghi số nào**.

## 1. Thông tin lần mở (người mở điền)

| Trường | Giá trị |
|---|---|
| Người mở (vai, không cần tên trong mẫu công khai) | |
| Ngày giờ mở (múi giờ) | |
| Cách mở (trình duyệt, phiên bản) | |
| URL chính xác | |
| Tên tệp/trang, phiên bản tài liệu, ngày phát hành ghi trên tài liệu | |
| md5 hoặc mã băm của tệp tải về (nếu tải) | |
| Ảnh chụp hoặc bản lưu (đường dẫn trong kho, chỉ khi quyền nguồn cho phép lưu; nếu không thì ghi "không lưu bản gốc", F-07 ĐK 28) | |
| Quyền sử dụng nguồn theo mục đích (đối chứng nội bộ / khác) | |

## 2. Điều kiện tính ghi trên nguồn

| Trường | Giá trị ghi nguyên văn từ nguồn | Ghi chú |
|---|---|---|
| Thang thời gian của hàng (UT, TT/ET) | | Pack ghi "00:00 UT"; chưa xác nhận |
| Biểu kiến hay hình học | | errata mục 2: chưa xác nhận |
| Hệ tọa độ (hoàng đạo of date / J2000) | | |
| Tâm quan sát (địa tâm) | | |
| Ephemeris và phiên bản (ví dụ Swiss Ephemeris / DE…) | | RC-09: nếu cùng dữ liệu JPL thì không độc lập với JPL |
| Nút Mặt Trăng, Chiron, cột khác trong hàng | | chỉ ghi, không dùng |

## 3. Hàng nguyên văn

Chép **nguyên văn** cả hàng 01/01/2000 (kể cả cột ngày, giờ sao nếu có, ký hiệu cung), không đổi ký hiệu sang số trong ô này:

```
(chưa có: nguồn chưa mở được)
```

## 4. Đổi sang độ và so sánh (điền sau khi có hàng nguyên văn)

| Thiên thể | Nguyên văn (cung + độ + phút [+ giây]) | Độ phân giải thấy được | Quy ước làm tròn của nguồn (cắt hay làm tròn; ghi "không nêu" nếu không có) | Đổi sang độ (công thức ghi rõ) | Pack | Ứng viên errata | JPL (errata) | Khác pack | Khác ứng viên |
|---|---|---|---|---|---:|---:|---:|---|---|
| Mặt Trời | | | | | 279,859167 | — | 279,8592049 | | |
| Mặt Trăng | | | | | 217,300000 | — | 217,2933209 | | |
| Sao Thủy | | | | | 271,116667 | — | 271,1117994 | | |
| Sao Kim | | | | | 240,966667 | — | 240,9614017 | | |
| Sao Hỏa | | | | | 267,583333 | 327,583333 | 327,5754592 | | |
| Sao Mộc | | | | | 25,233333 | — | 25,2331086 | | |
| Sao Thổ | | | | | 10,400000 | 40,400000 | 40,4058374 | | |
| Sao Thiên Vương | | | | | 314,783333 | — | 314,7840519 | | |
| Sao Hải Vương | | | | | 303,183333 | — | 303,1752432 | | |
| Sao Diêm Vương | | | | | 251,433333 | — | 251,4371500 | | |

**Khác một phút cung phải được giải thích:** ví dụ Sao Hỏa nguồn thứ cấp FindYourFate ghi 27°34′ Bảo Bình, ứng viên 27°35′. Ghi lý do khả dĩ (độ phân giải 1′, cắt hay làm tròn, thời điểm 00:00 UT hay khác, biểu kiến hay hình học) và **không** chọn giá trị "cho khớp".

## 5. Mức độc lập của nguồn

| Câu hỏi | Trả lời |
|---|---|
| Nguồn dùng ephemeris nào; có cùng dữ liệu gốc với JPL không? | |
| Có cùng tổ chức, cùng engine với nguồn đã dùng (JPL, FindYourFate) không? | FindYourFate không nêu engine (errata mục 2) |
| Người mở có phải người đã đặt quy ước hoặc đã tính pack không? | |
| Kết luận mức độc lập (độc lập / cùng gốc / không rõ) | |

## 6. Kết luận của người điền (chỉ chọn một; không tự công nhận Golden)

- [ ] Chưa mở được nguồn (hiện trạng 2026-12-21)
- [ ] Đã ghi hàng nguyên văn; chuyển người xác nhận số liệu (lớp A) và người xác nhận phương pháp (lớp B)
- [ ] Nguồn mâu thuẫn với cả pack và ứng viên; giữ cách ly, mở sự cố mới

Người xác nhận lớp A/B và PO quyết định bước tiếp theo (`quarantine-map.md` mục 6, quy tắc 3). Tác tử AI không điền mục này thay người mở.

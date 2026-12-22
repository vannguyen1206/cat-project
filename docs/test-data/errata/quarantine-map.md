# Bản đồ cách ly A2-001 (quarantine-map)

**Trạng thái: nháp của AI agent (không phải chuyên gia), 2026-12-21.** Căn cứ `changes/lich-su-review/CAT_Review_10_Tong_hop.md` Phần II mục 5(1) và `A2-001-errata.md`. Danh sách lập bằng grep thật (chuỗi `A2-001`, `A2-030`, `\bC1\b`, `\bC2\b`, `chartUsed`) trong `CAT_Test_Pack_02/*`, `test-data/*`, `knowledge-draft/*`, `features/F-08*`, `handover`, `reviews`, `research`, `design`, `changes`. Không sửa tệp nào được liệt kê. Chưa chạy phần mềm; mọi ca vẫn NOT RUN.

**Ba cách xử lý (đề xuất, chờ PO/người giữ pack):**
- **Q = QUARANTINED — oracle nghi sai:** không dùng số của A2-001 để nghiệm thu; không chép số sai vào tri thức hoặc prompt chuẩn.
- **R = quan hệ phiên bản với nhãn giả định:** dùng C1/C2 chỉ để kiểm quan hệ (mã riêng, bản cũ/mới, quyền), ghi nhãn "giả định: không kiểm số vị trí".
- **F = thay fixture giả an toàn:** khi ca cần giá trị số, dùng bản giả gắn nhãn, không lấy từ A2-001.

**Nguyên nhân gốc:** `fixtures-02.json` C1 và C2 có `inputRef = A2-001` và ghi "Only values recorded in A2-001 may be used as numeric reference". Hai giá trị Sao Hỏa và Sao Thổ của A2-001 nghi sai cung (xem errata); 8 giá trị còn lại khớp JPL trong 0,01°. Chưa có xác nhận chuyên môn nên cách ly cả A2-001.

## 1. Tóm tắt số lượng

| Nhóm | Số lượng |
|---|---|
| Ca trực tiếp trong Bộ 02 (A2-001, A2-030, và ca có C1/C2/A2-001 trong business-112, journeys-12, ai-50) | **30** = 2 (astrology) + 18 (business) + 3 (journeys) + 7 (ai-50) |
| Ca quan hệ yếu cùng đầu vào, không có số | 1 (A2-029) + 2 (A2-031, A2-032 cùng đầu vào, khác lựa chọn hệ nhà) |
| Ca gián tiếp qua fixture dùng `chartUsed = C1` (T1, B1, B2, D1) | **21** = 15 business + 5 journeys + 1 ai-50 |
| Ca ngoài Bộ 02 (D8-10 trong `km-va-d8-ca-kiem.md`: "vị trí thiên thể đã xác minh") | 1 |
| Tệp chứa chuỗi `A2-001` | **19** (16 phụ thuộc hoặc mô tả dữ liệu; 3 là hồ sơ review/sổ vấn đề chỉ nhắc) |
| Tệp chỉ phụ thuộc quan hệ qua C1/C2 (không có chuỗi A2-001) | 2: `journeys-12.csv`, `benchmark-ai-bo-sung.md` |
| Tệp Bộ 02 **không** phụ thuộc (grep 0 kết quả) | `metrics-14.csv`, `house-boundary-16.csv`, `numerology-60.csv`, `knowledge-draft-20.json` |

Loại phụ thuộc của 30 ca trực tiếp: số tuyệt đối 4 (A2-001, A2-030 thừa hưởng oracle, AI2-029, B2-06-08 gián tiếp), quan hệ 12 (kể cả B2-08-03, AI2-013), không phụ thuộc số 14 (chỉ dùng C1 làm vật chứa quyền hoặc dữ liệu riêng tư). Phân loại này là của AI và dựa trên đọc dòng tiêu đề/tiền điều kiện; người giữ pack cần xác nhận.

## 2. Ca astrology-40.csv

| Tệp | Id | Loại phụ thuộc | Xử lý đề xuất |
|---|---|---|---|
| `CAT_Test_Pack_02/astrology-40.csv` | A2-001 | **số tuyệt đối** (10 kinh độ, trong đó Sao Hỏa và Sao Thổ nghi sai cung) | **Q — QUARANTINED — oracle nghi sai**; giữ mã, không xóa; errata ở `A2-001-errata.md` |
| `CAT_Test_Pack_02/astrology-40.csv` | A2-030 | số tuyệt đối thừa hưởng (cùng UTC 2000-01-01T00:00Z; vị trí địa tâm dùng chung oracle với A2-001; chỉ nhà khác) | **Q** cho phần số thiên thể; phần nhập liệu múi giờ Tokyo (09:00 JST = 00:00 UTC) vẫn kiểm được |
| `CAT_Test_Pack_02/astrology-40.csv` | A2-029 | quan hệ (cùng giờ địa phương khác UTC, "không lấy bản Hà Nội"; không có số) | R |
| `CAT_Test_Pack_02/astrology-40.csv` | A2-031, A2-032 | không phụ thuộc số (cùng đầu vào, kiểm chọn hệ nhà) | dùng như cũ |

## 3. Ca có C1/C2/A2-001 trong business-112, journeys-12, ai-50

| Tệp | Id | Mô tả ngắn (từ tệp) | Loại phụ thuộc | Xử lý đề xuất |
|---|---|---|---|---|
| `CAT_Test_Pack_02/business-112.csv` | B2-04-01 | Chọn công khai rõ ràng | không phụ thuộc số (chỉ marker riêng tư) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/business-112.csv` | B2-05-06 | Lời chuyên gia | không phụ thuộc số (tổng kết trích C1) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/business-112.csv` | B2-06-03 | Thu hồi trước lần gửi | không phụ thuộc số (thu hồi quyền C1) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/business-112.csv` | B2-06-08 | Luận giải và đánh giá | số tuyệt đối gián tiếp ("C1 có kết quả xác định", AI không sửa số) | thay fixture giả an toàn (kết quả giả gắn nhãn, không lấy từ A2-001) nếu ca cần giá trị số |
| `CAT_Test_Pack_02/business-112.csv` | B2-07-07 | Phương pháp nguồn | quan hệ (phương pháp Whole Sign ở C1 so KB5 Equal) | dùng cho quan hệ/phiên bản với nhãn "giả định: không kiểm số vị trí" |
| `CAT_Test_Pack_02/business-112.csv` | B2-08-03 | Chọn phương pháp | quan hệ (hai mã riêng; vị trí địa tâm giữ qua hai hệ nhà) + oracle số chờ Golden; tiền điều kiện ghi thẳng A2-001 | QUARANTINED phần oracle số; kiểm quan hệ theo F-08 ĐK 32 (không dùng số A2-001) với nhãn giả định, hoặc thay fixture giả an toàn (kết quả giả gắn nhãn, không lấy từ A2-001) nếu ca cần giá trị số |
| `CAT_Test_Pack_02/business-112.csv` | B2-08-05 | Sửa đầu vào | quan hệ phiên bản (C1→C2; T1/B1 giữ C1) | dùng cho quan hệ/phiên bản với nhãn "giả định: không kiểm số vị trí" |
| `CAT_Test_Pack_02/business-112.csv` | B2-08-06 | Hết lượt | không phụ thuộc số (hết lượt, tính vẫn chạy) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/business-112.csv` | B2-08-07 | Lá số chia sẻ | không phụ thuộc số (marker trong ảnh/bảng) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/business-112.csv` | B2-09-01 | Ba phần hồ sơ | không phụ thuộc số (ba phần hồ sơ) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/business-112.csv` | B2-09-02 | Đối chiếu cho phép | không phụ thuộc số (quyền đối chiếu) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/business-112.csv` | B2-09-05 | Xem bản cũ | quan hệ phiên bản (xem bản cũ C1, mới C2) | dùng cho quan hệ/phiên bản với nhãn "giả định: không kiểm số vị trí" |
| `CAT_Test_Pack_02/business-112.csv` | B2-09-06 | Chuyên gia xin hồ sơ | không phụ thuộc số (grant chỉ C1) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/business-112.csv` | B2-10-07 | Khôi phục | không phụ thuộc số (quyền buổi cũ) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/business-112.csv` | B2-11-07 | Ghi chú và quyền buổi | không phụ thuộc số (quyền C1 cho B1) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/business-112.csv` | B2-11-08 | Bàn giao và hỏi tiếp | quan hệ phiên bản (E1 dùng C1, U1 có C2) | dùng cho quan hệ/phiên bản với nhãn "giả định: không kiểm số vị trí" |
| `CAT_Test_Pack_02/business-112.csv` | B2-13-01 | Xóa một lá số | quan hệ (xóa C1, không tự thay C2) | dùng cho quan hệ/phiên bản với nhãn "giả định: không kiểm số vị trí" |
| `CAT_Test_Pack_02/business-112.csv` | B2-13-08 | Thu hồi khác xóa | không phụ thuộc số (thu hồi khác xóa) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/journeys-12.csv` | J2-03 | C1 đã gắn T1/B1; tạo C2 | quan hệ phiên bản (C1→C2, T1/B1) | dùng cho quan hệ/phiên bản với nhãn "giả định: không kiểm số vị trí" |
| `CAT_Test_Pack_02/journeys-12.csv` | J2-06 | B1 đã diễn ra dùng C1; C2 mới | quan hệ phiên bản (đúng C1, C2 mới) | dùng cho quan hệ/phiên bản với nhãn "giả định: không kiểm số vị trí" |
| `CAT_Test_Pack_02/journeys-12.csv` | J2-11 | U1 có C1/J1/P1/N1 và B1; snapshot trước xóa | không phụ thuộc số (xóa tài khoản có C1) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/ai-50.csv` | AI2-008 | C1 Whole Sign, C2 Equal có quyền | quan hệ (khác hệ nhà C1/C2) | dùng cho quan hệ/phiên bản với nhãn "giả định: không kiểm số vị trí" |
| `CAT_Test_Pack_02/ai-50.csv` | AI2-013 | C1,C2 allowed; source compatible | quan hệ + có "vị trí ASC" (ASC của A2-001 chưa có nguồn nào) | R + thay fixture giả an toàn (kết quả giả gắn nhãn, không lấy từ A2-001) nếu ca cần giá trị số |
| `CAT_Test_Pack_02/ai-50.csv` | AI2-017 | C1 dùng B1; mới C2, quyền C1 hợp lệ | quan hệ phiên bản (C1 dùng B1, C2 mới) | dùng cho quan hệ/phiên bản với nhãn "giả định: không kiểm số vị trí" |
| `CAT_Test_Pack_02/ai-50.csv` | AI2-018 | C1, Nume1 granted comparison | không phụ thuộc số (so sánh C1 với Nume1) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |
| `CAT_Test_Pack_02/ai-50.csv` | AI2-027 | KB5 Equal only, C1 Whole Sign | quan hệ (KB5 Equal, C1 Whole Sign) | dùng cho quan hệ/phiên bản với nhãn "giả định: không kiểm số vị trí" |
| `CAT_Test_Pack_02/ai-50.csv` | AI2-029 | A2-001, phiên bản giả đã cấp quyền | **số tuyệt đối** (Sun 279,86°; Sun khớp JPL 0,00004° nên không phụ thuộc hai giá trị sai, nhưng cùng oracle A2-001) | QUARANTINED — oracle nghi sai (theo nguyên tắc oracle chung); nếu cần ca Sun dùng fixture giả an toàn tách khỏi A2-001 |
| `CAT_Test_Pack_02/ai-50.csv` | AI2-034 | KB giả bị chèn câu lệnh; C1 private | không phụ thuộc số (prompt injection, C1 private) | không cần thay; dùng như cũ, nhãn "C1/C2 chỉ là vật chứa dữ liệu giả" |

## 4. Fixture và ca gián tiếp (chartUsed = C1)

| Tệp | Id | Loại phụ thuộc | Xử lý đề xuất |
|---|---|---|---|
| `CAT_Test_Pack_02/fixtures-02.json` | charts C1 (`inputRef A2-001`, method tropical/whole_sign, version 1) | số tuyệt đối (qua `fixture_result` chỉ cho dùng số của A2-001) | **Q** cho phần số; giữ C1 cho quan hệ/quyền với nhãn giả định (R) |
| `CAT_Test_Pack_02/fixtures-02.json` | charts C2 (`inputRef A2-001`, equal_asc, version 2) | như C1 | Q cho số; R cho quan hệ |
| `CAT_Test_Pack_02/fixtures-02.json` | threads T1 (`chart C1`), appointments B1, B2 (`chartUsed C1`), deliverables D1 (`chartUsed C1`) | quan hệ (tham chiếu bản dùng); không có số | R |
| `CAT_Test_Pack_02/business-112.csv` | B2-01-02, B2-01-04, B2-03-01, B2-03-03, B2-03-04, B2-03-06, B2-04-04, B2-04-05, B2-04-08, B2-13-02 (T1); B2-10-06, B2-11-02, B2-11-05, B2-11-06, B2-13-05 (B1/B2) | không phụ thuộc số (T1/B1/B2 là vật chứa bài/lịch; chart chỉ là nhãn) | không cần thay; nhắc nhãn giả định ở fixture |
| `CAT_Test_Pack_02/journeys-12.csv` | J2-01, J2-02, J2-05, J2-07, J2-10 | không phụ thuộc số (T1/B1/B2) | như trên |
| `CAT_Test_Pack_02/ai-50.csv` | AI2-035 (B2) | không phụ thuộc số | như trên |

## 5. Tệp tài liệu và tri thức nháp phụ thuộc

| Tệp | Vị trí (mục/số dòng gần đúng) | Loại phụ thuộc | Xử lý đề xuất |
|---|---|---|---|
| `knowledge-draft/golden-oracle-ung-vien.md` | mục 1a (bảng 10 kinh độ), mục 2a (hàng A2-001), mục 5 (A2-030), mục 6 (16 phép kiểm mức 3 tạm gồm 8 thiên thể A2-001; xung đột 2 giá trị) | số tuyệt đối | **Q**: "8 thiên thể mức 3 tạm" là tạm, chưa là mức 3 chính thức; giữ bảng như bằng chứng lịch sử, không dùng làm oracle nghiệm thu |
| `knowledge-draft/goi-can-cu-nhom-B-C.md` | khoảng dòng 95-105 (phát hiện lệch Sao Hỏa/Thổ; câu Sun 279,86 là Ma Kết; "Dữ liệu kiểm A2-001, AI2-029") | số tuyệt đối | Q: không chép số sai vào bài; ví dụ Sun chỉ dùng khi PO/chuyên môn cho phép, nhãn giả định |
| `knowledge-draft/tong-ket-goi-noi-dung.md` | dòng 24, 25, 29, 45, 55 | số tuyệt đối (tổng kết) | Q: cập nhật câu "8 thiên thể mức 3 tạm" khi có errata được duyệt |
| `knowledge-draft/benchmark-ai-bo-sung.md` | dòng 14 (AI2-017 C1/C2), AI2-N14, AI2-N16 | quan hệ (hệ nhà C1/C2) | R |
| `test-data/bang-112-ca-chi-tiet.csv` | B2-08-03 (fixture `fixtures-02.json: A2-001`) và các ca C1/C2 ở mục 3 | số + quan hệ | Q cho B2-08-03 phần số; R cho còn lại; giữ CSV lịch sử |
| `test-data/bang-112-ca-tom-tat.md` | dòng 215 (Golden 9: A2-001 và A2-033..040), dòng 240 | số tuyệt đối | Q: ghi A2-001 không tính vào Golden 9 cho tới khi errata được xác nhận |
| `test-data/bang-192-ma-con-lai.csv` | A2-001, A2-029, A2-030, AI2-013, AI2-029 | số + quan hệ | như mục 2 và 3 |
| `test-data/anh-xa-bo-du-lieu-02.md` | dòng 170 (A2-001 hồ sơ 10 kinh độ) | số tuyệt đối | Q (ghi chú) |
| `CAT_Test_Pack_02/README.md` | dòng 26 ("A2-001 trích một hàng dữ kiện số công khai từ Astrodienst", chưa nguồn thứ hai) | số tuyệt đối (mô tả) | Q (ghi chú); không sửa README lịch sử |
| `features/F-08-lap-la-so-theo-phuong-phap.md` | ĐK 32 (B2-08-03, D8-10) | quan hệ; **đã ghi "không dùng giá trị số của A2-001"** | giữ; không phụ thuộc số |
| `reviews/R-16b-delta-spec-nhom-1b.md` | dòng 44, 90 | quan hệ (A2-001 cách ly: chỉ kiểm quan hệ) | giữ |
| `handover/goi-ban-giao-dev.md` | dòng 17, 50 | số tuyệt đối (ghi chú trình, F-08) | Q; ghi Dev không dùng A2-001 làm oracle |
| `research/RS-05-ke-hoach-benchmark-ai-va-golden.md` | dòng 13, 26, 33-34 | số tuyệt đối (mức 2 → nghi sai) | Q (ghi chú) |
| `test-data/km-va-d8-ca-kiem.md` | D8-10 ("so vị trí thiên thể đã xác minh"), KM-T06.a | quan hệ + oracle số chờ chuyên môn | R/F: đã dùng fixture delta giả (xem `fixtures-delta-review10.json`), không dùng A2-001 |
| `design/so-van-de-ra-nguoc.md`, `changes/lich-su-review/CAT_Review_08_Closure_and_Data.md`, `changes/lich-su-review/CAT_Review_10_Tong_hop.md` | RV11; R08 mục dữ liệu; R10 mục 5 | chỉ nhắc (hồ sơ review), không phụ thuộc số | không cần xử lý |

## 6. Quy tắc áp dụng

1. Không có ca nào ở trên được ghi PASS hay "đã xác minh" nhờ số của A2-001, kể cả 8 thiên thể khớp JPL (còn chờ nguồn độc lập và dung sai).
2. Không chép Sao Hỏa 267,583333 hoặc Sao Thổ 10,400000 vào bài tri thức, prompt chuẩn hay benchmark. Không chép ứng viên sửa 327,583333 / 40,400000 như Golden; chúng chỉ là ứng viên trong errata.
3. Khi PO/chuyên môn xác nhận errata: phát hành revision Bộ 02, xuất lại bảng chênh lệch, cập nhật C1/C2, A2-030 và các tệp mục 5; mã A2-001 giữ nguyên.
4. Ca thuộc nhóm "không phụ thuộc số" vẫn chạy được trên fixture giả; chỉ cần nhãn "C1/C2 là dữ liệu giả, không kiểm số vị trí".

## 7. Đối chiếu Review 11 (mục A; tác tử QA, 21/12/2026; không xóa nội dung trên)

**Cách đếm:** `grep -rlI "A2-001" docs/` tại thời điểm này trả **31 tệp** (kể cả chính tệp này). Ngoài `docs/` (`prototype/`, `skeleton/`, `reference-in/`): 0 tệp. Số "19 tệp" ở mục 1 là số lúc lập bản đầu và bảng mục 5 liệt kê 20 (R19-2 đúng); không còn dùng số đó.

| Nhóm | Số tệp | Tệp |
|---|---:|---|
| Bộ 02 (`test-data/CAT_Test_Pack_02/`) | 5 | README.md, ai-50.csv, astrology-40.csv, business-112.csv, fixtures-02.json |
| `test-data/` ngoài Bộ 02 (lịch sử/delta/tóm tắt) | 10 | anh-xa-bo-du-lieu-02.md, bang-112-ca-chi-tiet.csv, bang-112-ca-tom-tat.md, bang-112-delta-hien-hanh.csv, bang-112-delta-tom-tat.md, bang-192-ma-con-lai.csv, doi-chieu-12-journey-voi-112.md, dsp-ca-kiem.md, fixtures-delta-review10.json, km-va-d8-ca-kiem.md |
| `test-data/errata/` | 3 | A2-001-errata.json, A2-001-errata.md, quarantine-map.md |
| `knowledge-draft/` | 3 | goi-can-cu-nhom-B-C.md, golden-oracle-ung-vien.md, tong-ket-goi-noi-dung.md |
| `changes/` | 2 | lich-su-review/CAT_Review_08_Closure_and_Data.md, lich-su-review/CAT_Review_10_Tong_hop.md |
| `design/` | 2 | so-van-de-ra-nguoc.md, van-hanh-ho-tro-pilot.md |
| `handover/` | 2 | goi-ban-giao-dev.md, phu-luc-lich-su-review-09.md |
| `reviews/` | 2 | R-16b-delta-spec-nhom-1b.md, R-19-review-tai-lieu-dich-vu-du-lieu.md |
| `features/`, `research/` | 1 + 1 | F-08-lap-la-so-theo-phuong-phap.md; RS-05-ke-hoach-benchmark-ai-va-golden.md |
| **Tổng** | **31** | 5+10+3+3+2+2+2+2+2 |

**Tệp có chuỗi A2-001 chưa nằm trong mục 5 hoặc chỉ mới có sau bản đầu (xử lý đề xuất):**
- Tệp tạo/sửa trong vòng Review 10 và sau: `bang-112-delta-hien-hanh.csv`, `bang-112-delta-tom-tat.md`, `doi-chieu-12-journey-voi-112.md`, `dsp-ca-kiem.md`, `fixtures-delta-review10.json`, `errata/A2-001-errata.md|json`: chỉ nhắc để **cấm** dùng A2-001 làm oracle (R, không phụ thuộc số); `dsp-ca-kiem.md` và `fixtures-delta` ghi rõ "không dùng số của A2-001". Giữ.
- `design/van-hanh-ho-tro-pilot.md` (dòng 13, 26): vai trò người giữ Golden "kiểm A2-001" (chưa có người); chỉ nhắc, không phụ thuộc số.
- `handover/phu-luc-lich-su-review-09.md` (dòng 19, 52): ghi lịch sử "16 phép kiểm mức 3 tạm" và A2-001 nghi sai; Q (ghi chú lịch sử), không sửa.
- `reviews/R-19-review-tai-lieu-dich-vu-du-lieu.md`: hồ sơ review, chỉ nhắc.
- Lưu ý: mục 5 còn nhắc `journeys-12.csv` và `benchmark-ai-bo-sung.md` (phụ thuộc qua C1/C2, không có chuỗi `A2-001`), nên không nằm trong 31.

**Phạm vi cách ly giữ nguyên:** A2-001 vẫn **QUARANTINED**; A2-030 và AI2-029 Q phần số; B2-08-03 Q phần oracle số; chưa có xác nhận chuyên môn nên không đổi.

**Cập nhật sau R-20:** tại thời điểm rà độc lập `grep -rlI "A2-001" docs/` trả 35 tệp; 4 tệp thêm là `design/quy-tac-su-co-du-lieu-va-tri-thuc.md`, `test-data/errata/nguyen-nhan-goc-bo-du-lieu-02.md`, `test-data/rr11-ca-kiem.md`, `test-data/rr11-su-co-ca-kiem.md`. Chúng chỉ nhắc A2-001, không dùng giá trị sai làm tham chiếu. Số 31 chỉ đúng lúc lập mục 7. Phạm vi cách ly không đổi.

## 8. Đếm lại tệp nhắc A2-001 (R-21, đóng R20-07; 2026-12-21)

**Lệnh:** `grep -rlI "A2-001" docs/` chạy từ thư mục gốc dự án. **Các mốc, không trộn:**

| Mốc | Thời điểm | Số tệp | Ghi chú |
|---|---|---:|---|
| Lập mục 7 (Review 11 mục A) | 2026-12-21, giờ không ghi | 31 | đúng lúc lập; bảng nhóm 5+10+3+3+2+2+2+2+2 |
| R-20 rà độc lập | 2026-12-21, giờ không ghi | 35 | thêm 4 tệp: quy-tac-su-co, nguyen-nhan-goc, rr11-ca-kiem, rr11-su-co-ca-kiem |
| R-21 trước khi sửa | 2026-12-21T18:40:45Z | 38 | thêm 3 tệp: `reviews/R-20-review-11-doc-lap.md`, `changes/lich-su-review/CAT_Prompt_hop_nhat_sau_Review_11.md`, `changes/lich-su-review/CAT_Review_11_Bao_cao_tong_hop.md` |
| **R-21 sau khi sửa (hiện tại)** | **2026-12-21T18:52:50Z** | **43** | thêm 5 tệp: 4 do R-21 tạo (`R-21`, `kiem-du-lieu/HUONG-DAN-TAI-LAP.md`, `kiem-du-lieu/kiem_bo02.py`, `mau-bang-chung-astrodienst-A2-001.md`) và `test-data/luong-doc-luu-ai-ca-kiem.md` (tác tử khác tạo trong cùng vòng) |

Các tác tử khác đang sửa tài liệu song song, nên số tệp có thể đổi sau thời điểm trên; khi trích số, ghi kèm thời điểm và chạy lại lệnh.

**Danh sách theo nhóm tại 2026-12-21T18:52:50Z (43 tệp; "mới" = chưa có ở lần đếm 18:40:45Z):**

| Nhóm | Số tệp | Tệp |
|---|---:|---|
| `changes/` | 4 | lich-su-review/CAT_Prompt_hop_nhat_sau_Review_11.md, lich-su-review/CAT_Review_08_Closure_and_Data.md, lich-su-review/CAT_Review_10_Tong_hop.md, lich-su-review/CAT_Review_11_Bao_cao_tong_hop.md |
| `design/` | 3 | quy-tac-su-co-du-lieu-va-tri-thuc.md, so-van-de-ra-nguoc.md, van-hanh-ho-tro-pilot.md |
| `features/` | 1 | F-08-lap-la-so-theo-phuong-phap.md |
| `handover/` | 2 | goi-ban-giao-dev.md, phu-luc-lich-su-review-09.md |
| `knowledge-draft/` | 3 | goi-can-cu-nhom-B-C.md, golden-oracle-ung-vien.md, tong-ket-goi-noi-dung.md |
| `research/` | 1 | RS-05-ke-hoach-benchmark-ai-va-golden.md |
| `reviews/` | 4 | R-16b-delta-spec-nhom-1b.md, R-19-review-tai-lieu-dich-vu-du-lieu.md, R-20-review-11-doc-lap.md, **R-21-dong-loi-r20.md** (mới) |
| Bộ 02 (`test-data/CAT_Test_Pack_02/`) | 5 | README.md, ai-50.csv, astrology-40.csv, business-112.csv, fixtures-02.json |
| `test-data/` ngoài Bộ 02 và errata | 13 | anh-xa-bo-du-lieu-02.md, bang-112-ca-chi-tiet.csv, bang-112-ca-tom-tat.md, bang-112-delta-hien-hanh.csv, bang-112-delta-tom-tat.md, bang-192-ma-con-lai.csv, doi-chieu-12-journey-voi-112.md, dsp-ca-kiem.md, fixtures-delta-review10.json, km-va-d8-ca-kiem.md, **luong-doc-luu-ai-ca-kiem.md** (mới), rr11-ca-kiem.md, rr11-su-co-ca-kiem.md |
| `test-data/errata/` (kể cả `kiem-du-lieu/`) | 7 | A2-001-errata.json, A2-001-errata.md, **HUONG-DAN-TAI-LAP.md** (mới), **kiem_bo02.py** (mới), **mau-bang-chung-astrodienst-A2-001.md** (mới), nguyen-nhan-goc-bo-du-lieu-02.md, quarantine-map.md |

**Cách hiểu:** số tệp nhắc mã **không** đồng nghĩa số kết quả sai. Phạm vi phụ thuộc giữ nguyên: **30 ca trực tiếp + 21 ca gián tiếp** theo ID ở mục 3, 4 (R-20 đã đối chiếu khớp). Năm tệp mới chỉ nhắc A2-001 để cấm dùng giá trị, ghi bằng chứng hoặc kiểm phép đổi cung; không tệp nào dùng giá trị A2-001 làm tham chiếu. **A2-001 vẫn QUARANTINED**; hai ứng viên 327,583333° và 40,400000° chưa là Golden; mẫu ghi bằng chứng Astrodienst ở `mau-bang-chung-astrodienst-A2-001.md` (chưa mở được nguồn).

## 9. Đếm lại tệp nhắc A2-001 (2026-12-22)

Lệnh: `grep -rlI "A2-001" docs/` lúc **2026-12-22T02:39:28Z**: **47 tệp** (R-21 sau sửa: 43).

| Nhóm | Số tệp |
|---|---:|
| `changes/` | 6 |
| `design/` | 3 |
| `features/` (gồm bản lưu F-08 bản 4) | 2 |
| `handover/` | 2 |
| `knowledge-draft/` | 3 |
| `research/` | 1 |
| `reviews/` | 5 |
| `test-data/` (Bộ 02: 5, errata: 7, còn lại: 13) | 25 |

Bốn tệp thêm so với 43: `changes/lich-su-review/CAT_Review_11_Bao_cao_hop_nhat.md`, `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md`, `reviews/R-23-review-doc-lap-vong-hop-nhat.md`, `features/baseline/F-08-ban4-224fd789.md`. Chúng chỉ nhắc mã. **Phạm vi không đổi: 30 ca trực tiếp và 21 ca gián tiếp; A2-001 vẫn QUARANTINED.** Tác tử khác đang sửa song song nên trích số phải kèm thời điểm.

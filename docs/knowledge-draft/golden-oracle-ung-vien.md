# Kế hoạch Golden oracle ứng viên — NHÁP

**Trạng thái: DRAFT. Đây là kế hoạch chọn tập con và ghi nhận bằng chứng đã tìm được; KHÔNG phải Golden Dataset, KHÔNG phải oracle đã xác nhận.** Ngày 2026-12-21. Agent AI hỗ trợ Product/BA; dung sai và quy ước phải do người chuyên môn và Dev quyết. Tất cả ca CAT vẫn NOT RUN.

Cơ sở: `changes/lich-su-review/CAT_Review_09_KM_Closure.md` 6.3(4); `research/RS-05-ke-hoach-benchmark-ai-va-golden.md` (mức trưởng thành 1–5); `test-data/CAT_Test_Pack_02/` (astrology-40, house-boundary-16, numerology-60); `test-data/CAT_Test_Data_01/` (LS.json, house-vectors.json).

Mức trưởng thành (RS-05): 1 chỉ có đầu vào; 2 có số từ một nguồn, chưa kiểm lại; 3 kiểm độc lập nguồn thứ hai cùng quy ước; 4 chuyên môn xác nhận phạm vi và dung sai; 5 Dev chạy so sánh. **Không ca nào ở mức 4 hoặc 5.** Mức "3 tạm" dưới đây nghĩa là tôi thấy hai nguồn khớp, nhưng chưa có người chuyên môn xác nhận quy ước nên chưa được ghi 3 chính thức.

## 1. Bằng chứng mới tìm được trong vòng này (công cụ WebFetch, văn bản rút gọn; người xác nhận nên mở lại bằng tay)

**Nguồn:** NASA/JPL Horizons API (`ssd.jpl.nasa.gov/api/horizons.api`), tâm địa cầu `500@399`, quantity 31 (kinh độ hoàng đạo biểu kiến, hệ of date, UT), truy cập 2026-12-21; đây là dịch vụ công khai, không tài khoản, không phí. Quyền: không thấy giấy phép trên văn bản nhận được; chỉ dùng đối chiếu nội bộ.

> **Tách bằng chứng (2026-12-22):** mục 1a và 1b là hai bộ riêng, không cộng. 1a là 10 thiên thể của A2-001 (**đang cách ly**). 1b chỉ là Mặt Trời quanh bốn mốc 2024. Ở 1b, chỉ A2-033, 034, 037, 040 có dòng raw được lưu (lượt đọc sau, `test-data/errata/nguyen-nhan-goc-bo-du-lieu-02.md` mục 4); bốn ca còn lại chỉ có số ở bảng dưới. Bảng so hai bộ: `test-data/errata/A2-001-errata.md` mục 6.

### 1a. A2-001: 10 kinh độ lúc 2000-01-01 00:00 UT (độ)
| Thiên thể | Pack A2-001 (Astrodienst, 1 nguồn) | JPL Horizons | Pack − JPL | Nhận xét |
|---|---|---|---|---|
| Mặt Trời | 279,859167 | 279,8592049 | −0,00004 | khớp |
| Mặt Trăng | 217,300000 | 217,2933209 | +0,0067 | khớp trong làm tròn phút cung |
| Sao Thủy | 271,116667 | 271,1117994 | +0,0049 | khớp trong làm tròn phút cung |
| Sao Kim | 240,966667 | 240,9614017 | +0,0053 | khớp trong làm tròn phút cung |
| **Sao Hỏa** | **267,583333** | **327,5754592** | **−59,99** | **LỆCH ~60°**; 267,58° là Nhân Mã, 327,58° là Bảo Bình |
| Sao Mộc | 25,233333 | 25,2331086 | +0,0002 | khớp |
| **Sao Thổ** | **10,400000** | **40,4058374** | **−30,01** | **LỆCH ~30°**; 10,4° là Bạch Dương, 40,4° là Kim Ngưu |
| Sao Thiên Vương | 314,783333 | 314,7840519 | −0,0007 | khớp |
| Sao Hải Vương | 303,183333 | 303,1752432 | +0,0081 | khớp trong làm tròn phút cung |
| Sao Diêm Vương | 251,433333 | 251,4371500 | −0,0038 | khớp trong làm tròn phút cung |

Kết luận có điều kiện: 8/10 giá trị khớp trong 0,0081° (pack làm tròn đến phút cung nên sai số này là bình thường; **dung sai chưa chốt, chờ chuyên môn**). Hai giá trị (Sao Hỏa, Sao Thổ) lệch gần đúng bội số của 30° (60° và 30°), dấu hiệu nhập sai cung chứ không phải khác quy ước. Việc cần làm: người giữ pack mở lại bảng gốc Astrodienst/Swiss Ephemeris để xác nhận. **Tôi không sửa pack.** Nếu pack sai, mọi đáp án dựa trên hai số này (cung của Sao Hỏa/Sao Thổ trong A2-001) phải bỏ; nếu JPL qua công cụ đọc trang bị đọc nhầm, cần mở lại tay. Cả hai khả năng cần người xác nhận. Lưu ý độc lập: Swiss Ephemeris dùng dữ liệu JPL ở một số chế độ nên khớp giữa hai nguồn chưa chứng minh độc lập hoàn toàn (SRC-02).

Mức: **CÁCH LY toàn bộ A2-001, không xếp mức, không đếm** *(sửa 2026-12-22, R26-09)*. Bản trước ghi "3 tạm" cho 8 thiên thể khớp JPL, "1" cho Sao Hỏa, Sao Thổ và ASC/MC/nhà; giữ câu này làm lịch sử, không dùng. Bảng trên chỉ là bằng chứng để người giữ pack tìm lỗi. Chỉ xếp lại mức khi xung đột đã giải và có người xác nhận.

### 1b. Cung Mặt Trời quanh mốc phân/chí 2024 (A2-033..040)
Nguồn 1: USNO (RS-03, đã khớp mốc 20/3 03:06; 20/6 20:51; 22/9 12:44; 21/12 09:20 UT). Nguồn 2: JPL Horizons, kinh độ biểu kiến Mặt Trời:
| Ca | Giờ UT | JPL kinh độ | Cung theo kinh độ | Pack kỳ vọng | Khớp |
|---|---|---|---|---|---|
| A2-033 | 2024-03-20 01:06 | 359,9169164 | Song Ngư (330–360) | Song Ngư | có |
| A2-034 | 2024-03-20 05:06 | 0,0824977 | Bạch Dương (0–30) | Bạch Dương | có |
| A2-035 | 2024-06-20 18:51 | 89,9204915 | Song Tử (60–90) | Song Tử | có |
| A2-036 | 2024-06-20 22:51 | 90,0794861 | Cự Giải (90–120) | Cự Giải | có |
| A2-037 | 2024-09-22 10:44 | 179,9186997 | Xử Nữ (150–180) | Xử Nữ | có |
| A2-038 | 2024-09-22 14:44 | 180,0817417 | Thiên Bình (180–210) | Thiên Bình | có |
| A2-039 | 2024-12-21 07:20 | 269,9147321 | Nhân Mã (240–270) | Nhân Mã | có |
| A2-040 | 2024-12-21 11:20 | 270,0844376 | Ma Kết (270–300) | Ma Kết | có |

8/8 khớp. Mức: **3 tạm** cho riêng cung Mặt Trời (hai nguồn của hai cơ quan khác nhau, cùng quy ước nhiệt đới/of date). Chờ chuyên môn xác nhận dung sai và quy ước đầu mút. Không áp cho ASC/MC/nhà.

### 1c. Múi giờ lịch sử và DST
- Nguồn 1: tzdb của môi trường (phiên bản **không ghi nhận được**) tính UTC cho A2-009, 010, 012, 013, 014, 015, 016, 017: 7 giá trị khớp `expected_utc` của pack; A2-014 báo giờ không tồn tại theo pack (chưa kiểm riêng bằng công cụ vì cần quy tắc của trình tính). Pack cũng dùng tzdb → **không độc lập**.
- Nguồn 2: Wikipedia "Time in Vietnam" (nguồn thứ cấp, không thấy giấy phép, chưa rõ gốc): Hà Nội UTC+7 (1968 trở đi; trước đó chưa rõ cho 1960), Sài Gòn UTC+8 từ 1/1/1960 đến 12/6/1975 và UTC+7 từ 13/6/1975. Khớp offset của A2-009 (+7 → 05:00Z), A2-010 (+8 → 04:00Z), A2-012 (+8 → 04:00Z), A2-013 (+7 → 05:00Z).
- Mức: A2-009, 010, 012, 013: **2** (hai nguồn khớp nhưng gốc có thể chung; chờ người xác nhận lịch sử và nguồn đọc được cho tzdb phần Việt Nam). A2-011 (Hà Nội 1960): **1**. A2-014, 015, 016, 017: **2** (một nguồn tính; chưa có nguồn thứ hai độc lập, như bảng DST của chính phủ Mỹ hoặc trang xác nhận khác chưa mở).

## 2. Chọn tập con Chiêm tinh (40 ca + 16 biên nhà)
Nguyên tắc chọn theo Review 09 6.3(4): ranh giới nhà/cung, thiếu/ước lượng giờ, múi giờ lịch sử, DST. Ca chỉ kiểm hành vi/nhập liệu không cần oracle số được ghi riêng.

### 2a. Subset đối chứng (ca có giá trị bằng chứng)
*(2026-12-22: A2-001 tách khỏi bảng này, xem mục 2a-CL; bảng còn 22 ca.)*

| ID | Nhóm | Đầu vào chính | Nguồn thứ nhất | Nguồn thứ hai độc lập, cùng quy ước | Mức | Tham số/dung sai (chờ chuyên môn) | [B]? |
|---|---|---|---|---|---|---|---|
| A2-033..040 | solar boundary | Mặt Trời ± 2 giờ quanh mốc phân/chí 2024 | USNO (RS-03) | JPL Horizons (mục 1b) | 3 tạm | cung theo kinh độ; đầu mút thuộc cung mới (quy ước thử) | chỉ cung Mặt Trời; không [B] cho cung |
| A2-007 | thiếu giờ | 1990-06-15, không giờ, Hà Nội | chưa có | chưa có | 1 | cần đáp án "thiên thể nào đổi cung trong ngày" bằng JPL; chưa truy vấn | [B] |
| A2-008 | khoảng giờ | 1990-06-15 08:00–10:00 Hà Nội | chưa có | chưa có | 1 | như trên; không lấy trung điểm | [B] |
| A2-003 | nửa đêm | 2000-02-29 00:00 Hà Nội → 2000-02-28T17:00Z | tzdb (pack, môi trường) | chưa có (phép cộng đơn giản UTC+7; không cần nguồn nâng cao) | 2 | — | không |
| A2-009 | giờ lịch sử Bắc | 1972-01-01 12:00 Hà Nội → 05:00Z | tzdb | NEW-01 (khớp, gốc chưa rõ) | 2 | cần xác nhận chuyên gia | [B] phần lịch sử |
| A2-010 | giờ lịch sử Nam | 1972-01-01 12:00 Sài Gòn → 04:00Z | tzdb | NEW-01 | 2 | như trên | [B] |
| A2-011 | trước 1970 | 1960-01-01 12:00 Hà Nội | chưa có | chưa có | 1 | pack ghi "chưa xác định" | [B] |
| A2-012 | trước thống nhất | 1975-06-12 12:00 Sài Gòn → 04:00Z | tzdb | NEW-01 | 2 | — | [B] |
| A2-013 | sau thống nhất | 1975-06-14 12:00 Sài Gòn → 05:00Z | tzdb | NEW-01 | 2 | — | [B] |
| A2-014 | DST khoảng trống | 2000-04-02 02:30 New York (không tồn tại) | tzdb (pack) | chưa có | 2 | hành vi: không suy diễn | [S] hành vi |
| A2-015 | DST lặp | 2000-10-29 01:30 New York → 05:30Z hoặc 06:30Z | tzdb (đã tính lại: cả hai) | chưa có | 2 | hiển thị hai UTC | [S] hành vi |
| A2-016 | sau đổi giờ | 2000-10-29 03:30 New York → 08:30Z | tzdb | chưa có | 2 | — | không |
| A2-017 | múi giờ lẻ | 2000-01-01 00:00 Kathmandu → 1999-12-31T18:15Z | tzdb | chưa có | 2 | — | không |
| A2-018, A2-022 | múi giờ lẻ/mùa hè | Kolkata +5:30; Adelaide +10:30 | tzdb (pack) | chưa có | 1–2 | — | không |

Mức "2" ở các ca múi giờ: số UTC có từ một nguồn (tzdb) và đã được tính lại bằng cùng tzdb, nên không nâng lên 3.

### 2a-CL. Cách ly, không thuộc subset và không đếm
| ID | Nhóm | Đầu vào chính | Nguồn thứ nhất | Nguồn thứ hai độc lập, cùng quy ước | Mức | Tham số/dung sai (chờ chuyên môn) | [B]? |
|---|---|---|---|---|---|---|---|
| A2-001 | anchor | 2000-01-01 07:00 Hà Nội (tọa độ giả định) = 00:00 UT | Astrodienst (qua pack; tôi chưa mở) | JPL Horizons (mục 1a); Sao Hỏa, Sao Thổ xung đột | **CÁCH LY** (lịch sử: 3 tạm / 1) | tropical, geocentric, apparent?, of date: **chưa xác nhận Astrodienst dùng apparent**; dung sai phải ≥ 0,01° nếu giữ làm tròn phút cung | toàn bộ: [B], không dùng |

Ca dùng cùng khoảnh khắc hoặc đầu vào với A2-001 (A2-030, 031, 032): chỉ kiểm hành vi, không lấy số từ A2-001. Phạm vi cách ly đầy đủ: `test-data/errata/quarantine-map.md`.

### 2b. Ca nhập liệu và hành vi: không cần oracle số (kiểm [S] riêng)
A2-004, 005, 006 (ngày/giờ không hợp lệ), A2-025..028 (địa danh trùng/thiếu/không tồn tại/không dấu), A2-031, 032 (hệ nhà chưa chọn/chưa hỗ trợ). Không đưa vào oracle số.

### 2c. Loại khỏi subset và lý do
A2-002 (trùng LS-01 của Data_01, chỉ kiểm ngày nhuận), A2-019..021 (cùng logic múi giờ nguyên giờ với A2-017/018; ít giá trị bằng chứng thêm), A2-023, A2-024 (vĩ độ cực/Nam bán cầu: cần quy tắc ASC; [B] chờ chuyên môn; giữ làm ca hồi quy), A2-029, A2-030 (cùng khoảnh khắc UT với A2-001 hoặc cùng logic, xem mục 5).

### 2d. Ranh giới nhà: 16 ca H2 (hình học, đáp án tính được, nhưng quy ước là "thử")
Tôi tính lại cả 16 ca H2 và 12 ca H của Data_01 bằng quy tắc Product (Whole Sign: nhà = (cung điểm − cung ASC) mod 12 + 1; Equal: nhà = ⌊(điểm − ASC) mod 360 / 30⌋ + 1; đầu mút thuộc nhà mới): **28/28 khớp cột kỳ vọng**. Đó là kiểm nhất quán dữ liệu, không phải xác minh (cùng một người đặt quy ước và tính). Nguồn thứ nhất: SRC-18 (định nghĩa); nguồn thứ hai: SRC-02 (chưa đọc được mục 6.2.5, quyền song giấy phép) → **chưa có nguồn thứ hai độc lập đã mở**. Mức: **2** (có đáp án từ quy ước, định nghĩa khớp SRC-18, chưa nguồn thứ hai) cho các ca dưới.
| Chọn vào subset | Lý do |
|---|---|
| H2-01, 02, 03, 04, 05, 06 | biên 0°/30°, bao quanh vòng 360° |
| H2-09, 10 | ASC 359,999° (biên vòng) |
| H2-12, 13, 14, 15 | ASC lẻ 180,5°, biên Equal giữa cung |
| Không chọn: H2-07, 08, 11, 16 | điểm nằm giữa nhà hoặc lặp logic với ca đã chọn; giữ làm hồi quy |
Tất cả: dung sai ở đầu mút: số liệu "0,001°" của pack; **dung sai chờ chuyên môn và Dev; không dùng dung sai để che sai cung/nhà** (README). [B]: quy ước đầu mút thuộc nhà mới chưa được người chuyên môn xác nhận.

## 3. Thần số học: 60 ca, subset ưu tiên

### 3a. Ngày: khác nhau giữa hai cách rút gọn và số kép
Tôi tự tính lại bằng quy tắc Product (giảm riêng tháng/ngày/năm, giữ 11/22/33, rồi cộng và giảm tổng; cách "cộng toàn bộ chữ số" cũng giữ 11/22/33 ở bước cuối). **Nhãn: tính thử bằng quy tắc Product, CHƯA phải oracle, CHƯA phải xác minh.** Hai cột "khớp pack" chỉ cho biết pack nhất quán với chính quy tắc đó.

| ID | Ngày sinh | Vết tính (pack) | Từng phần | Cộng toàn bộ | Hai cách khác? | Kiểm | Nguồn 1 | Nguồn 2 | Mức | [B]? |
|---|---|---|---|---|---|---|---|---|---|---|
| N2-002 | 1980-10-22 | 1+22+9=32 → 5 | 5 | 5 | không | khớp cột pack | SRC-06 (ví dụ trùng: 22/10/1980 → 5) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |
| N2-003 | 2000-02-29 | 2+11+2=15 → 6 | 6 | 6 | không | khớp cột pack | SRC-06 (quy tắc; không có ví dụ trùng) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |
| N2-007 | 1999-01-04 | 1+4+1=6 → 6 | 6 | 33 | có | khớp cột pack | SRC-06 (quy tắc; không có ví dụ trùng) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |
| N2-012 | 1999-01-09 | 1+9+1=11 → 11 | 11 | 11 | không | khớp cột pack | SRC-06 (quy tắc; không có ví dụ trùng) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |
| N2-013 | 1999-11-11 | 11+11+1=23 → 5 | 5 | 5 | không | khớp cột pack | SRC-06 (quy tắc; không có ví dụ trùng) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |
| N2-014 | 1988-11-22 | 11+22+8=41 → 5 | 5 | 5 | không | khớp cột pack | SRC-06 (quy tắc; không có ví dụ trùng) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |
| N2-015 | 2001-11-22 | 11+22+3=36 → 9 | 9 | 9 | không | khớp cột pack | SRC-06 (quy tắc; không có ví dụ trùng) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |
| N2-016 | 2000-02-22 | 2+22+2=26 → 8 | 8 | 8 | không | khớp cột pack | SRC-06 (quy tắc; không có ví dụ trùng) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |
| N2-019 | 1900-02-28 | 2+1+1=4 → 4 | 4 | 22 | có | khớp cột pack | SRC-06 (quy tắc; không có ví dụ trùng) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |
| N2-020 | 1990-11-08 | 11+8+1=20 → 2 | 2 | 11 | có | khớp cột pack | SRC-06 (quy tắc; không có ví dụ trùng) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |
| N2-021 | 1960-01-03 | 1+3+7=11 → 11 | 11 | 2 | có | khớp cột pack | SRC-06 (quy tắc; không có ví dụ trùng) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |
| N2-022 | 1960-06-09 | 6+9+7=22 → 22 | 22 | 4 | có | khớp cột pack | SRC-06 (quy tắc; không có ví dụ trùng) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |
| N2-023 | 1960-04-22 | 4+22+7=33 → 33 | 33 | 6 | có | khớp cột pack | SRC-06 (quy tắc; không có ví dụ trùng) | SRC-17 (cùng quy tắc, cùng trường phái; chưa có ví dụ trùng) | 2 | [B] quy tắc giảm và master chờ CH-02 |

Sáu ca khác nhau giữa hai cách (đúng với "6 ngày" của RS-05): N2-007, 019, 020, 021, 022, 023. N2-012 (9/1/1999): cả hai cho 11. N2-002 là ca duy nhất có ví dụ trùng nguồn (SRC-06); nguồn thứ hai (SRC-17) khớp quy tắc nhưng không có ví dụ riêng, nên mức **2**. Hai người tính độc lập (RS-05) **chưa có**.

### 3b. Tên: dấu, Đ, Y, gạch nối, tên ghép, số kép
Quy ước Product (pack): chữ hoa, NFD, bỏ dấu kết hợp, Đ→D, A–I=1–9, J–R=1–9, S–Z=1–8; Linh hồn/Nhân cách chỉ khi tên không chứa Y. Cột Linh hồn/Nhân cách: V=tổng nguyên âm A E I O U; C=tổng phụ âm khác Y.

| ID | Tên → chuẩn hóa | Tổng chữ → rút gọn | Linh hồn / Nhân cách (thử) | Kiểm | Nguồn 1 | Nguồn 2 / điểm thiếu | Mức | [B]? |
|---|---|---|---|---|---|---|---|---|
| N2-025 | 'Đỗ Lan' → DOLAN | 19 → 1 | V=7→7; C=12→3 | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] quy tắc tên |
| N2-026 | 'Võ Anh' → VOANH | 24 → 6 | V=7→7; C=17→8 | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] quy tắc tên |
| N2-033 | 'Đinh Trang' → DINHTRANG | 50 → 5 | V=10→1; C=40→4 | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] quy tắc tên |
| N2-035 | 'Hà Bình' → HABINH | 33 → 33 | V=10→1; C=23→5 | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] quy tắc tên |
| N2-037 | 'Lâm Hân' → LAMHAN | 22 → 22 | V=2→2; C=20→2 | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] quy tắc tên |
| N2-038 | 'Lê-An' → LEAN | 14 → 5 | V=6→6; C=8→8 | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] quy tắc tên |
| N2-039 | 'Đỗ   Lan' → DOLAN | 19 → 1 | V=7→7; C=12→3 | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] quy tắc tên |
| N2-043 | 'Nguyễn Văn An' → NGUYENVANAN | 48 → 3 | không tính (có Y, chưa chốt) | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] Y |
| N2-044 | 'Yến' → YEN | 17 → 8 | không tính (có Y, chưa chốt) | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] Y |
| N2-045 | 'Ý Lan' → YLAN | 16 → 7 | không tính (có Y, chưa chốt) | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] Y |
| N2-046 | 'Thúy' → THUY | 20 → 2 | không tính (có Y, chưa chốt) | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] Y |
| N2-047 | 'Huy' → HUY | 18 → 9 | không tính (có Y, chưa chốt) | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] Y |
| N2-048 | 'Quỳnh' → QUYNH | 31 → 4 | không tính (có Y, chưa chốt) | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] Y |
| N2-049 | 'Nguyễn Mỹ' → NGUYENMY | 43 → 7 | không tính (có Y, chưa chốt) | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] Y |
| N2-050 | 'Y' → Y | 7 → 7 | không tính (có Y, chưa chốt) | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] Y |
| N2-051 | 'An Y' → ANY | 13 → 4 | không tính (có Y, chưa chốt) | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] Y |
| N2-052 | 'Y-An' → YAN | 13 → 4 | không tính (có Y, chưa chốt) | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] Y |
| N2-053 | 'Mỹ Linh' → MYLINH | 36 → 9 | không tính (có Y, chưa chốt) | khớp cột pack | SRC-07 (quy ước A–Z; thiếu Y/dấu), SRC-17 | SRC-08 chỉ cho NFC/NFD; Đ→D là quy ước CAT, chưa có nguồn thứ hai | 1–2 | [B] Y |

**Ca bổ sung từ Data_01 (không trùng N2):** LS-11 "  ĐẶNG   Thùy   Ý " và LS-12 "Đặng Thùy Ý" (cùng chuẩn hóa DANG THUY Y, chứa Y hai lần). Tính thử: DANG=17, THUY=20, Y=7, tổng 44 → 8 (Product, chưa oracle). Đề xuất đưa vào subset làm ca nhập (dấu, khoảng trắng, tổ hợp ký tự) [S], còn Linh hồn/Nhân cách [B].

**Ca không hợp lệ N2-054..060:** [S] hành vi, không có oracle số (không lưu kết quả cho input sai). Ghi nhận: pack có số trung gian cho N2-054..056 chỉ như giá trị tạm.

**Loại khỏi subset thần số học:** N2-001, 004..006, 008..011, 017, 018 (số học đơn giản/trùng logic: giữ làm hồi quy); N2-024, 027..032, 034, 036 (tên không Y không đặc biệt; giữ cho kiểm phép cộng sau khi oracle quy tắc được chốt); N2-040..042 (cùng chuẩn hóa với N2-025/039, chỉ khác nhập: kiểm [S] một lần).

**Phát hiện:** các ca tên có Y (N2-043..053) không có Linh hồn/Nhân cách trong pack nên **không có oracle** cho hai chỉ số này; chỉ tổng chữ/Expression mới có thể so sánh sau khi chốt rằng Y tính 7 trong tổng. Quy tắc Y tiếng Việt: **chưa có nguồn**; tôi không chọn.

## 4. Điều kiện nâng mức (việc cần người ngoài)
| Từ → đến | Điều kiện | Ai |
|---|---|---|
| 1 → 2 | một nguồn có số, ghi tham số | Product/Agent có thể làm với nguồn đã mở |
| 2 → 3 | nguồn thứ hai độc lập cùng quy ước; ghi người thao tác, ngày, phiên bản | Product có thể làm với dữ liệu công khai; nhưng độc lập thật cần người mở lại bằng trình duyệt thật |
| 3 → 4 | xác nhận phạm vi, quy ước, dung sai | người chuyên môn chiêm tinh/thiên văn/thần số học (chưa có) |
| 4 → 5 | chạy trên phần mềm | Dev |

Việc cần làm trước khi khóa: (1) giải xung đột Sao Hỏa/Sao Thổ của A2-001; (2) tìm nguồn đọc được cho tzdb phần Việt Nam; (3) truy vấn JPL cho thiên thể đổi cung trong khoảng A2-007/008 và nguồn tính ASC/MC độc lập (chưa có); (4) hai người tính độc lập cho thần số; (5) CH-02 cho Y/Đ/dấu/master; (6) dung sai.

## 5. Kiểm trùng giữa các nhóm ca
| Nhóm | Phát hiện |
|---|---|
| Trong astrology-40 | A2-030 cùng khoảnh khắc UT với A2-001 (2000-01-01T00:00Z): thiên thể giống hệt, chỉ nhà khác theo tọa độ → **không có oracle thiên thể** khi A2-001 còn cách ly (trước ghi "dùng chung oracle"). A2-031/032 cùng đầu vào với A2-001 (khác ở lựa chọn hệ nhà) → ca hành vi. A2-033..040 là 8 ca từ 4 mốc → 4 oracle, 8 phép kiểm trước/sau. A2-009/010 cùng ngày giờ, khác nơi (cố ý). |
| Trong numerology-60 | N2-001 và N2-057 cùng ngày 1990-12-11 (57 chỉ khác không có tên). N2-025, 039, 040, 041, 042 cùng chuẩn hóa "DO LAN" (5 dòng, 1 oracle, 4 biến thể nhập). 30 dòng tên (N2-024..053) cùng dùng ngày 1990-12-11 nên đáp án theo ngày giống nhau (6/6/6); ngày chỉ cần kiểm một lần. |
| house-boundary-16 và astrology-40 | Không trùng đầu vào (H2 là kinh độ giả, A2 là ngày/nơi). A2-031/032 và A2-001 cùng yêu cầu chọn hệ nhà → bổ trợ nhau, không trùng. |
| Pack 02 và Data_01 | Trùng hành vi: A2-002 ~ LS-01; A2-003 ~ LS-04; A2-004 ~ LS-08; A2-007 ~ LS-03; A2-008 ~ LS-05; A2-014 ~ LS-06 (khác ngày); A2-015 ~ LS-07 (khác ngày); A2-025 ~ LS-09; A2-032 ~ LS-14. Trùng giá trị chính xác: H2-01 (ASC 0°, điểm 0°) = H-11 của Data_01 (chỉ 1/16 cặp (ASC, điểm) trùng). N2 không trùng LS-10 (1999-12-31); LS-11/12 (Đặng Thùy Ý) không có trong N2. Số ca duy nhất thực sự (sau gộp trùng đầu vào + hành vi): astrology 40 → 38 đầu vào riêng khi tính A2-030 là biến thể của A2-001 và A2-032 là biến thể của A2-031; H2 16 ca có 1 ca trùng với H. |

## 6. Số đếm
- Ca chiêm tinh chọn vào subset đối chứng có oracle số hoặc cần oracle số: A2-003, 007, 008, 009..013, 014..017, 018, 022, 033..040 = **22 ca** *(sửa 2026-12-22; bản trước ghi 23 vì đếm cả A2-001 đang cách ly)*; cách ly, không đếm: A2-001 (1); ca biên nhà chọn: 12/16; thần số học: 13 ngày + 18 tên (+2 từ Data_01 đề xuất).
- Ở **mức 3 tạm** (số lịch sử, ghi tách từ 2026-12-22): 8 ca cung Mặt Trời A2-033..040. Riêng 8 thiên thể của A2-001 **không còn tính** vì A2-001 đang cách ly. Con số gộp "16 phép kiểm" của bản trước không dùng nữa. Ở mức 3 chính thức: **0**. Mức 4/5: **0**.
- Có xung đột chưa giải: 2 giá trị (Sao Hỏa, Sao Thổ của A2-001).
- Ca [B] (cần chuyên môn): ASC/MC/nhà mọi ca; A2-007/008/009..013; quy ước đầu mút H2; quy tắc Y, Đ, dấu, master; ngày 6 ca khác cách rút gọn.

# Errata A2-001: đối chiếu thủ công 10 thiên thể (ERR-A2-001-R10-01, v0.1 nháp)

**Trạng thái: ứng viên, chưa xác nhận chuyên môn. KHÔNG phải Golden.** Ngày 2026-12-21. Người thực hiện: AI agent (không phải chuyên gia chiêm tinh/thiên văn). Dữ liệu máy đọc: `A2-001-errata.json` (cùng thư mục). Bộ 02 (`CAT_Test_Pack_02`, ZIP/CSV) giữ nguyên, **A2-001 vẫn QUARANTINED**; không xóa mã A2-001. Căn cứ: `changes/lich-su-review/CAT_Review_10_Tong_hop.md` Phần II mục 5.

## 1. Đối tượng và quy ước

- Đầu vào: A2-001 = 2000-01-01 07:00 Hà Nội = 2000-01-01 00:00 UT; kinh độ hoàng đạo nhiệt đới, địa tâm, hệ of date (theo ghi chú pack; chưa xác nhận Astrodienst dùng biểu kiến hay hình học).
- Đổi cung: `index = floor(lon/30)` với lon trong [0, 360); độ trong cung = lon − 30 × index. 0 Bạch Dương, 1 Kim Ngưu, 2 Song Tử, 3 Cự Giải, 4 Sư Tử, 5 Xử Nữ, 6 Thiên Bình, 7 Bọ Cạp, 8 Nhân Mã, 9 Ma Kết, 10 Bảo Bình, 11 Song Ngư. Đúng biên 30k° tính vào cung mới (quy ước thử, chờ chuyên môn).
- Dung sai tạm 0,01° là do AI đặt để phân loại; **chưa được chuyên môn chốt**. Nguồn 2 có độ phân giải 1′ (0,0167°) nên không thể chứng minh dung sai 0,01° trực tiếp.

## 2. Nguồn và tham số (đã làm gì, mở được hay không)

| Nguồn | Kết quả mở | Ghi chú |
|---|---|---|
| NASA/JPL Horizons API `https://ssd.jpl.nasa.gov/api/horizons.api` | **Mở được qua WebFetch** (10/10 thiên thể). **Không mở được bằng curl** từ môi trường chạy (proxy trả 403, host không được phép). | Văn bản đi qua mô hình rút gọn của công cụ nên không bảo đảm nguyên văn từng ký tự; cần người mở lại bằng trình duyệt. |
| FindYourFate `https://www.findyourfate.com/astrology/ephemeris/2000.html` | Mở được qua WebFetch; dòng "Sa 01". Tiêu đề trang: "2000 - GEOCENTRIC EPHEMERIS (00:00 GMT)"; ghi chú trang: "Positions are apparent positions". | Nguồn thứ cấp, không nêu engine; độ phân giải 1′. |
| Astrodienst `https://www.astro.com/swisseph/ae/2000/ae_2000.pdf` (SRC-02 của pack) | **Không mở được** (trang kiểm tra trình duyệt, cần JavaScript). | Không có số liệu; không bịa. Hàng gốc của pack chưa được đối chiếu. |

**Tham số JPL (chính xác những gì đã gửi):** `format=text`, `COMMAND='<id>'` với id lần lượt `10, 301, 199, 299, 499, 599, 699, 799, 899, 999` (599 = Sao Mộc, 699 = Sao Thổ), `CENTER='500@399'`, `TLIST='2451544.5'` (JD của 2000-01-01 00:00:00 UT), `QUANTITIES='31'`, `ANG_FORMAT='DEG'`, `OBJ_DATA='NO'`. Không gửi `MAKE_EPHEM`, `EPHEM_TYPE`, `TIME_TYPE`, `REF_SYSTEM`: dùng mặc định của API. Ví dụ: `https://ssd.jpl.nasa.gov/api/horizons.api?format=text&COMMAND='499'&CENTER='500@399'&TLIST='2451544.5'&QUANTITIES='31'&ANG_FORMAT='DEG'&OBJ_DATA='NO'`. Truy cập 2026-12-21 (giờ chính xác không ghi nhận). Tiêu đề cột raw: `Date__(UT)__HR:MN:SC.fff        ObsEcLon    ObsEcLat`.

**Cờ biểu kiến/hình học:** không thấy trong dòng raw đã chụp (chỉ có hàng `$$SOE..$$EOE`). Tài liệu Horizons mô tả quantity 31 là vị trí hoàng đạo of date của vị trí biểu kiến, nhưng điều đó **chưa xác nhận từ output đã chụp**. Phiên bản ephemeris (DE) không ghi nhận được.

**Độc lập:** JPL và FindYourFate không được tính là hai kiểm độc lập (FindYourFate không nêu engine; Swiss Ephemeris có chế độ dùng dữ liệu JPL). Giá trị JPL ở đây trùng đến 7 chữ số với lượt đọc trước trong `knowledge-draft/golden-oracle-ung-vien.md` mục 1a: cùng một đường đọc (WebFetch), nên không là chứng cứ lặp lại độc lập.

## 3. Bảng 10 thiên thể

Dấu của chênh lệch: "JPL − pack" = giá trị JPL trừ giá trị pack; "Nguồn 2 − JPL" = giá trị đổi từ độ-phút trừ JPL. Đơn vị độ.

| Thiên thể | Giá trị pack | Cung pack (floor(lon/30)) | Nguồn 1 JPL raw (ObsEcLon) | Cung theo JPL | Nguồn 2 FindYourFate raw (Sa 01) → độ | Cung theo nguồn 2 | JPL − pack | Nguồn 2 − JPL | Phân loại |
|---|---:|---|---|---|---|---|---:|---:|---|
| Mặt Trời | 279.859167 | 9 = Ma Kết (9.8592° trong cung) | `2000-Jan-01 00:00:00.000     279.8592049   0.0002403` | 9 = Ma Kết (9.8592°) | `09CP51` → 279.850000 | 9 = Ma Kết | +0.0000379 | -0.0092049 | khớp trong dung sai tạm 0,01° (pack so JPL); nguồn 2 khớp trong độ phân giải 1′ |
| Mặt Trăng | 217.300000 | 7 = Bọ Cạp (7.3000° trong cung) | `2000-Jan-01 00:00:00.000     217.2933209   5.2312994` | 7 = Bọ Cạp (7.2933°) | `07SC17` → 217.283333 | 7 = Bọ Cạp | -0.0066791 | -0.0099876 | khớp trong dung sai tạm 0,01° (pack so JPL); nguồn 2 khớp trong độ phân giải 1′ |
| Sao Thủy | 271.116667 | 9 = Ma Kết (1.1167° trong cung) | `2000-Jan-01 00:00:00.000     271.1117994  -0.9456805` | 9 = Ma Kết (1.1118°) | `01CP07` → 271.116667 | 9 = Ma Kết | -0.0048676 | +0.0048673 | khớp trong dung sai tạm 0,01° (pack so JPL); nguồn 2 khớp trong độ phân giải 1′ |
| Sao Kim | 240.966667 | 8 = Nhân Mã (0.9667° trong cung) | `2000-Jan-01 00:00:00.000     240.9614017   2.0802345` | 8 = Nhân Mã (0.9614°) | `00SG58` → 240.966667 | 8 = Nhân Mã | -0.0052653 | +0.0052650 | khớp trong dung sai tạm 0,01° (pack so JPL); nguồn 2 khớp trong độ phân giải 1′ |
| Sao Hỏa | 267.583333 | 8 = Nhân Mã (27.5833° trong cung) | `2000-Jan-01 00:00:00.000     327.5754592  -1.0740062` | 10 = Bảo Bình (27.5755°) | `27AQ34` → 327.566667 | 10 = Bảo Bình | +59.9921262 | -0.0087925 | LỆCH (pack sai cung 60° so JPL); ứng viên sửa khớp JPL trong 0,01° và cùng cung với nguồn 2 |
| Sao Mộc | 25.233333 | 0 = Bạch Dương (25.2333° trong cung) | `2000-Jan-01 00:00:00.000      25.2331086  -1.2647766` | 0 = Bạch Dương (25.2331°) | `25AR14` → 25.233333 | 0 = Bạch Dương | -0.0002244 | +0.0002247 | khớp trong dung sai tạm 0,01° (pack so JPL); nguồn 2 khớp trong độ phân giải 1′ |
| Sao Thổ | 10.400000 | 0 = Bạch Dương (10.4000° trong cung) | `2000-Jan-01 00:00:00.000      40.4058374  -2.4472226` | 1 = Kim Ngưu (10.4058°) | `10TA24` → 40.400000 | 1 = Kim Ngưu | +30.0058374 | -0.0058374 | LỆCH (pack sai cung 30° so JPL); ứng viên sửa khớp JPL trong 0,01° và cùng cung với nguồn 2 |
| Sao Thiên Vương | 314.783333 | 10 = Bảo Bình (14.7833° trong cung) | `2000-Jan-01 00:00:00.000     314.7840519  -0.6584479` | 10 = Bảo Bình (14.7841°) | `14AQ47` → 314.783333 | 10 = Bảo Bình | +0.0007189 | -0.0007186 | khớp trong dung sai tạm 0,01° (pack so JPL); nguồn 2 khớp trong độ phân giải 1′ |
| Sao Hải Vương | 303.183333 | 10 = Bảo Bình (3.1833° trong cung) | `2000-Jan-01 00:00:00.000     303.1752432   0.2351174` | 10 = Bảo Bình (3.1752°) | `03AQ11` → 303.183333 | 10 = Bảo Bình | -0.0080898 | +0.0080901 | khớp trong dung sai tạm 0,01° (pack so JPL); nguồn 2 khớp trong độ phân giải 1′ |
| Sao Diêm Vương | 251.433333 | 8 = Nhân Mã (11.4333° trong cung) | `2000-Jan-01 00:00:00.000     251.4371500  10.8545444` | 8 = Nhân Mã (11.4372°) | `11SG26` → 251.433333 | 8 = Nhân Mã | +0.0038170 | -0.0038167 | khớp trong dung sai tạm 0,01° (pack so JPL); nguồn 2 khớp trong độ phân giải 1′ |

Mã ký hiệu nguồn 2: AR Bạch Dương, TA Kim Ngưu, AQ Bảo Bình, CP Ma Kết, SG Nhân Mã, SC Bọ Cạp. Hàng nguồn 2 đầy đủ (nguyên văn như công cụ trả về): `Sa 01 06:39:52 09CP51 07SC17 01CP07 00SG58 27AQ34 25AR14 10TA24 14AQ47 03AQ11 11SG26 05LE04`.

**Kết quả:** 8/10 giá trị pack khớp JPL trong dung sai tạm 0,01° (lớn nhất Hải Vương 0,0081°) và cùng cung với nguồn 2. Hai giá trị lệch bội số của 30° (dấu hiệu gán sai cung, không phải làm tròn):

| Thiên thể | Pack | Cung pack | JPL raw | Cung JPL | Chênh JPL − pack | Ứng viên sửa (chưa phải Golden) | JPL − ứng viên |
|---|---:|---|---:|---|---:|---:|---:|
| Sao Hỏa | 267,583333 | 8 = Nhân Mã (27°35′) | 327,5754592 | 10 = Bảo Bình | +59,9921 | **327,583333** (27°35′ Bảo Bình) | −0,0079 |
| Sao Thổ | 10,400000 | 0 = Bạch Dương (10°24′) | 40,4058374 | 1 = Kim Ngưu | +30,0058 | **40,400000** (10°24′ Kim Ngưu) | +0,0058 |

Raw hỗ trợ hai ứng viên: JPL trong 0,01° và nguồn 2 cùng cung (27°34′ Bảo Bình; 10°24′ Kim Ngưu). Ứng viên giữ phần phút của pack, đổi cung theo raw; **không lấy số JPL làm giá trị thay** và không điều chỉnh để khớp phần mềm. Lưu ý: Sao Hỏa nguồn 2 ghi 27°34′ nên khác ứng viên 27°35′ khoảng 1′ (0,0167°), nằm trong độ phân giải nguồn 2 nhưng vượt 0,01° nếu so trực tiếp. Mặt Trăng: nguồn 2 − pack = −0,0167° (cùng lý do độ phân giải).

## 4. Điểm cần người ngoài (không tự quyết)

1. Người giữ pack mở lại hàng 2000-01-01 00:00 UT của Astrodienst/Swiss Ephemeris (SRC-02) bằng trình duyệt thật và ghi raw; AI không mở được.
2. Người chuyên môn chốt dung sai, tham số (biểu kiến hay hình học, of date, UT/TT) và xác nhận có phải raw JPL do mô hình rút gọn đã đọc đúng.
3. Bộ tính độc lập thứ hai thật sự (không dùng cùng dữ liệu JPL) hoặc bảng in có phép đối chiếu.
4. Quyết định sửa Bộ 02 thành revision/errata chính thức; khi chưa có, giữ cách ly (xem `quarantine-map.md`). Không ghi mức 4–5.
5. ASC/MC/nhà của A2-001: chưa có nguồn nào; chưa thuộc errata này.

## 5. Gợi ý cho Dev sau khi có xác nhận (không viết mã lúc này)

Có thể thêm unit test đổi cung: 327,583333 ⇒ 27°35′ Bảo Bình; 40,400000 ⇒ 10°24′ Kim Ngưu, chống tái phạm lỗi gán cung.

## 6. Hai bộ bằng chứng JPL tách nhau (2026-12-22, Review 12 mục 6)

| | Bộ A: A2-001 | Bộ B: cung Mặt Trời |
|---|---|---|
| Ca | A2-001 | A2-033, 034, 037, 040 có dòng raw; A2-035, 036, 038, 039 chỉ có số một lượt đọc |
| Thiên thể | 10 thiên thể, một thời điểm (2000-01-01 00:00 UT) | **chỉ Mặt Trời**, quanh bốn mốc phân/chí năm 2024 |
| Kết quả | 8 khớp trong dung sai tạm, **2 lệch cung** (Sao Hỏa, Sao Thổ) | cung khớp kỳ vọng pack |
| Nguồn thứ hai | FindYourFate, không rõ engine | bảng mốc USNO (thời điểm, không có kinh độ) |
| Nơi ghi | mục 2, 3 tệp này | `nguyen-nhan-goc-bo-du-lieu-02.md` mục 4; `knowledge-draft/golden-oracle-ung-vien.md` mục 1b |
| Trạng thái | **cách ly** | ứng viên, chờ chuyên môn; không phải Golden |

**Quy tắc trích:** không cộng hai bộ thành một số "phép kiểm khớp". Bộ B khớp không nâng mức tin cậy cho Mặt Trăng, hành tinh hay hai giá trị nghi sai của A2-001. Bộ A lệch không làm hỏng Bộ B.

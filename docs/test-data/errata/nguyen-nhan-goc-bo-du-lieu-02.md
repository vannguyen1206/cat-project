# Nguyên nhân gốc tiềm năng ở quy trình tạo Bộ dữ liệu 02

**Trạng thái: nháp của tác tử AI (BA/QA dữ liệu), không phải chuyên gia chiêm tinh/thiên văn. Ngày 2026-12-21. KHÔNG phải Golden; không xác nhận chuyên môn.** Không sửa CAT_Test_Pack_02. A2-001 giữ QUARANTINED (xem `A2-001-errata.md`, `quarantine-map.md`). Mọi "nguyên nhân" dưới đây là **giả thuyết có bằng chứng trong tệp**, chưa được người giữ pack xác nhận; riêng nguyên nhân trực tiếp của hai giá trị sai chưa biết (Astrodienst chưa được mở lại).

## 1. Bảng nguyên nhân tiềm năng

Mức bằng chứng: **Có** = thấy trực tiếp trong tệp; **Suy** = suy ra từ tệp, cần người giữ pack xác nhận.

**Cột "Cách ngăn lần sau" là gợi ý phương pháp kiểm cho Dev/QA và người giữ pack (sửa theo R-20, R20-N6), không phải quy tắc sản phẩm CAT và không phải giải pháp kỹ thuật bắt buộc.** Ví dụ RC-07 (ghi phiên bản tzdb), RC-08 (số thập phân thay dấu phẩy động khi kiểm biên), RC-11 (mở bằng trình duyệt) chỉ nói cách **kiểm dữ liệu kiểm thử**; quy tắc nghiệp vụ nằm ở feature và `design/quy-tac-su-co-du-lieu-va-tri-thuc.md`.

| ID | Nguyên nhân tiềm năng | Bằng chứng trong tệp | Mức | Có thể ảnh hưởng ca khác không | Cách phát hiện | Cách ngăn lần sau |
|---|---|---|---|---|---|---|
| RC-01 | Nguồn gốc (Astrodienst ae_2000.pdf) chưa được mở lại để đối chiếu, nhưng README ghi "10 kinh độ từ Astrodienst" như đã lấy từ nguồn | README mục 1; `A2-001-errata.md` mục 2 ("Không mở được... không bịa"); `sources.md` SRC-02 "Chỉ trích một hàng" | Có | A2-001, A2-030 (thừa hưởng oracle), C1/C2 trong fixtures (51 ca trực tiếp + gián tiếp theo quarantine-map) | So từng ô số với ảnh chụp/bản lưu của trang gốc có ngày | Mỗi ô số oracle có: URL, ngày mở, người mở, ảnh/bản lưu; chưa mở thì ghi "chưa mở nguồn", không ghi tên nguồn như đã dùng |
| RC-02 | Sao chép số từ bản trích/đọc hàng ephemeris bằng tay, nhầm cung (đọc ký hiệu cung sai): Sao Hỏa 27°35' Bảo Bình thành Nhân Mã, Sao Thổ 10°24' Kim Ngưu thành Bạch Dương; lệch đúng 60° và 30° = số cung × 30° | `golden-oracle-ung-vien.md` 1a ("lệch đúng bội 30°"); errata mục 3: phần phút giữ nguyên, chỉ cung sai | Suy (mạnh) | Mọi giá trị nhập từ bảng cung+độ+phút: 10 thiên thể A2-001; hàng khác nếu bổ sung từ cùng bảng | Kiểm "độ trong cung" khớp, "chỉ số cung" sai: so thêm cột cung; kiểm chéo bằng mô hình thứ hai | Lưu raw theo dạng gốc (ví dụ `27AQ35`) cạnh số đổi; công thức đổi ghi rõ; người thứ hai nhập lại độc lập rồi so |
| RC-03 | Một nguồn duy nhất cho 10 giá trị; không có nguồn thứ hai trước khi đưa vào pack | README "Chưa có nguồn thứ hai"; RS-05 mức 2; `golden-oracle` 1a | Có | Toàn bộ ô `numeric_oracle` của A2-001 | Cột nguồn 2 trống | Quy tắc: không ghi vào cột oracle khi chưa có nguồn 2; để trạng thái "mức 1/2" ngay trong ô |
| RC-04 | Độ chính xác phút cung không đồng nhất, số thập phân 6 chữ số tạo cảm giác chính xác cao | Sun 279.859167 = 279°51'33" (có giây); 9 giá trị khác là phút tròn (ví dụ Moon 217.300000 = 7°18'00"); Moon lệch JPL 0,0067°, Neptune 0,0081° | Có | Mọi so sánh dung sai <0,01° trên A2-001; dung sai chưa chốt | Tính số giây của từng giá trị; ô nào chẵn phút thì ghi "độ phân giải 1′" | Ghi độ phân giải theo từng ô; dung sai do chuyên môn chốt, không dùng dung sai che sai cung (README đã nêu) |
| RC-05 | Quy ước apparent/geometric, of date/J2000, UT/TT chưa ghi ở nguồn của pack | README ghi "tropical geocentric" nhưng không apparent; errata mục 2 "chưa xác nhận Astrodienst biểu kiến hay hình học"; Horizons raw lần này ghi ObsEcLon là "apparent position... IAU76/80 ecliptic-of-date" | Có | Mọi ca số thiên thể; Mặt Trăng nhạy nhất (khác biệt nhỏ ở tốc độ ~0,5°/giờ nên sai giờ cũng thành sai số) | Cột `convention` bắt buộc; đối chiếu header nguồn | Mẫu bằng chứng oracle có 5 trường: apparent/geometric, frame, thang thời gian, tâm quan sát, phiên bản ephemeris |
| RC-06 | Tọa độ nơi sinh giả định (21.03,105.85; 69.65,18.96; -54.80,-68.30; 0,0) được dùng cùng ca có kỳ vọng nhà/ASC | astrology-40 cột `coordinates` ghi "(giả định)"; errata: chưa có ASC/MC/nhà A2-001 | Có | A2-001, A2-023, A2-024, A2-030, A2-033..040 (0,0 giả định) | Ca nào có ASC/nhà mà tọa độ giả định thì gắn cờ | Tọa độ lấy từ GeoNames (có phiên bản) hoặc ghi "chỉ để kiểm phép tính vị trí địa tâm"; không ghi oracle nhà khi tọa độ giả định |
| RC-07 | UTC / giờ mùa hè / lịch sử múi giờ: chỉ tính bằng tzdb, cùng engine với hệ thống; phiên bản ghi "2026c", môi trường rà lại là 2026e | README, sources SRC-03; `data-validation.md`; kiểm lại hôm nay: tzdata 2026e | Có | A2-009..A2-024, A2-028, A2-029 (mọi `expected_utc` cho giờ lịch sử/DST); A2-011 trước 1970 | So bản tzdb: ghi phiên bản chạy kiểm; thay đổi phiên bản thì tính lại | Ghi phiên bản tzdb vào từng lần kiểm; nguồn thứ hai độc lập (luật chính phủ/ghi chép lịch sử) cho ca lịch sử Việt Nam |
| RC-08 | Đổi cung bằng floor(lon/30) và ranh giới 0–360: quy ước đầu mút thuộc cung mới là "thử", chưa chuyên môn xác nhận; so sánh số thực dấu phẩy động | README mục 2; errata mục 1; kiểm hôm nay H2-11 cho (29,999−359,999) mod 360 = đúng 30,0 theo dấu phẩy động, trùng kỳ vọng nhưng nhạy | Có | 16 ca H2, 12 ca H (Data_01), A2-033..040 (kinh độ gần 0°/90°/180°/270°) | Chạy bằng số thập phân chính xác song song với dấu phẩy động | Quy ước đầu mút do chuyên môn chốt; bộ kiểm dùng số thập phân/phân số, không dùng float cho biên |
| RC-09 | Thiếu kiểm độc lập: hai web cùng engine (Swiss Ephemeris lấy dữ liệu JPL) hoặc một tác tử vừa đặt vừa kiểm | sources SRC-02 ghi giới hạn; `golden-oracle` 1a, 2d ("cùng một người đặt quy ước và tính") | Có | Mọi mức "3 tạm" và "2" trong golden-oracle; hai tệp errata cùng tác tử | Bảng nguồn có cột "engine/tổ chức gốc"; kiểm cùng gốc thì không tính độc lập | Nguồn 2 phải khác tổ chức hoặc khác phương pháp (ví dụ USNO với JPL); người kiểm khác người đặt |
| RC-10 | Kiểm tay không tái lập: kiểm "đã đọc lại" không kèm tập lệnh, đầu vào, băm tệp, nhật ký | `data-validation.md` ("Đã đọc lại CSV/JSON ngày 21/12/2026") không có lệnh/kết quả; README "phép tính tham chiếu đã làm" không ghi công thức | Có | Mọi khẳng định "đã kiểm" của pack (304 dòng; 6 dòng khác Life Path) | Yêu cầu tái chạy được từ tệp; tập lệnh/đầu vào/đầu ra | Mỗi lần kiểm lưu: công cụ + phiên bản, đầu vào (băm), kết quả, người chạy, ngày (kiểm nội bộ của báo cáo này ghi ở mục 3). **Đã khắc phục cho phần kiểm nội bộ (R-21):** tập lệnh, đầu vào có md5, phương pháp, phiên bản và kết quả lưu ở `kiem-du-lieu/` (`HUONG-DAN-TAI-LAP.md`, `kiem_bo02.py`, `ket-qua-2026-12-21.txt`); phần đọc nguồn ngoài (JPL, Astrodienst) vẫn chưa tái lập được |
| RC-11 | Cùng đường đọc (WebFetch, mô hình rút gọn) cho cả "nguồn 1" và lần kiểm lại; văn bản qua mô hình không bảo đảm nguyên văn | errata mục 2 ("cùng một đường đọc"); lần thử nhiều mốc cùng lúc hôm nay trả về dữ liệu 2022 không khớp TLIST (xem mục 4) | Có | Mọi số JPL do tác tử ghi | Kiểm TLIST trả về khớp với dữ liệu hỏi; mỗi truy vấn một mốc | Người mở bằng trình duyệt và ghi raw; không nhận kết quả khi thời điểm trả về lệch yêu cầu |
| RC-12 | Mức xác minh bị ghi quá cao hoặc không đồng nhất giữa các tài liệu | README "Phép tính tham chiếu đã làm"; RS-05 xếp A2-001 mức 2; `golden-oracle` xếp "3 tạm"; Sao Hỏa/Thổ mức 1; fixtures ghi "may be used as numeric reference" | Có | Mọi tài liệu dẫn "đã kiểm" mà Dev có thể đọc là oracle | Đối chiếu mức giữa tệp; từ "tham chiếu/oracle" xuất hiện trong fixtures | Một bảng mức duy nhất (RS-05) là nguồn sự thật; từ ngữ "oracle" chỉ dùng cho mức ≥4; fixtures không được cho phép "dùng làm tham chiếu số" khi mức <4 |
| RC-13 | Fixture lan truyền: C1/C2 `inputRef = A2-001` kèm câu cho phép dùng số làm tham chiếu | fixtures-02.json (charts C1, C2) | Có | 30 ca trực tiếp + 21 gián tiếp (quarantine-map) | Truy ngược mã fixture → mã dữ liệu gốc | Fixture tham chiếu qua bảng ánh xạ có trạng thái; dữ liệu gốc đổi trạng thái thì fixture đổi theo |
| RC-14 | Thần số học: cùng người đặt quy tắc và tính đáp án; quy tắc Y, Đ, gạch nối, master chưa duyệt | `golden-oracle` 3a-3b; README "Pythagoras thử"; RS-05 "hai người tính độc lập: chưa có" | Có | 60 ca N2 (đặc biệt 6 ca seg≠direct; 11 ca tên có Y bỏ trống) | Hai người tính độc lập, so bảng | Chốt CH-02/REQ-22; hai người tính trước khi ghi đáp án |
| RC-15 | Mô tả quy tắc không khớp cột dữ liệu: README nói chuẩn hóa tên "bỏ khoảng trắng"; cột `normalized_candidate` giữ dấu cách (ví dụ "DO LAN") và gạch nối bỏ dấu cách (N2-038 "LE-AN") | numerology-60.csv; README mục 2 | Có | 25 hàng tên (cột này); không đổi tổng chữ nhưng Dev có thể hiểu sai đầu vào | So cột với quy tắc bằng tập lệnh | Một định nghĩa cột: "chuẩn hóa trước hay sau bỏ trắng" |
| RC-16 | Tri thức nháp/AI/metrics: giá trị số tự đặt tay, không nguồn độc lập; K2-xx chưa người duyệt | knowledge-draft-20.json (reviewer null, DRAFT); metrics-14 "số liệu giả" | Có (hạn chế) | Ít: knowledge-draft không chứa số A2-001 (grep 0); ai-50 và business-112 mỗi tệp 1 dòng chứa A2-001 | grep chuỗi giá trị sai trong kho tri thức | Quy trình quét chuỗi giá trị bị thu hồi trước mỗi lần duyệt bài (xem quy tắc sự cố) |

## 2. Cụm nguyên nhân có xác suất cao với hai giá trị sai

RC-02 (nhầm cung khi chép), RC-01 (chưa mở nguồn), RC-03 (một nguồn), RC-09/11 (không độc lập). Khả năng khác không loại trừ: Astrodienst thật sự ghi đúng nhưng người trích nhầm hàng/cột; hoặc lấy từ nguồn khác rồi ghi nhầm là Astrodienst. Chỉ người mở lại bảng gốc mới kết luận. Tác tử **không** kết luận.

## 3. Kiểm NỘI BỘ đã làm (số học thuần, không dịch vụ ngoài; tập lệnh tạm ngoài kho, không lưu)

> **Ghi chú R-21 (R20-09):** bảng dưới là kết quả lần đầu, tập lệnh **không lưu** nên tự nó không tái lập được. Đã chạy lại bằng tập lệnh lưu trong kho `kiem-du-lieu/kiem_bo02.py` (2026-12-21, Python 3.13.18, tzdb 2026e): UTC 31/31, chia nhà 28/28, thần số học 0 sai lệch, nhưng **mẫu số khác**: 57 ca tính được trên 60 dòng có ngày (bảng cũ ghi 55/58) và 33 ca có tổng chữ trên 37 dòng có tên (bảng cũ ghi 35). Dùng số của lần chạy có tập lệnh; số cũ giữ để truy vết. Chi tiết: `kiem-du-lieu/HUONG-DAN-TAI-LAP.md`.

> **Giải thích mẫu số bằng ID (2026-12-22, đóng phần còn hỏi của R20-09).** Tìm lại được tập lệnh tạm có đầu ra 58 dòng ngày và 35 dòng tên, khớp số cũ; đã lưu ở `kiem-du-lieu/lich-su-kiem-lan-dau-2026-12-21.py.txt`.
>
> | Số cũ | Gồm | Số đúng | Gồm | Vì sao khác |
> |---|---|---|---|---|
> | 58 dòng có ngày | N2-001..053, 055, 057..060 | 60 | N2-001..060 | cũ bỏ N2-054, 056 (ngày không có thật) trước khi đếm |
> | 55 ca ngày hợp lệ | không có danh sách ID nào cho ra 55 | 57 | N2-001..053, 057..060 | 58 đã bỏ 054, 056; lấy 58 trừ tiếp ba ca 054, 055, 056 là trừ trùng hai ca *(suy luận từ phép trừ và cột "Chưa kiểm"; không có ghi chép gốc)* |
> | 35 ca có tên | N2-024..053, 055, 057..060 | 33 | N2-024..056 | cũ đếm thừa 057..060 (tên trống, số, chữ Hán, biểu tượng: không có tổng chữ để so) và bỏ sót 054, 056 vì ngày sai làm bỏ cả dòng |
>
> Vậy lần đầu chỉ thực sự so tổng chữ của **31** ca (N2-024..053, 055). N2-054 và 056 được so lần đầu ở tập lệnh mới, khớp. Không ID nào đổi đáp án; "0 sai lệch" đúng cho 57 ca ngày và 33 ca tên của lần chạy có tập lệnh.

Môi trường: Python zoneinfo, tzdata **2026e** (pack ghi 2026c; sự khác biệt phiên bản chưa được đánh giá).

| Kiểm | Phạm vi | Kết quả | Chưa kiểm |
|---|---|---|---|
| Đổi giờ địa phương → UTC, so `expected_utc` (cả hai nhánh `fold` ở giờ lặp) | 31 ca có giờ+zone+UTC xác định | **31/31 khớp** (A2-001..003, 005, 009, 010, 012, 013, 015..024, 028..040) | 9 ca không có UTC để so: A2-004, 006 (không hợp lệ), 007, 008, 011, 025, 026, 027 (chưa xác định), A2-014 (xem dưới) |
| A2-014 giờ không tồn tại; A2-004 ngày 29/2/2001 không hợp lệ | 2 ca | Giờ 02:30 ngày 2000-04-02 New York **không tồn tại** (khứ hồi lệch); 29/2/2001 **không hợp lệ**: khớp kỳ vọng | A2-006 (24:00) là quy tắc nhập, không có phép tính |
| Tính nhất quán cột UTC cho ca cùng khoảnh khắc | A2-001, 030, 031, 032 | cùng 2000-01-01T00:00Z | — |
| Kỳ vọng cung Mặt Trời A2-033..040 so mốc USNO ±2 giờ (so bảng mốc SRC-05 trong kho, **không** phải truy vấn JPL; JPL chỉ 4 mốc, mục 4) | 8 ca | Hướng đúng (trước mốc: cung trước; sau mốc: cung sau); giờ ghi trong cột `time` là UTC và chính xác ±2 giờ so 4 mốc SRC-05 | Không kiểm mốc USNO bằng nguồn khác trong lần này |
| Thần số học: Life Path từng phần (giữ 11/22/33), cộng toàn bộ, vết tính `life_path_trace`, birthday_raw, birthday_reduced | 55 ca có ngày hợp lệ (trong 58 dòng có ngày) | **0 sai lệch**; 6 ca seg≠direct đúng là N2-007, 019, 020, 021, 022, 023 | N2-054 (29/2/1900) và N2-056 (31/4/1990): ngày không hợp lệ, đúng kỳ vọng; N2-055 (ngày tương lai): quy tắc chặn, không có phép tính |
| Thần số học tên: chuẩn hóa NFD/Đ→D, tổng chữ, Expression, nguyên âm/phụ âm, Linh hồn/Nhân cách (A–I,J–R,S–Z) | 35 ca có tên | Tổng và chỉ số **0 sai lệch**; ca có Y (N2-043..053 và liên quan) để trống Linh hồn/Nhân cách đúng quy tắc README. Lệch mô tả ở RC-15 (cột còn dấu cách) | Quy ước Y/Đ/gạch nối/tên ghép/master vẫn là quy ước thử, chưa có hai người tính độc lập |
| Chia nhà: Whole Sign = (cung điểm − cung ASC) mod 12 + 1; Equal = floor(((điểm − ASC) mod 360)/30) + 1 | 16 ca H2 + 12 ca H (Data_01) = **28 ca** | **28/28 khớp**. Cảnh báo: 8 ca H2 có hiệu chính xác bội số của 30°; kết quả đúng trong dấu phẩy động nhưng nhạy | Quy ước đầu mút là "thử"; không phải xác minh chuyên môn (cùng quy tắc với người đặt) |
| Số học metrics-14 | 14 ca | Đọc: các tỉ số đã ghi (6/10, 5/10, 8/10, 6/8, 3/10, 2/5, 2/10, 4/5) đúng số học; không chạy phần mềm | M2-14 (định nghĩa chưa duyệt) |
| Đổi cung `floor(lon/30)` cho 10 thiên thể A2-001 | 10 giá trị | Chỉ thực hiện cho Sao Hỏa, Sao Thổ trong errata; kiểm lại: 267,583333 → cung 8, 327,583333 → cung 10; 10,4 → cung 0, 40,4 → cung 1 | Không có nguồn để xác nhận đáng tin cho giá trị trong ô: chỉ kiểm phép đổi |

**Kiểm nội bộ không chứng minh đáp án đúng**: chỉ chứng minh pack nhất quán với chính quy tắc đã ghi. Hai giá trị sai của A2-001 lọt qua mọi kiểm nội bộ vì nhất quán nội tại, đúng bài học của RC-09/RC-10.

## 4. Kiểm bổ sung với JPL Horizons (WebFetch, 2026-12-21; AI không phải chuyên gia)

Tham số: `COMMAND='10'`, `CENTER='500@399'`, `QUANTITIES='31'`, `ANG_FORMAT='DEG'`, `OBJ_DATA='NO'`, `TLIST=` JD đơn lẻ (UT). Header raw: nguồn DE441 (ghi trong tiêu đề phản hồi); định nghĩa ObsEcLon trong phản hồi: "IAU76/80 ecliptic-of-date ... apparent position, light-time, gravitational deflection, stellar aberration". Văn bản qua mô hình rút gọn: không bảo đảm nguyên văn.

| Ca neo | JD gửi | Raw nhận được | Cung (floor/30) | Kỳ vọng pack | Kết quả |
|---|---|---|---|---|---|
| A2-033 (2024-03-20 01:06 UT) | 2460389.545833 | `2024-Mar-20 01:05:59.971  359.9169161  0.0001118` | 11 = Song Ngư | Song Ngư | khớp; khác lần đọc trước (359.9169164) 3e-7° |
| A2-034 (05:06 UT) | 2460389.712500 | `2024-Mar-20 05:06:00.000  0.0824977  0.0001100` | 0 = Bạch Dương | Bạch Dương | khớp; trùng lần đọc trước |
| A2-037 (2024-09-22 10:44 UT) | 2460575.947222 | `2024-Sep-22 10:43:59.981  179.9186995  0.0001599` | 5 = Xử Nữ | Xử Nữ | khớp |
| A2-040 (2024-12-21 11:20 UT) | 2460665.972222 | `2024-Dec-21 11:19:59.981  270.0844374  0.0000386` | 9 = Ma Kết | Ma Kết | khớp |

4/4 khớp cung. **Một lần gửi sáu mốc trong một TLIST (A2-033..040 một nửa) trả về dữ liệu ngày 2022-01-01 không liên quan**: bị loại, ghi như bằng chứng RC-11 (không tin kết quả khi thời điểm trả về lệch yêu cầu). Không kiểm được A2-035, A2-036, A2-038, A2-039 trong lần này (không bị lỗi, chỉ chưa truy vấn).

> **Đính chính R-21 (R20-N2):** câu "sáu mốc ... (A2-033..040 một nửa)" tự mâu thuẫn (một nửa của 8 là 4) và truy vấn gộp đó không lưu raw, nên **không xác định được** đã gửi bao nhiêu mốc; lần đó bị loại toàn bộ, không tính vào kết quả. **Số mốc A2-033..040 đã kiểm qua JPL = 4** (A2-033, 034, 037, 040), mỗi mốc một truy vấn đơn lẻ như bảng trên. Bốn mốc A2-035, 036, 038, 039 **chưa kiểm qua JPL**; kiểm 8 ca ở mục 3 là so với bảng mốc USNO trong kho, không phải JPL. Không được ghi "8 mốc đã xác minh qua JPL".

> **Sửa lại R-21 (2026-12-22, kiểm N2 trên tệp thật):** câu "035, 036, 038, 039 **chưa kiểm qua JPL**" ở đính chính trên không đúng hẳn. `knowledge-draft/golden-oracle-ung-vien.md` mục 1b đã ghi số JPL cho **cả tám** mốc từ một lượt đọc trước đó. Phân biệt đúng là theo bằng chứng:
>
> | Mốc | Lượt đọc 1 (golden-oracle 1b) | Lượt đọc 2 (bảng trên) | Mức bằng chứng |
> |---|---|---|---|
> | A2-033, 034, 037, 040 | có số, không lưu dòng raw | có dòng raw, thời điểm trả về khớp | đọc hai lần, có raw một lần |
> | A2-035, 036, 038, 039 | có số, không lưu dòng raw | không truy vấn | đọc một lần, **không có raw** |
>
> Hai lượt cùng nguồn, cùng công cụ rút gọn nên không độc lập. Không ghi "8 mốc đã xác minh qua JPL". Bằng chứng này **chỉ về Mặt Trời**, tách khỏi bằng chứng 10 thiên thể của A2-001 (`A2-001-errata.md` mục 6).

Giới hạn: (a) ca A2-033..040 chỉ kiểm cung Mặt Trời và chỉ nhạy với lỗi cung, không kiểm Mặt Trăng/hành tinh nên **không phát hiện được kiểu lỗi của Sao Hỏa/Sao Thổ**; (b) cùng JPL, cùng đường đọc như lần trước: không là kiểm độc lập thứ hai; (c) chưa có nguồn thứ hai (USNO chỉ cho mốc, không cho kinh độ). Ca neo có `numeric_oracle` khác ngoài A2-001 và 8 ca Mặt Trời: không có (astrology-40 chỉ có 9 ô oracle). Vì vậy **chưa có ca neo hành tinh ngoài A2-001** để kiểm chéo thiên thể ngoài Mặt Trời: đây là khoảng trống dữ liệu (RC-03).

## 5. Điều chưa làm
Không mở Astrodienst; không có hai người tính; không kiểm ASC/MC/nhà; không xác nhận dung sai; không đánh giá tzdb 2026c vs 2026e; không kiểm business-112 và ai-50 ngoài chuỗi tham chiếu.

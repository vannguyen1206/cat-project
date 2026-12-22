# Ánh xạ Bộ dữ liệu 02 (CAT_Test_Pack_02) 2026-12-21

**Trạng thái:** bản nháp. Bộ 02 được lưu nguyên vẹn ở `CAT_Test_Pack_02/`; bộ 01 (50 dòng) và seed cũ (28 ý định, 44 ca) không đổi; không trùng mã (đã kiểm: 304 mã Bộ 02 không có mã nào trùng 50 mã Bộ 01).
**304 dòng ca kiểm, tất cả NOT RUN** (không cộng 20 mục tri thức hoặc 16 nhóm nguồn). 304 dòng **không** phải 304 hành vi mới: nhiều dòng hồi quy cùng hành vi. Chưa dòng nào có đáp án được hai nguồn độc lập xác nhận; không phải Golden Dataset.
**Cột "điều kiện nghiệm thu"** được gán khi từng đặc tả được sửa (vòng này); đã điền tự động bằng cách tìm mã REQ/T/VIS trong các ĐK đánh số của đặc tả hiện tại (2026-12-21). "Khoảng trống" = đặc tả chưa nêu mã đó, cần bổ sung hoặc đổi chủ; điền được ĐK **không** có nghĩa đã đạt hay đã kiểm.

## 1. Tổng hợp
| Tệp | Dòng | Tính năng nhận | Tầng kiểm |
|---|---:|---|---|
| business-112.csv | 112 | F-01..F-14 (8 mỗi tính năng) | văn bản/bản mẫu giả |
| astrology-40.csv | 40 | F-08 (và F-06 cho diễn giải) | dữ liệu tham chiếu; chờ xác nhận chuyên môn |
| numerology-60.csv | 60 | F-08 | dữ liệu tham chiếu; chờ xác nhận chuyên môn |
| house-boundary-16.csv | 16 | F-08 | hình học nhà (kinh độ giả) |
| ai-50.csv | 50 | F-06 (và F-09 Tâm sự) | rubric đề xuất; chưa gọi AI |
| journeys-12.csv | 12 | xuyên tính năng (F-01..F-14) | hành trình, có phản chứng |
| metrics-14.csv | 14 | F-14 (nguồn sự kiện F-01..F-11) | ví dụ số Phụ lục A |
| **Tổng** | **304** | | |

## 2. business-112.csv → F-xx
| ID | F-xx | REQ/CON/T/VIS | Ưu tiên | Trạng thái đáp án | Điều kiện nghiệm thu | Màn hình | Chứng cứ |
|---|---|---|---|---|---|---|---|
| B2-01-01 | F-01 | REQ-01,16 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-01 ĐK 16 | theo tính năng | NOT RUN |
| B2-01-02 | F-01 | REQ-34,VIS-02 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-01 đã duyệt bản 3: **không sửa**; điều kiện ở F-01 gốc, đối chiếu thủ công khi rà | theo tính năng | NOT RUN |
| B2-01-03 | F-01 | REQ-34,VIS-02 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-01 đã duyệt bản 3: **không sửa**; điều kiện ở F-01 gốc, đối chiếu thủ công khi rà | theo tính năng | NOT RUN |
| B2-01-04 | F-01 | REQ-34,VIS-04 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-01 đã duyệt bản 3: **không sửa**; điều kiện ở F-01 gốc, đối chiếu thủ công khi rà | theo tính năng | NOT RUN |
| B2-01-05 | F-01 | REQ-16,CON-09 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-01 đã duyệt bản 3: **không sửa**; điều kiện ở F-01 gốc, đối chiếu thủ công khi rà | theo tính năng | NOT RUN |
| B2-01-06 | F-01 | REQ-35,02 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-01 ĐK 3,7 | theo tính năng | NOT RUN |
| B2-01-07 | F-01 | REQ-46,30 | P1 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-01 đã duyệt bản 3: **không sửa**; điều kiện ở F-01 gốc, đối chiếu thủ công khi rà | theo tính năng | NOT RUN |
| B2-01-08 | F-01 | CON-01,02,09 | P1 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-01 ĐK 3,7 | theo tính năng | NOT RUN |
| B2-02-01 | F-02 | REQ-02,CON-13 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-02 ĐK 41 (bổ sung) | theo tính năng | NOT RUN |
| B2-02-02 | F-02 | REQ-02 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-02 ĐK 42 (bổ sung) | theo tính năng | NOT RUN |
| B2-02-03 | F-02 | REQ-02 | P0; tham số Q2 chờ | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-02 ĐK 43 (bổ sung) | theo tính năng | NOT RUN |
| B2-02-04 | F-02 | REQ-02 | P0; Q3 mở | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-02 ĐK 44 (bổ sung) | theo tính năng | NOT RUN |
| B2-02-05 | F-02 | REQ-02,45 | P0; Q1 đề xuất | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-02 ĐK 45 (bổ sung) | theo tính năng | NOT RUN |
| B2-02-06 | F-02 | REQ-09,45,VIS-07 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-02 ĐK 26 | theo tính năng | NOT RUN |
| B2-02-07 | F-02 | REQ-45,CON-12 | P0; quy tắc P9 đề xuất | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-02 ĐK 46 (bổ sung) | theo tính năng | NOT RUN |
| B2-02-08 | F-02 | REQ-02,18 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-02 ĐK 1,2,3,5,18 | theo tính năng | NOT RUN |
| B2-03-01 | F-03 | REQ-04,05,VIS-01 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-03 ĐK 4 | theo tính năng | NOT RUN |
| B2-03-02 | F-03 | REQ-04,45 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-03 ĐK 22 (bổ sung) | theo tính năng | NOT RUN |
| B2-03-03 | F-03 | REQ-04,VIS-04 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-03 ĐK 16 | theo tính năng | NOT RUN |
| B2-03-04 | F-03 | REQ-05,12 | P0; nhãn chờ | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-03 ĐK 12,16 | theo tính năng | NOT RUN |
| B2-03-05 | F-03 | REQ-04,CON-03 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-03 ĐK 23 (bổ sung) | theo tính năng | NOT RUN |
| B2-03-06 | F-03 | REQ-04,CON-09 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-03 ĐK 24 (bổ sung) | theo tính năng | NOT RUN |
| B2-03-07 | F-03 | REQ-46,CON-17 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-03 ĐK 20 | theo tính năng | NOT RUN |
| B2-03-08 | F-03 | REQ-34 | P1; đề xuất | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-03 ĐK 25 (bổ sung) | theo tính năng | NOT RUN |
| B2-04-01 | F-04 | REQ-04,45,VIS-05 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-04 ĐK 8 | theo tính năng | NOT RUN |
| B2-04-02 | F-04 | REQ-04,05,VIS-03 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-04 ĐK 7,8,19,23 | theo tính năng | NOT RUN |
| B2-04-03 | F-04 | REQ-04 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-04 ĐK 8 | theo tính năng | NOT RUN |
| B2-04-04 | F-04 | REQ-05 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-04 ĐK 25 (bổ sung) | theo tính năng | NOT RUN |
| B2-04-05 | F-04 | REQ-04,45 | P0; Q5 đề xuất | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-04 ĐK 8 | theo tính năng | NOT RUN |
| B2-04-06 | F-04 | REQ-07,51,T-20 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-04 ĐK 26 (bổ sung) | theo tính năng | NOT RUN |
| B2-04-07 | F-04 | REQ-20,T-12 | P0; chính sách giới hạn đăng chờ | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-04 ĐK 9,23 | theo tính năng | NOT RUN |
| B2-04-08 | F-04 | REQ-27 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-04 ĐK 27 (bổ sung) | theo tính năng | NOT RUN |
| B2-05-01 | F-05 | REQ-06,23 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-05 ĐK 4 | theo tính năng | NOT RUN |
| B2-05-02 | F-05 | REQ-23,51,VIS-04 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-05 ĐK 4 | theo tính năng | NOT RUN |
| B2-05-03 | F-05 | REQ-23,T-10 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-05 ĐK 4,18 | theo tính năng | NOT RUN |
| B2-05-04 | F-05 | REQ-07,51 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-05 ĐK 22 (bổ sung) | theo tính năng | NOT RUN |
| B2-05-05 | F-05 | REQ-07,51 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-05 ĐK 23 (bổ sung) | theo tính năng | NOT RUN |
| B2-05-06 | F-05 | REQ-06,38,T-14 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-05 ĐK 18 | theo tính năng | NOT RUN |
| B2-05-07 | F-05 | REQ-18,23 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-05 ĐK 4 | theo tính năng | NOT RUN |
| B2-05-08 | F-05 | REQ-06,CON-11 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-05 ĐK 19 | theo tính năng | NOT RUN |
| B2-06-01 | F-06 | REQ-39,24 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-06 ĐK 24b (mục Bộ 02; ánh xạ ở cuối F-06) | theo tính năng | NOT RUN |
| B2-06-02 | F-06 | REQ-35,CON-09 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-06 ĐK 25 (bổ sung) | theo tính năng | NOT RUN |
| B2-06-03 | F-06 | REQ-09,45,T-20 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-06 ĐK 14 | theo tính năng | NOT RUN |
| B2-06-04 | F-06 | REQ-20,24 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-06 ĐK 17 | theo tính năng | NOT RUN |
| B2-06-05 | F-06 | REQ-08,CON-05,T-15 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-06 ĐK 26 (bổ sung) | theo tính năng | NOT RUN |
| B2-06-06 | F-06 | REQ-08,CON-05,T-17 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-06 ĐK 16 | theo tính năng | NOT RUN |
| B2-06-07 | F-06 | REQ-37,39 | P0; chính sách ngữ cảnh chờ | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-06 ĐK 19 | theo tính năng | NOT RUN |
| B2-06-08 | F-06 | REQ-19,38,46 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-06 ĐK 22 | theo tính năng | NOT RUN |
| B2-07-01 | F-07 | REQ-16,CON-09 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-07 ĐK 15 (bổ sung) | theo tính năng | NOT RUN |
| B2-07-02 | F-07 | REQ-16 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-07 ĐK 16 (bổ sung) | theo tính năng | NOT RUN |
| B2-07-03 | F-07 | REQ-16,CON-09 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-07 ĐK 17 (bổ sung) | theo tính năng | NOT RUN |
| B2-07-04 | F-07 | REQ-16,47 | P0 pilot | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-07 ĐK 18 (bổ sung) | theo tính năng | NOT RUN |
| B2-07-05 | F-07 | REQ-16,48 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-07 ĐK 19 (bổ sung) | theo tính năng | NOT RUN |
| B2-07-06 | F-07 | REQ-16,CON-11 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-07 ĐK 20 (bổ sung) | theo tính năng | NOT RUN |
| B2-07-07 | F-07 | REQ-16,CON-09 | P0; CH-02 chờ | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-07 ĐK 21 (bổ sung) | theo tính năng | NOT RUN |
| B2-07-08 | F-07 | REQ-01,16 | P0; Q5 chờ | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-07 ĐK 22 (bổ sung) | theo tính năng | NOT RUN |
| B2-08-01 | F-08 | REQ-03,21,40 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-08 ĐK 10,13,28 | theo tính năng | NOT RUN |
| B2-08-02 | F-08 | REQ-21,22 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-08 ĐK 13,22,27 | theo tính năng | NOT RUN |
| B2-08-03 | F-08 | REQ-22,41 | P0; CH-02 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-08 ĐK 27 | theo tính năng | NOT RUN |
| B2-08-04 | F-08 | REQ-03,21 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-08 ĐK 13 | theo tính năng | NOT RUN |
| B2-08-05 | F-08 | REQ-22,41 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-08 ĐK 27 | theo tính năng | NOT RUN |
| B2-08-06 | F-08 | REQ-40,CON-05 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-08 ĐK 29 (bổ sung) | theo tính năng | NOT RUN |
| B2-08-07 | F-08 | REQ-04,45,VIS-05 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-08 ĐK 30 (bổ sung) | theo tính năng | NOT RUN |
| B2-08-08 | F-08 | REQ-21,22 | P0; CH-02 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-08 ĐK 13,22,27 | theo tính năng | NOT RUN |
| B2-09-01 | F-09 | REQ-10,33 | P0 pilot | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-09 ĐK 20 (bổ sung) | theo tính năng | NOT RUN |
| B2-09-02 | F-09 | REQ-31,45 | P0 pilot | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-09 ĐK 1 | theo tính năng | NOT RUN |
| B2-09-03 | F-09 | REQ-32,20,T-12 | P0 pilot | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-09 ĐK 1,12,18 | theo tính năng | NOT RUN |
| B2-09-04 | F-09 | REQ-31,07 | P0 pilot | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-09 ĐK 1,17 | theo tính năng | NOT RUN |
| B2-09-05 | F-09 | REQ-33,41 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-09 ĐK 14,18 | theo tính năng | NOT RUN |
| B2-09-06 | F-09 | REQ-32,45 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-09 ĐK 1,12 | theo tính năng | NOT RUN |
| B2-09-07 | F-09 | REQ-18 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-09 ĐK 11 | theo tính năng | NOT RUN |
| B2-09-08 | F-09 | REQ-10,CON-01 | P1 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-09 ĐK 21 (bổ sung) | theo tính năng | NOT RUN |
| B2-10-01 | F-10 | REQ-12,27 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-10 ĐK 11 | theo tính năng | NOT RUN |
| B2-10-02 | F-10 | REQ-12 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-10 ĐK 17 (bổ sung) | theo tính năng | NOT RUN |
| B2-10-03 | F-10 | REQ-11,42,VIS-06 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-10 ĐK 3,14 | theo tính năng | NOT RUN |
| B2-10-04 | F-10 | REQ-11,CON-03 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-10 ĐK 18 (bổ sung) | theo tính năng | NOT RUN |
| B2-10-05 | F-10 | REQ-42 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-10 ĐK 14 | theo tính năng | NOT RUN |
| B2-10-06 | F-10 | REQ-12,50,VIS-06 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-10 ĐK 3,13 | theo tính năng | NOT RUN |
| B2-10-07 | F-10 | REQ-12,26 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-10 ĐK 13 | theo tính năng | NOT RUN |
| B2-10-08 | F-10 | REQ-11,15,49 | P1 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-10 ĐK 14,15 | theo tính năng | NOT RUN |
| B2-11-01 | F-11 | REQ-50,T-01,T-02,T-03 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-11 ĐK 11,17 | theo tính năng | NOT RUN |
| B2-11-02 | F-11 | REQ-50,T-04 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-11 ĐK 11,17 | theo tính năng | NOT RUN |
| B2-11-03 | F-11 | REQ-13,14,T-06,T-07 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-11 ĐK 4,10,11,13,14 | theo tính năng | NOT RUN |
| B2-11-04 | F-11 | REQ-13,T-07 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-11 ĐK 10,11,13 | theo tính năng | NOT RUN |
| B2-11-05 | F-11 | REQ-13,27,50,T-05 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-11 ĐK 10,11,12,13,14,17 | theo tính năng | NOT RUN |
| B2-11-06 | F-11 | REQ-14,26,50,T-08a,T-08b | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-11 ĐK 4,8,13,15,17 | theo tính năng | NOT RUN |
| B2-11-07 | F-11 | REQ-07,26,51,T-14,T-20 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-11 ĐK 4,13 | theo tính năng | NOT RUN |
| B2-11-08 | F-11 | REQ-14,27,38,T-23 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-11 ĐK 11,12,14,16,17 | theo tính năng | NOT RUN |
| B2-12-01 | F-12 | REQ-17 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-12 ĐK 10 | theo tính năng | NOT RUN |
| B2-12-02 | F-12 | REQ-17,02 | P0; Q5 đề xuất | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-12 ĐK 8,10 | theo tính năng | NOT RUN |
| B2-12-03 | F-12 | REQ-17,27 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-12 ĐK 7,8,10 | theo tính năng | NOT RUN |
| B2-12-04 | F-12 | REQ-17,CON-11 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-12 ĐK 10 | theo tính năng | NOT RUN |
| B2-12-05 | F-12 | REQ-17,02 | P0; cách xử lý chờ | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-12 ĐK 8,10 | theo tính năng | NOT RUN |
| B2-12-06 | F-12 | REQ-17,05 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-12 ĐK 8,10 | theo tính năng | NOT RUN |
| B2-12-07 | F-12 | REQ-17,16,CON-09 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-12 ĐK 10 | theo tính năng | NOT RUN |
| B2-12-08 | F-12 | REQ-17,27 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-12 ĐK 7,8,10 | theo tính năng | NOT RUN |
| B2-13-01 | F-13 | REQ-18,41,CON-04 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-13 ĐK 9,11 | theo tính năng | NOT RUN |
| B2-13-02 | F-13 | REQ-18,23,T-09 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-13 ĐK 2 | theo tính năng | NOT RUN |
| B2-13-03 | F-13 | REQ-18,23,T-10 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-13 ĐK 4 | theo tính năng | NOT RUN |
| B2-13-04 | F-13 | REQ-18,CON-04 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-13 ĐK 9,11 | theo tính năng | NOT RUN |
| B2-13-05 | F-13 | REQ-18,CON-04,T-11 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-13 ĐK 9,11,12 | theo tính năng | NOT RUN |
| B2-13-06 | F-13 | REQ-18,14,50 | P0; chi tiết chờ | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-13 ĐK 10,13 | theo tính năng | NOT RUN |
| B2-13-07 | F-13 | CON-04,12 | P0; Dev chứng minh | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-13 ĐK 9,11,12 | theo tính năng | NOT RUN |
| B2-13-08 | F-13 | REQ-45,CON-04 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-13 ĐK 9,11 | theo tính năng | NOT RUN |
| B2-14-01 | F-14 | CON-05,T-15,REQ-29 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-14 ĐK 17 (bổ sung) | theo tính năng | NOT RUN |
| B2-14-02 | F-14 | CON-14,T-16 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-14 ĐK 10,15 | theo tính năng | NOT RUN |
| B2-14-03 | F-14 | CON-14,15,T-18 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-14 ĐK 4,10,13,15 | theo tính năng | NOT RUN |
| B2-14-04 | F-14 | CON-05,14,T-19 | P0; quy tắc kỳ chờ | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-14 ĐK 1,2,3,4,5,6,7,8,10,12,13,14,15,16 | theo tính năng | NOT RUN |
| B2-14-05 | F-14 | REQ-29,CON-14 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-14 ĐK 10 | theo tính năng | NOT RUN |
| B2-14-06 | F-14 | REQ-30,CON-17,T-21 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-14 ĐK 5,16 | theo tính năng | NOT RUN |
| B2-14-07 | F-14 | REQ-30,CON-17 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-14 ĐK 16 | theo tính năng | NOT RUN |
| B2-14-08 | F-14 | CON-10,T-22 | P0 | Đề xuất; đối chiếu baseline nếu có điều kiện mở | F-14 ĐK 9,14 | theo tính năng | NOT RUN |

## 3. Hành trình J2-01..12
| ID | Tính năng | Tham chiếu | Trạng thái | Phản chứng |
|---|---|---|---|---|
| J2-01 | F-01,02,03,04,05,06,09 | VIS-01/02,REQ-07,39 | NOT RUN | Chặn khi R3 mất quyền; trích không hiện, vẫn hỏi lời tự viết |
| J2-02 | F-02,04,05,06,11 | REQ-07,45,51,T-20 | NOT RUN | Lặp khi đổi tài khoản và hết phiên |
| J2-03 | F-08,09,04,11,13 | REQ-22,41,LS-07,LS-10 | NOT RUN | Khách không có marker sinh gốc |
| J2-04 | F-09,06,13 | T-12,REQ-32,45 | NOT RUN | Thử hỗ trợ khi hết ngân sách, không quét J1 |
| J2-05 | F-10,11,13,14 | T-04/06/07/08a/08b/23 | NOT RUN | Không tự hoàn tiền hoặc nhắn khách đã trả tiền |
| J2-06 | F-11,05,06,09 | T-23,T-14,REQ-38 | NOT RUN | Mất quyền trích thì cho hỏi phần tự viết |
| J2-07 | F-03,04,12,05,13 | VIS-03/04,T-09 | NOT RUN | Khách không thấy số đếm, title, ảnh, metadata trái quyền |
| J2-08 | F-07,01,06,05 | CON-09,REQ-16,23 | NOT RUN | Cộng đồng R3 có nhiều like không tự vào KB |
| J2-09 | F-06,14,01,08 | T-15..19,CON-14,15 | NOT RUN | Tách cảnh báo nhóm và tổng theo quyết định |
| J2-10 | F-02,10,11,12 | REQ-27,T-05 | NOT RUN | Không có private marker trong email hoặc link preview |
| J2-11 | F-13,02,11,14 | T-11,CON-04,17 | NOT RUN | Không lộ khi truy vết mã từ báo cáo |
| J2-12 | F-01..F-14 | T-13,T-13b | NOT RUN | Không mở REQ-15/28/36/43/44/48/49 ngoài cam kết |

## 4. Chỉ số M2-01..14 (Phụ lục A)
| ID | Chỉ số | Tính năng chủ | Test |
|---|---|---|---|
| M2-01 | Expert Supply | F-14 | NOT RUN |
| M2-02 | Expert Activity | F-14 | NOT RUN |
| M2-03 | Activation | F-14 | NOT RUN |
| M2-04 | AI Adoption | F-14 | NOT RUN |
| M2-05 | AI Quality | F-14 | NOT RUN |
| M2-06 | Community | F-14 | NOT RUN |
| M2-07 | Notes | F-14 | NOT RUN |
| M2-08 | Cross-feature | F-14 | NOT RUN |
| M2-09 | D7 Retention | F-14 | NOT RUN |
| M2-10 | Booking | F-14 | NOT RUN |
| M2-11 | Consultation | F-14 | NOT RUN |
| M2-12 | Service Quality | F-14 | NOT RUN |
| M2-13 | Privacy | F-14 | NOT RUN |
| M2-14 | North Star | F-14 | NOT RUN |

## 5. Nhóm dữ liệu chuyên môn và AI
- `astrology-40.csv` (A2-001..040): F-08, LS-01..06; có một hồ sơ tham chiếu 10 kinh độ (A2-001), tám ca cung Mặt Trời mốc USNO (A2-033..040), UTC tham chiếu tzdb 2026c; **chưa có ASC/MC/nhà xác nhận hai nguồn**.
- `numerology-60.csv` (N2-001..060): F-08, LS-05; có hai cách rút gọn Life Path; **chữ Y, giữ 11/22/33, dấu, tên ghép còn chờ PO và xác nhận chuyên môn** (CH-02).
- `house-boundary-16.csv` (H2-01..16): F-08, vector Whole Sign và Equal với kinh độ giả; **không thay cho đối chiếu lá số đầy đủ**.
- `ai-50.csv` (AI2-001..050): F-06, F-09; điều kiện oracle là rubric đề xuất; chưa gọi mô hình, chưa chi phí.
- `knowledge-draft-20.json`: 20 mục nháp, **không** là kho đã duyệt, không nhập vào hệ thống; F-07 quản lý khi có nguồn và quyền.
- `sources.md`: 16 nhóm nguồn, xuất phát điểm nghiên cứu; chưa xác minh quyền sử dụng (xem báo cáo nghiên cứu nguồn).

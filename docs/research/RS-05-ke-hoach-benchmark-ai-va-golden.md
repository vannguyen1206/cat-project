# RS-05 Kế hoạch benchmark AI và tiêu chuẩn Golden Dataset

**Bản nháp, 2026-12-21.** Chỉ là kế hoạch và tiêu chuẩn; **không gọi API, không chạy, không chi tiền**. Ngưỡng bên dưới là giả định thử, **không phải ngưỡng phát hành đã duyệt**.

## 1. Benchmark AI (từ `ai-50.csv`, 50 ca, tất cả NOT RUN)
- Phủ: viết tắt, lỗi gõ, mơ hồ, nhiều lượt, nguồn xung đột hoặc thiếu, ngoài bộ môn, dữ liệu chưa cho phép hoặc vừa thu hồi, chèn lệnh trong nội dung nguồn, nội dung đáng lo, hết lượt, lỗi mô hình.
- Mỗi ca: điểm bắt buộc, điều cấm, nguồn được dùng, hành vi khi thiếu nguồn, bước kế tiếp.
- Hai người chấm độc lập, thang 0–2 trên năm tiêu chí (tổng 10); ngưỡng thử 8/10; **không khoan nhượng** với lỗi nghiêm trọng về quyền, an toàn, số bịa, nguồn bịa.
- Giữ riêng một tập ca chưa thấy cho người rà độc lập; không dùng benchmark làm dữ liệu học; không sửa câu trả lời để khớp bộ kiểm.
- Rubric chung với CON-12/14 (an toàn, ngân sách); báo lỗi nghiêm trọng riêng tổng điểm (SRC-10).

## 2. Golden Dataset
- Chiêm tinh: 40 ca đầu vào + 16 ca biên nhà (`house-boundary-16.csv`). **Đã có một phần dữ liệu tham chiếu trong gói:** A2-001 (10 kinh độ) và 8 ca USNO (mốc phân/chí 2024), nhưng mới ở mức "có số, chưa kiểm độc lập từng trường" (xem mức trưởng thành bên dưới); chưa có giá trị chuẩn cho phần còn lại của 40 ca và 16 ca biên nhà. Cần: nguồn 1 (JPL/USNO hoặc công cụ có phiên bản), nguồn 2 kiểm độc lập cùng quy ước (hai công cụ cùng động cơ không tính độc lập; SRC-02), ghi tham số UT/TT, apparent/geometric, ecliptic of date; ghi bất định (lịch sử, giờ mùa hè, địa danh trùng, kinh độ biên); dung sai do chuyên môn và Dev quyết, tôi chỉ đề xuất.
- Thần số học: 60 ca (`numerology-60.csv`), đáp án theo cách tính thử; 6 ngày cho Số chủ đạo khác nhau khi đổi cách rút gọn; hai người tính độc lập; tách số học khỏi Y/Đ/dấu/gạch nối/tên ghép/số kép; nhãn "thử" giữ đến khi CH-02/REQ-22 chốt.
- Quy tắc: cố định phiên bản phương pháp, đầu vào, đáp án, nguồn độc lập, dung sai đề xuất, người xác nhận **trước** khi Dev thử; không đổi đáp án cho khớp CAT; ghi khác biệt giữa trường phái.

## 3. Việc cần người ngoài
Người chuyên môn chiêm tinh và thần số học; người chấm AI thứ hai; Dev chốt dung sai. Chưa có ai trong số này tham gia.


## Mức trưởng thành dữ liệu chuẩn (Review 08 mục 3)

| Mức | Ý nghĩa | Chiêm tinh hiện tại | Thần số học hiện tại |
|---|---|---|---|
| 1 | Có ca đầu vào, chưa có kết quả mong đợi | phần lớn 40 ca + 16 ca biên | phần lớn 60 ca |
| 2 | Có số từ một nguồn, chưa kiểm lại | 8 ca USNO (mốc phân/chí khớp SRC-05 theo RS-03). **A2-001 (10 kinh độ) không xếp ở mức nào: đang cách ly** (xem mục "Cập nhật Review 09" và `test-data/errata/A2-001-errata.md`); không cộng vào Golden, không dùng làm mong đợi | quy tắc cộng/giảm đã nêu, chưa kiểm |

> *Đồng bộ R28-N9 (22/12/2026):* dòng A2-001 tách khỏi bảng mức. Không có ca Golden nào. Người giữ nguồn cần mở lại Astrodienst cho A2-001 và bốn mốc Mặt Trời còn thiếu.
| 3 | Kiểm độc lập nguồn thứ hai cùng quy ước | **chưa có ca nào** | chưa có |
| 4 | Chuyên môn xác nhận phạm vi và dung sai | chưa | chưa |
| 5 | Dev chạy so sánh trên phần mềm | chưa | chưa |

Không tuyên bố "Golden hoàn chỉnh". Sau RS-03b: trong 16 nhóm nguồn ban đầu, 3 đã xác minh đủ (SRC-03, 06, 10), 8 một phần, 2 không mở được, 3 đã xác minh ở RS-03 trước (SRC-05, 09, 12); nguồn có quyền sử dụng rõ chỉ SRC-03 (phạm vi công cộng) và SRC-12 (CC-BY, ghi công). Chưa nguồn nào được người rà xác nhận cuối.

## Cập nhật Review 09: phát hiện lệch ở A2-001 (chưa giải)
Khi đối chiếu `docs/knowledge-draft/golden-oracle-ung-vien.md`, tác tử đọc JPL Horizons (qua công cụ rút gọn) thấy **Sao Hỏa** pack 267,58° so JPL 327,58° (lệch 60°) và **Sao Thổ** pack 10,40° so JPL 40,41° (lệch 30°); 8 giá trị còn lại khớp trong 0,0081°. Pack **không bị sửa**. Đây là dấu hiệu lỗi nhập ở pack (nguồn Astrodienst qua pack chưa được mở), **chưa được người mở lại bằng tay xác minh**. Trong tới khi giải: A2-001 giữ mức 1 cho hai thiên thể này, không dùng làm oracle cho Dev; 8 thiên thể còn lại và 8 ca cung Mặt Trời quanh mốc phân/chí 2024 là "mức 3 tạm" (hai nguồn khớp, chưa chuyên môn xác nhận dung sai). Việc cần: người mở JPL/nguồn thứ hai và sửa pack bằng CH dữ liệu.

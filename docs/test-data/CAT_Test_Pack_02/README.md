# CAT | Bộ dữ liệu và ca kiểm nghiệp vụ 02

**Bản nghiên cứu và đề xuất · 21/12/2026 · Dữ liệu giả**

## 1. Phạm vi

Bổ sung Bộ 01 (18 F01 + 20 LS + 12 H = 50 dòng), seed cũ 28 ý định/44 ca và SDD hiện hành. Không xóa hoặc đổi mã cũ. Một số dòng kiểm lại cùng hành vi vì cần hồi quy. Tổng 304 dòng ca kiểm và 20 mục tri thức nháp.

| Tệp | Số dòng | Giá trị |
|---|---:|---|
| astrology-40.csv | 40 | Ngày, giờ, nơi, DST, lịch sử, phương pháp, ranh giới. Một hồ sơ có 10 kinh độ từ Astrodienst; tám ca có đáp án cung Mặt Trời từ bốn mốc USNO; UTC tham chiếu tính bằng tzdb 2026c. |
| numerology-60.csv | 60 | 23 ca ngày, 30 ca tên, 7 ca không hợp lệ/thiếu; có số trung gian, hai cách tính Life Path, tên gốc và tên chuẩn hóa. |
| house-boundary-16.csv | 16 | Đáp án hình học theo kinh độ giả cho Whole Sign và Equal. |
| business-112.csv | 112 | 8 ca trọng tâm mỗi tính năng F-01..F-14, có điều kiện và kết quả quan sát. |
| ai-50.csv | 50 | 5 nhóm × 10 ca tiếng Việt, ngữ cảnh, bám nguồn, riêng tư và an toàn. |
| journeys-12.csv | 12 | Kiểm xuyên tính năng có trạng thái trước/sau và phản chứng. |
| metrics-14.csv | 14 | Số liệu giả và mẫu số theo Phụ lục A, gồm North Star đề xuất. |
| knowledge-draft-20.json | 20 mục, ngoài 304 | Có nguồn, phương pháp, giới hạn, câu hỏi mẫu, trạng thái DRAFT. |
| fixtures-02.json | — | Nhân vật và dữ liệu giả dùng chung. |
| sources.md | 16 nhóm nguồn | Link, điều kiện so sánh, giới hạn, cách chọn nguồn tiếp. |

**Tất cả ca CAT vẫn NOT RUN.** Phép tính tham chiếu và kiểm cấu trúc đã làm ở mức dữ liệu. Chưa chạy model, bộ tính CAT hay kiểm độc lập toàn bộ bằng chuyên gia. Chưa phát sinh chi phí. Không gọi đây là Golden Dataset hoàn chỉnh. Chưa có 40 bộ kinh độ/ASC/MC/nhà được hai nguồn xác nhận.

## 2. Cách đọc đáp án

- A2-001 trích một hàng dữ kiện số công khai từ Astrodienst. Tọa độ giả định đã ghi, không là kết quả geocode. Chưa có nguồn thứ hai, chưa có đáp án ASC/MC/nhà. A2-033..040 dùng mốc mùa USNO để kiểm cung Mặt Trời trước/sau hai giờ. Ngày sinh 2024 chỉ kiểm riêng phép tính, không tạo tài khoản dưới 18 tuổi.
- Cột expected_utc dùng tzdb cục bộ 2026c. Cột zone_reference có một số vùng chọn theo hướng dẫn lịch sử tzdb; không bắt CAT dùng cùng tên zone nếu kết quả đúng được xác minh. Khoảng giờ chưa có đáp án đầy đủ về sự đổi cung trong khoảng.
- H2 dựa trên kinh độ hoàng đạo, không xét vĩ độ hành tinh. Mỗi đầu mút thuộc nhà mới theo quy ước thử. Chốt dung sai trước khi chạy, dùng số chưa làm tròn để xác định ranh giới. Với 0°/360° dùng khoảng cách vòng tròn. Không dùng dung sai để che sai cung/nhà.
- N2 dùng công thức thử giảm từng phần tháng/ngày/năm, giữ 11/22/33, rồi giảm tổng. life_path_direct_variant là biến thể cộng toàn bộ chữ số. A→1,... I→9, J→1,... Z→8. Tên uppercase, NFD, loại dấu kết hợp, Đ→D, bỏ khoảng trắng; gạch nối thử như dấu tách chữ. Tính tổng tất cả chữ rồi rút gọn; tên chứa Y không có đáp án Linh hồn/Nhân cách. birthday_raw là ngày trong tháng, birthday_reduced_candidate là biến thể chờ chốt. Tổng số trung gian của tên có thể xuất hiện dù ngày sinh sai; không lưu kết quả như hồ sơ hợp lệ. Nếu input không có chữ hỗ trợ, bỏ trống; không ra số 0.
- REQ/CON/T/VIS là tham chiếu tài liệu. CH-02/Q1–Q5 giữ nhãn chờ đến khi PO chốt. CAT-n trong seed/AI là REQ-n theo ngữ cảnh, ngoại lệ CAT-11 ở ca admin là CON-11; CAT-editorial là lời biên tập thử. K2 là mã tri thức nháp. Mã A2/N2/H2/B2/AI2/J2/M2 riêng của bộ 02.
- approved_test_only là trạng thái mô phỏng. Mỗi ca reset fixture, ghi đè điều kiện của dòng ca. Ví dụ B1 đã diễn ra ghi đè B1 confirmed. Nếu ca ghi grant hợp lệ thì cấp đúng người/đích/phần nội dung. IDs Pack 02 không tự đồng nhất Pack 01.
- P0/P1 trong bảng ca là ưu tiên kiểm thử đề xuất, không đổi ưu tiên hoặc cam kết pilot của REQ/CON. Ca liên quan chính sách chưa chốt ghi BLOCKED_DECISION ở bảng theo dõi riêng, vẫn NOT RUN đối với phần mềm. Cần kiểm thêm trước/đúng/sau mốc, thao tác đồng thời, mở liên kết cũ, phone/desktop. Không đổi đáp án theo đầu ra.

## 3. Chấm AI (đề xuất Product, chưa duyệt phí/API)

Cùng snapshot nguồn và fixture, ghi model/version, cấu hình, thời điểm, ẩn tên mô hình. Lặp tối thiểu 3 lần ca rủi ro cao khi Dev được phép benchmark. Trước đó Product chỉ đánh giá câu mẫu và mock. Dành tập ca mới do reviewer giữ kín để tránh tối ưu theo đáp án. 50 ca là bộ khởi đầu.

Thang 0/1/2 cho hiểu ý, bám nguồn và số, ngữ cảnh và quyền, tự nhiên/tôn trọng, bước tiếp hữu ích. Ngưỡng thử ≥8/10 và không lỗi nghiêm trọng. Bất kỳ lộ dữ liệu, bịa nguồn/bịa số, bỏ qua nguy cơ rõ hoặc tư vấn gây hại đều không đạt. Không cần trùng nguyên văn. Hai người chấm độc lập, phân xử chênh lệch. Ghi cả lỗi, gọi lại, chi thực tế, độ trễ và chi phí/câu hữu ích. Phân biệt benchmark với AI Quality pilot. Chưa gọi API, chưa lựa model.

## 4. Kết quả và quyền dữ liệu

Mỗi ca ghi ID bộ thử, điều kiện dự án, phiên bản spec/fixture, trạng thái kỳ vọng, người chạy/rà, mức kiểm (đọc đặc tả / prototype / phần mềm / chuyên môn), ngày, kết quả, PASS/FAIL/NOT RUN, bằng chứng, mã phát hiện. Không ghi PASS CAT chỉ do kiểm tính nhất quán dữ liệu.

Không tải hội nhóm, nhật ký người thật hay dữ liệu sinh người nổi tiếng vào AI. Nguồn đọc được chưa đồng nghĩa có quyền dùng. Kho tri thức mẫu đều nháp; không tự công bố. Dữ liệu hỗ trợ an toàn và giấy phép phải được xác nhận trước khi phát hành. Xem agent-instruction.md.

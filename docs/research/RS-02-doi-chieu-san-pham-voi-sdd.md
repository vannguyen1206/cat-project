# RS-02 Đối chiếu sản phẩm ban đầu với tài liệu SDD

Ngày: 2026-12-20. Trạng thái: Bản nháp, chờ PO. Người viết: chuyên gia sản phẩm/phân tích nghiệp vụ (AI). Chưa có người thật kiểm lại.
Phụ lục kèm theo: `RS-02-phu-luc-tai-san-tri-thuc.md` (28 ý định, 44 ca kiểm tra).

## 0. Kết luận ngắn

1. Giá trị cốt lõi ("tiếp tục một câu chuyện", Tổng quan §1/§4) được SDD giữ ở mức TÀI LIỆU và BẢN MẪU giao diện; chưa có gì ở mức tích hợp hay người dùng thật. Mã REQ không phải bằng chứng nhu cầu đã được kiểm chứng.
2. Chuỗi "hỏi, lưu, chia sẻ đúng phần, hỏi sâu hơn, quay lại sau một tuần" gãy ở ba chỗ: (a) câu trả lời AI chưa có nút "Lưu thành ghi chú" (ux.md S-14); (b) bài Khám phá không phải nguồn ghi chú (REQ-06); (c) không có lối "Tiếp tục" và không có sự kiện đo việc mở lại (delivery.md §6.1).
3. Tài sản đã xây có thể kế thừa gần như chưa được SDD nhắc tới: seed 28 ý định/44 ca (không tài liệu SDD nào tham chiếu), Playbook, bản mẫu cũ (bộ chọn chủ đề Tổng quan, phiên đa lĩnh vực A12). Nên kế thừa dưới dạng ứng viên chờ duyệt, không đưa thẳng vào kho tri thức chạy thật.
4. Không có khoảng trống nào chặn F-01. Phạm vi và độ ưu tiên F-01, bộ môn pilot (Chiêm tinh, Thần số học) không cần đổi.
5. Còn lệch: F-01.md (13:48) chưa gộp các điều chỉnh PO §4 mà bản mẫu (14:14) đã có; chưa đối chiếu toàn văn prompt vai trò ban đầu.

## a. Phiên bản đã đọc

| Tài liệu | Phiên bản / trạng thái | Độ sâu đọc |
|---|---|---|
| `reference-in/CAT_Product_Review_F01.md` | Chỉ dẫn điều hành, A1-A4 (Phần B và mục 1-5 chỉ lấy ngữ cảnh) | đọc đủ |
| `CAT_Tong_quan_du_an.md` | không ghi phiên bản | đọc đủ |
| `Cat_Product_Discovery.md` | v0.6 | đọc đủ |
| `CAT_Knowledge_Playbook.md`, `CAT_Knowledge_Seed.json` | seed version 3, ngôn ngữ vi | đọc đủ, JSON đếm bằng chương trình |
| `CAT_Market_Review_2026-12-19.md`, `CAT_AI_Cost_Review.md` | ngày 2026-12-19 / không ghi | đọc đủ |
| `CAT_PO_Design_01.md` | quyết định CH-01, D-01..D-06, Q1-Q3 | đọc đủ |
| `Cat_Prototype.html` (bản mẫu cũ "Khoảng trời") | 47.319 byte | đọc đủ logic `route()`, `chatResponse()`, `expand()`; chạy lại `route()` trên 44 ca |
| `docs/requirements.md` | 3.2; đầu tài liệu ghi PO CHƯA đọc toàn văn 3.2 (PO chỉ xác nhận thay đổi phân quyền CH-01) | đọc đủ |
| `docs/changes/baseline/requirements-v3.1.md` | 3.1, md5 trùng `uploads/Cat/docs/requirements.md` | đối chiếu băm |
| `docs/changes/CH-01-*.md` (2 tệp) | CH-01; 17 dòng REQ/CON đổi; Phụ lục B 32 ca (25 T + 7 VIS) | đọc đủ |
| `docs/decisions/D-01..D-06` | Đã quyết định 2026-12-20 kèm giới hạn của PO | đọc đủ |
| `docs/design.md` + `docs/design/{ux,data,ai-and-calc,delivery,traceability}.md` | Bản nháp, Duyệt: chưa; design.md chỉ có quyết định giới hạn cho khung cục bộ | đọc đủ, riêng data.md §6-11 và delivery.md §1-2 chỉ lướt |
| `docs/security.md` | Bản nháp, AI viết, chưa người kiểm | chỉ lướt đầu và danh sách mối đe dọa |
| `docs/reviews/R-01-design.md` | CẦN SỬA ban đầu (2 Blocker, 14 Major); kiểm lại: còn 12 đóng một phần, 1 lỗi mới; người rà là AI cùng mô hình | đọc bảng tóm tắt, kiểm lại, kết luận; chỉ lướt thân giữa |
| `docs/features/F-01-kham-pha-co-nguon.md` | Bản nháp, sửa lần cuối 13:48 (đã kiểm lại, chưa đổi) | đọc đủ |
| `docs/evidence/design-check-2026-12-20.txt` | tất cả ĐẠT (51/51 REQ, 17 CON, 45 màn hình, 13 module) | đọc đủ |
| `docs/research/RS-01-evidence.md` | mẫu RS | đọc đủ |
| `prototype/index.html` và `prototype/screens/*.txt` | sửa 14:14; kết quả UI-44 (44 PASS), F-01 54 PASS, hồi quy 28 FAIL/6 PASS trước sửa rồi 34 PASS | đọc logic chính; tập lệnh kiểm thử chỉ grep |
| `skeleton/AGENTS.md` | dòng "Proven" 2026-12-20, Linux; Windows chưa chứng minh; `npm run setup` chưa chạy trọn | đọc dòng Proven, thư mục module; không đọc mã |
| `uploads/Cat/docs/brief.md` | Đã duyệt 2026-12-20; chỉ có trong thư mục uploads | đọc đủ |
| Prompt vai trò PO/BA/Kiến trúc/Tech Lead ban đầu | không có trong gói | chưa đối chiếu toàn văn; không dựng lại thành yêu cầu đã duyệt |
| `ai-cost-research.md`, `feasibility.md`, `coverage.md`, `consistency-review.md` | được tài liệu SDD nhắc tới nhưng không có trong gói | chưa đối chiếu |

## c. Bảng đối chiếu

Mức đáp ứng chỉ dùng một trong: đủ / một phần / còn thiếu / thay đổi có chủ đích / hoãn có chủ đích / chưa đủ bằng chứng. Mức kiểm chứng: tài liệu / bản mẫu / khung / tích hợp / người dùng thật. "Công tăng thêm" là ước tính của tôi trừ khi ghi nguồn; "chưa có số đo" nghĩa là chưa đo được.

| Mã | Nhu cầu gốc (nguồn) | Quyết định hiện hành | REQ/CON | Màn hình / tính năng | Bằng chứng kiểm tra | Mức đáp ứng | Mức kiểm chứng | Ảnh hưởng | Kiến nghị | Công tăng thêm (kỹ sư / PO / biến đổi) | Mốc |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PR-01 | Giá trị "tiếp tục một câu chuyện" (Tổng quan §1, §4) | SDD lấy làm nền; chưa có chỉ số đo riêng ngoài Phụ lục A | Phụ lục A requirements | toàn luồng | không có kiểm thử theo hành trình | một phần | tài liệu | cao | dùng hai hành trình mục e làm khung đo | chưa có số đo | trước F-05 |
| PR-02 | Đọc bài có nguồn, chưa đăng nhập (Discovery §1; Tổng quan §8) | F-01 Khám phá; khách đọc nội dung phạm vi Internet (CH-01) | REQ cổng khách, VIS-01..07 | `/public/*`, F-01 | F-01 54 PASS (UI mô phỏng, 27/khung) | một phần | bản mẫu | cao | F-01 gộp điều chỉnh PO §4 | 0 (đã trong F-01) | F-01 |
| PR-03 | "Nguồn cụ thể tra lại được" (PO Design 01 §4) | PO yêu cầu; F-01.md chưa ghi | chưa gán REQ | F-01 | bản mẫu có 5 bài + 1 nháp, F-01.md chưa cập nhật | còn thiếu | tài liệu | trung bình | thêm điều kiện hoàn thành vào F-01.md | chưa có số đo | F-01 |
| PR-04 | Từ bài đọc sang thảo luận (Discovery §4) | F-01 liên kết bài với chủ đề cộng đồng | REQ-35 | F-01 | F-01 PASS (UI) | một phần | bản mẫu | trung bình | sửa ví dụ bài Mặt Trăng liên kết sai chủ đề "Sao Kim nghịch hành" | 0 | F-01 |
| PR-05 | Quay lại đúng chỗ sau đăng nhập (Tổng quan §4) | có trong thiết kế | chưa kiểm từng REQ | S-01, đăng nhập | không có ca riêng trong traceability | chưa đủ bằng chứng | tài liệu | trung bình | thêm ca vào F-01 hoặc F-02 | chưa có số đo | F-02 |
| PR-06 | Khách xem chuyên gia và gói (Tổng quan §7; CH-01) | khách đọc hồ sơ và gói chuyên gia | REQ-12, VIS-06 | S-17 và liên quan | VIS chỉ ở tài liệu | một phần | tài liệu | cao | làm ở tính năng chuyên gia/đặt lịch | theo delivery | F-03 |
| PR-07 | Hỏi riêng, ví dụ "Nyc còn yêu tôi không" (Tổng quan §6) | Tâm sự và AI; mẫu EX trong seed | REQ-32, CON-05, CON-15 | S-14, Tâm sự | `route()` cũ trả đúng EX; AI mới chỉ là mock | một phần | bản mẫu | cao | duyệt mẫu EX; thêm ca viết tắt | 0 kỹ sư; PO/người duyệt chưa có số đo | F-06 |
| PR-08 | An toàn, không bán hàng khi khủng hoảng (Playbook ưu tiên an toàn) | SDD có trạng thái lỗi riêng; số khẩn cấp là chỗ giữ chỗ | CON-15 | S-14 | seed SAFE là bản nháp, không có số Việt Nam | còn thiếu | tài liệu | cao | cần người có chuyên môn duyệt SAFE trước khi thử | PO/người duyệt: chưa có số đo | trước F-06 |
| PR-09 | Phân biệt tra cứu miễn phí và nội dung AI sinh (Discovery §4A; PO Design 01 §4) | tầng FAQ không trừ lượt; nhãn mock AI | CON-05, ai-and-calc | S-14 | bản mẫu có nhãn | một phần | bản mẫu | trung bình | giữ | 0 | F-06 |
| PR-10 | Tài sản tri thức 28 ý định/44 ca (seed, Playbook) | SDD không tham chiếu tài sản này | chưa gán | kho tri thức (kb) | đếm 28/44 khớp; 44/44 `route()` cũ | một phần | bản mẫu | cao | kế thừa làm ứng viên chờ duyệt; xem phụ lục | chưa có số đo | trước F-06 |
| PR-11 | Cửa vào Tarot (Discovery §1) | PO chọn Chiêm tinh + Thần số học; Tarot hoãn | không | không | seed có 3 ý định Tarot | thay đổi có chủ đích | tài liệu | thấp | giữ hoãn | 0 | sau pilot |
| PR-12 | Hồ sơ ba tab, "Đối chiếu theo câu hỏi" (Discovery §5C; Tổng quan §5) | Hồ sơ trong SDD, Tổng quan chọn hai kết quả | REQ-31 | S-12 | bản mẫu mới có Tổng quan tĩnh; bản cũ có chọn chủ đề | một phần | bản mẫu | trung bình | kế thừa bộ chọn chủ đề cũ ở F-05 | ~1 kỹ sư-ngày, ước tính của tôi | F-05 |
| PR-13 | Tâm sự chọn đoạn để chia sẻ (Discovery §4A) | Tâm sự có chọn đoạn | REQ-32 | Tâm sự | bản mẫu mới | một phần | bản mẫu | cao | giữ | 0 | F-06 |
| PR-14 | Bốn quyền với dữ liệu (Tổng quan §5) | chính sách và vòng đời | REQ vòng đời, security.md | S-12 | chỉ tài liệu; security.md do AI viết | một phần | tài liệu | cao | người thật rà trước khi nhận người dùng thật | chưa có số đo | trước pilot |
| PR-15 | Đề cử vào kho tri thức (Tổng quan §6) | hoãn | REQ-48 | không | CH-01 Q2 | hoãn có chủ đích | tài liệu | thấp | không đổi | 0 | sau pilot |
| PR-16 | Ghi chú lưu từ bình luận, không trùng lặp (Discovery §4A, P12) | ghi chú là con trỏ; REQ-06 | REQ-06, REQ-23, REQ-51 | S-18, S-23 | `resolve_quote()` thiết kế: valid / source_updated / unavailable | một phần | tài liệu | cao | thống nhất quy tắc chống trùng, REQ-06 chưa nói | 0,5 kỹ sư-ngày, ước tính | F-05 |
| PR-17 | Ba điểm đến khi chia sẻ (PO Design 01 §4) | bản mẫu đã sửa | REQ-07 liên quan | S-18, chuyên gia, AI | hồi quy 34 PASS (UI); chỉ kiểm post và quota, không có kiểm tra quyền theo từng điểm đến | một phần | bản mẫu | cao | thêm ca kiểm tra quyền theo điểm đến | 0,5 kỹ sư-ngày | F-06 |
| PR-18 | Nhắn người bình luận (Discovery §4A) | REQ-43 là P1, không có trong pilot tối thiểu | REQ-43 | không | không | hoãn có chủ đích | tài liệu | thấp | không đổi | 0 | sau pilot |
| PR-19 | Hồ sơ chuyên gia và gói (Discovery §5A) | REQ-12/42; thiếu trường ví dụ đầu ra, giới hạn | REQ-12, REQ-42 | S-17 | không có ca kiểm thử | một phần | tài liệu | cao | xem khoảng trống 4 | 0 (văn bản tự do) hoặc 0,5-1 kỹ sư-ngày | F-03 |
| PR-20 | Đặt lịch và theo dõi trạng thái (Tổng quan §7) | đặt lịch; hộp chia sẻ mặc định bỏ chọn | REQ-42 | S-18 | bản mẫu UI | một phần | bản mẫu | cao | giữ | theo delivery | F-04 |
| PR-21 | Thanh toán, chia 85/15 (Tổng quan §7) | ngoài nền tảng; chia sau | brief.md | không | không | hoãn có chủ đích | tài liệu | thấp | không suy doanh thu từ số đặt lịch | 0 | sau pilot |
| PR-22 | Gói nhiều người (Tổng quan §7) | ngoài pilot; "hai người" ở REQ-42 thiếu luồng đồng ý người thứ hai | REQ-42 | không | không | hoãn có chủ đích | tài liệu | trung bình | giữ hoãn; ghi rủi ro quyền riêng tư | 0 | sau pilot |
| PR-23 | Tổng kết bàn giao sau tư vấn (Tổng quan §4, §9) | REQ-14; S-23 | REQ-14 | S-23 | bản mẫu chưa có màn S-23 và danh sách phiên S-15 | còn thiếu | tài liệu | cao | làm ở tính năng sau tư vấn | theo delivery | F-04 |
| PR-24 | XP/token thưởng (Discovery §4A) | hoãn; token chuyển thành 10 lượt/ngày | CON-05 | không | bản cũ chỉ trong bộ nhớ | thay đổi có chủ đích | tài liệu | thấp | không đổi | 0 | sau pilot |
| PR-25 | Ngân sách AI (AI Cost Review) | 50 USD/tháng = 35 + 15 dự phòng, cảnh báo 50/75/90% | CON-14 | ai | tài liệu; đơn giá chỉ là phương pháp, không phải báo giá hiện hành | chưa đủ bằng chứng | tài liệu | trung bình | chạy 50 ca khi PO duyệt chi 0,26 USD | biến đổi 0,26 USD cho benchmark (chưa duyệt) | trước F-06 |
| PR-26 | Chọn mô hình AI | một mô hình (D-04); chưa chọn cụ thể | D-04 | ai | chưa chạy 50 ca | chưa đủ bằng chứng | tài liệu | trung bình | thêm nhóm nhiều lượt và ca "Nyc" | 0,5 kỹ sư-ngày | F-06 |
| PR-27 | Chất lượng tính toán chiêm tinh/số học (Discovery) | D-03; bộ vector kiểm chưa tạo | D-03 | calc | chưa có vector | chưa đủ bằng chứng | tài liệu | cao | tạo bộ vector; hai người độc lập kiểm số học | chưa có số đo | trước F-02 |
| PR-28 | Giả thuyết thị trường (Market Review) | chưa có nghiên cứu sơ cấp | không | không | không | chưa đủ bằng chứng | tài liệu | trung bình | đo bằng pilot, không suy rộng | PO: chưa có số đo | pilot |
| PR-29 | Thời gian chuyên gia là rủi ro lớn nhất (Market Review: ví dụ 100 câu x 5 phút ~ 1 triệu đồng) | chưa có đo | không | vận hành | không | còn thiếu | tài liệu | cao | đo thời gian thật ở pilot | PO: chưa có số đo | pilot |
| PR-30 | Quy trình tri thức S01-S09 (Discovery §5B) | người duyệt độc lập, kênh phát hành chưa rõ | không | kb | không | một phần | tài liệu | cao | gán người duyệt trước khi bật kb | chưa có số đo | trước F-06 |
| PR-31 | Tìm kiếm nâng cao trong ghi chú (Discovery P1) | hoãn; tìm theo văn bản trước (D-04) | không | không | không | hoãn có chủ đích | tài liệu | thấp | không đổi | 0 | sau pilot |
| PR-32 | Khách "chưa cho lập chỉ mục" (Discovery §1) | CH-01 cho phép nội dung phạm vi Internet | CH-01, REQ 3.2 | `/public/*` | 32 ca Phụ lục B (tài liệu) | thay đổi có chủ đích | tài liệu | cao | PO chưa đọc toàn văn 3.2; cần đọc | PO: chưa có số đo | trước duyệt design |
| PR-33 | Ngưỡng 8/10, 15/20, 18/20 và mở lại tổng kết 8/20 (Tổng quan §9) | Phụ lục A bỏ ngưỡng "mở lại tổng kết 8/20" | Phụ lục A | đo | không | một phần | tài liệu | cao | hỏi PO có cố ý bỏ không | 0 | trước pilot |
| PR-34 | Nguồn cung chuyên gia (Tổng quan §7; brief.md: 5-10 chuyên gia mời) | chưa có người cụ thể | không | vận hành | không | còn thiếu | tài liệu | cao | PO lập danh sách mời | PO: chưa có số đo | trước pilot |
| PR-35 | Nhắc 7 ngày "Hành trình của tôi" opt-in (Tổng quan §8) | chưa làm; không nhắc tự động | không | không | không | hoãn có chủ đích | tài liệu | cao | xem khoảng trống 3 | xem mục h | PO chọn |

## d. Bảy chặng A2

| Chặng | Hành động | Đầu ra mong đợi | Bằng chứng bản cũ | Bằng chứng SDD | Tình trạng chạy | Tính năng chịu trách nhiệm |
|---|---|---|---|---|---|---|
| 1 Khách lần đầu | vào trang, đọc bài, thử tính | hiểu giá trị, có lý do đăng nhập | bản cũ route theo hash, bộ nhớ mất khi tải lại | ux.md S-01; CH-01; F-01 | giả lập UI; chưa chạy thật | F-01 |
| 2 Hỏi riêng ("Nyc còn yêu tôi không") | hỏi AI riêng tư | trả lời không khẳng định cảm xúc người kia, hỏi tiếp | `route()` đúng EX; `chatResponse()` có nhánh chặn liên lạc; mẫu hedge khác seed | S-14, REQ-32, CON-05/15; AI là mock | giả lập; AI chưa thật | F-06 |
| 3 Cộng đồng và ghi chú | đăng, bình luận, lưu | lưu đúng phần, chọn phạm vi | bản cũ có ghi chú trong bộ nhớ | S-18/S-23, REQ-06, CH-01 | UI PASS (mô phỏng) | F-05 |
| 4 Chọn chuyên gia | xem hồ sơ, gói | chọn đúng người | bản cũ có thẻ chuyên gia | S-17; thiếu liên kết từ nhãn ở S-18 | giả lập | F-03 |
| 5 Sau tư vấn | nhận tổng kết | mở lại, hỏi tiếp | `completeSession` chỉ thêm dòng khi câu hỏi trùng mẫu (Market Review §3.1) | REQ-14, S-23 | chưa có màn trong bản mẫu | F-04 |
| 6 Hồ sơ | xem Tổng quan, lịch sử | thấy các kết quả đã chọn | bản cũ có chọn chủ đề, "Về nguồn/Rút quyền" | S-12; Tổng quan tĩnh | giả lập | F-05 |
| 7 Kho tri thức | tra cứu, trích dẫn | trả lời có nguồn | `kb` nhúng = seed | D-04 text search; vector chưa tạo | chưa chạy | trước F-06 |

## e. Hai hành trình, điểm rơi và phép đo rẻ

Dùng Phụ lục A requirements trước. Chỉ số mới dưới đây chỉ là ĐỀ XUẤT, không có nội dung riêng tư, và không suy doanh thu từ số đặt lịch.

### E1. Đọc, hỏi, lưu, dùng lại

| Bước | Điểm rơi | Phép đo rẻ |
|---|---|---|
| đọc bài | thiếu sự kiện `article_viewed` | thêm sự kiện (gợi ý) |
| hỏi AI | vào được từ bài (REQ-35) | tử số: phiên AI có điểm vào từ bài; mẫu số: phiên AI; cửa sổ 7 ngày |
| lưu | S-14 không có nút lưu | tử số: phiên có `note_saved`; mẫu số: phiên AI; cần thêm `source_kind` |
| dùng lại | không có lối "Tiếp tục" | tử số: ghi chú mở lại sau 7 ngày; mẫu số: ghi chú tạo; thiếu `session_reopened` |

Phân biệt: "đọc bài thành công" (xem hết trang) khác "nhận giá trị lâu dài" (ghi chú được mở lại ở tuần sau). Dữ liệu còn thiếu: tất cả sự kiện ở cột phép đo (delivery.md §6.1 chưa có).

### E2. Xem chuyên gia, gói, đặt, diễn ra, tổng kết, mở lại

| Bước | Điểm rơi | Phép đo rẻ |
|---|---|---|
| xem chuyên gia | nhãn S-18 không dẫn tới hồ sơ | `expert_profile_viewed` (chưa có) |
| xem gói | không có so sánh hai gói; không có chính sách hủy/hoàn tiền | `package_viewed` (chưa có) |
| đặt | thanh toán ngoài nền tảng | đếm yêu cầu đặt/lượt xem gói (không suy doanh thu) |
| diễn ra | không có nhắc tự động | PO thủ công, ghi nhãn "được nhắc" |
| nhận tổng kết | chưa có màn S-23 trong bản mẫu | thời gian từ buổi tư vấn đến tổng kết |
| mở lại | thiếu `summary_opened` | tử số: tổng kết mở lại sau 7 ngày; mẫu số: tổng kết đã gửi; ngưỡng cũ 8/20 chưa vào Phụ lục A |

## f. Kế thừa và so sánh

Kế thừa từ bản mẫu cũ: seed 28 ý định/44 ca; thứ tự ưu tiên của Playbook; bộ chọn chủ đề Tổng quan; nhánh chat "đã chặn" (dừng và đề nghị viết vào ghi chú riêng); phiên đa lĩnh vực A12; ngôn ngữ giao diện tiếng Việt thân mật.
Bản mới tốt hơn: phân quyền ba phạm vi (CH-01); con trỏ trích dẫn có phiên bản (REQ-23/51); hạn mức 10 lượt (CON-05) và ba trạng thái lỗi (CON-15); cổng `can()` duy nhất; có kiểm thử hồi quy.
Rủi ro mất giá trị: không kế thừa seed thì làm lại từ đầu; Tổng quan hiện tĩnh; `startFollow` mặc định gửi cả trích dẫn trong khi Discovery §4A nói mặc định chỉ gửi câu hỏi; không kế thừa mô hình cục bộ Qwen2.5-0.5B (hơn 500 MB, chưa kiểm).

AI trong phiên và chat độc lập, so riêng: SDD có cả hai (S-14 qua tab Hỏi AI; điểm vào theo ngữ cảnh từ bài REQ-35, ghi chú REQ-07, Tâm sự REQ-32, kết quả lá số, tổng kết REQ-14). Bản cũ chỉ có chat độc lập, trạng thái trong bộ nhớ. AI trong phiên giữ được nguồn nhưng chưa có bằng chứng về chất lượng nhiều lượt; chat độc lập dễ mất ngữ cảnh khi quay lại. Chưa đủ bằng chứng để chọn một trong hai; không thay đổi thứ tự.

## g. Rào cản trải nghiệm, vận hành thủ công, chức năng cần xây

| Việc | Loại | Kỹ sư | PO | Biến đổi |
|---|---|---|---|---|
| Nút lưu ở S-14 | chức năng | 0,5-1 ngày, trong nhóm 6 (8 ngày, delivery.md §3) | 0 | 0 |
| Lối "Tiếp tục" | chức năng | chưa có số đo | 0 | 0 |
| Sự kiện đo mở lại | chức năng | trong nhóm 9 (5 ngày) | chưa có số đo | 0 |
| Nhắc người dùng sau 7 ngày | vận hành thủ công | 0 | chưa có số đo | 0 |
| Giải thích gói (trường chuyên gia) | rào cản trải nghiệm | 0 hoặc 0,5-1 ngày | viết văn bản: chưa có số đo | 0 |
| Duyệt 28 mẫu | vận hành thủ công | 0 | chưa có số đo | 0 |
| Chạy benchmark 50 ca | vận hành | chưa có số đo | duyệt chi | 0,26 USD (chưa duyệt) |
| Chạy AI sản xuất | chức năng | trong lộ trình | 0 | kịch bản 0,0006 USD/lượt (chỉ là phương pháp, không phải báo giá hiện hành) |

Tổng ước tính của SDD: 128 ngày-người sau CH-01, 160 sau dự phòng 25%, khoảng 10,67 tuần với 2 kỹ sư; chưa cam kết (delivery.md §3). Các dòng ở trên là ước tính của tôi, chưa đo.

## h. Tối đa 5 khoảng trống lớn nhất

Không khoảng trống nào chặn F-01.

1. Hỏi rồi không lưu được (câu trả lời AI). Nhãn: xử lý ở tính năng sau (F-05 và F-06). Không cần /spec-change vì REQ-06 và REQ-37 đã bao trùm; chỉ thêm nút và nguồn ghi chú loại AI. Chi phí 0,5-1 kỹ sư-ngày (ước tính).
2. Đọc rồi không lưu được (bài Khám phá không phải nguồn ghi chú). Nhãn: chỉ theo dõi; F-01 phải giữ mã bài và phiên bản ổn định. Đề xuất /spec-change nếu PO muốn: A không làm, đo xem người dùng hỏi AI về bài rồi lưu câu trả lời (0 công); B thêm nguồn đoạn bài (khoảng 1-1,5 kỹ sư-ngày + 0,5 PO); C chỉ lưu câu hỏi kèm liên kết (khoảng 0,5 ngày). Khuyến nghị A trước, tùy PO.
3. Quay lại sau một tuần không có lối vào. Nhãn: xử lý ở F-05 (Hồ sơ) cộng sự kiện đo. Nếu PO muốn nhắc: /spec-change với A không làm; B email opt-in (khoảng 1,5-2 kỹ sư-ngày, hiện là "Chưa làm"); C PO gửi tay (0 kỹ sư; công PO chưa có số đo; ghi nhãn "được nhắc" khác "tự quay lại"). Tối thiểu: C.
4. Chọn chuyên gia thiếu thông tin. Nhãn: xử lý ở F-03. Tùy chọn A dùng ô văn bản tự do (0); B trường riêng (0,5-1 ngày). Chính sách hủy/hoàn là việc PO/pháp lý.
5. Chất lượng AI nhiều lượt và nội dung chưa được duyệt. Nhãn: xử lý ở F-06. Cần thêm nhóm nhiều lượt và ca "Nyc" vào bộ 50 ca; 28 mẫu chờ người duyệt; số an toàn mới là chỗ giữ chỗ.

Không cần thay đổi: phạm vi F-01, bộ môn pilot, P0 cộng REQ-31/32/34/47.

## i. Nhật ký cải tiến quy trình SDD (tách khỏi kết luận giá trị)

- requirements 3.2 ghi PO chưa đọc toàn văn nhưng design.md, ux.md, data.md ghi "Đã duyệt" (xem R-01 N-07: CH-01 ghi design "đã duyệt có điều kiện", mâu thuẫn design.md).
- Thư mục uploads chứa bản cũ (3.1; design.md cũ); brief.md chỉ ở uploads.
- Bằng chứng kiểm tra không lưu chương trình kèm theo (R-01 #16).
- Trùng số 44 (UI, tri thức), 50 (AI), 32 (Phụ lục B): cần nhãn UI-44, KB-44.
- SDD không có truy vết nhu cầu đến REQ; RS-02 là bản đầu tiên. Seed/Playbook không được tài liệu SDD nào tham chiếu.
- Phụ lục A thiếu ngưỡng mở lại tổng kết 8/20.
- Prompt vai trò ban đầu không lưu trong gói.
- F-01.md (13:48) chậm hơn bản mẫu (14:14).
- Người rà R-01 là AI cùng mô hình; kiểm lại không độc lập; N-09: chỉ dẫn cũ sau khi dựng khung.
- Tệp được nhắc nhưng thiếu: `ai-cost-research.md`, `feasibility.md`, `coverage.md`, `consistency-review.md`.
- Khung `skeleton`: `playwright install chromium` thất bại do mạng; `npm run setup` chưa chạy trọn; Windows chưa chứng minh.

## Rủi ro và dẫn tới quyết định

Rủi ro: coi PASS giao diện mô phỏng là bằng chứng sản phẩm; làm lại seed từ đầu; đưa mẫu chưa duyệt vào kb; PO chưa đọc toàn văn requirements 3.2.
Quyết định cần PO: (1) có đọc/duyệt toàn văn requirements 3.2; (2) chọn phương án cho khoảng trống 2 và 3; (3) có cố ý bỏ ngưỡng 8/20; (4) duyệt chi 0,26 USD benchmark; (5) chỉ định người duyệt các mẫu SAFE/EX.
Phương án đã xem: kế thừa seed làm ứng viên chờ duyệt (khuyến nghị), làm lại từ đầu, hoặc bỏ. Tiêu chí: giá trị cốt lõi, công thêm, rủi ro an toàn. Chưa đối chiếu: security.md chi tiết, máy trạng thái data.md, nội dung kiểm thử trong `regression.cjs`.


## Cập nhật sau phản hồi vòng 3 của PO (2026-12-20)
- **Khoảng trống 2** (bài Khám phá làm nguồn ghi chú): PO chọn chưa mở rộng (phương án A, không đổi).
- **Khoảng trống 3** (quay lại sau một tuần): PO chọn pilot **không nhắc** (không email, không nhắc tay) để đo hành vi tự quay lại; ưu tiên lưu câu AI và mở lại phiên trong Hồ sơ. Mốc 8/20 là tham chiếu, không là KPI nghiệm thu; giữ phân biệt mở lại sau tư vấn với D7.
- **Tệp "thiếu"** `ai-cost-research.md`, `feasibility.md`, `coverage.md`, `consistency-review.md`: thiếu trong **gói gửi** nhưng **có trong dự án** tại `cat-requirements/` (cùng bản 3.1; `requirements.md` ở đó giống hệt `docs/changes/baseline/requirements-v3.1.md`). Đã sao vào `docs/reference-requirements-phase/`. **Chưa đối chiếu nội dung** các tệp này với SDD (việc kế tiếp), ngoại trừ hai điểm đã kiểm: `feasibility.md` ghi REQ-47 thiết lập 0,5 ngày; `ai-cost-research.md` dùng giả định 3.000 vào / 600 ra.
- Chỉnh bản đối chiếu 3.1→3.2: "hai máy tính" đã sửa thành "hai người tính mẫu độc lập" (REQ-22).

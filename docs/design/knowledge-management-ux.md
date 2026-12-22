# Knowledge Management UX (admin) — đề xuất nghiệp vụ, vòng 8

**Bản nháp, 2026-12-21.** Dữ liệu giả; không viết UI sản phẩm. Wireframe: `prototype/km-admin.html` (dữ liệu giả, không gọi dịch vụ). Giữ mã màn đã duyệt S-41 (quản trị kho) và S-46 (khoảng trống); mã KM-S0x là **nhãn tham chiếu trong tài liệu này**, chưa cấp mã chính thức, ánh xạ về S-41/S-46 trước khi cấp mã mới.

## 1. Sitemap quản trị và ranh giới
| Module | Chủ MVP | Ghi chú |
|---|---|---|
| Tổng quan / Việc cần xử lý | F-07/10/11/12/14 | lối vào danh sách đang hoạt động; dashboard tổng hợp mở rộng là đề xuất |
| Kho tri thức | F-07 | một module, 4 tab: **Nguồn / Nội dung / Cần xử lý / Khoảng trống** |
| Cộng đồng/Kiểm duyệt | F-12, F-03/04 | báo cáo, trạng thái xử lý, lý do |
| Chuyên gia | F-10/11 | mời, hồ sơ, gói, bật/ngưng |
| Lịch hẹn cần xử lý | F-11 | vắng mặt, phản đối, tạm ngưng, bàn giao nợ |
| AI & Vận hành | F-14 | lượt, 35/15 và 50, cảnh báo, số liệu tổng hợp |
| Tài khoản & quyền | F-02/12/13 | trạng thái vi phạm, hỗ trợ khôi phục sau quyết định, xóa; không đọc hồ sơ riêng |
| Nhật ký/Cấu hình | từng tính năng | không có module đọc mọi nội dung riêng |
Tab/chức năng hoãn hoặc không có quyền **không** hiện tab rỗng. Không mở đánh giá chuyên gia, giao dịch, thưởng lượt, tìm kiếm Cộng đồng, đóng góp kho. CAT là nơi xem trạng thái nghiệp vụ; kho tài liệu mở khi cần bản gốc; công cụ nghiên cứu chỉ để nghiên cứu.

## 2. Màn kho tri thức (ánh xạ)
| Nhãn | Mục đích | Thành phần và action | Chỗ trong UI gọn | Mức MVP |
|---|---|---|---|---|
| KM-S01 Hàng chờ | nguồn chưa rõ quyền, nháp, chờ chuyên môn, đủ điều kiện, nguồn ngừng dùng | bấm vào danh sách đã lọc; không hiện số giả | tab "Cần xử lý" (bộ lọc) | bộ lọc, chưa dashboard |
| KM-S02 Danh mục nguồn | tìm/lọc, mã, tên, tác giả, version, nơi lưu, quyền theo mục đích, ngày rà, số bài liên quan; thêm, sửa nháp, xác minh, ngừng dùng | tab "Nguồn" | F-07 tối thiểu |
| KM-S03 Chi tiết nguồn và tác động | bằng chứng, danh sách bài/đơn vị phụ thuộc; cập nhật quyền/thu hồi có xem trước tác động, lý do, xác nhận | ngăn chi tiết của nguồn | F-07 ĐK 23, 24 |
| KM-S04 Thư viện và chi tiết | lọc bộ môn–chủ đề–phương pháp, loại, version, trạng thái, nhóm A/B/C, quyền đọc/AI; editor, nguồn, giới hạn, xem trước người đọc/AI, so sánh version, gửi rà/duyệt | tab "Nội dung" | F-07 |
| KM-S05 Quan hệ, điều kiện luận giải | danh sách hai đầu, loại, phương pháp, căn cứ; kiểm xung đột | vùng trong chi tiết nội dung | metadata đơn giản; đồ thị và Rule Builder hoãn |
| KM-S06 Hàng chờ review | cần biên tập, chờ xác nhận, cần sửa, đủ điều kiện, thiếu quyền; gửi rà, ghi nhận, trả về, duyệt nếu đủ | tab "Cần xử lý" | thao tác tối thiểu |
| KM-S07 Khoảng trống (S-46) | chủ đề, bộ môn, loại, số lần, trạng thái; nhập tay; không nguyên văn chat | tab "Khoảng trống" | REQ-47; không REQ-48 |
| KM-S08 Test & Quality | ca đối chứng, thiếu oracle, chờ chuyên môn | tài liệu test có version ở MVP | màn đầy đủ là mở rộng |
| KM-S09 Phiên bản/nhật ký | bản đang công bố, nháp, bị thay/thu hồi; người đổi, thời điểm, lý do | tab trong chi tiết nội dung | lịch sử trong F-07; nhiều release/rollback hoãn |

## 3. Trường, điều kiện hiển thị, action (chi tiết nội dung)
Trường: mã, tên, bộ môn, phương pháp, nhóm, loại, version, trạng thái, nguồn+vị trí, quyền theo bốn mục đích, người nhập/xác nhận/duyệt, giới hạn. Action: lưu nháp; gửi rà (chỉ khi đủ nguồn+quyền); ghi nhận xác nhận chuyên môn (người, phạm vi, version, ngày, bằng chứng); duyệt (chặn + báo mục thiếu); xem trước (người đọc, AI) **không cấp quyền**; hủy duyệt; thu hồi (xem tác động trước). Điều kiện: nút Duyệt chỉ bật khi cổng đạt, nhưng điều kiện **kiểm lại lúc bấm**; "Có → Không" hoặc đổi nhóm cần người rà phân loại. Trạng thái tác vụ (đang lưu, lỗi) khác trạng thái dữ liệu.
Trạng thái đặc biệt: một admin; không có quyền (từ chối giống mã không có); tài liệu ngoài không mở được/hết quyền; danh sách rỗng; người khác đang sửa (báo xung đột); mất mạng (giữ chữ, báo thử lại); nguồn đổi version (cần rà); chỉ còn lịch sử.
Thiết bị: máy tính để làm việc; điện thoại để đọc và thao tác đơn giản (duyệt/thu hồi/xem hàng chờ); soạn dài và so sánh version là hạn chế ở màn nhỏ.

## 4. Wireframe nghiệp vụ (dữ liệu giả)
Trong `prototype/km-admin.html`: thanh điều hướng admin; Kho tri thức 4 tab; mẫu **K-DEMO-001** (nhóm B, "Nháp – thiếu xác nhận chuyên môn", quyền đọc có, AI độc lập, nút Gửi rà có điều kiện, Duyệt bị chặn nêu lý do, **không có đường đổi nhóm lách cổng**); xem trước công bố (khách/người dùng thấy gì, AI dùng gì, bản hiệu lực, nhãn, tên người duyệt; xem trước không cấp quyền); thu hồi với danh sách tác động; kịch bản một admin, không quyền, rỗng, người khác đang sửa. **Không** gọi SharePoint/NotebookLM/API thật; **không** là kết quả PASS phần mềm.

## 5. Ma trận quyền hiển thị tối thiểu
Admin: tab Nguồn, Nội dung, Cần xử lý, Khoảng trống; không có màn đọc Tâm sự/ghi chú/lịch sử AI. Người xác nhận chuyên môn (nếu làm trong app): chỉ phần được giao. Người dùng/chuyên gia/khách: không thấy khu quản trị. Menu mục hoãn không hiện.


## Bổ sung Review 09 (hành vi UI quản trị, vẫn 4 tab, không thêm module)
- **Hai trạng thái riêng ở tab Nội dung:** "Người đọc thấy" và "AI dùng" (F-07 ĐK 27), cùng bản nào đang hiệu lực; người duyệt thấy mục còn thiếu; "duyệt biên tập" không gắn nhãn "xác nhận chuyên môn".
- **Tab Nguồn:** thêm cột/trường *nơi lưu bản gốc* và *xử lý nghiên cứu ngoài CAT* (F-07 ĐK 28); trường hết hạn và "không rõ" thấy được; không có nút tải hoặc chia sẻ khi thiếu quyền; "Đọc" ghi rõ là quyền hiển thị nội dung CAT, không phải quyền đọc trang nguồn.
- **Tab Cần xử lý:** lưu nháp và đánh dấu "cần xác minh nguồn/quyền"; mỗi hàng có người phụ trách hoặc "chưa phân công", việc tiếp theo, phiên bản; số đếm theo quyền; không giao việc tự động; xem trước tác động theo luận điểm + mục đích (ĐK 29).
- **Khoảng trống:** có hành động sửa và xóa mục lỡ ghi dữ liệu cá nhân (ĐK 33).
- **Người rà ngoài hệ thống** không có đường mở màn quản trị, không có vai mới; "Việc cần xử lý" chỉ điều hướng tới danh sách đã có.
- **Mô phỏng:** `prototype/km-hanh-trinh.html` (4 hành trình dữ liệu giả; desktop 1280 và mobile 390; 14 kiểm đạt, `tests/km-hanh-trinh.cjs`; ảnh trong `prototype/screens/`). Là wireframe, không chứng minh cổng máy chủ và không phải ca KM-T chạy trên CAT.

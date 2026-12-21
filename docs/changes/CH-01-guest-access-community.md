# CH-01 Mở có kiểm soát cho khách và ba phạm vi hiển thị ở Cộng đồng

**Trạng thái:** Đã duyệt
**Duyệt:** 2026-12-20 bởi vannguyen1206 (phản hồi "CAT | Phản hồi Design vòng 1 và thay đổi quyền truy cập Cộng đồng", nêu rõ chọn phương án mở có kiểm soát cho pilot và yêu cầu chạy /spec-change)
**Người yêu cầu và ngày:** vannguyen1206, 2026-12-20
**Mốc đối chiếu:** `docs/changes/baseline/requirements-v3.1.md` (bản 3.1 trước thay đổi)

## Thay đổi gì
Trước: khách chưa đăng nhập chỉ đọc Khám phá; bài Cộng đồng chỉ có "công khai" (cho người đã đăng nhập) hoặc "chỉ mình tôi". Sau: khách đọc thêm nội dung Cộng đồng ở phạm vi "Công khai trên Internet" và hồ sơ, gói của chuyên gia đang hoạt động; bài và phản hồi có ba phạm vi độc lập (Chỉ mình tôi, Thành viên CAT, Công khai trên Internet); các quy tắc đăng bài, phản hồi độc lập, đổi quyền, dùng lại, từ Khám phá vào chủ đề; bảy ca VIS-01..07. Kèm làm rõ Q1 (trích dẫn là con trỏ), Q2 (hoãn REQ-48 khỏi pilot), Q3 (trạng thái lịch khi không diễn ra), quy ước Thần số học, và yêu cầu khôi phục sao lưu bằng nguồn bền vững.

## Vì sao
Để khách tìm hiểu nội dung và chuyên gia trước khi đăng ký, đồng thời người đăng lá số và từng người phản hồi biết rõ ai đọc nội dung của mình.

## Tác động
| Hạng mục | Thay đổi |
|---|---|
| requirements.md | Bản 3.2: vai trò; mục "Phạm vi hiển thị và quyền khách"; REQ-01, 02, 04, 05, 11, 12, 13 (Q3), 17, 18, 22 (Thần số), 34, 45, 48 (Q2), 51; CON-03, 04, 11; Phụ lục B thêm VIS-01..07 |
| REQ-06, 07, 36, 43 và các REQ khác | Không đổi |
| brief.md | Không bị ảnh hưởng (giữ nguyên) |
| design.md và design/*.md | Ma trận quyền và danh mục dữ liệu (data.md mục 6, 9, 3), máy trạng thái lịch (7.1, 7.2), khôi phục (8, 9, delivery mục 7), ngân sách và lượt (ai-and-calc mục 2, 4.5), UX (ux.md mục 3, 4, 5, 9), truy vết, dự toán (delivery mục 3) |
| security.md | Mối đe dọa mới: lộ nội dung giới hạn qua tìm kiếm, bộ nhớ đệm, xem trước liên kết; tiêm phạm vi; chỉ mục tìm kiếm |
| decisions D-01..D-06 | Ghi Đã quyết định kèm giới hạn của PO; D-05 sửa cơ chế khôi phục |
| features, plans, acceptance, code, tests | Có bản nháp F-01 (không bị ảnh hưởng ngoài việc dùng quy tắc quyền mới); plans, acceptance, code nghiệp vụ: chưa có |
| prototype | Sửa theo mục 4 phản hồi của PO |

## Công tăng thêm so với 117 ngày
Xem `design/delivery.md` mục 3 (đánh giá riêng, không tính trùng).

## Danh sách việc theo dõi
- [x] Tài liệu đã cập nhật (requirements, design, decisions)
- [x] Requirements 3.2 ghi theo chỉ dẫn của PO (xem ghi chú ở đầu requirements.md)
- [ ] Design Đã duyệt: **chưa**. PO chỉ cho phép khung cục bộ (xem `design.md`, "Quyết định giới hạn"); rà soát R-01 còn phát hiện mở
- [x] Tính tăng ảnh hưởng: F-01 (bản nháp), F-02..F-07 sẽ soạn tiếp; chưa có kế hoạch, nghiệm thu hay mã
- [x] Prototype sửa và kiểm tra (Chrome thật, 21 kiểm tra mỗi khung cộng 2 kiểm tra bổ sung, 44 PASS, xem ux.md mục 10)

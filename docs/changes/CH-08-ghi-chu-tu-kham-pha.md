# CH-08 (mã tạm) · Ghi nhận xét riêng từ bài Khám phá (dự thảo, chờ PO)

**Dự thảo của Agent, 2026-12-22. Chưa được PO duyệt.** Không sửa `requirements.md`, không sửa F-01. Mã `CH-08` là mã tạm: thư mục `docs/changes/` không có sổ cấp mã, lúc lập chưa thấy tệp nào khác dùng mã này. Đề nghị cấp mã thống nhất ở `CH-07-dat-lich-truoc-mua-sau.md` mục 7: đặt lịch 07, tệp này 08, CH-DRAFT-A số kế tiếp; người giữ sổ quyết.

**Hiện hành khi chưa duyệt:** không có nút, ô viết hay hành vi này ở bất kỳ màn nào (F-05, F-09, mục "Bổ sung phản hồi Review 12"). CH này **không chặn D1**.

## 1. Vì sao đề xuất
Người đọc một bài có thể muốn ghi ngay "điều này giống chuyện của mình". Hiện họ phải đi vòng qua AI, Cộng đồng hoặc Tâm sự rồi mới có chỗ ghi. CH này chỉ cho ghi **lời của chính họ**, kèm một tham chiếu tới bài.

## 2. Chữ hiện hành bị xung đột (trích nguyên văn)
| Nơi | Nguyên văn | Vướng gì |
|---|---|---|
| F-01 bản 3 (đã duyệt), "Không bao gồm" | "lưu **bài Khám phá** làm nguồn ghi chú (REQ-06 chỉ liệt kê phản hồi cộng đồng, chuyên gia, AI, kết quả tư vấn): chỉ theo dõi, xem RS-02; cần `/spec-change` nếu PO muốn" | loại trừ trực tiếp |
| F-01 bản 3, lựa chọn của PO | "Chưa mở rộng nguồn ghi chú sang bài Khám phá; giữ mã bài và phiên bản ổn định." | PO đã chọn chưa mở |
| REQ-06 | "Người dùng lưu một phản hồi hữu ích (cộng đồng, chuyên gia, AI, kết quả tư vấn) thành ghi chú. Ghi chú gồm hai phần tách biệt: phần trích dẫn từ nội dung gốc (có nguồn: ai, khi nào, ở đâu) và phần ghi chú do chính người dùng viết." | chỉ có bốn loại nguồn; mỗi ghi chú có phần trích |
| REQ-23, đoạn quy tắc phần trích | "Phần trích là **con trỏ có mã nguồn, phiên bản và phạm vi đoạn trích** (không lưu bản chụp độc lập)"; "Không có ngoại lệ cho phép giữ bản sao độc lập của phần trích đã mất quyền" | không được sao chép bài để giữ lại |
| F-05 | "nguồn "bài Khám phá" **không** là nguồn ghi chú trong pilot (F-01)" | phải sửa theo nếu duyệt |

## 3. Đề xuất
```diff
  REQ-06
- Người dùng lưu một phản hồi hữu ích (cộng đồng, chuyên gia, AI, kết quả tư vấn) thành ghi chú.
+ Người dùng lưu một phản hồi hữu ích (cộng đồng, chuyên gia, AI, kết quả tư vấn) thành ghi chú. Người dùng cũng viết được một nhận xét riêng gắn với bài Khám phá đang đọc; nhận xét này chỉ gồm lời người dùng tự viết và tham chiếu tới bài (mã bài, phiên bản), không có phần trích và không sao chép nội dung bài.
```
REQ-23 **không cần đổi chữ**: bài không có phần trích nên không có bản sao để giữ. Nếu PO sau này muốn cho trích đoạn, đó là thay đổi khác.

| Tình huống | Người dùng thấy gì |
|---|---|
| Viết và lưu | ghi chú riêng gồm lời tự viết, tên bài, phiên bản, ngày lưu |
| Bài có bản mới | "Bài đã có bản mới"; tham chiếu giữ bản cũ, không tự chuyển |
| Bài bị rút hoặc mất quyền | "Nguồn không còn khả dụng", không còn hiện tên bài; lời tự viết giữ nguyên |
| Khách bấm | mời đăng nhập, quay lại đúng bài, **không** tự lưu |
| Mang ghi chú đi hỏi AI hoặc Cộng đồng | chỉ lời tự viết, có xem trước; bài được dẫn theo quyền hiện tại |
| Lưu khi chưa viết gì | chặn: "Viết một nhận xét trước khi lưu" |

**Cấm:** lưu toàn văn, đoạn trích hay ảnh chụp của bài; hứa đọc lại được khi bài đã rút; tính là lượt "Hữu ích"; hiện nhận xét cho người khác; gọi AI khi lưu.

## 4. Ca kiểm nếu được duyệt (đều NOT RUN)
| Mã tạm | Ca | Kết quả mong đợi |
|---|---|---|
| CH08-1 | lưu nhận xét chứa `PRIVATE_K1` trên KB1 v1 | một ghi chú riêng; dữ liệu ghi chú không có câu nào của bài |
| CH08-2 | KB1 bị rút | lời tự viết còn, liên kết và tên bài ngừng hiện |
| CH08-3 | KB1 có v2 | báo có bản mới, tham chiếu vẫn v1 |
| CH08-4 | khách bấm rồi đăng nhập | về bài, 0 ghi chú |
| CH08-5 | U2 và quản trị viên tìm `PRIVATE_K1` | 0 kết quả |

## 5. Ảnh hưởng nếu duyệt
REQ-06 (chữ trên); một **bản F-01 sau** (thêm lối vào, bỏ dòng loại trừ; bản 3 giữ làm lịch sử); F-05 (loại ghi chú không có phần trích); F-09 ĐK 26, 27 (thêm loại nguồn); F-13 (xóa theo ghi chú); F-14 (hàng "Notes", "Dùng lại ghi chú" có đếm loại này không).

## 6. PO chọn
- **A. Giữ như hiện hành** (không có hành vi này).
- **B. Duyệt đề xuất ở mục 3** cho một đợt sau D1. Agent khuyến nghị B, sau khi F-05 được duyệt, vì chỉ thêm lời tự viết và không tạo bản sao.
- Nếu chọn B: "Notes" và "Dùng lại ghi chú" ở Phụ lục A có tính loại ghi chú này không?

Dev đánh giá khả thi sau khi PO chọn; tài liệu này không nêu cách làm.

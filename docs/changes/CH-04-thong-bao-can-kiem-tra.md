# CH-04 · Thông báo khi lịch ở trạng thái "Cần kiểm tra" (đề xuất có điều kiện, chờ PO)

**Bản nháp.** Theo Review 08 Q4: ưu tiên dùng chung thông báo cập nhật lịch của REQ-27 nếu đã bao phủ; chỉ thêm khi không có cách báo ngoài việc tự mở CAT.

## Kiểm tra REQ-27
REQ-27 liệt kê: đặt lịch, hủy, từ chối, xác nhận, bàn giao, quá hạn, tạm ngưng, mời chuyên gia, nội dung bị ẩn/xóa; **"Đổi lịch" = hủy + đặt lại**. **Không có sự kiện "phản đối → Cần kiểm tra"**; REQ-13 chỉ nói người dùng "được báo khi trạng thái đổi", không nói bằng email.

## Đề xuất
- Mặc định (không cần CH): bên còn lại và quản trị viên thấy trạng thái trong ứng dụng (F-11 ĐK 19).
- **Nếu PO muốn báo ngoài ứng dụng:** thêm **đúng một** email trung tính "Lịch của bạn đang ở trạng thái Cần kiểm tra" cho bên còn lại; chỉ tiêu đề chung và liên kết; không lý do, lá số hay tổng kết; mở liên kết phải đăng nhập và kiểm lại; không gửi hai thư cho một lần chuyển trạng thái. Không thêm chat hay nhắc lịch.
- Chi phí: tăng thêm một mẫu thư; không đổi ngân sách chi.

## Hướng PO theo Review 09 (để soạn; chưa duyệt văn bản)
PO đề nghị chọn **B**: đúng **một** thư trung tính cho bên còn lại khi lịch lần đầu chuyển "Cần kiểm tra" vì phản đối, **nếu bảng thư REQ-27 chưa có sự kiện tương đương**; nếu đã có thư cập nhật lịch tương đương thì dùng lại, không gửi thêm. Không có lý do, lá số, tổng kết hay thông tin riêng trong thư. Liên kết yêu cầu đăng nhập, kiểm quyền và trạng thái hiện tại; thư cũ không thực hiện hành động. Cả hai bên thấy trạng thái trong CAT, quản trị viên thấy việc cần xử lý. Giữ hạn phản đối 7 ngày và mốc bàn giao; thư lỗi không đổi hạn. **Chưa gửi thư nào; thêm vào bảng thư REQ-27 chỉ sau khi PO duyệt đúng văn bản CH này** (nội dung thư mẫu: tiêu đề "Lịch của bạn đang ở trạng thái Cần kiểm tra", một câu, một nút đăng nhập).

## Chờ PO
Chọn: A) chỉ trong ứng dụng (mặc định hiện tại); B) thêm một email trung tính. Chưa gửi thư nào cho tới khi PO chọn B.

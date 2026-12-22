# Review 13 · Bảng quan hệ dữ liệu giữa các tính năng (theo bản mẫu CAT Studio)

| Đối tượng | Gắn với | Khi nguồn bị xóa (tác giả) | Khi gỡ vì vi phạm | Khi riêng tư hóa / thu hồi quyền | Ghi chú |
|---|---|---|---|---|---|
| Bài (post) | tác giả, bình luận | Bài và phản hồi không hiển thị | Như xóa | — | Đăng lại cùng nội dung sau khi xóa được phép (khóa chống trùng chỉ tính bài còn hiển thị, 10 phút) |
| Bình luận | bài, bình luận cha | Che; ghi chú trích che trích dẫn; lượt AI dùng nó che phần phụ thuộc | Như xóa | Như xóa | Chỉ tác giả sửa hoặc xóa; chỉ tác giả thấy ô sửa |
| Lượt AI (turn) | phiên AI, nguồn | Câu trả lời dựa nguồn đó bị che, không hiển thị lại | Như xóa | Như xóa | Câu hỏi riêng của người dùng giữ lại và trả vào ô nhập khi lượt lỗi hoặc bỏ |
| Phiên AI | chủ sở hữu, ghi chú gốc | Tên phiên không chứa trích dẫn | — | — | Tên dạng "Hỏi tiếp từ ghi chú n…" |
| Ghi chú | trích dẫn, ý từ lá số, chữ tự viết | Trích dẫn che; tiêu đề lấy từ nguồn thay bằng tiêu đề trung tính; chữ tự viết còn | Như xóa | Như xóa | Lưu vào hồ sơ không cấp quyền thêm cho AI, cộng đồng, chuyên gia |
| Lá số (bản) | chủ sở hữu, ghi chú | Không áp dụng | — | — | Chỉ lưu dấu hiệu dẫn xuất (cung, độ); **không** lưu ngày giờ sinh, họ tên, tọa độ |
| Yêu cầu đặt lịch | khách, chuyên gia, gói | — | — | — | Hạn phản hồi 24 giờ; đang chờ làm rõ thì không hết hạn theo 24 giờ |
| Đề nghị | yêu cầu, các giờ | — | — | — | Hiệu lực 12 giờ, hạn riêng từng giờ |
| Giữ chỗ (mô phỏng có phí) | đề nghị, giờ | — | — | — | Khóa giờ với mọi đề nghị khác trong 15 phút |
| Lịch hẹn | đề nghị, khách, chuyên gia | — | — | — | Đã xác nhận chỉ sau khi 8 điều kiện kiểm đạt |
| Đầu ra bàn giao | lịch hẹn | — | — | — | Đúng hạn nếu trước hoặc đúng hạn (tính theo phút) |
| Vụ việc | lịch hẹn, điều phối, chuyên gia | — | — | — | A1 giao cho chính chuyên gia có lịch |

Phân biệt: **xóa** (tác giả tự xóa), **gỡ vi phạm** (quản trị gỡ), **riêng tư** (tác giả đổi phạm vi), **thu hồi** (người xem rút quyền). Cả bốn đều che trích dẫn và phần AI phụ thuộc, và không tự sống lại khi khôi phục.

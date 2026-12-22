# Review 13 · So sánh CAT Studio v3 với dự án: giữ / cải tiến / loại bỏ / cần PO

Ngày 22/12/2026. Studio v3 chỉ là tài liệu tham khảo, đọc và chạy trên bản sao (md5 `a174e22c…`), không ghi đè, không chuyển dữ liệu trình duyệt giữa hai bản. Không sao chép v3 làm đặc tả. Nhãn: [Đ] = đề xuất chưa duyệt.

| # | Điểm của v3 | Phân loại | Việc đã làm trong CAT Studio (bản mẫu mới) | Lý do |
|---|---|---|---|---|
| 1 | Một tệp HTML, mở ngoại tuyến, dùng được ngay | **Giữ** | `cat-studio/index.html` một lối vào, không cài gì | Đúng ưu tiên "tự dùng thử" của PO |
| 2 | Thanh điều hướng đơn giản, Lá số và Hỏi AI dễ thấy | **Giữ** | 5 mục: Khám phá, Cộng đồng, Chuyên gia, Lịch hẹn, Hồ sơ; Lá số và Hỏi AI có lối vào từ Khám phá và Hồ sơ | |
| 3 | Dùng chung một tài khoản "Mai" | **Cải tiến** | Hai khách (Minh, Lan), chuyên gia Thảo (và Bình giả lập), điều phối Hà; vai tách khỏi giao diện sản phẩm, nằm ở "Khu thử nghiệm" | Một tài khoản không kiểm được quyền riêng tư giữa người với người |
| 4 | Trả lời AI theo từ khóa | **Cải tiến** | Trả lời mẫu có nhãn "Mẫu giả lập", có nguồn người dùng chọn theo câu, có nhật ký đổi nguồn, hạn mức 10 lượt/ngày, lỗi không tính lượt | Từ khóa không chứng minh được ràng buộc nguồn |
| 5 | Dữ liệu lưu `localStorage` | **Giữ có điều kiện** | Giữ `localStorage` (khóa `cat-studio-r13`) cho dữ liệu **giả**; ngày giờ sinh, họ tên, tọa độ **không bao giờ** được lưu | Bản mẫu cục bộ; không phải kiến trúc sản phẩm |
| 6 | Nguồn trích dẫn xác định theo vị trí | **Loại bỏ** | Nguồn có mã và phiên bản; trạng thái ok/đã sửa/tác giả xóa/gỡ vi phạm/riêng tư/thu hồi/mất; che vĩnh viễn khi bị chặn | Vị trí đổi khi bài sửa hoặc xóa |
| 7 | Chỉ một lịch hẹn | **Cải tiến** | Nhiều yêu cầu và lịch; mỗi khách/chuyên gia/chủ đề một yêu cầu mở [Đ]; trần 3 đầu ra/ngày [Đ] | |
| 8 | Giờ hẹn cố định | **Cải tiến** | Giờ trống tính từ lịch, thời gian chuẩn bị theo gói, khoảng trống mặc định 0 phút [Đ], hạn xem chung và hạn riêng từng giờ | Phụ lục B |
| 9 | 3 lượt dùng thử | **Loại bỏ** | Hạn mức theo ngày VN; lượt lỗi, thu hồi, nguồn mất không tính | Không có căn cứ nghiệp vụ cho "3" |
| 10 | Nút "Ghi chú" ngay từ Khám phá | **Cải tiến** | Lưu từ trích đoạn của bài và bình luận, có dedup, có phiên bản; lưu vào hồ sơ không cấp thêm quyền cho AI, cộng đồng hay chuyên gia | CH-08 |
| 11 | Bài bị gỡ: quyền của người dùng không rõ | **Cải tiến** | Phân biệt xóa bởi tác giả, gỡ vi phạm, riêng tư, thu hồi; che trích dẫn và phần AI phụ thuộc, không sống lại khi khôi phục | |
| 12 | Mất dữ liệu khi đổi màn hình | **Cải tiến** | Nháp lưu theo từng đích trả lời; không tự đặt lại khi đổi tab, đổi vai hoặc tải lại; chỉ dữ liệu nhạy cảm chưa được phép lưu thì bỏ | |
| 13 | Luồng mua trước, đặt sau | **Loại bỏ** | Gửi yêu cầu, chuyên gia phản hồi, hai bên đồng ý lịch, rồi mới mở bước mua (mô phỏng). Năm lối "mua tắt" hiện "Chưa có bước mua trước" | Chỉ đạo PO |
| 14 | Lá số tính thật cục bộ | **Giữ** | Astronomy Engine (MIT) trích từ v3, đối chiếu 480 giá trị với PyEphem, tối đa 0,014° | Nguồn đối chiếu không phải Swiss Ephemeris |
| 15 | Chọn hệ nhà mặc định | **Loại bỏ** | Chỉ Cung nguyên và Nhà bằng nhau, đều nhãn "Thử nghiệm", không chọn sẵn, không Placidus | |
| 16 | Luận giải một mạch | **Cải tiến** | Mỗi ý: dữ liệu→nhận định, trường phái, ý nghĩa, biểu hiện, phản ví dụ, câu tự kiểm; người dùng đánh dấu phù hợp/một phần/chưa phù hợp/chưa chắc theo từng ý từng phiên bản | Nội dung là **mẫu**, chưa chuyên gia xác nhận |
| 17 | Không có góc nhìn điều phối | **Cải tiến** | Hàng việc của A1: không thấy nội dung riêng của khách, không đóng ca, không hoàn tiền; cảnh báo không có người thay | F-11 |

## Cần PO quyết (không tự quyết)
- Hạn trả lời 24 giờ, hiệu lực đề nghị 12 giờ, giữ chỗ 15 phút, trần 3 đầu ra/ngày, khoảng trống 0/15 phút: toàn bộ là [Đ].
- Hạn làm rõ không dài hơn hạn phản hồi (xem sổ quyết định mục Q-03).
- Có giữ `localStorage` cho các vòng dùng thử tiếp theo không.

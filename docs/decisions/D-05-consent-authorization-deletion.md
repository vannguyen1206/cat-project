# D-05 Mô hình quyền, đồng ý và xóa dữ liệu

**Trạng thái:** Đã quyết định
**Ngày:** 2026-12-20
**Chốt:** 2026-12-20 bởi vannguyen1206 (phản hồi Design vòng 1)
**Ảnh hưởng:** REQ-09, 14, 18, 23, 26, 45, 50, 51; CON-03, 04, 11, 12; `design/data.md`
**Nghiên cứu:** RS-01 mục 3 và 4

## Câu hỏi
Làm sao để mọi nơi (AI, chuyên gia, cộng đồng, tìm kiếm, sao lưu) đều tôn trọng quyền và xóa mà không phải nhớ từng chỗ.

## Các phương án
### A. Một "cổng chính sách" duy nhất trong mã + bảng đồng ý theo mục đích + nhật ký sự kiện xóa và thu hồi nằm ngoài CSDL, phát lại khi khôi phục sao lưu (khuyến nghị)
- Tốt: mọi truy cập nội dung riêng đi qua một hàm kiểm tra; thu hồi có hiệu lực ngay; khi khôi phục sao lưu cũ, nhật ký sự kiện nằm **ngoài** CSDL được phát lại nên dữ liệu đã xóa không sống lại (sổ xóa nằm trong chính CSDL sẽ bị lùi cùng bản phục hồi nên không đủ); sao lưu tự hết hạn trong 7 ngày (nhỏ hơn 30 ngày của CON-04).
- Xấu: phải kỷ luật, mọi truy vấn qua cổng; thêm công cho nhật ký ngoài CSDL, phát lại và diễn tập khôi phục (delivery.md mục 3).
### B. Kiểm tra quyền rải rác ở từng tính năng
- Xấu: dễ sót một chỗ; không chứng minh được. **Loại.**

## Khuyến nghị của AI
A, cộng với chính sách ở mức CSDL (RLS) cho các bảng nhạy cảm nhất (Tâm sự, ghi chú, tin nhắn AI) như lớp bảo vệ thứ hai.

## Quyết định
Chọn phương án A. Cổng quyền tập trung và lớp kiểm soát CSDL, với cơ chế khôi phục sửa lại. Cơ chế khôi phục đã sửa: sổ xóa trong cùng CSDL cũng bị lùi khi khôi phục, nên nguồn sự thật cho xóa, thu hồi quyền, thu hẹp phạm vi và khóa truy cập là một **nhật ký sự kiện chỉ-thêm nằm ngoài CSDL**, có số thứ tự và chuỗi băm, với mốc đối soát; thiếu bằng chứng thì giữ cách ly (data.md mục 8.1). Giới hạn: chưa duyệt ngoại lệ lưu giữ hay xử lý dữ liệu thật.

## Điều ta chấp nhận
Khôi phục sự cố chậm hơn vì phải phát lại nhật ký sự kiện bền vững; sao lưu không thể xóa từng dòng nên dựa vào hết hạn tự nhiên (7 ngày) và nhật ký sự kiện bền vững ngoài CSDL; hạn `purge` nội bộ ≤ N+23 để bản sao cuối hết hạn trong 30 ngày.

# D-03 Bộ tính toán: Chiêm tinh học và Thần số học

**Trạng thái:** Đã quyết định
**Ngày:** 2026-12-20
**Chốt:** 2026-12-20 bởi vannguyen1206 (phản hồi Design vòng 1)
**Ảnh hưởng:** REQ-03, 21, 22, 40, 41; CON-06; `design/ai-and-calc.md` mục 5
**Nghiên cứu:** RS-01 mục 1 và 2

## Câu hỏi
Dùng thư viện nào để tính vị trí hành tinh, góc mọc và nhà; quy ước nào cho Thần số học; giấy phép có cho dùng thương mại không.

## Các phương án (Chiêm tinh học)
### A. Swiss Ephemeris, giấy phép chuyên nghiệp
- Tốt: chuẩn ngành, nhiều hệ nhà, ít công tự cài (tiết kiệm khoảng 3 ngày công).
- Xấu: 700 CHF (hiệu lực 6 năm) cần PO duyệt chi; nếu chọn AGPL thì buộc mở mã nguồn cả sản phẩm, không phù hợp.
### B. Astronomy Engine (miễn phí, giấy phép cần xác nhận lại ở LICENSE) + tự cài góc mọc, MC, hệ nhà, điểm giao Mặt Trăng (khuyến nghị)
- Tốt: 0 chi phí, ±1 phút cung đủ cho cung, nhà và góc chiếu; kiểm được bằng số liệu công khai (JPL Horizons).
- Xấu: thêm khoảng 3 ngày công; MVP chỉ hỗ trợ hệ nhà đã kiểm chứng (Cung nguyên (Whole Sign) và Bằng nhau (Equal); Placidus làm sau khi kiểm chứng xong); không có tiểu hành tinh.
### C. Gọi dịch vụ tính lá số bên ngoài
- Xấu: gửi ngày giờ sinh ra ngoài (trái CON-12), phụ thuộc và có thể tốn phí. **Loại.**

## Thần số học
Không có thư viện cần thiết: là phép toán nhỏ. Quy ước đề xuất (cần PO hoặc chuyên gia xác nhận vì REQ-22 buộc ghi rõ phương pháp): hệ Pythagoras; chữ cái theo bảng 1–9; tên tiếng Việt chuẩn hóa NFD, bỏ dấu, "Đ" thành "D"; số chủ đạo 11, 22, 33 được giữ không rút gọn ở các chỉ số chính; chỉ số trong MVP: Số chủ đạo (đường đời), Sứ mệnh (tên), Linh hồn (nguyên âm), Nhân cách (phụ âm), Ngày sinh. Chữ "Y" tính phụ âm trừ khi đứng sau hoặc giữa các phụ âm và không có nguyên âm lân cận (quy tắc ghi trong tài liệu phương pháp). Hệ Chaldean không đưa vào MVP.

## Khuyến nghị của AI
B cho chiêm tinh, kèm bộ vector kiểm chứng (mục 5.4 của `ai-and-calc.md`); giữ A làm phương án nâng cấp có chi phí 700 CHF nếu bộ kiểm chứng không đạt hoặc PO muốn Placidus/Koch sớm. Thần số học theo quy ước trên, chờ xác nhận.

## Quyết định
Chọn phương án B để kiểm chứng Astronomy Engine cùng phần tự tính; chưa mua Swiss Ephemeris. Giới hạn: chốt phương pháp và phiên bản; kiểm tra giấy phép mã và dữ liệu trước khi tích hợp. Phân biệt giờ không tồn tại (khoảng trống khi chuyển giờ mùa hè: yêu cầu sửa hoặc tính phần độc lập với giờ) với giờ lặp (hai mốc UTC khác nhau: cho người dùng chọn giữa hai mốc có độ lệch UTC ghi rõ). Thần số học: Pythagoras làm quy ước thử, giữ 11/22/33 theo bước tính được ghi rõ, chuẩn hóa dấu tiếng Việt, Đ/đ, khoảng trắng và tên ghép; hai người tính mẫu độc lập trước khi nghiệm thu phương pháp. Chưa đưa bộ tính ra dùng thật khi thiếu đối chiếu độc lập.

## Điều ta chấp nhận
Có thể chênh vài phút cung so với phần mềm thương mại ở hành tinh nhanh; hệ nhà bị giới hạn trong pilot; hai quy ước (Thần số học, hệ nhà mặc định) là lựa chọn phương pháp cần ghi trên mỗi kết quả (REQ-22).

## Phụ lục bản nháp (CH-02, chưa duyệt): cấu hình pilot theo phương pháp
**Trạng thái phụ lục:** Bản nháp. Không thay quyết định đã chốt ở trên; chỉ ghi lại cấu hình để người dùng chọn.
| Bộ môn | Tùy chọn | Giá trị pilot | Ghi chú |
|---|---|---|---|
| Chiêm tinh | Hoàng đạo | Nhiệt đới (cố định, không cho chọn) | Hoàng đạo sao chưa đưa vào pilot |
| Chiêm tinh | Hệ nhà | **Cung nguyên (Whole Sign)** hoặc **Nhà bằng nhau (Equal, từ điểm Mọc)**; người dùng chọn khi đủ giờ và nơi sinh | Hai tùy chọn trong một cấu hình, không phải hai trường phái. Placidus chưa đưa vào. Mặc định gợi ý: Cung nguyên, chờ chuyên gia xác nhận |
| Chiêm tinh | Thiếu giờ | Không tính Cung Mọc, MC, nhà; không hỏi hệ nhà | Hỏi lại khi người dùng bổ sung giờ |
| Thần số học | Quy ước | Pythagoras (một cách duy nhất); hiển thị "CAT hiện hỗ trợ" | Trường phái thứ hai chưa đưa vào |
Cấu hình mới (hoàng đạo sao, Placidus, trường phái Thần số học khác) chỉ bật khi có nguồn, quy tắc, bộ mẫu và kiểm chứng. Cổng tương thích: nguồn kho tri thức và chuyên gia có nhãn phương pháp; khi khác phương pháp của kết quả thì nêu khác biệt, không tự đổi (CH-02).

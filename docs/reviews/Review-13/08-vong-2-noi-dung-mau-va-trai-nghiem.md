# Review 13 · Vòng 2: nội dung mẫu có nhãn, tương tác và trải nghiệm

**Ngày:** 2026-12-22. **Người làm:** AI. **Trạng thái:** bản nháp, không phải phê duyệt của PO. Phạm vi do điều phối viên chọn (không phải PO duyệt): thêm nội dung mẫu có nhãn, không đụng nội dung đã duyệt.

## 1. Đã làm
- **Kho nội dung mẫu** (`js/kho-mau.js`): 4 chủ đề (hệ nhà, Cung Mọc/Thiên Đỉnh, thần số học, giấc ngủ). Mọi câu trả lời lấy từ kho đều ghi "Nội dung mẫu, chưa được người có chuyên môn duyệt", kể cả khi lưu vào ghi chú. Kho **không phải** kiến thức đã duyệt, không liên quan Golden Dataset hay bài nhóm A, không dùng để công bố.
- **AI giả bám hội thoại:** trả lời đúng chủ đề (ví dụ hệ nhà), nối tiếp lượt trước, có nhánh con (ví dụ "Cung Mọc gần cuối cung thì sao?"); khi người dùng đã chọn nguồn thì vẫn dùng nguồn và chỉ nối thêm ý mẫu.
- **Cộng đồng:** bài về chủ đề trong kho nhận hai phản hồi mẫu đúng chủ đề (có nhãn chưa duyệt).
- **Khám phá:** ba câu hỏi gợi ý bấm vào là điền sẵn câu hỏi trong phiên mới, chưa gửi.
- **Hồ sơ:** khối "Hành trình của bạn" (6 việc gần nhất: lá số, ghi chú, phiên Hỏi AI có trả lời, yêu cầu chuyên gia), chỉ riêng chủ tài khoản.
- Từ rà độc lập: dấu hiệu khủng hoảng (ví dụ "không muốn sống") không vào kho: AI trả lời bằng lối an toàn **giữ chỗ** và không tự đăng phản hồi mẫu; từ khóa chặt hơn (không khớp "cung nguyên nhân", "MC đám cưới", "đỉnh nhà bị dột"…); nội dung giấc ngủ làm mềm, đưa khuyến nghị hỏi chuyên môn lên trước; nút "Bỏ nguồn này khỏi phiên" cho nguồn đã chết; chặn tạo phiên rỗng lặp lại; `ai-save` kiểm chủ phiên.

## 2. Giới hạn cần PO biết
- Lời hỗ trợ khẩn cấp là **chỗ giữ chỗ**, không có số điện thoại hay nội dung chuyên môn (Q-14 vẫn chờ người có chuyên môn). Bộ lọc khủng hoảng là danh sách từ khóa đơn giản, có thể bỏ sót nhiều cách nói.
- Phần "chiều sâu chuyên môn" mới chỉ là 4 đoạn mẫu do AI soạn; chưa ai có chuyên môn đọc. Đánh giá giá trị luận giải thật cần nội dung do người có chuyên môn cung cấp hoặc duyệt.
- Thay đổi giao diện vòng này nhỏ (hero Khám phá, Hành trình). Phần "bản sắc thương hiệu, cảm xúc" PO nêu chưa được làm; cần hướng thiết kế (màu, hình ảnh, giọng chữ) do PO chọn trước khi đổi diện mạo.
- Thuật ngữ: kho viết "Cung Mọc (còn gọi Điểm Mọc, ASC)", màn lá số còn dùng cả hai tên; chưa thống nhất toàn bản mẫu.

## 3. Kiểm
- `j8.cjs` có thêm R-33 (3 ca) và R-34 (1 ca lớn). Toàn bộ: 86 kiểm tra trình duyệt, 35 đặt lịch, 24 + 480 thiên văn, design-check ĐẠT.
- Rà độc lập (AI) vòng 2: 1 Nặng, 4 Trung bình, 4 Nhẹ; đã sửa hết trừ: "Hành trình" hiện mốc tương lai khi đẩy đồng hồ trong Khu thử nghiệm (đã lọc mốc tương lai) — coi như đã xử lý.

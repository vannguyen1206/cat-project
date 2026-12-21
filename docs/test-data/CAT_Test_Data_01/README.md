# CAT | Giao Agent bộ dữ liệu thử 01

Dùng trong môi trường thử cô lập, không nạp vào kho thật hoặc gửi nhà cung cấp AI. Giữ nguyên thẩm quyền phê duyệt ở phản hồi vòng 4. Đây là dữ liệu thử và đáp án tham chiếu. Không coi ví dụ giả là tài liệu đã được chuyên gia duyệt.

## Việc làm ngay

1. Chạy python3 check.py với Python 3.9+ có dữ liệu múi giờ IANA. Lệnh chỉ kiểm tra tính nhất quán của bộ dữ liệu. Không ghi CAT đạt từ lệnh này.
2. Đọc fixtures.json làm trạng thái gốc cho từng ca F01.json. Ánh xạ tên trường và mã giả sang đặc tả hiện hành. Mỗi ca độc lập, đặt lại dữ liệu trước ca tiếp theo. Với liên kết, đặt đúng chủ đề và phạm vi lúc dựng theo renderedId, renderedScope rồi thay đổi thành currentId, currentScope trước khi bấm. Không dùng dữ liệu trình duyệt để cấp quyền.
3. Ưu tiên F01-04 và F01-05 cho R-02 #17. Cùng khách, bài kb-002, chủ đề 2 và phạm vi hiện tại là Thành viên. Ca 04 đã hiển thị lời mời đăng nhập nên trả login. Ca 05 từng hiện nút mở công khai nên trả unavailable tại S-28. Thử thêm F01-06/07 và đăng nhập đổi quyền F01-16. Ca tích hợp chưa có tính năng nhận phải ghi rõ chờ ở đâu. Giữ số ca gốc của dự án.
4. Đọc LS.json cho luồng lập lá số, dữ liệu giờ địa phương dùng ngày ISO. ID LS-xx trong file dữ liệu là số thứ tự nội bộ bộ thử. Khi báo cáo ghi TESTDATA/LS-xx và đối chiếu trường reference với mã nghiệm thu dự án để tránh nhầm. Các mã cr-1 và cr-2 là hai kết quả giả của cùng một đầu vào. Dùng bản mẫu khi chưa có phần mềm, ghi tách kết quả.
5. Dùng house-vectors.json kiểm riêng bước chia nhà với kinh độ giả lập tính bằng độ trong [0,360). Theo quy ước thử, đầu mút thuộc nhà mới. Whole Sign bắt đầu nhà 1 từ đầu cung chứa điểm Mọc, Equal bắt đầu từ chính điểm Mọc, mỗi nhà rộng 30°. Bộ này không chứng minh tính đúng vị trí thiên thể hay điểm Mọc từ dữ liệu sinh.
6. CAT_Knowledge_Seed.json là tài sản cũ, 28 ý định và 44 ca thử nháp. Đối chiếu phân loại giữ, sửa, hoãn trong RS-02. Không tính vào 50 ca mới. Không tự đưa vào kho được duyệt.

## Trả kết quả

Dùng results.csv làm sổ theo dõi. Ghi riêng bản mẫu và phần mềm, phiên bản, kết quả thực tế, bằng chứng, người chạy. Ca chưa chạy giữ NOT RUN. Không đổi đáp án theo đầu ra CAT. Nếu lệch, nêu rõ là lỗi tài liệu, dữ liệu hay phần mềm. Bộ này không thay thế LS-01..12, VIS, kiểm thử bảo mật, bộ 50 ca chất lượng AI hoặc mẫu chuyên môn độc lập.

Bước kế tiếp là kiểm lại độc lập #17 trên đặc tả đúng phiên bản. Chỉ lập kế hoạch F-01 khi đạt điều kiện phê duyệt. Chưa cho phép build nghiệp vụ, commit, push, chi phí hay dữ liệu thật.

# Quyết định cần PO, vòng 5 (gộp một chỗ, tối đa năm câu)

**Trạng thái:** đề xuất của Agent, chờ PO. Không câu nào thay đổi phạm vi pilot, ngân sách hay hạn mức. Mỗi câu có khuyến nghị; Agent đã soạn F-02 theo khuyến nghị và đánh dấu phần phụ thuộc là tham số, nên PO đổi lựa chọn thì chỉ sửa đúng phần đó.

## Q1. Khi phiên hết lúc người dùng đang gõ nội dung riêng, chữ đang gõ xử lý thế nào?
| Phương án | Hệ quả |
|---|---|
| **A. Giữ trong trang đang mở, không lưu ở đâu khác (khuyến nghị)** | đăng nhập lại cùng tài khoản thì chữ còn; đóng trang thì mất; không có bản sao riêng tư nằm ở máy chủ hay trình duyệt; màn hết phiên không hiện chữ |
| B. Không giữ gì | an toàn nhất, nhưng người dùng mất công gõ |
| C. Lưu trong trình duyệt 30 phút | không mất khi đóng trang, nhưng chữ riêng tư nằm lại ở máy dùng chung và cần thêm dòng danh mục dữ liệu |
Lý do khuyến nghị: cân bằng giữa không mất công và CON-03 (riêng tư mặc định). Trường hợp đổi tài khoản: chữ luôn bị xóa.

## Q2. Bộ tham số thời gian và độ dài (duyệt cả bộ hoặc sửa từng giá trị)
Mật khẩu tối thiểu **10** ký tự; liên kết xác nhận email **24 giờ**; liên kết đặt lại mật khẩu **60 phút**; gửi lại cách nhau **60 giây**, tối đa **5 thư mỗi loại mỗi email trong 24 giờ**; sai mật khẩu **5 lần trong 15 phút** thì chờ **15 phút**; phiên hết sau **24 giờ không hoạt động** hoặc **7 ngày** từ lúc đăng nhập; tài khoản chờ xác nhận xóa sau **7 ngày**; đích quay lại giữ **24 giờ**; tên hiển thị **2 đến 40** ký tự.
Khuyến nghị: duyệt cả bộ. Giá trị chặt hơn tăng an toàn nhưng tăng người bỏ dở; nới hơn thì ngược lại. Không giá trị nào tốn tiền.

## Q3. Chống đoán mật khẩu mà không để người lạ khóa tài khoản của người khác
| Phương án | Hệ quả |
|---|---|
| **A. Sau 5 lần sai chờ 15 phút, nhưng chủ vẫn vào được bằng đặt lại mật khẩu qua email; chủ nhận thư cảnh báo (khuyến nghị)** | người lạ làm chậm được; **rủi ro còn lại:** nếu kẻ đó dùng hết 5 thư đặt lại trong 24 giờ thì chủ tạm thời không nhận được thư mới (tối đa tới hết cửa sổ trượt 24 giờ), nên không thể nói "không bao giờ khóa chủ"; cần giới hạn theo người yêu cầu do Dev làm (F-02 #35, chưa chứng minh) |
| B. Chờ cứng 15 phút, không ngoại lệ | đơn giản, nhưng ai cũng có thể giữ tài khoản người khác ở trạng thái chờ liên tục |
| C. Chờ tăng dần (15 phút, 1 giờ, 4 giờ) | chặn tốt hơn nhưng phức tạp, cần thêm ca kiểm |

## Q4. Gói quy tắc do Agent đề xuất (P1 đến P10) và chữ thẻ quyền
Danh sách P1..P10 ở mục "Quy tắc đề xuất chờ PO" của F-02: mật khẩu đặt ở bước xác nhận email; xác nhận không tự đăng nhập; phản hồi trung tính khi email đã có; đăng xuất và đổi tài khoản xóa chữ đang soạn; hai thư mới (mật khẩu đã đổi, nhiều lần sai); hỏi lại khi chính sách đổi bản; đích do hệ thống cấp, bỏ qua `next`. Kèm chữ trên bốn phần của S-24 (nêu nhà cung cấp AI bên ngoài, hệ quả thu hồi, bản sao ngoài Internet không thu lại được) và đề xuất bổ sung bảy màn vào ux.md.
Khuyến nghị: duyệt cả gói. Nếu PO bỏ P1 thì cần mô tả cách chống chiếm tài khoản khác. Cần **luật sư hoặc người có thẩm quyền xem chữ về nhà cung cấp AI bên ngoài** trước khi dùng dữ liệu thật (Agent không đưa ý kiến pháp lý).

## Q5. Gói tham số và quy tắc đề xuất của F-03 đến F-08 (duyệt cả gói hoặc bỏ từng mục)
Các mục dưới đây là **đề xuất của Agent**, không có trong yêu cầu đã duyệt; mỗi mục có mặc định để PO duyệt nhanh:
1. **Tìm kiếm Cộng đồng trong MVP:** mặc định **không có**. Có thì thêm điều kiện kiểm lộ (F-03).
2. **Tham số đọc:** 20 chủ đề mỗi trang, 50 phản hồi mỗi trang, 2 giây tra quyền, thu hẹp có hiệu lực không quá 30 giây ở lần gọi kế tiếp (F-03); độ dài tiêu đề 5 đến 120, câu hỏi 10 đến 5000 (F-04); lời tự viết ghi chú 5000, tối đa 200 ghi chú (F-05); câu hỏi AI 2000 ký tự, 6 lượt gần nhất của phiên cho hỏi tiếp, đặt lại lượt lúc 00:00 giờ Việt Nam, quá 30 giây coi là lỗi (F-06).
3. **Sửa mục đang công khai (F-04):** nhánh A (mặc định): bản cũ ẩn khỏi Internet cho tới khi xác nhận lại; nhánh B: bản cũ vẫn hiện, bản sửa chờ xác nhận.
4. **Nội dung có dấu hiệu đáng lo (F-04, F-06):** mặc định: vẫn cho đăng sau khi thấy hỗ trợ khẩn cấp nhưng chỉ ở phạm vi Thành viên CAT trong lần gửi đó, không chọn Internet.
5. **Kho tri thức (F-07):** người duyệt khác người nhập (nếu pilot chỉ một quản trị viên thì duyệt sau 24 giờ và ghi "tự duyệt"); nhãn phương pháp bắt buộc trên bài chiêm tinh và thần số học; chữ khoảng trống tối đa 80 ký tự, danh sách loại đóng.
6. **Lập lá số (F-08):** thời hạn lưu: tới khi người dùng xóa; danh sách hành tinh Mặt Trời đến Diêm Vương; điểm giao Mặt Trăng và góc chiếu **chưa đưa vào pilot** trừ khi PO yêu cầu; các quy tắc chuyên môn CH-02 (chữ Y, 11/22/33, nhãn "giúp tôi chọn", mã `cr-NNNNNN`) vẫn chờ PO và xác nhận chuyên môn độc lập, hiển thị "quy tắc thử nghiệm" tới lúc đó.
7. **Tham số F-09..F-14 (đề xuất):** nhật ký Tâm sự 10000 ký tự; hạn lời mời chuyên gia 7 ngày; hồ sơ chuyên gia 2000 ký tự; khách không báo cáo được nội dung (chỉ thành viên); lý do báo cáo 10 đến 500 ký tự; chữ xác nhận xóa tài khoản "XÓA"; hạn mức đổi hiệu lực từ ngày kế (giờ Việt Nam).
Khuyến nghị: duyệt cả gói với mặc định trên. Hệ quả nếu không duyệt: Dev cần giá trị khác trước khi tính công, các điều kiện có tham số trong ngoặc vuông giữ NOT RUN. Không mục nào tốn tiền hay dùng dữ liệu thật. Mục 4 và mục 6 cần người có thẩm quyền xem trước khi dùng với người dùng thật.

## Không cần PO quyết (đã nằm trong quyết định cũ)
Giữ phạm vi pilot; ngân sách 35 + 15 USD; 10 lượt AI mỗi ngày; cảnh báo 50/75/90%; CON-13 chỉ tự khai; REQ-48 hoãn (thẻ "kho tri thức" ẩn).

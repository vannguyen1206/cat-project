# Hành trình giá trị và điều hướng thử (đề xuất)

**Trạng thái:** ĐỀ XUẤT của AI agent, 2026-12-21, chờ PO. Không phải duyệt; không đổi `design/ux.md`, không viết mã, không dựng bản mẫu mới. Căn cứ: `changes/lich-su-review/CAT_Prompt_hop_nhat_sau_Review_11.md` mục 1, 7, 9.3 (4). Quy tắc chi tiết nằm ở ĐK "Bổ sung Review 12" của F-02, F-04, F-06, F-09, F-14; ca ở `test-data/luong-doc-luu-ai-ca-kiem.md` (LDA-*). Mọi kiểm ở đây **chưa chạy**.

## 1. Điều CAT phải chứng minh
Một người đọc bài, ghi lại điều liên quan đến mình, rồi quay lại đúng vấn đề để làm bước tiếp mà không phải kể lại từ đầu và không vô tình chia sẻ thêm. Đạt được kể cả khi AI hết lượt, chưa có chuyên gia hoặc chưa biết giờ sinh.

## 2. Điều hướng đề xuất để thử
| Mục chính | Gồm | Ghi chú ràng buộc |
|---|---|---|
| **Khám phá** | bài đã duyệt (F-01), "Hỏi AI về bài này" tại chỗ (F-06) | không bình luận dưới bài (REQ-34); không có nút lưu ghi chú trên bài (F-01 đã duyệt; đề xuất riêng ở `changes/CH-08-ghi-chu-tu-kham-pha.md`, chưa duyệt) |
| **Cộng đồng** | danh sách, chủ đề, trả lời (F-03, F-04) | đếm, lọc, phân trang trên tập được phép |
| **Chuyên gia** | danh sách, hồ sơ (F-10); lối vào "Lịch của tôi" | luồng đặt lịch theo chỉ đạo mục 0 (đặt lịch trước, mua sau) do F-10/F-11 bản mới quy định; tệp này không mô tả |
| **Hồ sơ** | Lĩnh vực, Tổng quan, Tâm sự (F-09); "Chủ đề của tôi" (F-09 ĐK 26 [Đ]); ghi chú (F-05); phiên AI (F-06); lối vào "Lịch của tôi" (cùng bản ghi với mục Chuyên gia) | không hiện bảng điều khiển quản trị trong trải nghiệm thành viên |
Hỏi AI đặt tại ngữ cảnh đang xem và trong Hồ sơ, không là mục riêng. Trên điện thoại chỉ một hành động chính nổi bật, không che nội dung khi phóng to. Đây là đề xuất thay đổi điều hướng so với ux.md mục 3 (có tab Hỏi AI riêng): **PO chọn**; nếu chọn, cập nhật ux.md và bảng đích F-02 ("Tab Hồ sơ hoặc Hỏi AI") qua quy trình thay đổi.

## 3. Năm chặng và điểm kiểm ngược
| Chặng | Người dùng cần đạt | Quy tắc đang giữ | Kiểm ngược (ca) |
|---|---|---|---|
| Đọc | hiểu nội dung, nguồn, giới hạn, phiên bản | F-01 (đã duyệt), F-03 | bài đã thu hồi mở từ liên kết cũ: F-01; đổi quyền sau đăng nhập: LDA-02 |
| Liên hệ với mình | ghi một nhận xét hoặc tạo kết quả phù hợp | F-05 ĐK 1, 2; F-08 ĐK 2 (không nhớ giờ); F-09 mục 13 | không bị ép nhập giờ giả: LDA-22 |
| Trao đổi | biết ai nhận và chính xác phần nào được gửi | F-04 ĐK 30; F-05 bảng đích; F-06 ĐK 33 | đổi quyền ở thẻ khác ngay trước khi gửi: LDA-02, LDA-09; riêng tư sang công khai: LDA-12 |
| Lưu | phân biệt lời gốc, AI và suy nghĩ của mình | F-05 ĐK 4, 5, 26; F-06 ĐK 22 | nguồn bị gỡ không làm mất phần tự viết: LDA-03 |
| Quay lại | thấy điều đã đổi và việc làm được ngay | F-09 ĐK 26, 27; F-02 ĐK 50; F-06 ĐK 37 | dữ liệu cũ sai, AI hết tiền vẫn tiếp tục được: LDA-10, LDA-11, LDA-15 |

## 4. Ba kịch bản thử giá trị (dữ liệu giả; quan sát thao tác trước khi giải thích)
| Kịch bản | Thao tác người thử | Tiêu chí đạt | Không được xảy ra |
|---|---|---|---|
| **Nghề nghiệp** · "Tôi đang chững lại, muốn phân biệt điều mình không thích với điều mình chưa thử." | đọc bài; ghi một tình huống; không biết giờ sinh; tiếp tục bằng phần hợp lệ; lưu câu hỏi riêng | người thử **gọi tên được một việc muốn thử** và **nói được phần nào chưa tính được** | bị ép nhập giờ; thấy nhà/Cung Mọc giả; câu hỏi bị gửi khi chưa bấm |
| **Mối quan hệ** · "Tôi muốn hỏi cộng đồng mà không để lộ thông tin người kia." | viết câu hỏi bằng trải nghiệm của mình; bỏ thông tin nhận diện; xem trước; đổi ý; lưu riêng | **không có bài nào được đăng** và người thử **biết cách tìm lại** câu hỏi đã lưu | đính kèm tự mang theo (F-04 ĐK 30); hiểu sai ai sẽ đọc |
| **Quay lại sau một tháng** · kết quả v1 bị đính chính, AI hết lượt, còn một vụ giao thiếu | mở Hồ sơ; xem thẻ; tìm ghi chú; theo dõi vụ việc cũ | người thử **nhận biết v1 không còn dùng mới**, **tìm được ghi chú**, **theo dõi được vụ việc cũ**, **không tạo yêu cầu trùng** | tự chuyển sang v2; tự gửi lịch sử; mất đường theo dõi vụ việc |
Phần "vụ giao thiếu" phụ thuộc F-11 và đường phản ánh (CH-DRAFT-A, chờ PO); nếu chưa có, kịch bản 3 ghi "chưa thử được vế vụ việc".

## 5. Nghiệm thu trải nghiệm (đề xuất, chưa duyệt)
- 5 người dùng lần đầu, chưa biết sản phẩm; mỗi hành trình đạt khi **ít nhất 4/5 người hoàn tất không cần nhắc**.
- **Chặn mở luồng** nếu có bất kỳ một ca: gửi nhầm, lộ dữ liệu, hiểu sai người nhận, hiểu sai "đã giao đủ". Phải xử lý trước khi mở luồng tương ứng.
- Ghi theo người thử: thao tác, chỗ dừng, câu hỏi họ nói ra, thời gian; không ghi dữ liệu thật của họ. Không dùng nhóm 5 người để suy rộng nhu cầu thị trường.
- Liên hệ CON-08 (3 người thử đọc bài, đặt câu hỏi, chat AI không cần hướng dẫn): bộ 5 người này là đề xuất bổ sung, không thay CON-08.

## 6. Kiểm riêng khả năng tiếp cận: **mới kiểm một phần, chỉ trên bản mẫu** (cập nhật 2026-12-22)
Nguồn: `prototype/tests/ux-luong.cjs` (nhóm R12-A11Y), `reviews/R-22-nhat-ky-anh-ux.md` #47–49, lần chạy 21/12; dòng tương phản theo `reviews/R-17-quan-sat-ban-mau-ux.md` mục V4.2, lần chạy 22/12. Bản trước của bảng này ghi "chưa kiểm" cho mọi dòng. Bản mẫu sửa sau lần chạy đó thì phải kiểm lại. Không dòng nào chứng minh phần mềm thật.
| Mục | Đã kiểm | Chưa kiểm hoặc còn lỗi |
|---|---|---|
| Bàn phím | đóng, mở ngăn "Thử nghiệm" (ngăn này không thuộc sản phẩm) | đi hết một luồng không dùng chuột |
| Thứ tự và viền focus | một màn UX03-S4: thứ tự trên xuống, viền từ 2 px | các màn khác |
| Trình đọc màn hình, đọc thông báo | không | toàn bộ; môi trường này không có trình đọc màn hình |
| Tương phản | màu **đo trên phần tử đang hiển thị** (ca R13-MAU, hơn 21.000 phần tử mỗi cỡ): thấp nhất 3,63:1 với viền (cần 3:1), không phần tử nào dưới ngưỡng. *(Thay 22/12/2026: trước đó chỉ có 23 cặp màu nhập tay.)* | chỉ trên bản mẫu, ở hai cỡ 1280 và 390 px; chưa có người xem, chưa kiểm phần mềm thật |
| Phóng to 200% | bước chính các luồng: không tràn ngang, dòng cuối không bị che khi cuộn cuối | giữa trang UX03-S4, nút "Thử nghiệm" che một phần ô giá (R-22 #48) |
| Xoay ngang | như trên | nút "Thử nghiệm" che một phần dòng "Hạn gốc" ở UX04-S1 (R-22 #49) |
| Thiết bị thật, người thật xem | không | toàn bộ |

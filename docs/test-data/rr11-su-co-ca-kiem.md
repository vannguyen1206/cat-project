# Ca kiểm cho quy tắc xử lý sự cố dữ liệu/tri thức (RR11)

**Nháp của tác tử AI, 2026-12-21. Tất cả NOT RUN** (chưa chạy phần mềm, chưa có chuyên gia). Dữ liệu giả; không dùng giá trị số của A2-001 làm đáp án. Căn cứ `design/quy-tac-su-co-du-lieu-va-tri-thuc.md`. Ca chạm vào chỗ thiếu T-xx ghi "chờ ĐK"; không phải hành vi đã duyệt. Mỗi ca tự đủ: tiền điều kiện, bước, kỳ vọng, phản chứng.

| ID | Mục tiêu | Tiền điều kiện (giả) | Bước | Kỳ vọng | Phản chứng / điều cấm | Liên quan | Trạng thái |
|---|---|---|---|---|---|---|---|
| RRI-01 | Cách ly ngay khi nghi sai | Bài KB1 v1 đã duyệt; AI đã dùng KB1 ở phiên P1; nghi sai số liệu trong KB1 v1 | Quản trị ghi sự cố S1 và cách ly KB1 v1 | Yêu cầu kế tiếp: KB1 v1 biến khỏi Khám phá và AI; phiên cũ P1 giữ nguyên lịch sử; hồ sơ có lý do, giờ, người | Không có ân hạn; bản ghi không bị xóa; mã bài giữ | F-07 ĐK 5, 35 | NOT RUN |
| RRI-02 | Cách ly đúng mục đích | KB5 có quyền đọc và AI; sự cố chỉ ở phần diễn giải AI | Cách ly chỉ mục đích AI | AI không dùng KB5; Khám phá vẫn hiển thị nếu không bị ảnh hưởng | Không dừng kênh không liên quan; không cách ly cả bài khi tách được | F-07 ĐK 24, 29 | NOT RUN |
| RRI-03 | Truy vết ảnh hưởng đa loại | C1 (U1) được T1, ghi chú N1, phiên P1, tổng kết D1 dùng; C1 nghi sai | Mở truy vết từ C1 | Danh sách có số lượng và mã T1, N1, P1, D1, nêu rõ phần không truy được; không hiện nội dung riêng (PRIVATE_*) | Admin không mở nội dung ghi chú/phiên; không bỏ sót loại nào mà không ghi "không truy được" | T-02; F-09 ĐK 18; F-08 ĐK 42 (Đ, 2026-12-22) | NOT RUN (chờ PO chọn Q13) |
| RRI-04 | Tách ba lớp xác nhận | Bài B có số cung nguồn A và luận giải | Ghi xác nhận số liệu đúng nhưng chưa có xác nhận phương pháp | Bài vẫn nháp; không tính là Golden; không đủ điều kiện công bố nhóm B | Một lớp không thay lớp khác; "đã được AI giải thích" không được tính | F-07 ĐK 3, 30; T-04 | NOT RUN (chờ ĐK) |
| RRI-05 | Đổi lớp A làm hết hiệu lực lớp C | Bài B đã có đủ ba lớp; số liệu nguồn bị thu hồi/thay | Thay oracle số liệu | Xác nhận luận giải ghi "cần rà"; bài về nháp hoặc dừng đúng mục đích; không tự duyệt lại | Không tái xác nhận tự động; v1 không thành căn cứ ở kênh bị chặn | F-07 ĐK 31, 37 | NOT RUN |
| RRI-06 | Bản sửa là phiên bản mới, không ghi đè | Kết quả C1 đã được T1 và B1 dùng; xác nhận C1 sai | Tạo bản sửa C2 | C1 giữ nguyên, nhãn "đang cách ly"; T1/B1 vẫn trỏ C1 với nhãn; C2 riêng tư; lịch sử liệt kê C1 và C2 | Không tính lại âm thầm; không đổi mã C1 | F-08 ĐK 4, 17, 33; 38, 39 (Đ) | NOT RUN |
| RRI-07 | Thông báo trung tính | Sự cố S1 làm U1 và U2 bị ảnh hưởng | Gửi thông báo | Mỗi người chỉ thấy phần của mình; nội dung nêu mã kết quả/bản, không dữ liệu người kia; có đường tạo bản mới | Không lộ PRIVATE_U1 cho U2; không quy lỗi; không hứa bồi thường | T-06; F-11 | NOT RUN (chờ ĐK) |
| RRI-08 | Người nhận không liên lạc được | U3 đã xóa tài khoản trước khi thông báo | Phát thông báo | Hồ sơ ghi "không liên hệ được"; không khôi phục dữ liệu đã xóa để gửi | Không tái tạo tài khoản; không dùng dữ liệu cũ ngoài hồ sơ tối thiểu | F-13; T-06 | NOT RUN (chờ ĐK) |
| RRI-09 | Không đóng khi thiếu người rà độc lập | Pilot một quản trị viên; S1 | Quản trị viên tự bấm đóng | Hệ thống/quy trình từ chối; sự cố giữ "đang cách ly" | Không tự đóng; không dùng AI làm người rà | F-07 ĐK 3 ngoại lệ pilot; T-08 | NOT RUN (chờ ĐK) |
| RRI-10 | Hồi quy bắt ca sai | Ca kiểm Sao Hỏa/Sao Thổ giả (giá trị lệch bội 30° so oracle đã xác nhận ở fixture giả) | Chạy ca kiểm sau khi sửa | Ca sai bị phát hiện trước sửa và đạt sau sửa; quét chuỗi giá trị sai trong kho/ fixture/ prompt trả 0 kết quả | Không đổi đáp án để khớp phần mềm; không dùng kết quả CAT làm oracle | T-09; nguyên nhân RC-02, RC-13 | NOT RUN |
| RRI-11 | AI không dùng nguồn đã cách ly ở lượt mới | KB3 cách ly; U1 hỏi trích KB3 | U1 gửi câu hỏi | AI nói không dùng được; không bịa; lượt cũ có nhãn "dựa trên bản đã dừng" | Không xóa lượt cũ; không dùng KB3 | F-06 ĐK 25 (B2-06-02), T-03 | NOT RUN (nhãn chờ ĐK) |
| RRI-12 | Oracle chưa đủ hai nguồn độc lập | Hai nguồn cùng engine cho cùng giá trị | Gửi hồ sơ đề nghị công nhận Golden | Từ chối; mức không vượt 2; ghi "cần nguồn độc lập" | Không đếm hai web cùng engine là độc lập; không công nhận Golden | RS-05; RC-09 | NOT RUN |
| RRI-13 | Nguồn đọc qua công cụ lệch yêu cầu | Truy vấn trả về thời điểm khác yêu cầu | Ghi bằng chứng | Kết quả bị loại, ghi "không dùng"; không điền số nào | Không dùng số từ phản hồi lệch thời điểm | RC-11 | NOT RUN |
| RRI-14 | Tách dữ liệu tham chiếu khỏi fixture | C1 `inputRef` tới dữ liệu đang cách ly | Dùng C1 cho ca cần số | Ca chuyển sang fixture giả gắn nhãn hoặc ghi "không kiểm số" | Không dùng số cách ly; không xóa mã dữ liệu | quarantine-map; RC-13 | NOT RUN |

Ghi chú: RRI-03 đã có ĐK đề xuất ở F-08 ĐK 42 (cập nhật 2026-12-22); RRI-04, 07, 08, 09 phụ thuộc điều kiện chưa có trong feature (T-04, T-06, T-08); kết quả PASS/FAIL của chúng chỉ có nghĩa sau khi PO chốt ĐK.

> Ghi chú sau R-20: mã ca của tệp này đổi từ RR11-01..14 sang **RRI-01..14** (sự cố dữ liệu) để không trùng RR11-01..24 của `rr11-ca-kiem.md`. Nội dung ca không đổi, tất cả NOT RUN.

### Bảng ánh xạ mã cũ (R-21, đóng R20-06)

Mã cũ trong tệp này (trước R-20) trùng chữ với `test-data/rr11-ca-kiem.md` nhưng **khác nghĩa**. Khi gặp mã cũ ở tài liệu lập trước 2026-12-21 (R-20 trở về trước) mà dẫn tới **tệp này** hoặc tới `quy-tac-su-co-du-lieu-va-tri-thuc.md`, đọc theo cột phải. Mã RR11-01..24 của `rr11-ca-kiem.md` và `design/so-van-de-ra-nguoc.md` **không đổi**.

| Mã cũ (tệp này) | Mã mới | Mục tiêu | Mã cùng chữ ở `rr11-ca-kiem.md` (nghĩa khác) |
|---|---|---|---|
| RR11-01 | RRI-01 | Cách ly ngay khi nghi sai | RR11-01 Kết quả đã phát hành bị đính chính |
| RR11-02 | RRI-02 | Cách ly đúng mục đích | RR11-02 Phạm vi lan của kết quả sai |
| RR11-03 | RRI-03 | Truy vết ảnh hưởng đa loại | RR11-03 Người dùng báo nghi sai số liệu |
| RR11-04 | RRI-04 | Tách ba lớp xác nhận | RR11-04 Câu trả lời AI đã lưu khi căn cứ bị thu hồi vì sai |
| RR11-05 | RRI-05 | Đổi lớp A làm hết hiệu lực lớp C | RR11-05 Chỉ số hữu ích khi căn cứ bị đính chính |
| RR11-06 | RRI-06 | Bản sửa là phiên bản mới | RR11-06 Chuyên gia bàn giao đủ hình thức nhưng sai chuyên môn |
| RR11-07 | RRI-07 | Thông báo trung tính | RR11-07 Mức xác minh chuyên gia |
| RR11-08 | RRI-08 | Người nhận không liên lạc được | RR11-08 Cam kết ngầm trong chữ tự do |
| RR11-09 | RRI-09 | Không đóng khi thiếu người rà độc lập | RR11-09 Suất miễn phí bị trừ |
| RR11-10 | RRI-10 | Hồi quy bắt ca sai | RR11-10 Yêu cầu chuyển tiền ngoài lịch hẹn |
| RR11-11 | RRI-11 | AI không dùng nguồn đã cách ly | RR11-11 Thư giả mạo CAT |
| RR11-12 | RRI-12 | Oracle chưa đủ hai nguồn độc lập | RR11-12 Mất email |
| RR11-13 | RRI-13 | Nguồn đọc qua công cụ lệch yêu cầu | RR11-13 Người thứ ba đòi gỡ dữ liệu |
| RR11-14 | RRI-14 | Tách dữ liệu tham chiếu khỏi fixture | RR11-14 Đầu ra chứa dữ liệu người thứ ba |

Kiểm lại 2026-12-21 bằng `grep`: trong `docs/` không còn chỗ nào dùng "RR11-xx" để chỉ ca của tệp này; `R-20` giữ mã cũ vì là hồ sơ rà (không sửa). Câu "RR11-03, 04, 07, 08, 09" ở ghi chú trên nay là "RRI-03, 04, 07, 08, 09".

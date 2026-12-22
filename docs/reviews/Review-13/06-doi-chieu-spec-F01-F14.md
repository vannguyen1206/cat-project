# Review 13 · Đối chiếu bản mẫu CAT Studio với điều kiện hoàn thành F-01 đến F-14

**Ngày:** 2026-12-22. **Người làm:** AI (không phải rà soát của người). **Trạng thái:** bản nháp để PO xem, không phải phê duyệt.
**Cách làm:** đọc từng mục "Điều kiện hoàn thành" của F-01 đến F-14 (F-07 và F-08 xem ghi chú cuối), đối chiếu với hành vi thật của `prototype/cat-studio/` (chạy tự động, chạy thử bằng tay qua Playwright, mở ảnh chụp). Không sửa đặc tả cho khớp bản mẫu. Chỗ bản mẫu sai đặc tả đã sửa bản mẫu; chỗ bản mẫu cố ý khác hoặc đặc tả còn chờ PO thì liệt kê ở mục 3.

**Mức độ tin cậy:** đây là đối chiếu mức điều kiện, không phải theo từng mã ca con (F03-1a…). Cột "Kiểm" ghi bằng chứng: `jN` là ca tự động trong `tests/`, "tay" là tôi chạy thử và xem kết quả, "đọc mã" là chỉ đọc mã chứ chưa chạy riêng. Mọi điều kiện mức **[S]** (phần mềm thật, HTTP, tiêu đề phản hồi, bộ nhớ đệm, đồng thời thật) bản mẫu **không chứng minh được** và ghi "Ngoài bản mẫu".

**Ký hiệu:** K = khớp; M = khớp một phần; S = lệch, đã sửa vòng này; X = chưa mô phỏng; L = khác có chủ đích hoặc chờ PO; N = ngoài bản mẫu (cần phần mềm thật).

## 1. Tổng hợp (định tính, không đếm số điều kiện)

| Tính năng | Mức phủ của cat-studio | Ghi chú ngắn |
|---|---|---|
| F-01 | Thấp | Không có "bài đã duyệt", nút thảo luận liên kết bài-chủ đề, lỗi tải. Cố ý: không giả mạo duyệt chuyên môn |
| F-02 | Thấp–vừa | Đăng nhập giả; quay lại đúng đích, đổi tài khoản, hết phiên đã có; đăng ký email/mật khẩu, S-24 chưa có |
| F-03 | Vừa | Thiếu phạm vi Internet/Thành viên/Chỉ mình tôi (Q-13) |
| F-04 | Vừa | Cùng nguyên nhân: không có chọn phạm vi |
| F-05 | Cao | Gần đầy đủ phần [P] |
| F-06 | Cao | Vòng này bổ sung nhắc tham khảo, từ chối nhẹ, hữu ích; còn hỗ trợ khẩn cấp (chờ chuyên môn) |
| F-09 | Rất thấp | Không có Nhật ký, Tổng quan |
| F-10 | Vừa | Có hồ sơ và gói; không có mời, bật công khai, tạm ngưng bởi quản trị |
| F-11 | Cao | Phần sâu nhất; vòng này thêm phản đối 7 ngày và "Kết thúc không bàn giao" |
| F-12 | Không có | Không có luồng báo cáo/kiểm duyệt |
| F-13 | Thấp | Xóa từng mục có; xóa tài khoản không |
| F-14 | Thấp | Hết lượt và cờ ngân sách có; màn quản trị và số liệu chưa nối giao diện |

## 2. Bảng chi tiết (chỉ các điều kiện có hành vi trong bản mẫu hoặc vừa sửa; các điều kiện chỉ thuộc [S]/[B] xếp chung ở mục 2.x "Còn lại")

### F-01 Khám phá có nguồn (bản 3 đã duyệt, không sửa)
| ĐK | Kết quả | Kiểm | Ghi chú |
|---|---|---|---|
| 3 đích quay lại không nhận giá trị lạ | **S** | tay + j7 | Trước vòng này, `?ve=https://evil.example`, `//evil.example`, `javascript:…`, `#/../admin` được dùng làm đích sau đăng nhập (chỉ đổi phần sau `#`, không rời trang, nhưng sai đặc tả F-02 ĐK 16). Nay đích lạ bị bỏ, về Khám phá; đích hợp lệ (`#/ho-so`) giữ. Bản mẫu chưa có "linkToken" của máy chủ. |
| 7 khách bấm Hỏi AI → đăng nhập, về đúng chỗ, không gửi gì | K | j1, j3 | Công tắc "Hỏi AI về bài" của F-01 (mặc định tắt) không có trong bản mẫu: Hỏi AI luôn bật (L, xem 3). |
| 12 trang bài không có ô bình luận | K | tay | Trang bài chỉ có "Trích đoạn này để trao đổi". |
| 6 mã không tồn tại → trang trung tính | M | tay | Có trang trung tính "Không mở được trang này"; không có mã HTTP 404 (file), không có bài nháp, ngừng, thu hồi để so; tiêu đề chữ khác "Không tìm thấy" (nhẹ). |
| 1, 2, 4, 5, 8, 9, 10, 11, 13, 14, 15, 16, 17 | X/N | — | Bản mẫu chỉ có 3 bài mẫu ghi "chưa được ai duyệt": không có ngày cập nhật, người duyệt, bản nháp sửa sau, nối chủ đề thảo luận, lỗi tải "Thử lại", đo lường. Đây là lựa chọn có chủ đích: không dựng nhãn "Kiến thức đã duyệt" khi chưa có người duyệt (không giả mạo duyệt chuyên môn). |

### F-02 Tài khoản, đăng nhập, quay lại, đồng ý
Bản mẫu cố ý dùng **đăng nhập giả** (chọn Minh/Lan), không có đăng ký email, xác nhận, mật khẩu, khóa 5 lần, quên mật khẩu (ĐK 1–9, 11, 12, 29, 30 → X; kiểm ở `prototype/f02.html` của các vòng trước, không phải cat-studio).
| ĐK | Kết quả | Kiểm | Ghi chú |
|---|---|---|---|
| 10 đăng xuất xóa chữ chưa gửi, về Khám phá | K | j1, j7 R29-02 | Phần "thiết bị khác" thuộc [S]. |
| 15 khách bấm hành động → đăng nhập → về đúng đích, không tự làm | K | j1, j2 | Gồm trích dẫn, trả lời, hỏi AI, lưu ghi chú, đặt lịch. |
| 16 `next` lạ bị bỏ | **S** | j7 | Xem F-01 ĐK 3. |
| 20 A hết phiên, B đăng nhập: đích chung theo quyền B, nháp của A bỏ | K | j1 phản chứng, j7 R29-01 | |
| 27, 28 hết phiên khi đang soạn; đăng xuất ở thẻ khác chặn lưu | K | j1, j7 R-30 | Kể cả tab thứ hai đổi người. |
| 22–26 S-24 quyền theo mục đích, thu hồi, nội dung cũ | X/L | — | Bản mẫu thay bằng **xem trước từng lần gửi AI** (F-06) và quyền theo từng ghi chú; không có màn S-24 sáu nhóm. Chờ PO có muốn đưa S-24 vào bản mẫu không (Q-13). |
| 13, 14, 17, 18, 19, 21 | M/X | — | Các ca cổng khách/thành viên và đích thay đổi giữa chừng mới có một phần (bài bị gỡ → thông báo trung tính, j1). |

### F-03 Đọc Cộng đồng theo phạm vi
| ĐK | Kết quả | Kiểm | Ghi chú |
|---|---|---|---|
| 6 nhãn "Ý kiến cộng đồng" (CON-09), "Chuyên gia" do hệ thống gán | **S** (nhãn cộng đồng), M (chuyên gia) | j7 R-31, tay | Trước đây chỉ có chip "Công khai". Nay mỗi bài và bình luận có "Ý kiến cộng đồng". Phản hồi của chuyên gia trong Cộng đồng chưa mô phỏng (chuyên gia chỉ ở luồng đặt lịch). |
| 7 "Của bạn", người khác không có nút sửa/xóa | **S** + K | j7 | Chip "Của bạn" thêm vòng này; không sửa/xóa của người khác đã có (R29-01). |
| 10 khách bấm → S-27, đích đúng | K | j1 | |
| 11 tên hiển thị chứa HTML hiển thị như chữ | M | j7 R29-03 | Mọi chữ đi qua hàm thoát; kiểm trực tiếp chỉ ở tham số `tu` và nội dung bình luận. |
| 8 chủ đề bị gỡ giữa chừng → không rò chữ | M | j1 | Bài bị gỡ → thông báo trung tính. |
| 1–3, 5, 9, 12–14 phạm vi Internet/Thành viên/Chỉ mình tôi, số đếm theo người xem, chia trang 50 | **X/L** | — | **Khoảng trống lớn nhất của bản mẫu:** mọi bài trong cat-studio là "Công khai" cho thành viên, khách cũng đọc được, không có chọn phạm vi. Xem Q-13. |
| 4, 15 | N | — | Cần HTTP thật. |

### F-04 Đăng bài, trả lời, phạm vi
| ĐK | Kết quả | Kiểm | Ghi chú |
|---|---|---|---|
| 10 tiêu đề 5–120, nội dung ≥ 10, trắng bị chặn, báo đúng trường | **S** | j7 R-31 | Trước đây tiêu đề chỉ cần không trống. Nay báo "ít nhất 5 ký tự" và "tối đa 120". |
| 4 đăng lỗi giữ chữ đã soạn | M | j1, j2 | Gửi lỗi/gửi hai lần; không dựng lỗi máy chủ riêng cho đăng bài. |
| 8 sửa bản thay thế | M | j1 | Có bản sửa và mất trích dẫn; không có quy tắc "ẩn bản cũ khỏi Internet tới khi xác nhận lại" vì không có Internet. |
| 11 người khác không sửa/xóa | K | j7 R29-01 | |
| 12 hai tab cùng sửa | M | j7 R-30 | Có tab đổi người; chưa có báo xung đột phiên bản khi hai tab sửa cùng bài. |
| 1–3, 5–7 phạm vi Internet, cảnh báo bốn ý, xác nhận, thu hẹp/mở rộng | **X/L** | — | Cùng nguyên nhân với F-03 (Q-13). |
| 9 hỗ trợ khẩn cấp khi gửi nội dung đáng lo | **X (chờ chuyên môn)** | — | Danh sách cụm và lời hỗ trợ chưa được chuyên gia duyệt; không tự viết. Q-14. |

### F-05 Ghi chú, nguồn, mất nguồn
| ĐK | Kết quả | Kiểm | Ghi chú |
|---|---|---|---|
| 1, 3, 5, 6, 7, 8 | K | j1, j3, j4, P04/P08 | Lưu hai phần, sửa/xóa, nguồn thu hẹp ngừng hiện phần trích ngay, quay lại sau 7 ngày (đồng hồ giả), đích thiếu quyền chỉ gửi lời tự viết, khách bấm lưu → S-27. |
| 2, 4 quyền trích, 7 tình huống REQ-23 | M | j3, j6 | Bảy trạng thái nguồn được mô phỏng (ok, đã sửa, tác giả xóa, gỡ vi phạm, riêng tư, thu hồi, mất); "tác giả không cho trích" chỉ qua trạng thái riêng tư/thu hồi, không có công tắc riêng. |
| 9 chủ khác truy cập qua API | M | j7 | Kiểm qua hàm; không qua HTTP. |

### F-06 Hỏi AI, hạn mức, an toàn
| ĐK | Kết quả | Kiểm | Ghi chú |
|---|---|---|---|
| 1 xem trước đúng dữ liệu sẽ gửi | K | j2, j3 | |
| 2 lượt còn 1 → 0; lỗi vẫn 1; hai yêu cầu cuối chỉ một thành công | K | j6 LDA-05 | Mô phỏng một luồng, không đồng thời thật (N cho vế đó). |
| 3 ba thông báo hết lượt / ngân sách / lỗi, vẫn dùng được phần khác | K | j5, j6 | LDA-20: nhánh "Cần hỗ trợ" an toàn chưa có (X). |
| 5a từ chối nhẹ y tế, pháp lý, đầu tư | **S** | j7 R-31 | Trước đây AI giả trả lời mọi câu. Nay từ khóa mô phỏng → từ chối nhẹ, gợi ý chuyên gia. Danh sách từ khóa là **giả lập của bản mẫu**, chưa phải quy tắc đã duyệt. |
| 5b nhắc "Chỉ để tham khảo…" ở mọi câu trả lời | **S** | j7 R-31 | Trước đây chỉ có "không phải tư vấn chuyên môn" trong đầu câu. Nay có dòng cố định đúng câu của F-06. |
| 7 nguồn bị thu hẹp giữa chừng, "Nguồn không còn" | K | j3 | |
| 8 khách bấm Hỏi AI → S-27 | K | j1 | |
| 9 "hữu ích / chưa hữu ích": một lựa chọn, đổi, bỏ; chỉ chủ phiên | **S** | j7 R-31 | Thêm vòng này. Chưa có đếm tổng hợp cho đo lường (F-14). |
| 4 cụm đáng lo → hỗ trợ khẩn cấp | **X (chờ chuyên môn)** | — | Như F-04 ĐK 9. |
| 6 số trong câu trả lời khớp kết quả lá số | X | — | AI giả chưa nhận mã kết quả lá số; "hỏi tiếp từ một ý" có, nhưng không kiểm khớp số. |

### F-09 Hồ sơ Tâm sự, Tổng quan
Bản mẫu có **Hồ sơ** gồm ghi chú, phiên AI, lá số đã lưu, thông báo, nhưng **không có** Nhật ký (S-07), Tổng quan đối chiếu hai bộ môn (S-06), Lĩnh vực (S-08). ĐK 1–9 → X (ĐK 8 "hết lượt AI vẫn xem hồ sơ" khớp một phần: j5). Cần quyết định Q-13 nếu muốn đưa vào.

### F-10 Chuyên gia, hồ sơ, gói
| ĐK | Kết quả | Kiểm | Ghi chú |
|---|---|---|---|
| 3 trang chuyên gia không có email, điện thoại, lịch hẹn, phòng họp, hồ sơ khách | M | tay + đọc mã | Không thấy các trường này trong trang; chưa có kiểm tự động riêng. |
| 6 đổi gói, lịch đã đặt giữ giá/thời lượng | K | j4, booking | Đề nghị lưu bản chụp gói lúc gửi (ĐK 30 của F-11). |
| 7 giá 0 chỉ cho gói suất pilot | M | booking | Gói trong bản mẫu cố định, không có màn soạn gói để thử giá âm/0. |
| 4 lọc theo bộ môn, tên, giá | X | — | Danh sách chuyên gia chỉ có 2 người, không có bộ lọc. |
| 5 tạm ngưng | L | j6 DL-L30 | Bản mẫu mô phỏng **chuyên gia tự tạm dừng nhận yêu cầu** (Q-12), khác "tạm ngưng bởi quản trị" (hồ sơ ngừng công khai, đường dẫn như mã không có). Chưa mô phỏng bản của quản trị. |
| 1, 2, 8, 9 | X | — | Lời mời một lần, bật công khai, chặn API, nhãn "Chuyên gia" khi tạm ngưng. |

### F-11 Đặt lịch, bàn giao, thông báo (phần bản mẫu mô phỏng sâu nhất)
| ĐK | Kết quả | Kiểm | Ghi chú |
|---|---|---|---|
| 1 lưu giá, thời lượng, hạn theo lúc đặt | K | j4 | |
| 2 giao nhau không xác nhận, liền kề hợp lệ | K | j6 DL-L21, booking | Khoảng nghỉ 0 hoặc 15 phút. |
| 3 xác nhận → báo + đường dẫn phòng họp, người thứ ba không thấy | M | j4 | Đường dẫn phòng họp là chuỗi giả; kiểm quyền xem qua vai. |
| 4 ghi chú đính kèm đúng quyền, sửa sau không đổi bản đã đính | M | j3, j4 | Chia sẻ dữ liệu hồ sơ từng nhóm chưa mô phỏng. |
| 6 hạn bàn giao tính từ giờ kết thúc; biên đúng hạn/quá 1 phút | K | j5 | |
| 7 thiếu căn cứ/thu hồi trước bàn giao → "Kết thúc không bàn giao" | **S** (mới dựng) | j5 Q-15, j7 R-31b | Chuyên gia chọn lý do (thiếu dữ liệu đã chia sẻ / người dùng thu hồi quyền); khách được báo; lịch không bao giờ ghi "Đã bàn giao"; nêu rõ không suy ra hoàn tiền. Bản mẫu chưa có "chia sẻ dữ liệu hồ sơ cho buổi" nên chỉ mô phỏng bước chọn lý do, không tự phát hiện thiếu căn cứ; chưa có nhánh "cấp lại quyền". |
| 8 tạm ngưng chuyên gia: chặn mới, "Cần xử lý", 48 giờ | K/M | j6 DL-L30 | Phần 48 giờ cho bàn giao còn nợ sau buổi: đã nêu ở `ux.md`, chưa có bước đếm giờ trong giao diện. |
| 9 lịch bị từ chối/hủy → bàn giao "Không áp dụng" | K | j4 | |
| 10 mỗi sự kiện một thư/người, không chứa nội dung riêng | K | j6 DL-L31 | Thư là thông báo trong ứng dụng. |
| 12 khách đặt lịch → S-27, không tự đặt | K | j1/j4 | |
| 13 vắng mặt tối thiểu REQ-13 | X | — | |
| 5 "Đã diễn ra", phản đối trong 7 ngày → "Cần kiểm tra" | **S** (mới dựng) / L | j5 Q-15, j7 R-31b | Khách thấy nút "Buổi này không diễn ra" kèm số ngày còn lại; gửi lý do ≥ 10 ký tự → "Cần kiểm tra", lịch sử giữ, mở vụ việc cho điều phối, chuyên gia được báo; ngày thứ 8 bị từ chối bằng chữ rõ; chỉ khách chủ lịch phản đối được. **Khác spec:** bản mẫu tự ghi "Đã diễn ra" khi hết giờ buổi (spec: chuyên gia bấm đánh dấu), nên 7 ngày tính từ giờ kết thúc, không từ lúc đánh dấu. Điều phối chưa có thao tác đưa lịch "Cần kiểm tra" về trạng thái khác (spec: xử lý thủ công). |
| 11 quản trị chỉ thấy dữ liệu tối thiểu | M | j5 | Điều phối (A1) chỉ thấy vụ việc; chưa có màn S-43 riêng. |
Ngoài ra bản mẫu có thêm các quy tắc đề xuất [Đ] (hạn trả lời 24 giờ, giữ chỗ 15 phút, tối đa 3 đầu ra/ngày…) đã ghi ở CH-07, chờ PO.

### F-12 Báo cáo, kiểm duyệt · F-13 Xóa dữ liệu · F-14 Hạn mức, ngân sách, đo lường
- **F-12 (8 ĐK):** không có nút báo cáo, hàng đợi quản trị, ẩn, xóa, khóa tài khoản. Ghi X đủ 8. (DL-P11 không mô phỏng vì lý do này.) Bản mẫu chỉ có gỡ bình luận/bài bằng nút "Xóa bài của tôi" của tác giả và gỡ vi phạm qua Khu thử nghiệm.
- **F-13 (9 ĐK):** có xóa **từng** bài, bình luận, ghi chú, phiên AI với hệ quả che nguồn (K một phần cho ĐK 1–4: j4, j6); không có xóa **tài khoản**, hộp xác nhận chữ "XÓA", trạng thái "đang xử lý" 30 ngày. ĐK 5–8 X.
- **F-14 (9 ĐK):** có hạn mức 10 lượt/ngày giờ Việt Nam và cờ "Ngân sách tạm dừng" (ĐK 4 M); chỉ số vận hành đã có hàm `B.metrics` (35 ca) nhưng **chưa nối vào giao diện** nên chưa chứng minh ĐK 5 qua màn hình. ĐK 1–3, 6–8 X (cảnh báo 50/75/90, cấp thêm lượt, xuất số liệu).

### F-02 từ điều kiện 31 trở đi
| ĐK | Kết quả | Ghi chú |
|---|---|---|
| 31 lỗi mạng lúc đăng ký/đăng nhập/quên mật khẩu | X | Không có các luồng này (đăng nhập giả). Bản mẫu có giả lập lỗi cho AI và nộp yêu cầu, không cho ba luồng này. |
| 32 văn bản chính sách đổi bản, đồng ý lại | X | Chính F-02 ghi "bản mẫu không kiểm". |
| 33 năm loại thư tài khoản | X | Chỉ có thông báo trong ứng dụng cho đặt lịch; không có thư xác nhận/đặt lại mật khẩu. |
| 34 390 px và 1280 px không tràn ngang, lỗi cạnh trường | M | Các màn của cat-studio được kiểm ở hai cỡ (`a11y`, `label`, ảnh chụp); các màn đăng ký/hộp thư/S-24 không tồn tại. |
| 35 giới hạn theo người yêu cầu | N | Cần máy chủ. |
Mục "Bổ sung Review 10/12", "Bộ 02" và ĐK 36 trở đi của F-02 chưa đối chiếu từng dòng; phần lớn là điều kiện [S] cho phần mềm thật.

### F-07 Quản trị kho tri thức
F-07 tự ghi "[P] bản mẫu giả lập (chưa có cho tính năng này)". cat-studio **không có** màn quản trị kho: không có cổng duyệt, nhóm A/B/C, xác nhận chuyên môn, danh mục A, thu hồi bản (ĐK 1–40 → X/N). Bài trong Khám phá là 3 bài mẫu ghi "chưa được ai duyệt", cố ý không mô phỏng việc duyệt hay tên người rà để tránh giả mạo xác nhận chuyên môn (A2-001 vẫn cách ly, 6 bài nhóm A vẫn là bản nháp). Điều kiện F-07 chỉ chứng minh được ở phần mềm thật hoặc bằng một bản mẫu quản trị riêng (Q-18, chờ PO).

### F-08 Lập lá số theo phương pháp
| ĐK | Kết quả | Kiểm | Ghi chú |
|---|---|---|---|
| 1 chia nhà bằng 12 vector `house-vectors.json` | M | astro.test | Có bộ đối chiếu độc lập 480 giá trị cho ASC/MC/hành tinh (PyEphem) và 24 kiểm logic; **chưa chạy riêng 12 vector chia nhà** của F-08 trên mã của cat-studio. |
| 2 00:00 tính đủ; không nhớ giờ thì không dựng Cung Mọc, MC, nhà | K | j3 P05 | Biên 00:00/23:30 và "thiếu giờ không đoán". |
| 3 đủ căn cứ nhà thì bắt buộc chọn, không chọn sẵn; thiếu thì không có bước chọn | K | j3 P05 | Lỗi nằm gần nút, focus đúng ô. |
| 4 đổi hệ nhà → mã mới, mã cũ nguyên | K | j3 P05 phiên bản | Ba lý do tạo phiên bản khác nhau. |
| 5 SVG và bảng khớp cùng kết quả; đọc được ở 390/1280 | K/M | j3, ảnh chụp | Khớp số liệu giữa vòng và bảng có test; "ký hiệu gần nhau xem được chi tiết" chưa kiểm riêng; ảnh do AI xem. |
| 6 thiếu nơi sinh → chỉ phần xác định theo thời gian | M | j3 | Có xử lý thiếu giờ; thiếu nơi sinh chưa kiểm riêng. |
| 7 Thần số học theo ngày, không hỏi giờ/nơi sinh | K | j3 | |
| 8 không lộ họ tên, ngày giờ sinh, nơi sinh ở HTML/API/SVG/ảnh | M | j7 R29-02 | Không lưu khi đăng xuất/đổi vai; không có HTML máy chủ để kiểm. |
| 9 30/02, 24:00, nơi không xác định bị chặn, báo đúng trường | K | j3 | |
| 10 Golden Dataset, AI diễn giải đúng | B/X | — | Golden chưa công nhận. |
Lưu ý: nội dung diễn giải lá số trong bản mẫu là mẫu, ghi rõ chưa có nguồn; không dùng để kết luận chuyên môn.

## 3. Chỗ cần PO quyết (không sửa đặc tả, không tự chọn)
| Mã | Câu hỏi | Gợi ý |
|---|---|---|
| Q-13 | Có đưa vào bản mẫu **phạm vi đăng bài** (Internet / Thành viên CAT / Chỉ mình tôi), cảnh báo bốn ý, xem trước, thu hẹp, và số đếm theo người xem (F-03, F-04, phần lớn F-01) hay giữ Cộng đồng chỉ cho thành viên như hiện tại? Cùng câu hỏi cho S-24 quyền theo mục đích (F-02 ĐK 22–26) và Nhật ký/Tổng quan (F-09). | Đây là phần lệch lớn nhất. Nếu mục tiêu vòng này là "đánh giá giá trị sản phẩm", có thể để sau; nếu muốn kiểm logic phạm vi trước khi giao Dev thì nên dựng. |
| Q-14 | Danh sách cụm "đáng lo" và lời hỗ trợ khẩn cấp (F-04 ĐK 9, F-06 ĐK 4): cần người có chuyên môn duyệt trước khi dựng. | Chưa dựng. Danh sách từ khóa từ chối y tế/pháp lý/đầu tư ở bản mẫu chỉ là giả lập. |
| Q-15 | "Đã diễn ra" và phản đối trong 7 ngày (F-11 ĐK 5), "Kết thúc không bàn giao" (ĐK 7). | **Đã dựng theo lựa chọn của điều phối viên (không phải PO duyệt)**; PO xem lại cách làm, đặc biệt: chuyên gia bấm "Đã diễn ra" hay tự động (Q-17), và ai đưa lịch "Cần kiểm tra" ra khỏi trạng thái đó. |
| Q-17 | Bản mẫu tự ghi "Đã diễn ra" khi hết giờ buổi; spec cho chuyên gia đánh dấu. Dựng đúng spec sẽ làm bàn giao phụ thuộc thao tác đánh dấu. | Giữ tự động trong bản mẫu cho tới khi PO chọn. |
| Q-16 | Công tắc "Hỏi AI về bài" (F-01 ĐK 7) mặc định tắt: bản mẫu bật sẵn để đánh giá giá trị. Giữ như vậy hay mô phỏng đúng mặc định? | Giữ bật, ghi rõ khác biệt. |

## 4. Đã sửa trong bản mẫu vòng này (từ đối chiếu)
0. Dựng Q-15 (phản đối 7 ngày, Kết thúc không bàn giao). Rà độc lập (AI) các thay đổi sau R-30 tìm ra 3 lỗi Trung bình và 6 Nhẹ, đã sửa 8/9 (xem R-31 bên dưới).
1. Tiêu đề bài 5–120 ký tự (F04-10). 2. Dòng nhắc "Chỉ để tham khảo…" ở mọi câu trả lời AI (F06-5b). 3. Từ chối nhẹ câu hỏi y tế, pháp lý, đầu tư (F06-5a, từ khóa giả lập). 4. Đánh dấu hữu ích/chưa hữu ích (F06-9). 5. Nhãn "Ý kiến cộng đồng" và "Của bạn" (F03-6, 7). 6. Đích quay lại sau đăng nhập chỉ nhận đích hợp lệ trong ứng dụng (F02-16, F-01 #3). 7. Hai lỗi Nhẹ R-30 còn mở: trả tiền giữ chỗ thất bại không còn hủy chỗ giữ; `B.metrics([])` trả chỉ số 4 là chưa có dữ liệu thay vì "không áp dụng".
Kiểm: `j7` thêm ca "R-31" (3 nhóm kiểm) và mở rộng R-30; `tests/run-all.cjs` chạy lại đủ.

## 5. Giới hạn của đối chiếu này
Đọc điều kiện thành văn và chạy các luồng; **không** có người thật dùng. Không đối chiếu từng mã ca con. F-02 ĐK 31 trở đi, các mục "Bổ sung Review 10/12" và điều kiện "Bộ 02" chưa đối chiếu từng dòng. Chưa kiểm trình duyệt khác ngoài Chromium, điện thoại thật, trình đọc màn hình.

## 6. Rà độc lập R-31 (AI, không phải người)
Phạm vi: các thay đổi sau R-30 và Q-15. Kết quả: 0 Nghiêm trọng, 0 Nặng, 3 Trung bình, 6 Nhẹ; bộ test cũ 77/77 đạt (không bắt được các lỗi này).
| Mức | Phát hiện | Xử lý |
|---|---|---|
| TB | Trang chủ khách ghi "đã diễn ra, chờ bàn giao" cho lịch Cần kiểm tra / Kết thúc không bàn giao | Đã sửa (j7 R-31b) |
| TB | Hộp "Phản đối" đóng và mất chữ khi nhập sai | Đã sửa: hộp thoại giữ mở khi gọi lại báo `keep` |
| TB | Từ chối y tế/pháp lý/đầu tư bắt nhầm "đầu tư thời gian", "hợp đồng thời vụ", "bệnh viện", "thuốc lá" | Đã sửa: chỉ khớp cụm cụ thể, có kiểm 8 câu |
| Nhẹ | `endNoHandover` nhận khóa thuộc prototype của Object | Đã sửa |
| Nhẹ | `deliver` và "Bổ sung các mục còn thiếu" ghi được lên lịch đã đóng | Đã sửa |
| Nhẹ | `holdOffer`/`payHold` không kiểm chủ đề nghị; `payHold` với mã không có ném lỗi | Đã sửa |
| Nhẹ | `fbAI` nhận mọi giá trị | Đã sửa |
| Nhẹ | Kiểm độ dài tiêu đề chỉ ở lớp giao diện (`C.publishPost` gọi thẳng vẫn nhận) | **Chưa sửa**, không có luồng nào gọi thẳng |
| Nhẹ (thiết kế) | Danh sách "Lịch hẹn" vẫn ghi "Đã xác nhận lịch" cho lịch Cần kiểm tra; trang chuyên gia còn "Hạn bàn giao"; điều phối chưa có thao tác đưa lịch ra khỏi Cần kiểm tra | **Chưa sửa**, nêu cho PO ở Q-15 |
Vòng rà này cũng thử `safeBack` với 22 đích, 7 tổ hợp trạng thái chồng nhau, biên 7 ngày, và các màn Lịch hẹn, Điều phối, vụ việc: không thấy lỗi thêm. Hai thay đổi (nhãn cộng đồng, dòng nhắc tham khảo) chỉ được kiểm bằng gọi hàm và đọc mã, chưa mở từng màn bằng giao diện.

# Ma trận phủ MVP: yêu cầu, tính năng, trạng thái đặc tả, khoảng trống

**Trạng thái:** Bản nháp (cập nhật 2026-12-21, vòng 6–7; các mục cũ ở phần 3 và 4 là LỊCH SỬ, không còn hiệu lực). **Không phải tài liệu đã duyệt**; PO chỉ duyệt từng đặc tả tính năng. Ma trận này chỉ nói yêu cầu nào đã có chỗ ở, chỗ nào còn thiếu tính năng.
**Phạm vi pilot (PO đã chọn, giữ nguyên):** tất cả P0, cộng REQ-31, REQ-32, REQ-34, REQ-47. Các dòng P1, P2 còn lại **không** thuộc pilot, không mở lại. Ngân sách 35 + 15 USD, 10 lượt AI mỗi ngày, cảnh báo 50/75/90% giữ nguyên.
**Quy tắc mã:** giữ F-01..F-08 đã đề xuất ở F-01; tính năng mới lấy mã kế tiếp F-09..F-14. Mã mới là **đề xuất**, PO có thể gộp hoặc tách.

## 1. Danh sách tính năng

| Mã | Tên | Trạng thái đặc tả | Ghi chú |
|---|---|---|---|
| F-01 | Khám phá có nguồn | **Đã duyệt đặc tả nghiệp vụ** (md5 `dde8720b…`, 2026-12-20); chưa Hoàn thành | còn ca [B] chờ F-03, F-06, F-07, đo lường |
| F-02 | Tài khoản, đăng nhập, quay lại đúng đích, đồng ý theo mục đích | R-08 CẦN SỬA, đã sửa tiếp, chưa rà lại; PO chưa duyệt | bản mẫu có; 4 câu hỏi PO |
| F-03 | Đọc Cộng đồng theo phạm vi, lọc từng phản hồi, vào từ Khám phá | AI rà lần 5–6: ĐƯỢC mức đặc tả (còn Nhẹ); PO chưa duyệt | VIS-01, 02, 04; kiểm đầu cuối của F-01 #2, #9 |
| F-04 | Đăng bài kèm lá số, trả lời, xem trước, sửa, thu hẹp và xác nhận lại | AI rà lần 5–6: ĐƯỢC mức đặc tả (còn Nhẹ); PO chưa duyệt | VIS-03, 05, 07; cần lá số tối thiểu từ F-08 hoặc dữ liệu giả |
| F-05 | Lưu phản hồi hoặc câu trả lời AI thành ghi chú, mất nguồn, quay lại sau một tuần | AI rà lần 5–6: ĐƯỢC mức đặc tả (còn Nhẹ); PO chưa duyệt | REQ-06, 07 (phần ghi chú), 23, 51 |
| F-06 | Hỏi AI theo bài hoặc phiên, hỏi tiếp từ ghi chú, xem trước theo đích, hạn mức, an toàn, hỗ trợ khẩn cấp | Bản 3 (6439bc39…); rà R-07: ĐƯỢC ở mức đặc tả (AI, còn Nhẹ); CH-03 chờ PO; PO chưa duyệt | REQ-08, 19, 20, 24, 35, 37, 38 (tối thiểu), 39, 46; CON-05, 12, 14, 15 |
| F-07 | Quản trị tri thức: nhập, sửa, duyệt, nguồn, phiên bản, thu hồi, khoảng trống thủ công | AI rà lần 5–6: ĐƯỢC mức đặc tả (còn Nhẹ); PO chưa duyệt | REQ-16, 47; CON-09, 11 |
| F-08 | Lập lá số theo phương pháp, bản đồ vòng tròn tối thiểu, bản riêng cho mỗi phương pháp | Bản 3 (9fc138be…); R-07 ĐƯỢC ở mức đặc tả (AI); Golden Dataset chuyên môn chưa có; PO chưa duyệt | REQ-03, 21, 22, 33 (phần tính), 40, 41; Golden Dataset còn là **kế hoạch** |
| **F-09** (mới) | Hồ sơ: ba phần (Lĩnh vực, Tổng quan cơ bản, Tâm sự cơ bản), lịch sử phiên bản, danh sách kết quả của tôi | Bản 3 (0db61f7f…); R-07 ĐƯỢC ở mức đặc tả (AI); PO chưa duyệt | REQ-10, 31, 32, 33 (phần hiển thị), 41 (xem lại); S-06..S-08, S-11 |
| **F-10** (mới) | Chuyên gia: lời mời, hồ sơ, gói, danh sách và tìm kiếm cho khách và người dùng; tạm ngưng | Bản 3 (8f2f63ec…); R-07 ĐƯỢC ở mức đặc tả (AI); PO chưa duyệt | REQ-11, 12, 42; VIS-06; S-19, S-20, S-30; đăng nhập của chuyên gia dùng F-02 |
| **F-11** (mới) | Đặt lịch, trạng thái lịch hẹn, phản đối, bàn giao tổng kết, chia sẻ dữ liệu theo buổi, thư thông báo lịch | R-08 ĐƯỢC mức đặc tả; PO chưa duyệt (md5 trong gói bàn giao) | REQ-13, 14, 25, 26, 27, 50; REQ-44 (P1) ngoài pilot, chỉ xử lý vắng mặt tối thiểu |
| **F-12** (mới) | Báo cáo nội dung, kiểm duyệt, ẩn, xóa theo quy trình, tên hiển thị giả mạo | Bản 3 (23d31ef8…); R-07 ĐƯỢC ở mức đặc tả (AI); chờ PO thư/luồng khóa tài khoản; PO chưa duyệt | REQ-17; CON-11; VIS-04 (phần quản trị) |
| **F-13** (mới) | Xóa lá số, ghi chú, phiên AI, Tâm sự và tài khoản; thời hạn xử lý; ảnh hưởng nội dung liên quan | R-08 ĐƯỢC mức đặc tả; PO chưa duyệt (md5 trong gói bàn giao) | REQ-18, 23 (phần xóa), CON-04; S-24 (nút xóa); **hiện chưa có chủ** |
| **F-14** (mới) | Quản trị vận hành: hạn mức lượt AI, ngân sách và cảnh báo 50/75/90%, đo lường theo Phụ lục A | Bản 3 (27a67085…); R-07 ĐƯỢC ở mức đặc tả (AI); ngân sách 35+15 là đề xuất chưa duyệt chi; PO chưa duyệt | REQ-29, 30; CON-05, 10, 14, 17; S-44, S-45 |

## 2. Yêu cầu và tính năng sở hữu

| Yêu cầu | Ưu tiên | Trong pilot | Tính năng sở hữu | Ghi chú |
|---|---|---|---|---|
| REQ-01 | P0 | có | F-01 | |
| REQ-02 | P0 | có | F-02 | đích quay lại cho từng hành động: bảng ở F-02 |
| REQ-03 | P0 | có | F-08 | |
| REQ-04 | P0 | có | F-03 (đọc), F-04 (đăng, sửa, phạm vi) | |
| REQ-05 | P0 | có | F-03 (đọc), F-04 (trả lời) | nhãn chuyên gia cần F-10 |
| REQ-06 | P0 | có | F-05 | |
| REQ-07 | P0 | có | F-05 (đưa ghi chú vào), F-06 (hỏi tiếp tới AI), F-04 (câu hỏi cộng đồng), F-11 (yêu cầu đặt lịch) | **chưa chia rõ**: PO duyệt thứ tự ở câu hỏi vòng 5 nếu cần |
| REQ-08 | P0 | có | F-06 | |
| REQ-09 | P0 | có | F-02 (quyền), F-06 (dùng quyền) | |
| REQ-10 | P0 | có | F-09 | ba tab đều có trong pilot |
| REQ-11 | P0 | có | F-10 | |
| REQ-12 | P0 | có | F-10 (mời, hồ sơ, bật, tạm ngưng); xử lý lịch khi ngưng: F-11 | |
| REQ-13 | P0 | có | F-11 | vắng mặt tối thiểu |
| REQ-14 | P0 | có | F-11 | |
| REQ-15 | P1 | **không** | — | ẩn, không có tab hoặc nút rỗng |
| REQ-16 | P0 | có | F-07 | |
| REQ-17 | P0 | có | F-12 | |
| REQ-18 | P0 | có | F-13 | **trước đây không có chủ** |
| REQ-19 | P0 | có | F-06 | dòng nhắc tham khảo |
| REQ-20 | P0 | có | F-06 (nhận diện và thẻ hỗ trợ ở kênh gửi), S-25 luôn truy cập được | |
| REQ-21, 22 | P0 | có | F-08 | |
| REQ-23 | P0 | có | F-05 (nguồn mất, đổi), F-13 (xóa) | |
| REQ-24 | P0 | có | F-06 | |
| REQ-25, 26 | P0 | có | F-11 | quyền chia sẻ theo buổi ở S-24 do F-02 hiển thị |
| REQ-27 | P0 | có | F-11 (thư lịch, bàn giao), F-02 (thư tài khoản) | chỉ gửi cho chức năng đang bật |
| REQ-28 | P1 | không | — | |
| REQ-29, 30 | P0 | có | F-14 | số liệu Phụ lục A xuất được khi cắt công cụ nâng cao |
| REQ-31, 32 | P1 | **có** (PO chọn) | F-09 | |
| REQ-33 | P0 | có | F-08 (tính), F-09 (hiển thị theo lĩnh vực) | |
| REQ-34 | P1 | **có** | F-01 (hiển thị, hợp đồng liên kết), F-03 (đầu cuối) | |
| REQ-35 | P0 | có | F-06 | |
| REQ-36 | P1 | không | — | |
| REQ-37 | P0 | có | F-06 | |
| REQ-38 | P0 phần tối thiểu | có (tối thiểu) | F-06, F-05 | nhãn nguồn khi dùng kết quả chuyên gia |
| REQ-39 | P0 | có | F-06 | |
| REQ-40, 41 | P0 | có | F-08 | xem lại bản ở F-09 |
| REQ-42 | P0 | có | F-10 | |
| REQ-43 | P1 | không | — | không tự bật |
| REQ-44 | P1 | không | — | |
| REQ-45 | P0 | có | F-02 | |
| REQ-46 | P0 | có | F-06 (AI), F-03 (phản hồi), F-01 (bài), F-11 (buổi tư vấn) | chỉ đánh dấu hữu ích |
| REQ-47 | P1 | **có** | F-07 | |
| REQ-48 | P1 | hoãn khỏi pilot (CH-01) | — | không mở lại; thẻ "kho tri thức" ở S-24 bị ẩn |
| REQ-49 | P1 | không | — | |
| REQ-50 | P0 | có | F-11 | |
| REQ-51 | P0 | có | F-05 | |
| CON-01, 02 | P0 | có | mọi tính năng (giao diện điện thoại và máy tính, tiếng Việt) | kiểm ở từng bản mẫu và nghiệm thu |
| CON-03 | P0 | có | F-02 (mặc định riêng tư), mọi tính năng có dữ liệu riêng | |
| CON-04 | P0 | có | F-13 | |
| CON-05, 14, 15 | P0 | có | F-06 (người dùng thấy), F-14 (cấu hình, ngân sách) | 10 lượt, 35 + 15 USD, 50/75/90% |
| CON-06, 07 | P0 | có | không phải tính năng; giữ ở `delivery.md` | 137,5 người-ngày là **ước tính lịch sử** cho Dev so sánh |
| CON-08 | P1 | không | — | |
| CON-09 | P0 | có | F-07, F-06 | |
| CON-10 | P1 | có (đo bắt buộc trong pilot) | F-14 | |
| CON-11 | P0 | có | F-12, F-07 | |
| CON-12 | P0 | có | F-06 | |
| CON-13 | P0 | có | F-02 | |
| CON-16 | P0 | có | quyết định kỹ thuật (Dev) | không có tính năng riêng |
| CON-17 | P0 | có | F-14, F-01 #15 | |

## 3. [LỊCH SỬ vòng 5] Khoảng trống đã tìm ra (so với bảng F-01..F-08 ban đầu)
1. **Xóa dữ liệu và tài khoản (REQ-18, CON-04) chưa có chủ**: nay đề xuất F-13. S-24 trong ux.md chứa cả quyền và nút xóa; F-02 chỉ làm phần quyền.
2. **Chuyên gia, gói, đặt lịch, bàn giao (REQ-11, 12, 13, 14, 25, 26, 27, 42, 50)** hoàn toàn chưa có tính năng: F-10 và F-11. Đây là phần lớn nhất còn thiếu so với phạm vi pilot.
3. **Hồ sơ, Tâm sự, Tổng quan (REQ-10, 31, 32)**: F-09. Tâm sự là nguồn dữ liệu riêng nhạy cảm nhất, cần quyền AI tách nhóm (đã có ở F-02).
4. **Kiểm duyệt (REQ-17, CON-11)**: F-12; liên quan tên hiển thị giả mạo vai trò (F-02 để lại cho F-12).
5. **Quản trị vận hành và đo lường (REQ-29, 30)**: F-14.
6. **Thông báo (REQ-27)** tách hai nơi: thư tài khoản ở F-02, thư lịch hẹn và bàn giao ở F-11. Mẫu thư và nội dung chung (không chứa dữ liệu riêng) phải thống nhất.
7. **Hỗ trợ khẩn cấp (REQ-20)**: gán F-06 nhưng S-25 phải truy cập được không cần AI; cần ca kiểm riêng.
8. **REQ-07** có bốn đích ở bốn tính năng; cần một bảng đích duy nhất khi soạn F-05, F-06.
9. **Ngoài pilot, không mở lại:** REQ-15, 28, 36, 43, 44, 48, 49. Các tab hoặc nút của chúng không hiển thị.

## 4. [LỊCH SỬ vòng 5] Trạng thái và bước kế tiếp
- Đã soạn bản 1: **F-03**. Đang làm: F-04. Tiếp theo: F-05, F-06, F-06, F-07, F-08, rồi F-09..F-14 theo mức rủi ro dữ liệu riêng (F-09, F-11 trước F-12..F-14).
- Quyết định mở cho PO (tối đa năm câu mỗi vòng): `docs/design/quyet-dinh-can-po-vong-5.md`.
- Gói bàn giao cho Dev (danh mục tài liệu theo phiên bản, đặc tả, luồng, bản mẫu, ma trận quyền, dữ liệu kiểm thử, tiêu chí nghiệm thu, phụ thuộc, quyết định đã duyệt, vấn đề mở) sẽ lập khi các đặc tả xong; **chưa chuyển sang giải pháp kỹ thuật hay viết mã**.


**Cập nhật 2026-12-21:** F-03..F-08 đã có bản nháp 1 (R-04: CẦN SỬA); F-09..F-14 chưa soạn. Gói bàn giao Dev: `docs/handover/goi-ban-giao-dev.md`.


**Cập nhật sau R-05 (2026-12-21):** F-03..F-14 đều đã có bản nháp; R-05 ghi 13 dòng ma trận cần sửa tiếp (REQ-07, 27, 38, 41, CON-09, 11; ca T-01..T-07, T-11, T-12, T-13/13b, T-22, T-23, S-09b, S-10b, S-30 chưa có chủ) trong `docs/reviews/R-05-spec-F-03-F-14.md`; chưa sửa hết.


## 5. Dòng chủ sở hữu bổ sung (đóng 13 dòng của R-05; vòng 6–7)
| Mục | Chủ chính | Cộng tác | Điều kiện nghiệm thu | Dữ liệu mẫu |
|---|---|---|---|---|
| REQ-07 (bảng đích) | F-05 (chọn đích) | F-06, F-04, F-11 nhận và kiểm lại lúc gửi | F-05 bảng đích duy nhất (3 đích pilot) | Bộ 02 business-112 |
| REQ-27 (bảng thư) | F-11 (bảng mục 14) | F-04, F-10, F-12 phát; F-02 thư tài khoản riêng | bảng F-11 mục 14 | fixtures-02 |
| REQ-38 | F-06 (phần tối thiểu) | F-11 | chờ viết (F-11 mục 17) | — |
| REQ-41 | F-08 (dữ liệu phiên bản) | F-09 (S-08, S-11) | F-09 mục 18 | LS-02, LS-07 |
| CON-09 | F-07 | F-01, F-06 | F-07 ĐK 4, 5 | kb-001 v3/v4 |
| CON-11 | F-07, F-10 | F-12 | F-07 ĐK 7; F-10 mục 12 | — |
| T-01..T-07 | F-11 | — | F-11 mục 11 | Phụ lục B |
| T-11 | F-13 | F-11 | F-13 mục 12 | Phụ lục B |
| T-12 | F-06 (thành phần chung) | F-09, F-04, F-11 | F-09 mục 12; F-11 mục 12 | Phụ lục B |
| T-13, T-13b | F-09 (hành trình), F-07 (khoảng trống T-13b) | tất cả | liệt kê ở F-09 mục 17, F-07 | journeys-12 |
| T-22 (hiệu năng Hồ sơ di động) | F-09 | F-14 (đo) | F-09 mục 17; F-14 ĐK 9 | Phụ lục B |
| T-23 | F-11 | — | F-11 mục 16 | Phụ lục B |
| S-09b, S-10b | F-08 (S-09b), F-08/F-09 (S-10b ở F-08 mục 22) | — | F-08 mục 22 | LS-02 |
| S-30 | F-10 (hồ sơ, gói), F-11 (khung giờ) | — | F-10, F-11 mục 17 | — |
| VIS-04 (xóa) | F-13 | F-12, F-03 | F-13 mục 14 | — |
| VIS-07 | F-04 | — | F-04 | — |
Ưu tiên khác cam kết pilot: CON-08, CON-10 là P0 yêu cầu; cam kết pilot theo phạm vi PO đã chọn (tất cả P0 + REQ-31/32/34/47); tính năng P1 (REQ-36, 43, 44) ngoài pilot.

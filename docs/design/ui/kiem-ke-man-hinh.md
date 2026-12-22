# Kiểm kê màn hình CAT (S-xx, VIS, KM-Sxx, nguyên mẫu và ảnh hiện có)

**Trạng thái:** ĐỀ XUẤT chờ PO (vòng Review 10, mục 7 UI/UX). Tệp mới, không sửa đặc tả, nguyên mẫu hay mã. Mọi phân loại và mã "M…", "F02-U…" dưới đây là **nhãn tham chiếu của tài liệu này**, chưa phải mã chính thức (chưa qua /spec-change).
**Nguồn đọc:** `docs/changes/lich-su-review/CAT_Review_10_Tong_hop.md` Phần I mục 7; `docs/design/ux.md`; `docs/design/knowledge-management-ux.md`; `docs/features/F-01..F-14`; `docs/design/ma-tran-phu-mvp.md`; `prototype/index.html`, `f02.html`, `km-admin.html`, `km-hanh-trinh.html`, `prototype/screens/`.
**Giới hạn trung thực:** (1) Tôi là tác tử AI, đã đọc đặc tả và mã nguyên mẫu, đối chiếu **tên tệp ảnh và các tệp kết quả chạy**; tôi **chưa mở xem từng ảnh** trong vòng này nên cột "bằng chứng quan sát" chỉ ghi ảnh có tồn tại và do công cụ tự động chụp, **chưa người nào xác nhận đã xem**. (2) Số "PASS" trong `prototype/screens/*.txt` là kết quả kiểm giao diện giả lập bằng dữ liệu giả, không chứng minh phần mềm thật và không thay cho quan sát. (3) Chỉ F-01 bản 3 đã được duyệt nghiệp vụ; các F còn lại PO chưa duyệt, nên "đã có đủ" dưới đây chỉ là mức màn hình và trạng thái, không phải duyệt.

## 1. Phạm vi kiểm kê và các điều cần nói rõ trước
- **S-xx**: 45 mã trong `ux.md` mục 5 (S-01..S-32, S-40..S-47, S-50..S-54). Trong pilot: 39. Ngoài pilot: 6 (S-47, S-50..S-54; pilot chỉ mở REQ-31, 32, 34, 47 trong số P1).
- **VIS-01..07 (và VIS-03b/c, 04b, 05b, 08) KHÔNG phải màn hình.** Đó là ca kiểm quyền hiển thị (requirements.md Phụ lục B, traceability.md). Tài liệu này chỉ ánh xạ chúng vào màn chịu kiểm (mục 4).
- **KM-S01..S09** là nhãn trong `knowledge-management-ux.md`, đã ánh xạ về S-41 (bốn tab) và S-46; tính là các vùng của S-41/S-46, không đếm thêm màn (mục 3.3).
- **Màn chưa có mã** do F-02 và ux.md mục 11 đề xuất: 6 màn F-02 (F02-U1..U6) và S-09b, S-10b (mục 3.2).
- **Quy ước ký hiệu trạng thái:** `Đ` = đặc tả tính năng nêu riêng cho màn đó; `c` = chỉ có quy tắc chung của ux.md mục 1.5 và 7 (chưa nêu cách hiện cụ thể); `T` = **thiếu** (không có cả quy tắc riêng lẫn chung, hoặc có nhưng không phủ ca đó); `–` = không áp dụng.
- **Phân loại:** *đã có đủ* = mọi trạng thái áp dụng đều `Đ` hoặc `c`, không có `T`; *thiếu trạng thái* = màn có mã nhưng còn ít nhất một `T`; *thiếu hẳn* = chưa có mã màn, hoặc có tên trong tài liệu nhưng không có đặc tả màn (mục 5); *ngoài pilot* = P1 ẩn. Phân loại **chỉ nói về tính đầy đủ trạng thái trên giấy**, độc lập với "có bản mẫu" và "đã quan sát".
- Chữ `c` là điểm yếu cần PO biết: ux.md mục 7 nêu chín trạng thái chung nhưng **không có** "hết phiên khi đang soạn", "dữ liệu cũ (trang mở lâu)" và "thao tác lặp" ở mức chung; các ca đó chỉ có ở F-02 (đích quay lại, khôi phục chữ), F-04 ĐK 21, 22 và F-03 ĐK 8. Vì vậy phần lớn màn có `T` ở ba cột này.

## 2. Tóm tắt số lượng (45 mã S-xx)
**Đối chiếu số liệu Review 11:** đếm bằng script trên tệp này và `design/ux.md`: 45 mã S-xx khác nhau (cả hai tệp), trong bảng A có 45 dòng, phân loại **6 đã có đủ + 33 thiếu trạng thái + 6 ngoài pilot = 45**. "10 màn thiếu hẳn" (M1a..M8) là màn **chưa có mã** do tài liệu này đề xuất, **nằm ngoài 45**; vì vậy không được viết "45 màn (6 đủ, 33 thiếu trạng thái, 10 thiếu hẳn)" (6+33+10 = 49). Cách viết đúng: 45 mã có sẵn = 6 + 33 + 6, cộng 10 màn thiếu hẳn chưa có mã (tổng 55 màn/nhóm màn cần quan tâm, không phải 55 mã).

| Phân loại | Số màn | Mã |
|---|---|---|
| đã có đủ | 6 | S-02, S-03, S-04, S-05, S-26, S-27 |
| thiếu trạng thái | 33 | S-01, S-06, S-07, S-08, S-09, S-10, S-11, S-12, S-13, S-14, S-15, S-16, S-17, S-18, S-19, S-20, S-21, S-22, S-23, S-24, S-25, S-28, S-29, S-30, S-31, S-32, S-40, S-41, S-42, S-43, S-44, S-45, S-46 |
| ngoài pilot | 6 | S-47, S-50, S-51, S-52, S-53, S-54 |
| thiếu hẳn (chưa có mã) | 10 (M1..M10, mục 5; không nằm trong 45) | M1a..M1d, M2, M3, M4, M5, M6, M7, M8 |

Ngoài 45 mã: 8 màn chưa có mã nhưng có mô tả (F02-U1..U6, S-09b, S-10b); 9 nhãn KM-S01..S09 (vùng của S-41/S-46).
**Có bản mẫu:** 30/39 màn trong pilot có ít nhất một route hoặc trang trong nguyên mẫu (S-43 chỉ một bảng nhỏ); 9 màn pilot không có mẫu: S-15, S-23, S-30, S-31, S-32, S-40, S-42, S-44, S-45. **Có ảnh chụp tự động:** 13 mã (S-02, S-04, S-05, S-12, S-13, S-14, S-16, S-18, S-21, S-22, S-24, S-27, S-41), tức 26/39 màn pilot chưa có ảnh nào. **Có người quan sát:** 0 (chưa ai xác nhận đã xem).

## 3. Kiểm kê chi tiết
### 3.1 Bảng A: vai trò, điểm vào, quyết định, điểm ra, bản mẫu, bằng chứng
| Mã | Màn | Vai trò | Điểm vào | Thông tin chính và quyết định cần thực hiện | Điểm ra | Phân loại | Bản mẫu | Bằng chứng quan sát |
|---|---|---|---|---|---|---|---|---|
| S-01 | Trang chủ | Tất cả | Mở trang, logo | Chọn đường vào 5 mục; thấy mình là khách hay thành viên | 5 mục điều hướng, S-27 | **thiếu trạng thái** | prototype/index.html (#home) | Chưa có ảnh riêng; chưa quan sát |
| S-02 | Đăng ký, xác nhận email, 18 tuổi, chính sách | Khách | S-27, nút Đăng ký | Nhập email, tên; tự khai 18+; đồng ý chính sách; mật khẩu đặt ở bước xác nhận (F-02) | Màn Kiểm tra email, rồi đích đã giữ | **đã có đủ** | prototype/f02.html | prototype/screens/f02-{phone,desk}-dang-ky-loi.png, -kiem-tra-email.png; f02-ket-qua.txt (242 lần chạy). AI chụp, chưa người xem |
| S-03 | Đăng nhập, quên mật khẩu | Tất cả | Nút Đăng nhập, S-27, liên kết thư | Nhập email, mật khẩu; cùng một thông báo cho mọi nguyên nhân sai (F-02 ĐK 8) | Đích đã giữ hoặc Khám phá | **đã có đủ** | prototype/f02.html | Không thấy ảnh riêng của màn đăng nhập trong screens/; có số liệu trong f02-ket-qua.txt (chỉ chạy giả lập) |
| S-04 | Danh sách bài Khám phá | Tất cả | Thanh điều hướng, Trang chủ | Chọn bài; chỉ bài đã duyệt, có ngày cập nhật và người duyệt | S-05 | **đã có đủ** | prototype/index.html (#explore) | prototype/screens/f01-{phone,desk}-explore.png; f01-ket-qua.txt (56 PASS giả lập). AI chụp |
| S-05 | Bài Khám phá | Tất cả | S-04, đường dẫn | Đọc bài, nguồn, người duyệt; quyết định: tham gia thảo luận (nếu có liên kết), hỏi AI (ẩn đến F-06) | S-18 qua S-27; S-14; S-28/404 | **đã có đủ** | prototype/index.html (#article) | prototype/screens/f01-{phone,desk}-article.png. AI chụp |
| S-06 | Hồ sơ: Tổng quan (đối chiếu 2 kết quả) | Người dùng | Hồ sơ, tab | Chọn 2 kết quả khác bộ môn, bật quyền đối chiếu; không có kết luận tự động | S-10, S-24 | **thiếu trạng thái** | prototype/index.html (#overview) | Chưa có ảnh; chưa quan sát |
| S-07 | Hồ sơ: Tâm sự | Người dùng | Hồ sơ, tab | Viết nhật ký riêng; chọn từng đoạn gửi AI (cần quyền nhóm Tâm sự) | S-13/S-14, S-24 | **thiếu trạng thái** | prototype/index.html (#journal) | Chưa có ảnh; chưa quan sát |
| S-08 | Hồ sơ: Lĩnh vực | Người dùng | Hồ sơ, tab | Chọn bộ môn; xem kết quả theo lĩnh vực | S-09, S-10 | **thiếu trạng thái** | prototype/index.html (#chart) | Chưa có ảnh; chưa quan sát |
| S-09 | Nhập dữ liệu lá số (+S-09b chọn phương pháp) | Người dùng | S-08, S-10 (đổi phương pháp) | Nhập ngày, giờ (ba mức), nơi sinh; chọn phương pháp; xác nhận mới tạo kết quả | S-10 | **thiếu trạng thái** | prototype/index.html (#method, #chart) | prototype/screens/chart-method-ket-qua.txt (kiểm bằng mã); chưa có ảnh |
| S-10 | Kết quả lá số/chỉ số | Người dùng | S-09, S-08, S-11 | Đọc kết quả, phương pháp, phiên bản, phần thiếu dữ liệu; vòng tròn tối thiểu | S-11, S-09, S-14 | **thiếu trạng thái** | prototype/index.html (#result) | Vòng tròn sơ sài, chưa chú giải (ux.md mục 11); chưa có ảnh |
| S-11 | Lịch sử phiên bản dữ liệu | Người dùng | S-10 | Mở lại đúng bản đã dùng; cảnh báo khi bài/ghi chú đang dùng bản này | S-10 | **thiếu trạng thái** | prototype/index.html (#versions) | Chưa có ảnh; chưa quan sát |
| S-12 | Ghi chú: danh sách, chi tiết | Người dùng | Hồ sơ; nút Lưu thành ghi chú | Đọc phần trích + lời mình; sửa/xóa; Hỏi tiếp | S-13 | **thiếu trạng thái** | prototype/index.html (#notes) | prototype/screens/{phone,desk}-member-note.png. AI chụp |
| S-13 | Hỏi tiếp từ ghi chú | Người dùng | S-12 | Chọn phần gửi, đích (AI, Cộng đồng, đặt lịch), xem trước, sửa, gửi hoặc hủy | S-14, S-17, S-21 | **thiếu trạng thái** | prototype/index.html (#follow) | prototype/screens/{phone,desk}-follow.png; ket-qua-thao-tac.txt. AI chụp |
| S-14 | Chat AI | Người dùng | Thanh dưới Hỏi AI; S-05; S-13 | Hỏi, xem lượt còn lại, nhãn AI, hữu ích, lưu thành ghi chú | S-12, S-25 | **thiếu trạng thái** | prototype/index.html (#ai) | prototype/screens/{phone,desk}-ai-mock.png; regression/*P05-quota.png. AI chụp |
| S-15 | Danh sách phiên (AI, chuyên gia) | Người dùng | Hồ sơ, tab Phiên | Xem lại, tiếp tục, xóa phiên | S-14, S-23 | **thiếu trạng thái** | Không có (không thấy route riêng trong index.html) | Chưa có ảnh; chưa thấy màn riêng trong mẫu |
| S-16 | Cộng đồng: danh sách chủ đề | Tất cả | Điều hướng | Chọn chủ đề; khách chỉ thấy Internet | S-18, S-17 | **thiếu trạng thái** | prototype/index.html (#community) | prototype/screens/{phone,desk}-guest-community.png. AI chụp |
| S-17 | Đăng câu hỏi kèm lá số + phạm vi + xem trước | Người dùng | S-16, S-13 | Chọn phạm vi (mặc định Thành viên), xem trước đúng dữ liệu khách nhận, đăng | S-18, S-29 | **thiếu trạng thái** | prototype/index.html (#post) | Chưa có ảnh riêng; luồng có trong ket-qua-thao-tac.txt |
| S-18 | Chủ đề và phản hồi | Tất cả | S-16, S-05 (qua S-27), thư | Đọc, trả lời, hữu ích, báo cáo, lưu ghi chú; khách chỉ Internet | S-27, S-12, S-28 | **thiếu trạng thái** | prototype/index.html (#thread) | prototype/screens/{phone,desk}-guest-thread-t1.png; f02-*-khach-chu-de-thanh-vien.png. AI chụp |
| S-19 | Danh sách chuyên gia | Khách, Người dùng | Điều hướng | Lọc bộ môn, tên, giá; chọn chuyên gia | S-20 | **thiếu trạng thái** | prototype/index.html (#experts) | Chưa có ảnh riêng |
| S-20 | Hồ sơ chuyên gia và gói | Khách, Người dùng | S-19 | Đọc hồ sơ, gói, giá tham khảo; bấm **"Gửi yêu cầu đặt lịch"** (khách: S-27 rồi về S-21). Không có nút mua (F-10 ĐK 22). Đang nghỉ nhận lịch: không có nút (F-10 ĐK 29). *Trước 22/12/2026: "bấm Đặt lịch"* | S-21, S-27, S-28 | **thiếu trạng thái** | prototype/index.html (#expert, luồng cũ); hiện hành: `ux-luong/` UX03 | Chưa có ảnh riêng; chưa quan sát |
| S-21 | Đặt lịch: soạn yêu cầu | Người dùng | S-20, S-13 | Nêu nhu cầu, 1–3 giờ ưu tiên, gói quan tâm (tùy chọn), ghi chú đính kèm; xem trước; gửi yêu cầu. **Chưa** chia sẻ hồ sơ, chưa giữ giờ, chưa mua (F-11 ĐK 25, 41); chọn dữ liệu cho buổi chỉ sau khi có lịch chính thức. *Trước 22/12/2026: "Chọn gói, giờ, … dữ liệu chia sẻ cho buổi"* | S-22 | **thiếu trạng thái** | prototype/index.html (#book, luồng cũ); hiện hành: `ux-luong/` UX03 | prototype/screens/{phone,desk}-book-B.png; regression/*-book-default.png. AI chụp, luồng cũ; hiện hành: `trinh-po-r13/` 31 |
| S-22 | Lịch hẹn của tôi | Người dùng | Hồ sơ; thư | Tách "Đề nghị" và "Lịch đã xác nhận"; đồng ý đúng một đề nghị; sau xác nhận chọn dữ liệu chia sẻ; xem trạng thái lịch và bàn giao, đường dẫn họp, phản đối trong 7 ngày, hủy | S-23, "Báo vấn đề" (F-11 ĐK 37, chưa có mã màn) | **thiếu trạng thái** | prototype/index.html (#bookings) | prototype/screens/desktop-frame-bookings.png. AI chụp |
| S-23 | Xem tổng kết đã bàn giao | Người dùng | S-22, thư | Đọc; lưu thành ghi chú; hỏi tiếp; xóa | S-12, S-14 | **thiếu trạng thái** | Không có | Không có mẫu; chưa quan sát |
| S-24 | Quyền riêng tư (4 phần) và xóa dữ liệu | Người dùng | Hồ sơ, menu | Bật/thu hồi quyền theo mục đích; xóa lá số/ghi chú/phiên/Tâm sự/tài khoản (F-13) | Từng phần; S-28 | **thiếu trạng thái** | prototype/index.html (#privacy), prototype/f02.html | prototype/screens/f02-{phone,desk}-quyen-rieng-tu.png. Nút xóa trong index.html chưa có hành vi |
| S-25 | Thông tin hỗ trợ khẩn cấp | Tất cả | Chân trang, thẻ ở lần gửi | Đọc thông tin hỗ trợ; không cần AI | Quay lại màn trước | **thiếu trạng thái** | prototype/index.html (#help) | Chưa có ảnh riêng; chưa quan sát |
| S-26 | Thư thông báo và trang đích khi mở liên kết | Tất cả | Mở thư | Thư trung lập; mở liên kết thì đăng nhập, kiểm lại quyền | Đích sau kiểm lại | **đã có đủ** | prototype/f02.html (hộp thư giả) | f02-ket-qua.txt; ảnh không có riêng |
| S-27 | Đăng nhập để tiếp tục (+ biến thể phiên hết hạn) | Khách | Hành động cần đăng nhập; phiên hết | Đăng nhập/đăng ký; hiện 'sẽ không tự gửi' | Đúng đích | **đã có đủ** | prototype/f02.html | prototype/screens/f02-{phone,desk}-het-phien.png. AI chụp |
| S-28 | Nội dung không khả dụng | Tất cả | Đích bị ẩn/xóa/thu hẹp/không đủ quyền | Đọc thông báo chung, không lộ lý do | Khám phá (chưa nêu rõ) | **thiếu trạng thái** | prototype/f02.html (#s28), prototype/index.html | f02-*; f01-ket-qua.txt. Chưa thấy nút đi tiếp/hỗ trợ trong đặc tả |
| S-29 | Xác nhận mở rộng phạm vi / xác nhận lại sau sửa | Người dùng | S-17, S-18 | Xem trước, cảnh báo bốn ý, xác nhận; phản hồi cũ xác nhận riêng | S-18 | **thiếu trạng thái** | prototype/index.html (#post, nút phạm vi) | Chưa có ảnh riêng |
| S-30 | Chuyên gia: hồ sơ, gói, khung giờ | Chuyên gia | Công việc của tôi (chưa có mã) | Sửa hồ sơ, gói; đăng khung giờ không giao nhau | S-31 | **thiếu trạng thái** | Không có | Không có mẫu; chưa quan sát |
| S-31 | Chuyên gia: yêu cầu cần phản hồi, lịch sắp tới, đường dẫn họp | Chuyên gia | Thư; Công việc của tôi | "Nhận theo yêu cầu", "Đề xuất khác", "Hỏi làm rõ", "Từ chối" (F-11 ĐK 24, 34); nhập đường dẫn https sau khi có lịch; chỉ thấy phần dữ liệu được chia sẻ | S-32 | **thiếu trạng thái** | Nguyên mẫu chính: không có; mô phỏng ở `ux-luong/` UX03 | Xem R-22; chưa người quan sát |
| S-32 | Chuyên gia: danh sách bàn giao, soạn, gửi tổng kết | Chuyên gia | Công việc của tôi; thư | Soạn/gửi tổng kết; khóa khi bị ngưng hoặc mất quyền; thiếu: hạn và đầu ra còn thiếu (M2) | S-23 | **thiếu trạng thái** | Không có | Không có mẫu; chưa quan sát |
| S-40 | Quản trị: mời, bật, tạm ngưng chuyên gia | Quản trị | /admin | Mời qua email; xem hồ sơ chờ bật; bật hoặc yêu cầu sửa; tạm ngưng/khôi phục | S-43 | **thiếu trạng thái** | Không có | Không có mẫu; chưa quan sát |
| S-41 | Quản trị: kho tri thức (4 tab) | Quản trị | /admin | Nguồn, Nội dung, Cần xử lý, Khoảng trống; gửi rà, duyệt, thu hồi (xem tác động) | Chi tiết nguồn/nội dung | **thiếu trạng thái** | prototype/km-admin.html; prototype/km-hanh-trinh.html | prototype/screens/km-hanh-trinh-{desktop,mobile}.png; km-hanh-trinh 14 kiểm đạt (wireframe). AI chụp |
| S-42 | Quản trị: báo cáo nội dung, ẩn/xóa/khóa | Quản trị | /admin | Xem nội dung đúng phạm vi người báo cáo; ẩn, xóa, khóa kèm lý do | Thông báo lý do | **thiếu trạng thái** | Không có | Không có mẫu; chưa quan sát |
| S-43 | Quản trị: lịch tối thiểu, Cần kiểm tra, Cần xử lý, đếm ngược 48 giờ | Quản trị | /admin | Ghi nhận vắng mặt, xử lý phản đối; thấy dữ liệu lịch tối thiểu | — | **thiếu trạng thái** | prototype/index.html (một bảng nhỏ trong #admin) | Một dòng bảng; chưa có ảnh riêng |
| S-44 | Quản trị: lượt AI, chi phí, ngân sách, cấp thêm lượt | Quản trị | /admin | Đổi hạn mức, cấp thêm lượt, xem cảnh báo 50/75/90% | — | **thiếu trạng thái** | Không có | Không có mẫu; chưa quan sát |
| S-45 | Quản trị: số liệu Phụ lục A | Quản trị | /admin | Xem tỷ lệ kèm mẫu số; xuất tệp | Tệp xuất | **thiếu trạng thái** | Không có | Không có mẫu; chưa quan sát |
| S-46 | Quản trị: khoảng trống tri thức (nhập tay) | Quản trị | /admin (tab Khoảng trống) | Nhập, sửa, xóa mục; không nguyên văn chat | — | **thiếu trạng thái** | prototype/index.html (#admin); prototype/km-admin.html | Chưa có ảnh riêng; km-hanh-trinh có tab |
| S-47 | Quản trị: đề cử nội dung cộng đồng (P1) | Quản trị | — | REQ-48 hoãn khỏi pilot | — | **ngoài pilot** | Không có | Ngoài pilot |
| S-50 | Đánh giá chuyên gia (REQ-15) | Người dùng | — | P1, ẩn trong pilot; không có tab hoặc nút rỗng | — | **ngoài pilot** | Không có | Ngoài pilot |
| S-51 | Lọc chuyên gia nâng cao (REQ-49) | Người dùng | — | P1, ẩn trong pilot; không có tab hoặc nút rỗng | — | **ngoài pilot** | Không có | Ngoài pilot |
| S-52 | Hỏi chuyên gia trước khi đặt lịch (REQ-43) | Người dùng, Chuyên gia | — | P1, ẩn trong pilot; không có tab hoặc nút rỗng | — | **ngoài pilot** | Không có | Ngoài pilot |
| S-53 | Hỏi tiếp trong chủ đề (REQ-36) | Người dùng | — | P1, ẩn trong pilot; không có tab hoặc nút rỗng | — | **ngoài pilot** | Không có | Ngoài pilot |
| S-54 | Báo vắng tự phục vụ (REQ-44) | Người dùng, Chuyên gia | — | P1, ẩn trong pilot; không có tab hoặc nút rỗng | — | **ngoài pilot** | Không có | Ngoài pilot |

### 3.1b Bảng B: trạng thái từng màn (Đ riêng / c chung / T thiếu / – không áp dụng)
| Mã | Rỗng | Chờ | Lỗi | Hết phiên | Mất quyền | Dữ liệu cũ | Lặp | Tiếp tục |
|---|---|---|---|---|---|---|---|---|
| S-01 | c | c | c | T | c | T | – | T |
| S-02 | – | Đ | Đ | Đ | – | Đ | Đ | Đ |
| S-03 | – | Đ | Đ | Đ | – | Đ | Đ | Đ |
| S-04 | Đ | c | Đ | – | – | Đ | – | Đ |
| S-05 | – | c | Đ | – | Đ | Đ | Đ | Đ |
| S-06 | c | c | c | T | Đ | T | T | T |
| S-07 | c | c | c | T | Đ | T | c | T |
| S-08 | c | c | c | T | T | T | – | T |
| S-09 | – | c | Đ | T | Đ | T | Đ | T |
| S-10 | c | c | c | T | T | Đ | – | T |
| S-11 | c | c | c | T | T | Đ | – | T |
| S-12 | Đ | c | Đ | T | Đ | Đ | Đ | Đ |
| S-13 | – | c | Đ | T | Đ | Đ | Đ | Đ |
| S-14 | Đ | Đ | Đ | T | Đ | Đ | Đ | T |
| S-15 | c | c | c | T | T | T | – | T |
| S-16 | Đ | c | Đ | – | Đ | Đ | – | T |
| S-17 | c | c | Đ | T | Đ | Đ | Đ | T |
| S-18 | Đ | c | Đ | T | Đ | Đ | Đ | T |
| S-19 | Đ | c | Đ | – | – | Đ | – | T |
| S-20 | – | c | c | – | Đ | Đ | – | T |
| S-21 | – | c | Đ | T | Đ | T | Đ | T |
| S-22 | Đ | c | c | T | Đ | T | T | T |
| S-23 | – | c | c | T | Đ | T | – | T |
| S-24 | c | c | Đ | T | Đ | Đ | Đ | Đ |
| S-25 | – | – | c | T | – | – | – | Đ |
| S-26 | – | – | Đ | Đ | Đ | Đ | Đ | Đ |
| S-27 | – | c | Đ | Đ | Đ | Đ | Đ | Đ |
| S-28 | – | – | – | – | Đ | Đ | – | T |
| S-29 | – | c | Đ | T | Đ | Đ | Đ | Đ |
| S-30 | c | c | Đ | T | Đ | Đ | T | T |
| S-31 | c | c | c | T | Đ | Đ | Đ | T |
| S-32 | c | c | c | T | Đ | T | T | T |
| S-40 | c | c | c | T | Đ | T | Đ | T |
| S-41 | Đ | c | Đ | T | Đ | Đ | Đ | Đ |
| S-42 | c | c | c | T | Đ | T | Đ | T |
| S-43 | c | c | c | T | Đ | T | Đ | T |
| S-44 | c | c | c | T | Đ | T | Đ | T |
| S-45 | Đ | c | c | T | Đ | Đ | – | T |
| S-46 | Đ | c | Đ | T | Đ | T | Đ | T |
| S-47 | – | – | – | – | – | – | – | – |
| S-50 | – | – | – | – | – | – | – | – |
| S-51 | – | – | – | – | – | – | – | – |
| S-52 | – | – | – | – | – | – | – | – |
| S-53 | – | – | – | – | – | – | – | – |
| S-54 | – | – | – | – | – | – | – | – |

**Ghi chú đọc bảng B (điều cần PO biết):**
- Cột *Hết phiên*: chỉ S-02, S-03, S-26, S-27 có quy tắc riêng. Khôi phục chữ khi đăng nhập lại cùng tài khoản/trang/quyền và bỏ chữ khi đổi tài khoản (F-02, `hanh-trinh-rui-ro-ket-qua.txt` ca Q1) là quy tắc xuyên màn nhưng **chưa nêu màn soạn nào áp dụng** (S-07, S-12, S-13, S-14, S-17, S-21, S-32 đều `T`). Đề xuất: PO xác nhận danh sách màn có "chữ đang soạn" cần khôi phục.
- Cột *Dữ liệu cũ* (trang mở lâu nhưng nội dung đã đổi): có riêng ở F-01 ĐK 5, F-03 ĐK 8, F-04 ĐK 22, F-07 ĐK 26 (nút duyệt cũ), F-05 ĐK 18; chưa có cho gói thay đổi giữa lúc xem và xác nhận (S-20, S-21) và cho tổng kết đã giao (S-23).
- Cột *Tiếp tục* (cách đi tiếp khi bị chặn): ux.md mục 7 chỉ nêu "đúng một hành động tiếp" cho trạng thái rỗng. Các màn lỗi/không khả dụng (S-28) chưa nêu nút đi tiếp hoặc đường hỗ trợ cụ thể.
- Nguyên mẫu `index.html` có bộ chọn 8 trạng thái (Bình thường, Rỗng, Đang tải, Lỗi, Thiếu quyền, Hết lượt cá nhân, Hết ngân sách chung, Lỗi dịch vụ AI) nhưng **chưa kiểm được màn nào phản ứng đúng với từng trạng thái**: chưa có ảnh theo trạng thái ngoài `regression/*P05-quota.png`. Ghi: chưa kiểm tra.

### 3.2 Màn chưa có mã nhưng đã được mô tả
| Nhãn tham chiếu | Màn | Nguồn | Vai trò | Quyết định và điểm ra | Bản mẫu | Ảnh | Phân loại |
|---|---|---|---|---|---|---|---|
| F02-U1 | Kiểm tra email | F-02 mục Màn hình | Khách | Chờ bấm liên kết; gửi lại (60 giây, 5 thư/24 giờ); sang U2 | `f02.html #checkmail` | `f02-*-kiem-tra-email.png` | thiếu mã (đặc tả đủ trạng thái) |
| F02-U2 | Đặt mật khẩu để hoàn tất | F-02 | Khách | Đặt mật khẩu, tự khai 18+ và chính sách lúc xác nhận; không tự đăng nhập | `f02.html` | không có ảnh riêng | thiếu mã |
| F02-U3 | Email đã được xác nhận | F-02 | Khách | Sang S-03 | `f02.html` | không có | thiếu mã |
| F02-U4 | Liên kết không dùng được | F-02 | Khách | Nhận liên kết mới | `f02.html #badlink` | không có | thiếu mã |
| F02-U5 | Đặt mật khẩu mới | F-02 | Khách | Đặt lại; phiên kết thúc; thư báo | `f02.html #doreset` | không có | thiếu mã |
| F02-U6 | Hộp hỏi quyền tại chỗ | F-02 | Người dùng | Cấp hoặc từ chối; từ chối thì tiếp tục không dùng dữ liệu cá nhân | `f02.html (data-act grant-*)` | không có | thiếu mã |
| S-09b | Chọn phương pháp | ux.md mục 11 (CH-02, chưa duyệt) | Người dùng | Một hay nhiều phương pháp, "Tôi chưa rõ, giúp tôi chọn"; chưa xác nhận thì chưa tạo kết quả | `index.html #method` | không có ảnh | gộp trong S-09; đặc tả chưa duyệt |
| S-10b | So sánh hai bản cùng đầu vào | ux.md mục 11 | Người dùng | Xem điểm khác, không kết luận "khác biệt nhỏ" | không thấy route riêng | không có | thiếu mẫu |

### 3.3 Kho tri thức: ánh xạ KM-Sxx về S-41/S-46 và bằng chứng
| Nhãn | Vùng trong màn | Có trong `km-admin.html` / `km-hanh-trinh.html` | Ghi chú trạng thái |
|---|---|---|---|
| KM-S01 Hàng chờ | tab Cần xử lý (bộ lọc) | có (km-hanh-trinh phần "Cần xử lý") | không hiện số giả |
| KM-S02 Danh mục nguồn | tab Nguồn | có (bảng nguồn, quyền theo mục đích) | rỗng, người khác đang sửa có nút thử |
| KM-S03 Chi tiết nguồn và tác động | ngăn chi tiết | có (nút Thu hồi xem tác động, Xác nhận thu hồi) | |
| KM-S04 Thư viện và chi tiết | tab Nội dung | có K-DEMO-001 (Gửi rà, Duyệt bị chặn, Xem trước, Ghi nhận xác nhận chuyên môn) | nút "Đổi nhóm B→A" có để chứng minh bị chặn, không phải thao tác mới |
| KM-S05 Quan hệ, điều kiện luận giải | vùng trong chi tiết | không | hoãn (đồ thị, Rule Builder) |
| KM-S06 Hàng chờ review | tab Cần xử lý | một phần | |
| KM-S07 Khoảng trống (S-46) | tab Khoảng trống | có tab | sửa/xóa mục lỡ ghi dữ liệu cá nhân (F-07 ĐK 33): chưa thấy trong mẫu |
| KM-S08 Test & Quality | tài liệu | không | mở rộng, ngoài MVP |
| KM-S09 Phiên bản/nhật ký | tab trong chi tiết nội dung | không thấy | thiếu mẫu |
Trạng thái đặc biệt đã có mẫu: danh sách rỗng, người khác đang sửa. **Chưa có mẫu:** không quyền, mất mạng giữ chữ, nguồn đổi version, tài liệu ngoài không mở được, chỉ còn lịch sử (đều có trong knowledge-management-ux.md mục 3). Bằng chứng: `km-hanh-trinh.cjs` 14 kiểm đạt (wireframe), ảnh `km-hanh-trinh-{desktop,mobile}.png`; không phải kiểm cổng máy chủ.

## 4. VIS-xx: màn nào chịu kiểm
| Ca | Nội dung | Màn chịu kiểm | Bản mẫu có kiểm? |
|---|---|---|---|
| VIS-01 | Khách mở bài Internet có phản hồi chỉ thành viên | S-16, S-18 | một phần: khách chỉ thấy r1 (ket-qua-thao-tac.txt); HTML/API/cache chưa kiểm |
| VIS-02 | Khám phá vào chủ đề Thành viên, quyền đổi khi đăng nhập | S-05, S-27, S-18, S-28 | một phần (F-01 ĐK 3, 5, 17; f02) |
| VIS-03 (b, c) | Mở rộng, thu hẹp, mở lại | S-17, S-29, S-18 | một phần (thu hẹp, hạ phạm vi; J1 trong hanh-trinh-rui-ro) |
| VIS-04 (b) | Rút, ẩn, xóa | S-18, S-28, S-12, S-42, S-24 | một phần (ẩn thread, ghi chú mất nguồn) |
| VIS-05 (b) | Xem trước khớp dữ liệu khách nhận | S-17, S-29 | chưa kiểm (chỉ khớp ở giao diện giả) |
| VIS-06 | Gói chuyên gia với khách | S-19, S-20, S-27, S-28 | một phần |
| VIS-07 | Dữ liệu cũ | S-24 ("Dữ liệu cũ chưa rõ quyền"), S-18 | có trong f02 (data-legacy) |
| VIS-08 | 404 giống nhau | S-28 | chưa kiểm ở phía máy chủ |

## 5. Màn còn thiếu (thiếu hẳn) và các điểm GAP lớn
Mỗi mục: căn cứ vì sao coi là thiếu; có trong pilot không; đề xuất tối thiểu. **Chưa phải quyết định**, chờ PO.

### M1. Phản ánh khi chưa nhận bài, và vụ việc (THIẾU HẲN; chưa có trong pilot đã duyệt)
*Cập nhật 22/12/2026: bản nháp nay **có hành vi** (F-11 ĐK 37, 51, 52: "Báo vấn đề" từ khi có yêu cầu; hàng việc điều phối) và có mô phỏng ở `ux-luong/` UX04. Vẫn chưa có mã màn, chưa được PO duyệt, chưa có người tiếp nhận. Các dòng dưới là hiện trạng lúc Review 10.*
- **Căn cứ:** tìm `phản ánh` trong `docs/features/` và `docs/design/`: **0 kết quả**. F-11 chỉ có "phản đối buổi đã diễn ra trong 7 ngày" (S-22), bàn giao Quá hạn (thư cho hai bên) và F-12 chỉ là báo cáo nội dung cộng đồng. Review 10 mục 4.2 và DSP-04, 06, 16, 22 đòi một đường phản ánh độc lập với phản đối buổi; DSP-16 ghi rõ "thiếu đường khiếu nại nếu chỉ còn nút phản đối buổi". Ca mẫu 11 giờ 01 ngày 07/01 (bấm hai lần do mất mạng) chưa có màn nào để trình diễn. Review 10 đã yêu cầu ghi GAP và đề xuất đường thủ công có chủ trì.
- **Pilot:** không có REQ/F sở hữu; chỉ làm khi PO chọn mô hình dịch vụ (pilot miễn phí, hoặc trả trực tiếp có người xử lý).
- **Màn tối thiểu đề xuất (nếu PO đồng ý):** M1a Người dùng gửi phản ánh từ S-22 (chọn loại: chưa nhận bài, bài thiếu so với gói đã chốt, lý do khác; hiện cam kết đã chốt và hạn; xem trước dữ liệu sẽ gửi; chống gửi trùng); M1b Người dùng theo dõi vụ việc (trạng thái, mốc, bước tiếp); M1c Chuyên gia thấy phản ánh thuộc mình, yêu cầu giải thích, nộp phản hồi, **không có quyền kết luận vụ việc của chính mình**; M1d Quản trị xem vụ việc tối thiểu (chỉ phần cam kết và lý do, theo CON-11). Các nút này **chưa có hành vi trong đặc tả** nên trong ma trận hành động chỉ ghi GAP (xem `ma-tran-hanh-dong.md`).

### M2. Chuyên gia thấy hạn gần nhất và đầu ra còn thiếu (THIẾU HẲN ở dạng màn tổng; S-32 thiếu trạng thái)
- **Căn cứ:** ux.md mục 3 nói chuyên gia có khu "Công việc của tôi (khung giờ, yêu cầu, bàn giao, hồ sơ, gói)" nhưng khu này **không có mã S-xx**, không có mẫu. S-32 chỉ nêu "danh sách bàn giao, soạn và gửi". F-11 nêu hạn bàn giao = giờ kết thúc cuối cùng + thời hạn gói, đánh dấu muộn không đổi hạn, Quá hạn; **không nêu** trường "đầu ra còn thiếu so với gói" (từng thành phần đã cam kết, Review 10 mục 4.1) và không nêu thứ tự theo hạn.
- **Đề xuất tối thiểu:** một danh sách "Việc của tôi" sắp theo hạn gần nhất, mỗi dòng: lịch/mã, hạn gốc và dấu trễ, đầu ra đã cam kết (đã gửi/còn thiếu), trạng thái khóa quyền (bị ngưng, quyền chia sẻ đã thu hồi), phản ánh gắn với lịch. Không chứa nội dung riêng của khách ngoài phần được chia sẻ.

### M3. Xem điều kiện gói đã chốt (THIẾU HẲN)
- **Căn cứ:** F-11 ĐK 1 lưu giá, thời lượng, hình thức, hạn bàn giao theo lúc đặt (`package_snapshot`), nhưng không màn nào cho **cả hai bên xem lại đúng điều kiện đã chấp nhận** (S-22 nêu trạng thái, đường dẫn, phản đối, báo vắng; S-32 không nêu). Review 10 mục 4.1 yêu cầu: tóm tắt điều kiện trước xác nhận, xem lại sau đặt kể cả khi gói sửa hay ngừng, yêu cầu xem lại nếu đổi giữa lúc xem và xác nhận. Trường hiện có của gói (F-10) không có việc bao gồm và loại trừ, quyền hỏi tiếp, hủy (F-11 mục 17: hạn hủy "chưa định nghĩa, chờ PO"); đây là GAP về nội dung màn, không chỉ về màn.
- **Đề xuất tối thiểu:** (a) khối "Điều kiện bạn sắp chấp nhận" ở S-21 trước nút gửi; (b) trang "Điều kiện đã chốt" mở từ S-22, S-23 và danh sách bàn giao của chuyên gia, chỉ đọc; (c) trạng thái "Gói đã đổi, xem lại" nếu gói đổi trước xác nhận.

### M4. Hộp "Việc cần xử lý" của quản trị (THIẾU HẲN)
- **Căn cứ:** knowledge-management-ux.md mục 1 có module "Tổng quan / Việc cần xử lý" (F-07/10/11/12/14, "lối vào danh sách đang hoạt động; dashboard tổng hợp mở rộng là đề xuất") và mục cuối "chỉ điều hướng tới danh sách đã có". Không có mã S-xx, không mẫu (`km-admin.html` chỉ có bốn tab kho; `index.html #admin` có một bảng lịch nhỏ).
- **Đề xuất tối thiểu (theo đúng ràng buộc Review 10: không bảng điều khiển nâng cao):** một danh sách duy nhất gộp việc của S-40, S-41 (Cần xử lý), S-42, S-43, S-44; bộ lọc: hạn, chủ trì, lý do chờ, bước tiếp; mỗi dòng chỉ là liên kết sang màn gốc; hiển thị "chưa phân công"; không có nội dung riêng; số đếm theo quyền người xem. Trạng thái cần có: rỗng ("Không có việc cần xử lý"), một quản trị duy nhất (không có người thay thế, DSP-19), việc quá hạn.

### M5. Quản trị: Tài khoản và quyền (THIẾU HẲN)
- **Căn cứ:** sitemap quản trị liệt kê "Tài khoản & quyền (F-02/12/13): trạng thái vi phạm, hỗ trợ khôi phục sau quyết định, xóa; không đọc hồ sơ riêng" nhưng không có S-xx. S-42 chỉ nói "ẩn/xóa/khóa". Chưa có màn mở khóa, theo dõi yêu cầu xóa đang chạy (30 ngày), hay "hết hạn khóa" (F-12 bổ sung Review 09 là đề xuất chưa duyệt). Liên quan UX06.

### M6. Hỗ trợ khi không vào được tài khoản (THIẾU HẲN)
- **Căn cứ:** F-12 khóa tài khoản trả thông báo giống sai mật khẩu (F-12 ĐK 5); F-02 mất thư, hết hạn liên kết có "Liên kết không dùng được" kèm gửi lại, nhưng **không có đường liên hệ hỗ trợ** cho người bị khóa, mất email hay cần yêu cầu dữ liệu sau xác minh (Review 10 mục 6: F-02, 12, 13). S-25 là hỗ trợ khẩn cấp tâm lý, không phải hỗ trợ tài khoản.

### M7. Trạng thái "đang xóa" và nút xóa (THIẾU TRẠNG THÁI; nguyên mẫu chưa có hành vi)
- Trong `index.html`, hai nút "Xóa một lá số" và "Xóa tài khoản" chỉ là nhãn (không có xử lý click); không có màn xem tác động, nhập "XÓA" + mật khẩu hay "Đang xóa, tối đa 30 ngày" mặc dù F-13 mô tả. Cần bổ sung mẫu trước khi dùng làm bằng chứng cho UX06.

### M8. Trung tâm thông báo trong ứng dụng (THIẾU HẲN, hạng thấp)
- ux.md mục 3 nói "thông báo ... ở menu trong Hồ sơ" (điện thoại) nhưng REQ-27 chỉ quy định thư; F-11 ĐK 19 yêu cầu trạng thái "Cần kiểm tra" thấy được trong ứng dụng. Không có S-xx cho danh sách thông báo. Đề xuất: nếu PO không muốn thêm màn, ghi rõ "chỉ thông báo qua thư và trạng thái trên S-22/S-32/S-43".

### M9. GAP trạng thái ở màn đã có mã (tóm lược)
- S-14: câu hỏi "thế còn chuyện lần trước?" sau 7 ngày khi phiên cũ đã xóa hoặc có hai lá số: chưa có trạng thái "hỏi lại khi mơ hồ" (Review 10 mục 6 hàng F-05, 06, 09). Thuộc UX02.
- S-12/S-13: có "Phần trích không còn khả dụng" (mẫu có), nhưng chưa có trạng thái "chỉ còn chữ tự viết" đã quan sát bằng ảnh nhánh sau một tuần.
- S-22/S-43: phản đối có "Cần kiểm tra" nhưng thiếu tách thời hạn phản đối buổi, hạn giao bài, hạn hỏi tiếp, hạn phản ánh (Review 10 mục 4.2) trên cùng màn.
- S-41: chưa có mẫu cho "một admin thiếu người xác nhận" ngoài K-DEMO-001 và cho "mất mạng giữ chữ".
- Tất cả màn chuyên gia (S-30..S-32) và quản trị (S-40, S-42, S-44, S-45): chưa có mẫu.

## 6. Màn cần cho từng luồng UX01..UX07
| Luồng | Màn bắt buộc | Nhánh phải trình diễn và màn gánh | Có bản mẫu | Thiếu / GAP |
|---|---|---|---|---|
| UX01 Khám phá, đăng nhập, thảo luận | S-04, S-05, S-27, S-02, S-03, F02-U1..U6, S-18, S-28, S-26 | Đúng đích, không tự gửi (S-27 dòng "không tự gửi", F-02 bảng đích). Chủ đề đổi quyền lúc đăng nhập: S-28 (F-02: "không chuyển sang chủ đề khác") | Có (index.html, f02.html; ảnh f02-*-khach-chu-de-thanh-vien) | Phần chủ đề đổi quyền giữa lúc đăng nhập mới kiểm ở giả lập; chưa có ảnh nhánh |
| UX02 Lập lá số, hỏi, lưu, một tuần sau | S-08, S-09/S-09b, S-10, S-10b, S-11, S-12, S-13, S-14, S-15, S-24 | Thiếu giờ: S-09 ba mức giờ, S-10 không vẽ nhà. Thay phương pháp: S-09b, S-10b, S-11. Nguồn cũ mất quyền, chỉ còn chữ tự viết: S-12, S-13. Quay lại sau một tuần: S-12, S-15 | Có một phần (kiểm bằng mã, không ảnh) | S-10b chưa có mẫu; S-14 thiếu "hỏi lại khi mơ hồ" (M9); nhánh một tuần chưa có ảnh |
| UX03 Hồ sơ chuyên gia, gói, đặt, chia sẻ | S-19, S-20, S-21, S-22, S-27, S-24 (quyền chia sẻ theo buổi), S-23, **M3** | Đầu ra, hủy, hỏi tiếp nằm trong đề nghị (F-11 ĐK 26). Thứ tự: yêu cầu (S-21) → chuyên gia phản hồi (S-31) → đồng thuận (S-22) → hoàn tất gói → chia sẻ dữ liệu (F-11 ĐK 23–28, 40, 41). Không có nút mua trước đồng thuận. *(Sửa 22/12/2026; trước: đặt và chia sẻ cùng lúc ở S-21)* | Có (book B, bookings, regression) | **M3 thiếu hẳn**; hạn hủy chưa định nghĩa; quyền hỏi tiếp chưa là trường của gói |
| UX04 Đã gặp, nợ bài, phản ánh, xử lý | S-22, S-31, S-32, S-43, S-23, **M1**, **M2** | Cùng P1 qua ba vai (người dùng S-22, chuyên gia S-32/M2, quản trị S-43/M4); giao đủ; chuyên gia bị ngưng (S-32 khóa, S-22/S-43 "Cần xử lý") | Một phần: S-22 và một dòng S-43 | **M1, M2 thiếu hẳn**; S-31, S-32 không mẫu |
| UX05 Nhập nguồn, rà, duyệt, thu hồi | S-41 (4 tab, KM-S01..S09), S-46, **M4** | Xem trước phạm vi đọc và AI riêng, đổi phiên bản, một admin thiếu người xác nhận (K-DEMO-001) | Có (km-admin.html, km-hanh-trinh.html; ảnh) | So sánh version và nhật ký thiếu mẫu; M4 thiếu hẳn |
| UX06 Khóa, hỗ trợ, yêu cầu xóa | S-42, S-03, S-24, **M5**, **M6**, **M7** | Không còn liên kết; vụ việc chưa đóng; không cấp lại quyền trái phép | Rất ít (nút xóa không hành vi) | **M5, M6 thiếu hẳn; M7 thiếu mẫu** |
| UX07 AI hết lượt hoặc ngân sách | S-14, S-25, S-44, S-05, S-12, S-15 | Không câu trả lời giả (nhãn khác nhau cho ba nguyên nhân); vẫn đọc, xem lịch sử, hỗ trợ; cách tiếp tục ngoài AI: S-20 (gợi ý chuyên gia chỉ có khi AI từ chối câu hỏi y tế/pháp lý, chưa nêu cho hết lượt) | Có một phần (bộ chọn trạng thái, ảnh regression P05-quota; J6 trong ket-qua) | S-44 không mẫu; "cách tiếp tục ngoài AI" chưa có đặc tả riêng |

## 7. Đề xuất bước tiếp cho PO (không tự thực hiện)
1. Chốt 4 điểm cần quyết: có mở đường phản ánh trong pilot không (M1); điều kiện gói bắt buộc hiển thị (M3: việc bao gồm, loại trừ, hỏi tiếp, hủy); có thêm hộp "Việc cần xử lý" như một màn có mã (M4); có đường hỗ trợ tài khoản (M6).
2. Nếu đồng ý, đi qua /spec-change để cấp mã S-xx; chưa dùng "M…" trong đặc tả.
3. Trước khi dựng bản mẫu mới: sửa nút xóa không hành vi (M7) và chụp ảnh có mã bước cho 9 màn pilot chưa có mẫu và 26 màn pilot chưa có ảnh, ghi rõ người hay AI quan sát.

## 8. Cập nhật Review 12 (bản mẫu luồng `prototype/ux-luong/`)
Ghi nhận của tác tử AI; không phải duyệt của PO. Bản mẫu luồng là mô phỏng dữ liệu giả, **không** cấp mã S-xx mới và không thay đặc tả.

**Số liệu trước / sau (không đổi):**

| Chỉ số | Trước Review 12 | Sau Review 12 |
|---|---|---|
| Mã S-xx | 45 = 6 đủ + 33 thiếu trạng thái + 6 ngoài pilot | 45 = 6 + 33 + 6 (không đổi) |
| Màn thiếu hẳn, chưa có mã, ngoài 45 | 10 (M1a..M1d, M2..M8) | 10 (không đổi; M1, M2, M3 nay có mô phỏng nhưng vẫn chưa có mã, chưa có đặc tả) |
| Có bản mẫu (nguyên mẫu chính) | 30/39 | 30/39 (không đổi cách đếm) |
| Có mô phỏng nếu tính thêm `ux-luong/` | (chưa tính) | 32/39: thêm S-31 (chuyên gia "Cần phản hồi": nhận / đề xuất khác / hỏi làm rõ / từ chối) và S-32 một phần (chuyên gia "Bài cần giao", gửi bàn giao ở UX04-S2). Còn 7 màn pilot chưa có mẫu: S-15, S-23, S-30, S-40, S-42, S-44, S-45 |
| Người quan sát | 0 | 0 người; AI xem 49 ảnh (R-22) |

**Màn / trạng thái mô phỏng mới hoặc đổi trong `ux-luong/` (ứng viên, không tính vào các con số trên):**

| Luồng | Mô phỏng ở vòng này | Màn S-xx / M liên quan | Ghi chú |
|---|---|---|---|
| UX03 (viết lại) | Điểm vào 5 lối (không có Mua trước đồng thuận); Gửi yêu cầu (1–3 giờ ưu tiên, gói tùy chọn); Chuyên gia xem xét; Đề nghị có bảng so sánh và hạn; Giữ chỗ / hoàn tất (0 đồng gộp; có phí MÔ PHỎNG); Lịch của tôi tách "Đề nghị" / "Lịch đã xác nhận"; Việc của tôi (chuyên gia); hàng việc điều phối | S-20, S-21, S-22 (tách hai phần), S-31, S-32, M3 (bảng điều kiện đề nghị), M4 (một phần) | Trạng thái mới: chờ chuyên gia, cần làm rõ, từ chối, đề nghị hết hiệu lực / quá hạn, giờ đã có người giữ, đang giữ / hết giữ chỗ, chờ đối soát. Mọi mốc là ĐỀ XUẤT |
| UX04 | Bảng bốn trục; mốc 11/03/2027 10:59 / 11:00 / 11:01; Báo vấn đề độc lập (một vụ, nhiều diễn biến); hàng việc điều phối | S-22, S-23 (một phần), S-32, S-43, M1, M2, M4 | "Giao tại đúng mốc là đúng hạn", cửa sổ phản đối: ĐỀ XUẤT |
| UX01 | Chưa gửi / đã gửi; hết phiên che nháp, khôi phục đúng tài khoản | S-27, F02-U1..U6 | Giữ nháp khi hết phiên: ĐỀ XUẤT |
| UX07 | 5 thẻ "Bạn vẫn có thể" bấm được, thêm "Lưu câu hỏi riêng" | S-14, S-25 | |
| UX08 | "Bạn còn làm được" bấm được; "Xóa lá số" có trạng thái | S-12, S-13, S-15 (một phần) | |
| HT1, HT2, HT3 | Ba hành trình mục 7 có tiêu chí đạt | S-09, S-10, S-27/S-28, S-12, S-22 | |

Ảnh: `prototype/screens/ux-luong/r12/` (132), bộ trình PO `prototype/screens/ux-luong/trinh-po/` (32), kiểm kê ảnh cũ `prototype/screens/ux-luong/KHO-ANH.md`. Mục 6 ở trên giữ nguyên làm lịch sử; các dòng UX03, UX04, UX07 đọc kèm bảng này.

## 9. Cập nhật 2026-12-22 (sau R-23)
*Sau R-26: sửa dòng S-20, S-21, S-22, S-31, UX03 (mục 6) và M1 theo luồng đặt lịch trước. Phân loại và số đếm giữ nguyên.*

Ghi nhận của tác tử AI; không phải duyệt của PO. **Các con số ở mục 8 không đổi** (45 mã = 6 + 33 + 6; 10 màn chưa có mã; 0 người quan sát). Không cấp mã mới.

| Luồng | Trạng thái mô phỏng mới hoặc đổi | Màn liên quan |
|---|---|---|
| UX03 | Hạn riêng từng giờ; hết suất trả bài; trùng giờ với chuyên gia khác; ngưng lúc giữ chỗ; quá mốc hoàn tất khi tiền chưa rõ; một chỗ giữ cho mỗi đề nghị; xin đề nghị lại trong cùng yêu cầu | S-20, S-21, S-22, S-31, M3 |
| UX03 (A1) | Hàng việc bấm được, bốn ca trực, "Chờ phân công", mốc chuyển cấp (ĐỀ XUẤT) | S-43, M4 |
| Đăng nhập | Khách bấm đặt lịch thì về màn soạn, chưa gửi; đích mất quyền có lối quay lại; lối vào từ ghi chú | S-27, S-28, S-24 |
| UX04 | Thêm nhánh hủy, không diễn ra, kết luận đã diễn ra | S-22, S-43 |
| UX05 | Một admin: nguồn ngoài danh mục A không tự duyệt (ĐỀ XUẤT) | S-41 |
| UX07 | Từ năm thẻ còn **ba lối**; trợ giúp an toàn tách riêng. Thay dòng UX07 ở mục 8 | S-14, S-25 |

Ảnh hiện hành: `prototype/screens/ux-luong/trinh-po-r13/` (32 ảnh, AI xem 32/32). `r12/` và `trinh-po/` là lịch sử.

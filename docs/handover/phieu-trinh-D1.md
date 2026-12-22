# Phiếu trình D1: đọc, đăng nhập, quay lại đúng chỗ

> **Trạng thái mới nhất (22/12/2026, Review 13):** vẫn **chưa duyệt**. Không có gì mới được PO duyệt; chỉ F-01 bản 3 là bản PO đã duyệt. F-02 bản 5 nội dung giữ nguyên; **md5 đổi từ `3050bc8288e118555c8f9af6d358400a` sang `3050bc8288e118555c8f9af6d358400a` chỉ vì sửa đường dẫn tới `changes/lich-su-review/`** (bảng đầy đủ: `md5-doi-lien-ket-2026-12-22.md`; do điều phối chọn, không phải PO duyệt). Bản mẫu mới `prototype/cat-studio/` cho PO tự dùng thử các điểm D1 bằng dữ liệu giả; đó **không** phải bằng chứng phần mềm. Bốn câu ở mục 6 tách thành D1.1a (tài khoản và điều hướng), D1.1b (quyền dữ liệu, mục 3A phần ĐK 22–26, 39), D1.2 (chữ ĐK 50), D1.3 ("Đặt lịch" về màn soạn yêu cầu, không về bước mua), D1.4 (giữ chặn #35 ca 3). Bản mẫu: D1.1a, D1.3 thử được; D1.1b thử một phần (xem trước ảnh hưởng, cổng AI giả); D1.2 và D1.4 chỉ là chữ, chờ PO. Chi tiết và ô trống cho PO: `reviews/Review-13/05-so-quyet-dinh.md`.
> **Mốc lịch sử:** các con số 425, 517 và câu "chưa rà" trong phụ lục và báo cáo cũ là **lịch sử**, đã bị thay bằng lần chạy `ux-luong` 549/549 (R-28) và kiểm lại R-29 cho bản mẫu mới (70 kiểm trình duyệt). Kiểm kê ảnh hiện hành: `prototype/screens/ux-luong/KHO-ANH-r13.md` (480 tệp, không phải 468).

**Trạng thái: để PO xem. Chưa được duyệt.** Agent soạn ngày 2026-12-22, dữ liệu giả, chưa có phần mềm thật. D1 trình độc lập, không chờ D2–D6.

## 1. Xin PO điều gì
Xác nhận phần **F-02 độc lập** nêu ở mục 3 đủ rõ để **giao Dev đánh giá**. Việc này không mở pilot, không duyệt chi, không duyệt CH nào và không đưa cả F-02 vào cột B của gói bàn giao. F-01 giữ nguyên bản 3 mà PO đã duyệt.

## 2. Tệp trình
| Tệp | md5 | Tình trạng |
|---|---|---|
| `docs/features/F-01-kham-pha-co-nguon.md` | `c0fa9d1d609bfe2d25ed24676f9ff1ad` | **không đổi**, đúng mã của bản 3 đã duyệt |
| `docs/requirements.md` | `83c87893b9ce8d293a0682b5e8ceea82` | không đổi |
| `docs/features/F-02-tai-khoan-dang-nhap-quay-lai-dong-y.md` | `3050bc8288e118555c8f9af6d358400a` | bản 5, cập nhật 2026-12-22 |
| F-02 trước lần cập nhật này | `c0f6768f6db4d9c157f2dbd17820764f` | chỉ để đối chiếu |
Tệp F-02 đổi thêm chữ nào thì phiếu này phải tính lại mã trước khi PO trả lời.

## 3. Phần được trình và phần giữ lại
D1 chỉ hỏi F-02 có đưa người dùng **về đúng màn, đúng tài khoản, đúng quyền** hay không. Nội dung màn đích thuộc đợt khác.

**PO lưu ý hai điểm về phạm vi (làm rõ 2026-12-22 theo R-24, không đổi phạm vi):**
- Mục 3A **rộng hơn** ba chữ "đúng màn, đúng tài khoản, đúng quyền": còn gồm ĐK 22, 23, 24–26, 39 và 49, tức là cấp, thu hồi và ghi sổ quyền dữ liệu, thử với **cổng AI giả**. Trả lời "Đồng ý" ở câu 1 mục 6 là đồng ý giao Dev đánh giá cả các ĐK này. Nếu PO chỉ muốn phần điều hướng thì ghi rõ loại chúng ra.
- ĐK 51e (hai đường về "Về Cộng đồng", "Về Khám phá" khi chủ đề mất quyền) nằm cùng màn S-28 với ĐK 17 nhưng vẫn ở 3B, vì cả ĐK 51 đi cùng màn đích của D6. Trong D1, ĐK 17 chỉ dùng để chứng minh không lộ nội dung và không tự gửi. *(Cập nhật sau R-26: bản mẫu nay đã có và đã kiểm hai đường về, ca UX01-b-2 và LDA-33 vế e; ĐK 51e vẫn ở 3B vì PO chưa được hỏi phần này.)*

**A. Trình trong D1**
| ĐK của F-02 | Nội dung |
|---|---|
| 1–12, 28–31, 33–35 | đăng ký, xác nhận email, đăng nhập, đăng xuất, quên mật khẩu, thời hạn phiên, năm loại thư |
| 13–15, 18, 20 | cổng cho khách và đích sau đăng nhập: **chỉ vế điều hướng và cổng**; ở 15 và 18 trừ đích chuyên gia |
| 16, 17, 19, 21 | đích giả bị bỏ qua, chủ đề đổi quyền, liên kết hết hạn, mở ở thẻ khác |
| 22, 23, 24–26, 39 | quyền dữ liệu mặc định tắt, cấp và thu hồi: vế hiển thị và sổ quyền, thử với cổng AI giả |
| 27, 36–38 | hết phiên khi đang soạn, che chữ, khôi phục đúng tài khoản, mốc thời gian, thư cảnh báo |
| 32 | hỏi lại khi chính sách đổi bản |
| 40, 44 | khôi phục tài khoản: ca 1 và ca 2; **trừ** ca hết thư và hết liên kết |
| 41–43, 45, 46 | ca kiểm bổ sung của Bộ 02 |
| 49a, 49c, 49g; 49d, 49f vế cổng giả | tách quyền Đối chiếu và quyền Dùng cho AI |
| 50 | nói rõ khi chữ soạn không khôi phục được: **đề xuất mới**, hỏi ở mục 6 |

**B. Giữ chờ, chưa trình**
| Phần | Vì sao | Mở khi |
|---|---|---|
| **ĐK 51**; hai dòng đích "Đặt lịch" và "Xem hồ sơ"; vế chuyên gia của ĐK 15, 18 | đích "Đặt lịch" là màn soạn yêu cầu, thuộc D6 (F-10, F-11, CH-07 còn chờ PO). Hai điều kiện cũ đã đạt **ở mức bản mẫu**: R-26 xác nhận phần sửa R24-01 đã đóng; ca LDA-33 (vế a–e) đã chạy theo mã và đạt ở hai cỡ màn | PO xác nhận hướng ở câu 3 mục 6; màn đích trình cùng D6 |
| Vế ca 3 của ĐK 40, 44; ĐK 47, 48 (#35) | chưa có cách chứng minh chính chủ và chưa có người hỗ trợ | PO chọn cách, Dev đánh giá |
| 49b, 49e; vế AI thật của 49d, 49f | phụ thuộc hỏi tiếp AI | F-06 và CH-03 |
| Mọi vế [B] của ĐK 13–15, 18, 20, 24–27 | màn thật ở tính năng khác | đợt của F-03 đến F-06, F-10, F-11 |

**C. Không thuộc D1:** gửi yêu cầu đặt lịch, chuyên gia phản hồi, đồng thuận, giữ chỗ, mua và đối soát (D6: F-10, F-11, CH-07); nút "Hữu ích" cho bài Khám phá (CH-06); ghi chú từ bài Khám phá (CH-08). F-01 không thêm hành vi nào.

## 4. Bằng chứng đang có
Đây là bản mẫu với dữ liệu giả. **Mọi ĐK của F-02 vẫn NOT RUN trên phần mềm thật.**
| Điều cần chứng minh | Kết quả bản mẫu | Ảnh | Còn thiếu |
|---|---|---|---|
| **Quay lại đúng đích**, không tự gửi | F02-1e, F02-15 (trừ F02-15-book), F02-16, F02-17a; UX01-a-1 đến a-3: đạt ở hai cỡ màn (tổng cả bản mẫu 22/12: 549 kiểm đạt, 0 trượt; số cuối ghi ở R-22) | `trinh-po-r13/01-desk-UX01-S4-khoi-phuc-dung-tk.png`, `trinh-po-r13/31-phone-UX03-S2-ve-man-soan.png` | ảnh ngay sau đăng nhập về chủ đề chưa có riêng |
| **Khôi phục đúng tài khoản** | R12-EXP-1 đến 5: đạt; F02-20a, F02-27a đến 27c: đạt | `trinh-po-r13/01-desk-UX01-S4-khoi-phuc-dung-tk.png`, `trinh-po-r13/02-phone-UX01-S4-khoi-phuc-dung-tk.png` | biến thể mất nguồn trích (50b) và mất quyền đích (50c) chưa có ảnh riêng |
| **Mất quyền trong lúc đăng nhập** | F02-17b đến 17e, F02-18a, F02-18b, UX01-b-1, b-2: đạt sau sửa R24-01 (màn ghi "Nội dung không khả dụng", không nêu lý do, nói nháp không còn được giữ, có hai đường về) | `trinh-po-r13/bo-sung-d1/desk-UX01-S3-b-mat-quyen.png`, `trinh-po-r13/bo-sung-d1/phone-UX01-S3-b-mat-quyen.png` (AI đã xem 22/12; chưa người xem) | ảnh desktop chụp với ngăn thử nghiệm ẩn nên khung hẹp hơn thực tế |
| **Đặt lịch về màn soạn yêu cầu** | UX03 đích sau đăng nhập, R13-S27-1 đến S27-3 và LDA-33 (vế a–e): đạt trên bản mẫu 22/12 ở hai cỡ màn. Chuyên gia ngưng: "Không tìm thấy", không nhắc lý do; đích mất quyền: "Nội dung không khả dụng" | `trinh-po-r13/31-phone-UX03-S2-ve-man-soan.png`, `trinh-po-r13/32-desk-UX03-S2-dich-mat-quyen.png` (AI đã xem 22/12) | F02-15-book và F02-18d vẫn chỉ chứng minh đích cũ, không dùng làm bằng chứng |
Nguồn: `prototype/screens/f02-ket-qua.txt` (20/12, chạy trên **bản 4** của đặc tả; chỉ dùng cho hành vi không đổi ở bản 5); `prototype/screens/ux-luong/trinh-po-r13/ket-qua-kiem-tu-dong-r13.json` (22/12, 549 kiểm đạt, 0 trượt; số cuối ghi ở R-22; thay tệp `r12` ngày 21/12 đã lỗi thời). Bản mẫu sửa thêm sau lần chạy này thì phải dẫn lại lần chạy mới. Ảnh nằm dưới `prototype/screens/ux-luong/`. Một tác tử AI đã xem ảnh; **chưa có người thật xem**. Chỉ dùng bộ `trinh-po-r13/`; bộ `trinh-po/` và `r12/` là lịch sử.

## 5. Rà độc lập và lỗi còn lại
Người rà đều là tác tử AI, không phải người thật.
| Lần rà | Đã đọc phần nào của F-02 | Kết quả |
|---|---|---|
| R-08, R-09 | toàn văn tới ĐK 46 | R-09: ĐƯỢC về đặc tả, không còn lỗi Nặng; còn lỗi Nhẹ |
| R-18 | chỉ phần thêm: ĐK 49 | một lỗi Nặng (R18-02), đã sửa |
| R-20 | chỉ kiểm lại R18-02 | hết lỗi; thêm một lỗi Nhẹ về nhãn, đã sửa |
| R-23 | phần thay đổi: ĐK 49a–g, ĐK 50, mục Review 12; không đọc toàn văn | một lỗi Nặng về đích đặt lịch (R23-01) |
| R-24 (22/12) | phần thay đổi F-02 ĐK 50–51, bản mẫu UX01/UX03, phiếu D1 | CẦN SỬA 1 Nặng (R24-01: màn mất quyền nêu lý do), đã sửa, R-26 đã rà lại |
| R-26 (22/12) | kiểm lại R-24; phần thay đổi F-02; phiếu này; chạy lại bản mẫu trên bản sao | R24-01 **đã đóng**. Phiếu này còn số và câu trích cũ (R26-02): đã sửa ở bản này, **chưa rà lại**. Kết luận chung vẫn "cần sửa" vì một lỗi Nặng ở bản mẫu **lá số** (R26-01), ngoài phạm vi D1. Sau R-26 bản mẫu đã sửa lỗi này và chạy lại, **chưa rà độc lập** |

**Lỗi còn lại**
1. ~~**Bản mẫu (R24-01):** màn mất quyền nêu lý do và nói nháp còn ở máy.~~ **Đã đóng theo R-26:** màn ghi "Nội dung không khả dụng" và "Nội dung đang soạn trước khi hết phiên không còn được giữ", có "Về Cộng đồng" và "Về Khám phá" (khớp ĐK 17, 50c, 51e). AI đã xem ảnh `bo-sung-d1/`.
2. ~~**Bản mẫu:** màn 02 vẫn gắn nhãn "ĐỀ XUẤT" cho việc giữ nháp.~~ **Đã hết:** R-24 (R24-06) xác nhận nhãn đã bỏ; PO đã trả lời Q1, không hỏi lại.
3. **Đặc tả, mức Nhẹ (R-09):** bảng quyền thiếu cột "để làm gì" (R8-3); câu Q3 ca 3 lệch với ĐK 40 về hiện giờ thử lại (R8-4); hai mốc 24 giờ chưa phân biệt rõ (R8-5); nhãn và dữ liệu của ĐK 36–40 chưa đủ (R9-1); ĐK 41–46 trùng ý ĐK cũ (R9-3); chưa nói rõ hộp hết phiên là lớp phủ hay trang riêng (R9-4). Các lỗi này có từ R-09, không thuộc R-24; **vẫn mở**, vì sửa F-02 sẽ đổi md5 đang trình.
4. **10 lỗi Nhẹ của R-24 (cập nhật 2026-12-22):** R-26 xác nhận cả mười đã có sửa thật. Chỉ Nhẹ 9 liên quan D1 (đã làm rõ ở mục 3). F-02 không đổi chữ nào, md5 ở mục 2 giữ nguyên. Bảng đóng lỗi: `docs/reviews/R-25-dong-loi-nhe-r24.md`; lỗi của R-26: `docs/reviews/R-27-dong-loi-r26.md`.

## 6. PO trả lời
| # | Câu hỏi | Agent đề xuất |
|---|---|---|
| 1 | Đồng ý giao Dev đánh giá phần ở **mục 3A**, còn mục 3B tiếp tục chờ? | Đồng ý |
| 2 | ĐK 50: khi chữ đang soạn không khôi phục được, báo "Nội dung đang soạn trước khi hết phiên không còn được giữ"? | Có; chữ cuối do PO chốt |
| 3 | Sau đăng nhập, bấm đặt lịch thì về **màn soạn yêu cầu**, còn xem hồ sơ thì về **hồ sơ**? (chỉ xác nhận hướng, phần này vẫn ở 3B) | Có |
| 4 | #35 ca 3 tiếp tục chặn cho tới khi có cách chứng minh chính chủ? | Có |

## 7. Vai chưa có người
Người của Dev đánh giá khả thi; người rà an toàn (mật khẩu, giới hạn thư, chống dò tài khoản); người có thẩm quyền về chữ pháp lý ở thẻ quyền và chính sách; người hỗ trợ tài khoản và người thay (#35); người thật xem ảnh và thử trên điện thoại. Agent không bổ nhiệm ai.

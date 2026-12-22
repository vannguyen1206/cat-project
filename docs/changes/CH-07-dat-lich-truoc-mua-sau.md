# CH-07 (mã tạm) · Đặt lịch trước, mua gói sau: yêu cầu, đề nghị, đồng thuận, giữ chỗ (dự thảo, chờ PO)

**Bản 2, 2026-12-22:** cập nhật theo `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 2, 3, 4; tách ba phần chọn riêng A/B/C (mục 0); thêm tác động REQ-26, 42 và CH-DRAFT-A; thay các câu "chủ trì khác chưa sửa" bằng trạng thái có bằng chứng (mục 3); kiểm sổ mã (mục 7). Bản 1 MD5 `96b100fb1e5eef22214aacab07fc91bf`.

**Dự thảo của Agent, 2026-12-21 (Review 12). Chưa phải CH đã duyệt. Agent không ghi PO đã duyệt và không sửa `requirements.md`.** Việc PO gửi prompt hợp nhất không phải là duyệt CH này (prompt mục 0, "Ranh giới phê duyệt").

**Mã tạm `CH-07`, chưa cấp chính thức.** Không tìm thấy sổ cấp mã CH. Kết quả kiểm và đề nghị cách cấp ở mục 7. PO hoặc người giữ sổ cấp mã thật.

**Baseline so sánh:** `docs/requirements.md` MD5 `83c87893b9ce8d293a0682b5e8ceea82` (bản 3.1 đã duyệt; 3.2 chỉ phần CH-01; 3.3 nháp; PO chưa đọc toàn văn 3.2/3.3). F-10 bản 3 MD5 `1afa5f1077095f064144880271351f66`, F-11 bản 3 MD5 `704a67d6ec09d567b53ad5c2c3704795` (trước khi thêm mục Review 12). Nguồn chỉ đạo: `changes/lich-su-review/CAT_Prompt_hop_nhat_sau_Review_11.md` mục 0, Q01, Q02, 4.1.

## 0. Ba phần chọn riêng

Một phần được duyệt không kéo theo phần khác. **Chưa chọn kênh thu phí không chặn phần A và B.**

| Phần | Nội dung | Câu chữ REQ ở | Phụ thuộc | PO chọn |
|---|---|---|---|---|
| **A. Thứ tự bắt buộc và chống mua tắt** | Yêu cầu → chuyên gia xem xét, được từ chối → đồng thuận → hoàn tất gói → lịch. Không mua trước ở bất kỳ lối nào | 2.1, 2.2, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9 | không phụ thuộc B hay C. Thứ tự đã là chỉ đạo PO; **câu chữ REQ và các mốc** vẫn chờ duyệt | [ ] Duyệt chữ · [ ] Sửa · [ ] Hoãn |
| **B. Pilot miễn phí, 0 đồng** | Theo lời mời, giới hạn theo năng lực; xác nhận ngay, không giao dịch; cấm cọc, tiền, mua thêm | 2.3B, 2.11 (REQ-42 giá 0) | cần A; **không cần C** | [ ] Duyệt · [ ] Sửa · [ ] Hoãn |
| **C. Thu phí tương lai** | Chưa mở. Chỉ mô phỏng để kiểm thứ tự, giữ chỗ và đối soát | 2.3C | cần A và một quyết định riêng: kênh, người kết luận giao dịch, hạn đối soát, hủy, vắng, hoàn tiền, hỗ trợ | [ ] Giữ đóng (đề nghị) · [ ] Mở nghiên cứu riêng |

Đi kèm phần nào: F-10 ĐK 22–24, 26, 28, 29 và F-11 ĐK 23–27, 30–46, 48–54 → A; F-10 ĐK 25, 27 và F-11 ĐK 28 → B; F-11 ĐK 29, 47 và các cột "có phí" ở ĐK 42 → C. F-10 ĐK 26 (điều kiện bật nhận yêu cầu) xếp vào A vì mọi nhánh đều phải qua; B dùng lại điều kiện này, không duyệt riêng *(bổ sung 22/12/2026 theo R-24)*.

## 1. Ba lớp

| Lớp | Nội dung |
|---|---|
| **Chỉ đạo PO (mục 0)** | Khách chủ động gửi yêu cầu đặt lịch. Chuyên gia xem xét và phản hồi, có quyền không nhận hoặc đề nghị khác. Chỉ sau khi cả hai đồng thuận lịch hẹn mới mở bước mua gói. Gửi yêu cầu không buộc chuyên gia nhận việc hoặc trả bài. Không có đường mua trước qua hồ sơ, danh mục gói, cộng đồng, liên kết cũ hay luồng đặt lại. Thay luồng cũ tại mọi điểm bị ảnh hưởng. |
| **Hệ quả bắt buộc của chỉ đạo** (prompt 4.1.8) | Tách "đề nghị" khỏi "đã xác nhận"; mốc chốt phiên bản chuyển từ lúc gửi yêu cầu sang lần đồng thuận cuối còn hiệu lực; không tự chuyển lịch chờ cũ thành đã mua. |
| **Đề xuất cần PO chọn** | Mô hình pilot miễn phí (Q01), nội dung gói (Q02), mốc giờ 24 giờ/12 giờ/15 phút/thời gian báo trước, khoảng trống giữa hai buổi, tải công việc, chống trùng, thư cho sự kiện mới, kênh thu phí. Từ 22/12/2026 các phương án ở `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 2 đã áp vào bản nháp và bản thử bằng dữ liệu giả; mỗi ý vẫn chọn riêng ở mục 4. |

## 2. Xung đột với baseline (trích nguyên văn)

Quy ước: dòng `-` là chữ hiện hành trích đúng; dòng `+` là chữ đề xuất, chưa duyệt.

### 2.1 REQ-13, câu mở đầu [Phần A] (xung đột trực tiếp với chỉ đạo)

```diff
- Chuyên gia đăng khung giờ rảnh; người dùng chọn gói và khung giờ rồi gửi yêu cầu đặt lịch; chuyên gia xác nhận hoặc từ chối.
+ Chuyên gia khai giờ có thể nhận và năng lực nhận việc; người dùng gửi yêu cầu đặt lịch gồm nhu cầu, giờ mong muốn và gói quan tâm (tùy chọn); chuyên gia nhận, đề nghị khác, hỏi làm rõ hoặc từ chối, không bị buộc nhận. Lịch hẹn chỉ được tạo sau khi hai bên đồng thuận đúng một đề nghị còn hiệu lực và bước hoàn tất gói (xác nhận miễn phí hoặc mua) thành công. Yêu cầu, đề nghị và giữ chỗ là đối tượng riêng, không thuộc danh sách trạng thái lịch hẹn.
```
Điểm trái: (a) "chọn gói" bắt buộc trước khi gửi; (b) chỉ hai lựa chọn "xác nhận hoặc từ chối"; (c) yêu cầu đã là một lịch "Chờ xác nhận".

### 2.2 REQ-13, danh sách trạng thái [Phần A] (hệ quả)

```diff
- Danh sách trạng thái lịch hẹn thống nhất: Chờ xác nhận, Đã xác nhận, Đã từ chối, Đã hủy, ...
+ (giữ nguyên tám trạng thái; thêm) Luồng đặt lịch mới tạo lịch ở "Đã xác nhận". "Chờ xác nhận" và "Đã từ chối" chỉ giữ để đọc và xử lý lịch từ luồng cũ; yêu cầu chờ phản hồi và yêu cầu bị từ chối ghi ở trạng thái yêu cầu.
```
*Kiểm kê trước khi bỏ:* phương án thử là giữ hai trạng thái cho lịch cũ. Chỉ đề nghị bỏ khi đã đếm (theo trạng thái, nguồn, ngày) và không còn lịch chưa đóng. **Chưa ai kiểm kê.** Lịch chờ cũ không thành "đã mua"; vẫn được xử lý khi chuyên gia bị ngưng (mục 2.7, F-11 ĐK 49).

### 2.3 REQ-13, câu thanh toán: hai thay đổi tách nhau [Phần B] và [Phần C]

```diff
  Thanh toán diễn ra ngoài nền tảng; nền tảng chỉ ghi nhận lịch hẹn và kết quả, không ghi nhận giao dịch.
+ [2.3B, Phần B] (thêm) Suất pilot theo lời mời là miễn phí: hoàn tất bằng "xác nhận gói 0 đồng", không có giao dịch; không ai được đòi cọc, tiền hoặc mua thêm để hoàn tất gói. Câu "Thanh toán diễn ra ngoài nền tảng" không áp cho suất này.
+ [2.3C, Phần C] (chưa đề nghị duyệt; chỉ ghi khung) Khi và chỉ khi mở thu phí bằng quyết định riêng: bước mua chỉ mở sau đồng thuận; phải có kênh, cách kết luận giao dịch, hạn đối soát, chủ xử lý, hủy, vắng, hoàn tiền, hỗ trợ. Thanh toán trực tiếp ngoài CAT không mở theo luồng tự động.
```
Duyệt B mà chưa duyệt C: nhánh 0 đồng dùng được sau khi đủ điều kiện vận hành; không có nút "Mua gói". Chưa duyệt B: giữ câu hiện hành và **không mở đặt lịch thật**; bản mẫu chỉ mô phỏng.

### 2.4 REQ-13, đổi lịch [Phần A]

```diff
  Hủy hoặc đổi lịch bằng cách hủy rồi đặt lại.
+ (thêm) Trước khi có lịch, đổi giờ hoặc phạm vi là phiên bản đề nghị mới trong cùng yêu cầu, không phải hủy rồi đặt lại. "Đặt lại" sau hủy đi qua yêu cầu mới và đồng thuận, không mở mua trực tiếp.
```

### 2.5 REQ-50(a), mốc "lúc đặt" [Phần A]

```diff
- (a) giá, thời lượng, hình thức và hạn bàn giao được lưu theo lúc đặt; chuyên gia đổi gói sau đó không ảnh hưởng lịch cũ;
+ (a) giá, thời lượng, hình thức và hạn bàn giao được lưu theo lần đồng thuận cuối còn hiệu lực của hai bên; đổi danh mục gói sau đó chỉ áp cho đề nghị mới; không đổi giá ở bước mua;
```
CH-DRAFT-A mục 3.2 có ngoặc "[PO chọn: lúc người dùng gửi yêu cầu / lúc chuyên gia xác nhận]": nếu CH-07 được duyệt thì ngoặc đó được thay bằng mốc trên (đã đánh dấu tại CH-DRAFT-A). Danh sách trường cam kết mở rộng vẫn thuộc CH-DRAFT-A.

### 2.6 REQ-50(b), chồng lấn [Phần A]

```diff
  (b) hệ thống cấm xác nhận hai khoảng thời gian giao nhau nếu trùng chuyên gia hoặc trùng người dùng; lịch liền kề (kết thúc đúng lúc bắt đầu) hợp lệ;
+ (thêm) quy tắc này áp cả cho giữ chỗ: một người dùng không giữ hai chỗ giao nhau; một giờ của chuyên gia chỉ một chỗ giữ; lịch liền kề vẫn hợp lệ; chỉ khoảng trống tối thiểu giữa hai buổi do chính chuyên gia khai (mặc định 0) mới tách hai buổi; thời gian báo trước không dùng để chặn lịch liền kề [Đề xuất].
```
Với khoảng trống 0: không trái chữ hiện hành. Với khoảng trống lớn hơn 0: **thu hẹp** câu "liền kề hợp lệ" theo khai báo của chuyên gia, nên cần PO chọn. *(Bản 1 ghi "hai lịch liền kề cần đủ thời gian chuẩn bị theo gói"; bỏ vì dùng báo trước 4 giờ để tự chặn hai lịch.)*

### 2.7 REQ-50(d), lịch "chờ xác nhận" khi chuyên gia bị ngưng [Phần A] (xung đột hệ quả)

```diff
- *Lịch chưa diễn ra* (chờ xác nhận hoặc đã xác nhận) được giữ ở "Cần xử lý" để quản trị viên điều phối hủy hoặc tiếp tục;
+ *Lịch chưa diễn ra* (đã xác nhận, **và lịch "chờ xác nhận" còn từ luồng cũ cho tới khi kiểm kê không còn**) được giữ ở "Cần xử lý" để quản trị viên điều phối hủy hoặc tiếp tục; yêu cầu, đề nghị và giữ chỗ chưa thành lịch thì hết hiệu lực ngay, chặn mua, không tạo lịch, khách được báo trong ứng dụng; mốc 48 giờ chỉ áp cho bàn giao còn nghĩa vụ của buổi đã diễn ra.
```
*(Bản 1 bỏ hẳn "chờ xác nhận" khỏi câu này, làm lịch chờ cũ rơi khỏi đường xử lý; đã sửa.)* Phụ lục B T-08a có "một lịch chờ xác nhận" trong tiền điều kiện: vẫn dùng được cho lịch cũ; ca luồng mới là DL-L08, L25, L26.

### 2.8 REQ-14, "gói đã chốt lúc đặt" [Phần A]

```diff
- Hạn bàn giao = giờ kết thúc theo lịch đã xác nhận cuối cùng cộng thời hạn của gói đã chốt lúc đặt;
+ ... cộng thời hạn của gói đã chốt ở lần đồng thuận cuối còn hiệu lực;
```
Nghĩa "Đã bàn giao" (đúng người, đủ mục, đúng định dạng, truy cập được; #12) và việc mở lại nghĩa vụ theo hạn gốc cũng đụng REQ-14 nhưng thuộc **CH-DRAFT-A mục 3.4**, không gộp ở đây.

### 2.9 REQ-27, sự kiện thư [Phần A, chọn từng dòng] (thiếu sự kiện)

```diff
  Người nhận: yêu cầu đặt lịch ... thì báo chuyên gia; ... chuyên gia hủy hoặc từ chối thì báo người dùng; lịch được xác nhận thì báo người dùng; ...
+ [a] người dùng sửa nội dung cần phản hồi hoặc rút yêu cầu thì báo chuyên gia, một email cho mỗi thay đổi có hiệu lực;
+ [b] chuyên gia gửi đề nghị mới hoặc hỏi làm rõ thì báo người dùng;
+ [c] lịch được xác nhận thì báo cả chuyên gia;
+ [d] yêu cầu hoặc đề nghị hết hạn: chỉ hiện trong ứng dụng, không email;
+ [e] kết quả tính đã phát hành được xác nhận sai thì báo từng người bị ảnh hưởng, một email chung.
```
[a]–[d] thuộc CH này. [e] ghi để bảng REQ-27 đủ một chỗ, nhưng thuộc F-08/Q13 và **chọn riêng**. "Cần kiểm tra" vẫn thuộc CH-04, không gộp. Bảng đầy đủ: F-11 ĐK 53. Không chọn dòng nào thì sự kiện đó chỉ hiện trong ứng dụng.

### 2.10 REQ-26, chia sẻ dữ liệu cho buổi [Phần A] (tác động, không trái chữ)

REQ-26 nói "phần dữ liệu hồ sơ người dùng chọn chia sẻ cho buổi đó", không nói thời điểm chọn. Luồng mới **chỉ cho chọn sau khi có lịch chính thức**; đồng thuận lịch không cấp quyền đọc. Trong yêu cầu, chuyên gia chỉ thấy mô tả và ghi chú đính kèm khách đã xem trước (REQ-07, 51). Chưa cần sửa chữ REQ-26; nếu PO muốn ràng buộc thời điểm thì thêm câu: "Việc chọn dữ liệu chia sẻ chỉ mở sau khi lịch được xác nhận." REQ-26 còn liên quan nghĩa "không bao giờ ghi nhận là đã bàn giao đủ khi thiếu dữ liệu": khớp F-11 ĐK 50.

### 2.11 REQ-42, gói dịch vụ [Phần B] (tác động)

REQ-42 cho chuyên gia "tự đặt giá". Suất pilot 0 đồng cần câu cho phép giá 0 gắn nhãn; câu chữ đó đang ở **CH-DRAFT-A mục 3.1**. Để phần B không phải chờ toàn bộ CH-DRAFT-A, đề nghị PO chọn riêng một câu: "Gói giá 0 được phép chỉ khi gắn nhãn 'Suất pilot miễn phí'." Các trường gói mở rộng khác ở lại CH-DRAFT-A. Thời gian báo trước, khoảng trống giữa hai buổi và trần đầu ra là khai báo năng lực (F-10 ĐK 23, 28), không phải trường gói bắt buộc của REQ-42; báo trước hiển thị kèm gói.

### 2.12 CH-DRAFT-A (tác động chéo)

| Mục CH-DRAFT-A | Quan hệ với CH-07 |
|---|---|
| 3.1 (REQ-42) | câu giá 0 dùng chung với phần B (2.11); duyệt một lần, không hai lần |
| 3.2 (REQ-50a) | mốc "lúc đặt" theo 2.5; danh sách trường cam kết ở CH-DRAFT-A |
| 3.4 (REQ-14) | nghĩa "Đã bàn giao" ở CH-DRAFT-A; mốc gói đã chốt ở 2.8 |
| 3.5 [REQ-MỚI-A] | phản ánh từ khi có **mã yêu cầu** chỉ có nghĩa khi phần A tạo ra yêu cầu |
| 4 (P-A, P-B) | P-A = phần B; P-B (trả trực tiếp) không mở, thuộc phần C |

### 2.13 Không xung đột (đối chiếu)

REQ-50(c), (e), REQ-44: giữ nguyên.

## 3. Điều khoản đặc tả nháp bị đổi (đã đánh dấu thay thế tại chỗ, không xóa lịch sử)

| Tệp | Chỗ cũ | Thay bằng |
|---|---|---|
| F-11 | Tóm tắt; Ví dụ; Cách hoạt động 1, 2, 6, 8; ĐK 1, 8, 12, 22 | F-11 ĐK 23–54 |
| F-10 | Ví dụ "nút Đặt lịch"; Cách hoạt động 4; ĐK 6, 7 (giá 0), 20 ("hai bên tự thỏa thuận ngoài nền tảng") | F-10 ĐK 22–29 |
| `design/dich-vu-chuyen-gia-va-thanh-toan.md` | ii.4, điểm cần PO số 2, khuyến nghị 3 | mục (ix) |
| `design/ca-mau-chuyen-gia-p1.md` | Bước 1–2, mốc "E1 xác nhận", điểm cần PO số 6 | mục 7 |

**Trạng thái hiện hành của các tệp khác, kiểm trên tệp ngày 22/12/2026** *(thay câu bản 1 "cần chủ trì khác cập nhật")*:
| Nơi | Kết luận | Bằng chứng |
|---|---|---|
| F-02 | đã sửa | bảng đích: "màn soạn yêu cầu đặt lịch"; ĐK 51 tách đặt lịch và xem hồ sơ |
| F-03 | đã sửa | ĐK 29: nhãn không phải lối mua |
| F-04 | đã sửa | ĐK 31 (31d): không có nút hay liên kết đặt lịch mới |
| F-05 | đã sửa | ĐK 27: từ ghi chú tới màn soạn yêu cầu, không tới bước mua |
| F-10, F-11 | đã sửa | F-10 ĐK 22–29; F-11 ĐK 23–54 và bảng điểm vào |
| F-12, F-13 | đã sửa phần liên quan | F-12 ĐK 22; F-13 ĐK 20, 21 |
| F-14 | đã sửa | ĐK 23 (phễu), ĐK 26 (năm chỉ số) |
| `design/ux.md` | đã sửa | S-20, S-21, S-22, S-27, S-31, S-43 |
| B2-10-03, 05, 06, B2-11-02 | đã sửa bản làm việc | `test-data/bang-112-ca-chi-tiet.csv`; bản gốc PO cấp giữ nguyên |
| DSP-01, DSP-15 | đã sửa | `test-data/dsp-ca-kiem.md` |
| `design/ui/ma-tran-hanh-dong.md` | đã nối | mục 10.1: 21 dòng UX03/UX04 (19 dòng nối F-11 ĐK 23–39, 2 dòng ghi lý do không áp dụng); mục 10.3 |
| Bản mẫu UX03 | đã theo thứ tự mới; các chỗ lệch R-24 Nhẹ 3–6 đã sửa | R-26 mục 3, 4 (rà lúc 517 đạt); lần chạy cuối 22/12: 549 kiểm đạt, 0 trượt (số cuối ghi ở R-22). L01–L32 chạy theo mã; L12, L19, L21, L30, L31, L32 chỉ "đạt một phần". *Bản trước: 425 kiểm, "còn lệch một phần"* |
"Đã sửa" là ở mức văn bản nháp, chưa duyệt. R-24 đã rà phần thay đổi (phạm vi ở R-24 mục 7); R-26 đã rà lại phần sửa sau R-24; phần sửa sau R-26 (R-27) chưa rà lại.

## 4. Điểm PO chọn riêng (không hỏi lại nguyên tắc)

Cột "Bản thử" là phương án đang áp bằng dữ liệu giả, **chưa phải quyết định**. Số `#` theo `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 2.

| Phần | # | Điểm | Bản thử |
|---|---|---|---|
| A | 03 | Trạng thái lịch cũ | lịch mới từ "Đã xác nhận"; giữ hai trạng thái cũ để đọc và xử lý, kiểm kê trước khi bỏ |
| A | 04 | Hạn chuyên gia phản hồi | 24 giờ liên tục, chặn bởi giờ còn khả thi |
| A | 05 | Hạn xem đề nghị | 12 giờ từ lúc gửi, hạn từng giờ riêng |
| A | 07 | Báo trước và khoảng trống giữa hai buổi | hai số tách nhau; khoảng trống mặc định 0 |
| A | 08 | Trần đầu ra theo ngày đến hạn | chuyên gia khai; kiểm lúc đề nghị và lúc chốt |
| A | 09, 10 | Chống trùng, làm rõ | một yêu cầu mở; một lượt làm rõ, khách trả lời trong 12 giờ |
| A | 11 | Thư cho từng sự kiện mới (2.9 a–e) | theo F-11 ĐK 53 |
| B | 01, 02 | Pilot miễn phí; gói mẫu | theo lời mời, giới hạn theo năng lực; DL:G0 v1 (3 ngày), DL:G10 v1 (10 ngày) |
| C | 06, 16 | Giữ chỗ khi mua; mở thu phí | 15 phút, chỉ mô phỏng; chưa mở |

#12, 13, 14 thuộc CH-DRAFT-A. #15 thuộc F-12/F-13 và #35.

## 5. Tác động nếu chọn hoặc hoãn

| Phần | Nếu duyệt | Nếu hoãn |
|---|---|---|
| A | REQ khớp chỉ đạo; F-10/F-11 bỏ được chú thích "chờ CH-07" | REQ còn câu trái chỉ đạo; chỉ đánh giá giao diện bằng dữ liệu giả theo thứ tự mới; không mở đặt lịch thật |
| A, mục 2.9 | Thêm mẫu thư | Sự kiện mới chỉ trong ứng dụng; khách có thể bỏ lỡ đề nghị có hạn |
| B | Có căn cứ cấm đòi tiền trong pilot; nhánh 0 đồng đi tiếp **không chờ C** | Không mở đặt lịch thật |
| C | Chưa đề nghị duyệt | Không ảnh hưởng A, B; không hiển thị "Mua gói" thật |

Duyệt A và B vẫn **chưa đủ** để nhận lịch thật: còn cần người trực, người thay và người nhận phản ánh có tên (`design/van-hanh-ho-tro-pilot.md`).

## 6. Trạng thái và điều kiện đóng

Dự thảo chờ PO. Chưa cấp mã. Chưa sửa REQ. Điều kiện đóng từng phần: PO trả lời đúng phần đó ở mục 0 và các dòng ở mục 4; cấp mã; sửa REQ qua thủ tục thay đổi; rà độc lập F-10/F-11; chạy ca trong `test-data/dat-lich-truoc-ca-kiem.md` bằng dữ liệu giả. Phần C đóng riêng, không chặn A và B. Mọi ca hiện NOT RUN.

## 7. Kiểm sổ mã CH (22/12/2026) và đề nghị cách cấp mã

**Kết quả.** Không có tệp sổ cấp mã trong `docs/`. Thư mục `docs/changes/` có:
| Mã trên tệp | Tệp | Loại | Tình trạng ghi trong tệp |
|---|---|---|---|
| CH-01 | `CH-01-guest-access-community.md` | bản thay đổi chính | đã duyệt 20/12/2026 trong phạm vi nêu |
| CH-01 | `CH-01-doi-chieu-3.1-3.2.md` | **phụ lục đối chiếu**, không phải thay đổi thứ hai | sinh từ so sánh hai bản REQ |
| CH-02 | `CH-02-lap-la-so-theo-phuong-phap.md` | bản thay đổi chính | xác nhận một phần; phần mới chờ duyệt |
| CH-02 | `CH-02-chenh-3.2-3.3.md` | **phụ lục phần chênh** | nháp; PO chưa đọc toàn văn 3.3 |
| CH-03, 04, 05, 06 | mỗi mã một tệp | bản thay đổi | nháp, chờ PO |
| CH-07 (tạm) | tệp này | bản thay đổi | nháp, chưa cấp mã |
| CH-08 (tạm) | `CH-08-ghi-chu-tu-kham-pha.md` | bản thay đổi | nháp, chưa cấp mã *(thêm dòng 22/12/2026, R24-05)* |
| CH-DRAFT-A (tạm) | `CH-DRAFT-A-cam-ket-chuyen-gia-va-phan-anh.md` | bản thay đổi | nháp, chưa cấp mã |

CH-01 và CH-02 trùng **tên mã** nhưng mỗi mã chỉ có **một** thay đổi; tệp còn lại là phụ lục. Không có hai thay đổi khác nhau dùng chung một số.

**Đề nghị (PO hoặc người giữ sổ quyết; Agent không cấp mã, không đổi tên tệp):**
1. Chỉ định người giữ sổ; lập sổ một dòng mỗi mã: số, tên, tệp chính, phụ lục, phần, trạng thái, ngày, người duyệt.
2. Số tăng dần, không dùng lại, kể cả khi thay đổi bị bỏ. Phụ lục ghi "phụ lục của CH-xx", không đứng như một CH.
3. Giữ tên tệp CH-01/02 để không gãy dẫn chiếu; chỉ ghi rõ chính và phụ lục trong sổ.
4. Trên thư mục, 07 và 08 đang được dùng làm mã tạm; số chưa tệp nào dùng là 09. Nếu PO đồng ý: tệp này nhận 07 và CH-DRAFT-A nhận số trống kế tiếp sau CH-08 (CH-08 là `CH-08-ghi-chu-tu-kham-pha.md`, mã tạm, đã có tệp; sửa 2026-12-22 theo R24-05, chỉ là gợi ý, chưa cấp mã); ba phần ghi là A, B, C của cùng một mã. Nếu muốn duyệt tách hẳn thì mỗi phần một số.
5. CH riêng cho ghi chú từ Khám phá giữ mã tạm 08 như tên tệp hiện có. *(Thay câu cũ "nhận số sau hai mã trên; chưa đặt số trước", trái với mục 4; R24-05.)*

**Bản trước → bản sau:** mục 0, 2.10–2.13, 7 mới; 2.2, 2.3, 2.6, 2.7, 2.9 sửa chữ đề xuất; mục 3 thay câu "chưa sửa"; mục 4, 5 chia theo A/B/C.

# CH-DRAFT-A · Cam kết dịch vụ chuyên gia, đường phản ánh và mô hình pilot (dự thảo, chờ PO)

**Dự thảo của Agent. Chưa phải CH chính thức. Chờ PO. Không ghi PO đã duyệt. Không tự sửa REQ, F-xx hay CH hiện có.**

**Mã tạm: `CH-DRAFT-A`.** Agent không có sổ cấp mã CH chính thức. Thư mục `docs/changes/` hiện có CH-01..CH-06 (xem MD5 ở dưới). **Đã kiểm sổ ngày 22/12/2026: không có sổ cấp mã;** kết quả và đề nghị ở `CH-07-dat-lich-truoc-mua-sau.md` mục 7. "CH-07" hiện là mã **tạm** của thay đổi đặt lịch trước, mua gói sau; tệp này giữ mã tạm `CH-DRAFT-A` và **không** dùng số 07; người giữ sổ cấp mã thật cho cả hai (đề nghị: số trống sau CH-08, vì 08 đang là mã tạm của `CH-08-ghi-chu-tu-kham-pha.md`; sửa 22/12/2026, R24-05). *(Bản trước 22/12: "không dùng CH-07 hay số khác cho tới khi kiểm". MD5 CH-DRAFT-A trước sửa `3406ba1d2c372982e63245dcbe5e28f4`.)* Các mã REQ mới cũng chưa cấp: dùng nhãn tạm `[REQ-MỚI-A]`.

**Cập nhật 22/12/2026** (Review 12 mục 2 #12, #13, #14; mục 4): mục 3.2, 3.4, 3.6, 9 ghi phương án đang áp trong bản thử; MD5 trước sửa `a33b4c859af0d9859941192dc3b16887`. Chưa duyệt.

**Ngày:** 21/12/2026 · **Nguồn:** `changes/lich-su-review/CAT_Review_10_Tong_hop.md` (MD5 `2829ad15e2f1650f7014142239f7ece0`) Phần I mục 1–6 và 9; Phần II mục 2 nhóm 3/4/5 chỉ để đối chiếu phạm vi.

**Baseline được so:** `docs/requirements.md` MD5 `83c87893b9ce8d293a0682b5e8ceea82` (bản 3.1 đã duyệt; 3.2 chỉ phần CH-01; 3.3 nháp; PO chưa đọc toàn văn 3.2/3.3). REQ-14, 15, 26, 42, 46, 50 giống bản 3.1. REQ-13 hiện hành khác bản 3.1 ở nhánh "kết luận không diễn ra" (tức phần thuộc bản sau 3.1, **chưa chắc PO đã đọc**).

**Tài liệu liên quan:** `design/dich-vu-chuyen-gia-va-thanh-toan.md`, `design/so-van-de-ra-nguoc.md`, `design/ca-mau-chuyen-gia-p1.md`. Các CH hiện có không bị sửa: CH-04 (`fdabae8c…`) và CH-06 (`391349ed…`) vẫn như cũ; CH này **không thay** CH-04.

---

## 1. Vấn đề

1. **Khách chưa gặp hoặc chưa nhận bài không có đường phản ánh.** REQ-13 chỉ có phản đối việc "Đã diễn ra" trong 7 ngày. Không REQ nào có "phản ánh dịch vụ". Với gói hạn giao dài hơn 7 ngày (P2) khách hết nút; với P1 nút phản đối còn nhưng sai bản chất (đưa buổi khỏi số phiên đã diễn ra).
2. **Cam kết chỉ lưu 4 trường** (REQ-50a): đầu ra, số chủ đề, quyền hỏi tiếp, quy tắc hủy không được giữ theo lần đặt.
3. **Các thời hạn bị trộn trong ngôn ngữ:** hạn phản đối buổi, hạn giao bài, đề nghị sửa, hỏi tiếp, hạn phản ánh.
4. **"Đã bàn giao" không phân biệt gửi với đủ.** REQ-14 có sáu trạng thái; không có chỗ nói "thiếu chủ đề".
5. **Mô hình tiền chưa chốt.** REQ-13: thanh toán ngoài nền tảng. Chưa có điều kiện công bố trước khi đặt, người xử lý, đường hỗ trợ. F-10 ĐK 7/mục 14 [Đ] chặn giá 0, trái với phương án pilot miễn phí.
6. **Đánh giá sau dịch vụ:** REQ-46 P0 gồm "buổi tư vấn" nhưng F-11 ĐK 13 ghi [B]; REQ-15 ngoài pilot.

## 2. Phạm vi của CH này

**Làm (đề xuất):**
- (a) Ghi rõ đầu ra, quyền hỏi lại, đường phản ánh, **kể cả khi khách chưa gặp hoặc chưa nhận bài**; tách thời hạn.
- (b) Trình **phản hồi nội bộ trước khi mở đánh giá công khai.**
- (c) **Không tích hợp thanh toán trong pilot**; so sánh pilot miễn phí giới hạn với trả trực tiếp có điều kiện.
- (d) Cho phép gói giá 0 trong suất pilot miễn phí (nếu PO chọn M1).

**Không làm:** chọn nhà cung cấp thanh toán; mở thu qua CAT/đối tác hoặc giữ tiền; tạo SLA; tạo module mới; chọn kỹ thuật; mở REQ-15 công khai; ghi nhận giao dịch; nhận chứng từ chuyển tiền (mặc định **không**, chờ quyết định riêng); thêm trạng thái lịch hay bàn giao (vẫn **tám** và **sáu**).

---

## 3. Diff đề xuất so với baseline

Quy ước: dòng bắt đầu `-` là chữ **hiện hành** (trích đúng); dòng `+` là chữ **đề xuất** (chưa duyệt).

### 3.1 REQ-42 (bị đụng) — gói dịch vụ

```diff
- **REQ-42.** [P0 · PO] Chuyên gia tự đặt giá và cấu hình gói dịch vụ cơ bản gồm: tên gói, lĩnh vực, phạm vi tư vấn, giá, thời lượng, hình thức tư vấn, kết quả bàn giao, thời hạn trả kết quả.
+ (đề xuất, chờ PO) ... gồm: tên gói, lĩnh vực, phạm vi tư vấn **(việc bao gồm và việc loại trừ)**, giá **và đơn vị tiền**, thời lượng, hình thức tư vấn, kết quả bàn giao **(liệt kê thành phần đã cam kết, ví dụ số chủ đề)**, thời hạn trả kết quả **(nêu mốc tính)**, **quyền hỏi tiếp chuyên gia nếu có (số câu hỏi, thời hạn, mốc tính), quy tắc hủy và vắng mặt tham chiếu REQ-13/44, kênh phản ánh**. Gói không hứa điều gì thì không có quyền đó. Gói giá 0 được phép **chỉ** khi gắn nhãn "Suất pilot miễn phí".
```

*Ghi chú:* phần "quyền hỏi tiếp chuyên gia" là **đề xuất mới**; nếu PO không muốn, bỏ dòng này và ghi "gói không được hứa hỏi tiếp chuyên gia".

### 3.2 REQ-50(a) (bị đụng) — lưu theo lúc đặt

```diff
- (a) giá, thời lượng, hình thức và hạn bàn giao được lưu theo lúc đặt; chuyên gia đổi gói sau đó không ảnh hưởng lịch cũ;
+ (a) giá, thời lượng, hình thức, hạn bàn giao **và các cam kết nêu ở REQ-42 (đầu ra, quyền hỏi tiếp, quy tắc hủy/vắng, kênh phản ánh) đúng như đã hiển thị cho người dùng lúc đặt** được lưu theo lúc đặt; chuyên gia đổi gói sau đó không ảnh hưởng lịch cũ; ~~**"lúc đặt" = [PO chọn: lúc người dùng gửi yêu cầu / lúc chuyên gia xác nhận]**~~ *(Review 12: thay bằng "lúc đặt" = lần đồng thuận cuối còn hiệu lực theo chỉ đạo PO; câu chữ ở CH-07 mục 2.5, phần A; CH-DRAFT-A chỉ giữ phần danh sách trường cam kết)*; nếu gói đổi giữa lúc người dùng xem và lúc gửi thì phải xem lại, không tự áp điều kiện mới;
```

### 3.3 REQ-13 (bị đụng nhẹ) — thêm đường phản ánh, giữ câu thanh toán

```diff
  Chuyên gia là bên đánh dấu "Đã diễn ra"; người dùng được báo khi trạng thái đổi và được phản đối trong 7 ngày liên tục (REQ-14).
+ (đề xuất) **Phản đối buổi** chỉ dành cho việc buổi **không diễn ra đúng như đã đánh dấu**. Việc **chưa nhận bài, bài thiếu hoặc không mở được, hoặc cần hỏi tiếp** là **phản ánh dịch vụ** [REQ-MỚI-A], **không** đổi trạng thái lịch.
  ...
  Thanh toán diễn ra ngoài nền tảng; nền tảng chỉ ghi nhận lịch hẹn và kết quả, không ghi nhận giao dịch.
  (giữ nguyên câu này; không thêm gì) [Review 12: câu này được CH-07 mục 2.3 đề xuất bổ sung, tách phần B (0 đồng) và phần C (thu phí); CH-DRAFT-A không sửa thêm]
```

### 3.4 REQ-14 (bị đụng nhẹ) — không thêm trạng thái; tách "đã giao" với "đủ"

```diff
  gồm sáu trạng thái: Chưa bàn giao, Đã bàn giao, Kết thúc không bàn giao ..., Quá hạn, Không áp dụng ..., Cần xử lý ...
  (giữ nguyên sáu trạng thái)
+ (đề xuất) "Đã bàn giao" nghĩa là chuyên gia đã gửi tổng kết lần đầu; **không** có nghĩa tổng kết đã đủ cam kết. Việc thiếu thành phần đã cam kết, tệp không mở được hoặc gửi sai người được ghi nhận ở **vụ việc** [REQ-MỚI-A], không thêm trạng thái bàn giao thứ bảy. Gói không có thành phần bàn giao thì ghi rõ lúc đặt và bàn giao [PO chọn xử lý: "Không áp dụng" / ghi nhận riêng].
+ (đề xuất) Hạn giao: **[PO chọn quy tắc biên]**: (A) đến hết phút của giờ hạn là đúng hạn; (B) đến giây 00; (C) từ đúng giờ hạn là Quá hạn. [Review 12, mục 9.2: **bản thử 22/12/2026 dùng B**, tại hoặc trước mốc là đúng hạn, ngay sau mốc là Quá hạn; chờ PO xác nhận.]
+ [Review 12, phương án thay thế cho câu "Đã bàn giao nghĩa là ... gửi tổng kết lần đầu" ở trên; PO chọn một, không giữ cả hai; **bản thử 22/12/2026 dùng phương án này**, F-11 ĐK 50] "Đã bàn giao" chỉ ghi khi đúng người, đủ mục đã nhận, đúng định dạng và truy cập được theo kiểm tra khả dụng; không cần khách bấm hài lòng; ghi riêng thời điểm gửi lần đầu, thời điểm đủ và thời điểm khắc phục; "đã gửi 1/2" là tiến độ; phát hiện bản gốc không dùng được sau khi ghi đủ thì mở lại nghĩa vụ theo hạn gốc, giữ lịch sử, tính lại chỉ số có dấu điều chỉnh (prompt hợp nhất mục 4.2).
```

### 3.5 [REQ-MỚI-A] (thêm) — phản ánh dịch vụ và vụ việc

```diff
+ **[REQ-MỚI-A] (mã tạm, chưa cấp).** [P0? · chờ PO] Người dùng hoặc chuyên gia liên quan tới một lịch gửi được **phản ánh dịch vụ** theo mã lịch **hoặc mã yêu cầu đặt lịch [Review 12, Q03]** và loại phản ánh (chưa nhận bài; bài thiếu; không mở được; gửi nhầm người; yêu cầu bị đòi tiền trái điều kiện; hỏi tiếp không được trả lời; khác), **kể cả khi buổi chưa diễn ra, chưa có bài hoặc chưa có lịch**. Phản ánh được ghi nhận một mốc (lần gửi đầu), gửi lặp không tạo vụ trùng, **không đổi** trạng thái lịch hay bàn giao. CAT có người nhận và người thay có tên **trước khi** mở dịch vụ thu phí; chưa có thì ghi "chưa thể vận hành". Thông báo trung tính, không nội dung riêng. Quản trị viên không đọc nội dung riêng (CON-11); phần hai bên chủ động cung cấp chỉ dùng cho vụ việc đó và xóa theo CON-04. Xử lý phản ánh tách khỏi quyết định kỷ luật. Không ghi nhận giao dịch; không tự phán đã trả/đã hoàn.
```

*Chủ ý:* **không** đặt số ngày hạn xử lý hay hạn phản ánh (không tạo SLA). Bảng chuyển trạng thái V1..V12 ở `design/dich-vu-chuyen-gia-va-thanh-toan.md` mục (iv) là **quy trình đề xuất**, thuộc tầng Quy trình nghiệp vụ, không nằm trong REQ.

### 3.6 Tách thời hạn (đề xuất, thuộc tầng Quy trình; REQ chỉ ghi nghĩa vụ)

| Đồng hồ | Hiện hành | Đề xuất |
|---|---|---|
| Hạn phản đối buổi | REQ-13/14: 7 ngày liên tục từ khi "Đã diễn ra" hiển thị | Giữ nguyên |
| Hạn giao bài | REQ-14 | Giữ nguyên; thêm quy tắc biên |
| Đề nghị sửa/bổ sung | Chưa có | **Chưa có số**; mốc tính đề xuất từ lúc khách **mở được** bài (PO chọn). *Review 12 (Q03, đề xuất): 7 ngày yêu cầu sửa thông thường kể từ khi nhận đủ bản dùng được; xem mục 9* |
| Hỏi tiếp chuyên gia | Chưa có | Chỉ khi gói hứa; mốc tính từ thời điểm giao lần đầu |
| Hạn phản ánh | Chưa có | **PO điền từng loại**; không tự áp 7 ngày. *Review 12 (Q03, đề xuất): mở từ khi có yêu cầu đặt; chưa nhận thì luôn có đường báo; trễ hạn vẫn nhận báo an toàn, gửi nhầm, ép tiền, sai số liệu* |

### 3.7 REQ-46 và REQ-15 (không sửa nội dung; thêm mức)

```diff
  REQ-46 (giữ): "... đánh dấu 'hữu ích' hoặc 'chưa hữu ích' cho câu trả lời AI, bài kiến thức, phản hồi cộng đồng và buổi tư vấn. Dữ liệu này phục vụ đo lường ..."
+ (đề xuất bổ sung, không sửa chữ REQ-46) Đánh dấu cho buổi tư vấn **không** thay phản ánh, đánh giá hay xác nhận hoàn thành; **điều kiện đủ để đánh dấu** do PO định (đề xuất: buổi "Đã diễn ra").
  REQ-15 (giữ P1, ngoài pilot): "Người dùng đánh giá chuyên gia sau buổi đã diễn ra; đánh giá hiển thị trên trang chuyên gia."
```

| Mức | Nội dung | Đề xuất |
|---|---|---|
| 1 | Giữ REQ-46 | Giữ; định nghĩa điều kiện đủ (đóng F-11 ĐK 13 [B]) |
| 2 | Thêm khảo sát nội bộ (câu hỏi có cấu trúc, không ô tự do, không hiển thị công khai) | **Trình phản hồi nội bộ trước khi mở đánh giá công khai.** Dùng nửa sau pilot nếu PO đồng ý |
| 3 | Mở REQ-15 công khai | **Chưa mở**; chỉ trình sau mức 2, và khi có quy tắc chống trả đũa, đánh giá giả, quyền phản hồi, mẫu nhỏ; chuyên gia không tự gỡ ý kiến bất lợi |

### 3.8 REQ-27 (không đụng mặc định)

Không thêm sự kiện thư mới. "Quá hạn" đã có trong REQ-27. Thông báo trạng thái vụ việc dùng **trong ứng dụng** và thủ công; nếu PO muốn thư, đưa qua CH riêng (CH-04 chỉ về "Cần kiểm tra", không thay thế ở đây).

---

## 4. Hai phương án mô hình pilot (không tích hợp thanh toán)

| | **P-A. Pilot miễn phí giới hạn theo lời mời (đề xuất mặc định)** | **P-B. Trả trực tiếp cho chuyên gia, có điều kiện** |
|---|---|---|
| Mô tả | Chỉ chuyên gia được mời, chỉ suất miễn phí; **cấm đòi chuyển tiền cho suất này**; kênh báo vi phạm | Chuyên gia thu trực tiếp ngoài CAT. CAT không ghi nhận giao dịch |
| REQ bị đụng | REQ-42 (giá 0, nhãn); F-10 ĐK 7 | REQ-13 giữ nguyên; REQ-42, 50a, [REQ-MỚI-A] |
| Điều kiện mở | Có người nhận phản ánh vi phạm | **Tất cả:** người xử lý có tên + người thay; điều kiện dịch vụ công bố trước khi đặt; quy định thời điểm đề nghị trả tiền, đổi người nhận, hủy, hoàn trực tiếp; đường phản ánh có chủ cho khách; ý kiến luật sư Việt Nam; quyết định về chứng từ |
| CAT nói gì | "Suất miễn phí; không ai được yêu cầu bạn chuyển tiền" | "CAT không xác nhận thanh toán và không hoàn thay" |
| Rủi ro còn lại | Đòi tiền ngoài CAT mà CAT không thấy | Khách mất tiền ngoài; hiểu nhầm CAT bảo đảm |
| Nếu chưa đủ điều kiện | Giữ P-A | Lùi về P-A |

**Khuyến nghị đề xuất (không phải quyết định):** P-A làm mặc định; P-B chỉ khi đủ **toàn bộ** điều kiện, mỗi điều kiện có xác nhận của PO. Thu qua CAT/đối tác và giữ tiền **không** nằm trong CH này (ngoài phạm vi; REQ "Chưa làm" [P3]).

---

## 5. Ảnh hưởng

### 5.1 Tài liệu bị đụng (chỉ ghi, **không sửa trong vòng này**)

| Tài liệu | Phần | Thay đổi nếu CH được duyệt |
|---|---|---|
| `requirements.md` | REQ-13, 14, 42, 50(a); thêm [REQ-MỚI-A] | Theo mục 3 |
| `features/F-10` | ĐK 7 và mục 14 (giá 0, trường gói) | Cho giá 0 với nhãn; thêm trường gói |
| `features/F-11` | ĐK 1, 5, 6, 13; mục 14; S-21, S-22 | Lưu cam kết; tóm tắt điều kiện trước xác nhận; đường phản ánh; quy tắc biên; điều kiện đánh dấu hữu ích |
| `features/F-12` | Không đổi (F-12 là báo cáo nội dung cộng đồng) | Không gộp phản ánh dịch vụ vào F-12 nếu PO không muốn |
| `features/F-13` | ĐK 5b | Rời CAT / nghĩa vụ tồn |
| `design/ux.md` | S-21, S-22, S-43 | Màn/hành động. 22/12/2026: S-21, S-22, S-43 đã đồng bộ thứ tự mới và hàng việc; đường phản ánh dịch vụ trên màn vẫn chờ CH này |
| `changes/CH-04` | Không đổi | Độc lập |

### 5.2 Nhóm bàn giao (Review 10 mục 9)

- **G2** bị ảnh hưởng chính: F-10, F-11 phần lịch/bàn giao, F-12/F-13 phần độc lập. **G2 phải loại trừ phần dịch vụ thu phí, chế tài và xử lý vụ việc chưa được PO xác nhận.** Phần G2 hiện có (tám trạng thái, sáu trạng thái, hạn, REQ-50) vẫn giao độc lập, không chờ CH này.
- G1 nhẹ (kênh hỗ trợ liên quan #35 ca 3). G0, G3, G4 không bị ảnh hưởng. Không nhóm nào chờ Golden.
- **Không** chặn Dev đánh giá giao diện lịch/bàn giao bằng dữ liệu giả.

### 5.3 Phần làm thủ công / điều cần Dev ước lượng / điều kiện trước pilot thu phí

| Hạng mục | Nội dung |
|---|---|
| Thủ công | Nhận và ghi phản ánh; liên lạc hai bên; kết luận; theo dõi khắc phục; kiểm tra vi phạm đòi tiền; người thay |
| Dev ước lượng | Lưu cam kết theo lần đặt; kiểm phiên bản gói lúc xác nhận; hành động phản ánh và hàng chờ S-43 (nếu PO chọn có trong ứng dụng); chống gửi lặp; độ phân giải thời gian hạn; quyền xem; xóa dữ liệu vụ việc |
| Điều kiện trước pilot thu phí | Mục 4, cột P-B; #35 ca 3 có phương án; vụ việc thủ công diễn tập bằng dữ liệu giả |
| Chi phí tiền | Không (không tích hợp thanh toán, không chi tiền) |

## 6. Rủi ro nếu không duyệt và nếu chọn khác

| Quyết định | Nếu không duyệt / chọn khác |
|---|---|
| Không thêm đường phản ánh | Khách P2 hết nút (RV01); pilot có phí phải chờ; có thể dùng sổ thủ công, nhưng người trực vẫn chưa được chỉ định |
| Không lưu cam kết ngoài 4 trường | Khách không chứng minh được "hai chủ đề" khi gói đổi (RV02) |
| Chọn P-B quá sớm | Khách mất tiền ngoài, CAT vẫn bị hỏi (R-A trong sổ) |
| Không định nghĩa quy tắc biên | Tranh cãi đúng 11:00 |
| Mở REQ-15 công khai sớm | Mẫu nhỏ, trả đũa, chuyên gia tự gỡ ý kiến |

## 7. Điểm cần PO (mỗi ý trả lời riêng; ưu tiên năm câu chặn nhất)

Theo Review 10: tối đa năm nhóm quyết định trong một lần; **không** lấy một câu đồng ý chung làm duyệt tất cả. CH này thuộc nhóm 1 (mô hình dịch vụ và tiền) và nhóm 2 (cam kết chuyên gia, tranh chấp, đánh giá).

**Năm câu chặn bước tiếp theo:**
1. Mô hình pilot: P-A (miễn phí giới hạn) hay P-B (trả trực tiếp có điều kiện). *Nếu chưa trả lời: giữ P-A, không mở dịch vụ thu phí.*
2. Có thêm đường **phản ánh dịch vụ** (khác phản đối buổi) hay chỉ thủ công ngoài ứng dụng. *Nếu chưa trả lời: chưa thể vận hành pilot thu phí.*
3. Người nhận phản ánh và người thay (PO chỉ định; Agent không bổ nhiệm). *Nếu chưa trả lời: "chưa thể vận hành".*
4. Cam kết gói: "lúc đặt" là lúc nào; có thêm "hỏi tiếp chuyên gia" hay không.
5. Quy tắc biên hạn giao (A/B/C).

**Danh sách chờ có thứ tự (không chặn):** (6) chứng từ chuyển tiền (mặc định không nhận); (7) gói không có đầu ra; (8) mức đánh giá sau dịch vụ; (9) dừng đồng hồ khi khách rút quyền; (10) xung đột lợi ích của admin; (11) hạn phản ánh từng loại.

## 8. Trạng thái và điều kiện đóng

- Trạng thái: **dự thảo chờ PO.** Chưa cấp mã. Chưa sửa REQ/F. Không ghi PO đã duyệt.
- Điều kiện đóng: PO trả lời đúng văn bản này (hoặc bản sửa); kiểm sổ và cấp mã; sửa tài liệu qua thủ tục /spec-change; trình đặc tả chịu ảnh hưởng; ca kiểm trong `design/ca-mau-chuyen-gia-p1.md` chạy bằng dữ liệu giả.
- Chưa xác minh: manifest, báo cáo R-14/15, và F-01..F-09 toàn văn (chỉ đọc từ khóa); CH-03/CH-05 chưa đọc toàn văn.

## 9. Bổ sung Review 12 (Q03; đề xuất, chờ PO)

Nguồn: `changes/lich-su-review/CAT_Prompt_hop_nhat_sau_Review_11.md` Q03, mục 4.3. Không ghi PO đã duyệt. Q03 chưa chốt thì **chưa công bố thời hạn mới** (Q03 cột "Nếu chưa chốt").

**9.1 Nội dung Q03 đưa vào CH này (đề xuất):**
- Giữ nguyên **7 ngày phản đối việc buổi đã diễn ra** (REQ-13, 14; không đổi).
- **Phản ánh dịch vụ mở từ khi có yêu cầu đặt** (mã yêu cầu), không chờ có lịch hay buổi; chưa nhận bài thì **luôn có đường báo**, kể cả sau khi hết 7 ngày phản đối (đóng khoảng trống P2/DSP-16).
- **7 ngày yêu cầu sửa thông thường** kể từ khi khách **nhận đủ bản dùng được** (không phải từ lúc chuyên gia bấm gửi lần đầu).
- Không tự đóng vụ đang xử lý khi hết hạn. Trễ hạn vẫn nhận báo cáo an toàn, gửi nhầm, ép tiền hoặc sai số liệu. Không ép khách xác nhận (ví dụ "đã gặp", "hài lòng") để mở nút báo.

**9.2 Mốc biên (ví dụ giờ Việt Nam; đề xuất).** Buổi kết thúc 11:00 ngày 01/03, đánh dấu "Đã diễn ra" và hiện cho khách 13:00 cùng ngày, hạn gói 10 ngày liên tục. Quy ước: cửa sổ phản đối và hỏi lại tính **từ lúc mở đến trước mốc đóng**; hạn giao tính **đúng hạn nếu hoàn tất tại hoặc trước mốc**; hiển thị ngày giờ cụ thể và múi giờ.

| Mốc | Hành vi đề xuất |
|---|---|
| 08/03 13:00 | Hết cửa sổ phản đối buổi; vẫn báo được chưa nhận hoặc gửi nhầm |
| 11/03 10:59 | Báo được vấn đề; chưa kết luận trễ |
| 11/03 11:00 | Giao đủ đúng mốc vẫn đúng hạn; chưa giao thì hiển thị "Đến hạn" |
| 11/03 11:01 | Chưa đủ thì Quá hạn; mở việc theo dõi dù khách chưa bấm; báo lại cùng việc chỉ thêm diễn biến |
| 12/03 09:00 | Lần đầu đủ và dùng được; ghi trễ 22 giờ; nếu áp Q03 thì nhận yêu cầu sửa thông thường đến trước 09:00 ngày 19/03 |

Đồng thời giao và phản ánh: giữ cả hai sự kiện, đánh giá phần còn thiếu, không xóa vụ việc. Quy ước này loại phương án C ở mục 3.4. **22/12/2026:** Review 12 mục 2 #13 nêu "sau 11:00 chưa đủ mới quá hạn", kiểm cả ngay sau mốc, tức **phương án B**; đã áp vào bản thử (F-11 ĐK 50), chờ PO xác nhận.

**9.3 Điểm PO chọn riêng:** (a) mở phản ánh từ yêu cầu đặt; (b) 7 ngày sửa thông thường từ khi nhận đủ bản dùng được; (c) quy ước "trước mốc đóng" cho cửa sổ; (d) hạn giao: bản thử dùng B; (e) nghĩa "Đã bàn giao": bản thử dùng phương án Review 12. (a), (b), (c) cũng đang áp trong bản thử (F-11 ĐK 37, 51). Tất cả chờ PO xác nhận từng ý. Ca kiểm: `test-data/dat-lich-truoc-ca-kiem.md` (ca 09, 10, 11, L14, L15, L27, L28), NOT RUN.

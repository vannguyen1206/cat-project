# Đặt lịch trước, mua gói sau: trạng thái, bốn trục, thông báo, chỉ số (bản nháp)

**Trạng thái: bản nháp của Agent, 2026-12-21 (Review 12, theo `changes/lich-su-review/CAT_Prompt_hop_nhat_sau_Review_11.md` mục 0, 4.1.6, 4.1.8, 4.2).** PO chưa duyệt tài liệu này. Agent không ghi PO đã duyệt. Mọi ca NOT RUN. Không chọn kênh thu tiền, nhà cung cấp hay giải pháp kỹ thuật.

**Cập nhật 2026-12-22 (bản 2):** áp các phương án đề xuất của `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 2, 3, 4, 7 để thử bằng dữ liệu giả; bản 1 MD5 `1a0fd2cadee298e8ab057cb3327624b8`. Mỗi dòng vẫn chờ PO xác nhận riêng. Bảng trước/sau ở mục 7.

**Ba lớp dùng trong tệp:** **[Căn cứ]** = REQ/ĐK hiện hành; **[Chỉ đạo PO]** = mục 0 của prompt hợp nhất (khách gửi yêu cầu → chuyên gia xem xét, được từ chối hoặc đề nghị khác → chỉ sau khi hai bên đồng thuận lịch mới mở bước mua gói; không có đường mua trước); **[Đề xuất]** = phương án Agent soạn theo mục 4 để PO chọn. Câu chữ REQ bị đụng: `changes/CH-07-dat-lich-truoc-mua-sau.md` (mã tạm). Điều kiện chi tiết: F-10 ĐK 22–29, F-11 ĐK 23–54. Ca kiểm: `test-data/dat-lich-truoc-ca-kiem.md`.

## 1. Bốn loại đối tượng, không gộp vào REQ-13

Không thêm trạng thái yêu cầu hay giữ chỗ vào danh sách tám trạng thái lịch của REQ-13 [Chỉ đạo PO, mục 4.1.6]. Đề nghị là **phiên bản bên trong một yêu cầu**, không phải loại thứ năm.

| Loại | Trạng thái (mẫu) | Ai làm gì | Hành động chính | Lớp |
|---|---|---|---|---|
| **Yêu cầu** | Chờ chuyên gia · Cần bổ sung · Chờ khách · Đã rút · Từ chối · Hết hạn · Đã chuyển thành lịch | Khách gửi, sửa, rút; chuyên gia nhận theo yêu cầu, đề xuất khác, hỏi làm rõ, từ chối | Xem đề nghị, sửa, rút, chọn lại | Thứ tự: [Chỉ đạo PO]; tên trạng thái: [Đề xuất] |
| Đề nghị (phiên bản trong yêu cầu) | Còn hiệu lực · Hết hiệu lực (bị thay, hết hạn, chuyên gia ngưng, giờ đã bị giữ) · Đã đồng thuận | Chuyên gia gửi; khách đồng ý đúng phiên bản | So sánh với yêu cầu gốc, đồng ý | [Đề xuất] |
| **Giữ chỗ** (chỉ nhánh có phí, mô phỏng; miễn phí xác nhận ngay, không có chỗ giữ) | Đang giữ · Đã sử dụng · Đã giải phóng · Chờ đối soát | CAT kiểm lại đồng thời tám điều kiện (F-11 ĐK 40) khi khách đồng thuận | Hoàn tất trước một thời điểm cụ thể, hoặc xem tình trạng | [Đề xuất] |
| **Lịch chính thức** | Tám trạng thái REQ-13, giữ nguyên. Luồng mới tạo lịch ở **Đã xác nhận** sau khi hoàn tất | Chuyên gia đánh dấu Đã diễn ra; khách phản đối 7 ngày; quản trị viên xử lý Cần kiểm tra/Cần xử lý | Chuẩn bị, tham gia, báo vấn đề | [Căn cứ] REQ-13, 50; "Chờ xác nhận", "Đã từ chối" không sinh từ luồng mới, chỉ giữ để đọc và xử lý lịch cũ (mục 1a); câu chữ chờ CH-07 mục 2.2 |
| **Bàn giao** | Sáu trạng thái REQ-14, giữ nguyên | Chuyên gia nộp; hệ thống kiểm hạn | Xem đầu ra còn thiếu, nộp, báo vấn đề | [Căn cứ] REQ-14 |

**Chuyển trạng thái yêu cầu (đề xuất):**

| Từ | Sự kiện | Sang | Điều kiện / không được |
|---|---|---|---|
| (mới) | Khách gửi | Chờ chuyên gia | Không chiếm giờ, không thu tiền, không tính là lịch, không sinh nghĩa vụ bàn giao. Đã có yêu cầu mở cùng khách, chuyên gia, chủ đề thì mở bản cũ để sửa, không tạo bản thứ hai |
| Chờ chuyên gia | Chuyên gia hỏi làm rõ | Cần bổ sung | Chỉ **một** lượt [Đề xuất]; không tính là nhận việc; khách có tối đa [12 giờ], không quá hạn khả thi; không trả lời thì yêu cầu Hết hạn |
| Cần bổ sung | Khách bổ sung | Chờ chuyên gia | Chuyên gia có [24 giờ] mới, **một lần duy nhất**, vẫn bị chặn bởi hạn khả thi [Đề xuất]; chưa đủ thì đề nghị thu hẹp hoặc từ chối, không hỏi lượt hai |
| Chờ chuyên gia | Nhận theo yêu cầu hoặc đề xuất khác | Chờ khách | Hạn xem chung + hạn riêng từng giờ (mục 1b); tối đa một gói và hai giờ thay thế [Đề xuất]; kiểm trần đầu ra; không giữ giờ |
| Chờ chuyên gia | Từ chối | Từ chối | Có lý do chọn từ danh sách; không tính là hủy, vắng hay trễ |
| Chờ khách | Khách muốn đổi phần đã nhận | Chờ chuyên gia | Đề nghị cũ hết hiệu lực; chuyên gia quyết lại |
| Chờ khách | Khách chọn một giờ và đồng ý đúng phiên bản, tám điều kiện đều đạt | Giữ chỗ Đang giữ (có phí) hoặc Đã chuyển thành lịch (miễn phí) | Không đạt: **không ghi đồng thuận**, yêu cầu vẫn "Chờ khách", báo khách tự chọn giờ khác; không tự chuyển giờ |
| Chờ khách | Mọi giờ trong đề nghị đã hết hạn | Hết hạn | Cho xin đề nghị lại **trong cùng yêu cầu** khi thích hợp (về "Chờ chuyên gia"); không ghi lỗi hủy cho chuyên gia |
| Bất kỳ trạng thái mở | Hết hạn, khách rút, chuyên gia ngưng | Hết hạn / Đã rút / Hết hạn (lý do ngưng) | Không sinh nghĩa vụ; mốc 48 giờ REQ-50d không áp; lịch chờ cũ không thuộc dòng này (mục 1a) |
| Giữ chỗ Đang giữ | Hoàn tất hợp lệ | Đã sử dụng; yêu cầu Đã chuyển thành lịch; lịch Đã xác nhận | Chỉ xác nhận một lần |
| Giữ chỗ Đang giữ | Hết hạn, chưa bắt đầu thanh toán | Đã giải phóng | Đề nghị đã có chỗ giữ **không mở chỗ thứ hai**; muốn đi tiếp thì xin đề nghị lại trong cùng yêu cầu; không tự kết luận tiền thất bại |
| Giữ chỗ Đang giữ | Đang thanh toán, chưa rõ kết quả (mô phỏng) | Chờ đối soát | Chặn mua lần hai, dừng thao tác đổi giờ hay phạm vi; giữ giờ và suất lâu nhất tới hạn hoàn tất của giờ, sau đó giải phóng; **vụ tiền mở riêng**; muốn tiếp tục cần đề nghị mới (F-11 ĐK 47) |

### 1a. Lịch chờ còn từ luồng cũ [Đề xuất; Căn cứ REQ-13, 50d]
- **Kiểm kê trước:** đếm lịch "Chờ xác nhận" và "Đã từ chối" theo nguồn (thử/thật), ngày, chuyên gia có đang bị ngưng không. **Chưa ai kiểm kê.** Chỉ đề nghị bỏ hai trạng thái khi không còn lịch chưa đóng và PO xác nhận.
- **Trong lúc còn:** vẫn là *lịch*, nhãn "Lịch chờ theo luồng cũ"; chuyên gia từ chối được, khách hủy được; muốn nhận thì qua đề nghị và đồng thuận mới. **Chuyên gia bị ngưng:** lịch chuyển "Cần xử lý", báo khách, điều phối theo REQ-50d như trước. Không thành "đã mua" hay "Đã xác nhận" (F-11 ĐK 49).

### 1b. Hạn của từng giờ [Đề xuất]
| Hạn | Cách tính |
|---|---|
| Hạn xem chung | gửi đề nghị + 12 giờ |
| Hoàn tất của mỗi giờ | giờ bắt đầu − thời gian báo trước |
| Miễn phí: xác nhận muộn nhất | mốc sớm hơn của hai hạn trên |
| Có phí: bắt đầu giữ chỗ muộn nhất | mốc sớm hơn giữa hạn xem chung và (hoàn tất − 15 phút); chỗ giữ đủ 15 phút |

| Gửi đề nghị (08/01/2027) | Hạn chung | Giờ gặp | Miễn phí đến | Bắt đầu giữ chỗ đến | Hoàn tất đến |
|---|---|---|---|---|---|
| 08:00 | 20:00 | 19:00 | 15:00 | 14:45 | 15:00 |
| 08:00 | 20:00 | 20:00 | 16:00 | 15:45 | 16:00 |
| 03:00 | 15:00 | 19:00 | 15:00 | 14:45 | 15:00 |
| 03:00 | 15:00 | 20:00 | **15:00** | **15:00** | 16:00 |

Báo trước 4 giờ, giờ Việt Nam. Thao tác tại đúng mốc hợp lệ; đồng thời thì một xác nhận thắng, lưu căn cứ thời điểm (F-11 ĐK 42, 43). Ảnh hoặc dữ liệu mẫu thiếu mốc gửi thì không kết luận được hạn đúng hay sai.

## 2. Bốn trục đọc cùng lúc trên một lịch (mục 4.2)

| Trục | Ví dụ cùng một lịch | Ai quyết định | Không được suy diễn |
|---|---|---|---|
| Buổi hẹn | Đã diễn ra; hoặc Cần kiểm tra nếu phản đối việc diễn ra | Chuyên gia ghi nhận, khách phản đối, điều phối kết luận theo căn cứ | Đã diễn ra không chứng minh đã giao bài |
| Bàn giao | Quá hạn, đã gửi 1/2 phần | Hệ thống kiểm điều kiện hình thức; chuyên gia bổ sung; người có thẩm quyền xem tranh chấp | "Đã gửi 1/2" là tiến độ, không phải trạng thái thứ bảy |
| Tiền | Miễn phí, không có giao dịch trong CAT | Chính sách pilot (Q01, chờ PO) | Không tự ghi "đã trả", "đã hoàn" |
| Vụ việc | Đang chờ bổ sung, có người phụ trách và hạn cập nhật | Người xử lý được phân công (chưa có tên) | Đóng lịch hay hết hạn phản đối không tự đóng vụ việc |

**Nghĩa "Đã bàn giao" dùng trong bản thử (22/12/2026, Review 12 mục 2 #12):** đúng người, đủ mục đã nhận, đúng định dạng, truy cập được theo kiểm tra khả dụng; không cần khách bấm hài lòng. Ghi lần gửi đầu, lần đủ, lần khắc phục; xác minh bản đầu hỏng thì mở lại nghĩa vụ theo hạn gốc và ghi điều chỉnh (F-11 ĐK 50). Đây là phương án (B) của bản 1; phương án (A) "Đã bàn giao = gửi lần đầu" (CH-DRAFT-A mục 3.4) giữ làm lịch sử so sánh, **không** dùng trong bản thử. Chữ REQ-14 chỉ đổi khi PO duyệt CH.

**Mốc biên (#13), hạn 11:00:** 10:59 chưa đủ → chưa trễ; 11:00 giao đủ → đúng hạn, chưa đủ → "Đến hạn" (nhãn, không phải trạng thái); ngay sau 11:00 và 11:01 chưa đủ → Quá hạn.

## 3. Thông báo (đối chiếu REQ-27 và CH-04)

Quy tắc chung [Căn cứ REQ-27]: mỗi sự kiện một thư mỗi người nhận; thư chỉ tiêu đề chung và liên kết; mở phải đăng nhập, kiểm lại quyền và trạng thái; liên kết cũ không thực hiện hành động hết hiệu lực. [Đề xuất]: mỗi lần đổi trạng thái chỉ một thông báo phù hợp cho mỗi người; không thư cho thay đổi bộ đếm; gửi lại sau lỗi không nhân đôi sự kiện.

**Sáu sự kiện (phương án thử theo Review 12 mục 4; điều kiện: F-11 ĐK 53).** Cột cuối là hành vi của bản **thật** khi CH chưa duyệt.
| # | Sự kiện | Người nhận | REQ-27 hiện có? | Phương án thử | Bản thật khi CH chưa duyệt |
|---|---|---|---|---|---|
| 1 | Khách gửi yêu cầu | Chuyên gia | **Có** | Trong ứng dụng + một thư trung tính | Như phương án thử |
| 1 | Khách sửa nội dung cần phản hồi, hoặc rút | Chuyên gia | **Không** | Trong ứng dụng + một thư cho mỗi thay đổi có hiệu lực; không gửi khi gõ nháp | Chỉ trong ứng dụng |
| 2 | Chuyên gia từ chối | Khách | **Có** | Trong ứng dụng + một thư | Như phương án thử |
| 2 | Đề nghị mới, hỏi làm rõ | Khách | **Không** | Trong ứng dụng (kèm mốc hạn) + một thư | Chỉ trong ứng dụng |
| 3 | Hết hạn yêu cầu hoặc đề nghị | Cả hai | **Không** | Chỉ trong ứng dụng, không thư nhắc | Như phương án thử |
| 4 | Hoàn tất gói, xác nhận lịch | Khách | **Có** | Thấy lịch + một thư, không gửi bản thứ hai | Như phương án thử |
| 4 | Như trên | Chuyên gia | **Không** | Thấy lịch + một thư | Chỉ trong ứng dụng ("Lịch sắp tới") |
| 5 | Cần kiểm tra buổi | Bên còn lại; điều phối nhận việc | **Không** | **CH-04 riêng**: một thư trung tính cho bên còn lại | F-11 ĐK 19: trong ứng dụng |
| 6 | Xác nhận kết quả đã phát hành sai | Từng người bị ảnh hưởng | **Không** | Báo trong hồ sơ + một thư chung mỗi người | Trong hồ sơ; thư chờ sửa REQ-27. Nội dung do F-08 giữ |

Ngoài sáu sự kiện: giữ chỗ hết hạn, chuyên gia ngưng khi khách chưa có lịch, giao dịch mô phỏng chờ đối soát → chỉ trong ứng dụng. Ngưng khi đã có lịch (gồm lịch chờ cũ) hoặc còn nợ bài → REQ-27 hiện hành.

### 3a. Hàng việc A1 tại UX03 [Đề xuất; Căn cứ CON-11, REQ-50e] (F-11 ĐK 52)
| | Nội dung |
|---|---|
| Vị trí | Thay thanh điều hướng khách bằng hàng việc |
| Thấy | mã, loại việc, trạng thái, mốc tối thiểu, người phụ trách hoặc **"Chờ phân công" kèm mốc cần chuyển cấp**, lần cập nhật tiếp theo |
| Làm được | nhận việc; chuyển người đủ thẩm quyền; ghi lần cập nhật tiếp; thông báo tình trạng; chuyển cấp |
| Không có nút | nhận lịch thay chuyên gia; xác nhận tiền thủ công; hoàn tiền; ép tạo lịch; xem hồ sơ riêng; tự đóng tranh chấp liên quan mình |
| Bốn tình huống thử | vai chính; người thay (giữ mốc ban đầu); không có người thay (tới mốc thì báo PO, ngừng nhận mới phần bị ảnh hưởng); xung đột lợi ích (chỉ được chuyển) |

Người trực chính và người thay: **chưa có tên**. Chưa có người thì không nhận lịch thật.

## 4. Chỉ số đo (đề xuất; cách đếm do F-14 ĐK 26 giữ, sự kiện do F-11 ĐK 54 ghi)

### 4a. Năm chỉ số vận hành (Review 12 mục 7)
| Chỉ số | Đo từ → đến / tử số ÷ mẫu số | Báo cáo và tách riêng | Không tính |
|---|---|---|---|
| **Thời gian chờ phản hồi** | từ lần gửi hợp lệ **đầu tiên** đến phản hồi **có nội dung đầu tiên** của chuyên gia (đề nghị, hỏi làm rõ, từ chối) | **trung vị và P90**, kèm số yêu cầu đã phản hồi; đếm riêng: chưa phản hồi, hết hạn, khách rút | không gán số giờ giả cho ca chưa phản hồi; không tính lại từ lần bổ sung |
| **Lượt trao đổi đến khi chốt** | số phản hồi có nội dung giữa hai bên **sau** lần gửi đầu tới đồng thuận, **gồm** lần khách đồng ý | chỉ trên yêu cầu đã đồng thuận; yêu cầu không chốt báo riêng | thư tự động, bấm trùng, thao tác mua |
| **Mất giờ trước đồng thuận** | số yêu cầu **duy nhất** mà khách chọn giờ còn hiển thị nhưng bị mất vì **tranh chỗ** ÷ số yêu cầu **duy nhất** có thử đồng ý | tách ba lý do: hết hạn, hết tải (suất trả bài, số buổi trong ngày hoặc suất pilot), mất giờ; chỉ "mất giờ" vào tử số | nhiều lần thử của cùng yêu cầu đếm một |
| **Tỷ lệ bỏ giữ chỗ** | (chỗ giữ hợp lệ hết hạn mà chưa bắt đầu thanh toán + khách chủ động bỏ trước thanh toán) ÷ tổng chỗ giữ hợp lệ **đã kết thúc** | tách lỗi và đối soát | gói 0 đồng: "không áp dụng"; chỗ đang giữ chưa vào mẫu số |
| **Lịch hủy vì quá tải** | số lịch chính thức **duy nhất** đã hủy với lý do quá tải được ghi nhận | số đếm, không phải tỷ lệ | chuyên gia từ chối trước khi chốt |

**Ví dụ (dữ liệu giả):** Minh gửi 08:00; Hà hỏi làm rõ 10:00; Minh trả lời 11:00; Hà gửi đề nghị 13:00; Minh đồng ý 14:00. Chờ phản hồi = 2 giờ. Lượt trao đổi = 4 (hỏi, trả lời, đề nghị, đồng ý). Nếu 14:00 giờ đã mất và 14:05 Minh đồng ý giờ khác: yêu cầu này đếm **một** ở tử số và **một** ở mẫu số "mất giờ". Mẫu số bằng 0 thì ghi "chưa có dữ liệu", không ghi 0%. Kết quả mô phỏng không phải chỉ số thực tế.

### 4b. Phễu và các số khác (giữ từ bản 1)
| Chỉ số | Tử số / mẫu số | Quy tắc |
|---|---|---|
| Phễu đếm riêng | yêu cầu hợp lệ → chuyên gia phản hồi → đề nghị cụ thể → khách đồng thuận → lịch xác nhận → buổi diễn ra → giao đúng hạn | F-14 ĐK 23; khử trùng theo mã yêu cầu; đổi giờ trong cùng yêu cầu không phải khách mới; không phạt theo tỷ lệ từ chối |
| Giao đủ đúng hạn | buổi giao đủ đúng hạn / nghĩa vụ đã đến hạn sau khi loại Không áp dụng, **kể cả ca còn nợ** | Khớp Phụ lục A "Tổng kết đúng hạn"; "đủ" theo mục 2; ghi số đếm kèm tỷ lệ; điều chỉnh do bản đầu hỏng có dấu |
| Tách pilot | lịch miễn phí, lịch thử nội bộ, khảo sát sẵn sàng trả tiền | Không suy ra doanh thu từ lượt đặt miễn phí |

## 5. Lựa chọn đã đưa vào bản thử, PO xác nhận riêng từng dòng
| # (Review 12) | Đưa vào bản thử | Điều kiện |
|---|---|---|
| 01, 02 | Pilot 0 đồng theo lời mời, có trần; mẫu DL:G0 v1 (3 ngày), DL:G10 v1 (10 ngày) | F-10 ĐK 25, 27 |
| 03 | Lịch mới từ "Đã xác nhận" | F-11 ĐK 33, 49 |
| 04, 10 | Phản hồi 24 giờ; một lượt làm rõ, khách 12 giờ | F-11 ĐK 44 |
| 05, 06 | Xem 12 giờ, hạn từng giờ; giữ chỗ 15 phút chỉ khi có phí | F-11 ĐK 42, 43 |
| 07, 08 | Báo trước tách khoảng trống; trần đầu ra theo ngày | F-10 ĐK 28; F-11 ĐK 45, 46 |
| 09 | Một yêu cầu mở cho cùng khách, chuyên gia, chủ đề | F-11 ĐK 25 |
| 11 | Sáu sự kiện thông báo | F-11 ĐK 53 |
| 12, 13, 14 | "Đã bàn giao"; mốc biên; phản ánh và 7 ngày sửa | F-11 ĐK 50, 51 |
| 15 | Người bị khóa: chỉ đường yêu cầu dữ liệu | F-12 ĐK 22; F-13 ĐK 20 |
| 16 | Chưa mở thu phí, chỉ mô phỏng | F-11 ĐK 29, 47; CH-07 phần C |

## 6. Chỗ Agent tự chọn vì chỉ đạo chưa nói rõ (PO xem)
1. Sau khi khách trả lời làm rõ, chuyên gia có 24 giờ mới đúng một lần (phương án khác: chỉ dùng phần giờ còn lại).
2. "Không mở chỗ thứ hai" hiểu là một chỗ giữ cho cả đời một đề nghị, chặt hơn bản 1 và chặt hơn bản mẫu 21/12 (đang cho thử lại một lần).
3. Khoảng trống giữa hai buổi mặc định 0 phút.
4. Đề nghị đã gửi vẫn là cam kết khi chuyên gia **tự nghỉ**, trừ khi rút trước đồng thuận (F-10 ĐK 29).
5. Mốc chuyển cấp của A1 lấy từ mốc của chính loại việc, chưa có con số riêng.

## 7. Bản trước → bản sau (22/12/2026)
| Chỗ | Bản 1 (21/12) | Bản 2 (22/12) |
|---|---|---|
| Mục 1 | giữ chỗ dùng chung; hết giữ chỗ thì thử lại | chỉ nhánh có phí; một chỗ cho mỗi đề nghị |
| Mục 2 | hai phương án "Đã bàn giao" chưa chọn | dùng phương án đủ và dùng được để thử |
| Mục 3 | sự kiện mới mặc định chỉ trong ứng dụng | sáu sự kiện, tách cột phương án thử và cột bản thật |
| Mục 4 | thời gian chờ tính "từ gửi hoặc bổ sung cuối"; mất giờ chia số đề nghị; giữ chỗ bỏ dở chia tổng tạo ra; hủy quá tải chia lịch xác nhận | định nghĩa theo Review 12 mục 7 |
| Mục 5 | tám điểm chờ chọn | mười sáu dòng đã đưa vào bản thử, chờ xác nhận |

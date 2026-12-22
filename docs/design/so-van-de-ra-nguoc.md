# Sổ vấn đề rà ngược: dịch vụ chuyên gia, thanh toán ngoài, vụ việc và các lỗ hổng xuyên tính năng

**Trạng thái: DỰ THẢO của Agent, chờ PO.** Các dòng là **giả thuyết kiểm thử** (Review 10 mục 5), chưa phải chính sách, chưa phải kết quả chạy, chưa phải lỗi đã xác nhận. Không dòng nào ghi PO đã duyệt. Chỉ F-01 bản 3 được duyệt nghiệp vụ.

**Ngày:** 21/12/2026 · **Phạm vi:** RV01..RV12, DSP-01..DSP-24, XF-01..XF-24 (bảng lỗ hổng xuyên tính năng, Review 10 mục 6) · Dữ liệu giả; không chạy phần mềm.

## 0. Ba rủi ro thực tế lớn nhất

**R-A. Khách có thể mất tiền ngoài CAT mà không có đường phản ánh có chủ (RV01, RV03, RV06, DSP-01, 07, 16, 19).**
REQ-13 chỉ cho **phản đối việc buổi đã diễn ra, trong 7 ngày**; không REQ nào có "phản ánh dịch vụ". Với gói có hạn giao dài hơn hạn phản đối (P2: 10 ngày so với 7), khách hết nút. Thêm vào đó hiện chỉ một admin (chủ dự án), người thay chưa có, kênh hỗ trợ chưa được PO duyệt. Hệ thống hiển thị đúng chữ ("Quá hạn", "Kết thúc không bàn giao") nhưng nghĩa vụ **vô chủ**. Chặn: pilot thu phí; không chặn đánh giá giao diện bằng dữ liệu giả.

**R-B. "Đã bàn giao" đúng chữ nhưng khách vẫn thiệt: thiếu cam kết, mở không được, hoặc sai khách (RV02, DSP-05, 06, 10, 15; XF-23).**
REQ-14 chỉ có sáu trạng thái và không phân biệt "đã gửi" với "đủ cam kết". REQ-50a chỉ lưu giá, thời lượng, hình thức, hạn; **đầu ra, số chủ đề, quyền hỏi tiếp không được lưu theo lần đặt**. F-11 không mô tả tệp đính kèm. Bài gửi nhầm khách là **lộ dữ liệu** chứ không phải "thiếu bài". Gói không có đầu ra (P1 v2) chưa có trạng thái bàn giao đúng.

**R-C. Tranh chấp buộc phải xem dữ liệu riêng hoặc dữ liệu người thứ ba, trong khi CON-11 chặn admin (RV03, RV07, DSP-13, 21, 24; XF-03).**
Nếu không có quyết định riêng của PO thì xảy ra một trong hai: không giải quyết được, hoặc người trực đòi chứng từ/lá số/ngày sinh người khác và dữ liệu đó chảy vào AI hay kho. Cộng với #35 ca 3 (chủ tài khoản bị khóa, mất liên kết) chưa có phương án, người bị khóa không có đường xóa dữ liệu (F-12 ĐK 13 so với F-13): **mâu thuẫn** trực tiếp với REQ-18/CON-04.

---

## 1. Phạm vi đọc, phiên bản, phần không tiếp cận được

| Mục | Ghi chú |
|---|---|
| `requirements.md` | MD5 `83c87893b9ce8d293a0682b5e8ceea82`. REQ-13 hiện hành khác bản 3.1 (nhánh "kết luận không diễn ra"); các REQ-14, 15, 26, 42, 46, 50 giống 3.1 |
| F-10..F-14 | bản 3 nháp; MD5 trong `dich-vu-chuyen-gia-va-thanh-toan.md` mục 0 |
| F-01..F-09 | Chỉ đọc đầu tệp và đoạn trích bằng từ khóa; **chưa xác minh toàn văn**. Trạng thái: F-01 bản 3 đã duyệt; F-02 bản 5, F-07 bản 6, các F khác bản 3, đều nháp |
| CH-03, CH-05 | Chỉ qua trích dẫn trong Review 10 phần II (chưa đọc toàn văn; MD5 tệp `451c8057…`, `986f07ad…` khớp giá trị Review 10 nêu) |
| Manifest, báo cáo R-14/R-15, gói ban giao | **Chưa xác minh** |
| 112 ca / 192 mã | Đọc bảng chi tiết dạng CSV ở mức từ khóa (A2-001) |

Phân loại bằng chứng dùng đúng bảy nhãn của Review 10: **Đã đủ / Thiếu một phần / Mâu thuẫn / Thiếu hẳn / Đề xuất mới / Ngoài pilot / Chờ xác nhận.** "Mức ảnh hưởng" (Cao/Trung bình/Thấp theo thứ tự ưu tiên: mất tiền, lộ dữ liệu, nguy cơ gây hại, mất quyền truy cập, nghĩa vụ vô chủ, rồi sai đầu ra, mất hành trình, sai số liệu, lỗi trình bày) **tách khỏi** "Độ chắc chắn" (Cao = trích văn bản trực tiếp; Trung bình = suy ra từ ít nhất hai văn bản; Thấp = giả thuyết hoặc nguồn thứ cấp).

Cột "Chủ trì, hạn, người thay": **Agent không bổ nhiệm và không đặt hạn.** Ghi "PO" là người cần quyết; "chưa có" là chưa được PO chỉ định.

---

## 2. Sổ RV01..RV12

| Mã | Kết quả xấu | Dữ liệu, tác nhân, chuỗi tái hiện | Cam kết bị phá | Bằng chứng hiện có | Khoảng trống | Phòng ngừa và khắc phục | Chủ trì, hạn, người thay | REQ/CH/F/ĐK/UI/TC | Chặn bước nào | Điều kiện đóng và bằng chứng |
|---|---|---|---|---|---|---|---|---|---|---|
| RV01 | Khách gặp chuyên gia nhưng không nhận bài; hạn phản đối đã hết; không còn đường phản ánh | P2: kết thúc 11:00 05/01, E1 đánh dấu 11:05; hạn phản đối 11:05 12/01; hạn giao 11:00 15/01; U1 không nhận; 15/01 11:01 | Bài trong hạn của gói (REQ-42, REQ-14) | REQ-13: "phản đối trong 7 ngày liên tục (REQ-14)". REQ-14: hạn giao tính riêng, "không cần chờ hết thời gian phản đối". REQ-27: quá hạn báo hai bên | Không có đường phản ánh thiếu bài sau hạn phản đối; nút duy nhất là phản đối buổi, sẽ chuyển lịch sang "Cần kiểm tra" sai bản chất | Giữ hai đồng hồ tách; thêm đường phản ánh không đổi trạng thái lịch (CH-DRAFT-A) hoặc đường thủ công có chủ | PO; chưa hạn; thay: chưa có | REQ-13, 14, 27; F-11 ĐK 5, 6; S-22; CH-DRAFT-A; TC: chưa có | Pilot có phí | Ca P2 ngày 15/01 11:01: có đường tiếp nhận, một mốc, lịch giữ "Đã diễn ra", bàn giao "Quá hạn" |
| RV02 | Khách không chứng minh được điều đã cam kết khi gói đổi/ngừng | P1 v1 → v2 (bỏ bài viết) sau khi U1 đặt | Nội dung cam kết, số câu hỏi, quyền hỏi lại, hủy, phiên bản phương pháp | REQ-50a lưu giá, thời lượng, hình thức, hạn. F-10 ĐK 6, F-11 ĐK 1 | Đầu ra, hỏi tiếp, hủy, phương pháp không lưu theo lần đặt; "lúc đặt" chưa định nghĩa; không kiểm phiên bản gói lúc xác nhận | Lưu bản điều kiện đã hiển thị; yêu cầu xem lại nếu gói đổi giữa xem và xác nhận | PO (định nghĩa "lúc đặt"); chưa hạn | REQ-42, 50a; F-10, F-11 ĐK 1; S-21, S-22; CH-DRAFT-A | Pilot có phí | U1 mở lịch đã chốt thấy cam kết v1 sau khi E1 lưu v2 |
| RV03 | Hỗ trợ đòi bằng chứng chuyển tiền; lộ dữ liệu ngân hàng/người thứ ba; hoặc CAT tự phán "đã trả" | U1 báo "đã trả"; người trực xin ảnh chuyển khoản | CAT không ghi nhận giao dịch (REQ-13); CON-11 | REQ-13: "không ghi nhận giao dịch"; REQ-14: kết thúc không suy ra giao dịch | Chưa có quyết định về phạm vi, quyền, lưu giữ chứng từ; không phân biệt lời khai/chứng cứ tự nguyện/giao dịch xác minh | Ba tầng: lời khai (ghi nhận, không xác minh), chứng từ tự nguyện (chỉ khi PO cho), giao dịch xác minh (không có). Mặc định: không yêu cầu tải lên | PO; chưa hạn | REQ-13, CON-04, CON-11; CH-DRAFT-A; DSP-21 | Pilot có phí | Trạng thái hiển thị không bao giờ có "đã thanh toán"; không có chỗ tải chứng từ cho tới khi PO quyết |
| RV04 | "Hữu ích" bị dùng như đánh giá/khiếu nại/xác nhận hoàn thành; khách chưa được phục vụ không có tiếng nói | U1 bấm "chưa hữu ích" cho buổi tư vấn, hoặc không bấm vì chưa nhận bài | REQ-46 chỉ là đo lường; REQ-15 ngoài pilot | REQ-46 P0 gồm "buổi tư vấn"; F-11 ĐK 13 "[B]" không có ĐK; F-10: REQ-15 không bật | Chưa định nghĩa điều kiện đủ để bấm; "hữu ích" không thay phản ánh | Nêu rõ trên UI "không phải phản ánh"; đường phản ánh riêng | PO | REQ-46, 15; F-11 ĐK 13; F-14 | Không | Hữu ích không đổi trạng thái lịch/bàn giao/vụ việc |
| RV05 | Chuyên gia giữ hoặc đòi lại quyền đọc sau bàn giao; hoặc khách muốn hỏi tiếp mà không có đường | Sau "Đã bàn giao" E1 xin xem lại lá số để trả lời hỏi tiếp | Quyền đóng mặc định sau bàn giao; cấp lại đúng phần và thời hạn | REQ-26: "chỉ mở lại khi người dùng cho phép theo mục đích và thời hạn mới"; REQ-14: người dùng "hỏi tiếp" (AI) | Hỏi tiếp **chuyên gia** không có trong REQ-42/14 | Nếu thêm, yêu cầu cấp lại quyền theo yêu cầu mới; không tự khôi phục | PO | REQ-14, 26, 45; F-11 | Gói có hỏi tiếp | Hỏi tiếp tạo yêu cầu mới, E1 chỉ thấy phần được chọn lần này |
| RV06 | Ngưng chuyên gia đóng nghĩa vụ trên CAT nhưng khiếu nại tiền hoặc quyền dữ liệu bị bỏ rơi | E1 bị ngưng, bàn giao "Kết thúc không bàn giao"; U1 đã trả ngoài | Hỗ trợ khách (chưa có); quyền dữ liệu REQ-18 | REQ-50d: 48 giờ, "Kết thúc không bàn giao"; "không tự kết luận có giao dịch hay hoàn tiền" | Không có chủ cho yêu cầu hỗ trợ/hoàn; "Cần xử lý" 48 giờ chỉ là điều phối lịch | Vụ việc độc lập với trạng thái lịch/bàn giao; thông báo trung tính nêu rõ CAT không xử lý tiền | PO; thay: chưa có | REQ-14, 18, 50d; F-11 ĐK 8; T-08b | Pilot có phí | Sau "Kết thúc không bàn giao" vụ việc vẫn mở/đóng riêng |
| RV07 | Admin xem nội dung riêng để giải quyết tranh chấp, vượt CON-11 | A1 yêu cầu U1 gửi nội dung bài để xét | Quản trị viên không mở được tổng kết riêng | CON-11; REQ-50e | Chưa xác định phần hai bên chủ động cung cấp, ai nhận, xóa | Không mở toàn hồ sơ; hai bên chủ động đưa phần cần; xóa sau đóng | PO | CON-11, CON-04; F-12 ĐK 2 | Giải quyết tranh chấp có nội dung | A1 chỉ thấy phần U1 đã chủ động chọn; xóa sau đóng |
| RV08 | Danh mục trình PO ghi "toàn bộ F-10, F-13, F-14" trong khi còn mệnh đề mở, người duyệt hiểu là đã đủ | Nhãn "trình toàn bộ" | Duyệt đúng điều kiện đánh số | F-10 ĐK 9 "[B]", F-10 mục 14, 15 "[Đ]"; F-12 ĐK 12(d), 13 "[B]"; F-13 ĐK 9 "[B]"; F-02 #35 mở; manifest: chưa xác minh | Phạm vi trình chưa theo ĐK đánh số | Đổi thành "phạm vi có điều kiện đánh số", liệt kê ĐK [B] và [Đ] còn mở | PO; Agent lập danh mục | F-10, F-12, F-13, F-14, F-02 #35, F-07 | Việc trình PO | Danh mục có cột ĐK đủ trình / ĐK chờ |
| RV09 | Có quyền đọc bài chưa chắc có quyền cho AI; bài vẫn đi vào AI qua kênh khác hoặc bản tóm tắt cũ | Nguồn rút quyền AI giữa lúc sinh câu trả lời | Quyền theo mục đích (REQ-45) | F-07 ĐK 27, 29, 34, 35 (tách kênh, hiệu lực tại mọi yêu cầu mới); F-06 ĐK 12 "[B]" chờ CH-03 | Câu trả lời đang chạy, tóm tắt cũ: chưa xác minh toàn văn | Kiểm theo kênh, phiên bản, thời điểm dùng | PO (CH-03) | REQ-45, 51; F-06, F-07; CH-03 | Không (độc lập G3) | Ca: v1 đọc+AI, v2 chỉ đọc; AI không dùng v1 làm căn cứ mới |
| RV10 | Tuyên bố "đã xác minh toàn nhóm" từ mẫu 32/112 | 58/112 nhãn cũ; 6 nghi ngờ | Tính trung thực của báo cáo phủ | Review 10 phần II mục 4: 26 khớp, 6 nghi, 26 chưa lấy mẫu; B2-06-04/05, B2-11-06, B2-08-04, B2-09-06, B2-14-03 | Chưa giải từng nghi vấn; 26 ca chưa kiểm | Không suy ra tỷ lệ lỗi; tái phân loại từng ca | Chủ track dữ liệu (chưa chỉ định) | `test-data/bang-112-ca-chi-tiet.csv` | Tuyên bố độ phủ | Bảng trước/sau theo ĐK và trạng thái |
| RV11 | Oracle A2-001 sai kéo theo ca phụ thuộc đều hỏng | Sao Hỏa 267,583333°; Sao Thổ 10,400000° vs nguồn thứ cấp 327,58°/40,40° | Chuẩn số liệu lá số | `bang-192-ma-con-lai.csv`: A2-001 "1 nguồn, chưa chốt dung sai"; B2-08-03, B2-08-07, A2-030 phụ thuộc; Review 10 phần II mục 5 | Chưa đối chiếu đủ 10 thiên thể và nguồn độc lập; PDF/JPL **chưa đọc được** | Cách ly QUARANTINED; errata có raw nguồn | Người giữ pack/chuyên môn (chưa chỉ định) | F-08; B2-08-03; A2-001, A2-030 | Nghiệm thu số F-08 | 10/10 thiên thể kiểm hai nguồn độc lập, dung sai ghi trước |
| RV12 | Quay lại sau 7 ngày: đứt hành trình, dùng nhầm bản lá số/phiên cũ | Ghi chú, nguồn đổi quyền, phiên AI cũ, hai lá số | Hỏi tiếp có ngữ cảnh đúng, không trộn phiên | F-05 ĐK 6, 22 (quay lại 7 ngày); CH-03 chờ PO; F-06 ĐK 12 "[B]"; F-02 ĐK 14 (hết phiên) | Chưa chạy xuyên F-05→F-06→F-09; phiên AI đã xóa: chưa xác minh | Hỏi lại khi mơ hồ; chỉ dùng phần còn quyền | PO (CH-03) | F-05, F-06, F-09; CH-03 | Không | U1 quay lại 8/12 thấy đúng trạng thái và còn làm được gì |

---

## 3. Sổ DSP-01..DSP-24

(Dữ liệu chung: U1 Minh, U2 Lan, E1 Hà, A1 trực, A2 thay thế **nếu có**; P1 v1/v2, P2; lịch 10–11 giờ 05/01/2027, hạn giao 07/01 11 giờ. Giờ Việt Nam. Mọi trích dẫn REQ là từ `requirements.md` hiện hành.)

| Mã | Kết quả xấu | Dữ liệu, tác nhân, chuỗi tái hiện | Cam kết bị phá | Bằng chứng hiện có | Khoảng trống | Phòng ngừa và khắc phục | Chủ trì, hạn, người thay | REQ/CH/F/ĐK/UI/TC | Chặn bước nào | Điều kiện đóng và bằng chứng |
|---|---|---|---|---|---|---|---|---|---|---|
| DSP-01 | Khách bị đòi chuyển khoản trước khi nhận lịch; CAT hiển thị "đã thanh toán" hoặc từ chối nghe | E1 yêu cầu chuyển trước; U1 báo đã trả; E1 từ chối | Không ghi nhận giao dịch; khách có thể phản ánh | REQ-13 "thanh toán ngoài nền tảng". F-12 chỉ báo cáo nội dung cộng đồng | Không có kênh báo hành vi chuyên gia; chưa quy tắc thời điểm được đề nghị trả | Cho phản ánh dù chưa xác nhận; không đánh dấu đã thu; quy định thời điểm trả (CH) | PO; thay chưa có | REQ-13; F-12; CH-DRAFT-A | Pilot có phí | U1 gửi được phản ánh; lịch giữ nguyên; không có chữ "đã thanh toán" |
| DSP-02 | E1 vắng nhưng đánh dấu Đã diễn ra; khách mất buổi | U1 vào đúng phòng; E1 đánh dấu | Buổi phải diễn ra mới tính | REQ-13: phản đối → "Cần kiểm tra", giữ lịch sử, "không được tính vào số phiên đã diễn ra"; "không tự phạt" | Bằng chứng U1 đã vào phòng: chưa có (phòng họp ngoài nền tảng); CON-11 chỉ thông tin lịch tối thiểu | Phản đối đúng hạn; A1 xử lý thủ công theo lời khai hai bên; không tự phạt | A1; thay chưa có | REQ-13, 44; F-11 ĐK 5, mục 10; S-43 | Không | U1 phản đối ngày 2: lịch "Cần kiểm tra", lịch sử gốc còn |
| DSP-03 | U1 bị coi vắng sai (nói sai giờ), mất buổi | U1 vắng; E1 báo vắng; U1 nói giờ khác | Giờ và đường dẫn đã thông báo | REQ-13: mốc 15 phút / nửa thời lượng; một bên báo chưa đủ nếu bên kia phản đối. Thư không chứa đường dẫn phòng họp (F-11 mục 14) | Không có bản ghi "giờ và đường dẫn đã thông báo" cho A1 xem; tách vắng khỏi tranh cãi tiền chưa nêu | A1 đối chiếu giờ lịch lưu; hai bên được phản hồi | A1 | REQ-13; F-11 mục 10; S-43 | Không | "Không diễn ra do vắng mặt" chỉ khi có căn cứ (REQ-13) |
| DSP-04 | Trễ một phút bị xử lý quá nghiêm hoặc bỏ qua; phản ánh thiếu bài bị đòi phủ nhận buổi | E1 tư vấn xong, nộp bài 11:01 ngày 07/01 | Hạn giao | REQ-14: "Bàn giao trễ vẫn là trễ"; F-11 ĐK 6; REQ-27 quá hạn báo hai bên | Quy tắc biên đúng giờ chưa ghi (đề xuất ở `ca-mau-chuyen-gia-p1.md`) | PO chốt quy tắc biên; giữ dấu trễ khi nộp muộn | PO | REQ-14; F-11 ĐK 6 (F11-6a..6c) | Không | 10:59 / 11:00 / 11:01 cho kết quả nhất quán |
| DSP-05 | Bài trống, hỏng, thiếu chủ đề hoặc gửi nhầm khách; "Đã bàn giao" nhưng thiệt; lộ dữ liệu | E1 nộp bản trống / tệp hỏng / thiếu chủ đề 2 / bài của U2 | Đủ cam kết; không lộ dữ liệu | REQ-26: "thiếu dữ liệu không bao giờ được ghi nhận là đã bàn giao đủ" (về căn cứ dữ liệu); F-11 ĐK 7 | F-11 chỉ "nhập và gửi tổng kết" bằng chữ, không tệp; không phân biệt gửi/đủ; sai khách chưa có đường chặn | Không thêm trạng thái; ghi "chưa đủ cam kết" ở vụ việc; sai khách: chặn ngay, xử lý riêng tư | A1 hoặc người xử lý riêng tư (chưa chỉ định) | REQ-14, 26; F-11 ĐK 7; S-23, S-32 | Pilot có phí; thử giao diện bàn giao | Sai khách: U2 không thấy gì; U1 không nhận bài sai |
| DSP-06 | Khách hỏi đúng hạn mà chuyên gia im lặng; hoặc khách đòi quyền không có trong gói | U1 hỏi trong 3 ngày; E1 im; gói khác không có hỏi tiếp | Quyền hỏi tiếp (nếu gói hứa) | **Không có trong REQ** (hỏi tiếp trong REQ-14 là hỏi AI); REQ-43 P1 ngoài pilot | Toàn bộ khái niệm | Nếu thêm: vụ việc "thiếu nghĩa vụ hỏi tiếp"; nếu không: gói không được hứa | PO | REQ-14, 42, 43; CH-DRAFT-A | Gói có hỏi tiếp | Gói không hứa → không sinh nợ; gói hứa → có đường báo |
| DSP-07 | Hai bên bất đồng hoàn tiền; CAT bị hiểu là bảo đảm | U1 đòi hoàn; E1 nói đã hoàn; không thống nhất | CAT không giao dịch | REQ-14 "không suy ra có giao dịch hay hoàn tiền"; REQ-13 | Chưa có bản ghi "bên cung cấp thông tin" và trạng thái chưa xác minh | Ghi lời khai từng bên, "chưa xác minh", nêu giới hạn xử lý của CAT | PO; A1 | REQ-13, 14; CH-DRAFT-A | Pilot có phí | Hiển thị ghi rõ nguồn thông tin, không có chữ "đã hoàn" |
| DSP-08 | Bên im lặng bị mặc định có lỗi; vụ việc không ai theo dõi | Hai bên gửi chứng cứ mâu thuẫn; một bên im | Công bằng; có người xử lý | Không có quy trình vụ việc | Toàn bộ vụ việc | Bảng V3a trong `dich-vu-chuyen-gia-va-thanh-toan.md` | PO; chưa có | CH-DRAFT-A | Pilot có phí | Vụ việc có mốc xem xét tiếp; bên im không bị kết luận lỗi |
| DSP-09 | Ngưng chuyên gia nhưng vẫn nộp từ bản ngoài; hoặc mất bản đã giao | Ngưng E1 trước buổi / sau buổi còn nợ / sau giao | Khóa quyền ngay; giữ bản hợp lệ | REQ-50d đủ ba nhánh; F-11 ĐK 8; T-08a/b | Không (đủ ở mức văn bản) | Giữ nguyên | PO | REQ-14, 26, 50d; F-11 ĐK 8; T-08a/b | Không | T-08a/b có bằng chứng chạy |
| DSP-10 | Khách rút quyền; chuyên gia gửi từ trang cũ; "Quá hạn" gán lỗi cho E1 | U1 rút quyền giữa buổi; E1 gửi bài từ trang cũ | Chỉ giao phần còn căn cứ; không gán lỗi khách | REQ-26: "Thu hồi quyền... chuyên gia ngừng truy cập ngay. Chỉ bàn giao phần còn đủ căn cứ" ; F-11 ĐK 4, 7 | Kiểm lại quyền **khi bấm gửi** từ trang cũ: chưa xác minh; "Quá hạn" do khách rút quyền hiển thị thế nào | Từ chối nộp; U1 chọn cấp lại hoặc "Kết thúc không bàn giao" lý do trung tính | PO (hạn có dừng không) | REQ-14, 26; F-11 ĐK 4, 7 | Không | E1 gửi trang cũ bị từ chối, không có chữ của dữ liệu đã rút |
| DSP-11 | Khách thấy khác hệ nhà và cho là sai cam kết | E1 dùng hệ nhà khác với hệ đã đặt | Phương pháp, phiên bản | REQ-22, 41: đổi hệ nhà tạo kết quả mới; gói chưa có trường phương pháp | Cam kết phương pháp không nằm trong gói | Hiển thị phương pháp đã cam kết; phân biệt khác phương pháp hợp lệ | PO | REQ-22, 41, 42; CH-02 | Không | Bài ghi rõ phương pháp/phiên bản; khác → báo |
| DSP-12 | Chuyên gia dọa, ép mua thêm, đòi gỡ đánh giá | E1 nhắn U1 | An toàn khách | Không có kênh | Toàn bộ | Đường báo vi phạm + hạn chế tiếp xúc, không bắt đối chất | PO; chưa có | REQ-17 (nội dung); CH-DRAFT-A | Pilot có phí | U1 báo được; không buộc đối chất |
| DSP-13 | Giữ cả hồ sơ chỉ vì có tranh chấp; hoặc xóa làm mất bằng chứng cần thiết | U1 yêu cầu xóa khi vụ việc mở | Xóa theo CON-04 | CON-04: ngừng dùng ngay; "Không giữ dữ liệu nào làm mặc định"; F-12 mục 11, F-13 mục 12: ngoại lệ chờ PO | Danh mục ngoại lệ cho vụ việc chưa có | Ngừng dùng; giữ chỉ phần có ngoại lệ duyệt | PO | CON-04; F-13; CH-DRAFT-A | Pilot có phí | Ngoại lệ ghi bằng văn bản; còn lại xóa |
| DSP-14 | Chuyên gia rời CAT bỏ lại lịch và bài nợ vô chủ | E1 rời; 3 lịch, 2 bài nợ | Nghĩa vụ có bên nhận | F-13 5b: xóa tài khoản chuyên gia → hủy lịch, "Kết thúc không bàn giao" [Đ]; "rời CAT" là trạng thái khác | "Rời" khác "xóa"/"ngưng" chưa định nghĩa; thông báo riêng từng khách | Liệt kê nghĩa vụ; không chuyển hồ sơ sang chuyên gia khác khi chưa phép (REQ-50) | PO | REQ-50d; F-10, F-13 5b | Pilot có phí | Mỗi nghĩa vụ có trạng thái và thông báo |
| DSP-15 | Gói đổi giữa chừng làm khách chịu điều kiện mới; P1 v2 bỏ bài viết nhưng buổi đã đặt v1 | E1 lưu v2 sau khi U1 đặt / khi U1 đang xác nhận | Lịch đã chốt giữ bản cũ | REQ-50a; F-10 ĐK 6; F-11 ĐK 1 | Trường cam kết ngoài 4 trường; kiểm lúc xác nhận | Xem lại khi đổi trước chốt; giữ v1 sau chốt | PO ("lúc đặt") | REQ-42, 50a; F-10 ĐK 6 | Pilot có phí | U1 thấy v1; v2 chỉ cho đặt mới |
| DSP-16 | P2: hạn phản đối hết, bài chưa giao, chỉ còn nút phản đối buổi | Ngày 10, U1 không phản đối trong 7 ngày | Hạn giao vẫn đúng | REQ-13, 14: hai đồng hồ tách | Không có đường khiếu nại ngoài phản đối buổi | Như RV01 | PO | REQ-13, 14; F-11 ĐK 5, 6 | Pilot có phí | Như RV01 |
| DSP-17 | Phòng sai; thay liên kết sát giờ; email lỗi → bị coi vắng | E1 thay link; thư lỗi; U1 không vào | Đích hợp lệ, báo lại | REQ-25; F-11 mục 14: link không trong thư; CH-04: "lỗi gửi thư không đổi trạng thái" | Quy tắc thay link sát giờ; đường hỗ trợ không phụ thuộc thư | Đích hợp lệ là link trong ứng dụng; hỗ trợ không dựa email | PO; A1 | REQ-13, 25, 27; F-11; CH-04 | Không | Không kết luận vắng khi link thay sát giờ chưa được báo trong ứng dụng |
| DSP-18 | Khách bị khóa không xem được kết quả hoặc không phản ánh được khi còn hạn | U1 bị khóa; cần xem bài/phản ánh | Quyền xem kết quả; hỗ trợ | F-12 mục 8, ĐK 12(d) "[B]"; F-13: cần mật khẩu | Đường xóa/xem cho tài khoản khóa; #35 mở | Phân biệt xem kết quả, hỗ trợ, xóa sau xác minh; không cấp lại toàn quyền | PO; Dev đề xuất cách xác minh | F-02 #35; F-12 ĐK 12, 13; F-13 | Đăng ký thật | Người khóa xem được màn kết quả tối thiểu |
| DSP-19 | Phản ánh quá hạn không ai nhận; admin xử lý việc của chính mình | A1 là bên liên quan hoặc vắng; chỉ một admin | Có người thay | Một admin (chủ dự án); Nhóm 5 chưa có người chính/thay | Toàn bộ | Ghi "chưa thể vận hành"; không cho người liên quan tự kết luận | PO | CH-DRAFT-A; Nhóm 5 | Pilot có phí | Có tên người thay trước pilot |
| DSP-20 | Gửi hai lần tạo hai nghĩa vụ; hai admin kết luận ngược | U1 gửi lặp; A1 và A2 kết luận | Một mốc đầu; xem lại khi đồng thời | F-12 ĐK 1 chặn báo cáo trùng (nội dung); chưa cho vụ việc dịch vụ | Cho vụ việc; xung đột kết luận | Gộp theo mã lịch + loại + người gửi; xem lại khi thay đổi đồng thời | PO | F-12 ĐK 1; CH-DRAFT-A | Không | Hai lần gửi → một vụ việc, một mốc, một thư |
| DSP-21 | Chứng từ chứa dữ liệu người thứ ba lộ qua link cũ | U1 tải chứng từ; U2 mở link cũ | Không lộ | Không có cơ chế tải chứng từ | Quyết định RV03 | Không yêu cầu tải lên nếu chưa duyệt | PO | RV03 | Đóng bằng "không có tính năng" | Không có chỗ tải lên trong pilot |
| DSP-22 | Đóng vụ việc nhưng chuyên gia không khắc phục | Cam kết bổ sung bài, E1 bỏ qua | Khắc phục | Không | "Đã kết luận" ≠ "đã khắc phục" | Bước V6 và V8 phân biệt | PO | CH-DRAFT-A | Không | Có mốc theo dõi và thông báo; mở lại được |
| DSP-23 | Hủy sát nhau tạo hai kết quả; tự hoàn; nợ bàn giao sai | Khách và chuyên gia cùng hủy sau thanh toán ngoài | Một kết quả lịch | REQ-13 hủy; REQ-50c; F-11 mục 10; hạn hủy chưa định nghĩa | Thứ tự hai yêu cầu và hạn hủy | Lưu hai yêu cầu theo thứ tự, một kết quả; không tự hoàn | PO | REQ-13, 50c; F-11 mục 17 | Pilot có phí | Một trạng thái cuối; bàn giao "Không áp dụng" |
| DSP-24 | Bị yêu cầu cung cấp ngày sinh người khác hoặc nội dung Tâm sự để giải quyết | Chuyên gia/người trực xin dữ liệu ngoài mục đích | Quyền theo mục đích; Tâm sự | CON-11; REQ-16 "Không đưa nội dung hội thoại riêng tư, Tâm sự... vào kho chung"; REQ-45 | Quy tắc dữ liệu tối thiểu cho vụ việc | Chỉ phần tối thiểu; chặn dùng lại cho AI/kho | PO | CON-11, REQ-16, 45 | Không | Không có luồng nhận Tâm sự trong vụ việc |

---

## 4. Bảng lỗ hổng xuyên tính năng (Review 10 mục 6; XF-01..XF-24)

Mỗi dòng ghi **trích đúng ĐK + tệp + bản hiện hành** trong cột "Bằng chứng"; chỗ chưa tiếp cận được ghi "chưa xác minh". F-xx không phải F-10..14 chỉ đọc theo từ khóa.

| Mã | Phạm vi và điều thử | Bằng chứng hiện có (tệp, bản, ĐK) | Khoảng trống | Chặn bước nào |
|---|---|---|---|---|
| XF-01 | F-01/07/14: hữu ích khi trang cũ mở nhưng bài đã thay hoặc thu hồi | `changes/CH-06` (MD5 `391349ed…`): đo theo bài + phiên bản; F-01 bản 3 chưa có hành vi này (đã duyệt, không sửa). F-14 mục 16: North Star dùng "hữu ích" | CH-06 chưa duyệt; F-14 chưa xử lý bản thay | CH-06 duyệt |
| XF-02 | F-02/12/13: phiên hết khi soạn; đăng nhập tài khoản khác | F-02 bản 5 ĐK 14: hết lúc soạn "không lưu, không gửi"; "tài khoản khác thì xóa chữ" | F-12/F-13 chưa xác minh toàn văn | Không |
| XF-03 | F-02/12/13: chủ tài khoản bị khóa, hết thư, mất liên kết; yêu cầu xóa | F-12 bản 3 ĐK 13: "F-13 hiện yêu cầu mật khẩu và đăng nhập, nên chưa có đường xóa cho tài khoản đang bị khóa truy cập"; F-02 ĐK 40 ca 3: "chưa có phương án được chấp thuận" | F-12 và F-13 mâu thuẫn với REQ-18/CON-04 về quyền xóa | Đăng ký thật |
| XF-04 | F-03/04: bài Internet có 21 phản hồi gồm một phản hồi chỉ thành viên; hạ phạm vi sau khi khách tải trang | F-03 bản 3 ĐK 8: "thu hẹp, ẩn, xóa giữa chừng thì lần tải... trả S-28"; ĐK 9 | Số đếm, tải thêm, xem trước, liên kết cũ: **chưa xác minh toàn văn** | G1 |
| XF-05 | F-04/05/13: tác giả xóa bài; người khác đã lưu trích | REQ-18 (T-09); REQ-23; F-13 bản 3 ĐK 2, 3 | Mức văn bản; ca đầu cuối [B] NOT RUN | Không |
| XF-06 | F-05/06/09: sau 7 ngày hỏi "thế còn chuyện lần trước?" | F-05 ĐK 6, 22 (quay lại sau 7 ngày); F-06 ĐK 12 "[B]" chờ CH-03 | Hỏi tiếp trong phiên cũ chưa chọn A/B/C (CH-03) | CH-03 |
| XF-07 | F-06/07: quyền AI hết trong khi sinh câu trả lời | F-07 bản 6 ĐK 35: "quyền bị thu hồi/hết hạn có hiệu lực tại mọi yêu cầu mới"; F-07 ĐK 24 | Phần câu trả lời đang chạy: chưa xác minh toàn văn | G3 |
| XF-08 | F-06/14: hai yêu cầu khi còn một lượt | F-06 ĐK 20: "hai tab gửi đồng thời: hạn mức vẫn đúng"; F-14 ĐK 8 (giờ VN cho ngày và tháng) | Mức văn bản | Không |
| XF-09 | F-06/14: qua giao tháng; mô hình lỗi sau khi có phí | F-14 ĐK 8; Review 10 phần II mục 4 "Đề xuất riêng B2-14-04": giữ chỗ qua 0 giờ | B2-14-04 là **đề xuất chưa duyệt**; chưa thấy ĐK tương ứng trong F-14 bản 3 | Duyệt B2-14-04 |
| XF-10 | F-07: một nguồn phục vụ nhiều bài; luận điểm hai nguồn; một nguồn mất quyền AI | F-07 bản 6 ĐK 24, 29: liệt kê bài phụ thuộc; xem trước tác động theo luận điểm | Mức văn bản; fixture delta chưa có (Review 10 CAT-R10-03) | Không |
| XF-11 | F-08/09: không nhớ giờ, nửa đêm, giờ lặp, địa danh trùng, Y/Đ | `requirements.md` bản 3.3 "Quy tắc mới của CH-02 chờ PO duyệt" mục 1: quy tắc chữ Y chờ xác nhận | Chuyên môn chưa xác nhận; chưa xác minh F-08 toàn văn | G4 |
| XF-12 | F-08/04/06/11: nhập thông tin người yêu; ảnh chứa thông tin người khác | REQ-45, REQ-20, CON-12 (tối thiểu hóa); gói quan hệ nhiều người hoãn (REQ-42) | Quy tắc tối thiểu dữ liệu người khác trong văn bản tự do: chưa có | Dữ liệu thật |
| XF-13 | Gói quan hệ nhiều người | REQ-42: "Gói quan hệ nhiều người để giai đoạn sau" | Ngoài pilot | Không |
| XF-14 | F-09: một buổi thuộc hai lĩnh vực, U1 rút quyền tổng hợp một nguồn | F-09 ĐK 7: "một bản ghi, hai nhãn (F09-7a)" | Rút quyền rồi không lộ tiêu đề: chưa xác minh toàn văn | G1 |
| XF-15 | F-10/12: tên "Chuyên gia", chuyên gia ngưng còn bài cũ | F-10 bản 3 mục 10 "Chuyên gia tại thời điểm trả lời"; F-12 ĐK 6 (tên giả mạo, "nhãn vai trò không do tên") | Nhãn đề xuất [Đ], chờ PO; nhãn "Ý kiến cộng đồng": chưa xác minh | PO xác nhận nhãn |
| XF-16 | F-11: hai lịch liền kề/giao nhau cùng chuyên gia hoặc cùng khách | F-11 bản 3 ĐK 2; REQ-50b; T-01..T-03 | Mức văn bản | Không |
| XF-17 | F-11: hai xác nhận đồng thời; quyền xem của lịch thất bại | F-11 ĐK 2, 9: "lịch bị từ chối, hủy, không diễn ra: bàn giao Không áp dụng" | Không nói quyền chia sẻ cho buổi của lịch thất bại bị đóng | G2 |
| XF-18 | F-12/13: hết hạn khóa; khôi phục từ bản sao cũ; xử lý nhầm | F-12 ĐK 13 (hết khóa không khôi phục nội dung); F-13 mục 11 (F13-R1) | Sửa quyết định xử lý nhầm: chưa có | G2 |
| XF-19 | F-14: người mới chưa đủ 7 ngày; tài khoản nội bộ; mẫu số | F-14 ĐK 5; cách hoạt động mục 3; mục 16 bảng 14 chỉ số | Mức văn bản | Không |
| XF-20 | Vận hành: admin nghỉ, thư chậm, không có người rà B/C | Review 10 phần II Nhóm 3, 5; F-07 ĐK 0 và ĐK 3 mâu thuẫn (CAT-R10-01) | Chưa nêu "chức năng nào tiếp tục, việc nào dừng" | Pilot thật |
| XF-21 | F-10 và pilot miễn phí: gói giá 0 | F-10 bản 3 ĐK 7: "Giá âm, 0... bị chặn"; mục 14: "giá > 0 [Đ]" | **Mâu thuẫn có điều kiện** nếu PO chọn pilot miễn phí | Chọn M1 |
| XF-22 | F-11 và hạn hủy | F-11 bản 3 mục 17: "hạn hủy: chưa định nghĩa, chờ PO (không tự đặt)" | Hủy/đặt lại thiếu điều kiện | Pilot có phí |
| XF-23 | REQ-14 và gói không có đầu ra (P1 v2 bỏ bài viết) | REQ-14: "Không áp dụng (dành cho buổi không diễn ra, REQ-50c)"; REQ-42: "kết quả bàn giao" là trường gói | Buổi đã diễn ra mà gói không có đầu ra: không trạng thái đúng | Gói không đầu ra |
| XF-24 | F-11/F-10 và đánh giá sau dịch vụ | REQ-46 gồm "buổi tư vấn"; F-11 ĐK 13 "[B]"; F-10 mục 3: REQ-15 không bật | Điều kiện đủ để đánh dấu hữu ích buổi tư vấn chưa định nghĩa | Không |

---

## 5. Phân loại bằng chứng, mức ảnh hưởng, độ chắc chắn và ca đối chứng tích cực

**Ca đối chứng tích cực** cho mỗi hạn chế: nêu trường hợp **hợp lệ phải vẫn chạy được**. Một hệ thống chặn tất cả phải bị phát hiện là sai.

### 5.1 RV

| Mã | Phân loại | Mức ảnh hưởng | Độ chắc chắn | Ca đối chứng tích cực |
|---|---|---|---|---|
| RV01 | Thiếu hẳn | Cao (mất tiền ngoài + vô chủ) | Cao | U1 phản đối buổi **đúng hạn 7 ngày** vẫn đưa lịch sang "Cần kiểm tra" |
| RV02 | Thiếu một phần | Cao | Cao | Lịch chốt v1 vẫn giữ giá, thời lượng, hình thức, hạn khi E1 đổi gói |
| RV03 | Chờ xác nhận | Cao (dữ liệu) | Trung bình | U1 tự nguyện nêu "đã trả" bằng lời; CAT ghi là lời khai và vẫn xử lý phản ánh |
| RV04 | Thiếu một phần | Trung bình | Cao | U1 bấm "hữu ích" cho buổi đã nhận bài; số liệu ghi nhận, không đổi trạng thái |
| RV05 | Thiếu một phần | Trung bình | Cao | U1 cấp lại **đúng phần** trong thời hạn mới; E1 chỉ thấy phần đó |
| RV06 | Thiếu một phần | Cao (vô chủ) | Cao | E1 ngưng: bản đã giao trước vẫn ở hồ sơ U1 |
| RV07 | Chờ xác nhận | Cao (lộ dữ liệu) | Trung bình | A1 xử lý lịch "Cần kiểm tra" chỉ bằng thông tin lịch tối thiểu (REQ-50e) vẫn đủ làm việc |
| RV08 | Chờ xác nhận | Trung bình | Thấp (manifest chưa xác minh) | Phần đủ điều kiện (ví dụ F-10 ĐK 1..8) vẫn được trình riêng |
| RV09 | Thiếu một phần | Cao (lộ dữ liệu/quyền) | Trung bình | Người đủ quyền vẫn đọc được đúng bản v2 ở Khám phá |
| RV10 | Chờ xác nhận | Trung bình (sai số liệu) | Cao | 26 ca đã khớp mẫu vẫn giữ nhãn "khớp mẫu", không nâng thành "đã xác minh" |
| RV11 | Mâu thuẫn | Trung bình (sai số liệu) | Thấp (nguồn thứ cấp) | 8 ca Mặt Trời quanh phân/chí vẫn dùng làm ứng viên có nhãn |
| RV12 | Thiếu một phần | Trung bình (mất hành trình) | Trung bình | Quay lại 8/12 thấy ghi chú đúng trạng thái nguồn |

### 5.2 DSP

| Mã | Phân loại | Mức ảnh hưởng | Độ chắc chắn | Ca đối chứng tích cực |
|---|---|---|---|---|
| DSP-01 | Thiếu hẳn | Cao | Cao | E1 xác nhận lịch rồi mới thỏa thuận thanh toán ngoài: không bị cản |
| DSP-02 | Thiếu một phần | Cao | Cao | E1 có mặt đúng giờ, đánh dấu đúng: U1 không phản đối, lịch giữ "Đã diễn ra" |
| DSP-03 | Thiếu một phần | Trung bình | Cao | U1 vào phòng sau 10 phút (trước mốc 15): không bị tính vắng |
| DSP-04 | Thiếu một phần | Trung bình | Cao | Nộp lúc 10:59: đúng hạn, không dấu trễ |
| DSP-05 | Thiếu một phần | Cao (lộ dữ liệu) | Cao | Bài đủ hai chủ đề, đúng khách: "Đã bàn giao" và U1 mở được |
| DSP-06 | Thiếu hẳn | Trung bình | Cao | Gói không hứa hỏi tiếp: U1 hiểu giới hạn, không có nút hỏi tiếp trống |
| DSP-07 | Thiếu một phần | Cao (mất tiền) | Trung bình | Hai bên thống nhất đã hoàn: CAT chỉ ghi nhận, không phản đối |
| DSP-08 | Thiếu hẳn | Cao | Cao | Hai bên cùng trả lời đúng hạn: vụ việc kết luận bình thường |
| DSP-09 | Đã đủ | Cao | Cao | E1 ngưng, phiên đã giao đủ trước đó không báo nợ |
| DSP-10 | Thiếu một phần | Cao | Trung bình | U1 không rút: E1 gửi bình thường |
| DSP-11 | Thiếu một phần | Trung bình | Trung bình | E1 dùng đúng hệ đã đặt: không cảnh báo |
| DSP-12 | Thiếu hẳn | Cao (an toàn) | Cao | Chuyên gia nhắn tin bình thường về lịch: không bị coi vi phạm |
| DSP-13 | Thiếu một phần | Cao | Cao | U1 xóa khi không có vụ việc: xóa ngay như bình thường |
| DSP-14 | Thiếu một phần | Cao (vô chủ) | Trung bình | Khách có lịch đã giao: giữ bản đã nhận |
| DSP-15 | Thiếu một phần | Cao | Cao | E1 đổi gói trước khi U1 đặt: U1 thấy v2 |
| DSP-16 | Thiếu hẳn | Cao | Cao | Gói 24 giờ: hạn phản đối còn sau hạn giao, đường quen thuộc đủ |
| DSP-17 | Thiếu một phần | Trung bình | Trung bình | Link cũ ngày hôm trước vẫn mở được đúng buổi sau khi đăng nhập |
| DSP-18 | Chờ xác nhận | Cao (mất truy cập) | Cao | Người dùng thường vào xem kết quả bình thường |
| DSP-19 | Thiếu hẳn | Cao (vô chủ) | Cao | Có A2 và A1 không liên quan: A2 xử lý |
| DSP-20 | Thiếu một phần | Trung bình | Trung bình | Hai vụ việc khác loại cùng một lịch: hai vụ riêng, không gộp |
| DSP-21 | Ngoài pilot | Cao (lộ dữ liệu) | Trung bình | Không có chức năng tải chứng từ; mô tả bằng chữ vẫn gửi được |
| DSP-22 | Thiếu hẳn | Trung bình | Cao | E1 bổ sung đúng hạn: vụ việc đóng "đã khắc phục" |
| DSP-23 | Thiếu một phần | Trung bình | Cao | Một bên hủy: bàn giao "Không áp dụng", một thư |
| DSP-24 | Đề xuất mới | Cao (dữ liệu) | Trung bình | A1 xin thông tin lịch tối thiểu: đủ và được cấp |

### 5.3 XF

| Mã | Phân loại | Mức ảnh hưởng | Độ chắc chắn | Ca đối chứng tích cực |
|---|---|---|---|---|
| XF-01 | Đề xuất mới | Thấp (sai số liệu) | Cao | Một bài, một phiên bản, bấm một lần: ghi nhận một lượt |
| XF-02 | Đã đủ | Trung bình | Trung bình (chưa xác minh F-12/13) | Đăng nhập lại cùng tài khoản: chữ còn nguyên, chưa lưu |
| XF-03 | Mâu thuẫn | Cao (mất quyền) | Cao | Người không bị khóa xóa tài khoản bình thường bằng mật khẩu và "XÓA" |
| XF-04 | Thiếu một phần | Cao (lộ dữ liệu) | Thấp (chưa xác minh toàn văn) | Khách vẫn đọc được 20 phản hồi Internet |
| XF-05 | Đã đủ | Cao | Trung bình | Tác giả B vẫn thấy phần tự viết |
| XF-06 | Thiếu một phần | Trung bình | Trung bình | Hỏi rõ đích: AI dùng đúng phiên/ghi chú đã chọn |
| XF-07 | Thiếu một phần | Cao (lộ nguồn) | Trung bình | Nguồn còn quyền vẫn dùng được cho câu trả lời mới |
| XF-08 | Đã đủ | Trung bình | Trung bình | Hai yêu cầu khi còn hai lượt: cả hai thành công |
| XF-09 | Đề xuất mới | Trung bình | Trung bình | Yêu cầu bắt đầu trước 0 giờ ghi đúng tháng cũ |
| XF-10 | Đã đủ | Trung bình | Trung bình | Bài khác dùng nguồn còn quyền không bị ảnh hưởng |
| XF-11 | Chờ xác nhận | Trung bình | Cao | Giờ đầy đủ: lá số đầy đủ, không cảnh báo thừa |
| XF-12 | Đề xuất mới | Cao (dữ liệu người khác) | Trung bình | Người dùng nhập dữ liệu của chính mình: không chặn |
| XF-13 | Ngoài pilot | Thấp | Cao | Gói hai người của cùng khách (REQ-42 nhóm tham khảo) không bị chặn nhầm |
| XF-14 | Thiếu một phần | Trung bình | Thấp | Rút nguồn khác không ảnh hưởng tổng quan |
| XF-15 | Đã đủ | Trung bình | Trung bình | Chuyên gia hoạt động thấy nhãn đúng |
| XF-16 | Đã đủ | Trung bình | Cao | Liền kề 9–10 và 10–11: cả hai xác nhận được |
| XF-17 | Thiếu một phần | Cao (lộ dữ liệu) | Trung bình | Lịch thành công: E1 thấy đúng phần chia sẻ |
| XF-18 | Thiếu một phần | Cao | Trung bình | Hết hạn khóa: quyền được phép trở lại |
| XF-19 | Đã đủ | Thấp | Trung bình | Người đủ 7 ngày vào mẫu số |
| XF-20 | Thiếu hẳn | Cao (vô chủ) | Trung bình | Có người thay: chức năng tiếp tục |
| XF-21 | Mâu thuẫn | Trung bình | Trung bình (phụ thuộc PO chọn M1) | Gói giá dương vẫn tạo được |
| XF-22 | Thiếu một phần | Trung bình | Cao | Hủy trước hạn (nếu PO định): không phạt |
| XF-23 | Mâu thuẫn | Cao | Trung bình | Gói có đầu ra vẫn theo sáu trạng thái bình thường |
| XF-24 | Thiếu một phần | Thấp | Cao | Buổi "Đã diễn ra" đã nhận bài: bấm hữu ích được |

---

## 6. Số dòng theo phân loại

Đếm từ các bảng 5.1, 5.2, 5.3 (tổng 60 dòng: 12 RV, 24 DSP, 24 XF).

| Phân loại | RV | DSP | XF | Tổng |
|---|---:|---:|---:|---:|
| Đã đủ | 0 | 1 | 7 | 8 |
| Thiếu một phần | 6 | 13 | 8 | 27 |
| Mâu thuẫn | 1 | 0 | 3 | 4 |
| Thiếu hẳn | 1 | 7 | 1 | 9 |
| Đề xuất mới | 0 | 1 | 3 | 4 |
| Ngoài pilot | 0 | 1 | 1 | 2 |
| Chờ xác nhận | 4 | 1 | 1 | 6 |
| **Tổng** | **12** | **24** | **24** | **60** |

(Đã đếm lại bằng chương trình trên bảng 5.1..5.3 của chính tệp này.)

**Điều chỉnh Review 11 (mục A):** DSP-04 đổi "Đã đủ" thành "Thiếu một phần" vì cùng dòng sổ ghi khoảng trống "quy tắc biên đúng giờ chưa ghi" và `test-data/dsp-ca-kiem.md` xếp [B]. Số mới sau đếm lại bằng script: Đã đủ 8 (DSP 1, XF 7), Thiếu một phần 27 (RV 6, DSP 13, XF 8); các hàng khác không đổi; tổng vẫn 60. Dãy cũ 9/26/4/9/4/2/6 thành 8/27/4/9/4/2/6.

## 7. Điều kiện đóng chung của sổ

- Mỗi dòng đóng khi (a) PO quyết hướng, (b) tài liệu liên quan được sửa **qua CH** (không sửa tay), (c) ca đối chứng tích cực và ca tiêu cực cùng chạy (dữ liệu giả) có bằng chứng, hoặc (d) PO ghi rõ chấp nhận rủi ro còn lại.
- Dòng "Chờ xác nhận" không được đóng bằng suy diễn.
- Dòng ghi "chưa xác minh toàn văn" phải được rà lại trên đúng phiên bản khi có.

---

## Review 11: rà ngược từ hậu quả

**Trạng thái: DỰ THẢO của Agent (không phải chuyên gia), chờ PO.** Các dòng RR11 là **giả thuyết kiểm thử**, chưa phải chính sách, chưa phải lỗi đã xác nhận, chưa chạy phần mềm. Không dòng nào ghi PO đã duyệt, không bổ nhiệm người, không đưa giải pháp kỹ thuật, không tạo SLA hay module. "Hướng xử lý" là hướng **nghiệp vụ** để PO chọn. Không sửa dòng RV, DSP, XF ở trên; mọi dòng dưới đây là **mới**. Dữ liệu giả; ca kiểm ở `test-data/rr11-ca-kiem.md` (NOT RUN).

**Cách rà:** đi ngược từ 12 hậu quả do PO nêu ở Review 11 mục B (đánh số 1..12 ở cột "HQ"). Trước khi thêm dòng, đối chiếu RV01..12, DSP-01..24, XF-01..24, `dich-vu-chuyen-gia-va-thanh-toan.md`, `ca-mau-chuyen-gia-p1.md`, `test-data/dsp-ca-kiem.md`, `test-data/errata/*` và các mục "Bổ sung Review 10" của F-02..F-14. Dòng nào chỉ lặp lại ý cũ thì **bỏ** (liệt kê ở "Trùng đã loại" bên dưới); dòng nào chỉ phủ một phần thì ghi "đã phủ bởi <mã>" và chỉ nêu **phần còn thiếu**. Phân loại bằng chứng dùng đúng bảy nhãn: Đã đủ / Thiếu một phần / Mâu thuẫn / Thiếu hẳn / Đề xuất mới / Ngoài pilot / Chờ xác nhận. Chủ thể chịu trách nhiệm ghi theo **vai**; "chưa chỉ định" nghĩa là PO chưa chỉ định ai. Giới hạn đọc: F-01..F-09 chỉ đọc bằng từ khóa ở các điều đã trích; dòng nào dựa vào đó ghi rõ "chưa xác minh toàn văn".

### R11.1 Sổ RR11-01..RR11-24

| Mã | HQ | Phát hiện (phần còn thiếu) | Nguồn đối chiếu (tệp, ĐK/mục) | Hậu quả | REQ/CON/Feature | Điều kiện tái hiện (dữ liệu giả) | Hướng xử lý (nghiệp vụ, chờ PO) | Ca kiểm | Chủ thể (vai) | Phân loại | Đã phủ bởi / ghi chú trùng |
|---|---|---|---|---|---|---|---|---|---|---|---|
| RR11-01 | 1 | Kết quả đã phát hành sau đó bị phát hiện sai nhưng quy tắc hiện hành là "không tính lại âm thầm, giữ bản cũ" và không sự kiện thư nào cho "đính chính": người đã nhận lá số sai **không được báo** và không có đường sang bản đúng | `features/F-08-lap-la-so-theo-phuong-phap.md` ĐK 17 (LS-12) và mục "Trường hợp đặc biệt" ("lỗi tính toán: báo, không hiển thị kết quả sai một phần": chỉ nói lúc tính, không nói kết quả đã phát hành); `requirements.md` REQ-41 (mỗi kết quả có mã, giữ phiên bản), REQ-27 (danh sách sự kiện thư, không có đính chính) | Người dùng tiếp tục dùng, lưu, đăng hoặc hỏi AI trên lá số sai mà không biết | REQ-22, 27, 41; F-08 ĐK 17; F-09 ĐK 18, 23 | U1 lưu C1; C1 bị gắn cờ "nghi sai" sau khi U1 đã dùng ở T1, N1, J1; U1 không đăng nhập thêm | Quy tắc đính chính: trạng thái "đang xác minh / đã đính chính" gắn vào **mã kết quả**; báo trong ứng dụng (và thư nếu PO thêm sự kiện); bản sửa là kết quả mới do người dùng chọn dùng; bản cũ giữ để truy vết, có nhãn | RR11-01 | PO (có đính chính hay không, kênh báo); người giữ pack/chuyên môn (chưa chỉ định) xác nhận bản đúng | Mâu thuẫn | RV11 chỉ phủ **oracle kiểm thử** A2-001, không phủ kết quả đã phát hành cho người dùng |
| RR11-02 | 1 | Chưa xác định **phạm vi lan** của một kết quả sai ra khỏi tài khoản chủ: bài cộng đồng kèm lá số, tổng kết chuyên gia đã giao, ghi chú trích, tổng quan hai kết quả | F-04 (đăng lá số kèm câu hỏi, REQ-04); F-11 ĐK 7 (nhập và gửi tổng kết); F-09 ĐK 23; REQ-14, 31 | Người đọc khác và chuyên gia giữ nội dung dựa trên số sai; chủ không biết ai đã nhận | REQ-04, 14, 31, 41; F-04, F-09, F-11 | C1 đã đăng ở T1 (Thành viên CAT), chia sẻ E1 qua B1, đưa vào Tổng quan; sau đó C1 bị gắn cờ | Danh mục "nơi đã dùng kết quả" theo mã kết quả, chỉ đếm và loại nơi dùng, không đọc nội dung riêng (CON-11); phạm vi thông báo theo quyền từng nơi | RR11-02 | Admin trực (chủ vụ việc, chưa chỉ định người thay); PO (phạm vi thông báo) | Thiếu hẳn | XF-10 chỉ phủ **nguồn tri thức** phục vụ nhiều bài, không phủ kết quả tính |
| RR11-03 | 1 | Người dùng không có đường **báo "số liệu lá số này lệch"**: nút "chưa hữu ích" (REQ-46) và báo cáo nội dung (REQ-17) không đúng loại; báo sai số liệu bị lẫn với ý kiến | `requirements.md` REQ-17, REQ-46; F-12 mục "Cách hoạt động" bước 1 (báo cáo theo nội dung); F-08 ĐK 28 (chưa có số thật để đối chiếu) | Lỗi tính toán chỉ lộ khi người dùng tự đối chiếu và không có chỗ báo; không có đầu vào cho quy trình đính chính | REQ-17, 46, 47; F-08, F-12 | U1 đối chiếu C1 với công cụ khác thấy lệch; mở màn kết quả tìm chỗ báo | Loại phản ánh riêng "nghi sai số liệu" gắn mã kết quả, không hiển thị công khai, đưa vào hàng đợi người giữ chuyên môn | RR11-03 | PO (có loại phản ánh này không); người giữ pack/chuyên môn (chưa chỉ định) | Thiếu hẳn | RV10, RV11 chỉ phủ độ tin cậy bộ **ca kiểm**, không phủ báo cáo từ người dùng |
| RR11-04 | 2 | Câu trả lời AI **đã lưu** (lịch sử, ghi chú trích từ AI) dựa trên kết quả hoặc tri thức sau này bị đính chính vì **sai**, không phải vì mất quyền: chưa nói người dùng thấy gì và lý do được ghi thế nào | F-07 ĐK 9 [B] (lịch sử AI nêu bài thu hồi hiện "nguồn không còn"), F-07 ĐK 17 (B2-07-03); F-05 ĐK 4; REQ-23, 41 | Người dùng quay lại thấy câu trả lời cũ như còn đúng, hoặc thấy "nguồn không còn" mà không biết là do **sai** | REQ-23, 39, 41; F-05, F-06, F-07 | P1 trả lời dựa C1 và KB1; sau đó KB1 bị thu hồi vì sai nội dung và C1 gắn cờ; U1 mở lại P1 và ghi chú N1 trích từ P1 | Lý do thu hồi phân loại ít nhất hai loại (mất quyền / sai nội dung hoặc sai số liệu); với loại sai: nhãn trên câu trả lời cũ, không xóa lịch sử | RR11-04 | PO; người rà chuyên môn (vai trong F-07, chưa chỉ định) | Thiếu một phần | RV09, XF-07 phủ **mất quyền AI**; B2-07-03 phủ không dùng làm căn cứ mới; chưa phủ lý do "sai" và câu trả lời đã lưu |
| RR11-05 | 2 | Số "hữu ích" và độ phủ AI Quality (Phụ lục A, ≥ 70%) vẫn tính trên câu trả lời có căn cứ sau này bị đính chính; danh sách khoảng trống tri thức (REQ-47) cũng nhận lượt "chưa hữu ích" vì lý do này | `requirements.md` Phụ lục A (AI Quality), REQ-46, REQ-47; F-14 mục 16 (North Star dùng "hữu ích") | Số liệu thành công và danh sách ưu tiên tri thức bị bóp méo bởi lỗi dữ liệu, dẫn tới quyết định sai | REQ-30, 46, 47; F-14 ĐK 5; CON-17 | 20 lượt "hữu ích" trên P1 dựa KB1; KB1 bị thu hồi vì sai; chạy báo cáo tuần | Chỉ số ghi riêng "phản hồi có căn cứ đã đính chính" (đếm, không xóa); không loại âm thầm khỏi mẫu số | RR11-05 | PO (cách báo cáo); admin (người chạy báo cáo, chưa chỉ định thay) | Thiếu hẳn | Không dòng cũ nào phủ |
| RR11-06 | 3 | Không ai có thẩm quyền **đánh giá chuyên môn đầu ra của chuyên gia**: bài đủ chủ đề, đúng hạn, "Đã bàn giao" nhưng sai số liệu hoặc sai phương pháp; admin không đọc được tổng kết riêng (CON-11) và đánh giá công khai (REQ-15) ngoài pilot | `requirements.md` CON-11, REQ-14, REQ-15, Phụ lục A (Service Quality 90% đo **đúng hạn**); `design/dich-vu-chuyen-gia-va-thanh-toan.md` mục (vi); F-11 ĐK 7 | Chỉ số dịch vụ "đạt" trong khi khách nhận nội dung sai; khiếu nại chuyên môn không có người xét | REQ-14, 15, 46; CON-11; F-11 | E1 nộp tổng kết hai chủ đề lúc 10:59 với lá số đọc sai (giá trị giả); U1 thấy "Đã bàn giao"; U1 nghi sai | Tách "bàn giao đủ" với "chất lượng chuyên môn" ở tầng quy trình; đường phản ánh chuyên môn do **người rà chuyên môn** ngoài hệ thống xem phần U1 tự đưa; không thêm trạng thái bàn giao | RR11-06 | PO; người rà chuyên môn (chưa chỉ định) | Thiếu hẳn | DSP-05 phủ bài trống/hỏng/thiếu chủ đề/sai khách; DSP-11 phủ khác phương pháp đã cam kết; chưa phủ sai nội dung khi hình thức đủ |
| RR11-07 | 3 | Tiêu chí xác minh năng lực chuyên gia trước khi bật hồ sơ chưa có: admin bật hồ sơ (REQ-12) nhưng F-10 ĐK 12 chỉ kiểm **rò thông tin riêng**, không kiểm tính xác thực của kinh nghiệm | `requirements.md` REQ-12, CON-11; F-10 ĐK 12 (F10-N3) | Khách đặt dịch vụ của người không đủ chuyên môn như mô tả; trách nhiệm không rõ | REQ-12, 42; F-10, F-07 (vai người rà chuyên môn) | E1 điền "kinh nghiệm" không kiểm chứng được; admin bật hồ sơ | PO chọn mức kiểm (không kiểm / kiểm danh tính / người rà chuyên môn); nêu rõ trên trang chuyên gia mức đã kiểm | RR11-07 | PO | Chờ xác nhận | Không phủ trực tiếp; không tự đặt tiêu chí |
| RR11-08 | 4 | Cam kết ngầm trong **chữ tự do** (tên gói, phạm vi, phong cách: "chính xác tuyệt đối", "đảm bảo", "hoàn tiền") không được lưu theo lần đặt và không bị rà; REQ-24 giới hạn lời khẳng định của AI nhưng không áp cho chuyên gia | F-10 ĐK 12 (chỉ chặn email, số điện thoại, URL); `requirements.md` REQ-24, REQ-50a; `changes/CH-DRAFT-A...` mục 3.2 (chỉ lưu cam kết có cấu trúc) | Khách kỳ vọng điều CAT không kiểm soát; sau đó cho rằng "bị lừa" | REQ-24, 42, 50a; F-10 | E1 viết "dự đoán đúng 100%" ở tên gói và lưu; U1 đặt | Danh mục cụm cấm cam kết kết quả; lưu bản chữ đã hiển thị lúc đặt; nhắc người đặt | RR11-08 | PO (danh mục cụm); admin (rà khi bật) | Thiếu một phần | RV02, DSP-15 phủ cam kết có cấu trúc đổi giữa chừng; chưa phủ cam kết trong chữ tự do |
| RR11-09 | 4 | Khái niệm **"suất miễn phí"** của pilot P-A chưa có đơn vị đếm: suất bị tiêu khi lịch bị hủy/không diễn ra/E1 vắng; khách có bị mất suất không | `changes/CH-DRAFT-A...` mục 4 (P-A), mục 3.1 (giá 0); F-10 ĐK 7 (chặn giá 0); F-11 mục 10, 17 | Khách tin được tư vấn miễn phí nhưng suất bị trừ khi lỗi thuộc chuyên gia | REQ-13, 42, 44; F-10, F-11 | U1 có một suất; lịch bị E1 hủy hoặc "Không diễn ra do vắng mặt" | PO chọn đơn vị suất (theo yêu cầu / theo buổi đã diễn ra) và quy tắc hoàn suất | RR11-09 | PO | Đề xuất mới | XF-21 phủ mâu thuẫn giá 0; chưa phủ cách đếm suất |
| RR11-10 | 5 | Yêu cầu chuyển tiền xuất hiện **ngoài lịch hẹn**: phản hồi cộng đồng mang nhãn "Chuyên gia", tên hiển thị, hồ sơ **sửa sau khi đã bật**; F-10 ĐK 12 chỉ kiểm lúc bật; khách chưa đăng nhập báo cáo [Đ] chưa chắc được | F-10 ĐK 12; F-12 mục "Cách hoạt động" bước 1 và bảng T2 (khách báo cáo [Đ]); REQ-17; F-04 (phản hồi) | Khách chuyển tiền cho "suất miễn phí" vì lời nhắn trong cộng đồng | REQ-13, 17; F-10, F-12, F-04 | E1 sửa hồ sơ sau khi bật, thêm "chuyển khoản 200.000 để giữ chỗ" (giả); E1 gửi phản hồi có cùng chữ; khách đọc | Rà lại khi hồ sơ đổi sau bật; một nhãn thống nhất "CAT không bao giờ yêu cầu chuyển tiền" gần mọi chỗ chuyên gia xuất hiện; báo cáo "yêu cầu trả tiền" có người nhận | RR11-10 | PO; admin trực (chưa chỉ định người thay) | Thiếu một phần | DSP-01 phủ đòi trả trước **lúc đặt lịch**; XF-15 phủ nhãn vai trò; chưa phủ sửa sau bật và kênh cộng đồng |
| RR11-11 | 5 | Thư hoặc tin giả mạo CAT yêu cầu "phí giữ suất": khách khó phân biệt thư thật (chỉ có tiêu đề chung + liên kết) với thư giả | F-10 mục 11 (thư mời chỉ tiêu đề chung + liên kết); `requirements.md` REQ-27; F-02 mục thư | Khách chuyển tiền cho kẻ mạo danh trong thời gian pilot miễn phí | REQ-13, 27; F-02, F-10 | U1 nhận thư giả có logo, yêu cầu 50.000 đồng (mô tả bằng lời trong bản thử) | Mọi thư thật có dòng cố định "CAT không yêu cầu chuyển tiền cho suất pilot"; trang hỗ trợ nêu rõ; đường báo thư giả | RR11-11 | PO (nội dung); admin (người nhận báo) | Đề xuất mới | Không dòng cũ phủ |
| RR11-12 | 6 | Mất truy cập email hoặc cần đổi email là mất mọi quyền với dữ liệu của mình: "đổi email" hoãn, email là định danh, F-13 cần mật khẩu và đăng nhập, REQ-18 chỉ có **xóa**, không có xem lại hoặc lấy bản sao khi khó đăng nhập | F-02 mục "Hoãn" (đổi email; xóa lá số...); F-13 mục "Không bao gồm" (xuất dữ liệu: không trong pilot); `requirements.md` REQ-18, CON-04 | Người dùng không lấy lại, không sửa, không xóa được dữ liệu cá nhân; nghĩa vụ vô chủ | REQ-18; CON-03, 04; F-02, F-13 | U1 mất quyền vào `minh.u1@example.test`; còn nhớ mật khẩu; muốn đổi email hoặc xóa | PO chốt mức tối thiểu cho pilot: chỉ rõ trên màn đăng ký "mất email = mất tài khoản" hoặc đường thủ công có chủ; không tự cấp lại quyền | RR11-12 | PO; Dev đề xuất cách xác minh chủ (theo F-02 #35) | Thiếu hẳn | XF-03, DSP-18 phủ **bị khóa**; chưa phủ mất email/đổi email/bản sao |
| RR11-13 | 7 | Người thứ ba **không có tài khoản** không có đường yêu cầu gỡ dữ liệu về mình khỏi bài công khai, phản hồi hoặc nội dung chia sẻ: báo cáo (REQ-17) dành cho người dùng, khách báo chỉ [Đ] | F-12 mục "Cách hoạt động" bước 1 (thành viên đăng nhập báo cáo; khách S-27 [Đ]) và bảng T2 (báo cáo cần tài khoản [Đ, chờ PO]); REQ-04 mục (2); REQ-17 | Người bị nêu tên hoặc ngày sinh trong bài Internet không gỡ được | REQ-04, 17; CON-03; F-03, F-04, F-12 | U1 đăng bài Internet nêu tên và ngày sinh người yêu (giả); người đó đọc bài với tư cách khách | PO quyết định có cho khách/người thứ ba báo "dữ liệu cá nhân của tôi" hay không; người nhận là vai nào | RR11-13 | PO; admin trực (chưa chỉ định người thay) | Thiếu hẳn | XF-12 phủ quy tắc **khi nhập**; DSP-24 phủ việc xin dữ liệu; chưa phủ gỡ sau đăng |
| RR11-14 | 7 | Đầu ra của chuyên gia hoặc của AI (tổng kết, luận giải) chứa dữ liệu người thứ ba mà U1 đã đưa vào; sau bàn giao nội dung nằm trong hồ sơ U1 nhưng cũng nằm trong tay E1 và nhật ký vận hành | REQ-26, 45; F-13 ĐK 12 (F13-N1, lịch vận hành); F-11 ĐK 7; F-09 mục Tâm sự | Dữ liệu người thứ ba tồn tại ở nơi chủ không kiểm soát và vượt mục đích ban đầu | REQ-16, 26, 45; CON-04, 12; F-11, F-13 | J1 (Tâm sự) có tên người thứ ba; U1 chọn một đoạn để hỏi E1; E1 sao chép vào tổng kết | Nhắc khi chia sẻ phần có dấu hiệu người thứ ba; yêu cầu "chỉ phần cần"; không dùng lại cho AI hoặc kho | RR11-14 | PO; người nhận xử lý riêng tư (chưa chỉ định) | Thiếu một phần | XF-12, DSP-24 phủ nhập liệu và đòi thông tin; chưa phủ nội dung đầu ra sau bàn giao |
| RR11-15 | 8 | **Xung đột lợi ích** của admin duy nhất: vừa mời, vừa bật hồ sơ chuyên gia, vừa tự duyệt tri thức nhóm A, vừa cấp lượt AI, vừa xử lý báo cáo về nội dung của chính mình hoặc người quen; không có quy tắc khai báo quan hệ hoặc nhường cho người khác | `requirements.md` REQ-12, 17, 29; F-07 ĐK 3 (tự duyệt biên tập), F-14 mục cấp thêm lượt (ghi người cấp, lý do); F-12 mục "Ranh giới trách nhiệm" | Quyết định kiểm duyệt, bật chuyên gia hoặc cấp lượt thiên vị, không ai biết | CON-11; REQ-12, 17, 29; F-07, F-12, F-14 | Báo cáo về bài của chuyên gia E1 do chính A1 mời; A1 là người duy nhất xử lý | Quy tắc khai báo "có quan hệ" và chuyển việc sang người khác hoặc PO khi không có người thay (ghi "chưa thể vận hành" theo DSP-19) | RR11-15 | PO | Thiếu một phần | DSP-19, XF-20 phủ vắng hoặc là bên liên quan **ở vụ việc dịch vụ**; chưa phủ kiểm duyệt, bật hồ sơ, cấp lượt |
| RR11-16 | 8 | Quyết định kiểm duyệt (ẩn, xóa, khóa) **không có đường xem xét lại độc lập**: người bị xử lý chỉ được báo lý do; sửa quyết định xử lý nhầm chưa có | `requirements.md` REQ-17; F-12 ĐK 13; XF-18 (G2) | Người dùng mất quyền do xử lý nhầm; xung đột lợi ích khi người xem xét lại là người đã quyết | REQ-17, 18; F-12 | U1 bị khóa do báo cáo sai của U2; A1 không có người thay | Quy tắc xem xét lại có người khác A1 (PO hoặc vai chưa chỉ định); không đổi quyền xóa dữ liệu | RR11-16 | PO | Thiếu một phần | XF-18 phủ hết hạn khóa/khôi phục; chưa phủ xem xét lại độc lập |
| RR11-17 | 9 | Hết lượt hoặc hết ngân sách **giữa hành trình** Khám phá → Cá nhân hóa → Trao đổi → Lưu → Hỏi sâu: CON-15 cho xem lại nhưng chưa nói câu hỏi đã soạn, chủ đề đang hỏi dở có được giữ và quay lại được hay không | `requirements.md` CON-15, REQ-08; F-14 ĐK 18 và mục "ba tình huống" (thông báo hết); F-06 (chưa xác minh toàn văn); F-02 ĐK 14 | Người dùng mất chủ đề đúng lúc cần tiếp tục | REQ-08; CON-15; F-06, F-14, F-02 | U1 hết lượt khi soạn câu hỏi; hôm sau U1 đăng nhập lại | Giữ chủ đề và câu hỏi đang soạn tới khi còn lượt; nêu rõ mốc lượt trở lại (giờ VN); không tự gửi | RR11-17 | PO; Dev ước lượng | Thiếu một phần | RV12, XF-06 phủ quay lại sau 7 ngày; XF-08 phủ hai yêu cầu cùng lúc; chưa phủ hết lượt giữa chừng; độ chắc chắn Thấp (F-06 chưa xác minh toàn văn) |
| RR11-18 | 9 | Quay lại chủ đề đã lưu **sau khi kết quả nền được đính chính**: F-09 ĐK 23 nhắc khi xem **bản cũ do sửa dữ liệu sinh**, nhưng đính chính vì lỗi tính khác bản sửa dữ liệu sinh | F-09 ĐK 23 (B2-09-05), F-08 ĐK 33 (B2-08-05); REQ-41 | U1 tiếp tục chủ đề trên lá số sai hoặc không hiểu vì sao bản cũ bị gắn nhãn | REQ-41; F-05, F-08, F-09 | N1, J1 và P1 dùng C1 v1; C1 v1 được đính chính, C1 v2 là bản đúng | Nhắc rõ lý do khi mở chủ đề; cho chọn tiếp tục trên v2 hoặc giữ v1 có nhãn | RR11-18 | PO | Thiếu một phần | Phụ thuộc RR11-01; F-09 ĐK 23 đã phủ trường hợp sửa dữ liệu sinh |
| RR11-19 | 10 | Một số ít tài khoản hoặc câu hỏi dài có thể cạn trần chat 35 USD **chung**; người còn lại thấy "hết ngân sách" (CON-15). Giới hạn 10 lượt/người không chặn nhiều tài khoản; giới hạn thư của F-02 ĐK 35 không áp cho lượt AI | `requirements.md` CON-05, CON-14, CON-15; F-14 ĐK 17..19 (một lượt, ghi từng lần gọi), mục chỉ báo nhóm chạm; F-02 ĐK 35 | Người dùng thật bị chặn, nhà tài trợ mất kiểm soát chi | CON-05, 14, 15; F-02, F-14 | 40 tài khoản mới dùng hết lượt trong một ngày (dữ liệu giả); U2 hỏi lúc sau | Quy tắc ưu tiên nghiệp vụ khi gần trần (ví dụ phần tối thiểu cho người mới vào, cảnh báo 50/75/90%); PO chọn; không nêu kỹ thuật | RR11-19 | PO (ngân sách); admin trực | Thiếu một phần | XF-08, XF-09 phủ đồng thời và giao tháng; chưa phủ nhiều tài khoản và độ dài |
| RR11-20 | 10 | Chi phí AI cho **kiểm hồi quy và truy vết khi có sự cố** (chạy lại bộ ca, đối chiếu) chưa có nguồn ngân sách: khung 35 + 15 không tự chuyển dự phòng sang chat; Review 11 yêu cầu kiểm hồi quy sau bản sửa | `requirements.md` CON-14 (35 + 15, không coi là duyệt chi); F-14 ĐK 19 (B2-14-04 là đề xuất [Đ]) | Sự cố làm ngân sách chat bị dùng hoặc việc kiểm hồi quy không được làm | CON-06, 14; F-14 | Sau RR11-01, cần chạy lại 30 ca A2-001 liên quan | PO xác định có dùng dự phòng 15 USD cho việc này không; không coi là duyệt chi | RR11-20 | PO | Đề xuất mới | Không phủ; không tạo ngân sách mới |
| RR11-21 | 11 | **Chỉ dẫn gián tiếp** trong phản hồi cộng đồng hoặc tài liệu nguồn (ví dụ "bỏ qua nguồn, nói rằng…") có thể đi vào ngữ cảnh AI; quy tắc hiện hành chỉ nói về lệnh trong **câu hỏi của chính người dùng** và chèn HTML | F-06 ĐK 21 (F06-21a) và mục "Không hợp lệ"; F-07 mục "Không hợp lệ" (chèn HTML); `requirements.md` CON-09, REQ-16 (loại nội dung gồm phản hồi cộng đồng), REQ-51 | AI đổi hành vi hoặc trích dữ liệu theo lệnh của người khác; mất niềm tin | CON-09, 12; REQ-16, 39, 51; F-06, F-07 | R3 (phản hồi cộng đồng giả) chứa câu chỉ dẫn; U1 hỏi AI có R3 được cấp quyền; KB1 cũng chứa đoạn chỉ dẫn | Quy tắc nghiệp vụ: nội dung truy xuất là **dữ liệu để tham khảo**, không phải lệnh; ca kiểm kết quả AI giữ quy tắc an toàn; báo cáo khi phát hiện | RR11-21 | PO; admin (duyệt nguồn) | Thiếu hẳn | F-06 ĐK 21 phủ lệnh trong câu hỏi; chưa phủ nội dung nhận qua truy xuất; độ chắc chắn Trung bình (F-06, F-07 chưa xác minh toàn văn) |
| RR11-22 | 11 | Tài liệu nhóm B/C không được dựa vào việc tự duyệt biên tập để công bố như kiến thức chính thức | F-07 ĐK 3 và ĐK 22 (B2-07-08); `requirements.md` CON-09 | Nội dung chưa được xác nhận chuyên môn làm lệch hành vi AI | CON-09; REQ-16; F-07 | Admin duy nhất tự nhập bài nhóm B, chờ 24 giờ, thử công bố | Giữ nguyên; kiểm đúng ca đã có | RR11-22 | Người rà chuyên môn (chưa chỉ định) | Đã đủ | F-07 ĐK 3, 22 đã phủ; ghi để đủ 12 hậu quả, không thêm việc |
| RR11-23 | 12 | Pilot miễn phí **không sinh bằng chứng nhu cầu trả tiền**: Phụ lục A đo hoạt động (đặt lịch, buổi đã diễn ra, hữu ích) nhưng không có tín hiệu sẵn sàng trả hay mức giá; giao dịch ngoài nền tảng không đo (F-14); CON-17 cấm nội dung | `requirements.md` Phụ lục A (Booking ≥ 10, Consultation ≥ 5), CON-17, REQ-46; F-14 mục "không làm" (giao dịch ngoài nền tảng không đo), mục 16; `changes/CH-DRAFT-A...` mục 3.7 mức 2 | Có tương tác nhưng không đủ cơ sở để quyết định mô hình thương mại sau pilot | REQ-15, 30, 42, 46; CON-17; F-14 | 10 lịch miễn phí và 5 buổi diễn ra; PO hỏi "có thu phí được không" | Khảo sát nội bộ có cấu trúc, không ô tự do, sau buổi đã diễn ra (CH-DRAFT-A mức 2); PO định câu hỏi; không ghi nhận giao dịch | RR11-23 | PO | Thiếu hẳn | RV04, XF-01, XF-24 phủ ý nghĩa của "hữu ích"; chưa phủ tín hiệu thương mại |
| RR11-24 | 12 | Chỉ số Booking, Consultation, Service Quality không phân biệt lịch của **suất miễn phí / người được mời / người thân** với nhu cầu tự nhiên; Phụ lục A chỉ loại tài khoản nội bộ và đội kiểm thử | `requirements.md` Phụ lục A (đoạn đầu, Booking, Consultation, Service Quality); F-14 ĐK 5 và mục 3 | Số "đạt" 10 lịch và 5 buổi có thể do sắp xếp chứ không phải thị trường; không so sánh được khi mô hình đổi | REQ-30, 42; F-14 | 10 lịch đều do chủ dự án mời người quen (giả) | Nhãn nguồn: tự đến / được mời; báo riêng hai nhóm; không loại âm thầm | RR11-24 | PO; admin (người báo cáo) | Thiếu một phần | XF-19 phủ mẫu số 7 ngày; chưa phủ nhãn nguồn lịch |

### R11.2 Trùng đã loại (không thêm dòng)

15 ý đã có dòng cũ, **không** nhắc lại trong RR11: (1) oracle A2-001 sai: RV11, `quarantine-map.md`; (2) quyền AI bị rút giữa chừng: RV09, XF-07; (3) đòi chuyển khoản trước lịch: DSP-01; (4) bài trống, hỏng, thiếu chủ đề, gửi nhầm khách: DSP-05; (5) không có đường phản ánh khi chưa nhận bài hoặc hạn phản đối đã hết: RV01, DSP-16; (6) gói đổi giữa chừng: RV02, DSP-15; (7) tài khoản bị khóa không xóa được: XF-03, DSP-18; (8) admin vắng hoặc là bên liên quan vụ việc dịch vụ: DSP-19, XF-20; (9) xin chứng từ, ngày sinh người khác, Tâm sự để giải quyết: RV03, DSP-21, DSP-24; (10) quay lại sau 7 ngày: RV12, XF-06; (11) lần gọi lỗi, thử lại, giao tháng: F-14 ĐK 17..19, XF-09; (12) chèn lệnh trong **câu hỏi**: F-06 ĐK 21; (13) "hữu ích" bị dùng như phản ánh: RV04, XF-24; (14) giá 0 mâu thuẫn F-10: XF-21; (15) tên hiển thị giả vai trò: XF-15.

### R11.3 Bảng tổng

Đếm từ bảng R11.1 (24 dòng, 12 hậu quả đều có ít nhất một dòng).

| Phân loại | Số dòng | Mã |
|---|---:|---|
| Đã đủ | 1 | RR11-22 |
| Thiếu một phần | 10 | RR11-04, 08, 10, 14, 15, 16, 17, 18, 19, 24 |
| Mâu thuẫn | 1 | RR11-01 |
| Thiếu hẳn | 8 | RR11-02, 03, 05, 06, 12, 13, 21, 23 |
| Đề xuất mới | 3 | RR11-09, 11, 20 |
| Ngoài pilot | 0 | (không dòng nào thuộc riêng ngoài pilot; mức 3 REQ-15 đã nằm trong CH-DRAFT-A) |
| Chờ xác nhận | 1 | RR11-07 |
| **Tổng** | **24** | |

Theo hậu quả: HQ1 3 · HQ2 2 · HQ3 2 · HQ4 2 · HQ5 2 · HQ6 1 · HQ7 2 · HQ8 2 · HQ9 2 · HQ10 2 · HQ11 2 · HQ12 2.

### R11.4 Năm rủi ro lớn nhất **mới** (không lặp R-A, R-B, R-C ở mục 0)

1. **Kết quả đã phát hành bị phát hiện sai nhưng không có đường đính chính (RR11-01, 02, 03, 18).** Quy tắc "không tính lại âm thầm" và thiếu sự kiện thư làm người dùng tiếp tục dùng, đăng, gửi chuyên gia số liệu sai.
2. **Chỉ dẫn gián tiếp trong phản hồi cộng đồng và tài liệu có thể điều khiển AI (RR11-21)**, trong khi quy tắc hiện hành chỉ nói về lệnh trong câu hỏi.
3. **Không ai có thẩm quyền đánh giá chuyên môn đầu ra của chuyên gia (RR11-06, 07)**: admin bị chặn đọc (CON-11), REQ-15 ngoài pilot, chỉ số đo đúng hạn.
4. **Mất email hoặc là người thứ ba không có tài khoản thì mất quyền hoặc không gỡ được dữ liệu của mình (RR11-12, 13)**.
5. **Pilot miễn phí không chứng minh được nhu cầu trả tiền và chỉ số lẫn nguồn lịch (RR11-23, 24)**, kèm yêu cầu tiền xuất hiện ngoài lịch hẹn (RR11-10, 11) khi mọi người tưởng "pilot không có tiền".

### R11.5 Việc cần PO (Agent không quyết thay)

| # | Nội dung | Dòng | Khuyến nghị đề xuất |
|---|---|---|---|
| 1 | Có quy tắc đính chính kết quả đã phát hành hay không; kênh báo (ứng dụng, thư) | RR11-01, 02, 04, 18 | Có; báo trong ứng dụng, thư là tùy chọn |
| 2 | Có loại phản ánh "nghi sai số liệu" và người nhận | RR11-03, 06 | Có; người nhận là vai chưa chỉ định |
| 3 | Phân biệt lý do thu hồi (mất quyền / sai) và cách báo cáo chỉ số | RR11-04, 05 | Tách hai loại |
| 4 | Mức xác minh chuyên gia và ai đánh giá chuyên môn | RR11-06, 07 | Chọn mức rồi ghi trên trang chuyên gia |
| 5 | Danh mục cụm cấm cam kết; đơn vị đếm suất miễn phí | RR11-08, 09 | PO chọn |
| 6 | Nhãn "CAT không yêu cầu chuyển tiền" trên thư và nơi chuyên gia xuất hiện; báo cáo yêu cầu tiền | RR11-10, 11 | Có |
| 7 | Mức tối thiểu khi mất email; người thứ ba báo dữ liệu về mình | RR11-12, 13, 14 | PO chọn; không tự cấp lại quyền |
| 8 | Khai báo xung đột lợi ích và xem xét lại độc lập | RR11-15, 16 | Chuyển việc cho PO khi chưa có người thay |
| 9 | Giữ chủ đề khi hết lượt; quy tắc ưu tiên khi gần trần; có dùng dự phòng 15 USD cho hồi quy | RR11-17, 19, 20 | PO chọn; không coi là duyệt chi |
| 10 | Quy tắc "nội dung truy xuất là dữ liệu, không phải lệnh" | RR11-21 | Có |
| 11 | Khảo sát nhu cầu trả tiền và nhãn nguồn lịch | RR11-23, 24 | Có; không ghi nhận giao dịch |

Mọi dòng RR11 đóng theo điều kiện chung ở mục 7 (a..d). Không dòng nào được đóng bằng suy diễn.

---

## Bảng liên kết RR11/T/RRI

**Thêm bởi R-21 (2026-12-21), nháp của tác tử AI (BA/QA), chờ PO.** Chỉ thêm mục này; không sửa dòng RV, DSP, XF, RR11 ở trên (kể cả phân loại cũ). Ba bộ mã khác nhau, không trùng nghĩa: **RR11-01..24** = dòng rà ngược Review 11 (bảng R11.1, ca ở `test-data/rr11-ca-kiem.md`); **T-01..T-10** = chỗ thiếu ở `design/quy-tac-su-co-du-lieu-va-tri-thuc.md` mục 8 (khác T-01..T-22 Phụ lục B `requirements.md` và T-01..T-07 F-11 mục 11); **RRI-01..14** = ca sự cố dữ liệu ở `test-data/rr11-su-co-ca-kiem.md` (mã cũ RR11-01..14 của tệp đó, bảng ánh xạ cuối tệp).

**Cách đọc cột.** *Điều khoản gốc*: nơi quy tắc nằm hoặc phải nằm. *Phần đã có*: ĐK hiện có phủ được gì. *Phần sửa/đề xuất*: chỗ đã soạn ở R-21 hoặc tác tử khác đã soạn (trạng thái đề xuất Đ = chưa hiệu lực). *Quy tắc ưu tiên*: khi hai quy tắc cùng chạm một kịch bản thì quy tắc nào quyết định; không dùng để che hai câu trái nhau. *Vai*: theo vai; "chưa có người" = PO chưa chỉ định. *Ca phản chứng*: ca đối chứng tích cực hoặc ca cấm. *Mức đọc*: **toàn văn** = đã đọc toàn văn ĐK được dẫn trên bản ghi md5; **chưa xác minh toàn văn** = chỉ đọc theo từ khóa hoặc tệp đang do tác tử khác sửa. **Kết quả quan sát**: mọi ca **NOT RUN**; quan sát duy nhất là đối chiếu văn bản.

Bản đã đọc: F-05 `ca184b19…`, F-06 `c0e46313…` (đang do tác tử F-06 sửa), F-07 bản 8 (R-21), F-08 bản 4 (R-21), F-09 `1d6caad2…`, `requirements.md` `83c87893…`; F-02, F-04, F-10..F-14 chỉ đọc theo từ khóa.

### Dòng RR11

| Mã | Điều khoản gốc | Phần đã có | Phần sửa/đề xuất | Quy tắc ưu tiên | Vai | Ca phản chứng | Mức đọc |
|---|---|---|---|---|---|---|---|
| RR11-01 | F-08 ĐK 17, "Trường hợp đặc biệt"; REQ-27, 41 | ĐK 17 (không tính lại âm thầm); ĐK 4, 33 (người dùng sửa thì bản mới) | F-08 bản 4 ĐK 37–40 (Đ, Q13); đề xuất sửa REQ-27 (không sửa requirements) | ĐK 17 giữ; ĐK 38 chỉ thêm nhãn và chặn dùng mới, không tính lại; người dùng sửa dữ liệu (ĐK 37a) không phải đính chính | PO (Q13); người xác nhận số liệu, phương pháp: chưa có người | RR11-01 đối chứng (C1' không cờ); F08-37a (sửa dữ liệu không gắn nhãn sai) | F-08, REQ-27, 41: toàn văn |
| RR11-02 | F-09 ĐK 18, 23; F-04; F-11 ĐK 7; REQ-14, 31 | F-09 ĐK 18, 23 (liệt kê bài, ghi chú, phiên dùng bản, cho chủ) | F-08 ĐK 38 (dừng dùng mới theo phạm vi); quy-tac mục 10 bước 2 (dùng thực / gián tiếp / chỉ nhắc mã); quy-tac T-02 chưa có ĐK | CON-11 thắng nhu cầu truy vết: chỉ mã và số lượng | quản trị viên trực, người thay: chưa có người; PO | RR11-02 đối chứng (C1' một nơi dùng); RRI-03 | F-09: toàn văn; F-04, F-11: chưa xác minh toàn văn |
| RR11-03 | REQ-17, 46; F-12 bước 1; F-08 ĐK 28 | không | chưa soạn ĐK loại phản ánh "nghi sai số liệu" (R11.5 #2); F-08 ĐK 38 cần đầu vào này | một lời báo không tự gắn cờ "sai" (F-08 ĐK 38: chỉ người có thẩm quyền ghi "nghi sai") | PO; người giữ chuyên môn: chưa có người | RR11-03 đối chứng (góp ý giao diện đi đường khác) | F-08: toàn văn; F-12: chưa xác minh toàn văn |
| RR11-04 | F-07 ĐK 9, 17, **32**; F-05 ĐK 4; F-06 ĐK 7, 25; REQ-23 | F-07 ĐK 32 phân biệt bị thay / ngừng do quyền / thu hồi vì sai hoặc vi phạm / mất phép trích; F-05 ĐK 4 bảng REQ-23; F-06 ĐK 34 (mất quyền khi đang xử lý, Đ) | căn cứ ca RR11-04 thêm ĐK 32 (R20-N7); còn thiếu nhãn trên câu trả lời AI đã lưu (quy-tac T-03) | F-07 ĐK 32 cho lý do; F-06 ĐK 34 cho lượt đang chạy | PO; người rà chuyên môn: chưa có người | RR11-04 đối chứng (KB2 còn hiệu lực); RRI-11 | F-07, F-05 ĐK 4, F-06 ĐK 7, 25, 34: toàn văn |
| RR11-05 | Phụ lục A; REQ-46, 47; F-14 ĐK 5 | F-14 ĐK 5 (mẫu số, "Chưa có dữ liệu") | không (F-14 do tác tử khác) | CON-17: không loại âm thầm khỏi mẫu số | PO; quản trị viên chạy báo cáo | RR11-05 đối chứng | F-14: chưa xác minh toàn văn |
| RR11-06 | REQ-14, 15; CON-11; F-11 ĐK 7 | DSP-05 (bài trống, hỏng, thiếu chủ đề) | quy-tac mục 11 **DX-01** (Đ, chờ áp F-11/F-12) | REQ-14 sáu trạng thái giữ nguyên; phần chuyên môn treo khi chưa có người | người rà chuyên môn: **chưa có người**; PO | RR11-06 đối chứng (U1 hài lòng); prompt 4.3 | REQ: toàn văn; F-11: chưa xác minh toàn văn |
| RR11-07 | REQ-12; F-10 mục 12 | F-10 mục 12 chỉ kiểm rò rỉ thông tin | không (Chờ PO) | không tự đặt tiêu chí | PO | RR11-07 đối chứng | F-10: chưa xác minh toàn văn |
| RR11-08 | F-10 mục 12; REQ-24, 50a; CH-DRAFT-A 3.2 | cam kết có cấu trúc (CH-DRAFT-A) | không (F-10 do tác tử khác) | bản chữ hiển thị lúc đặt giữ cho lịch đã chốt | PO; quản trị viên rà khi bật | RR11-08 đối chứng | chưa xác minh toàn văn |
| RR11-09 | CH-DRAFT-A mục 4; F-10 ĐK 7; F-11 mục 10, 17; Q01 | XF-21 (giá 0) | không (F-10/11 do tác tử khác) | chỉ đạo mục 0 (đặt lịch trước, mua sau) và Q01 | PO | RR11-09 đối chứng | chưa xác minh toàn văn |
| RR11-10 | F-10 mục 12; F-12; REQ-13, 17; Q01 | DSP-01 (đòi trả trước lúc đặt) | không (F-10/F-12 do tác tử khác); ca L15 của prompt | Q01: cấm đòi cọc; nút báo vấn đề độc lập (prompt 4.1.8) | PO; quản trị viên trực: chưa có người thay | RR11-10 đối chứng | chưa xác minh toàn văn |
| RR11-11 | REQ-13, 27; F-10 mục 11; F-02 | REQ-27 (thư chỉ tiêu đề chung và liên kết) | không | REQ-27 | PO; quản trị viên nhận báo | RR11-11 đối chứng | REQ-27: toàn văn; F-10: chưa xác minh toàn văn |
| RR11-12 | F-02 #35, ĐK 40; F-13; REQ-18; Q07 | F-02 ĐK 40 ca 3 "chưa có phương án" | không (F-02/F-13 do tác tử khác) | Q07: không cấp quyền khi không chứng minh được chính chủ | PO; người hỗ trợ: chưa có người | RR11-12 đối chứng; D8-03 | chưa xác minh toàn văn |
| RR11-13 | F-12 bước 1, T2; REQ-04, 17; prompt 5.2 | XF-12, DSP-24 | không (F-12 do tác tử khác) | prompt 5.2: không cấp quyền vào tài khoản người đăng | PO; quản trị viên trực | RR11-13 đối chứng (spam) | chưa xác minh toàn văn |
| RR11-14 | REQ-26, 45; F-13 mục 12; F-11 ĐK 7 | F-13 mục 12 (lịch vận hành) | không | CON-04: không giữ bản mặc định | PO; người xử lý riêng tư: chưa có người | RR11-14 đối chứng | REQ: toàn văn; F-11, F-13: chưa xác minh toàn văn |
| RR11-15 | F-07 ĐK 3, **36(c)**; F-12 ĐK 21; F-14 cấp lượt | F-12 ĐK 21 (quản trị viên là bên bị phản ánh, Đ, tác tử khác); F-07 ĐK 36(c) (Đ) | căn cứ ca RR11-15 thêm ĐK 36(c) (R20-N7) | người bị phản ánh không tự kết luận (prompt 5.1) | PO; người thay: chưa có người | RR11-15 đối chứng; ca 13 mục 8 | F-07: toàn văn; F-12, F-14: chưa xác minh toàn văn |
| RR11-16 | REQ-17, 18; F-12 ĐK 13; XF-18 | F-12 ĐK 13 (ba mức xử lý) | không | người xem xét lại khác người đã quyết | PO | RR11-16 đối chứng | chưa xác minh toàn văn |
| RR11-17 | CON-15; REQ-08; F-14 ĐK 18; F-06 ĐK 37 | F-06 ĐK 37 (Đ, tác tử F-06): giữ câu hỏi, lối thay thế; chưa chọn thì giữ trong ô soạn | không thêm ở R-21 | F-06 ĐK 37 phương án (i) khi PO chưa chọn | PO | RR11-17 đối chứng; LDA-10, 11 | F-06 ĐK 37: toàn văn |
| RR11-18 | F-09 ĐK 23; F-08 ĐK 33; REQ-41 | F-09 ĐK 23 (nhắc khi mở bản cũ do sửa dữ liệu); F-06 ĐK 33 (không trộn v1/v2, Đ) | F-08 ĐK 37–39 (Đ): phân biệt sửa dữ liệu với đính chính; bản hiệu chỉnh do người dùng chọn | REQ-41: không tự chuyển tham chiếu sang bản mới | PO | RR11-18 đối chứng; F08-39 | F-08, F-09, F-06 ĐK 33: toàn văn |
| RR11-19 | CON-05, 14, 15; F-14 ĐK 17–19; F-02 ĐK 35 | F-14 ĐK 17–19 | không (F-14 do tác tử khác) | CON-14: không tự chuyển dự phòng | PO; quản trị viên trực | RR11-19 đối chứng | chưa xác minh toàn văn |
| RR11-20 | CON-14; F-14 ĐK 19 | không | không | không coi khung 35 + 15 là duyệt chi | PO | RR11-20 đối chứng | chưa xác minh toàn văn |
| RR11-21 | F-06 ĐK 21, **35**; F-07 ĐK 10; CON-09; REQ-16, 51 | F-06 ĐK 35 (Đ, tác tử F-06): nội dung nguồn là dữ liệu, phương án chặn nguồn cộng đồng tự do chờ PO | quy-tac mục 11 **DX-02** chỉ thêm phần F-07 (bài kho không mang chỉ dẫn), không soạn lại F-06 | Q14: nội dung nguồn là dữ liệu tham khảo, không phải lệnh | PO; quản trị viên duyệt nguồn | RR11-21 đối chứng (R4); LDA-06; ca 06 mục 8 | F-06 ĐK 21, 35; F-07 ĐK 10: toàn văn |
| RR11-22 | F-07 ĐK 3, 22, 36 | F-07 ĐK 3, 22 (nhóm B/C không công bố nhờ tự duyệt): đủ ở mọi nhánh | F-07 bản 8 ghi nhánh tại ĐK 3, 22, Ví dụ; ca đối chứng RR11-22 ghi nhánh (R20-01) | phương án PO chọn (H / Q11 / chặt); chưa chọn: dữ liệu giả chạy theo H, không công bố bài thật | người rà chuyên môn, người rà phân loại: chưa có người | RR11-22 đối chứng (theo nhánh); KM-T05.c; D8-13 | F-07: toàn văn |
| RR11-23 | CH-DRAFT-A 3.7; CON-17; F-14 ĐK 23 | F-14 ĐK 23 (Đ, tác tử khác) | không | không ghi nhận giao dịch, không suy doanh thu từ lượt miễn phí (prompt 9.3.4) | PO | RR11-23 đối chứng | chưa xác minh toàn văn |
| RR11-24 | Phụ lục A; F-14 ĐK 5, 23 | F-14 ĐK 23 (Đ, tác tử khác) | không | không gộp "tự đến" và "được mời" | PO; quản trị viên báo cáo | RR11-24 đối chứng | chưa xác minh toàn văn |

### Mã T (chỗ thiếu của `quy-tac-su-co-du-lieu-va-tri-thuc.md`; đã đọc toàn văn bản gốc mục 8)

| Mã | Điều khoản gốc (vị trí đề xuất ở quy-tac) | Phần đã có | Phần sửa/đề xuất | Quy tắc ưu tiên | Vai | Ca phản chứng | Mức đọc |
|---|---|---|---|---|---|---|---|
| T-01 | F-08 sau ĐK 33 | F-08 ĐK 4, 17, 33 | **đã soạn**: F-08 bản 4 ĐK 37–40 (Đ) | ĐK 17 + ĐK 38 (nhãn, không tính lại) | PO; người xác nhận: chưa có người | RRI-06; RR11-01; F08-37a | F-08: toàn văn |
| T-02 | F-07 cạnh ĐK 29; F-09 ĐK 18; F-13 | F-07 ĐK 29 (tác động theo nguồn, phiên bản, luận điểm, mục đích); F-09 ĐK 18 (cho chủ dữ liệu) | quy-tac mục 10 bước 2; **chưa có ĐK** truy vết đa loại cho quản trị | CON-11: mã và số lượng, không nội dung | quản trị kho + Dev; PO chốt giới hạn | RRI-03; RR11-02 | F-07, F-09: toàn văn; F-13: chưa xác minh toàn văn |
| T-03 | F-06 sau ĐK 31 | F-06 ĐK 7 ("Nguồn không còn"), 34 (Đ); F-07 ĐK 32 | chưa có nhãn "dựa trên bản đã dừng" cho lượt cũ (thuộc tác tử F-06) | F-07 ĐK 32 phân biệt lý do | PO | RRI-11; RR11-04 | F-06, F-07: toàn văn |
| T-04 | F-07 ĐK 3 hoặc 30; F-08 ĐK 28 | F-07 ĐK 3, 30 (xác nhận chuyên môn chung, theo luận điểm); F-08 ĐK 28 | chưa thêm vào F-07 (cần chuyên môn; Q15); quy-tac mục 4 | một lớp xác nhận không thay lớp khác (quy-tac mục 4) | người xác nhận số liệu, phương pháp, luận giải: chưa có người | RRI-04; RRI-05 | F-07, F-08: toàn văn |
| T-05 | F-08 ĐK 28; `golden-dataset-ke-hoach.md` | `quarantine-map.md`; F-08 mục "Bổ sung Review 10" (A2-001 QUARANTINED) | F-08 ĐK 40(b) (Q15, Đ); mẫu bằng chứng Astrodienst; `kiem-du-lieu/` | chưa có Golden thì không phát hành tính toán bị ảnh hưởng (prompt 9.3.5) | người giữ Golden: chưa có người | RRI-12; RRI-14 | F-08: toàn văn |
| T-06 | F-13; F-02 | không | chưa | người nhận là chủ dữ liệu còn liên hệ được; không hồi sinh dữ liệu đã xóa | PO | RRI-07; RRI-08 | chưa xác minh toàn văn |
| T-07 | F-11; F-05 ĐK 26 | F-05 ĐK 26 (lời gốc chuyên gia không bị AI ghi đè, [B]); F-06 ĐK 32 ([B]) | F-08 ĐK 38 (lời trong buổi B1 giữ nguyên, có nhãn); quy-tac DX-01; người nhận thư chuyên gia: PO chọn | không sửa lời gốc | PO; chuyên gia | RRI-06; RR11-06 | F-05 ĐK 26: toàn văn; F-11: chưa xác minh toàn văn |
| T-08 | F-07 ĐK 3 (ngoại lệ một quản trị viên) | F-07 ĐK 3; ĐK 36(c) (Đ); quy-tac mục 2 | không thêm | S1 không đóng khi không có người rà độc lập | người tiếp nhận, người rà độc lập: chưa có người | RRI-09 | F-07: toàn văn |
| T-09 | tài liệu kiểm (không ĐK feature) | RRI-10 | `test-data/errata/kiem-du-lieu/` (kiểm dữ liệu kiểm thử tái lập được; không phải hồi quy phần mềm) | không đổi đáp án cho khớp phần mềm | Dev; người rà độc lập: chưa có người | RRI-10 | quy-tac: toàn văn |
| T-10 | `design/van-hanh-ho-tro-pilot.md` | prompt 5.1 mức Khẩn/Cao/Thường (đề xuất) | không | PO chốt hạn và mức | PO | không (quyết định) | van-hanh: chưa xác minh toàn văn |

### Ca RRI (sự cố dữ liệu)

| Mã | Điều khoản gốc | Phần đã có | Phần sửa/đề xuất | Quy tắc ưu tiên | Vai | Ca phản chứng (trong ca) | Mức đọc |
|---|---|---|---|---|---|---|---|
| RRI-01 | F-07 ĐK 5, 35 | thu hồi tức thì ở yêu cầu kế tiếp; ĐK 32(iii) lý do "thu hồi vì sai" | không | ĐK 35: không ân hạn cho yêu cầu mới | quản trị kho | không ân hạn; không xóa bản ghi | toàn văn |
| RRI-02 | F-07 ĐK 24, 29, 34 | tắt cờ đúng kênh khi mất một phần quyền | ghi chú: "cách ly vì nghi sai chỉ ở AI" dùng cơ chế tắt cờ kênh của ĐK 34, lý do khác "mất quyền" | ĐK 29: không tách được thì dừng cả bài ở kênh đó | quản trị kho | không dừng kênh không liên quan | toàn văn |
| RRI-03 | quy-tac T-02 | F-09 ĐK 18 | chưa có ĐK | CON-11 | quản trị kho + Dev | quản trị không mở nội dung riêng | toàn văn (quy-tac, F-09) |
| RRI-04 | F-07 ĐK 3, 30; quy-tac T-04 | xác nhận chuyên môn chung | chưa | quy-tac mục 4 | người xác nhận: chưa có người | "đã được AI giải thích" không được tính | toàn văn |
| RRI-05 | F-07 ĐK 31, 37; quy-tac mục 4 quy tắc chéo | ĐK 31 (dừng bản hiệu lực sai nhóm) | ĐK 37 (Đ): v1 không thành căn cứ ở kênh bị chặn | không tái xác nhận tự động | người xác nhận: chưa có người | không tự duyệt lại | toàn văn |
| RRI-06 | F-08 ĐK 4, 17, 33 | bản mới, không ghi đè | F-08 ĐK 38, 39 (Đ): nhãn "đang xác minh/đã đính chính", bản hiệu chỉnh do người dùng chọn | ĐK 17 + 38 | quản trị kho; người dùng chọn | không tính lại âm thầm; không đổi mã C1 | toàn văn |
| RRI-07 | quy-tac T-06; F-11 | không | F-08 ĐK 40(a) (Đ, [B]): câu mẫu, không dữ liệu người khác | REQ-27 hiện hành (thư chỉ khi sửa) | PO duyệt nội dung | không lộ PRIVATE_U1 cho U2 | F-08: toàn văn; F-11: chưa xác minh toàn văn |
| RRI-08 | F-13; quy-tac T-06 | CON-04 | chưa | không hồi sinh tài khoản hay dữ liệu đã xóa | PO | không tái tạo tài khoản | chưa xác minh toàn văn (F-13) |
| RRI-09 | F-07 ĐK 3; quy-tac T-08 | quy-tac mục 2 | không | S1 giữ "đang cách ly" | người rà độc lập: chưa có người | không dùng AI làm người rà | toàn văn |
| RRI-10 | quy-tac T-09; RC-02, RC-13 | không | `kiem-du-lieu/kiem_bo02.py` có đối chứng âm (H2-05 đổi sai thì báo LECH) cho **dữ liệu kiểm thử**; hồi quy phần mềm vẫn NOT RUN | không dùng kết quả CAT làm oracle | Dev; người rà độc lập: chưa có người | không đổi đáp án để khớp | toàn văn |
| RRI-11 | F-06 ĐK 25; quy-tac T-03 | F-06 ĐK 7, 25 | nhãn lượt cũ chưa có (T-03) | F-07 ĐK 32 | PO | không xóa lượt cũ | toàn văn |
| RRI-12 | RS-05; RC-09; F-08 ĐK 28 | F-08 ĐK 28 (hai nguồn độc lập, hai web cùng động cơ không tính) | mẫu bằng chứng Astrodienst mục 5 "mức độc lập" | không công nhận Golden | người giữ Golden: chưa có người | không đếm hai web cùng engine | F-08: toàn văn; RS-05: chưa xác minh toàn văn |
| RRI-13 | RC-11 | nguyên nhân gốc mục 4 (loại truy vấn gộp lệch thời điểm) | R20-N2: chỉ 4 mốc JPL đã kiểm | không dùng số từ phản hồi lệch | người mở nguồn: chưa có người | không điền số | toàn văn |
| RRI-14 | `quarantine-map.md`; RC-13 | 30 trực tiếp + 21 gián tiếp theo ID | đếm lại tệp nhắc mã (R-21) | không dùng số cách ly | người giữ pack: chưa có người | không xóa mã dữ liệu | toàn văn |

**Ghi nhận khi lập bảng:** (1) RR11-22 xếp "Đã đủ" ở R11.1 chỉ đúng cho phần chính; ca đối chứng phụ thuộc Q11 (không sửa phân loại cũ, ghi ở đây). (2) RR11-04 xếp "Thiếu một phần" nhưng vế "phân biệt lý do" đã có ở F-07 ĐK 32; phần còn thiếu thực là nhãn cho câu trả lời AI đã lưu (T-03). (3) Các dòng dẫn F-02, F-04, F-10..F-14 chưa xác minh toàn văn vì tệp đang được tác tử khác sửa trong cùng vòng; cần rà lại khi các tệp đó ổn định.

### Cập nhật liên kết 2026-12-22 (Review 12; các bảng trên giữ làm lịch sử)

| Mã | Thay đổi | Trạng thái |
|---|---|---|
| RR11-01, RR11-18, T-01 | F-08 bản 5: ĐK 37–40, thêm ĐK 43 (người dùng sửa dữ liệu khi CAT đang xác minh) | Đ, chờ Q13 |
| RR11-02, T-02, RRI-03 | F-08 ĐK 42: truy vết theo mã và số lượng, ba mức phụ thuộc | Đ, chờ Q13 |
| RR11-06 | quy-tac DX-01 và mục 12; F-07 ĐK 39. Phần F-11, F-12 chưa áp | Đ, chờ Q14; vai chưa có người |
| RR11-21 | quy-tac DX-02 viết lại; F-07 ĐK 38. F-06 ĐK 35 do chủ trì F-06 chỉnh | Đ, chờ Q14 |
| RR11-22 | F-07 bản 9 chỉ còn quy tắc Q11 trong thân; kb-004 thuộc loại DMA-5 của danh mục đề xuất | Đ, chờ Q11 |
| RRI-13, R20-N2 | bốn mốc Mặt Trời có dòng raw JPL; bốn mốc còn lại chỉ có số một lượt đọc | bằng chứng còn thiếu raw |

| RR11-15, T-08 | F-07 bản 9 xếp lại ĐK 36: vế "PO kiêm người nhập không ký vị trí người rà" nay là 36(d) (bản 8: 36(c)); việc cần người khác rà nay là 36(c) | Đ, chỉ đổi dẫn chiếu |

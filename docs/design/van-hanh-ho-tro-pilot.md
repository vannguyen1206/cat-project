# Vận hành hỗ trợ pilot và mời người chuyên môn (đề xuất, chờ PO)

**Bản nháp 2026-12-21** (cập nhật Review 12: thêm mục 4; MD5 trước sửa `8d0bb0cb78137f4da95f0d41a01c744f`). Theo Review 10 Phần II nhóm 3 và 5. **Agent không bổ nhiệm ai, không tạo hotline/mailbox, không ghi ai đã đồng ý.** Chỉ liệt kê vai cần có và điều kiện. Chưa có người thì ghi "chưa thể vận hành".

## 1. Vai cần PO chỉ định (chưa có tên)
| Vai | Việc | Điều kiện đóng | Hiện trạng |
|---|---|---|---|
| Người trực hỗ trợ chính | nhận yêu cầu hỗ trợ (#35 ca 3, phản ánh dịch vụ, hỏi khóa tài khoản) trong giờ làm việc | PO ghi tên, kênh nhận, lịch trực | chưa có |
| Người thay thế | thay khi vắng, hoặc khi người trực là bên liên quan | PO ghi tên | chưa có |
| Người rà phân loại | rà hành chính F-07 ĐK 36(c) (bản 9; không thay xác nhận chuyên môn) | PO chỉ định (có thể là PO nếu không kiêm người nhập) | chưa có |
| Người rà chuyên môn B | chiêm tinh / thần số học tiếng Việt theo phương pháp | xem mục 3 | chưa có |
| Người rà chuyên môn C | tâm lý / an toàn theo thị trường Việt Nam | xem mục 3 | chưa có |
| Người giữ dữ liệu chuẩn (Golden) | mở nguồn gốc, chốt dung sai, kiểm A2-001 | xem errata | chưa có |

## 2. Hỗ trợ thủ công (hướng PO đề nghị)
- Mục tiêu phản hồi **1 ngày làm việc** là mục tiêu vận hành **sau khi** PO bố trí người; không bảo đảm khôi phục tài khoản trong 1 ngày; không cam kết công khai.
- #35 ca 3 giữ [B]. Dev trình: phương án chứng minh chính chủ, chống lạm dụng liên tiếp, thu hồi quyền truy cập không an toàn, xử lý tài khoản bị hạn chế, đường xóa dữ liệu. Không dựa họ tên, ngày sinh, lá số, Tâm sự, mật khẩu qua email/chat. Chưa có giải pháp an toàn thì **chưa mở đăng ký thật** (không chặn giao các AC độc lập bằng dữ liệu giả).
- Một admin duy nhất: nếu quá hạn chưa ai nhận hoặc admin là bên liên quan, ghi "chưa thể vận hành"; không cho người liên quan tự kết luận.

## 3. Danh sách mời người chuyên môn (nhiệm vụ, không phải lời mời đã gửi)
| Việc | Tiêu chí tối thiểu | Hồ sơ bằng chứng cần thu | Phạm vi nhận xét |
|---|---|---|---|
| Rà B chiêm tinh | hành nghề hoặc giảng dạy chiêm tinh phương Tây; hiểu Whole Sign và Equal | mô tả kinh nghiệm, nguồn tham chiếu, ngày rà, phiên bản | quy ước, diễn giải, giới hạn, nhãn "truyền thống" |
| Rà B thần số học | hiểu Pythagoras, số kép 11/22/33, tên tiếng Việt (Y, Đ, dấu) | như trên | quy tắc giảm, quy ước tên, oracle |
| Rà C tâm lý/an toàn | tâm lý lâm sàng hoặc tư vấn; hiểu hỗ trợ khẩn cấp ở Việt Nam | như trên, danh mục hỗ trợ đã kiểm | không chẩn đoán, không dự đoán chắc chắn, chữ hỗ trợ |
| Dữ liệu thiên văn | có thể chạy bộ tính độc lập (không cùng ephemeris) | raw output, tham số, phiên bản | dung sai, apparent/geometric, A2-001 |
| Luật sư Việt Nam | thương mại điện tử, dữ liệu cá nhân, người tiêu dùng | ý kiến văn bản | câu hỏi trong RS-06 mục 3 |
Không ghi tên, không ghi đã đồng ý. Không chờ các người này để Dev đánh giá nhóm độc lập bằng dữ liệu giả.

## 4. Bổ sung Review 12: một cửa tiếp nhận, mức xử lý, giao ca (đề xuất, chờ PO)
Nguồn: `changes/lich-su-review/CAT_Prompt_hop_nhat_sau_Review_11.md` mục 5.1, 5.2, Q06, Q07, ca 11, 13. **Agent không bổ nhiệm ai, không tạo kênh, không hứa hỗ trợ 24/7.** Mọi mức và mốc dưới đây là **đề xuất**; mục tiêu phản hồi đầu chỉ có hiệu lực sau khi PO bố trí người và lịch trực.

**4.1 Luồng chung.** Báo vấn đề hoặc hệ thống phát hiện → cấp mã, nhận diện việc trùng → nếu có nguy cơ tiếp diễn thì hạn chế ngay phần bị ảnh hưởng → giao người trực đủ thẩm quyền → nếu xung đột hoặc vắng mặt thì chuyển người thay, **giữ mốc ban đầu** → đánh giá bằng chứng tối thiểu → thiếu thì nêu việc còn thiếu và mốc cập nhật → đủ thì khắc phục và báo kết quả → còn nghĩa vụ liên quan thì quay lại → đóng có lý do, vẫn cho báo bằng chứng mới. Một lỗi có thể sinh hai việc liên kết (ví dụ gửi nhầm: việc giao lại và sự cố riêng tư), mỗi việc có người phụ trách, hạn và kết luận riêng; gửi đúng không tự đóng sự cố riêng tư (ca 11). Người báo thấy mã, trạng thái dễ hiểu, việc họ cần làm và lần cập nhật kế tiếp; không thấy xử phạt hay dữ liệu riêng của người khác.

**4.2 Ba mức (đề xuất).**
| Mức | Ví dụ | Việc ngay | Người chịu trách nhiệm | Điều kiện đóng |
|---|---|---|---|---|
| Khẩn | Lộ dữ liệu, gửi nhầm, kết quả tính sai diện rộng | Hạn chế truy cập hoặc cách ly ngay; báo PO; chuyển đúng người xác minh; thiếu người thay thì **dừng nhận mới phần bị ảnh hưởng** | Người trực (chưa có tên) | Đã kiểm soát phạm vi, xử lý ảnh hưởng, thông báo và kiểm lại; có quyết định về phần chưa khắc phục được |
| Cao | Nợ bài, đòi cọc hoặc tiền trong pilot, tài khoản bị khóa cần xóa dữ liệu, chuyên gia ngưng khi còn lịch | Nhận và phân tuyến; mục tiêu phản hồi đầu **1 ngày làm việc** khi đã có lịch trực | Người trực (chưa có tên) | Có kết quả, căn cứ và thông báo; nêu rõ việc liên kết chưa xong |
| Thường | Hỏi cách dùng, góp ý | Hướng dẫn tự phục vụ; chưa giải quyết thì chuyển người trực | Người trực | Có câu trả lời và lối tiếp tục |

**4.3 Giao ca và mốc 48 giờ.** Mỗi ca trực kiểm: việc chưa có chủ, việc tới hạn, việc có nguy cơ quá 48 giờ (REQ-50d) **kể cả cuối tuần**, thư lỗi, quyền cần thu hồi. Người giao ca chỉ bàn giao mã, trạng thái, hạn, hành động tiếp theo và giới hạn truy cập (không chép nội dung riêng); người nhận xác nhận tiếp quản. Nếu không bảo đảm mốc 48 giờ liên tục thì **ngừng nhận lịch mới trước khoảng trống trực**. Không quảng bá hỗ trợ 24/7 khi chưa có năng lực. Chưa có người tiếp nhận phản ánh thì không mở lịch mới (F-10 ĐK 26).

**4.4 Phân quyền.** PO quyết chính sách và phân công. Điều phối xử lý trạng thái, không đọc bài tư vấn, không tự kết luận chuyên môn, **không nhận lịch thay chuyên gia**, không xác nhận tiền thủ công, không hoàn tiền, không ép tạo lịch (F-11 ĐK 34, 52; hàng việc A1, "Chờ phân công" kèm mốc chuyển cấp; cập nhật 22/12/2026). Người rà phân loại không kiêm người sửa khi cần độc lập. Người bị phản ánh không tự kết luận: quản trị viên là bên bị phản ánh thì chuyển người thay, chưa có thì giữ chờ có kiểm soát, báo PO, ghi "chưa thể vận hành" (ca 13; F-12 ĐK 21).

**4.5 Mở đăng ký thật và người mất truy cập (Q07).** Chỉ mở đăng ký thật khi có kênh, lịch trực, người chính và người thay (PO ghi tên). Người mất cả email và liên kết vẫn báo được vấn đề: ghi nhận tối thiểu, cấp mã trung tính, không xác nhận tài khoản tồn tại, chưa cấp quyền nếu chưa chứng minh được chính chủ; không xác minh bằng ngày sinh, lá số, Tâm sự hay mật khẩu qua chat (F-13 ĐK 20). Không hứa khôi phục trong ngày. #35 ca 3 vẫn bị chặn.

**4.6 Hiện trạng.** Người trực chính, người thay, kênh nhận, lịch trực: **chưa có**. Do đó mọi dòng ở 4.2–4.5 là thiết kế chờ người; trạng thái vận hành hiện là "chưa thể vận hành", không chặn Dev đánh giá bằng dữ liệu giả.

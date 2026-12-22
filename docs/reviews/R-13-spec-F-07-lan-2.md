# R-13 · Rà soát độc lập lần 2: F-07 (sau sửa R-12)

Người rà: AI độc lập (không phải người). Chỉ đọc, chỉ ghi tệp báo cáo này. Ngày 2026-12-21.
Phạm vi: `features/F-07*.md`, `design/knowledge-management-model.md`, `changes/CH-05*.md`, F-06 ĐK 27, F-12 ĐK 12(d), đối chiếu `changes/lich-su-review/CAT_Review_08_Closure_and_Data.md` (Q5, CAT-R8-01..04) và R-12.

## Kết luận: ĐƯỢC
0 Nghiêm trọng, 0 Nặng, 6 Nhẹ. Cả 8 phát hiện Nặng của R-12 đã được xử lý đủ. Không thấy mâu thuẫn mới ở mức Nặng.

## Đối chiếu R12-01..08
- **R12-01 (hủy duyệt bị cổng chặn): ĐÃ GIẢI QUYẾT.** Cách hoạt động bước 2: "Hủy duyệt và thu hồi không bị cổng chặn, luôn làm được và có hiệu lực ngay". ĐK 2: "Hủy duyệt, thu hồi, ngừng dùng không qua cổng (không được chặn việc rút bài khi thiếu nguồn hoặc mất xác nhận), có hiệu lực ngay ở yêu cầu kế tiếp". Cổng chỉ áp cho đường dẫn tới công bố. Khớp ĐK 3 ("Hủy duyệt = đưa về nháp với lý do").
- **R12-02 (ĐK 24): ĐÃ GIẢI QUYẾT.** "ngừng ngay cho đúng mục đích bị mất quyền ... ngay ở yêu cầu kế tiếp, còn mục đích vẫn được phép tiếp tục; trạng thái 'cần rà' chỉ là nhãn nội bộ của quản trị ... bài không tự duyệt lại". Khớp model §4 (trạng thái công việc rà riêng).
- **R12-03 (né cổng B/C qua nhóm): ĐÃ GIẢI QUYẾT.** ĐK 3: bài mới gán nhóm kèm lý do; nội dung quy tắc/tính toán/diễn giải/tâm lý/an toàn không được gán A; v2 thêm nội dung B/C mà vẫn gán A cần người khác rà; dùng lại xác nhận cũ khi "chỉ sửa trình bày" cần người rà (không phải người sửa) xác nhận. Phần còn lại là giới hạn tự khai, xem R13-05 (Nhẹ).
- **R12-04 (tự ghi xác nhận): ĐÃ GIẢI QUYẾT.** ĐK 3 "Xác nhận chuyên môn hợp lệ": người xác nhận khác người nhập và khác người bấm duyệt, bằng chứng không rỗng, bộ môn, phương pháp, đúng phiên bản; "thiếu một mục thì không tính". Ca 22 vẫn chặn "chờ 24 giờ".
- **R12-05 (điều kiện riêng B, C): ĐÃ GIẢI QUYẾT.** ĐK 3 "Điều kiện riêng": B gắn nhãn "quy ước/diễn giải truyền thống"; C cần người rà có chuyên môn tâm lý/an toàn, nội dung khẩn cấp theo thị trường Việt Nam, không chẩn đoán, không dự đoán chắc chắn.
- **R12-06 (trích dẫn, có điều kiện, kb-004): ĐÃ GIẢI QUYẾT.** ĐK 23 định nghĩa bốn mục đích; "trích dẫn: không" = không hiện đoạn trích nguyên văn, vẫn hiện tên nguồn; "có điều kiện" không duyệt được tới khi điều kiện được ghi và người duyệt xác nhận. ĐK 14 khớp. Ví dụ kb-004 nay nhất quán với F-01.
- **R12-07 (F-12 ĐK 12(d)): ĐÃ GIẢI QUYẾT.** F-12 ĐK 12: "(d) là [B]: phụ thuộc cách 'xác minh tài khoản' của F-02 ĐK 47 (#35 còn mở, BLOCKED_DECISION)". F-02 ĐK 47 vẫn mở. Điều khoản "mở CH phương án email trung tính" (Q3) không được ghi trong F-12 nhưng không còn là điều kiện chặn.
- **R12-08 (vai): ĐÃ GIẢI QUYẾT ở mức đủ dùng.** ĐK 0 định nghĩa ba vai (quản trị viên, người rà chuyên môn, người rà phân loại) và nêu không thêm vai hệ thống; model KB-P02b/P03a/P04b dẫn "vai F-07 ĐK 0"; ĐK 25 dùng đúng "người rà phân loại". Còn sót nhỏ ở R13-03, R13-06.

## Kiểm mâu thuẫn mới
- ĐK 3, ĐK 25, ĐK 0 nhất quán: B/C→A và bỏ yêu cầu xác nhận cần người rà phân loại; chưa có người thì giữ nháp.
- Hủy duyệt ở bước 2 và ĐK 2 và ĐK 3 không mâu thuẫn (về nháp, có lý do, không qua cổng). "Đổi A → B/C sau duyệt: về nháp" cũng phù hợp.
- Pilot một quản trị viên khả thi theo đúng ý định: tự duyệt biên tập nhóm A; B/C cần người ngoài được ghi tên, quản trị viên chỉ ghi lại (ĐK 3), nên không tự xác nhận. Không mâu thuẫn với ví dụ kb-003, ca 22.
- F06 ĐK 27 đã đánh lại số, không trùng; không thấy mã F07-xx trùng nhau hay tham chiếu chéo sai ở tệp khác.

## Phát hiện Nhẹ
- **R13-01 · Nhẹ** · Cách hoạt động bước 2 viết rối: sau "có hiệu lực ngay" còn dấu hai chấm rồi liệt kê "nguồn, quyền theo mục đích, bộ môn, ... xác nhận chuyên môn khi nhóm B/C. Thiếu mục nào thì chặn", đọc như danh sách này áp cho hủy duyệt. Tách thành hai câu: cổng (liệt kê, chặn công bố) và hủy duyệt/thu hồi (không qua cổng).
- **R13-02 · Nhẹ** · Dải mã ca kiểm không theo kịp nội dung: ĐK 3 gom ít nhất 8 hành vi (xác nhận hợp lệ, gán nhóm, dùng lại xác nhận, nhãn B, điều kiện C, đổi nhóm, hủy duyệt, từ hai người) vào F07-3a..3f; ĐK 24 có sáu hành vi trong F07-24a..24c; ĐK 14 (nay gồm "có điều kiện") chỉ 14a, 14b; ĐK 10 có năm mục kiểm nhưng ghi 10a..10d (còn từ R12-16). Mở rộng dải hoặc liệt kê rõ mỗi mã kiểm gì; thêm ca tường minh "hủy duyệt khi nguồn đã mất quyền vẫn làm được" và "rút riêng quyền AI, quyền đọc còn".
- **R13-03 · Nhẹ** · Tên vai lệch nhau: F-07 "Ranh giới", bảng và ví dụ dùng "người xác nhận chuyên môn"; ĐK 0 và ĐK 3 dùng "người rà chuyên môn"; ĐK 3 phần dùng lại xác nhận chỉ nói "người rà" (không nói rà chuyên môn hay rà phân loại). Thống nhất một tên và nói rõ. "Quyết định cần PO" nêu "ai là người rà chuyên môn đầu tiên" nhưng không nêu "người rà phân loại" (ĐK 0 ghi PO chọn [Đ]); thêm vào. CH-05 cũng chưa nêu hai vai này, chỉ cần một dòng nói không thêm vai hệ thống.
- **R13-04 · Nhẹ** · ĐK 3: "không chẩn đoán, không dự đoán chắc chắn [Đ]" gắn [Đ], trong khi Q5 của PO nói thẳng "Không công bố chẩn đoán hay dự đoán chắc chắn". Bỏ [Đ] cho phần này (có thể giữ [Đ] ở phần chi tiết thị trường). ĐK 25 dùng "'Có → Không'" mà không định nghĩa (ý là bỏ yêu cầu xác nhận); viết rõ.
- **R13-05 · Nhẹ** · Việc gán nhóm và phát hiện "v2 thêm nội dung B/C" dựa vào tự khai của quản trị viên (hệ thống không quét nội dung, ĐK 10). Đây là giới hạn chấp nhận được ở pilot nhưng nên ghi thành một dòng giới hạn đã biết cho PO, kèm việc ghi người ghi lại xác nhận ngoài ("người ghi" và "người xác nhận" cùng lưu) vào nhật ký, vì ĐK 3 chưa nói lưu cả hai.
- **R13-06 · Nhẹ** · Model §4 hàng KB-P03b ghi "Duyệt biên tập: kiểm điều kiện, không tự duyệt" gây hiểu nhầm so với pilot cho phép tự duyệt biên tập nhóm A; sửa thành "không tự duyệt nhóm B/C; tự duyệt biên tập chỉ nhóm A theo Q5". F-07 vẫn ghi "Chưa rà soát lại; Rà soát bản 5 (chưa)" ở checklist: cập nhật khi chốt R-13.

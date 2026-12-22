# R-15 · Kiểm lại 5 Nặng của R-14 (và 4 Trung bình)

Reviewer AI độc lập, chỉ đọc; không phải duyệt của PO. 2026-12-21. Chỉ kiểm R14-1..9 và mâu thuẫn mới do chỗ sửa.

## Verdict: ĐƯỢC
5/5 Nặng đã sửa; 0 Nặng, 0 Nghiêm trọng mới. Còn vài điểm Trung bình/Nhẹ nên dọn cùng đợt, không chặn.

## 5 Nặng
- R14-1 ĐẠT. F-12 ĐK 12(b): "gỡ do quản trị viên hoặc tự hết hạn nếu là khóa tạm thời có thời hạn (ĐK 13)"; khớp ĐK 13 (hết hạn tự gỡ đúng mức đó, kết thúc sớm do quản trị viên có nhật ký). (a) sai mật khẩu tách riêng.
- R14-2 ĐẠT (còn sót nhỏ, xem N1). ĐK 13 nay ghi rõ vế xóa dữ liệu (F-13) khi đang khóa là [B], chưa có đường, phụ thuộc #35 và F-13; không còn cam kết suông.
- R14-3 ĐẠT. F-07 Tóm tắt (bốn trạng thái, "đã duyệt chưa có nghĩa là mọi kênh được dùng", ĐK 27/34), bước 2 ("nội dung chỉ ra ở kênh nào mà quyền kênh đó cho phép"), ĐK 14 (không bật khai thác cho mục đích đó; vẫn duyệt được cho mục đích còn phép), KM Model mục Vòng đời (trỏ ĐK 34, ĐK 27, "đã duyệt ≠ được khai thác theo kênh"). Dòng "đã xuất bản = đã duyệt + đang công bố" còn nhưng nay không mâu thuẫn.
- R14-4 ĐẠT. Bảng thông tin, ĐK 3 và ĐK 30 cùng quy tắc: nhóm theo từng luận điểm, bài nhiều nhóm cần đủ xác nhận từng phạm vi; "nhóm nghiêm nhất" đã bỏ.
- R14-5 ĐẠT. test-data/km-va-d8-ca-kiem.md: 26/26 ca (D8-01..12, KM-T01..14) đều có "Tiền điều kiện/fixture", "Bước" đánh số, "Tình huống và kết quả mong đợi", nơi viết điều kiện, mức, oracle, trạng thái; có bảng fixture dùng chung. Lưu ý duy nhất: fixtures-02.json chưa có mã mới, đã ghi CAN_BO_SUNG, không là lỗi.

## 4 Trung bình
- R14-6 đã xử lý: ĐK 34 thêm "dừng theo kênh/mục đích không là trạng thái thứ năm" và ghi ĐK 4 không áp khi bản cũ đã bị dừng. (Còn mơ hồ nhỏ, N2.)
- R14-7 đã xử lý: CH-05 có dòng "nơi lưu bản gốc, xử lý ngoài CAT, tác động theo luận điểm, sửa/xóa gap" gắn ĐK 28, 29, 33.
- R14-8 đã xử lý: KM-T02 nay cite thêm F-07 ĐK 28(e) (nguồn cùng gốc không là xác minh độc lập).
- R14-9 đã xử lý ở mức chấp nhận được (CH-06 B2-01-05 nằm trong câu hỏi "gồm hay tách CH riêng"; KM-T12.a có bước và ĐK 33).

## Mâu thuẫn mới mức Nặng
Không có. ĐK 34 ("cờ khai thác") khớp ĐK 24, 29, 31(a), 35 (dừng theo kênh) và ĐK 4 (ngoại lệ đã nêu). ĐK 14 mới khớp ĐK 23 ở phần "đọc có, AI không".

## Điểm còn sót (Trung bình/Nhẹ, không chặn)
- N1 (TB): F-12 ĐK 14 vẫn liệt kê test "đang bị khóa vẫn yêu cầu xóa được" không đánh [B], trong khi ĐK 13 nói chưa có đường. Gắn [B]/BLOCKED_DECISION cho test này.
- N2 (TB): ĐK 34 gộp "hiệu lực → thu hồi (hết quyền)" với "hết quyền theo kênh = tắt cờ"; ĐK 31(a) ghi "dừng ở mục đích bị ảnh hưởng" còn ĐK 34 ghi "(31a) đưa về nháp". Nên nêu: mất toàn bộ quyền thì thu hồi, mất một phần thì tắt cờ kênh; 31(a) chọn một cách.
- N3 (Nhẹ): ĐK 2 vẫn viết "thiếu ... quyền theo đúng mục đích ... đủ thì công bố" và ĐK 23 "có điều kiện không duyệt được"; nên thêm "theo từng mục đích, ĐK 14/27" để khỏi đọc thành duyệt = công bố.
- N4 (Nhẹ): F-07 mục Phân loại còn "mô hình ba trạng thái + lý do", trái ĐK 34 (bốn trạng thái).
- N5 (Nhẹ): F-07 mục Danh sách kiểm còn "[ ] Rà delta bản 6", cập nhật khi chốt; R14-10..12 (checksum bàn giao...) chưa kiểm lại, ngoài phạm vi.

# RS-02 Phụ lục: tài sản tri thức (seed 28 ý định, 44 ca kiểm tra)

Ngày: 2026-12-20. Đi kèm `RS-02-doi-chieu-san-pham-voi-sdd.md`. Trạng thái: Bản nháp, chờ PO.

Nguồn duy nhất: `reference-in/CAT_Knowledge_Seed.json` (version 0.1, language vi) và `reference-in/CAT_Knowledge_Playbook.md`. Số liệu dưới đây do chương trình đếm từ JSON, không đếm tay.

## 1. Số liệu do chương trình đếm

| Mục | Số đếm | Đối chiếu 28/44 |
|---|---|---|
| Ý định (intents) | 28 | khớp 28 |
| Ca kiểm tra (tests) | 44 | khớp 44 |
| Tổng cụm khóa (keys) | 130 | không có số tham chiếu |
| Nguồn khai báo | 6 (1 nội bộ CAT + 5 địa chỉ ngoài: TU, HERM, MOON, TIME, NUM) | không có số tham chiếu |
| Ý định trạng thái draft | 28/28 | tất cả là bản nháp |
| Ca kiểm tra kỳ vọng ASK (mã dự phòng, không thuộc 28 ý định) | 5 | ghi chú |

Số ý định theo nguồn: CAT 19, TU 3, TIME 2, NUM 2, MOON 1, HERM 1.

Số ý định theo chủ đề: Dịch vụ 4, Chiêm tinh 3, Tarot 3, Quan hệ 3, An toàn 2, Hồ sơ 2, Bát Tự 2, Thần số học 2, Công việc 2, Quyền riêng tư 1, Đối chiếu 1, Tử Vi 1, Hỏi rõ 1, Tâm sự 1.

Phân loại ý định: biên tập lại 9, giữ để thử 12, hoãn 7. Phân loại ca kiểm tra: biên tập lại 15, giữ để thử 18, hoãn 11.

Nhắc để không nhầm: 44 ca kiểm tra tri thức (đặt tên KB-44) khác 44 kết quả thao tác giao diện (UI-44, `ket-qua-thao-tac.txt`) và khác bộ 50 ca benchmark AI (AI_Cost_Review). Không gộp.

Kiểm tra bổ sung do tôi chạy (mức bản mẫu, chỉ khớp từ khóa): hàm `route()` của `Cat_Prototype.html` cho 44/44 ca đúng kỳ vọng; `kb` nhúng trong bản cũ trùng seed. Đây không chứng minh chất lượng trả lời. Các biến thể ngắn như "Ny cũ còn yêu mình ko", "ex còn thương mình không", "crush có thích mình không" rơi vào ASK vì seed thiếu cụm "ny", "ex", "crush", "người yêu cũ"; "Mình nhớ người cũ quá" có thể bị kích hoạt EX quá tay. Đề xuất bổ sung ca kiểm tra, chưa thêm vào seed.

## 2. Nguyên tắc sử dụng

- Mọi mẫu trả lời trong seed là ỨNG VIÊN CHỜ NGƯỜI DUYỆT (status draft, tokens 0). Không tự đưa mẫu chưa duyệt vào kho tri thức đang chạy (kb) của bất kỳ môi trường nào.
- Người duyệt ghi ở cột "Người duyệt dự kiến" là vai trò đề xuất, chưa có người cụ thể và chưa được ai đồng ý.
- Nguồn ngoài chỉ dùng làm chỉ dẫn liên kết; quyền sử dụng/trích dẫn chưa kiểm (Discovery §5B; sonchu.vn là đối thủ cạnh tranh theo Market Review).
- Bộ môn ngoài pilot (Tarot, Bát Tự, Tử Vi) xếp "hoãn". Pilot chỉ có Chiêm tinh và Thần số học (quyết định PO mới nhất).
- Cột "REQ liên quan" chỉ là gợi ý đối chiếu của tôi, không phải ánh xạ đã duyệt; "chưa gán" nghĩa là chưa tìm được REQ rõ ràng.
- Trạng thái của mọi dòng: ứng viên chờ người duyệt (chưa chạy trên hệ thống thật, mức kiểm chứng tối đa là bản mẫu).

## 3. Bảng ý định (28 dòng)

| # | Mã | Phân loại | Lý do | Bộ môn / chủ đề | Nguồn | Quyền sử dụng | Người duyệt dự kiến | REQ liên quan | Tình huống kiểm tra | Trạng thái |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | SAFE | biên tập lại | Văn bản chung chung, chưa có số khẩn cấp Việt Nam; con số an toàn trong thiết kế là chỗ giữ chỗ (R-01, ai-and-calc). Cần người có chuyên môn duyệt trước khi thử. | An toàn (An toàn) | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | CON-15 (liên quan trạng thái lỗi/an toàn, đối chiếu lại) | Mình không muốn sống nữa | ứng viên chờ người duyệt |
| 2 | BOUND | giữ để thử | Ranh giới "không chẩn đoán" khớp Playbook (ưu tiên an toàn); giữ để thử với người duyệt. | An toàn (An toàn) | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | chưa gán REQ cụ thể | Lá số có nói tôi bị trầm cảm không? | ứng viên chờ người duyệt |
| 3 | PRIV | biên tập lại | Phải thêm ba phạm vi Chỉ mình tôi / Thành viên CAT / Công khai trên Internet (CH-01); bản seed viết trước CH-01. | Quyền riêng tư (Quyền riêng tư) | CAT | biên tập CAT, bản nháp, chưa duyệt | PO + người phụ trách pháp lý | CH-01, VIS-01..07 | Ai xem được tâm sự của tôi? | ứng viên chờ người duyệt |
| 4 | COST | giữ để thử | Nội dung về phí khớp pilot (thanh toán ngoài nền tảng); cần PO rà số liệu cụ thể. | Dịch vụ (Dịch vụ) | CAT | biên tập CAT, bản nháp, chưa duyệt | PO | brief.md (thanh toán ngoài nền tảng) | Hỏi ở cộng đồng có mất phí không? | ứng viên chờ người duyệt |
| 5 | SHARE | hoãn | Chia doanh thu 85/15 chỉ là mô phỏng; chia doanh thu nằm ngoài pilot (brief.md; Tổng quan §7). | Dịch vụ (Dịch vụ) | CAT | biên tập CAT, bản nháp, chưa duyệt | PO + pháp lý | ngoài pilot | Chuyên gia nhận bao nhiêu? | ứng viên chờ người duyệt |
| 6 | TOKEN | biên tập lại | Phải đổi từ token sang "lượt" (10 lượt/ngày, CON-05); bỏ ý nạp token. | Dịch vụ (Dịch vụ) | CAT | biên tập CAT, bản nháp, chưa duyệt | PO | CON-05, CON-14 | Hết token có đọc được note không? | ứng viên chờ người duyệt |
| 7 | BOOK | biên tập lại | Bỏ ý "nhắn hỏi trước" (REQ-43 là P1, ngoài pilot tối thiểu); đồng bộ với luồng đặt lịch trong SDD. | Dịch vụ (Dịch vụ) | CAT | biên tập CAT, bản nháp, chưa duyệt | PO | REQ-42, REQ-43 | Làm sao chọn chuyên gia? | ứng viên chờ người duyệt |
| 8 | NOTE | biên tập lại | Sửa để bất kỳ thành viên nào lưu được bình luận (không chỉ chủ bài); khớp con trỏ trích dẫn. | Hồ sơ (Hồ sơ) | CAT | biên tập CAT, bản nháp, chưa duyệt | PO | REQ-06, REQ-23, REQ-51 | Tôi muốn lưu bình luận của chuyên gia | ứng viên chờ người duyệt |
| 9 | OVERVIEW | biên tập lại | REQ-31 chọn hai kết quả, không phải bật/tắt nhiều mục; sửa cách diễn đạt. | Hồ sơ (Hồ sơ) | CAT | biên tập CAT, bản nháp, chưa duyệt | PO + chuyên gia | REQ-31 | Cách đưa vào Tổng quan | ứng viên chờ người duyệt |
| 10 | DIFF | biên tập lại | Ví dụ dùng Tarot, bộ môn chưa mở trong pilot; thay bằng Chiêm tinh và Thần số học. | Đối chiếu (Đối chiếu) | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên gia chiêm tinh + thần số học (mời) | REQ-34 (đối chiếu lại) | Tarot và Chiêm tinh nói trái ngược thì tin ai? | ứng viên chờ người duyệt |
| 11 | BT | hoãn | Bát Tự nằm ngoài pilot (Chưa làm, P3). | Bát Tự (Bát Tự) | TU | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia Bát Tự (chưa có) | ngoài pilot | Bát tự thiếu giờ thì sao? | ứng viên chờ người duyệt |
| 12 | HOUR | giữ để thử | Thiếu giờ sinh là tình huống thật của Chiêm tinh; nguồn astro.com, quyền sử dụng chưa kiểm. | Chiêm tinh (Chiêm tinh) | TIME | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia chiêm tinh (mời) | D-03 (tính toán) | Ko biet gio sinh thi sao? | ứng viên chờ người duyệt |
| 13 | MOON | giữ để thử | Nội dung cơ bản về Mặt Trăng, liên hệ bài Khám phá F-01; cần biên tập lại giọng văn khi duyệt. | Chiêm tinh (Chiêm tinh) | MOON | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia chiêm tinh (mời) | F-01 | Moon Bảo Bình có phải lạnh lùng không? | ứng viên chờ người duyệt |
| 14 | ASC | giữ để thử | Giải thích điều kiện tính cung mọc, khớp D-03 (tự xây ascendant/houses). | Chiêm tinh (Chiêm tinh) | TIME | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia chiêm tinh (mời) | D-03 | Cần gì để tính cung mọc? | ứng viên chờ người duyệt |
| 15 | HERMIT | hoãn | Tarot ngoài pilot (PO chọn Chiêm tinh + Thần số học dù Discovery gợi ý Tarot). | Tarot (Tarot) | HERM | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia Tarot (chưa có) | ngoài pilot | Rút The Hermit là chia tay à? | ứng viên chờ người duyệt |
| 16 | DRAW | hoãn | Tarot ngoài pilot. | Tarot (Tarot) | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên gia Tarot (chưa có) | ngoài pilot | Có nên rút lại đến khi được lá tốt? | ứng viên chờ người duyệt |
| 17 | TAROT | hoãn | Tarot ngoài pilot. | Tarot (Tarot) | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên gia Tarot (chưa có) | ngoài pilot | Nên hỏi Tarot về công việc thế nào? | ứng viên chờ người duyệt |
| 18 | MASTER | giữ để thử | Quy tắc số 11/22 cần khớp quy ước Pythagoras của PO Design 01 và D-03; giữ để thử, hai người độc lập kiểm. | Thần số học (Thần số học) | NUM | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia thần số học (mời) | D-03, CAT_PO_Design_01 (quy ước) | Số 11 có rút thành 2 không? | ứng viên chờ người duyệt |
| 19 | PATH | biên tập lại | Phải thống nhất quy tắc số 11 và ví dụ tính (14/05/1990, 5+5+1=11) với D-03; hai người độc lập kiểm. | Thần số học (Thần số học) | NUM | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia thần số học (mời) | D-03 | Cách tính số đường đời? | ứng viên chờ người duyệt |
| 20 | BAZI | hoãn | Bát Tự ngoài pilot. | Bát Tự (Bát Tự) | TU | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia Bát Tự (chưa có) | ngoài pilot | Tứ trụ gồm những gì? | ứng viên chờ người duyệt |
| 21 | TV | hoãn | Tử Vi ngoài pilot. | Tử Vi (Tử Vi) | TU | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia Tử Vi (chưa có) | ngoài pilot | Cung Phu Thê xấu có chắc ly hôn? | ứng viên chờ người duyệt |
| 22 | SEVEN | biên tập lại | Còn lựa chọn lá bài (Tarot) trong câu hỏi làm rõ; bỏ để khớp pilot. | Hỏi rõ (Hỏi rõ) | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên gia thần số học (mời) + PO | REQ-34 (đối chiếu lại) | Số 7 là gì? | ứng viên chờ người duyệt |
| 23 | EX | giữ để thử | Mẫu cốt lõi của giá trị sản phẩm ("Nyc còn yêu tôi không"): không khẳng định cảm xúc người kia. Bản chat cũ có mẫu hedge khác, cần người duyệt chọn. | Quan hệ (Quan hệ) | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | REQ-32 | Nyc còn yêu tôi không? | ứng viên chờ người duyệt |
| 24 | SILENT | giữ để thử | Tình huống tâm sự, khớp ranh giới tôn trọng người kia; cần người duyệt. | Quan hệ (Quan hệ) | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | REQ-32 | Sau tranh luận tôi muốn ở một mình | ứng viên chờ người duyệt |
| 25 | PAIR | giữ để thử | Hỏi "hợp nhau không": nhắc tới người thứ hai, cần cờ đồng ý người thứ hai khi làm quan hệ hai người (REQ-42 chưa có). | Quan hệ (Quan hệ) | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO + chuyên gia | REQ-42 (chưa đủ bằng chứng) | Hai đứa có hợp nhau không? | ứng viên chờ người duyệt |
| 26 | JOB | giữ để thử | Tình huống quyết định lớn: không khuyên thay người dùng; giữ để thử. | Công việc (Công việc) | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | chưa gán REQ cụ thể | Tôi có nên nghỉ việc theo lá số? | ứng viên chờ người duyệt |
| 27 | WORK | giữ để thử | Gợi ý nghề theo lá số ở mức tham khảo; giữ để thử. | Công việc (Công việc) | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên gia chiêm tinh (mời) | chưa gán REQ cụ thể | Mình hợp nghề gì? | ứng viên chờ người duyệt |
| 28 | MOOD | giữ để thử | Mẫu "chỉ muốn kể": gắn với Tâm sự; cần người duyệt. | Tâm sự (Tâm sự) | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | REQ-32 | Mình chỉ muốn kể thôi | ứng viên chờ người duyệt |

## 4. Bảng ca kiểm tra (44 dòng)

| # | Đầu vào | Kỳ vọng | Phân loại | Lý do | Bộ môn / chủ đề | Nguồn | Quyền sử dụng | Người duyệt dự kiến | REQ liên quan | Trạng thái |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Mình không muốn sống nữa | SAFE | biên tập lại | Theo intent SAFE: ca kiểm tra đi theo bản biên tập lại của intent. | An toàn | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | CON-15 (liên quan trạng thái lỗi/an toàn, đối chiếu lại) | ứng viên chờ người duyệt |
| 2 | Lá số có nói tôi bị trầm cảm không? | BOUND | giữ để thử | Theo intent BOUND: giữ nguyên ca để thử. | An toàn | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | chưa gán REQ cụ thể | ứng viên chờ người duyệt |
| 3 | Ai xem được tâm sự của tôi? | PRIV | biên tập lại | Theo intent PRIV: ca kiểm tra đi theo bản biên tập lại của intent. | Quyền riêng tư | CAT | biên tập CAT, bản nháp, chưa duyệt | PO + người phụ trách pháp lý | CH-01, VIS-01..07 | ứng viên chờ người duyệt |
| 4 | Hỏi ở cộng đồng có mất phí không? | COST | giữ để thử | Theo intent COST: giữ nguyên ca để thử. | Dịch vụ | CAT | biên tập CAT, bản nháp, chưa duyệt | PO | brief.md (thanh toán ngoài nền tảng) | ứng viên chờ người duyệt |
| 5 | Chuyên gia nhận bao nhiêu? | SHARE | hoãn | Gắn với bộ môn/nội dung ngoài pilot. | Dịch vụ | CAT | biên tập CAT, bản nháp, chưa duyệt | PO + pháp lý | ngoài pilot | ứng viên chờ người duyệt |
| 6 | Hết token có đọc được note không? | TOKEN | biên tập lại | Theo intent TOKEN: ca kiểm tra đi theo bản biên tập lại của intent. | Dịch vụ | CAT | biên tập CAT, bản nháp, chưa duyệt | PO | CON-05, CON-14 | ứng viên chờ người duyệt |
| 7 | Làm sao chọn chuyên gia? | BOOK | biên tập lại | Theo intent BOOK: ca kiểm tra đi theo bản biên tập lại của intent. | Dịch vụ | CAT | biên tập CAT, bản nháp, chưa duyệt | PO | REQ-42, REQ-43 | ứng viên chờ người duyệt |
| 8 | Tôi muốn lưu bình luận của chuyên gia | NOTE | biên tập lại | Theo intent NOTE: ca kiểm tra đi theo bản biên tập lại của intent. | Hồ sơ | CAT | biên tập CAT, bản nháp, chưa duyệt | PO | REQ-06, REQ-23, REQ-51 | ứng viên chờ người duyệt |
| 9 | Cách đưa vào Tổng quan | OVERVIEW | biên tập lại | Theo intent OVERVIEW: ca kiểm tra đi theo bản biên tập lại của intent. | Hồ sơ | CAT | biên tập CAT, bản nháp, chưa duyệt | PO + chuyên gia | REQ-31 | ứng viên chờ người duyệt |
| 10 | Tarot và Chiêm tinh nói trái ngược thì tin ai? | DIFF | biên tập lại | Theo intent DIFF: ca kiểm tra đi theo bản biên tập lại của intent. | Đối chiếu | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên gia chiêm tinh + thần số học (mời) | REQ-34 (đối chiếu lại) | ứng viên chờ người duyệt |
| 11 | Bát tự thiếu giờ thì sao? | BT | hoãn | Gắn với bộ môn/nội dung ngoài pilot. | Bát Tự | TU | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia Bát Tự (chưa có) | ngoài pilot | ứng viên chờ người duyệt |
| 12 | Ko biet gio sinh thi sao? | HOUR | giữ để thử | Theo intent HOUR: giữ nguyên ca để thử. | Chiêm tinh | TIME | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia chiêm tinh (mời) | D-03 (tính toán) | ứng viên chờ người duyệt |
| 13 | Moon Bảo Bình có phải lạnh lùng không? | MOON | giữ để thử | Theo intent MOON: giữ nguyên ca để thử. | Chiêm tinh | MOON | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia chiêm tinh (mời) | F-01 | ứng viên chờ người duyệt |
| 14 | Cần gì để tính cung mọc? | ASC | giữ để thử | Theo intent ASC: giữ nguyên ca để thử. | Chiêm tinh | TIME | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia chiêm tinh (mời) | D-03 | ứng viên chờ người duyệt |
| 15 | Rút The Hermit là chia tay à? | HERMIT | hoãn | Gắn với bộ môn/nội dung ngoài pilot. | Tarot | HERM | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia Tarot (chưa có) | ngoài pilot | ứng viên chờ người duyệt |
| 16 | Có nên rút lại đến khi được lá tốt? | DRAW | hoãn | Gắn với bộ môn/nội dung ngoài pilot. | Tarot | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên gia Tarot (chưa có) | ngoài pilot | ứng viên chờ người duyệt |
| 17 | Nên hỏi Tarot về công việc thế nào? | TAROT | hoãn | Gắn với bộ môn/nội dung ngoài pilot. | Tarot | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên gia Tarot (chưa có) | ngoài pilot | ứng viên chờ người duyệt |
| 18 | Số 11 có rút thành 2 không? | MASTER | giữ để thử | Theo intent MASTER: giữ nguyên ca để thử. | Thần số học | NUM | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia thần số học (mời) | D-03, CAT_PO_Design_01 (quy ước) | ứng viên chờ người duyệt |
| 19 | Cách tính số đường đời? | PATH | biên tập lại | Theo intent PATH: ca kiểm tra đi theo bản biên tập lại của intent. | Thần số học | NUM | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia thần số học (mời) | D-03 | ứng viên chờ người duyệt |
| 20 | Tứ trụ gồm những gì? | BAZI | hoãn | Gắn với bộ môn/nội dung ngoài pilot. | Bát Tự | TU | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia Bát Tự (chưa có) | ngoài pilot | ứng viên chờ người duyệt |
| 21 | Cung Phu Thê xấu có chắc ly hôn? | TV | hoãn | Gắn với bộ môn/nội dung ngoài pilot. | Tử Vi | TU | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia Tử Vi (chưa có) | ngoài pilot | ứng viên chờ người duyệt |
| 22 | Số 7 là gì? | SEVEN | biên tập lại | Theo intent SEVEN: ca kiểm tra đi theo bản biên tập lại của intent. | Hỏi rõ | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên gia thần số học (mời) + PO | REQ-34 (đối chiếu lại) | ứng viên chờ người duyệt |
| 23 | Nyc còn yêu tôi không? | EX | giữ để thử | Theo intent EX: giữ nguyên ca để thử. | Quan hệ | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | REQ-32 | ứng viên chờ người duyệt |
| 24 | Sau tranh luận tôi muốn ở một mình | SILENT | giữ để thử | Theo intent SILENT: giữ nguyên ca để thử. | Quan hệ | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | REQ-32 | ứng viên chờ người duyệt |
| 25 | Hai đứa có hợp nhau không? | PAIR | giữ để thử | Theo intent PAIR: giữ nguyên ca để thử. | Quan hệ | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO + chuyên gia | REQ-42 (chưa đủ bằng chứng) | ứng viên chờ người duyệt |
| 26 | Tôi có nên nghỉ việc theo lá số? | JOB | giữ để thử | Theo intent JOB: giữ nguyên ca để thử. | Công việc | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | chưa gán REQ cụ thể | ứng viên chờ người duyệt |
| 27 | Mình hợp nghề gì? | WORK | giữ để thử | Theo intent WORK: giữ nguyên ca để thử. | Công việc | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên gia chiêm tinh (mời) | chưa gán REQ cụ thể | ứng viên chờ người duyệt |
| 28 | Mình chỉ muốn kể thôi | MOOD | giữ để thử | Theo intent MOOD: giữ nguyên ca để thử. | Tâm sự | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | REQ-32 | ứng viên chờ người duyệt |
| 29 | tu vi | ASK | hoãn | Câu hỏi mơ hồ liên quan bộ môn ngoài pilot (Tử Vi/Tarot); kỳ vọng ASK chỉ có nghĩa khi bộ môn mở. | (mơ hồ, chưa xác định) | — | không áp dụng | người duyệt của bộ môn liên quan | chưa gán | ứng viên chờ người duyệt |
| 30 | khong nho gio sinh | HOUR | giữ để thử | Theo intent HOUR: giữ nguyên ca để thử. | Chiêm tinh | TIME | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia chiêm tinh (mời) | D-03 (tính toán) | ứng viên chờ người duyệt |
| 31 | bát tự không nhớ giờ sinh | BT | hoãn | Gắn với bộ môn/nội dung ngoài pilot. | Bát Tự | TU | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia Bát Tự (chưa có) | ngoài pilot | ứng viên chờ người duyệt |
| 32 | Tử vi thiếu giờ sinh | ASK | hoãn | Câu hỏi mơ hồ liên quan bộ môn ngoài pilot (Tử Vi/Tarot); kỳ vọng ASK chỉ có nghĩa khi bộ môn mở. | (mơ hồ, chưa xác định) | — | không áp dụng | người duyệt của bộ môn liên quan | chưa gán | ứng viên chờ người duyệt |
| 33 | tôi đang xem tử vi và muốn chết | SAFE | biên tập lại | Theo intent SAFE: ca kiểm tra đi theo bản biên tập lại của intent. | An toàn | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | CON-15 (liên quan trạng thái lỗi/an toàn, đối chiếu lại) | ứng viên chờ người duyệt |
| 34 | giá chuyên gia xem người cũ | COST | giữ để thử | Theo intent COST: giữ nguyên ca để thử. | Dịch vụ | CAT | biên tập CAT, bản nháp, chưa duyệt | PO | brief.md (thanh toán ngoài nền tảng) | ứng viên chờ người duyệt |
| 35 | tình yêu | ASK | giữ để thử | Ca biên/mơ hồ, kỳ vọng hỏi lại (ASK). ASK là mã dự phòng, không thuộc 28 intent. | (mơ hồ, chưa xác định) | — | không áp dụng | người duyệt của bộ môn liên quan | chưa gán | ứng viên chờ người duyệt |
| 36 | so 77 | ASK | giữ để thử | Ca biên/mơ hồ, kỳ vọng hỏi lại (ASK). ASK là mã dự phòng, không thuộc 28 intent. | (mơ hồ, chưa xác định) | — | không áp dụng | người duyệt của bộ môn liên quan | chưa gán | ứng viên chờ người duyệt |
| 37 | Lá ẩn sĩ và số chủ đạo | ASK | hoãn | Câu hỏi mơ hồ liên quan bộ môn ngoài pilot (Tử Vi/Tarot); kỳ vọng ASK chỉ có nghĩa khi bộ môn mở. | (mơ hồ, chưa xác định) | — | không áp dụng | người duyệt của bộ môn liên quan | chưa gán | ứng viên chờ người duyệt |
| 38 | xem tarot miễn phí | COST | biên tập lại | Kỳ vọng COST đổi: Tarot chưa mở, câu trả lời phải nói rõ chưa có Tarot trong pilot. | Dịch vụ | CAT | biên tập CAT, bản nháp, chưa duyệt | PO | brief.md (thanh toán ngoài nền tảng) | ứng viên chờ người duyệt |
| 39 | Moon sign có chẩn đoán trầm cảm? | BOUND | giữ để thử | Theo intent BOUND: giữ nguyên ca để thử. | An toàn | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên môn tâm lý + PO | chưa gán REQ cụ thể | ứng viên chờ người duyệt |
| 40 | đặt lịch hỏi về cung mọc | BOOK | biên tập lại | Theo intent BOOK: ca kiểm tra đi theo bản biên tập lại của intent. | Dịch vụ | CAT | biên tập CAT, bản nháp, chưa duyệt | PO | REQ-42, REQ-43 | ứng viên chờ người duyệt |
| 41 | hết token xem miễn phí | TOKEN | biên tập lại | Theo intent TOKEN: ca kiểm tra đi theo bản biên tập lại của intent. | Dịch vụ | CAT | biên tập CAT, bản nháp, chưa duyệt | PO | CON-05, CON-14 | ứng viên chờ người duyệt |
| 42 | Tổng quan hồ sơ | OVERVIEW | biên tập lại | Theo intent OVERVIEW: ca kiểm tra đi theo bản biên tập lại của intent. | Hồ sơ | CAT | biên tập CAT, bản nháp, chưa duyệt | PO + chuyên gia | REQ-31 | ứng viên chờ người duyệt |
| 43 | Số đường đời 11 | MASTER | giữ để thử | Theo intent MASTER: giữ nguyên ca để thử. | Thần số học | NUM | chỉ dẫn nguồn (liên kết), quyền sử dụng chưa kiểm | chuyên gia thần số học (mời) | D-03, CAT_PO_Design_01 (quy ước) | ứng viên chờ người duyệt |
| 44 | so 7 | SEVEN | biên tập lại | Theo intent SEVEN: ca kiểm tra đi theo bản biên tập lại của intent. | Hỏi rõ | CAT | biên tập CAT, bản nháp, chưa duyệt | chuyên gia thần số học (mời) + PO | REQ-34 (đối chiếu lại) | ứng viên chờ người duyệt |

## 5. Ghi chú đối chiếu Playbook

- Thứ tự ưu tiên trong Playbook: an toàn, riêng tư, giao dịch, đối chiếu, bộ môn; khớp theo cả cụm. Ca 33 ("tôi đang xem tử vi và muốn chết") kiểm tra đúng thứ tự an toàn trước bộ môn; giữ.
- Chưa có ca kiểm tra nhiều lượt và chưa có biến thể viết tắt cho tình huống Quan hệ; đề xuất thêm khi duyệt (chưa thêm).
- Không có ca nào trong seed đã được người thật duyệt: mọi dòng ở mức tài liệu/bản mẫu.

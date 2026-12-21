# Truy vết Yêu cầu đến Thiết kế, tự rà soát, rủi ro và quyết định còn mở — CAT

**Trạng thái:** Bản nháp (đã sửa theo CH-01 và phản hồi Design vòng 1) · **Thuộc:** `docs/design.md`
Cột "Kiểm thử" ghi ca **sẽ** chứng minh (Phụ lục B của requirements.md là T-xx; ST-xx là ca bảo mật ở security.md; "Vector" và "50 ca" ở ai-and-calc.md). Mọi kiểm thử đều **CHƯA KIỂM TRA** vì chưa có phần mềm nghiệp vụ (mới có khung rỗng). Màn hình S-xx ở ux.md, bảng ở data.md, nhóm công việc G1..G13 ở delivery.md mục 4.

## 1. REQ đến thiết kế
| Yêu cầu | Màn hình | Dữ liệu | Mô-đun / mục thiết kế | Kiểm thử |
|---|---|---|---|---|
| REQ-01 | S-04, 05 | kb_item, kb_source | kb; G2 | T-13 |
| REQ-02 | S-02, 03, S-27 | user | identity, dịch vụ đăng nhập; G1 | ST-08, ST-13, VIS-02 |
| REQ-03 | S-09 | chart_input | calc; ai-and-calc 5 | Vector |
| REQ-04 | S-17, S-29 | post, share_permission | community; G7 | T-09, VIS-01, VIS-03, VIS-05, TR-07 |
| REQ-05 | S-18 | reply | community | — (kiểm thử nhãn chuyên gia sẽ thêm ở tính năng), VIS-01, VIS-03 |
| REQ-06 | S-12 | note, note_quote | profile/notes; data 4.3 | T-10 |
| REQ-07 | S-13 | note_quote | profile/notes + can(); ux 6.1 | T-13, T-14 |
| REQ-08 | S-14 | ai_usage | ai; ai-and-calc 2 | T-15 |
| REQ-09 | S-24 | consent_grant | identity (đồng ý) + can(); data 5 | T-20 |
| REQ-10 | S-06, 07, 08 | — | profile; ux 3 | T-13b |
| REQ-11 | S-19, 20 | expert_profile | expert | T-13, VIS-06 |
| REQ-12 | S-30, 40 | expert_profile | expert; data 7.3 | T-08a, VIS-06 |
| REQ-13 | S-21, 22, 31, 43 | booking, booking_status_history | booking; data 7.1 | T-01 đến T-07 |
| REQ-14 | S-23, 32 | handover, handover_status_history | booking; data 7.2 | T-06, T-08a/b, T-23 |
| REQ-15 | S-50 (P1, ẩn) | — | hoãn | T-13b |
| REQ-16 | S-41 | kb_item, kb_chunk | kb; ai-and-calc 3.2 | T-13 |
| REQ-17 | S-18, 42 | report | community, admin | kiểm thử luồng kiểm duyệt, VIS-04 |
| REQ-18 | S-24 | durable_event, durable_event_outbox (nguồn sự thật); deletion_ledger (chỉ theo dõi tiến độ) | lifecycle; data 8, 8.1 | T-09, T-11, VIS-04 |
| REQ-19 | S-14 | — | ai hậu xử lý; ai-and-calc 4.3 | 50 ca |
| REQ-20 | S-25 | — (chỉ đếm) | ai safety; ux 6.2 | T-12 |
| REQ-21 | S-10 | chart_result.partial | calc; ai-and-calc 5.3 | Vector |
| REQ-22 | S-10, 11 | chart_result.method | calc | Vector |
| REQ-23 | S-12 | note_quote.validity | profile/notes; data 4.3 | T-09, T-10, VIS-04 |
| REQ-24 | S-14 | prompt_version | ai; ai-and-calc 4.2, 4.3 | 50 ca nhóm 5 |
| REQ-25 | S-22, 31 | booking.meeting_url | booking | TR-01 |
| REQ-26 | S-21, 32 | session_share_grant | booking + can(); data 4.4 | T-08a/b, T-23 |
| REQ-27 | S-26 | notification_outbox | notification; delivery 7 | T-05, T-08a |
| REQ-28 | S-47 (P1, ẩn) | — | hoãn | T-13b |
| REQ-29 | S-44 | app_config, ai_usage | admin; ai-and-calc 2 | T-18 |
| REQ-30 | S-45 | analytics_event | ops; delivery 6.1 | T-21 |
| REQ-31 | S-06 | — | profile (đặt cạnh, không tự kết luận) | T-13b |
| REQ-32 | S-07 | journal_entry | profile/journal | T-12, T-13b |
| REQ-33 | S-08 | chart_*, thẻ lĩnh vực | profile; data 4.1 | TR-02 |
| REQ-34 | S-05, S-27, S-28 | kb_item.linked_post_id | kb + community | T-13b, VIS-02 |
| REQ-35 | S-05, 14 | kb_chunk | ai | 50 ca |
| REQ-36 | S-53 (P1, ẩn) | — | hoãn | T-13b |
| REQ-37 | S-15 | ai_session, ai_context_item | ai | TR-03 |
| REQ-38 | S-14, 23 | ai_message.origin | ai | T-14 |
| REQ-39 | S-14 | — | ai; ai-and-calc 3, 4 | 50 ca nhóm 1 |
| REQ-40 | — | chart_result.engine_version | calc tách khỏi ai; D-01 | Kiểm thử kiến trúc: `ai` không nhập `calc` |
| REQ-41 | S-11 | chart_input.version_no | profile; data 4.1 | TR-04 |
| REQ-42 | S-30 | service_package | expert | T-04 |
| REQ-43 | S-52 (P1, ẩn) | — | hoãn | T-13b |
| REQ-44 | S-54 (P1, ẩn); pilot dùng S-43 | booking_status_history | tối thiểu thủ công | TR-05 |
| REQ-45 | S-24 | consent_grant | identity (đồng ý); data 5 | T-20, VIS-03, VIS-07 |
| REQ-46 | S-05, 14, 18 | helpful_vote | ai, community | TR-06 |
| REQ-47 | S-46 | kb_gap | kb; ai-and-calc 3.2 | T-13b |
| REQ-48 | S-47 (P1, ẩn) | share_permission.kb_nominate_allowed | **hoãn khỏi pilot** (CH-01, Q2) | T-13b |
| REQ-49 | S-51 (P1, ẩn) | — | hoãn | T-13b |
| REQ-50 | S-21, 22, 43 | booking.package_snapshot + ràng buộc | booking; data 7.1 | T-01 đến T-05, T-08a/b |
| REQ-51 | S-13, 17 | share_permission | profile/notes + can() | T-14, T-20 |

### 1.1 Ca kiểm tra bổ sung cho các yêu cầu từng để trống (TR-xx) và ca kiểm tra phạm vi (VIS-xx) — các ca TR-xx do Design thêm, **chờ PO duyệt**
Giai đoạn chạy: **K** = khi nghiệm thu tính năng tương ứng (sau khung); **B** = bước khung chứng minh được một phần; **Đ** = diễn tập trước pilot. Trạng thái: **tất cả CHƯA CHẠY** (chưa có phần mềm nghiệp vụ; khung rỗng chỉ chứng minh SETUP, TEST, RUN).
| Ca | Yêu cầu | Các bước | Kết quả mong đợi | Giai đoạn | Trạng thái |
|---|---|---|---|---|---|
| TR-01 | REQ-25 | Chuyên gia nhập đường dẫn họp cho buổi đã xác nhận; người dùng của buổi mở; người khác, khách, quản trị thử mở; hủy buổi hoặc ngưng chuyên gia | Chỉ hai bên thấy; hủy hoặc ngưng thì đường dẫn không còn hiển thị; không có trong email | K (nhóm 8) | CHƯA CHẠY |
| TR-02 | REQ-33 | Tạo phiên chuyên gia gắn hai lĩnh vực, có một bản tổng kết đã bàn giao | Hiện ở cả hai lĩnh vực qua nhãn liên kết lĩnh vực; **số dòng `chart_result`, số dòng `handover` (bản tổng kết) và số dòng phiên đều không đổi** (không nhân bản); số dòng liên kết lĩnh vực = 2 | K (nhóm 4) | CHƯA CHẠY |
| TR-03 | REQ-37 | Dữ liệu mẫu đủ **năm loại**: một phiên AI, một phiên chuyên gia, một ghi chú, một bản tổng kết đã bàn giao, một mục Tâm sự; với mỗi loại: mở danh sách, mở chi tiết, tiếp tục (nếu có), xóa | Mỗi loại hiện đúng nhãn loại và nguồn dữ liệu đã dùng; tạo, xem lại, tiếp tục, xóa được theo từng loại (bảng kết quả 5 dòng, mỗi dòng có kết quả riêng); xóa phiên AI không đụng phiên chuyên gia, ghi chú, tổng kết, Tâm sự | K (nhóm 5) | CHƯA CHẠY |
| TR-04 | REQ-41 | Sửa dữ liệu sinh để ra v2; phiên và ghi chú cũ vẫn trỏ v1; tạo phiên Tâm sự không lá số | Không tự gắn v2 vào kết quả cũ; phiên Tâm sự không bị buộc lập lá số; xóa v1 theo quy tắc xóa | K (nhóm 3) | CHƯA CHẠY |
| TR-05 | REQ-44 tối thiểu (và REQ-13) | Quản trị ghi nhận vắng mặt thủ công cho buổi 60 phút (mốc 15 phút) và buổi 20 phút (mốc nửa thời lượng); một bên báo, bên kia phản đối | Một bên báo chưa đủ kết luận; phản đối thì "Cần kiểm tra"; không tự phạt; lịch không đồng thời "Đã diễn ra" và "vắng mặt" | K (nhóm 8) | CHƯA CHẠY |
| TR-06 | REQ-46 | Người dùng đánh dấu hữu ích cho câu trả lời AI, bài kiến thức, phản hồi cộng đồng, buổi tư vấn; đánh dấu lại; tự đánh dấu nội dung của mình | Một phiếu cho mỗi đích; đổi được; phiếu tự đánh giá không vào North Star; dữ liệu đo không chứa nội dung | K (nhóm 5, 9) | CHƯA CHẠY |
| TR-07 | REQ-04 | Đăng bài ở ba phạm vi; so dữ liệu xem trước với dữ liệu lưu và với dữ liệu khách nhận; lưu nháp; "Chỉ mình tôi" | Đăng đúng trường đã xem trước; trường sinh không lộ; nháp và riêng không hiện ở bảng tin; riêng không nhận phản hồi mới | K (nhóm 7) | CHƯA CHẠY |
| VIS-01..07 | Xem requirements.md Phụ lục B | | | B (khung chứng minh quyền cơ bản), K (nhóm 7, 8) | CHƯA CHẠY |
| ST-04b | D-05 | Mô phỏng 08:00 sao lưu, 10:00 xóa và thu hồi, 11:00 mất CSDL; phát lại hai lần; chèn sự kiện giả băm sai | Dữ liệu đã xóa không hiện ở đâu; phát lại lần hai không đổi; băm sai thì giữ cách ly | Đ | CHƯA CHẠY |

#### Ca kiểm tra thêm sau rà soát R-01 (R-01 #17), tất cả **CHƯA CHẠY**, do Design tự thêm, **chờ PO duyệt** (không thuộc Phụ lục B đã duyệt)
| ID | Kiểm | Liên quan |
|---|---|---|
| VIS-03b | Thu hẹp bài: mọi phản hồi `internet` thành `members`, `was_narrowed`, ghi `scope_history`; mở lại bài thì phản hồi **không** tự ra Internet | R-01 #09, REQ-04, 05 |
| VIS-03c | Tác giả phản hồi xác nhận Internet đúng lúc chủ bài thu hẹp: kết quả luôn là hẹp hơn | R-01 #09 |
| VIS-05b | Sửa nội dung hoặc `public_fields` của bài đang Internet: bị đưa về Thành viên đến khi xem trước và xác nhận lại | R-01 #11 |
| VIS-04b | Đường khách dùng vai trò CSDL chỉ đọc chỉ chạm VIEW công khai; truy vấn bảng gốc bị từ chối | R-01 #08 |
| VIS-08 | 404 giống hệt nhau cho bài không có, đã xóa, riêng tư; khách không đếm được chủ đề Thành viên qua phản hồi | R-01 #21 |
| ST-04c | Tiến trình chết giữa giao dịch (1) và đẩy (2): sau chạy lại dòng ý định được đẩy, không mất sự kiện | R-01 #04 |
| ST-04d | Cắt N sự kiện cuối của nhật ký bền vững: so với mốc nơi thứ ba, bị phát hiện, giữ cách ly | R-01 #05 |
| ST-04e | Phát lại `moderate_hide`, `account_lock`, `kb_revoke`: nội dung không sống lại, AI không dùng mục đã thu hồi | R-01 #06 |
| ST-04f | Phát lại `suspend_expert`: lịch "Cần xử lý" dựng lại với mốc 48 giờ gốc, không gửi email trùng | R-01 #06, R-01 #07 |
| ST-04g | Sau khôi phục: đối soát chi phí AI thiếu làm ngân sách tháng không bị vượt 50 USD | R-01 #07 |
| T-08c | Khôi phục lịch sau ngưng khi lịch khác đã chiếm khung: giữ "Cần xử lý", không tự xác nhận | R-01 #12 |
| T-08d | Lịch "Đã diễn ra" vẫn chặn lịch mới trùng khung (tập trạng thái giữ chỗ) | R-01 #12 |
| T-08e | Việc nền `booking_overdue`: Chờ xác nhận quá giờ thành Đã hủy; Đã xác nhận quá 24 giờ vào hàng chờ quản trị | R-01 #12 |
| T-05b | Lịch bị hủy/từ chối: không có hàng bàn giao, hiển thị "Không áp dụng" là suy ra | R-01 #13 |
| AI-07 | Hết thời gian sau khi gửi: `pending_reconciliation`, không gọi lại; lỗi 4xx trước khi nhận: trả lượt và tiền | R-01 #15 |
| AI-08 | Dòng `reserved` bị bỏ lại quá hạn: việc nền trả lượt và tiền | R-01 #14 |
| DL-01 | `purge_due_at` quá N+23: cảnh báo quản trị | R-01 #03 |

**Ánh xạ bổ sung (R-01 #23):** S-01 và S-16 thuộc REQ-01, 04, 08; REQ-04 còn dùng `reply`, `scope_history`, S-16; REQ-13 dùng `availability_slot`; REQ-18 dùng `durable_event`, `durable_event_outbox` (`deletion_ledger` chỉ là bản theo dõi tiến độ); REQ-46 đích "buổi tư vấn" qua S-22, S-23. Mã kiểm tra khôi phục thống nhất: `ST-04b..g` (mô phỏng), `ST-14` (chuyển hướng sau đăng nhập); `design.md` đọc theo mã này.

## 2. Tự rà soát (đã chạy thật hôm nay)
Kiểm tra bằng chương trình `scripts/design-check.mjs` (lệnh `npm run check:docs`, trong khung `skeleton/`), kết quả lưu ở `docs/evidence/design-check-2026-12-20.txt`; script đọc tài liệu thật (REQ, CON, màn hình, ca kiểm tra, bảng nhóm công, trạng thái duyệt, câu cũ) và đã được thử âm (thêm câu cũ vào bản sao thì báo CHƯA ĐẠT). Kết quả mới nhất ĐẠT toàn bộ; script **không** thay cho đọc tay và **không** kiểm nội dung nghiệp vụ. Chạy ngày 2026-12-20:
| Kiểm tra | Kết quả |
|---|---|
| Mọi REQ-01..51 xuất hiện trong bảng truy vết, không thiếu không trùng | ĐẠT (chạy lại sau CH-01, bản 3.2): 51 dòng, không trùng, khớp 51 REQ |
| Mọi CON-01..17 có trong bảng "Điều kiện chung" của design.md | ĐẠT (chạy lại sau CH-01): 17/17 |
| Mọi mã màn hình trong bảng truy vết có trong danh mục ux.md | ĐẠT (chạy lại sau CH-01): 45 màn hình trong ux.md, không mã lạ |
| Số liệu giữ nguyên: 105,5 / 131,875 / 111 / 138,75 / 124 / 155; đề xuất 117 / 146,25 / 9,75 tuần | ĐẠT (chạy lại bằng chương trình): 131,875, 138,75, 155 đúng; 117 × 1,25 = 146,25 (9,75 tuần) là mốc trước CH-01; sau CH-01: 128 × 1,25 = 160 (10,67 tuần); với Swiss Ephemeris 125 × 1,25 = 156,25 (10,42 tuần). Vượt khung 9–10 tuần, đã báo, không cắt |
| 13 nhóm của delivery.md cộng đúng 111 | ĐẠT: tổng 111 (8, 8, 12, 8, 14, 8, 8, 14, 5, 6, 8, 8, 4) |
**Đã đọc tay, phát hiện và cách xử lý:**
1. *Lỗ hổng trong Yêu cầu (không đổi nghiệp vụ):* REQ-13 không nói trạng thái lịch cuối khi "Cần kiểm tra" được kết luận không diễn ra → Q3, đề xuất "Không diễn ra do vắng mặt" kèm lý do.
2. *Căng thẳng giữa hai câu của Yêu cầu:* REQ-51 cho "giữ phần trích có nguồn" và REQ-23 cấm "bản sao độc lập" của phần trích đã mất quyền → thiết kế dùng **con trỏ dựng lại mỗi lần mở** (Q1).
3. *Con số làm PO quyết:* với 100 người dùng hoạt động mỗi ngày và hết 10 lượt, chi phí chat chưa thể kết luận so với trần 35 USD khi chưa đo token: kịch bản một lần gọi 0,0006 USD là 18 USD, kịch bản hội thoại dài 0,0012 USD khoảng 36 USD (delivery 2) → có cổng chặn; cần PO biết trước.
4. *Phần chưa có trong Yêu cầu:* tải tệp (REQ-18 nhắc "tệp của A" nhưng không có chức năng tải tệp) → giả định không có tải tệp ở MVP.
5. *Giả định REQ-47 0,5 ngày công:* kiểm lại, vẫn đúng (delivery 3).
6. *Đã bổ sung vào dữ liệu sau khi dò truy vết:* cột `linked_post_id` (REQ-34), bảng `helpful_vote` (REQ-46).
7. *Đơn giản hóa tôi tự thêm:* một email một vai trò chính trong MVP (ux 3). Đây là **[Đề xuất]**, không đến từ Yêu cầu; PO có thể bỏ.
8. *Thống nhất ba nơi nói về cùng quy tắc:* quy tắc quyền nằm ở data.md mục 5 và 6; các tài liệu khác chỉ tham chiếu.
**Không thấy** mâu thuẫn nào buộc đổi nghiệp vụ đã duyệt.

## 3. Rủi ro
| # | Rủi ro | Mức | Giảm thiểu | Ai |
|---|---|---|---|---|
| R1 | Kết quả chiêm tinh hoặc Thần số học sai | Cao | Bộ vector chuẩn tạo bởi người khác Agent; công bố phương pháp; chưa có người | PO tìm người kiểm chứng |
| R2 | Điều khoản dữ liệu nhà cung cấp AI hoặc luật Việt Nam chặn dùng dữ liệu thật | Cao | Chỉ dữ liệu giả cho tới khi rà xong; thu hẹp ứng viên (RS-01) | PO, người có chuyên môn pháp lý |
| R3 | Chi phí AI vượt kịch bản | Trung bình | Cổng ngân sách, hạn mức, cảnh báo 50/75/90% | Kỹ sư |
| R4 | Bộ phát hiện an toàn bỏ sót | Cao | Ba lớp, điều kiện dừng khi thử, xem lại hằng tháng, thẻ hỗ trợ luôn có | Người có chuyên môn tâm lý |
| R5 | Logic lịch và bàn giao phức tạp, lỗi gây hậu quả thật | Cao | Máy trạng thái rõ, ràng buộc CSDL, T-01..T-08b, rà soát độc lập | Kỹ sư |
| R6 | Hệ số năng suất 1,5 không đạt, lịch trượt | Trung bình | Đo 1–2 tuần đầu, cắt theo thứ tự CON-07 | PO, kỹ sư |
| R7 | Thiếu chuyên gia và bài kiến thức đã duyệt, pilot rỗng | Trung bình | Phụ thuộc ngoài kỹ thuật đã nêu ở `feasibility.md`; bắt đầu nhập nội dung sớm | PO |
| R8 | Quên một chỗ kiểm tra quyền | Cao | Một cổng `can()`, quét mã, kiểm thử từng ô, RLS cho bảng nhạy cảm nhất | Kỹ sư |
| R9 | Khôi phục sao lưu làm dữ liệu đã xóa sống lại | Trung bình | Nhật ký bền vững ngoài CSDL phát lại, diễn tập | Kỹ sư |
| R10 | Giá và gói miễn phí thay đổi | Thấp | Kiến trúc không phụ thuộc nhà cung cấp cụ thể; tra lại trước khi mua | PO |
| R11 | Vượt phạm vi (thêm tính năng) | Trung bình | Danh mục "để ngoài" ở design.md; mọi thêm đi qua `/spec-change` | PO |

## 4. Quyết định còn mở, gom theo nhóm (khuyến nghị của Agent đứng đầu mỗi dòng)
**Nhóm A. Hướng kỹ thuật: ĐÃ QUYẾT ĐỊNH (D-01..D-06, 2026-12-20, theo CAT_PO_Design_01 mục 1), không hỏi lại.** Bảng giữ để tra cứu.
| Mã | Câu hỏi | Khuyến nhận |
|---|---|---|
| D-01 | Một khối mô-đun + PostgreSQL + Next.js? | Đồng ý |
| D-03 | Chiêm tinh: Astronomy Engine + tự cài nhà (B), giữ Swiss Ephemeris 700 CHF làm nâng cấp? | B |
| D-04 | Một mô hình, tìm kiếm văn bản trước, chưa vector? | Đồng ý |
| D-05 | Một cổng `can()`, nhật ký bền vững ngoài CSDL phát lại khi khôi phục? | Đồng ý |
| D-06 | Một Agent chính mỗi kỹ sư, rà soát độc lập ở nhóm rủi ro cao? | Đồng ý |
**Nhóm B. Tiền và nguồn lực (cần PO duyệt riêng, chưa chi gì).**
| Câu hỏi | Khuyến nghị |
|---|---|
| Dự toán pilot: gốc 111; dự báo 117 trước CH-01; **128 sau CH-01** (160 sau dự phòng, 10,67 tuần; 125 và 10,42 tuần nếu mua Swiss Ephemeris). Mua thư viện **không** đưa được về 111. | Ghi nhận dự báo 128; chọn cắt phạm vi hay chấp nhận 10–11 tuần |
| Khoản thử benchmark khoảng 0,26 USD cho 5 mô hình bằng dữ liệu giả? | **Chưa duyệt** (PO đã nói chưa cho chi tiền hay gọi dịch vụ thật); không mở lại ở vòng này |
| D-02: hạ tầng pilot khoảng 31–36 USD/tháng (số này còn cần kiểm tra giá nhà cung cấp) | **Đã quyết định về nguyên tắc; chưa duyệt chi**; không mở lại ở vòng này |
| Hạn mức 10 lượt (**PO đã quyết giữ**) | Giữ; chỉ cảnh báo ở 75%, không tự hạ; chat một lần gọi 100 người × 10 lượt = 18 USD, hội thoại dài gấp đôi khoảng 36 USD, chưa kết luận được cho đến khi đo |
**Nhóm C. Làm rõ nghiệp vụ nhỏ: đã được PO trả lời (Q1, Q2, Q3 và quy ước Thần số học), đã ghi vào requirements.md bản 3.2.**

**Nhóm D. Cần con người ngoài nhóm kỹ thuật (Agent không thay được).**
| Việc | Khuyến nghị |
|---|---|
| Người tạo bộ vector chuẩn chiêm tinh và Thần số học (hai người độc lập cho Thần số học) | Tìm trong 2 tuần đầu |
| Người có chuyên môn tâm lý xem bộ cụm từ an toàn, và số điện thoại hỗ trợ đúng Việt Nam | Cần trước khi thử người thật |
| Người có chuyên môn pháp lý Việt Nam rà dữ liệu nhạy cảm, chuyển ra nước ngoài, điều khoản nhà cung cấp | Cần trước dữ liệu thật |
| Duyệt danh mục ngoại lệ dữ liệu (data.md mục 9) | Duyệt sau rà pháp lý; **không** tự động duyệt ngoại lệ nào |

### Danh sách người cần mời và thời hạn (chưa liên hệ ai, để trống tên khi chưa có người nhận việc)
| Việc | Người nhận việc | Thời hạn đề xuất | Chặn cái gì |
|---|---|---|---|
| Bộ dữ liệu đối chiếu chiêm tinh (30 mốc thời gian, 20 ca góc mọc và nhà) do người **khác** Agent tạo | (chưa có) | Trước khi nghiệm thu nhóm 3 (khoảng tuần 3) | Dùng bộ tính ngoài dữ liệu giả |
| Hai người tính mẫu độc lập cho Thần số học (40 tên, 20 ngày sinh) | (chưa có; cần hai người khác nhau) | Trước khi nghiệm thu phương pháp | Nghiệm thu Thần số học |
| Chuyên môn tâm lý và hỗ trợ tại Việt Nam: xem bộ cụm từ an toàn, cung cấp số điện thoại và tổ chức hỗ trợ đúng | (chưa có) | Trước lần thử có người thật | Thử AI với người thật |
| Pháp lý dữ liệu Việt Nam: dữ liệu nhạy cảm, chuyển ra nước ngoài, điều khoản nhà cung cấp, nội dung công khai trên Internet | (chưa có) | Trước dữ liệu thật | Dữ liệu thật, pilot |
| Rà bảo mật độc lập (người ngoài nhóm) | (chưa có) | Trước pilot | Pilot |
| Chọn nơi lưu nhật ký sự kiện bền vững ngoài CSDL | PO cùng kỹ sư | Trước pilot dữ liệu thật | Pilot (D-02 B) |

## 5. Bước tiếp theo (cập nhật vòng 3, 2026-12-20)
Trạng thái thực tế: khung cục bộ đã dựng và chứng minh (AGENTS.md → Proven); Design **chưa** Đã duyệt (xem design.md); F-01 ở Bản nháp.
1. Hoàn tất rà soát độc lập Design (R-01 kiểm lại lần hai) và rà soát đặc tả F-01; sửa phát hiện Nghiêm trọng hoặc Nặng còn mở.
2. PO xem bản F-01 đã chỉnh và Design; nếu PO ghi "duyệt" đúng phiên bản thì chạy `/spec-plan F-01` và `/spec-review plan F-01`; chưa `/spec-build`.
3. Song song, không cần chờ: đối chiếu sản phẩm (RS-02), tìm người tạo bộ giá trị mẫu cho lá số, soạn bài kiến thức, mời chuyên gia (danh sách ở mục 4, chưa liên hệ ai).
4. 1–2 tuần đầu khi bắt đầu viết nghiệp vụ: hai luồng đo năng suất (delivery 5); cập nhật dự báo (hiện 128 ngày công, 160 sau dự phòng, khoảng 10,67 tuần, chưa cam kết).
5. Tuần 6: demo một hành trình bằng dữ liệu giả (CON-07).
6. Trước dữ liệu thật hoặc pilot: rà soát bảo mật độc lập bởi người, rà pháp lý, diễn tập khôi phục, điều khoản dữ liệu nhà cung cấp AI, duyệt chi riêng, chọn và chi nơi lưu nhật ký bền vững.

## Bản nháp CH-02 (chưa duyệt): ca LS
| Mã | Liên quan | Trạng thái |
|---|---|---|
| LS-01..LS-12 | REQ-03, 21, 22, 40, 41, 04, 09, 14, 16, 18, 23, 26, 39, 45, 47; CON-04 | CHƯA CHẠY (nội dung ở `changes/CH-02-lap-la-so-theo-phuong-phap.md`). Bản mẫu chỉ phủ phần giao diện LS-01, 02, 03, 06, 07, 12 ở mức mô phỏng dữ liệu giả |

**Bộ dữ liệu 01 (`docs/test-data/`):** đối chiếu và sổ kết quả ở `doi-chieu-bo-du-lieu-01.md` và `so-ket-qua-bo-du-lieu-01.csv`; ca `TESTDATA/F01-xx` gắn vào điều kiện F-01 #1..#17 và VIS; `TESTDATA/LS-xx` gắn vào LS-01..12 qua cột "Mã dự án đối chiếu". Kết quả hiện có: bản mẫu F01-01..11, 14, 16 (36 kiểm tra) và H-01..12 (hàm chia nhà bản mẫu); mọi ca khác NOT RUN. LS-xx của bộ là số thứ tự nội bộ, không phải mã nghiệm thu.

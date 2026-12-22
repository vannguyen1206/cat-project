# Review 13 · Sổ quyết định hợp nhất (ô "PO trả lời" để trống)

Không mục nào được ghi là PO đã duyệt. Khuyến nghị là của agent. Cột chặn: **D1** (giao Dev đánh giá F-02), **DV** (thử dịch vụ), **VH** (vận hành thật). Mục trùng ở Review 10–12 đã gộp (ghi mã cũ).

| Mã | Câu hỏi đầy đủ | Khuyến nghị | Rủi ro nếu chọn khác | Nếu hoãn | Mã/nơi liên quan | Chặn | PO trả lời |
|---|---|---|---|---|---|---|---|
| D1.1a | Giao Dev đánh giá phần tài khoản và điều hướng của F-02 (ĐK 1–21, 28–35)? | Đồng ý | Dev không bắt đầu được phần đăng nhập, quay lại | Dev chờ | F-02 mục 3A; `cat-studio` P01 | D1 | |
| D1.1b | Giao Dev đánh giá phần quyền dữ liệu (ĐK 22–26, 39, cổng AI giả)? | Đồng ý, tách riêng vì chạm quyền riêng tư | Gộp chung thì một phần chưa rõ kéo cả hai | Quyền dữ liệu không có chủ | F-02; `v-ai.js` data & permissions | D1 | |
| D1.2 | ĐK 50: khi chữ đang soạn không khôi phục được, hiện đúng câu "Nội dung đang soạn trước khi hết phiên không còn được giữ"? Chữ cuối do PO chốt | Có | Câu khác làm đổi ca kiểm | Dev dùng chữ tạm | F-02 ĐK 50; Khu thử nghiệm "Hết phiên" | D1 | |
| D1.3 | Bấm "Đặt lịch" sau đăng nhập về **màn soạn yêu cầu** (không về bước mua)? | Có (chỉ đạo PO đã rõ, chỉ xin xác nhận chữ) | Về bước mua trái chỉ đạo | Giữ chỗ ở 3B | F-02; P06 | D1 | |
| D1.4 | #35 ca 3 tiếp tục chặn tới khi có cách chứng minh chính chủ? | Có | Mở sớm tạo rủi ro xóa nhầm tài khoản | Ca vẫn chặn | DL-P14 | D1 | |
| Q-01 | Hạn phản hồi 24 giờ, hiệu lực đề nghị 12 giờ, giữ chỗ 15 phút: chọn các số này? | Dùng làm giá trị thử | Số khác làm đổi mọi hạn | Bản mẫu giữ mặc định [Đ] | `booking.js` CFG; CH-07 | DV | |
| Q-02 | Trần 3 đầu ra/ngày và khoảng trống mặc định 0 phút (có tùy chọn 15)? | Giữ như vậy | Trần thấp làm mất lịch; khoảng trống lớn làm thưa lịch | Mặc định tạm | F-10 ĐK 28; F-11 ĐK 45 | DV | |
| Q-03 | Khi chuyên gia hỏi làm rõ, hạn trả lời làm rõ có được **dài hơn** hạn phản hồi 24 giờ không? Bản mẫu hiện: không dài hơn (R29-08) | Dừng đồng hồ 24 giờ khi hỏi làm rõ, tính lại từ lúc khách trả lời | Hiện hạn có thể chỉ còn vài phút nếu hỏi muộn | Hạn làm rõ ngắn bất công | `store.js` askClarify | DV | |
| Q-04 | Đặt lại yêu cầu: chỉ tính lại hạn phản hồi khi có yêu cầu mới của khách; yêu cầu cũ chưa xác nhận không tự hủy mà khóa và liên kết | Có | Tự hủy làm mất ngữ cảnh | Quy tắc chưa thống nhất | Phụ lục B | DV | |
| Q-05 | Một lựa chọn hệ nhà áp cho cả hai chỉ khi so sánh hai người (UX08) | Có | Hai lựa chọn gây rối | Mặc định mỗi lá số tự chọn | `v-chart.js` | DV | |
| Q-06 | Lý do chặn khi chốt: 8 điều kiện, một lý do chính, lý do phụ lưu, gộp lý do ẩn thành "Giờ này không còn khả dụng" (F11-40f, ĐK 54d) | Có | Hiện lý do chi tiết lộ lịch người khác | Dev tự quyết | `booking.js` checkConfirm | DV | |
| Q-07 | Lưu `localStorage` cho các vòng dùng thử bản mẫu tiếp theo? | Có, dữ liệu giả, không lưu ngày giờ sinh/tên | Không lưu thì mất dữ liệu khi tải lại | Giữ | `store.js` | DV | |
| Q-08 | Hai tab dùng chung một phiên, đổi vai ở tab này đổi cả tab kia | Chấp nhận cho bản mẫu | Tách phiên theo tab phức tạp hơn | Ghi chú trong Khu thử nghiệm | R29-12 | — | |
| Q-09 | Lưu lá số của **người khác** (không phải chủ tài khoản) vào Hồ sơ: hỏi "cùng người hay người khác" khi lưu? | Có (đề xuất, chưa làm) | Bản "đã thay" bị hiểu sai | Cùng loại thì xếp bản mới | R29-11 | DV | |
| Q-10 | Gom báo cáo từng vòng vào `changes/lich-su-review/` bằng cách sửa liên kết (F-02 đổi md5 `171edd94…` → `3050bc82…`, chỉ đường dẫn)? **Đã làm theo lựa chọn của điều phối (không phải PO duyệt), đảo lại được** | PO xác nhận hoặc yêu cầu hoàn tác | Nếu hoàn tác, md5 F-02 về như cũ | Giữ như hiện tại | `handover/md5-doi-lien-ket-2026-12-22.md` | — | |
| Q-11 | Lượt AI bắt đầu trước nửa đêm giờ Việt Nam và hoàn tất sau nửa đêm tính vào ngày nào? Bản mẫu: ngày hoàn tất | Ngày hoàn tất | Tính ngày bắt đầu thì lượt có thể vượt trần của ngày đó | Bản mẫu giữ ngày hoàn tất | LDA-17; `store.js` finishAI | DV | |
| Q-12 | Chuyên gia ngưng nhận: yêu cầu chưa có đề nghị tự hết hiệu lực, đề nghị đã gửi giữ tới hạn, lịch đã chốt giữ và đánh dấu Cần xử lý (không mốc 48 giờ trước buổi) | Có (khớp REQ-50d) | Hủy sớm đề nghị đã gửi làm khách mất giờ | Bản mẫu như vậy | DL-L30; `ux.md` | DV | |
| P-01 | Sáu bài A (nháp), Golden, A2-001 cách ly: ai xác nhận? | Cần người có chuyên môn; agent không xác nhận | Dùng nội dung chưa xác nhận | Giữ nháp | `knowledge-draft/` | DV, VH | |
| P-02 | Vai trực/dự phòng/hỗ trợ/đối soát/rà độc lập, người xác nhận số, phương pháp, diễn giải, quyền nguồn, Astrodienst cho A2-001 và bốn mốc Mặt Trời | Cần PO chỉ định (agent không bổ nhiệm) | Không có người thì không chạy được | Chờ | Phiếu D1 mục 7 | DV, VH | |

Các mục Q-01 đến Q-09 là **đề xuất [Đ] đang chạy trong bản mẫu**, không phải quy tắc đã duyệt.

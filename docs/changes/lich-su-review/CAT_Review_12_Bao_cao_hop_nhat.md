# CAT – Báo cáo Review 12: chốt logic đặt lịch và trình D1 (2026-12-22)

Giữ lịch sử: báo cáo 21/12 (`CAT_Review_11_Bao_cao_hop_nhat.md`) không sửa lùi ngày. Chỉ F-01 bản 3 được PO duyệt (md5 `c0fa9d1d609bfe2d25ed24676f9ff1ad`, không đổi; `requirements.md` `83c87893…` không đổi). Các phương án trong chỉ đạo Review 12 chỉ áp vào bản nháp và bản mẫu dữ liệu giả; mỗi dòng vẫn chờ PO xác nhận riêng. Không ghi duyệt, không bổ nhiệm, không công nhận Golden, không chi, 0 ca phần mềm thật đã chạy.

**Cập nhật sau R-26, R-27 (22/12/2026; mục 1–7 giữ làm lịch sử của lúc lập báo cáo):**
- Bản mẫu: 549 kiểm đạt, 0 trượt (số cuối ghi ở R-22), thay số 425. L16–L32 và LDA-33 **đã chạy theo mã** trên bản mẫu; phần mềm thật vẫn 0 ca.
- R24-01 đến R24-07 và mười lỗi Nhẹ R-24: R-26 xác nhận đã đóng, riêng R24-06 còn phần số liệu, nay sửa ở R-27.
- R-26 đã rà các tệp ghi "chưa đọc" ở mục 7. Lỗi mới R26-01 (Nặng) thuộc bản mẫu lá số; tình trạng xem R-27.

## 1. Bản thay đổi và căn cứ
| Phạm vi | Thay đổi |
|---|---|
| Đặt lịch (F-10 ĐK 27–29, F-11 ĐK 40–54, F-12 ĐK 22, F-13 ĐK 20–21, CH-07 bản 2, CH-DRAFT-A) | 16 lựa chọn dịch vụ; một lần đồng thuận hợp lệ kiểm tám điều kiện; hạn từng giờ; A1 hàng việc; thông báo REQ-27; CH-07 tách A (thứ tự, chống mua tắt) / B (0 đồng) / C (thu phí) |
| Tri thức, tính toán (F-07 bản 9, F-08 bản 5) | Q11 danh mục A; Q12 một bản hiệu lực; Q13/Q15 đính chính, giờ lặp "Chưa biết"; DX-01/02 |
| Đọc, lưu, AI (F-02 ĐK 51, F-03 ĐK 29, F-04 ĐK 31, F-05 ĐK 27, F-06 ĐK 38, F-14 ĐK 25–27, CH-08) | Đích đặt lịch về màn soạn yêu cầu; ba lối UX07-S2; Q10; năm chỉ số vận hành; CH-08 cho ghi chú từ Khám phá (bỏ khỏi nhánh hiện hành) |
| Bản mẫu | Hạn từng giờ (ca 08:00 và 03:00), A1, L01–L15 chạy riêng; 425/425 đạt (chạy lại sau sửa R-24) |

## 2. Đóng lỗi theo mã
| Mã | Trạng thái |
|---|---|
| R23-01..08 | Đóng ở đặc tả (R-24); bản mẫu lệch R23-01 và R23-05 đã sửa sau R-24 (R24-02, R24-04) |
| R24-01 (Nặng) | Màn mất quyền nêu lý do và nói nháp còn ở máy: đã sửa; xem lại ảnh; **chưa rà độc lập lại** |
| R24-02, 03, 04 | Đã sửa (bản mẫu: "Không tìm thấy chuyên gia này"; hạn phản hồi theo giờ muộn nhất, không trừ 15 phút khi 0 đồng; UX06 không hiện "xem kết quả đã lưu") |
| R24-05, 06, 07 | Đã sửa (CH-07 không còn chiếm số 08; phiếu D1 dẫn ảnh đúng; F-11 ĐK 40 thêm điều kiện 8: số buổi/ngày và suất pilot) |
| Nhẹ R-24 (10) | Cập nhật 22/12: phần tài liệu (1, 2, 7, 8, 9) đã sửa, chờ rà độc lập; 3, 4, 5, 6, 10 thuộc bản mẫu. Xem `reviews/R-25-dong-loi-nhe-r24.md` |
| R20-N6 | Đóng. N2, R20-09, R20-10: đóng phần văn bản, còn phần nguồn ngoài và ảnh chưa xem |

## 3. Bộ ảnh và kết quả chạy lại
425 đạt, 0 trượt (211 desktop, 211 phone, 3 chung), 0 ca gán cứng; cố ý làm hỏng 22 lần: 21 bị bắt (L11 làm tệp kiểm dừng). L01–L15 đã chạy riêng; L16–L32 chưa chạy theo mã. Ảnh: `prototype/screens/ux-luong/trinh-po-r13/` 32 ảnh; AI đã xem 32/32 ở lần chụp trước sửa R-24, và xem lại sau sửa các ảnh 05, 32 cùng hai ảnh `bo-sung-d1/`; các ảnh khác được chụp lại tự động và chưa xem lại. Chưa người nào xem. 83 ảnh `r12/` chưa xem và lỗi thời. R-24 xem 18/32.

## 4. Phiếu D1
`handover/phieu-trinh-D1.md`: chỉ phần F-02 độc lập, không nhận nghiệp vụ mua của D6, không đưa cả F-02 vào cột B. Giữ chờ: ĐK 51, đích đặt lịch/xem hồ sơ, vế chuyên gia của ĐK 15, 18 (chưa rà độc lập sau sửa), ĐK 47, 48, #35 ca 3. **Khuyến nghị: trình D1 sau khi một người rà độc lập kiểm lại R24-01/02/06; nếu PO muốn trình ngay thì trình phần "đã rà" và ghi rõ phần giữ chờ.**

## 5. Ba phần D6
A thứ tự bắt buộc và chống mua tắt; B thử miễn phí 0 đồng (không phụ thuộc kênh thu phí); C mô phỏng có phí và đối soát (chưa đề nghị duyệt). Đặt lịch thật chỉ chờ A và B; mở thu phí là quyết định riêng.

## 6. Còn chờ PO và vai chưa có người
PO chọn: CH-07 phần A, B; thư mới (CH-07 mục 2.9); khoảng trống giữa hai buổi (mặc định 0, ảnh hưởng REQ-50b); mốc 24h/12h/15 phút/4 giờ/chuyển cấp 2 giờ/trần 3 đầu ra; F-07 loại A (Q11 hay bản 6 hay chặt) và danh mục DMA-1..5 (DMA-5 do Agent thêm); Q12–Q15; Q14 cách AI dùng phần cộng đồng người hỏi chọn; F-04 ĐK 30; CH-08; "Lưu câu hỏi riêng" (i)/(ii); A1 làm gì. Vai chưa có người: người trực/thay/đối soát, người rà độc lập, người xác nhận số liệu/phương pháp/luận giải, người có thẩm quyền chuyên môn, người hỗ trợ tài khoản.

## 7. Phạm vi rà độc lập và giới hạn
R-24 đọc phần thay đổi, chưa đọc dich-vu, ca-mau, van-hanh, quy-chuan-ui, kiem-ke, CSV, nháp tri thức, R-17 vòng 1–3. Chưa rà lại phần sửa sau R-24. Chưa kiểm trình đọc màn hình, máy thật, người dùng thật. A2-001 vẫn cách ly (47 tệp nhắc, phạm vi 30+21 không đổi), sáu bài A nháp, không dùng kết quả mẫu làm Golden. Phân biệt: kiểm văn bản (R-24), kiểm bản mẫu (425), phần mềm thật (0).

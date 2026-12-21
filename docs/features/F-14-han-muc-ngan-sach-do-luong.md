# F-14 Quản trị hạn mức, ngân sách AI và số liệu đo lường

**Trạng thái:** Bản nháp (bản 1, 2026-12-21; chưa bản mẫu; chưa rà soát độc lập)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Quản trị viên cấu hình số lượt AI miễn phí mỗi ngày (mặc định 10), cấp thêm lượt thủ công cho từng người, xem mức dùng lượt và chi phí AI thực tế (hai thứ riêng biệt), được cảnh báo ngân sách 50, 75, 90%; cấp thêm lượt không vượt trần ngân sách. Hệ thống ghi sự kiện và cho quản trị viên xem số liệu tổng hợp theo Phụ lục A mà không dùng nội dung riêng tư; vẫn xuất được số liệu khi công cụ nâng cao bị cắt.

## Phục vụ
- REQ-29, 30, 46 (đếm hữu ích); CON-05, 10, 14, 15 (phần trạng thái), 17; Phụ lục A; T-16..T-19, T-21 (mẫu số).
- Nhận từ F-01 (user_active, sự kiện), F-06 (lượt, ngân sách), F-10, F-11 (số liệu chuyên gia, lịch).

## Ranh giới trách nhiệm
- F-14 sở hữu: giao diện quản trị hạn mức, ngân sách, cảnh báo, cấp thêm lượt, xem số liệu, xuất số liệu Phụ lục A, định nghĩa sự kiện (không nội dung).
- F-06 dùng hạn mức khi người dùng hỏi; F-01 #15 định nghĩa `user_active`; F-02 sự kiện đăng ký.
- **Chưa cho phép chi tiền hay gọi dịch vụ thật**; ngân sách 35 + 15 USD là mức trần dự kiến (CON-14), không phải phê duyệt chi.

## Ví dụ với giá trị thật (dữ liệu giả)
Quản trị viên đặt 10 lượt mỗi ngày, cấp thêm 5 lượt cho Minh. Bảng điều khiển: lượt đã dùng hôm nay 340, chi phí AI thực tế 12,40 USD (số khác nhau, hai cột). Chi phí chạm 50% của 50 USD: cảnh báo. Chạm trần: người dùng thấy "hết ngân sách chung" (F-06), cấp thêm lượt không vượt qua trần. Báo cáo Phụ lục A: D7 Retention hiển thị 3/14 = 21%; chỉ số "dùng lại ghi chú" hiển thị người mới lưu hôm qua ở nhóm "chưa đủ thời gian".

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Hạn mức mặc định | lượt mỗi người mỗi ngày | 10 | đổi được; hiệu lực từ ngày kế (giờ Việt Nam) [Đ] |
| Cấp thêm | lượt cho một người | +5 Minh | ghi người cấp, lý do; không vượt trần ngân sách |
| Ngân sách | trần tháng, đã dùng, cảnh báo | 50 USD, 12,40 | 50%, 75%, 90% |
| Chỉ số | tên, mẫu số, công thức | D7 | theo Phụ lục A |
| Sự kiện đo | tên, thời điểm, loại | ai_turn_ok | không nội dung, không mã bài |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Quản trị viên xem và đổi hạn mức, cấp thêm lượt, xem lượt và chi phí **riêng** hai cột.
2. Cảnh báo ngân sách ở 50%, 75%, 90% (thông báo cho quản trị viên); chạm trần: chặn gọi AI, người dùng thấy lý do (F-06).
3. Số liệu Phụ lục A: hiển thị số đếm kèm tỷ lệ, mẫu số 0 "Chưa có dữ liệu", nhóm "chưa đủ thời gian"; độ phủ đánh giá dưới 20% có cảnh báo; loại tài khoản nội bộ và đội kiểm thử.
4. Sự kiện đo: chỉ có/không, khi nào, loại; không nội dung hay mã bài; lỗi đo không làm hỏng trang (F-01 #15).
5. Khi công cụ nâng cao bị cắt vẫn xuất được số liệu (tệp).
6. Đo hiệu năng p75 ≤ 3 giây (CON-10): đo riêng di động và máy tính.

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (chưa có bản mẫu cho tính năng này: tất cả NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] Khi đổi hạn mức thì hiệu lực đúng; cấp thêm lượt ghi người cấp; không vượt trần. (F14-1a..1c)
2. [S] Khi xem số liệu thì lượt và chi phí là hai số riêng. (F14-2a)
3. [S] Cảnh báo ở 50%, 75%, 90% đúng một lần mỗi mức mỗi tháng. (F14-3a..3c)
4. [S] Chạm trần: người dùng thấy "hết ngân sách chung"; cấp thêm lượt vẫn không gọi AI. (F14-4a, 4b; T-18)
5. [S] Số liệu Phụ lục A đúng công thức và mẫu số (T-21); mẫu số 0 → "Chưa có dữ liệu"; loại tài khoản nội bộ. (F14-5a..5d)
6. [S] Sự kiện đo không có nội dung hoặc mã bài; lỗi đo không làm hỏng trang. (F14-6a, 6b)
7. [S] Xuất số liệu khi bảng nâng cao tắt. (F14-7a)
8. [S] Giờ Việt Nam cho ngày và tháng. (F14-8a, 8b)
9. [B] Hiệu năng p75 trên từng trang trọng yếu (CON-10) khi có phần mềm; danh sách trang, thiết bị, mạng chốt ở bước thiết kế.
**Màn hình:** S-44 (lượt AI, chi phí, ngân sách, cấp thêm), S-45 (số liệu Phụ lục A).
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-29, 30, CON-05, 14, 17; đề xuất chờ PO = hiệu lực đổi hạn mức từ ngày kế; Dev chọn = ghi sự kiện, tổng hợp.

## Không bao gồm
Chi tiền thật, gọi dịch vụ AI thật, KPI kinh doanh làm điều kiện nghiệm thu; giao dịch ngoài nền tảng không đo.

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | đổi hạn mức; cấp thêm; xem số liệu | theo ví dụ |
| Biên | ngân sách đúng 50%, 75%, 90%; mẫu số 0; ngày 23:59 và 00:00 giờ Việt Nam | đúng |
| Không hợp lệ | hạn mức âm, 0; cấp thêm quá trần; người dùng thường gọi API quản trị | chặn |
| Lệch quyền, trạng thái | hai quản trị cấp thêm đồng thời; tính chi phí sau khi mất kết nối (T-17) | kết quả xác định |
| Chờ tính năng khác | sự kiện từ F-02, F-06, F-10, F-11 | [B] NOT RUN |

## Quyết định cần PO
- Chưa có câu mới.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

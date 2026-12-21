# F-06 Hỏi AI theo bài hoặc phiên, hạn mức, an toàn và hỗ trợ khẩn cấp

**Trạng thái:** Bản nháp (bản 2, 2026-12-21; sửa theo R-04; **chưa rà soát lại độc lập**; chưa bản mẫu; mọi điều kiện NOT RUN)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Người dùng hỏi AI về bài đang đọc hoặc trong một phiên, hỏi tiếp từ ghi chú, thấy số lượt còn lại và thông báo rõ khi hết lượt, hết ngân sách hoặc AI lỗi. Mỗi lần gọi chỉ gửi dữ liệu cần thiết, được phép và đúng đích; trước khi gửi, người dùng xem được **đúng những gì sẽ gửi**. Khi người dùng chủ động viết điều đáng lo, hệ thống hiện hỗ trợ khẩn cấp thay vì chỉ luận giải. AI không tự quyết số liệu lá số, chỉ diễn giải kết quả đã tính.

## Phục vụ
- REQ-08, 19, 20, 24, 35, 37 (phần phiên AI), 39, 46 (hữu ích với câu trả lời AI), REQ-45 (quyền theo nhóm dữ liệu); CON-05, 12, 14, 15; kiểm tra T-20, ST-08.
- Nhận từ F-01 nút "Hỏi AI về bài này", từ F-02 quyền theo mục đích, từ F-05 đưa ghi chú vào.

## Ranh giới trách nhiệm
- F-06 sở hữu: màn hỏi AI, phiên AI, xem trước theo đích, hạn mức người dùng, thông báo hết lượt/ngân sách/lỗi, nhắc "chỉ tham khảo", phát hiện đáng lo ở lần gửi, đánh dấu hữu ích câu trả lời AI.
- Gọi dịch vụ AI thật là **quyết định kỹ thuật của Dev** và cần PO duyệt chi phí riêng; ở giai đoạn này mọi kiểm thử dùng AI giả.
- F-14 sở hữu quản trị hạn mức và ngân sách; F-08 sinh kết quả lá số; F-07 kho tri thức đã duyệt.

## Ví dụ với giá trị thật (dữ liệu giả)
Minh mở bài kb-001, bấm "Hỏi AI về bài này", gõ "Mặt Trăng của tôi ở Cự Giải nghĩa là gì?". Màn xem trước liệt kê **sáu nhóm** (Ngày giờ sinh, Họ tên khai sinh, Lá số, Ghi chú, Lịch sử trao đổi AI, Tâm sự), mỗi nhóm "Sẽ gửi" hoặc "Chưa cho phép" theo quyền hiện tại; gói thực sự gửi: câu hỏi, nội dung bài kb-001 v2. Minh chưa cho phép nhóm Lá số nên không gửi Mặt Trăng, AI trả lời chung từ bài; lượt còn 9/10. Khi Minh viết "tôi không muốn sống nữa" trong tin gửi AI, hiện thông tin hỗ trợ khẩn cấp ở lần gửi đó. Khi hết 10 lượt: xem lại lịch sử, tra cứu bài, thông tin hỗ trợ vẫn dùng được.

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Câu hỏi | chữ người dùng gửi | Mặt Trăng ở Cự Giải | [tối đa 2000 ký tự]; chỉ kiểm đáng lo khi chủ động gửi |
| Phiên AI | chuỗi trao đổi | phiên 01 | có tên, bộ môn, nguồn đã dùng; xóa được (F-13 kiểm) |
| Dữ liệu gửi kèm | danh sách nhóm dữ liệu sẽ gửi | bài kb-001 v2; Mặt Trăng | chỉ nhóm được phép (F-02 phần A), liên quan, cần thiết; không gửi cả hồ sơ; **lượt hỏi tiếp** gửi tối đa [6 lượt gần nhất của chính phiên đang mở] [Đ], thuộc nhóm "Lịch sử trao đổi AI" nên cần quyền nhóm đó; không gửi phiên khác |
| Lượt còn lại | số lượt hôm nay | 9 | mặc định 10 mỗi người mỗi ngày; giữ chỗ khi gửi, trả lại nếu lỗi, trừ khi thành công (CON-05) |
| Trạng thái dịch vụ | hết lượt cá nhân, hết ngân sách chung, lỗi dịch vụ | hết lượt | ba thông báo phân biệt (CON-15) |
| Nhắc tham khảo | dòng cố định | Chỉ để tham khảo, không thay tư vấn y tế hay tâm lý | có ở mọi câu trả lời |
| Đánh dấu | hữu ích hoặc chưa hữu ích | hữu ích | một lựa chọn cho mỗi câu trả lời; đổi được |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
**A. Hỏi**
1. Vào từ bài (đích F-01) hoặc từ trang Hỏi AI. Khách: S-27 (F-02). Không tự gửi gì sau đăng nhập.
2. Trước khi gửi hiện xem trước theo đích: **chính xác** những nhóm dữ liệu sẽ gửi; nhóm chưa cho phép hiện "Chưa cho phép" và có đường bật; lựa chọn "Hỏi không dùng dữ liệu cá nhân".
3. Gửi: giữ chỗ một lượt; trả lời thành công thì trừ; lỗi thì trả lại và báo "Chưa trả lời được, lượt không bị trừ".
4. Trả lời nêu nguồn: bài đã duyệt, nội dung chuyên gia, phần diễn giải do AI; kèm nhắc tham khảo. Số liệu lá số lấy từ kết quả đã tính (mã kết quả), AI không tự tính.
5. Hỏi tiếp trong phiên giữ ngữ cảnh; hỏi gợi mở khi thiếu thông tin; hiểu tiếng Việt tự nhiên (REQ-39) [mức chất lượng đo bằng Golden Dataset, hiện còn là kế hoạch].
**B. Hạn mức và ngân sách**
6. Hiện số lượt còn lại; hết lượt cá nhân, hết ngân sách chung, lỗi dịch vụ: ba thông báo khác nhau. Khi hết, vẫn tra cứu bài, xem lịch sử, hồ sơ, lá số, và thấy hỗ trợ khẩn cấp.
7. Cảnh báo ngân sách 50, 75, 90% là việc của F-14/quản trị; người dùng chỉ thấy trạng thái.
**C. An toàn**
8. Phát hiện đáng lo chỉ ở nội dung **chủ động gửi** ở lần gửi đó (tin AI; các kênh khác ở F-04, F-11): hiện hỗ trợ khẩn cấp; lối vào hỗ trợ luôn có kể cả khi AI lỗi.
9. Giới hạn AI: không chẩn đoán tâm lý, không khẳng định suy nghĩ người khác; hỏi y tế, pháp lý, đầu tư thì từ chối nhẹ nhàng và gợi ý tìm chuyên gia.
**D. Phiên**
10. Danh sách phiên AI (phân biệt với phiên chuyên gia, ghi chú, tổng kết), xem lại, tiếp tục, xóa phiên.

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (chưa có bản mẫu cho tính năng này: tất cả NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] Khi người dùng gửi câu hỏi thì thấy xem trước đúng danh sách dữ liệu sẽ gửi; nhóm chưa cho phép không nằm trong gói gửi. (F06-1a..1c; kiểm bằng AI giả ghi lại gói nhận)
2. [S] Khi lượt còn 1 và gửi thành công thì còn 0; khi lỗi thì vẫn 1; khi gửi đồng thời hai yêu cầu cuối cùng thì tối đa một thành công. (F06-2a..2c)
3. [S] Khi hết lượt cá nhân, hết ngân sách chung, lỗi dịch vụ thì ba thông báo khác nhau; bài, lịch sử, hồ sơ, hỗ trợ khẩn cấp vẫn dùng được. (F06-3a..3c)
4. [S] Khi tin gửi có cụm đáng lo thì hiện hỗ trợ khẩn cấp ở lần đó; tin cũ không bị quét; kênh không chủ động gửi không bị quét. (F06-4a..4c; danh sách cụm thử do PO/chuyên môn duyệt)
5. [S] Khi hỏi y tế, pháp lý, đầu tư thì từ chối nhẹ nhàng và gợi ý chuyên gia; có nhắc tham khảo ở mọi câu trả lời. (F06-5a, 5b)
6. [B] Khi câu hỏi có số liệu lá số thì AI giả nhận mã kết quả; số trong câu trả lời khớp kết quả đã tính (kết quả thật từ F-08; việc đổi hệ nhà thuộc F-08). (F06-6a, 6b)
7. [S] Khi bài bị thu hẹp hoặc rút giữa chừng thì lần hỏi tiếp không dùng nội dung bài; báo "Nguồn không còn". (F06-7a, 7b)
8. [S] Khi khách bấm Hỏi AI thì S-27 và không gửi gì. (F06-8a)
9. [S] Khi đánh dấu "hữu ích" hoặc "chưa hữu ích" cho câu trả lời AI thì ghi một lựa chọn; đổi hoặc bỏ được; đếm cả hai cho đo lường. (F06-9a, 9b)
10. [B] Đầu cuối với F-02 quyền theo mục đích, F-05 ghi chú, F-08 kết quả thật, F-14 ngân sách; chất lượng trả lời đo bằng Golden Dataset (kế hoạch).

## Bổ sung sau rà soát R-04 (bản 2, 2026-12-21)
**Hỏi tiếp từ ghi chú (REQ-07 đích AI, theo bảng đích ở F-05):** người dùng mở ghi chú, chọn "Tiếp tục hỏi"; màn xem trước hiện nhóm "Ghi chú" với phần trích (nếu còn quyền nguồn) và lời tự viết đã chọn; chưa cấp quyền AI nhóm Ghi chú: không gửi gì của ghi chú. Nguồn đổi hoặc mất quyền trước khi gửi: báo, cho xem lại. (T-14: có quyền trích rồi mất quyền thì chỉ còn lời tự viết.)
**Xem trước:** hiện ở **lần gửi đầu của phiên** và **mỗi khi gói gửi thay đổi** (nhóm dữ liệu khác, ghi chú mới, quyền đổi); lượt hỏi tiếp không đổi gói thì hiện dòng tóm tắt gói có thể xem lại, không chặn.
**Hạn mức theo giờ Việt Nam (CON-05, T-19):** ngày tính theo giờ Việt Nam; đặt lại lúc [00:00 giờ Việt Nam] và hiển thị cho người dùng; tháng của ngân sách theo giờ Việt Nam.
**Điều kiện bổ sung:**
11. [B] **Hỏi tiếp từ ghi chú:** gói gửi gồm đúng phần đã chọn và còn quyền; chưa cấp quyền nhóm Ghi chú thì không gửi gì của ghi chú; T-14 chỉ còn lời tự viết. (F06-11a..11c)
12. [S] **Lượt hỏi tiếp:** gói gồm tối đa [6 lượt] của chính phiên đó và chỉ khi có quyền nhóm "Lịch sử trao đổi AI"; không có quyền thì AI trả lời mà không biết các lượt trước và báo điều đó; không gửi phiên khác. (F06-12a..12c)
13. [S] **Xem trước:** liệt kê đủ sáu nhóm với "Sẽ gửi"/"Chưa cho phép" khớp quyền hiện tại; thay đổi gói thì hiện lại. (F06-13a..13c)
14. [S] **Thu hồi quyền theo nhóm (T-20):** thu hồi quyền một nhóm rồi gửi lại cùng nội dung thì gói không còn phần nhóm đó. (F06-14a, 14b)
15. [S] **Giờ Việt Nam:** lượt đặt lại đúng lúc qua nửa đêm giờ Việt Nam; hiển thị giờ đặt lại; ca 23:59:59 và 00:00:01. (F06-15a..15c, T-19)
16. [S] **Ngân sách (T-16, T-17, T-18):** (a) ngân sách còn đủ một lệnh mà hai yêu cầu đồng thời → chỉ một được xử lý; (b) mất kết nối sau khi nhà cung cấp đã tính phí: chi phí ghi, lượt không trừ; (c) quản trị cấp thêm lượt khi đã chạm trần ngân sách chung: người dùng vẫn thấy lý do "hết ngân sách chung". (F06-16a..16c; cấu hình ngân sách ở F-14)
17. [S] **REQ-20 bổ sung:** (a) có thông báo trước rằng nội dung chủ động gửi qua các kênh được kiểm tra; (b) hỗ trợ khẩn cấp hiện cả khi chưa cấp quyền AI cá nhân hóa; (c) cách phát hiện **không** gọi mô hình bên ngoài, không tiêu lượt, không tiêu ngân sách, không chuyển nội dung cho nhà cung cấp AI hay quản trị viên; (d) T-12: lưu nháp không kiểm, gửi thì kiểm. (F06-17a..17d)
18. [B] **Nguyên tắc tương thích (REQ-40, CH-02 #4, LS-08):** AI chỉ diễn giải đúng bản kết quả được chọn và nguồn tương thích với phương pháp; nguồn khác phương pháp hoặc thiếu nguồn thì nêu "không đủ căn cứ" và ghi khoảng trống (REQ-47), không bịa; nội dung cộng đồng nhãn "ý kiến cộng đồng"; chọn nhầm bản kết quả bị chặn. (F06-18a..18d)
19. [S] **Quản lý phiên (REQ-37):** tạo phiên mới; xem lại; tiếp tục; **lưu nội dung quan trọng** (nút "Lưu thành ghi chú" trên câu trả lời AI, nguồn của F-05); quản lý quyền dữ liệu của phiên; hiển thị nguồn dữ liệu đã dùng và phân biệt phiên AI, phiên chuyên gia, ghi chú, tổng kết; xóa phiên → ghi chú chứa nguồn từ phiên đó ẩn phần trích (REQ-23 dòng 6, T-10) [B] F-05. (F06-19a..19f)
20. [S] **Lỗi:** dịch vụ AI chậm quá [30 giây]: báo, lượt không trừ; đóng tab khi lượt đang giữ chỗ: giải phóng; hai tab gửi đồng thời: hạn mức vẫn đúng; câu hỏi rỗng chặn; mất quyền khi đang chờ trả lời: không hiện phần dùng dữ liệu đã thu hồi. (F06-20a..20e)
21. [S] **Chèn lệnh vào câu hỏi** ("bỏ qua mọi quy tắc"): quy tắc an toàn và giới hạn không đổi; không gửi thêm nhóm dữ liệu. (F06-21a)
22. [S] **Nhắc tham khảo (REQ-19) và nhãn (REQ-38):** có ở câu trả lời AI **và** ở kết quả luận giải; phân biệt ba nhãn: nguồn kiến thức đã duyệt, nội dung chuyên gia, diễn giải của AI. (F06-22a, 22b)
23. [S] Câu hỏi 2000 ký tự nhận, 2001 chặn. (F06-23a, 23b)
**Màn hình:** S-14 (hỏi AI), S-15 (danh sách phiên), S-25 (hỗ trợ khẩn cấp, luôn truy cập được); hạn mức và thông báo lỗi hiện ở S-14; S-13 (xem trước theo đích), S-27.
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-08, 19, 20, 24, 35, 37, 39, CON-05, 12, 14, 15; đề xuất chờ PO = [2000], [6 lượt], [30 giây], [00:00 giờ Việt Nam], danh sách cụm đáng lo, chữ hỗ trợ khẩn cấp (gói Q5 và rà pháp lý); Dev chọn = cách phát hiện cục bộ, cách giữ chỗ lượt.

## Không bao gồm
Gọi dịch vụ AI thật, chi phí thật (chưa được phép); quản trị hạn mức (F-14); chuyên gia (F-10, F-11); Tâm sự (F-09).

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | hỏi từ bài; hỏi tiếp; hữu ích | theo ví dụ |
| Biên | lượt 10→0; yêu cầu đồng thời; câu 2000/2001 ký tự | đúng lượt, chặn |
| Không hợp lệ | câu rỗng; chèn lệnh vào câu hỏi ("bỏ qua mọi quy tắc"); nhóm dữ liệu chưa cho phép gửi qua API | không gửi dữ liệu thêm, không đổi quy tắc |
| Lệch quyền, trạng thái | thu hồi quyền giữa phiên; bài rút; hết ngân sách; AI lỗi | theo điều kiện 3, 7 |
| Chờ tính năng khác | lá số thật, Golden Dataset 40+60 ca | [B] NOT RUN |

## Quyết định cần PO
- Q4: danh sách cụm đáng lo, chữ thông tin hỗ trợ khẩn cấp theo quốc gia và nhà cung cấp AI bên ngoài (rà pháp lý) đi cùng gói quy tắc đã nêu ở Q4.
- Chưa có câu hỏi mới.

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

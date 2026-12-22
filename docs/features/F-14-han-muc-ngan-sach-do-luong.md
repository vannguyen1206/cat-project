# F-14 Quản trị hạn mức, ngân sách AI và số liệu đo lường

**Trạng thái:** Bản nháp (bản 3, 2026-12-21; bản mẫu mới có một phần, xem dòng "Mức" (R-06 đã sửa; chưa rà lại độc lập; không phải duyệt của PO))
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
Quản trị viên đặt 10 lượt mỗi ngày, cấp thêm 5 lượt cho Minh (có hiệu lực ngay trong ngày, trong trần). Bảng điều khiển: lượt đã dùng hôm nay 340, chi phí AI thực tế 12,40 USD (số khác nhau, hai cột). Chi phí chat chạm 50% của 35 USD (17,50): cảnh báo nhóm chat; chạm 50% tổng 50: cảnh báo tổng. Chat 34,90 đã dùng + 0,08 giữ chỗ + lần gọi cần 0,03 → chặn, không trừ lượt, không dùng dự phòng; tri thức đã duyệt và hỗ trợ vẫn dùng được (F-06). Cấp thêm lượt không vượt trần. Báo cáo Phụ lục A: D7 Retention hiển thị 3/14 = 21%; chỉ số "dùng lại ghi chú" hiển thị người mới lưu hôm qua ở nhóm "chưa đủ thời gian".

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
Mức: [P] kiểm được ở bản mẫu giả lập (cập nhật 2026-12-22: đã có **một phần** ở `prototype/ux-luong/` luồng UX07, chỉ màn hết lượt và AI tạm dừng; chưa chạy theo mã F14-xx, nên các ca này vẫn NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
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

## Bổ sung sau R-05 và trả lời PO vòng 6–7 (bản 2)
10. **Hai nhóm ngân sách (F14-N1, CON-14):** 35 USD cho chat AI và 15 USD dự phòng, tổng 50 USD; **không tự chuyển dự phòng sang chat**. Trước mỗi lần gọi kiểm nhóm và tổng: chi phí đã dùng, phần dành cho yêu cầu đang chạy, chi tối đa của lần gọi mới. Ví dụ: chat đã dùng 34,90, giữ chỗ 0,08, lần gọi cần 0,03 → chặn; không trừ lượt người dùng; không dùng dự phòng; tri thức đã duyệt và hỗ trợ khẩn cấp vẫn dùng được (T-16). Mất kết nối giữa chừng: ghi chi phí thực tế theo nhà cung cấp, tách "lượt thành công" khỏi "chi phí thực" (T-17). Theo dõi riêng chi phí Agent phát triển và chi phí AI người dùng. **Đây là ngân sách đề xuất, chưa phải khoản chi đã duyệt.**
11. **Cảnh báo 50/75/90% (đề xuất riêng cho chat và cho tổng):** mỗi mức một lần mỗi tháng và mỗi nhóm; nếu chi phí giảm rồi tăng lại thì không báo lại [Đ]; kênh cảnh báo hiển thị trong màn S-44 cho quản trị viên (REQ-27 không có thư này, không thêm).
12. **14 chỉ số Phụ lục A (F14-N2):** bảng riêng có cột: chỉ số | sự kiện nguồn | tính năng sinh sự kiện | tử số | mẫu số | cửa sổ quan sát | ví dụ tính. Chủ sự kiện: F-02 đăng ký/kích hoạt; F-04 đăng câu hỏi, đánh dấu hữu ích; F-05 lưu ghi chú, hỏi tiếp từ ghi chú; F-06 lượt AI; F-08 lưu kết quả; F-10 mời, bật; F-11 lịch, bàn giao. Quy tắc riêng giữ: Expert Supply báo ba số; Consultation loại "Cần kiểm tra"; Service Quality mẫu số gồm buổi đã đến hạn chưa giao; Community 48 giờ; Activation 7 ngày; D7 theo ngày lịch; North Star. Sự kiện không chứa nội dung riêng. Bảng chi tiết 14 hàng nằm ở `docs/test-data/CAT_Test_Pack_02/metrics-14.csv` (14 ca) và sẽ chép vào đặc tả khi chốt; **chưa kiểm từng hàng**.
13. **Hạn mức (F14-N4, F-14-R6-1, R6-3):** *đổi hạn mức mặc định* có hiệu lực từ ngày Việt Nam kế tiếp (PO Q5.7); *cấp thêm lượt cho một người* có hiệu lực ngay trong ngày, nằm trong trần ngân sách, không cộng dồn sang ngày sau (T-18: lượt tăng nhưng không gọi dịch vụ tính phí); hai quản trị cấp cùng lúc: cộng một lần theo yêu cầu đầu; mức cấp thêm tối đa mỗi người/ngày: chờ PO [Đ]. "Dừng khẩn cấp" (chặn mọi lần gọi AI trả phí): **chờ PO, chưa xây**, tách khỏi cấp thêm.
14. **Sở hữu (F14-N3, C2):** REQ-12 thuộc F-10, S-40 thuộc F-10; ma trận sửa tương ứng. ĐK 9 viện CON-10 và T-22 (Hồ sơ di động, p75 so với trung bình) (F14-N5).

15. **ĐK T-16/T-17 (F-14-R6-2) [S]:** T-16: lần gọi vượt nhóm chat (hoặc tổng) bị chặn trước khi gọi, không trừ lượt, không dùng dự phòng; T-17: mất kết nối giữa chừng vẫn ghi chi phí thực tế, "lượt thành công" và "chi phí thực" là hai số riêng. (F14-15a..15d)
16. **Bảng 14 chỉ số Phụ lục A (F14-N2):** (tử số / mẫu số / cửa sổ theo Phụ lục A; sự kiện không chứa nội dung riêng và không mã bài, CON-17)
| # | Chỉ số | Sự kiện nguồn | Chủ sự kiện | Tử số / mẫu số / cửa sổ | Ví dụ giả |
|---|---|---|---|---|---|
| 1 | Người dùng đăng ký (100) | đăng ký, xác nhận email | F-02 | người duy nhất đã xác nhận email, đủ 18 tuổi | 12 người |
| 2 | Chuyên gia tham gia (5–10) | lời mời, bật hồ sơ, hành động | F-10 (hành động: F-04/F-11) | báo ba số: mời / kích hoạt / có hành động | 6 / 4 / 3 |
| 3 | Chuyên gia hoạt động (≥5/tuần) | hành động chuyên gia | F-04, F-11 | theo từng tuần; chỉ từ chối lịch không tính | tuần 2: 3 |
| 4 | Activation (≥60%) | lưu kết quả lá số | F-08 | đã lưu trong 7 ngày kể từ đăng ký / người đăng ký đủ 7 ngày | 6/10 |
| 5 | AI Adoption (≥50%) | lượt AI thành công | F-06 | người gửi ≥1 câu thành công / người đăng ký | 5/12 |
| 6 | AI Quality (≥70%) | đánh giá hữu ích (REQ-46) | F-06 | hữu ích / phản hồi đã đánh giá; <20% có đánh giá: cảnh báo độ phủ; mẫu số 0: "Chưa có dữ liệu" | 7/9 |
| 7 | Community (≥75%) | đăng câu hỏi, phản hồi, đánh giá | F-04 | câu hỏi có phản hồi hữu ích trong 48 giờ / câu hỏi đủ 48 giờ; bài bị gỡ nêu riêng | 3/4 |
| 8 | Notes (≥30%) | lưu ghi chú | F-05 | người có ≥1 ghi chú / người đăng ký | 4/12 |
| 9 | Dùng lại ghi chú (≥20%) | lưu ghi chú, hỏi từ ghi chú | F-05 | gửi câu hỏi từ ghi chú trong 7 ngày kể từ lần lưu đầu / người đủ 7 ngày; nhóm "chưa đủ thời gian" riêng | 1/5 |
| 10 | D7 Retention (≥20%) | đăng nhập và hành động | F-02 | có hành động đúng ngày lịch thứ 7 / người có ngày D7 đã kết thúc | 3/14 = 21% |
| 11 | Yêu cầu đặt lịch hợp lệ (≥10) | gửi yêu cầu đặt lịch | F-11 | đếm yêu cầu, không đếm người | 4 |
| 12 | Phiên đã diễn ra (≥5) | trạng thái lịch hẹn | F-11 | "Đã diễn ra" và không "Cần kiểm tra"; đang phản đối: báo riêng | 2 |
| 13 | Tổng kết đúng hạn (≥90%) | trạng thái bàn giao | F-11 | giao lần đầu không muộn hạn / buổi đã diễn ra đã đến hạn (kể cả chưa giao); trễ vẫn là trễ | 4/5 = 80% |
| 14 | Sự cố lộ dữ liệu (0) | nhật ký sự cố | quản trị | số sự cố xác nhận | 0 |
North Star (đề xuất, thử): người duy nhất mỗi tuần đánh dấu hữu ích ≥1 lần (loại nội bộ, loại tự đánh giá nội dung mình tạo). Ví dụ giả chỉ để minh họa công thức. Bảng này đối chiếu với `CAT_Test_Pack_02/metrics-14.csv` khi rà. Bảng "Sự kiện đo" cũ và ĐK 6 viết "không nội dung, không mã bài": thống nhất = **không nội dung riêng; không mã bài riêng tư**.

## Điều kiện bổ sung theo Bộ 02 (đóng khoảng trống ánh xạ; mức [S]; **NOT RUN**; oracle của Bộ 02 là đề xuất)
17. [S] (B2-14-01; CON-05,T-15,REQ-29) Lượt không bằng API call: **Tiền điều kiện:** U1 còn 1 lượt, một câu gọi 2 lần; câu khác đồng thời. **Bước:** Gửi cả hai, câu hợp lệ trả xong. **Mong đợi:** Một lượt thành công; 2 lần gọi tính chi riêng; không cho âm lượt.


## Bổ sung Review 10
Ghi chú chung: B2-14-01 đã có ĐK 17 (một câu gọi hai lần = một lượt, hai khoản chi); ĐK 18 chỉ làm rõ thêm vế "lỗi/retry" và ba tình huống ngưỡng khác nhau. ĐK 19 (B2-14-04) là **đề xuất [Đ]**: **Dev đánh giá khả năng kiểm soát; PO xác nhận**. Không đổi 35/15/50 USD, 10 lượt/ngày, không tự chuyển dự phòng sang chat. Mệnh đề khác đã có ĐK (B2-14-02, 03, 05, 06, 07, 08) được ánh xạ ở `reviews/R-16b-delta-spec-nhom-1b.md`. Mọi ca **NOT RUN**; dữ liệu giả; không chi tiền thật.

18. [S] (B2-14-01, B2-14-02; CON-05, CON-14, CON-15; nối ĐK 4, 15, 17, mục 10) **Lượt khác số lần gọi; chi thực ghi mọi lần có phí; ba tình huống ngưỡng khác nhau:**
   (a) **Một phản hồi thành công = một lượt** dù phía sau gọi nhiều lần (ĐK 17); chi thực **ghi từng lần gọi có phí**, kể cả lần lỗi, lần mất kết nối và lần tự thử lại; thử lại tự động không trừ thêm lượt.
   (b) **Ba tình huống không được gộp:** (b1) *chat đã dùng 35 USD* (chạm nhóm chat; dự phòng 15 USD còn): AI chat bị chặn trước khi gọi, **không** dùng dự phòng cho chat, tác vụ thuộc nhóm dự phòng còn chạy trong phần dự phòng; người dùng thấy "hết ngân sách chung"; (b2) *tổng đã chi 50 USD* (chạm tổng): mọi tác vụ AI tính phí dừng; người dùng thấy "hết ngân sách chung"; (b3) *U1 đã dùng hết 10 lượt* (hạn mức cá nhân, ngân sách còn): chỉ U1 bị chặn, thấy "hết lượt cá nhân", người khác vẫn hỏi được; quản trị viên cấp thêm lượt cho U1 mở lại được **chỉ khi** còn trong trần (b1/b2 thì cấp thêm lượt vẫn không gọi được, ĐK 4).
   **Kết quả quan sát được:** màn S-44 hiện lượt và chi phí là hai số riêng; mỗi tình huống có chỉ báo riêng cho quản trị viên (nhóm nào chạm, tổng, hay một người); ba thông báo người dùng đúng CON-15 (không dùng "lỗi dịch vụ" thay "hết"). *(2026-12-22, Q10: chữ người dùng thấy ở b1, b2 trong bản nháp là "AI đang tạm dừng", thay "hết ngân sách chung".)* **Bị cấm:** dùng một số cho cả lượt và chi; trừ lượt cho lần lỗi; bỏ chi của lần lỗi hoặc retry; dùng dự phòng cho chat. Tra cứu bài đã duyệt, lịch sử và hỗ trợ an toàn dùng được ở cả ba tình huống. (F14-18a..18d)
19. [B] **[Đ] (B2-14-04; CON-05, CON-14; nối ĐK 8, F-06 ĐK 15; **Dev đánh giá khả năng kiểm soát; PO xác nhận**)** **Kỳ ngày và kỳ chi tháng theo giờ Việt Nam; lần gọi qua 0h:**
   **Quy tắc đề xuất:** (1) hạn mức lượt tính theo **ngày giờ Việt Nam**, đặt lại lúc 00:00 giờ Việt Nam (ĐK 8, F-06 ĐK 15); (2) chi vận hành tính theo **tháng giờ Việt Nam**; (3) **mỗi lần gọi đã được cấp phép/giữ chỗ gắn với kỳ tháng tại thời điểm bắt đầu lần gọi**; (4) lần gọi đang chạy qua 0h ngày 1 vẫn được **đối soát và ghi vào kỳ cũ** (kỳ bắt đầu), không chuyển sang kỳ mới, không tính lại phí; (5) **không giải giữ chỗ** của lần gọi đang chạy cho tới khi có kết quả (thành công, lỗi hoặc xác nhận mất kết nối); (6) lần gọi **mới** bắt đầu sau 0h ngày 1 kiểm ngân sách **kỳ mới** (35/15/50 USD của kỳ đó), không bị khoản chi hay giữ chỗ của kỳ cũ làm thay đổi trần kỳ mới; (7) kỳ đối soát hoá đơn của nhà cung cấp có thể khác tháng giờ Việt Nam: chỉ tách dữ liệu đối soát, không đổi kỳ ngân sách của CAT; (8) lượt của một yêu cầu gắn **ngày giờ Việt Nam lúc gửi** [Đ, PO xác nhận] *(2026-12-22: hiểu là ngày CAT nhận yêu cầu, ĐK 21, 25)*. Giữ chỗ **lượt người dùng** (giải phóng khi lỗi hoặc đóng tab, F-06 ĐK 20) khác giữ chỗ **ngân sách** của lần gọi đang chạy (điểm 5); hai việc không được lẫn.
   **Tiền điều kiện/ca:** 31/12 23:59:59 và 1/1 00:00:01 giờ Việt Nam; (a) hai lần hỏi cách nhau 2 giây qua mốc: hai ngày khác nhau, U1 có lượt đầy ở ngày mới; (b) lần gọi giả bắt đầu 31/12 23:59:55, hoàn thành 1/1 00:00:20 với chi 0,03; (c) lần gọi mới 1/1 00:00:01 khi kỳ cũ đã chạm 35 USD chat; (d) lần gọi (b) mất kết nối sau mốc, nhà cung cấp đã tính phí. **Kết quả quan sát được:** (b) khoản 0,03 nằm ở tháng 12, không ở tháng 1; giữ chỗ còn nguyên đến khi có kết quả; (c) được kiểm theo ngân sách tháng 1 và vì thế qua được kiểm hạn mức kỳ mới; (d) chi vẫn được ghi vào tháng 12, không mất; số cảnh báo 50/75/90% mỗi kỳ một lần, không báo trùng qua mốc. **Bị cấm:** chuyển chi của lần gọi tháng cũ sang tháng mới để "né" trần; giải giữ chỗ sớm; mất chi; mở lại cảnh báo đã báo trong cùng kỳ. **Dev trình khả năng kiểm soát** (ví dụ khi nhiều lần gọi nền cùng lúc qua mốc) và **PO xác nhận** các điểm (1)-(8) trước khi chuyển [S]. (F14-19a..19e)


## Bổ sung Review 12
Căn cứ đối chiếu: prompt hợp nhất sau Review 11 mục 2 (Q09, Q10), 3.3 (bảng sáu tình huống), 4.1.8 (cách đo dịch vụ), 9.3 mục 4 (thử giá trị). Mọi điều dưới đây **NOT RUN**; dữ liệu giả; không chi tiền thật; không đổi 10 lượt/ngày, 35/15/50 USD, không tự chuyển dự phòng sang chat; **không thêm chỉ số mới vào Phụ lục A**; số đo ở đây không phải tiêu chí nghiệm thu (CON-17). **Ba lớp:** *đã có căn cứ* = REQ-29, 30, 46; CON-05, 14, 15, 17; Phụ lục A và ĐK nêu trong từng mục; *chỉ đạo PO mới* = mục 0 (đặt lịch trước, mua sau) chỉ tác động **cách đếm** ở ĐK 23; *đề xuất* = phần còn lại, nhãn [Đ].
**Mâu thuẫn dẫn chiếu ghi nhận (không sửa CH-06):** CH-06 bản 2 mục 7 viết "F-14 ĐK 4 phải sửa kèm"; ĐK 4 của tệp này là "chạm trần". Quy tắc "không mã bài" nằm ở ĐK 6 và đã được thống nhất ở cuối mục 16 thành "không nội dung riêng; không mã bài riêng tư". Khi PO xét CH-06, dẫn chiếu đúng là **ĐK 6 và câu thống nhất ở mục 16**.

20. [S] **Chủ trì: F-14; hiển thị cho người dùng: F-06.** (CON-14, 15; làm rõ ĐK 18(b1), (b2); prompt 3.3) **Khi chạm trần chat hoặc trần tổng, phần không tốn chi phí AI vẫn chạy và người dùng không thấy số tiền nội bộ.** **Tiền điều kiện:** (b1) chat đã dùng 35,00 USD, tổng 41,20 USD; (b2) tổng 50,00 USD. **Hành động:** U1 đọc bài, lưu và sửa ghi chú, mở S-24 thu hồi một quyền, gửi yêu cầu xóa một phiên AI, mở S-25, rồi gửi câu hỏi AI. **Kết quả quan sát được:** mọi thao tác không tốn chi phí AI chạy bình thường ở cả hai ca; câu hỏi AI bị chặn trước khi gọi, không trừ lượt; (b1) chỉ tác vụ thuộc nhóm chat dừng, tác vụ thuộc nhóm dự phòng vẫn chạy trong phần dự phòng (như ĐK 18(b1)); (b2) mọi tác vụ AI tính phí dừng; người dùng **không** thấy số USD, phần trăm hay tên nhóm ngân sách; quản trị viên thấy nhóm nào chạm (ĐK 18). Chữ người dùng thấy ("hết ngân sách chung" hiện hành, hay "AI đang tạm dừng" theo prompt) **chờ PO** *(2026-12-22: bản nháp thử dùng "AI đang tạm dừng")*. **Hành vi bị cấm:** chặn ghi chú, quyền dữ liệu, xóa dữ liệu hay hỗ trợ vì hết ngân sách; hiện số tiền nội bộ; dùng dự phòng cho chat. (F14-20a, 20b; ca LDA-16)
21. [B][Đ] (**Dev xác minh khả năng đối soát; PO xác nhận**; đọc kèm ĐK 19, không thay ĐK 19) **Chủ trì: F-14; lượt: F-06.** (CON-05, 14; T-19; prompt 3.3 dòng "Kỳ tháng đổi khi còn lượt đang chạy") **Một lượt nhiều lần gọi vắt qua mốc ngày hoặc tháng giờ Việt Nam.** **Tiền điều kiện:** U1 gửi câu hỏi lúc 31/12 23:59:50 giờ Việt Nam, CAT nhận lúc 23:59:52; lần gọi 1 bắt đầu 23:59:53, chi 0,004; lần gọi 2 (tự thử lại) bắt đầu 1/1 00:00:04, chi 0,006; câu trả lời thành công lúc 00:00:09. **Kết quả quan sát được:** **một** lượt, tính vào **ngày 31/12** (ngày CAT nhận yêu cầu); không đếm lại khi nhận kết quả; ngày 1/1 U1 có đủ 10 lượt; chi 0,004 ghi kỳ tháng 12, chi 0,006 ghi kỳ tháng 1 (mỗi lần gọi theo thời điểm **bắt đầu** của chính lần gọi đó, đúng ĐK 19 điểm 3, 4); lần gọi 2 kiểm ngân sách kỳ tháng 1 trước khi gọi (ĐK 19 điểm 6, F-06 ĐK 30). **Làm rõ:** ĐK 19 điểm 8 ghi "ngày giờ Việt Nam lúc gửi"; prompt ghi "ngày bắt đầu yêu cầu được nhận"; đề xuất hiểu "lúc gửi" là **thời điểm CAT nhận yêu cầu** để một mốc duy nhất kiểm được; PO xác nhận. **Hành vi bị cấm:** hai lượt cho một câu trả lời; dồn chi của lần gọi 2 về kỳ tháng 12; bỏ chi lần gọi 1. (F14-21a..21c; ca LDA-17)
22. [Đ] **Đề xuất phân tích thử, không phải chỉ số Phụ lục A, không phải điều kiện nghiệm thu.** (Phụ lục A dòng "Dùng lại ghi chú" = mục 16 hàng 9; CON-17; prompt 9.3 mục 4) **Nhóm người đã lưu ghi chú lần đầu, quan sát đủ 7 ngày.** **Định nghĩa đề xuất:** nhóm = người có lần lưu ghi chú đầu tiên và đã qua đủ 7 ngày lịch Việt Nam kể từ lần lưu đó; tử số = người trong nhóm có **ít nhất một ngày lịch khác ngày lưu** trong 7 ngày đó mà **sửa lời tự viết của chính ghi chú đó hoặc gửi câu hỏi từ ghi chú đó** (F-05 ĐK 21) *(2026-12-22: mở thành "từ nội dung đã lưu"; định nghĩa thử và ca giả ở ĐK 27)*; mẫu số = số người trong nhóm; người chưa đủ 7 ngày ở nhóm "chưa đủ thời gian". **Khác hàng 9 hiện có:** hàng 9 chỉ đếm "gửi câu hỏi từ ghi chú" và không loại cùng ngày; biến thể này thêm "ghi thêm" và đòi "ngày khác". **Dữ liệu:** chỉ sự kiện (có/không, khi nào, loại); **không thu nguyên văn ghi chú**, không độ dài chữ, không mã nguồn riêng tư; loại tài khoản nội bộ và đội kiểm thử. **PO chọn:** giữ hàng 9 như hiện hành, hay chạy thêm biến thể này như phân tích thử trong pilot (không thay hàng 9). Ví dụ giả: nhóm 8 người đủ 7 ngày; 3 người quay lại ngày khác (2 sửa lời tự viết, 1 hỏi tiếp) → 3/8 = 38%; 2 người lưu hôm qua ở nhóm "chưa đủ thời gian". (ca LDA-19)
23. [S][Đ] (vế sự kiện lịch theo F-11 ĐK 39, **[B]** tới khi F-11 được duyệt) **Chủ trì: F-14 (cách đếm); sự kiện: F-10, F-11.** (Phụ lục A hàng 2, 3, 11, 12, 13; RR11-23, RR11-24; prompt 4.1.8, 9.3 mục 4) **Đo dịch vụ chuyên gia theo từng chặng, tách miễn phí, có phí, nội bộ, được mời.** **Kết quả quan sát được:** báo cáo đếm **riêng** từng chặng: yêu cầu hợp lệ, chuyên gia phản hồi, đề nghị cụ thể, khách đồng thuận, lịch xác nhận, buổi diễn ra, giao đúng hạn; khử trùng theo yêu cầu (đổi giờ trong cùng yêu cầu không là khách mới); mỗi số mang nhãn nguồn lịch: **thử nội bộ**, **được mời**, **tự đến**, và hình thức: **pilot miễn phí** hay **có phí (mô phỏng)**; tỷ lệ mua có phí tính **chỉ** trên nhánh có phí, không gộp lịch miễn phí; khảo sát mức sẵn sàng trả tiền (nếu PO duyệt) báo riêng là "ý định", không phải doanh thu; mẫu số giao đúng hạn = nghĩa vụ đã đến hạn sau khi loại "Không áp dụng", kể cả ca còn nợ (hàng 13). **Hành vi bị cấm:** suy ra doanh thu từ lượt đặt miễn phí; dùng tỷ lệ từ chối làm thước đo phạt chuyên gia; gộp nhóm được mời vào số "đạt" mục tiêu ≥ 10, ≥ 5; đọc nội dung yêu cầu hay tổng kết để phân loại. **Lớp:** hàng 2, 3, 11–13 và RR11-23/24 = đã có căn cứ; thứ tự chặng (yêu cầu → đề nghị → đồng thuận → xác nhận) = chỉ đạo PO mục 0; tên sự kiện từng chặng theo F-11 ĐK 23–39 và 54, nối trực tiếp F-11 ĐK 39 (cập nhật 2026-12-22, R23-02; bảng nối ở ĐK 26); nhãn nguồn lịch, tách có phí = đề xuất [Đ]. (F14-23a..23c)
24. [B] (**chờ PO duyệt CH-06**; không sửa F-01 bản 3) **Chủ trì: F-14 (số đo); hành vi đánh dấu: F-01 bản sau nếu CH-06 được duyệt; phản hồi cộng đồng F-03 ĐK 20, AI F-06 ĐK 9.** (REQ-46; Phụ lục A hàng 6; CH-06 mục 2, 3, 5; Q09) **"Hữu ích" của bài Khám phá đo theo tài khoản, bài và phiên bản hiệu lực.** **Kết quả quan sát được (nếu CH-06 được duyệt):** sự kiện ghi (tài khoản, mã bài công khai, phiên bản, giá trị, thời điểm), không nội dung; một tài khoản tối đa một lựa chọn trên mỗi phiên bản, bỏ chọn được, bấm lặp không cộng trùng; **v2 không kế thừa** lượt của v1; báo cáo ghi rõ **số lượt theo phiên bản** khác **số người duy nhất**; không hiện số công khai; không tự đánh dấu sau đăng nhập. **Chưa duyệt CH-06:** không có sự kiện "hữu ích" cho bài Khám phá; hàng 6 chỉ gồm câu trả lời AI (hiện hành). **Hành vi bị cấm:** ghi lượt cho v1 hay v2 khi khách bấm trước đăng nhập (ca 01 mục 8); trộn lượt hai phiên bản; dùng lượt hữu ích làm bằng chứng chuyên môn. (F14-24a..24c; ca LDA-01)

## Bổ sung phản hồi Review 12 (2026-12-22)
Căn cứ: `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 5 (Q10), mục 6 (R23-02, R23-06), mục 7. **NOT RUN**; dữ liệu giả; đưa vào bản nháp để thử, **chờ PO xác nhận**. **Không duyệt chi.** Năm chỉ số dưới đây dùng để vận hành dịch vụ, **không thêm vào Phụ lục A**, không phải điều kiện nghiệm thu.

25. [S][Đ] (vế kỳ chi tháng **[B]**, ĐK 19, 21) **Chủ trì: F-14; hiển thị: F-06.** (CON-05, 14, 15; Q10) **Cách tính lượt và chi dùng để thử.**
| Việc | Quy tắc thử |
|---|---|
| Hạn mức | 10 lượt **thành công** mỗi người mỗi ngày, ngày theo giờ Việt Nam |
| Ngày tính lượt | ngày CAT **nhận** yêu cầu, chỉ ghi khi kết quả thành công |
| Lỗi, mất kết nối, bị giữ vì mất quyền | không tiêu lượt; lượt giữ chỗ được trả về đúng ngày nhận |
| Chi | ghi **từng lần gọi có phí**, kể cả lần lỗi và lần tự thử lại |
| Trần dự kiến | chat 35 USD; dự phòng 15 USD tách riêng, không tự chuyển sang chat; tổng tối đa 50 USD |
| Khi dừng chi chat | người dùng thấy "AI đang tạm dừng"; không thấy số tiền |
   **Ca giả:** U1 đã có 9 lượt thành công ngày 21/12. Yêu cầu A nhận 23:59:50, xong 00:00:08 ngày 22/12: ghi lượt thứ 10 của **21/12**; ngày 22/12 còn đủ 10. Nếu A lỗi: 21/12 vẫn 9 lượt, khoản phí đã phát sinh vẫn ghi. **Hành vi bị cấm:** trừ lượt cả hai ngày; coi trần là đã duyệt chi; dùng dự phòng cho chat. (F14-25a..25c; ca LDA-17)

26. [B][Đ] (chờ F-11 và CH-07 được duyệt; chỉ dữ liệu giả) **Chủ trì: F-14 (định nghĩa, báo cáo); sự kiện: F-11 ĐK 39, 54.** (R23-02, R23-06; nối ĐK 23) **Năm chỉ số vận hành đặt lịch.**
| Chỉ số | Tử số, mẫu số hoặc cách đo | Tách riêng | Sự kiện nguồn ở F-11 |
|---|---|---|---|
| 1. Thời gian chờ phản hồi | từ lần **gửi hợp lệ đầu tiên** đến **phản hồi có nội dung đầu tiên** của chuyên gia (nhận, đề xuất khác, hỏi làm rõ, từ chối); báo trung vị và P90 | chưa phản hồi; hết hạn; khách rút | ĐK 54(a), (b), (g); hạn ĐK 31, 44 |
| 2. Lượt trao đổi đến khi chốt | số lượt có nội dung của **hai bên** sau lần gửi đầu tới đồng thuận **đầu tiên**, **gồm** lần khách đồng ý; không đếm thư tự động, bấm trùng, thao tác mua | yêu cầu không chốt | ĐK 54(b), (c) |
| 3. Mất giờ trước đồng thuận | số yêu cầu duy nhất khách chọn giờ còn hiển thị nhưng mất vì **tranh chỗ** / số yêu cầu duy nhất **có thử đồng ý** | hết hạn; hết tải (suất trả bài, số buổi trong ngày hoặc suất pilot) | ĐK 54(d); tám điều kiện ĐK 40 |
| 4. Tỷ lệ bỏ giữ chỗ | (giữ hợp lệ hết hạn chưa bắt đầu thanh toán + khách chủ động bỏ trước thanh toán) / tổng lượt giữ hợp lệ **đã kết thúc** | lỗi; chờ đối soát. Gói 0 đồng: "không áp dụng" | ĐK 54(e) [B] |
| 5. Lịch hủy vì quá tải | **số đếm** lịch chính thức duy nhất đã hủy với lý do quá tải được ghi nhận | chuyên gia từ chối trước khi chốt không tính | ĐK 54(f) |
   **Quy tắc chung:** khử trùng theo yêu cầu, giữ chỗ hoặc lịch; loại tài khoản nội bộ hoặc báo riêng; luôn ghi số đếm cạnh tỷ lệ; mẫu số 0 ghi "chưa có dữ liệu"; không đọc nội dung yêu cầu để phân loại; không xếp hạng hay phạt chuyên gia bằng năm số này. P90 thử theo cách "xếp tăng dần, lấy giá trị ở vị trí làm tròn lên của 90% số mẫu" [Đ].
   **Ca giả (10 yêu cầu Y01–Y10, gói 60 phút giả lập có phí):** bảy yêu cầu có phản hồi sau 1, 2, 3, 4, 6, 8, 20 giờ; Y08 hết hạn, Y09 khách rút, Y10 còn chờ → trung vị **4 giờ**, P90 **20 giờ**, kèm "1 hết hạn, 1 rút, 1 chưa phản hồi". Bốn yêu cầu chốt với 2, 4, 2, 4 lượt → trung vị **3**; sáu yêu cầu không chốt báo riêng. Bảy yêu cầu Y01–Y07 đều có thử đồng ý; chốt được Y01–Y04. Y05 mất vì tranh chỗ → **1/7 = 14%**; Y06 hết hạn, Y07 hết suất trả bài, báo riêng. Năm lượt giữ (Y01, Y02 mua xong; Y03 chờ đối soát; Y04 hết hạn, xin đề nghị lại trong cùng yêu cầu, đồng ý lại rồi tự bỏ) → **2/4 = 50%**, một chờ đối soát báo riêng. Lịch của Y02 hủy vì quá tải; Y07 sau lần thử không đạt thì xin giờ khác trong cùng yêu cầu và bị chuyên gia **từ chối trước khi chốt**, không tính vào chỉ số 5 → **1**. **Đối chứng:** nhánh miễn phí, chỉ số 4 ghi "không áp dụng"; kỳ không ai thử đồng ý, chỉ số 3 ghi "chưa có dữ liệu", không ghi 0%. (F14-26a..26f; ca LDA-32)
   **Đối chiếu:** khớp `design/dat-lich-trang-thai-va-thong-bao.md` mục 4a bản 2026-12-22 (bản 21/12 của tệp đó tính khác ở cả năm chỉ số, đã được thay).

27. [Đ] **Ca thử cho ĐK 22, chỉ dữ liệu giả, không phải số đo thật.** (Review 12 mục 7) **Định nghĩa thử:** ngày lưu đầu tiên là D0; cửa sổ là bảy ngày lịch Việt Nam D1–D7; đủ quan sát từ 00:00 D8. **Mẫu số:** người đủ quan sát. **Tử số:** người trong đó có ít nhất một lần, ở D1–D7, **ghi thêm** vào lời tự viết hoặc **hỏi tiếp** từ nội dung đã lưu; mỗi người đếm **một** lần. Chỉ đăng nhập hoặc mở đọc không tính.
| Người giả | D0 | Việc đã làm | Đếm |
|---|---|---|---|
| P01 | 01/12 | ghi thêm D2 | có |
| P02 | 01/12 | ghi thêm D3 và hỏi tiếp D5 | có, một lần |
| P03 | 01/12 | hỏi tiếp D7 lúc 23:59 | có |
| P04 | 01/12 | hỏi tiếp ngay D0 | không |
| P05 | 01/12 | ghi thêm D8 lúc 00:00 | không, ngoài cửa sổ |
| P06 | 01/12 | mở đọc D4 | không |
| P07 | 01/12 | không trở lại | không |
| P08 | 01/12 | chỉ đăng nhập D1 | không |
| P09, P10 | 20/12 | P09 ghi thêm 21/12 | nhóm "chưa đủ thời gian" |
| X1 (nội bộ) | 01/12 | ghi thêm D2 | loại |
   **Kết quả mong đợi khi xem lúc 12:00 ngày 21/12:** **3/8 = 38%** (37,5%), 2 người chưa đủ thời gian. Nhóm chưa có ai đủ quan sát: "chưa có dữ liệu". Dữ liệu đo không chứa nguyên văn, độ dài chữ hay mã nguồn riêng tư. **Hành vi bị cấm:** đưa 38% vào báo cáo thật; thay hàng 9 của Phụ lục A; đếm lượt thay cho người. (F14-27a..27d; ca LDA-19)

# F-13 Xóa dữ liệu theo yêu cầu: từng mục và toàn bộ tài khoản

**Trạng thái:** Bản nháp (**bản 5, 2026-12-22**: sửa ĐK 20 theo Review 12 mục 2 #15, đóng chỗ trái với F-12 mục 8 (R23-05); sửa ĐK 21 cho lịch chờ cũ; bản 4 MD5 `7e70421120048a8105084fe8a4160f98`. Lịch sử: bản 4, 2026-12-21: sửa R20-03 ở ĐK 19, chú thích mục 12, thêm "Bổ sung Review 12" ĐK 20–21; bản 3 MD5 `d4fcd62dd046e15fd5e61f7a200beec3`; chưa rà lại độc lập; không phải duyệt của PO)
**Duyệt:** chưa. **Agent không ghi PO đã duyệt.**
**Xong:** chưa

## Tóm tắt
Người dùng xóa từng lá số, ghi chú, lịch sử trao đổi AI, "Tâm sự" và toàn bộ tài khoản. Khi yêu cầu xóa được xác nhận, dữ liệu ngừng hiển thị và ngừng được dùng ở mọi nơi (hồ sơ, cộng đồng, chuyên gia, AI, tìm kiếm); hoàn tất xử lý tối đa 30 ngày theo chính sách được duyệt. Xóa bài công khai có câu trả lời xử lý theo REQ-18; nội dung đã xóa không khôi phục được qua email cũ, AI, hồ sơ hay tổng hợp.

## Phục vụ
- REQ-18, REQ-23 (hệ quả), CON-04, REQ-41 (xóa một kết quả), REQ-45; T-09, T-10; VIS-04 (phần xóa); LS-10.
- REQ-18 trước đây chưa có chủ (R-03); nay F-13.

## Ranh giới trách nhiệm
- F-13 sở hữu: luồng yêu cầu và xác nhận xóa, phạm vi xóa, trạng thái "đang xóa", hệ quả ở mọi tính năng, hồ sơ chuyên gia và lịch khi xóa tài khoản.
- Mỗi tính năng khác hiển thị đúng hệ quả (F-03, F-04, F-05, F-06, F-08, F-09, F-11).
- Cách xóa kỹ thuật (bản sao lưu, chỉ mục, bộ nhớ AI, dữ liệu trung gian) do Dev chọn; Product giữ yêu cầu "ngừng hiển thị và dùng ngay, hoàn tất tối đa 30 ngày".

## Ví dụ với giá trị thật (dữ liệu giả)
Lan xóa lá số cr-000101: lá số biến khỏi hồ sơ; bài đăng công khai A của Lan **vẫn còn**, phần lá số kèm bài biến mất khỏi bài; quyền chuyên gia đang đọc lá số bị thu hồi. (Việc **xóa bài A** là thao tác khác: khi Lan xóa A thì A ngừng hiển thị cho mọi người; phản hồi B của Minh chỉ còn trong hồ sơ riêng của Minh, không thấy lại phần trích A hay lá số; ghi chú trích A của Minh mất phần trích, giữ lời tự viết.) Lan xóa tài khoản: nhập "XÓA" và mật khẩu, thấy "Đang xóa, hoàn tất trong tối đa 30 ngày"; đăng nhập lại không được; thư cũ mở bài đã xóa thấy S-28 "Nội dung không khả dụng".

## Thông tin hiển thị hoặc lưu
| Tên | Ý nghĩa | Ví dụ | Quy tắc |
|---|---|---|---|
| Yêu cầu xóa | loại, đối tượng, thời điểm, trạng thái | lá số, cr-000101, xác nhận | cần xác nhận riêng; tài khoản cần mật khẩu |
| Trạng thái xóa | đã xác nhận (ngừng ngay), đang xử lý, hoàn tất | đang xử lý | hoàn tất tối đa [30 ngày] |
| Phạm vi | dữ liệu gốc, liên quan, bộ nhớ AI, chỉ mục, trung gian, sao lưu, phiên bản | | theo CON-04 |
Tham số trong ngoặc vuông là **đề xuất chờ PO**; [Đ] là đề xuất của Agent chưa phải yêu cầu đã duyệt.

## Cách hoạt động
1. Từ hồ sơ chọn xóa một mục hoặc tài khoản; xem tác động (ví dụ "3 ghi chú trích mục này sẽ mất phần trích"); xác nhận (tài khoản: mật khẩu và chữ xác nhận).
2. Khi xác nhận: ngừng hiển thị và ngừng dùng **ngay** ở hồ sơ, Cộng đồng, chuyên gia, AI, tìm kiếm.
3. Xóa bài công khai A có B: theo REQ-18 (ẩn cả luồng với công chúng; tác giả B xem phần tự viết trong hồ sơ riêng; nếu không tách an toàn được thì ẩn cả phần liên quan); mở A từ email cũ, AI, hồ sơ hay tổng hợp không khôi phục.
4. Xóa tài khoản: kết thúc mọi phiên; hủy lịch chưa diễn ra (F-11); hồ sơ chuyên gia xử lý riêng; tên hiện "Người dùng đã xóa".
5. Xóa kết quả lá số chỉ xóa bản đó và các tham chiếu chỉ thuộc nó (REQ-41).

## Điều kiện hoàn thành
Mức: [P] kiểm được ở bản mẫu giả lập (cập nhật 2026-12-22: đã có **một phần** ở `prototype/ux-luong/` luồng UX06, chỉ yêu cầu xóa khi bị khóa; chưa chạy theo mã F13-xx, nên các ca này vẫn NOT RUN), [S] phần mềm thật (NOT RUN), [B] chờ tính năng khác.
1. [S] Khi xác nhận xóa thì ngay ở mọi nơi nội dung không hiển thị và không được dùng (hồ sơ, Cộng đồng, chuyên gia, AI, tìm kiếm). (F13-1a..1e)
2. [S] Với T-09: xóa A có B và ghi chú C → luồng ẩn với công chúng, B xem phần tự viết, C mất phần trích giữ lời tự viết. (F13-2a..2c)
3. [S] Khi mở A từ email cũ, AI, hồ sơ, tổng hợp thì không khôi phục. (F13-3a..3d)
4. [S] Khi xóa lịch sử AI thì phần trích ghi chú từ phiên đó ẩn (T-10). (F13-4a)
5. [S] Khi xóa tài khoản **người dùng**: phiên kết thúc, đăng nhập lại như sai mật khẩu, lịch chưa diễn ra hủy (bàn giao "Không áp dụng") và báo chuyên gia; tổng kết còn nợ: "Kết thúc không bàn giao" với lý do. (F13-5a..5c)
5b. [S] Khi xóa tài khoản **chuyên gia**: hồ sơ và gói ngừng công khai ngay; lịch chưa diễn ra bị **hủy**, bàn giao "Không áp dụng", người dùng nhận một thư theo bảng F-11; bàn giao còn nợ: "Kết thúc không bàn giao" lý do "tài khoản chuyên gia bị xóa" [Đ], không suy ra hoàn tiền; tổng kết đã giao vẫn ở người dùng; chuyên gia không còn quyền đọc dữ liệu buổi nào. (F13-5d..5g)
6. [S] Xóa một bản kết quả không xóa bản cùng đầu vào (LS-10). (F13-6a)
7. [S] Trạng thái "đang xử lý" hiển thị và hoàn tất trong tối đa 30 ngày (đồng hồ giả). (F13-7a, 7b)
8. [S] Xác nhận sai (mật khẩu sai, chữ xác nhận sai) không xóa. (F13-8a, 8b)
9. [B] Từng tính năng nhận kiểm hệ quả.
**Màn hình:** S-24 (xóa từng mục và tài khoản); màn "trạng thái đang xóa" chưa có trong ux.md: [Đ] đề xuất bổ sung.
**Phân loại nội dung:** bắt buộc nghiệp vụ = REQ-18, CON-04; đề xuất chờ PO = chữ xác nhận "XÓA", hiển thị tác động; Dev chọn = xử lý sao lưu, chỉ mục, bộ nhớ AI.

## Không bao gồm
Khôi phục sau xóa; xuất dữ liệu (không trong pilot).

## Dữ liệu kiểm thử (đủ bốn loại)
Dữ liệu giả `example.test`.
| Loại | Dữ liệu | Kết quả mong đợi |
|---|---|---|
| Mẫu | xóa lá số; xóa bài có B; xóa tài khoản | theo ví dụ |
| Biên | xóa mục đang được dùng ở phiên AI mở; hết 30 ngày; xóa hai lần | kết quả xác định |
| Không hợp lệ | mật khẩu sai; xóa mục của người khác (API) | từ chối |
| Lệch quyền, trạng thái | xóa khi đang đặt lịch; khi đang đăng | theo điều kiện 5 |
| Chờ tính năng khác | mọi hệ quả ở tính năng khác | [B] NOT RUN |

## Quyết định cần PO
- Chưa có câu mới; thời hạn 30 ngày đã duyệt (CON-04).

## Danh sách kiểm trước khi duyệt
- [x] Ví dụ với giá trị thật (dữ liệu giả)
- [x] Bốn loại dữ liệu kiểm thử
- [ ] Bản mẫu giả lập (chưa làm)
- [ ] Rà soát độc lập (chưa làm)
- [ ] PO duyệt (chưa)

## Bổ sung sau R-05 và trả lời PO vòng 6–7 (bản 2)
9. **Ma trận xóa theo loại dữ liệu (F13-N3):** F-13 sở hữu hậu quả xóa; F-05 (ghi chú), F-09 (nhật ký, Tâm sự), F-06 (phiên AI), F-08 (lá số) sở hữu màn thao tác. Mỗi loại có ĐK: ngừng hiển thị và dùng ngay; hoàn tất ≤ [30 ngày] (CON-04, đã duyệt; bỏ ngoặc); không tìm thấy hiển thị chữ chuẩn S-28 "Nội dung không khả dụng"; xóa lần hai: người thực hiện thấy "đã xóa"; người khác thấy S-28 "Nội dung không khả dụng"; không lỗi.
10. **Lá số đang được dùng:** xóa lá số không xóa bài công khai đã đăng; phần lá số kèm bài biến mất khỏi bài; quyền chuyên gia đang đọc bị thu hồi; phiên AI đã dùng không tái dùng qua tóm tắt (CH-03 mục 4); buổi tư vấn đã chia sẻ: thu hồi quyền xem, bản chuyên gia đã nhận thuộc nhóm "đã gửi ra ngoài" (REQ-14: chuyên gia không giữ bản sao vô thời hạn, thời hạn giữ chờ PO/Dev nối với F-11 mục 16).
11. **Ba việc tách riêng (F13-N2, CON-04):** (a) thu hồi quyền, (b) xóa dữ liệu, (c) bản đã gửi ra ngoài (nhà cung cấp AI, chuyên gia): nói rõ giới hạn với bản đã gửi, không hứa xóa được. Khôi phục từ sao lưu: trước khi mở lại, áp dụng lại mọi lệnh xóa; ca kiểm riêng F13-R1 (không mượn T-11): khôi phục thử rồi kiểm mục đã xóa không hiện lại. Danh mục dữ liệu trình PO trước khi dùng dữ liệu thật.
12. **T-11 và vận hành (F13-N1):** lịch vận hành không còn tên, liên kết họp, ghi chú, tổng kết hay dữ liệu liên kết ngược, trừ ngoại lệ có căn cứ và **được PO duyệt riêng** (nhật ký bảo mật, thống kê ẩn danh thật sự, dữ liệu lịch đã loại nhận dạng, nghĩa vụ lưu theo quy định); "chỉ ẩn tên không phải ẩn danh". Agent không tự duyệt ngoại lệ; danh mục ngoại lệ chờ PO. *(Review 12: PO duyệt là điều kiện cần nhưng yêu cầu của PO tự thân không phải căn cứ pháp lý; mỗi ngoại lệ phải xác định phần dữ liệu, mục đích, người được phép, thời điểm rà hoặc xóa và nhật ký; xem ĐK 19.)*
13. **Xóa tài khoản (F13-N4):** *người dùng* có buổi chưa diễn ra hoặc nợ tổng kết: hủy lịch qua F-11, báo chuyên gia bằng thư thuộc bảng REQ-27 (nếu bảng chưa có sự kiện này thì **chờ PO** thêm, không tự thêm loại thư). *Chuyên gia*: lịch còn lại, bàn giao còn nợ (xử lý như "Kết thúc không bàn giao" cần lý do), tổng kết đã giao nằm ở người dùng; chuyên gia không giữ bản sao (REQ-14). Xóa tài khoản dùng chữ xác nhận "XÓA" (PO, thử).
14. VIS-04 (phần xóa): hiển thị mục đang xóa chờ hoàn tất theo bảng mục 9. Bản mẫu chưa có; NOT RUN.


## Bổ sung Review 10
Mọi điều dưới đây là **[Đ] đề xuất, chưa duyệt**; **NOT RUN**; không đổi ĐK 1–9 (kể cả hai mục đánh số 9 hiện có: ĐK 9 [B] và mục 9 ma trận; ĐK mới đánh số tiếp từ 15). TTL, sao lưu, ngoại lệ pháp lý và cách thực thi: **Dev quyết** (không viết cách làm ở đây); điều kiện nghiệp vụ đã chốt là ngừng hiển thị và dùng ngay, hoàn tất tối đa 30 ngày (CON-04).
15. [S] **Chủ trì: F-13; phối hợp F-02 ĐK 28.** (B2-02-08; REQ-02, 18) **Phiên còn lại của tài khoản đã xóa không đọc, không gửi, không tái tạo tài khoản.** **Tiền điều kiện:** U1 có hai phiên (thiết bị A, B); U1 xác nhận xóa tài khoản từ A. **Hành động:** từ B mở trang riêng, gửi câu hỏi AI, lưu ghi chú, gửi yêu cầu đặt lịch, đăng bài. **Kết quả:** mọi thao tác bị chặn như hết phiên hoặc sai mật khẩu (S-27, cùng một thông báo như ĐK 5 của F-13 và ĐK 28 của F-02); không dữ liệu nào hiện hay gửi đi; không bản ghi tài khoản, hồ sơ hay đồng ý nào được tạo từ phiên đó. **Cấm:** thông báo khác với tài khoản không tồn tại; giữ hành động đang chạy của phiên cũ; coi phiên cũ là cách đăng ký lại. **Ca:** B2-02-08. **Liên tính năng:** F-02 (phiên), F-06 (gửi AI), F-05, F-11. Dev quyết cách chặn.
16. [S] **Chủ trì: F-13; màn thao tác F-05, F-09.** (B2-13-04, B2-09-07; REQ-18, CON-04) **Xóa N1/J1 không xóa N2/J2 độc lập** (đối xứng ĐK 6 cho lá số; không nhân bản ở F-05, F-09). **Tiền điều kiện:** U1 có N1, N2 cùng trích R1; J1, J2 hai mục Tâm sự; hai phiên AI chung nhóm quyền. **Hành động:** xóa N1; xóa J1. **Kết quả:** chỉ N1 (cả hai phần) và J1 mất; N2, J2 và phần trích của N2 còn nguyên, còn được dùng theo quyền hiện hành; N1/J1 không hiện qua tìm kiếm, AI, tóm tắt hay hồ sơ; mở lại báo S-28. **Cấm:** xóa theo nhóm "cùng nguồn/cùng ngày/cùng lĩnh vực"; dùng lại J1 qua tóm tắt phiên cũ (chờ CH-03, F-06 ĐK 12 [B]). **Ca:** B2-13-04, B2-09-07, B2-05-07 vế 2.
17. [S] (vế hiển thị chi tiết [B], chờ PO/Dev) **Chủ trì: F-13; phối hợp F-11, F-10.** (B2-13-01; REQ-18, 23, 41) **Buổi tư vấn và tổng kết có tham chiếu C1 đã bị xóa.** **Tiền điều kiện:** U1 có C1, C2; buổi B1 đã diễn ra, tổng kết đã giao có tham chiếu C1 (phiên bản lá số đã dùng) và E1 đã nhận bản. **Hành động:** U1 xóa C1; mở lại tổng kết B1. **Kết quả:** C1 không mở được qua tổng kết (S-28), quyền xem của E1 với C1 bị thu hồi; phần tổng kết đã giao thuộc người dùng, xử lý theo REQ-18/23 và ngoại lệ **nếu và khi PO duyệt** (mục 12 còn chờ PO; chưa duyệt thì không có ngoại lệ nào); bản E1 đã nhận thuộc nhóm "đã gửi ra ngoài", không hứa xóa. **Cấm:** tự thay C1 bằng C2 hay kết quả khác; xóa cả tổng kết hoặc bản chuyên gia khi chưa có quy tắc; sửa lại nội dung đã giao. **[B] chờ PO/Dev:** tổng kết B1 hiển thị phần tham chiếu C1 ra sao; thời hạn chuyên gia giữ bản đã nhận (mục 10; nối F-11 mục 16). **Ca:** B2-13-01, B2-11-07.
18. [B] **BLOCKED_DECISION (#35, chờ PO) — chủ trì: F-13; phối hợp F-02 ĐK 47, F-12 ĐK 13.** (B2-02-04; REQ-18) **Tài khoản đang bị khóa muốn yêu cầu xóa dữ liệu.** F-13 hiện yêu cầu đăng nhập và mật khẩu nên chưa có đường cho tài khoản bị khóa truy cập. **Không quyết đường xóa trong tài liệu này.** Hành vi đã chắc: khóa không tự xóa hay gỡ dữ liệu; khóa vi phạm không gỡ bằng yêu cầu xóa; không xác minh bằng họ tên, ngày giờ sinh, lá số, câu chuyện cá nhân hay Tâm sự (F-02 ĐK 47); người không liên quan không biết trạng thái khóa. **Chờ:** #35 và PO chốt đường xác minh chủ và đường xóa; Dev đề xuất phương án khả thi. Mã giữ BLOCKED_DECISION.
19. [S] (vế danh mục [B]) **Chủ trì: F-13; Dev + PO duyệt danh mục.** (B2-13-07; CON-04, CON-12) **Sau khi xóa không ai xem được bản cũ riêng; khôi phục thử không làm hiện lại.** **Tiền điều kiện:** U1 xóa N1 và J1, đã "hoàn tất". **Hành động:** admin A1, chuyên gia, U2 tìm hoặc mở dữ liệu cũ của U1 qua mọi màn quản trị và báo cáo; chạy ca F13-R1 (khôi phục thử rồi kiểm lại). **Kết quả:** không ai thấy bản cũ; mục đã xóa không hiện lại sau khôi phục thử; U1 thấy được trạng thái "đang xử lý/hoàn tất" (ĐK 7). **Cấm:** giữ bản sao để quản trị viên tra cứu riêng; hứa xóa bản đã gửi ra ngoài (mục 11). **Ngoại lệ lưu giữ** (nếu có) chỉ áp dụng sau khi có căn cứ phù hợp, xác định đúng phần dữ liệu, mục đích, người được phép, thời điểm rà hoặc xóa và nhật ký (mục 12); yêu cầu của PO tự thân không phải căn cứ pháp lý; chưa chốt thì không có ngoại lệ và oracle của ca là "không ai thấy bản cũ". Đây là thiết kế chính sách cần rà pháp lý riêng. *(Review 12, sửa R20-03: trước đây "Cấm" viết không kèm đường ngoại lệ, trái với F-12 T1/T4 và mục 12.)* **Dev quyết:** thời hạn sao lưu, bằng chứng xóa (nội dung và nơi lưu), cách thực thi; **PO duyệt riêng:** danh mục dữ liệu và ngoại lệ pháp lý (mục 12). Product không viết thời hạn hay cách làm. **Ca:** B2-13-07.


## Bổ sung Review 12 (người bị khóa, mất email, yêu cầu đặt lịch đang mở; đề xuất, chưa duyệt)
Nguồn: `changes/lich-su-review/CAT_Prompt_hop_nhat_sau_Review_11.md` mục 5.2, Q06, Q07, ca 14, UX06; luồng đặt lịch F-11 ĐK 23–54. Cập nhật 22/12/2026: `changes/lich-su-review/CAT_Review_12_Chot_luong_va_trinh_D1.md` mục 2 #15. Không đổi ĐK 18 (vẫn BLOCKED_DECISION #35). Cơ chế xác minh, chống lạm dụng: Dev đánh giá. Mọi ca **NOT RUN**.

20. [B] **Lớp: Đề xuất (Review 12 mục 2 #15; Q06, Q07, 5.2; chờ PO xác nhận và #35).** (ca 14; B2-12-05, B2-02-04, DSP-18; nối ĐK 18, F-12 mục 8, ĐK 19, 22, T7) **Người bị khóa có đường giới hạn, chỉ cho yêu cầu dữ liệu.** **Khóa nhưng đã xác minh chính chủ:** xem lý do tối thiểu và gửi yêu cầu xử lý hoặc xóa dữ liệu của chính mình; nhận mã và trạng thái. Không dùng đường này để vào hồ sơ đầy đủ, đăng bài, khiếu nại chế tài hay mở khóa. Xem xét chế tài và mở khóa là việc của quản trị viên theo F-12 ĐK 13, 14, 22, **không phải quyền tự phục vụ** ở đây. **Mất email và liên kết (#35 ca 3):** chỉ ghi nhận tối thiểu, cấp mã trung tính, chuyển quy trình xác minh đã duyệt khi có; chưa chứng minh được chính chủ thì **mọi thao tác nhạy cảm vẫn bị chặn**, gồm yêu cầu xóa; không xác nhận tài khoản tồn tại; không dùng ngày sinh, lá số, Tâm sự hay mật khẩu gửi qua chat để xác minh. **Xóa khi có vụ việc:** sau xác minh và xác nhận đúng phạm vi thì ngừng hiển thị và sử dụng, cho biết trạng thái; tách phần cần xem xét riêng chỉ khi có căn cứ đã duyệt (ĐK 19); không treo cả yêu cầu vô thời hạn, không lưu bản riêng cho quản trị viên, không phục hồi quyền đã thu hồi. **Hết khóa:** khôi phục đúng quyền còn hiệu lực; không tự mở bài bị ẩn, tư cách chuyên gia hay quyền chia sẻ cũ. Trạng thái người dùng thấy (UX06): "Chưa gửi", "Đã tiếp nhận", "Cần xác minh", "Đã hoàn tất". Bản thử dùng dữ liệu giả; bản thật trước khi PO xác nhận: theo nhánh "chưa chọn" của F-12 ĐK 19, không tạo bản ghi yêu cầu. **Cấm:** tự mở khóa; nút khiếu nại hay yêu cầu mở khóa tự phục vụ; giữ bản riêng cho admin; lộ trạng thái khóa cho người chưa xác minh. (F13-20a..20e) *(Bản trước 21/12: "tách ba yêu cầu ... mỗi việc một mã", người bị khóa được "yêu cầu xem xét chế tài"; bỏ vì trái F-12 mục 8, R23-05.)*
21. [S] **Lớp: Căn cứ ĐK 5, 5b (lịch) + Đề xuất (yêu cầu, giữ chỗ; F-11 ĐK 33, 47, 49).** **Xóa tài khoản khi còn yêu cầu đặt lịch hoặc giữ chỗ:** *người dùng* xóa tài khoản: yêu cầu và đề nghị đang mở chuyển "Đã rút", giữ chỗ giải phóng, chuyên gia thấy trong ứng dụng (REQ-27 hiện chỉ có thư "người dùng hủy lịch"; thư cho sự kiện rút yêu cầu theo F-11 ĐK 53, chỉ gửi thật khi CH-07 mục 2.9 được duyệt); giao dịch mô phỏng chưa rõ thì vụ tiền giữ riêng (F-11 ĐK 47); lịch đã xác nhận và lịch chờ theo luồng cũ theo ĐK 5. *Chuyên gia* xóa tài khoản: yêu cầu, đề nghị hết hiệu lực, bước mua bị chặn, khách thấy trong ứng dụng; lịch đã xác nhận và lịch chờ theo luồng cũ theo ĐK 5b. **Cấm:** để yêu cầu mở của tài khoản đã xóa tiếp tục nhận đề nghị; giữ nội dung yêu cầu trong hàng việc của chuyên gia. (F13-21a..21c)

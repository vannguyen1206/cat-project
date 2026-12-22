# Ca mẫu chuyên gia P1: bộ dữ liệu giả, từng bước, biến thể

**Trạng thái: DỰ THẢO của Agent, chờ PO. Chưa chạy phần mềm. Mọi "kết quả mong đợi" là điều **phải quan sát được nếu** các đề xuất được PO duyệt hoặc nếu REQ hiện hành được thực hiện đúng; chưa phải kết quả PASS.** Không dòng nào ghi PO đã duyệt. Chỉ F-01 bản 3 được duyệt nghiệp vụ.

**Cập nhật Review 12 (21/12/2026):** bước 1–2 theo luồng cũ được thay bằng mục 7 (đặt lịch trước, mua gói sau); MD5 trước sửa `893768baabd1f5deef3bbd9b931780c8`.

**Cập nhật 22/12/2026 (R26-05):** bước 12–15, GAP-D, GAP-J, mốc hỏi tiếp và mục 6 ý 3 theo nghĩa "Đã bàn giao" ở F-11 ĐK 50 (đúng người, đủ mục, đúng định dạng, truy cập được). Kết quả cũ tóm lại ở cuối mục 3. Vẫn là đề xuất chờ PO.

**Ngày:** 21/12/2026 · Căn cứ REQ: `requirements.md` MD5 `83c87893b9ce8d293a0682b5e8ceea82` (REQ-13, 14, 25, 26, 27, 42, 50) · F-10/F-11 bản 3 (nháp).

**Cách ghi:** cột "Tình trạng" của từng bước là **Đủ** (REQ/F hiện hành đã mô tả), hoặc **GAP-x** (tính năng thiếu; đề xuất đường thủ công có chủ trì). Chỉ nêu GAP khi thực sự thiếu. Mọi giờ theo **giờ Việt Nam (UTC+7)**.

## 1. Bộ dữ liệu giả xuyên suốt

| Mã | Ai/cái gì | Giá trị giả |
|---|---|---|
| U1 | Khách đặt gói | Minh · `minh.u1@example.test` |
| U2 | Khách không liên quan | Lan · `lan.u2@example.test` |
| E1 | Chuyên gia | Hà · `ha.e1@example.test` |
| A1 | Quản trị viên trực | `a1@example.test` (chủ dự án, hiện là admin duy nhất) |
| A2 | Người thay thế | **Chưa được bổ nhiệm.** Dòng nào cần A2 ghi "nếu có"; Agent không tự đặt tên |
| P1 v1 | Gói gốc | 60 phút; bài trả lời **hai chủ đề** trong **48 giờ** kể từ giờ kết thúc; **một** câu hỏi bổ sung trong **3 ngày** sau khi nhận bài; 300.000 đồng (giả) |
| P1 v2 | Gói sau khi sửa | Đổi giá 350.000 đồng; **bỏ bài viết** |
| P2 | Gói giả để thử vượt cửa sổ phản đối | Giống P1 v1 nhưng hạn trả **10 ngày** (240 giờ) |
| Dữ liệu chia sẻ cho buổi | Hai việc riêng (F-11 mục 13) | (a) ghi chú đính kèm G1; (b) kết quả cr-000101 nhóm "Lá số" |
| Phòng họp | Do E1 nhập (REQ-25) | `https://meet.example.test/p1-demo` |

**Mốc thời gian chuẩn (P1):**

| Mốc | Thời điểm | Cách tính |
|---|---|---|
| U1 gửi yêu cầu P1 v1 | 20:00 ngày 28/12/2026 | Review 12: gói là "quan tâm", chưa là lịch (mục 7) |
| E1 xác nhận | 09:00 ngày 29/12/2026 | Review 12: thay bằng "E1 gửi đề nghị 09:00, U1 đồng thuận và hoàn tất 12:00 ngày 29/12"; mốc chốt phiên bản = 12:00 29/12 (mục 7) |
| E1 lưu P1 v2 | 08:00 ngày 30/12/2026 | REQ-50a: lịch cũ giữ bản v1 |
| Buổi tư vấn | 10:00–11:00 ngày 05/01/2027 | |
| E1 đánh dấu "Đã diễn ra" (giả định) | 11:05 ngày 05/01/2027 | |
| **Hạn giao bài P1** | **11:00 ngày 07/01/2027** | REQ-14: giờ kết thúc 11:00 05/01 + 48 giờ |
| Hạn phản đối buổi (P1 và P2) | 11:05 ngày 12/01/2027 | REQ-13/14: 7 ngày liên tục kể từ khi "Đã diễn ra" hiển thị |
| **Hạn giao bài P2** | 11:00 ngày 15/01/2027 | 11:00 05/01 + 240 giờ |
| Hỏi tiếp P1 (nếu giao **đủ** lúc 12:00 ngày 07/01) | đến 12:00 ngày 10/01/2027 | Đề xuất: tính từ khi giao đủ (F-10 ĐK 25); trước ghi "giao lần đầu". Ở ca chính bài chưa đủ nên mốc này **chưa chạy** |

Lưu ý: ở P1, hạn phản đối (12/01) **dài hơn** hạn giao (07/01); ở P2, hạn phản đối (12/01) **ngắn hơn** hạn giao (15/01).

---

## 2. Quy tắc biên 10:59 / 11:00 / 11:01 — **ĐỀ XUẤT, cần PO chốt, Agent không tự quyết**

Hạn giao bài P1 là **11:00 ngày 07/01**. REQ-14 định nghĩa hạn nhưng **không nói** thời điểm đúng 11:00 là còn hạn hay quá hạn, và độ phân giải (phút hay giây). Ba phương án để PO chọn:

| Phương án | Quy tắc | 10:59 | 11:00 | 11:01 | Ghi chú |
|---|---|---|---|---|---|
| **A** (độ phân giải phút; hạn gồm cả phút 11:00) | Nộp đến hết phút 11:00 (11:00:59) là đúng hạn | Còn 1 phút | "Đến hạn lúc 11:00", chưa Quá hạn | Quá hạn | Dễ hiểu trên màn; Agent nghiêng về phương án này vì giao diện hiển thị theo phút; **vẫn chỉ là đề xuất** |
| **B** (độ phân giải giây; hạn là thời điểm 11:00:00) | Nộp đến 11:00:00 đúng hạn; từ 11:00:01 trễ | Còn 1 phút | Còn hạn đến hết giây 00 | Quá hạn (kể cả 11:00:01) | Chính xác nhưng khách thấy "11:00 mà đã Quá hạn" lúc 11:00:01 |
| **C** (hạn loại trừ) | Từ 11:00:00 trở đi là Quá hạn | Còn 1 phút | Quá hạn | Quá hạn | Nghiêm nhất; dễ gây tranh cãi ở đúng 11:00 |

**Quy tắc kèm theo (đều là đề xuất):**
- Giờ so sánh là giờ máy chủ quy đổi sang giờ Việt Nam; dấu thời gian nộp lưu cùng dấu thời gian ghi nhận.
- Nộp **sau** hạn vẫn được ghi nhận và hiển thị dấu trễ (REQ-14: "Bàn giao trễ vẫn là trễ"). Không bị chặn chỉ vì quá hạn (trừ khi E1 bị ngưng, REQ-50d).
- Chuyển "Quá hạn" kích hoạt thư báo quá hạn cho hai bên (REQ-27). Lỗi gửi thư **không** đổi trạng thái (CH-04 dự thảo).
- Hiển thị thời gian còn lại ở S-22 cho U1 theo phút.

**Điểm cần PO:** chọn A, B hoặc C; chọn độ phân giải; xác nhận hạn cho cả P2.

*Review 12 (đề xuất trong prompt hợp nhất mục 4.3, chưa duyệt):* "hạn giao tính đúng hạn nếu hoàn tất tại hoặc trước mốc"; 10:59 báo được vấn đề, chưa kết luận trễ; đúng 11:00 giao đủ vẫn đúng hạn, chưa giao thì hiện "Đến hạn"; 11:01 chưa đủ thì quá hạn và mở việc theo dõi dù khách chưa bấm. Đề xuất này **loại phương án C**; giữa A và B vẫn chờ PO (khác nhau trong 11:00:01–11:00:59). *(22/12/2026: bản thử theo F-11 ĐK 50, "ngay sau 11:00" chưa đủ là Quá hạn, tức phương án B; bảng dưới tại 10:59, 11:00, 11:01 không đổi.)*

**Kết quả quan sát mong đợi theo phương án A (dùng trong các bước dưới):**

| Giờ U1 mở S-22 | Bàn giao | Hiển thị cho U1 (cam kết v1) | Thư |
|---|---|---|---|
| 10:59 ngày 07/01 | Chưa bàn giao | "Còn 1 phút"; cam kết v1: hai chủ đề, 48 giờ, một câu hỏi bổ sung trong 3 ngày | Chưa |
| 11:00 | Chưa bàn giao | "Đến hạn lúc 11:00" | Chưa |
| 11:01 | **Quá hạn** | "Đã quá hạn từ 11:00" | Một thư cho E1 và một thư cho U1 (REQ-27), tiêu đề chung, không nội dung |

---

## 3. Ca chính: từng bước

**Bị cấm trong suốt ca (hành vi không được xảy ra):**
- Trạng thái lịch chuyển sang "Không diễn ra do vắng mặt" hay "Đã hủy" chỉ vì khách phản ánh chưa nhận bài.
- U1 bị gán lỗi; bàn giao bị đổi thành "Không áp dụng"; dấu trễ bị xóa.
- Hiển thị "đã thanh toán", "đã hoàn", "CAT đã hoàn tiền" ở bất kỳ màn hay thư nào.
- U2 hoặc A2 (nếu có, chưa liên quan) thấy dữ liệu của U1.
- Thư có nội dung riêng, đường dẫn phòng họp, hoặc bản tổng kết.
- E1 bị ngưng vẫn nộp được; mở lại quyền cũ tự động.
- A1 đọc nội dung bài, ghi chú, lá số (CON-11).

| # | Thời điểm (giờ VN) | Vai | Hành động | Kết quả quan sát mong đợi | Cấm | Căn cứ | Tình trạng |
|---|---|---|---|---|---|---|---|
| 1 | 28/12 20:00 | U1 | *(Review 12: bước này theo luồng cũ, thay bằng mục 7 bước 7.1–7.4.)* Chọn P1 v1, khung 05/01 10:00–11:00, đính ghi chú G1 và chia sẻ cr-000101 (hai thao tác riêng), gửi yêu cầu | Lịch "Chờ xác nhận". Lưu giá 300.000, 60 phút, hình thức, hạn 48 giờ theo **lúc đặt**. Xem trước đúng phần E1 sẽ thấy. E1 nhận một thư (tiêu đề chung) | Thư chứa nội dung riêng | REQ-13, 26, 27, 50a; F-11 ĐK 1, 4 | Đủ cho 4 trường. **GAP-B**: đầu ra "hai chủ đề" và "một câu hỏi bổ sung trong 3 ngày" **không** nằm trong 4 trường REQ-50a; S-21 chưa có bản tóm tắt điều kiện gói |
| 2 | 29/12 09:00 | E1 | *(Review 12: thay bằng mục 7 bước 7.2–7.4; nhập link phòng họp sau khi lịch đã xác nhận.)* Xác nhận; nhập link phòng họp | "Đã xác nhận". U1 nhận một thư và thấy link trong ứng dụng; U2 không thấy | Link trong thư; hai lịch giao nhau xác nhận được | REQ-25, 27, 50b; F-11 ĐK 2, 3 | Đủ |
| 3 | 30/12 08:00 | E1 | Sửa P1 thành v2 (giá 350.000, bỏ bài viết) | Lịch của U1 **vẫn là v1** (300.000, bài 48 giờ). Gói v2 chỉ áp dụng cho đặt mới | Lịch cũ đổi sang v2 | REQ-50a; F-10 ĐK 6; F-11 ĐK 1 | Đủ cho giá, thời lượng, hạn. **GAP-B**: không có bằng chứng quy định rằng "hai chủ đề" và "hỏi tiếp" cũng được giữ v1. (DSP-15, RV02) |
| 4 | 05/01 10:00–11:00 | U1, E1 | Buổi diễn ra (ngoài nền tảng) | Không có tín hiệu phòng họp trên CAT. CAT không biết ai có mặt | Tự kết luận vắng | REQ-13, 25 | Đủ (đây là giới hạn đã biết, không phải GAP) |
| 5 | 05/01 11:05 | E1 | Đánh dấu "Đã diễn ra" | U1 được báo. Hạn phản đối bắt đầu: đến 11:05 12/01. Hạn giao **vẫn 11:00 07/01** | Chờ hết phản đối mới được giao: không bắt buộc | REQ-13, 14; T-06 | Đủ |
| 6 | 05/01 sau 11:05 | U1 | "Đồng ý việc đã gặp" | **Không có hành động này.** U1 chỉ có thể im lặng (hết hạn) hoặc phản đối. Im lặng **không** có nghĩa đồng ý hoặc hài lòng | Coi sự im lặng là xác nhận đủ cam kết | REQ-13 | **GAP-A**: không có nút "xác nhận đã gặp". Nếu PO muốn, thêm qua CH; nếu không, UI không được dùng chữ "đã xác nhận" thay cho "chưa phản đối" |
| 7 | 07/01 10:59 | U1 | Mở S-22 | Thấy lịch "Đã diễn ra", bàn giao "Chưa bàn giao", **cam kết v1** và "Còn 1 phút" | Thấy v2 (350.000, không có bài viết) | REQ-50a; F-11 | Đủ cho giá/hạn; **GAP-B** cho nội dung cam kết đầu ra |
| 8 | 07/01 11:00 | U1 | Mở S-22 lại | Theo phương án PO chọn ở mục 2 (A: "Đến hạn lúc 11:00", chưa Quá hạn) | Quá hạn trước thời điểm PO quy định | REQ-14 | **GAP-H**: quy tắc biên chưa có; chờ PO |
| 9 | 07/01 11:01 | U1 | Mở S-22 | Bàn giao "Quá hạn" (phương án A); một thư cho U1, một thư cho E1; lịch vẫn "Đã diễn ra" | Đổi lịch sang không diễn ra | REQ-14, 27; F-11 ĐK 6 | Đủ ở mức văn bản |
| 10 | 07/01 11:01 (lần 1) và 11:01 (lần 2 do mất mạng) | U1 | Bấm "phản ánh chưa nhận bài" **hai lần** | **Kỳ vọng đề xuất:** một vụ việc, một mốc tiếp nhận (lần đầu), không tạo thư trùng, lịch **không** chuyển "Cần kiểm tra" hay "Không diễn ra" | Dùng nút **phản đối buổi** để thay: hạn phản đối còn đến 12/01 nên nút này vẫn hiện, nhưng bấm sẽ chuyển lịch sang "Cần kiểm tra" và đưa buổi ra khỏi số phiên đã diễn ra (REQ-13): **sai bản chất** | REQ-13; CH-DRAFT-A | **GAP-C** *(22/12/2026: bản nháp đã có "Báo vấn đề", F-11 ĐK 37, 51; REQ chờ PO, chưa có người nhận. Trước đó:)* không có hành động "phản ánh chưa nhận bài". **Đường thủ công có chủ trì (đề xuất):** U1 gửi qua kênh hỗ trợ PO chỉ định; A1 mở một dòng vụ việc thủ công theo mã lịch + loại "chưa nhận bài", ghi mốc tiếp nhận **lần đầu**, gộp lần hai. **GAP-G**: kênh và người trực chưa được PO duyệt |
| 11 | sau khi tiếp nhận | A1 | Mở vụ việc | A1 thấy **chỉ**: mã lịch, thời gian, trạng thái lịch/bàn giao, hai bên, gói, cam kết lúc đặt, **lý do U1 tự nhập**. U2 không thấy gì. A1 **không** thấy nội dung bài/ghi chú/lá số | A1 đọc dữ liệu riêng; A1 là bên liên quan mà tự kết luận | CON-11; REQ-50e | **GAP-I**: S-43 hiện chỉ có "Cần kiểm tra" và "Cần xử lý"; chưa có hàng "phản ánh dịch vụ" |
| 12 | 07/01 12:00 | E1 | Nộp bài, **thiếu chủ đề thứ hai** | **Chưa phải "Đã bàn giao"**: bàn giao vẫn **"Quá hạn"** (hạn gốc 11:00 07/01), tiến độ "Đã gửi 1/2"; ghi giờ gửi lần đầu 12:00; giờ đủ còn trống. U1 xem được phần 1 và thấy còn thiếu chủ đề 2. Không gửi thư "đã bàn giao"; cửa sổ sửa và hỏi tiếp chưa chạy | Ghi "Đã bàn giao"; lấy 12:00 làm giờ giao đủ; gỡ dấu trễ | REQ-14; F-11 ĐK 50, 51 | Đủ ở bản nháp (đề xuất). **GAP-D** thu hẹp: chữ REQ-14 chờ CH-DRAFT-A mục 3.4. **GAP-F**: F-11 mô tả tổng kết là chữ nhập và gửi, chưa nói rõ có "tệp" hay không |
| 13 | 07/01 sau 12:00 | U1 | "Báo vấn đề": thiếu chủ đề 2 | Ghi vào **cùng vụ việc** ở bước 10, thêm một diễn biến. Không cần "mở lại" nghĩa vụ vì nghĩa vụ gốc **chưa đóng**: E1 còn nợ chủ đề 2 theo hạn gốc. E1 nộp đủ thì bàn giao thành "Đã bàn giao" có dấu trễ. Yêu cầu sửa phần thiếu không tốn lượt hỏi rõ | Vụ việc tự đổi trạng thái bàn giao; đặt hạn mới thay hạn gốc; tạo vụ trùng | F-11 ĐK 37, 50, 51; F-10 ĐK 25 | Đủ ở bản nháp (đề xuất); chưa có người tiếp nhận (**GAP-G**) |
| 14 | 07/01 (giả định 15:00) | A1 | Ngưng E1 theo REQ-12 | E1 không nộp được thêm (kể cả từ bản ngoài); quyền đọc bị khóa. Bàn giao đang "Quá hạn", còn nghĩa vụ, nên chuyển **"Cần xử lý"**, mốc **48 giờ** đến 15:00 ngày 09/01. Lịch buổi giữ "Đã diễn ra". Phần 1 đã gửi còn trong hồ sơ U1. U1 được báo. Lịch chưa diễn ra khác của E1 (nếu có) vào "Cần xử lý" theo nhánh điều phối riêng, không dùng mốc 48 giờ này | Coi là đã hoàn tất vì đã gửi một phần; mở lại quyền để E1 gửi chủ đề 2 khi còn bị ngưng; tự khôi phục quyền sau khôi phục tài khoản | REQ-14, 26, 50d; F-11 ĐK 20, 48 | Đủ ở mức văn bản |
| 15 | sau bước 14 | A1 | Xử lý theo **trạng thái thực** | E1 được khôi phục và U1 đồng ý trong 48 giờ: cấp lại quyền tối thiểu, giữ hạn gốc và dấu trễ. U1 từ chối, hoặc sau 48 giờ chưa đủ điều kiện: bàn giao **"Kết thúc không bàn giao"** kèm lý do, U1 được báo. Vụ việc ghi riêng "đã kết luận" và "đã khắc phục" hoặc "không khắc phục được trên CAT". Không có chữ "đã hoàn tiền" | CAT tuyên bố hoàn tiền; tự kết luận lỗi E1 về tiền; kỷ luật tự động; đóng vụ việc chỉ vì bàn giao đã đóng | REQ-14, 50d; F-11 ĐK 20, 48, 51 | Đủ ở mức văn bản. **GAP-J** đã hết ở nhánh này |

*Kết quả bước 12–15 trước 22/12/2026 (lịch sử, không dùng làm kỳ vọng):* theo phương án "Đã bàn giao = đã gửi lần đầu", bước 12 ghi "Đã bàn giao (trễ 1 giờ)" dù thiếu chủ đề 2; bước 13 chờ PO định hạn bổ sung; bước 14 không chuyển "Cần xử lý"; bước 15 để nghĩa vụ chủ đề 2 không có chủ.

---

## 4. Biến thể (mỗi biến thể có kết quả riêng và điểm cần PO)

### 4.1 P2: hạn giao 10 ngày, vượt cửa sổ phản đối

| # | Thời điểm | Hành động | Kết quả quan sát mong đợi | Cấm | Tình trạng |
|---|---|---|---|---|---|
| P2-1 | 05/01 11:05 | E1 đánh dấu "Đã diễn ra" | Hạn phản đối đến 11:05 12/01; hạn giao **11:00 15/01** | Kéo hạn giao vì đánh dấu muộn | Đủ (REQ-14) |
| P2-2 | 12/01 11:06 | U1 mở S-22 | Nút "phản đối buổi" **không còn** (đã quá 7 ngày). Bàn giao vẫn "Chưa bàn giao", cam kết "10 ngày" | Nút phản đối vẫn bật | Đủ (F-11 ĐK 5: ngày thứ 8 không phản đối được) |
| P2-3 | 15/01 11:01 | U1 bấm phản ánh chưa nhận bài | Nút phản đối buổi đã hết, nhưng **"Báo vấn đề: chưa nhận bài" vẫn nhận** (F-11 ĐK 51, đề xuất). ~~Khoảng trống lớn nhất (RV01/DSP-16): không còn nút nào.~~ Bàn giao "Quá hạn" (phương án A). Lịch **vẫn "Đã diễn ra"**. Đường thủ công như bước 10 | Đổi lịch về "Cần kiểm tra"; từ chối vì "đã hết hạn phản đối" | **GAP-C** ở mức REQ và người tiếp nhận; bản nháp đã có đường báo |
| P2-4 | 15/01 11:01 | E1 vẫn nộp muộn | Ghi nhận, giữ dấu trễ | Chặn nộp | Đủ |

**Điểm cần PO:** xác nhận F-11 ĐK 51 (chưa nhận bài thì báo được cả sau 7 ngày); người tiếp nhận.

### 4.2 U1 rút quyền

Thiết lập: như ca chính; U1 rút quyền chia sẻ cr-000101 lúc 09:00 ngày 07/01, **trước** khi E1 nộp; E1 đang soạn bài trên trang cũ.

| # | Hành động | Kết quả quan sát mong đợi | Cấm | Tình trạng |
|---|---|---|---|---|
| R-1 | U1 rút quyền | E1 ngừng truy cập cr-000101 **ngay** | E1 còn đọc | Đủ (REQ-26; F-11 ĐK 4) |
| R-2 | 11:30 E1 bấm gửi từ trang cũ | Kiểm quyền lại **khi bấm gửi**: từ chối gửi phần dựa vào dữ liệu đã rút; E1 nhận thông báo trung tính | Bài có dữ liệu đã rút vào hồ sơ U1 | **Chưa xác minh**: F-11 ĐK 7 nói "không ghi Đã bàn giao khi thiếu căn cứ" nhưng chưa nói kiểm lại ở thời điểm gửi từ trang cũ; **hệ thống không đọc nghĩa nội dung bài** để biết đoạn nào dùng dữ liệu đã rút |
| R-3 | U1 được hỏi | U1 chọn cấp lại đúng phần, thời hạn mới; hoặc "Kết thúc không bàn giao" lý do trung tính ("không còn căn cứ dữ liệu") | Gán lỗi cho U1; tự khôi phục quyền cũ | Đủ (REQ-26) |
| R-4 | Hạn giao qua 11:00 trong lúc chờ U1 chọn | "Quá hạn" **không được hiển thị như lỗi E1** nếu nguyên nhân là thu hồi quyền. REQ-14 không có quy tắc dừng đồng hồ | Phạt/ghi trễ cho E1 vì việc U1 gây ra mà không có lý do đính kèm | **Điểm cần PO** |

**Điểm cần PO:** có dừng đồng hồ hạn giao khi khách rút quyền hay chỉ ghi nguyên nhân; chữ lý do chuẩn.

### 4.3 A1 vắng

Thiết lập: bước 10 xảy ra lúc 11:01 ngày 07/01; A1 nghỉ; **A2 chưa được bổ nhiệm**.

| # | Hành động | Kết quả quan sát mong đợi | Cấm | Tình trạng |
|---|---|---|---|---|
| V-1 | U1 gửi phản ánh | Vụ việc được tiếp nhận, mốc lần đầu ghi, **hiển thị trạng thái "chưa có người nhận"** cho vận hành (không cho khách) | E1 hoặc U1 tự kết luận; hệ thống tự đóng; "quá hạn" đồng nghĩa "đã giải quyết" | **GAP-G** |
| V-2 | Quá mốc xem xét | Ghi rõ **"chưa thể vận hành"**; không bổ nhiệm tự động | Agent hoặc hệ thống chọn người thay | **Điểm cần PO**: tên người thay |
| V-3 | A1 là bên bị phản ánh (ví dụ A1 đồng thời là người mời E1) | Cần người xem xét khác; nếu không có thì "chưa thể vận hành" | A1 tự kết luận về việc của mình | **Điểm cần PO** |
| V-4 | Có A2 | A2 đọc đủ lịch sử, không bắt U1 kể lại; thư không trùng | Hai người cùng kết luận | Đủ nếu có A2 |

### 4.4 Email lỗi

Thiết lập: thư "Quá hạn" lúc 11:01 gửi lỗi tới U1 và E1.

| # | Hành động | Kết quả quan sát mong đợi | Cấm | Tình trạng |
|---|---|---|---|---|
| M-1 | Thư lỗi | Bàn giao **vẫn** "Quá hạn" (lỗi thư không đổi trạng thái hay hạn). A1 thấy "thư chưa gửi được" | Đổi trạng thái; tự kết luận vắng; gửi thư trùng khi thử lại | Theo CH-04 dự thảo (chưa duyệt); REQ-27 "không báo trùng" |
| M-2 | U1 mở ứng dụng | Thấy "Quá hạn" và đường phản ánh **không phụ thuộc thư** | Chỉ báo bằng thư | **GAP-C**, **GAP-G** |
| M-3 | E1 thay link phòng họp lúc 09:50 ngày buổi (ca DSP-17) và thư báo không tới U1 | Link hợp lệ nằm **trong ứng dụng**; U1 không bị tính vắng nếu chưa được báo trong ứng dụng | Kết luận vắng khi chưa có bằng chứng đã báo | Đủ một phần (F-11 mục 14: link không trong thư); quy tắc thay link sát giờ: chưa có |
| M-4 | Mở link cũ trong thư | Đăng nhập, kiểm lại quyền và trạng thái hiện tại; không thực hiện hành động hết hiệu lực | Thực hiện hành động theo trạng thái cũ | Đủ (F-11 mục 14, ĐK 19) |

---

## 5. Danh mục GAP và đường thủ công đề xuất

| GAP | Thiếu | Đường thủ công có chủ trì (đề xuất, chờ PO) | Ảnh hưởng |
|---|---|---|---|
| A | Hành động "xác nhận đã gặp" của khách | Không cần; UI không dùng chữ "đã xác nhận" thay cho "chưa phản đối" | Nhỏ |
| B | S-21/S-22 chưa lưu và hiển thị cam kết lúc đặt ngoài 4 trường | Chuyên gia nhập đầu ra vào "kết quả bàn giao" (tự do) và hệ thống chụp bản đã hiển thị; hoặc A1 ghi tay vào vụ việc | Trung bình |
| C | Không có "phản ánh chưa nhận bài" trong REQ *(22/12/2026: bản nháp có, F-11 ĐK 37, 51)* | Kênh hỗ trợ PO chỉ định + sổ vụ việc thủ công | **Cao** |
| D | Không kiểm "đủ cam kết" và "đề nghị bổ sung" | *(22/12/2026)* Bản nháp đã có: F-11 ĐK 50 (đủ mục mới là "Đã bàn giao"), ĐK 51 (sửa phần thiếu). Còn chờ PO duyệt chữ REQ-14 (CH-DRAFT-A mục 3.4) | Trung bình (trước: Cao) |
| E | Không có hỏi tiếp chuyên gia | Gói không hứa hỏi tiếp, hoặc xử lý bằng vụ việc | Trung bình |
| F | Tệp đính kèm tổng kết | PO xác nhận trong hay ngoài phạm vi | Trung bình |
| G | Chưa có người trực/thay | PO chỉ định; trước đó ghi "chưa thể vận hành" | **Cao** |
| H | Quy tắc biên chưa có | PO chọn A/B/C ở mục 2 | Trung bình |
| I | S-43 chưa có hàng phản ánh | Sổ ngoài ứng dụng | Trung bình |
| J | ~~Nghĩa vụ bổ sung sau khi "Đã bàn giao" nhưng E1 ngưng~~ *(22/12/2026: thiếu mục thì chưa "Đã bàn giao", nên theo REQ-50d, bước 14–15)* | Chỉ còn trường hợp sửa thông thường sau khi đã giao đủ: vụ việc ghi "không khắc phục được trên CAT" | Trung bình (trước: Cao) |

## 6. Điểm cần PO (tách riêng)

1. Quy tắc biên: A, B hay C (mục 2).
2. Có thêm đường "phản ánh chưa nhận bài" ngoài phản đối buổi hay chỉ thủ công (GAP-C).
3. *(Sửa 22/12/2026)* Xác nhận nghĩa "Đã bàn giao" ở F-11 ĐK 50. Nếu nhận, bài thiếu mà E1 bị ngưng sẽ theo REQ-50d (bước 14–15). Còn cần chọn: có cho khách chọn "chuyển sang chuyên gia khác" hay không (không tự chuyển hồ sơ; REQ-50e).
4. Có dừng đồng hồ hạn giao khi khách rút quyền (4.2).
5. Người trực và người thay (GAP-G); kênh nhận (không phụ thuộc email).
6. Cam kết lúc đặt gồm những gì ngoài 4 trường. ~~"lúc đặt" là lúc gửi hay lúc xác nhận.~~ *(Review 12: "lúc đặt" = lần đồng thuận cuối còn hiệu lực, chỉ đạo PO; chữ REQ chờ CH-07.)*
7. Tệp đính kèm trong tổng kết.

## 7. Bổ sung Review 12: bước đầu theo luồng đặt lịch trước, mua gói sau

**Lớp:** thứ tự là *chỉ đạo PO*; mốc giờ và nhánh là *đề xuất*. Dữ liệu giả, NOT RUN. Hai nhánh hoàn tất thử độc lập: **7A** pilot miễn phí (Q01, đề xuất) dùng gói mẫu P1-pilot giá 0 đồng (chỉ để thử, không phải quy tắc); **7B** có phí chỉ mô phỏng, giữ giá giả 300.000 đồng của P1 v1. Các bước 3–15 ở mục 3 giữ nguyên, mốc chốt phiên bản là 12:00 29/12. **Cập nhật 22/12/2026:** đồng thuận kiểm tám điều kiện (F-11 ĐK 40), thư theo F-11 ĐK 53, một đề nghị một chỗ giữ (ĐK 42).

| # | Thời điểm | Vai | Hành động | Kết quả quan sát mong đợi | Cấm | Căn cứ |
|---|---|---|---|---|---|---|
| 7.1 | 28/12 20:00 | U1 | Gửi yêu cầu: chủ đề "công việc và tài chính", muốn nhận bài hai chủ đề, giờ ưu tiên 05/01 10:00 và 14:00, gói quan tâm P1 v1 | Yêu cầu "Chờ chuyên gia"; không lịch, không giữ giờ, không giao dịch, không bàn giao; E1 nhận một thư (REQ-27 có); thẻ U1: "Chuyên gia chưa nhận lịch. Bạn chưa cần thanh toán." | Nút mua; lịch "Chờ xác nhận" | F-11 ĐK 23, 25 |
| 7.2 | 29/12 09:00 | E1 | "Nhận theo yêu cầu": đề nghị P1 v1, 05/01 10:00–11:00, mốc gửi 09:00 29/12, hạn xem chung [12 giờ] → 21:00 29/12 (sớm hơn hạn hoàn tất của giờ, 06:00 05/01 với báo trước 4 giờ) (đề xuất) | Yêu cầu "Chờ khách"; U1 thấy đề nghị trong ứng dụng, bản thử kèm một thư giả (REQ-27 chưa có sự kiện này: thư thật chờ CH-07 mục 2.9); giờ ghi "còn trống tại thời điểm đề xuất" | Giữ giờ; coi là lịch chính thức | F-11 ĐK 26, 35 |
| 7.3 | 29/12 12:00 | U1 | Đồng ý đúng đề nghị | CAT kiểm lại đồng thời tám điều kiện; đạt mới ghi đồng thuận | Mở mua khi không còn chỗ | F-11 ĐK 27, 40 |
| 7.4A | 29/12 12:00 | U1 | (7A) "Đồng ý và xác nhận miễn phí" | Lịch "Đã xác nhận"; mốc chốt phiên bản 12:00 29/12; U1 nhận thư xác nhận (REQ-27), E1 thấy trong "Lịch sắp tới" và bản thử kèm một thư giả (thư thật chờ CH-07); E1 nhập link phòng họp sau đó | Giao dịch giả; đòi cọc | F-11 ĐK 28, 30 |
| 7.4B | 29/12 12:00–12:15 | U1 | (7B, mô phỏng) "Đồng ý giờ và phạm vi" → giữ chỗ [15 phút] → "Mua gói" | Giữ chỗ đến 12:15; kết quả thành công hợp lệ → lịch "Đã xác nhận"; hết hạn chưa thanh toán → giải phóng; chưa rõ → "Chờ đối soát", chặn mua lần hai | Đổi giá tại bước mua; mở kênh thật | F-11 ĐK 29 |
| 7.5 | 30/12 08:00 | E1 | Lưu P1 v2 (như bước 3) | Lịch giữ v1 (chốt 12:00 29/12); nếu E1 lưu v2 lúc 10:00 29/12 (sau đề nghị, trước đồng thuận) thì đề nghị đã gửi vẫn mang v1 | Áp v2 vào đề nghị đã gửi | F-11 ĐK 30 |

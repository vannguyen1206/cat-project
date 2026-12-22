# R-06 · Rà soát độc lập đặc tả F-06..F-14 (sau R-05 và trả lời PO vòng 6–7)

Ngày: 2026-12-21. Người rà: AI (vai Product/BA/QA nghiệp vụ), không phải người. Chỉ đọc và viết báo cáo này; không sửa đặc tả, không commit, không gọi dịch vụ ngoài. Báo cáo này không thay duyệt của PO và không đặt trạng thái "PO chấp nhận" cho bất kỳ đặc tả hay phát hiện nào.

## 0. Đã đọc, không kiểm

**Đã đọc toàn văn:** `features/F-06`, `F-08`, `F-09`, `F-10`, `F-11`, `F-12`, `F-13`, `F-14` (bản hiện tại, gồm mục cuối "Bổ sung sau R-04/R-05"); `reviews/R-05-spec-F-03-F-14.md` (phần 2, 3, 4, 5, "Việc tôi không kiểm"); `design/tra-loi-po-vong-6-7.md`; `changes/CH-03-ngu-canh-hoi-tiep-ai.md`; `changes/lich-su-review/CAT_Review_06_MVP_Handover.md` (mục 0, Q5, mục 2, 3, 4, phần đầu mục 5.1).
**Đọc có chọn lọc:** `requirements.md` (REQ-09, 12, 13, 14, 17, 18, 24, 27, 29, 31, 32, 39, 45; CON-04, 09, 11, 14, 17; Phụ lục B toàn bộ T-01..T-23, VIS-01..07, LS-01..12); `design/ux.md` (bảng S-xx và mục 11 S-09/09b/10b/11); `design/ma-tran-phu-mvp.md` (dòng F-xx và REQ-07, 12); `docs/evidence`, `prototype/screens/chart-method-ket-qua.txt`, `house-vectors-ket-qua.txt`; md5 hai tệp bằng chứng của F-08; số dòng `metrics-14.csv`.
**Không kiểm:** không chạy bản mẫu hay bộ kiểm thử nào (chỉ đối chiếu tệp kết quả đã lưu và md5); không đọc `data.md`, `security.md`, `delivery.md`, `traceability.md` (ngoài tra mã), `ai-and-calc.md`, `D-0x`; không đối chiếu từng hàng Phụ lục A với `metrics-14.csv` (chỉ đếm 14 dòng); không đọc lại F-01..F-05, F-07 (chỉ tra các chỗ F-06..F-14 dẫn tới, ví dụ F-03 dòng "nhãn giữ nguyên"); không đánh giá đúng sai chuyên môn chiêm tinh hay thần số học; không rà `quyet-dinh-can-po-vong-5.md` và `ma-tran-phu-mvp.md` ngoài các dòng nêu; không kiểm lại các mục "Đã sửa" của R-05 phần 1 (chỉ phần "Phát hiện mới").

Quy ước kết luận: **Đã sửa** = vấn đề hết, văn bản hiện tại nhất quán; **Sửa một phần** = có bổ sung nhưng còn mâu thuẫn, câu cũ, hoặc thiếu phần cốt lõi; **Còn Mở** = chưa xử lý. Verdict tính **CẦN SỬA** khi còn Nghiêm trọng hoặc Nặng ở trạng thái Mở, kể cả phần còn lại của một mục Nặng "Sửa một phần" mà phần còn lại vẫn ở mức Nặng. Một chữ "ĐƯỢC" chỉ có nghĩa là đặc tả đủ để chuyển bước rà tiếp; không phải duyệt.

## 1. Verdict

| Tính năng | Verdict | Lý do chính |
|---|---|---|
| F-06 | **ĐƯỢC** (còn 3 Nhẹ; CH-03 vẫn chờ PO) | F06-N1 đã thay bằng đề xuất CH-03 có gắn nhãn chờ PO; không còn Nặng Mở |
| F-08 | **CẦN SỬA** | F-08-R6-1 (Nặng): "danh sách trường được chia sẻ" chưa có bảng nhưng ĐK 19 dựa vào |
| F-09 | **CẦN SỬA** | F09-N3 còn ví dụ mâu thuẫn (Nặng); F09-N4 chưa thành ĐK (Nặng) |
| F-10 | **CẦN SỬA** | F10-N1: ĐK 9 còn câu "nhãn mất khi tạm ngưng", ngược với mục 10 (Nặng) |
| F-11 | **CẦN SỬA** | F-11-R6-1, R6-2 (Nặng mới); F11-N1, N2, N4, N5 mới sửa một phần |
| F-12 | **CẦN SỬA** | F12-N2 còn hở với khóa tài khoản; F-12-R6-1 (Nặng mới) |
| F-13 | **CẦN SỬA** | F13-N3: ví dụ gốc còn mâu thuẫn quy tắc mới; F13-N4 thiếu kết quả mong đợi |
| F-14 | **CẦN SỬA** | F14-N2 còn Mở (bảng 14 chỉ số chưa vào đặc tả); F-14-R6-1 (Nặng mới) |

## 2. Trạng thái từng mã R-05 (46 mã)

Tổng: 23 Đã sửa, 20 Sửa một phần, 3 Còn Mở. Ghi chú chung: các mục "Bổ sung" ở F-09..F-14 (và mục 22–28 của F-08) viết thành đoạn văn đánh số tiếp, không gắn mức [S]/[P]/[B] và không có mã ca (F09-xx...), khác với F-06 ĐK 11–23. Tôi tính là Đã sửa khi nội dung đúng và đủ, kèm phát hiện chung G-R6-1.

### F-06
| Mã | Mức | Kết luận | Bằng chứng |
|---|---|---|---|
| F06-N1 | Nặng | **Đã sửa** | Bảng "Dữ liệu gửi kèm": "lượt hỏi tiếp gửi các lượt cần thiết của chính cuộc trò chuyện đang diễn ra (số lượt tối đa [6] [Đ] chỉ là giả định...)... không bắt bật cả nhóm 'Lịch sử trao đổi AI' chỉ để hỏi tiếp... (xem CH-03 chờ PO)"; ĐK 12 ghi "chờ PO quyết, KHÔNG phải yêu cầu đã duyệt". Quy tắc "cần quyền Lịch sử cho chính phiên đang mở" đã gỡ. Còn một chỗ chưa khớp: xem F-06-R6-1 |
| F06-N2 | Nhẹ | **Còn Mở** | Đoạn "Xem trước: hiện ở lần gửi đầu của phiên và mỗi khi gói gửi thay đổi..." không có [Đ]; "Phân loại nội dung" liệt kê [2000], [6 lượt], [30 giây], [00:00] nhưng không có quy tắc xem trước |
| F06-N3 | Nhẹ | **Còn Mở** | "Phục vụ" vẫn "REQ-08, 19, 20, 24, 35, 37, 39, 46, REQ-45; ... T-20, ST-08": thiếu REQ-38 (ĐK 22), REQ-07 (mục hỏi tiếp từ ghi chú), T-12 (ĐK 17d), T-14, T-15..T-19 (ĐK 14..16) |

### F-08
| Mã | Mức | Kết luận | Bằng chứng |
|---|---|---|---|
| F08-N1 | Nặng | **Đã sửa** | Bảng: hành tinh "LS-01, LS-02 (nhà), LS-03, LS-04"; số chủ đạo, linh hồn, nhân cách, biểu đạt đều "LS-05". Khớp Phụ lục B (LS-05 Thần số học; LS-03 thiếu giờ; LS-04 địa danh). Chưa kèm LS-12 như R-05 gợi ý nhưng không sai |
| F08-N2 | Nặng | **Đã sửa** | Dòng "Điểm giao Mặt Trăng, góc chiếu": "**Ngoài pilot, không xây** trừ khi PO yêu cầu (Q5 mục 6)"; mục 27 nhắc lại |
| F08-N3 | Nhẹ | **Sửa một phần** | Mục 22 dùng đúng S-09b, S-10b, giao S-08/S-11 cho F-09. Nhưng dòng "Màn hình" cũ còn nguyên: "chọn phương pháp và hệ nhà nằm ở S-09/S-10 [Đ đề xuất bổ sung ux.md]" (ux.md đã có S-09b). S-10b không có ĐK nào |
| F08-N4 | Nhẹ | **Sửa một phần** | Mục 26 nêu đúng giới hạn ("chưa phủ chú giải, chạm xem chi tiết, ký hiệu chồng nhau, và ĐK 8"). Nhưng ĐK 5 [S] vẫn chứa câu "PASS mức bản mẫu cho LS-01, 02, 03, 05, 06, 07, 11, 12" (R-05 yêu cầu tách dòng [P] riêng); md5 mới ghi "cần ghi khi trình", chưa ghi. Tôi đã tính md5 hiện tại: `prototype/index.html` 0f1e7943b354..., `chart-method-ket-qua.txt` eea6ebacb4b5... (trùng giá trị R-05) |
| F08-N5 | Nhẹ | **Sửa một phần** | Mục 23: "Thành viên đã đăng nhập mới lập được [Đ]... khách bấm lập thì tới S-27 rồi quay lại"; thời hạn lưu [Đ]. Đã đánh dấu [Đ]; chưa có ĐK kiểm được |

### F-09
| Mã | Mức | Kết luận | Bằng chứng |
|---|---|---|---|
| F09-N1 | Nặng | **Đã sửa** | Mục 11: "F-06 sở hữu phiên AI kể cả phiên vào từ Tâm sự... F-09 chỉ sở hữu nhật ký và việc chọn đoạn"; F-06 "Ranh giới" và "Không bao gồm" đã khớp ("Phiên AI vào từ Tâm sự thuộc F-06"). Còn câu lỗi thời "F-06 'Không bao gồm' cần sửa tương ứng" (Nhẹ, xem F-09-R6-3) |
| F09-N2 | Nặng | **Đã sửa** | Mục 12: "(a) lưu nhật ký riêng: không kiểm... (b) gửi đoạn đã chọn: kiểm ở lần gửi... Phủ định REQ-32: không có đường gửi cả nhật ký, hệ thống không tự chọn đoạn; 'nháp không là gửi'" kèm ví dụ "Nyc còn yêu tôi không?". "Phục vụ" vẫn thiếu REQ-20, T-12 (xem F09-N7) |
| F09-N3 | Nặng | **Sửa một phần** | Mục 13 định nghĩa "nhận định" = dòng chỉ số hoặc đoạn bài kho, nguồn riêng từng dòng, "điều muốn hỏi tiếp" lưu nháp riêng, hai ca có/chưa quyền. Nhưng "Ví dụ" gốc không sửa: Lan "đặt cạnh nhau với nhãn lĩnh vực và nguồn từng nhận định; chưa cho phép đối chiếu bộ môn nên chỉ thấy lời mời, không thấy bản đối chiếu": hai vế mâu thuẫn, đúng lỗi R-05 nêu. Ca mẫu trung tâm vẫn sai. Còn Nặng |
| F09-N4 | Nặng | **Sửa một phần** | Mục 14: "F-09 sở hữu màn; mở lại đúng bản đã dùng (REQ-41); cảnh báo khi bài, ghi chú, phiên đang dùng bản đó; danh sách 'kết quả của tôi' ở S-08". Nhưng "Phục vụ" không có REQ-41; dòng "Màn hình" chỉ S-06, S-07, S-08 (không S-11); không ĐK có kết quả mong đợi, không mức. Phần còn lại vẫn đủ để Dev hiểu sai ranh giới F-08/F-09: Nặng |
| F09-N5 | Nhẹ | **Sửa một phần** | Mục 15 viết đúng ("ngừng hiển thị và ngừng dùng ngay; hoàn tất theo F-13") nhưng ĐK 6 gốc vẫn "biến mất khỏi hồ sơ và khỏi mọi nơi" |
| F09-N6 | Nhẹ | **Đã sửa** | Mục 16 (nháp, mất phiên, lỗi lưu) và dòng "Phân loại" cuối. Còn mâu thuẫn chữ nhỏ (F-09-R6-3) |
| F09-N7 | Nhẹ | **Sửa một phần** | Mục 17 nói bỏ VIS-07 và thêm T-13, T-13b, T-22 nhưng "Phục vụ" vẫn ghi "VIS-07 (phần hồ sơ)" và không có T-13/T-22 |

### F-10
| Mã | Mức | Kết luận | Bằng chứng |
|---|---|---|---|
| F10-N1 | Nặng | **Sửa một phần** | Mục 10: "phản hồi cũ giữ nhãn và theo phạm vi cũ; không nhận phản hồi mới... 'Chuyên gia tại thời điểm trả lời'"; F-12 mục 9 trỏ về F-10. Nhưng ĐK 9 gốc vẫn "nhãn mất khi tạm ngưng theo quyết định F-12": hai câu ngược nhau trong cùng tệp; F-03 vẫn "nhãn giữ nguyên... (quyết định F-10/F-12)". Còn Nặng |
| F10-N2 | Nặng | **Đã sửa** | Mục 11: thư mời thuộc bảng REQ-27, chỉ tiêu đề chung và liên kết; "liên kết một lần gắn với email được mời"; tạm ngưng "báo chuyên gia và quản trị viên" (khớp REQ-27); ca "email lạ" có kết quả. Quy tắc "gắn email" chưa [Đ] (F-10-R6-1) |
| F10-N3 | Nặng | **Đã sửa** | Mục 12: danh sách kiểm khi bật, "nếu phát hiện mẫu thì không cho bật"; ca chữ chứa email → chặn bật |
| F10-N4 | Nhẹ | **Đã sửa** | Mục 13: "bật lại không tự khôi phục quyền đọc và không mở lại nghĩa vụ (REQ-26, 50d)" |
| F10-N5 | Nhẹ | **Đã sửa** | Mục 14: "giá > 0 [Đ]; tên gói ≤ 100 [Đ]; thời lượng tối thiểu [15 phút]... không có gói quan hệ nhiều người (REQ-42)". "Phân loại" chưa cập nhật (F-10-R6-2) |
| F10-N6 | Nhẹ | **Đã sửa** | Mục 15 [Đ]: khớp tên một phần không dấu, giá lọc theo khoảng và sắp xếp, thứ tự xoay vòng, kết quả rỗng có chữ |
| F10-N7 | Nhẹ | **Đã sửa** | Mục 16: F-10 ghi "đã mời", "đã kích hoạt", "bật hồ sơ"; F-14 mục 12 liệt "F-10 mời, bật" |

### F-11
| Mã | Mức | Kết luận | Bằng chứng |
|---|---|---|---|
| F11-N1 | Nặng | **Sửa một phần** | Mục 10 có đủ số liệu: mốc 15 phút (phiên ≥ 30), nửa thời lượng (ngắn hơn), ví dụ 20 phút → 10, 60 → 15; "Đã hủy" cần lý do; hủy rồi đặt lại là hai bản ghi; khớp REQ-13 và handover mục 4.5. Nhưng ĐK 13 vẫn xếp "vắng mặt... pilot dùng xử lý tối thiểu" vào [B] (REQ-13 là P0, không thể là "chờ tính năng khác"); mục 10 không có mức/ĐK kiểm được. Phần còn lại ở mức Nặng (P0 không có ĐK [S]) |
| F11-N2 | Nặng | **Sửa một phần** | Mục 11 chép đúng T-06 phần hạn giao/phản đối và T-07. Nhưng ghi sai mã: xem F-11-R6-1. T-01..T-03 không có kết quả riêng |
| F11-N3 | Nặng | **Đã sửa** | Mục 12: kênh kiểm ở lần gửi, lưu riêng không kiểm, thông báo trước, "không chuyển cho quản trị viên hoặc chuyên gia trước khi người dùng gửi", dùng thành phần chung F-06 |
| F11-N4 | Nặng | **Sửa một phần** | Mục 13 tách (a) ghi chú đính kèm, (b) chia sẻ dữ liệu cho buổi và nói "Ví dụ phải có hai thao tác riêng", nhưng "Ví dụ" và bước 1 không sửa ("chọn chia sẻ ghi chú G1 và kết quả cr-000101 cho buổi này"); S-21 vẫn không có ĐK nhận ghi chú |
| F11-N5 | Nặng | **Sửa một phần** | Mục 14 gom sự kiện, nêu đổi lịch = hai thông báo, báo người hỏi, tạm ngưng báo quản trị viên. Nhưng "bảng REQ-27 duy nhất" không tồn tại (chỉ là một câu liệt kê); bước 8 gốc ("tạm ngưng → chuyên gia và người dùng bị ảnh hưởng") mâu thuẫn mục 14 và F-10 mục 11; liệt kê thêm "nhắc" và "phản đối" ngoài REQ-27 (F-11-R6-2). Còn Nặng |
| F11-N6 | Nặng | **Đã sửa** | Mục 15: không nộp nội dung kể cả ghi chép ngoài; không báo nợ người đã nhận bản giao; mốc 48 giờ giữ nguyên; khôi phục không tự khôi phục quyền; "Kết thúc không bàn giao" khác "Không áp dụng"; không suy ra giao dịch; mẫu số Service Quality. Khớp T-08a/b |
| F11-N7 | Nặng | **Đã sửa** | Mục 16 đủ các vế T-23 (ghi thời điểm giao lần đầu, phiên bản lá số, lưu thành ghi chú, hỏi tiếp, xóa, không giữ bản sao, giao trễ vẫn là trễ) |
| F11-N8 | Nhẹ | **Sửa một phần** | Mục 17 "bỏ ngoặc [48 giờ]" và liệt [Đ]. Nhưng bước 6 vẫn "[48 giờ]" và "Phân loại" vẫn "đề xuất chờ PO = [48 giờ] của T-08 nếu chưa ghi" |
| F11-N9 | Nhẹ | **Sửa một phần** | Mục 17: S-30 thuộc F-11; REQ-43/44 ngoài pilot; REQ-38 "[chờ viết]". "Phục vụ" vẫn REQ-43, REQ-44; dòng "Màn hình" không có S-30; F-10 cũng nhận S-30 (F-11-R6-4) |

### F-12
| Mã | Mức | Kết luận | Bằng chứng |
|---|---|---|---|
| F12-N1 | Nặng | **Đã sửa** | "Ví dụ": "Thành viên Nam (đã đăng nhập) báo cáo phản hồi R1"; mục 7: khách bấm Báo cáo thì S-27, "không tự gửi (PO Q5.7)" (khớp trả lời PO, ghi là hướng sửa) |
| F12-N2 | Nặng | **Sửa một phần** | Mục 8: lý do chỉ đọc "sau khi xác thực", người bị khóa thấy thông báo trung tính "cho khách", sau xác minh thấy màn riêng; thời hạn khóa "chưa chốt" (đúng PO). Còn hở: REQ-27 chỉ có sự kiện "ẩn hoặc xóa → báo tác giả", không có thư "khóa tài khoản"; câu "kênh là thư theo bảng REQ-27" không phủ được khóa; "xác minh đúng chủ (thư xác nhận/đặt lại)" và "màn riêng nêu lý do và cách liên hệ" là luồng mới không [Đ], không ĐK (ĐK 5 vẫn chỉ "như sai mật khẩu"). Cần quyết định PO về thư/luồng này, không tự thêm: Nặng |
| F12-N3 | Nặng | **Đã sửa** | Mục 9: "trạng thái 'đã bị ẩn/xóa' cùng lý do ở hồ sơ; không sửa trong lúc bị ẩn [Đ]; kháng nghị ngoài pilot"; nhãn theo F-10 mục 10 |
| F12-N4 | Nhẹ | **Đã sửa** | Mục 10: nhật ký có chủ, bộ nhớ đệm và chỉ mục mất hiệu lực, lá số, mở khóa, T-09 |
| F12-N5 | Nhẹ | **Đã sửa** | Mục 11 [Đ]: đổi tên hiển thị; kết quả xác định (nhưng xem F-12-R6-1 về nội dung của kết quả đó) |

### F-13
| Mã | Mức | Kết luận | Bằng chứng |
|---|---|---|---|
| F13-N1 | Nặng | **Đã sửa** | Mục 12: nêu T-11 nguyên văn ý, "ngoại lệ... được PO duyệt riêng... Agent không tự duyệt ngoại lệ; danh mục ngoại lệ chờ PO" |
| F13-N2 | Nặng | **Đã sửa** | Mục 11: ba việc tách riêng, "không hứa xóa được" bản đã gửi ngoài, khôi phục sao lưu phải áp lại lệnh xóa, danh mục dữ liệu trình PO. Nhãn "(T-11)" cho ca khôi phục sai (F-13-R6-1) |
| F13-N3 | Nặng | **Sửa một phần** | Mục 9–10 gán chủ (F-13 hậu quả; F-05, F-09, F-06, F-08 màn thao tác) và quy tắc lá số đang dùng: "xóa lá số không xóa bài công khai đã đăng; phần lá số kèm bài biến mất khỏi bài". Nhưng "Ví dụ" gốc vẫn "Lan xóa lá số cr-000101: ... bài đăng công khai A ... toàn bộ luồng A ẩn với công chúng", trộn xóa lá số với xóa bài và ngược mục 10. Gọi là "ma trận" nhưng chỉ có đoạn văn, ĐK 1..8 gốc vẫn không có ghi chú, Tâm sự. Còn Nặng |
| F13-N4 | Nặng | **Sửa một phần** | Mục 13: người dùng có buổi chưa diễn ra hoặc nợ tổng kết → hủy lịch qua F-11, báo chuyên gia, "nếu bảng chưa có sự kiện này thì chờ PO thêm, không tự thêm loại thư" (đúng). Chuyên gia: "lịch còn lại, bàn giao còn nợ (xử lý như 'Kết thúc không bàn giao')" nhưng không nêu kết quả cho "lịch còn lại" (hủy, Cần xử lý?) nên không kiểm được; bước 4 gốc vẫn "hồ sơ chuyên gia xử lý riêng"; ĐK 5 vẫn chỉ phía người dùng |
| F13-N5 | Nhẹ | **Sửa một phần** | Mục 9 bỏ ngoặc 30 ngày và dùng chữ S-28 "Nội dung không khả dụng"; mục 14 VIS-04. Nhưng bảng ("hoàn tất tối đa [30 ngày]") vẫn có ngoặc; "Ví dụ" vẫn "thấy 'Không tìm thấy'" |

### F-14
| Mã | Mức | Kết luận | Bằng chứng |
|---|---|---|---|
| F14-N1 | Nặng | **Đã sửa** | Mục 10: "35 USD cho chat AI và 15 USD dự phòng, tổng 50 USD; không tự chuyển"; ví dụ 34,90 + giữ 0,08 + cần 0,03 = 35,01 > 35 → chặn (số khớp handover 4.6); T-17 ghi chi phí khi mất kết nối; mục 11 cảnh báo riêng chat và tổng. Chưa sửa bảng chính, ví dụ, ĐK 3, 4 (F-14-R6-2) |
| F14-N2 | Nặng | **Còn Mở** | Mục 12 mô tả các cột và chủ sự kiện nhưng nói bảng "nằm ở `metrics-14.csv` ... sẽ chép vào đặc tả khi chốt; **chưa kiểm từng hàng**". Đặc tả vẫn không có bảng 14 chỉ số; ĐK 5 vẫn "đúng công thức và mẫu số" chung. Bảng "Sự kiện đo", bước 4 và ĐK 6 vẫn "không nội dung, không mã bài" (mục 12 chỉ nói "không chứa nội dung riêng"): hai câu mâu thuẫn |
| F14-N3 | Nhẹ | **Đã sửa** | Mục 14: "REQ-12 thuộc F-10, S-40 thuộc F-10"; ma trận `ma-tran-phu-mvp.md` dòng REQ-12 ghi F-10 |
| F14-N4 | Nhẹ | **Sửa một phần** | Mục 11, 13 trả lời các câu (cảnh báo không báo lại; không cộng dồn; hai quản trị cấp cùng lúc). Nhưng "mỗi người tối đa [theo quản trị]" vòng tròn; "cấp thêm hiệu lực từ ngày kế" sai (F-14-R6-1); "dừng khẩn cấp" không định nghĩa |
| F14-N5 | Nhẹ | **Sửa một phần** | Mục 14 nói "ĐK 9 viện CON-10 và T-22" nhưng văn bản ĐK 9 không có T-22 |

## 3. Phát hiện mới (mã `<F-xx>-R6-n`)

Không có mức Nghiêm trọng. 5 Nặng, 22 Nhẹ (gồm 2 phát hiện chung).

### F-06
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-06-R6-1 | Nhẹ | Cách hoạt động 5; ĐK 12 | Bước 5 viết vô điều kiện "Hỏi tiếp trong phiên giữ ngữ cảnh". ĐK 12 nói khi người dùng từ chối xác nhận, AI chỉ thấy "câu hỏi hiện tại và nguồn được phép" (không còn giữ ngữ cảnh, trái REQ-39 nếu CH-03 chưa được chọn A). ĐK 12 mang nhãn [S] dù chính nó nói "chờ CH-03 trước khi coi là quy tắc": không có kết quả nghiệm thu nếu PO chọn B | Bước 5 thêm "theo CH-03 (chờ PO)"; ĐK 12 đổi nhãn [B] cho tới khi PO chọn A, B hoặc C; ghi nhánh B (giữ REQ-39 nguyên văn) |
| F-06-R6-2 | Nhẹ | "Quyết định cần PO"; "Phân loại" | Vẫn "Q4... Chưa có câu hỏi mới"; không nhắc CH-03 (câu A/B/C cần PO quyết) hay Q5.4 (hạn chế đăng cần rà chuyên môn). Người đọc "Quyết định cần PO" không biết có mục chờ | Thêm dòng trỏ CH-03 và Q5.4; ghi "chưa duyệt" |
| F-06-R6-3 | Nhẹ | "Không bao gồm"; ĐK; "Màn hình" | F-06 nhận sở hữu phiên Tâm sự nhưng không ĐK nào cho phiên vào từ Tâm sự (giữ REQ-24 "trong Tâm sự", lượt và ngân sách, xem lại REQ-37, xóa REQ-18); "Màn hình" không có S-07 (phần trò chuyện). Q5.4 "không tự đăng, không đổi người nhận" không có ở F-06 (chỉ ĐK 17c "không chuyển cho nhà cung cấp AI hay quản trị viên") | Thêm 1 ĐK cho phiên Tâm sự; nêu S-07; dẫn F-04 ĐK cho Q5.4 |

### F-08
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-08-R6-1 | **Nặng** | ĐK 19; mục 24; Ranh giới | F-08 nhận sở hữu "danh sách trường được chia sẻ" và ĐK 19 viết "danh sách trường được phép do F-08 công bố", nhưng mục 24 chỉ có hai loại (dữ liệu sinh gốc và "phần người dùng chọn", ví dụ "Mặt Trời Bạch Dương", "Số chủ đạo 7"), không có bảng trường. F-03 và F-04 được yêu cầu "không tự lọc mà dùng dữ liệu này" nên chưa kiểm được F08-19a..19c, LS-11, VIS-05. Đây là X9 của R-05, chưa đóng | Viết bảng: trường, được/không cho khách, ảnh/nhãn/xem trước/API; ĐK từng bề mặt |
| F-08-R6-2 | Nhẹ | "Màn hình"; ĐK 5; mục 26 | Câu cũ còn song song câu mới (xem F08-N3, N4): "S-09/S-10 [Đ đề xuất bổ sung ux.md]" và "PASS ... LS-11" trong ĐK [S]. Mục 26 nói "dòng [P] riêng" nhưng dòng đó chưa tách | Sửa tại chỗ hai câu cũ; tách [P] |
| F-08-R6-3 | Nhẹ | Mục 22–28 | Không mức [S]/[B], không mã F08-xx; mục 22 (S-10b "không kết luận khác biệt nhỏ") và mục 23 (khách → S-27 → quay lại; quy tắc Q5.7 chỉ nêu cho Báo cáo, đây mở rộng sang lập lá số, đã [Đ]) không có kết quả mong đợi | Gắn mức, mã và kết quả |

### F-09
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-09-R6-1 | Nhẹ | Bảng "Kết quả đặt cạnh nhau"; ĐK 4; mục 13 | Mục 13: "Hai kết quả cùng bộ môn... vẫn cần quyền đối chiếu [Đ]". Bảng và ĐK 4 vẫn "khi khác bộ môn". REQ-45 nói quyền "đối chiếu giữa các lĩnh vực", nên đây thu hẹp so với yêu cầu; có [Đ] nhưng hai chỗ còn lại mâu thuẫn | Sửa bảng và ĐK 4 hoặc bỏ [Đ]; hỏi PO một câu |
| F-09-R6-2 | Nhẹ | Mục 13 "điều muốn hỏi tiếp" | Là dữ liệu mới lưu máy chủ ("một câu nháp riêng của người dùng trong hồ sơ"), không [Đ], không có trong danh mục dữ liệu, không trong phạm vi xóa F-13 (REQ-18 chỉ liệt kê 5 đối tượng); trong khi nháp nhật ký lại "chưa lưu máy chủ [Đ]" | Đánh [Đ]; thêm vào ma trận xóa F-13 và Q1 (nháp) |
| F-09-R6-3 | Nhẹ | Mục 11, 16; thiếu CH-03 | (a) Mục 11 còn câu "F-06 'Không bao gồm' cần sửa" (đã sửa). (b) Mục 16 viết "nháp... mất khi hết phiên/đóng trang" rồi "mất phiên khi đang viết... khôi phục chữ chưa gửi": mâu thuẫn chữ (đúng ý Q1: hết phiên nhưng cùng trang còn mở thì khôi phục). (c) CH-03 ghi F-09 chịu ảnh hưởng ("hỏi tiếp từ Tâm sự") nhưng F-09 không nhắc | Sửa (a), (b); thêm 1 dòng CH-03 |

### F-10
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-10-R6-1 | Nhẹ | Mục 11, 12 | Hai quy tắc mới không có [Đ]: "liên kết gắn với email được mời; email khác không kích hoạt" (REQ-12 chỉ nói "mời qua email") và "phát hiện mẫu thì không cho bật". Cách phát hiện số điện thoại và URL phòng họp chưa nêu (không kiểm được) | Đánh [Đ]; nêu mẫu kiểm (email, số 9–11 chữ số, http/https) |
| F-10-R6-2 | Nhẹ | "Phân loại"; Ví dụ; Màn hình | "Phân loại" vẫn chỉ [7 ngày], [2000] (thiếu [15 phút], các [Đ] mục 14, 15); Ví dụ "đường dẫn cũ thấy 'Không tìm thấy'" khác chữ chuẩn S-28; S-30 vừa ở F-10 vừa F-11 mục 17 | Cập nhật; chốt một chủ S-30 |

### F-11
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-11-R6-1 | **Nặng** | Mục 11 | Tham chiếu T sai: "T-01..T-04 đặt, xác nhận, đổi (= hủy và đặt lại, hai thông báo), hủy". Phụ lục B: T-01 giao nhau cùng chuyên gia, T-02 giao nhau cùng người dùng, T-03 liền kề, T-04 đổi gói sau khi đặt, T-05 hủy lịch (kèm mở email cũ). "Đổi lịch = hủy và đặt lại" là quy tắc REQ-27, không phải ca T-04. Dev viết ca theo F-11 sẽ không kiểm T-01..T-04 thật; chính là điều F11-N2 yêu cầu sửa | Viết lại: T-01, T-02, T-03 (đối chiếu ĐK 2), T-04 (ĐK 1), T-05 (hủy, một email cho bên kia, liên kết cũ); thêm kết quả mong đợi |
| F-11-R6-2 | **Nặng** | Mục 14; bước 8; ĐK 10 | Mở rộng bảng thư ngoài REQ-27: mục 14 liệt "đặt/xác nhận/hủy/đổi/**nhắc**/bàn giao/**phản đối**". REQ-27 ghi nguyên văn "Nhắc lịch tự động thuộc 'Chưa làm'" và không có sự kiện "phản đối" (REQ-13 chỉ nói người dùng "được báo khi trạng thái đổi", không nói email). Đây đúng loại thư mới PO dặn không tự tạo. Ngoài ra bước 8 gốc (tạm ngưng chỉ báo chuyên gia và người dùng) mâu thuẫn mục 14 và F-10 mục 11 (có quản trị viên); "bảng duy nhất" chưa tồn tại | Bỏ "nhắc"; nếu muốn báo phản đối thì ghi là "chờ PO thêm", không tự thêm; viết bảng thật (sự kiện, người nhận, chủ phát, khi không gửi); sửa bước 8 |
| F-11-R6-3 | Nhẹ | Mục 11 T-06 | Viết "hẹn 15h ngày 10, hạn giao 15h ngày 11, hạn phản đối 17h ngày 17". T-06 gốc: buổi **kết thúc** 15h ngày 10, chuyên gia **đánh dấu 17h**. Nếu "hẹn" là giờ bắt đầu thì hạn giao 15h ngày 11 sai (ĐK 6 tính từ giờ kết thúc); thiếu giờ đánh dấu nên hạn phản đối 17h ngày 17 không suy ra được | Chép đúng số T-06 |
| F-11-R6-4 | Nhẹ | ĐK 13; bước 6; "Phục vụ"; "Màn hình" | Còn câu cũ: ĐK 13 đặt vắng mặt tối thiểu (P0) ở [B]; "[48 giờ]" ở bước 6 và "Phân loại"; REQ-43, 44 ở "Phục vụ"; thiếu S-30; REQ-38 "[chờ viết]" (không có ĐK dù CON/REQ-38 P0 theo ux S-14) | Sửa tại chỗ |
| F-11-R6-5 | Nhẹ | Mục 18; mục 17 | Mục 18 ghi "Khối nhỏ do PO (Q5.7)" gán cho PO nội dung hủy lịch hai chiều và thư báo chuyên gia; Q5.7 không nêu (đó là chỉ dẫn mục 3 hàng F-13 và F-11, hoặc suy luận của Agent). "hạn hủy theo gói" (mục 17) mơ hồ, không có trong gói (F-10) | Ghi đúng nguồn; bỏ hoặc định nghĩa hạn hủy |

### F-12
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-12-R6-1 | **Nặng** | Mục 11 | "Tác giả sửa hoặc xóa lúc đang xử lý: thao tác của tác giả bị từ chối nếu mục đang bị xử lý". Chặn người dùng xóa nội dung của mình mâu thuẫn REQ-18/CON-04 ("ngừng hiển thị và ngừng sử dụng ngay khi xác nhận") và F-13 (không nêu ngoại lệ). Chỉ gắn [Đ] ở đầu mục, chưa đặt thành câu hỏi PO; chạm quyền xóa dữ liệu | Đổi thành: xóa của tác giả vẫn có hiệu lực ngừng hiển thị; bản tại thời điểm báo cáo giữ cho quản trị viên theo ngoại lệ PO duyệt riêng (CON-04); hỏi PO |
| F-12-R6-2 | Nhẹ | Bảng "Báo cáo"; "Phân loại"; "Quyết định cần PO" | Còn "khách báo được? [Đ...]" và "khách có báo cáo được hay không... gộp gói Q5" dù mục 7 đã áp dụng trả lời PO Q5.7 (đăng nhập, không tự gửi). Còn lại là hướng sửa, chưa duyệt, nên cần ghi đúng | Đổi chữ thành "theo hướng sửa PO Q5.7, chưa duyệt" |
| F-12-R6-3 | Nhẹ | Mục 8; ĐK 5 | Màn riêng sau xác minh ("nêu lý do và cách liên hệ hiện có") và "xác minh đúng chủ" là luồng mới không [Đ], không ĐK; ĐK 5 không phản ánh | Đánh [Đ]; thêm ĐK (khách và người xác minh thấy khác nhau) |

### F-13
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-13-R6-1 | Nhẹ | Mục 11, 13 | "ca kiểm: khôi phục thử rồi kiểm mục đã xóa không hiện lại (T-11)": T-11 trong Phụ lục B là "Xóa tài khoản người dùng đã từng đặt lịch", không phải ca khôi phục. Mục 13 coi "xóa tài khoản chuyên gia" là lý do "Kết thúc không bàn giao"; REQ-14 liệt lý do ví dụ khác, đây là lý do mới chưa [Đ] | Đặt mã ca khôi phục riêng (không mượn T-11); đánh [Đ] lý do |
| F-13-R6-2 | Nhẹ | ĐK; mục 9 | "Xóa lần hai: báo 'đã xóa'" tiết lộ nội dung từng tồn tại, ngược S-28 (không lộ lý do/chữ như mã không có) và chữ chuẩn mục 9; không nói ai thấy chữ nào | Nêu rõ chủ thao tác thấy "đã xóa", người khác thấy S-28 |
| F-13-R6-3 | Nhẹ | Mục 10 | "bản chuyên gia đã nhận thuộc nhóm đã gửi ra ngoài" (không hứa xóa) so với REQ-14 "chuyên gia không giữ bản sao vô thời hạn" và F-11 mục 16: hai quy tắc chưa khớp, không nêu thời hạn | Nối hai quy tắc, nêu thời hạn hoặc chờ PO |

### F-14
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| F-14-R6-1 | **Nặng** | Mục 13; ĐK 1, 4 | Mục 13 viết "cấp thêm lượt cho một người có hiệu lực từ ngày Việt Nam kế tiếp". Trả lời PO chỉ nói **đổi hạn mức** áp dụng từ ngày kế, và phân biệt cấp bổ sung với dừng chi khẩn cấp. Cấp thêm lượt "từ ngày kế" làm hỏng mục đích (người đang hết lượt hôm nay), và mâu thuẫn T-18 ("Lượt tăng nhưng không gọi dịch vụ tính phí"), F-06 ĐK 16(c) và bảng "Cấp thêm... không vượt trần" | Tách: đổi hạn mức mặc định → ngày kế; cấp thêm cho cá nhân → có hiệu lực ngay trong ngày (trong trần ngân sách); ghi lại là chỉ dẫn sửa bản nháp |
| F-14-R6-2 | Nhẹ | Ví dụ; bảng "Ngân sách"; ĐK 3, 4 | Vẫn một trần "50 USD" ("chạm 50% của 50 USD"); chưa phản ánh 35/15 và cảnh báo riêng chat/tổng ở phần chính; không có ĐK T-16, T-17 (chỉ trong mục 10 dạng văn). Phần 35 + 15 = 50 đã ghi đúng là đề xuất, chưa duyệt chi ("Đây là ngân sách đề xuất, chưa phải khoản chi đã duyệt") | Đồng bộ ví dụ và ĐK; thêm ĐK T-16, T-17 |
| F-14-R6-3 | Nhẹ | Mục 13 | "Tách 'cấp thêm' khỏi 'dừng khẩn cấp'" nhưng không định nghĩa dừng khẩn cấp (ai bấm, chặn gì, màn nào) nên thành tính năng mới chưa đặc tả; "mỗi người tối đa [theo quản trị]" vòng tròn | Định nghĩa hoặc ghi "chờ PO, chưa xây" |

### Chung
| Mã | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| G-R6-1 | Nhẹ | F-08 mục 22–28; F-09 mục 11–17; F-10 mục 10–16; F-11 mục 10–18; F-12 mục 7–11; F-13 mục 9–14; F-14 mục 10–14 | Nội dung bổ sung không gắn mức [S]/[P]/[B] và mã ca; số ĐK đánh tiếp khiến QA không phân biệt ĐK với ghi chú (R-05 X12 về nhãn chưa đóng) | Gắn mức và mã F0x-nn |
| G-R6-2 | Nhẹ | F-09, F-10, F-12 "Quyết định cần PO" | "gộp gói Q5" / "không có câu mới" trong khi `quyet-dinh-can-po-vong-5.md` chưa có mục F-09..F-14 (R-05 X2) và trả lời PO chỉ là hướng sửa nháp, không duyệt gộp Q5 (`tra-loi-po-vong-6-7.md`) | Ghi "PO nêu hướng thử (Q5.7), chưa duyệt" |

Tổng: Nghiêm trọng 0; Nặng 5 (F-08-R6-1, F-11-R6-1, F-11-R6-2, F-12-R6-1, F-14-R6-1); Nhẹ 22 (F-06 3, F-08 2, F-09 3, F-10 2, F-11 3, F-12 2, F-13 3, F-14 2, chung 2).

## 4. Các kiểm đặc biệt

| Kiểm | Kết quả |
|---|---|
| Không đặc tả nào ghi PO đã duyệt | **Đạt.** Cả 8 tệp có "Duyệt: chưa. Agent không ghi PO đã duyệt." Các chữ "đã duyệt" còn lại chỉ nói yêu cầu đã duyệt trong `requirements.md` (REQ-22, CON-04 30 ngày, REQ-50d 48 giờ, 7 ngày) hoặc "chưa" (F-08 "Phần 'chờ PO' không được ghi là đã duyệt"). Lỗi gần nhất: F-11 mục 18 gán "do PO (Q5.7)" cho nội dung PO không nêu (F-11-R6-5); F-10 mục 10 ghi nhãn là "đề xuất của PO" (đúng với handover, vẫn nhãn [Đ]) |
| Trả lời PO là hướng sửa bản nháp | **Đạt về hình thức.** F-06 "đề xuất CH-03 chờ PO", F-08 mục 27 "Theo PO (Q5.6)... còn chờ", F-12 mục 7 "(PO Q5.7)", F-13 mục 13 "'XÓA' (PO, thử)". Nhưng F-09, F-10, F-12 còn "gộp gói Q5" (G-R6-2) và F-14 mục 13 hiểu sai một chỉ dẫn PO (F-14-R6-1) |
| Không tự tạo loại thư ngoài REQ-27 | **Không đạt hoàn toàn.** Đạt: F-10 mục 11 (thư mời, tạm ngưng báo quản trị viên), F-13 mục 13 ("nếu bảng chưa có... chờ PO thêm, không tự thêm"), F-02 thư tài khoản tách riêng. Không đạt: F-11 mục 14 thêm "nhắc" (REQ-27 ghi là "Chưa làm") và "phản đối" (F-11-R6-2); F-12 mục 8 dùng "thư theo bảng REQ-27" cho cả khóa tài khoản trong khi REQ-27 không có sự kiện khóa (F12-N2) |
| Ngân sách 35 + 15 = 50 USD là đề xuất chưa duyệt chi | **Đạt.** F-14 Ranh giới: "mức trần dự kiến (CON-14), không phải phê duyệt chi"; mục 10: "ngân sách đề xuất, chưa phải khoản chi đã duyệt"; F-06 Ranh giới: gọi dịch vụ AI thật "cần PO duyệt chi phí riêng". Lưu ý: `requirements.md` CON-14 ghi "Kế hoạch được PO chấp nhận" cho 35/15 nhưng đồng thời "chưa phải phê duyệt phát sinh chi phí thực tế"; F-14 viết thận trọng hơn, không sai |
| Tuyên bố đã chạy khi chưa chạy | **Không phát hiện.** Mọi tệp đều ghi NOT RUN. Hai khẳng định có bằng chứng: F-08 ĐK 1 "12/12" (`prototype/screens/house-vectors-ket-qua.txt` có PASS H-01..H-12, hàm giả); ĐK 5 PASS LS-01, 02, 03, 05, 06, 07, 11, 12 (`chart-method-ket-qua.txt`, "TẤT CẢ ĐẠT", đúng các LS đó). Tôi không chạy lại. Giới hạn: câu PASS còn nằm trong ĐK [S] (F08-N4) |
| Ví dụ số | F-14 34,90 + 0,08 + 0,03 = 35,01 > 35: đúng. F-11 20 phút → 10, 60 → 15: đúng. F-11 T-06: lệch (F-11-R6-3). F-14 "3/14 = 21%": đúng (21,4%) |
| Quy tắc tự đặt không [Đ] | Còn: F-10-R6-1, F-09-R6-2, F-12-R6-3, F-13-R6-1, F-06 xem trước (F06-N2). Có [Đ] đầy đủ: F-10 mục 14, 15; F-11 mục 17; F-12 mục 9, 11 |
| Mở rộng phạm vi MVP | F-08: điểm giao Mặt Trăng, góc chiếu đã đưa ra ngoài pilot (đúng Q5.6). F-11: "nhắc" (REQ-27 Chưa làm), "dừng khẩn cấp" F-14 chưa đặc tả. Không có chỗ nào xây REQ-15, 28, 36, 43, 44, 48, 49 |

## 5. Việc nên làm trước (thứ tự gợi ý)
1. F-11-R6-1, R6-2 và F11-N5: sửa mã T và bỏ "nhắc/phản đối", viết bảng thư.
2. Sửa ba ví dụ gốc còn mâu thuẫn quy tắc mới: F-09 (F09-N3), F-13 (F13-N3), F-11 (F11-N4).
3. F-10 ĐK 9 (nhãn khi tạm ngưng); F-14-R6-1 (cấp thêm lượt); F-12-R6-1 (tác giả xóa khi đang xử lý, hỏi PO).
4. F-08-R6-1 (bảng trường công khai) và F-14 bảng 14 chỉ số.
5. Quét câu cũ song song câu mới ở F-08, F-09, F-10, F-11, F-13, F-14 (nhiều mục R-05 chỉ thêm đoạn cuối mà không sửa đoạn đầu).
6. Cập nhật `quyet-dinh-can-po-vong-5.md` mục F-09..F-14 và CH-03 (R-05 X2 chưa đóng; ngoài phạm vi báo cáo này).

Báo cáo này không thay duyệt của PO và không đặt trạng thái "Chủ dự án chấp nhận" cho bất kỳ đặc tả hay phát hiện nào.

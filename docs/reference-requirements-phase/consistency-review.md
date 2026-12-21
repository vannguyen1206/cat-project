# Rà soát nhất quán, đóng các điểm phản hồi và kết quả kiểm tra (vòng cuối bản 3.1)

**Mục E và F là phần hiện hành.** Các phần A đến D bên dưới là **lịch sử** của các vòng trước, giữ để truy vết; một số nội dung trong đó đã được thay bằng vòng cuối (ví dụ tên trạng thái "Kết thúc không đủ căn cứ" nay là "Kết thúc không bàn giao", và một số mục từng ghi `CX` nay là `PO`).

Bằng chứng ở đây là hành vi được viết trong `requirements.md` bản 3.1 và kết quả đi qua từng ca kiểm tra theo văn bản (chưa có phần mềm để chạy thử). "Đóng" nghĩa là tài liệu đã nêu hành vi; điểm nào còn quyết định ảnh hưởng hành vi thì ghi "Chưa đóng".

## A. Nhất quán (lịch sử)
| Nhóm | Điều chỉnh | REQ/CON | Ca kiểm tra và kết quả theo văn bản | Trạng thái |
|---|---|---|---|---|
| Phạm vi | Tách ưu tiên khỏi cam kết phát hành; có mặt, có điều kiện, thủ công, hoãn; không hiện tab rỗng | Mục "Phạm vi phát hành"; REQ-10, 13, 27, 11; `coverage.md` mục 2 | Bỏ P1/P2: danh sách việc vẫn chạy và việc mất ở `coverage.md`. REQ-10 chỉ hiện tab Lĩnh vực; REQ-13 tự đủ dùng với vắng mặt tối thiểu; REQ-27 chỉ gửi sự kiện của chức năng bật; REQ-11 không cần REQ-15 | Đóng. Gợi ý nhỏ cho PO: Brief nói hồ sơ có Tổng quan và Tâm sự, MVP P0 không có |
| Hành trình | Khám phá đến đúng chủ đề; không bình luận ở Khám phá; REQ-38 tối thiểu áp dụng ngay; ghi nhận khoảng trống thủ công | REQ-34, 38, 47, 07 | Hỏi AI từ ghi chú của chuyên gia: lời gốc giữ nguyên và phần AI được gắn nhãn (REQ-38 P0). Không có quyền trích: vẫn hỏi bằng lời mình (REQ-07, 51). Bài chưa có chủ đề thì không hiện nút (REQ-34) | Đóng |
| Dữ liệu | Đồng bộ REQ-18, 23, CON-04; bài gốc bị xóa; REQ-41 chỉ khi dùng dữ liệu bộ môn | REQ-18, 23, 41, 51, CON-04 | Xóa bài A có phản hồi B và ghi chú C: A và B ẩn với mọi người, tác giả B được báo, B vẫn xem của mình; C ẩn phần trích và giữ phần tự viết. Mở từ email cũ, AI, hồ sơ, tổng hợp: không thấy, không truy xuất (REQ-18, 27, 51). Phiên chỉ tâm sự: không buộc lập lá số (REQ-41) | Đóng về hành vi. **Chưa đóng:** quyền xem của tác giả B (câu 3), định nghĩa "hợp lệ" (câu 5) |
| Đặt lịch | Ai đánh dấu Đã diễn ra, ai phản đối, mốc hạn bàn giao, trạng thái không áp dụng, tạm ngưng chuyên gia, không trùng lịch, giữ giá và hạn lúc đặt | REQ-13, 14, 50, 44 | Chuyên gia đổi gói sau khi khách đặt: lịch cũ giữ điều kiện cũ (REQ-50a). Lịch hủy: bàn giao "Không áp dụng", không báo trễ (REQ-50c). Chuyên gia bị ngưng: ngừng xem dữ liệu riêng ngay, lịch chuyển "Cần xử lý" (REQ-50d). Hai lịch xác nhận trùng suất bị chặn (REQ-50b) | Đóng về hành vi. **Chưa đóng:** hạn phản đối 7 ngày và mốc hạn bàn giao (câu 1) |
| Thông báo | Người nhận khi hủy, từ chối, bàn giao trễ, chuyên gia bị ngưng; đổi lịch là hủy và đặt lại; không báo trùng; không gửi nguyên văn dữ liệu riêng | REQ-27 | Hủy từ cả hai phía: người còn lại nhận một email. Mở email cũ: phải đăng nhập, hệ thống kiểm tra trạng thái hiện tại, hành động hết hiệu lực không thực hiện được | Đóng |
| Quản trị | Quản trị viên xem đúng tài liệu chờ duyệt, hồ sơ chuyên gia chờ bật, bài chờ duyệt, dữ liệu vận hành tối thiểu; vẫn cấm đọc Tâm sự, lịch sử AI, ghi chú riêng | CON-11, REQ-16, 12, 50e | Duyệt tài liệu và bài chuyên gia chưa công khai, xử lý lịch tranh chấp qua thông tin lịch tối thiểu mà không mở hồ sơ riêng. Ghi chú: bài cộng đồng của người dùng chỉ có trạng thái nháp riêng tư hoặc công khai, nên "bài chưa công khai" áp dụng cho bài chuyên gia gửi và tài liệu | Đóng |
| AI | Tách lượt khách, chi thực tế, giới hạn dự kiến; tính yêu cầu đang chạy, tác vụ nền, gọi lại; một phản hồi thành công trừ một lượt | CON-05, CON-14, REQ-29, 08 | Hai yêu cầu cùng lúc khi còn một lượt: một yêu cầu chạy, một báo hết lượt (giữ chỗ lượt). Ngân sách chỉ đủ một lệnh: một lệnh chạy. Hết ngân sách: vẫn xem hỗ trợ an toàn (CON-15, REQ-20) | Đóng |
| Hiệu năng | CON-10 không còn [N]; giả định 3 giây ở 75% lượt đo; định nghĩa phép đo trước kiểm thử; AI đo riêng | CON-10 | Ghi rõ là giả định chờ xác nhận | Đóng (giả định, câu 4) |

## B. Năm câu trả lời của PO (lịch sử)
| # | Nội dung | Nơi áp dụng | Trạng thái |
|---|---|---|---|
| 1 | Đo lường: 4 tuần tuyển, báo cáo sơ bộ, chốt khi đủ quan sát; Activation, Expert Activity, D7 và Community đủ thời gian, Cross-feature 7 ngày, AI Quality độ phủ, North Star, Service Quality kèm số đếm | Phụ lục A | Đã đưa vào; quy tắc `CX` chờ xác nhận chung |
| 2 | Quyền với kết quả bàn giao; thu hồi giữa phiên; tách thu hồi, xóa, bản đã gửi ra ngoài; đối chiếu điều khoản nhà cung cấp | REQ-14, 26, CON-04, CON-12 | Đã đưa vào; `CX`. Ngoại lệ lưu giữ chưa chốt (câu 2) |
| 3 | An toàn khi chưa cấp quyền đọc Tâm sự | REQ-20, 32, CON-15 | Đã đưa vào; `CX`. Ca kiểm tra "lưu riêng so với bấm gửi cùng đoạn văn" đã ghi ở REQ-20 |
| 4 | Vắng mặt: 15 phút hoặc nửa thời lượng, ghi nhận một phía, "Cần kiểm tra", không phạt | REQ-44, REQ-13 | Đã đưa vào; `CX`; P0 giữ mức tối thiểu |
| 5 | Quyền dùng lại phản hồi | REQ-51, REQ-23, REQ-45 | Đã đưa vào; `CX` |

## C. Mâu thuẫn bổ sung đã đóng trong v3.1 (lịch sử)
| Phát hiện | Cách đóng |
|---|---|
| REQ-23 chưa nói khi người dùng xóa phiên AI | Thêm dòng vào bảng REQ-23 |
| REQ-14 bản 3 có ba trạng thái bàn giao (Chưa bàn giao, Đã bàn giao, Quá hạn) | Bản 3.1 thêm "Kết thúc không đủ căn cứ" và "Không áp dụng" thành năm; vòng chốt thêm "Cần xử lý" thành sáu, gắn với REQ-26 và REQ-50 |
| CON-11 chặn quản trị viên đọc dữ liệu riêng nhưng không nêu quản trị viên được xem gì | CON-11 liệt kê phạm vi được xem |
| CON-10 còn [N] | Giả định 3 giây, 75% lượt đo |
| REQ-47 để P2 trong khi PO muốn giữ thủ công trong MVP | Đổi sang P1 thủ công; tự động hoãn |
| Mục tiêu "Expert Supply/Activity" phụ thuộc chủ dự án mời đủ người | Phụ lục A tách số mời, kích hoạt, có hành động thực |

## D. Vòng chốt: các mâu thuẫn đã khép (lịch sử)
| Điểm | Cách khép | Ca kiểm tra |
|---|---|---|
| REQ-13/14/27/50: danh sách trạng thái | Danh sách thống nhất có cả "Cần kiểm tra" và "Cần xử lý"; phản đối giữ lịch sử gốc; chờ xử lý thì tách khỏi số phiên đã diễn ra và báo cáo riêng; kết luận đã diễn ra thì giữ hạn gốc; không diễn ra thì bàn giao "Không áp dụng"; không xóa bản đã giao | T-07 |
| REQ-50b: trùng lịch | Cấm giao nhau nếu trùng chuyên gia hoặc trùng người dùng; liền kề hợp lệ | T-01, T-02, T-03 |
| REQ-12/27/50d: chuyên gia bị ngưng | Báo cả khách đang chờ và đã xác nhận; chặn xác nhận mới và truy cập dữ liệu riêng; giữ lịch chờ xử lý, quyền không tự khôi phục; buổi đã diễn ra nợ tổng kết có hai cách xử lý đề xuất (`ĐX`) | T-08 |
| Phụ lục A: Cross-feature | Mẫu số là người có lần lưu đầu đã đủ 7 ngày; người mới lưu hiển thị nhóm chưa đủ thời gian; chốt theo sự kiện cuối đủ điều kiện | T-21 |
| Phụ lục A: Consultation | Lịch "Cần kiểm tra" không tính, báo cáo riêng | T-07 |

## E. Trạng thái hiện hành: đã mô tả, PO đã quyết định, đã chạy thử
Chưa có phần mềm nên cột "đã chạy thử" luôn là **chưa**. Toàn bộ 25 ca ở Phụ lục B của `requirements.md` ghi CHƯA KIỂM TRA.
| Hạng mục | Đã mô tả | PO đã quyết định | Đã chạy thử |
|---|---|---|---|
| Hạn phản đối 7 ngày, hạn giao, xử lý phản đối (REQ-13, 14) | Có | Có | Chưa (T-06, T-07) |
| Vắng mặt: báo, mốc 15 phút hoặc nửa thời lượng, ghi nhận thủ công (REQ-13, 44) | Có | Có | Chưa |
| Lưu tổng kết trong tài khoản người dùng (REQ-14) | Có | Có | Chưa (T-23) |
| Chuyên gia bị ngưng: bảo toàn bàn giao đã hoàn thành, 48 giờ, Kết thúc không bàn giao (REQ-14, 26, 50d) | Có | Có | Chưa (T-08a, T-08b) |
| Không trùng lịch, giữ điều kiện lúc đặt (REQ-50) | Có | Có | Chưa (T-01 đến T-05) |
| Xóa tối thiểu hóa, xóa bài A có B, ghi chú hợp lệ (CON-04, REQ-18, 23) | Có | Có | Chưa (T-09 đến T-11) |
| Danh mục ngoại lệ dữ liệu | Nguyên tắc có; danh mục lập ở Design | Có (nguyên tắc) | Chưa |
| An toàn khi chủ động gửi (REQ-20) | Có | Có | Chưa (T-12) |
| Quyền dùng lại phản hồi (REQ-51) | Có | Có | Chưa |
| Pilot P0 cộng REQ-31, 32, 34, 47 (REQ-47 phương án B) | Có | Có | Chưa (T-13b) |
| Tắt tính năng P1 (T-13) | Có | Có | Chưa (T-13) |
| Ngân sách AI 50 USD, 35 + 15 (CON-14) | Có | Có | Chưa (T-15 đến T-19) |
| Định nghĩa một lượt AI, giữ chỗ lượt (CON-05) | Có | Có | Chưa |
| Hiệu năng p75 ≤ 3 giây, đo bắt buộc trong pilot (CON-10) | Có; phép đo ở DT-08 | Có | Chưa (T-22) |
| Phụ lục A (quy tắc đo, North Star dùng thử) | Có | Có | Chưa (T-21) |
| Quản trị viên xem gì (CON-11) | Có | Có | Chưa |
| Tự khai đủ 18 tuổi (CON-13) | Có | Có (không phải xác minh danh tính) | Chưa |
| Lịch: demo tuần 6, dựng 9–10 tuần, không cam kết ngày ra mắt (CON-07) | Có | Có | Không áp dụng |

## F. Kiểm tra hồi quy cuối (chỉ nội dung đang có hiệu lực, giữ nguyên lịch sử)

Phạm vi quét: `requirements.md`, `feasibility.md`, `coverage.md`. Không quét các mục A đến D (lịch sử), nhật ký thay đổi và chính báo cáo này. Ngày chạy 2026-12-20. Kết quả thật như sau.

| Kiểm tra | Kết quả |
|---|---|
| REQ-01..51 đủ, không trùng; CON-01..17 đủ, không trùng | ĐẠT (51 và 17 dòng) |
| Không tham chiếu REQ/CON treo | ĐẠT |
| Cụm cũ "Kết thúc không đủ căn cứ" và "[N] giây" vắng trong nội dung hiệu lực | ĐẠT |
| Nhãn nguồn chỉ còn PO, SR, PO/SR (không còn CX, GĐ, ĐX ngoài phần chú giải) | ĐẠT |
| Hành vi đã duyệt còn nguyên: 18+, 10 lượt AI mỗi ngày, xóa tối đa 30 ngày, ngân sách 50 USD, 7 ngày phản đối, p75 ≤ 3 giây | ĐẠT |
| Sáu trạng thái bàn giao và tám trạng thái lịch hẹn còn nguyên (REQ-13, 14) | ĐẠT |
| REQ-50d: bàn giao đã hoàn tất được giữ, chỉ Chưa bàn giao hoặc Quá hạn chuyển "Cần xử lý", lịch chưa diễn ra xử lý riêng | ĐẠT |
| T-08a, T-08b (có phiên đối chứng), T-13, T-13b, T-23 có mặt; 25 ca đều CHƯA KIỂM TRA | ĐẠT |
| Tính lại bảng ước lượng từ 13 dòng: đầy đủ 124; P0 105,5; dự phòng 25% cho 155 và 131,875; pilot 111 cho 138,75; 9,25 tuần với 2 kỹ sư hệ số 1,5 | ĐẠT (tổng tính bằng chương trình, khớp ba tài liệu) |
| Không còn 131,25 hoặc "P0 = 105" như số hiện hành | ĐẠT |
| Brief không đổi | ĐẠT |

Hai cảnh báo của lần quét thô đã xem xét và loại: (1) câu "loại GPT-5 nano khỏi danh sách thử" ở mục quyết định đã xác nhận là nội dung đúng, không phải còn dùng mô hình đó; (2) REQ-38 dùng cách ghi nhãn "P0 phần tối thiểu, P1 phần mở rộng" nên máy quét mẫu bỏ sót, đã đọc tay và đúng.

Kết luận: không còn mâu thuẫn và không mất hành vi đã duyệt. Không có vấn đề nghiêm trọng về phạm vi, riêng tư, an toàn hay khả thi. Không còn quyết định PO nào để mở. Điều kiện mục I của PO đã hoàn thành nên Requirements được ghi **Đã duyệt**. Việc ghi "đã duyệt" không đồng nghĩa duyệt lịch ra mắt hay cho phép chi phí.

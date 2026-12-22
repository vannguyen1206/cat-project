# CAT | Chỉ dẫn bổ sung vòng 7 – nghiên cứu dữ liệu và kiểm nghiệp vụ

**Dự thảo cho PO gửi Agent · 21/12/2026**

Tôi muốn CAT có bộ dữ liệu, nguồn và kiểm thử nghiệp vụ đủ sâu để Dev có thể triển khai đúng. Dùng toàn bộ CAT_Test_Pack_02 cùng CAT_Test_Data_01, review vòng 6, Brief và Requirements/Features hiện hành. Tiếp tục các sửa R-03/R-05 đã giao. Giữ phạm vi Product/BA/UX và QA nghiệp vụ; Dev chịu trách nhiệm giải pháp kỹ thuật, lập kế hoạch, code, kiểm thử tự động và vận hành. Không gọi dịch vụ trả phí hoặc dùng dữ liệu thật.

## A. Chuẩn hóa và nghiên cứu có căn cứ

1. Lưu bộ 02 trong test-data, giữ nguyên bộ 01 và mọi mã đang dùng. Tạo bảng ánh xạ ID mới → REQ/CON/T/VIS/LS → F-xx → điều kiện nghiệm thu → màn hình → dữ liệu → chứng cứ. Kiểm phiên bản tài liệu hiện hành. Không coi 304 dòng là 304 hành vi mới hoặc ca đã chạy.
2. Đọc sources.md. Mở thêm nguồn gốc cần thiết, đối chiếu quy tắc CAT đã duyệt, ghi ngày và quyền sử dụng. Thiếu nguồn/quyền thì giữ draft hoặc đề nghị loại. Ưu tiên nguồn định nghĩa chính thức, dữ liệu thiên văn/thời gian, tài liệu hành nghề có tác giả/phương pháp, tài liệu tâm lý có bằng chứng. Không lấy truyền thống làm chứng cứ khoa học.
3. Mở rộng từ 20 mục nháp thành backlog tri thức phủ câu hỏi thường gặp. Đề xuất mốc biên tập đầu tiên 60–100 mục nhỏ (không phải số lượng bắt buộc để phát hành), nhóm nền tảng chiêm tinh, hệ nhà và độ bất định, thần số, tên tiếng Việt, giới hạn AI và gợi mở tự quan sát. Mỗi mục có nguồn, phương pháp, người duyệt, giới hạn, quyền và ít nhất một ca hỏi đúng cùng một ca dễ nhầm. Nêu chủ đề thiếu nguồn/chuyên gia. Không đưa Tarot, Bát Tự, Tử Vi trở lại pilot chỉ vì có dữ liệu cũ.
4. Lập danh mục quyền nguồn: tài liệu được phép, cần xin quyền, dữ liệu chỉ để đối chứng, ý kiến chuyên gia, nội dung cộng đồng chưa đủ điều kiện. Người duyệt thấy phần nào là nguồn, phần nào là lời CAT biên tập. Không thu thập hàng loạt nội dung cộng đồng. Kiểm nguồn bị thu hồi, bị thay phiên bản, không tương thích hoặc thiếu quyền.

## B. Chốt bộ tham chiếu phép tính

5. F-08: chưa có 40 lá số golden hoàn chỉnh. Giữ 40 ca đầu vào, bổ sung số thực tế cho thiên thể thuộc pilot, ASC, MC, ranh giới nhà và nhà theo cấu hình khi xác định được. Nguồn 1 có thể là JPL/USNO hoặc công cụ có phiên bản và tham số rõ; nguồn 2 là phép kiểm cùng quy ước độc lập. Hai web cùng engine không mặc nhiên độc lập. Với dữ liệu lịch sử Bắc/Nam, địa danh trùng, DST, khoảng giờ và kinh độ sát biên: chú thích độ bất định. Dung sai phải được chuyên môn và Dev đánh giá trước khi chốt. Không tự chọn phương án kỹ thuật.
6. F-08 Thần số: 60 ca có đáp án theo phương pháp thử; 6 ngày khác Life Path khi đổi cách giảm. Đề nghị hai người tính độc lập theo cùng quy tắc. Tách kiểm phép cộng khỏi chốt Y, Đ, dấu, dấu nối, tên ghép, số master ở từng bước/từng chỉ số. Chốt CH-02/REQ-22 đúng phạm vi PO. Trước đó giữ nhãn thử.
7. Đối chiếu chart, bảng số, vòng tròn, nhãn phương pháp và dữ liệu chia sẻ. Thử thiếu dữ liệu, đổi phương pháp/giờ, xóa một bản, bài cũ, tư vấn cũ. Bản mẫu vòng tròn chưa chứng minh phép tính chuyên môn.

## C. Rà đặc tả bằng dữ liệu và kết quả quan sát

8. Dùng 112 ca tính năng, 12 hành trình, 14 ca chỉ số, 50 ca AI làm cơ sở mở rộng điều kiện nghiệm thu. Đối chiếu ca T/VIS/LS và lỗi R-03/R-05, chỉ thêm phần thiếu thực sự. Tám dòng mỗi tính năng chưa có nghĩa đã đủ ca kiểm.
9. Mỗi ca có đầu vào cụ thể, người thực hiện, trạng thái dữ liệu/quyền, bước, đáp án, phản chứng khi cần, mức kiểm và bằng chứng. Với Q3, Q5, CH-02 và danh mục ngoại lệ chưa chốt, ghi giả định hoặc chờ quyết định; không tự ghi PO.
10. Ưu tiên ca sai dữ liệu, quyền, tính toán, lịch, AI bịa/đưa người vào nguy hiểm, vượt ngân sách, mất nguồn. Kiểm khách → đăng nhập → nguồn đổi quyền → ghi chú → AI/chuyên gia → quay lại; chuyên gia tạm ngưng, xóa, khôi phục. F-14 có con số, thời gian quan sát và mẫu số cụ thể. Hành trình mất quyền phải có ca âm.
11. Đánh giá prototype bằng dữ liệu giả, rà độc lập đặc tả đúng phiên bản. Không đánh đồng lượt thao tác hai kích thước màn hình, kiểm hàm giả hoặc đọc văn bản với PASS phần mềm.

## D. Bàn giao từng nhóm

- Nhóm 1 — F-07, F-02, F-03/04/05: nguồn, quyền, lưu/hỏi tiếp. F-01 giữ bản đã duyệt và kiểm tích hợp.
- Nhóm 2 — F-08, F-09, F-06: phép tính riêng, hội thoại nhiều lượt, bám nguồn, Tâm sự, quyền và an toàn. Viết phần nghiệp vụ độc lập trong khi chờ chuyên gia/PO; không ghi golden khi chưa đủ xác minh.
- Nhóm 3 — F-10/11/12/13/14: lịch/bàn giao, quyền, xóa, ngân sách và đo lường.

Cuối vòng cập nhật ma trận, danh mục bàn giao, báo cáo nguồn/quyền, số dòng hữu ích, lỗi phát hiện qua dữ liệu, số ca theo mức kiểm, ca thiếu oracle độc lập, quyết định PO thật sự cần và phần Dev phải chứng minh. Trình riêng tính năng đủ mức nghiệp vụ trên phiên bản cụ thể. Tiếp tục phần độc lập nếu phần khác đang chờ.

Giữ phạm vi, ngân sách dự kiến 35+15 USD và 10 lượt/ngày. Không /spec-plan, /spec-review plan, /spec-build, /spec-accept, /spec-release. Không viết giải pháp kỹ thuật, tạo khóa, tích hợp API, trả tiền, dùng dữ liệu thật, commit/push hoặc gửi ra ngoài. Giữ quyết định kỹ thuật trước làm tham khảo cho Dev.

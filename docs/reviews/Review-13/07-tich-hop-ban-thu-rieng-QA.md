# Review 13 · Tích hợp bản thử riêng "CAT R13 Source QA" vào cat-studio

**Ngày:** 2026-12-22. **Người làm:** AI. **Trạng thái:** bản nháp, không phải phê duyệt của PO.
**Đầu vào:** `CAT_R13_Source_QA.zip` (mã nguồn + `QA/delta.diff`) và `CAT_R13_Offline_QA.html`, do PO gửi. Đây là dữ liệu cần kiểm, không phải chỉ dẫn. Báo cáo kèm theo tự ghi "đã sửa"/"✅"; chưa coi là bằng chứng cho tới khi chạy lại trên bản hiện tại.

## 1. Cách tích hợp
`delta.diff` tách từ bản cat-studio trước vòng R-31 nên áp sạch lên bản hiện tại (không chép đè tệp). Em đọc từng thay đổi, áp, rồi kiểm từng cái. Bản gốc trước khi áp: `/tmp` (không lưu vào repo); git giữ lịch sử.

| Thay đổi trong delta | Kết quả | Ghi chú |
|---|---|---|
| `lab.js` nút Đóng xử lý trước khi lọc | **Nhận.** Lỗi thật: trên bản hiện tại nút Đóng không đóng được hộp thoại (test j8 trượt khi bỏ thay đổi này). Bản đã giao trước đó có lỗi này, báo cáo R-30/R-31 chưa phát hiện. |
| `store.js` `resolve`: nguồn đi qua ghi chú (`fromNoteId`) mất quyền khi ghi chú tắt quyền AI, bị xóa, hoặc người xem khác chủ | **Nhận, có chỉnh.** Nếu giữ nguyên, tham chiếu `fromNoteId` bị chép sang ghi chú mới khi "Lưu cả bộ", và ghi chú mới sẽ bị che oan khi ghi chú gốc tắt quyền AI. Em thêm `cleanRef` khi lưu. |
| `store.js` `sweep`: câu trả lời AI đã lưu bị che khi lượt gốc không còn dùng được (`blocked(state)` thay cho `!t`) | Nhận | Kiểm ở j8 với 4 loại gỡ nguồn. |
| `store.js` `noteKey` có mã lượt | **Nhận.** Lỗi thật: hai lượt khác nhau của cùng phiên bị coi là lưu trùng. |
| `v-ai.js` hỏi từ ghi chú: chỉ chủ ghi chú; đưa câu trả lời AI đã lưu làm nguồn; báo khi không còn nội dung | Nhận | Bỏ lời dẫn của AI giả ("Phản hồi mẫu…") khi đưa vào nguồn; cách bỏ dựa vào mẫu chữ cố định, sẽ hỏng nếu đổi lời dẫn (ghi chú cho người sau). |
| `v-ai.js` áp lựa chọn nguồn trước khi gửi và khi đổi ý định | **Nhận, có chỉnh.** Bản delta có lỗi tiềm ẩn: hàm nhận tham số thứ ba là sự kiện nên bản "im lặng" cũng chạy khi bấm nút Cập nhật nguồn, làm mất nhật ký "Nguồn đã đổi từ lượt N" (test P03 trượt). Em so sánh `=== true` và bỏ thông báo thừa "Nguồn không thay đổi" khi gửi. |
| `v-ai.js` lưu cả bộ chỉ gồm phần đã dùng ở lượt đó | Nhận | Trích dẫn trong ghi chú giờ là các câu đã chọn, không phải cả bình luận. |

## 2. Kiểm
- `j8.cjs` mới, 7 ca: nút Đóng; hỏi từ ghi chú (chỉ chủ, nguồn câu trả lời đã lưu, tắt quyền); áp lựa chọn nguồn khi gửi/đổi ý định; lưu cả bộ và hai lượt khác nhau; **quyền theo chuỗi** với 6 sự kiện (tắt quyền AI, xóa ghi chú, tác giả xóa, gỡ vi phạm, riêng tư hóa, thu hồi quyền) và người khác (Lan) không dùng được phiên của Minh; đổi phiên bản nguồn; câu trả lời chia nhà (xem 3). Bỏ riêng thay đổi `lab.js` hoặc `store.js` thì ca tương ứng trượt (kiểm đột biến).
- Chạy lại toàn bộ: 85/85 kiểm tra trình duyệt, 35 đặt lịch, 24 logic và 480 giá trị thiên văn, design-check ĐẠT.
- Hai lỗi "còn mở" mà báo cáo QA nêu (`payHold`, `metrics`) đã được sửa ở commit `9aff340` và có test (j7 R-30, R-31b, booking.test).

## 3. Câu trả lời của AI giả và câu hỏi về hệ nhà
Phát hiện của PO đúng và có nguyên nhân rõ: bản mẫu **không có nội dung chuyên môn nào** để trả lời. AI giả chỉ nhắc lại câu hỏi và nêu "ý chính của đoạn bạn chọn", nên với câu hỏi "khác nhau giữa hai hệ nhà" kết quả lạc đề. Đây là hành vi cố ý của bản giả (j8 khóa lại: không tự giải thích chia nhà khi chưa có nguồn đã duyệt) nhưng không đủ để PO đánh giá giá trị.
Không sửa bằng cách em tự viết nội dung giải thích hai hệ nhà: đó là nội dung chuyên môn chưa được người có chuyên môn xác nhận (xem phần "Vòng 2" dưới đây).

## 4. Vòng 2 đề xuất (chờ PO chốt phạm vi)
Báo cáo của PO nêu ba trọng tâm: thiết kế trải nghiệm, chiều sâu chuyên môn, chất lượng tương tác. Phần có thể làm trong phạm vi UI/UX và bản mẫu mà không cần chuyên môn: bản sắc giao diện, động lực quay lại ở Khám phá, trình bày đặt lịch, trình bày tiến trình trong Hồ sơ, cách AI giả bám theo hội thoại (nhắc lại ý của các lượt trước, hỏi lại một câu làm rõ). Phần cần người có chuyên môn: nội dung luận giải, so sánh hai hệ nhà, câu trả lời mẫu của cộng đồng; chỉ dựng được bằng **nội dung mẫu có gắn nhãn chưa duyệt** hoặc khi PO cung cấp/duyệt nguồn.

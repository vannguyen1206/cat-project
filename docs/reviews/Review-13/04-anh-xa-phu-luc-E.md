# Review 13 · Phụ lục E: ánh xạ 19 mã ca kiểm chỉ mô phỏng một phần

Ngày 22/12/2026. Mô phỏng trên bản mẫu **không** thay thế ca kiểm phần mềm thật; số "0 ca phần mềm đã chạy" không đổi. Không trừ 19 khỏi con số 549 của `ux-luong`. Bản mẫu mới có 74 kiểm trình duyệt, 35 kiểm đặt lịch, 24 kiểm logic và 480 giá trị thiên văn; đó là kiểm của **bản mẫu**, không phải của sản phẩm.

| Mã | Mức mô phỏng ở CAT Studio | Bằng chứng | Phần còn lại và chuyển đi đâu |
|---|---|---|---|
| DL-L19 | Một phần | `j6` (hai lệnh chốt liên tiếp trong một trang chỉ ra một lịch) | Không chứng minh hai giao dịch đồng thời thật; thuộc kiểm phần mềm (F-11 ĐK 40) |
| DL-L21 | Đủ ở mức quy tắc | `j6` và `booking.test`: khoảng trống 0 phút nhận 19:45, 15 phút chặn 19:45 và nhận 20:00 | Cấu hình khoảng trống theo gói chưa có (R29-25) |
| DL-L30 | Một phần, nay đủ ba đối tượng | `j6`: khi ngưng nhận, yêu cầu mới bị chặn, yêu cầu chưa đề nghị hết hiệu lực, đề nghị đã gửi giữ nguyên, lịch giữ và có nhãn "Cần xử lý" | Vế "bài cộng đồng cùng lúc" chưa kiểm |
| DL-L31 | Một phần | `j6`: sửa lặp không nhân đôi thông báo | Chưa đối chiếu số thư theo bảng ĐK 53; thư là giả lập, không gửi thật |
| DL-L32 | Một phần (chỉ phép tính) | `booking.test`: hàm `B.metrics` trên mười yêu cầu giả cho 4 giờ/20 giờ, 3 lượt, 1/7, 2/4, 1 lịch; R-30 tự tính tay khớp | Hàm chưa nối vào giao diện; không thu sự kiện thật |
| DL-A04 | Một phần | `j5`: "Chờ phân công" khi không có người đối soát | Mốc chuyển cấp và báo PO chưa mô phỏng đủ |
| DL-P11 | **Không mô phỏng** | — | Bản mẫu không có luồng báo cáo (F-12); dựng thêm là bịa màn khi quyết định chưa có. Cần kiểm phần mềm |
| DL-P14 | **Không mô phỏng** | — | Cần màn xóa dữ liệu (F-13) và chứng minh chính chủ (#35 ca 3, chờ PO); bản mẫu chỉ giữ nguyên chặn |
| LDA-02 | Đủ ở mức bản mẫu | `j6`: bình luận cha chuyển riêng tư thì trả lời bị từ chối, nháp được giữ | Chưa kiểm hiển thị trên máy thật |
| LDA-03 | Đủ ở mức bản mẫu | `j2`, `j7`: nguồn bị xóa, gỡ, thu hồi che ghi chú, tên và lượt AI; không sống lại | |
| LDA-05 | Một phần | `j6`: lượt cuối chỉ một câu hỏi thắng (đếm cả lượt đang chờ), câu kia được giữ | Hai phiên thật đồng thời chưa chứng minh |
| LDA-11 | Một phần | Cờ "Ngân sách tạm dừng" cho lối ra thứ ba | Chưa mô phỏng mốc 35 USD và không có phê duyệt chi |
| LDA-15 | Một phần | Đồng hồ thử +7 ngày (P09) | Mốc 30 ngày và thẻ Hồ sơ chưa kiểm riêng |
| LDA-16 | Một phần | Như LDA-11 | Mốc 50 USD chưa mô phỏng số liệu |
| LDA-17 | Một phần | `j6`: lượt bắt đầu 23:59 hoàn tất sau nửa đêm tính vào ngày hoàn tất [Đ] | Quy tắc "ngày hoàn tất" là đề xuất chờ PO; kỳ tháng chưa kiểm |
| LDA-19 | **Chưa** | — | Phân tích thử không phải nghiệm thu |
| LDA-20 | Một phần | Hết lượt: bản mẫu hiện ba lối ra | Nhánh "Cần hỗ trợ" an toàn chưa mô phỏng |
| LDA-31 | Đủ ở mức bản mẫu | `j4` (P06): ghi chú → tìm chuyên gia → màn soạn yêu cầu, không gửi gì ngầm | |
| LDA-32 | Một phần (chỉ phép tính) | Như DL-L32 | Như DL-L32 |

## Các mục còn lại của phụ lục E
- **Nhãn "Thử nghiệm":** `tests/label.cjs` kiểm 3 vị trí (tiêu đề chọn cách chia nhà, đầu kết quả, mọi thẻ luận giải) cho Cung nguyên và Nhà bằng nhau ở 390 và 1280 px, cộng Hồ sơ. Chứng minh đột biến: cắt nhãn ở từng vị trí trong 4 vị trí thì kiểm trượt cả 4 lần. Kiểm đã bắt được một lỗi thật: thẻ "Hai yếu tố cùng xét" thiếu nhãn (đã sửa).
- **R28-N1/N2** (gắn mã nguồn, JSON, ảnh): bản mẫu mới có `tests/ket-qua-r13.json` ghi giờ chạy; ảnh trong `screens/cat-studio/r13/` do cùng bản mã.
- **Kiểm lại sau R-28 (vòng bổ sung):** N3 (48 giờ) đã sửa chữ ở `design/ux.md`: lịch chưa diễn ra không có mốc 48 giờ, phiên đã diễn ra còn nợ bàn giao mới có (REQ-50d). N4/N5: chạy lại `kiem_bo02.py`, kết quả `test-data/errata/kiem-du-lieu/ket-qua-2026-12-22-lan-3.txt`: bảng 112 hiện hành 72/26/7/5/1/1, 19 Du_ve nhờ ĐK mới, md5 delta `474b17d5…` khớp, tối đa 51 nếu bác 19+2; B2-03-04 đã nối F-03 ĐK 29, F-04 ĐK 31, F-10 ĐK 29 ở bảng delta. N6/N7: thêm F11-40f vào F-11 ĐK 40 (tám điều kiện, một lý do chính, gộp ẩn thành "Giờ này không còn khả dụng."). N8: hai bảng D6 trong `handover/goi-ban-giao-dev.md` cùng phạm vi: F-12 ĐK 21 (A1 là bên bị phản ánh) đi kèm, ĐK 22 là [B] chờ #35, không chặn D6. N9: `RS-05` tách A2-001 khỏi bảng mức, cách ly, không cộng Golden. KHO-ANH: `prototype/screens/ux-luong/KHO-ANH-r13.md` (480 tệp gồm 12 ảnh bo-sung-r26, 32 ảnh trùng, 32/32 tên mục lục khớp mã). **Chưa làm:** chụp lại và xem lại bằng mắt ảnh `ux-luong` sau sửa nhãn.
- **Ảnh:** 48 ảnh mới đã được AI xem một phần (không phải người xem). Ảnh trong `screens/cat-studio/nhap/` là bản nháp cũ, đã lỗi thời.
- **Rà độc lập đúng phần sửa:** R-29 (AI, không phải người). Các lỗi Nghiêm trọng và Nặng đã sửa và có kiểm hồi quy `j7`; chưa có lượt rà thứ hai độc lập sau khi sửa.

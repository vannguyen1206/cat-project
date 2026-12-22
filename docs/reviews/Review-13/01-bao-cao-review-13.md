# Review 13 · Báo cáo chính (22/12/2026)

## Mở bản mẫu
**Bấm đúp `prototype/cat-studio/index.html`.** Chạy ngoại tuyến, không cài gì, dữ liệu hoàn toàn giả. Không cần chọn vai hay mã bước. Chuyển vai (khách Lan, chuyên gia, điều phối) ở nút nét đứt "Khu thử nghiệm" ở góc màn hình; ở đó cũng có đồng hồ thử, lỗi giả lập, đặt lại có xác nhận. Bản cũ `ux-luong` giữ nguyên để kiểm hồi quy.

## Ba hành trình nên thử trước
1. **P02–P04:** vào Cộng đồng, đăng bài (xem trước rồi mới gửi), nhận hai phản hồi mẫu, bấm "Hỏi AI riêng" ở một bình luận, chọn câu làm nguồn, hỏi hai lượt, lưu vào ghi chú.
2. **P05:** Lá số: nhập ngày giờ sinh giả, chọn cách chia nhà, đọc luận giải mẫu, đánh dấu ý phù hợp hay không, lưu một ý rồi hỏi AI tiếp.
3. **P06–P07:** từ ghi chú tìm chuyên gia, gửi yêu cầu; vào vai chuyên gia gửi đề nghị giờ; về vai khách chốt giờ; chuyển đồng hồ qua buổi hẹn, báo thiếu bàn giao, vào vai điều phối.

## 1. Đã sửa (trước → sau)
| Trước | Sau |
|---|---|
| Studio v3 một tài khoản, trả lời theo từ khóa, nguồn theo vị trí, một lịch | Bản mẫu mới: hai khách, chuyên gia, điều phối; nguồn có mã và phiên bản, che vĩnh viễn; yêu cầu → phản hồi → đồng ý lịch → mới mua (mô phỏng) |
| Rà độc lập R-29 tìm 2 lỗi Nghiêm trọng (rò lá số, ô sửa bình luận qua tài khoản khác), 5 Nặng (XSS qua URL, hộp thoại mất dữ liệu, giao vụ nhầm chuyên gia, tên phiên lộ trích dẫn, giữ chỗ không khóa giờ) | Đã sửa tất cả 7 và thêm 13 kiểm hồi quy |
| Thẻ "Hai yếu tố cùng xét" thiếu nhãn Thử nghiệm | Đã thêm; kiểm hẹp bắt được khi cắt nhãn ở cả 4 vị trí |
| Bảng vị trí bị bẻ chữ ở máy tính; nút Khu thử nghiệm che chữ | Đã sửa |

## 2. Kết quả theo hành trình và phần chưa kiểm
| Hành trình | Kết quả |
|---|---|
| P01–P09 | Mỗi hành trình có kiểm trình duyệt đạt (j1–j5), gồm đổi vai, trạng thái rỗng và lỗi lối ra. Tổng 74/74 kiểm trình duyệt, 35/35 đặt lịch, 24/24 logic, 480 giá trị thiên văn không trượt (lệch hành tinh tối đa 0,014°, ASC/MC 0,0014°) |
| Phụ lục B | Ca gửi 08:00 08/01/2027 và ca 03:00 đúng bảng; hạn xem chung 20:00, miễn phí muộn nhất 15:00/16:00, giữ chỗ 14:45/15:45 |
| Đối chiếu độc lập | **PyEphem**, không phải Swiss Ephemeris (không cài được); tác tử rà R-29 tự dựng thêm 10 mốc, lệch tối đa 0,0044° |

**Chưa kiểm / chưa làm:** người thật chưa dùng và chưa xem ảnh; chưa thử điện thoại thật, trình đọc màn hình; 8 mã DL/LDA chưa mô phỏng (xem `04-anh-xa-phu-luc-E.md`); phụ lục C (năm chỉ số) chưa có màn; R28-N3 đến N9 và bảng 112 chưa đối chiếu; luận giải là nội dung **mẫu**, chưa chuyên gia xác nhận; chưa có lượt rà độc lập thứ hai sau khi sửa; 8 lỗi Nhẹ R-29 còn mở.

## 3. D1 và sổ quyết định
Phiếu D1 vẫn chưa duyệt, đã tách D1.1a/D1.1b/D1.2/D1.3/D1.4 (F-02 giữ nguyên bản 5). Sổ quyết định đầy đủ có ô trống cho PO: `05-so-quyet-dinh.md` (D1.x, Q-01 đến Q-10, P-01, P-02). **Q-10:** gom báo cáo cũ vào thư mục lưu trữ cần sửa liên kết và sẽ đổi md5 của F-02; vì vậy **chưa chuyển tệp**, chỉ thêm mục lục `docs/README.md` và `prototype/README.md`.

## 4. Cần người thật
Người xem ảnh và thử điện thoại; người trực, dự phòng, hỗ trợ, đối soát, rà độc lập; người xác nhận số, phương pháp, diễn giải, quyền nguồn; Astrodienst cho A2-001 và bốn mốc Mặt Trời; sáu bài A. Agent không bổ nhiệm ai và không ghi nhận PO đã duyệt điều gì ngoài F-01 bản 3.

## Giới hạn giữ nguyên
Không commit, không push, không dịch vụ thật, không tiền thật, không Golden. Chưa sẵn sàng pilot. Bản mẫu không phải sản phẩm và 0 ca phần mềm đã chạy.

## Cập nhật vòng bổ sung (22/12/2026, theo đề nghị của điều phối)
- **Sắp xếp thư mục theo SDD:** 10 tệp lịch sử chuyển vào `docs/changes/lich-su-review/` (không xóa, không đổi nội dung); sửa đường dẫn trong 44 tệp; mục lục `docs/README.md`. F-01 bản 3 và `requirements.md` không bị sửa. F-02 đổi md5 `171edd94…` → `3050bc82…` chỉ vì đường dẫn; bảng cũ/mới: `docs/handover/md5-doi-lien-ket-2026-12-22.md`. Do điều phối chọn, chưa phải PO duyệt, đảo lại được. `design-check` vẫn "tất cả kiểm tra ĐẠT".
- **Đã làm thêm:** sửa lỗi Nhẹ R-29; R28-N3 đến N9; kiểm kê ảnh `ux-luong` (480 tệp); F11-40f; mô phỏng thêm DL-L30, DL-L32 (phép tính), LDA-02, 05, 17, 32 (phép tính); DL-P11 và DL-P14 không mô phỏng (lý do ở `04-anh-xa-phu-luc-E.md`).
- **Rà độc lập lượt hai R-30** (AI): 0 Nghiêm trọng, 1 Nặng, 5 Trung bình, 7 Nhẹ; đã sửa, có kiểm hồi quy. Chưa có lượt ba.

## Bổ sung ngày 2026-12-22 (chiều): đối chiếu với đặc tả F-01 đến F-14
Đã có bảng đối chiếu bản mẫu với điều kiện hoàn thành từng tính năng: `06-doi-chieu-spec-F01-F14.md` (AI làm, không phải người rà; không phải phê duyệt). Đã sửa 7 chỗ bản mẫu lệch đặc tả; còn các khoảng trống lớn (phạm vi đăng bài, S-24, Nhật ký, F-12, F-13, màn F-14) và 4 câu hỏi Q-13 đến Q-16 để PO quyết. Sau các sửa này: 75/75 kiểm tra trình duyệt, 35 đặt lịch, 24 + 480 thiên văn.

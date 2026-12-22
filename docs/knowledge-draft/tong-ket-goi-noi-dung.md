# Tổng kết gói nội dung ứng viên — NHÁP

**Trạng thái: DRAFT, 2026-12-21. Agent AI hỗ trợ Product/BA; không phải duyệt, không phải xác nhận chuyên môn, không tuyên bố hoàn thành Golden hay kho.** Theo định hướng của chủ dự án (vòng này chốt nghiệp vụ và chất lượng dữ liệu, không review vô hạn; tính năng đủ điều kiện thì trình duyệt và bàn giao Dev độc lập, không chờ toàn bộ Golden), gói này chỉ cung cấp ứng viên và bằng chứng; **không là điều kiện chặn** cho các tính năng không phụ thuộc kho đã duyệt.

Tệp: `goi-ung-vien-nhom-A.md`, `goi-can-cu-nhom-B-C.md`, `golden-oracle-ung-vien.md`, `benchmark-ai-bo-sung.md` (cùng thư mục `docs/knowledge-draft/`).

## 1. Bảng đếm (mỗi số tính riêng, không cộng lẫn)
| Chỉ số | Số | Ghi chú |
|---|---|---|
| Ứng viên nội dung **biên tập xong (viết thật)** | **6** | KBD-A-01..06, tóm tắt 164–173 chữ tiếng Việt (đếm tự động). Không chép nguồn |
| Gói căn cứ B/C đã lập (chưa có bài viết) | 10 chủ đề (8 B, 2 C) | Chưa viết nội dung bài nào cho B/C |
| Ứng viên **đủ quyền** theo mục đích: đọc | **0** | 6 mục ghi "tự soạn, chờ PO xác nhận chủ sở hữu" |
| ... làm căn cứ AI | **0** | như trên |
| ... trích đoạn công khai | **0** | như trên |
| ... chỉ đối chiếu nội bộ | **0** | như trên |
| Ứng viên chờ chuyên môn / rà phân loại | 10 chủ đề B/C chờ người rà chuyên môn; 6 mục A chờ đại diện rà phân loại và PO | |
| **Đã duyệt** | **0** | không duyệt, không tự duyệt |
| Nguồn trong danh mục (SRC-01..20) đã xác minh đủ nội dung | 9 | SRC-03, 05, 06, 09, 10, 12, 17, 18, 19 (theo RS-03/03b; không tự nâng thêm) |
| ... xác minh một phần | 9 | SRC-01, 02, 04, 07, 08, 11, 15, 16, 20 |
| ... không mở được | 2 | SRC-13, 14 |
| Nguồn có **quyền dùng lại rõ** đã thấy | 2 | SRC-03 (public domain), SRC-12 (CC-BY, ghi công). Còn lại "quyền chưa rõ" |
| Nguồn **mở được trong vòng này** (WebFetch) | 4 trang/dịch vụ | IANA tz-link (mở lại), Wikipedia "Time in Vietnam" (NEW-01, mới), NASA/JPL Horizons API (NEW-02, mới, 10 truy vấn thành công), USNO Earth Seasons (chỉ biểu mẫu, không số). 2 nguồn mới (mã tạm, chưa vào danh mục SRC) |
| Golden: ca đạt mức 3 chính thức / 4 / 5 | 0 / 0 / 0 | |
| Golden: mức "3 tạm" (hai nguồn khớp, chưa chuyên môn) | 8 ca cung Mặt Trời | A2-033..040; chỉ 033, 034, 037, 040 có raw JPL. *Sửa 2026-12-22: bản trước gộp "16 phép kiểm" với 8 thiên thể A2-001; A2-001 đang cách ly nên không tính* |
| Golden: xung đột chưa giải | 2 giá trị | Sao Hỏa và Sao Thổ của A2-001 |
| Benchmark AI mới đề xuất | 32 ca | 7 mới hẳn, 18 trùng một phần, 7 gần trùng; chưa chạy |

## 2. Phát hiện đáng chú ý
1. **Pack A2-001 có hai giá trị nghi sai cung** (Sao Hỏa 267,58° so JPL 327,58°; Sao Thổ 10,40° so 40,41°): lệch đúng 60° và 30°. 8/10 giá trị còn lại khớp JPL trong 0,0081°. Cần người giữ pack mở lại nguồn gốc; Agent không sửa pack. Số JPL nhận qua công cụ đọc trang rút gọn nên cũng cần người mở lại bằng tay.
2. *(Bằng chứng riêng, không dùng để đỡ cho A2-001 ở mục 1.)* **8/8 ca cung Mặt Trời quanh mốc phân/chí 2024 (A2-033..040) khớp** kinh độ biểu kiến từ JPL (trước mốc 359,92°, 89,92°, 179,92°, 269,91°; sau mốc 0,08°, 90,08°, 180,08°, 270,08°).
3. Múi giờ Việt Nam: offset của A2-009, 010, 012, 013 khớp cả tzdb tính tại chỗ lẫn trang Wikipedia thứ cấp, nhưng nguồn thứ hai có thể cùng gốc; chưa có nguồn đọc được cho phần Việt Nam của tzdb (SRC-04).
4. Quy tắc Product cho 60 ca thần số học và 28 ca chia nhà (16 H2 + 12 H Data_01) **nhất quán nội bộ**; đây không phải xác minh. Trong 6 ngày Số chủ đạo khác nhau giữa hai cách rút gọn, cách "cộng toàn bộ chữ số" của pack giữ 11/22/33 ở bước cuối.
5. **Khoảng trống lớn ở tên có Y**: pack không có Linh hồn/Nhân cách cho N2-043..053, gồm họ Nguyễn; nguồn đã mở chỉ có quy tắc Y tiếng Anh.
6. Chưa có ca benchmark nào trong ai-50 về hết ngân sách; đã đề xuất 4.

## 3. Điểm chặn thật và việc cần người ngoài
| # | Điểm chặn | Phạm vi bị ảnh hưởng | Hành động | Chủ trì |
|---|---|---|---|---|
| 1 | Chủ sở hữu nội dung tự soạn chưa được xác nhận | 6 mục A: không thể ghi quyền cho mục đích nào | PO xác nhận bằng văn bản ngắn (ghi nhận quyết định) | PO |
| 2 | Chưa có người rà phân loại (khác quản trị viên) | 6 mục A; mọi đổi nhóm | PO chọn người | PO |
| 3 | Chưa có người rà chuyên môn từng loại (xem mục T1..T10 của gói B/C) | Mọi bài B và C | Tìm người theo loại, không do Agent chỉ định | PO/Product |
| 4 | Thiếu quyền dùng lại rõ cho nguồn thương mại và wiki | Mọi bài B/C cần trích hay làm căn cứ AI | Đọc điều khoản; xin phép; hoặc nguồn thay thế có điều kiện rõ; CAT tự biên tập tóm tắt | Product + người rà pháp lý |
| 5 | SRC-13, SRC-14, PubMed, Astronomy Engine không mở được qua công cụ | T2, T5; bằng chứng tâm lý | Người mở bằng trình duyệt thật hoặc nguồn khác | Người ngoài |
| 6 | Phần Việt Nam của tzdb chưa đọc được | T1, A2-009..013 | Nguồn đọc được của IANA hoặc tài liệu lịch sử | Người ngoài |
| 7 | Xung đột Sao Hỏa, Sao Thổ trong pack | A2-001 | Người giữ pack mở bảng gốc | Người giữ pack |
| 8 | CH-02/REQ-22: Y, Đ, dấu, master, tên ghép; chưa có chuyên môn | T6..T8; 30 ca tên | PO chốt đúng phạm vi với người phù hợp; giữ nhãn "thử" | PO + chuyên môn |
| 9 | Không có nguồn thứ hai độc lập cho ASC/MC/nhà | Toàn bộ mức 3 ở ca có nhà | Nguồn tính độc lập + người kiểm hình học | Chuyên môn + Dev |
| 10 | Danh mục hỗ trợ an toàn Việt Nam chưa được rà (SRC-19 là danh bạ bên thứ ba) | T10, nhóm C, N26/N27/N31 | Người rà an toàn xác nhận trực tiếp; Agent không chép số | Người rà an toàn |
| 11 | Chưa có người chấm AI thứ hai và người soạn tập kín | benchmark | Tìm người | PO |
| 12 | Quy tắc hết ngân sách phụ thuộc F-14 | N29..N32 | Đối chiếu F-14 trước khi dùng | Product |

## 4. Đề xuất cho bàn giao theo hướng của PO (không phải quyết định)
- **Không chờ Golden/kho** để bàn giao các nhóm tính năng không phụ thuộc nội dung đã duyệt (ví dụ quyền, lưu, ngân sách): phần nội dung kho là điều kiện phát hành riêng, tách khỏi điều kiện đánh giá kỹ thuật.
- Với nhóm A: đủ để **trình PO xem câu chữ** ngay; chưa đủ để nhập duyệt vì thiếu điểm chặn 1 và 2.
- Với Golden: Dev có thể nhận 12 ca ranh giới nhà (hình học) và 8 ca cung Mặt Trời như **ứng viên có bằng chứng** (mức 2–3 tạm) cùng nhãn "chờ chuyên môn xác nhận dung sai"; **không** nhận A2-001 cho tới khi giải xung đột.
- Không tuyên bố "Golden hoàn chỉnh" hay "kho tri thức đã sẵn sàng".

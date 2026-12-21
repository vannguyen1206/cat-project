# Phân loại quyết định: nghiệp vụ đã duyệt và đề xuất kỹ thuật

**Trạng thái:** Bản nháp của Agent Product, **chưa PO duyệt**. Mục đích: để Dev biết phần nào giữ nguyên và phần nào Dev được đề xuất lại.
**Căn cứ:** chỉ dẫn của PO vòng 5 (2026-12-20): Agent dừng trước Technical Solution; giữ nguyên quyết định đã phê duyệt trong phạm vi của chúng; Dev đề xuất giải pháp kỹ thuật; nếu Dev muốn thay quyết định đã duyệt thì dùng quy trình thay đổi (`/spec-change`, PO quyết đúng phần đổi). Không xóa hay đổi nội dung đã duyệt; tài liệu kỹ thuật và khung mã hiện có **giữ nguyên làm hiện trạng**.
**Phạm vi:** mới phân loại ở mức mục (chưa từng dòng). Khi một mục lẫn hai loại, mục ghi cả hai.

## 1. Bốn nhãn
| Nhãn | Nghĩa | Ai được đổi |
|---|---|---|
| **N** | Quy tắc nghiệp vụ bắt buộc: REQ, CON, VIS, hành vi người dùng thấy, quyền, dữ liệu người dùng thấy | Chỉ PO, qua `/spec-change` |
| **G** | Giới hạn PO đã chốt (không dữ liệu thật, không dịch vụ Internet, không chi tiền, ngưỡng ngân sách, lượt AI, phạm vi pilot) | Chỉ PO |
| **Đ** | Quyết định D-01..D-06 đã PO duyệt vòng 1: phạm vi của chúng được giữ; phần kỹ thuật bên trong là **đề xuất mà Dev có thể xin đổi** qua quy trình thay đổi | Dev đề xuất, PO quyết |
| **K** | Đề xuất kỹ thuật chưa được PO duyệt riêng (tên bảng, mô-đun, cơ chế, công cụ, cách truyền) | Dev tự chọn; không cần PO nếu không đổi N hoặc G |
| **X** | Điểm Dev cần xác minh trước khi dựa vào | Dev báo lại |

## 2. Theo quyết định D-01..D-06
| Mã | N/G (giữ) | Phần kỹ thuật bên trong | Dev cần xác minh |
|---|---|---|---|
| D-01 Kiến trúc | **G:** kiểm soát phụ thuộc giữa các nhóm chức năng (`ai` và `calc` không nhập nhau; `identity`, `policy` không nhập nghiệp vụ); không khẳng định "một CSDL đảm bảo đúng tuyệt đối" | **Đ:** một khối mô-đun Next.js/TypeScript, PostgreSQL, tác vụ nền trong cùng hệ thống; **K:** 13 mô-đun cụ thể, cách kiểm hướng nhập | X: mở rộng trên 1.000 người dùng/ngày phải rà lại |
| D-02 Nơi chạy, chi phí | **G:** chưa chọn vùng, nhà cung cấp, chưa duyệt chi; không mở Internet; trần cố định khoảng 31–36 USD và AI tối đa 50 USD | **Đ:** phương án A cục bộ cho dựng/demo, B để so sánh | X: các con số 31–36 USD chưa xác minh; 250 GB chưa xác minh |
| D-03 Bộ tính | **N/G:** hoàng đạo nhiệt đới; hai hệ nhà (CH-02 đã xác nhận); không Placidus ở pilot; không gọi dịch vụ ngoài với ngày giờ sinh (CON-12) | **Đ:** Astronomy Engine tự cài; **K:** Whole/Equal triển khai, bảng vector | X: giấy phép Astronomy Engine; dung sai ±1 phút cung; Golden Dataset |
| D-04 Cổng AI | **G:** mô hình giả cho khung; chưa chọn nhà cung cấp; chưa duyệt benchmark | **Đ:** một mô hình qua giao diện thay thế được, tìm kiếm văn bản trước | X: chất lượng tiếng Việt, chi phí thực tế chưa đo |
| D-05 Quyền, xóa | **N:** CON-04 (xóa, thu hồi, khôi phục phải áp lại xóa bằng nguồn ghi nhận bền vững độc lập với bản phục hồi), REQ-18, 45 | **Đ:** cổng quyền tập trung; **K:** nhật ký sự kiện chuỗi băm, outbox, khóa HMAC, mốc đối soát, hạn N+23 | X: nơi đặt nhật ký bền vững (chưa chọn, chưa duyệt chi); khôi phục thật |
| D-06 AI Agent khi xây | **G:** người độc lập kiểm tra nhóm rủi ro | **K:** một Agent chính mỗi kỹ sư, đo năng suất | X: hệ số 1,5 chỉ là giả định |

## 3. Theo tài liệu thiết kế
| Tài liệu / mục | Phân loại chính | Ghi chú cho Dev |
|---|---|---|
| `design/ux.md` §2 vai trò | N (đã duyệt); §3 bản đồ ứng dụng, §8 hệ thống thiết kế: đề xuất (K cho giao diện) | Màn hình và trạng thái (§5, §7), ranh giới nội dung (§9): N khi gắn REQ |
| `design/data.md` §1 mô hình miền, §5 quyền theo mục đích, §6 ma trận quyền, §7 máy trạng thái | N (nghiệp vụ); tên bảng, cột, kiểu dữ liệu: K | Dev được đổi lược đồ vật lý nếu giữ nghĩa nghiệp vụ |
| `design/data.md` §2 từ điển bảng, §3, §4, §8, §9 | K (đề xuất lưu trữ); riêng quy tắc xóa/giữ/thu hồi: N | §9 danh mục ngoại lệ dữ liệu: **PO chưa duyệt từng dòng** (CON-04 yêu cầu trình trước khi xử lý dữ liệu thật) |
| `design/ai-and-calc.md` | §1, §4 giới hạn nội dung AI, REQ-35/39/09: N; luồng xử lý, tầng truy xuất, giữ chỗ lượt, bảng cấu hình: K; §5 bộ tính: xem D-03 | X: mọi con số ngưỡng ở "đề xuất" |
| `design/delivery.md` | §1–3 chi phí, công: ước lượng (G nếu là trần PO đã chốt); §4–5 tổ chức công việc: K; §6 chỉ số đo: N khi gắn Phụ lục A; §7 sao lưu, khôi phục: K, ràng buộc N từ CON-04 | **137,5 ngày công là ước tính lịch sử để Dev đối chiếu**, Dev đánh giá lại; Product giữ phạm vi, ưu tiên và mục tiêu chi phí |
| `design/traceability.md` | Truy vết N→(tính năng, màn hình, ca) | Giữ làm bản đồ; mã ca CHƯA CHẠY |
| `security.md` | Bản nháp; yêu cầu bảo mật nghiệp vụ (ai thấy gì): N; biện pháp giảm nhẹ: K | **Không phải bảo mật đã nghiệm thu**; cần rà soát bảo mật độc lập của người |
| `design.md` | "Lựa chọn công nghệ", "Mô-đun và phụ thuộc", "Cách chạy và kiểm thử": K/Đ; "Dữ liệu", "Bảo mật cơ bản": N có K | Phần "Phạm vi xin duyệt" là tài liệu lịch sử của vòng trước |
| `skeleton` (`AGENTS.md`, `package.json`, `src/`, `tests/`, `scripts/`) | K, hiện trạng | Giữ nguyên. Đã chứng minh trên Linux từ bản sao sạch, **chưa trên Windows**; Agent Product không sửa nữa |
| `prototype/` | Bản mẫu giao diện giả lập, dữ liệu giả | Chỉ kiểm hành vi người dùng thấy, không phải máy chủ |

## 4. Quy tắc từ đây
1. Đặc tả tính năng của Agent Product chỉ chứa N và G; chỗ nhắc cơ chế kỹ thuật được ghi rõ "ví dụ, Dev chọn".
2. Chỗ F-01 đã nêu cơ chế (ví dụ `linkToken`, `Cache-Control`) là **hợp đồng hành vi** (kết quả người dùng thấy, an toàn); cách cài đặt do Dev chọn miễn đáp ứng hành vi và các điều kiện kiểm tra.
3. Không có dòng nào trong tài liệu kỹ thuật hiện có bị xóa hoặc đổi; chỉ gắn nhãn ở đây.

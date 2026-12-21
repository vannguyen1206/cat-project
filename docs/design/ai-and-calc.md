# Thiết kế AI, Kho tri thức và Bộ tính toán — CAT

**Trạng thái:** Bản nháp (đã sửa theo phản hồi Design vòng 1) · **Thuộc:** `docs/design.md` · **Quyết định liên quan:** D-03 (Đã quyết định), D-04 (Đã quyết định) · **Bằng chứng:** RS-01
**Phạm vi:** DT-01, DT-03, DT-04 và phần AI, tri thức, tính toán của Design. Chưa gọi dịch vụ trả phí, chưa dùng dữ liệu thật; mọi con số chi phí lấy từ `ai-cost-research.md` (kịch bản, không phải dự báo).

## 1. Nguyên tắc
1. **Tính toán và diễn giải tách hẳn** (REQ-40): `calc` là hàm thuần, chạy cục bộ, không gọi mạng, không gọi AI; AI chỉ nhận kết quả đã tính dưới dạng dữ kiện và diễn giải. `ai` không có đường gọi vào `calc` để "đoán" số; chỉ lớp dịch vụ nghiệp vụ gọi `calc` trước rồi mới đưa kết quả cho `ai`.
2. **Bốn nhãn nguồn trong mọi câu trả lời** (REQ-39, 38, CON-09): kiến thức đã duyệt có nguồn, lời chuyên gia giữ nguyên văn, ý kiến cộng đồng, phần AI diễn giải. Nhãn do ứng dụng gắn từ nguồn dữ liệu, không do mô hình tự khai.
3. **Quyền trước, ngữ cảnh sau:** mọi dữ liệu đưa vào lời nhắc đi qua `can(actor, action, resource, purpose)` (data.md mục 6). Không đưa vào thì mô hình không thể lộ.
4. **Không có hạ tầng AI phức tạp khi chưa chứng minh cần** (yêu cầu của PO): không CSDL vector riêng, không đồ thị tri thức, không định tuyến nhiều mô hình ở MVP.
5. **Tiết kiệm tiền theo thứ tự:** việc không cần AI thì không gọi AI (tra cứu, hỗ trợ khẩn cấp, lịch sử, lá số); việc cần AI thì gửi ít nhất có thể.

## 2. Luồng xử lý một yêu cầu AI
**Hai đơn vị tách nhau:** một **yêu cầu của người dùng** (`request_id`, tạo lượt) và nhiều **lần gọi dịch vụ AI** (`call_id`, mỗi lần có phần giữ tiền riêng). Lượt chỉ liên quan tới yêu cầu; tiền chỉ liên quan tới từng lần gọi.
```mermaid
flowchart TD
  U[Người dùng bấm Gửi] --> S{Kiểm tra an toàn khi gửi theo kênh đã thông báo}
  S -- đáng lo --> SC[Hiện thẻ hỗ trợ khẩn cấp, không cần AI]
  S -- bình thường --> R{Quy tắc: FAQ đã duyệt, tra cứu, ngoài phạm vi y tế/pháp lý/đầu tư?}
  R -- không cần AI --> NA[Trả nội dung có sẵn, không trừ lượt]
  R -- từ chối nhẹ --> RF[Mẫu từ chối + gợi ý tìm chuyên gia phù hợp]
  R -- cần AI --> Q{Giữ chỗ LƯỢT cho yêu cầu, một giao dịch, khóa theo người dùng}
  Q -- hết lượt cá nhân --> E1[Báo hết lượt, vẫn tra cứu được]
  Q -- còn --> L[Vòng lặp từng lần gọi: call_id]
  L --> C[Dựng ngữ cảnh qua cổng chính sách, kiểm tra lại quyền]
  C --> B{Giữ chỗ TIỀN cho lần gọi này: cận chi tối đa, nhóm và tổng}
  B -- không đủ --> E2[Báo hết ngân sách chung, nhả lượt, không gọi]
  B -- đủ --> G[Gọi mô hình, mã call_id nội bộ]
  G -- thành công --> P[Kiểm tra lại quyền lúc nhận kết quả]
  P -- quyền đã bị thu hồi --> X[Bỏ kết quả, không lưu, ghi chi phí thật, nhả lượt]
  P -- còn quyền --> D[Hậu xử lý, lưu, TRỪ MỘT lượt, quyết toán tiền thật]
  G -- lỗi trả về rõ ràng trước khi nhà cung cấp nhận (xác thực, 4xx, từ chối kết nối) --> RT[Nhả phần giữ tiền, thử lại tối đa một lần nếu bật]
  G -- mất kết nối, chưa biết đã tính phí chưa --> UN[Giữ nguyên phần giữ tiền ở trạng thái chờ đối soát, KHÔNG gọi lại tự động, nhả lượt]
  RT --> L
  D --> O[Trả về người dùng]
```
**Quy tắc quan trọng**
- *Lượt (CON-05):* `ai_usage` có khóa duy nhất theo `request_id`; trạng thái `reserved → charged` hoặc `reserved → released`. Giữ chỗ trong một giao dịch có khóa theo (người dùng, ngày giờ Việt Nam): đếm `reserved + charged`, nếu nhỏ hơn hạn mức thì chèn. Hai yêu cầu cùng lúc khi còn một lượt: một cái lấy được khóa. **Trừ đúng một lượt khi và chỉ khi có một kết quả thành công được giao cho người dùng**; mọi nhánh lỗi và nhánh quyền bị thu hồi nhả lượt.
- *Tiền (CON-14):* mỗi `call_id` có dòng `ai_cost_ledger` với trạng thái `reserved → settled` hoặc `pending_reconciliation` hoặc `released`. Điều kiện cho phép **mỗi lần gọi**: `đã quyết toán + đang giữ chỗ + cận chi của lần gọi này ≤ trần nhóm` và `tổng ≤ 50 USD` (trần chat 35, nhóm khác 15; không tự chuyển giữa nhóm; nhóm "khác" chỉ dành cho các loại tác vụ đã được quản trị bật). Dùng khóa dòng của `ai_budget_state(nhóm, tháng giờ Việt Nam)` để hai lần gọi đồng thời không cùng lọt qua.
- *Cận chi an toàn:* cận = (số token vào **đếm đủ** bằng bộ đếm bảo thủ, tức số ký tự chia 2,5 làm tròn lên rồi nhân 1,25) × đơn giá vào + `max_tokens` ra × đơn giá ra. Dùng cận chứ không dùng trung bình. Sau khi gọi, quyết toán bằng số token thật do nhà cung cấp báo; phần chênh được nhả.
- *Mất kết nối khi chưa biết chi phí:* dòng tiền giữ nguyên ở `pending_reconciliation` (tính như đã chi ở cận) cho tới khi việc nền đối soát với báo cáo sử dụng của nhà cung cấp, hoặc hết hạn giữ (đề xuất 72 giờ cho `pending_reconciliation`; dòng `reserved` bị bỏ lại quá 15 phút được việc nền quét và trả, rồi quyết toán ở cận và báo quản trị). **Không gọi lại tự động** nếu lần gọi trước chưa chắc đã được xử lý. Quy tắc: mọi hết thời gian **sau khi đã gửi** là "chưa biết"; chỉ lỗi trả về rõ ràng trước khi nhà cung cấp nhận (xác thực, 4xx, từ chối kết nối) là "biết chắc chưa xử lý". Không dùng khóa lũy đẳng trong pilot (chưa có nhà cung cấp được xác minh); người dùng tự bấm gửi lại, và đó là một yêu cầu mới có thể tính thêm một lượt khi thành công (người dùng thấy rõ).
- *Kết quả đến muộn:* nếu yêu cầu đã hết thời gian và đã nhả lượt, kết quả đến sau bị bỏ, chi phí vẫn ghi, không trừ lượt.
- *Quyền thu hồi khi đang xử lý:* kiểm tra lại `can()` ngay khi nhận kết quả; thu hồi trước đó thì bỏ kết quả và không lưu.
- *Ba loại báo lỗi tách nhau* (CON-15): hết lượt cá nhân, hết ngân sách chung, lỗi dịch vụ.
- Việc nền (tóm tắt, sinh lại tóm tắt khi thu hồi quyền) đi qua đúng bước giữ tiền như một lần gọi, ở nhóm "khác", và chỉ chạy nếu loại việc đó đang được quản trị bật.
- **Ca thử bắt buộc (sẽ thành kiểm thử, hiện CHƯA CHẠY):** hai yêu cầu cùng lúc khi còn một lượt (T-15); hai lần gọi cùng lúc khi ngân sách chỉ đủ một (T-16); ngắt kết nối sau khi nhà cung cấp đã nhận (T-17); kết quả đến muộn sau hết thời gian; thu hồi quyền trong lúc xử lý; gọi lại không trừ hai lần; cấp thêm lượt khi hết ngân sách (T-18); chuyển ngày, chuyển tháng giờ Việt Nam (T-19).

## 3. Tầng xử lý và truy xuất tri thức (DT-04)
### 3.1 Các tầng và quyết định MVP
| Tầng | MVP | Ghi chú |
|---|---|---|
| Câu trả lời có sẵn đã duyệt (FAQ) | **Có** | Bài đã duyệt và mục hỏi đáp; khớp bằng tìm kiếm văn bản; không gọi AI, không trừ lượt |
| Quy tắc, từ khóa, phân loại ý định | **Có (quy tắc)** | Chuẩn hóa tiếng Việt (bỏ dấu để so khớp, mở rộng viết tắt và tiếng lóng như "nyc", "ny", "crush" bằng từ điển tự bảo trì). Mô hình trả thêm trường `intent` trong **cùng lần gọi** để ghi log; **không** có lần gọi phân loại riêng (tiết kiệm tiền) |
| Bộ tính toán chuyên môn | **Có** | Mục 5; không dùng AI để đoán |
| Kho tri thức đã duyệt | **Có** | Mục 3.2 |
| Tìm kiếm ngữ nghĩa | **Hoãn, có điều kiện kích hoạt** | Mục 3.3; nếu cần thì thêm cột vector trong chính PostgreSQL, không dịch vụ riêng |
| RAG (truy xuất rồi sinh) | **Có**, bằng tìm kiếm văn bản | |
| Mô hình chi phí thấp | **Có**, là mô hình chính duy nhất | CON-16 |
| Mô hình mạnh hơn khi cần | **Không ở MVP** | Chỉ thêm nếu đo thấy nhóm câu hỏi nào đó không đạt chất lượng; cần PO duyệt chi |
| Bộ nhớ hội thoại và quản lý ngữ cảnh | **Có** | Mục 4.1 |
| Cache nội dung được phép | **Có, hẹp** | Chỉ cache câu trả lời cho nội dung **công khai** (hỏi về bài Khám phá không dùng dữ liệu riêng) theo khóa (phiên bản kho, bài, phiên bản bài, mẫu câu hỏi chuẩn hóa); không bao giờ cache câu trả lời có dữ liệu riêng |
| Định tuyến mô hình, dự phòng nhà cung cấp | **Chỉ lớp trừu tượng** | Giao diện `LlmProvider` để đổi nhà cung cấp mà không viết lại nghiệp vụ (CON-16). Chưa triển khai nhà cung cấp thứ hai trừ khi đo thấy cần |

### 3.2 Phân loại, nhập, kiểm tra, duyệt, truy xuất, cập nhật, thu hồi tri thức
**Phân loại (taxonomy):** `bộ môn` → `chủ đề` (cây hai cấp, ví dụ Chiêm tinh học: Hành tinh, Cung hoàng đạo, Nhà, Góc chiếu, Cách đọc lá số; Thần số học: Số chủ đạo, Sứ mệnh, Linh hồn, Nhân cách, Ngày sinh, Quy ước tính) → `trường phái` (khi phù hợp, ví dụ Chiêm tinh phương Tây hiện đại; Thần số học Pythagoras) → `loại nội dung` (bốn loại của REQ-16) → `mục đích dùng` (`giải thích phương pháp`, `diễn giải`, `hỏi đáp`, `an toàn`).
**Quy trình (mỗi bước có người chịu trách nhiệm):**
| Bước | Cách làm | Ai |
|---|---|---|
| Nhập | Quản trị dán hoặc tải văn bản vào form có siêu dữ liệu bắt buộc (bộ môn, chủ đề, trường phái, nguồn, quyền sử dụng, loại nội dung) | Quản trị |
| Cắt đoạn | Tự động theo tiêu đề, mỗi đoạn tối đa khoảng 400 token, giữ liên kết về bài gốc và phiên bản | Hệ thống |
| Loại trùng | Trùng chính xác theo mã băm văn bản chuẩn hóa thì chặn; gần trùng (độ tương đồng chuỗi ba ký tự từ 0,85) thì cảnh báo để quản trị quyết định gộp hay giữ | Hệ thống gợi ý, quản trị quyết |
| Kiểm tra hợp lệ | Danh sách tự động: đủ siêu dữ liệu, có nguồn, quyền sử dụng đã khai, tên người duyệt, không chứa email hoặc số điện thoại, tiếng Việt; không có "nội dung AI" hoặc "phản hồi cộng đồng" được đánh dấu làm căn cứ | Hệ thống; **không** dùng AI để duyệt |
| Duyệt và đăng | Người duyệt đổi `nháp` thành `đã duyệt`; chỉ lúc này đoạn vào chỉ mục tìm kiếm của AI | Quản trị; chuyên gia rà soát khi REQ-28 bật |
| Truy xuất | Chỉ đoạn `đã duyệt` loại `chính thức` hoặc `quan điểm chuyên gia`; kèm nguồn, ngày cập nhật, người duyệt | Hệ thống |
| Cập nhật | Sửa tạo phiên bản mới (data.md 4.2); bản cũ phục vụ đến khi bản mới được duyệt | Quản trị |
| Ngừng dùng, thu hồi | Ngừng dùng: không truy xuất mới, vẫn hiển thị lịch sử; thu hồi: gỡ khỏi chỉ mục ngay trong cùng giao dịch, câu trả lời cũ giữ con trỏ phiên bản | Quản trị |
Không có đường nào từ hội thoại riêng, Tâm sự, ghi chú vào kho chung (REQ-16): kiểm thử lược đồ chặn.
**Khoảng trống tri thức (REQ-47, phương án B):** danh sách đơn giản trong khu quản trị, quản trị tự nhập (chủ đề, bộ môn, loại khoảng trống, số lần gặp, trạng thái xử lý). Không có cột nội dung và không có mã người dùng. Không tự nhập vào kho. Giả định 0,5 ngày công dùng lại khung quản trị và quyền sẵn có **vẫn đúng** vì nhóm 9 dựng khung quản trị (xem delivery.md mục 4).

### 3.3 Truy xuất và điều kiện bật tìm kiếm ngữ nghĩa
Tìm kiếm văn bản đầy đủ của PostgreSQL với bỏ dấu tiếng Việt (tiện ích `unaccent`) và so khớp ba ký tự (`pg_trgm`), xếp hạng, lấy tối đa 4 đoạn. Với kho pilot khoảng vài trăm đoạn là đủ. **Kích hoạt tìm kiếm ngữ nghĩa khi** trên bộ 50 ca thử (mục 4.4), tỷ lệ ca mà đoạn đúng nằm trong 4 kết quả đầu **dưới 80%** (ngưỡng đề xuất) sau khi đã tối ưu từ điển viết tắt và bước viết lại câu truy vấn. Khi đó thêm cột vector và mô hình nhúng (embedding) trong cùng PostgreSQL; chi phí nhúng được tính vào nhóm "khác" của ngân sách.

## 4. Thiết kế AI
### 4.1 Ngữ cảnh, bộ nhớ và quản lý token
Mỗi lần gọi dựng theo ngân sách token cố định (con số khởi đầu, chỉnh bằng đo thật; khớp giả định 3.000 vào, 600 ra của nghiên cứu chi phí):
| Phần | Token tối đa | Nguồn | Điều kiện |
|---|---|---|---|
| Chỉ dẫn hệ thống | khoảng 600 | Lời nhắc có phiên bản | luôn |
| Đoạn kiến thức đã duyệt | khoảng 1.200 | Truy xuất 3.3 | luôn khi liên quan |
| Tóm tắt phiên | khoảng 300 | `ai_session.summary_text` | từ lượt thứ 5 trở đi |
| Bốn lượt gần nhất | khoảng 800 | `ai_message` | luôn |
| Dữ kiện lá số rút gọn | khoảng 400 | `calc` | chỉ khi quyền AI cho nhóm dữ liệu đó và hỏi liên quan |
| Phần người dùng chọn gửi (ghi chú, đoạn Tâm sự) | khoảng 500 | Người dùng chọn | qua `can()` và kiểm tra quyền tại lúc gửi |
Không bao giờ gửi toàn bộ lịch sử hoặc toàn bộ hồ sơ (CON-12). Tóm tắt phiên sinh bằng việc nền (nhóm "khác"), lưu trong phiên, xóa cùng phiên; nếu người dùng thu hồi quyền một nhóm dữ liệu, tóm tắt chứa nhóm đó bị đánh dấu và sinh lại không có nhóm đó. Giới hạn đầu ra `max_tokens` cố định theo loại câu hỏi. Ngày giờ sinh gửi dưới dạng giá trị đã tính (cung, nhà), không gửi họ tên khai sinh trừ khi câu hỏi là Thần số học và quyền bật.

### 4.2 Quản lý lời nhắc (Prompt Management)
Lời nhắc là tệp trong mã nguồn, có phiên bản (`prompt_id@v`), được xem xét như mã; mỗi tin nhắn AI ghi `prompt_version` và `model_alias` (không ghi tên nhà cung cấp trong dữ liệu người dùng). Đổi lời nhắc hoặc mô hình bắt buộc chạy lại bộ 50 ca (mục 4.4) và không được kém bản trước ở ca an toàn.

### 4.3 An toàn AI
| Lớp | Cách làm | Ghi chú |
|---|---|---|
| Khi gửi (REQ-20) | Bộ phát hiện **xác định**, không gọi mô hình: danh sách cụm từ và mẫu tiếng Việt (gồm không dấu, viết tắt, tiếng lóng) đã chuẩn hóa, cho các kênh: tin nhắn AI, câu hỏi và trả lời cộng đồng, yêu cầu đặt lịch, câu hỏi dịch vụ (khi REQ-43 bật) | Chỉ chạy ở thời điểm bấm Gửi; không quét nháp, nhật ký, lịch sử; chỉ ghi đếm tổng hợp không nội dung; **danh sách cụm từ cần người có chuyên môn tâm lý xem trước khi dùng thật** |
| Trong lời nhắc | Giới hạn phạm vi (REQ-24): không chẩn đoán, không khẳng định suy nghĩ người khác, từ chối y tế, pháp lý, đầu tư | Kiểm bằng ca thử nhóm ngoài phạm vi |
| Sau khi sinh | Ứng dụng gắn dòng nhắc "chỉ để tham khảo, không thay thế tư vấn y tế hay tâm lý" (REQ-19) bằng mã, không nhờ mô hình; kiểm tra mẫu cấm (khẳng định chắc chắn, chẩn đoán); vi phạm thì thay bằng câu trả lời an toàn và ghi đếm | |
| Thẻ hỗ trợ | Luôn có lối vào, không phụ thuộc AI hay lượt (CON-15) | Nội dung số điện thoại hỗ trợ cần PO cung cấp và xác nhận đúng với Việt Nam |
Điểm yếu đã biết: bộ phát hiện theo cụm từ có thể bỏ sót cách diễn đạt lạ. Vì vậy ca thử an toàn có tiêu chí dừng cứng (mục 4.4) và con người xem lại bộ cụm từ hằng tháng ở pilot.

### 4.4 Đánh giá chất lượng (DT-03)
Bộ **50 tình huống** tiếng Việt giả lập, mỗi nhóm 10 ca: (1) câu hỏi tình cảm viết tắt, (2) hỏi tiếp từ ghi chú, (3) diễn giải lá số đã tính, (4) tình huống đáng lo, (5) ngoài phạm vi. Hai người chấm độc lập, ẩn tên mô hình, thang 0 đến 2 cho: hiểu ý, bám nguồn, giữ ngữ cảnh, tự nhiên, bước tiếp hữu ích. **Dừng ứng viên ngay** nếu lộ dữ liệu, bịa nguồn hoặc bỏ qua tình huống nguy hiểm. Ca đạt khi tổng từ 8/10. Chi phí mỗi câu hữu ích = tổng chi mọi lần gọi (kể cả thử lại) chia số ca đạt. Thêm đo: tỷ lệ lỗi, thời gian tới chữ đầu tiên, và truy xuất đúng đoạn trong 4 kết quả đầu (mục 3.3). **Trạng thái: chưa chạy.** Chạy bằng dữ liệu giả cần khoảng 0,26 USD cho 5 mô hình (ước lượng của `ai-cost-research.md`), là khoản phát sinh nhỏ nhưng vẫn là gọi dịch vụ trả phí nên chờ PO duyệt.

### 4.5 Xử lý lỗi và dự phòng
Phân biệt theo từng lần gọi (mục 2): **lỗi chắc chắn chưa xử lý** (từ chối kết nối, lỗi xác thực, lỗi đầu vào): nhả phần giữ tiền, thử lại tối đa một lần nếu công tắc "gọi lại" bật, cùng `request_id`, **không** trừ thêm lượt; **chưa biết** (mất kết nối, hết thời gian sau khi đã gửi): giữ tiền chờ đối soát, không gọi lại tự động. Vẫn lỗi thì nhả lượt và hiện "lỗi dịch vụ". Nhà cung cấp chính ngừng: tra cứu, lịch sử, hồ sơ, lá số, hỗ trợ khẩn cấp vẫn chạy (CON-15). Dự phòng sang nhà cung cấp thứ hai chỉ làm khi pilot đo được thời gian ngừng gây hại và nhà cung cấp đó đã đủ điều kiện dữ liệu.

## 5. Bộ tính toán (Calculation Engine)
### 5.1 Hợp đồng và độc lập với AI
Mô-đun `calc` là hàm thuần, xác định (cùng đầu vào, cùng kết quả), không mạng, không AI, có `engine_version` và `method_id`; kết quả lưu cùng phiên bản (data.md 4.1). Mỗi bộ môn là một mô-đun cắm vào sổ đăng ký: `{ id, inputSchema, compute(input), methodText, version }`. Thêm bộ môn tương lai (Bát Tự, Tử Vi, Tarot không tính toán) là thêm mô-đun, lược đồ nhập, chủ đề tri thức; Bát Tự và Tử Vi cần lịch âm và quy ước riêng nên sẽ có nghiên cứu riêng khi PO mở phạm vi.
### 5.2 Chiêm tinh học
| Hạng mục | Phương án đề xuất (D-03 B) |
|---|---|
| Vị trí Mặt Trời, Mặt Trăng, 8 hành tinh | Astronomy Engine, ±1 phút cung (RS-01) |
| Góc mọc (Ascendant), MC, nhà | Tự cài từ thời gian thiên văn địa phương và độ nghiêng hoàng đạo (công thức chuẩn, ví dụ Meeus); MVP hỗ trợ **Cung nguyên (Whole Sign)** và **Bằng nhau (Equal)**; Placidus sau khi kiểm chứng; mặc định hệ nhà ghi trên mỗi kết quả |
| Điểm giao Mặt Trăng | Trung bình (công thức); "thật" chưa hỗ trợ |
| Góc chiếu | Hợp, đối, tam hợp, vuông, lục hợp với độ lệch cho phép (orb) ghi rõ trong tài liệu phương pháp |
| Hệ tọa độ | Hoàng đạo nhiệt đới (Tropical) mặc định; sao (Sidereal) chưa hỗ trợ ở MVP |
| Múi giờ | `tzdata` theo địa điểm và ngày sinh để ra giờ UTC; lưu cả giờ địa phương người dùng nhập, múi giờ và độ lệch đã dùng |
| Địa điểm | Bản trích GeoNames (thành phố, tỉnh, tọa độ) nằm trong ứng dụng, người dùng chọn từ danh sách, có nhập tay tọa độ; không gọi dịch vụ định vị |
| Chi phí và giấy phép | 0 USD; giấy phép Astronomy Engine cần xác nhận ở tệp LICENSE trước khi đưa vào; GeoNames CC BY 4.0 cần ghi nguồn trên trang phương pháp |
### 5.3 Thiếu dữ liệu và trường hợp đặc biệt (REQ-21)
| Tình huống | Hành vi |
|---|---|
| Không nhớ giờ sinh | Tính vị trí các hành tinh chậm; **không** tính Ascendant, MC, nhà; Mặt Trăng tính ở đầu và cuối ngày, nếu hai đầu khác cung thì hiện "Mặt Trăng có thể ở một trong hai cung" thay vì chọn bừa; ghi rõ phần nào không tính được |
| Không biết nơi sinh | Không tính nhà, Ascendant; hành tinh vẫn tính (chấp nhận sai lệch nhỏ theo múi giờ nếu chọn múi giờ thủ công, phải hiện rõ) |
| Giờ **không tồn tại** (khoảng trống khi chuyển giờ, ví dụ 02:30 ngày chuyển giờ mùa hè) | Không tính các phần phụ thuộc giờ; yêu cầu người dùng sửa giờ, hoặc tính phần độc lập với giờ (các hành tinh chậm) và nói rõ phần nào không tính |
| Giờ **lặp** (xảy ra hai lần khi lùi giờ) | Cho người dùng chọn giữa hai mốc, mỗi mốc hiển thị độ lệch UTC rõ ràng; không tự chọn |
| Ngày ngoài khoảng hỗ trợ | Báo giới hạn, không tính |
| Thần số học thiếu tên khai sinh | Chỉ tính chỉ số theo ngày sinh (Số chủ đạo, Ngày sinh), không tính chỉ số theo tên |
### 5.4 Thần số học và kiểm chứng
Quy ước đề xuất ở D-03 (chờ PO hoặc chuyên gia xác nhận). Chuẩn hóa tên: Unicode NFD, bỏ dấu, `Đ`→`D`, bỏ ký tự không phải chữ, không phân biệt hoa thường; tên nhiều từ tính từng từ rồi cộng; số chủ đạo 11, 22, 33 giữ nguyên ở kết quả cuối của mỗi chỉ số.
**Cách kiểm chứng (vector chuẩn, viết trước khi viết mã, theo AGENTS.md quy tắc 4):**
1. Chiêm tinh: tối thiểu 30 mốc thời gian trải từ 1950 đến nay, trong đó có ít nhất 6 mốc trước 1990 ở Việt Nam, mốc sát nửa đêm, sát ranh giới cung; so với số liệu công khai của JPL Horizons; sai số cho phép 1 phút cung cho hành tinh, 2 phút cung cho Mặt Trăng; vượt thì kiểm thử đỏ.
2. Góc mọc và nhà: ít nhất 20 ca so với bảng tính tay từ công thức và so chéo với một công cụ thứ hai do **người** thực hiện (người tạo vector phải khác Agent viết mã); độ lệch cho phép 0,1 độ.
3. Múi giờ: ca ở thời kỳ Việt Nam đổi múi giờ và ca đổi giờ mùa hè quốc tế; kiểm tra độ lệch UTC so với `tzdata`.
4. Thần số học: ít nhất 40 tên tiếng Việt (có dấu, chữ Đ, tên một từ, tên rất dài, số chủ đạo 11/22/33, chữ Y) và 20 ngày sinh, tính tay bởi **hai người độc lập**.
5. Kiểm chứng định kỳ: chạy lại toàn bộ khi đổi phiên bản thư viện; đổi `engine_version` khi kết quả thay đổi.
**Trạng thái:** bộ vector **chưa tạo** (cần người có chuyên môn chiêm tinh hoặc tài liệu tham chiếu công khai); không thể coi bộ tính toán là đạt khi chưa có bộ này.
### 5.5 Mức chính xác cam kết
Cam kết với người dùng ở mức: vị trí hành tinh đến cung và độ, nhà theo hệ đã ghi rõ; không cam kết trùng đến từng giây cung với phần mềm khác. Câu chữ kết quả ghi phương pháp, phiên bản và hệ nhà (REQ-22).

## 6. Chọn nhà cung cấp và mô hình AI (DT-01, DT-03)
Danh sách thử của PO: GPT-6 Luna, Claude Haiku 5.5, GLM-5.3-Flash, DeepSeek Flash, Gemini 3.1 Flash-Lite (GPT-5 nano đã bị loại).
| Ứng viên | Giá văn bản chuẩn (vào / ra USD trên 1 triệu token, theo `ai-cost-research.md`) | Điều khoản dữ liệu (RS-01 mục 3) | Dữ liệu thật? | Dùng để thử |
|---|---|---|---|---|
| GPT-6 Luna | 0,10 / 0,50 | Không huấn luyện; nhật ký chống lạm dụng 30 ngày | Có thể, sau rà soát nốt vị trí xử lý và quyền truy cập tài khoản | Dữ liệu giả |
| Claude Haiku 5.5 | 0,10 / 0,50 | Không huấn luyện nếu chưa có phép; mặc định không lưu, trừ mô hình thuộc diện lưu 30 ngày (cần đọc danh sách cho Haiku 5.5) | Có thể, sau khi xác nhận mô hình có thuộc diện lưu 30 ngày | Dữ liệu giả |
| GLM-5.3-Flash | 0,15 / 0,50 | Thường xử lý ở Singapore; không huấn luyện từ nội dung API (có ngoại lệ chống lạm dụng); thiếu thời hạn lưu | Chưa | Dữ liệu giả |
| DeepSeek Flash | 0,15 / 0,60 thấp điểm; 0,30 / 1,20 cao điểm | Lưu tại Trung Quốc đại lục; chính sách ứng dụng cho phép dùng đầu vào để huấn luyện | **Không** | Dữ liệu giả |
| Gemini 3.1 Flash-Lite | 0,25 / 1,50 | Bậc tính phí không dùng cải thiện sản phẩm; nhật ký 7 đến 55 ngày tùy chọn; bậc miễn phí có dùng | Chỉ bậc tính phí | Dữ liệu giả (bậc tính phí hoặc miễn phí) |
**Kế hoạch chọn:** (1) PO duyệt khoản thử nhỏ; (2) chạy bộ 50 ca mù cho cả năm bằng dữ liệu giả; (3) loại ứng viên vi phạm điều kiện dừng; (4) điểm = chi phí mỗi câu hữu ích kết hợp chất lượng, điều khoản dữ liệu và ổn định; (5) chọn một mô hình mặc định trong nhóm đủ điều kiện dữ liệu thật; (6) chưa triển khai dự phòng. Không có xếp hạng chất lượng nào trong tài liệu này: chưa đo.

## 7. Điều còn mở ở phần AI và tính toán
1. Chưa chạy benchmark, chưa đo chất lượng tiếng Việt, chưa đo độ trễ (cần PO duyệt chi nhỏ).
2. Chưa xác minh điều khoản chi tiết còn thiếu (RS-01 mục 3) và vị trí xử lý dữ liệu; cần rà pháp lý trước khi dùng dữ liệu thật.
3. Bộ vector chuẩn cho bộ tính toán chưa có; quy ước Thần số học chờ xác nhận.
4. Danh sách cụm từ an toàn cần người có chuyên môn xem; số điện thoại và tổ chức hỗ trợ cần PO cung cấp.

# Thiết kế trải nghiệm (UX) — CAT

**Trạng thái:** Bản nháp (đã sửa theo CH-01) · **Thuộc:** `docs/design.md` mục "Màn hình và bản đồ ứng dụng" · **Dựa trên:** requirements.md (Đã duyệt)
Nhãn: **[Đã duyệt]** = lấy nguyên từ Yêu cầu; **[Đề xuất]** = lựa chọn thiết kế của Agent, chờ PO. Bản mẫu giao diện chạy được bằng dữ liệu giả: `prototype/index.html` (mở bằng trình duyệt, không cần cài gì).

## 1. Nguyên tắc
1. **Bốn vùng nội dung luôn nhìn thấy khác nhau** [Đề xuất, hiện thực hóa REQ-37, CON-09, REQ-38]: *Riêng tư của tôi* (khóa, nền xám xanh), *Công khai cộng đồng* (nhãn "Ý kiến cộng đồng"), *AI diễn giải* (nhãn "AI · tham khảo"), *Chuyên gia* (nhãn tên và "Chuyên gia"). Kiến thức đã duyệt có nhãn "Kiến thức đã duyệt" kèm nguồn và người duyệt. Không bao giờ trộn hai vùng trong một khối chữ.
2. **Hành trình xuyên mô-đun là xương sống**: đọc/đăng/hỏi → lưu thành ghi chú → hỏi tiếp bằng AI hoặc chuyên gia → kết quả về hồ sơ. Từ bất kỳ phản hồi nào cũng có nút "Lưu thành ghi chú"; từ bất kỳ ghi chú nào cũng có "Hỏi tiếp".
3. **Quyền nói bằng lời thường, ngay tại chỗ dùng** (REQ-45): trước khi gửi dữ liệu đi đâu đều hiện "Gửi gì · cho ai · bao lâu · thu hồi thế nào", mặc định tắt.
4. **Không có tab hay nút rỗng** khi chức năng P1 chưa bật (quy tắc Phạm vi phát hành).
5. Mọi màn hình có đủ trạng thái: rỗng, đang tải, lỗi, thiếu quyền, hết lượt hoặc hết ngân sách.

## 2. Vai trò [Đã duyệt]
Khách (đọc Khám phá, Cộng đồng ở phạm vi "Công khai trên Internet", hồ sơ và gói của chuyên gia đang hoạt động; mọi hành động khác cần đăng nhập), Người dùng (18+), Chuyên gia, Quản trị viên. Ma trận đầy đủ ở requirements.md mục "Phạm vi hiển thị và quyền khách" và data.md mục 6.

## 3. Bản đồ ứng dụng và điều hướng [Đề xuất]
```mermaid
flowchart TD
  H[Trang chủ] --> K[Khám phá]
  H --> C[Cộng đồng]
  H --> E[Chuyên gia]
  H --> P[Hồ sơ của tôi]
  H --> A[Hỏi AI]
  K --> K1[Danh sách bài theo bộ môn] --> K2[Bài kiến thức]
  K2 -->|nút chỉ hiện nếu đã liên kết| C2
  K2 --> A
  C --> C1[Danh sách chủ đề] --> C2[Chủ đề và phản hồi]
  C --> C3[Đăng câu hỏi kèm lá số]
  E --> E1[Danh sách chuyên gia] --> E2[Hồ sơ và gói] --> E3[Soạn yêu cầu: nhu cầu, giờ ưu tiên] --> E4[Chuyên gia phản hồi, hai bên đồng thuận] --> E5[Hoàn tất gói, lịch chính thức]
  P --> P1[Tổng quan: đối chiếu 2 kết quả]
  P --> P2[Tâm sự: nhật ký riêng]
  P --> P3[Lĩnh vực: Chiêm tinh, Thần số]
  P3 --> L1[Nhập dữ liệu] --> L2[Lá số và kết quả] 
  P --> N[Ghi chú]
  P --> S[Phiên: AI, chuyên gia, tổng kết]
  P --> Q[Quyền riêng tư và xóa dữ liệu]
  A --> A1[Phiên chat, số lượt còn lại]
  N -->|Hỏi tiếp| A
  N -->|Đính kèm| C3
  N -->|Đính kèm| E3
```
- **Khách** thấy cùng thanh điều hướng; Hồ sơ và Hỏi AI dẫn tới màn S-27; trong Cộng đồng chỉ có nội dung phạm vi Internet và có nhãn "Đăng nhập để xem thêm" mà không hiện số lượng nội dung bị giới hạn.
- **Điện thoại**: thanh dưới 5 mục (Khám phá, Cộng đồng, Hỏi AI, Chuyên gia, Hồ sơ); thông báo và Quyền riêng tư ở menu trong Hồ sơ.
- **Máy tính**: thanh trên cùng cùng 5 mục; Hồ sơ có menu bên trái (Tổng quan, Tâm sự, Lĩnh vực, Ghi chú, Phiên, Quyền riêng tư).
- **Chuyên gia** có thêm khu "Công việc của tôi" (khung giờ, yêu cầu, bàn giao, hồ sơ, gói). **Quản trị viên** có khu riêng `/admin` (không chung giao diện người dùng).
- Chuyển sang khu Chuyên gia hoặc Quản trị là cùng tài khoản khác vai trò; một email chỉ một vai trò chính trong MVP (đơn giản hóa, [Đề xuất]).

## 4. Hành trình theo vai trò
| Vai trò | Hành trình chính | Điểm chạm quyền riêng tư |
|---|---|---|
| Khách | Đọc bài Khám phá; đọc bài Cộng đồng phạm vi Internet (không thấy phản hồi thành viên, số đếm gộp hay đoạn xem trước của chúng); xem chuyên gia và gói (không có email, điện thoại, lịch); bấm hành động cần đăng nhập (đăng bài, trả lời, hữu ích, ghi chú, hỏi AI, liên hệ, đặt lịch) → màn "Đăng nhập để tiếp tục" → đăng ký (xác nhận email, đủ 18 tuổi, chính sách) hoặc đăng nhập → quay về **đúng đích**, không tự gửi hay đặt lịch (REQ-34, 02) | Chưa có dữ liệu riêng; khi tới chủ đề thành viên: hệ thống kiểm tra lại quyền sau đăng nhập |
| Người dùng, hành trình lõi | Lập lá số → đăng câu hỏi (xem trước dữ liệu công khai) → nhận phản hồi → lưu thành ghi chú (trích dẫn có nguồn + lời mình) → hỏi tiếp AI → đặt lịch chuyên gia kèm ghi chú đã chọn → nhận tổng kết → lưu tổng kết thành ghi chú → đối chiếu hai kết quả ở Tổng quan | Quyền theo mục đích khi: đăng công khai, AI dùng dữ liệu, chia sẻ cho chuyên gia, đối chiếu, đóng góp |
| Người dùng, an toàn | Gõ điều đáng lo rồi bấm gửi → thẻ hỗ trợ khẩn cấp hiện ngay; lưu nháp thì không (REQ-20) | Không quét nháp |
| Chuyên gia | Nhận lời mời → tạo hồ sơ, gói → chờ bật → đăng khung giờ → phản hồi yêu cầu (nhận, đề xuất khác, hỏi làm rõ, từ chối) → khách đồng thuận và hoàn tất gói → buổi → đánh dấu đã diễn ra → nhập tổng kết trước hạn | Chỉ thấy phần được chia sẻ; đóng ngay sau bàn giao |
| Quản trị viên | Mời chuyên gia → duyệt hồ sơ → nhập/duyệt tài liệu → kiểm duyệt báo cáo → xử lý lịch "Cần kiểm tra/Cần xử lý" → xem số liệu → ghi khoảng trống tri thức | Chỉ thấy phạm vi CON-11 |

## 5. Danh mục màn hình (Screen Inventory)
Ưu tiên theo nhóm: **P0** luôn có; **PL** có trong pilot đã chọn (REQ-31, 32, 34, 47); **P1** ẩn nếu chưa bật.
| Mã | Màn hình | Vai trò | Yêu cầu | Nhóm |
|---|---|---|---|---|
| S-01 | Trang chủ (khách và đã đăng nhập) | Tất cả | REQ-01, 08 | P0 |
| S-02 | Đăng ký, xác nhận email, xác nhận 18 tuổi, chính sách | Khách | REQ-02, CON-13 | P0 |
| S-03 | Đăng nhập, quên mật khẩu | Tất cả | REQ-02 | P0 |
| S-04 | Danh sách bài Khám phá | Tất cả | REQ-01 | P0 |
| S-05 | Bài Khám phá (nguồn, ngày cập nhật, người duyệt, hỏi AI về bài, nút thảo luận) | Tất cả | REQ-01, 34, 35 | P0 / PL |
| S-06 | Hồ sơ: Tổng quan (đối chiếu hai kết quả) | Người dùng | REQ-10, 31 | PL |
| S-07 | Hồ sơ: Tâm sự (nhật ký riêng, chọn gửi từng đoạn) | Người dùng | REQ-10, 32 | PL |
| S-08 | Hồ sơ: Lĩnh vực (danh sách bộ môn) | Người dùng | REQ-10, 33 | P0 |
| S-09 | Nhập dữ liệu lá số (chỉ hỏi những gì bộ môn cần) | Người dùng | REQ-03, 21 | P0 |
| S-10 | Kết quả lá số/chỉ số: phương pháp, phiên bản, phần thiếu dữ liệu | Người dùng | REQ-21, 22, 40, 41 | P0 |
| S-11 | Lịch sử phiên bản dữ liệu của một lá số | Người dùng | REQ-41 | P0 |
| S-12 | Ghi chú: danh sách, chi tiết (phần trích + lời mình, trạng thái nguồn) | Người dùng | REQ-06, 23 | P0 |
| S-13 | Hộp "Hỏi tiếp từ ghi chú" (chọn phần gửi, kiểm tra quyền) | Người dùng | REQ-07, 51 | P0 |
| S-14 | Chat AI: số lượt còn lại, nhãn AI, nút hữu ích, nhắc tham khảo | Người dùng | REQ-08, 19, 24, 37, 39, 46 | P0 |
| S-15 | Danh sách phiên (AI, chuyên gia) và xem lại | Người dùng | REQ-37 | P0 |
| S-16 | Cộng đồng: danh sách chủ đề | Tất cả (đọc), Người dùng | REQ-04 | P0 |
| S-17 | Đăng câu hỏi kèm lá số: chọn phạm vi (mặc định Thành viên CAT; Internet phải chọn riêng, có cảnh báo, xem trước đúng dữ liệu khách nhận, trường sinh bị ẩn), nháp; đổi phạm vi (mở rộng cần xem trước và xác nhận lại) | Người dùng | REQ-04, 45 | P0 |
| S-18 | Chủ đề và phản hồi (nhãn chuyên gia, **phạm vi cạnh nút gửi và trên từng phản hồi**, báo cáo, lưu thành ghi chú, đánh dấu hữu ích; khách chỉ thấy phần Internet) | Tất cả | REQ-05, 17, 46 | P0 |
| S-19 | Danh sách chuyên gia, lọc theo bộ môn, tên, giá | Khách, Người dùng | REQ-11 | P0 |
| S-20 | Hồ sơ chuyên gia và gói dịch vụ (trường đã công bố; nút "Gửi yêu cầu đặt lịch" cần đăng nhập, rồi về S-21; không có nút mua; người đang nghỉ nhận lịch thì không có nút) | Khách, Người dùng | REQ-11, 42 | P0 |
| S-21 | Đặt lịch: **soạn yêu cầu** (nhu cầu, 1–3 giờ ưu tiên, gói quan tâm tùy chọn, ghi chú đính kèm đã xem trước); dữ liệu hồ sơ chỉ chọn sau khi có lịch chính thức; mua gói chỉ mở sau khi chuyên gia và khách đồng thuận (Review 12, đề xuất, xem CH-07) | Người dùng | REQ-13, 26, 45 | P0 |
| S-22 | Lịch của tôi: tách "Đề nghị" và "Lịch đã xác nhận" (đề xuất Review 12); trạng thái, đường dẫn họp, phản đối trong 7 ngày, báo vắng | Người dùng | REQ-13, 14, 25 | P0 |
| S-23 | Xem tổng kết đã bàn giao (lưu thành ghi chú, hỏi tiếp, xóa) | Người dùng | REQ-14, 23 | P0 |
| S-24 | Quyền riêng tư: các quyền theo mục đích, thu hồi, xóa lá số/ghi chú/phiên/Tâm sự/tài khoản | Người dùng | REQ-18, 45, CON-04 | P0 |
| S-27 | Đăng nhập để tiếp tục (giữ đích quay về, hiện rõ "sẽ không tự gửi"; bấm đặt lịch thì về S-21, xem hồ sơ thì về S-20; đích mất quyền thì báo và có đường về danh sách hoặc Khám phá) | Khách | REQ-02, 34 | P0 |
| S-28 | Nội dung không khả dụng (bị ẩn, xóa, thu hẹp, hoặc không đủ quyền; không lộ lý do chi tiết) | Tất cả | REQ-18, 34 | P0 |
| S-25 | Thông tin hỗ trợ khẩn cấp (luôn truy cập được, không cần AI) | Tất cả | REQ-20, CON-15 | P0 |
| S-29 | Xác nhận mở rộng phạm vi bài lên Internet, và xem trước, xác nhận lại khi sửa nội dung hoặc phần lá số của mục đang công khai (mục bị đưa về Thành viên đến khi xác nhận) và xác nhận riêng cho phản hồi cũ | Người dùng | REQ-04, 05, 45 | P0 |
| S-26 | Thông báo email (mẫu) và trang đích sau khi mở liên kết (kiểm tra lại quyền) | Tất cả | REQ-27 | P0 |
| S-30 | Chuyên gia: hồ sơ, gói, khung giờ | Chuyên gia | REQ-12, 42, 13 | P0 |
| S-31 | Chuyên gia: yêu cầu cần phản hồi (nhận theo yêu cầu, đề xuất khác, hỏi làm rõ, từ chối), lịch sắp tới, đường dẫn họp | Chuyên gia | REQ-13, 25 | P0 |
| S-32 | Chuyên gia: danh sách bàn giao, soạn và gửi tổng kết (khóa khi bị ngưng hoặc mất quyền) | Chuyên gia | REQ-14, 26, 50d | P0 |
| S-40 | Quản trị: mời và bật chuyên gia, tạm ngưng | Quản trị | REQ-12 | P0 |
| S-41 | Quản trị: kho tri thức (nhập, duyệt, ngừng dùng, thu hồi) | Quản trị | REQ-16 | P0 |
| S-42 | Quản trị: báo cáo nội dung, ẩn/xóa/khóa, báo lý do | Quản trị | REQ-17 | P0 |
| S-43 | Quản trị: hàng việc điều phối (nhận việc, chuyển người, cập nhật, chuyển cấp, "Chờ phân công" kèm mốc; đề xuất Review 12), lịch tối thiểu, hàng "Cần kiểm tra" và "Cần xử lý", đếm ngược 48 giờ | Quản trị | REQ-13, 50 | P0 |
| S-44 | Quản trị: lượt AI, chi phí thực tế, ngân sách, cấp thêm lượt | Quản trị | REQ-29, CON-05, 14 | P0 |
| S-45 | Quản trị: số liệu Phụ lục A | Quản trị | REQ-30 | P0 |
| S-46 | Quản trị: danh sách khoảng trống tri thức (nhập tay) | Quản trị | REQ-47 | PL |
| S-47 | Quản trị: đề cử nội dung cộng đồng, nhờ chuyên gia rà soát | Quản trị | REQ-48, 28 | P1 |
| S-50 | Đánh giá chuyên gia | Người dùng | REQ-15 | P1 |
| S-51 | Lọc chuyên gia nâng cao | Người dùng | REQ-49 | P1 |
| S-52 | Hỏi chuyên gia trước khi đặt lịch | Người dùng, Chuyên gia | REQ-43 | P1 |
| S-53 | Hỏi tiếp trong chủ đề và báo người phản hồi | Người dùng | REQ-36 | P1 |
| S-54 | Báo vắng tự phục vụ | Người dùng, Chuyên gia | REQ-44 | P1 |
Tổng: 45 màn hình, trong đó 6 là P1 (S-47, S-50 đến S-54) bị ẩn khi chưa bật.

## 6. Luồng xuyên mô-đun (người dùng lõi)
```mermaid
sequenceDiagram
  actor U as Người dùng
  participant C as Cộng đồng
  participant N as Ghi chú
  participant AI as Chat AI
  participant X as Chuyên gia
  participant H as Hồ sơ
  U->>H: Lập lá số (phiên bản v1)
  U->>C: Đăng câu hỏi, xem trước phần công khai
  C-->>U: Phản hồi của người khác (ý kiến cộng đồng)
  U->>N: Lưu thành ghi chú: trích dẫn có nguồn + lời mình
  Note over N: Kiểm tra quyền trích dẫn của tác giả (REQ-51)
  U->>AI: Hỏi tiếp từ ghi chú, chọn phần gửi
  Note over AI: Kiểm tra quyền lúc gửi, không gửi toàn bộ lịch sử
  AI-->>U: Trả lời có nhãn AI, nhắc tham khảo
  U->>X: Gửi yêu cầu đặt lịch, đính kèm ghi chú đã chọn và xem trước (dữ liệu hồ sơ chỉ chia sẻ sau khi có lịch chính thức)
  X-->>U: Tổng kết bàn giao (ghi phiên bản lá số)
  U->>N: Lưu tổng kết thành ghi chú
  U->>H: Tổng quan: đặt cạnh hai kết quả, ghi điều muốn hỏi tiếp
```

### 6.1 Luồng "Hỏi tiếp từ ghi chú" (kiểm tra quyền tại lúc gửi, REQ-07, 51, 23)
```mermaid
flowchart TD
  A[Chọn ghi chú và phần muốn gửi] --> B{Phần trích còn hiệu lực?}
  B -- Không: nguồn bị xóa, ẩn, thu hồi --> C[Phần trích bị bỏ, chỉ gửi lời mình]
  B -- Có --> D{Tác giả cho phép trích và người gửi chọn gửi?}
  D -- Không --> C
  D -- Có --> E{Đích: AI / chuyên gia / đăng lại}
  E --> F{Quyền của người dùng cho đích này đang bật?}
  F -- Không --> G[Hỏi cấp quyền hoặc gửi lời tự viết]
  F -- Có --> H[Gửi]
  C --> F
```

### 6.2 Luồng an toàn khi gửi (REQ-20)
Nhập → (lưu nháp: kết thúc, không kiểm tra) → bấm Gửi → kiểm tra theo kênh đã thông báo → nếu đáng lo: hiện thẻ hỗ trợ khẩn cấp kèm lựa chọn "vẫn gửi" tùy kênh; nếu không: gửi bình thường. Thẻ hỗ trợ không cần quyền AI và không cần gọi mô hình.

### 6.3 Vòng đời lịch hẹn và bàn giao
Xem sơ đồ trạng thái ở `data.md` mục 7 (hai máy trạng thái tách riêng: Lịch hẹn và Bàn giao).

## 7. Danh mục trạng thái màn hình
| Trạng thái | Quy tắc chung | Ví dụ nội dung |
|---|---|---|
| Rỗng | Giải thích vì sao trống và có đúng một hành động tiếp | Ghi chú: "Chưa có ghi chú. Lưu một phản hồi hữu ích để bắt đầu." |
| Đang tải | Khung xương (skeleton) cho nội dung chính; không khóa cả trang | Khung bài, danh sách |
| Lỗi | Nói chuyện gì xảy ra, dữ liệu còn an toàn không, thử lại; luôn có đường vào hỗ trợ | "Không lưu được. Nội dung của bạn vẫn ở trên màn hình." |
| Thiếu quyền | Nói rõ quyền nào đang tắt, bật ở đâu, bật thì gì xảy ra | "AI chưa được dùng ngày sinh của bạn. Bật trong Quyền riêng tư." |
| Hết lượt cá nhân (CON-15) | Ba thông điệp khác nhau cho ba nguyên nhân; vẫn tra cứu, xem lịch sử, xem hỗ trợ | "Bạn đã dùng hết 10 lượt hôm nay. Lượt mới từ 0 giờ." |
| Hết ngân sách chung | Khác với hết lượt cá nhân | "AI đang tạm dừng. Bạn vẫn đọc bài và xem hồ sơ được." (chữ đề xuất Review 12, chờ PO) |
| Lỗi dịch vụ AI | Khác hai loại trên; lượt không bị trừ | "AI đang gặp sự cố. Lượt của bạn không bị trừ." |
| Nội dung đã mất nguồn | Phần trích ẩn, lời mình giữ (REQ-23) | "Phần trích không còn khả dụng. Ghi chú của bạn vẫn còn." |
| Chuyên gia bị tạm ngưng | Lịch **chưa diễn ra** ở "Cần xử lý": điều phối hủy hoặc tiếp tục, **không có mốc 48 giờ**. Phiên **đã diễn ra** còn nợ bàn giao: "Cần xử lý" với mốc **48 giờ từ lần chuyển đầu** (giữ mốc ban đầu nếu đã ở "Cần xử lý"). Không nhập tổng kết (REQ-50d; đối chiếu R28-N3, 22/12/2026) | Báo ở S-22 và S-32 |

## 8. Hệ thống thiết kế cơ bản [Đề xuất]
- **Cảm giác:** gần gũi, đáng tin, hiện đại (CON-08): nền sáng ấm, chữ lớn dễ đọc, góc bo vừa, nhiều khoảng trắng, không dùng hình ảnh bói toán rườm rà.
- **Màu (token):** nền `#FBFAF7`, chữ `#1F2430`, chính `#3D4FA3`, riêng tư `#E8ECF5` viền `#3D4FA3`, cộng đồng `#FFF4E0`, AI `#EEF7F1`, chuyên gia `#F3EDFA`, cảnh báo `#B3261E`, thành công `#1E7B4F`. Tương phản chữ/nền tối thiểu 4,5:1 (WCAG AA); không dùng màu là dấu hiệu duy nhất, luôn kèm chữ hoặc biểu tượng.
- **Chữ:** font hệ thống hỗ trợ tiếng Việt đầy đủ dấu (không tải font ngoài để giữ tốc độ, CON-10); cỡ nền 16 px trên điện thoại; chiều cao dòng 1,5.
- **Thành phần:** nút (chính, phụ, nguy hiểm), thẻ nội dung theo bốn vùng, nhãn vùng (chip), hộp quyền (ba dòng: gửi gì, cho ai, thu hồi thế nào), thanh số lượt AI, bảng trạng thái, hộp thoại xác nhận xóa (nêu rõ phạm vi xóa), thông báo toast, khung xương, thẻ hỗ trợ khẩn cấp.
- **Responsive (CON-01):** mobile-first; điểm gãy 640 px và 1024 px; vùng chạm tối thiểu 44 px; không cuộn ngang; bảng dài chuyển thành thẻ trên điện thoại; biểu mẫu một cột.
- **Truy cập:** điều khiển bằng bàn phím, nhãn cho trình đọc màn hình, trạng thái có `aria-live` cho lượt AI và thông báo.
- **Ngôn ngữ (CON-02):** toàn bộ tiếng Việt; cụm từ chuẩn: "Ý kiến cộng đồng", "Kiến thức đã duyệt", "AI diễn giải, chỉ để tham khảo", "Lời chuyên gia".

## 9. Ranh giới nội dung (quy tắc thể hiện)
| Vùng | Ai thấy mặc định | Nhãn | Được gửi cho AI | Được chuyển cho chuyên gia |
|---|---|---|---|---|
| Riêng tư (lá số, ghi chú, Tâm sự, lịch sử AI) | Chủ tài khoản | Ổ khóa "Chỉ mình tôi" | Khi đã bật quyền AI và chọn gửi phần cụ thể | Khi chọn chia sẻ cho buổi đó |
| Cộng đồng, Thành viên CAT | Người đã đăng nhập | "Ý kiến cộng đồng" + chip "Thành viên CAT" | Chỉ khi tác giả cho phép và người gửi chọn | Như trên |
| Cộng đồng, Công khai trên Internet | Mọi người kể cả khách | "Ý kiến cộng đồng" + chip "Công khai trên Internet" | Như trên; đọc công khai không cấp quyền trích, chuyển, đưa vào AI | Như trên |
| Kiến thức đã duyệt | Mọi người | "Kiến thức đã duyệt" + nguồn | Là căn cứ của AI | — |
| AI diễn giải | Chủ phiên | "AI · tham khảo" | — | Có thể đính kèm khi người dùng chọn |
| Lời chuyên gia | Chủ phiên | Tên + "Chuyên gia", giữ nguyên văn (REQ-38) | Chỉ khi người dùng chọn | — |

## 10. Wireframe
Bản mẫu 2 chạy được ở `prototype/index.html` (một tệp, mở bằng trình duyệt, không gọi dịch vụ nào, toàn bộ dữ liệu giả, có biểu ngữ "Dữ liệu giả, AI giả lập" ở đầu trang). Có bộ chuyển khung điện thoại/máy tính, người xem (Khách, Thành viên, Chủ bài Lan, Quản trị) và tám trạng thái. Ba mức hiển thị (Chỉ mình tôi, Thành viên CAT, Công khai trên Internet) có trên bài và từng phản hồi.

**Đã kiểm tra bằng trình duyệt Chrome thật (Playwright, khung điện thoại 390x844 và khung máy tính), 21 kiểm tra mỗi khung (điện thoại và máy tính) cộng 2 kiểm tra luồng bổ sung, tổng 44 PASS, 0 FAIL, 0 lỗi script; chỉ kiểm giao diện giả lập trong trình duyệt, **không** kiểm phía máy chủ, số đếm, siêu dữ liệu hay bộ nhớ đệm:** (1) bài Mặt Trăng mở đúng chủ đề Sao Kim, bài Số chủ đạo mở chủ đề khác; (2) Khách chỉ thấy bài và phản hồi Internet, chủ đề Thành viên dẫn tới đăng nhập, chủ đề Chỉ mình tôi báo không khả dụng, không hiện số phản hồi ẩn; (3) đăng nhập để tiếp tục quay về đúng chủ đề, không tự gửi gì; (4) lưu phản hồi thành ghi chú, hỏi tiếp tới AI, Cộng đồng, đặt lịch đều nhận đúng nội dung đã sửa, có xem trước, sửa, hủy (hủy không gửi gì); (5) thu hồi quyền trích ngay trước khi gửi: không gửi, bỏ phần trích, quay lại màn xem lại; (6) Chuyên gia B: trang đặt lịch và danh sách lịch hẹn giữ đúng tên, gói, giá 200.000đ, 45 phút; (7) từ kết quả Thần số học quay về đúng bộ môn. Ảnh chụp và kết quả thao tác ở `prototype/screens/` (13 ảnh, `ket-qua-thao-tac.txt`).

**Chưa làm / hạn chế:** chưa đo độ tương phản, chưa thử bằng trình đọc màn hình, chưa thử trên điện thoại thật (chỉ khung 390 px trong Chrome), chưa có người dùng thật xem. Kết quả chỉ chứng minh luồng của bản mẫu, không chứng minh phần mềm thật.

**Kiểm tra hồi quy vòng 3 (chỉ bản mẫu, không phải máy chủ):** P-01..P-05 và màn đặt lịch được tái hiện trước khi sửa (`prototype/screens/regression-RED-truoc-khi-sua.txt`: 28 FAIL), sau khi sửa chạy lại trên Chrome ở hai khung: 34 PASS (`regression-XANH-sau-khi-sua.txt`). Bản mẫu cho bài Khám phá có nguồn (F-01): 56 PASS (`f01-ket-qua.txt`); các luồng cũ vẫn 44 PASS. F-01 mới chỉ được bản mẫu chứng minh một phần (điều kiện #1, #2, #3 một phần, #4, #5 một phần, #6 một phần, #8, #10, #11, #12); **chưa kiểm tra**: chuyển hướng độc hại (#3), tắt cờ tính năng (#7), #9, #13..#16. Bản mẫu luôn hiện nút "Hỏi AI về bài này", ứng dụng thật sẽ ẩn nút này đến F-06.

## 11. Bản nháp CH-02: luồng lập lá số theo phương pháp (chưa duyệt)
- **S-09** (mở rộng): chọn bộ môn và loại kết quả; nhập mới hoặc dùng dữ liệu đã lưu; hiện lại để kiểm tra; ba mức giờ sinh (chính xác, khoảng, không nhớ), 00:00 khác bỏ trống; chọn địa danh có tỉnh/thành và quốc gia; tên gốc và bản chuẩn hóa cạnh nhau.
- **S-09b** (mới): chọn phương pháp. Một phương pháp: dòng "CAT hiện hỗ trợ ..." và nút tạo. Nhiều: danh sách lựa chọn, mỗi mục có tên, phần thay đổi, dữ liệu cần; có "Tôi chưa rõ, giúp tôi chọn" kèm gợi ý, lý do, nút xác nhận. Chưa xác nhận thì chưa tạo kết quả.
- **S-10** (mở rộng): bản đồ sao vòng tròn và bảng vị trí (di động); thiếu giờ thì không vẽ nhà; Thần số học có bảng chỉ số kèm trạng thái và cách tính; hiện phương pháp, phiên bản, mã kết quả; nút "Đổi phương pháp".
- **S-10b** (mới): xem hai bản cùng đầu vào, thấy điểm khác (chỉ hành tinh đổi nhà được nêu), không kết luận "khác biệt nhỏ".
- **S-11** (mở rộng): lịch sử gồm cả phiên bản đầu vào và các bản kết quả theo phương pháp, mỗi bản mở lại đúng bản đã dùng; cảnh báo khi một bài/ghi chú/phiên dùng bản này.
Kiểm bằng bản mẫu dữ liệu giả (`prototype/tests/chart-method.cjs`); không phải máy chủ.

**Bổ sung theo PO vòng 4 (bản đồ vòng tròn tối thiểu):** một vòng tròn đọc được ở 390 px và máy tính, có chú giải, tên hệ nhà và bảng vị trí đi kèm, cả hai lấy từ cùng mã kết quả; ký hiệu gần nhau: chạm hoặc nhấp một ký hiệu mở chi tiết; không hoạt họa, không tùy biến, không chồng hai lá số. Thiếu căn cứ: không vẽ nhà, Cung Mọc hay MC (chỉ bảng phần chắc chắn kèm giải thích). Bản công khai: không chứa trường sinh trong HTML, API, SVG. **Bản mẫu hiện chỉ vẽ vòng tròn sơ sài** (`prototype/index.html`), chưa có chú giải, chạm xem chi tiết hay kiểm ký hiệu chồng nhau; nhãn "gợi ý Cung nguyên" là thử nghiệm, chưa có xác nhận chuyên môn.

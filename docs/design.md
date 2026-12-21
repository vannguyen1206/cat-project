# Thiết kế — CAT

**Trạng thái:** Bản nháp
**Duyệt:** chưa. Design **chưa** được PO phê duyệt; rà soát độc lập R-01 vẫn còn phát hiện mở (verdict CẦN SỬA)
**Quyết định giới hạn (không phải duyệt Design):** ngày 2026-12-20 PO cho phép (Design_01 mục 5) dựng **khung cục bộ bằng dữ liệu giả** khi đủ điều kiện; khung đã được dựng và chứng minh trước khi có bằng chứng đóng R-01 #N-01 (tên mô-đun), nên coi là **khung tạm**: nếu rà soát sau còn lỗi, sửa khung hoặc tài liệu, không xóa khung. Quyết định này **không** cho phép viết nghiệp vụ, mở Internet, dùng dữ liệu thật hoặc chi tiền, và không dùng để ghi bảo mật đã nghiệm thu. Lịch sử: bản trước (cùng ngày) từng ghi nhầm "Đã duyệt có điều kiện"; đã chỉnh lại theo từ ngữ quy trình ở vòng 3.
**Dựa trên:** requirements.md bản 3.2 (Đã duyệt 2026-12-20, theo CH-01; mốc 3.1 ở `docs/changes/baseline/`)
**Tài liệu thiết kế chi tiết (cùng thư mục `docs/design/`):** `ux.md` (trải nghiệm, màn hình, wireframe), `data.md` (dữ liệu, quyền, trạng thái, xóa, danh mục ngoại lệ), `ai-and-calc.md` (AI, kho tri thức, bộ tính toán), `delivery.md` (chi phí, nguồn lực, AI-first, đo lường, hiệu năng, vận hành), `traceability.md` (truy vết, tự rà soát, rủi ro, quyết định còn mở). Quyết định: `docs/decisions/D-01` đến `D-06` (đều **Đã quyết định** ngày 2026-12-20 kèm giới hạn của chủ dự án). Thay đổi: `docs/changes/CH-01-guest-access-community.md`. Bằng chứng tra cứu: `docs/research/RS-01-evidence.md`. Bảo mật: `docs/security.md`. Bản mẫu giao diện dữ liệu giả: `prototype/index.html`.
Quy ước nhãn: **[Đã duyệt]** lấy nguyên từ Yêu cầu; **[Giả định]**; **[Đề xuất]** là lựa chọn kỹ thuật của Agent, chờ PO. Tài liệu này không đổi nghiệp vụ ngoài CH-01 và không mở rộng phạm vi MVP (pilot = P0 cộng tối thiểu REQ-31, 32, 34, 47; REQ-48 hoãn).

## Phạm vi xin duyệt ở vòng này (khung cục bộ và F-01)
Design vẫn **Bản nháp, Duyệt: chưa**. Phần Design sau **áp dụng trực tiếp** cho khung cục bộ đã chứng minh và cho F-01 (Khám phá có nguồn); phần còn lại là bản nháp, chưa xin duyệt ở vòng này:
| Phần | Áp dụng cho khung / F-01 | Tài liệu |
|---|---|---|
| Kiến trúc mô-đun (13 mô-đun, cạnh phụ thuộc cấm: `kb` không nhập `community`) | Khung: có; F-01: có | design.md "Mô-đun và phụ thuộc" |
| Cổng `can()` mặc định từ chối, `/public/*` | Khung: stub; F-01: đọc Khám phá, hàm tra liên kết | design.md, data.md 4.5 |
| `kb_item`, `kb_source_ref` | F-01 | data.md mục 2, 9 |
| Sự kiện đo `user_active` | F-01 #15 | delivery.md 6.1 |
| Lệnh khung (`npm run setup/test/run/stop`), nhật ký bền vững giả | Khung | skeleton/AGENTS.md, evidence/clean-run |
| Mọi thứ khác (AI, lá số CH-02, đặt lịch, xóa/khôi phục thật, bảo mật nghiệm thu) | Chưa xin duyệt | nháp |

## Tóm tắt
CAT là một ứng dụng web tiếng Việt chạy trên trình duyệt điện thoại và máy tính, không cần cài đặt. Phần mềm là **một khối duy nhất chia mô-đun**, dùng **một cơ sở dữ liệu PostgreSQL** làm nơi lưu, tìm kiếm và xếp hàng việc nền. Lá số và chỉ số Thần số học do một **bộ tính toán chạy cục bộ, không dùng AI** tạo ra; AI chỉ diễn giải kết quả đã tính, dựa trên kho tri thức đã duyệt, qua một **cổng AI** có kiểm soát lượt và ngân sách. Mọi quyền riêng tư đi qua **một cổng chính sách duy nhất**; nội dung dành cho **khách** đi qua một bộ đường vào riêng chỉ trả các trường được phép. Xóa, thu hồi và thu hẹp phạm vi được ghi vào một **nhật ký bền vững nằm ngoài CSDL** để khôi phục sao lưu không làm dữ liệu đã xóa sống lại. Giai đoạn dựng và demo tốn 0 USD hạ tầng; pilot dự kiến khoảng 31–36 USD mỗi tháng cố định cộng chi phí AI tối đa 50 USD/tháng, **chưa được duyệt chi**.

## Các bộ phận chính
Phần mềm gồm các mảnh sau.
```mermaid
flowchart LR
  subgraph Browser[Trình duyệt: điện thoại và máy tính]
    UI[Giao diện web tiếng Việt]
  end
  subgraph App[Một ứng dụng, một lần triển khai]
    WEB[Web và API: kiểm tra đầu vào, phiên đăng nhập]
    POL[Cổng chính sách can()]
    SVC[Dịch vụ nghiệp vụ: lá số, ghi chú, cộng đồng, đặt lịch, bàn giao, tri thức, quản trị]
    CALC[calc: bộ tính toán thuần]
    AIG[ai: cổng AI]
    WRK[Worker: việc nền]
  end
  DB[(PostgreSQL: dữ liệu, tìm kiếm văn bản, hàng đợi, nhật ký)]
  AUTH[Đăng nhập: email, xác nhận, quên mật khẩu]
  LLM[Nhà cung cấp AI: một mô hình chính]
  MAIL[Dịch vụ email giao dịch]
  UI --> WEB --> POL --> SVC
  SVC --> CALC
  SVC --> AIG --> LLM
  SVC --> DB
  WEB --> AUTH
  WRK --> DB
  WRK --> MAIL
  AIG -. không gọi .-> CALC
```
| Bộ phận | Làm gì | Nói chuyện với |
|---|---|---|
| Giao diện web | Hiển thị, nhập liệu, đo hiệu năng phía người dùng; khách và thành viên dùng cùng giao diện nhưng khác đường dữ liệu | Web và API |
| Web và API | Nhận yêu cầu, kiểm tra đầu vào bằng lược đồ, giữ phiên | Cổng chính sách, Đăng nhập |
| Cổng chính sách `can()` | Quyết định ai được làm gì trên dữ liệu nào cho mục đích nào (data.md mục 6) | Dịch vụ nghiệp vụ, Cổng AI |
| Đường vào khách `/public/*` | Chỉ trả `PublicPostView`, `PublicReplyView`, `PublicExpertView` (kiểu rút gọn, data.md 4.5) | Dịch vụ nghiệp vụ |
| Nhật ký sự kiện bền vững | Ghi xóa, thu hồi, thu hẹp, khóa truy cập ngoài CSDL; phát lại khi khôi phục (data.md 8.1) | Dịch vụ nghiệp vụ, quy trình khôi phục |
| Dịch vụ nghiệp vụ | Toàn bộ quy tắc đã duyệt, máy trạng thái lịch và bàn giao | CSDL, calc, ai |
| `calc` | Tính lá số và chỉ số; hàm thuần, không mạng, không AI (REQ-40) | Không ai |
| `ai` (cổng AI) | Giữ chỗ lượt và ngân sách, dựng ngữ cảnh tối thiểu, gọi mô hình, gắn nhãn, ghi chi phí (ai-and-calc.md) | Nhà cung cấp AI, CSDL |
| Worker việc nền | Gửi email, mốc hạn, xóa hẳn, tổng hợp số liệu, đối soát chi phí | CSDL, dịch vụ email |
| PostgreSQL | Lưu mọi dữ liệu, tìm kiếm văn bản có bỏ dấu, hàng đợi việc, ràng buộc không trùng lịch | — |
| Đăng nhập | Đăng ký, xác nhận email, lấy lại mật khẩu, giới hạn thử | CSDL của dịch vụ đăng nhập |

## Lựa chọn công nghệ
Các công cụ đều phổ biến, miễn phí hoặc rẻ, và là loại AI Agent viết và kiểm tra tốt. Đây đều là **[Đề xuất]** chờ PO.
| Nhu cầu | Lựa chọn | Lý do (một dòng) | Quyết định |
|---|---|---|---|
| Hình dạng phần mềm | Một khối mô-đun, kiểm tra tự động hướng phụ thuộc giữa mô-đun | Ít bộ phận nhất; các thao tác then chốt làm được trong một giao dịch nếu đặt đúng ranh giới và ràng buộc | D-01 |
| Giao diện và máy chủ | TypeScript, Next.js (React) với giao diện mobile-first, Tailwind CSS | Một ngôn ngữ cho cả hai phía, hệ sinh thái lớn, trang hiển thị nhanh phía máy chủ giúp CON-10 | D-01 |
| Cơ sở dữ liệu | PostgreSQL | Ràng buộc loại trừ chống trùng lịch, tìm kiếm văn bản, khóa dòng cho giữ chỗ lượt và ngân sách, bảo mật ở mức dòng | D-01 |
| Đăng nhập | Dịch vụ đăng nhập của nhà cung cấp CSDL được quản lý (Supabase Auth), cookie phiên phía máy chủ | Không tự viết mật khẩu và xác nhận email (phần rủi ro cao); lối thoát: xuất người dùng và băm mật khẩu sang Auth.js | D-01, D-02 |
| Phân quyền | Một hàm `can()` + bảo mật mức dòng cho bảng nhạy cảm nhất | Một chỗ kiểm tra, chứng minh được | D-05 |
| Tìm kiếm | Tìm kiếm văn bản PostgreSQL với `unaccent` và `pg_trgm`; ngữ nghĩa chỉ khi đo cần | Đủ cho kho vài trăm đoạn; không thêm dịch vụ | D-04 |
| Việc nền và hàng đợi | Hàng đợi trong PostgreSQL (thư viện pg-boss) chạy trong worker cùng triển khai | Không thêm dịch vụ; có thử lại, hẹn giờ | D-01 |
| Email | Dịch vụ email giao dịch (ứng viên: Resend, Brevo, Amazon SES; **chọn sau khi xác minh gói miễn phí và điều khoản dữ liệu**) | Email chung chung + liên kết, gửi qua hộp đi chống trùng | — |
| Cổng AI và mô hình | Lớp `LlmProvider`, một mô hình chính chọn qua benchmark | Đổi nhà cung cấp mà không làm lại nghiệp vụ (CON-16) | D-04 |
| Chiêm tinh | Astronomy Engine + tự cài góc mọc, nhà; Swiss Ephemeris là phương án nâng cấp | 0 chi phí, đủ chính xác, giấy phép sạch | D-03 |
| Thần số học | Hàm tự viết theo quy ước Pythagoras | Phép toán nhỏ | D-03 |
| Nơi chạy | Giai đoạn dựng trên máy kỹ sư; pilot: một nền tảng chạy container nhỏ + PostgreSQL có quản lý, vùng Singapore | Có sao lưu, một lệnh triển khai | D-02 |
| Tổ chức Agent | Một Agent chính mỗi kỹ sư, rà soát độc lập ở nhóm rủi ro cao | Ít xung đột, rẻ | D-06 |

### So sánh các phương án kiến trúc (định tính, chưa đo)
| Tiêu chí | **Next.js + PostgreSQL (đề xuất)** | Django (Python) + PostgreSQL | Laravel (PHP) + MySQL | Dịch vụ không cần mã (no-code) hoặc Firebase |
|---|---|---|---|---|
| Chi phí ban đầu | Thấp | Thấp | Thấp | Thấp nhất lúc đầu |
| Thời gian dựng | Tốt (một ngôn ngữ) | Tốt | Tốt | Nhanh lúc đầu, chậm khi cần quy tắc riêng |
| Bảo trì lâu dài | Tốt (kiểu dữ liệu chặt) | Tốt | Khá | Kém (khóa nhà cung cấp) |
| Mở rộng | Đủ đến khoảng 1.000 người dùng/ngày, tách mô-đun sau | Tương tự | Tương tự | Phụ thuộc nhà cung cấp |
| Hợp đội tinh gọn | Tốt | Tốt | Khá | Tốt lúc đầu |
| AI Agent phát triển | Rất tốt (ngữ liệu lớn, kiểm tra kiểu) | Rất tốt | Tốt | Kém (khó tự động kiểm thử) |
| Hợp yêu cầu riêng tư và xóa | Tốt (toàn quyền với dữ liệu) | Tốt | Tốt | Kém (khó chứng minh xóa, không kiểm soát sao lưu) |
Chênh lệch giữa ba phương án đầu nhỏ; chọn phương án thứ nhất vì một ngôn ngữ cho cả hai phía và độ quen thuộc với Agent. Không có phép đo, đây là phán đoán.

## Dữ liệu
Sản phẩm lưu: tài khoản và đồng ý theo mục đích; dữ liệu nhập và kết quả lá số có phiên bản; ghi chú và phần trích (con trỏ, không sao chép); nhật ký Tâm sự; phiên và tin nhắn AI; bài và phản hồi cộng đồng; hồ sơ, gói, khung giờ, lịch hẹn, bàn giao của chuyên gia; kho tri thức; khoảng trống tri thức (tổng hợp); hạn mức, chi phí; sự kiện đo (không nội dung); nhật ký kiểm toán; bản theo dõi tiến độ xóa (`deletion_ledger`) và hộp đi sự kiện (`durable_event_outbox`). Toàn bộ nằm trong PostgreSQL, **trừ** nhật ký sự kiện bền vững `durable_event` nằm **ngoài** CSDL (D-05). Chi tiết trường, quyền, vòng đời, xóa và danh mục ngoại lệ: **`design/data.md`**. Không có tải tệp ở MVP **[Giả định]** (Yêu cầu không có chức năng tải tệp; tải lá số ngoài là P2).

## Kết nối với dịch vụ bên ngoài
- **Nhà cung cấp AI** (một): sinh câu trả lời. Chưa chọn, chưa gọi. Trả phí theo mức dùng, trần 50 USD/tháng (CON-14). Khi ngừng: tra cứu, lịch sử, hồ sơ, lá số, hỗ trợ khẩn cấp vẫn chạy (CON-15). Dữ liệu thật chỉ gửi khi điều khoản đủ (RS-01 mục 3).
- **Dịch vụ email giao dịch**: gửi thông báo REQ-27. Khi ngừng: hộp đi giữ việc và thử lại; các hành động vẫn thực hiện được trong ứng dụng. Chưa chọn.
- **Dịch vụ đăng nhập** (quản lý cùng CSDL): khi ngừng, không đăng nhập mới được nhưng phiên hiện có chạy đến hết hạn.
- **Không có**: dịch vụ định vị trả phí, thanh toán (ngoài nền tảng), phân tích hành vi của bên thứ ba, quảng cáo, bản đồ nhúng.

## Màn hình và bản đồ ứng dụng
45 màn hình, bốn vai trò, năm mục điều hướng chính. Danh mục, luồng, trạng thái và hệ thống thiết kế: **`design/ux.md`**; bản mẫu chạy được: **`prototype/index.html`**.

## Nơi chạy cho người dùng
- **Đặt tại:** giai đoạn dựng và demo trên máy kỹ sư (dữ liệu giả, 0 USD). Pilot: nền tảng chạy container nhỏ cho ứng dụng và worker, PostgreSQL có quản lý gói trả phí, vùng Singapore. **[Đề xuất, chưa duyệt chi]**
- **Người dùng vào bằng:** địa chỉ web (tên miền riêng) trên trình duyệt điện thoại hoặc máy tính; không cửa hàng ứng dụng (CON-01).
- **Bản mới đến người dùng:** một lệnh `DEPLOY` từ nhánh chính sau khi mọi kiểm thử đạt; giữ một bản cũ để quay lui.
- **Chi phí mỗi tháng:** hạ tầng cố định khoảng 31–36 USD [CSDL gói Pro 25 USD đã xác minh; hai khoản còn lại chưa xác minh], chi phí AI tính riêng tối đa 50 USD (35 chat + 15 nhóm khác). **Chưa chọn vùng lưu, nhà cung cấp, mức mất dữ liệu 24 giờ; chưa chi gì** (D-02 chọn A cho dựng và demo cục bộ, giữ B để so sánh). Nơi lưu nhật ký bền vững thật cũng chưa chọn. Chi tiết và kịch bản mở rộng: `delivery.md` mục 1 và 2.
- **Quyết định:** D-02.

## Bảo mật và quyền riêng tư cơ bản
- **Ai thấy gì:** mặc định riêng tư (CON-03); chuyên gia chỉ thấy phần chia sẻ cho buổi và đóng sau bàn giao; quản trị theo CON-11; AI chỉ dùng dữ liệu của chính người hỏi và kho đã duyệt, đi qua `can()`.
- **Bí mật:** biến môi trường của nền tảng, không trong kho mã; `.env.example` chỉ tên và giá trị giả.
- **security.md:** **bắt buộc** (có dữ liệu cá nhân nhạy cảm, tài khoản, hướng internet); đang ở trạng thái Bản nháp, chưa duyệt. Rà soát pháp lý Việt Nam chưa làm.
- **Điều kiện trước dữ liệu thật:** security.md Đã duyệt, danh mục ngoại lệ (data.md mục 9) Đã duyệt, điều khoản nhà cung cấp đạt, rà pháp lý xong, PO duyệt riêng (CON-04).

## Cấu hình và thiết lập bên ngoài
- **Trong `.env` và `.env.example` (chỉ tên):** `DATABASE_URL`, `AUTH_URL`, `AUTH_ANON_KEY`, `AUTH_SERVICE_KEY`, `APP_BASE_URL`, `LLM_PROVIDER`, `LLM_API_KEY`, `LLM_MODEL_ALIAS`, `EMAIL_PROVIDER`, `EMAIL_API_KEY`, `HASH_SALT_ANALYTICS`, `AI_DAILY_LIMIT_DEFAULT`, `AI_BUDGET_TOTAL_USD`, `AI_BUDGET_CHAT_USD`, `AI_BUDGET_OTHER_USD`. Trong `.env.example` giá trị giả; bộ kiểm thử dùng nhà cung cấp AI và email **giả lập cục bộ**.
- **Tài khoản trực tuyến phải tạo (khi PO duyệt):** CSDL có quản lý, nền tảng chạy container, dịch vụ email, tên miền, nhà cung cấp AI. Cách thiết lập sẽ được ghi từng bước trong kho mã ở bước khung sườn. **Chưa tạo cái nào.**


## Mô-đun và phụ thuộc (R-01 #02)
Một ứng dụng Next.js/TypeScript, mã nguồn trong `src/modules/<tên>/` với **một danh sách mô-đun duy nhất** dùng cho data.md, traceability.md và delivery.md:

| Mô-đun | Sở hữu | Được nhập từ (mô-đun này nhập những mô-đun nào) |
|---|---|---|
| `policy` | hàm `can(actor, action, resource, purpose)`, các kiểu dữ liệu thuần của tài nguyên (`ResourceFacts`) | không mô-đun nào |
| `identity` | tài khoản, phiên, vai trò, đồng ý theo mục đích (trước đây gọi `consent`) | `policy` (kiểu) |
| `calc` | **hàm thuần** tính lá số, thần số (không ghi CSDL); kết quả do `profile` lưu | `policy` |
| `profile` | hồ sơ, lá số đã lưu (ghi `chart_input` và `chart_result`), Tâm sự (`journal`), ghi chú (`notes`), trích dẫn; `notes` và `journal` là thư mục con của `profile`, không phải mô-đun riêng | `identity`, `calc`, `policy` |
| `kb` | kho tri thức, Khám phá, nguồn, phiên bản | `policy` |
| `ai` | cổng AI, lượt, ngân sách, ngữ cảnh, nhà cung cấp (giả hoặc thật) | `kb`, `profile` (qua hàm đọc), `policy`; **không** nhập `calc` |
| `community` | bài, phản hồi, phạm vi (pilot không có tìm kiếm trong Cộng đồng), đường `/public/*` | `identity`, `kb`, `policy` |
| `expert` | hồ sơ chuyên gia, gói, lịch rảnh | `identity`, `policy` |
| `booking` | lịch hẹn, bàn giao, chia sẻ cho buổi | `expert`, `identity`, `profile`, `policy` |
| `lifecycle` | xóa, thu hồi, `purge`, `DurableEventSink`, khôi phục | tất cả qua cổng sự kiện (hàm do mô-đun chủ cung cấp) |
| `notification` | email giao dịch, hộp đi, khử trùng | `identity`, `policy` |
| `admin` | kiểm duyệt, khoảng trống tri thức, hàng chờ vận hành | các mô-đun khác qua hàm; chỉ dữ liệu tổng hợp |
| `ops` | cấu hình, nhật ký kiểm toán, chỉ số | không mô-đun nào |

**Cổng sự kiện tới `lifecycle`:** mỗi mô-đun chủ khai báo trong `index.ts` một hàm `emitLifecycleEvent(...)` do `shared/events.ts` định nghĩa (giao diện, không nhập `lifecycle`); `lifecycle` đăng ký bộ xử lý lúc khởi động. Ghi nhật ký kiểm toán đi qua `shared/audit.ts` (giao diện), `ops` cài đặt.

**Quy ước nạp thuộc tính cho `can()`:** mô-đun sở hữu tài nguyên đọc dòng của mình, dựng `ResourceFacts` (kiểu dữ liệu thuần: loại, chủ, `scope`, trạng thái, quyền chia sẻ, `deleted_at`) rồi truyền vào `can()`; `policy` không bao giờ truy vấn CSDL của mô-đun khác và không nhập mô-đun nghiệp vụ. **Cạnh nhập bị cấm** (`kb` → `community` bị cấm; `community` → `kb` được phép; liên kết bài → chủ đề chỉ là mã chủ đề `linked_post_id`, nên không có vòng; lớp điều phối trong `app` gọi `kb` rồi `community`) (kiểm bằng công cụ phân tích phụ thuộc trong CI của khung): `ai` ↔ `calc`; bất kỳ mô-đun nào → `lifecycle` hoặc `admin` (chỉ gọi qua cổng sự kiện); `policy` → mọi mô-đun. Đường `/public/*` thuộc `community` (bài, phản hồi) và `expert` (hồ sơ), đều gọi `can(guest, …)`. `DurableEventSink` thuộc `lifecycle`.

**Cây thư mục khung:** `src/app/` (trang, API), `src/modules/<mô-đun>/{index.ts,types.ts,service.ts,db/}`, `src/shared/` (kiểu chung, cấu hình, ghi nhật ký), `src/fakes/` (nhà cung cấp AI giả, email giả, kho sự kiện JSONL), `tests/{unit,integration,boundaries,e2e}/`, `scripts/` (kiểm tra khởi động).

## Cách chạy và kiểm thử
Lệnh thật đã có trong `AGENTS.md` → Commands (khung cục bộ, dòng Proven); mô tả dưới đây giải thích mục đích từng lệnh.
- **SETUP (dự kiến):** cài phụ thuộc bằng npm (`npm run setup`), tạo `.env` từ `.env.example`, PostgreSQL 16 cục bộ (hoặc Docker nếu có), chạy migration và nạp dữ liệu giả.
- **RUN (dự kiến):** chạy ứng dụng và worker ở chế độ phát triển, mở `http://localhost:3000`.
- **TEST (dự kiến):** chạy toàn bộ kiểm thử tự động với PostgreSQL 16 thật (cục bộ hoặc Docker) nhưng nhà cung cấp AI và email giả lập, không cần khóa thật.
- **BUILD (dự kiến):** build sản xuất bằng Next.js, cộng kiểm tra kiểu và lint.
- Công cụ theo loại kiểm thử:
  | Loại | Công cụ | Dùng để |
  |---|---|---|
  | Đơn vị | Vitest | calc (vector chuẩn), cổng chính sách, máy trạng thái, quy tắc ghi chú, tính hạn |
  | Tích hợp | Vitest + PostgreSQL thật trong Docker | ràng buộc không trùng lịch, giữ chỗ lượt và ngân sách đồng thời (T-15, T-16), phát lại nhật ký sự kiện bền vững ngoài CSDL (ST-04b..g), quét lược đồ so với danh mục ngoại lệ |
  | API | Vitest gọi trực tiếp các route | quyền theo ma trận, đầu vào sai |
  | Trình duyệt, đầu cuối | Playwright (khung điện thoại và máy tính) | hành trình lõi, T-13, T-13b, trạng thái rỗng, lỗi, thiếu quyền |
  | Hiệu năng | Lighthouse CI + `web-vitals` | CON-10, T-22 |
  | Truy cập | axe-core qua Playwright | tương phản, nhãn, bàn phím |
  | Bảo mật | quét phụ thuộc, quét bí mật, kiểm thử ST-01..13 và ST-04b..g, ST-14 | security.md |
  | Đánh giá AI | Bộ 50 ca + chấm tay (không tự động) | ai-and-calc.md mục 4.4 |

## Điều có chủ ý để ngoài
CSDL vector riêng, đồ thị tri thức, nhiều mô hình và định tuyến, dịch vụ tách rời, ứng dụng điện thoại, thanh toán, nhắc lịch tự động, trò chuyện thời gian thực, tải tệp, tổng hợp đa lĩnh vực tự động, công cụ giám sát trả phí, hệ nhà Placidus và Koch trong pilot, hệ tọa độ sao (sidereal).

## Điều kiện chung đã đáp ứng như thế nào
| Điều kiện | Cách đáp ứng trong thiết kế |
|---|---|
| CON-01 | Web mobile-first, không cài đặt; ux.md mục 8 |
| CON-02 | Toàn bộ chuỗi giao diện tiếng Việt; từ khóa chuẩn ở ux.md mục 8; font hỗ trợ đủ dấu |
| CON-03 | Mặc định riêng tư, `can()` chặn mặc định, ma trận data.md mục 6; không nội dung nào tự thành Internet (dữ liệu cũ ánh xạ thành hẹp hơn, data.md 4.5) |
| CON-04 | Xóa tối thiểu hóa, `purge` nội bộ ≤ N+23 (bản sao cuối ≤ 30 ngày), sao lưu 7 ngày và khôi phục bằng nhật ký sự kiện bền vững ngoài CSDL (D-05, data.md 8.1); danh mục ngoại lệ data.md mục 9 (chờ PO) |
| CON-05 | Giữ chỗ lượt trong giao dịch, `request_id` duy nhất, giờ Việt Nam (ai-and-calc.md mục 2) |
| CON-06 | Phương án chi phí thấp nhất ở delivery.md mục 1; dự toán chờ PO đồng ý |
| CON-07 | Dự báo cập nhật 128 ngày công (160 sau dự phòng) cho hai kỹ sư hệ số 1,5 là khoảng 10,67 tuần, **vượt** khoảng 9–10 tuần; mốc gốc 111 giữ để so sánh; không cam kết ngày ra mắt (delivery.md mục 3) |
| CON-08 | Hệ thống thiết kế, kiểm thử với 3 người (nhóm 11) |
| CON-09 | Chỉ `kb_item` đã duyệt loại chính thức hoặc chuyên gia làm căn cứ; nhãn "Ý kiến cộng đồng" |
| CON-10 | Phép đo ở delivery.md mục 6.2 |
| CON-11 | Vai trò quản trị không có quyền đọc bảng riêng, kể cả bài "Chỉ mình tôi"; ST-03 |
| CON-12 | Ngữ cảnh tối thiểu có ngân sách token; chỉ nhà cung cấp đạt điều khoản nhận dữ liệu thật |
| CON-13 | Ô tự khai bắt buộc, chặn đăng ký, không gọi là xác minh |
| CON-14 | Cổng giữ chỗ ngân sách theo nhóm 35 + 15, cảnh báo 50/75/90% |
| CON-15 | Ba loại báo lỗi tách nhau; tra cứu, lịch sử, hỗ trợ không gọi mô hình |
| CON-16 | Lớp `LlmProvider`; chưa chốt nhà cung cấp |
| CON-17 | Sự kiện chỉ giá trị liệt kê (delivery.md mục 6.1) |

## Câu hỏi còn mở
Sau rà soát độc lập R-01 (24 phát hiện), các Blocker và Major đã được sửa trong tài liệu và chờ kiểm lại độc lập (`spec-review re-check`); chưa có phát hiện nào được coi là đóng cho đến khi kiểm lại. Câu hỏi buộc phải trả lời trước khi dựng khung cục bộ bằng dữ liệu giả: không còn. Còn lại là các **điều kiện trước dữ liệu thật hoặc pilot** (không chặn khung): duyệt chi và chọn nơi chạy (D-02 B), nơi lưu nhật ký bền vững, rà pháp lý Việt Nam, điều khoản nhà cung cấp AI, chọn mô hình sau benchmark, bộ vector chuẩn và hai người tính mẫu Thần số học, chuyên môn tâm lý cho bộ an toàn, rà bảo mật độc lập, duyệt danh mục ngoại lệ dữ liệu, dự báo 128 ngày công vượt 9–10 tuần. Danh sách và người nhận việc ở `design/traceability.md` mục 4.

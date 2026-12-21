# Thiết kế dữ liệu — CAT

**Trạng thái:** Bản nháp (đã sửa theo CH-01 và phản hồi Design vòng 1) · **Thuộc:** `docs/design.md` mục "Dữ liệu" · **Dựa trên:** requirements.md bản 3.2 (Đã duyệt), D-05
**Phạm vi:** DT-05 (danh mục ngoại lệ, xóa, thu hồi, phiên bản) và phần dữ liệu của Design. Mọi tên bảng viết tiếng Anh (quy tắc mã), mô tả tiếng Việt. Chưa có dữ liệu thật; mọi ví dụ là dữ liệu giả.

## 1. Mô hình miền
Sáu cụm dữ liệu, mỗi cụm có một mô-đun sở hữu (chỉ mô-đun đó được ghi; mô-đun khác đọc qua hàm của nó):
| Cụm | Mô-đun sở hữu | Nội dung | Mặc định ai thấy |
|---|---|---|---|
| Danh tính và quyền | `identity` (gồm đồng ý) | tài khoản, vai trò, đồng ý theo mục đích, xác nhận 18 tuổi, phiên bản chính sách | Chủ tài khoản |
| Hồ sơ bộ môn | `profile` (ghi cả `chart_input` và `chart_result`); `calc` chỉ cung cấp hàm thuần tính toán | dữ liệu đầu vào có phiên bản, kết quả tính | Chủ tài khoản |
| Nội dung của tôi | `profile` (ghi chú, Tâm sự), `ai` | ghi chú, nhật ký Tâm sự, phiên và tin nhắn AI | Chủ tài khoản |
| Cộng đồng | `community` | bài, phản hồi, báo cáo, quyền dùng lại | Công khai hoặc chủ bài |
| Dịch vụ chuyên gia | `expert`, `booking` | hồ sơ, gói, khung giờ, lịch hẹn, bàn giao | Hai bên, trong phạm vi quyền |
| Tri thức và vận hành | `kb`, `ops` | tài liệu và đoạn đã duyệt, khoảng trống tri thức, hạn mức, chi phí, sự kiện đo, nhật ký kiểm toán | Quản trị theo CON-11 |

```mermaid
erDiagram
  USER ||--o{ CONSENT_GRANT : cap
  USER ||--o{ CHART_INPUT : nhap
  CHART_INPUT ||--|| CHART_RESULT : tinh_ra
  USER ||--o{ NOTE : viet
  NOTE ||--o{ NOTE_QUOTE : chua
  NOTE_QUOTE }o--|| SOURCE_REF : tro_toi
  USER ||--o{ JOURNAL_ENTRY : ghi
  USER ||--o{ AI_SESSION : mo
  AI_SESSION ||--o{ AI_MESSAGE : co
  AI_MESSAGE ||--o{ AI_CONTEXT_ITEM : dung
  USER ||--o{ POST : dang
  POST ||--o{ REPLY : co
  REPLY ||--o| SHARE_PERMISSION : quyen_dung_lai
  USER ||--o| EXPERT_PROFILE : la
  EXPERT_PROFILE ||--o{ SERVICE_PACKAGE : ban
  EXPERT_PROFILE ||--o{ AVAILABILITY_SLOT : dang
  USER ||--o{ BOOKING : dat
  BOOKING }o--|| SERVICE_PACKAGE : snapshot
  BOOKING ||--o{ BOOKING_STATUS_HISTORY : lich_su
  BOOKING ||--o| HANDOVER : nghia_vu
  HANDOVER ||--o{ HANDOVER_STATUS_HISTORY : lich_su
  BOOKING ||--o{ SESSION_SHARE_GRANT : chia_se
  KB_SOURCE ||--o{ KB_ITEM : co
  KB_ITEM ||--o{ KB_CHUNK : cat
  AI_CONTEXT_ITEM }o--o| KB_CHUNK : tham_chieu
  USER ||--o{ AI_USAGE : luot
  AI_USAGE ||--o{ AI_COST_LEDGER : chi_phi
```
`SOURCE_REF` là một con trỏ chung (loại + mã + phiên bản nguồn), không sao chép nội dung. Đây là cách thực hiện "không giữ bản sao độc lập của phần trích đã mất quyền" (REQ-23): bản trích hiển thị được **dựng lại từ nguồn mỗi lần mở**, không lưu nguyên văn trong ghi chú (xem 4.3).

## 2. Từ điển dữ liệu (các bảng chính, trường nghiệp vụ; trường kỹ thuật như `id`, `created_at`, `updated_at` có ở mọi bảng)
| Bảng | Trường chính | Ghi chú | Yêu cầu |
|---|---|---|---|
| `user` | email, role (user/expert/admin), status, is_internal, age_confirmed_at, policy_version_accepted, deleted_at | `is_internal` loại khỏi số liệu (Phụ lục A) | REQ-02, CON-13 |
| `consent_grant` | user_id, purpose, scope (loại dữ liệu, đối tượng cụ thể), recipient (AI / mã chuyên gia / cộng đồng / kho), granted_at, expires_at, revoked_at, text_version | Một dòng mỗi lần cấp; thu hồi chỉ ghi `revoked_at`; không sửa dòng cũ | REQ-45, 09 |
| `chart_input` | user_id, discipline, version_no, birth_datetime_local, birth_tz, birth_place_id, birth_name (Thần số), missing_fields, created_at, deleted_at | Mỗi lần sửa tạo dòng mới (REQ-41) | REQ-03, 21, 41 |
| `chart_result` | chart_input_id, engine_name, engine_version, method_text_version, payload (JSON kết quả), partial_flags | Tính lại tạo dòng mới; không sửa | REQ-22, 40 |
| `note` | user_id, own_text, source_discipline_tags, status | Chỉ lời tự viết nằm trong bảng này | REQ-06 |
| `note_quote` | note_id, source_ref (loại, id, phiên bản), author_id_snapshot, quoted_range, validity | Không lưu nguyên văn; `validity` tính lại | REQ-06, 23, 51 |
| `journal_entry` | user_id, body, deleted_at | Tâm sự; không bao giờ vào kho chung | REQ-32 |
| `ai_session` | user_id, kind (chat, bài, ghi chú), discipline_tags, summary_text, chart_input_ref | `summary_text` là bộ nhớ tóm tắt, cũng bị xóa theo phiên | REQ-37, 39 |
| `ai_message` | session_id, role, body, origin (gõ trực tiếp, từ ghi chú, từ Tâm sự), feedback (hữu ích/chưa) | | REQ-37, 46 |
| `ai_context_item` | message_id, source_kind, source_id, version | Ghi AI đã dùng nguồn nào để trả lời (REQ-37, CON-09) | REQ-37 |
| `ai_usage` | user_id, vn_date, request_id, state (reserved, charged, released), reserved_at, reserved_expires_at (việc nền quét `reserved` quá hạn 15 phút và trả lượt) | Một dòng mỗi yêu cầu; khóa duy nhất theo `request_id` để không trừ hai lần | CON-05 |
| `ai_cost_ledger` | call_id (duy nhất), request_id, call_no, state (reserved, settled, pending_reconciliation, released), reserved_usd, budget_group (chat, khac; "thử lại" thuộc nhóm chat), provider, model_alias, tokens_in, tokens_out, cached_tokens, cost_usd, purpose (chat, nền, thử lại), vn_month, reserved_expires_at | Chi phí thực tế, tách khỏi lượt | CON-14 |
| `post` | author_id, status (draft, published, hidden, deleted), **scope** (private, members, internet), scope_confirmed_at, scope_confirmed_text_version, scope_legacy_unknown, chart_result_ref, question_text, public_fields (danh sách trường được hiện cho khách) | Mặc định `members` khi tạo, `internet` phải chọn riêng từng bài; `private` không nhận phản hồi mới; xem trước đúng `public_fields` | REQ-04, 45 |
| `scope_history` | target_ref (bài hoặc phản hồi), from_scope, to_scope, actor, at, confirmed | Chỉ thêm; cần để biết phản hồi nào từng bị thu hẹp (phải xác nhận mới khi mở lại) | REQ-04, 05 |
| `reply` | post_id, author_id, author_role, body, status, **scope** (members, internet), scope_confirmed_at, was_narrowed | Phạm vi riêng, mặc định `members`; hiển thị cho người xem chỉ khi đủ quyền với **cả** bài và phản hồi; `was_narrowed` chặn tự đưa lại ra Internet | REQ-05 |
| `share_permission` | (target_type, target_id) trỏ tới `reply` (quyền trích là của tác giả phản hồi, REQ-51) hoặc `post` (bài của chính mình), quote_allowed, forward_allowed, kb_nominate_allowed | Mặc định cả ba là sai (REQ-51) | REQ-51, 45 |
| `helpful_vote` | target_ref (câu trả lời AI, bài kiến thức, phản hồi cộng đồng, buổi tư vấn), user_id, value (hữu ích, chưa hữu ích) | Mỗi người một phiếu cho mỗi đích; không tính phiếu cho nội dung do chính mình tạo (North Star) | REQ-46 |
| `report` | target_ref, reporter_id, reason, state, decision, reason_to_author | | REQ-17 |
| `expert_profile` | user_id, disciplines, experience, strengths, style, status (invited, pending, active, suspended) | Chỉ hiện khi `active` | REQ-12 |
| `service_package` | expert_id, name, discipline, scope, price_vnd, duration_min, mode, deliverable, delivery_hours | | REQ-42 |
| `availability_slot` | expert_id, start_at, end_at, state | | REQ-13 |
| `booking` | user_id, expert_id, period (khoảng thời gian), status, package_snapshot (giá, thời lượng, hình thức, hạn giao), meeting_url, marked_held_at, objection_deadline | Ràng buộc không giao nhau ở mức CSDL (mục 7.1) | REQ-13, 25, 50 |
| `booking_status_history` | booking_id, from, to, actor, reason, at | Chỉ thêm | REQ-13 |
| `handover` | booking_id, status, due_at, first_delivered_at, summary_text, chart_version_used, closed_reason, needs_action_since, late_flag | Tạo khi lịch "Đã diễn ra"; `late_flag` giữ vĩnh viễn | REQ-14, 50d |
| `handover_status_history` | handover_id, from, to, actor, reason, at | Chỉ thêm | REQ-14 |
| `session_share_grant` | booking_id, data_scope, granted_at, revoked_at, closed_at | Chuyên gia đọc dữ liệu qua dòng này | REQ-26 |
| `kb_source` | discipline, topic, school, origin, usage_right, owner | | REQ-16 |
| `kb_item` | code (mã bài ổn định, ví dụ `kb-001`, không đổi, không tái sử dụng), source_id, kind (chính thức, quan điểm chuyên gia, phản hồi cộng đồng, nội dung AI), discipline, title, body, status (nháp, đã duyệt, ngừng dùng, thu hồi), version (số nguyên tăng dần theo `code`; mỗi cặp `(code, version)` là một dòng; tối đa **một** dòng `đã duyệt` đang công bố cho mỗi `code`), reviewer, reviewed_at, updated_at (ngày của bản đang công bố), linked_post_id (mã chủ đề, chỉ là khóa, REQ-34) | Chỉ `đã duyệt` và loại chính thức/chuyên gia được AI dùng làm căn cứ. Bản nháp sửa sau là dòng `version+1` trạng thái `nháp`; duyệt nó thì dòng cũ thành `ngừng dùng` (vẫn tra được theo `(code, version)` cho trích dẫn) và dòng mới thành bản công bố. Thu hồi: không tra được | REQ-16, CON-09 |
| `kb_source_ref` | item_code, item_version, ord, name, locator (chương hoặc trang), source_version (bản hoặc ngày của nguồn), changed_after_review (cờ "nguồn đã thay đổi") | Ít nhất một dòng cho mỗi bản đã duyệt; nguồn "tra lại được" nghĩa là có đủ tên và locator và source_version | REQ-01, 16 |
| `kb_chunk` | item_id, item_version, text, tsv (chỉ mục tìm kiếm), embedding (để trống ở MVP) | Sinh lại khi đổi phiên bản | REQ-35 |
| `kb_gap` | topic, discipline, gap_kind, seen_count, status, note | Chỉ dữ liệu tổng hợp, không có cột nội dung hội thoại, không mã người dùng | REQ-47 |
| `notification_outbox` | event_type, recipient_id, dedupe_key, state, sent_at | `dedupe_key` duy nhất theo (sự kiện, người nhận) | REQ-27 |
| `analytics_event` | event_name, user_hash, role, vn_date, props_enum | Chỉ giá trị liệt kê, không văn bản tự do (CON-17) | REQ-30 |
| `audit_event` | actor_id, action, target_ref, at, ip_class | Không chứa nội dung riêng | mục 11 |
| `durable_event` (nhật ký **ngoài** CSDL, chỉ thêm) | seq, event_id, type (delete, revoke_consent, narrow_scope, lock_access (khóa quyền truy cập một nội dung hoặc một quan hệ chia sẻ), suspend_expert, restore_expert, moderate_hide (quản trị ẩn nội dung vi phạm), account_lock (khóa cả tài khoản), kb_revoke), params (đích mới của thu hẹp, nhóm dữ liệu và người nhận của thu hồi, lý do mã hóa; không nội dung), key_id, target_ref, confirmed_at, prev_hash, hash | Nguồn sự thật cho xóa, thu hồi, thu hẹp, khóa truy cập; chỉ mã, không nội dung; khóa HMAC; xem mục 8.1 | CON-04, REQ-18 |
| `durable_event_outbox` | event_id, type, params, created_in_tx_at, pushed_at | Dòng ý định ghi **trong cùng giao dịch** với thay đổi; việc nền đẩy sang `DurableEventSink`, thử lại tới khi thành công (R-01 #04) | CON-04 |
| `ai_budget_state` | budget_group (chat, khac), vn_month, reserved_usd, settled_usd, cap_usd | Khóa dòng khi giữ chỗ tiền (ai-and-calc 2) | CON-14 |
| `ai_user_grant` | user_id, vn_date, extra_quota, granted_by, reason | Cấp thêm lượt cho từng người (REQ-29, T-18) | REQ-29 |
| `deletion_ledger` | target_ref, requested_at, confirmed_at, purge_due_at, purged_at, applied_seq | **Bản sao trong CSDL** của `durable_event` cộng tiến độ xóa hẳn; bị lùi khi khôi phục nên không phải nguồn sự thật | CON-04 |
| `user` (bổ sung) | display_name (tên hiển thị công khai, không phải họ tên khai sinh) | Dùng trong `PublicPostView` | REQ-04 |
| (cột bổ sung) | `ai_session.summary_source_groups`, `reply.scope_legacy_unknown`, `reply.scope_confirmed_text_version` | Xem 4.5 và 8.1 | R-01 |
| `app_config` | key, value, changed_by | hạn mức ngày, trần ngân sách, ngưỡng cảnh báo | REQ-29, CON-14 |

## 3. Quyền sở hữu và nguồn sự thật
| Dữ liệu | Chủ sở hữu (về quyền) | Nơi ghi duy nhất | Ai khác đọc được |
|---|---|---|---|
| Dữ liệu lá số, kết quả | Người dùng | `profile` (ghi); `calc` chỉ tính | Chuyên gia (chỉ phần chia sẻ cho buổi), AI (khi có quyền) |
| Ghi chú (lời mình) | Người dùng | `profile` | Không ai |
| Phần trích | Tác giả nguồn (về quyền dùng lại), người lưu (về lời mình) | tính từ nguồn | theo REQ-51 |
| Bài và phản hồi theo phạm vi | Tác giả từng bài, từng phản hồi | `community` (phạm vi riêng từng dòng) | Theo mục 4.5 và 6 |
| Hồ sơ và gói chuyên gia đã công bố | Chuyên gia (nội dung), quản trị (bật, ngưng) | `expert` | Khách và thành viên khi `active` |
| Tổng kết đã bàn giao | Người dùng (bản trong tài khoản) | `booking` | Chuyên gia chỉ thấy trạng thái |
| Kho tri thức | Dự án | `kb` | AI, người đọc |
| Lịch hẹn (thông tin tối thiểu) | Hai bên | `booking` | Quản trị (REQ-50e) |

## 4. Vòng đời dữ liệu và phiên bản
### 4.1 Lá số và phiên bản (REQ-22, 33, 41)
Dữ liệu nhập đổi → dòng `chart_input` mới (v2) → tính ra `chart_result` mới → bản cũ **không bị ghi đè**. Mọi nơi dùng kết quả (phiên AI, ghi chú, tổng kết, bài đăng) giữ con trỏ `(chart_input_id, version)`; không tự chuyển sang phiên bản mới (REQ-41). Phiên chỉ Tâm sự không cần con trỏ. Phiên chuyên gia có nhãn nhiều lĩnh vực qua `discipline_tags`, không nhân bản kết quả (REQ-33). Bản cũ chịu cùng quy tắc xóa và thu hồi.
### 4.2 Kho tri thức (REQ-16)
`nháp → đã duyệt → ngừng dùng`; sửa nội dung đã duyệt tạo `version` mới ở trạng thái nháp, bản đã duyệt cũ vẫn phục vụ đến khi bản mới được duyệt. `thu hồi` ngay lập tức ngừng truy xuất (xóa khỏi chỉ mục trong cùng giao dịch). Các câu trả lời AI cũ giữ `ai_context_item` trỏ tới phiên bản đã dùng.
### 4.3 Phần trích dẫn trong ghi chú (REQ-23, 51)
Ghi chú lưu **con trỏ**, không lưu nguyên văn. Khi hiển thị hoặc gửi, hệ thống gọi hàm `resolve_quote()` kiểm tra: nguồn còn tồn tại, không bị ẩn hoặc xóa, tác giả chưa thu hồi, quyền trích còn, người gửi đang chọn gửi. Kết quả: `valid` (hiển thị và dùng), `source_updated` (hiển thị kèm "nguồn đã cập nhật", yêu cầu xem lại trước khi gửi), `unavailable` (ẩn, chặn mọi dùng lại, kể cả bản nháp cũ). Nhờ đó không còn bản sao nguyên văn để phải đi tìm xóa. Chính vì vậy cả bản nháp cũ bị chặn (T-10, T-20).
**Đã quyết (Q1, mục 12):** con trỏ có mã nguồn, phiên bản và phạm vi đoạn trích. `note_quote` lưu `source_version` và `quoted_range`; khi nguồn có phiên bản mới, `validity=source_updated`, người dùng phải xem lại trước khi gửi và hệ thống **không** tự thay lời đã chọn bằng nội dung mới. Quyền trích (`quote_allowed`) và quyền chuyển tiếp (`forward_allowed`) tách riêng, kiểm tra lại theo đích lúc gửi.
### 4.4 Chuyên gia và quyền đọc (REQ-26)
`session_share_grant` có `closed_at` đặt tự động khi `handover` chuyển "Đã bàn giao" hoặc "Kết thúc không bàn giao". Chuyên gia chỉ đọc qua dòng này; đóng hay thu hồi thì truy vấn sau đó trả rỗng ngay. Mở lại cần dòng mới, theo mục đích và thời hạn mới.

### 4.5 Phạm vi hiển thị và dữ liệu trả cho khách (CH-01, REQ-04, 05, 34, 45)
**Quy tắc hiển thị:** `thấy(người xem, bài, phản hồi)` = người xem đủ quyền theo `scope` của bài **và** theo `scope` của phản hồi **và** cả hai đang `published`. Khách chỉ đạt khi cả hai là `internet`. Chủ nội dung luôn xem được nội dung của mình trong hồ sơ riêng (trừ bị xóa theo REQ-18).
**Cách chặn ở máy chủ, không ở giao diện:**
- Có **hai bộ đường vào riêng**: `/public/*` (khách) chỉ gọi hàm trả về `PublicPostView` và `PublicReplyView`, là các kiểu dữ liệu chỉ liệt kê trường được phép (tên hiển thị, câu hỏi, phần lá số đã chọn, nội dung phản hồi `internet`); họ tên khai sinh, ngày, giờ, nơi sinh **không có trong kiểu** nên không thể lọt ra HTML, API, metadata hay ảnh chia sẻ (VIS-05). Đường vào thành viên dùng `can()`.
- **Số đếm và đoạn xem trước** (số phản hồi, "2 phản hồi", trích dẫn, mô tả liên kết) tính **sau** khi lọc theo phạm vi của người xem; khách không bao giờ thấy số đếm gộp cả phản hồi thành viên.
- **Chỉ mục tìm kiếm công khai** là một bảng và chỉ mục tách riêng, chỉ chứa dòng `internet` và `published`; **pilot không có tìm kiếm trong Cộng đồng** (Yêu cầu chỉ có tìm chuyên gia, REQ-11); "chỉ mục công khai" nghĩa là tập VIEW `public_*` và sơ đồ liên kết cho công cụ tìm kiếm bên ngoài, không phải chức năng tìm kiếm của CAT. Khi thu hẹp, hủy, ẩn, xóa: dòng bị xóa khỏi chỉ mục công khai **trong cùng giao dịch**.
- **Bộ nhớ đệm do CAT kiểm soát:** phản hồi cho khách có thể cache ngắn (**chỉ khi bật sau pilot; pilot không cache**, xem bổ sung R-01 bên dưới) kèm thẻ theo mã bài; thu hẹp hoặc xóa gửi lệnh hủy theo thẻ và `Cache-Control: no-store` cho mọi đường vào thành viên; không cache chung dữ liệu có cookie phiên.
- **Công cụ tìm kiếm bên ngoài:** chỉ trang `internet` có thẻ cho phép lập chỉ mục; mọi trang khác `noindex`. Khi thu hẹp, trả "không khả dụng" ngay (mã 404, giống hệt mọi trường hợp, xem bổ sung R-01), nên công cụ bên ngoài loại dần; CAT không thu hồi được bản sao bên ngoài (đã cảnh báo lúc đăng).
- **Liên kết từ Khám phá:** `kb_item.linked_post_id` được kiểm tra lại mỗi lần hiển thị: nút chỉ hiện khi chủ đề còn `published` và đủ phạm vi cho người xem; chủ đề thành viên với khách hiện nút "Đăng nhập để tham gia"; sau đăng nhập hệ thống kiểm tra lại rồi mới chuyển (VIS-02).
**Mở rộng, thu hẹp:** mở rộng bài ra Internet ghi `scope_history` sau bước xem trước và xác nhận; phản hồi cũ giữ phạm vi `members` trừ khi chính tác giả phản hồi mở rộng (người đó tự xác nhận khi mở lại bài của mình; **không** có email xác nhận mới ngoài REQ-27, bỏ ý này). Thu hẹp ghi sự kiện bền vững (mục 8.1), có hiệu lực ngay; phản hồi nào từng bị thu hẹp được đánh dấu `was_narrowed` và khi bài mở lại ra Internet thì **không** tự theo, cần xác nhận mới của tác giả phản hồi.
**Bổ sung R-01 (#08..#11, #21, #22):**
- *Một cổng, hai lớp:* `/public/*` cũng gọi `can(guest, đọc, tài nguyên)`; hàm này là nơi duy nhất quyết định, nên phép quét "truy vấn không qua `can()`" không có ngoại lệ. Lớp thứ hai ở CSDL: vai trò CSDL **chỉ đọc** cho đường khách, chỉ được `SELECT` các VIEW `public_post`, `public_reply`, `public_expert` (đã lọc `scope='internet' AND status='published' AND NOT scope_legacy_unknown`, và với phản hồi thêm điều kiện bài `internet`); ràng buộc CHECK: `scope='internet'` kéo theo `scope_confirmed_at IS NOT NULL`.
- *Thu hẹp bài là một giao dịch lan xuống phản hồi:* đặt phản hồi `internet` thành `members`, `was_narrowed=true`, ghi `scope_history` từng phản hồi, xóa khỏi chỉ mục công khai, khóa dòng bài (`SELECT … FOR UPDATE`) để tranh chấp đồng thời (tác giả phản hồi vừa xác nhận Internet khi chủ bài thu hẹp) luôn thắng theo hướng **hẹp hơn**. Không ghi được `reply.scope='internet'` khi bài chưa `internet` (CHECK/trigger). Bảng `reply` có thêm `scope_legacy_unknown` và `scope_confirmed_text_version` (VIS-07 áp dụng cho phản hồi).
- *Bộ nhớ đệm:* **pilot không cache nội dung khách** (100 người, không cần); `Cache-Control: no-store` cho cả đường khách; nếu sau này bật cache thì phải có: hủy qua hộp đi có thử lại, kiểm tra lại `scope` ở thời điểm phục vụ, thẻ theo bài, chuyên gia, bài Khám phá, và ca kiểm thử lỗi hủy. Khóa cache câu trả lời AI (ai-and-calc 3.1) gồm phiên bản kho và bị hủy theo `kb_item` khi thu hồi hoặc ngừng dùng.
- *Sửa nội dung đã công khai:* sửa `question_text`, `public_fields` hoặc nội dung phản hồi của mục đang `internet` đưa mục về `members` cho đến khi tác giả xem trước và xác nhận lại (S-17, S-18, S-29).
- *Không phân biệt qua phản hồi:* khách nhận **404 giống hệt nhau** cho bài không tồn tại, đã xóa, riêng tư, hoặc Thành viên không có liên kết từ Khám phá; ngoại lệ duy nhất là chủ đề Thành viên có liên kết từ Khám phá (tường đăng nhập, S-27, REQ-34). Bot xem trước liên kết nhận tiêu đề chung và `noindex`. Mã bài là UUID ngẫu nhiên, không tuần tự, **không bao giờ tái sử dụng**.
**Dữ liệu cũ (VIS-07):** khi nhập dữ liệu có cột cũ tên `public`, ánh xạ thành `members`, không bao giờ `internet`; dữ liệu không rõ quyền gắn `scope_legacy_unknown` và bị chặn với mọi người trừ chủ cho đến khi xác định. Khung hiện tại chưa có dữ liệu cũ nên đây là quy tắc cho di chuyển sau này.
**Hồ sơ chuyên gia với khách:** `PublicExpertView` chỉ gồm giới thiệu, kinh nghiệm, thế mạnh, phong cách, gói, giá, thời lượng; **không có** email, điện thoại, lịch, liên kết họp, khách hàng. Chỉ khi `status=active`; ngưng thì dòng biến khỏi chỉ mục công khai ngay và không nhận lịch mới (VIS-06).

## 5. Quyền theo mục đích và thu hồi (REQ-45, 09, 51)
Năm mục đích độc lập (mục đích đầu tách hai mức, chọn riêng cho từng bài và từng phản hồi, không lưu làm mặc định): `PUBLIC_COMMUNITY` (`members` hoặc `internet`), `AI_PERSONALIZE`, `SHARE_EXPERT`, `CROSS_DOMAIN`, `KB_CONTRIBUTE`. Mỗi lần cấp lưu: dữ liệu nào, ai nhận, hạn, cách thu hồi, hệ quả khi thu hồi (đúng ba dòng cho hộp quyền ở giao diện).
| Mục đích | Phạm vi dữ liệu | Người nhận | Hạn mặc định | Khi thu hồi |
|---|---|---|---|---|
| Công khai cộng đồng | Các trường người dùng chọn ở bước xem trước | Cộng đồng | Đến khi gỡ bài | Bài về "Chỉ mình tôi", ngừng hiển thị cho người khác; phần đã trích bởi người khác ngừng dùng (REQ-23) |
| Dùng cho AI | Nhóm dữ liệu (ngày giờ sinh, tên khai sinh, lá số, ghi chú, lịch sử, Tâm sự) bật riêng từng nhóm | Nhà cung cấp AI qua cổng AI | Đến khi thu hồi | Từ lần gọi sau không đưa nhóm đó vào ngữ cảnh; tóm tắt phiên chứa nhóm đó bị sinh lại hoặc xóa |
| Chia sẻ chuyên gia | Phần chọn cho một buổi | Một chuyên gia | Đến bàn giao hoặc thu hồi | Chuyên gia ngừng truy cập ngay; chưa bàn giao thì chỉ giao phần còn đủ căn cứ (REQ-26) |
| Đối chiếu giữa lĩnh vực | Hai kết quả được chọn | Tổng quan | Đến khi thu hồi | Tổng quan ẩn phần đối chiếu |
| Đóng góp kho tri thức | Bài cộng đồng cụ thể | Quản trị (đề cử, REQ-48, P1) | Đến khi thu hồi | Rút khỏi danh sách đề cử; **hoãn ở pilot (REQ-48, Q2): mục đích này và `kb_nominate_allowed` bị ẩn, không có nút chết**; quyền sở hữu nội dung sau biên tập **không** mặc định thuộc CAT, chờ quyết định khi REQ-48 được làm |
Thu hồi **không** xóa dữ liệu; xóa là việc riêng (CON-04, ba việc tách riêng).

## 6. Ma trận phân quyền
✔ = được, ✖ = không, ◐ = có điều kiện ghi ở cuối bảng. "Chủ" = người sở hữu dữ liệu.
| Tài nguyên | Khách | Người dùng (chủ) | Người dùng khác | Chuyên gia | Quản trị | AI (qua cổng) |
|---|---|---|---|---|---|---|
| Bài Khám phá, kho đã duyệt | Đọc | Đọc; hỏi AI | Đọc | Đọc | Quản lý | Đọc (căn cứ) |
| Lá số, dữ liệu sinh | ✖ | Toàn quyền | ✖ | ◐1 | ✖ | ◐2 |
| Ghi chú, Tâm sự, lịch sử AI | ✖ | Toàn quyền | ✖ | ◐1 (chỉ phần chọn gửi) | ✖ | ◐2 |
| Bài và phản hồi phạm vi Internet | Đọc (qua `/public/*`, trường rút gọn) | Toàn quyền với của mình | Đọc, trả lời | Đọc, trả lời có nhãn | Ẩn, xóa, khóa (REQ-17); chỉ **đọc** khi nội dung đã bị báo cáo hoặc đang trong hàng chờ kiểm duyệt (CON-11), không duyệt tự do | ◐3 |
| Bài và phản hồi phạm vi Thành viên CAT | ✖ (đòi đăng nhập, không lộ nội dung, số đếm, đoạn xem trước) | Toàn quyền với của mình | Đọc, trả lời | Đọc, trả lời có nhãn | Ẩn, xóa, khóa; chỉ đọc khi đã bị báo cáo hoặc trong hàng chờ kiểm duyệt (CON-11) | ◐3 |
| Bài "Chỉ mình tôi" và bản nháp | ✖ | Toàn quyền | ✖ | ✖ | ✖ (CON-11) | ◐2 |
| Lịch hẹn | ✖ | Hai bên | ✖ | Hai bên | Chỉ thông tin tối thiểu (REQ-50e) | ✖ |
| Tổng kết đã bàn giao | ✖ | Xem, lưu, hỏi, xóa | ✖ | Nộp trước hạn; sau bàn giao chỉ thấy trạng thái | ✖ | ◐2 |
| Hồ sơ và gói chuyên gia (trường đã công bố) | Đọc nếu `active` | Đọc nếu `active`; đặt lịch | Đọc nếu `active` | Sửa của mình | Bật, ngưng | ✖ |
| Email, điện thoại riêng, lịch, liên kết họp, khách hàng của chuyên gia | ✖ | Chỉ lịch và liên kết của buổi mình đặt | ✖ | Của mình | Lịch tối thiểu (REQ-50e) | ✖ |
| Hạn mức, chi phí, số liệu tổng hợp | ✖ | Xem số lượt của mình | ✖ | ✖ | Quản lý | ✖ |
| Danh sách khoảng trống tri thức | ✖ | ✖ | ✖ | ✖ | Nhập và xem (dữ liệu tổng hợp) | ✖ |
◐1: chỉ khi có `session_share_grant` còn hiệu lực cho buổi đó. ◐2: chỉ khi có `consent_grant` AI đúng nhóm dữ liệu và người dùng chọn gửi phần cụ thể. ◐3: chỉ khi tác giả cho phép trích và người gửi chọn gửi.
**Cài đặt:** một hàm duy nhất `can(actor, action, resource, purpose)` ở lớp chính sách; mọi API và mọi lần dựng ngữ cảnh AI gọi nó; kiểm thử bảng này từng ô (T-14, T-20 và các ca mới).

## 7. Máy trạng thái
### 7.1 Lịch hẹn (REQ-13, 44, 50)
Tám trạng thái. Không cho hai khoảng thời gian giao nhau khi xác nhận: ràng buộc loại trừ ở mức CSDL trên (`expert_id`, `period`) và (`user_id`, `period`), áp dụng cho tập trạng thái **giữ chỗ** = Đã xác nhận, Đã diễn ra, Cần kiểm tra (R-01 #12); lịch liền kề hợp lệ vì khoảng thời gian nửa mở `[bắt đầu, kết thúc)` (T-01 đến T-03).
```mermaid
stateDiagram-v2
  [*] --> ChoXacNhan
  ChoXacNhan --> DaXacNhan: chuyên gia xác nhận (không trùng)
  ChoXacNhan --> DaTuChoi: chuyên gia từ chối
  ChoXacNhan --> DaHuy: một bên hủy, hoặc hệ thống khi quá giờ bắt đầu
  DaXacNhan --> DaHuy: một bên hủy
  DaXacNhan --> DaDienRa: chuyên gia đánh dấu
  DaXacNhan --> KhongDienRa: quản trị ghi nhận vắng mặt
  DaDienRa --> CanKiemTra: người dùng phản đối trong 7 ngày
  CanKiemTra --> DaDienRa: kết luận đã diễn ra
  CanKiemTra --> KhongDienRa: kết luận không diễn ra, có căn cứ vắng mặt
  CanKiemTra --> DaHuy: kết luận không diễn ra, lý do khác (bắt buộc ghi lý do)
  ChoXacNhan --> CanXuLy: chuyên gia bị ngưng
  DaXacNhan --> CanXuLy: chuyên gia bị ngưng
  CanXuLy --> DaHuy: quản trị điều phối hủy
  CanXuLy --> ChoXacNhan: khôi phục, người dùng đồng ý, lịch trước đó là Chờ xác nhận (chuyên gia phải xác nhận lại)
  CanXuLy --> CanKiemTra: khôi phục nhưng lịch đã quá giờ bắt đầu
  CanXuLy --> DaXacNhan: khôi phục, người dùng đồng ý, lịch trước đó là Đã xác nhận và đã kiểm tra lại không trùng cả hai bên
```
Tên đầy đủ: ChoXacNhan = Chờ xác nhận; DaXacNhan = Đã xác nhận; DaTuChoi = Đã từ chối; DaHuy = Đã hủy; DaDienRa = Đã diễn ra; KhongDienRa = Không diễn ra do vắng mặt; CanKiemTra = Cần kiểm tra; CanXuLy = Cần xử lý. **Nhánh khôi phục:** nhớ trạng thái trước khi ngưng qua `booking_status_history`. Lịch trước đó "Chờ xác nhận" quay về "Chờ xác nhận" và vẫn phải do chuyên gia xác nhận (không tự thành Đã xác nhận). Lịch trước đó "Đã xác nhận" chỉ quay về "Đã xác nhận" sau khi **kiểm tra lại không trùng** cả với lịch khác của chuyên gia lẫn của người dùng (ràng buộc không giao nhau chạy lại); nếu xung đột thì giữ "Cần xử lý" cho quản trị điều phối. Khôi phục không tự mở lại quyền dữ liệu: cần `session_share_grant` mới theo yêu cầu mới của người dùng. **Bổ sung R-01 (#12):** (a) khung giờ của lịch "Cần xử lý" không được giữ; khi khôi phục về "Đã xác nhận" ràng buộc chạy lại, và lịch đã quá giờ bắt đầu thì **không** quay về "Đã xác nhận" mà chuyển "Cần kiểm tra" cho quản trị (cạnh `CanXuLy --> CanKiemTra`); vì khung giờ lúc đó có thể đã bị lịch khác chiếm, ràng buộc loại trừ chỉ tính lịch **hiện đang giữ chỗ**, và nếu vào "Cần kiểm tra" gây trùng thì giữ "Cần xử lý" cho quản trị điều phối; (b) việc nền `booking_overdue`: "Chờ xác nhận" quá giờ bắt đầu mà chưa ai trả lời thì thành "Đã hủy" (lý do hệ thống, báo hai bên); "Đã xác nhận" quá giờ kết thúc 24 giờ mà chưa ai đánh dấu thì vào hàng chờ quản trị (không tự kết luận); (c) "Cần kiểm tra" có hạn xử lý 7 ngày, quá hạn nhắc quản trị và giữ nguyên, không tự đổi; (d) "Cần xử lý" của lịch cũng có mốc 48 giờ `needs_action_since` như bàn giao, quá mốc thì vào hàng chờ quản trị. **Nhánh Q3:** "Cần kiểm tra" kết luận không diễn ra thì "Không diễn ra do vắng mặt" chỉ khi có căn cứ vắng mặt, lý do khác thì "Đã hủy" kèm lý do; chưa đủ căn cứ giữ "Cần kiểm tra"; nghĩa vụ bàn giao còn mở sang "Không áp dụng", bản đã giao và lịch sử được bảo toàn. "Đổi lịch" = hủy rồi đặt lại. Phiên "Đã diễn ra" **không** đi vào "Cần xử lý" khi chuyên gia bị ngưng (REQ-50d).
### 7.2 Bàn giao (REQ-14, 26, 50d)
```mermaid
stateDiagram-v2
  [*] --> ChuaBanGiao: lịch chuyển Đã diễn ra
  ChuaBanGiao --> DaBanGiao: chuyên gia gửi tổng kết
  ChuaBanGiao --> QuaHan: qua hạn giao
  QuaHan --> DaBanGiao: giao muộn, vẫn tính trễ
  ChuaBanGiao --> KetThucKhong: thiếu căn cứ, người dùng chọn kết thúc
  QuaHan --> KetThucKhong: như trên
  ChuaBanGiao --> CanXuLy: chuyên gia bị ngưng
  QuaHan --> CanXuLy: chuyên gia bị ngưng
  CanXuLy --> ChuaBanGiao: khôi phục và người dùng đồng ý, giữ hạn gốc
  CanXuLy --> QuaHan: như trên nếu đã quá hạn gốc
  CanXuLy --> KetThucKhong: người dùng từ chối hoặc quá 48 giờ
  ChuaBanGiao --> KhongApDung: lịch được kết luận không diễn ra (Q3)
  QuaHan --> KhongApDung: như trên
  CanXuLy --> KhongApDung: quản trị hủy lịch
```
(Lịch "Cần kiểm tra" được kết luận không diễn ra thì bàn giao có nghĩa vụ còn mở thành Không áp dụng, đi theo cạnh `ChuaBanGiao/QuaHan/CanXuLy --> KhongApDung`; **Quyết định (R-01 #13):** hàng `handover` chỉ tồn tại từ lúc lịch "Đã diễn ra"; với lịch bị từ chối, hủy hoặc không diễn ra **không có hàng** và "Không áp dụng" là giá trị suy ra từ trạng thái lịch (T-05, T-07 kiểm giá trị suy ra này). Nếu bản tổng kết đã `DaBanGiao` rồi lịch mới được kết luận không diễn ra: bản đã giao và trạng thái bàn giao giữ nguyên, lịch mang lý do kết luận, không tính vào Service Quality của chuyên gia; tên đầy đủ: KhongApDung = Không áp dụng, KetThucKhong = Kết thúc không bàn giao.) Trạng thái cuối cùng giữ nguyên: Đã bàn giao, Kết thúc không bàn giao, Không áp dụng. **Giao muộn:** `Quá hạn → Đã bàn giao` được phép khi chuyên gia **chưa bị ngưng** và còn quyền (REQ-26); hạn gốc và `late_flag` giữ nguyên (vẫn tính trễ ở Service Quality). Với chuyên gia đang bị ngưng, đường này đóng; chỉ đi qua "Cần xử lý" rồi "Chưa bàn giao/Quá hạn" sau khôi phục và người dùng đồng ý. `late_flag` đặt khi giao sau hạn gốc và không bao giờ bị xóa. Hạn giao = giờ kết thúc lịch đã xác nhận cuối cùng + `delivery_hours` của gói đã chốt (REQ-14). Mốc 48 giờ của "Cần xử lý" đặt một lần ở `needs_action_since`, không đặt lại khi ngưng lần nữa.
### 7.3 Kho tri thức và tài khoản
`availability_slot.state`: `free → held` (khi người dùng gửi yêu cầu, "Chờ xác nhận"; nhiều yêu cầu cùng khung được phép, chỉ yêu cầu được xác nhận đầu tiên thắng) → `booked` (Đã xác nhận); về `free` khi hủy, từ chối, hết hạn (R-01 #24).
`kb_item`: nháp → đã duyệt → ngừng dùng; đã duyệt → thu hồi (đảo ngược không được; tạo bản mới). `expert_profile`: đã mời → chờ bật → hoạt động ⇄ tạm ngưng. `user`: chưa xác nhận email → hoạt động → bị khóa → đã xóa.

## 8. Xóa dữ liệu, giữ lại và thu hồi (CON-04, REQ-18)
**Cách làm (D-05):**
1. Người dùng xác nhận xóa → trong **một giao dịch** CSDL: đặt `deleted_at`, ghi dòng ý định `durable_event_outbox` (mục 8.1) và ghi `deletion_ledger` (bản theo dõi tiến độ, không phải nguồn sự thật). Từ lúc này `can()` trả "không" cho mọi truy cập, chỉ mục tìm kiếm của dòng đó bị xóa ngay trong giao dịch, tóm tắt AI chứa nó bị đánh dấu sinh lại. Đây là "ngừng hiển thị và ngừng dùng ngay".
2. Việc nền `purge` xóa hẳn dữ liệu gốc, dữ liệu liên quan, bộ nhớ AI, dữ liệu trung gian, ảnh chụp tạm; hoàn tất sớm nhất có thể và **không quá 30 ngày**; đặt `purged_at`.
3. **Sao lưu:** gói sao lưu hằng ngày hết hạn sau 7 ngày (RS-01), nhỏ hơn 30 ngày. Khi phải khôi phục, **bắt buộc** phát lại nhật ký sự kiện bền vững ngoài CSDL (mục 8.1) trước khi mở lại cho người dùng. **Sổ xóa nằm trong cùng CSDL không đủ** vì bị lùi cùng bản phục hồi.
4. **Bên đã nhận dữ liệu** (nhà cung cấp AI, chuyên gia): ba việc tách riêng. Với nhà cung cấp AI: chỉ gửi những gì CON-12 cho phép và dùng nhà cung cấp có thời hạn lưu ngắn hoặc không lưu (RS-01); hệ thống không cam kết xóa được bản nằm ngoài quyền kiểm soát. Với chuyên gia: quyền đọc đóng ngay; bản tổng kết đã giao nằm trong tài khoản người dùng nên xóa theo người dùng; chuyên gia không giữ bản sao vô thời hạn (REQ-14).
5. **Xóa bài A có phản hồi B và ghi chú C (REQ-18, T-09):** `post.status = deleted` → luồng ẩn với công chúng; B hiện cho tác giả B chỉ phần tự viết trong hồ sơ riêng; mọi `note_quote` trỏ tới A hoặc B thành `unavailable`; không có đường nào dựng lại A (email, AI, hồ sơ, tổng hợp đều đi qua `can()`).
6. **Xóa tài khoản (T-11):** xóa mọi dòng của chủ tài khoản; với `booking` đã có hai bên, các trường định danh, liên kết họp, ghi chú, tổng kết bị xóa; còn lại dòng vận hành đã ẩn danh thật (mã băm một chiều có muối bị hủy, thời gian làm tròn đến giờ, không tên) **chỉ nếu PO duyệt ngoại lệ ở mục 9**; nếu không duyệt thì xóa cả dòng. "Chỉ ẩn tên" không được coi là ẩn danh.
### 8.1 Nguồn bền vững cho xóa và thu hồi, khôi phục và đối soát (D-05)
**Nguồn:** mọi xóa đã xác nhận, thu hồi quyền, thu hẹp phạm vi, khóa truy cập, ngưng hoặc khôi phục chuyên gia tạo một sự kiện `durable_event` có số thứ tự tăng dần, `prev_hash` và `hash` (chuỗi băm có khóa HMAC), chỉ chứa mã đích và loại, không nội dung. Sự kiện được ghi vào một **kho chỉ-thêm độc lập với CSDL chính** qua giao diện `DurableEventSink`. Khung cục bộ dùng tệp JSONL chỉ-thêm ngoài thư mục dữ liệu CSDL. Pilot cần một nơi thật (ví dụ vùng lưu trữ có khóa không-xóa, hoặc một CSDL nhỏ tách riêng) **chưa chọn, chưa chi, chờ D-02 B**; chưa có nơi thì pilot dữ liệu thật không bắt đầu.
**Thứ tự ghi (sửa theo R-01 #04):** (1) giao dịch CSDL đặt trạng thái ẩn **và** ghi dòng ý định `durable_event_outbox` cùng giao dịch; (2) việc nền đẩy sự kiện sang kho bền vững, thử lại tới khi thành công (khóa theo `event_id`, lũy đẳng); (3) chỉ khi (2) thành công mới báo "đã xác nhận" và đánh dấu `pushed_at`. Nếu tiến trình chết giữa (1) và (2), dòng ý định vẫn còn trong CSDL nên việc nền đẩy tiếp sau khi chạy lại. **Cửa sổ rủi ro còn lại, nói thẳng:** CSDL mất đúng khoảng giữa (1) và (2) khi chưa đẩy được thì thay đổi của người dùng không còn dấu vết ở đâu: sau khôi phục nội dung có thể hiện lại dù đã ẩn một thời gian ngắn. Giảm nhẹ: việc đẩy chạy mỗi vài giây và là việc ưu tiên; người dùng thấy "đang xử lý" (chưa cam kết) đến khi (3) xong; ghi nhận là rủi ro dư, đo độ trễ đẩy khi diễn tập. Với hành động có tác hại cao (thu hồi quyền AI, khóa) có thể chọn ghi kho trước khi cam kết (ghi-trước) khi nơi lưu thật được chọn.
**Đối soát và mốc độc lập (R-01 #05):** CSDL lưu `last_applied_seq`; kho bền vững lưu số thứ tự cuối và băm cuối. Để phát hiện cắt đuôi nhật ký (đuôi mất trong 24 giờ cuối sau mốc ngày là **rủi ro dư**, nêu thẳng), mỗi ngày việc nền gửi `seq` cuối và băm cuối tới **một nơi thứ ba** (email của quản trị và bản lưu ngoài nền tảng); khi khôi phục so với mốc này. Khóa HMAC có `key_id` trong từng sự kiện, có bản lưu ngoài nền tảng (do PO giữ) và quy trình xoay khóa (xác minh chuỗi qua nhiều khóa); mở cách ly ngoại lệ chỉ khi PO ký xác nhận bằng văn bản (break-glass, ghi lại). Giữ nhật ký 13 tháng dùng **điểm neo kiểm tra** (checkpoint băm ký) để cắt sự kiện cũ mà chuỗi vẫn xác minh được. **Bước thêm sau phát lại (R-01 #06, #07):** (g) phát lại `suspend_expert` là chạy lại lệnh nghiệp vụ lũy đẳng, dựng lại hệ quả lịch và bàn giao "Cần xử lý" với `needs_action_since` lấy từ `confirmed_at` gốc, không gửi lại email đã gửi (khử trùng theo `event_id`); (h) đối soát `ai_usage` và `ai_cost_ledger` với báo cáo sử dụng của nhà cung cấp cho khoảng 08:00–11:00, ghi bù chi phí thật vào sổ trước khi mở lại (nếu không bù được thì coi ngân sách tháng đó đã hết); (i) mỗi loại việc nền có quy tắc: email giao dịch đã gửi thì **bỏ** (không gửi lại), tóm tắt AI thì **hủy và sinh lại**, việc đề cử thì bỏ; `ai_session.summary_source_groups` ghi nhóm dữ liệu nguồn để loại đúng tóm tắt; (j) xả toàn bộ bộ nhớ đệm và dựng lại chỉ mục. Hành động **mở rộng** quyền sau 08:00 không có trong nhật ký nên bị mất: chủ ý theo hướng an toàn (đóng khi lỗi), người dùng phải làm lại. **Quy trình khôi phục** (delivery.md mục 7): (a) khôi phục vào môi trường cách ly, worker tắt, hàng đợi việc bị đóng băng; (b) đọc kho bền vững; kiểm tra chuỗi băm liền mạch và `seq` cuối không nhỏ hơn mốc đã biết; **nếu kho không đọc được, băm sai hoặc có khoảng trống thì giữ cách ly, không mở lại**; (c) phát lại mọi sự kiện có `seq > last_applied_seq` theo kiểu **lũy đẳng** (áp dụng hai lần cho cùng kết quả, khóa theo `event_id`); (d) dựng lại chỉ mục tìm kiếm công khai và nội bộ từ trạng thái sau phát lại; hủy mọi việc nền đang chờ tạo trước thời điểm phục hồi (email, tóm tắt AI, đề cử), việc nào cần sẽ được sinh lại từ trạng thái đúng; loại các tóm tắt AI chứa nhóm dữ liệu đã thu hồi; (e) đối soát đếm bằng 0 cho các đích đã xóa; (f) mới mở lại. Email cũ đã gửi: liên kết luôn kiểm tra lại quyền khi mở (REQ-27) nên không lộ; dữ liệu đã gửi tới nhà cung cấp AI nằm ngoài khả năng thu hồi (CON-04, ba việc tách riêng).
**Mô phỏng bắt buộc (sẽ thành kiểm thử tích hợp, hiện CHƯA CHẠY):** sao lưu lúc 08:00; lúc 10:00 người dùng xóa bài A và thu hồi quyền AI cho nhóm ghi chú, một chuyên gia bị ngưng; lúc 11:00 mất CSDL; khôi phục bản 08:00. Kỳ vọng sau quy trình: A không còn hiển thị ở mọi nơi (danh sách, tìm kiếm, API khách, bộ nhớ đệm, trích dẫn, ngữ cảnh AI), AI không dùng nhóm ghi chú, chuyên gia vẫn bị khóa, hàng đợi không còn việc cũ; chạy phát lại lần hai cho cùng kết quả; chèn một sự kiện giả với băm sai thì giữ cách ly.
**Thời hạn 30 ngày (sửa theo R-01 #03):** ngày xác nhận xóa là N. Bản sao lưu vẫn chứa dữ liệu cho tới lúc `purge` xong và thêm 7 ngày, nên **ngày cuối còn bản sao = `purged_at` + 7**, không phải N+7. Để thỏa CON-04 (tối đa 30 ngày) đặt hạn `purge` nội bộ **≤ N+23**: `purge_due_at = N+23`, và việc nền cảnh báo quản trị khi `purge_due_at` bị quá; khi đó bản sao cuối hết hạn muộn nhất N+30. Mọi bản xuất tay hoặc môi trường phục hồi hủy trong 7 ngày kể từ lúc tạo. Dữ liệu "sống lại" sau khôi phục (đã ẩn nhưng chưa `purge`) vẫn có `purge_due_at` gốc, nên các bản sao lưu mới tạo sau khôi phục có thể chứa nó quá N+30; vì vậy sau khôi phục chạy `purge` ngay cho mọi mục đã quá hạn hoặc sắp tới hạn. Nhà cung cấp thật sự xóa bản sao theo hạn: **chưa xác minh**, cần diễn tập.
**Thu hồi và xóa phiên AI (T-10):** xóa phiên → xóa tin nhắn, tóm tắt, `ai_context_item`; phần trích ghi chú trỏ tới phiên đó thành `unavailable`.

## 9. Danh mục ngoại lệ dữ liệu (DT-05, CON-04) — đề xuất trình PO
**Mặc định: không giữ gì.** Bảng này liệt kê mọi nơi dữ liệu có thể nằm và đề xuất thời hạn; dòng nào là **ứng viên ngoại lệ** thì chỉ có hiệu lực nếu PO duyệt riêng sau rà pháp lý. Phê duyệt bước lập danh mục **không** tự phê duyệt ngoại lệ. Chưa đáp ứng thì chỉ dùng dữ liệu giả.
| # | Loại dữ liệu | Mục đích | Căn cứ | Trường cụ thể | Bên lưu | Ai đọc | Thời hạn đề xuất | Cách xóa | Bằng chứng kiểm tra | Ngoại lệ? |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Dữ liệu sinh, lá số, phiên bản | Tính và hiển thị | Đồng ý khi đăng ký và dùng | Mục 2 `chart_input/result` | CSDL chính | Chủ; AI, chuyên gia khi có quyền | Đến khi xóa | `purge` ≤ 30 ngày | Kiểm thử T-11 và bảng đếm bằng 0 sau purge | Không |
| 2 | Ghi chú, Tâm sự, phiên và tin nhắn AI, tóm tắt | Chức năng lõi | Đồng ý | `note`, `journal_entry`, `ai_*` | CSDL chính | Chủ | Đến khi xóa | `purge` | T-10 | Không |
| 3 | Bài và phản hồi (ba phạm vi) | Cộng đồng | Đồng ý theo phạm vi, xác nhận riêng cho Internet | `post`, `reply`, `scope_history` | CSDL chính | Theo phạm vi (mục 4.5) | Đến khi xóa | `purge`; tác giả B xem phần tự viết | T-09 | Không |
| 4 | Tổng kết đã bàn giao | Giá trị cho người dùng | REQ-14 | `handover.summary_text` | CSDL chính | Chủ; chuyên gia chỉ thấy trạng thái | Đến khi người dùng xóa | `purge` | T-23 | Không |
| 5 | Bản sao lưu CSDL | Khôi phục sự cố | Bắt buộc vận hành | Toàn CSDL | Nhà cung cấp CSDL | Không ai (chỉ khôi phục) | 7 ngày | Hết hạn tự động + phát lại `durable_event` (mục 8.1) | Mô phỏng 08:00/10:00/11:00 và diễn tập khôi phục | **Ứng viên** (không xóa được từng dòng) |
| 6 | Nội dung gửi tới nhà cung cấp AI | Tạo câu trả lời | Đồng ý "dùng cho AI" | Phần ngữ cảnh tối thiểu của một lần gọi | Nhà cung cấp AI | Nhà cung cấp theo điều khoản | Theo điều khoản nhà cung cấp đã chọn (0–30 ngày, RS-01) | Không tự xóa được; chọn nhà cung cấp lưu ngắn nhất, không huấn luyện | Rà điều khoản bằng văn bản trước khi dùng dữ liệu thật | **Ứng viên**, **cần rà pháp lý** (chuyển ra nước ngoài) |
| 7 | Nhật ký chi phí AI (`ai_cost_ledger`) | Theo dõi tiền, ngân sách | Bắt buộc vận hành CON-14 | Mã yêu cầu, số token, USD, mô hình; **không** có nội dung | CSDL chính | Quản trị | 13 tháng, mã người dùng bị cắt sau khi xóa tài khoản | Cắt liên kết người dùng; giữ số tổng | Kiểm tra không còn `user_id` | **Ứng viên** (số liệu ẩn danh thật) |
| 8 | Sự kiện đo lường (`analytics_event`) | Phụ lục A | CON-17, đồng ý chính sách | Tên sự kiện, ngày, vai trò, mã băm | CSDL chính | Quản trị (tổng hợp) | 13 tháng; khi xóa tài khoản xóa mã băm | Xóa theo mã băm | Truy vấn đếm theo mã băm = 0 | **Ứng viên** |
| 9 | Nhật ký bảo mật (đăng nhập, quyền, thao tác quản trị) `audit_event` | Điều tra sự cố | Bảo mật thực sự cần thiết | Mã, hành động, thời gian, lớp IP rút gọn; **không** nội dung | CSDL chính | Quản trị cấp cao | 12 tháng | Xóa theo hạn | Việc nền kiểm tra hạn | **Ứng viên** |
| 10 | Dòng lịch vận hành đã ẩn danh | Số liệu KPI lịch sử (Service Quality) | Số liệu vận hành | Thời điểm làm tròn giờ, trạng thái, nhãn gói, cờ trễ; không tên, không liên kết họp, không ghi chú | CSDL chính | Quản trị | 13 tháng | Xóa theo hạn | Kiểm tra không có trường định danh | **Ứng viên** (cần PO duyệt, và ẩn danh thật) |
| 11 | Nhật ký sự kiện bền vững `durable_event` (ngoài CSDL) và bản sao `deletion_ledger` | Chứng minh đã xóa, phát lại sau khôi phục | Nghĩa vụ chứng minh | Mã đích, loại, thời điểm, băm; **không** nội dung | Kho chỉ-thêm ngoài CSDL (chưa chọn) | Quản trị cấp cao | 13 tháng sau `purged_at` | Xóa theo hạn | Việc nền | **Ứng viên** |
| 16 | Chỉ mục công khai và bộ nhớ đệm do CAT kiểm soát | Phục vụ khách nhanh | Phạm vi Internet do tác giả chọn | Chỉ trường của `PublicPostView`; không trường sinh | CSDL chính, bộ nhớ đệm ứng dụng | Khách (qua trang) | Pilot không cache nội dung khách; chỉ mục (VIEW) theo vòng đời bài | Xóa khỏi chỉ mục cùng giao dịch; nếu bật cache sau pilot thì hủy theo thẻ qua hộp đi có thử lại | VIS-01, VIS-04, VIS-05 | Không (không phải bản sao độc lập, không lưu thêm dữ liệu) |
| 12 | Nhật ký lỗi ứng dụng | Sửa lỗi | Vận hành | Mã lỗi, đường dẫn dạng mẫu, mã yêu cầu; được lọc để **không** chứa nội dung, email, tên | Dịch vụ nhật ký (chọn sau) | Kỹ sư | 30 ngày | Xóa theo hạn | Bộ lọc có kiểm thử | Không (không chứa dữ liệu cá nhân nếu lọc đúng) |
| 13 | Nhật ký của dịch vụ email | Gửi và kiểm tra gửi | Vận hành | Địa chỉ email người nhận, tiêu đề chung, thời điểm | Nhà cung cấp email | Nhà cung cấp, kỹ sư | Theo điều khoản nhà cung cấp (chưa xác minh) | Yêu cầu xóa theo địa chỉ | Chưa có | **Ứng viên**, chưa xác minh |
| 14 | Hồ sơ chuyên gia, gói, đường dẫn họp | Dịch vụ | Đồng ý của chuyên gia | `expert_profile`, `service_package` | CSDL chính | Công chúng (hồ sơ), hai bên (liên kết họp) | Đến khi chuyên gia hoặc quản trị xóa | `purge` | Kiểm thử | Không |
| 15 | Danh sách khoảng trống tri thức (`kb_gap`) | Cải thiện kho | REQ-47 | Chủ đề, bộ môn, loại, số lần, trạng thái | CSDL chính | Quản trị | Đến khi quản trị xóa | Xóa dòng | Kiểm tra không có cột nội dung, không mã người dùng | Không (không phải dữ liệu cá nhân) |
Dữ liệu không nằm trong danh mục này thì **không được tồn tại**. Bài kiểm tra: một kiểm thử tự động quét lược đồ CSDL và nhật ký, so với danh mục này (thêm cột hoặc bảng ngoài danh mục thì kiểm thử đỏ).

### Quy tắc ánh xạ bảng → dòng danh mục (R-01 N-10)
Bảng ở mục 2 thuộc dòng danh mục như sau; kiểm thử quét lược đồ dùng bảng này: `user`, `consent_grant`, `report`, `app_config` → dòng 9 (nhật ký bảo mật) và dòng 1 (tài khoản thuộc dữ liệu cốt lõi, xóa theo REQ-18); `chart_input`, `chart_result` → dòng 1; `note`, `note_quote`, `journal_entry`, `ai_*` → dòng 2; `post`, `reply`, `scope_history`, `share_permission`, `helpful_vote` → dòng 3; `handover` → dòng 4; `booking`, `booking_status_history`, `availability_slot`, `session_share_grant` → dòng 14 và dòng 10 (bản ẩn danh); `kb_source`, `kb_item`, `kb_chunk`, `kb_gap` → dòng 15 và kho tri thức (nội dung đã duyệt, không dữ liệu cá nhân); `notification_outbox` → dòng 13; `durable_event_outbox`, `ai_budget_state`, `ai_user_grant` → dòng 17. Bảng không có trong ánh xạ này thì kiểm thử đỏ.
### Bổ sung danh mục sau R-01 (#18, N-03)
| # | Loại dữ liệu | Mục đích | Trường cụ thể | Bên lưu | Ai đọc | Thời hạn đề xuất | Cách xóa | Kiểm tra |
|---|---|---|---|---|---|---|---|---|
| 17 | Hộp đi sự kiện bền vững `durable_event_outbox`, `ai_budget_state`, `ai_user_grant` | Đẩy sự kiện, giữ chỗ tiền, cấp thêm lượt | Mã, loại, tham số (không nội dung), số tiền, mã người dùng | CSDL chính | Quản trị (tổng hợp) | outbox: xóa sau khi đã đẩy 30 ngày; ngân sách: 13 tháng; cấp lượt: 13 tháng | Cắt liên kết người dùng khi xóa tài khoản | Quét lược đồ: không cột nội dung |
| 18 | Bộ đếm giới hạn tốc độ (đăng ký, đăng nhập) | Chống lạm dụng | Mã băm có muối của lớp địa chỉ mạng, thời điểm, số lần | CSDL hoặc bộ nhớ ứng dụng | Không ai | 24 giờ | Hết hạn tự động | Kiểm tra không lưu địa chỉ đầy đủ |
| 19 | Số đo hiệu năng web (web-vitals) | Phụ lục A, hiệu năng | Tên số đo, giá trị, ngày; không đường dẫn có tham số, không mã người dùng | `analytics_event` (dòng 8) | Quản trị (tổng hợp) | 13 tháng | Như dòng 8 | Quét lược đồ |
**Cột bổ sung đã vào từ điển dữ liệu mục 2:** `ai_session.summary_source_groups` (nhóm dữ liệu nguồn của tóm tắt), `reply.scope_legacy_unknown`, `reply.scope_confirmed_text_version`, `user.display_name`.
**Tham chiếu đa hình (#24):** `share_permission.post_or_reply_id` và `scope_history.target_ref` gồm cặp `(target_type, target_id)` với ràng buộc CHECK `target_type ∈ {post, reply}` và trigger kiểm tồn tại; không có khóa ngoại cứng. Quyền trích dẫn là của **tác giả phản hồi** (REQ-51), nên `share_permission` gắn với `reply`, không với `post`.

## 10. Phiên bản của chính sách, quyền và văn bản
`consent_grant.text_version` ghi văn bản đồng ý mà người dùng đã thấy; đổi văn bản tạo phiên bản mới và yêu cầu đồng ý lại cho mục đích bị ảnh hưởng. `user.policy_version_accepted` tương tự. Phiên bản lời nhắc AI và quy tắc an toàn ở `ai-and-calc.md` mục 4.

## 11. Dấu vết kiểm toán (Audit Trail)
Chỉ ghi sự kiện, không ghi nội dung: đăng nhập và thất bại, đổi mật khẩu, cấp và thu hồi quyền, mở dữ liệu của người dùng bởi chuyên gia (ai, buổi nào, lúc nào), mọi thao tác quản trị (mời, bật, ngưng, ẩn, xóa, khóa, xử lý lịch, cấp lượt, đổi hạn mức), xóa và hoàn tất purge, thay đổi phiên bản kho tri thức, thay đổi cấu hình ngân sách. `audit_event` chỉ thêm, không sửa, người dùng thường không đọc được; lớp ứng dụng không có quyền xóa bảng này.

## 12. Điểm làm rõ (đã được chủ dự án trả lời, CH-01)
- **Q1 (đã quyết):** phần trích dẫn là con trỏ có mã nguồn, phiên bản và phạm vi đoạn trích; nguồn đổi thì báo và cho xem lại trước khi gửi, không tự thay lời đã chọn; mất quyền thì bỏ trích dẫn, giữ phần tự viết hợp lệ; quyền trích khác quyền chuyển tiếp, kiểm tra lại theo đích lúc gửi. Vì chỉ giữ con trỏ và phiên bản nên khi nguồn sửa, hiển thị bản đã chọn hoặc cảnh báo theo thiết kế ở 4.3; không tự thay bằng bản mới.
- **Q2 (đã quyết):** hoãn REQ-48 khỏi pilot; khi mở lại phải có căn cứ sử dụng, truy vết nguồn, quy tắc thu hồi, và không mặc định CAT có toàn quyền sau biên tập.
- **Q3 (đã quyết):** xem mục 7.1, nhánh Q3.

## 13. Bản nháp CH-02: kết quả theo phương pháp (chưa duyệt)
`chart_result` bổ sung: `result_code` (mã riêng, ví dụ `cr-000123`, không dùng lại), `method_id` (ví dụ `astro.whole_sign`, `astro.equal`, `numerology.pythagoras`), `options` (JSON: hoàng đạo, hệ nhà), `completeness` (full, partial_time, partial_place, date_only, name_only), `indicator_status` (từng chỉ số: certain, uncertain, not_computed), `chart_input_id`, `engine_version`, `rules_version`. Một `chart_input` có thể có nhiều `chart_result` khác phương pháp. Nâng cấp bộ tính không sửa dòng cũ.
Mọi tham chiếu dùng kết quả (`post.chart_result_ref`, ghi chú, `ai_session`, `handover`, `share_permission`) lưu `result_code`, **không** lưu mã đầu vào; không có tác vụ nền chuyển tham chiếu sang bản mới. Xóa một `chart_result` chỉ xóa bản đó và các tham chiếu của nó; trước khi xóa `chart_input`, hiện danh sách bản phụ thuộc. `birth_*` và tên khai sinh chỉ nằm ở `chart_input`; ảnh, HTML, API công khai chỉ nhận trường người dùng đã chọn chia sẻ.

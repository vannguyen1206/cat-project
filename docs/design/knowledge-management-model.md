# Knowledge Management Model (đề xuất nghiệp vụ, vòng 8)

**Bản nháp, 2026-12-21.** Không phải bản đã duyệt. Baseline = REQ/CON, CH-01, F-01 bản 3 và Design hiện có. Phần "đề xuất" chờ PO qua CH-05; phần "hoãn" không thuộc pilot. Không chọn nhà cung cấp, không tạo tài khoản/site/dịch vụ, không viết giải pháp kỹ thuật. Mọi ví dụ là dữ liệu giả (SRC-DEMO, K-DEMO).

**Định hướng vận hành (sơ đồ PO, `assets/dinh-huong-van-hanh-tri-thuc.png`):** AI luận giải → Đánh giá chất lượng → Khoảng trống kiến thức → NotebookLM/Agent nghiên cứu (nhận thêm nguồn từ SharePoint/Drive) → CAT Admin Workspace (biên tập và kiểm duyệt) → CAT Knowledge Base (tri thức chính thức) → quay lại AI luận giải.
```mermaid
flowchart LR
  AI["AI luận giải"] --> Q["Đánh giá chất lượng"] --> G["Khoảng trống kiến thức"] --> R["Nghiên cứu (Agent/NotebookLM)"]
  V["Nguồn tài liệu (kho tài liệu có quản lý)"] --> R
  R --> W["CAT Admin Workspace: biên tập, kiểm duyệt"] --> K["CAT Knowledge Base: tri thức chính thức"] --> AI
```
Ràng buộc nghiệp vụ lên vòng này: khoảng trống nhập **tay** từ dữ liệu tổng hợp (REQ-47), không quét chat/Tâm sự; kết quả nghiên cứu là **nháp**; chỉ Knowledge Base của CAT là nguồn sự thật cho Khám phá và AI; không đề cử cộng đồng (REQ-48 hoãn).

## 1. Nơi lưu, chủ sở hữu, nguồn sự thật
| Tầng | Đối tượng | Nơi đề xuất | Nguồn sự thật / nguyên tắc | Pilot |
|---|---|---|---|---|
| Source Vault | tài liệu nguồn được phép lưu | kho tài liệu riêng của CAT có quản lý phiên bản (SharePoint nếu **đã có** quyền/licence; nếu chưa: thư mục dự án có quản lý) | chỉ lưu bản được phép; nếu chỉ được tham chiếu thì lưu vị trí và bằng chứng; **không trộn tài liệu EAERA** | Có (thư mục) |
| Source Register | danh mục nguồn, quyền theo mục đích | bảng theo dõi giai đoạn nghiên cứu → khu quản trị CAT (S-41) | một nơi có thẩm quyền cập nhật từng loại thông tin | Có (bảng) |
| Research Workspace | báo cáo, ứng viên, quan hệ, câu hỏi | NotebookLM/Agent, chỉ nhập tài liệu được phép | kết quả = **nháp**; không là xác nhận hay duyệt; **không phụ thuộc** khi người dùng hỏi CAT | Thủ công |
| Candidate & Review | nháp, kết quả rà, bằng chứng | khu quản trị CAT (S-41) hoặc tệp có phiên bản theo mẫu chung | **một** nguồn trạng thái phê duyệt (CAT); việc ngoài phải ghi về hồ sơ chính thức | Có |
| Master Knowledge Base | nguồn, đơn vị, phiên bản, quyền khai thác | kho CAT (Design: kb_source, kb_item, kb_chunk, kb_gap; chưa duyệt giải pháp mới) | nguồn sự thật về phiên bản tri thức và quyền khai thác hiện hành | Có |
| Knowledge Retrieval | lớp truy xuất (F-06) | CAT | chỉ đơn vị đã duyệt, tương thích, đủ quyền; chỉ mục là **dữ liệu phát sinh**, không có quyền/vòng duyệt riêng | Có |
| Personal Knowledge | lá số, kết quả, ghi chú, Tâm sự, phiên AI, tổng kết | hồ sơ CAT | tách khỏi kho chung; quyền theo mục đích; không dùng để làm giàu kho | Có |
| Quality & Improvement | ca kiểm, đáp án đối chứng, khoảng trống, đánh giá tổng hợp | tệp có phiên bản (Bộ 01/02) → khu quản trị | không lưu thông tin riêng của khách | Có |

**So sánh A/B/C** (chi phí, quyền truy cập, metadata/phiên bản, bản quyền, xuất/di chuyển, tích hợp, công vận hành; **chưa xác minh license, giá, hạn mức của tài khoản thật**, chỉ nêu câu hỏi cần trả lời):
| Tiêu chí | A: SharePoint + NotebookLM + kho CAT | B: thư mục/Drive có quản lý + AI nghiên cứu + kho CAT | C: tất cả trong CAT |
|---|---|---|---|
| Chi phí tăng thêm | phụ thuộc licence M365/Google hiện có: **chưa biết** | thấp nếu dùng sẵn | công xây UI nguồn/tài liệu: cao nhất |
| Ai truy cập | phân quyền site; cần thư viện **riêng CAT** | phân quyền thư mục | theo vai CAT |
| Metadata/phiên bản | có phiên bản tài liệu (cần xác minh cấu hình) | thủ công/nhật ký | tự quản |
| Bản quyền/quyền dữ liệu | cần kiểm điều khoản NotebookLM với tài liệu nhập | như A | một chỗ |
| Xuất/di chuyển | tương đối dễ (tệp) | dễ | dữ liệu CAT |
| Tích hợp | đồng bộ trực tiếp: **hoãn** | không | không cần |
| Công vận hành | trung bình | thấp | cao |
Câu hỏi cần trả lời trước khi chọn: có licence/site riêng cho CAT chưa; điều khoản dữ liệu của công cụ nghiên cứu; ai là chủ sở hữu thư viện; hạn mức. **Mặc định đề xuất (chi phí thấp, không mua gì):** B cho pilot (thư mục dự án có quản lý + nghiên cứu thủ công), kho CAT là nguồn sự thật; chuyển tri thức đã duyệt vào CAT theo gói có phiên bản, danh mục đối soát do PO kiểm soát. Không đồng bộ trực tiếp; không đưa prompt/nhật ký người dùng vào công cụ nghiên cứu; không dùng thư viện công ty làm kho CAT. Dev đánh giá lưu trữ, bảo mật, tích hợp.

## 2. Đối tượng và quan hệ (Data Dictionary nghiệp vụ)
| Đối tượng | Trường tối thiểu | Quan hệ | Baseline / đề xuất |
|---|---|---|---|
| Source / Source Version | ID ổn định, phiên bản, URL/vị trí, tác giả, ngày, quyền theo mục đích, bằng chứng, trạng thái, người xác minh | một nguồn nhiều phiên bản; nhiều đơn vị dùng chung | baseline (kb_source) + quyền theo mục đích [đề xuất] |
| Knowledge Unit / Version | ID, tên, bộ môn/chủ đề, loại, nội dung ngắn đủ độc lập, phương pháp/Chung, điều kiện áp dụng, giới hạn, nhóm A/B/C, trạng thái, người nhập/duyệt, version | nhiều phiên bản; dùng trong nhiều bài/quy tắc/câu trả lời | baseline (kb_item) + nhóm [đề xuất] |
| Source Evidence | nguồn+phiên bản, vị trí dẫn chứng, luận điểm hỗ trợ, mức phù hợp, quyền | nhiều–nhiều giữa luận điểm và nguồn | **mới (metadata)** |
| Classification / Method | bộ môn, chủ đề, khái niệm, trường phái/quy ước, phạm vi, phiên bản, tương thích | tách: dữ kiện tính, quy ước, diễn giải truyền thống, tâm lý có bằng chứng, biên tập CAT, quan điểm chuyên gia | baseline phần bộ môn/loại; phương pháp [CH-02] |
| Knowledge Relationship | hai đầu, loại, chiều, bối cảnh/phương pháp, căn cứ, version, tình trạng xác minh | liên kết khái niệm, đối chiếu mâu thuẫn; "liên quan" ≠ nguyên nhân | **mới (seed/metadata)** |
| Interpretation Rule / Version | ID, phương pháp, ý định, kết quả tính cần dùng, điều kiện đủ/thiếu, căn cứ, góc nhìn, ngoại lệ, giới hạn, câu hỏi gợi mở, test | một quy tắc nhiều đơn vị; khác công thức F-08; AI không tự tính lá số | **mới (seed)**; Rule Builder hoãn |
| Published Article / Version | bài Khám phá, nội dung biên tập, nguồn, người duyệt, ngày | một bài nhiều đơn vị và ngược lại | baseline F-01 (giữ nguyên) |
| Candidate / Review Task | ứng viên, nguồn phát sinh, người phụ trách, version, tiêu chí, kết luận, bằng chứng | đề xuất, biên tập, xác nhận, duyệt tách vai; review áp đúng version | **mới ở mức bộ lọc** |
| Release / Change Record | danh mục nội dung+version, phạm vi quyền, thời điểm, quyết định, tác động, người duyệt | pilot = nhật ký duyệt | nhật ký (baseline) |
| Test / Evidence / Gap | test ID, đầu vào, kỳ vọng, nguồn đáp án, version, trạng thái; gap chủ đề không PII | tái kiểm khi nguồn/quy tắc đổi | baseline REQ-47 + Bộ 01/02 |
| AI Answer / Reference | phiên, phương pháp, tham chiếu căn cứ đã dùng, giới hạn ngữ cảnh | dữ liệu cá nhân; không vào kho chung | baseline (ai_context_item) |

Quan hệ: THUỘC (bộ môn/chủ đề/phương pháp), LÀ THÀNH PHẦN CỦA, LIÊN QUAN, BỔ SUNG, KHÁC BIỆT/MÂU THUẪN THEO PHƯƠNG PHÁP, ÁP DỤNG KHI, KHÔNG ÁP DỤNG KHI, CÓ CĂN CỨ TỪ, ĐƯỢC DÙNG BỞI, THAY THẾ. Mỗi quan hệ nêu chiều, điều kiện, tham chiếu bản cụ thể; cùng nhãn ≠ cùng phương pháp; hai bài cùng một nguồn ≠ hai xác minh độc lập; không hòa trộn phương pháp; lượt hữu ích không là chuẩn đúng.
```mermaid
flowchart TD
  S["Nguồn và phiên bản"] --> E["Căn cứ theo luận điểm"] --> K["Đơn vị tri thức"]
  K --> R["Quan hệ và quy tắc luận giải"]
  K --> A["Bài Khám phá"]
  R --> Q["AI trả lời"]
  L["Kết quả tính F-08 và quyền sử dụng"] --> Q --> H["Phiên trao đổi riêng"]
```
**Ví dụ giả:** SRC-DEMO-01:v1 và SRC-DEMO-02:v2 là hai tài liệu luận giải biểu tượng; K-DEMO-MOON, K-DEMO-AQUARIUS, K-DEMO-HOUSE7 là ba đơn vị độc lập (nháp); RULE-DEMO-01 nối chúng cho chủ đề quan hệ theo một phương pháp, điều kiện đủ dữ liệu nhà, **không kết luận hai người còn yêu nhau**. Đổi hệ nhà → vị trí theo nhà đổi → quy tắc áp theo bản lá số đã chọn; không dùng nguồn Whole Sign áp cho Equal; thiếu giờ không đoán nhà.

## 2b. Chốt Review 09: lưu trữ pilot và quan hệ nghiệp vụ (hướng để soạn, chưa duyệt văn bản)

Sơ đồ PO: `assets/so-do-luu-tru-tri-thuc.png` (Kho tài liệu nguồn → NotebookLM/Agent nghiên cứu → CAT Admin Workspace → CAT Knowledge Base → Khám phá và AI luận giải → đánh giá chất lượng và khoảng trống, quay lại nghiên cứu chỉ bằng dữ liệu tổng hợp được phép).

**Lưu trữ pilot: hướng B** trong bảng so sánh mục 1 (thư mục/kho tài liệu có quản lý riêng của CAT + nghiên cứu thủ công bằng Agent/NotebookLM nếu đủ quyền + Knowledge Base của CAT). SharePoint chỉ khi CAT đã có môi trường riêng được phép, sau khi xác minh điều kiện và chi phí. **Không dùng kho công ty mặc định; không đăng ký dịch vụ mới; không đồng bộ tự động; NotebookLM không là kho chạy của CAT.** Dev mới chọn giải pháp lưu trữ, cơ sở dữ liệu, API, bảo mật, nhập/xuất.

| Nơi/đối tượng | Trách nhiệm và nguồn dữ liệu có thẩm quyền |
|---|---|
| Kho tài liệu gốc | bản và phiên bản được phép lưu; nguồn chỉ tham chiếu thì giữ định danh, vị trí, chứng cứ; admin không cần mở công cụ nghiên cứu để vận hành CAT |
| Danh mục nguồn CAT | chủ sở hữu, bản, quyền theo mục đích (thêm: nơi lưu bản gốc và xử lý nghiên cứu ngoài CAT, F-07 ĐK 28), hạn, người xác nhận, phụ thuộc; giai đoạn chuẩn bị có thể là tệp, khi chuyển sang CAT phải đối soát và chốt một nơi cập nhật quyền hiện hành |
| Workspace nghiên cứu | Agent đề xuất luận điểm, quan hệ, câu hỏi, nháp, dẫn vị trí; không là nguồn xác nhận cuối, không tự công bố |
| Knowledge Base CAT | nguồn sự thật về bản tri thức được phép khai thác, nhãn, quyền, trạng thái duyệt; Khám phá và AI cùng kiểm một căn cứ và quyền hiện hành |
| Hồ sơ riêng | lá số, ghi chú, Tâm sự, tư vấn, phiên AI: không vào workspace nghiên cứu, seed, gap, benchmark hay KB chung |
| Bộ kiểm và backlog gap | ca giả, đáp án đối chứng, gap tổng hợp không nhận diện; REQ-47 nhập tay; REQ-48 hoãn |

**Quan hệ nghiệp vụ (không phải lược đồ kỹ thuật):**
- Source ID → Source Version → Source Evidence (luận điểm, vị trí trong nguồn, mức hỗ trợ, quyền) → Knowledge Unit Version. Một nguồn hỗ trợ nhiều đơn vị; một luận điểm có thể cần nhiều nguồn; tài liệu chép lại từ một nguồn khác **không** tính là xác minh độc lập.
- Knowledge Unit Version → điều kiện áp dụng, ngoại lệ, phương pháp, giới hạn → bài Khám phá hoặc căn cứ AI. "Liên quan", "bổ sung", "mâu thuẫn theo phương pháp" không là quan hệ nhân quả, không tự suy diễn thành kết luận thực tế.
- **Published Article Version** là cách trình bày; **Knowledge Unit Version** là nội dung đủ nghĩa, có căn cứ, dùng riêng được. MVP có thể **1:1**; mô hình đích có thể 1:N/N:M; nếu chưa hỗ trợ thì ca đó ghi ngoài phạm vi, không báo đạt. Truy từ luận điểm tới căn cứ và từ nguồn tới nơi phụ thuộc là bắt buộc.
- **Interpretation Rule Version** là quy ước/điều kiện luận giải có nguồn và giới hạn, **không** là công thức thiên văn hay phép tính F-08 và AI không tự tính lại. Chỉ mô tả metadata đơn giản: phương pháp, dữ liệu tối thiểu, trường hợp thiếu, không áp dụng, nguồn tương thích. Không Rule Builder hay tự thực thi đồ thị trong pilot.
- Bằng chứng xác nhận chuyên môn gắn đúng phiên bản và phạm vi (không chỉ tên người). Đổi nội dung, phương pháp, nguồn căn cứ hay quyền thì xác định tác động; không nâng quyền tự động.

**Rà mẫu theo CAT-R9-04:** K2-03 (thiếu giờ sinh) tách hai luận điểm: *cách nhập/hướng dẫn* nhóm A, *khẳng định giới hạn tính toán* nhóm B (cần xác nhận). K2-17 tách: *lời gợi mở mang tính biên tập* nhóm A, phần *tư vấn có thể tác động quyết định* nhóm C. Bản thân K2-03/K2-17 vì vậy không được xếp A trọn vẹn như bảng mục 3 ghi trước đây (xem F-07 ĐK 30).

## 3. Phân nhóm A/B/C: danh sách thực tế (20 mục nháp K2, chưa duyệt)
| Nhóm | Mục K2 | Điều kiện trước khi công bố/dùng trong AI |
|---|---|---|
| A (hướng dẫn chung, giới hạn, cách dùng CAT) | K2-08 Kết quả có phiên bản, K2-19 Dùng lại nội dung, K2-20 Nguồn và độ tin cậy, K2-03 Thiếu giờ sinh (phần giới hạn đầu vào), K2-09 Địa điểm sinh (cách nhập) | kiểm nguồn/quyền, biên tập, kiểm riêng tư; một admin tự duyệt biên tập được |
| B (quy tắc, phép tính, tương thích, diễn giải) | K2-01 Kinh độ và cung, K2-02 Mặt Trăng, K2-04 Cung nguyên, K2-05 Nhà bằng nhau, K2-06 Múi giờ lịch sử, K2-07 Giờ mùa hè, K2-10 Số chủ đạo, K2-11 Biểu đạt, K2-12 Tên có dấu, K2-13 Chữ Y, K2-14 Linh hồn/Nhân cách, K2-15 11/22/33, K2-16 Hai góc nhìn | **bắt buộc** xác nhận chuyên môn theo bộ môn và phương pháp, đúng phiên bản; ghi là quy ước/diễn giải truyền thống |
| C (tâm lý, hỗ trợ an toàn, tác động quyết định) | K2-17 Gợi mở tự quan sát, K2-18 Tình huống khẩn | phân biệt gợi mở biên tập với khẳng định; rà chuyên môn tâm lý và thị trường; không chẩn đoán/dự đoán |
Phân nhóm là **đề xuất** để PO duyệt cùng F-07. Tất cả vẫn DRAFT, chưa người rà, chưa quyền nạp kho. Công việc cần người chuyên môn: nhóm B (13 mục), nhóm C (2 mục); chưa có người được giao.

## 4. Process / Action và quyền
Mã KB-Pxx là **mã tham chiếu đề xuất**, chưa cấp chính thức. Mỗi action: actor, điều kiện trước, input, output, trạng thái sau, ngoại lệ, nhật ký, tác động, ĐK nghiệm thu.
| Action | Agent/hệ thống | Người chịu trách nhiệm | Đầu ra và điều kiện | Nghiệm thu |
|---|---|---|---|---|
| KB-P01a Đăng ký nguồn | tìm, đề xuất, phát hiện trùng | quản trị viên | Source Register (mã, nơi lưu, chưa xác minh); không tự tải trái quyền | F-07 ĐK 23 |
| KB-P01b Xác minh nguồn và quyền | so sánh, ghi chứng cứ | quản trị viên (vai F-07; người ngoài chỉ cung cấp bằng chứng) | quyền theo mục đích có phạm vi/thời hạn/căn cứ; thiếu → nháp hoặc giới hạn | ĐK 14, 23 |
| KB-P02a Trích xuất ứng viên | chia đơn vị, đề xuất thuật ngữ, quan hệ, ca hỏi | quản trị viên (vai F-07) | ứng viên có luận điểm, nguồn+version, giới hạn; nháp | ĐK 2, 10 |
| KB-P02b Đối chiếu và phân loại | phát hiện khác phương pháp/nguồn | quản trị viên + người rà phân loại (vai F-07 ĐK 0) | giữ quan điểm riêng; chặn lách B/C thành A | ĐK 25 |
| KB-P03a Gửi rà, xác nhận chuyên môn | chuẩn bị gói version, nguồn, test | người rà chuyên môn | xác nhận/yêu cầu sửa/chưa đủ căn cứ; người, version, ngày, giới hạn | ĐK 3 |
| KB-P03b Duyệt biên tập | kiểm điều kiện; nhóm A tự duyệt biên tập được, B/C cần xác nhận ngoài | quản trị viên, qua cổng F-07 ĐK 2 | đủ nguồn, quyền, nhóm, xác nhận bắt buộc | ĐK 2, 3 |
| KB-P04a Phát hành/ngừng dùng | đối soát version, quyền, tác động | quản trị viên (qua cổng F-07 ĐK 2) | đúng phạm vi; thu hồi chặn truy xuất mới | ĐK 4, 5, 6 |
| KB-P04b Cập nhật nguồn/quyền | liệt kê bài chịu ảnh hưởng | quản trị viên; người rà chuyên môn xác nhận lại | không tự duyệt bản mới, không chuyển lịch sử sang nguồn khác | ĐK 24 |
| KB-P05a Khai thác | hiểu ý, kiểm quyền, chọn căn cứ, tạo trả lời | F-06 + người dùng | căn cứ rõ, tách diễn giải/giới hạn; thiếu nguồn → hỏi lại/nói thiếu | F-06 |
| KB-P05b Đánh giá và bổ sung | tổng hợp chỉ số được phép | quản trị viên | gap theo chủ đề, nhập tay; không quét Tâm sự/chat | ĐK 7, 11 |
**Vòng đời:** trạng thái dữ liệu nháp → bản được duyệt/hiệu lực → đã thay | thu hồi/không còn hiệu lực (F-07 ĐK 34); **đã duyệt ≠ được khai thác theo kênh** (F-07 ĐK 27). **Trạng thái công việc rà** (đang rà, chờ chuyên gia, đã xác nhận) là **riêng**, không trộn vào trạng thái REQ-16; "đã xuất bản" = đã duyệt + đang công bố. Ma trận quyền: Agent nghiên cứu (đề xuất nháp), Admin (nhập, duyệt biên tập, thu hồi; không đọc Tâm sự/ghi chú/lịch sử AI riêng), Người xác nhận chuyên môn (phần được giao; không đọc hồ sơ cá nhân; không mặc nhiên công bố), Chuyên gia tư vấn (như người dùng; không có vai kho), Khách/người dùng (bài công bố), AI (chỉ tri thức đủ quyền AI, đã duyệt, tương thích). Vai mới nào ngoài baseline: trình PO, không tự mở.

## 5. Hợp đồng nghiệp vụ tri thức–AI
```mermaid
flowchart TD
  A["Câu hỏi và bộ môn"] --> B["Kiểm quyền theo phiên và mục đích"] --> C["Chọn kết quả tính đúng phiên bản"] --> D["Chọn tri thức đã duyệt và tương thích"] --> E{"Đủ căn cứ?"}
  E -- Không --> F["Hỏi thêm hoặc báo giới hạn"]
  E -- Có --> G["Tạo trả lời và dẫn nguồn"] --> H["Lưu theo quyền và phiên"]
```
Câu trả lời phải được tạo và thích ứng theo câu hỏi/ngữ cảnh (không chỉ khớp từ khóa trả mẫu); FAQ có sẵn tách khỏi nội dung AI tạo, chỉ miễn lượt theo CON-05/14/15; hỏi tổng quan không bắt lập lá số; đối chiếu nhiều bộ môn tách phần và nguồn từng lĩnh vực; "nhiều bộ môn cùng nói" ≠ bằng chứng; kết quả tính/nguồn đổi hoặc thu hồi → lần hỏi mới kiểm lại quyền và version, không dùng qua tóm tắt; chọn một ghi chú ≠ gửi cả Tâm sự; xem lại lịch sử và dùng lại cho AI là hai action; tách thông tin người dùng/chuyên gia, diễn giải truyền thống, tâm lý có bằng chứng, tổng hợp AI.

## 6. Baseline / đề xuất MVP / hoãn
Baseline: kb_source/kb_item/kb_gap, trạng thái REQ-16, nhật ký, REQ-47. Đề xuất MVP (CH-05): quyền theo mục đích, nhóm A/B/C, Source Evidence/Relationship/Rule ở dạng **metadata/seed**, bộ lọc hàng chờ, danh sách tác động. Hoãn: đồ thị tri thức, Rule Builder, đa vai tự động, đồng bộ SharePoint/NotebookLM, tự phát hiện gap, đề cử cộng đồng, nhiều tầng release, dashboard sâu.

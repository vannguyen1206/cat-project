# Chi phí, nguồn lực, AI-first, đo lường và vận hành — CAT

**Trạng thái:** Bản nháp · **Thuộc:** `docs/design.md` · **Quyết định liên quan:** D-02, D-06
**Phạm vi:** DT-02 (dự toán), DT-06 (đo lường), DT-07 (AI-first), DT-08 (hiệu năng), phần tài chính và vận hành của Design.
Quy ước nhãn: **[Đã duyệt]** từ Yêu cầu hoặc `feasibility.md`; **[Giả định]**; **[Đề xuất]**; **[Chưa xác minh]** = số tôi ước lượng, chưa có nguồn chính thức. Không có số nào ở đây là phê duyệt chi.

## 1. Chi phí theo loại
| Loại chi phí | Giai đoạn dựng, demo tuần 6 (dữ liệu giả) | Pilot (dữ liệu thật, khoảng 100 người dùng) | Ghi chú |
|---|---|---|---|
| Xây dựng ban đầu, công kỹ sư | 111 ngày công đã chọn (138,75 sau dự phòng); **đề xuất điều chỉnh 117 (146,25)** ở mục 3 | cùng | Đơn giá nhân công **chưa có**: PO cung cấp để đổi ra tiền |
| Giấy phép thư viện | 0 USD | 0 USD (phương án B). Phương án A thêm 700 CHF một lần, hiệu lực 6 năm | [Đã xác minh] giá trên astro.com |
| Hạ tầng cố định | 0 USD (máy kỹ sư, Docker) | khoảng 31–36 USD/tháng: CSDL có quản lý gói Pro 25 USD [Đã xác minh], máy chủ ứng dụng 5–10 USD, tên miền khoảng 1 USD [Chưa xác minh hai khoản sau] | D-02 |
| Dịch vụ bên thứ ba (email) | 0 | 0 nếu nằm trong gói miễn phí của dịch vụ email giao dịch; hạn mức mỗi ngày cần kiểm tra lại | [Chưa xác minh] |
| Chi phí biến đổi hạ tầng | 0 | Không đáng kể ở 100 người dùng (dung lượng CSDL 8 GB và 250 GB băng thông của gói Pro vượt xa nhu cầu) | [Chưa xác minh] chỉ dung lượng 8 GB có trong RS-01; con số băng thông 250 GB không có nguồn trong gói, cần kiểm trang giá nhà cung cấp trước khi dựa vào |
| AI phục vụ khách | 0 (không gọi) | Theo CON-14: tối đa 35 USD chat + 15 USD dự phòng mỗi tháng; thực tế theo mục 2 | Chi phí thật theo dõi bằng `ai_cost_ledger` |
| AI phục vụ phát triển (Agent) | Theo dõi riêng | Theo dõi riêng | **Chưa có số.** Cần PO cho biết công cụ và gói Agent đang dùng; không đưa số bịa |
| Thử nghiệm đánh giá AI | khoảng 0,26 USD một vòng 50 ca với 5 mô hình [ước lượng của `ai-cost-research.md`] | lặp lại mỗi lần đổi lời nhắc hoặc mô hình | Chờ PO duyệt gọi trả phí |
| Rà soát pháp lý dữ liệu | — | **Chưa có số** | Cần trước khi dùng dữ liệu thật |
| Công vận hành thủ công của PO [Giả định] | — | khoảng 6 đến 10 giờ mỗi tuần: mời và bật chuyên gia, nhập và duyệt tài liệu, kiểm duyệt, xử lý lịch "Cần kiểm tra", cấp lượt, ghi khoảng trống tri thức | Tính riêng khỏi dự toán công kỹ sư (đã nêu trong REQ-47) |
**Phương án tối thiểu chi phí đáp ứng đúng Yêu cầu:** thư viện miễn phí, một CSDL, một máy chủ nhỏ, một mô hình AI chi phí thấp, email giao dịch ở gói miễn phí, không công cụ giám sát trả phí (dùng nhật ký của nền tảng cộng bảng đo trong CSDL). Tổng cố định khoảng 31–36 USD/tháng cộng AI theo mức dùng.

## 2. Kịch bản theo số người dùng hoạt động mỗi ngày (DT-02, đã tách chat, gọi lại, tác vụ nền theo phản hồi vòng 1)
Hạn mức giữ **10 lượt thành công/người/ngày**; không tự hạ ở mốc 75% (chỉ cảnh báo). Đơn giá cơ sở 0,0006 USD cho một lần gọi 3.000 token vào, 600 ra (0,10 / 0,50 USD trên 1 triệu token). Ba kịch bản **[Giả định, chưa đo]**: thấp (2 lượt/ngày, 0,0006 USD mỗi lượt), trung bình (4 lượt, 0,0006), cao (10 lượt = đúng hạn mức, hội thoại dài gấp đôi token nên 0,0012 USD mỗi lượt, tương ứng 6.000 vào, 1.200 ra). **Chat** = lần gọi chính, tính vào trần 35 USD. **Gọi lại** = 10% số lần gọi chính (giả định lỗi thoáng qua), **tác vụ nền** = một lần tóm tắt phiên cho mỗi 4 lượt (giả định 25% chi phí cơ sở 0,0006 mỗi lượt); hai khoản này tính vào nhóm "khác" (trần 15 USD). Chưa tính thuế, embedding, kiểm duyệt, gọi dịch vụ ngoài kịch bản. Số liệu USD/tháng:
| DAU | Thấp: chat / gọi lại / nền | Trung bình: chat / gọi lại / nền | Cao: chat / gọi lại / nền (tổng) | Hạ tầng cố định [Chưa xác minh, ước lượng thô] |
|---|---|---|---|---|
| 30 | 1,08 / 0,11 / 0,27 | 2,16 / 0,22 / 0,54 | 10,80 / 1,08 / 1,35 (13,23) | 31–36 |
| 100 | 3,60 / 0,36 / 0,90 | 7,20 / 0,72 / 1,80 | **36,00** / 3,60 / 4,50 (44,10) | 31–36 |
| 500 | 18,00 / 1,80 / 4,50 | 36,00 / 3,60 / 9,00 | 180,00 / 18,00 / 22,50 (220,50) | 60–110 |
| 1.000 | 36,00 / 3,60 / 9,00 | 72,00 / 7,20 / 18,00 | 360,00 / 36,00 / 45,00 (441,00) | 120–300 |
| 10.000 | 360 / 36 / 90 | 720 / 72 / 180 | 3.600 / 360 / 450 (4.410) | 800–2.500 |
**Kết luận đúng mức:** với 100 người dùng hoạt động mỗi ngày và mỗi người dùng đủ 10 lượt, chat **một lần gọi 0,0006 USD mỗi lượt** là 18 USD (dưới trần 35 USD); chỉ khi hội thoại dài gấp đôi token (0,0012 USD mỗi lượt) thì chat mới chạm khoảng 36 USD. **Chưa thể kết luận riêng chat có vượt 35 USD hay không** cho đến khi đo token thực tế; con số hệ số 2,5 gộp trước đây (45 USD) trộn cả chat, gọi lại và nền nên không dùng để so với trần chat. Với 100 người dùng, gọi lại và nền tối đa khoảng 8 USD, thấp hơn 15 USD của nhóm "khác" ở mọi kịch bản trên.
**Quy tắc dùng dự phòng 15 USD [Đề xuất]:** không tự cấp cho chat. Cấu hình `app_config` có hai công tắc do **quản trị viên (PO)** bật hoặc tắt: *gọi lại khi lỗi* (mặc định bật, tối đa một lần cho mỗi yêu cầu) và *tóm tắt nền* (mặc định **tắt** cho đến khi PO bật). Loại tác vụ khác (embedding, thử nghiệm) cần PO bật riêng. Cảnh báo 50/75/90% cho **tổng** và cũng cho **từng nhóm** (chat, khác). Khi hết tiền: tra cứu, xem lịch sử, vào hỗ trợ an toàn vẫn chạy.
Hạ tầng cố định 31–36 USD/tháng vẫn **chưa xác minh** ngoài khoản CSDL 25 USD; tách rõ: chi phí **phát triển** (công kỹ sư, Agent), **vận hành cố định** (hạ tầng), **mức sử dụng thực tế** (AI theo lượt). Cả ba chỉ là ước lượng cho tới khi có số đo.

## 3. Đánh giá lại công sức sau khi có thiết kế và CH-01
Dự toán khóa của PO: P0 = 105,5; pilot đã chọn = **111** (138,75 sau dự phòng 25%); đầy đủ = 124. Mốc gốc 111 giữ để so sánh. **Dự báo cập nhật** (đề xuất, PO đã dặn dùng 117 làm điểm tham chiếu) và phần tăng thêm do CH-01 và các sửa ở phản hồi vòng 1, **không tính trùng**:
| Nhóm | Hạng mục | Ngày công | Ghi chú |
|---|---|---|---|
| 3 Lá số | Tự cài góc mọc, MC, nhà, điểm giao Mặt Trăng, bộ vector kiểm chứng (D-03 B) | +3 | Đã nằm trong 117 |
| 10 Xóa | Phần "sổ xóa trong CSDL" | +1 | Đã nằm trong 117 (trước CH-01); **được thay** bởi hạng mục khôi phục bên dưới |
| 11 Giao diện | Thu số đo hiệu năng thực tế (DT-08) | +1 | Đã nằm trong 117 |
| 5 AI | Bộ 50 ca, quản lý phiên bản lời nhắc | +1 | Đã nằm trong 117 |
| | **Tổng dự báo cập nhật trước CH-01** | **117** | 146,25 sau dự phòng; 9,75 tuần |
| 7 Cộng đồng | Ba phạm vi cho bài và phản hồi độc lập, `scope_history`, xác nhận mở rộng và thu hẹp, đếm và xem trước lọc theo phạm vi, hai bộ đường vào `/public/*` với kiểu dữ liệu rút gọn | +3 | CH-01 |
| 7 / 11 | Chỉ mục công khai tách riêng (tập VIEW `public_*`), pilot không cache nội dung khách, `noindex`, trả 404 giống hệt khi thu hẹp | +1 | CH-01 |
| 8 Chuyên gia | Hồ sơ và gói công khai cho khách (`PublicExpertView`) và kiểm tra trạng thái khi đặt | +1 | CH-01 |
| 1 Tài khoản | Đăng nhập rồi quay về đúng đích an toàn, không tự gửi | +1 | CH-01 |
| 11 Giao diện | Xem trước đúng dữ liệu khách nhận, cảnh báo, chọn phạm vi cạnh nút gửi, trạng thái khách | +1,5 | CH-01 |
| 12 Kiểm thử | Bảy ca VIS-01..07, quét rò trường sinh ở HTML, API, metadata | +1,5 | CH-01 |
| 10 Xóa | Nhật ký sự kiện bền vững ngoài CSDL, phát lại lũy đẳng, đối soát, mô phỏng 08:00/10:00/11:00 (thay cho +1 sổ xóa, nên chỉ tính thêm) | +2 | Sửa D-05 |
| | **Công tăng thêm do CH-01 và sửa D-05** | **+11** | |
| | **Dự báo mới** | **128** | **160** sau dự phòng 25%; với hai kỹ sư hệ số 1,5: 160 ÷ 15 = **10,67 tuần** |
Nếu chọn Swiss Ephemeris (D-03 A, 700 CHF, chưa duyệt): trừ 3 ngày: **125**, 156,25, **10,42 tuần**. Cả hai **vượt khoảng 9–10 tuần** PO đã nêu; sai số vẫn khoảng ±40%, hệ số 1,5 vẫn là giả định chưa đo. Không cam kết lịch ra mắt; demo tuần 6 vẫn là một hành trình dữ liệu giả (có thể gồm cảnh khách đọc bài Internet). Hoãn REQ-48 không tiết kiệm công vì REQ-48 vốn không nằm trong pilot 111. Cách giảm nếu PO muốn: cắt theo thứ tự CON-07, hoặc giữ phạm vi pilot và nhận 10–11 tuần. Giả định 0,5 ngày của REQ-47 **vẫn đúng** (khung quản trị dựng ở nhóm 9).

## 3b. CH-02: công tăng ròng so với 128 (đề xuất, chưa cộng vào dự báo, không cam kết)
PO (vòng 4): giữ 128 làm mốc, **tạm dùng mức cao để dự trù**, không cộng trùng, không ghi thành cam kết. Phần dưới bóc từng dòng, đối chiếu căn cứ cũ (mục 3 và nhóm 3, 4, 11, 12 ở mục 4) và chỉ ra bằng chứng. **Không có dòng nào của dự toán 117/128 nêu rõ vòng tròn bản đồ sao, bảng vị trí hay bảng chỉ số** (đã tìm trong delivery.md, ux.md và `reference-requirements-phase/`: chỉ REQ-40 nhắc "bản đồ sao" ở dạng yêu cầu), nên phần trùng bên dưới là **giả định của Agent, không phải bằng chứng**.
| # | Hạng mục mới (CH-02) | Căn cứ cũ | Phần có thể đã có (giả định) | Phần mới | Tăng ròng thấp–cao (ngày) |
|---|---|---|---|---|---|
| 1 | Màn nhập theo kết quả (ba mức giờ, địa danh, chuẩn hóa tên), chọn phương pháp, "giúp tôi chọn", giải thích khác biệt (S-09, S-09b) | Nhóm 4 và 11: màn hình chung, không tách dòng nhập lá số | Khung form nhập chung ≈ 0,5 | Toàn bộ logic chọn, giờ ba mức, địa danh, tên | 1,5–2 |
| 2 | `chart_result` mã riêng, một đầu vào nhiều kết quả, đổi hệ nhà tạo bản riêng tư, không chuyển tham chiếu, xóa đúng bản | Nhóm 3: "phiên bản" theo REQ-41 | Phiên bản đầu vào ≈ 0,5 | Mã kết quả, quan hệ 1–n, quy tắc xóa và không chuyển quyền | 0,5–1 |
| 3a | Bản đồ vòng tròn SVG tối thiểu (chú giải, tên hệ nhà, xem chi tiết khi ký hiệu gần nhau, màn hẹp) | Không có dòng nào | 0 | Toàn bộ | 1–1,5 |
| 3b | Bảng vị trí Chiêm tinh cùng mã kết quả với SVG | S-10 đã có từ Design vòng 1 (hiển thị kết quả) | Hiển thị kết quả cơ bản ≈ 0,5 | Bảng cho di động, đồng bộ với SVG | 0,25–0,75 |
| 3c | Bảng chỉ số Thần số học có trạng thái và cách tính | như trên | ≈ 0,5 | Trạng thái từng chỉ số, bước tính | 0,25–0,75 |
| 4 | Kiểm tra tương thích phương pháp ↔ nguồn ↔ chuyên gia ↔ AI | Nhóm 2 (phân loại tài liệu, REQ-16), nhóm 5 (AI theo nguồn) | ≈ 0,5 | Nhãn phương pháp, cổng kiểm, thông báo khác biệt | 1–1,5 |
| 5a | Vector chia nhà Whole/Equal | Nhóm 3 "+3 bộ vector kiểm chứng, đã nằm trong 117" | Đã có | Bổ sung vectơ biên (bộ 01 đã có 12) | 0–0,5 |
| 5b | Chuẩn hóa tên và đối chiếu từng bước Thần số học | Nhóm 3: quy ước và vector | Một phần | Bước trung gian, bản gốc và chuẩn hóa | 0,5 |
| 5c | Ca LS-01..12 về chuyển hệ nhà, phiên bản, thu hồi quyền, bản công khai | Nhóm 12 (bộ kiểm thử, VIS-01..07 +1,5 đã tính) | Không | Ca mới | 1–1,5 |
| | **Tổng** | | | | **6,0–9,5** |
Quy chiếu: 128 + 9,5 = **137,5** ngày (mức cao để dự trù) → ×1,25 = **171,875** → ÷15 = **11,46 tuần** (hai kỹ sư, hệ số 1,5 là giả định). Mức thấp 134,0 → 167,5 → 11,17 tuần chỉ đúng nếu mọi giả định trùng ở cột "có thể đã có" đúng; **không dùng mức thấp để dự trù**. Nếu toàn bộ 3a–3c (2–3 ngày) đã có sẵn: tối đa trừ 3 → 134,5 → 168,125 → 11,21 tuần. Bỏ vòng tròn không tiết kiệm trọn 3a: hai ô bảng và dữ liệu mã kết quả vẫn cần. Vượt khung 9–10 tuần của PO; chưa cắt phạm vi. Việc tạo Golden Dataset có nguồn độc lập (`test-data/golden-dataset-ke-hoach.md`) là công của người ngoài Agent, chưa tính vào đây.

## 4. AI-first development: phân công theo 13 nhóm (DT-07)
Công sức = pilot đã chọn theo `feasibility.md` (111 tổng) **[Đã duyệt]**; phần tăng thêm (dự báo 128) ở mục 3. CH-01 chạm thêm nhóm 1, 7, 8, 10, 11, 12. "Agent" = AI Agent viết mã, kiểm thử, tài liệu theo SDD; "Người" = kỹ sư hoặc PO. Điểm duyệt luôn là chủ dự án theo AGENTS.md (chỉ chủ dự án duyệt tài liệu, quyết định, thay đổi).
| Nhóm | Agent làm | Người làm trực tiếp | Người kiểm tra | Điểm duyệt | Phụ thuộc | Song song | Cổng chất lượng | Công (ngày) | Rủi ro |
|---|---|---|---|---|---|---|---|---|---|
| 1. Tài khoản, vai trò, quyền theo mục đích | Lược đồ, API đăng ký/đăng nhập, `can()`, bảng đồng ý, kiểm thử ma trận quyền | Chọn văn bản đồng ý, chính sách quyền riêng tư | Kỹ sư an toàn: toàn bộ `can()` và luồng đăng nhập | PO: văn bản quyền, chính sách | D-01, D-05 | Làm trước; các nhóm khác phụ thuộc `can()` nên là điểm nghẽn | Mọi ô ma trận (data.md mục 6) có kiểm thử; không truy vấn ngoài `can()` | 8 | Cao: sai quyền là sự cố riêng tư |
| 2. Khám phá, kho tri thức, nhập tài liệu (+REQ-34) | Form nhập, cắt đoạn, loại trùng, duyệt, trang bài, nút thảo luận | Soạn bài, nhập nguồn, duyệt nội dung | PO hoặc chuyên gia: nội dung chuyên môn | PO duyệt từng bài | Nhóm 1 (vai trò); nội dung bài là phụ thuộc ngoài | Song song với 3 và 4 | Kiểm thử: chỉ `đã duyệt` truy xuất; thu hồi gỡ khỏi chỉ mục ngay | 8 | Trung bình: thiếu bài thì sản phẩm rỗng |
| 3. Lá số, phiên bản, thiếu dữ liệu | Hàm tính, quy ước, kiểm thử vector, phiên bản | Tạo bộ vector chuẩn, xác nhận quy ước Thần số học | **Người có chuyên môn chiêm tinh hoặc số học** | PO duyệt quy ước và văn bản phương pháp | D-03; lược đồ dữ liệu | Song song với 2, 4 | Vector đạt dung sai (ai-and-calc 5.4); người tạo vector khác Agent viết mã | 12 (+3 đề xuất) | Cao: sai kết quả làm mất lòng tin; chưa có người tạo vector |
| 4. Hồ sơ, Tổng quan cơ bản, Tâm sự cơ bản | Màn hình, kiểm thử luồng chọn gửi từng đoạn | — | Kỹ sư: không tự chuyển cả nhật ký | PO duyệt câu chữ giao diện | Nhóm 1, 3 | Song song với 6, 7 sau khi nhóm 1 xong | T-12, T-13b | 8 | Trung bình |
| 5. AI: truy xuất, hỏi về bài, phiên, hạn mức, ngân sách, an toàn, hữu ích | Cổng AI, ngữ cảnh, giữ chỗ lượt và ngân sách, kiểm thử đồng thời, bộ 50 ca | Chấm điểm mù hai người, danh sách cụm từ an toàn, số điện thoại hỗ trợ | **Người có chuyên môn tâm lý** xem phần an toàn; kỹ sư xem cổng ngân sách | PO: nhà cung cấp, khoản chi thử, danh sách an toàn | D-04, nhóm 1, 2, 3; điều khoản nhà cung cấp | Có thể song song nửa đầu (cổng, ngân sách) với 3 | T-12, T-15 đến T-19 đạt; ca an toàn không vi phạm điều kiện dừng | 14 (+1) | Cao: chi phí, an toàn, chất lượng tiếng Việt chưa đo |
| 6. Ghi chú, hỏi tiếp, quyền trích dẫn | `resolve_quote()`, ghi chú, hộp hỏi tiếp, kiểm thử T-09, T-10, T-20 | — | Kỹ sư an toàn: toàn bộ luồng kiểm tra quyền lúc gửi | PO: câu chữ báo "nguồn đã cập nhật" | Nhóm 1, 5, 7 | Song song với 4 | Mọi dòng bảng REQ-23 có kiểm thử | 8 | Cao: lỗ hổng làm lộ nội dung đã thu hồi |
| 7. Cộng đồng, báo cáo, kiểm duyệt | Đăng bài, xem trước phạm vi công khai, phản hồi, báo cáo, công cụ quản trị | Nội quy cộng đồng, quyết định kiểm duyệt | Kỹ sư: phạm vi xem trước đúng với phạm vi lưu | PO: nội quy | Nhóm 1, 9 | Song song với 6 | Xem trước = dữ liệu công khai thật (kiểm thử khớp) | 8 | Trung bình |
| 8. Chuyên gia, gói, đặt lịch, bàn giao, email | Máy trạng thái, ràng buộc không trùng lịch, bàn giao, email chung và bộ chống trùng, kiểm thử T-01 đến T-08b, T-23 | Mời chuyên gia, xác nhận văn bản email, tìm đủ chuyên gia | Kỹ sư: máy trạng thái, mốc 48 giờ, KPI; **PO**: thử các luồng bằng tay | PO duyệt câu chữ thông báo; mở ra pilot | Nhóm 1, 9; dịch vụ email | Sau nhóm 1; có thể song song với 6, 7 | T-01 đến T-08b, T-23 đạt; Service Quality tính đúng | 14 | Cao: logic lịch phức tạp, tranh chấp, hậu quả với người thật |
| 9. Quản trị và số liệu | Khung quản trị, báo cáo ngân sách, số liệu Phụ lục A, danh sách khoảng trống | Quyết định cấu hình hạn mức | Kỹ sư: quản trị chỉ thấy phạm vi CON-11 | PO | Nhóm 1 | Sớm (khung chung) | Mỗi màn hình quản trị có kiểm thử quyền | 5 | Thấp đến trung bình |
| 10. Xóa, thu hồi, vòng đời dữ liệu | Nhật ký xóa bền vững ngoài CSDL, việc nền xóa hẳn, kiểm thử T-09 đến T-11 và quét lược đồ | Diễn tập khôi phục có phát lại nhật ký bền vững | Kỹ sư an toàn | PO duyệt danh mục ngoại lệ (data.md mục 9) | Mọi nhóm có dữ liệu | Cuối, nhưng thiết kế xuyên suốt | Quét lược đồ khớp danh mục; xóa hoàn tất dữ liệu gốc xóa trong ≤ N+23 ngày để bản sao cuối hết hạn ≤ N+30 | 6 (+1) | Cao |
| 11. Giao diện responsive | Màn hình, hệ thống thiết kế, trạng thái, đo hiệu năng | Kiểm thử trên máy thật; thử với 3 người (CON-08) | Người: dùng thử không hướng dẫn | PO duyệt giao diện | Nhóm tương ứng | Song song | CON-10 đo được; T-22 | 8 (+1) | Trung bình |
| 12. Kiểm thử, bảo mật, rà soát riêng tư | Bộ kiểm thử tự động, quét phụ thuộc, `docs/security.md` | Rà soát độc lập bởi người; kiểm thử xâm nhập cơ bản | Người ngoài nhóm hoặc người có chuyên môn bảo mật | PO duyệt security.md | Mọi nhóm | Chạy liên tục | Không lỗi nghiêm trọng mở; 32 ca Phụ lục B có kết quả thật | 8 | Cao nếu làm sát cuối |
| 13. Triển khai, giám sát | Cấu hình triển khai, kiểm tra sức khỏe, nhật ký | Mở tài khoản dịch vụ, nhập khóa bí mật | Kỹ sư | **PO duyệt chi trước khi mở tài khoản** | D-02 | Sớm một phần | Triển khai từ bản sạch chạy được; diễn tập khôi phục | 4 | Trung bình |
Tổng pilot trước CH-01: 111 (dự báo 117). **Sau CH-01 (+11, mục 3): 128 (160 sau dự phòng, 10,67 tuần)**; bảng nhóm này chưa phân bổ phần +11 vào từng nhóm (chủ yếu nhóm 5, 6, 8, 10, 12). Thứ tự gợi ý: nhóm 1 và 9 (khung) → 2, 3, 4 song song → 5 → 6, 7 → 8 → 10, 11, 12, 13 xuyên suốt và cuối.

## 5. Cách tổ chức AI Agent (D-06)
- **Mặc định một Agent chính cho mỗi kỹ sư**, làm lần lượt từng nhóm theo vòng SDD (đặc tả tính năng, kế hoạch, viết kiểm thử trước, mã, nghiệm thu). Không mặc định nhiều Agent.
- **Ngữ cảnh:** mỗi Agent chỉ nạp `AGENTS.md`, `docs/requirements.md`, `docs/design.md` và tài liệu thiết kế của nhóm mình, và đặc tả tính năng đã duyệt; không nạp cả kho. Quy tắc dùng chung nằm ở **một** nơi và các tài liệu khác chỉ tham chiếu (REQ-xx, mục data.md) để Agent không sao chép quy tắc.
- **Tránh xung đột:** một nhánh cho mỗi tính năng; mỗi mô-đun một người chịu trách nhiệm; thay đổi lược đồ CSDL (migration) đi **tuần tự** qua một người; mô-đun dùng chung (`can()`, `ai gateway`, `calc`) chỉ đổi qua yêu cầu thay đổi nhỏ có kiểm thử; hai Agent chỉ chạy song song khi không chạm cùng thư mục hoặc cùng bảng.
- **Kiểm tra chéo:** Agent rà soát độc lập (ngữ cảnh mới, `/spec-review`) **bắt buộc** cho nhóm 1, 3, 5 (an toàn), 6, 8, 10; các nhóm khác chọn mẫu. Agent rà soát chỉ nhận mã và đặc tả, không nhận kết luận của Agent viết. Kiểm thử luôn viết trước và phải thấy đỏ trước khi viết mã (AGENTS.md quy tắc 4). **Người** kiểm tra: bộ vector chuẩn, danh sách an toàn, văn bản đồng ý, nội dung bài.
- **Kiểm soát chất lượng đầu ra:** PASS chỉ khi có bằng chứng chạy thật (quy tắc 5); không đánh dấu ĐẠT nếu chưa chạy; kiểm thử không bị làm yếu nếu chưa có đồng ý của PO.
- **Đo năng suất (1–2 tuần đầu):** hai luồng: (a) đơn giản: bài Khám phá (nhóm 2 phần đọc) hoặc Đăng ký; (b) liên quyền: "lưu phản hồi thành ghi chú rồi hỏi AI" (nhóm 6 với 1, 5). Ghi mỗi luồng: giờ đầu đến nghiệm thu, giờ Agent chạy, giờ người review, giờ sửa lỗi, số vòng sửa, số lỗi tìm thấy sau nghiệm thu; so với ước lượng ngày công của nhóm. **Không coi là bằng chứng tăng năng suất** vì không có cơ sở so sánh không-Agent; chỉ dùng để cập nhật dự báo (hệ số 1,5 đang là giả định).
- **Không phát sinh chi phí ngoài phê duyệt:** chi phí Agent phát triển theo dõi riêng trong `ai-cost-research.md` cập nhật hằng tuần.

## 6. Đo lường và hiệu năng
### 6.1 Danh sách sự kiện đo (DT-06, Phụ lục A, CON-17)
Chỉ ghi: tên sự kiện, thời điểm (giờ Việt Nam), vai trò, mã băm một chiều của người dùng (muối riêng, hủy khi xóa tài khoản), thuộc tính dạng liệt kê. **Không có văn bản tự do, không nội dung riêng.** Tài khoản `is_internal` và đội kiểm thử bị loại ở lớp truy vấn.
| Sự kiện | Khi nào ghi | Dùng cho chỉ số |
|---|---|---|
| `user_registered` | Xác nhận email và 18 tuổi xong | Người dùng đăng ký |
| `expert_invited`, `expert_activated`, `expert_action` | Mời; tài khoản được bật; có trả lời thực chất, buổi đã diễn ra hoặc bàn giao (từ chối lịch không tính) | Chuyên gia tham gia, hoạt động mỗi tuần |
| `chart_saved` (có cờ `partial`) | Kết quả hợp lệ được hiển thị và lưu | Activation (mẫu số: đăng ký đủ 7 ngày) |
| `ai_request_succeeded` | Phản hồi AI thành công | AI Adoption |
| `ai_feedback` (hữu ích hoặc chưa) | Người dùng bấm | AI Quality; Retention North Star |
| `post_public`, `reply_posted`, `reply_marked_helpful_by_asker` | Theo tên | Community (cửa sổ 48 giờ từ lúc hiển thị công khai) |
| `note_saved` (cờ đầu tiên) | Lưu ghi chú | Notes; Cross-feature (mốc đầu) |
| `followup_sent_from_note` | Gửi thành công câu hỏi từ ghi chú; bấm nút hay mở bản nháp **không** ghi | Cross-feature (7 ngày kể từ lần lưu đầu; cờ "khác ngày") |
| `user_active` | Một lần mỗi ngày có hành động đọc, hỏi, chat | D7 Retention (ngày lịch thứ 7 sau đăng ký) |
| `booking_requested` | Yêu cầu hợp lệ chọn khung giờ trống | Booking |
| `booking_status_changed` | Mỗi chuyển trạng thái | Consultation, Service Quality |
| `handover_status_changed`, `handover_first_delivered` | Mỗi chuyển trạng thái; thời điểm giao lần đầu | Service Quality |
| `privacy_incident` | Quản trị ghi tay khi xác nhận sự cố | Privacy |
| `safety_card_shown` (chỉ đếm theo kênh) | Hiện thẻ hỗ trợ | Giám sát an toàn, không dùng KPI |
**Quy tắc báo cáo** (Phụ lục A đã duyệt, thêm phần triển khai): luôn hiện tử số, mẫu số và tỷ lệ; nhóm chưa đủ thời gian quan sát hiện riêng; mẫu số 0 hiển thị "Chưa có dữ liệu". **Ngưỡng tin cậy [Đề xuất]:** mẫu số dưới 30 gắn nhãn "mẫu nhỏ, chỉ mang tính tham khảo"; từ 30 trở lên hiện thêm khoảng tin cậy 95% (phương pháp Wilson) cho tỷ lệ; độ phủ đánh giá AI dưới 20% thì cảnh báo độ phủ thấp (Phụ lục A). Có công cụ xuất (CSV) các số liệu Phụ lục A kể cả khi cắt công cụ quản trị nâng cao (REQ-30).
### 6.2 Phép đo hiệu năng (DT-08, CON-10)
**Mục tiêu [Đã duyệt]:** p75 ≤ 3 giây cho nội dung chính sẵn sàng trên từng trang trọng yếu, đo riêng điện thoại và máy tính; độ trễ trả lời AI đo riêng.
| Mục | Định nghĩa [Đề xuất] |
|---|---|
| Trang trọng yếu | Trang chủ; Bài Khám phá; Danh sách Cộng đồng; Chủ đề Cộng đồng; Hồ sơ (Tổng quan); Kết quả lá số; Danh sách ghi chú; Danh sách chuyên gia; Hồ sơ chuyên gia và gói; Lịch hẹn của tôi. (Chat AI chỉ đo phần khung trang; câu trả lời đo riêng) |
| Thiết bị | Điện thoại: máy Android tầm trung (cấu hình Moto G Power) và iPhone 12 cỡ màn hình tương đương; máy tính: máy xách tay phổ thông, Chrome mới nhất |
| Mạng | Điện thoại: 4G chậm (cấu hình "Slow 4G" của Lighthouse: băng thông khoảng 1,6 Mbps xuống, trễ khoảng 150 ms); máy tính: băng thông 10 Mbps, trễ 40 ms |
| Điểm bắt đầu | `navigationStart` (người dùng nhấn liên kết hoặc nhập địa chỉ), phiên đã đăng nhập, ứng dụng ở trạng thái nguội (không cache) cho lần đo đầu và ấm cho lần đo thứ hai; **báo cả hai** |
| Điểm kết thúc "nội dung chính sẵn sàng" | Thời điểm phần tử nội dung chính (bài, danh sách, kết quả, bảng lịch) hiển thị **và** dữ liệu chính của API đã vẽ xong; đặt bằng `performance.mark('cat-ready')` ở mỗi trang; kèm LCP để đối chiếu |
| Cách đo | (1) Đo thật trong pilot: thư viện `web-vitals` cộng dấu `cat-ready`, gửi về điểm cuối của ứng dụng chỉ gồm: mẫu đường dẫn (không mã người dùng), lớp thiết bị, lớp mạng, thời gian; **không** định danh, không nội dung; (2) đo tổng hợp bằng Lighthouse CI chạy trên dữ liệu giả, mỗi lần phát hành |
| Thống kê | p75 theo từng trang × lớp thiết bị, tối thiểu 30 mẫu mỗi ô, dưới đó ghi "chưa đủ mẫu"; **một ô p75 > 3 giây là CHƯA ĐẠT** dù trung bình thấp (T-22) |
| Độ trễ AI (tách riêng) | Thời gian tới chữ đầu tiên và tổng thời gian trả lời; p50, p75, p95 theo nhóm câu hỏi; không tính vào p75 3 giây của trang |
| Giữ hiệu năng | Ngân sách: tối đa khoảng 170 KB JavaScript đã nén cho trang trọng yếu đầu tiên [Đề xuất, chỉnh sau đo], không font ngoài, ảnh tải lười, danh sách phân trang |
Pilot đo bắt buộc; tối ưu nâng cao có thể hoãn (CON-10 đã sửa).

## 7. Vận hành, sao lưu và khôi phục
- **Triển khai:** một lệnh `DEPLOY` từ nhánh chính đã qua toàn bộ `TEST`; ba môi trường: máy kỹ sư (dữ liệu giả), kiểm thử/xem trước (dữ liệu giả), pilot (dữ liệu thật, chỉ sau khi đủ điều kiện ở D-02). Bản cũ giữ lại một phiên bản để quay lui; migration chỉ thêm cột/bảng, không xóa trong cùng lần phát hành.
- **Giám sát:** kiểm tra sức khỏe `/health`; tỷ lệ lỗi và độ trễ từ nhật ký nền tảng và bảng đo của mục 6; cảnh báo ngân sách AI 50/75/90% (CON-14) gửi email quản trị; cảnh báo việc nền không chạy (hàng đợi đầy hoặc lỗi liên tiếp). Nhật ký ứng dụng đã lọc nội dung (data.md mục 9 dòng 12). Không dùng dịch vụ giám sát trả phí ở pilot.
- **Việc nền** (cùng PostgreSQL): gửi email từ hộp đi (`notification_outbox`), mốc quá hạn bàn giao và mốc 48 giờ, hết hạn phản đối 7 ngày, xóa hẳn (`purge`), cuộn số liệu, đối soát chi phí AI, hết hạn quyền, nhắc quản trị.
- **Sao lưu và khôi phục:** sao lưu hằng ngày giữ 7 ngày của nhà cung cấp CSDL (gói Pro); khôi phục theo thời điểm là phần thêm 100 USD/tháng nên **chưa** chọn, mức chấp nhận mất tối đa 24 giờ dữ liệu **chưa được PO chốt** (D-02). **Quy trình khôi phục bắt buộc** (cơ chế chi tiết ở `data.md` mục 8.1): (1) khôi phục vào môi trường cách ly, tắt worker, đóng băng hàng đợi; (2) đọc **nhật ký sự kiện bền vững ngoài CSDL**, kiểm tra chuỗi băm liền mạch và số thứ tự cuối không nhỏ hơn mốc đã biết, **nếu thiếu bằng chứng thì giữ cách ly**; (3) phát lại mọi sự kiện xóa, thu hồi, thu hẹp, khóa truy cập có `seq` lớn hơn `last_applied_seq`, lũy đẳng; (4) dựng lại chỉ mục tìm kiếm, hủy việc nền cũ, bỏ tóm tắt AI chứa dữ liệu đã thu hồi; (5) đối soát đếm bằng 0 cho các đích đã xóa; (6) mới mở lại. Phải chạy được mô phỏng sao lưu 08:00, xóa và thu hồi 10:00, mất CSDL 11:00, phát lại hai lần vẫn an toàn. Bản xuất tay và môi trường phục hồi hủy trong 7 ngày và ghi nhật ký; ngày cuối còn bản sao = `purged_at` + 7, và hạn `purge` nội bộ ≤ N+23 (N là ngày xác nhận xóa) nên không quá N+30. **Chưa diễn tập**; nơi lưu nhật ký bền vững thật **chưa chọn, chưa chi**; pilot dữ liệu thật không bắt đầu khi chưa có.
- **Bí mật:** khóa API, khóa CSDL, khóa email ở biến môi trường của nền tảng, không trong kho mã; `.env.example` chỉ có tên và giá trị giả; xoay khóa khi người rời nhóm.

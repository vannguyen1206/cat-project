# R-12 · Rà soát độc lập: F-07 bản 5 + tài liệu KM + CH-03/04/05 + phần sửa F-02/04/06/11/12

Người rà: AI độc lập (không phải người). Chỉ đọc, không sửa tệp nào. Ngày 2026-12-21.
Phạm vi: `features/F-07*.md` (bản 5), `design/knowledge-management-model.md`, `design/knowledge-management-ux.md`, `changes/CH-03/04/05`, F-02 ĐK 47, F-04 ĐK 28 + bước 9, F-06 ĐK 25, F-11 ĐK 19, F-12 mục 8 + ĐK 12. Đối chiếu: Review 08 (Q1 đến Q5, CAT-R8-01..08, mục 4 đến 5), requirements-v3.2 (REQ-13, REQ-27), F-01 (không đòi sửa).

## Kết luận: CẦN SỬA
Có 0 Nghiêm trọng, 8 Nặng, 11 Nhẹ.

Điểm đạt: có một cổng duyệt tên "ĐK 2" gom nguồn, quyền theo mục đích, nhãn, riêng tư, nhóm và xác nhận chuyên môn. Quy tắc nhóm nghiêm nhất, chặn lách B/C sang A khi đổi nhóm, tự duyệt biên tập khác xác nhận chuyên môn, ví dụ kb-004 và kb-003, hiện tên người duyệt kèm vai (ĐK 22) đều có mặt. Không có chỗ nào ghi PO đã duyệt. F-02 ĐK 47 giữ #35 mở (BLOCKED_DECISION). F-12 dùng màn kết quả trong ứng dụng, không thêm thư. CH-03 và CH-04 bám đúng Q1 và Q4. Phần dưới là chỗ còn hở.

## Phát hiện Nặng

**R12-01 · Nặng · Cổng duyệt áp literal cho "hủy duyệt" gây chặn thu gỡ; hủy duyệt không có hiệu lực ngay**
- Vị trí: F-07 ĐK 2, "Cách hoạt động" bước 2, so với ĐK 3 và ĐK 5.
- Trích: "duyệt (và hủy duyệt, đổi nhóm, đổi quyền) chặn nếu thiếu nguồn, quyền ... hoặc ... xác nhận chuyên môn ... đủ thì công bố". ĐK 3: "'Hủy duyệt' = đưa bản đã công bố về nháp với lý do, ghi nhật ký".
- Vì sao: Đọc đúng chữ thì bài mất nguồn hoặc mất xác nhận lại không hủy duyệt được, vì cổng chặn khi "thiếu mục". Hướng an toàn (gỡ khỏi người dùng/AI) phải luôn được phép. Hai ĐK lại mô tả hủy duyệt khác nhau (ĐK 2 gắn cổng, ĐK 3 không). ĐK 5 chỉ đòi "ngay lập tức" cho thu hồi, không cho hủy duyệt, nên không rõ bản về nháp có ngừng ở Khám phá/AI ngay không. Q5/CAT-R8-01 nói cổng áp cho đường "công bố/hủy duyệt/đổi phân loại", nhưng ý là không có đường nào lách. Không có nghĩa là chặn việc gỡ.
- Sửa: Tách rõ: (a) mọi đường dẫn tới trạng thái công bố (duyệt, duyệt lại sau hủy, đổi nhóm/quyền có hiệu lực công bố) phải qua cổng; (b) hủy duyệt và thu hồi luôn được phép, chỉ cần lý do, có hiệu lực ngay như ĐK 5; (c) thêm ca kiểm "hủy duyệt khi nguồn đã mất quyền vẫn thực hiện được".

**R12-02 · Nặng · ĐK 24: rút một mục đích hoặc đổi quyền không nói bài còn phục vụ mục đích nào, từ lúc nào**
- Vị trí: F-07 ĐK 24 (và ĐK 23).
- Trích: "bài bị ảnh hưởng chuyển về trạng thái cần rà (không tự duyệt lại); quyền công bố hết hạn thì bài và metadata do CAT kiểm soát ngừng hiển thị".
- Vì sao: Chỉ "hết hạn quyền công bố" có hiệu lực ngừng rõ. Với nguồn bị hạn chế, rút quyền AI, rút quyền trích dẫn, hoặc "đổi quyền", không nêu bài (a) có ngừng ngay cho mục đích bị rút không, (b) có tiếp tục phục vụ mục đích còn quyền trong lúc "cần rà" không. "Cần rà" cũng không thuộc ba trạng thái REQ-16. Model §4 nói đây là trạng thái công việc rà riêng, nhưng F-07 không viết như vậy. CAT-R8-04 đòi "mọi bài phụ thuộc phải được rà lại"; khoảng hở là AI vẫn dùng căn cứ hết quyền cho tới khi admin rà.
- Sửa: Ghi: từ lúc nguồn đổi quyền, mục đích bị rút ngừng ngay ở yêu cầu kế tiếp (như ĐK 5); các mục đích còn quyền chỉ tiếp tục khi quyền đó còn hợp lệ theo đúng nguồn; "cần rà" là cờ công việc, không đổi trạng thái dữ liệu. Thêm ca "rút riêng quyền AI, quyền đọc còn".

**R12-03 · Nặng · Một quản trị viên vẫn tự quyết phân loại ở ba chỗ ngoài "đổi nhóm", nên cổng B/C bị né**
- Vị trí: F-07 ĐK 3, ĐK 25, ví dụ kb-004, bảng "Nhóm nội dung" và "Xác nhận chuyên môn".
- Trích: "người nhập đánh dấu, người duyệt kiểm căn cứ"; ĐK 3: "Nhóm A: có thể công bố khi đủ nguồn, quyền, nhãn, kiểm riêng tư"; "Đổi nhóm B/C → A ... cần ... người khác". Bảng: "sửa lỗi trình bày không đổi ý nghĩa có thể tái dùng với ghi phạm vi thay đổi".
- Vì sao: Cơ chế "người khác rà" chỉ kích hoạt khi có thao tác đổi nhóm. Ba đường không kích hoạt nó:
  (1) bài mới nhập thẳng là A (nhóm ban đầu do chính admin đánh dấu rồi tự duyệt biên tập; không ai độc lập kiểm căn cứ phân loại);
  (2) bản v2 của bài A thêm nội dung quy tắc/diễn giải mà nhóm không đổi (ĐK 3 chỉ nói "đổi A → B/C sau duyệt", không nói hệ thống buộc đánh giá lại nhóm mỗi phiên bản);
  (3) admin tự tuyên bố "chỉ sửa trình bày" để dùng lại xác nhận cũ của bản B.
  Q5: "người duyệt phải kiểm căn cứ"; pilot một admin thì không có "người duyệt" độc lập, nên đây là lỗ hổng B/C→A không qua đổi nhóm.
- Sửa: Ghi rõ nguyên tắc: nhóm A chỉ tự duyệt được khi bản ghi phân loại có căn cứ ngắn (vì sao không có khẳng định chuyên môn mới) và được kiểm lại ở mỗi phiên bản; các dấu hiệu bắt buộc phân B (có quy tắc tính, công thức, ý nghĩa/diễn giải theo phương pháp, nhãn phương pháp khác "chung") không cho phân A. Tái dùng xác nhận khi "không đổi ý nghĩa" cần người xác nhận hoặc người có thẩm quyền khác ghi nhận, không phải người nhập tự ghi. Thêm ca kiểm cho ba đường trên.

**R12-04 · Nặng · Không có chặn "người xác nhận chuyên môn" trùng người nhập/duyệt; admin có thể tự ghi bản ghi xác nhận**
- Vị trí: F-07 "Ranh giới trách nhiệm" (vai), ĐK 3, ĐK 22; UX §3 action "ghi nhận xác nhận chuyên môn".
- Trích: "người xác nhận chuyên môn là vai riêng (có thể ngoài ứng dụng, ghi bằng chứng)"; ĐK 3: "người nhập tự duyệt biên tập, ... không tạo xác nhận chuyên môn". UX: "ghi nhận xác nhận chuyên môn (người, phạm vi, version, ngày, bằng chứng)".
- Vì sao: "Không tạo xác nhận" chỉ nói việc tự duyệt không sinh ra bản ghi. Nhưng nếu xác nhận do admin gõ vào ("người" là trường tự do, bằng chứng là tệp/văn bản), admin duy nhất có thể nhập tên chính mình hoặc một tên bất kỳ, và nhóm B/C công bố được. Không có điều kiện: người xác nhận khác người nhập/duyệt, bằng chứng đính kèm kiểm được, ca kiểm tương ứng. Ca 22 chỉ chặn "chờ 24 giờ", chưa có ca "admin ghi mình làm người xác nhận". "Single admin self-approval ≠ professional confirmation" mới ở mức câu chữ.
- Sửa: Thêm vào ĐK 2 và ĐK 3: xác nhận chỉ hợp lệ khi người xác nhận khác tài khoản đã nhập và duyệt bài đó, có bằng chứng (tệp/tham chiếu và ngày) và phạm vi (bộ môn, phương pháp, phiên bản). Nếu admin ghi hộ người ngoài thì lưu cả "người ghi" và "người xác nhận". Thêm ca "admin tự ghi tên mình" và "bằng chứng trống" bị chặn.

**R12-05 · Nặng · Điều kiện đặc thù của nhóm B và C theo Q5 không có trong F-07 (chỉ có "có xác nhận")**
- Vị trí: F-07 ĐK 3 (đoạn "Nhóm B, C"), bảng "Nhóm nội dung", ĐK 2; so với Review 08 Q5 và model §3.
- Trích: ĐK 3 xếp "Nhóm B, C: giữ nháp cho tới khi có xác nhận chuyên môn (người, phạm vi, phiên bản, ngày, bằng chứng)" như một khối. Q5 nhóm C: "Phân biệt lời gợi mở biên tập với khẳng định ...; nội dung hỗ trợ khẩn cấp cần xác minh phù hợp thị trường. Không công bố chẩn đoán hay dự đoán chắc chắn". Q5 nhóm B: "Thể hiện đây là quy ước/diễn giải truyền thống, không là chứng cứ khoa học".
- Vì sao: Model §3 có nhắc "rà chuyên môn tâm lý và thị trường", nhưng F-07 là văn bản nghiệm thu và không có ĐK nào. Xác nhận kiểu "Thần số học–Pythagoras" không đủ cho K2-17/18 (tâm lý, tình huống khẩn). Không có ĐK buộc bài B hiển thị là quy ước/diễn giải truyền thống, không có chặn chẩn đoán/dự đoán chắc chắn ở nhóm C. Đó là điều kiện công bố mà PO đã nêu.
- Sửa: Thêm ĐK riêng: B hiển thị nhãn quy ước/diễn giải truyền thống; C cần người xác nhận đúng chuyên môn tâm lý và (nếu có nội dung khẩn cấp) xác minh phù hợp thị trường, kèm ca "bài C có câu chẩn đoán/dự đoán chắc chắn bị chặn". Phạm vi xác nhận của C ghi lĩnh vực tâm lý chứ không chỉ "bộ môn, phương pháp".

**R12-06 · Nặng · "Trích dẫn công khai" và "có điều kiện" chưa xác định; ví dụ kb-004 mâu thuẫn với việc luôn hiện nguồn**
- Vị trí: F-07 bảng "Quyền sử dụng theo mục đích", ví dụ kb-004, ĐK 14, ĐK 23; F-01 ĐK 11 (hiện nguồn tên, vị trí, bản); model §5 ("tạo trả lời và dẫn nguồn").
- Trích: kb-004 "đọc: có; AI: có; trích dẫn: không"; bảng: "được phép / có điều kiện ghi rõ [Đ] / không rõ / không được phép".
- Vì sao: F-01 đòi trang bài hiện tên nguồn và vị trí, và AI dẫn nguồn. Nếu "trích dẫn: không" nghĩa là không được nêu nguồn công khai thì kb-004 không công bố được theo F-01. Nếu chỉ nghĩa là không được trích nguyên văn thì F-07 chưa nói. Ngoài ra ĐK 14 chặn "không rõ/không được phép" nhưng không nói "có điều kiện" thì duyệt thế nào: coi như được hay như không rõ. ĐK 23 có ca đọc/AI/đối chứng nhưng không có ca cho mục đích trích dẫn. CAT-R8-04 đòi tách rõ "điều kiện theo mục đích đọc, AI và trích dẫn".
- Sửa: Định nghĩa một dòng cho từng mục đích (đặc biệt: "trích dẫn công khai" = hiện nguyên văn đoạn nguồn hay hiện tham chiếu nguồn; hiện tên nguồn luôn bắt buộc theo F-01). Quy định "có điều kiện" chỉ duyệt khi điều kiện được ghi và kiểm được, nếu không coi như "không rõ". Sửa ví dụ kb-004 cho khớp, và thêm ca cho mục đích trích dẫn.

**R12-07 · Nặng · F-12 mục 8/ĐK 12(d) [S] phụ thuộc "xác minh tài khoản" chưa có, và đụng F-02 ĐK 8 + ĐK 47**
- Vị trí: F-12 mục 8, ĐK 12(d)(e); F-02 ĐK 8, ĐK 47.
- Trích: F-12: "màn kết quả xử lý trong ứng dụng sau khi xác minh tài khoản"; ĐK 12(d) "sau xác minh chủ tài khoản xem được màn kết quả xử lý" gắn [S]. F-02 ĐK 8: "khi sai mật khẩu, email lạ, tài khoản khóa, ... thì cùng một thông báo". ĐK 47: phương thức xác minh "Dev đề xuất, PO chốt", BLOCKED_DECISION.
- Vì sao: Tài khoản bị khóa vi phạm đăng nhập đúng vẫn nhận thông báo trung tính giống người lạ (F-02 ĐK 8), và đặt lại mật khẩu không gỡ khóa (F-12). Vậy chủ tài khoản "xác minh" bằng cách nào để thấy màn? Chưa có định nghĩa nào; F-02 ĐK 47 còn mở. Ghi [S] khiến ca có vẻ kiểm được ngay trong khi điều kiện tiên quyết chưa tồn tại. Q3 yêu cầu: nếu luồng hạn chế không cho chủ đã xác minh xem màn thì trình phương án email trung tính qua CH. Hiện không có điểm nào ghi nhận phép thử này.
- Sửa: Đổi ĐK 12(d) thành [B] hoặc BLOCKED_DECISION phụ thuộc F-02 ĐK 47 (và nêu đường xác minh, ví dụ qua kênh khôi phục đã chấp thuận); thêm điều khoản "nếu không có đường xác minh hợp lệ cho tài khoản bị khóa thì mở CH phương án email trung tính, không tự thêm". Chỉnh F-02 ĐK 8 để nêu ngoại lệ có kiểm soát hoặc ghi rõ sự phụ thuộc.

**R12-08 · Nặng · Vai trò mới trong KM/CH-05 mà F-07 không định nghĩa; chủ thể của bước "rà phân loại" và "xác minh nguồn" mơ hồ**
- Vị trí: model §4 (bảng action), UX §3, §5; CH-05; F-07 "Ranh giới trách nhiệm" và ĐK 3, ĐK 25.
- Trích: model: "người có thẩm quyền về nguồn", "biên tập viên/admin", "người rà chuyên môn", "người có quyền"; F-07 ĐK 25: "người khác có thẩm quyền". Model §4 cuối: "Vai mới nào ngoài baseline: trình PO, không tự mở".
- Vì sao: F-07 chỉ có quản trị viên và người xác nhận chuyên môn. Model dùng thêm ít nhất bốn vai/tên gọi mà không phải vai baseline, nhưng CH-05 không liệt chúng trong bảng "làm rõ so với mới", nên PO không thấy mình đang được hỏi về vai mới. ĐK 25 ("người khác có thẩm quyền") không nói người này là vai nào, có phải người xác nhận chuyên môn hay admin thứ hai, nên không thể viết ca kiểm. Cổng phân loại là điểm then chốt của Q5, nên chủ thể không thể để mơ hồ.
- Sửa: Thống nhất bộ vai tối thiểu (quản trị viên, người xác nhận chuyên môn; "người rà phân loại" = một trong hai, ghi rõ). Xóa hoặc đánh dấu [Đ] các vai khác trong model/UX. Thêm hàng "vai mới (nếu có)" vào CH-05.

## Phát hiện Nhẹ

- **R12-09 · Nhẹ** · F-06 có hai ĐK đánh số 25 (dòng "B2-06-02" và dòng "Oracle hỏi tiếp cụ thể"). Mã F06-25a..25d mơ hồ. Cũng F-06 ĐK 12 viết "PO chọn A/B/C ở CH-03" trong khi CH-03 chỉ có xác nhận hoặc "nhánh B" (giữ REQ-39). Đánh lại số (ví dụ 27) và thống nhất tên lựa chọn.
- **R12-10 · Nhẹ** · CH-05 tham chiếu "model §4.2" ba lần; trong model, đối tượng và quan hệ ở §2 (§4.2 là số mục của Review 08). Sửa tham chiếu.
- **R12-11 · Nhẹ** · UX KM-S05 có "kiểm xung đột", KM-S04 có "so sánh version", KM-S08 Test & Quality, trong khi CH-05 ghi Source Evidence/Quan hệ "không UI riêng" và hoãn dashboard. Làm rõ các mục này là ngoài MVP hoặc là bộ lọc/văn bản; tránh thành mở rộng phạm vi ngầm.
- **R12-12 · Nhẹ** · Model và UX hầu như không dùng dấu [Đ] cho đề xuất mới (phân nhóm 20 mục, KB-Pxx, mặc định phương án B, bảng quyền). Đầu tài liệu chỉ ghi chung "đề xuất". Gắn [Đ] vào các đề xuất cụ thể để khớp quy ước F-07.
- **R12-13 · Nhẹ** · Model §1: bảng so sánh có nhận định chi phí ("cao nhất", "thấp nếu dùng sẵn") và cột Pilot ghi "Có (thư mục)" như đã chọn, dù ngay sau đó ghi "chưa xác minh license, giá". Bỏ nhận định chi phí hoặc ghi "chưa biết"; ghi cột Pilot là "đề xuất [Đ]". Không có tên nhà cung cấp được chọn mới ngoài SharePoint/NotebookLM/Drive vốn có trong sơ đồ PO, nên mục này chỉ Nhẹ.
- **R12-14 · Nhẹ** · Model §3 xếp K2-03 (Thiếu giờ sinh, "phần giới hạn đầu vào") và K2-09 vào nhóm A theo "phần". Theo nguyên tắc nhóm nghiêm nhất, mục có phần quy tắc/diễn giải là B. Tách mục hoặc xếp B.
- **R12-15 · Nhẹ** · F-07 bảng phiên bản: "trích dẫn lịch sử còn hợp lệ" không định nghĩa "hợp lệ"; và chưa nói thu hồi cấp bài có kéo theo bản v1 "đã thay" không tra được hay không.
- **R12-16 · Nhẹ** · F-07 ĐK 25 không nói ghi lại người rà phân loại, căn cứ và ngày trong nhật ký. ĐK 10 ghi "F07-10a..10d" nhưng liệt kê nhiều hơn bốn mục kiểm.
- **R12-17 · Nhẹ** · F-01 hiện nhãn "Kiến thức đã duyệt" cho mọi bài đã duyệt. Bài nhóm A tự duyệt biên tập hiển thị tên + vai "duyệt biên tập" (ĐK 22), nhưng F-07 chưa nói rõ nhãn này không bị hiểu là xác nhận chuyên môn, và xử lý khi quản trị viên chưa có "tên hiển thị đã công bố". Ghi chú rõ, không sửa F-01.
- **R12-18 · Nhẹ** · F-04 ĐK 8 viết thành viên đủ quyền thấy "bản đã xác nhận gần nhất ở phạm vi Thành viên [Đ]"; ĐK 28(b) và bước 9 viết thấy "bản sửa". Thống nhất một cách viết (bản vừa lưu thay thế).
- **R12-19 · Nhẹ** · CH-04 "không đổi ngân sách chi" chưa kiểm chứng (một mẫu thư có thể đổi chi phí gửi); và nêu "nếu PO muốn" trong khi đúng điều kiện Q4 là "REQ-27 không bao phủ sự kiện" (đã kiểm). Nêu thẳng kết quả kiểm tra là điều kiện Q4 đã thỏa, để PO chỉ chọn A/B.
- **R12-20 · Nhẹ** · F-07 "Quyết định cần PO" ghi "Q5.5, Review 08 Q5" ở đầu phần Phân loại: tham chiếu "Q5.5" không tồn tại trong Review 08. Sửa thành Q5.

## Đối chiếu theo từng mục yêu cầu

1. F-07: một cổng duyệt có (nhưng xem R12-01, 03, 04, 05); tier A/B/C và nhóm nghiêm nhất có, nhưng đường B/C→A không qua đổi nhóm còn hở (R12-03); tự duyệt ≠ xác nhận mới ở mức chữ (R12-04); tên + vai người duyệt đạt (ĐK 22, ví dụ), nên vẫn cần ghi chú nhãn (R12-17); phiên bản và thu hồi cơ bản đạt, còn mơ hồ nhỏ (R12-15); quyền theo mục đích có nhưng chưa xác định đủ (R12-06); số ĐK dẫn chiếu đúng (ĐK 2, 3, 14, 23, 24, 25), trừ R12-10, R12-16.
2. KM: khớp sơ đồ PO về luồng; không chọn nhà cung cấp mới, không có giá; không giải pháp kỹ thuật ngoài tham chiếu Design; không ghi PO đã duyệt. Vấn đề: R12-08, 11, 12, 13.
3. CH-03: trung thành Q1, không nói PO duyệt văn bản, số lượt 6 giữ "chưa chốt". CH-04: có điều kiện, đúng một thư trung tính, chưa gửi thư nào. CH-05: không nói PO duyệt, nhưng R12-08, R12-10.
4. F-02 ĐK 47 không đóng #35 (đạt). F-12 dùng màn trong ứng dụng, không thêm thư (đạt), nhưng R12-07.
5. Nhất quán chéo: F-11 ĐK 19 khớp CH-04 và Q4 (đạt); F-04 khớp Q5/CAT-R8-05 (đạt, R12-18); F-06 trùng số ĐK (R12-09).

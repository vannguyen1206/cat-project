# Danh mục bàn giao nghiệp vụ (hiện hành, 2026-12-21, sau Review 11 và vòng hợp nhất)

**Chỉ F-01 bản 3 là đã được PO duyệt phạm vi nghiệp vụ (chưa "Hoàn thành").** "AI rà ĐƯỢC" là tác tử AI ở mức đặc tả, **không phải duyệt của PO, không phải người rà**. Không phải gói duyệt kỹ thuật, bảo mật, chi tiêu hay pilot thật. Lịch sử: `phu-luc-lich-su-ban-giao.md` (Review 08), `phu-luc-lich-su-review-09.md`.

**Ba cột (Review 10 mục 9):** A = **sẵn sàng trình PO** (đúng phạm vi ghi trong ô, kèm md5); B = **PO đã duyệt đúng phiên bản và giao Dev đánh giá** (hiện **chỉ F-01**); C = **chờ quyết định/chuyên môn/Dev** (chủ trì, điều kiện đóng). "Đủ phát hành thật" tách riêng ở mục 4. Phạm vi trình là **theo từng ĐK được liệt kê**, không phải "toàn bộ tính năng". PO duyệt từng bản đúng md5; một câu đồng ý chung không có hiệu lực cho cả danh mục.

**Đọc mục nào (22/12/2026, R26-03):** phạm vi hiện hành ở **mục 1 và mục 7**; mục 6 là bản Review 11, giữ làm lịch sử. "Sẵn sàng trình PO" ở F-10, F-11 nghĩa là chữ đã đủ để PO xem, không phải Dev được làm. Khác nhau thì phiếu `handover/phieu-trinh-D1.md` và CH-07 bản 2 mục 0 quyết phạm vi.

## 1. Nhóm bàn giao G0..G4 (dự thảo) theo phạm vi ĐK
| Nhóm | Tính năng, phạm vi ĐK | md5 hiện tại | A. Sẵn sàng trình PO | B. Đã duyệt, giao Dev | C. Chờ (chủ trì, điều kiện đóng) |
|---|---|---|---|---|---|
| G0 | F-01 baseline | `c0fa9d1d609bfe2d25ed24676f9ff1ad` | — | Đã duyệt bản 3, giữ nguyên | CH-06 riêng (PO) |
| G1 | F-02, phần độc lập theo phiếu D1 mục 3A | `3050bc8288e118555c8f9af6d358400a` | ĐK 1–12, 16, 17, 19, 21–39 (22–26, 39: vế hiển thị và sổ quyền, thử với cổng AI giả), 41–43, 45, 46, 50; ĐK 13–15, 18, 20 **chỉ vế cổng và điều hướng, 15 và 18 trừ đích chuyên gia**; ĐK 40, 44 **chỉ ca 1, ca 2**; ĐK 49a, c, g và vế cổng giả của 49d, f | — | **ĐK 51, đích "Đặt lịch" và "Xem hồ sơ", vế chuyên gia của ĐK 15, 18: đi cùng D6 (PO)**; ĐK 47, 48 và ca 3 của ĐK 40, 44 (#35): PO + Dev; ĐK 49b, e, vế AI thật của 49d, f: CH-03; vế [B] của ĐK 13–15, 18, 20, 24–27: đợt của tính năng đích |
| G1 | F-03 ĐK 1–27 | `31f709fe7f524291ecfd727867e281ff` | ĐK 1–27 | — | ĐK 28 nhãn "Chuyên gia tại thời điểm trả lời": PO |
| G1 | F-04 ĐK 1–28 | `bfc5a8c061ccec4bb15d3a3785e5fc0c` | ĐK 1–28 | — | ĐK 29: PO chọn giữa F-04 ĐK 29 và F-10 ĐK 9; đếm lọc: Dev |
| G1 | F-05 ĐK 1–25 | `7af3a833b4d9195db650ab94372027aa` | ĐK 1–25 | — | ĐK 26 (REQ-38 nhãn lời gốc/AI): PO |
| G1 | F-09 ĐK 1–24 (vế [S]) | `5c47f003d3a80b118a9ad2ee8e7ff7d6` | ĐK 1–24; ĐK 22 phần [S] | — | ĐK 22 hỏi tiếp: CH-03; ĐK 25 tiêu chí "đủ lối vào": PO/UX |
| G2 | F-10 bản hiện hành, ĐK 1–9, 17–29 (mục 10–16 là quy tắc, không phải ĐK) | `25e8fe2ba728ae48b7ae1d82561df4d6` | **Độc lập CH-07:** ĐK 1–5, 8, 17, 18, 21, ĐK 19 trừ vế phản hồi mới. **Chỉ trình cùng CH-07 phần A:** ĐK 6 và 20 theo chữ đã sửa, 22–24, 26, 28, 29. **Cùng CH-07 phần B:** ĐK 7 (vế giá 0), 25, 27 | — | CH-07 phần A, B (PO); ĐK 9, 19, 29 nhãn và quyền sau ngưng: Q05 (PO); ĐK 20 danh mục gói: PO; ĐK 26: chưa có người xử lý phản ánh |
| G2 | F-11 bản hiện hành, ĐK 1–13, 19–54 (mục 10–18 trong danh sách đầu là quy tắc) | `6d3c4f35d560bc95f186aabf10026ad1` | **Phần sau khi có lịch, độc lập CH-07:** ĐK 2–7, 9–11, 13 (vế vắng mặt), 20, 21. **Chỉ trình cùng CH-07 phần A:** ĐK 23–27, 30–46, 48–54. **Cùng phần B:** ĐK 28. ĐK 1, 8, 12, 22 là chữ luồng cũ: chỉ đọc theo ĐK 23, 30, 36, 48, 49, không giao theo chữ cũ | — | **CH-07 phần C (ĐK 29, 47, cột có phí ở ĐK 42): giữ đóng**; ĐK 19 thư: CH-04; ĐK 50, 51 chữ REQ-14: CH-DRAFT-A; ĐK 53 thư mới: CH-07 mục 2.9; ĐK 39, 54 cách đếm: F-14; ĐK 51, 52: chưa có người trực, người thay |
| G2 | F-12 ĐK 1–12, 15–18 (+ĐK 20–21 đề xuất) | `44c49d490c2c0b9c9dcce247450a8afc` | ĐK 1–12 (trừ (d)), 15–18 | — | ĐK 12(d), 13 vế xóa, 14, 19: bảng chế tài, hạn khóa, đường xóa khi bị khóa (PO, #35, F-13) |
| G2 | F-13 ĐK 1–17, 19 | `5688bd08b9767df223f5b4d53b11c21d` | ĐK 1–17, 19 (vế [S]) | — | ĐK 18 xóa khi bị khóa: PO/Dev; ngoại lệ pháp lý mục 12: PO; TTL/sao lưu: Dev |
| G2 | F-14 ĐK 1–18 | `b2dee2bb37699ace02a3774765ac6b13` | ĐK 1–18 | — | ĐK 19 kỳ chi theo tháng VN: Dev đánh giá + PO; chi 35+15 USD chưa duyệt |
| G3 | F-07 bản 9 (ĐK 1–35; bản 6 = a301ec21… PO đã đọc) | `309a2d499f55ce0178a2334d9cec3b5f` | ĐK 1–35 (bản 6, R-15 ĐƯỢC) | — | ĐK 36–37 [Đ]: PO; danh mục A, người rà phân loại, người rà B/C; CH-05 |
| G3 | F-06 ĐK 1–26, 29–31 | `d3b01c632f9cf852a8c39e226ad74068` | ĐK 1–26, 29–31 (vế [S]) | — | ĐK 27 hỏi tiếp + CH-03; ĐK 28 cụm đáng lo [B]; ĐK 32 REQ-38; benchmark thật: ngoài đợt |
| G4 | F-08 ĐK 1–33, 35 | `544fce5845cb7767daf98c40cb5ccc70` | Hành vi chọn phương pháp (không nghiệm thu số) | — | ĐK 34, 36 (Y/Đ/11/22/33): chuyên môn; Golden, dung sai, A2-001 cách ly; CH-02 |

Ghi chú phạm vi rà: F-02..F-14 có thêm 41 ĐK Review 10 [Đ] đề xuất (R-16a, R-16b), R-18 rà delta (3 Nặng, đã sửa); R-20 đã rà lại ba lỗi Nặng R-18: hết Nặng (F-12 ĐK 19/mục 8 vừa thêm "nếu và khi PO chọn đường"; chưa rà lại). F-07 bản 6 (md5 `a301ec21…`, PO đã đọc) đã R-15 ĐƯỢC; bản 7 thêm ĐK 36–37 và vài chỗ chữ sau R-18, **chưa rà lại**.

**Ghi chú md5 (2026-12-22, sau R-25):** md5 ở mục 1–2 đã tính lại cho các tệp đổi khi đóng lỗi Nhẹ R-24: F-03, F-04, F-05, F-06, F-08, F-09, F-10, F-11, F-12, F-13, F-14 (phần lớn chỉ đổi dòng "Mức" về bản mẫu; F-10, F-11, F-14 đổi thêm chữ ở ĐK đề xuất), CH-DRAFT-A, dịch vụ chuyên gia, ca mẫu P1. F-01, F-02, F-07 không đổi. R-26 đã rà lại phần này. **Sau R-26** md5 tính lại lần nữa (F-11 đổi ở ĐK 40; CH-07, dịch vụ chuyên gia, ca mẫu P1, kiểm kê màn); phạm vi F-02, F-10, F-11 viết lại theo D1 và CH-07 bản 2; phần sửa này chưa rà độc lập. Chi tiết: `reviews/R-25-dong-loi-nhe-r24.md`, `reviews/R-27-dong-loi-r26.md`.

## 2. Đề xuất thay đổi và tài liệu thiết kế
| Tài liệu | Tệp | md5 | Tình trạng |
|---|---|---|---|
| Phiếu quyết định (5 nhóm) | `changes/lich-su-review/phieu-quyet-dinh-review-10.md` | `2da42ee35ad9d3400ad8108e6827ba8b` | Chờ PO, mỗi nhóm trả lời riêng |
| CH-03 | `changes/CH-03-ngu-canh-hoi-tiep-ai.md` | `451c80571522cf2e2df084eba108f0f3` | Nguyên văn không đổi; chờ PO |
| CH-04 | `changes/CH-04-thong-bao-can-kiem-tra.md` | `fdabae8cc7676d857e53a806595c8da5` | Không đổi; chờ PO |
| CH-05 | `changes/CH-05-knowledge-model-toi-thieu.md` | `986f07ada0c904323eda400f56826559` | Không đổi; chờ PO |
| CH-06 bản 2 | `changes/CH-06-danh-dau-huu-ich-tren-kham-pha.md` | `276e5cb398c9f5f0673d4a840206674b` | Bổ sung biến thể phiên bản; chờ PO |
| CH-07 bản 2 (mã tạm) | `changes/CH-07-dat-lich-truoc-mua-sau.md` | `c1926367bf4733fab3f08e9e5571504f` | Dự thảo; ba phần A, B, C chọn riêng; chờ PO |
| CH-DRAFT-A (mã tạm) | `changes/CH-DRAFT-A-cam-ket-chuyen-gia-va-phan-anh.md` | `9138403f9884c7ed70f647e5a340c0e6` | Dự thảo, cần kiểm sổ trước khi cấp mã; chờ PO |
| Dịch vụ chuyên gia và thanh toán | `design/dich-vu-chuyen-gia-va-thanh-toan.md` | `004b5ae2fdcdc5c521d7ada841a8e5a7` | Bản nháp |
| Sổ rà ngược (60 dòng) | `design/so-van-de-ra-nguoc.md` | `e2cf54dada6ab25eaee807719f821eab` | Bản nháp; DSP-04 đã sửa thành "Thiếu một phần", bảng 8/27/4/9/4/2/6 = 60; thêm mục Review 11 (RR11-01..24) |
| Ca mẫu P1 | `design/ca-mau-chuyen-gia-p1.md` | `15bfb1bd435eee806516a3e356037cf5` | Bản nháp; quy tắc biên là đề xuất |
| Vận hành hỗ trợ và mời chuyên môn | `design/van-hanh-ho-tro-pilot.md` | `70788480e42ac031ca3f6ed71c77596e` | Bản nháp; không bổ nhiệm ai |
| Kiểm kê màn (+ quy-chuan-ui, ma-tran-hanh-dong) | `design/ui/kiem-ke-man-hinh.md` | `610eede859fb06ad9e8bd949845edee8` | Bản nháp |
| RS-06 đối chiếu nền tảng | `research/RS-06-doi-chieu-nen-tang-dich-vu.md` | `fedd9b0fa9b80df7dfc1e91ccef5ce71` | Nháp; 11 trang mở được, 5 không; không kết luận pháp lý |

## 3. Dữ liệu, kiểm thử, nội dung, nguyên mẫu
- 112 ca hiện hành: `test-data/bang-112-delta-hien-hanh.csv` + `bang-112-delta-tom-tat.md`: Du_ve 72 (19 nhờ ĐK [Đ] R-16a/b chưa duyệt, tối đa 53 nếu không duyệt, 51 nếu bác cả ĐK Review 12; B2-08-03 và B2-11-06 hạ về Mot_phan sau Review 11), Mot_phan 26, Cho_quyet_dinh 7, Baseline 5, Thieu 1, Hoan 1. **Không phải PASS.** 6 ca nghi ngờ: 3 đóng, 3 còn thiếu vế; 26 ca chưa lấy mẫu: đúng 21, nghi ngờ 5, sai 0. Bản PO cấp `business-112.csv` giữ nguyên; bản làm việc đã sửa bốn dòng ngày 22/12.
- 304 mã là số ID; trừ 3 journey trùng và 2 chỉ số trùng còn 299 đơn vị (`test-data/doi-chieu-12-journey-voi-112.md`).
- Sổ ca KM-T/D8 (có D8-13): `test-data/km-va-d8-ca-kiem.md`; fixture delta `test-data/fixtures-delta-review10.json`; DSP-01..24 `test-data/dsp-ca-kiem.md` (12 GAP). Tất cả NOT RUN.
- **A2-001:** `test-data/errata/`. JPL đọc được 10 thiên thể: 8 khớp, **Sao Hỏa lệch +59,99°, Sao Thổ +30,01°**; ứng viên sửa 327,583333 và 40,400000 (chưa phải Golden; JPL và FindYourFate không tính độc lập; Astrodienst không mở được; cần người mở lại bằng tay). 30 ca trực tiếp, 21 gián tiếp bị cách ly; danh sách tệp nhắc A2-001 ở `test-data/errata/quarantine-map.md`.
- Nội dung: `knowledge-draft/phieu-6-bai-A.md` (toàn văn 6 bài), 10 gói B/C chưa là bài; đủ quyền: 0; đã duyệt: 0.
- Nguyên mẫu: `prototype/ux-luong/` (UX01..08, desktop 1280 và 390; 549 kiểm tự động đạt, 0 trượt, 0 ca gán cứng (22/12, số cuối ghi ở R-22); khung sản phẩm tách khỏi ngăn thử nghiệm; ảnh AI xem một phần, chưa người nào xem, lỗi còn lại và màn chưa kiểm ghi ở `reviews/R-17-quan-sat-ban-mau-ux.md`), `km-hanh-trinh.html`, `km-admin.html`: không phải phần mềm CAT.
- Rà: R-16a/b, R-17, R-18 (CẦN SỬA 3 Nặng, đã sửa), R-19 (ĐƯỢC), **R-20 (CẦN SỬA 1 Nặng F-07 ĐK 36(d) vs ĐK 3/22: đã sửa bằng thứ tự áp dụng, chưa rà lại)**. Không có người rà.

## 4. Điều kiện phát hành thật (tách khỏi đánh giá kỹ thuật)
Nguồn/quyền theo mục đích (đủ: 0 bài); xác nhận chuyên môn (chưa người); Golden và dung sai (0 ca mức 4–5; A2-001 cách ly); benchmark AI (chưa chạy); người trực hỗ trợ và người thay (chưa); mô hình dịch vụ/tiền (chưa chọn); ý kiến luật sư VN; bảo mật; ngân sách 35 + 15 USD (chưa duyệt chi); nghiệm thu phần mềm thật (0 ca). Không chờ các điều kiện này để Dev đánh giá nhóm độc lập bằng dữ liệu giả.

## 5. Không làm
/spec-plan, /spec-build, /spec-accept, /spec-release; giải pháp kỹ thuật; mã sản phẩm; dịch vụ thật; chi tiền; liên hệ người ngoài; commit/push; ghi nhận duyệt thay PO.

## 6. Phạm vi bàn giao độc lập theo Review 11 mục E (đề xuất, PO chưa duyệt)
*Lịch sử 21/12/2026. Phạm vi hiện hành: mục 1 và 7.*

Mỗi phạm vi: phiên bản và checksum lấy ở mục 1–2; ĐK cụ thể ở mục 1; ca kiểm tương ứng ở mục 3 (tất cả NOT RUN); kết quả rà độc lập là R-18/R-19/R-20 do tác tử AI, không phải người.
| Phạm vi | Gồm | Đã đổi trong Review 11 | Rà độc lập | Phụ thuộc/ngoại lệ mở | PO cần xác nhận |
|---|---|---|---|---|---|
| E1 Bàn giao nghiệp vụ (F-02..F-05, F-09, F-10, F-11) | ĐK ở cột A mục 1 | Tách [S]/[B] ở F-02 ĐK 49, F-09 ĐK 22 | R-18, R-20: không còn Nặng | CH-03, #35, F-04 ĐK 29 vs F-10 ĐK 9 | Từng nhóm ĐK [Đ]; chọn phương án F-04/F-10 |
| E2 Tri thức và chuyên môn (F-06, F-07, F-08) | F-07 bản 7, F-06, F-08 | F-07 ĐK 36–37 [Đ], thứ tự áp dụng ĐK 36 vs ĐK 3 | R-20 CẦN SỬA, đã sửa, chưa rà lại | Danh mục A, người rà (chưa có), Golden 0, A2-001 cách ly | Phương án loại A (hiện hành bản 6 hay chặt); ĐK 37 |
| E3 Vận hành và an toàn (F-12, F-13, F-14) | F-12, F-13, F-14, `van-hanh-ho-tro-pilot.md`, `quy-tac-su-co-du-lieu-va-tri-thuc.md` | F-12 ĐK 19, F-13 ĐK 17 sửa; quy tắc sự cố dữ liệu mới; T-01..T-10 chưa đưa vào ĐK | R-20 (một phần: F-12 mục 8 còn sót đã sửa, chưa rà lại) | Người trực, đường dữ liệu (F-13), ngân sách 35+15 chưa duyệt chi | Nhận hay không T-01..T-10 làm ĐK; đường xử lý dữ liệu |
| E4 UI/UX | `design/ui/*`, `prototype/ux-luong` | 8 luồng, tách ngăn thử nghiệm; số kiểm hiện hành ở mục 3 | R-17 vòng 2, R-20 | Ảnh chưa người xem; tương phản, bàn phím, thiết bị thật chưa kiểm | Xem ảnh; các màn nhãn ĐỀ XUẤT |
| E5 Mô hình kinh doanh | `dich-vu-chuyen-gia-va-thanh-toan.md`, CH-DRAFT-A, phiếu quyết định | Hướng "pilot miễn phí" đề xuất | R-19 | Mô hình thu phí sau pilot, pháp lý (chưa có ý kiến luật sư) | Nhóm quyết định 1–2 và đề xuất 1–10 Review 11 |
Cột B (PO đã duyệt giao Dev) vẫn chỉ F-01.

## 7. Gói trình PO theo hành trình D1..D6 (vòng hợp nhất sau Review 11; đề xuất, PO chưa duyệt)
Checksum = md5 hiện tại ở mục 1–2 (tính lại sau vòng hợp nhất). Mỗi dòng: ĐK đưa vào/loại trừ; phụ thuộc; ca kiểm; rà độc lập; lỗi tồn; PO cần xác nhận. Cột A/B/C giữ như mục 1; B vẫn chỉ F-01.
| Đợt | Phạm vi và ĐK | Loại trừ / phụ thuộc | Ca kiểm (NOT RUN) | Rà độc lập | PO cần xác nhận |
|---|---|---|---|---|---|
| D1 | F-01 (không đổi) + phần F-02 độc lập, đúng cột A mục 1 = phiếu D1 mục 3A | ĐK 51, hai đích chuyên gia, vế chuyên gia ĐK 15, 18: đi cùng D6; ĐK 47, 48, #35 ca 3: PO+Dev; CH-06, CH-08 riêng; ĐK 49b, e: CH-03 | B2-02-*, `test-data/luong-doc-luu-ai-ca-kiem.md` | R-18, R-20, R-23, R-24, R-26 | Bốn câu ở phiếu D1 mục 6 |
| D2 | F-03/04/05/09 (ĐK mục 1) + F-04 ĐK 30, F-09 ĐK 26–27 | Phần hỏi tiếp chờ CH-03; "Lưu vào ghi chú từ Khám phá" trái F-01 bản 3: cần CH riêng; F-04 ĐK 29 vs F-10 ĐK 9 | luong-doc-luu-ai-ca-kiem.md | R-23 | Q05, Q08, "Chủ đề của tôi" (chỉ cách trình bày) |
| D3 | F-07 bản 9 | Q11 (nhóm A), Q12 (một bản hiệu lực) còn chờ PO; danh mục A là đề xuất; 6 bài A giữ nháp | km-va-d8-ca-kiem.md (D8-13, 13b), KM-T05.c | R-21 (tự kiểm), R-23 | Q11, Q12 |
| D4 | F-08 bản 5 (ĐK 1–33, 35; ĐK 37–41 [Đ]) | Golden/dung sai/A2-001 cách ly; sửa REQ-27 chỉ là đề xuất | rr11/RRI, bang-112 | R-21, R-23 | Q13, Q15 |
| D5 | F-06 (ĐK 1–26, 29–31, 33–37) + F-14 (ĐK 1–18, 20–24) | Hỏi tiếp chờ CH-03; kỳ tháng giờ VN: Dev xác minh; chi 35+15 USD chưa duyệt; chưa chạy phân tích F-14 ĐK 22 | ai-50, luong-doc-luu-ai-ca-kiem.md | R-23 | Q08–Q10, Q14, nhánh nút "Lưu câu hỏi riêng" |
| D6 | F-10, F-11 theo cột A mục 1 + CH-07 phần A, B; CH-DRAFT-A | Phần C (F-11 ĐK 29, 47) giữ đóng; mốc 24 giờ/12 giờ/báo trước là đề xuất; đi kèm F-02 ĐK 51, F-12 ĐK 21 (vế A1 là bên bị phản ánh [S]; vế người thay [B]), F-12 ĐK 22 (**[B], chờ #35 và PO; không phải điều kiện để D6 chạy**), F-13 ĐK 20, 21 | `test-data/dat-lich-truoc-ca-kiem.md` | R-23, R-24, R-26 | CH-07 mục 0 (từng phần) và mục 4 (từng ý) |
Chưa nâng trạng thái feature nào. Danh mục md5 ở mục 1–2 đã tính lại; gói D1 có thể trình trước, không đợi D6.


## 8. Cập nhật 2026-12-22 (sau Review 12; giữ nguyên mục trước, báo cáo 21/12 không sửa lùi ngày)
- Checksum ở mục 1–2 đã tính lại sau R-24. R-23 rà các tệp ở trạng thái trước khi sửa R23-01 (F-02 sau sửa: xem mục 1); R-24 rà bản sau sửa Review 12 và tìm 1 Nặng (đã sửa; R-26 xác nhận đã đóng).
- **D1:** phiếu riêng `handover/phieu-trinh-D1.md`. Chỉ phần F-02 độc lập; ĐK 51, đích đặt lịch/xem hồ sơ và vế chuyên gia của ĐK 15, 18 giữ chờ vì màn đích thuộc D6 và PO chưa được hỏi; ĐK 47, 48, #35 ca 3 chờ PO+Dev. Không đưa cả F-02 vào cột B.
- **D6 ba phần (CH-07 bản 2):** A = thứ tự bắt buộc và chống mua tắt (F-10 ĐK 22–24, 26, 28, 29; F-11 ĐK 23–27, 30–46, 48–54; đi kèm F-12 ĐK 21 (vế A1 [S], vế người thay [B]), F-12 ĐK 22 ([B], chờ #35 và PO, không chặn D6), F-13 ĐK 20–21; đối chiếu R28-N8, 22/12/2026); B = thử miễn phí 0 đồng (F-10 ĐK 25, 27; F-11 ĐK 28; không phụ thuộc kênh thu phí); C = mô phỏng có phí và đối soát (F-11 ĐK 29, 47 và cột có phí ở ĐK 42; chưa đề nghị duyệt; mở thu phí là quyết định riêng). Đặt lịch thật chỉ chờ A và B.
- F-07 bản 9 (md5 trong mục 1), F-08 bản 5; bản cũ ở `features/baseline/`.
- Bản mẫu: 549 kiểm đạt, 0 trượt (số cuối ghi ở R-22); L01–L32 và LDA-33 đã chạy theo mã ở hai cỡ màn, sáu ca L chỉ "đạt một phần" (L12, L19, L21, L30, L31, L32); phần mềm thật chưa chạy ca nào; bộ ảnh trình PO mới `prototype/screens/ux-luong/trinh-po-r13/` (32 ảnh, AI đã xem; chưa người xem). Ảnh `trinh-po/` và `r12/` là lịch sử, lỗi thời.


> **Ghi chú 22/12/2026:** các md5 trong bảng trên đã cập nhật sau khi sửa đường dẫn khi gom báo cáo từng vòng vào `changes/lich-su-review/`. F-02 cũ `3050bc8288e118555c8f9af6d358400a`, mới `3050bc8288e118555c8f9af6d358400a`. F-01 bản 3 và `requirements.md` không đổi. Bảng đầy đủ: `md5-doi-lien-ket-2026-12-22.md`.

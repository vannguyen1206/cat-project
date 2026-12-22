> PHỤ LỤC LỊCH SỬ (danh mục sau Review 09). Không dùng làm danh mục hiện hành; md5 trong tệp này đã cũ.

# Danh mục bàn giao nghiệp vụ (hiện hành, 2026-12-21, sau Review 09)

**Chỉ F-01 bản 3 là đã được PO duyệt phạm vi nghiệp vụ (chưa "Hoàn thành").** "AI rà ĐƯỢC" là kết quả tác tử AI ở mức đặc tả, **không phải duyệt của PO, không phải người rà**. Không phải gói duyệt kỹ thuật, bảo mật, chi tiêu hay pilot thật. Lịch sử cũ: `phu-luc-lich-su-ban-giao.md`.

**Cách đọc ba cột (theo Review 09 mục 7).** Cột A = đủ điều kiện **trình PO duyệt** (văn bản đã rà delta, không còn Nặng, phần nào chưa quyết thì ghi rõ và tách khỏi gói). Cột B = PO đã duyệt đúng phiên bản và giao Dev đánh giá: **hiện chỉ F-01**. Cột C = chờ quyết định/chuyên môn/Dev. Điều kiện **đủ để Dev đánh giá kỹ thuật** (dữ liệu giả) tách khỏi điều kiện **phát hành thật** (nguồn/quyền, chuyên môn, benchmark, bảo mật/pháp lý, chi phí, nghiệm thu). Không tính nhóm nào phải chờ Golden mới trình.

## 1. Bảng ba cột theo tính năng
| Tính năng | md5 (hiện tại) | A. Đủ trình PO (phạm vi trình) | B. PO đã duyệt, giao Dev | C. Chờ (chủ trì, điều kiện đóng) |
|---|---|---|---|---|
| F-01 Khám phá | `c0fa9d1d609bfe2d25ed24676f9ff1ad` | — | Đã duyệt bản 3 (không sửa; thay đổi qua CH-06) | CH-06 (REQ-46, bản cũ, khung nhìn): PO quyết |
| F-02 Tài khoản, quay lại | `3d0cce8c5fa021c175fbd28b23ab523b` | ĐK 1–46 (R-09, mức đặc tả) | — | ĐK 47, 48 và #35 ca 3: PO (kế hoạch, hạn), Dev (cách chứng minh chủ tài khoản); đóng khi Dev đưa phương án + PO duyệt |
| F-03 Cộng đồng đọc | `0a5ae02c21f75119af238e36680d05be` | Toàn bộ (R-11) | — | — |
| F-04 Đăng bài, trả lời | `18860e4029d4c06275b87aa715c168e7` | Toàn bộ (R-11; ĐK 28 rà delta R-12) | — | Đếm lọc: Dev; mail trả lời phụ thuộc REQ-36 (ngoài pilot) |
| F-05 Ghi chú, nguồn | `89b58763ac22605d977073d26f3cec58` | Toàn bộ (R-10) | — | — |
| F-06 Hỏi AI | `5925444cca327f768338272b1275975c` | Phần ngoài hỏi tiếp (R-07) | — | Hỏi tiếp ĐK 27 + CH-03: PO duyệt văn bản; benchmark AI và ngân sách thật: ngoài đợt này |
| F-07 Quản trị kho tri thức (bản 6) | `a301ec21c26a7c57b275ea8fd28b94a0` | Toàn bộ bản 6 (bản 5: R-12, R-13; delta ĐK 27–35: R-14, R-15 ĐƯỢC); sau R-15 sửa thêm 5 dòng chữ, chưa rà lại | — | PO: văn bản F-07, nhãn A/B/C, người rà phân loại; chuyên môn: người rà B/C; CH-05 |
| F-08 Lá số theo phương pháp | `23d12d49bb25a79febfc7a12d25e29dd` | — | — | Chuyên môn: Golden, nguồn độc lập thứ hai, dung sai; A2-001 Sao Hỏa/Sao Thổ nghi sai chưa giải |
| F-09 Hồ sơ, Tâm sự | `e2dd0dde72160c0a911224661ae67373` | Toàn bộ (R-08) | — | — |
| F-10 Chuyên gia, gói | `62cf4df4fb710fcf324a967578d6eff1` | Toàn bộ (R-08) | — | Nhãn sau tạm ngưng (mục 10): PO |
| F-11 Đặt lịch, bàn giao | `74674c56adb27827705adf53d2a88b96` | Phần ngoài thư mới (R-08; ĐK 19 rà delta R-12) | — | Thư 'Cần kiểm tra': PO duyệt CH-04 |
| F-12 Báo cáo, kiểm duyệt | `01304424128502b09f0b7ffe1d446bdb` | Phần ngoài ĐK 12(d), 13–14 (R-08) | — | Hạn khóa, bảng chế tài, đường xóa khi bị khóa: PO; (d): #35 |
| F-13 Xóa dữ liệu | `196446c0a8d5b7ab1bd3e17a5e0c8484` | Toàn bộ (R-08) | — | Đường xóa cho tài khoản bị khóa: PO/Dev |
| F-14 Hạn mức, ngân sách | `1ac6f455ef507a5c3ef63cf1e55b4c07` | Toàn bộ (R-08) | — | Chi 35 + 15 USD chưa duyệt chi; quy tắc đổi tháng (B2-14-04): thêm ĐK |

"Trình PO" nghĩa là PO sẽ duyệt **từng bản đúng md5 ở cột 2**; Agent không ghi PO đã duyệt. Ghi chú phạm vi rà: "R-xx" nêu biên bản độc lập (AI) gần nhất; chưa phiên bản nào được người rà xác nhận cuối.

## 2. Tài liệu hỗ trợ (md5 hiện tại)
| Tài liệu | Tệp | md5 | Tình trạng |
|---|---|---|---|
| Review 08, Review 09 của PO | `changes/lich-su-review/CAT_Review_09_KM_Closure.md` | `cd5e39e2b9b9124d3c04955c4f9a456f` | Chỉ dẫn của PO, không phải duyệt văn bản (Review 08: changes/lich-su-review/CAT_Review_08_Closure_and_Data.md) |
| CH-03 | `changes/CH-03-ngu-canh-hoi-tiep-ai.md` | `451c80571522cf2e2df084eba108f0f3` | Nguyên tắc đồng ý; văn bản chưa duyệt |
| CH-04 | `changes/CH-04-thong-bao-can-kiem-tra.md` | `fdabae8cc7676d857e53a806595c8da5` | Hướng B (một thư trung tính) để soạn; chờ PO duyệt văn bản |
| CH-05 | `changes/CH-05-knowledge-model-toi-thieu.md` | `986f07ada0c904323eda400f56826559` | Hướng A để soạn; chờ PO duyệt văn bản |
| CH-06 (mới) | `changes/CH-06-danh-dau-huu-ich-tren-kham-pha.md` | `391349ed217703dbdb843511cc7e9133` | Đề xuất, chờ PO |
| KM Model | `design/knowledge-management-model.md` | `c1e2c3d6ef74f61ce5d731eaf21b6e1f` | Bản nháp; mục 2b theo Review 09 |
| KM UX | `design/knowledge-management-ux.md` | `46f8c0c91cfe63aa6d35d543fa3fa055` | Bản nháp; bổ sung Review 09 |
| Sơ đồ PO | `design/assets/so-do-luu-tru-tri-thuc.png` | `a68f24b2f6a80775a372ee3c06408a03` | Ảnh PO gửi |

## 3. Biên bản rà (AI)
R-03..R-11 (cũ); R-12 (CẦN SỬA 8 Nặng) → R-13 (ĐƯỢC); R-14 (delta Review 09, CẦN SỬA 5 Nặng) → R-15 (ĐƯỢC). Số "Đã sửa" nghĩa là văn bản đã chỉnh; chưa ca nào chạy.

## 4. Nguyên mẫu dữ liệu giả
`prototype/f02.html` (+tests/f02.cjs, bản 4); `prototype/km-admin.html` (+tests/km-admin.cjs, 14 kiểm); `prototype/km-hanh-trinh.html` (+tests/km-hanh-trinh.cjs, 4 hành trình, desktop và 390 px, 14 kiểm; ảnh trong `prototype/screens/`); `tests/hanh-trinh-rui-ro.cjs` (21 kiểm mô hình quy tắc). **Không phải phần mềm CAT**; phần mềm thật: 0 ca chạy.

## 5. Dữ liệu, nghiên cứu, nội dung
- 112 ca: `test-data/bang-112-ca-chi-tiet.csv` + `bang-112-ca-tom-tat.md`: Đủ 58, Một phần 40, Baseline F-01 5, Chờ quyết định 7, Thiếu 1 (B2-01-07), Hoãn 1 (B2-04-08). Lấy mẫu rủi ro 32/58 ca "Đủ": đúng 26, nghi ngờ 6, sai 0. Đây là phủ hành vi trên văn bản, không phải PASS. Hai tệp phủ cũ (`phu-hanh-vi-bo-02-phan-1/2.csv`) lập trước một số sửa F-07/F-12 nên vài mệnh đề "Một phần" có thể đã đóng.
- 192 mã còn lại: `bang-192-ma-con-lai.csv`: dữ liệu thuần 107, benchmark AI 50, hệ số kiểm tra 14, ca nghiệp vụ 12, Golden 9; oracle cần chuyên môn 92, ứng viên 82, cần PO 15, cần Dev 3.
- Sổ ca KM-T01..14 và D8-01..12 tự đủ: `test-data/km-va-d8-ca-kiem.md` (NOT RUN).
- Nghiên cứu: RS-03, RS-03b (20 nhóm nguồn: nội dung xác minh 9, một phần 9, không mở được 2; quyền rõ 2: SRC-03, SRC-12), RS-04 (80 mục đề xuất: A 6, B 66, C 8), RS-05.
- Gói nội dung nháp `knowledge-draft/`: 6 mục nhóm A **viết xong, nháp** (KBD-A-01..06); 10 gói căn cứ B/C (8 B, 2 C) chưa viết bài; đủ quyền theo từng mục đích: 0; đã duyệt: 0. Golden: 16 phép kiểm "mức 3 tạm" (8 thiên thể A2-001 + 8 ca cung Mặt Trời), 0 ca mức 4–5; **A2-001 Sao Hỏa (267,58 so 327,58) và Sao Thổ (10,40 so 40,41) lệch so với JPL, chưa người xác minh lại, pack chưa sửa**. Benchmark AI bổ sung 32 ca đề xuất (7 mới hẳn), chưa chạy.

## 6. Điều kiện phát hành thật (tách khỏi đánh giá kỹ thuật)
Nguồn và quyền theo mục đích (đủ: 0 bài); xác nhận chuyên môn (chưa có người); benchmark AI và Golden; bảo mật, pháp lý; ngân sách 35 + 15 USD (chưa duyệt chi); nghiệm thu bằng phần mềm thật (0). Không chờ các điều kiện này để Dev đánh giá nhóm A bằng dữ liệu giả.

## 7. Làm rõ "33 + 5"
33 khoảng trống đã có điều kiện bổ sung (mức văn bản, NOT RUN). 5 dòng baseline F-01 là B2-01-01, 02, 03, 04, 06; GAP thật ở B2-01-05, 07, 08 xử lý bằng CH-06 hoặc ghi nợ, không sửa F-01.

## 8. Không làm
Commit, push, kế hoạch/giải pháp kỹ thuật, mã nghiệp vụ, gọi dịch vụ thật, chi tiền, ghi nhận duyệt thay PO.

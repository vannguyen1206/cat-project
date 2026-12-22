> PHỤ LỤC LỊCH SỬ. Không dùng làm danh mục hiện hành; danh mục hiện hành là `goi-ban-giao-dev.md`. Các md5 trong tệp này đã cũ.

# CẬP NHẬT VÒNG 6–7 (2026-12-21) — thay các bảng phiên bản cũ bên dưới

**Chỉ F-01 bản 3 là đã duyệt (phạm vi nghiệp vụ). Mọi đặc tả khác là bản nháp; "AI rà ĐƯỢC" không phải duyệt của PO. Không phải gói duyệt kỹ thuật, không phải duyệt chi, không cho chạy pilot thật.**
| Mã | Tệp | md5 | Tình trạng |
|---|---|---|---|
| F-01 | `features/F-01-kham-pha-co-nguon.md` | `c0fa9d1d609bfe2d25ed24676f9ff1ad` | Đã duyệt phạm vi nghiệp vụ (bản 3, PO 2026-12-20); chưa Hoàn thành |
| F-02 | `features/F-02-tai-khoan-dang-nhap-quay-lai-dong-y.md` | `20807f5f411591e8adac40fd6b1746be` | AI rà R-09: ĐƯỢC mức đặc tả; #35 chờ PO và Dev |
| F-03 | `features/F-03-doc-cong-dong-theo-pham-vi.md` | `0a5ae02c21f75119af238e36680d05be` | AI rà R-11: ĐƯỢC mức đặc tả (còn 10 Nhẹ) |
| F-04 | `features/F-04-dang-bai-tra-loi-pham-vi.md` | `83d4fdfc87d1cd856ebc1e7f5a502a88` | AI rà R-11: ĐƯỢC mức đặc tả (còn 5 Nhẹ) |
| F-05 | `features/F-05-ghi-chu-nguon-mat-nguon.md` | `89b58763ac22605d977073d26f3cec58` | AI rà R-10: ĐƯỢC mức đặc tả (còn Nhẹ) |
| F-06 | `features/F-06-hoi-ai-han-muc-an-toan.md` | `6159a7284420ebe7af2d9bf18bc225cb` | AI rà: ĐƯỢC mức đặc tả; chờ PO (CH-03) |
| F-07 | `features/F-07-quan-tri-kho-tri-thuc.md` | `6f1df07109cf5ae9d5d0aa557fac2806` | AI rà R-10: ĐƯỢC mức đặc tả (còn Nhẹ) |
| F-08 | `features/F-08-lap-la-so-theo-phuong-phap.md` | `23d12d49bb25a79febfc7a12d25e29dd` | AI rà: ĐƯỢC mức đặc tả; chờ chuyên môn (Golden) |
| F-09 | `features/F-09-ho-so-tam-su-tong-quan.md` | `e2dd0dde72160c0a911224661ae67373` | AI rà: ĐƯỢC mức đặc tả |
| F-10 | `features/F-10-chuyen-gia-ho-so-goi.md` | `62cf4df4fb710fcf324a967578d6eff1` | AI rà: ĐƯỢC mức đặc tả |
| F-11 | `features/F-11-dat-lich-ban-giao-thong-bao.md` | `926874078f8aabed3205eb8357f3bf4d` | AI rà R-08: ĐƯỢC mức đặc tả |
| F-12 | `features/F-12-bao-cao-kiem-duyet.md` | `23d31ef827fe67a300ab1d0e5e4a0e52` | AI rà R-07: ĐƯỢC mức đặc tả; chờ PO (thư/luồng khóa) |
| F-13 | `features/F-13-xoa-du-lieu-tai-khoan.md` | `196446c0a8d5b7ab1bd3e17a5e0c8484` | AI rà R-08: ĐƯỢC mức đặc tả |
| F-14 | `features/F-14-han-muc-ngan-sach-do-luong.md` | `1ac6f455ef507a5c3ef63cf1e55b4c07` | AI rà: ĐƯỢC mức đặc tả; ngân sách chưa duyệt chi |

**Chờ PO (quyết riêng):** CH-03 (`changes/CH-03-ngu-canh-hoi-tiep-ai.md`); F-02 Q3 ca 3 và chính sách thật (10 ký tự, 5 thư/24 giờ, khóa sau 5 lần); thư/luồng khi khóa tài khoản vi phạm (F-12); ngoại lệ dữ liệu vận hành (F-13); thư "phản đối" (F-11); tiêu chí "cần xác nhận chuyên môn" (F-07); cấp thêm lượt tối đa mỗi người, dừng khẩn cấp (F-14).
**Chờ chuyên môn:** Golden Dataset chiêm tinh và thần số học (đáp án độc lập, dung sai); rà bài kho; rà chữ hỗ trợ khẩn cấp và quy tắc hạn chế bài đăng; rà pháp lý chữ S-24.
**Chờ Dev (không làm thay):** #35a giới hạn theo người yêu cầu; khôi phục sao lưu và xóa; hạn mức theo lần gọi; bảo mật; hiệu năng; đối chiếu ba trạng thái kb_item với data.md.
**Nghiên cứu mới (vòng này):** `research/RS-03` (danh mục nguồn và quyền; 3 nguồn xác minh lại, còn lại ghi 'chưa xác minh lại'), `RS-04` (backlog 80 mục đề xuất), `RS-05` (benchmark AI, Golden). Mô hình quy tắc 21 kiểm tra đạt: `prototype/tests/hanh-trinh-rui-ro.cjs` (không phải phần mềm).
**Dữ liệu và kiểm thử:** Bộ 01 (50 mã) giữ nguyên; Bộ 02 (304 mã, tất cả NOT RUN, không phải Golden Dataset hoàn chỉnh) ở `test-data/CAT_Test_Pack_02/`, ánh xạ `test-data/anh-xa-bo-du-lieu-02.md`. Ma trận: `design/ma-tran-phu-mvp.md` (mục 5). Đối chiếu mã: `reviews/doi-chieu-ma-phat-hien-vong-6-7.md`. Báo cáo rà: R-03..R-11 (AI). Ánh xạ Bộ 02: 33 khoảng trống đã có ĐK bổ sung ở cuối từng đặc tả (NOT RUN; 5 hàng F-01 giữ nguyên vì F-01 đã duyệt).
**Không làm:** commit, push, kế hoạch kỹ thuật, mã nghiệp vụ, gọi dịch vụ thật, chi tiền.

---
(Phần dưới là bản cũ, chỉ để lịch sử.)

# Gói bàn giao nghiệp vụ cho Dev (bản nháp 2, 2026-12-21)

**Phạm vi:** chỉ phần nghiệp vụ. Không có giải pháp kỹ thuật mới. Tài liệu kỹ thuật và khung mã đã có giữ nguyên, chưa được PO duyệt thêm; Dev quyết định giải pháp, kiến trúc, lưu trữ, API, thư viện, kế hoạch, kiểm thử tự động và viết mã. **Chưa commit, chưa push, chưa dùng dữ liệu thật, chưa gọi dịch vụ thật.**
**Ba nhóm trạng thái:** (1) *Sẵn sàng cho Dev đánh giá*: đã được PO duyệt (hiện chỉ F-01). (2) *Chờ PO*: bản nháp chờ sửa hoặc quyết định. (3) *Chờ Dev đánh giá*: câu hỏi cho Dev ở mục 4.

## 1. Danh mục đặc tả tính năng (phiên bản chính xác)
| Tính năng | Tệp | md5 | Trạng thái | Ghi chú |
|---|---|---|---|---|
| F-01 Khám phá có nguồn | `features/F-01-kham-pha-co-nguon.md` | `c0fa9d1d609bfe2d25ed24676f9ff1ad` | **Đã duyệt đặc tả nghiệp vụ** (PO, bản 3 md5 `dde8720b…`; tệp hiện có thêm mục ghi nhận sau duyệt, thân không đổi; bản gốc ở `features/baseline/`) | Chưa Hoàn thành; ca [B] chờ F-02, F-03, F-06, F-07 |
| F-02 Tài khoản, đăng nhập, quay lại, đồng ý | `features/F-02-tai-khoan-dang-nhap-quay-lai-dong-y.md` | `c3a902aa8b16c9d60a2dac5e661d8840` | Bản nháp bản 4, **chờ PO** (Q1..Q4); R-03 CẦN SỬA (2 Nặng, 1 chờ PO) | có bản mẫu `prototype/f02.html`, 242 lần đạt (giả lập) |
| F-03 Đọc Cộng đồng theo phạm vi | `features/F-03-doc-cong-dong-theo-pham-vi.md` | `84624bf2813a80a2f65336e6558ffde1` | Bản nháp 2; R-05: CẦN SỬA (Nặng mở); chưa tới PO | chưa bản mẫu; mọi điều kiện NOT RUN |
| F-04 Đăng bài, trả lời, phạm vi | `features/F-04-dang-bai-tra-loi-pham-vi.md` | `858f385d62069de2aeb355ce71a53d09` | Bản nháp 2; R-05: CẦN SỬA (Nặng mở); chưa tới PO | chưa bản mẫu; mọi điều kiện NOT RUN |
| F-05 Ghi chú, nguồn | `features/F-05-ghi-chu-nguon-mat-nguon.md` | `6bbc29554dc2138da0ca7741590d2b4c` | Bản nháp 2; R-05: CẦN SỬA (Nặng mở); chưa tới PO | chưa bản mẫu; mọi điều kiện NOT RUN |
| F-06 Hỏi AI, hạn mức, an toàn | `features/F-06-hoi-ai-han-muc-an-toan.md` | `71551e831377e88e65551b01450015db` | Bản nháp 2; R-05: CẦN SỬA (Nặng mở); chưa tới PO | chưa bản mẫu; mọi điều kiện NOT RUN |
| F-07 Quản trị kho tri thức | `features/F-07-quan-tri-kho-tri-thuc.md` | `76e9a45aa90ea4c1d3953540de28a2a1` | Bản nháp 2; R-05: ĐƯỢC ở mức rà soát đặc tả (còn Nhẹ); **chờ PO** (gói Q5 mục 5) | chưa bản mẫu; mọi điều kiện NOT RUN |
| F-08 Lập lá số theo phương pháp | `features/F-08-lap-la-so-theo-phuong-phap.md` | `77bc8b00e149618abb35173a564267aa` | Bản nháp 2; R-05: CẦN SỬA (Nặng mở); chưa tới PO | chưa bản mẫu; mọi điều kiện NOT RUN; có bản mẫu bản đồ vòng 4 |
| F-09 Hồ sơ, Tâm sự, Tổng quan | `features/F-09-ho-so-tam-su-tong-quan.md` | `e160016a712f2c2547a337248f6cb30f` | Bản nháp 1; R-05: CẦN SỬA (Nặng mở); chưa tới PO | chưa bản mẫu; mọi điều kiện NOT RUN |
| F-10 Chuyên gia, hồ sơ, gói | `features/F-10-chuyen-gia-ho-so-goi.md` | `a72bc1a40f0912a487aadcee5cbb3de3` | Bản nháp 1; R-05: CẦN SỬA (Nặng mở); chưa tới PO | chưa bản mẫu; mọi điều kiện NOT RUN |
| F-11 Đặt lịch, bàn giao, thông báo | `features/F-11-dat-lich-ban-giao-thong-bao.md` | `93bee7ab1e869ba010d773a1cc2246d6` | Bản nháp 1; R-05: CẦN SỬA (Nặng mở); chưa tới PO | chưa bản mẫu; mọi điều kiện NOT RUN |
| F-12 Báo cáo, kiểm duyệt | `features/F-12-bao-cao-kiem-duyet.md` | `15bf6619ad2d33b992b53f9934728aa9` | Bản nháp 1; R-05: CẦN SỬA (Nặng mở); chưa tới PO | chưa bản mẫu; mọi điều kiện NOT RUN |
| F-13 Xóa dữ liệu, tài khoản | `features/F-13-xoa-du-lieu-tai-khoan.md` | `955e6181212ca537142aae289a58c782` | Bản nháp 1; R-05: CẦN SỬA (Nặng mở); chưa tới PO | chưa bản mẫu; mọi điều kiện NOT RUN |
| F-14 Hạn mức, ngân sách, đo lường | `features/F-14-han-muc-ngan-sach-do-luong.md` | `e453c943470fb8cfc9d6c3444b9fd5e1` | Bản nháp 1; R-05: CẦN SỬA (Nặng mở); chưa tới PO | chưa bản mẫu; mọi điều kiện NOT RUN |

## 2. Tài liệu hỗ trợ
| Tài liệu | Tệp | md5 | Ghi chú |
|---|---|---|---|
| Ma trận phủ MVP | `design/ma-tran-phu-mvp.md` | `f3f9f980fad43367c3547ba71295e76b` | 51 REQ và 17 CON đều có dòng; còn 13 dòng cần sửa theo R-05 |
| Câu hỏi PO vòng 5 | `design/quyet-dinh-can-po-vong-5.md` | `6fbab159496d12f3242898e7c29972fb` | Q1..Q4 (F-02) và Q5 gói tham số F-03..F-14 |
| Phân loại quyết định | `design/phan-loai-quyet-dinh.md` | `4d86f42d0467550d1816bd978aac81e3` | N/G/Đ/K/X |
| Rà soát F-02 | `reviews/R-03-spec-F-02.md` | `5cccc006ad8d7d0a9aa98c9129438e17` | CẦN SỬA |
| Rà soát F-03..F-08 lần 1 | `reviews/R-04-spec-F-03-F-08.md` | `b2accd2b06ae064bb68f0cf1b058c21b` | 79 mã phát hiện |
| Rà soát F-03..F-14 lần 2 | `reviews/R-05-spec-F-03-F-14.md` | `13aec19dd72ed20589752068aea70334` | R-04: 48 sửa, 28 một phần, 3 mở; mới 30 Nặng |
| Rà soát F-01 | `reviews/R-02-spec-F-01.md` | `360eddf9c45caa50f197e24e70b49116` | ĐƯỢC ở mức đặc tả |
| Đối soát bộ dữ liệu 01 (50 dòng) | `test-data/doi-chieu-bo-du-lieu-01.md` | `94daf8660823e361ee96238a99fbdbef` | 25 PASS ở bản mẫu, 25 NOT RUN, 0 ở phần mềm thật |
| Dữ liệu F-01 #14 (kb-001 v3, v4) | `test-data/F01-14-kb001-v3-v4.json` | `92de93a6f8f3b5a9a40b7897888ce9ec` | giả |
| Dữ liệu F-02 | `test-data/F02-du-lieu-mau.json` | `c5a63295e5be77b66b61d67be0a380a6` | giả |
| Bản mẫu F-02 | `../prototype/f02.html` | `ec3e8c857db6a493948f05d76d5ba6d1` | giả lập, không phải mã sản phẩm |
| Kết quả bản mẫu F-02 | `../prototype/screens/f02-ket-qua.txt` | `383947450554d001d839b2fedc767eca` | 121 ca x 2 khung = 242 lần đạt |

## 3. Chưa làm hoặc chưa chứng minh (nói thẳng)
- Chưa có tính năng nào ngoài F-01 được PO duyệt. F-02..F-14 còn Nặng mở theo rà soát AI.
- Mọi điều kiện [S] và [B] của F-01..F-14: NOT RUN. Bản mẫu chỉ có cho F-01 (cũ), F-02 và bản đồ vòng tròn của F-08.
- Golden Dataset (40 chiêm tinh + 60 thần số học) là **kế hoạch**; bộ 50 dòng không có đáp án số cho LS. Quy tắc chuyên môn CH-02 (chữ Y, 11/22/33, nhãn "giúp tôi chọn") chờ PO và xác nhận chuyên môn độc lập.
- Giấy phép nội dung, xác nhận chuyên môn, rà pháp lý (nhà cung cấp AI bên ngoài, thông tin hỗ trợ khẩn cấp): chưa làm.
- Ước lượng 137,5 ngày công là **ước lượng lịch sử** để Dev đối chiếu, không phải cam kết; Dev đánh giá lại công.
- Mọi rà soát do AI cùng họ mô hình, không phải người.
- Khung mã chỉ chạy thử trên Linux; chưa chứng minh trên Windows.
- Ma trận còn 13 dòng cần sửa; một số ca T-xx chưa có tính năng nhận (R-05).

## 4. Câu hỏi cho Dev (không phải PO)
Cách lọc theo người xem trong phân trang và số đếm (F-03); giới hạn theo người yêu cầu cho thư và đăng nhập (F-02 #35); chứng minh "không để lại dấu vết" ở bộ nhớ đệm và chỉ mục; dịch vụ đăng nhập đạt tham số F-02; xử lý sao lưu và chỉ mục khi xóa (F-13); cách phát hiện nội dung đáng lo không gọi mô hình bên ngoài (F-06).

## 5. Không làm trong giai đoạn này
`/spec-plan`, `/spec-build`, `/spec-accept`, `/spec-release`; không sửa mã ứng dụng, khung mã, cấu hình triển khai, quy trình SDD chung.

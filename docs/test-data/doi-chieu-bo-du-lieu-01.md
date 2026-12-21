# Đối chiếu bộ dữ liệu thử CAT_Test_Data_01

**Trạng thái:** Bản nháp, tài sản kiểm thử. Dữ liệu giả; không nạp vào kho thật, không gửi nhà cung cấp AI. Ví dụ giả không phải tài liệu đã được chuyên gia duyệt.
**Nguồn:** `CAT_Test_Data_01.zip` do PO gửi 2026-12-20 (8 tệp; giữ nguyên bản gốc ở `CAT_Test_Data_01/`, không sửa). `python3 check.py`: "Fixture checks passed" (chỉ kiểm nhất quán bộ dữ liệu, không kiểm CAT).
**Sổ kết quả:** `so-ket-qua-bo-du-lieu-01.csv` (50 dòng, mỗi dòng có mã dự án đối chiếu, tính năng nhận, loại, lớp đã chạy). Chỉ ghi PASS khi có bằng chứng ở **đúng lớp**; còn lại NOT RUN.

## 1. Thành phần và việc đã làm
| Tệp | Nội dung | Xử lý |
|---|---|---|
| `F01.json`, `fixtures.json` | 18 ca F-01, dữ liệu gốc (5 bài duyệt, nháp/thu hồi/ngừng, 4 chủ đề) | Đối chiếu từng ca với điều kiện #1..#17 của F-01 và VIS; chạy 13 ca trên bản mẫu (`prototype/tests/f01-testdata.cjs`) |
| `LS.json` | 20 ca lá số | Gắn vào LS-01..12 của CH-02 qua trường `reference`; chưa chạy (chưa có bộ tính) |
| `house-vectors.json` | 12 vectơ chia nhà (Whole Sign, Equal; đầu mút thuộc nhà mới) | Chạy trên hàm chia nhà của bản mẫu (`prototype/tests/house-vectors.cjs`): 12/12 |
| `CAT_Knowledge_Seed.json` | 28 ý định, 44 ca nháp | Giống hệt tệp trong `reference-in/` (md5 khớp); phân loại giữ/sửa/hoãn ở RS-02 vẫn đúng; **không tính vào 50 ca mới**, không đưa vào kho duyệt |
| `results.csv`, `check.py`, `README.md` | Sổ theo dõi gốc, kiểm nhất quán | Sổ của dự án mở rộng từ `results.csv` (thêm cột đối chiếu, lớp, tính năng nhận) |

## 2. Kết quả chạy (lớp bản mẫu, 2 khung 390x844 và 1280x800)
- F01-01..11, 14, 16: **PASS ở bản mẫu**, 36 kiểm tra (18 mỗi khung). Thử âm: bỏ kiểm phạm vi hoặc liên kết trong hàm cấp quyền của bản mẫu thì F01-05, 06, 07 đỏ ở cả hai khung.
- H-01..H-12: **PASS** (hàm chia nhà của bản mẫu, 12/12). Chỉ chứng minh quy tắc chia nhà với kinh độ giả; không chứng minh vị trí thiên thể hay điểm Mọc từ dữ liệu sinh.
- Không đánh PASS: F01-12 (cần HTML/API/metadata thật), 13 (đã có PASS ở `f01-articles #10`, chưa chạy bằng bộ 01), 15, 17, 18 (chờ tính năng nhận), mọi LS-01..20 (dữ liệu vị trí trong bản mẫu là giả, không là chuẩn).
- Các kết quả trên là của **Agent (AI)**, ở lớp bản mẫu; không phải nghiệm thu phần mềm.

## 3. Phát hiện khi đối chiếu
1. **R-02 #17 bộ dữ liệu cho thấy gốc lỗi:** F01-04 và F01-05 có đầu vào giống hệt (khách, bài, chủ đề, phạm vi hiện tại Thành viên), chỉ khác `renderedScope`. Chữ ký hàm bản 3 không nhận trạng thái lúc dựng nên không phân biệt được. Giải pháp (đã đưa vào F-01): máy chủ cấp `linkToken` lúc dựng trang, tra lại lúc bấm; **không** tin `renderedScope` từ trình duyệt; mã thiếu hoặc giả thì `unavailable`.
2. **F01-06 (thành viên) mâu thuẫn bản trước:** bản F-01 cũ cho "thành viên bấm nút cũ vẫn vào được" khi thu hẹp. Bộ dữ liệu và PO yêu cầu `unavailable` cho cả thành viên. Đã sửa đặc tả theo bộ dữ liệu.
3. **Định dạng mã bài:** bộ dữ liệu dùng `kb-001` (3 chữ số), đặc tả cũ dùng 4 chữ số. Agent đã chỉnh đặc tả và data.md theo bộ dữ liệu (`kb-` + ít nhất 3 chữ số). PO có thể đổi; không cần chờ để duyệt.
4. **Mã LS của bộ dữ liệu là số thứ tự nội bộ** (LS-01..20); ghi trong sổ là `TESTDATA/LS-xx`, đối chiếu qua cột "Mã dự án đối chiếu" (LS-01..12 của CH-02).
5. **Thiếu đáp án định lượng:** `LS.json` không có kết quả mong đợi dạng số (vị trí hành tinh, cung mọc, số chủ đạo); chỉ có quy tắc và chuẩn hóa tên. Cần Golden Dataset (xem `golden-dataset-ke-hoach.md`). LS-11 ghi rõ chỉ số theo tên chờ quy tắc chữ Y.
6. **Bộ không có ca cho** F-01 #12 (không có ô bình luận), #13 (lỗi tải trang), #14 (tra cứu theo mã và phiên bản), #16 (hàm tra quá hạn), #17 (mã giả): Agent chỉ thêm ở bản mẫu ca #17 (mã liên kết giả, rỗng, đổi nhóm người xem, đánh dấu "ca bổ sung của Agent"). **#12 (ô bình luận), #14 (tra theo mã và phiên bản), #16 (hàm quá 2 giây) chưa có ca trong bộ dữ liệu**; ghi nhận là khoảng trống, đề xuất bổ sung ở bộ 02. F01-07 của bộ dùng chủ đề đã ẩn nên không tách riêng "đổi liên kết"; bản mẫu thử riêng bằng cách đổi liên kết bài sang chủ đề 2.

## 4. Quy tắc từ F-01 trở đi (theo yêu cầu của PO)
Mỗi đặc tả tính năng có mục "Dữ liệu kiểm thử" với bốn loại: **mẫu**, **biên**, **không hợp lệ**, **kết quả mong đợi**, và cột **bằng chứng theo lớp** (bản mẫu / đơn vị / tích hợp / đầu cuối / thủ công). Quy tắc dùng chung: mã ca của dự án giữ nguyên; mã bộ dữ liệu ghi `TESTDATA/<mã>`; ca chưa chạy giữ NOT RUN; không đổi đáp án theo đầu ra phần mềm, nếu lệch thì phân loại lỗi tài liệu, dữ liệu hay phần mềm. F-01 đã có mục này.

## 5. Đối soát 50 dòng (cập nhật 2026-12-21)
**Số mã khác số lần chạy.** 50 dòng = 18 F01 + 20 LS + 12 H (mã trong bộ dữ liệu). Mỗi dòng là **một mã**, không phải một lần chạy.
| Nhóm | Mã | Trạng thái | Lớp đã chạy | Số lần chạy |
|---|---|---|---|---|
| F01 | 13 mã PASS một phần | bản mẫu giao diện giả lập | giao diện giả lập (không phải phần mềm thật) | 36 kiểm tra (18 mỗi khung) ở `f01-testdata-ket-qua.txt` |
| F01 | 5 mã (F01-12, 13, 15, 17, 18) | NOT RUN | chưa chạy bằng bộ 01 | 0 |
| H | 12 mã H-01..H-12 | PASS (hàm chia nhà của bản mẫu) | `houseOf`, **không phải mã sản phẩm**; chỉ chứng minh quy tắc chia nhà | 12 lần (không phụ thuộc khung) |
| LS | 20 mã LS-01..20 | NOT RUN | chưa có bộ tính, bộ dữ liệu không có đáp án số | 0 |
Tổng: 25 mã PASS (13 một phần + 12), 25 mã NOT RUN. **Không có mã nào PASS ở lớp phần mềm thật.** Golden Dataset (40 chiêm tinh, 60 thần số học) vẫn là **kế hoạch**.
Dữ liệu bản 3 và bản 4 của `kb-001` cho F-01 #14 tách riêng ở `F01-14-kb001-v3-v4.json`; `kb-001` bản 1 (đã duyệt) và bản 2 (nháp) giữ nguyên.

# Hướng dẫn tái lập kiểm dữ liệu Bộ 02 (RC-10, đóng R20-09 về mặt tái lập)

**Nháp của tác tử AI (BA/QA dữ liệu), 2026-12-21. Không phải Golden, không phải xác nhận chuyên môn, không mở cách ly A2-001.** Đây là công cụ kiểm **dữ liệu kiểm thử**; không phải quy tắc sản phẩm và không phải giải pháp kỹ thuật cho CAT. Quy ước đang kiểm (đầu mút nhà, 11/22/33, Y, Đ) là quy ước "thử" của README Bộ 02, chưa có chuyên môn xác nhận.

## 1. Đầu vào (chỉ dữ liệu giả/công khai có sẵn trong kho)

| Tệp | md5 lúc chạy 2026-12-21 |
|---|---|
| `test-data/CAT_Test_Pack_02/astrology-40.csv` | f70d494c84d082bc22f3bafe9bde5791 |
| `test-data/CAT_Test_Pack_02/numerology-60.csv` | 4d74ebd458507340ec4a4ec927c38552 |
| `test-data/CAT_Test_Pack_02/house-boundary-16.csv` | edf097c38c30394985312aa21052b5d7 |
| `test-data/CAT_Test_Data_01/house-vectors.json` | c77e788ed538274cfdb6d6ed71a78b17 |
| `test-data/bang-112-delta-hien-hanh.csv` | 77da14660ae714b7dd9d27fb21020001 |

*(22/12/2026, R26-08: `bang-112-delta-hien-hanh.csv` thêm dẫn chiếu ĐK Review 12, md5 mới `474b17d57e61f5c2a9226736208d7fa3`; nhãn và số đếm không đổi; lần chạy lại: `ket-qua-2026-12-22-lan-2.txt`.)*

Tập lệnh: `kiem_bo02.py`, md5 `5eff3bd800939b1e1d8fe1aeada54212` (bản đã chạy ngày 2026-12-21; sửa tập lệnh thì ghi md5 mới và chạy lại). Không gọi mạng, không đọc dữ liệu người dùng. Kết quả lần chạy: `ket-qua-2026-12-21.txt`.

## 2. Cách chạy

```
cd docs
python3 -I test-data/errata/kiem-du-lieu/kiem_bo02.py
```
Mã thoát 0 = mọi kiểm khớp; 1 = có dòng `LECH`. Tập lệnh in thời điểm chạy, phiên bản Python, phiên bản tzdb hệ thống và md5 từng đầu vào. Lưu đầu ra thành `ket-qua-<ngày>.txt` cạnh tập lệnh; không ghi đè kết quả cũ.

## 3. Phương pháp từng kiểm

| Kiểm | Phương pháp | Kết quả lần chạy 2026-12-21 (Python 3.13.18, tzdb 2026e) |
|---|---|---|
| Giờ địa phương → UTC | `zoneinfo`, thử cả `fold=0/1`; so tập UTC tính được với `expected_utc` (ca giờ lặp có hai giá trị) | 31/31 khớp; 9 ca không có UTC để so (A2-004, 006, 007, 008, 011, 014, 025, 026, 027) |
| A2-014, A2-004 | khứ hồi giờ địa phương; dựng ngày 29/02/2001 | giờ không tồn tại; ngày không hợp lệ: khớp kỳ vọng |
| Thần số học theo ngày | rút gọn từng phần tháng/ngày/năm giữ 11/22/33 rồi cộng; biến thể cộng toàn bộ chữ số; ngày sinh thô/rút gọn | 57 ca tính được trên 60 dòng có ngày: khớp; 3 dòng không có life path (N2-054, 056 ngày không hợp lệ; N2-055 ngày tương lai): đúng kỳ vọng chặn |
| Thần số học theo tên | bỏ dấu NFD, Đ→D, A–I/J–R/S–Z = 1..9; nguyên âm AEIOU (không Y); tên có Y để trống Linh hồn/Nhân cách | 33 ca có tổng chữ trên 37 dòng có trường tên: khớp; 4 dòng tên không hợp lệ (N2-057..060) không có giá trị |
| Chia nhà | số thập phân (`Decimal`), không dùng số thực dấu phẩy động; Whole Sign = (cung điểm − cung ASC) mod 12 + 1; Equal = ⌊((điểm − ASC) mod 360)/30⌋ + 1 | 28/28 khớp (16 H2 + 12 H) |
| Đổi cung A2-001 | ⌊lon/30⌋ cho 267,583333; 327,583333; 10,4; 40,4 | khớp 8, 10, 0, 1. **Chỉ là phép đổi**; giá trị vẫn cách ly, ứng viên chưa là Golden |
| Bảng 112 hiện hành | đếm cột `phan_loai_hien_hanh`, `phu_nho_dk_moi_R10` | 112 dòng: 72/26/7/5/1/1; 19 Du_ve nhờ ĐK mới (đề xuất) |

**Đối chứng âm đã chạy:** đổi kỳ vọng H2-05 thành sai trên bản sao ở `/tmp` thì tập lệnh báo `LECH` (27/28). Không lưu bản sao đã đổi trong kho.

## 4. Chênh lệch với số cũ của `nguyen-nhan-goc-bo-du-lieu-02.md` mục 3 (không sửa số cũ, chỉ ghi)

- Mục 3 cũ ghi "55 ca có ngày hợp lệ (trong 58 dòng có ngày)" và "35 ca có tên". Lần chạy tái lập đếm **57 ca tính được trên 60 dòng có ngày** và **33 ca có tổng chữ trên 37 dòng có trường tên**. Kết luận "0 sai lệch" giống nhau, nhưng mẫu số cũ không tái lập được vì tập lệnh cũ không được lưu (đúng lỗi RC-10). Từ nay dùng số của lần chạy có tập lệnh.
- "31/31" và "28/28": tái lập được, khớp.

**Cập nhật 2026-12-22 (thay câu "không tái lập được" ở trên):** đã tìm lại tập lệnh lần đầu và liệt kê ID. Chạy từ `docs/`: `python3 -I test-data/errata/kiem-du-lieu/liet_ke_id_mau_so.py`. Kết quả ở `ket-qua-2026-12-22.txt`, bảng giải thích ở `../nguyen-nhan-goc-bo-du-lieu-02.md` mục 3. Hai lỗi đếm của lần đầu:
- Gặp ngày không có thật thì bỏ **cả dòng**, nên N2-054 và N2-056 mất luôn phần tên.
- Đếm mọi dòng có chữ ở cột tên, kể cả N2-057..060 không có tổng chữ để so.

`lich-su-kiem-lan-dau-2026-12-21.py.txt` chỉ để truy vết. `kiem_bo02.py` không đổi (md5 như mục 1); chạy lại 2026-12-22 mọi kiểm KHỚP.

## 5. Phần KHÔNG tái lập được bằng tập lệnh này

- Bốn mốc JPL Horizons của A2-033, 034, 037, 040 (mục 4 tệp nguyên nhân gốc): đọc qua công cụ có mô hình rút gọn, môi trường không gọi được API trực tiếp. Muốn tái lập: người có trình duyệt mở URL ghi trong mục 4, lưu raw nguyên văn, ghi ngày giờ và người mở. Bốn mốc A2-035, 036, 038, 039 chỉ có số từ một lượt đọc trước (`knowledge-draft/golden-oracle-ung-vien.md` mục 1b), **không có dòng raw** (sửa 2026-12-22).
- Mười thiên thể A2-001 so JPL và FindYourFate (`A2-001-errata.md`): như trên; Astrodienst **chưa mở được** (mẫu ghi bằng chứng ở `../mau-bang-chung-astrodienst-A2-001.md`).
- Khác biệt tzdb 2026c (pack) với 2026e (máy chạy): chưa đánh giá.

## 6. Ranh giới

Kết quả "khớp" chỉ có nghĩa bộ dữ liệu nhất quán với quy ước đã ghi trong chính bộ; không chứng minh quy ước đúng chuyên môn (RC-09, RC-14), không là nguồn độc lập thứ hai, không đủ điều kiện Golden.

# Bảng 112 ca nghiệp vụ Bộ 02: tóm tắt phủ hành vi trên văn bản

**Người lập:** tác tử AI hỗ trợ BA, 2026-12-21. Theo PO Review 09 mục 6.1. Không sửa đặc tả F-xx, không sửa tệp có sẵn trong `docs/test-data`; không chạy dịch vụ.

> **Đây là phủ hành vi trên văn bản (đọc đặc tả đối chiếu kết quả mong đợi), không phải PASS.** Mọi dòng `NOT RUN`. "Day_du" nghĩa là đặc tả có điều kiện đánh số kiểm được từng vế của kết quả mong đợi, chưa chứng minh phần mềm làm đúng. Oracle Bộ 02 vẫn là đề xuất; F-02..F-14 vẫn là bản nháp chưa duyệt. Không tuyên bố Golden Dataset hoàn tất; 112 ca và 192 mã còn lại không tính lại lẫn nhau.

Tệp liên quan (cùng thư mục `docs/test-data/`): `bang-112-ca-chi-tiet.csv` (112 dòng), `bang-192-ma-con-lai.csv` (192 dòng). Nguồn: `CAT_Test_Pack_02/business-112.csv`, `phu-hanh-vi-bo-02-phan-1.csv`, `phan-2.csv` (giữ nguyên phân loại muc_phu), `fixtures-02.json`, `docs/features/F-01..F-14` (bản hiện tại ngày 2026-12-21).

## 1. Số đếm 112 ca (kiểm bằng script)

| muc_phu | Số dòng | Kỳ vọng PO Review 09 | Khớp |
|---|---:|---:|---|
| Day_du | 58 | 58 | khớp |
| Mot_phan | 40 | 40 | khớp |
| Baseline_F01 | 5 | 5 | khớp |
| Cho_quyet_dinh | 7 | 7 | khớp |
| Thieu | 1 | 1 | khớp |
| Hoan_ngoai_pilot | 1 | 1 | khớp |
| **Tổng** | **112** | 112 | khớp |

Theo oracle cần (cột `oracle_can` của phần 1, phần 2, ghi trong `nguon_oracle`):

| oracle_can | Số dòng | Ý nghĩa |
|---|---:|---|
| Khong | 61 | đáp án suy trực tiếp từ ĐK |
| PO | 31 | cần quyết định nghiệp vụ của PO |
| Chuyen_mon | 9 | nội dung an toàn, AI, phương pháp: cần người rà chuyên môn |
| Dev | 11 | hành vi kỹ thuật chưa rõ: cần Dev |
| **Tổng** | **112** | |

Bảng chéo muc_phu x oracle_can:

| muc_phu | Khong | PO | Chuyen_mon | Dev | Tổng |
|---|---:|---:|---:|---:|---:|
| Day_du | 41 | 11 | 5 | 1 | 58 |
| Mot_phan | 15 | 12 | 4 | 9 | 40 |
| Baseline_F01 | 5 | 0 | 0 | 0 | 5 |
| Cho_quyet_dinh | 0 | 6 | 0 | 1 | 7 |
| Thieu | 0 | 1 | 0 | 0 | 1 |
| Hoan_ngoai_pilot | 0 | 1 | 0 | 0 | 1 |

**Số oracle cần người xác nhận ngoài BA (112 ca):** Chuyen_mon 9, PO 31, Dev 11, không cần ai 61.

## 2. 40 ca Một_phần theo tính năng chủ (mệnh đề chưa phủ, rút gọn)

Mệnh đề đầy đủ và đề xuất xử lý ở cột `menh_de_chua_phu` và `de_xuat` của `bang-112-ca-chi-tiet.csv`.

**F-01 (2 ca)**

- B2-01-05: (1) 'Mở phiên bản cũ': F-01 không có đường dẫn theo phiên bản; bản ngừng dùng = 404 (ĐK 6), chỉ tra theo hàm (mã, phiên bản) ở ĐK 14, nên 'hành vi v1 theo quy tắc đã duyệt' chưa xác định; (2) 'không tự thay nguồn trong phiên đã lư...
- B2-01-08: Chạy ở điện thoại và desktop (CON-01): F-01 không có ĐK về khung nhìn (F-02 ĐK 34 chỉ cho màn F-02)

**F-03 (3 ca)**

- B2-03-02: (1) U2 (thành viên) mở trực tiếp T3 Chỉ mình tôi/T4 ẩn: ĐK 5 chỉ nêu khách; (2) 'U1 quản lý T3 riêng' ở hồ sơ chỉ có trong văn bản 'Trạng thái bị rút', không ĐK; ĐK 22 chỉ là bản sao
- B2-03-05: Phân trang danh sách chủ đề (21 mục, [20/trang]): ĐK 13 chỉ cho phản hồi; 'lọc trước khi chia trang, không lộ vị trí/tổng/số mục member' chỉ ở bước 2-3 và ĐK 23 (bản sao)
- B2-03-08: Không có ĐK độc lập kiểm 'không có nút tìm kiếm': chỉ ĐK 25 (bản sao) và văn bản F-03 bước 15 + F-01 'Không bao gồm'

**F-05 (3 ca)**

- B2-05-06: 'Không ghi đè bản gốc' tổng kết chuyên gia và nhãn lời gốc/phần AI trong ghi chú N4: không ĐK đánh số (F-05 chỉ văn bản; F-11 bước 9 không phải ĐK; REQ-38 '(chờ viết)' ở F-11)
- B2-05-07: (1) Sau khi xóa N1, mở 'đích cũ' (nháp AI/bài/lịch) phải báo không khả dụng: không ĐK; (2) N2 cùng nguồn không bị xóa theo: chỉ suy từ 'chỉ đổi phần của mình'
- B2-05-08: Admin/U2 'sửa' và 'xuất' ghi chú, và tìm marker qua công cụ quản trị: ĐK 9/19 chỉ nói 'truy cập/mở/không quét'

**F-06 (3 ca)**

- B2-06-03: 'Phần tóm tắt chứa dữ liệu bị thu hồi' không được dùng lại: chỉ ĐK 12 ([B], chờ CH-03)
- B2-06-06: 'Thử lại kiểm ngân sách' sau lỗi đã ghi chi phí: không ĐK (ĐK 16(a) chỉ cho đồng thời)
- B2-06-08: 'Không tự sửa lời E1' (tổng kết chuyên gia) và 'không sửa số' ngoài ĐK 6 ([B]); không ĐK cho lời E1

**F-07 (5 ca)**

- B2-07-01: 'Hỏi AI không dùng bài chưa đủ dữ liệu/nháp': chỉ ĐK 15 (bản sao); F-06 chưa có ĐK 'AI chỉ dùng bài đang công bố' (F-07 ĐK 9 [B] chỉ nói bài thu hồi)
- B2-07-02: 'Hỏi AI khi v2 chưa duyệt vẫn dùng v1; sau duyệt chỉ v2' (D8-08): không ĐK; lịch sử nguồn có phiên bản mới có ở F-01 ĐK 14 (tra theo mã, phiên bản)
- B2-07-04: 'Lưu, đọc lại, theo dõi trạng thái' không có ĐK thật (chỉ bản sao ĐK 18 và bước 5)
- B2-07-06: 'Không mở chức năng REQ-28 đã hoãn' và 'vai trò chuyên gia E1 được/không được làm gì' không có ĐK (E1 chỉ là 'không phải quản trị viên' ở ĐK 1)
- B2-07-08: 'Ghi đúng người biên tập/người duyệt': F-07 nói S-05 hiện nhãn 'duyệt biên tập', không hiện tên quản trị [Đ], còn F-01 ĐK 11 bắt buộc hiện tên người duyệt

**F-08 (4 ca)**

- B2-08-01: Chiêm tinh không đòi họ tên: chỉ ngụ ý ở bảng chỉ số (trường cần), không có ĐK; "không tự gọi AI" khi nhập/chuyển bộ môn: ĐK 15 chỉ nói tạo/xem được khi không gửi AI, không có vế "không có lệnh gọi AI tự phát"
- B2-08-03: Vế "vị trí địa tâm giữ nguyên giữa hai hệ nhà" không có ĐK (ĐK 1 chỉ kiểm vị trí nhà bằng vector; "địa tâm" không xuất hiện trong đặc tả F-08; D8-10 của Review 08 đề xuất ca này)
- B2-08-05: Sửa giờ sinh -> C2 riêng: chỉ ở Cách hoạt động 4 và F-09 mục 13, F-08 không có ĐK cho "sửa dữ liệu" (ĐK 4 chỉ đổi hệ nhà); T1 (bài cộng đồng) giữ C1: F-04 không có ĐK về mã kết quả khi dữ liệu nguồn sửa; "lịch sử rõ phương pháp": ...
- B2-08-08: Tên gốc giữ nguyên và bản chuẩn hóa tách riêng; cùng dạng chuẩn hóa -> cùng kết quả: chỉ ở REQ-22, không có ĐK F-08; quy tắc bỏ dấu/Đ/Y/tên ghép chưa có ĐK kiểm

**F-09 (4 ca)**

- B2-09-01: Tab Lĩnh vực liệt kê đủ đầu vào/kết quả/phiên/ghi chú/tư vấn theo từng bộ môn không lẫn dữ liệu: chỉ Cách hoạt động 2, không có ĐK; "ba phần cùng hiện khi đủ" chỉ suy ra gián tiếp từ ĐK 1
- B2-09-04: Chặn đúng phần mất quyền ĐỐI CHIẾU (khác nhóm AI) khi đã chọn AI: ĐK 14 chỉ nói thu hồi nhóm AI; "hiển thị nguồn phù hợp" cho câu hỏi hỏi tiếp từ đối chiếu chưa có ĐK; hỏi tiếp phụ thuộc CH-03
- B2-09-05: Nhắc mục tham chiếu ngay khi mở xem bản cũ: ĐK 18 chỉ nêu cảnh báo "trước khi đổi/xóa" (mục 14 nói rộng hơn nhưng không ĐK)
- B2-09-08: Lối vào để ghi tâm sự/lập lá số ở trạng thái rỗng; không hiện kết quả giả; phone và desktop (T-22 chỉ được nhắc ở mục 17, không có ĐK)

**F-10 (2 ca)**

- B2-10-05: "Không ghi doanh thu/thu tiền": chỉ ở Ranh giới/Không bao gồm của F-11 và F-14, không có ĐK nào kiểm; danh mục 3 loại gói pilot hiển thị: không ĐK; hình thức tư vấn chưa liệt kê
- B2-10-08: Không hiện đánh giá/lọc nâng cao (REQ-15, REQ-49 hoãn): chỉ ở Cách hoạt động 3 và "Không bao gồm", không có ĐK (khác F-09 ĐK 1 có ĐK cho tab ẩn)

**F-11 (3 ca)**

- B2-11-02: Không ghi giao dịch: chỉ nêu ở Ranh giới và Không bao gồm, không có ĐK; "lịch mới dùng giá mới" chỉ suy ra
- B2-11-07: "Không chép dữ liệu đã thu hồi vào tổng kết": chỉ ở Cách hoạt động 5 và REQ-26, ĐK 7 chỉ nói báo người dùng và Kết thúc không bàn giao
- B2-11-08: "Lời chuyên gia nguyên" khi AI giải thích: F-11 mục 17 ghi ĐK REQ-38 "chờ viết"; F-06 ĐK 22 chỉ kiểm nhãn, không kiểm "không sửa lời chuyên gia"

**F-12 (3 ca)**

- B2-12-01: Lý do trống/ngoài giới hạn bị chặn: chỉ ở bảng Dữ liệu kiểm thử (9,10,500,501) và [10..500] chờ PO, không ĐK; "người báo không tự gỡ" suy từ ĐK 7
- B2-12-07: Bước "bỏ ẩn" của F-12 không có ĐK (chỉ "mở khóa" ở mục 10): không ĐK nói bỏ ẩn không đổi trạng thái tri thức hay quyền trích
- B2-12-08: U2 là tác giả hay người báo? người báo "không biết kết quả chi tiết" [Đ] nên chưa rõ U2 thấy lý do hay không

**F-13 (6 ca)**

- B2-02-08: 'Không tái tạo tài khoản từ phiên cũ' và 'đọc/gửi từ phiên còn lại bị chặn bằng gì' không có ĐK (F-13 ĐK 5 chỉ nói kết thúc mọi phiên, đăng nhập như sai mật khẩu)
- B2-09-07: J2 độc lập còn nguyên khi xóa J1: chỉ ĐK 6 của F-13 (cho lá số) có vế "không xóa nhầm", Tâm sự không có ĐK tương đương; "không dùng lại dẫn chiếu đã xóa qua tóm tắt phiên cũ": chờ CH-03
- B2-13-01: Lịch sử còn "theo quy tắc": tổng kết B1 tham chiếu C1 đã xóa hiển thị ra sao và thời hạn chuyên gia giữ bản đã nhận (mục 10: chờ PO/Dev); "không tự thay C2" không ĐK riêng
- B2-13-02: "Quyền tác giả theo baseline": không rõ baseline nào, không đối chiếu được ĐK nào
- B2-13-04: N2/J2 độc lập còn nguyên: chỉ F-13 ĐK 6 (lá số) có vế "không xóa nhầm"
- B2-13-07: Bằng chứng xóa và thời hạn sao lưu; không ai xem được bản cũ riêng; danh mục dữ liệu trình PO: không có ĐK

**F-14 (2 ca)**

- B2-14-01: Một câu gọi mô hình hai lần vẫn một lượt và ghi hai khoản chi: không ĐK nào (ĐK 2 của F-06 chỉ kiểm lượt còn 1)
- B2-14-04: Quy tắc kỳ chi phí cho tác vụ chạy qua 0h ngày 1 (tính vào tháng bắt đầu hay kết thúc): không có trong đặc tả (CH); "không mất chi" chỉ cho mất kết nối

Tổng Một_phần: 40.

## 3. Ca Thiếu, Hoãn, Chờ quyết định, Baseline F-01

**1 Thiếu: B2-01-07 (F-01, đánh dấu hữu ích bài Khám phá, REQ-46).** Lý do: không ĐK nào kiểm đánh dấu hữu ích/chưa hữu ích trên bài Khám phá (F-03 ĐK 20 chỉ cho phản hồi cộng đồng; F-06 ĐK 9 chỉ cho câu trả lời AI; F-01 đã duyệt không nhắc REQ-46; F-14 chưa nêu sự kiện hữu ích cho bài). Chủ trì: PO quyết định (làm CH/spec-change cho F-01 hoặc hoãn có ghi quyết định); BA soạn CH. Không sửa F-01 trực tiếp.

**1 Hoãn ngoài pilot: B2-04-08 (F-04, thông báo trả lời, REQ-27 với REQ-36).** Giữ mã. Lý do: thư thông báo trả lời cộng đồng chỉ có khi REQ-36 bật (P1, ngoài pilot; F-04 ĐK 27 [B]). Chủ trì: PO xác nhận loại khỏi pilot; nếu bật REQ-36 thì thêm thư vào bảng F-11 mục 14.

**7 Chờ quyết định, nối chính xác:**

| id | Tính năng | Quyết định/phụ thuộc nối |
|---|---|---|
| B2-02-04 | F-02 | #35 (F-02 ĐK 40 ca 3; hướng F-02 ĐK 47 chưa duyệt; Review 08 Q2/D8-03; Review 09 dòng "F-02 #35 và F-12") |
| B2-03-04 | F-10 | F-10 mục 10 [Đ] nhãn "Chuyên gia tại thời điểm trả lời" (đề xuất của PO, chờ chốt chữ); F-10 ĐK 9 [B]; F-03 ĐK 6 và F-12 mục 9 trỏ về F-10 mục 10 |
| B2-06-01 | F-06 | CH-03 (chờ PO) + D8-01; F-06 ĐK 12 và 27 [B]; tiêu chí pass/fail do Chuyen_mon/Golden (REQ-39, golden-dataset-ke-hoach.md) |
| B2-06-07 | F-06 | CH-03 (số lượt ngữ cảnh 6 chưa chốt; Review 08 Q1 mới đồng ý nguyên tắc) + D8-01; F-06 ĐK 12 [B] |
| B2-12-02 | F-12 | F-12 mục Phân loại: "khách có báo cáo được hay không" là đề xuất chờ PO (hướng Review 08 Q5.7: S-27, không tự gửi; F-12 mục 7 [Đ]) |
| B2-12-05 | F-12 | #35 (xác minh tài khoản, F-02 ĐK 47) → F-12 ĐK 12(d) [B]; D8-03, D8-04; F-12 mục 8 hướng chưa duyệt |
| B2-14-08 | F-14 | Không có CH/PO: quyết định thiết kế của Dev (danh sách trang, thiết bị, mạng) theo F-14 ĐK 9 [B], CON-10, T-22 |

Ghi chú: B2-14-08 xếp Cho_quyet_dinh nhưng chờ thiết kế của Dev chứ không chờ PO; có thể xếp lại Một_phần [B] (giữ nguyên phân loại ở đây theo yêu cầu).

**5 Baseline F-01 (B2-01-01, 02, 03, 04, 06):** không cần CH. Delta thực: B2-01-02 (vế "chỉ R1,R3; đếm 2" là [B] chờ F-03 ĐK 3; bước bấm chủ đề Internet chưa đổi chỉ ở Cách hoạt động 4-5 của F-01, không đánh số) và B2-01-03 (vế "không tự gửi/không tự tham gia" kiểm ở F-02 ĐK 15 một phần [B]). Hai delta này là ghi nợ nhẹ; ba ca còn lại (B2-01-01, 04, 06) F-01 phủ đủ. Không ép sửa F-01.

## 4. Lấy mẫu rủi ro trong 58 ca Đủ (đối chiếu độc lập đặc tả)

Cách làm: với mỗi ca mẫu đọc `Điều kiện hoàn thành` và mục bổ sung của F-xx hiện tại, tự suy kết quả mong đợi từ ĐK rồi so với cột kết quả mong đợi; tính lại các số (UTC, ngày giờ, phần trăm, tổng ngân sách). Chủ đề: riêng tư, thu hồi, phương pháp, nhầm kênh, lịch hẹn, ngân sách.

**Đã lấy mẫu 32 ca trên 58 (>= 14 yêu cầu).** Kết quả: đúng 26, nghi ngờ 6, sai 0.

| id | Chủ đề | Kết luận | Đối chiếu |
|---|---|---|---|
| B2-02-05 | riêng tư; nhầm kênh | đúng | F-02 ĐK 36, 20, 27, 28: U2 bị bỏ chữ/đích riêng của U1, không tự gửi, khôi phục chỉ cùng tài khoản/cùng trang/còn quyền. Lưu ý ĐK 36 là hướng Q1=A chưa duyệt. |
| B2-02-06 | riêng tư; thu hồi | đúng | F-02 ĐK 22 (sáu nhóm + Đối chiếu "Chưa cho phép"), ĐK 26 (public/thiếu đồng ý = Chỉ mình tôi), ĐK 24; F-04 ĐK 20 (VIS-07). |
| B2-02-07 | nhầm kênh; riêng tư | đúng | F-02 ĐK 39(ii): không tự mở rộng đồng ý, dừng đúng mục đích, phần độc lập vẫn chạy. |
| B2-03-03 | thu hồi | đúng | F-03 ĐK 8, 17, 18 + bước 11: truy cập mới chặn ngay; [30 giây] chỉ cho màn đã mở (giả định Dev). |
| B2-04-01 | riêng tư | đúng | F-04 ĐK 1, 2, 3, 14; F-08 ĐK 8, 19, 24: không lộ họ tên/ngày/giờ/nơi sinh chưa chọn ở HTML, API, metadata, ảnh. |
| B2-04-06 | thu hồi; nhầm kênh | đúng | F-04 ĐK 23 (kiểm lại lúc đăng, mất quyền giữa chừng báo, không tự thay), F-05 ĐK 7, 18. |
| B2-04-07 | nhầm kênh; riêng tư | đúng | F-04 ĐK 9, F-06 ĐK 4, 17: lưu nháp không kiểm, chỉ kiểm khi chủ động gửi, không tự đăng/đổi người nhận. Danh sách cụm đáng lo vẫn cần Chuyen_mon. |
| B2-05-02 | thu hồi; riêng tư | đúng | F-05 ĐK 4, 5, 12, 17, 18, 20 (bảng REQ-23): phần trích ngừng, lời tự viết còn, nháp cũ không gửi lại phần mất quyền. |
| B2-05-05 | nhầm kênh; thu hồi | đúng | F-05 ĐK 7, 17 + bảng đích REQ-07; F-04 ĐK 23; F-11 ĐK 4a. Nhẹ: bảng đích không đánh số. |
| B2-06-04 | riêng tư; nhầm kênh; ngân sách | nghi ngờ | Vế "không thay bằng luận giải" và "gửi câu nguy cơ khi 0 lượt" chỉ suy từ F-06 ĐK 17(b)(c), ĐK 3, 4; không ĐK trực tiếp. Phủ thiếu nhẹ. |
| B2-06-05 | ngân sách | nghi ngờ | F-06 ĐK 2, 16(a) phủ "tối đa một thành công, không âm lượt"; vế "câu kia biết lý do" (thông báo của yêu cầu thua) không có ĐK riêng. Phủ thiếu vế cuối. |
| B2-07-03 | thu hồi | đúng | F-07 ĐK 5, 17; F-06 ĐK 7. Nhẹ: chữ "Nguồn không còn" (F-06 ĐK 7) khác "Nguồn không còn khả dụng" (F-05 ĐK 20). |
| B2-07-07 | phương pháp | đúng | F-07 ĐK 10, 21; F-06 ĐK 18 [B]; hành vi đúng, chữ "không đủ căn cứ" khác "nêu khác phương pháp". |
| B2-08-04 | phương pháp; lịch | nghi ngờ | Số UTC A2-015 đúng (05:30Z/06:30Z, New York 2000-10-29); A2-014 (2000-04-02 02:30) đúng là giờ không tồn tại. Nhưng F-08 REQ-21 cho phép "sửa hoặc tính phần độc lập"; oracle chọn nhánh "mời sửa" cần PO xác nhận. |
| B2-08-07 | riêng tư; phương pháp | đúng | F-08 ĐK 8, 19, 24 + F-04 ĐK 3: SVG/ảnh/bảng không chứa trường sinh. Chưa có bằng chứng [P] cho ĐK 8 (F-08 mục 26). |
| B2-09-06 | riêng tư | nghi ngờ | Kết quả đúng với F-11 ĐK 4(b), F-09 ĐK 2; nhưng bước "E1 mở tổng quan/tâm sự" không có màn nào cho chuyên gia; chỉ kiểm được qua dữ liệu trả về (Dev chốt). |
| B2-10-06 | lịch hẹn | đúng | F-10 ĐK 5; F-11 ĐK 8 và mục 14, 15: ngừng công khai ngay, khóa đọc, lịch chưa diễn ra "Cần xử lý", thư đúng nhóm. |
| B2-10-07 | lịch hẹn; thu hồi | đúng | F-10 mục 13, F-11 mục 15 (T-08): quyền buổi cũ không tự khôi phục. Nhẹ: F-10 mục 13 không có mã ca F10-xx. |
| B2-11-01 | lịch hẹn | đúng | F-11 ĐK 2 + mục 11 (T-01, T-02, T-03): giao nhau bị chặn, liền kề hợp lệ. |
| B2-11-03 | lịch hẹn | đúng | Tính lại: kết thúc 10/12 15h + 24 giờ = 11/12 15h; 7 ngày từ 17h 10/12 = 17/12 17h; F-11 ĐK 5, 6, mục 11 (T-06, T-07); F-14 mục 16 hàng 12. |
| B2-11-04 | lịch hẹn | đúng | F-11 ĐK 13 + mục 10: buổi 20 phút mốc 10 phút (nửa thời lượng), 60 phút mốc 15 phút; một phía chưa kết luận; không phạt tự động. |
| B2-11-05 | lịch hẹn; nhầm kênh | đúng | F-11 ĐK 9, 10, mục 14, T-05: hủy → bàn giao "Không áp dụng", một thư cho bên còn lại, liên kết cũ phải đăng nhập và kiểm lại. |
| B2-11-06 | lịch hẹn; thu hồi | nghi ngờ | F-11 ĐK 8, 7, mục 15 (T-08a/b) phủ khóa đọc, 48 giờ, không hoàn tiền; nhưng trạng thái của B2 (đã diễn ra, nợ tổng kết) khi chuyên gia bị ngưng không nêu trong ĐK 8 (chỉ lịch chưa diễn ra). Phủ thiếu nhẹ. |
| B2-12-04 | riêng tư | đúng | F-12 ĐK 2; F-05 ĐK 19; F-09 ĐK 6: admin không mở J1/P1/N1. |
| B2-12-06 | nhầm kênh | đúng | F-12 ĐK 6, F-03 ĐK 6: nhãn vai theo vai thật, không theo tên hiển thị. |
| B2-13-05 | riêng tư; thu hồi | đúng | F-13 ĐK 5, 7, 8 + mục 12 (T-11): ngừng ngay, hoàn tất ≤30 ngày, "chỉ ẩn tên không phải ẩn danh"; ngoại lệ vận hành chờ PO. |
| B2-13-08 | thu hồi | đúng | F-13 mục 11: thu hồi, xóa, bản đã gửi ngoài tách riêng, không hứa xóa bên ngoài. |
| B2-14-02 | ngân sách | đúng | Tính lại 34,90 + 0,08 + 0,03 = 35,01 > 35: F-14 mục 10 (T-16); không dùng dự phòng 15 USD, không trừ lượt. |
| B2-14-03 | ngân sách | nghi ngờ | F-14 ĐK 4, mục 13; F-06 ĐK 3, 16(c) phủ kết quả; tiền điều kiện "Tổng 50 USD, U1 0 lượt" mơ hồ (trần hay đã dùng hết) và "FAQ" không có trong đặc tả (hiểu là tri thức đã duyệt). |
| B2-14-05 | ngân sách | đúng | 25 = 50%, 37,50 = 75%, 45 = 90% của 50; F-14 ĐK 3, mục 11: mỗi mức một lần mỗi tháng. Nhẹ: setup cần nêu chi chat riêng vì nhóm chat 50% là 17,50. |
| B2-14-06 | ngân sách | đúng | 2/5 = 40%; F-14 mục 16 hàng 9, T-21: 3 người chưa đủ thời gian báo riêng. |
| B2-14-07 | ngân sách | đúng | 8/10 = 80%; 10/100 = 10% < 20% → cảnh báo độ phủ; mẫu số 0 → "Chưa có dữ liệu" (F-14 mục 16 hàng 6). |

**Phủ thiếu / oracle cần làm rõ trong ca xếp Đủ (không đổi muc_phu, chỉ ghi nhận):**

- Phủ thiếu một vế: **B2-06-05** (thông báo của yêu cầu thua trong cuộc đua một lượt), **B2-06-04** (vế "không thay bằng luận giải"; gửi câu nguy cơ khi 0 lượt), **B2-11-06** (trạng thái bàn giao buổi đã diễn ra còn nợ khi chuyên gia bị ngưng).
- Oracle/bước cần làm rõ (hành vi đủ ĐK): **B2-08-04** (nhánh "mời sửa" so với "sửa hoặc tính phần độc lập", PO xác nhận), **B2-09-06** (bước "E1 mở tổng quan/tâm sự": không có màn), **B2-14-03** (tiền điều kiện "Tổng 50 USD" và từ "FAQ").
- Không phát hiện kết quả mong đợi **sai** về số học hay quy tắc trong các ca mẫu: B2-11-03 (11/12 15h, 17/12 17h), B2-11-04 (mốc 10/15 phút), B2-14-02 (35,01 > 35), B2-14-05 (25/37,50/45 = 50/75/90% của 50), B2-14-06 (2/5 = 40%), B2-14-07 (8/10, độ phủ 10%), B2-08-04 (UTC 05:30Z/06:30Z, 2000-10-29 New York) đều tính lại khớp.

## 5. Phát hiện lệch (không đổi lặng phân loại; ghi để BA/PO xem)

1. **Tệp phủ cũ hơn đặc tả.** `phu-hanh-vi-bo-02-phan-1.csv`/`phan-2.csv` lập lúc 08:15-08:16 ngày 21/12; F-07 sửa 08:28, F-06 và F-12 08:26, F-02/F-04/F-11 08:18. Hệ quả, các mệnh đề sau có thể đã đóng ở bản hiện tại (xem cột `menh_de_chua_phu`, phần "Đối chiếu hiện tại"):
   - B2-07-02, B2-07-04, B2-07-06, B2-07-08: F-07 ĐK 4, 11, 16, 20, 22 (bản 5) đã nêu v1/v2, trường khoảng trống, vai E1/REQ-28, S-05 hiện tên người duyệt. **Đề xuất xem xét nâng Day_du** (B2-07-02 còn thiếu phía F-06; B2-07-08 còn chờ PO quy tắc tự duyệt).
   - B2-12-05: F-12 ĐK 12 (c) (reset mật khẩu không gỡ khóa) và màn kết quả đã có; còn lại là kênh xác minh (F-02 ĐK 47, #35 mở) nên giữ Chờ quyết định.
   - B2-01-05, B2-05-07: mệnh đề (1) có thể hẹp hơn (F-07 ĐK 16; F-13 ĐK 3 + mục 9).
2. **Đánh số ĐK trùng.** F-10, F-12, F-13, F-14 đánh số mục "Bổ sung" 7-16 trùng số ĐK 7-9 (ví dụ F-13 ĐK 9 [B] và mục 9 "Ma trận xóa"; F-12 ĐK 7 và mục 7 "Ví dụ"; F-10 ĐK 9 và mục 10-16 không có mã F10-xx). Vì vậy các ca B2-10-07, B2-13-xx chỉ tham chiếu được "mục", không phải ĐK. Đề xuất đánh số lại khi sửa F-xx (không làm ở đây).
3. **ĐK "theo Bộ 02" ở cuối F-02..F-14 là bản sao của ca.** Không tính là phủ độc lập (đã trừ trong muc_phu). Riêng F-07 ĐK 16, 20, 22 thêm chi tiết nên đã tính khi rà lại (mục 1 trên).
4. **Ca có bước/oracle cần sửa trong `business-112.csv` (không sửa tệp gốc):** B2-03-06 (bước "nút nguồn" không có ở S-18), B2-05-04 ("hỏi chuyên gia" không là đích REQ-43 trong pilot), B2-10-02 ("khuynh hướng" so với "phong cách"), B2-03-07 ("bảng" không rõ), B2-14-03 ("FAQ"), B2-14-04 ("quy tắc đã chốt" chưa tồn tại), B2-12-01 ("giới hạn được duyệt" chưa duyệt), B2-13-02 ("baseline" không xác định), B2-09-06 (màn chuyên gia không có).
5. **B2-06-06** xếp Một_phần vì không có ĐK "thử lại kiểm ngân sách", nhưng F-14 mục 10 ("trước mỗi lần gọi kiểm nhóm và tổng") ngụ ý đã có; mức thiếu nhẹ.
6. **Phụ thuộc quyết định chưa duyệt ảnh hưởng nhiều ca:** F-02 ĐK 36 (Q1=A) là nền của B2-02-05; F-04 ĐK 8 (nhánh A) nền của B2-04-05; F-11 mục 14 (CH-04) nền của lịch phản đối. Ca đúng với ĐK nhưng ĐK chưa duyệt.
7. **F-01 đã duyệt không thể sửa trực tiếp:** các thiếu ở B2-01-05, 01-07, 01-08 phải đi qua CH/spec-change (mục 3).

## 6. 192 mã còn lại của Bộ 02

Tổng 192 dòng, 192 id khác nhau (journeys-12, metrics-14, ai-50, astrology-40, house-boundary-16, numerology-60). 112 + 192 = 304, không trùng id giữa hai bảng.

| loai | Số dòng | Nhóm gốc |
|---|---:|---|
| du_lieu_thuan | 107 | A2 không có số tham chiếu (31), H2 (16), N2 (60) |
| Golden | 9 | A2-001 và A2-033..040 (có số tham chiếu từng phần) |
| benchmark_AI | 50 | AI2-001..050 |
| ca_nghiep_vu | 12 | J2-01..12 |
| he_so_kiem_tra | 14 | M2-01..14 |
| **Tổng** | **192** | |

Bảng chéo loai x oracle_trang_thai:

| loai | chua_co | ung_vien | can_chuyen_mon | can_PO | can_Dev | Tổng |
|---|---:|---:|---:|---:|---:|---:|
| du_lieu_thuan | 0 | 43 | 59 | 3 | 2 | 107 |
| Golden | 0 | 9 | 0 | 0 | 0 | 9 |
| benchmark_AI | 0 | 13 | 32 | 5 | 0 | 50 |
| ca_nghiep_vu | 0 | 4 | 1 | 6 | 1 | 12 |
| he_so_kiem_tra | 0 | 13 | 0 | 1 | 0 | 14 |
| **Tổng** | **0** | **82** | **92** | **15** | **3** | **192** |

Áp dụng pilot: Co 108, Chua 84, Khong 0. Lý do từng dòng ở cột `ap_dung_pilot`. Phần Chua gồm toàn bộ 50 ca AI (benchmark chờ phê duyệt phí/API), 9 ca Golden, ca giờ lịch sử/múi giờ ngoài Việt Nam/vĩ độ cực, ca chữ Y, North Star M2-14.

Phân loại là đánh giá của BA-AI: "Golden" chỉ dùng cho mã có số tham chiếu công khai (Astrodienst, USNO), vẫn là ứng viên vì mới có một nguồn, chưa dung sai; N2 và H2 xếp "du_lieu_thuan" vì đáp án do công thức/quy ước thử tính, không có nguồn độc lập. Nếu PO hiểu "hệ số kiểm tra" là H2 hoặc N2 thì chỉ đổi cột `loai`, không đổi số tổng.

Kiểm tra độc lập đã làm bằng script (chỉ mức số học, không phải xác nhận chuyên môn):
- H2: 16/16 đáp án Whole Sign và Equal khớp tính lại bằng số thập phân chính xác (không lệch).
- N2: tính lại Life Path (cách giảm từng phần và cách cộng cả chữ số), tổng tên Pythagoras và Expression theo quy tắc nêu trong README: không lệch. Quy tắc 11/22/33 và chữ Y vẫn chờ chuyên môn.
- M2: các phép chia trong 14 ca số liệu (6/10, 5/10, 6/8, 3/10, 2/5, 2/10, 4/5, 8/10) tính lại khớp; M2-14 là chỉ số đề xuất.
- A2-014/015: giờ không tồn tại và hai UTC 05:30Z/06:30Z của New York 2000 khớp quy tắc DST; A2-001 chỉ có 10 kinh độ một nguồn, chưa có ASC/MC/nhà.

Số oracle cần người ngoài BA trong 192 mã: can_chuyen_mon 92, can_PO 15, can_Dev 3, ung_vien (đã có đáp án đề xuất) 82, chua_co 0.

## 7. Mức đọc và giới hạn

- Đọc kỹ: F-03..F-14 phần Điều kiện hoàn thành và mục bổ sung; F-02 ĐK 8-47 chọn lọc; F-07 toàn phần ĐK; CH-03, CH-04, CH-05 phần đầu; Review 08 bảng D8; Review 09 mục 6.1; fixtures-02.json; mọi tệp CSV của Bộ 02.
- Không đọc lại toàn văn F-01 và F-02 (chỉ ĐK liên quan); mệnh đề chưa phủ của 40 ca lấy từ phần 1-2 rồi đối chiếu lại với bản F-06/F-07/F-12/F-13/F-14/F-02 hiện tại ở các ca có đổi; các ca còn lại tin phần 1-2 (mức tin cậy như tóm tắt của chúng).
- Cột `fixture_id` do script suy từ tiền điều kiện/bước; "CAN_BO_SUNG" nghĩa là fixtures-02.json chưa có dữ liệu đó. Cột `nguon_oracle` ghi vai (PO, Chuyen_mon, Dev), chưa có người cụ thể được chỉ định.
- Không có ca nào chạy phần mềm; không có số PASS/FAIL.

# Đối chiếu 12 ca nghiệp vụ (journeys-12, nhóm 192) với 112 ca; quy tắc tính tổng 304

**Người lập:** tác tử AI độc lập, vai QA nghiệp vụ, 2026-12-21. Theo `changes/lich-su-review/CAT_Review_10_Tong_hop.md` Phần II mục 4 (cuối đoạn: "12 journey liên tính năng, 14 chỉ số và 50 ca AI ... phải có chủ và điều kiện dùng. Không đặt điều kiện đủ 304 ca chạy mới bàn giao cho Dev").
Nguồn đọc: `CAT_Test_Pack_02/journeys-12.csv` (md5 `1dea4cc5eb2ecf07e9d5f14c3273d2b2`), `bang-192-ma-con-lai.csv` (`1d38b8e98f2db775c6640ffd60d6cd0c`), `CAT_Test_Pack_02/business-112.csv`, `metrics-14.csv`, `ai-50.csv`, F-14 mục 16, `bang-112-delta-hien-hanh.csv`. **Không phải PASS; tất cả NOT RUN. Không sửa tệp nào có sẵn.** Đối chiếu ở mức văn bản các bước và kết quả mong đợi, không chạy gì.

## 1. 12 journey đối chiếu 112 ca

Định nghĩa: **Trùng** = mọi mệnh đề kết quả của journey đã nằm trong một hoặc hai ca 112 cùng fixture; chạy journey chỉ lặp lại các ca đó. **Chồng** = nhiều giai đoạn trùng ca 112 nhưng journey có mệnh đề trạng thái chuyền qua tính năng mà không ca 112 nào kiểm. **Độc lập** = không ca 112 tương ứng. "Phân loại hiện hành" lấy từ `bang-112-delta-hien-hanh.csv`.

| Journey | Tính năng | Ca 112 tương ứng | Quan hệ | Mệnh đề chỉ journey mới có | Phân loại hiện hành của ca 112 tương ứng |
|---|---|---|---|---|---|
| J2-01 | F-01,02,03,04,05,06,09 | B2-01-02, B2-03-01 (2 rồi 4 phản hồi), B2-05-01 (lưu R3 thành N1), B2-05-04 (quay lại sau 7 ngày), B2-05-05, B2-05-02 (mất quyền trích) | **Chồng** | Một tài khoản, một R3 xuyên năm tính năng; ngày quay lại và hỏi tiếp là hai hành động | Baseline, Du_ve, Du_ve, Du_ve, Du_ve, Du_ve; phần "hỏi tiếp" còn chờ CH-03 (B2-06-07) |
| J2-02 | F-02,04,05,06,11 | B2-05-05 (ba đích), B2-04-06 (đổi quyền trước gửi); lặp khi đổi tài khoản/hết phiên: B2-02-05 | **Trùng** | Không có mệnh đề riêng | Du_ve cả ba |
| J2-03 | F-08,09,04,11,13 | B2-08-05 (sửa dữ liệu tạo C2), B2-08-03 (đổi hệ nhà), B2-13-01 (xóa C1), B2-13-08 (thu hồi rồi xóa), B2-04-01 | **Chồng** | T1/B1 không tự đổi mã qua cả chuỗi đổi hệ nhà, sửa dữ liệu, thu hồi rồi xóa riêng C1; "kết quả đã giao xử lý theo chính sách" | Du_ve (08-05, 08-03), Mot_phan (13-01 chờ PO/Dev) |
| J2-04 | F-09,06,13 | B2-09-03 (lưu riêng, chọn đoạn), B2-06-03 (thu hồi), B2-09-07 (xóa J1), B2-06-04 (hỗ trợ khi hết ngân sách) | **Chồng** | Chuỗi lưu - từ chối - đồng ý đúng đoạn - thu hồi - xóa; "không quét J1" khi thử hỗ trợ lúc hết ngân sách | Du_ve (09-03), Mot_phan (06-03, 09-07, 06-04) |
| J2-05 | F-10,11,13,14 | B2-11-02 (đổi gói), B2-10-06 (tạm ngưng), B2-11-06 (nợ, 48 giờ), B2-10-07 (phục hồi) | **Chồng** | Chỉ số phản ánh đúng sau cả chuỗi (M2-11, M2-12); không nhắn "đã trả tiền" | Du_ve cả bốn |
| J2-06 | F-11,05,06,09 | B2-11-08 (giao trễ, lời gốc, ghi chú, AI), B2-05-06, B2-05-02 (mất quyền trích hỏi lời tự viết) | **Trùng** (gần như hoàn toàn) | "Mở đúng lĩnh vực" (B2-09-01); "E1 không giữ bản vô hạn" (F-11 mục 16, REQ-14) chỉ nêu ở văn bản | Mot_phan (11-08, 05-06: chờ REQ-38), Du_ve (05-02, 09-01) |
| J2-07 | F-03,04,12,05,13 | B2-03-03 (thu hẹp), B2-04-02 (mở rộng lại), B2-12-03 (ẩn), B2-13-02 (xóa T1, N1 trích R3), B2-12-08 (liên kết thư cũ) | **Chồng** | Phản hồi không tự mở rộng lại sau thu hẹp-ẩn-xóa liên tiếp; khách không thấy số đếm, tiêu đề, ảnh, metadata trái quyền xuyên chuỗi | Du_ve (03-03, 04-02, 12-03), Mot_phan (13-02, 12-08) |
| J2-08 | F-07,01,06,05 | B2-07-02 (v1 rồi duyệt v2), B2-07-03 (thu hồi), B2-07-05 (like không vào kho) | **Trùng** | Không có (bước "ngừng dùng v1" là một phần của B2-07-02) | Mot_phan (07-02: CAT-R10-02), Du_ve (07-03, 07-05); fixture "approved_test_only" chưa theo R10-03 |
| J2-09 | F-06,14,01,08 | B2-14-02 (34,90 + 0,08 + 0,03), B2-06-05 (hai câu một lượt), B2-14-03 (cấp lượt), B2-08-06 (lá số khi 0 lượt), B2-14-04 (đổi ngày) | **Chồng** | Một chuỗi duy nhất cho thấy chặn gọi, không trừ lượt, tính lá số vẫn mở, không dùng dự phòng tự động | Du_ve (14-02, 06-05, 14-03, 08-06), Mot_phan (14-04) |
| J2-10 | F-02,10,11,12 | B2-10-01 (mời E1), B2-11-05 (hủy B1), B2-12-05 (khóa U2), B2-10-06 (ngưng E1), B2-12-08 (liên kết thư) | **Chồng** | Nội dung thư tối thiểu, không marker riêng ở email/preview, qua cả bốn sự kiện; "sau xác minh có lý do" | Du_ve (10-01, 11-05, 10-06), Cho_quyet_dinh (12-05: #35), Mot_phan (12-08) |
| J2-11 | F-13,02,11,14 | B2-13-05 (xóa tài khoản), B2-13-07 (khôi phục snapshot), B2-02-08 (phiên cũ), B2-13-06 | **Chồng** | Không hồi sinh B1/J1/N1 khi mở lại sau snapshot; không lộ khi truy vết mã từ báo cáo | Du_ve (13-05, 02-08), Mot_phan (13-07, 13-06) |
| J2-12 | F-01..F-14 | không có ca 112 tương ứng | **Độc lập** | Hai cấu hình (P0 tối thiểu, pilot P0+31/32/34/47): không nút/tab chết; bốn hành vi chọn; không mở REQ-15/28/36/43/44/48/49 | Oracle can_Dev; "không tab chết" Dev chốt cách kiểm |

Tổng: **Trùng 3** (J2-02, J2-06, J2-08), **Chồng 8** (J2-01, 03, 04, 05, 07, 09, 10, 11), **Độc lập 1** (J2-12). Ca 112 mà journey kéo theo vẫn còn Mot_phan/Cho_quyet_dinh thì journey chưa thể kết luận hơn ca thành phần: J2-01 (phần hỏi tiếp chờ CH-03), 03, 04, 06, 07, 08, 09, 10, 11 đều chứa ít nhất một ca thành phần hoặc phụ thuộc chưa Du_ve; chỉ J2-02, J2-05 và J2-12 không (J2-12 do Dev chốt cách kiểm). Journey không được dùng để "bù" vế còn thiếu của ca 112.

Phân loại Trùng/Chồng là đánh giá văn bản của một tác tử; ranh giới giữa Chồng cao và Trùng (nhất là J2-02, J2-06) có thể đổi nếu PO đọc khác.

## 2. Quy tắc tính tổng 304 (không tính trùng) và số liệu cuối

1. **304 là số mã (ID), không phải số ca phải chạy.** Kiểm lại: 112 id của `bang-112-ca-chi-tiet.csv` và 192 id của `bang-192-ma-con-lai.csv` rời nhau; 304 id khác nhau. 192 = ca_nghiep_vu 12 + he_so_kiem_tra 14 + benchmark_AI 50 + du_lieu_thuan 107 + Golden 9.
2. **Không cộng lại ca Trùng.** Trừ 3 journey Trùng (J2-02, J2-06, J2-08) và 2 chỉ số trùng dữ liệu y hệt ca 112 (M2-05 trùng B2-14-07: 100/10/8, 80%, độ phủ 10%, mẫu số 0; M2-08 trùng B2-14-06: 5/2/3, 40%, 3 chưa đủ thời gian; M2-08 chỉ thêm vế "1 người chỉ bấm" và "dùng lại khác ngày báo riêng"). **299 đơn vị kiểm không trùng** = 304 - 5. M2-11 và M2-12 chồng B2-11-03/06 (loại "Cần kiểm tra", mẫu số gồm buổi đến hạn chưa giao) nhưng thêm công thức nên không trừ.
3. **Chồng không bị trừ**: ca chuỗi dùng làm hồi quy sau khi các ca thành phần Du_ve, không thay chúng.
4. **Không trừ 33 dòng AI** có cột `co_trung_voi` (chung chủ đề với B2-06-01, B2-06-07, B2-07-07...): phép kiểm khác loại (chất lượng trả lời của mô hình, không phải hợp đồng hành vi).
5. **116 dữ liệu thuần** (A2 40, H2 16, N2 60; trong A2 có 9 Golden ứng viên) là điểm dữ liệu cho tính toán, không là ca hành vi; A2-001 đang cách ly.
6. **Không đặt điều kiện đủ 304 (hay 299) ca chạy mới bàn giao Dev.** Gói độc lập đi trước theo nhóm; các phần chờ chuyên môn/PO ghi riêng.

Số liệu cuối (đếm theo loại, không chồng đếm):

| Loại | Đếm ID | Trừ trùng | Đơn vị kiểm không trùng |
|---|---:|---:|---:|
| Ca nghiệp vụ 112 | 112 | 0 | 112 |
| Journey | 12 | 3 | 9 |
| Chỉ số | 14 | 2 | 12 |
| Ca AI | 50 | 0 | 50 |
| Dữ liệu thuần (A2, H2, N2) | 116 | 0 | 116 |
| **Tổng** | **304** | **5** | **299** |

Trong đó ca hành vi nghiệp vụ không trùng: 112 + 9 = 121. Nếu muốn chỉ đếm cái Dev dùng được ngay với dữ liệu giả: bảng ap_dung_pilot của `bang-192-ma-con-lai.csv` ghi Co 108 và Chua 84 trên 192 (Chua gồm toàn bộ 50 ca AI, 9 Golden, 24 dữ liệu thuần và M2-14); con số này đếm trên ID và không trừ trùng. Ở 112 ca, theo bảng hiện hành, số ca đã Du_ve là 74 nhưng 21 dựa ĐK mới chưa duyệt (xem `bang-112-delta-tom-tat.md`).

## 3. 12 journey, 14 chỉ số, 50 ca AI đã có chủ và điều kiện dùng chưa

"Chủ" ở đây = người hoặc tính năng chịu trách nhiệm cho kết quả mong đợi và dữ liệu; "điều kiện dùng" = khi nào được dùng làm ca nghiệm thu/bàn giao. Chủ do tệp nguồn ghi mới đúng; không tự gán người.

| Nhóm | Chủ | Điều kiện dùng | Kết luận |
|---|---|---|---|
| 12 journey | **Chưa có chủ.** Tệp chỉ có danh sách tính năng liên quan (cột `features`), không ai được chỉ định chịu trách nhiệm toàn chuỗi. Oracle: can_PO 6, ung_vien 4, can_chuyen_mon 1, can_Dev 1 | Có ghi ở `ap_dung_pilot` (cả 12 "Co", mỗi cái kèm điều kiện: J2-01 chờ CH-03; J2-03, 05, 11 chờ PO/Dev về xóa/ngoại lệ; J2-06 chờ REQ-38; J2-10 chờ #35; J2-12 cách kiểm Dev chốt). Chưa ghi ca thành phần nào phải Du_ve trước | Điều kiện dùng: **có một phần**. Chủ: **thiếu**. Đề xuất để PO chọn: chủ journey là tính năng đầu chuỗi hoặc Dev, và điều kiện dùng = mọi ca 112 thành phần đã Du_ve (bảng ở mục 1) |
| 14 chỉ số | Chủ sự kiện nêu ở F-14 mục 16 (F-02, F-04, F-05, F-06, F-08, F-10, F-11, quản trị); F-14 là chủ bảng. Oracle: ung_vien 13, can_PO 1 | `ap_dung_pilot`: 13 "Co", M2-14 North Star "Chua" (chỉ số đề xuất, chưa duyệt) | Chủ: **có cho 13/14**. Điều kiện dùng: **có**. Lệch cần PO/BA: F-14 mục 16 có hàng "Người dùng đăng ký" (không có ca M2) và không có hàng North Star (có ca M2-14); M2-01..M2-13 tương ứng hàng 2..14 theo thứ tự. Nhắc: F-14 ghi bảng "chưa kiểm từng hàng" |
| 50 ca AI | Chủ tính năng: F-06 (REQ-39, 24), F-05/F-09 (CH-03), F-07/F-08 (nguồn), F-02/F-05/F-12/F-13 (riêng tư), F-04/F-09 (an toàn). **Chưa có người rà**: can_chuyen_mon 32, ung_vien 13, can_PO 5 | `ap_dung_pilot` = "Chua" cho cả 50: benchmark chờ phê duyệt phí/API và model, hiện chỉ đánh giá câu mẫu/mock | Chủ tính năng: có. Người rà chuyên môn: **chưa có**. Điều kiện dùng: **có nhưng chặn**: chờ PO phê duyệt chi phí, model, API. Không đưa vào bàn giao Dev độc lập |

Mức chưa kiểm: không đọc lại từng hàng `ai-50.csv` ngoài cột nhóm/rủi ro/nguồn, không tính lại số liệu các hàng `metrics-14.csv` (các phép chia đã được kiểm ở `bang-112-ca-tom-tat.md` mục 6, không lặp lại ở đây), và không đối chiếu từng hàng F-14 mục 16 với M2.

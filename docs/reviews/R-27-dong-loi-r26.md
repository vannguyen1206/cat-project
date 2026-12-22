# R-27 · Đóng lỗi R-26, phần tài liệu

**Ngày:** 2026-12-22. **Người lập:** tác tử AI, **cũng là người sửa**. Đây là tự kiểm, không phải rà độc lập, không phải duyệt của PO. Không sửa F-01, F-02, `requirements.md`, `prototype/`. Không bổ nhiệm ai. Mọi ca vẫn NOT RUN trên phần mềm thật.

**"Đã sửa, chờ rà"** = chữ đã đổi, tự đối chiếu khớp, chưa có người khác xác nhận.

## 1. Nặng và Trung bình
| Mã | Đã làm | Bằng chứng | Trạng thái |
|---|---|---|---|
| R26-01 (Nặng) | Không xử lý ở đây | Thuộc bản mẫu lá số. Bản mẫu đã đổi sang Cung nguyên và Nhà bằng nhau, có ca REQ22-* trong lần chạy 549; tác tử bản mẫu ghi nhận riêng, chưa rà độc lập | **Không đóng ở R-27** |
| R26-02 | Phiếu D1: bỏ số 425; LDA-33 ghi đã đạt trên bản mẫu; câu trích theo màn hiện hành; ghi kết quả R-26 | `handover/phieu-trinh-D1.md` mục 3, 4, 5. Phạm vi 3A, 3B và md5 F-02 không đổi | Đã sửa, chờ rà |
| R26-03 | Phạm vi F-02 theo D1 mục 3A; F-10, F-11 chia theo CH-07 A, B, C; tách mục 10–16 và 10–18 vì là quy tắc, không phải ĐK; thêm CH-07; D3, D4 đúng bản | `handover/goi-ban-giao-dev.md` mục 1, 2, 3, 7, 8. Mục 6 đánh dấu lịch sử. md5 tính bằng tập lệnh | Đã sửa, chờ rà |
| R26-04 | Bài thiếu, sai người, hỏng: chưa "Đã bàn giao"; cửa sổ sửa và hỏi tiếp tính từ giao đủ; phản ánh từ khi có yêu cầu; vẫn còn nút "Báo vấn đề" sau 7 ngày. Sửa thêm chỗ 48 giờ gán cho lịch ở iii.4 | `design/dich-vu-chuyen-gia-va-thanh-toan.md` ii.5, iii.1, iii.4, (v) | Đã sửa, chờ rà |
| R26-05 | Bước 12: vẫn "Quá hạn", đã gửi 1/2. Bước 14: "Cần xử lý", 48 giờ tới 15:00 09/01. Bước 15 và GAP-C, D, J theo đó | `design/ca-mau-chuyen-gia-p1.md` mục 1–6; kết quả cũ tóm ở cuối mục 3 | Đã sửa, chờ rà |
| R26-06 | Bỏ 48 giờ khỏi nhãn lịch; thêm nhãn yêu cầu, đề nghị, giữ chỗ, "Đang nghỉ nhận lịch", "Chờ phân công"; mục 12 theo số đo hiện có | `design/ui/quy-chuan-ui.md` 6.2, 12 | Đã sửa, chờ rà |
| R26-07 | S-20, S-21, S-22, S-31, UX03, M1 theo luồng đặt lịch trước | `design/ui/kiem-ke-man-hinh.md` mục 3.1, 5, 6, 9; phân loại và số đếm giữ nguyên | Đã sửa, chờ rà |
| R26-08 | Nói rõ bản làm việc khác bản PO cấp, có bảng trước/sau; B2-10-05 và B2-11-02 hết tự mâu thuẫn; delta thêm ĐK mới ở 12 dòng | `test-data/bang-112-*`; bản PO cấp không đổi; không đổi mã ca hay nhãn; `kiem_bo02.py` khớp 72/26/7/5/1/1 | Đã sửa, chờ rà |
| R26-09 | A2-001 tách sang mục 2a-CL, không xếp mức, không đếm; 23 còn **22** ca | `knowledge-draft/golden-oracle-ung-vien.md` mục 1a, 2a, 5, 6 | Đã sửa, chờ rà |

## 2. Nhẹ
| # | Đã làm | Trạng thái |
|---|---|---|
| 1 | Thêm khung cập nhật ở R-25 và báo cáo Review 12; sửa dòng UX03 ở CH-07 mục 3 | Đã sửa, chờ rà |
| 2 | `phieu-6-bai-A.md`: nối câu bị cắt theo tệp gốc; khối quyết định KBD-A-06 về đúng mục | Đã sửa, chờ rà |
| 3 | `goi-can-cu-nhom-B-C.md` T4: bỏ số của AI2-029 | Đã sửa, chờ rà |
| 4 | R-17 V3.2: đính chính tại chỗ | Đã sửa, chờ rà |
| 5 | B2-03-04: bỏ ghi chú mâu thuẫn F-03; nhãn giữ "chờ quyết định" (Q05) | Đã sửa, chờ rà |
| 6 | F-11 ĐK 40 thêm F11-40f: một giờ vướng nhiều điều kiện thì hiện đủ lý do, có thứ tự; khớp bản mẫu (ca R26-N6); DL-L23 thêm biến thể | Đã sửa, chờ rà; **là đề xuất mới, chờ PO** |
| 7 | DL-L24 thêm biến thể 24b: thanh toán thành công trước hạn hoàn tất (F-11 ĐK 47) | Đã viết ca, chờ rà; bản mẫu có ca R26-N7; hành vi tự chọn ở R-17 V5.4 thuộc bản mẫu |

## 3. Điều người rà cần xem kỹ
- Ca mẫu bước 14–15 là suy ra từ F-11 ĐK 50 cộng REQ-50d: bài thiếu còn là nghĩa vụ nên vào "Cần xử lý". PO chưa xác nhận ĐK 50.
- Hai ca B2-10-03, B2-10-06 giữ nhãn Du_ve nhưng nay phụ thuộc ĐK Review 12 chưa duyệt. Bác hết đề xuất thì tối đa 51 ca Du_ve.
- ĐK 51 của F-02 đủ điều kiện ở mức bản mẫu nhưng vẫn để ở 3B, vì màn đích thuộc D6 và PO chưa được hỏi.

## 4. Đối chiếu cuối
- Số kiểm bản mẫu đọc thẳng từ `ket-qua-kiem-tu-dong-r13.json` (chạy 2026-12-22 05:34 UTC): **549 đạt, 0 trượt**, 0 ca gán cứng; LDA-33 đạt ở hai cỡ màn. Số 517 là lần chạy trước, lúc R-26 rà.
- md5 trong `goi-ban-giao-dev.md`: 27 dòng, tính lại bằng tập lệnh, khớp tệp. F-01, F-02, `requirements.md` khớp md5 ở phiếu D1.
- `kiem_bo02.py`: khớp. `design-check`: tất cả ĐẠT.

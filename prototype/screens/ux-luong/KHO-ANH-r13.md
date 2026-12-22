# Kiểm kê lại kho ảnh `ux-luong` (22/12/2026, đếm bằng tập lệnh trên thư mục thật)

Thay cho các con số trong `KHO-ANH.md` (vòng Review 12: "50 hiện hành, 418 lịch sử" = 468, **chưa tính 12 ảnh `bo-sung-r26`**). Không sửa tổng bằng phép cộng: số dưới đây là số tệp `.png` đếm được.

| Thư mục | Số ảnh | Tình trạng |
|---|---:|---|
| `./` (gốc) | 52 | Lịch sử (Review 11), lỗi thời |
| `vong1-r17/` | 52 | Lịch sử (R-17), lỗi thời |
| `r11/` | 148 | Lịch sử, lỗi thời hoặc lỗi thời một phần |
| `r12/` | 132 | Lịch sử (Review 12); 32 ảnh **trùng byte** với `trinh-po/` |
| `trinh-po/` | 32 | **Trùng** `r12/` và đã lỗi thời (thay bằng `trinh-po-r13/`) |
| `trinh-po-r13/` (gốc) | 32 | **Hiện hành**; khớp 32/32 tên trong `MUC-LUC.md` |
| `trinh-po-r13/kiem-nut-noi/` | 16 | Hiện hành (kiểm nút nối) |
| `trinh-po-r13/bo-sung-r26/` | 12 | **Mới, trước đây chưa được kiểm kê** |
| `trinh-po-r13/bo-sung-d1/` | 2 | Hiện hành |
| `trinh-po-r13/bo-sung-d1/cu/` | 2 | Lỗi thời (giữ lịch sử) |
| **Tổng tệp** | **480** | md5 khác nhau: 448; ảnh dư do trùng: 32 |

- **Mới:** 12 ảnh `bo-sung-r26`. **Trùng:** 32 cặp `r12/` và `trinh-po/`. **Lỗi thời:** mọi ảnh ngoài `trinh-po-r13/`.
- **Ảnh lỗi:** không phát hiện tệp hỏng khi đếm; chưa mở xem từng ảnh trong vòng này.
- **32 tên trong mục lục** đều xuất hiện trong mã chụp (so khớp chuỗi con trong `prototype/tests/*.cjs`); đây là so khớp tên, chưa phải chạy lại chụp.
- **Ảnh đổi sau khi sửa nhãn "Thử nghiệm":** thuộc bản `ux-luong`; chưa chụp lại và chưa xem lại bằng mắt trong vòng này. Bản mẫu mới `cat-studio/` có bộ ảnh riêng (`../cat-studio/MUC-LUC-ANH.md`), AI xem một phần, chưa người nào xem.

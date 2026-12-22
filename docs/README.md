# CAT · Mục lục tài liệu (cập nhật 22/12/2026)

Tệp này chỉ là **bản đồ vị trí**. Không tệp nào bị xóa hoặc đổi nội dung để làm ra mục lục này.
Quy ước chung: tài liệu **đặc tả hiện hành** nằm ở `requirements.md`, `design.md`, `features/`; **lịch sử** (báo cáo từng vòng, rà soát, phiếu) nằm ở `changes/`, `reviews/`, `handover/`; **số liệu và ca kiểm** ở `test-data/`; **bản mẫu chạy được** ở `../prototype/`.

## 1. Đặc tả hiện hành (đọc trước)
| Vị trí | Nội dung | Ghi chú |
|---|---|---|
| `requirements.md` | Yêu cầu REQ (V3.1) | md5 `83c87893…` không đổi, không sửa |
| `design.md`, `security.md` | Thiết kế và bảo mật mức tổng | |
| `features/F-01 … F-14` | Đặc tả từng tính năng | Chỉ F-01 bản 3 do PO duyệt (md5 `c0fa9d1d…`). F-02 bản 5 md5 `171edd94…` |
| `features/baseline/` | Bản cũ của F-01, F-07, F-08 | Lịch sử |
| `design/` | Thiết kế chi tiết: UX, dữ liệu, đặt lịch, tri thức, vận hành pilot; `design/ui/` quy chuẩn UI | |
| `decisions/D-01 … D-06` | Quyết định kiến trúc và vận hành (đề xuất, chưa duyệt) | |

## 2. Thay đổi và quyết định cần PO
| Vị trí | Nội dung |
|---|---|
| `changes/CH-01 … CH-08`, `CH-DRAFT-A` | Đề xuất thay đổi (PO quyết). CH-07 là đặt lịch trước, mua sau |
| `changes/lich-su-review/` | **Lịch sử:** báo cáo, prompt và phiếu quyết định từng vòng Review 06 đến 12 (đã chuyển từ `changes/` ngày 22/12/2026, không xóa, không đổi nội dung) |
| `handover/phieu-trinh-D1.md` | Phiếu trình D1 (có phần "trượt" D1.1a đến D1.4) |
| `handover/goi-ban-giao-dev.md`, `phu-luc-*` | Gói bàn giao và phụ lục lịch sử |
| `reviews/Rxx-*` | Rà soát độc lập (AI, không phải người thật). R-29 là rà soát bản mẫu CAT Studio |
| `reviews/Review-13/` | Báo cáo, bảng so sánh Studio v3, sổ quyết định, ánh xạ phụ lục E của Review 13 |

## 3. Kiểm thử và dữ liệu
`test-data/`: bảng 112 ca, ca kiểm theo nhóm (đặt lịch, luồng đọc-lưu-AI, tri thức, sự cố), bộ dữ liệu 01 và 02, `errata/` (A2-001 bị cách ly). `evidence/`: kết quả chạy kiểm cấu trúc.

## 4. Nghiên cứu và tri thức
`research/RS-01 … RS-06` (nguồn, đối chiếu, benchmark); `knowledge-draft/` (nháp nội dung, **chưa** được chuyên gia xác nhận, không dùng cho người dùng thật); `reference-requirements-phase/` (tài liệu giai đoạn yêu cầu).

## 5. Bản mẫu (ngoài `docs/`)
Xem `../prototype/README.md`. **Bản mẫu mới để dùng thử: `prototype/cat-studio/index.html`.**

## 6. Việc sắp xếp ngày 22/12/2026
Đã gom 10 tệp lịch sử (9 `CAT_*` và `phieu-quyet-dinh-review-10.md`) từ `changes/` vào `changes/lich-su-review/`. **Chỉ di chuyển, không xóa.** Đã sửa đường dẫn trong 44 tệp (F-02 đến F-14, thiết kế, rà soát, ca kiểm, bàn giao). **F-01 bản 3 và `requirements.md` không bị sửa.** md5 cũ và mới: `handover/md5-doi-lien-ket-2026-12-22.md`. F-02 đổi md5 chỉ vì đường dẫn (`171edd94…` → `3050bc82…`). Việc này do điều phối chọn, chưa phải PO duyệt; muốn hoàn tác, dùng bản sao lưu hoặc chuyển ngược thư mục. Các tệp trong `lich-su-review/` giữ nguyên chữ cũ, nên một số đường dẫn bên trong vẫn là đường dẫn cũ (lịch sử).

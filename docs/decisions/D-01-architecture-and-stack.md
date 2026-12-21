# D-01 Kiến trúc: một khối mô-đun, một CSDL PostgreSQL

**Trạng thái:** Đã quyết định
**Ngày:** 2026-12-20
**Chốt:** 2026-12-20 bởi vannguyen1206 (phản hồi Design vòng 1)
**Ảnh hưởng:** CON-01, 06, 07, 16; toàn bộ `design.md`
**Nghiên cứu:** RS-01

## Câu hỏi
Chọn hình dạng phần mềm cho đội hai kỹ sư làm cùng AI Agent, cần rẻ, ít bộ phận, dễ bảo trì, dễ cho Agent làm và kiểm tra.

## Các phương án
### A. Một ứng dụng web duy nhất chia mô-đun trong mã (khuyến nghị)
- Tốt: một kho mã, một lần triển khai, một CSDL nên các thao tác then chốt (lịch hẹn, giữ chỗ lượt AI, xóa dữ liệu) có thể làm trong một giao dịch, **với điều kiện** đặt đúng ranh giới giao dịch, ràng buộc ở CSDL và có kiểm thử đồng thời; Agent đọc được toàn bộ ngữ cảnh; chi phí thấp nhất.
- Xấu: nếu sau này một mô-đun (AI, tính toán) cần mở rộng riêng thì phải tách; cần kỷ luật ranh giới mô-đun ngay từ đầu.
### B. Tách dịch vụ: giao diện, API, dịch vụ AI, dịch vụ tính toán
- Tốt: mở rộng từng phần độc lập.
- Xấu: nhiều thứ phải vận hành, phải bảo mật từng kết nối, gấp 2–3 lần công cho hạ tầng; vượt nhu cầu pilot (100 người dùng).
### C. Dựng bằng nền tảng không cần mã (no-code) hoặc dịch vụ "tất cả trong một"
- Tốt: nhanh lúc đầu.
- Xấu: không đáp ứng được quyền theo mục đích, xóa có kiểm chứng, khóa chặt vào nhà cung cấp, khó cho Agent kiểm thử.

## Khuyến nghị của AI
Phương án A. Ngôn ngữ TypeScript cho cả giao diện và máy chủ (một ngôn ngữ giúp Agent và người cùng đọc được), khung web Next.js, PostgreSQL làm nơi lưu duy nhất, hàng đợi việc nền chạy ngay trong PostgreSQL. Ranh giới mô-đun cứng: `calc` (tính toán) và `ai` (cổng AI) không gọi nhau; chỉ lớp dịch vụ nghiệp vụ gọi cả hai (REQ-40). Có thể tách `calc` hoặc `ai` thành dịch vụ riêng sau mà không viết lại nghiệp vụ.

## Quyết định
Chọn phương án A. Một ứng dụng Next.js/TypeScript chia mô-đun, PostgreSQL, tác vụ nền trong cùng hệ thống. Giới hạn của chủ dự án: kiểm soát phụ thuộc giữa các mô-đun (kiểm tra tự động hướng nhập: `ai` và `calc` không nhập nhau, `identity` và `policy` không nhập mô-đun nghiệp vụ). Bỏ khẳng định "một CSDL bảo đảm giao dịch đúng tuyệt đối": một CSDL cho phép giao dịch nhưng đúng chỉ khi mã đặt đúng ranh giới giao dịch và ràng buộc, và có kiểm thử đồng thời.

## Điều ta chấp nhận
Một lỗi nặng có thể làm sập cả sản phẩm cùng lúc; mở rộng trên 1.000 người dùng hoạt động mỗi ngày phải rà lại kiến trúc (delivery.md mục 2).

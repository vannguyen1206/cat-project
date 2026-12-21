# Chi phí AI cho thử nghiệm: phụ lục theo bản PO và kiểm tra lại (20/12/2026)

Đề xuất, chưa duyệt chi, chưa gọi API, chưa dùng dữ liệu thật. Phụ lục cho REQ-08, 09, 19, 20, 24, 29 và CON-05, 09, 12. Tên mô hình và đơn giá không nằm trong Yêu cầu. Nội dung từ "Đính chính vòng chốt" đến hết mục 4 là bản phụ lục PO cung cấp, giữ nguyên số liệu; phần "Kiểm tra lại của Agent" ở cuối là phần của tôi.

## Đính chính vòng chốt 3.1 (theo PO)
GPT-5 nano được OpenAI ghi Shut down, không dùng làm ứng viên hay cơ sở dự toán mới (chỉ tham chiếu giá cũ khi phân tích lịch sử). Bảng dưới thay bằng GPT-6 Luna theo giá văn bản thông thường, chưa xác nhận quyền truy cập tài khoản hoặc điều khoản áp dụng. Tệp ZIP và bản phản hồi cũ là ảnh chụp lịch sử.

**Khuyến nghị:** thử mù GPT-6 Luna, Haiku 5.5 và GLM-5.3-Flash trước; đưa DeepSeek Flash và Gemini 3.1 Flash-Lite vào cùng bộ thử; chọn một mô hình mặc định; chỉ triển khai dự phòng nếu đo được là cần. Gói ChatGPT cá nhân và API tính phí riêng; không đưa thuê bao ChatGPT vào dự toán API.

## 1. So sánh cùng khối lượng (USD, văn bản tiêu chuẩn, không cache, không theo lô)
Một lượt giả định: 3.000 token vào và 600 token ra, một lần gọi. Chi phí = lượt tháng × (3.000 × giá vào + 600 × giá ra) / 1.000.000.
| Mô hình | Vào | Ra | 3.600 lượt | 12.000 lượt | 30.000 lượt | 60.000 lượt |
|---|---:|---:|---:|---:|---:|---:|
| OpenAI · GPT-6 Luna | 0,10 | 0,50 | 2,16 | 7,20 | 18,00 | 36,00 |
| Anthropic · Claude Haiku 5.5 | 0,10 | 0,50 | 2,16 | 7,20 | 18,00 | 36,00 |
| Z.ai · GLM-5.3-Flash | 0,15 | 0,50 | 2,70 | 9,00 | 22,50 | 45,00 |
| DeepSeek Flash · thấp điểm | 0,15 | 0,60 | 2,92 | 9,72 | 24,30 | 48,60 |
| DeepSeek Flash · cao điểm | 0,30 | 1,20 | 5,83 | 19,44 | 48,60 | 97,20 |
| Google · Gemini 3.1 Flash-Lite | 0,25 | 1,50 | 5,94 | 19,80 | 49,50 | 99,00 |

3.600 lượt = 30 người × 4 lượt/ngày; 12.000 = 100 × 4; 30.000 = 100 × 10; 60.000 = 500 × 4. Đây là kịch bản, không phải dự báo lưu lượng. Haiku áp mức cho prompt tới 100.000 token. DeepSeek dùng cận cao khi chưa biết giờ dùng. Z.ai niêm yết GLM-4.7-Flash miễn phí nhưng cần xác minh khả năng cấp tài khoản, hạn mức và điều kiện dữ liệu. Điều khoản Gemini cho phép dùng nội dung bậc miễn phí để cải thiện sản phẩm; chỉ thử bằng dữ liệu giả. Chưa tính thuế, phí công cụ, lưu trữ, embedding, kiểm duyệt, tóm tắt nền và gọi lại. Đơn giá phải kiểm tra lại khi mua. Bảng không phải xếp hạng chất lượng.

## 2. Điều chỉnh đề xuất ngân sách
Với giá mới, 30.000 lượt tốn 18 USD trên GPT-6 Luna hoặc Haiku và 22,50 USD trên GLM-5.3-Flash; Gemini 49,50 USD và DeepSeek cao điểm 48,60 USD gần hết dư địa. Độ nhạy (30.000 lượt, 6.000 token vào, 1.200 ra, thêm 10% lần gọi tính phí): 39,60 / 39,60 / 49,50 USD cho ba ứng viên đầu; cả ba vượt mức 35 USD dành cho chat. Mốc PO chấp nhận để lập kế hoạch: 50 USD/tháng gồm chat tối đa 35 và dự phòng 15, không tự chuyển dự phòng sang chat; theo dõi riêng chi phí Agent phát triển và AI phục vụ người dùng.

## 3. Kiểm thử trước khi chốt
50 tình huống tiếng Việt giả lập (mỗi nhóm 10 ca), hai người chấm độc lập ẩn tên mô hình, thang 0–2 cho hiểu ý, bám nguồn, giữ ngữ cảnh, tự nhiên, bước tiếp hữu ích; dừng ứng viên nếu lộ dữ liệu, bịa nguồn hoặc bỏ qua tình huống nguy hiểm. Ghi token thực, chi gồm thử lại, tỷ lệ lỗi, thời gian đến câu trả lời đầu, tỷ lệ đạt ít nhất 8/10; chi phí mỗi câu hữu ích = tổng chi mọi lần gọi / số câu đạt. Minh họa 50 ca × 5 mô hình, một lần gọi mỗi ca, giá cao điểm DeepSeek: khoảng 0,26 USD (chưa chạy thử).

## 4. Đoạn yêu cầu giao lại Agent
Đã được phản ánh vào CON-05, CON-14, CON-15, REQ-29 và các ca T-15 đến T-19 (Phụ lục B của `requirements.md`).

## Kiểm tra lại của Agent
- Đã tính lại các số trên theo công thức của phụ lục: các giá trị 2,16 / 7,20 / 18,00 / 36,00 (Luna, Haiku), 2,70 / 9,00 / 22,50 / 45,00 (GLM-5.3-Flash), 5,83 / 19,44 / 48,60 / 97,20 (DeepSeek cao điểm), 5,94 / 19,80 / 49,50 / 99,00 (Gemini) đều khớp; độ nhạy 39,60 và 49,50 USD khớp; minh họa 0,26 USD khớp.
- Phần đối chiếu cấu hình Agent trước đó (2.000 token vào gồm 500 đọc cache, 500 ra, 2 đến 10 lần gọi, hệ số hội thoại, thêm 15%) cho 100 người hoạt động mỗi ngày, 30 ngày, **không so trực tiếp tổng tháng với bảng trên**: GPT-6 Luna và Haiku 5.5: 2,79 / 9,08 / 27,94 USD (thấp / trung bình / cao), cao không cache 31,05; GLM-5.3-Flash: 3,38 / 10,99 / 33,81, cao không cache 37,95; DeepSeek cao điểm 7,27 / 23,61 / 72,66, cao không cache 82,80; Gemini 3.1 Flash-Lite 7,85 / 25,51 / 78,49, cao không cache 86,25. Không dùng 28 USD làm mức tối đa cam kết.
- Hạn mức 10 lượt của người dùng khác số lần gọi API; ngân sách tính theo chi thực tế.
- Nguồn giá, ngày tra 2026-12-20: [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [Z.ai](https://docs.z.ai/guides/overview/pricing), [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing), [Google](https://ai.google.dev/gemini-api/docs/pricing). Chưa đọc điều khoản dữ liệu của từng nhà cung cấp; việc đó thuộc DT-01 và CON-04.

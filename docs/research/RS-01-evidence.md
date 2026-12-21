# RS-01. Bằng chứng tra cứu cho Design (ngày tra 2026-12-20)

**Trạng thái:** Bản nháp · **Phục vụ:** DT-01, DT-05, CON-04, CON-06, CON-12, D-02, D-03, D-04
Chỉ là tra cứu tài liệu công khai, không gọi dịch vụ trả phí, không dùng dữ liệu thật. Mọi dòng ghi rõ **đã xác minh** (đọc trang chính thức hôm nay) hay **chưa xác minh**. Giá và điều khoản đổi theo thời gian: phải tra lại ngay trước khi mua hoặc trước khi đưa dữ liệu thật.

## 1. Thư viện tính toán chiêm tinh
| Phương án | Giấy phép | Chi phí | Độ chính xác / phạm vi | Ghi chú | Trạng thái |
|---|---|---|---|---|---|
| Swiss Ephemeris | Hai lựa chọn: AGPL (toàn bộ phần mềm dùng nó phải theo AGPL hoặc giấy phép tương thích) hoặc Giấy phép Chuyên nghiệp. Phải chọn trước khi mở dịch vụ công khai | Giấy phép Chuyên nghiệp 700 CHF, hiệu lực 6 năm, không giới hạn dự án (theo trang astro.com) | Chuẩn ngành, có nhiều hệ nhà, tiểu hành tinh, Chiron | Trang không nói rõ chế độ Moshier không cần tệp dữ liệu có được miễn hay không: coi như vẫn thuộc cùng giấy phép | Đã xác minh giá và hai lựa chọn; chưa xác minh phạm vi Moshier |
| Astronomy Engine (cosinekitty) | README không ghi tên giấy phép; kho mã nguồn công khai nói MIT (cần xác nhận lại ở LICENSE trước khi dùng) | 0 | ±1 phút cung so với NOVAS và JPL Horizons; Mặt Trời, Mặt Trăng, 8 hành tinh, Pluto; có JavaScript, Python, C, C#; **không có** hệ nhà, góc mọc (Ascendant), điểm giao Mặt Trăng | Phần còn thiếu phải tự cài: Ascendant, MC, hệ nhà, điểm giao Mặt Trăng trung bình | Đã xác minh độ chính xác và phạm vi; chưa xác minh giấy phép từ LICENSE |
| Skyfield / jplephem (Python) | MIT; dữ liệu JPL là công khai | 0 | Rất chính xác, cần tệp lịch thiên văn vài chục MB | Cần chạy Python song song với ứng dụng | Chưa xác minh hôm nay |

Kết luận cho D-03: dùng Astronomy Engine cho vị trí, tự cài phần góc và nhà, kiểm bằng bộ vector chuẩn; mua Giấy phép Chuyên nghiệp chỉ khi cần Placidus/Koch chuẩn hoặc tiểu hành tinh và PO duyệt chi.

## 2. Múi giờ và địa điểm
- Cơ sở dữ liệu múi giờ IANA (tzdata) có lịch sử đổi giờ của Việt Nam (từng có +7 và +8 theo thời kỳ và theo miền). Đây là nguồn chuẩn, miễn phí. **Chưa xác minh hôm nay**: nội dung chi tiết từng mốc; việc này nằm trong bộ vector kiểm chứng ở D-03.
- Địa điểm sinh: GeoNames (giấy phép CC BY 4.0, cần ghi nguồn) dùng bản trích thành phố, lưu cục bộ, không gọi dịch vụ định vị trả phí. **Chưa xác minh hôm nay**.

## 3. Điều khoản dữ liệu của nhà cung cấp AI (DT-01, CON-04, CON-12)
| Nhà cung cấp | Dùng để huấn luyện | Lưu giữ nội dung gọi API | Vị trí xử lý | Đánh giá sơ bộ cho dữ liệu thật | Nguồn |
|---|---|---|---|---|---|
| Anthropic (Claude API) | Không dùng nếu chưa có phép rõ ràng | Mặc định không lưu nội dung lời nhắc và phản hồi, trừ "mô hình thuộc diện bắt buộc lưu 30 ngày" (cần đọc danh sách cho từng mô hình, gồm Haiku 5.5); có thỏa thuận ZDR | Chưa xác minh | Đạt về nguyên tắc; còn thiếu: mô hình cụ thể có thuộc diện lưu 30 ngày không, vị trí xử lý | platform.claude.com/docs/en/manage-claude/api-and-data-retention |
| OpenAI (API) | Không dùng từ 01/03/2023 nếu không chọn tham gia | Nhật ký chống lạm dụng tối đa 30 ngày; ZDR cần OpenAI duyệt trước | Có hướng dẫn riêng về vị trí dữ liệu, chưa đọc | Đạt về nguyên tắc; ZDR cần xin | developers.openai.com/api/docs/guides/your-data |
| Google (Gemini API) | Bậc tính phí: không dùng để cải thiện sản phẩm theo mặc định; bậc miễn phí thì có | Nhật ký mặc định tối đa 55 ngày, chỉnh được 7, 14, 28 hoặc 55 ngày; chống lạm dụng tách riêng, chưa rõ thời hạn | Chưa xác minh | Chỉ dùng bậc tính phí và đặt 7 ngày; bậc miễn phí chỉ với dữ liệu giả | ai.google.dev/gemini-api/docs/logs-policy |
| Z.ai (GLM) | Nội dung người dùng cuối API không dùng huấn luyện, có ngoại lệ cho chống lạm dụng, an toàn, phản hồi | Giữ theo nhu cầu cung cấp dịch vụ và chống lạm dụng, không nêu số ngày; có thể ký thỏa thuận riêng | Thường tại Singapore; cho phép chuyển cho bên liên kết ở nước khác | Chưa đủ để dùng dữ liệu thật: thiếu thời hạn lưu và danh sách bên nhận | docs.z.ai/legal-agreement/privacy-policy |
| DeepSeek | Chính sách ứng dụng nói có thể dùng đầu vào để huấn luyện (có quyền từ chối); chính sách không nói rõ cho đầu vào API | Chính sách nói lưu dữ liệu tại Cộng hòa Nhân dân Trung Hoa | Trung Quốc đại lục | **Không dùng cho dữ liệu cá nhân thật** ở MVP: chuyển ra nước ngoài, không rõ thời hạn, mục đích huấn luyện; có thể thử bằng dữ liệu giả | cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html |

Hệ quả: theo CON-04 và CON-12, nhà cung cấp chưa đáp ứng thì loại dữ liệu đó không được chuyển. Danh sách thử cho dữ liệu thật thu hẹp còn Anthropic, OpenAI, Google (bậc tính phí) sau khi đọc nốt các điểm "chưa xác minh". DeepSeek và Z.ai chỉ còn ở bộ thử dữ liệu giả cho đến khi có thỏa thuận xử lý dữ liệu. Đây là khuyến nghị kỹ thuật, không phải kết luận pháp lý.

## 4. Luật bảo vệ dữ liệu cá nhân của Việt Nam
- Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15, thông qua 26/06/2025, có hiệu lực từ 01/01/2026, xây dựng theo hướng GDPR (theo Baker McKenzie, KPMG, EY, Tilleke & Gibbins; chỉ đọc phần giới thiệu của Baker McKenzie hôm nay).
- **Chưa xác minh**: định nghĩa dữ liệu nhạy cảm (ngày giờ sinh, nội dung "Tâm sự" có thể bị coi là dữ liệu đời sống riêng tư), yêu cầu đánh giá tác động khi chuyển dữ liệu ra nước ngoài, thời hạn xử lý yêu cầu xóa, quy định về độ tuổi, nghĩa vụ đăng ký hoặc chỉ định bộ phận bảo vệ dữ liệu, mức phạt.
- Hệ quả thiết kế: mặc định coi mọi dữ liệu riêng tư của khách là dữ liệu nhạy cảm; chuyển ra nước ngoài (nhà cung cấp AI, lưu trữ) là một mục trong danh mục ngoại lệ chờ rà pháp lý. **Cần người có chuyên môn pháp lý Việt Nam xác nhận trước khi dùng dữ liệu thật (CON-04, CON-13).**

## 5. Chi phí nền tảng
| Dịch vụ | Điều xác minh hôm nay | Ghi chú |
|---|---|---|
| Supabase (PostgreSQL, đăng nhập) | Gói miễn phí: 500 MB CSDL, 50.000 người dùng hoạt động/tháng, 1 GB lưu trữ, dự án bị tạm dừng sau 1 tuần không hoạt động, **không có sao lưu tự động**. Gói Pro từ 25 USD/tháng: 8 GB, 100.000 người dùng hoạt động, không bị tạm dừng, sao lưu hằng ngày giữ 7 ngày; khôi phục theo thời điểm là phần thêm 100 USD/tháng | Gói miễn phí không đủ cho dữ liệu thật vì không có sao lưu. Chưa xác minh vùng Singapore |
| Máy chủ ứng dụng, email, tên miền | Chưa xác minh | Giá trong delivery.md là ước lượng thô để lập kế hoạch, ghi rõ là chưa xác minh |

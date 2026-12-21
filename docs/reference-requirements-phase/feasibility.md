# Khả thi và lịch (dự toán khóa theo phương án B, bản 3.1 đã duyệt)

Ước lượng theo giả định, không phải cam kết, sai số khoảng ±40% vì chưa có thiết kế. **Hệ số tăng tốc nhờ AI Agent không phải số đo đã xác nhận.**

## 1. Đính chính so với bản trước
- Kết luận cũ "đạt 4–6 tuần nếu có 3 kỹ sư hoặc hệ số AI từ 2,0" **sai**. Hai kỹ sư với hệ số 2,0 vẫn cần 6,56 tuần; ba kỹ sư với hệ số 1,5 chỉ đạt 5,83 tuần khi chia việc lý tưởng, không có chi phí phối hợp.
- Bản cũ viết "đã tính 20% kiểm thử". Thực tế kiểm thử chỉ là 8/105 = 7,6% (P0) và 10/124 = 8,1% (đầy đủ). Mục 4 có phép thử độ nhạy.
- REQ-35 bị đếm ở hai nhóm. Nay chỉ tính ở nhóm AI (nhóm 5); nhóm 2 chỉ còn phần đọc bài và kho tri thức. Số công không đổi vì phần hiển thị bài đã nằm trong nhóm 2.
- REQ-19 (dòng nhắc tham khảo), REQ-46 (đánh dấu hữu ích) và các yêu cầu dùng chung nay được gắn vào nhóm, danh sách đầy đủ ở bảng dưới.

## 2. Giả định
2 kỹ sư toàn diện làm việc với AI Agent, PO bán thời gian, thiết kế giao diện bán thời gian (giả định cho "đội ngũ tinh gọn", chưa được PO xác nhận). Một tuần = 5 ngày. Công sức tính bằng người-ngày kỹ sư chưa nhân hệ số AI. Không tính chờ nhà cung cấp, duyệt pháp lý hay sản xuất nội dung.

## 3. Công sức từng nhóm (người-ngày)
| Nhóm | Gồm | Đầy đủ | P0 hiện có |
|---|---|---|---|
| 1. Tài khoản, vai trò, quyền theo mục đích | REQ-02, 09, 45; CON-03, CON-13 | 8 | 8 |
| 2. Khám phá, kho tri thức, nhập tài liệu | REQ-01, 16; CON-09; REQ-47 thiết lập 0,5 (P1: 28, 34, 48) | 8 | 6,5 |
| 3. Lá số, phiên bản, xử lý thiếu dữ liệu | REQ-03, 21, 22, 40, 41 | 12 | 12 |
| 4. Hồ sơ theo lĩnh vực, Tổng quan, Tâm sự | REQ-10, 33 (P1: 31, 32) | 8 | 4 |
| 5. AI: truy xuất, hỏi về bài, phiên, hạn mức, ngân sách, an toàn, đánh giá hữu ích | REQ-08, 19, 20, 24, 35, 37, 38, 39, 46; CON-05, 12, 14, 15, 16 | 15 | 14 |
| 6. Ghi chú, hỏi tiếp, quyền trích dẫn | REQ-06, 07, 23, 51 | 8 | 8 |
| 7. Cộng đồng, báo cáo, kiểm duyệt | REQ-04, 05, 17 (P1: 36) | 10 | 8 |
| 8. Chuyên gia, gói, đặt lịch, bàn giao, email | REQ-11, 12, 13, 14, 25, 26, 27, 42, 50 (P1: 15, 43, 44, 49) | 18 | 14 |
| 9. Quản trị và số liệu | REQ-29, 30; CON-11, 17 | 7 | 5 |
| 10. Xóa, thu hồi, vòng đời dữ liệu | REQ-18; CON-04 | 6 | 6 |
| 11. Giao diện responsive | CON-01, 02, 08, 10 | 10 | 8 |
| 12. Kiểm thử, bảo mật, rà soát riêng tư | — | 10 | 8 |
| 13. Triển khai, giám sát | CON-06, 07 (quản trị phạm vi) | 4 | 4 |
| **Tổng** | | **124** | **105,5** |
| Dự phòng 25% | | 31 | 26,375 |
| **Có dự phòng** | | **155** | **131,875** |

Các phép cộng đã kiểm: 13 nhóm cộng ra đúng 124 (đầy đủ, đã gồm REQ-47 nên không cộng trùng) và 105,5 (P0, gồm 0,5 ngày thiết lập REQ-47 trong nhóm 2). Cơ sở trước điều chỉnh là 105 (lịch sử). Phần tối thiểu của REQ-31, 32, 34 (không gồm REQ-47 vì đã ở P0) tính ở pilot đã chọn dưới đây.

## 4. Phạm vi pilot đã chọn và lịch
**PO đã chọn (`PO`): P0 cộng hành vi tối thiểu của REQ-31, 32, 34, 47**, giữ đội hiện tại theo giả định hai kỹ sư (chưa tăng người). Bốn hành vi này có mặt trong pilot; nhãn ưu tiên vẫn là P1 và không đổi.

**Dự toán khóa (PO chọn phương án B cho REQ-47):** P0 = 105,5 ngày công (131,875 sau dự phòng 25%). Pilot đã chọn = 105,5 + REQ-31 cơ bản 2 + REQ-32 cơ bản 2 + REQ-34 nút dẫn 1,5 = **111** (**138,75** sau dự phòng). Đầy đủ = 124 (155), đã gồm REQ-47 nên không cộng trùng. REQ-47 là danh sách đơn giản trong khu quản trị hiện có, 0,5 ngày thiết lập một lần, giả định dùng lại giao diện và quyền quản trị sẵn có; nếu giả định sai thì báo chênh lệch ở Design. Công nhập và duyệt thường xuyên của PO tính riêng. CON-03 gắn vào nhóm 1 cùng REQ-45, không cộng thêm.

Số tuần dựng bản thử (ngày công có dự phòng ÷ (kỹ sư × hệ số × 5)):
| Phạm vi | 2 kỹ sư × 1,0 | 2 × 1,5 | 2 × 2,0 | 3 × 1,5 |
|---|---|---|---|---|
| P0 (131,875) | 13,2 | 8,8 | 6,6 | 5,9 |
| **P0 cộng tối thiểu (138,75), đã chọn** | 13,9 | **9,25** | 6,9 | 6,2 |
| Đầy đủ (155) | 15,5 | 10,3 | 7,75 | 6,9 |

Với 2 kỹ sư × 1,5 và 6 tuần chỉ có 90 ngày công quy đổi, thiếu 48,75 so với P0 cộng tối thiểu. Để đạt đúng 6 tuần cần 4,625 kỹ sư-tương-đương theo năng suất gốc.

**Lịch (`PO`):** tuần 6 demo một hành trình bằng dữ liệu giả. Dựng bản thử dự kiến 9–10 tuần, chỉ khi đạt hệ số 1,5 và các phụ thuộc sẵn sàng (khớp ước tính 9,25 tuần). Hiệu chỉnh theo năng suất thực sau 1–2 tuần triển khai đầu. **Không cam kết ngày ra mắt.** Bốn tuần tuyển pilot và thời gian đủ quan sát nằm ngoài lịch dựng. Hệ số 1,5 không phải số đo đã xác nhận.

**AI-first development là đầu việc bắt buộc ở bước Design** (DT-07): bảng phân công theo 13 nhóm (phần Agent làm, người kiểm tra, việc con người trực tiếp làm, phụ thuộc), khả năng làm song song, điểm cần con người kiểm soát, đo thời gian từ bắt đầu đến nghiệm thu, công review và sửa lỗi trên một luồng đơn giản và một luồng liên quyền trong 1–2 tuần đầu. Kết quả dùng để cập nhật dự báo, không coi là bằng chứng tăng năng suất khi chưa có cơ sở so sánh.

## 5. Độ nhạy về kiểm thử
Nếu coi kiểm thử là 20% phần việc trước kiểm thử (thay vì 7,6–8,1% hiện tính): P0 (phương án B) = (105,5 − 8) × 1,20 × 1,25 = **146,25** ngày công; P0 cộng tối thiểu = (111 − 8) × 1,20 × 1,25 = **154,5**; đầy đủ = (124 − 10) × 1,20 × 1,25 = **171**. Đây là phép thử, không cộng thêm vào dự toán khi nhóm đã có kiểm thử.

## 6. Phụ thuộc, phần thủ công, điểm cắt
Giữ như bản trước: mời đủ chuyên gia, có đủ bài kiến thức đã duyệt, chính sách quyền riêng tư, điều khoản nhà cung cấp AI, giấy phép thư viện tính toán, dịch vụ email. Làm thủ công: mời và bật chuyên gia, nhập tài liệu, kiểm duyệt, cấp lượt, vắng mặt, ghi nhận khoảng trống tri thức. Thứ tự cân nhắc cắt theo PO ở CON-07. Phần vượt REQ-31 cơ bản đã hoãn nên **không** tính vào công tiết kiệm. Chuyển từ đầy đủ sang P0 tiết kiệm khoảng 19 ngày công (15%).

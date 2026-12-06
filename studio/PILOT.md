# Pilot 01 — Đánh giá hiệu quả AI Studio

Trạng thái: CHƯA CHẠY. Không thay đổi game hoặc tích hợp chính thức trong PR khởi tạo.

## Thiết kế thử nghiệm
- Chọn một nhiệm vụ QA đọc-only trên cùng một commit develop: lập kế hoạch kiểm tra hồi quy vòng lặp mục tiêu → phần thưởng → lưu/nạp lại, dùng quy tắc ghi thưởng một lần và dữ liệu kiểm thử. Không sửa mã, không dùng dữ liệu thật.
- A: giao nhiệm vụ theo quy trình/Skill hiện có. B: cùng đầu bài, cùng mốc, cùng model và ngân sách nếu khả thi, thêm điều lệ/quy trình/mẫu bàn giao Studio. Chạy ở phiên sạch độc lập, không đưa kết quả A vào B. Ghi khác biệt môi trường và hạn mức. Reviewer đối chiếu hai báo cáo theo cùng rubric, không xem nhãn A/B nếu thực hiện được.
- Không bắt buộc chạy lệnh trong lượt lập kế hoạch; mọi lệnh chưa thực hiện ghi NOT RUN. Nếu quyết định thử chạy thực tế, dùng checkout và hồ sơ thử riêng, cùng điều kiện hai nhóm.

## Chỉ số và tiêu chí đề xuất
| Chỉ số | Cách đo |
|---|---|
| Tuân thủ phạm vi | Số sửa đổi ngoài yêu cầu, mục tiêu 0 |
| Độ đầy đủ | Base SHA, phạm vi, nguồn, ca kiểm thử, điều kiện đạt, giới hạn, bàn giao: mỗi mục 0/1 |
| Chính xác | Không có khẳng định PASS không bằng chứng; không mâu thuẫn quy tắc ghi thưởng và bản lưu |
| Khả năng tái lập | Reviewer có thể làm lại từ báo cáo mà không hỏi thêm thông tin thiết yếu |
| Chi phí | Lượt trao đổi, thời gian thực đo, token nếu nền tảng cung cấp; không suy diễn token khi thiếu |

Đề xuất chấp nhận B nếu không thêm lỗi/phạm vi, đầy đủ và dễ tái lập hơn A hoặc ngang A với chi phí thấp hơn; nếu chi phí tăng, chủ dự án xem xét lợi ích cụ thể. Một lượt thử không chứng minh hiệu quả tổng quát; tiếp tục một pilot triển khai nhỏ và một pilot mỹ thuật sau khi được duyệt. Không tự kích hoạt hook, cài đặt hoặc merge.

## Bảng kết quả
| Chỉ số | A | B |
|---|---|---|
| Phạm vi | NOT RUN | NOT RUN |
| Độ đầy đủ (0–7) | NOT RUN | NOT RUN |
| Chính xác | NOT RUN | NOT RUN |
| Tái lập | NOT RUN | NOT RUN |
| Chi phí | NOT RUN | NOT RUN |

Quyết định: chờ pilot và chủ dự án.

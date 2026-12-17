# TN1 · Nhật ký làm việc

Nhánh nghiên cứu: `claude/project-thread-x0ya3g`, tách từ `main` ở `8b89d65`. Không merge vào `main`, không phát hành, không chạm dữ liệu thật. Không sửa tệp nào của game; mọi thứ nằm trong `lab/tn1/` và `design/research/tn1/`.

## Mốc Git

| Commit | Mốc |
| --- | --- |
| `fca2726` | Khóa hợp đồng kiểm định trước khi viết mã |
| `3ba771d` | Lõi Tri Nhân · Kiến Mệnh, cầu nối bản lưu v2, thế giới giả lập, đối chứng A/B1/B2 |
| `6ca33dd` | Chạy holdout 1 một lần: P6 trượt M1 so với B2 (giữ nguyên kết quả) |
| `91fc9ba` | Sức làm theo thứ trong tuần; tạo holdout 2 (P7, P8) **trước** khi chạy |
| `68aead5` | Kết quả holdout 2; chạy lại holdout 1 (đã nhiễm, chỉ tham khảo) |
| `1020f79` | Nguyên mẫu trình duyệt: hai giọng (đời / mệnh), hồi chiếu, quyền dữ liệu, Tri Nhân Lục |
| `167a838` | Sửa theo phản biện độc lập (hoàn tác, quyền, hệ số chung, M3c, B3, độ nhạy lạc quan) |
| (commit cuối) | Nạp bản sao lưu của chính mình vào phòng thử; tài liệu 00, 02, 03, 04; hướng dẫn chạy |

## Diễn tiến và lỗi

1. **Chọn vấn đề.** Đọc hồ sơ nghiên cứu, bản đồ tư liệu, kiểm định hội tụ, GAME_VISION, mô hình việc. Chọn "ngày quá tải → kế hoạch khả thi có căn cứ, học từ hồi chiếu" vì nó đổi quyết định cụ thể mỗi ngày và đo được. Loại LLM làm lõi, tự xếp lịch toàn phần, trắc nghiệm tính cách, hệ điểm/quẻ (lý do ở `00_KET_LUAN.md` §5).
2. **Khóa hợp đồng** trước khi xây, gồm điều kiện bác bỏ.
3. **Lõi đầu tiên.** M1 chỉ khoảng 59%. Nguyên nhân: đệm cố định 10% không đủ cho người có sức làm biến động; trạng thái "sát" không đề xuất gì. Sửa: đệm thích nghi theo độ biến động, đề xuất Thủ lộ cả khi sát, câu hỏi sức làm khi đáng hỏi. Thêm "kéo việc lên" cho **mọi** chiến lược để so sánh công bằng.
4. **Lỗi logic khi xây:** việc hằng tuần hiện ở mọi ngày tới; phương án trùng; đàm phán có điều kiện được đề xuất khi chưa hỏi; `STARVE_DAYS=1` hóa ra nghĩa là bảo vệ mục tiêu mỗi ngày (trả về 2); dời sát ngày hạn làm trễ hạn cứng ở P2 (thêm quy tắc đệm gấp đôi ở ngày hạn, thay cho quy tắc "trước hạn một ngày" vốn làm vỡ ca 16 giờ).
5. **Holdout 1 trượt** (P6 65% so với B2 74%). Giữ nguyên kết quả, thêm mô hình sức làm theo thứ, tạo holdout 2 trước khi chạy. P6 chạy lại vẫn trượt (71 so với 74) và được ghi là đã nhiễm.
6. **Nguyên mẫu trình duyệt** kiểm bằng Playwright, 0 lỗi console. Ca quay lại ban đầu báo "không thể" vì việc quá hạn bị coi là bắt buộc; sửa thành bước mở lại, không bắt bù.
7. **Phản biện độc lập** tìm 4 lỗi chặn (hoàn tác sai ngày, hoàn tác ghi đè, rò quyền, phụ thuộc lời tự báo). Ba lỗi đầu đã sửa và có kiểm thử. Lỗi thứ tư chỉ đo được: thêm B3 có đệm và chạy độ nhạy lạc quan; kết quả giảm mạnh và được báo ở `02`.
8. **`npm test`** từng hỏng 2 bài vì thiếu `linkedom` trong môi trường; `npm ci` sửa. Lần chạy cuối 230/230.

## Bài học

- Khóa ngưỡng trước giúp không tự lừa mình: kết quả "trông tốt" nhưng vẫn chưa đạt ngưỡng.
- Đối chứng phổ thông phải đủ mạnh (B3 có đệm thắng TN1 ở người bi quan).
- Giá trị lớn nhất đến từ **hỏi đúng lúc và hồi chiếu**, không từ thuật toán học phức tạp (bảng cắt bỏ).
- Điểm yếu thật nằm ở dữ liệu đầu vào (lời tự báo) và ở người quá tải kinh niên, chứ không ở cách xếp lịch.
- Hoàn tác phải theo trường và kiểm "giá trị hiện tại" để không ghi đè người chơi.

## Không làm được trong phiên

- Không có người thật dùng; không có thiết bị thật.
- Không thấy nhánh Chấp Mệnh mới nhất của Max để đối chiếu.
- Không hứa chạy liên tục: nguyên mẫu chạy khi người dùng mở trang, không có tiến trình nền.

# Giao việc qua GitHub

Dành cho Gemini và mọi AI nhận việc của Thiên Mệnh. Mỗi việc là một issue mang tên `[Việc G-nn]`. Issue là phiếu việc duy nhất, thư mục này chỉ giữ quy ước. Danh sách việc đang mở: tìm `[Việc G-` trong mục Issues.

## Vai trò
| Ai | Làm gì | Không làm gì |
|---|---|---|
| Vương | Nghiệm thu cuối, quyết hướng đi | |
| Claude | Kiến trúc, viết phiếu, hợp nhất, sửa lỗi, kiểm nội bộ | Không sửa main khi chưa nghiệm thu |
| Gemini | Đồng phát triển, nghiên cứu, phản biện độc lập theo phiếu | Không tự mở rộng phạm vi, không tự gộp |
| Codex | Bảo toàn dữ liệu, kiến trúc phức tạp, kiểm định phát hành quan trọng | Không phải kiểm lại sau mỗi thay đổi nhỏ |

## Nhận một việc
1. Đọc theo thứ tự: phiếu, `AGENTS.md`, `docs/TIEP-QUAN.md`, rồi chỉ những tệp phiếu nêu.
2. Bình luận vào issue: "Nhận việc", tên AI, tên nhánh, SHA nền. Đã có người nhận thì chọn việc khác.
3. Tạo nhánh đúng từ SHA nền ghi trong phiếu:
   ```bash
   git fetch origin && git switch -c gemini/g-nn-ten-ngan <SHA nền>
   npm ci
   npm run verify
   ```
   Vòng này phải đạt trước khi sửa. Không đạt thì báo ngay trong issue kèm `ket-qua.md`, chưa sửa gì.
4. Có hai cách hiểu phiếu thì chọn cách hẹp hơn và ghi rõ. Phiếu sai hoặc thiếu thì nói trong issue, không tự đổi tiêu chuẩn.

## Giới hạn chung, phiếu nào cũng áp dụng
- Không đẩy lên `main`, `integration/*` hay nhánh của AI khác. `integration/hoi-tham-02` @ `49f1ba3` là bản Vương đang dùng thử, đứng yên.
- Không dùng bản lưu thật, thông tin cá nhân, khóa truy cập. Không mua hoặc dùng thứ phải trả tiền.
- Không xóa, bỏ qua hay nới một bài kiểm để qua. Bài kiểm sai thì chứng minh trong issue.
- Không sửa `game/storage.js` và cấu trúc bản lưu nếu phiếu không ghi rõ.
- Không thêm thư viện. Không sửa tay trong `dist/`, chỉ chạy `npm run build`.
- Giữ các bất biến trong `docs/TIEP-QUAN.md`. Chữ cho người chơi là tiếng Việt đầy đủ.

## Nộp việc
1. Bắt buộc `npm run verify -- --day-du` trên cây sạch, sau commit cuối.
2. Mở pull request nháp vào nhánh đích ghi trong phiếu. GitHub tự chạy lại cùng lệnh ấy.
3. Thân pull request dùng mẫu [NOP-VIEC.md](NOP-VIEC.md). Việc chỉ nghiên cứu thì nộp bằng bình luận theo cùng mẫu, kèm nhánh chứa dữ liệu nếu có.
4. Ghi cả lần chạy hỏng đầu tiên. Không ghi "đạt" cho thứ chưa chạy. Nói rõ điều đã đo, điều suy ra và điều chưa biết.

## Claude nhận lại
Claude đọc phần khác biệt, chạy lại vòng kiểm, thử ngược ít nhất một bài mới bằng cách bỏ phần sửa để xem bài ấy có hỏng thật không, rồi chọn một trong ba:
- **Nhận:** hợp nhất vào nhánh đích, ghi SHA vào issue rồi đóng.
- **Sửa thêm:** nêu từng điểm và cách tái hiện, tối đa hai vòng. Sau đó Claude tự hoàn tất hoặc thu lại việc.
- **Không nhận:** ghi lý do và điều đáng giữ.

Chỉ gọi Codex khi thay đổi đụng cách ghi, đổi hoặc phục hồi bản lưu, khi đổi kiến trúc dùng chung, hoặc khi chuẩn bị đưa bản mới cho Vương. Lúc ấy phiếu nêu đúng tệp và câu hỏi cần kiểm, không yêu cầu kiểm cả dự án.

## Viết phiếu mới
Dùng [PHIEU.md](PHIEU.md). Phiếu đạt khi một AI chưa đọc hội thoại nào vẫn bắt đầu được, và người nhận lại có thể kết luận đạt hay không bằng lệnh hoặc con số.

# Giáp Cốt Lục · Dấu vết lựa chọn

Ứng viên nghiên cứu riêng từ Biên độ dự tính FULL SHA `df2463260af0c30442c4af311bc4c3f6e4d5a228502b4020074653f745ae5d1b`, bản chơi đồng nguồn `a0499b20da23b1eb4535217b2730a0ea41fa6aaa6a48d06b6d7eca3b133bf8ad`. Hai gói trước giữ nguyên.

## Ý nghĩa

**Một lựa chọn có thể mang cái giá kéo dài qua nhiều ngày, nhưng một dấu hoàn thành muộn không tự chứng minh lựa chọn cũ gây ra nó.** Thiên Cơ chỉ giúp người chơi nhìn lại được dấu đã thực sự ghi và cân nhắc một lựa chọn tiếp theo. Không chấm con người, không suy luận từ việc bỏ lịch rằng người đó không làm, không đọc nhật ký hoặc ghi chú.

## Tự trải nghiệm

1. Giải nén riêng, cần Node.js v24; không npm install hay tài khoản/API. Chạy `Bat-dau-Windows.cmd`, mở `http://127.0.0.1:4384/?view=today` trong hồ sơ thử mới, không nhập dữ liệu thật.
2. Mở **Thử tình huống mẫu · 9 cách trải nghiệm** → **Thử Giáp Cốt Lục · Dấu vết lựa chọn**. Hồ sơ mẫu tạo bốn quyết định giả lập bằng native planner và ngày hoàn thành giả; đây không phải lịch sử của bạn.
3. Trong 3 quyết định có kết quả ghi nhận, 2 bước mục tiêu ghi xong sau hạn ngày, 1 cùng ngày; 1 chưa rõ. Không hiểu “chưa rõ” là chưa làm. Hệ thống không kết luận nguyên nhân. Đây là đối chiếu hạn theo ngày, không kiểm được đúng giờ trong ngày.
4. Khi bước 5 tranh giờ với việc phát sinh hôm nay, chỉ lúc có phương án khả thi khác giữ bước đó, thẻ xuất hiện. Bấm **Xem phương án giữ Bước hồ sơ 5**: chỉ đặt cam kết xem trước theo Thủ Xả, chưa đặt lịch. Thẻ thu gọn sau khi không còn là quyết định cần gợi; dữ kiện đã ghi vẫn mở được trong **Giáp Cốt Lục · Xem dấu đã ghi và quyền**. Không phải lời nhắc định kỳ hay tự đặt lịch.
5. Nếu muốn thử lựa chọn bỏ bước 5, tải hồ sơ mẫu mới; chọn phương án giữ việc phát sinh 5 và **Chỉ áp dụng lịch**. Native save có thêm đúng một dấu chờ kết quả. Hoàn tác lịch chưa làm: dấu chờ bị loại, không biến một dự định đã rút lại thành bằng chứng. Lưu hoặc xem phương án không tự hoàn thành việc.
6. **Rút quyền và xóa dấu lựa chọn** trong quản lý: xóa dấu, không xóa task, lịch, hẹn, nhật ký, giờ công hay phần thưởng. F5 hoặc import không hồi sinh quyền.

## Luồng bình thường

Mở Sổ, tạo mục tiêu có bước đóng góp; nếu đã có mục tiêu đang mở, mục **Giáp Cốt Lục · Dấu vết lựa chọn** có thể mở. Chọn đúng một mục tiêu và tích quyền lưu dấu. Không có quyền mặc định. Chỉ ghi khi thực sự bấm áp dụng một lựa chọn Thủ Xả bỏ đúng một bước một-lần có hạn theo ngày thuộc mục tiêu này, trong khi phương án khả thi khác có thể giữ bước đó. Đặt hạn ngày bằng biểu mẫu việc đầy đủ, không đặt giờ hạn cứng nếu muốn phép đối chiếu này. Nếu nhiều bước mục tiêu cùng bị bỏ, phép so cắt bớt/không chắc, đã có lịch khác hoặc quá hạn, không ghi dấu. Không thu từ xem trước, giữ ngả chung, nhận thêm việc hay bấm đổi lựa chọn chưa áp dụng. Ghi tối đa 60 dấu; không nhắc ép nhập gì thêm.

Một dấu chứa mã mục tiêu/bước, ngày/hạn, mã quyền, hai tập khung chính xác và dấu nguồn; không sao chép tiêu đề/nội dung. Một lần hoàn thành không được đếm nhiều lần (mỗi bước một-lần chỉ có một dấu hoạt động). Khi native hoàn thành xác nhận, ngày grant đúng bước đó là kết quả; chưa có grant vẫn chưa rõ. Sửa nguồn, undo, replan trước kết quả hoặc thay công việc loại dấu cũ. Khi chưa đủ ít nhất ba bước có kết quả và hai muộn, không hiện nhận định. Nếu hôm nay không có đúng một lựa chọn hữu ích cho mục tiêu hoặc đã bảo vệ một bước của mục tiêu đó, nhận định đủ điều kiện chỉ nằm trong mục quản lý thu gọn; không tự chọn bước ưu tiên thêm.

## Bằng chứng và giới hạn

- Native sample thực sự chạy bhn-apply qua 4 ngày khác nhau và completion grant ngày g1/g2 sau một ngày, g3 cùng ngày, g4 chưa có grant. Phản biện độc lập đối chứng all-on-time, chưa đủ, hard-hour due không được ghi, solver truncated không ghi, undo/edit nguồn không hồi sinh, rút quyền xóa snapshot, restore không nhập quyền. Không đánh đồng này là kinh nghiệm người thật.
- Giao diện Chromium/Linux 1366×768: mẫu có thẻ; áp dụng thật việc phát sinh → F5/undo loại pending; preview bảo vệ không thêm nguồn/lịch; thu gọn khi hết bối cảnh; revoke giữ nguyên hồ sơ khác. Luồng thường tạo dự án mới và bật quyền qua UI chính thức sinh 0 dấu, 0 grant, không nạp mẫu. Không có pageerror. Chưa nghiệm thu Windows vật lý hoặc giá trị dài hạn.
- Lưu duy nhất dữ liệu local. Quyền tách khỏi Tự biết sức, token mới khi bật lại; không có quyền nhập/rollback. Không nguồn ngoài, không phí/repo/main/PR/deploy/dữ liệu thật. Bản chơi nhẹ chứa runtime và hướng dẫn hiện tại y hệt bản FULL; FULL có log/ảnh/chứng cứ các phiên trước và `evidence-gcl`.

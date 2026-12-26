# 02 · Kiến trúc và quyết định thiết kế

Mọi sáng tác ở đây (tên cảnh giới, ý, câu chữ, con rồng) là **đề xuất**, chờ chủ dự án duyệt trước khi trở thành một phần của Thiên Mệnh.

## Bố cục mã

```
game/                 luật thuần, không biết tới màn hình; cùng hạt giống và phím thì cùng kết quả
  loi.js              thế giới, cảnh giới, ký sự, một bước 1/120 giây
  nhan-vat.js         di chuyển, đòn, thủ, bám mép, nhảy vách, ngự kiếm
  y-the.js            16 chiêu, mỗi chiêu là một mục trong bảng
  tinh-tam.js         ngồi thở: linh huyệt, dưới thác, trong gió
  dia-hinh.js, the-gioi.js   bản đồ và va chạm
  thu-thach/          mỗi thử thách một tệp, cùng khuôn {tao, buoc, gio, danh, luu, nap, vong}
  hanh-trinh.js       vọng, điều còn chắn, chuyện hôm nay, khép ngày
  luu.js              bản lưu có phiên bản và kiểm tra dữ liệu
  phong-thu.js        dựng nhanh một chặng để xem; không ghi vào hành trình
ui/                   vẽ, tiếng, phím, chữ; chỉ đọc trạng thái và sự kiện của lõi
```

Lõi phát sự kiện (`bao`), giao diện nghe để tạo hạt, rung và tiếng. Thêm một thử thách mới là thêm một tệp vào `thu-thach/` và một dòng vào danh sách.

## Quyết định chính

| Quyết định | Vì sao | Cơ sở |
|---|---|---|
| Cảnh giới là **động từ mới**, không phải chỉ số: Luyện Khí nhảy trên không và bật vách; Trúc Cơ cưỡi gió; Ngự Kiếm bay | Con số chỉ rút ngắn việc cũ, động từ làm người ta nhìn cùng vách núi theo cách khác | [Nguyên lý rút ra], nghiên cứu B mục 1 |
| Gặp kẻ vượt tầm **sớm và ngắn**, cho người chơi một kết quả thật | Khoảng cách phải lớn, nhưng phải thấy có đường đi | [Nguyên lý rút ra], A mục 1; B mục 2 |
| Đột phá là một việc phải tự làm được: thở dưới thác, thở trong gió rồng, với tới thanh kiếm khi rơi | Thanh thời gian không có quyết định; xổ số không dạy gì | [Nguyên lý rút ra], B mục 3 |
| Ý là luật, thế là chỗ đặt luật: ít nội dung, nhiều cách ghép | 16 chiêu từ 4 điều phải hiểu | [Giả thuyết ứng dụng], B mục 4 |
| Người Ngồi Câu nhớ mọi chiêu đã thấy | Buộc thử nhiều cách, dồn một phím thì không tới đâu | [Giả thuyết ứng dụng] |
| Không có phần trăm, cấp số, danh sách nhiệm vụ. Vọng chỉ hiện **điều còn chắn ở giữa** | Đo đếm làm người ta làm nhiều hơn mà bớt thích | [Bằng chứng nghiên cứu], A mục 3 (Etkin 2016) |
| Sức gió, độ cao vách và luật của mỗi thử thách giữ nguyên suốt trò chơi | Thấy mình đã đi xa bằng một nơi cũ, không bằng con số | [Giả thuyết ứng dụng], A mục 3 |
| Sói vương nhường đường, Cô Ảnh cúi đầu, ông câu cười. Không ai chết | Thắng là được thừa nhận | Tầm nhìn Thiên Mệnh |

## Cây cầu sang đời thực

Trong am có thể khép lại một ngày. Trò chơi kể vài chuyện có thật vừa xảy ra, hỏi việc đầu tiên của lần tới, và để trống một câu: "Khi ___, tôi sẽ ___".

Câu ấy bỏ trống được, chỉ nằm trên máy, không nhắc, không kiểm tra, không thưởng. Lần sau mở ra, người chơi chọn "Đã làm", "Giữ lại đó" hoặc "Cất đi". "Đã làm" chuyển câu thành một dòng khắc, xóa được. Có bài kiểm thử chứng minh nó **không** đổi thành bất kỳ sức mạnh nào.

Dạng câu "khi… thì…" có [bằng chứng nghiên cứu](nghien-cuu/A-dong-luc-va-doi-thuc.md) ở ngoài trò chơi. Việc nó có ích ở đây hay không là **giả thuyết**, và cần người thật dùng nhiều ngày.

## Hình ảnh

WebGL2, không thư viện ngoài. Tranh vẽ có sẵn của dự án được cắt lớp, đặt vào không gian có chiều sâu, rồi chiếu chung một ánh sáng: trời, sương, nước soi ngược, thác chảy, viền sáng, tia nắng. Rồng là một dải thân uốn theo đường bay, đầu vẽ riêng, râu và vuốt uốn bằng mã. Cô Ảnh dựng từ từng chiếc lông của Kính Đầm.

Khi máy chậm, độ phân giải tự hạ dần tới một nửa.

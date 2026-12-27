# 02 · Kiến trúc và quyết định thiết kế

Mọi sáng tác ở đây (tên cảnh giới, ý, câu chữ, con rồng, Vân Đài) là **đề xuất**, chờ chủ dự án duyệt trước khi trở thành một phần của Thiên Mệnh. Đầu con rồng nắn từ tranh Quy Lão `QL-MASTER-01` mà chủ dự án giao cho một nhóm khác; dùng ngoài phòng thử thì cần chủ dự án đồng ý.

Kim chỉ nam của chủ dự án: "Hữu ích là nền móng. Tu tiên là động lực. Văn Đạo là linh hồn. Thiên Cơ là trí tuệ dẫn đường." Khai Đạo mới làm phần **động lực**. Ba phần kia nằm ở trò chơi chính, và đường nối về đó ở [hồ sơ 09](09_DUONG_VE.md).

## Bố cục mã

```
game/                 luật thuần, không biết tới màn hình; cùng hạt giống và phím thì cùng kết quả
  loi.js              thế giới, cảnh giới, ký sự, một bước 1/120 giây
  nhan-vat.js         di chuyển, đòn, thủ, bám mép, nhảy vách, ngự kiếm
  y-the.js            16 chiêu, mỗi chiêu là một mục trong bảng
  tinh-tam.js         ngồi thở: linh huyệt, dưới thác, trong gió
  dia-hinh.js, the-gioi.js   bản đồ và va chạm
  thu-thach/          mỗi thử thách một tệp, cùng khuôn {tao, buoc, trungDon, gio, nhip, luu, nap, khatVong, chuyen}
  hanh-trinh.js       vọng, điều còn chắn, chuyện hôm nay, khép ngày
  luu.js              bản lưu có phiên bản và kiểm tra dữ liệu
  phong-thu.js        dựng nhanh một chặng để xem; không ghi vào hành trình
ui/                   vẽ, tiếng, phím, chữ; chỉ đọc trạng thái và sự kiện của lõi
```

Lõi phát sự kiện (`bao`), giao diện nghe để tạo hạt, rung và tiếng.

### Thêm một thử thách

| Phần | Ở đâu | Có tự nhận không |
|---|---|---|
| Luật, lưu và nạp, khát vọng, điều còn chắn, việc để dành, chuyện kể cuối ngày | Một tệp trong `game/thu-thach/`, một dòng trong `index.js` | Có. `tests/tu-luyen.test.js` cắm một thử thách giả rồi kiểm tra đủ các mặt ấy mà không sửa lõi |
| Chỗ đứng trong thế giới | `game/the-gioi.js` (khối đá, vùng) | Thêm dữ liệu |
| Hình, tiếng, hạt | `ui/sinh-linh-ve.js`, `ui/am-thanh.js`, `ui/hieu-ung.js`, một dòng gọi vẽ trong `ui/canh.js` | Phải viết thêm |
| Câu chữ, góc máy riêng | `ui/loi-van.js`, `ui/may-quay.js` | Phải viết thêm nếu cần |

Vậy phần luật đã tách hẳn, phần trình bày thì chưa.

## Quyết định chính

| Quyết định | Vì sao | Cơ sở |
|---|---|---|
| Cảnh giới là **động từ mới**, không phải chỉ số: Luyện Khí nhảy trên không và bật vách; Trúc Cơ cưỡi gió; Ngự Kiếm bay | Con số chỉ rút ngắn việc cũ, động từ làm người ta nhìn cùng vách núi theo cách khác | [Nguyên lý rút ra], nghiên cứu B mục 1 |
| Gặp kẻ vượt tầm **sớm và ngắn**, cho người chơi một kết quả thật | Khoảng cách phải lớn, nhưng phải thấy có đường đi | [Nguyên lý rút ra], A mục 1; B mục 2 |
| Đột phá là một việc phải tự làm được: thở dưới thác, thở trong gió rồng, với tới thanh kiếm khi rơi | Thanh thời gian không có quyết định; xổ số không dạy gì | [Nguyên lý rút ra], B mục 3 |
| Ý là luật, thế là chỗ đặt luật: ít nội dung, nhiều cách ghép | 16 chiêu từ 4 điều phải hiểu | [Giả thuyết ứng dụng], B mục 4 |
| Người Ngồi Câu nhớ mọi chiêu đã thấy | Buộc thử nhiều cách, dồn một phím thì không tới đâu | [Giả thuyết ứng dụng] |
| Không có phần trăm, cấp số, danh sách nhiệm vụ. Vọng chỉ hiện **điều còn chắn ở giữa** | Đo đếm có thể làm người ta làm nhiều hơn mà bớt thích | [Bằng chứng nghiên cứu], A mục 3 (Etkin 2016), mới đọc tóm tắt |
| Độ cao vách, đòn và nhịp của mỗi thử thách giữ nguyên suốt trò chơi. Gió ở Mỏm Vọng vẫn là cơn gió đã ép quỳ; từ Trúc Cơ, cơn gió ấy **thêm một luồng nâng** vì người đã biết nương theo gió | Thấy mình đã đi xa bằng một nơi cũ, không bằng con số | [Giả thuyết ứng dụng], A mục 3 |
| Cảnh giới không khóa đường bằng cửa. Trúc Cơ là con đường dễ lên Đỉnh Vân Hải, nhưng người Luyện Khí rất khéo tay vẫn leo tới được (người máy thử 20 lần chưa lần nào tới). Vân Đài thì chỉ ngự kiếm mới tới: từ độ cao 3500 hơi mỏng dần, đà lên nhỏ dần rồi hết ở 4000, dù ghép chiêu thế nào | Núi cao thật thì không có biển cấm, nhưng lên đủ cao thì không còn gì để đạp | Quyết định thiết kế; đo ở hồ sơ 05 |
| Kẻ địch nhớ sự lặp lại. Sói bị chém nhiều lần lúc còn vững chân thì thấy vung tay là nhảy lùi rồi vồ ngay. Né dồn dập thì hụt hơi, lần né sau không lách được đòn; né trúng nhịp thì lấy lại hơi | Phạt sự lặp lại, không cấm sự liều: chuỗi phím mù mạnh nhất vẫn thắng một nửa số lần, nhưng mất hơn nửa máu | Phép đo, hồ sơ 05 |
| Triều Dâng chỉ nâng người **một lần** mỗi lần rời đất. Trên lưng rồng, gió nhẹ ở sát lưng và dữ dần khi lên cao | Động từ mới không được xóa mất địa hình: không leo trời bằng một chiêu, không lướt từ đuôi tới đầu rồng | Phản biện vòng hai; `tests/tu-luyen.test.js` |
| Kính Đầm có đêm riêng khi Cô Ảnh bước ra; trăng chỉ có trong nước | Dồn mắt người chơi xuống mặt nước, nơi đòn được báo trước | [Giả thuyết ứng dụng] |
| Sói vương nhường đường, Cô Ảnh cúi đầu, ông câu cười. Không ai chết | Thắng là được thừa nhận | Tầm nhìn Thiên Mệnh |

## Cây cầu sang đời thực

Trong am có thể khép lại một ngày. Trò chơi kể vài chuyện có thật vừa xảy ra, hỏi việc đầu tiên của lần tới, và để trống một câu: "Khi ___, tôi sẽ ___".

Câu ấy bỏ trống được, chỉ nằm trên máy, không nhắc, không kiểm tra, không thưởng. Lần sau mở ra, người chơi chọn "Đã làm", "Giữ lại đó" hoặc "Cất đi". "Đã làm" chuyển câu thành một dòng khắc, xóa được. Có bài kiểm thử chứng minh nó **không** đổi thành bất kỳ sức mạnh nào.

Dạng câu "khi… thì…" có [bằng chứng nghiên cứu](nghien-cuu/A-dong-luc-va-doi-thuc.md) ở ngoài trò chơi, và cũng có bằng chứng ngược: một thử nghiệm với 877 người ở phòng tập không thấy tác dụng rõ (Carrera 2018). Chúng tôi mới đọc được tóm tắt, chưa đọc toàn văn bài nào. Việc nó có ích ở đây hay không là **giả thuyết**, và cần người thật dùng nhiều ngày.

> **Chờ chủ dự án quyết.** Vòng lặp gốc của Thiên Mệnh là "mục tiêu thực tế dẫn tới sức mạnh nhân vật". Đề bài Khai Đạo lại yêu cầu không đếm việc để cộng kinh nghiệm. Ở phòng thử, việc ngoài đời **không** thành sức mạnh. Đây là lựa chọn cho một phòng thử, không phải lời đề nghị bỏ vòng lặp gốc. Cách nối hai bên nằm ở [hồ sơ 09](09_DUONG_VE.md).

## Hình ảnh

WebGL2, không thư viện ngoài. Tranh vẽ có sẵn của dự án được cắt lớp, đặt vào không gian có chiều sâu, rồi chiếu chung một ánh sáng: trời, sương, nước soi ngược, thác chảy, viền sáng, tia nắng. Rồng là một dải thân uốn theo đường bay, đầu vẽ riêng, râu và vuốt uốn bằng mã. Cô Ảnh dựng từ từng chiếc lông của Kính Đầm.

Khi máy chậm, độ phân giải tự hạ dần tới một nửa; hạ mà không nhanh hơn thì trả lại độ nét. Phép này nằm riêng ở `ui/do-net.js`, có bài kiểm cho màn lớn, màn 30 và 50 Hz, và lúc máy nhanh trở lại.

## Lưu

Trò chơi không bao giờ đè lên thứ nó không đọc được.

| Chuyện xảy ra | Trò chơi làm gì |
|---|---|
| Trình duyệt không cho ghi | Báo ngay, giữ hành trình trong trang, đưa mã để chép |
| Bản lưu hỏng | Cất nguyên văn sang khóa `.hong`, dùng bản ngay trước đó nếu có |
| Bản lưu do phiên bản mới hơn ghi | Không mở, không đè |
| Hai thẻ cùng mở một hành trình | Dừng lại hỏi giữ bên nào. Mỗi hành trình có mã riêng, nên hành trình cũ đã xóa không đè được lên hành trình mới |
| Đóng hay mở lại trang khi chưa lưu được | Trình duyệt hỏi lại |
| Card đồ họa khởi động lại | Lưu xong mới tự mở lại trang. Không lưu được thì ở lại và đưa mã |
| Nạp mã | Hỏi lại, cho thấy trong mã có gì, cất bản cũ trước khi thay. Mã dán vào mà chưa đi thì không cất, nên dán nhầm nhiều lần không đẩy hành trình thật ra |
| Đang nhảy, bay hay trên lưng rồng thì thoát | Lần sau thức dậy ở chỗ đứng vững gần nhất, hoặc trên Đỉnh Vân Hải |

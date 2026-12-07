# Thiên Mệnh · Animation Lab 01

Nghiên cứu chuyển động Quy Lão trên nhánh `exp/quy-lao-animation-lab01` từ `b9e542e` (Sinh Tức 3.2).

## Xem và chọn phương hướng

Chạy `npm run dev` và mở [bàn thử](http://127.0.0.1:4173/?khac=6&gio=15&chuyen-dong=1). Bản HTML mang theo toàn bộ cảnh cần thiết có thể mở trực tiếp trên Chrome hoặc Edge. Dáng Quan Sát được thử ở tỷ lệ đã nghiệm thu 26,5%, cùng neo, ánh sáng, bóng tiếp xúc và cảnh Cốt Đài của 3.2.

1. Chọn **Đổi thế tỳ → B · Lưới → Phát**. Nhìn lúc lão thu mình nhẹ, dồn sức về trước, giữ thế và trả trọng lượng về. Bật **Điểm tỳ** nếu khó thấy chân bám đá.
2. Dừng ở **3,25 giây** và đổi **A ↔ B**. Xem mai, vai và cổ có cùng kể một động tác không. Hai phương án chia sẻ cùng mốc dựng đầu và mí. A chỉ có các kênh thở, xoay đầu và mí của renderer cũ.
3. Phát lại **Lắng nghe**, rồi đối chiếu **B ↔ C**. Hỏi xem khoảng dừng làm lão có vẻ đang chú ý, và nhịp 12 khung/giây có làm mai trông nặng hay chỉ bị giật. C dùng chính các tư thế của B, lấy mẫu theo thời gian. **Nhịp tự nhiên** mở Sinh Tức 3.2 với lịch sinh hoạt gốc.

Chấm riêng ba câu hỏi ở cả màn hình lớn và điện thoại. Quy Lão có đang dồn trọng lượng lên đá? Có thể đọc ý định mà không cần biết tên động tác? Mai, cổ, râu và phụ kiện còn ra cùng một Quy Lão? Thử ở tỷ lệ chơi trước khi phóng to để soi lỗi.

## Vì sao Sinh Tức vẫn giống tranh

- **Biên độ nhìn thấy nhỏ.** Claude đã giữ đúng chất tĩnh và nghiệm thu bố cục. Nhịp thở trước đây nâng mai khoảng 1–1,5 px ở kích thước kiểm tra của 3.2. Mí và chuông còn nhỏ hơn. Kéo dài thời gian nhìn có thể phát hiện chi tiết, nhưng cú liếc bình thường chủ yếu nhận diện đường bao. [Báo cáo 3.2](../art-lab-3-2/BAO_CAO.md)
- **Thân thể thiếu quan hệ chịu lực.** `drawBreathing` đẩy các dải trên theo trục dọc, trong khi chân giữ nguyên. `liveFrame` xoay đầu sau mặt nạ và trượt một phần ảnh vào vùng mắt. Cách này giữ tranh tốt nhưng thiếu chuyển động có hướng của mai trên bộ chân, độ nén ở vai và khoảng trễ để biểu đạt khối lượng.
- **Nhịp ngày làm lão có thói quen. Một động tác riêng vẫn cần ý định.** Thử nghiệm đặt tín hiệu mắt trước cổ ở Lắng nghe, cho vai nhận lực trước khi giữ thế ở Đổi thế tỳ, rồi mới trả về nghỉ. Râu và lụa trễ nhẹ so với cổ. Một diễn biến có chuẩn bị, giữ và ổn định có thể đọc được ngay cả khi mắt rất nhỏ. [Animation Bootcamp, GDC](https://media.gdcvault.com/GDC2014/Presentations/Cartwright_Muriel_Animation_Bootcamp_Fluid.pdf#page=35)
- **Bản vẽ phẳng giới hạn phần có thể chuyển động.** QL-MASTER-01 có mắt hổ phách, mai phiến đá với hốc 701, râu bạc, chuông dưới cổ, vòng ngọc về sườn mai và lụa. Quan Sát 600 px đã gộp vùng cổ, vai, râu và phụ kiện vào cùng alpha, lệch vị trí vòng ngọc so với MASTER. An Miên có góc và đường bao khác, viền mai cuộn và thiếu ngọc. Hai tranh là hai bố cục đã vẽ hoàn chỉnh. Khi đổi điểm che, ảnh hiện tại thiếu dữ liệu dưới râu, vòng cổ và vai. [Bàn giao mỹ thuật](../../assets/quy-lao/originals/BAN_GIAO.md) · [Đối chiếu 3.1](../art-lab-3-1/BAO_CAO.md)

## So sánh phương pháp

| Phương án | Giá trị kiểm chứng | Mỹ thuật, chi phí và giới hạn |
| --- | --- | --- |
| **A · Sinh Tức** | Đối chứng để đọc lợi ích của thân, vai và điểm tỳ khi dùng cùng nhịp | Canvas 2D, giữ tranh tốt ở động tác nhỏ, hợp nhịp tự nhiên và giảm chuyển động |
| **B · Lưới 2.5D liên tục** | 2.000 tam giác nhận trọng số theo vùng mai/thân, cổ, chân, râu và lụa. Ba cụm chân neo. Có thể tìm và đổi nhịp cử động mà không vẽ lại | Giữ họa tiết gốc ở biên độ vừa. Tại lúc dồn lực, đường bao đọc rõ hơn, song cổ và râu vẫn kéo theo da ở phần cùng lớp. Dùng thêm một WebGL canvas; cần đo trên thiết bị thật |
| **C · Khung hình từ B ở 12 fps** | Cùng chuyển động và chất liệu với B, dùng bộ nhớ đệm theo từng khung đã gặp. Cho thấy việc lấy mẫu thưa tác động ra sao đến nhịp | Cache 324 × 209 RGBA tối đa khoảng 25 MiB mỗi động tác (chưa tính bộ nhớ trình duyệt). Cần tạo khung lần đầu và phụ thuộc WebGL. Phiên bản atlas tạo sẵn sẽ có khác biệt về tải, decode và bộ nhớ |
| **Xương 2D + lớp + lưới cục bộ + tư thế sửa nét** | Hướng sản xuất nếu B đọc tốt. Mai, đầu, chuông giữ khối riêng. Cổ/vai/râu dùng lưới, mí dùng ảnh riêng. Thêm ít tư thế sửa khi da gập hoặc đổi vùng che | Chi phí chính là phục dựng vùng bị khuất và kiểm tra chỗ nối. Giữ được nét hội họa và tránh phải vẽ mới mọi khung. [Trọng số lưới](https://esotericsoftware.com/spine-weights) |
| **Khung hình vẽ tay theo tư thế** | Hợp cho đoạn ngắn có đường bao thay đổi mạnh, như thu mình hoặc An Miên. Có thể ghép với B cho thời gian đang đứng yên | Vẽ và duyệt nhiều tư thế, giữ cùng tỷ lệ/chất liệu qua mỗi khung. Độc lập với giả định một lớp khi đổi chỗ che. C chỉ thử nhịp lấy mẫu, chưa đại diện chất lượng một atlas vẽ tay |
| **3D dựng riêng, hoặc kết xuất 3D ra sprite 2.5D** | Có hình khối đúng khi đổi góc nhìn lớn, đổi điểm che và cần nhiều chuyển động. Thiên Mệnh có tiền lệ Babylon/Blender trong Xưởng hoạt ảnh | Cần điêu khắc mai, vảy, mắt, lông/râu, phụ kiện và ánh sáng khớp MASTER. Đầu tư lớn cho góc Cốt Đài hiện tại. Có thể thử mẫu khối nếu sau này xuất hiện nhu cầu đổi góc rõ rệt. [Xưởng hoạt ảnh](../../toolchain/README.md) |

**Đề xuất chốt sau khi người chơi xem.** Giữ lịch của Sinh Tức làm nền. Nếu B được ưa thích ở tỷ lệ chơi, đầu tư một bộ Quan Sát tách lớp và hai tư thế sửa nét, rồi làm lại đúng hai động tác thử. Nếu B chỉ tốt khi phóng lớn, ưu tiên dáng khóa và nhịp giữ rõ hơn trước khi tăng thêm chuyển động. Giữ C làm đối chứng nhịp. Cân nhắc atlas vẽ tay khi cần thay đường bao mạnh. Độ trễ râu/lụa hiện chỉ là chuyển động cục bộ của tranh, và điểm tỳ là ràng buộc hình học, chưa phải mô phỏng cơ thể.

## Bàn giao cho ChatGPT mỹ thuật

| Ưu tiên | Yêu cầu thực tế | Điều kiện nhận |
| --- | --- | --- |
| **1 · Một bộ Quan Sát cùng khung** | PNG RGBA ≥ 1200 px ngang, chung khung và gốc tọa độ. Lớp mai/hốc 701, thân/ngực với vùng vẽ bù dưới râu và sát vai, đầu/cổ, chân trước gần và xa với chân sau nhìn thấy, râu gần/xa, chuông và dây, vòng ngọc sườn và lụa. Cho đủ phần khuất để lộ ra trong hai động tác thử | Ghép lớp ở dáng nghỉ trước, đối chiếu trực tiếp MASTER. Giữ góc máy, thể tích mai và đường chạm móng. Chuyển vòng ngọc về sườn, giữ chuông cổ. Nền trong, mép râu sạch, lề tối thiểu 5%, ánh sáng khuếch tán trung tính. Thử kéo nhẹ mỗi lớp để kiểm tra vùng bù |
| **2 · Ba bản sửa cục bộ cùng khung** | Mí khép đúng hình mắt và hai mảng đầu/cổ ở cực trị ngẩng nghe và cúi nhẹ ép vai. Vẽ trên lớp đã đăng ký, chừa nguyên phần còn lại. Kèm điểm gốc cổ, mắt, ba điểm tỳ và mép mai | Chớp nặng mà không nhân đôi mắt. Góc cổ mới giữ tỷ lệ mặt, nếp da và đường hàm. Duyệt trung tính và sau khi nhuộm ánh cảnh ở 26,5% |
| **Khi mở thử tư thế ngủ** | An Miên v2 thu chân hợp lý. Dùng cùng tỷ lệ mai, ngọc đúng sườn, viền phiến đá đúng MASTER. Cân nhắc một tư thế Thu Mình trung gian nếu làm chuyển thức–ngủ | Duyệt độc lập rồi mới thử chuyển dáng. Chưa cần bộ quay nhiều góc, sáu trạng thái mới hay mô hình 3D |

Nhận một ảnh ghép chuẩn và các lớp đã phục dựng cùng tọa độ trong một lượt. Nhiều ảnh sinh độc lập có thể đẹp riêng mà vẫn lệch hình khối hoặc ánh sáng khi ghép.

## Bằng chứng và giới hạn

- **Hình học.** Hai clip dài 8 s. Đổi thế tỳ ở 3,25 s đưa phần mai cao tiến tối đa 16 px trên ảnh gốc 600 px, tương đương khoảng 7,1 px ở 1440×900 và 3,5 px ở 390×844. Kiểm thử lấy mẫu 120 Hz cho cả hai, ba đỉnh gần điểm tỳ đứng yên, không có tam giác đảo, hai đầu clip về dáng nghỉ. Hơi thở, cổ, râu/lụa và mí là các kênh biến dạng riêng trong B, dù vẫn chung nguồn RGBA.
- **Trình duyệt.** Chromium Windows dùng SwiftShader, viewport 1440×900 và 390×844. Đã phát A/B/C, đổi chế độ tại cùng mốc, bật điểm tỳ, đổi về An Miên ban đêm và kiểm tra giảm chuyển động. Tọa độ, kích thước và điểm neo bằng nhau giữa URL gốc và bãi thử tại hai viewport. Không có lỗi JavaScript. Đã mở tệp HTML bằng `file://` trong ngữ cảnh ngắt mạng và đổi tư thế ở chế độ B.
- **Chi phí vẽ Quy Lão, Chromium dựng bằng phần mềm.** Một lượt Đổi thế tỳ, đo thời gian CPU ở lớp nhân vật, gồm tạo/lấy khung ở C, ngoài phần vẽ phong cảnh. Trung vị desktop A/B/C lần lượt **0,1 / 0,2 / 0,4 ms** với **19 / 19 / 18** mẫu. Trung vị viewport hẹp **0,2 / 0,2 / 0,3 ms** với **42 / 45 / 34** mẫu. Có đột biến khoảng **989 ms** ở C trên desktop khi tạo khung. Số mẫu ít và cảnh dùng SwiftShader làm bỏ qua nhiều mốc 12 fps. Phép đo chỉ có giá trị chẩn đoán, chưa xếp hạng FPS sản phẩm. GPU thật, điện thoại thật và duyệt mỹ thuật người chơi vẫn chờ.
- **Phạm vi kỹ thuật.** Chỉ tải mô-đun thử với `?khac=6&chuyen-dong=1`. Giữ nguồn ảnh, thuật toán định vị, màu, nhịp ngày cũ, tài nguyên cảnh và các tuyến hiện có. Tuyến thử dùng dữ liệu mẫu của Cốt Đài. An Miên đêm vẫn dùng Sinh Tức, vì thí nghiệm tập trung vào Quan Sát. Không thay lược đồ/lưu Sổ thật, không triển khai Tương Ngộ và Đồng Tu. 
- **Hồi quy.** `npm test` 256/256, gồm kiểm tra SHA-256 nguyên bản và dẫn xuất cũ. `npm run build` thành công, `npm run check:build` kiểm tra 206 đường dẫn. `node tools/grove-benchmark.js` chạy đủ đối chứng 0.3.5d và nguyên mẫu.

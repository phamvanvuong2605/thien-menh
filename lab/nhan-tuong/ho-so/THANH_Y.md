# Thanh Y · thử bộ tài sản 01 trong game thật

Trạng thái: **đề xuất, chờ chủ dự án xem và tự điều khiển**. Nhân vật hiện tại của game giữ nguyên. Bản thử chỉ bật ở trang riêng, không đọc và không ghi bản lưu thật.

Phim: [thanh-y-trong-game.mp4](../bang-chung/thanh-y-trong-game.mp4). Ảnh: [giữ nét](../bang-chung/thanh-y-giu-net.jpg), [đối chiếu với nhân vật hiện tại](../bang-chung/thanh-y-doi-chieu.jpg).

## Câu hỏi và câu trả lời ngắn

**Chất hội họa có giữ được khi nhân vật thật sự chuyển động không?** Có, với đứng, đi, thi lễ. Khuôn mặt, hoa văn, nếp vải ở khung đang chuyển động vẫn là nét của bức tranh. Với chạy thì nét còn nguyên, nhưng dáng chạy là dáng đứng được ngả và kéo, chưa phải dáng chạy do họa sĩ vẽ.

**Đã đủ thuyết phục để nhân rộng chưa?** Theo tôi là chưa. Phần tranh đã đạt, phần tư thế còn thiếu tranh gốc: chạy, tĩnh tọa các hướng, vận kiếm.

## Trong gói có gì dùng được

| Tệp | Nhận xét | Dùng vào đâu |
|---|---|---|
| Tranh mẫu | Đẹp nhất bộ, cao 1.500 điểm ảnh, nền liền | Mặt, thân, áo của hướng Đông Nam, sau khi tách nền và uốn theo tỉ lệ tranh đứng |
| Bốn tranh đứng | Bốn hướng vẽ riêng thật, kiếm luôn ở tay trái | Khung cho cả bốn hướng. Bỏ hẳn việc lật gương |
| Sáu tranh chạy | Thực ra là ba dáng lặp lại, luôn cùng một chân trước, chỉ có hướng Đông Nam | Không ghép được thành vòng chạy. Chỉ lấy vải ống quần |

Gói chưa có tranh ngồi, thi lễ, vận kiếm.

## Đã làm

- **Làm sạch** (`xuong/ty_sach.py`): tách nền tranh mẫu, cứu từng lọn tóc và dải buộc, hòa màu ba hướng còn lại theo tranh mẫu.
- **Cắt lớp** (`xuong/ty_cat.py`): mỗi hướng một bộ lớp và khớp riêng, vẽ bù phần áo sau tay, phần chuôi kiếm sau tay áo. Nâng nhẹ vùng tối để áo xanh sẫm không chìm thành đen ở cỡ game.
- **Đi**: bước chân lấy theo đúng quãng đường mà game tính. Chân trụ trượt 6 đến 11% tốc độ thân.
- **Chạy**: thân lao tới, tay rảnh kéo ra sau, tóc và tà áo kéo thành dải. Chân trụ trượt 3 đến 12%.
- **Thi lễ**: tay rảnh đưa sang chụm vào tay cầm kiếm, cúi từ lưng rồi tới đầu, giữ một nhịp, đứng lên về đúng dáng cũ. Có ở cả bốn hướng.
- **Tĩnh tọa**: hạ người rồi mới đổi sang tranh ngồi, hai mái đầu trùng chỗ lúc đổi. Khi ngồi chỉ có hơi thở, tóc và dải buộc. **Tranh ngồi là bản ghép**: thân lấy từ tranh thiền sẵn có của game nhuộm lại, đầu lấy từ Thanh Y. Chỉ có hướng Đông Nam, nên nhân vật quay về hướng đó rồi mới ngồi.
- **Trong game**: vẽ bằng cảnh, camera, che khuất, giờ và thời tiết của chính game. Bóng đổ cùng hướng và độ dài với cây cối.

## Tự phản biện

So trong trang game thật, cùng chỗ, cùng khung hình, cùng lượt phím.

**Hơn nhân vật hiện tại**

- Khuôn mặt có thần, tóc và dải buộc có hướng gió, tà áo tạo được một bóng dáng nhận ra ngay.
- Bốn hướng vẽ riêng. Vạt áo và kiếm không đổi bên khi quay người.
- Chuyển động liền mạch thay vì nhảy qua tám khung.
- Có bóng đổ nên đứng hẳn trên mặt đất.

**Thua nhân vật hiện tại**

- Chạy: tranh chạy gốc của game có gối nâng, tay đánh, thân gập, lực rõ hơn hẳn. Thanh Y lướt đi, hợp khí chất nhưng thiếu sức bật.
- Đi: áo dài che gần hết chân nên bước nhỏ, kém rõ ở mức nhìn mặc định, nhất là khi quay lưng.
- Ở mức nhìn mặc định, áo xanh xám trầm hơn cảnh. Nhân vật cũ có chỉ vàng nên bắt mắt hơn từ xa.

**Còn lộ khi soi gần**

- Mặt ở bốn hướng chưa hẳn là một người: hướng Tây Nam nét cứng và lớn tuổi hơn hướng Đông Nam. Lệch này có từ bộ tranh gốc.
- Ống quần túm trên cổ ủng là phần vẽ bù. Tranh ngồi có chất vải hơi khác tranh đứng.

## Chưa thử

- Vận kiếm: chưa có tranh. Vào trận thì game vẫn vẽ nhân vật hiện tại.
- Tốc độ khung hình trên điện thoại thật. Trên máy ảo dựng hình bằng phần mềm, một khung mất khoảng 17 đến 21 mili giây.
- Cảm nhận của người chơi khi cầm máy. Phần này tôi không tự chấm được.

Một việc của game mà tôi chưa sửa: khi nói chuyện với cư dân, khung hội thoại che ngay lúc nhân vật bắt đầu chào, nhân vật cũ cũng vậy. Nếu muốn thấy thi lễ trong lúc chơi, nên cho khung hội thoại hiện chậm khoảng nửa giây.

## Đơn đặt tranh cho gói 02

Xếp theo mức ảnh hưởng tới người chơi. Chỉ cần mục 1 và 2 là có thể nghiệm thu nhân vật này ngoài trận.

1. **Chạy**, bốn hướng, mỗi hướng bốn dáng: chân trái chạm đất, dồn người trên chân trái, chân phải chạm đất, dồn người trên chân phải. Hai chân phải đổi nhau thật, thấy rõ gối và ống quần.
2. **Tĩnh tọa**, hai hướng Đông Nam và Tây Nam: xếp bằng, lưng thẳng, mắt khép, kiếm đặt ngang đùi hoặc cạnh người.
3. **Vận kiếm**, một hướng nghiêng, năm dáng: thủ thế, lấy đà, đâm ngang ngực, hất từ dưới lên, bổ xuống. Tay phải cầm kiếm trần, tay trái giữ vỏ.
4. **Thi lễ**, hai hướng Đông Nam và Tây Nam: hai tay chụm trước ngực, kiếm trong tay trái, cúi vừa.

Quy cách chung:

- Cùng một người: cùng khuôn mặt như tranh mẫu ở mọi hướng, cùng áo, cùng hoa văn lá trúc ở vai, dải buộc đỏ, túi nhỏ bên hông.
- Kiếm luôn ở tay trái khi chưa rút. Không lật gương ảnh để lấy hướng khác.
- Người đứng thẳng cao ít nhất 1.000 điểm ảnh. Mọi dáng cùng một thước: đo bằng cỡ đầu, không phóng dáng cúi cho đầy khung.
- Mỗi dáng một ảnh riêng, nền trong suốt sạch hoặc một màu phẳng. Không bóng dưới chân, không quầng sáng, không viền.
- Ánh sáng từ trên bên trái. Áo xanh sáng hơn tranh mẫu một chút để còn đọc được khi người chỉ cao khoảng 120 điểm ảnh trên màn hình.

Lời nhắc có thể gửi kèm tranh mẫu cho mục 1:

> Dùng đúng nhân vật trong ảnh mẫu: cùng khuôn mặt, tóc, áo xanh sẫm thêu lá trúc, dải buộc đỏ, kiếm trong vỏ ở tay trái. Vẽ nhân vật đang chạy về phía trước bên phải, nhìn chếch ba phần tư. Chân trái vừa chạm đất phía trước, gối phải co phía sau, thân lao tới, tay phải đánh ra trước. Thấy rõ hai chân, gối và ống quần. Toàn thân trong khung, nền một màu phẳng, không bóng dưới chân, không viền sáng. Cùng chất màu và ánh sáng với ảnh mẫu.

Ba dáng còn lại đổi câu tả chân. Ba hướng còn lại đổi câu tả hướng nhìn, và gửi kèm tranh đứng của hướng đó.

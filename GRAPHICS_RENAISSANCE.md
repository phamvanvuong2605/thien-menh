# Thiên Mệnh 0.4.1-GR · Thanh Vân tại Thanh Trúc Lâm

GR là bản thử đồ họa trong Thử Kiếm đạo. Một lượt mượn dùng Thanh Vân mặc Thanh Phong Kiếm Bào và một Thanh Lang. Hai nút **0.4.1** và **GR** đổi cách vẽ ngay trong cùng trận. Camera đổi riêng, vì vậy người chơi có thể giữ cả hai bản ở chung góc nhìn. **Đấu lại** khởi tạo lượt mới với cùng đối thủ và lựa chọn đồ họa. Bản thử dùng bộ nhớ của Thử đạo. Mốc đối chiếu là commit 0.4.1 `f191471`.

## Mở bãi thử

Từ thư mục dự án, chạy:

```sh
npm run dev -- --port 4197
```

Mở [Thiên Mệnh GR trên máy chạy lệnh](http://127.0.0.1:4197/?gr=1). Chọn **Nhân vật → Vấn Đạo → Kiếm đạo → So sánh đồ họa GR**. Trên hồ sơ mới có thể vào ngay sau khi tạo lữ khách. Cổng 4197 có bộ nhớ trình duyệt riêng. Bản phát hành 0.4.1 trên Sites tiếp tục dùng địa chỉ đang có.

- **WASD**, phím mũi tên hoặc bấm mặt đất để di chuyển. Giữ **Shift** để chạy. Chọn Thanh Lang hoặc dùng **Q** để chọn lại mục tiêu.
- **1** nối Kiếm kích, **2** phóng Kiếm Khí, **3** dùng Lạc Diệp Trảm, **Space** hoặc **4** dùng Thanh Vân Bộ, **5** dùng Kinh Hồng khi đủ Kiếm Thế. Phím và điều kiện dùng chiêu lấy từ Thử Kiếm đạo hiện có.
- **0.4.1 / GR** đổi lớp vẽ. **Góc giao chiến / Góc rộng** đổi camera cho cả hai. Bật âm thanh tại **Cài đặt** nếu muốn nghe lớp phản hồi mới.

## A · Chuẩn mỹ thuật và tài sản giữ lại

| Thành phần | Chuẩn dùng trong GR |
| --- | --- |
| Thanh Vân và ngoại trang | Chân dung, Kiếm Bào và bảng chuyển động 0.4.1 xác định gương mặt, tỷ lệ, búi tóc, lớp vải ngà–ngọc và trường kiếm. Giữ các khung 0.4.1 tốt ở tư thế chạy, nhận đòn và chiêu đặc biệt, thêm có chọn lọc các tư thế còn thiếu. |
| Thanh Trúc Lâm | Nền bãi hiện tại với bụi trúc, cây già, đá, mép suối, lối đi và cùng cấu hình va chạm. GR thêm một lớp ánh sáng nền, bóng tiếp xúc và độ mờ tăng dần khi tán cây che nhân vật. |
| Thanh Lang | Dùng lại tạo hình bán hiện thực và clip truy đuổi, báo đòn, nhận đòn và gục. Điều chỉnh bóng chân và độ che khuất trong GR. |
| Võ học, giao diện | Kế thừa thanh võ học, cảnh báo nguy hiểm, chân dung và bộ đếm Kiếm Thế. Vệt kiếm, Kiếm Khí, hội tụ linh lực, tàn ảnh và vệt va chạm có cách vẽ GR. |
| Thôn Khởi Nguyên, NPC, hồ sơ | Cảnh làng 2.5D, chân dung NPC và hồ sơ 0.4.1 tiếp tục là chuẩn đồng nhất khi người chơi rời bãi thử. |

G1–G1b để lại tiêu chuẩn so sánh tạo hình và một số bài toán về cổ, tay áo, tỷ lệ. G1c chứng minh cách giữ vũ khí theo tay, dùng cùng camera và kiểm tra trên trình duyệt. GR áp dụng các nguyên lý đó trên sprite của Thiên Mệnh. Ba bảng khung mới dùng ảnh gốc 0.4.1 làm tham chiếu và được kiểm từng tư thế. [Xưởng hoạt ảnh và các mốc G1–G1c](toolchain/README.md) · [Nguồn tài sản](ASSET_LICENSES.md)

## B · Hoạt ảnh và cách dựng hình

- **Thủ kiếm.** Hai tư thế ba phần tư trước và sau giữ rõ bàn tay, trường kiếm và chân trụ. Giữ tương quan kích thước với Thanh Lang. Hai bên dùng điểm chân dưới ống chân làm gốc camera và va chạm.
- **Chạy và đổi hướng.** Bốn tư thế mỗi góc, xen các khung chạy cũ với tư thế chuyển bước mới. Đọc pha từ quãng đường mô phỏng. Bốn ô chạy cũ được gắn thêm lưỡi kiếm ở điểm bàn tay để kiếm hiện liên tục. Tóc và tà áo chuyển theo tư thế được vẽ, giữ màu và cách xếp lớp từ Kiếm Bào.
- **Kiếm kích.** Ba thức có lấy đà, chuyển tay, chạm và thu, với khung ra đòn chỉ xuất hiện sau khi engine xác nhận điểm chạm. Quỹ đạo vệt kiếm dùng gốc tay và đầu lưỡi được đánh dấu trên từng ô. Vệt ngắn tắt sau pha chạm. Hướng sau dùng bảng tư thế riêng. Nhịp chiêu, vùng gây sát thương, sát thương và Kiếm Thế vẫn lấy từ 0.4.1.
- **Thanh Vân Bộ.** Pha hạ trọng tâm, lướt và lấy lại thế được phân theo thời gian bộ pháp. Tàn ảnh lấy đúng tư thế né và hướng. Hiệu ứng phụ giảm theo tùy chọn chuyển động của game.
- **Chiến trường.** Camera giao chiến nhắm khoảng 132 px ở 1280 × 720. Hai bản được đổi tại cùng camera. Thứ tự che khuất dựa trên chân, bóng tiếp xúc có lõi và quầng nhỏ. Ánh sáng ấm trên lối đấu và sắc lạnh nhẹ ở rìa tán giúp đọc chiều sâu. Lớp ánh sáng đất chỉ kết xuất một lần vào Canvas nửa độ phân giải cho mỗi mức chi tiết.
- **Phản hồi.** Kiếm Khí có lưỡi riêng và đuôi đi theo tọa độ đạn hiện có. Kinh Hồng hội tụ trước khi phóng, Kiếm Thế có dấu nhỏ dưới chân. Cú trúng dùng điểm lóe và vòng tiếp xúc ngắn. Tiếng xé gió theo lúc chuyển tay, âm chạm phát từ sự kiện trúng. Rung đòn nặng GR giảm biên độ từ 3 px xuống 1,25 px và tiếp tục theo cài đặt hiện có.

Ba atlas GR nặng 531.846 byte và có tổng 18 ô RGBA 436 × 364. Ở camera giao chiến, Canvas giảm kích thước từ ảnh nguồn xuống kích thước hiển thị. Khung mới là hình vẽ mới với tay, chân, thân và vũ khí ở tư thế khác nhau. Hai hướng trái/phải vẫn dùng phép lật của game, vì vậy tay cầm kiếm đổi bên theo hình chiếu lật. Vải và tóc đi theo khung vẽ, mức độ liên tục còn phụ thuộc poses. Các chiêu ngoài chuỗi Kiếm kích giữ một phần động tác 0.4.1.

## C và D · Bài thử chơi được và đối chiếu

- Mã trình bày GR nằm trong `ui/grove`. Lối thử dùng trang hồ sơ và engine chiến đấu đang có. Đổi đồ họa, camera và đấu lại diễn ra trên cùng luồng Thử Kiếm đạo. Người chơi có thể đổi qua lại để tự duyệt hình, âm thanh và cảm giác điều khiển.
- Điểm mạnh rõ nhất là lưỡi kiếm có thể đọc được khi chạy, khung thân người chuyển trước và sau chạm đòn, hướng sau có dáng thủ và đánh riêng. Camera gần cho thấy vật liệu vải và tay nắm rõ hơn. `Góc rộng` giữ thêm khoảng né và cảnh quan khi màn hình hẹp hoặc muốn đọc đòn từ xa.
- Hình dáng Thanh Vân 0.4.1 vẫn là chuẩn nhận diện. Ở những cặp ô cũ/mới, nét mặt, vạt lụa và tóc có sai khác nhẹ. Chuyển động vẫn là animation pose theo khung. Cần nghiệm thu bằng người chơi trên thiết bị thật trước khi dùng GR cho trận chính. Số lượt kiểm thử logic và kết xuất phần mềm chỉ dùng để kiểm tra hồi quy và khả năng hiển thị.

Chromium 156 đã mở lượt thử từ hồ sơ, chạy và đổi hướng, né, đánh bại Thanh Lang, đổi cách vẽ khi đang giao chiến, rồi đấu lại. Ảnh tư thế thủ đo **132,47 px** ở cả hai bản tại 1280 × 720, còn **93,76 px** ở góc rộng. Đã thử nút cảm ứng ở 390 px. So sánh byte bản lưu trước và sau khi thử cho cùng kết quả, kể cả khi trở lại trang mặc định. Video **35,2 giây** ghi từ trận đang chơi và có âm thanh. Máy kiểm thử dùng kết xuất phần mềm. [Nhật ký trình duyệt](toolchain/evidence/gr/chromium.json)

Mô phỏng kiểm tra tại cùng điểm chạm có **11 sát thương** và Thanh Lang còn **14/25 HP** ở cả hai cách dựng hình. Hồi quy dự án đạt **189/189** và đối chứng chuyển động trùng đầu ra 0.4.1.

[Ảnh đối chiếu cùng camera](toolchain/evidence/gr/comparison.jpg) · [Gameplay trong Chromium](toolchain/evidence/gr/gameplay.mp4)

## Dựng lại tài sản và kiểm thử

Bộ đóng atlas cần Pillow. Đường dẫn ngắn dưới đây chạy từ gốc dự án. Tài sản nguồn nằm trong `design/gr/source/`.

```sh
python3 tools/gr-atlas.py design/gr/source/move.png design/gr/source/action.png design/gr/source/rear.png
npm test
node tools/grove-benchmark.js
node tools/gr-browser.mjs --capture
```

Bài kiểm thử trình duyệt dùng `playwright-core` có sẵn trong Xưởng và Chromium. Có thể dùng `CHROMIUM_PATH` và `GR_ORIGIN` để chỉ máy chạy riêng. Lệnh capture tạo WebM trong thư mục bằng chứng từ Canvas hiện của bãi thử, giữ cả âm thanh tổng hợp nếu đã bật. Bản MP4 xuất từ đó bằng FFmpeg.

## Đối chiếu chuyển động tiếp theo

Bãi thử GR giữ ở `?gr=1`. Bản GR2 có lối vào riêng ở `?gr=2`, thêm đối chiếu vận động ở cùng Thanh Trúc Lâm. [Hướng dẫn và bằng chứng GR2](GRAPHICS_RENAISSANCE_2.md)

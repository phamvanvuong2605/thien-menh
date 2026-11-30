# 0.4.1-GR2 · Chuyển động và nhịp Kiếm đạo

Mốc đối chiếu là GR ở `dc78815` trên `develop`. Cả ba cách thử dùng Thanh Vân, Thanh Phong Kiếm Bào, một Thanh Lang 25 HP và cùng bãi Thanh Trúc Lâm. Dữ liệu của trận thử nằm trong bộ nhớ. [Mốc đồ họa GR](GRAPHICS_RENAISSANCE.md)

## Chơi thử

Tại thư mục dự án, chạy `npm run dev -- --port 4207` rồi mở [bãi thử GR2 trên máy chạy lệnh](http://127.0.0.1:4207/?gr=2). Chọn **Nhân vật → Vấn Đạo → Kiếm đạo → So sánh Kiếm đạo GR2**. Hồ sơ mới vào được ngay.

- Dùng **WASD** hoặc phím mũi tên, giữ **Shift** để chạy. Bấm **1** theo nhịp để nối Hoành Trảm, Trực Thứ, Hồi Phong Trảm. Khi Thanh Lang báo đòn, dùng **Space** để né rồi quay lại bằng **1**.
- Các phím **2**, **3** và **5** giữ Kiếm Khí, Lạc Diệp Trảm và Kinh Hồng. **5** cần đủ ba nhịp Kiếm Thế. Bật âm thanh trong **Cài đặt** để nghe hai tín hiệu ra kiếm và chạm đòn.
- Chọn **0.4.1**, **GR** hoặc **GR2** và giữ camera ở **Góc giao chiến** để so sánh. Khi đang thực hiện một động tác, chuyển sang hoặc rời GR2 có hiệu lực sau động tác. **Đấu lại** đặt lại cả hai bên.

## Thay đổi

| Phần kiểm tra | Điều chỉnh trong GR2 |
| --- | --- |
| Bước chân và đổi hướng | Bốn tư thế chạy phủ một chu kỳ quãng đường mô phỏng. Khi bắt đầu, dừng hoặc xoay, bản thử dùng lại thế thủ, tư thế chân trụ và các ô bước. Pha chạy giữ qua đổi hướng. Bù trượt chân trong tư thế trụ giới hạn 4 đơn vị ngang và 2,9 theo chiều sâu màn hình. |
| Ba thức Kiếm Kích | Đọc nhịp rút tay, ra đòn, chạm và thu từ hành động của mô phỏng. Tách lưỡi kiếm khỏi năm ô tiếp xúc và vẽ lại từ vị trí nắm tay. Điểm nhận đòn và tia chạm lấy từ đoạn kiếm đã chạm vùng thân của Thanh Lang. Trực Thứ có góc hẹp nhất. Hồi Phong Trảm có đà dài và cung rộng. |
| Né và phản công | Thanh Vân Bộ đổi nhịp gia tốc theo thời gian, giữ cửa sổ né của Kiếm đạo. Có thể hủy sớm trong pha chuẩn bị hoặc sau khi qua khung tiếp xúc. Ưu tiên lệnh né đã đệm trước đòn nối. Có thể đệm Kiếm Kích gần cuối lượt né. |
| Phản hồi | Âm xé gió theo thời điểm ra kiếm. Tia chạm nhỏ theo lưỡi kiếm. Khi có đòn trúng, GR2 giữ mô phỏng trong khoảng 18–37 ms tùy thức và phản công. Chế độ Nhẹ hoặc Giảm chuyển động bỏ khoảng dừng này. |

Cảnh và va chạm nền dùng lại bãi GR. Phương án bám chân có bù hình ở các tư thế chân trụ. Giới hạn còn thấy ở sprite là đổi bên tay cầm khi lật trái/phải, số tư thế xen giữa và dáng thủ trước/sau. Vùng nhận đòn giữ mô hình 2.5D với hình chiếu trên đất. Cảm giác tay điều khiển và chất lượng chuyển động trên thiết bị thật vẫn chờ nghiệm thu.

## Kiểm chứng

- Bộ kiểm thử Node đạt 194/194. Mô phỏng kiểm tra ba thức đến đúng thời điểm, Trực Thứ trượt khi mục tiêu lệch khỏi lưỡi, cửa sổ né và đệm đòn, va chạm thân và đá, cùng kết quả ở 30, 60 và 120 Hz. Fixture riêng tăng HP Thanh Lang đủ để tích đủ ba nhịp và thi triển Kinh Hồng. Lượt chơi dùng nguyên Thanh Lang 25 HP.
- Kịch bản Chromium dùng hồ sơ tạm, cùng camera 1280 × 720 và cùng tuyến điều khiển. Hai video ghi liên tục cảnh đứng, chạy, đổi hướng, qua đá, ba thức, né, phản công và hạ Thanh Lang. Hồ sơ trước và sau bằng nhau. Mỗi video ghi một lượt riêng nên AI của Thanh Lang có thể chọn thời điểm khác nhau.
- Ở cả hai lượt quay, lệnh né đúng nhịp mở phản công và cho 2/3 Kiếm Thế. GR2 hiện đủ ba ô tiếp xúc khác nhau ở hướng trước. Benchmark đối chứng cũ có kết quả trùng từng byte với `dc78815`.

[Video GR trước, 11,5 giây](toolchain/evidence/gr2/gr.mp4) · [Video GR2 sau, 12,4 giây](toolchain/evidence/gr2/gr2.mp4) · [Nhật ký GR](toolchain/evidence/gr2/gr.json) · [Nhật ký GR2](toolchain/evidence/gr2/gr2.json)

Tạo lại bằng chứng với Chromium và Playwright đã có trong Xưởng. Đặt thư mục bằng chứng ngoài mã nguồn khi chỉ chạy thử.

```sh
python3 tools/gr-atlas.py --contact
npm test
node tools/grove-benchmark.js
GR_ORIGIN=http://127.0.0.1:4207 GR_EVIDENCE=/tmp/thien-menh-gr2 node tools/gr-browser.mjs --motion=gr --capture
GR_ORIGIN=http://127.0.0.1:4207 GR_EVIDENCE=/tmp/thien-menh-gr2 node tools/gr-browser.mjs --motion=gr2 --capture
```

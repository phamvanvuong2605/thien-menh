# SƠN HÀ HẠO KIẾP — Thiên địa · hồ sơ Astra Sơn Hà R4

**Phạm vi:** Chế tác tầng thiên địa trên bản sao Sơn Hà Cảm Ứng V3; phần này không thay đổi collision, chỉ đọc thời gian thế giới, phong lực và vùng nương của mô-đun Trực Diện. Không tự đổi quy tắc tu luyện, main, hồ sơ người chơi. Không dùng Meshy, tác phẩm bên ngoài, nhạc hoặc ImageGen. Hai bitmap mới là kết quả chế tác thuật toán nguyên bản, và lớp đất dùng chất liệu đã có của Thiên Mệnh. Không gọi đây là mô phỏng thủy động lực học.

## Lựa chọn nghệ thuật

Lực một tồn tại như núi không thể được thể hiện bằng thêm một tảng đá. Cần một trật tự truyền vật chất: Khuyết Mạch nhấc nội khí → hơi rút và nước thấp/đảo chiều → dòng bụi đất từ sườn cao truyền tới thác → nước trắng và dòng vật chất qua cầu → cây, bờ suối và lớp quặng bị xói → dòng nước yên lại nhưng dấu đất vẫn còn. Tấn công sinh vật không phải lời giải duy nhất; người chơi có thể quan sát sự tuần hoàn và tìm dấu ở bờ Tây, lúc có/không có uy áp.

- t16–30: lộ bãi đá ướt hai bên suối bằng mask feather, dòng sâu tối, không vẽ biển UI.
- t23.6–44.2: mặt bụi đất địa phương có nguồn ở sườn đồi x≈19.8,y2.5, truyền tới thác x2.7,y7.92. Cây nhận lực theo thời điểm và vị trí, không chuyển camera; dấu sạn/quặng xói theo cùng sườn.
- t27.8–35: bọt nước lan từ thượng nguồn xuống suối theo bank geometry; t37–50 đỉnh, giảm đến 72. Vẫn dùng native water cho nền và bridge gốc; không có tint toàn màn hình hoặc rung.
- Vùng nương là vật chất tách nhỏ quanh Tạ Vân, chỉ đọc cùng shelterAt/HAO_GUARD với gameplay. Không vẽ hào quang bưng toàn cảnh hoặc ngầm cấp khả năng cho profile.
- Hai cụm tre x4.5,y19 và x5.9,y15.7 rạp thêm ở đỉnh, còn thân cong/bẹp tới t100 và chu kỳ tự nhiên sau. Chân neo nguyên trong footprint cũ. Bờ suối có trầm tích, vân đá thấp ở sát điểm HAO_FOOTING Tây, cành nhỏ còn lại. Dấu cũ suy ra chu kỳ tự nhiên, không lưu bản thật. Dấu nhỏ, không tạo chướng ngại giả mới.
- Tác động trong trò chơi (chặn, đẩy, khả năng cao/sơ, bảo vệ, cường giả) do mô-đun riêng của Astra Trực Diện/Cường Giả. Phần mỹ thuật không tuyên bố physical collision tương ứng ở mọi điểm bùn/đất.

## Bốn vòng tự phản biện

- R1: màu nước phẳng, bọt chữ S Canvas quá lộ, thiếu hòa nhập hội họa. Loại bỏ; vết đặt đá/liệt kê hiệu ứng không chứng minh khí thế. Giữ world-v1-rejected.js và ảnh tham chiếu worldproof trong hồ sơ nghiên cứu nếu cần.
- R2: dùng vật liệu foam bitmap nguyên bản tuần hoàn đa tần, phủ native water mask; bỏ bọt vector và nền cyan. Trúc rạp neo chân. Có đọc được lũ mạnh từ normal, nhưng phần còn lại thôn ít biến động.
- R3: hạt bụi có texture chạy từ sườn núi tới thác, mở rộng gió đi qua tán cây trước khi truyền xuống suối; bờ xói bằng texture native cliff và fade foam tại hai đầu. 1920 ngày/1366 đêm thật không lỗi JS; ảnh highlight còn quá nhạt ở đồi.
- **R4 chọn:** tăng độ dày/chiều rộng bụi sườn trên, quặng và sạn trượt xuống dốc thành một dấu hóa địa tầng, vẫn giữ mắt và nhân vật không bị che. Không dùng hiệu ứng toàn màn hình. Những phần này hỗ trợ diễn biến, không thể thay thế trải nghiệm đối diện.

## Tệp và tích hợp

- hao-world.js đặt dist/ui/world/hao-world.js.
- hao-foam.webp và hao-dust.webp đặt dist/assets/thien-uy/; tái tạo offline bằng python make-foam.py (Pillow, scipy, NumPy; seed cố định; không cần tải ảnh).
- haoSway(event,o,time) và haoPropFlatten(event,o) là shear/scale chiều cao neo chân. drawProp dùng native sway + haoSway và flatten giữ nguyên footprint; không dùng cả haoSway và SonhaSway.
- drawHaoGround sau groundLight; drawHaoWater sau drawWater và trước drawBridge; drawHaoFront sau drawBridge, trước paintList; drawHaoAir sau paintList. Tránh vẽ chồng SonhaGround/Water/Air cũ. Giữ nhận diện Khuyết Mạch và nguồn native bridge/props.
- Import từ hao-pressure.js: haoStrengthAt, pressureAt, rawPressureAt, shelterAt, HAO_FIELD, HAO_GUARD, HAO_FOOTING. Không query profile ở bất kỳ hàm vẽ nào.
- test-world.mjs kiểm thuần hàm với cây của map, có thể chạy node test-world.mjs <đường dẫn dist>.

## Kiểm chứng thật (mô-đun minh họa độc lập, không phải toàn bộ bản cuối)

Trên bản sao V3 cài module mới vào scene, Chromium/Linux headless native canvas qua trang tạo nhân vật và hồ sơ thử riêng; chụp fixed phases (không giả là video liên tục; không phải Windows):

| Vòng | Điều kiện | Ảnh/log | Lỗi JS |
|---|---|---|---|
| R1 loại | 1920, ngày, t5/26/40/60/100 và gần cầu/tây | worldproof | 0 |
| R2 | 1920, ngày, cùng vị trí/times | worldproof-v2 | 0 |
| R3 | 1920, ngày, t5/29/33/40/100 | worldproof-v3 | 0 |
| R3 | 1366, đêm, t5/40/100, spawn/đầu cầu/bờ tây | worldproof-night | 0 |
| R4 | 1366, ngày, t33/40/100, cùng spawn | worldproof-v4 | 0 |

R4 actual screenshot worldproof-v4/crest.png có mặt bụi trên lòng thung lũng + cây nghiêng + nước trắng; impact.png dòng vật chất giữ, không che mắt; recovered.png nước trở lại, dấu đất/bờ nhỏ còn. R4 thuần hàm **84.000** prop-phase checks: cây hữu hạn, chỉ 2 tre mới scale. Tre lớn: thường 1.0, t40 .638, t100 .65, chu kỳ cũ .678. Không chứng minh performance Windows hay hiệu quả cảm xúc người thật. R4 đêm cần kiểm tích hợp độc lập; bằng chứng đêm trước thuộc R3.

## Hạn chế

So với V3, dòng suối có chuyển trạng thái đọc được và vật chất được truyền; đất/cây có dấu lâu hơn. Nhưng quy mô là thung lũng hẹp/tuyến suối Thôn Khởi Nguyên, chưa mức đại kiếp biến dạng địa hình cả vùng. Vệt quặng và cành vỡ ở normal/đêm còn khó thấy nếu không xem bờ. Cây dùng biến dạng sprite neo chân, không phải rig/va chạm gãy cây. Nước/đá vẽ mô phỏng mỹ thuật theo pha, không có lũ thể tích/mesh địa hình tổng quát. Không nên tăng số hạt hoặc thêm bloom nhằm che khoảng thiếu thực lực. Những trụ Thiên Uy, Cộng hưởng/Động lực, Chiều sâu cần đối chứng người chơi thật và tích hợp hành động cường giả/nhân vật. Không gọi kỹ thuật chạy là đạt nghiệm thu.

**Dấu mã R4** (SHA256):
- hao-world.js 5ec2e0ba1f07091dc95b9f90c0f35df0684db7a377f7f1fce4c6f89a97a4e1c4
- hao-foam.webp 7d223ae2d08267bd0105626be46a68aef498969fbaf8ea644868e6d08d709ff2
- hao-dust.webp f67a919e7a80b86107a12d708ea4017590a449873a2ebe7bc957faddfd1ea50f
- make-foam.py 38d9b6be959484a217a0c9d29531952f095326c0d7e2c8af31949c621b7738a8

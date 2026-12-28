# Sơn Hà Cảm Ứng — thiên địa và sinh linh
**Phạm vi:** mô-đun native trong ứng viên nghiên cứu Thiên Uy 02, không thay main, không đụng lưu thật, không thêm tài sản Meshy. Kế thừa hình thế Khuyết Mạch và bản đồ R2. Không phải bằng chứng nghiệm thu mỹ thuật/khí thế.

## Ý định sáng tạo
Điều có thật: Khuyết Mạch không chủ ý trừng phạt con người. Một vòng khí tức làm sườn núi trượt, đá rơi xuống đường tới cầu suối phía tây; người bình thường không thể cản được sức mạnh ấy. Cảnh biến đổi ngay cả khi người chơi không nhìn vào mặt Kiếp Thú. Người chơi có thể lùi, đi đường vòng hoặc đến gần xem dân làng khắc phục. Không cưỡng ép nhiệm vụ, không lấy công việc ngoài đời hoặc cấp tu vi làm điều kiện xảy ra biến cố.
- Không dùng rung camera, cờ đỏ/chỉ số sức mạnh để thế chỗ hệ quả vật chất.
- Dân làng phản ứng theo nghề nghiệp và hành vi quan sát được, không gán tâm trạng, không có lời giảng mới: Lâm lui về mái sạp sửa soạn hàng; người giữ đèn ngồi tĩnh; Đào ngừng việc nhìn/đợi rồi đi về chân dốc làm việc; trưởng làng đứng kiểm tra ở hướng còn lại. Giữ tương tác native.
- Sau khoảng 85 giây (nhịp diễn cảnh nén phục vụ nghiên cứu), đất không trở lại nguyên trạng. Vệt nứt, bụi khoáng và đá đã dọn sang bìa tre còn trên bản đồ. Đồng hồ tự nhiên sau chu kỳ đầu biểu hiện vết cũ dựa trên epoch UTC, không lưu save.

## Mã và tích hợp
- `sonha-world.js`: setSonhaPhase(phase object hoặc giây), hazardAt(), hazardBlocked(pos), hazardAllows(from,to), drawSonhaHazard(ctx,light,time) (vệt nền, đá vụn phẳng), sonhaHazardPaint(ctx,light,time) (các phần tử depth sort, dùng asset native rock.webp và palette native), updateSonhaResident(n,dt,primitives). Không truy cập localStorage/progress.
- `movement.js`: giữ walkable()/recoverPosition() static để không dịch chuyển lữ khách khi đá rơi. Native move() thêm điều kiện di chuyển theo dấu vật lý: bên ngoài không lọt vào vòng cản; người ở trong khi đá rơi có quyền đi ra, không chịu tổn hao, không bị teleport. route() native không đổi lúc đường rảnh. Khi cản hoạt động, đồ thị điểm native + quarter-grid cạnh cầu suối và kiểm đoạn liên tục, có đệm ở bờ nước; khi định click vào cản, scene đưa thông báo vật chất ngắn. sonhaRecoveryRoute() cũng được NPC dùng trong đường quay về.
- `routines.js`: ưu tiên trạng thái nghề nghiệp trong sự kiện; khi hết, trả điều khiển cho routines native. Đào/trưởng làng thực sự đi tới điểm tác nghiệp; lúc 85–107 đi về điểm làm việc rồi trở lại giờ sinh hoạt native.
- Tọa độ đá gốc (5.15,14.45), bán kính cản .82, nằm trên đường **tiếp cận** cầu, không khóa cầu. 36–76 giây cản ổn định, 76–85 chuyển dần xuống chân tre (5.55,15.52, vùng đã bị props native loại khỏi walkable). Tọa độ và bán kính cản di chuyển cùng pile trong giai đoạn dọn; từ 85 hết cản, vẫn có dấu vật lý.
- Thử nghiệm tự nhiên `phase.cycle>0` dùng dấu vết cũ/nhạt cùng pile cũ ở bìa tre trước biến cố tiếp theo. Demo và test có dấu rõ, bắt đầu sạch; không giả bộ lưu lịch sử hay dữ liệu người thật. Đây vẫn là mô hình thế giới theo clock nghiên cứu, chưa hệ thống lịch sử đại kiếp chính thức.

## Kết quả kiểm định mô-đun
`node son-ha/world/test-world.mjs` (có đối chứng R2 tại thien-uy/build/PLAY/dist), kết quả JSON `world-verification.json`.
- 508 tuyến từ mọi mẫu lưới walkable .25 tile trong vùng tây, qua 4 pha cản, tới giữa cầu; trong số đó 95 mẫu đang ở trong vùng đá khi biến cố. Tất cả tới đúng cầu, tất cả đoạn được kiểm .02 tile (không đi xuyên nền cấm hay đá). Không có teleport.
- Một tuyến có ý nghĩa đối chứng: (6.1,14.05)→(2.75,14.52) trước 3.383 tile, trong 3.789 (đi qua 5.25,13.5; 4.5,13.75; 4,14.25), sau 3.383. Đích bờ tây (1.2,14.5) cũng đạt. `move` từ x4.15,y14.45 đi thẳng tới boulder bị dừng x4.31; từ đúng tâm boulder có thể rời tới x4.15.
- 90 đối chứng native route + move trước/sau khớp chính xác R2. Lúc phục hồi không có cản vô hình; scar và pile cũ không thay collision nền.
- 5 ca dấu vết tự nhiên/demo/test, không có lưu dữ liệu riêng.
- Mô phỏng đồng bộ 30Hz 0–116s: mọi NPC trong nền walkable, ngoài cản; ở t30, Đào idle, Lâm ở điểm mái sạp, người giữ đèn meditate, trưởng làng đứng. T60 Đào đã tới (6.1,15) với work pose, trưởng làng tới (6.1,13.65). T95 cả hai đã về lại Forge/Hall trong sai số .15 tile và t116 toàn bộ routine native. Đây là mô phỏng hàm native, không thay browser thực nghiệm tích hợp của builder.
- Mẫu route khó nhất trong lặp tổng hợp lần gần nhất khoảng 256ms trong cloud đa tiến trình, **không phải** xác nhận FPS/tốc độ Windows; native representative tuyến ngắn nhanh hơn. Cần kiểm GUI thật/tương phản và sự dễ thấy đường đổ đá.
- Các đoạn trail, bụi khoáng, chip chỉ trang trí cho dấu vật lý; **không** được đánh đồng với hệ quả mới. Hiệu quả gameplay thật là blocked path và detour.

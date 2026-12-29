# Cường Giả · Thiên Uy 03 — hồ sơ chế tác

## Mục tiêu

Ba tầng khả năng được đọc bằng hành động, không gán điểm can đảm: người chơi sơ cảnh không vượt được lõi; hồ sơ cao cảnh tiến được; kiếm khách hiểu quy luật, đứng vững và giữ một vùng nương hạn chế, nhưng cả vùng đất vẫn chịu uy áp Khuyết Mạch. Tạo hình là **tài sản hermit/Tạ Vân có sẵn**; tên vai trong thử nghiệm là Kiếm khách phi canon, không khẳng định Tạ Vân chính thức có cảnh giới nào. Không thêm NPC canon hoặc dữ liệu người chơi.

## Chế tác nguyên bản từ di sản

- `derive-strong.py`: dùng `assets/cinematic/hermit.webp` gốc, trích riêng tay, xoay khuỷu, biến dạng có neo phần chân/đầu, chỉnh trọng tâm và tà áo/tóc. 23 khung gồm đứng, dời đá, chuẩn bị, chịu lực, hạ thế, 12 khung bộ pháp. Không Meshy/ImageGen. Atlas WebP lossless 1440×1400, 6 cột × 240×350 mỗi cell, tái lập trong Python/PIL/numpy/scipy. `guard-poses-preview.jpg` chỉ là contact sheet chế tác, không phải bằng chứng trong game.
- `hao-strong.js`: deterministic `strongAt`, `strongRockAt`, `strongArt`, `drawStrongGround`, `strongPaint` tích hợp depth-sort canvas native, nguồn sáng ngày/đêm và brand art. Tái dùng `assets/art/blade.webp`, rock world sprite. Kiếm hilt theo tay, đầu kiếm neo z=0; cường giả hạ gối, thân nghiêng, chân tách, áo/tóc kéo ngược khi gồng lực, sau chịu lực thu thế.
- T0: kiếm khách ở (6.15,13.40), đá chắn đường ở (4.35,14.48,r=.43). T1–5.6: đi tới (4.84,14.80). T6.2–10.8: chuyển đá đồng bộ chuyển trọng tâm, nghiêng khối đá ≤7 px tới vai đường (4.72,13.55), đá collision thật cả khi đã dời, có vệt kéo. T13.2–23: qua (4.20,14.50), tiến tới vị trí giữ (2.45,14.30). T29–35: giương thế. T33–37 dựng vùng nương; crest t37–50; từ t55–60 tiêu tán. T36.2–40: khối đá từ phía Tây lao tới kiếm khách, t40–44.8 hai mảnh dạt sang hai phía và ở lại (khối thứ hai là vật thể biểu diễn, không sát thương/không collision, ghi rõ). T53–72 chịu mỏi/thu thế, t72–86 trở về (6,13.48) qua (5.30,14.52).
- Vùng nương t33–37/55–60 là **field vật lý thật do Astra Trực Diện tích hợp**, không chỉ vòm trang trí; x3.28→3.58 tới 4.05, giảm về 0 ở 4.67, trục y14.48. Vòm vàng hẹp ở mặt trước và hai nét đứt theo wedge mặt đất; người chơi sơ có thể dựa vào vùng này nhưng không qua lõi, cao vượt ra ngoài. Không chặn hết thiên tượng; không ép người chơi vào nguy hiểm. Đá dời thật dùng bộ va chạm `physicalAllows` của Trực Diện; hai mảnh sau là dấu vết mỹ thuật.

## Bằng chứng và giới hạn

- Pure native `walkable` check 11.501 mẫu t0..115 cách 0.01s, **0** vị trí cường giả nonwalkable, **0** điểm lọt bán kính đá. Kết quả sau đổi guard (2.45,14.30), initial pos (6.15,13.40); xem `strong-check.mjs`.
- Kiểm tra Chromium native trong snapshot tích hợp trước khi điều chỉnh tọa độ guard: 11 fixed checkpoints t0,7.5,11,30,37,39.8,42.3,48,56,76,86, game onboarding thật, screenshot normal/close từ click và nút native, 0 JS errors, 0 HTTP >=400. Các ảnh `evidence/` là vòng kiểm đầu, guard cũ (2.93,14.48). Không dùng các ảnh này để chứng minh tọa độ final; build/reviewer phải kiểm lại final. `test-native.py` chạy độc lập với snapshot hoặc thư mục dist cuối. Chưa chứng minh người thật cảm thấy cường giả đáng noi theo, chưa Windows vật lý; sprite pose warp không thay thế rig hoạt hình full. Chưa gán sức mạnh vào toàn hệ thống chiến đấu, cũng không tự sửa tu luyện của Claude/Codex.
- Ranh giới mỹ thuật: tại zoom toàn cảnh NPC nhỏ và có thể bị cây/nhà che khuất; cần chủ động đi gần hoặc quan sát gần. Chiến thắng thực chất là giữ một vùng nhỏ, không biến vòm thành màn trình diễn. Kiếm khách chưa phải boss combat NPC tích hợp chính thức.

## V2 — phản chứng và quyết định thay đổi lớn (Max duyệt)

V1 khi nhìn cùng camera t0/t7.5/t9/t11 (`evidence-final/`) cho thấy cường giả nhưng khối đá bị tán cây và sạp che nhiều lớp, khiến bằng chứng thực lực trước thiên uy không đủ đọc. Không chấp nhận chỉ vì collision chạy đúng. V2 chuyển hẳn hành động ra cầu, không đổi thần hình/atlas hoặc field crest:

- Đá đầu cầu `(3.70,14.52,r=.43)` → giữa t6.2–9.25 được dịch xuyên qua cầu tới `(1.35,14.52)` → t9.25–10.8 sang vai bờ Tây `(1.35,13.46)`, vẫn collision. Cường giả đi theo trong tư thế hạ lực, cách đá tối thiểu radius, sau chuyển chân tới guard `(2.45,14.30)`. Hành động mở lối thật trước biến cố, không chỉ dọn chướng ngại cạnh đường. Đá sẽ không chắn mốc thử chân trụ bờ Tây `(1.55,14.48)` sau khi dời.
- Tương tác vật thể trên cầu cần khớp hình hội họa: `deckLift` 0..10 px áp dụng đồng đều bóng/đá/nhân vật/vệt kéo khi nằm trên mặt cầu, không đổi `walkable`/collision. Vùng nương/áp lực, timing crest, hai hồ sơ và pha hậu quả không sửa.
- Source final `v2/hao-strong.js`: SHA256 `25dbc733e9199c826e8a1e7d3e0ec6259300ff38557c93c37fcff51632f70f3f`; atlas `assets/hao-kiep/guard-poses.webp`: SHA256 `06dc3c61933ed832bd7ca1b9b3a2a0a4adbce08e302669ae5638e8992032d4d3` (unchanged). V1 `hao-strong.js` giữ nguyên để đối chứng lịch sử, SHA256 `53608718edd0b8c301c15348bf8be8672d53ec9c4db6cbe094bb3bb4eba8f1d2`.
- V2 trước chỉnh deck (4 native fixed checkpoints, `evidence-v2/`) 0 JS/HTTP errors, t7.5 close cho thấy rõ cả cường giả và khối đá trên mặt cầu, khác thường ở V1. t9/t11 close đầu cường giả phía Tây bị HUD che nếu đứng yên tại bờ Đông; normal hoặc tự di chuyển camera còn thấy, không khóa camera. Đây là hạn chế còn giữ, cần người chơi chọn góc. Model final V2 11501/11501 native walkable, 0 collision với đá, max bước 0.01156 tile/0.01s.
- `test-v2-final.py` chứng cứ fixed native t0,7.5,11,40 cho V2 sau chỉnh deck. Video toàn chuỗi điều khiển liên tục do Max/Astra Hội Thẩm quay từ ZIP final riêng; không suy diễn 4 ảnh fixed thành video thật.

# GP01 · Luồng C — Kết xuất, ánh sáng và hiệu năng

> Nhân vật trong các phòng thử là **tài sản thử vẽ bằng mã**, không phải tranh Thạch Tam chính thức.
> Rig V3, Lab 07 và cảnh Vách Thợ (gr02) chỉ được **import**, không sửa, không sao chép.
> Mọi số liệu đo đều lấy từ **Chromium headless trên máy chủ đám mây, không có GPU thật**. Các hồ sơ "điện thoại" và "máy tính bảng" chỉ là **mô phỏng** (khung nhìn, DPR, hạ CPU). **Chưa có bằng chứng nào trên điện thoại thật.**

## Mở và chạy

```
node design/research/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/tools/serve.mjs        # thêm --lan để mở từ điện thoại cùng mạng
```

| Trang | Đường dẫn | Dùng để |
| --- | --- | --- |
| Phòng thử ánh sáng và hòa nhập | `/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/lab/` | Cùng nhân vật dưới 6 điều kiện sáng; 5 cách vẽ sáng; bóng tiếp xúc, bóng đổ (5 cách), ánh dội, viền sáng, sương theo chiều sâu, mạt đá, che khuất; nút **Đo** |
| Bộ đo kết xuất | `/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/bench/` | Canvas 2D và WebGL2, atlas, bóng, lưới, 1–32 nhân vật; **Chạy bộ đo** → bảng + JSON |
| Bộ đo một tệp (cho điện thoại) | `bench/bench-mot-tep.html` | Mở thẳng bằng trình duyệt, không cần máy chủ. Tạo lại: `ESBUILD=… node tools/bundle-bench.mjs` |

Tham số URL của phòng thử: `view=scene|grid|modes|neutral|depth`, `cond=14h|15h|16h30|17h|17h45|18h30`, `mode=flat|bakedX|bakedRest|form|normal`, `cast=rtLow|rt|v3|blob|none`, `occ=front|behind`, `who=vector`, `noao`, `nokey`, `norim`, `nobounce`, `nofog`, `nodeb`.

Đo lại toàn bộ (ghi vào `evidence/`):

```
node tools/run.mjs lab                       # ảnh so sánh + phép đo giữ chi tiết, tách nền
node tools/run.mjs bench                     # 5 hồ sơ: desktop-1366/1920/2560, tablet-emu, phone-emu
node tools/run.mjs probe <đường-dẫn> [giây] [hồ-sơ]   # FPS thụ động của BẤT KỲ trang nào dưới design/research
node --test design/research/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/tests/c-render.test.js   # 7 bài, không cần trình duyệt
```

`probe` là phần dùng lại cho phòng thử của Luồng A, B và phòng thử tích hợp: không cần trang hợp tác, chỉ đo khoảng cách khung `requestAnimationFrame`, long task và bộ nhớ.

## Kết quả chính

### 1. Ánh sáng vẽ sẵn trên lớp xoay sẽ sai hướng (đây là phát hiện quan trọng nhất)

PRODUCTION_PACK mục 2 yêu cầu vẽ mỗi lớp **duỗi theo trục x** với sáng trên-trái. Khi lớp xoay theo xương, sáng vẽ sẵn xoay theo. Đo trên rig V3 (phương án A, 240 s đời sống, `evidence/light-error-rotation.json`, tính từ góc xương nên không phụ thuộc tranh):

| Cách vẽ sáng | Sai hướng trung bình | Khung sai > 45° | Khung sai > 90° (sáng ngược) |
| --- | --- | --- | --- |
| Vẽ sẵn, lớp duỗi theo trục x (đúng chữ PRODUCTION_PACK) | 74° | 73 % | 36 % |
| Vẽ sẵn ở **tư thế nghỉ** của model sheet | 19° | 10 % | 6 % |
| Normal map, sáng tính lúc chạy (WebGL) | 0° | 0 % | 0 % |

- Đùi, ống chân, thân **treo dọc** ở tư thế nghỉ nên vẽ "theo trục x" làm chúng sai 75–136° **ngay cả khi đứng yên**. Đây là lỗi của quy tắc, không phải của rig.
- Vẽ ở tư thế nghỉ sửa được chân, thân, đầu (sai < 10°). Nhưng **tay gần, bàn tay cầm búa và búa** xoay tới 160–180° khi gõ: sai > 45° ở 31–37 % số khung, sáng ngược ở 15–34 %. Trong vòng gõ liên tục còn tệ hơn (13 % khung toàn thân sáng ngược).
- **Đề xuất (cần chủ dự án duyệt vì thay quy tắc sản xuất):** sửa quy tắc 1–2 của PRODUCTION_PACK thành "vẽ mỗi lớp ở hướng của nó trên model sheet, ghi kèm góc nghỉ". Với tay gần, bàn tay, búa: hoặc thêm normal map, hoặc chỉ vẽ khối (tối hai mép, không có hướng sáng) để động cơ thêm hướng sáng.

### 2. Cùng một nhân vật dưới 6 điều kiện sáng

Mô hình sáng (`shared/lightmodel.js`) đọc thẳng cột nắng của cảnh (`lightAt`), nên nhân vật và cảnh dùng chung một nguồn sáng. Ở x = 1372, Thạch Tam đứng **trong bóng vách** trước khoảng 16:20 và sau 18:00, **trong nắng** khoảng 16:40–17:40.

- Lab 07 luôn vẽ bóng đổ cùng độ đậm và không đổi màu nhân vật theo giờ. Trong bóng vách thì không thể có bóng đổ rõ: mô hình mới giữ bóng tiếp xúc, còn bóng đổ chỉ đậm khi có nắng (6 % → 40 %), dài dần khi nắng xuống.
- **Giữ chi tiết hội họa** (`evidence/lab-measure.json`): tỷ lệ chi tiết trên độ sáng so với ảnh gốc không chiếu sáng nằm trong 0,92–1,36 ở mọi giờ và mọi cách vẽ. Không có điểm ảnh bị cắt trắng hay đen (0 %). Chiếu sáng lúc chạy **không làm phẳng nét vẽ**; chi tiết tuyệt đối giảm lúc chạng vạng vì nhân vật tối đi, đúng như cảnh.
- **Tách nền (phép thử nheo mắt, ngưỡng 30/255):** khi không chiếu sáng (như Lab 07) độ chênh gần như cố định ở khoảng 31, sát ngưỡng ở mọi giờ. Có chiếu sáng thì đạt rõ trong bóng vách (34–62) nhưng **chưa đạt khi đứng giữa nắng** lúc 17:05 và 17:45 (24–27), vì nhân vật sáng lên trong khi mặt đá phía sau cũng sáng. Cần chủ dự án quyết: chấp nhận, hạ độ phơi sáng nhân vật khi đứng trong nắng, hay làm tối mặt đá phía sau.
- Ảnh so sánh: `evidence/lab/6-dieu-kien-sang*.png`, `5-cach-ve-sang-*.png`, `trung-tinh-*.png`, `suong-chieu-sau-15h.png`, `che-khuat-truoc.png`, `doi-chung-lab07-*.png`.

### 3. Chi phí kết xuất (ms mỗi khung, đã ép vẽ xong; 8 nhân vật)

Nguồn: `evidence/bench-*.json`. Canvas 2D raster bằng CPU, WebGL qua SwiftShader (GPU giả lập bằng CPU).

| Cách vẽ | 1366×353 | 1920×497 | 2560×662 | máy tính bảng mô phỏng | điện thoại mô phỏng |
| --- | --- | --- | --- | --- | --- |
| Canvas 2D, proxy vector V3 | 4,2 | 5,5 | 7,4 | 26 | 38 |
| Canvas 2D, lớp bitmap từ atlas | 5,0 | 7,0 | 11,1 | 46 | 61 |
| Canvas 2D, + bóng đổ vẽ lại nhân vật (cách của Lab 07) | **43** | **85** | **163** | 501 | 294 |
| Canvas 2D, + bóng dáng thu nhỏ ¼ (mới) | 10,3 | 18,6 | 38 | 170 | 212 |
| Canvas 2D, + elip | 5,3 | 7,5 | 10,8 | 50 | 62 |
| Canvas 2D, ảnh ghép + chiếu sáng (RT) | 24 | 40 | 91 | 467 | 601 |
| WebGL2, màu vẽ sẵn, 1 lần gọi vẽ | 4,2 | 7,2 | 13,1 | 34 | 23 |
| WebGL2, normal map + bóng | 8,7 | 15,3 | 30 | 70 | 42 |
| WebGL2, normal map + lưới 6×3 skinning CPU | 13,8 | 21 | 38 | 85 | 52 |

Điều rút ra được (đều là **so sánh tương đối** trong cùng môi trường):

- **Bóng đổ của Lab 07 là chi phí lớn nhất của nhân vật**: vẽ lại cả nhân vật vào canvas tạm rồi lọc blur, khoảng 5 ms mỗi nhân vật. Dùng lại bóng dáng đã vẽ và thu nhỏ ¼ (blur rẻ) còn khoảng 0,7 ms; lọc `blur()` trên bóng dáng vẫn đắt như cũ (44 ms với 8 nhân vật). Kết hợp với kết quả 2, trong bóng vách chỉ cần bóng tiếp xúc.
- **Atlas không giúp Canvas 2D** (32 nhân vật: 20 ms atlas, 16 ms ảnh rời). Atlas cần cho WebGL (32 nhân vật = 2 lần gọi vẽ), cho tải và giải mã.
- **Chiếu sáng ảnh ghép bằng Canvas 2D quá đắt cho đám đông** (khoảng 2,5 ms mỗi nhân vật trên nền lớp bitmap, 8 nhân vật còn 34 FPS). Chỉ hợp cho 1–2 nhân vật chính.
- **WebGL2 màu vẽ sẵn ngang Canvas 2D**; normal map gấp khoảng 2 lần trong môi trường GPU giả lập. Trên GPU thật, phần tô điểm ảnh thường rẻ hơn nhiều, nhưng **chưa đo được ở đây**.
- **Lưới 6×3 cho mọi lớp** thêm khoảng 0,6 ms mỗi nhân vật (skinning bằng JS + nhiều tam giác hơn). Đủ rẻ cho vài nhân vật; Luồng A quyết lưới đặt ở đâu.
- Rig (Life + solve + xương) dưới 0,1 ms cho 8 nhân vật: không phải nút thắt.
- **Cảnh nền mới là nút thắt.** Lab 07 trong cảnh chạy 26 FPS, ở nền trung tính 60 FPS (1366×768, `evidence/probe-fps.json`). Một khung cảnh Vách Thợ ở 1366×620 mất 34 ms, trong đó cột nắng (lọc `blur(14px)` mỗi khung) chiếm khoảng 12 ms và vẽ lại các lớp tĩnh khoảng 21 ms; nhân vật dưới 1 ms (`evidence/scene-layer-cost.json`). Nên vẽ sẵn cột nắng vào canvas khi đổi giờ, không lọc mỗi khung. Đây là việc trong gr02, Luồng C không sửa.

### 4. Tài sản (atlas sản xuất: albedo + normal, 19 lớp, xuất 4×)

| Atlas | Kích thước | PNG | WebP 0,9 | Bộ nhớ GPU (có mipmap) |
| --- | --- | --- | --- | --- |
| albedo + normal, 4× | 2048×512 | 556 kB | 54 kB | 5,3 MB |
| albedo + normal, 2× | 1024×256 | 170 kB | 26 kB | 1,3 MB |
| chỉ vẽ sẵn sáng, 4× | 2048×256 | 414 kB | 28 kB | 2,7 MB |

Kích thước ảnh và bộ nhớ GPU dùng được để ước lượng. **Dung lượng tệp thì không**: tranh vẽ bằng mã nén tốt hơn tranh thật rất nhiều. Ước lượng 1024×1024 của PRODUCTION_PACK là thừa cho một biến thể màu; normal map làm gấp đôi.

## Điều chưa làm được, hoặc đã thử mà hỏng

1. **Chưa đo trên điện thoại thật.** Môi trường này không có điện thoại. Mô phỏng hạ CPU không hạ GPU giả lập, nên số WebGL trong mô phỏng lạc quan bất thường. Để có bằng chứng: mở `bench/bench-mot-tep.html` (hoặc bản đã đăng cho chủ dự án) trên điện thoại, bấm **Chạy bộ đo**, gửi lại JSON hoặc ảnh màn hình.
2. **Viền sáng giả quanh bóng dáng** (lần thử đầu của chiếu sáng ảnh ghép): phép nhân (`multiply`) của Canvas 2D trộn màu môi trường vào mép bán trong suốt. Sửa bằng cách lót màu nâu trung bình dưới mép trước khi nhân. Mép vẫn có thể lệch màu nhẹ với tranh có màu khác hẳn; WebGL không gặp lỗi này.
3. **Phép đo "đúng hướng sáng" bằng điểm ảnh đã bỏ**: lấy mẫu hai mép tay bị nhiễu do lớp khác chồng lên (búa, tay, thân), cho kết quả quanh 50 % ở mọi cách. Thay bằng phép tính từ góc xương ở mục 1, tất định và không phụ thuộc tranh.
4. **Bóng đổ WebGL dùng stencil** để không chồng đậm chỗ tay chân chồng nhau, nên mép bóng cứng, chưa mềm như bóng dáng thu nhỏ của Canvas 2D.
5. **Gắn đùi sai khớp**: lớp đùi gắn vào `S.hip` lệch khớp gối; IK của V3 đặt hông chân ở ±0,35·hipW. Kiểm thử đã bắt lỗi này, đã sửa trong `shared/bones.js`. Công cụ lắp ráp (Luồng B) cần cùng điểm gắn này.
6. Normal map của tài sản thử được tính từ hình học (trụ, cầu). Tranh thật cần normal map vẽ tay hoặc dựng từ ảnh. Chưa thử chất lượng của các công cụ tạo normal map từ tranh.

## Cấu trúc

- `shared/lightmodel.js`: điều kiện sáng theo giờ và vị trí, dùng chung cho Canvas 2D và WebGL (không DOM).
- `shared/bones.js`: kết quả `solve()` → biến đổi từng lớp (không DOM). Là vật thử đo đạc; định dạng cấu hình chính thức thuộc Luồng B (`../B-lap-rap/`).
- `shared/fixture.js`: lớp bitmap thử, 4 biến thể vẽ sáng + normal map. `shared/char.js`: gói rig + lớp + atlas.
- `shared/render2d.js`: lớp bitmap, RT nhân vật, chiếu sáng ảnh ghép, bóng tiếp xúc, bóng dáng. `shared/gl.js`: WebGL2 gộp lô, normal map, lưới, bóng stencil.
- `shared/atlas.js`, `shared/lighterr.js`, `lab/`, `bench/`, `tools/`, `tests/`, `evidence/`.

## Gợi ý cho phòng thử tích hợp

1. Mặc định **WebGL2 một atlas, một lần gọi vẽ** cho nhân vật; giữ Canvas 2D làm đường dự phòng (cùng `lightmodel`).
2. Vẽ lớp ở hướng của model sheet. Normal map chỉ cho các lớp xoay mạnh (tay gần, bàn tay, búa, có thể thêm cẳng tay xa) nếu chủ dự án chấp nhận thêm chi phí sản xuất.
3. Bóng: luôn có bóng tiếp xúc; bóng đổ chỉ khi có nắng, bằng bóng dáng thu nhỏ (Canvas) hoặc lưới (WebGL). Bỏ cách vẽ lại nhân vật.
4. Trước khi kết luận hiệu năng: đo trên điện thoại thật, và sửa cột nắng của cảnh (vẽ sẵn, không lọc mỗi khung).

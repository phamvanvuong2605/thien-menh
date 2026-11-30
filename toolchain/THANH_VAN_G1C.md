# Thiên Mệnh 0.4.1-G1c · Thử chuyển động

G1c dùng một nhân vật cổ trang hoàn chỉnh để thử chạy, đổi hướng, chém và lướt né trong Thanh Trúc Lâm. Mẫu là **samurai chibi của Oedo TIME!**, được chọn làm đối chứng kỹ thuật. Phom chibi và y phục Edo nằm ngoài định hướng Thanh Vân bán hiện thực. Bãi thử chạy độc lập, dùng bộ nhớ phiên và được đóng lại ở vai trò đối chứng. Danh sách nhân vật bán hiện thực được tách riêng để người dùng chọn trước khi sản xuất. [Chọn nguồn cho Thanh Vân](#danh-sách-chọn-mô-hình-thanh-vân)

## Đối chiếu hai tài sản từ G1b

Giá VND tại Việt Nam được đối chiếu ngày **30/11/2026**, trước thuế. Mỗi mục ghi giá ưu đãi rồi giá niêm yết. Bản có quyền truy cập tệp nguồn cần được giữ trong thư mục riêng. Fab Standard cho phép sửa và dùng trong dự án, kể cả với Blender và Web, đồng thời giới hạn phân phối tài sản độc lập.

| Tài sản | Giá Personal và Professional | Định dạng và đánh giá |
| --- | --- | --- |
| **Hanfu Hero** · Gattara | Personal **361.503 ₫** / 516.433 ₫. Professional **741.272 ₫** / 1.058.960 ₫. | Trang niêm yết mô tả Unity, Blender, FBX và GLB. Người bán ghi 31.780 tam giác, rig humanoid 73 xương, 2 vật liệu PBR, 6 texture 2K, tóc và đồ tách riêng, cùng 49 clip in-place. Bộ đồ và rig đi cùng nhau, nhưng mắt lớn và nét mặt anime thấy rõ ở ảnh nhà bán. Sau khi áp dụng tiêu chuẩn bán hiện thực cập nhật, tài sản này nằm ngoài danh sách đề xuất cho Thanh Vân. Kiếm trong ảnh cần nguồn riêng. Chưa xác minh clip nào nằm trong FBX/GLB, biến dạng áo hoặc cách đóng vật liệu khi tách khỏi Unity URP. [Niêm yết và giá](https://www.fab.com/listings/57c88b81-d682-43e9-b23b-8726658803da) · [Ảnh](https://media.fab.com/image_previews/gallery_images/e33508c6-6c31-4b33-b44d-64df18417ef2/a893f59e-2618-4a70-9827-7256a929d774.jpg) |
| **Chinese Ancient Costume Series01** · QforGame | Personal **904.081 ₫** / 1.808.163 ₫. Professional **1.162.428 ₫** / 2.324.856 ₫. | Bộ trang phục cho ba cỡ nam MetaHuman, có 17 mesh gắn `metahuman_base_skel`, phiên bản Unreal và FBX, bản chuyển GLB/glTF/USDZ. Người bán mô tả vật liệu có mask và mô phỏng vải. Giá trị chính là y phục cho dàn NPC hoặc nhân vật đã có thân và rig tương thích. Chi phí thêm nằm ở khâu chọn thân, fitting, gắn xương và tái tạo vật liệu hoặc biến dạng vải trong Web. [Niêm yết và giá](https://www.fab.com/listings/aaef2bbc-4955-4542-9315-3d68abe5d4e7) · [Ảnh](https://media.fab.com/image_previews/gallery_images/3ce66549-ed32-46f5-8e59-8eb9b35a656b/d540a5eb-ed0e-4a86-a8e5-38bf8825851a.jpg) |

Chi phí tài sản G1c là **0 ₫**. Bộ áo QforGame cần thân và rig nam MetaHuman. Hai mục trên là các tài sản đã khảo sát trong G1b. [Điều khoản Fab Standard](https://www.fab.com/eula)

## Mẫu thử và bốn động tác

**Low-Poly Samurai – Trial Pack v1.1.1** có 56 khớp, thân cùng y phục 3.712 tam giác và 2 texture 1K. Canvas và Babylon dùng chung thân, rig, texture và một katana 178 tam giác. Blender lấy dáng nắm kiếm cuối `Samurai_DrawSword` rồi gắn một bản katana cứng vào khớp `hand.r`. Giữ nguyên lưới, UV và trọng số cơ thể/y phục nguồn. Điều khoản Oedo TIME! cho phép sửa và sử dụng trong game. Tệp mô hình và bản dẫn xuất dùng cục bộ. [Nguồn, tệp và giấy phép](https://oedo-time.itch.io/free-3d-model-low-poly-samurai-trial-pack-with-run-animation) · [Danh mục và mã băm](asset-library/catalog.json)

| Động tác | Nguồn | Cách xử lý |
| --- | --- | --- |
| Thủ kiếm | `Sword_Idle`, Quaternius UAL 1 | Retarget vai, thân, tay, hông, chân và giữ thế nắm phải. |
| Chạy | `Samurai_Run`, Oedo TIME! | Giữ bước chạy của tác giả, thay động tác ngón tay phải bằng dáng nắm và duy trì katana. |
| Chém | `Sword_Attack`, Quaternius UAL 1 | Giữ pha lấy đà, quét, chuyển trọng tâm và thu thế của clip. Bãi thử dùng chuyển động cơ thể và kiếm để quan sát nhịp. |
| Lướt né | `Sword_Dash`, Quaternius UAL 2 | Tách quãng lướt trên mặt đất khỏi clip và giới hạn quãng đường qua va chạm. Mẫu lộn `Roll` lúc đầu có sai lệch độ cao lớn khi chuyển sang chân ngắn nên được thay bằng động tác lướt. |

Ba clip Quaternius đều lấy từ bản Standard CC0. Hai rig có tư thế nghỉ, trục và chiều dài chi khác nhau. Trình bake đối chiếu khớp theo chức năng, tính độ xoay từ tư thế nghỉ, truyền vị trí qua tỷ lệ chi đích rồi ghi lại pose về hierarchy gốc. Chuỗi vai, cổ tay, đùi và tay áo có ánh xạ riêng. Phương pháp giữ được rig đích và có thể thay bảng đối chiếu khi nhận rig khác. Mỗi rig mới cần kiểm tra tư thế nghỉ, độ cong khớp, bàn chân, độ xuyên vải và vị trí lưỡi kiếm. [UAL 1](https://quaternius.com/packs/universalanimationlibrary.html) · [UAL 2](https://quaternius.com/packs/universalanimationlibrary2.html) · [Mã bake](pipeline/samurai_g1c.py)

## Camera và môi trường

Bãi thử sử dụng nền, cây, đá, va chạm và thứ tự vẽ của Thanh Trúc Lâm. Thanh Lang được dựng ở một vị trí cố định để đọc tỷ lệ. Vòng trên đất minh họa vùng tiếp đất của đòn vồ theo thông số hiện có. Người chơi dùng WASD hoặc phím mũi tên, J và Space. Hai chế độ dùng chung camera trực giao, điểm chân, pha chuyển động và bóng tiếp xúc. Kích thước tham chiếu lấy theo dáng thủ trên khung hình 1280 × 720.

| Mức | Khoảng cảnh trong tọa độ bản đồ | Đánh giá từ bản thử |
| --- | --- | --- |
| **92 px** · rộng | 1280 × 720 | Thấy rõ địa hình, vật cản và đường né. Thanh Lang dễ định vị, nhưng độ mảnh của lưỡi kiếm và phối hợp vai/hông khó đọc ở tốc độ thực. |
| **132 px** · vừa | 892 × 502 | Đọc được lấy đà và hướng chém, đồng thời còn khoảng phía trước và hai bên để quan sát vòng đòn, đối thủ và địa hình. Chọn làm mặc định trong bãi thử. |
| **168 px** · gần | 701 × 394 | Thấy rõ nhất bàn tay, lưỡi kiếm và mép tay áo. Bớt khoảng quan sát sườn và cảnh nền. Hợp cho duyệt tạo hình hoặc đoạn giao chiến hẹp. |

[Bảng đối chiếu camera](evidence/g1c/camera-comparison.jpg) · [Video cùng lúc hai trình kết xuất](evidence/g1c/gameplay.mp4) · [Số đo trình duyệt](evidence/g1c/chromium.json)

## Canvas và Babylon.js

| Hạng mục | Blender → Canvas | GLB → Babylon.js |
| --- | --- | --- |
| Nhịp và đổi hướng | Tám hướng kết xuất riêng, giữ tay thuận, 6 FPS cho thủ và 12 FPS cho ba hành động. Chuyển tư thế bằng pha trộn ngắn giữa hai hình. Nhịp bước và lưỡi kiếm có thể nhảy giữa các khung. | Cùng bốn clip và cùng đồng hồ, dùng nội suy khớp, hướng xoay liên tục và trọng số clip. Dễ nhìn đường đi lưỡi kiếm khi quay hướng hoặc ở giữa hai khung. |
| Nét, ánh sáng và bóng | Màu sáng và gấp vải được kết xuất trước từ Blender. Atlas dùng ô 256 px trước khi cắt mép, đủ cho bãi thử. Cận cảnh dễ nhìn thấy độ mềm và bước khung. | Dùng khung WebGL 384 × 384 và ánh sáng trực tiếp. Cạnh lưỡi kiếm và chuyển động sắc nét hơn khi nhìn gần. Cả hai dùng chung bóng tiếp xúc Canvas. Bãi thử chưa đo bóng động 3D hoặc chi phí kết xuất toàn bộ môi trường Web 3D. |
| Đổi vũ khí, ngoại trang | Với atlas đã ghép thân và kiếm, mỗi tổ hợp cần kết xuất lại hoặc tách lớp kiếm và giải quyết thứ tự che khuất. | Kiếm là node riêng của `hand.r`, thuận lợi để đổi bằng tài sản phù hợp. Thay áo cần mesh được skin đúng rig. Thân và bộ đồ Oedo nằm trong một mesh nên chỉ đánh giá được quy trình gắn kiếm trực tiếp ở mẫu này. |
| Mở rộng nhiều nhân vật | Công sức tăng theo nhân vật × ngoại trang × vũ khí × hướng × clip. Paper doll hoặc atlas lắp lớp cần thêm khâu xác lập điểm gắn và che khuất. | Tái sử dụng clip và socket khi nhân vật có quy ước chung. Cần ngân sách tam giác/texture, PBR và GPU phù hợp, đặc biệt trên điện thoại. |

Khung Babylon được kết xuất trực tiếp từ GLB ở mỗi khung hình rồi ghép vào đúng lượt vẽ nhân vật của Canvas. Điều này giữ cây che nhân vật và phối cảnh nền như nhau để tách riêng khác biệt kết xuất nhân vật. Phép thử cho thấy giá trị của 3D trực tiếp ở camera gần và khi đổi trang bị, đủ để đo tiếp trên GPU thật với một mẫu bán hiện thực. Việc chọn trình kết xuất cho cả trò chơi cần thêm số đo đó và một thử nghiệm bóng động. [Ảnh và video](evidence/g1c/gameplay.mp4)

## Kết quả kỹ thuật đã xác minh

- Blender 4.3.2 bake bốn clip vào rig 56 khớp, xuất **GLB 808.784 byte** và 464 khung sprite theo tám hướng. Ở các khung đo, kiếm đi khoảng 0,41 m khi chạy, 0,89 m khi chém và 0,69 m khi né trong không gian mô hình. Sai lệch vị trí gắn so với tay dưới **0,001 mm**. [Bằng chứng Blender](evidence/g1c/blender.json) · [Cận cảnh Canvas và Babylon](evidence/g1c/action-comparison.jpg)
- Chromium 156 với **WebGL 2 SwiftShader** chạy hai bản, đo tư thế thủ lần lượt **92 / 132 / 168 px** trên Canvas và **92,49 / 132,70 / 168,89 px** trên Babylon. Đã xác minh đổi hướng, chạy, chém, lướt, chặn biên, nhả phím khi mất focus, các nút ở 390 px và bộ nhớ phiên trống. Hai bản đi cùng quãng đường trong bài so sánh. [Nhật ký kiểm thử Chromium](evidence/g1c/chromium.json)
- Trong lần đo RAF ngắn 132 px khi chạy bằng **kết xuất phần mềm**, Canvas đạt **5,65 FPS**, Babylon **4,39 FPS**. Atlas tải xuống 1,62 MB, tương đương khoảng 52,6 MB nếu giải mã toàn bộ thành RGBA, so với GLB 0,81 MB. Các số này đo luồng thử trên máy hiện tại. Đo GPU, điện thoại thật và tải cả cảnh Web 3D vẫn là việc riêng. Video 17 giây ghi từng khung trong Chromium với kịch bản điều khiển lặp lại. [Video và ba góc camera](evidence/g1c/gameplay.mp4)
- Hồi quy 0.4.1 đạt **189/189**. Xưởng hoạt ảnh hiện có vượt qua bộ kiểm thử Chromium riêng. Dữ liệu lưu của bản phát hành được bảo toàn.

Tài sản đầu vào quyết định gương mặt, tỷ lệ, chất vải, độ xuyên áo, tóc và độ sắc nét khi hạ LOD. G1c xác nhận cách kiểm tra và chuyển động của một rig cụ thể. Chất lượng mỹ thuật, hoạt ảnh vải/tóc trên mẫu chính thức và lợi ích của Web 3D trong game phải được xác nhận lại khi đã chọn mẫu bán hiện thực.

## Nguồn sản xuất nhân vật

| Hướng | Chất lượng và rủi ro | Chi phí, thời gian và độ mở rộng |
| --- | --- | --- |
| Mô hình game-ready hoàn chỉnh | Cơ thể, đồ và rig đồng bộ sớm. Hướng hợp lý để xác nhận quy trình bằng một nhân vật bán hiện thực. | Chi phí niêm yết có thể đối chiếu. Cần xác minh quyền truy cập nguồn, clip, vật liệu và dùng chung rig khi có nhiều nhân vật. DiziA là ứng viên duyệt đầu tiên sau khi siết tiêu chuẩn mỹ thuật. |
| AI 3D → Blender | Nhanh cho phác dáng và vật trang trí. Kết quả G1b cho thấy mẫu thư sinh có texture tốt nhưng lưới dính, thiếu rig và phải xử lý nhiều cho áo và biến dạng vai. | Tính cả công retopology, skin, vải và retarget bên cạnh phí dịch vụ. Dùng cho tham chiếu ở giai đoạn này. [Kiểm toán mẫu G1b](THANH_VAN_G1B.md) |
| Nghệ sĩ 3D làm riêng | Có thể thống nhất mặt, dáng trưởng thành, các lớp Kiếm Bào, rig và vũ khí theo thiết kế Thanh Vân. | Cần báo giá theo phạm vi và bàn giao. Nghiệm thu rig và bốn clip đại diện trước khi đặt biến thể. Đây là phương án cho ngoại hình chính thức nếu ứng viên có sẵn không đạt phong cách. |

Hai bộ Quaternius Standard đã chạy được trong G1c và có thể bù clip còn thiếu khi rig mới phù hợp. Mixamo là nguồn tham khảo miễn phí cho người có Adobe ID. G1c dùng clip Quaternius và mẫu chạy có sẵn. [Mixamo FAQ](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html)

## Danh sách chọn mô hình Thanh Vân

Ưu tiên người nam trưởng thành có tỷ lệ tự nhiên, gương mặt bán hiện thực, tóc cổ trang, áo nhiều lớp và kiếm vừa tỷ lệ. Mỗi ứng viên dưới đây là một nhân vật đầy đủ. Đánh giá dựa trên ảnh và thông tin nhà bán. Giá được ghi ngày **30/11/2026**, trước thuế. Chưa mua hoặc nhập cả ba mẫu.

### 1. Chinese-MenpaiA-DiziA · AnkaGameStudio

- **Phù hợp nhất với Thanh Vân.** Ảnh nhân vật nam cho thấy gương mặt trưởng thành, tóc dài buộc sau lưng, vạt áo dài nhiều lớp và dáng tu sĩ có thể chuyển sang tông trắng ngà, xanh ngọc và viền vàng. Có mask màu vải. Có thể giữ toàn bộ khuôn mặt và cơ thể gốc, rồi gắn trường kiếm cùng phụ kiện của dự án. [Ảnh nam trước, sau và ngang](https://media.fab.com/image_previews/gallery_images/56ce08bc-2bbe-4008-87e1-1650c22fd2f8/6956ae22-1b1d-47da-80a0-774fdbc3a3bd.jpg)
- **555.314 ₫ Personal** hoặc **1.291.601 ₫ Professional** theo giá ưu đãi. Giá niêm yết tương ứng là 1.110.629 ₫ và 2.583.202 ₫. Fab Standard. Gói công khai là **Unreal Engine**. Người bán cho biết có thể hỏi tệp nguồn khác. [Trang mua và mô tả](https://www.fab.com/listings/6df326fe-7b92-4c11-b892-bf1ce2fcad54) · [Giấy phép](https://www.fab.com/eula)
- **Rig UE5**, thêm xương phụ, 52 hình dạng biểu cảm, bốn mức LOD và hoạt ảnh demo góc nhìn thứ ba. LOD0 nam được ghi là 79.827 polygon và LOD2 là 14.708. Shader da/vải tùy chỉnh, tóc Groom và vải nhiều lớp. Để sản xuất Web cần xác nhận **FBX đã skin, texture xuất ngoài Unreal và cách chuyển tóc dạng curves thành hair cards**. Dùng Blender kết xuất sprite là đường thử đầu tiên nếu tóc và vải chưa phù hợp với GLB. [Thông số và FAQ của tác giả](https://www.fab.com/listings/6df326fe-7b92-4c11-b892-bf1ce2fcad54)

### 2. Chinese Swordman · Brice Roussillon

- **Phương án thiên hiện thực để kết xuất sprite.** Gương mặt nam và lớp vải có chiều sâu, áo dài có trọng lượng và kiếm riêng. Có thể nhuộm lại màu vải, đổi đai và giảm chi tiết giáp về dáng kiếm tu. Ảnh chính có tóc búi và dáng võ sĩ phong trần, cần kiểm tra tóc dài và silhouette với Thanh Vân 2D. [Ảnh nhà bán](https://cdnb.artstation.com/p/marketplace/presentation_assets/001/547/917/large/file.jpg?1645138833=)
- **89,99 USD** trên CGTrader, **Royalty Free**. Người bán liệt kê MAX, FBX và OBJ, mô tả bản `Chinese_Swordman_Skin2023.fbx` có skin cùng bản Skin MAX. Kiểm tra đúng bản FBX đã skin trước khi mua vì các tệp trao đổi thường khác trong gói chỉ có xương. CGTrader yêu cầu mô hình được nhúng vào sản phẩm và hạn chế người chơi lấy được tệp mô hình riêng. Sprite kết xuất là hướng thử phù hợp hơn so với phân phối GLB trực tiếp. [Trang mua](https://www.cgtrader.com/3d-models/character/man/chinese-swordman) · [Giấy phép](https://help.cgtrader.com/hc/en-us/articles/360015124437-Royalty-Free-License)
- **Biped, khoảng 115.425 tam giác**, texture đầu và áo tới 4K, quy trình diffuse/specular/gloss/normal. Trang bán mô tả phần vải lớn đã skin theo chân và có thể dùng mô phỏng vải riêng. Chưa thấy bộ clip kiếm được liệt kê. Cần retarget bốn động tác, xem độ rủ tà khi chạy và bake vật liệu nếu nhắm Web. [Chi tiết từ tác giả](https://www.cgtrader.com/3d-models/character/man/chinese-swordman)

### 3. Chinese-MenpaiA-DiziB · AnkaGameStudio

- **Phương án nhẹ và tiết kiệm hơn.** Mẫu nam có tỷ lệ người trưởng thành, lựa chọn đầu và tóc cổ trang, áo xanh có thể đổi màu. Bộ đồ mặc định ngắn và giản dị hơn Kiếm Bào. Chọn mẫu này nếu muốn Thanh Vân gọn dáng và chấp nhận chỉnh phom ngoại trang về sau. [Ảnh các góc của mẫu nam](https://media.fab.com/image_previews/gallery_images/4707efe6-54a0-4773-bc65-463aec058218/1c0937a5-3813-4e4b-aed9-2217a5ebfcc3.jpg)
- **284.051 ₫ Personal** hoặc **645.735 ₫ Professional** theo giá ưu đãi. Giá niêm yết tương ứng là 568.102 ₫ và 1.291.471 ₫. Fab Standard. Gói công khai là **Unreal Engine**. [Trang mua và mô tả](https://www.fab.com/listings/48da43f7-8e33-4c09-8077-14b735eaaa8f) · [Giấy phép](https://www.fab.com/eula)
- **Rig UE5**, ba mức LOD, 52 hình dạng biểu cảm, ảnh giới thiệu mười biến thể đầu/tóc. LOD0 nam được ghi là 15.841 polygon. Áo có texture 4K và mask đổi màu. Có nhân vật và blueprint demo. Bốn clip kiếm độc lập và FBX đã skin cần xác nhận với tác giả. Tóc xuất ở dạng curves theo FAQ. [Thông số và FAQ của tác giả](https://www.fab.com/listings/48da43f7-8e33-4c09-8077-14b735eaaa8f)

**Thứ tự cân nhắc.** DiziA có dáng tu sĩ sát yêu cầu nhất. Chinese Swordman phù hợp nếu ưu tiên gương mặt và chất vải hiện thực cho sprite. DiziB ưu tiên chi phí và độ nhẹ của mô hình. Điểm quyết định với DiziA là nguồn FBX đã skin cùng một bộ texture đầy đủ để kiểm chứng ngoài Unreal. Cả ba cần được xem cùng Thanh Vân 2D ở góc chơi trước khi chốt làm ngoại hình chính thức.

## Mở và dựng lại

Từ thư mục dự án, dùng Node.js 22 trở lên và chạy:

```sh
npm --prefix toolchain ci --cache /tmp/thien-menh-g1c-npm
npm --prefix toolchain run build:g1c
npm --prefix toolchain run preview:g1c
```

Mở `http://127.0.0.1:4181` ở trình duyệt trên cùng máy chạy lệnh. Đổi trình kết xuất hoặc camera bằng nút, dùng WASD/mũi tên, J và Space. Ở màn hình hẹp có nút hướng, Chém và Né.

Trên chính workspace có sẵn các tệp được cấp phép. Để tái tạo trên máy khác, lấy ZIP miễn phí từ trang Oedo và trích `GLB/SamuraiFreeModel.glb` vào `toolchain/asset-library/source/private/oedo-samurai/`. Đối chiếu hash trong catalog. Hai GLB Quaternius đã ghi trong thư viện. Cần Blender 4.3 hoặc bản tương thích và Python có Pillow.

```sh
library=toolchain/asset-library/source
samurai="$library/private/oedo-samurai"
blender -b --factory-startup --disable-autoexec -t 4 --python-exit-code 1 \
  --python toolchain/pipeline/samurai_g1c.py -- "$samurai/SamuraiFreeModel.glb" \
  "$library/animations/quaternius/UAL1_Standard.glb" \
  "$library/animations/quaternius/UAL2_Standard.glb" work/g1c/bake
python3 toolchain/pipeline/pack_g1c.py work/g1c/bake "$samurai/g1c"
npm --prefix toolchain run build:g1c
npm --prefix toolchain run test:g1c
node toolchain/g1c/capture.mjs
```

Bộ kiểm thử cần Chromium (`CHROMIUM_PATH` nếu chương trình nằm ngoài `/usr/bin/chromium`). Tái tạo video cần FFmpeg. Cổng xem thử chỉ lắng nghe loopback.

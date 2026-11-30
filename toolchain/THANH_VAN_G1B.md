# Thanh Vân 0.4.1-G1b · Tài sản ngoài và thử ghép

**Kết quả mốc A.** Đã lấy GLB gốc từ Fab, nhập Blender và thử ghép vùng mặt cùng tà lót vào Thanh Vân G1a. Phom mặt, mắt và mũi đọc rõ hơn khi xem gần. Mẫu vẫn cần hoàn thiện chỗ nối cổ/gáy, vai và độ rủ của tay áo trước khi sản xuất bốn động tác. [Ảnh kiểm tra](evidence/g1b/art-benchmark.jpg) · [Bốn phiên bản trong Thanh Trúc Lâm](evidence/g1b/grove-benchmark.jpg) · [Mẫu ghép Blender](asset-library/processed/models/characters/thanh-van-g1b.blend)

## Mô hình Fab đã tải

| Hạng mục | Kết quả trực tiếp |
| --- | --- |
| Nguồn | **Ancient Chinese Scholar Male Character**, WANG MING artModels, miễn phí, `tj.glb` 37.018.624 byte, niêm yết 35,30 MB. Hộp tải ghi **Creative Commons (CC-BY)**. Fab gắn nhãn tạo bằng AI. |
| Hình học | 1 mesh, 225.052 đỉnh, **225.000 tam giác**, 0 quad trong tệp Blender đã nhập. |
| Topology | Có 14.684 cụm theo kết nối cạnh ngay sau khi nhập. Hàn thử ở ngưỡng `0,00001` đơn vị trên bản sao làm số cụm còn 52, với hơn 99,8% đỉnh thuộc cụm lớn nhất. Cụm trước khi hàn đến từ các mảnh lưới, đường cắt và phần đỉnh tách khi xuất. Không dùng số cụm đó để suy ra các lớp áo hoặc tóc chỉnh được. |
| UV và vật liệu | 1 bộ UV, 1 vật liệu PBR. 3 texture nhúng **4.096 × 4.096** gồm màu, normal và ảnh đóng gói metallic/roughness. Các vạt, tóc và da cùng dùng atlas. |
| Rig và động tác | 0 armature, 0 đỉnh được skin, 0 action. Nguồn đứng giang tay. Retarget trực tiếp cần một rig nguồn và các clip. |
| Khả năng tách lớp | Mũ, tóc, thân, cổ và y phục đi chung một đối tượng. Tách vùng theo mặt cắt giữ được UV nhưng tạo mép hở. Tay áo dài dính vùng vai/cánh tay và cần dựng lại đường may, vòng biến dạng và trọng số nếu tái sử dụng. |

[Trang Fab](https://www.fab.com/listings/2549154a-a3dc-444a-89e7-125157b58980) · [Điều khoản CC](https://creativecommons.org/licenses/#licenses-40) · [Kiểm tra Blender](evidence/g1b/source-audit.json) · [Số đo hàn thử](evidence/g1b/verification.json)

## Phần giữ lại và cách kiểm chứng

- Lấy **mặt và tai** cùng UV và vật liệu nguồn. Đã chỉnh tỷ lệ theo trục và vát mặt cắt dưới hàm để giảm phần cổ áo thư sinh lọt vào. Có hai nhóm trọng số nối với đầu và cổ. Mặt cũ ẩn bằng mask có thể bỏ trong Blender.
- Lấy **tà lót** để giữ các nếp của model nguồn. Đã chỉnh tỷ lệ, đổi tông vải về xanh ngọc và gắn trọng số vào hông và hai đùi. Lớp gấm ngoài, các viền, tóc dài và trường kiếm tách riêng của G1a vẫn dùng được trong bản ghép. Đã xoay riêng đầu và đùi trái khoảng **15,47°** để xác nhận vùng ghép biến dạng. Kiếm vẫn nằm ở `hand_r` trong bài thử xoay cổ tay. [Số đo rig và trọng số](evidence/g1b/verification.json)
- **Canvas.** Dùng lại renderer Thanh Trúc Lâm ở camera chuẩn và camera gần ×1,5. Chiều cao nhìn thấy khoảng **85 px** và **128 px** cho 0.4.1, G1, G1a và G1b. Sân, vị trí, kích thước và xoay camera được giữ theo từng hàng so sánh. Mặt cải thiện rõ khi phóng gần. Ở 85 px, tay áo, tóc và độ mở tà ảnh hưởng nhận diện nhiều hơn chi tiết gương mặt. [Bảng ảnh](evidence/g1b/grove-benchmark.jpg) · [Số đo camera](evidence/g1b/grove-measurements.json)
- **Babylon.js.** Tệp **GLB gốc** đã chạy ở hai góc WebGL 2 trong Chromium. Babylon đọc đúng 225.000 tam giác, 0 rig và 0 nhóm hoạt ảnh. Đo thời gian nạp và sẵn sàng lần kiểm tra trên SwiftShader khoảng **2,7 giây**, từ tệp cục bộ. Chưa đo FPS hoặc tải mạng của thiết bị người chơi. [Góc trước](evidence/g1b/babylon-three-quarter.png) · [Góc sau](evidence/g1b/babylon-back.png) · [Kiểm tra Babylon](evidence/g1b/babylon-audit.json)

Tệp `.blend` G1b là bản ghép chất lượng cao để duyệt. GLB Babylon trong báo cáo là tài sản Fab gốc. Do đường nối và phom áo chưa qua mốc A, chưa xuất GLB sản xuất của bản ghép, chưa giảm lưới để nhúng WebGL, chưa retarget bốn động tác hoặc đưa vào Thử Kiếm đạo. Đối với sprite, ưu tiên giữ silhouette và nếp vải nhìn được ở 85 px. Đối với WebGL, cần đánh giá lưới và dung lượng texture độc lập trên thiết bị mục tiêu sau khi đạt mốc tạo hình.

## Nguồn phù hợp cho lần hoàn thiện tiếp

Ưu tiên áo có tay, thân và lớp ngoài tháo được hoặc topology đều ở vai/khuỷu, kèm bộ xương hoặc T/A-pose ổn định. Nếu thử nguồn trả phí, chỉ cần xin hình lưới và tài liệu rig trước khi quyết định. Hai lựa chọn đã đối chiếu có ảnh nhà phát hành. Giá bên dưới là dữ liệu khảo sát G1a ngày 30/11/2026 theo giờ Việt Nam, có thể thay đổi theo tài khoản và thời điểm.

- **Hanfu Hero**, Gattara. Có hình kiếm khách tóc dài, áo phân lớp và rig được mô tả, phù hợp để đối chiếu tay áo và phân lớp. Gương mặt cách điệu, nên vẫn cần chỉnh về tiên hiệp bán hiện thực. **Fab Standard**, ghi nhận giá ưu đãi 361.503 ₫, niêm yết 516.433 ₫. [Ảnh và tệp niêm yết](https://www.fab.com/listings/57c88b81-d682-43e9-b23b-8726658803da)
- **Chinese Ancient Costume Series01**. Bộ áo nam nhiều lớp, có rig và mô phỏng áo theo người bán, ưu tiên nếu cần đường vai và ống tay tốt hơn. FBX cần thử gắn lại vào rig Thiên Mệnh. **Fab Standard**, ghi nhận 904.081 ₫, niêm yết 1.808.163 ₫. [Ảnh và tệp niêm yết](https://www.fab.com/listings/aaef2bbc-4955-4542-9315-3d68abe5d4e7)

## Dựng lại đối chiếu

Lưu GLB gốc trong `toolchain/asset-library/source/private/fab-scholar/tj.glb` theo mã băm trong `catalog.json`. Dùng Blender 4.3 hoặc bản tương thích. Lệnh ghi tệp G1b riêng và các ảnh, sau đó dựng đối chiếu Canvas và Babylon bằng bộ thư viện có sẵn trong Xưởng.

```sh
source_glb=toolchain/asset-library/source/private/fab-scholar/tj.glb
blender -b --factory-startup --disable-autoexec -t 3 --python-exit-code 1 \
  --python toolchain/pipeline/render_scholar_g1b.py -- "$source_glb" \
  --output toolchain/evidence/g1b/source
blender -b toolchain/asset-library/processed/models/characters/thanh-van-g1a.blend \
  --disable-autoexec -t 3 --python-exit-code 1 --python toolchain/pipeline/fit_fab_scholar_g1b.py -- "$source_glb" \
  --blend toolchain/asset-library/processed/models/characters/thanh-van-g1b.blend \
  --output toolchain/evidence/g1b
node toolchain/pipeline/view_thanh_van_grove.mjs --g1b
node toolchain/pipeline/view_scholar_babylon.mjs
```

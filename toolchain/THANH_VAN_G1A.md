# Thanh Vân 0.4.1-G1a · Tạo hình và nguồn tài sản

**Quyết định mốc A.** Mẫu mới có dáng tóc, nếp tà áo và chất vải rõ hơn G1. Gương mặt, độ sắc của tóc và tay áo vẫn dưới chuẩn Thanh Vân 2D. Giữ mẫu Blender để thử cách phối hợp tài sản, đồng thời giữ 0.4.1 làm mẫu chuẩn về nhận diện. [Đối chiếu tạo hình](evidence/g1a/art-benchmark.jpg) · [Đối chiếu Thanh Trúc Lâm](evidence/g1a/grove-benchmark.jpg) · [Mẫu Blender G1a](asset-library/processed/models/characters/thanh-van-g1a.blend)

## Ba phương pháp

| Phương pháp | Đã kiểm tra | Quyết định |
| --- | --- | --- |
| A · Chỉnh MakeHuman G1 | Dùng đúng tệp nguồn G1 và bộ xương 53 khớp. Chỉnh xương hàm, gò má và sống mũi bằng shape key. Dựng búi tóc từ nhiều lọn, tà gấm lệch vai, khóa áo, viền bạc và dáng nắm kiếm tĩnh. | Giữ rig để đối chiếu và dựng thử. Cần thêm chỉnh sửa nghệ thuật cho gương mặt, đường may vai và rìa tóc trước khi xét sản xuất. |
| B · Dùng tài sản chuyên nghiệp | Đã tải và nhập bốn bản đồ 1K từ Poly Haven vào Blender. Đã xem hình, hồ sơ và giá của các mẫu cổ trang dưới đây. | Dùng chất liệu vải trong G1a. Ưu tiên nguồn đầu/tóc và kiếm bào có thể sửa độc lập nếu tiếp tục sản xuất. Kiểm tra giấy phép và tệp ngay sau khi có quyền tải. |
| C · Image-to-3D | Nhập mẫu GLB nhân vật của TRELLIS.2 vào Blender để xem cấu trúc tệp. Kiểm tra kho trọng số TripoSR và các điều kiện xuất tệp của Meshy. | Dùng để khảo sát khối khi có điều kiện chạy. Với Thanh Vân cần tệp có topology dễ chỉnh, UV, phần cơ thể/tóc/áo/kiếm tách riêng, rig và trọng số kiểm tra được. |

## Tài sản cụ thể

Giá Fab là giá hiển thị qua danh mục công khai ngày 30/11/2026 theo giờ Việt Nam, có thể thay đổi theo tài khoản, loại giấy phép và thuế. Cột Blender đánh dấu rõ trường hợp chỉ kiểm tra định dạng niêm yết. [Điều khoản Fab](https://www.fab.com/eula)

| Tài sản | Tạo hình và tệp nguồn | Giấy phép, giá và khả năng dùng |
| --- | --- | --- |
| **Terlenka & Quatrefoil Jacquard Fabric** · colormass, Rico Cilliers | Ảnh vải dệt mịn và gấm hoa bốn cánh. Bốn bản đồ JPG 1K gồm màu, normal OpenGL, cao độ và nhám. Gấm đã nhuộm xanh ngọc trong node của Blender. | **CC0, miễn phí. Đã tải và nhập.** Có UV trên thân, tay áo và các tà dùng map. [Ảnh Terlenka](https://polyhaven.com/a/terlenka) · [Ảnh gấm hoa](https://polyhaven.com/a/quatrefoil_jacquard_fabric) · [Giấy phép](https://polyhaven.com/license) |
| **Ancient Chinese Scholar Male Character** · WANG MING artModels | Áo chéo và tay dài hữu ích để đối chiếu. Mũ quan, dáng thư sinh và mặt khác Thanh Vân. Fab đánh dấu tài sản tạo bằng AI. Niêm yết GLB và bản chuyển GLTF/GLB/USDZ. Rig, UV, texture và phần tách rời chưa xác minh. | **0 ₫**, Fab hiển thị **CC BY**. GLB có định dạng Blender hỗ trợ. Chưa tải tệp nguồn, cần lấy qua luồng tải của Fab và xác nhận giấy phép kèm tải. [Trang nguồn](https://www.fab.com/listings/2549154a-a3dc-444a-89e7-125157b58980) · [Ảnh nhà phát hành](https://www.fab.com/listings/2549154a-a3dc-444a-89e7-125157b58980#gallery) |
| **Hanfu Hero 3D model** · Gattara | Kiếm khách tóc dài, tay áo phân lớp, cổ chéo và đai riêng. Gương mặt cách điệu hơn hướng bán hiện thực của Thiên Mệnh. Niêm yết `.blend`, FBX, GLB và Unity. Tác giả mô tả rig humanoid Auto-Rig Pro, texture PBR và bộ chuyển động cho Unity. Chưa xác minh các clip có trong từng định dạng. | Fab Standard, **361.503 ₫** theo mức ưu đãi lúc kiểm tra, giá niêm yết **516.433 ₫**. Có bản Blender để kiểm tra lưới và đề xuất thay màu, chỉnh tóc/mặt nếu có quyền truy cập. Chưa mua hoặc nhập. [Trang nguồn và ảnh](https://www.fab.com/listings/57c88b81-d682-43e9-b23b-8726658803da) |
| **Chinese Ancient Costume Series01** | Bộ áo lịch sử có lớp áo rời, mật độ nếp tốt và dáng tự nhiên hơn áo G1. Tác giả niêm yết FBX, Unreal và định dạng chuyển đổi, có rig và mô phỏng vải cho thân nam MetaHuman, vật liệu chính và bản đồ mask đổi màu. | Fab Standard, **904.081 ₫** lúc ưu đãi, niêm yết **1.808.163 ₫**. FBX nhập được về mặt định dạng. Cần refit vào thân người đã chọn, dựng lại vật liệu Unreal khi cần và thử weight trên rig Thiên Mệnh. Chưa mua hoặc nhập. [Trang nguồn và ảnh các lớp áo](https://www.fab.com/listings/aaef2bbc-4955-4542-9315-3d68abe5d4e7) |
| **Chinese Jian of Song Dynasty** · leeeck | Song kiếm thẳng hai lưỡi, chuôi đồng, thiết kế dựa trên hiện vật. Danh mục Sketchfab báo khoảng 301.376 mặt. Có thể dùng làm mẫu tỷ lệ hoặc giảm lưới và đặt pivot vào cán. Chưa xác minh UV hay map từ tệp tải. | **CC BY 4.0, miễn phí**, cần ghi công và nêu thay đổi nếu dùng. Sketchfab có tải GLTF/GLB với tài khoản. Giữ trường kiếm riêng của G1 trong bản duyệt. [Trang nguồn](https://sketchfab.com/3d-models/chinese-jian-of-song-dynasty-sword-a469b185647d4ba39c97db0e51c6b602) · [Ảnh nhà phát hành](https://media.sketchfab.com/models/a469b185647d4ba39c97db0e51c6b602/thumbnails/30c89b8f68ad43cfa78a446cf3251659/2ed6f231ddde43ee906a115913dc1a37.jpeg) |

Mẫu **Ancient Chinese** trên Fab có FBX, rig và nhiều bộ phận chỉnh được theo mô tả. Các ảnh xem trước mang phong cách hoạt hình rõ, nên không đưa vào danh sách ưu tiên. [Ảnh và hồ sơ](https://www.fab.com/listings/11309e70-bae7-4ac7-a59e-867f0c6d6080)

## Image-to-3D trong môi trường hiện tại

- **TRELLIS.2.** Mã nguồn MIT và có GLB mẫu công khai. Theo nhà phát triển, chạy suy luận tại chỗ cần NVIDIA GPU với ít nhất 24 GB VRAM. Máy Cloud phiên này không thấy GPU NVIDIA. Đã nhập GLB công khai mô tả một tượng vua cầm kiếm. Blender ghi **978.062 tam giác**, một mesh, một lớp UV, một vật liệu PBR, hai ảnh 4K và 0 armature/nhóm trọng số. Áo và kiếm cùng nằm trong một mesh. Kết quả cho thấy một tệp xem được trong Blender còn cần tách phần và retopology cho dự án. Mẫu được kiểm tra riêng, chưa chạy sinh Thanh Vân. [Dự án và gallery](https://microsoft.github.io/TRELLIS.2/) · [GLB được kiểm tra](https://microsoft.github.io/TRELLIS.2/assets/generation/f5332118a0cda9cd13fe13d4be2b00437e702d1f9af51ebb6b75219a572a6ce9.glb) · [Giấy phép mã nguồn](https://github.com/microsoft/TRELLIS.2/blob/main/LICENSE)
- **TripoSR.** Kho trọng số công khai, MIT. CLI có nhánh CPU và hỗ trợ bake texture vào UV, nhưng môi trường hiện thiếu PyTorch và phần mở rộng tạo mesh. Suy luận, chất lượng mặt sau và UV trên mẫu Thiên Mệnh chưa đo. Đầu ra mesh cần retopology, tách áo/tóc và rig/skin trong Blender. Không mất phí bản quyền công cụ khi chạy tại chỗ. [Mã nguồn và cách chạy](https://github.com/VAST-AI-Research/TripoSR) · [Trọng số](https://huggingface.co/stabilityai/TripoSR)
- **Meshy.** Có gói miễn phí với 100 credit/tháng và giấy phép CC BY 4.0 cho đầu ra gói này theo công bố hiện tại. Có tùy chọn mesh tối ưu và rig tự động cho người ở A/T-pose; giới hạn tính năng và tải tệp theo mẫu/gói. GLB/FBX có thể xem trong Blender sau khi tải. Chất lượng nhiều góc, độ tách tà áo và skin chưa kiểm tra bằng tài khoản. Chưa gửi ảnh Thanh Vân, đăng ký hoặc dùng API tính phí. [Gói miễn phí](https://help.meshy.ai/en/articles/15696428-what-is-included-on-the-free-plan) · [Image-to-3D](https://docs.meshy.ai/en/webapp/image-to-3d) · [Rig tự động](https://help.meshy.ai/en/articles/16231707-how-to-create-3d-animation-with-auto-rigging)

## Mở mẫu và tiếp tục G1

Tệp `thanh-van-g1a.blend` tự chứa texture. Các ảnh tĩnh được kết xuất trong Blender. Ảnh Thanh Trúc Lâm dùng renderer Canvas hiện hành, hai mức camera và cùng tỷ lệ nhìn thấy của nhân vật. G1a được chèn riêng vào phiên duyệt trên Chromium, kèm sân, ánh sáng và bóng chân của renderer. Ảnh này chưa đo chất lượng chuyển động hoặc FPS.

- Ở camera chuẩn (**85 px**), búi tóc và tay áo lệch vai có thể nhận ra. Hoa văn gấm hầu như hòa vào thân áo. Ở camera gần (**128 px**), nếp tà và chuôi kiếm rõ hơn. Mặt và vạt áo của G1a vẫn ít chi tiết hơn sprite hiện hành. [Số đo Canvas](evidence/g1a/grove-measurements.json)
- Đã mở lại tệp Blender với **53 khớp**, ma trận nghỉ và cây xương trùng G1. Cả tám bề mặt áo được lấy mẫu có UV. Kiếm vẫn ở `hand_r` và giữ biến đổi tương đối khi xoay thử cổ tay. Trọng số của thân được giữ. Tà vai mới hiện neo vào `spine_03` để duyệt hình, cần thêm weight và kiểm tra xuyên áo khi chạy. Retarget và biến dạng khi chuyển động chưa được thử. [Kết quả kiểm tra mô hình](evidence/g1a/verification.json)

Nếu muốn thử một nguồn mới trước khi cân nhắc chi phí, tải **Ancient Chinese Scholar** theo nút Download hoặc **Add to My Library → Download → GLB** với tài khoản Epic khi Fab yêu cầu. Gửi file GLB và ảnh chụp giấy phép đã chấp nhận, hoặc đặt bản gốc vào `toolchain/asset-library/source/private/` và báo tên tệp. Chỉ thử bộ Hanfu Hero hoặc Xiêm y nếu bạn đã có quyền lấy nguồn. Với đầu/tóc tự tạo hoặc được cấp phép, gửi `.blend`, `.fbx` hoặc `.glb` cùng texture và giấy phép. [Cách tải Fab](https://dev.epicgames.com/documentation/en-us/fab/purchasing-and-downloading-assets-in-fab) · [Cách tải Sketchfab](https://sketchfab.com/developers/download-api)

Điều kiện tiếp tục là một mẫu có mặt nam thanh tú đúng nhận diện, búi và lọn tóc đọc được ở cả hai camera, cổ và tà áo thuyết phục khi xem gần, cùng nguồn tệp kiểm tra được. Khi tạo hình qua mốc A, thử thế tĩnh nâng vai và gập cổ tay để rà đè lưới, UV và weight; sau đó mới thử đứng, chạy, chém và né trên cùng mô hình ở Blender và Babylon.js. Bản này chưa có bộ clip mới hoặc tích hợp vào trò chơi.

```sh
blender -b toolchain/asset-library/processed/models/characters/thanh-van-g1.blend \
  -t 2 --python-exit-code 1 --python toolchain/pipeline/thanh_van_g1a.py -- \
  --textures toolchain/asset-library/source/textures \
  --out toolchain/asset-library/processed/models/characters/thanh-van-g1a.blend \
  --images toolchain/evidence/g1a
node toolchain/pipeline/view_thanh_van_grove.mjs
```
